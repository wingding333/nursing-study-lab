"""HTTP API.

Every cookie-authenticated state change needs the exact configured Origin and the session's CSRF
token; role, membership and ownership are re-checked by the service layer. The tenant comes from
server configuration only. Responses are no-store under a restrictive CSP, with no CORS.

Rate limits are per process and in memory (run one worker). TLS is the server's job (see serve.py).
"""
from __future__ import annotations

import base64
import binascii
import threading
import time
import uuid
from collections import deque
from pathlib import Path
from typing import Literal
from urllib.parse import urlsplit

from fastapi import Depends, FastAPI, HTTPException, Request, Response
from fastapi.exceptions import RequestValidationError
from fastapi.responses import FileResponse, JSONResponse
from pydantic import BaseModel, ConfigDict, Field
from sqlalchemy import text
from sqlalchemy.engine import Engine
from sqlalchemy.exc import DBAPIError, IntegrityError

from app import lifecycle
from app.ai.model import LocalModel, ModelError
from app.audit import log as audit
from app.auth import service as auth
from app.authz import READERS, STAFF, require
from app.config import Settings
from app.crypto.envelope_enc import CryptoError, KeyRing
from app.db import tenant_tx
from app.exams import service as exams
from app.imports import envelope as ev, service as imports
from app.labs import service as labs
from app.parsing.sandbox import ParseError

UI_DIR = Path(__file__).with_name("ui")
UI_FILES = {"/": "index.html", "/app.js": "app.js", "/style.css": "style.css"}
SMALL_BODY = 64 * 1024
HEADERS = {
    "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; "
                               "img-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer", "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Strict-Transport-Security": "max-age=31536000",
}


class RateLimiter:
    def __init__(self):
        self.hits: dict[tuple, deque] = {}
        self.lock = threading.Lock()

    def check(self, key: tuple, limit: int, window: int = 60) -> None:
        now = time.monotonic()
        with self.lock:
            if len(self.hits) > 10000:
                self.hits = {k: q for k, q in self.hits.items() if q and q[-1] > now - 3600}
            q = self.hits.setdefault(key, deque())
            while q and q[0] <= now - window:
                q.popleft()
            if len(q) >= limit:
                raise HTTPException(429, "too many requests")
            q.append(now)


class BodyLimit:
    """Counts bytes as they arrive, so a missing or false Content-Length does not help."""

    def __init__(self, app, import_limit: int):
        self.app, self.import_limit = app, import_limit

    async def __call__(self, scope, receive, send):
        if scope["type"] != "http":
            return await self.app(scope, receive, send)
        limit = self.import_limit if scope["path"] == "/api/imports" else SMALL_BODY
        body, more = bytearray(), True
        while more:
            message = await receive()
            if message["type"] == "http.disconnect":
                return
            body += message.get("body", b"")
            more = message.get("more_body", False)
            if len(body) > limit:
                return await JSONResponse({"error": "request too large"}, 413, headers=HEADERS)(scope, receive, send)
        sent = False

        async def replay():
            nonlocal sent
            if sent:
                return await receive()
            sent = True
            return {"type": "http.request", "body": bytes(body), "more_body": False}

        await self.app(scope, replay, send)


class In(BaseModel):
    model_config = ConfigDict(extra="forbid")


class Code(In):
    code: str = Field(max_length=128)


class Register(Code):
    challenge_id: str = Field(max_length=36)
    credential: dict


class Login(In):
    challenge_id: str = Field(max_length=36)
    credential: dict


class NewUser(In):
    username: str = Field(min_length=1, max_length=64)
    role: Literal["owner", "editor", "student", "importer"]


class NewCollection(In):
    name: str = Field(min_length=1, max_length=100)


class Member(In):
    user_id: uuid.UUID


class Envelope(In):
    manifest: str
    signature: str
    content: str


class Generate(In):
    collection_id: uuid.UUID
    qtype: Literal["mc", "msel", "case", "short", "flashcard"]
    count: int = Field(ge=1, le=labs.MAX_QUESTIONS)
    start_seq: int = Field(default=0, ge=0, le=imports.MAX_CHUNKS)


class Review(In):
    approve: bool


class NewExam(In):
    collection_id: uuid.UUID
    count: int = Field(ge=1, le=exams.MAX_EXAM)
    difficulty: Literal["easy", "medium", "hard"] | None = None
    time_limit_seconds: int | None = Field(default=None, ge=30, le=21600)
    immediate: bool = False


class Answer(In):
    question_id: uuid.UUID
    value: str | list[str]


class Grade(In):
    score: float = Field(ge=0, le=1)


def create_app(settings: Settings, engine: Engine, ring: KeyRing, model: LocalModel) -> FastAPI:
    app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)
    app.add_middleware(BodyLimit, import_limit=settings.max_upload_bytes * 4 // 3 + 16 * 1024)
    tenant = settings.tenant_id
    limiter, generating = RateLimiter(), threading.Semaphore(1)
    host = urlsplit(settings.origin).netloc.lower()
    secure = settings.secure_cookies
    session_cookie = "__Host-studio" if secure else "studio"
    csrf_cookie = "__Host-studio-csrf" if secure else "studio-csrf"

    @app.middleware("http")
    async def guard(request: Request, call_next):
        # /healthz is exempt from the host check: a platform health-checker (e.g. Render) probes the
        # service over its own internal address and may not send the exact configured Host header.
        # It returns no information beyond liveness, so widening it to any Host is not a meaningful
        # weakening of the anti host-header-injection control below.
        if request.url.path == "/healthz":
            response = await call_next(request)
        elif request.headers.get("host", "").lower() != host:
            response = JSONResponse({"error": "unknown host"}, 421)
        else:
            response = await call_next(request)
        response.headers.update(HEADERS)
        return response

    # errors never echo input or internal detail
    def handler(status, message):
        async def handle(request, exc):
            return JSONResponse({"error": message}, status, headers=HEADERS)
        return handle

    for kind, status, message in (
            (RequestValidationError, 422, "invalid request"), (PermissionError, 403, "not permitted"),
            (LookupError, 404, "not found"), (auth.AuthError, 401, "authentication failed"),
            (IntegrityError, 409, "conflict"), (DBAPIError, 400, "invalid request"),
            (ModelError, 502, "local model unavailable or returned an unusable reply"),
            (CryptoError, 500, "stored data could not be opened"),
            (ValueError, 400, "invalid request"), (Exception, 500, "internal error")):
        app.add_exception_handler(kind, handler(status, message))
    for kind in (exams.ExamError, labs.LabError):  # fixed server-authored messages
        async def explain(request, exc):
            return JSONResponse({"error": str(exc)}, 409, headers=HEADERS)
        app.add_exception_handler(kind, explain)

    def client(request: Request) -> str:
        return request.client.host if request.client else "?"

    def same_origin(request: Request) -> None:
        if request.headers.get("origin") != settings.origin:
            raise HTTPException(403, "bad origin")

    def anonymous(request: Request) -> None:
        same_origin(request)
        # the global cap comes first: behind a proxy the address can be forged, and this also bounds
        # how many per-address entries and login challenges anyone can create
        limiter.check(("auth", "*"), 120)
        limiter.check(("auth", client(request)), 20)

    def user(request: Request) -> auth.Principal:
        who = auth.authenticate(engine, settings, request.cookies.get(session_cookie, ""))
        limiter.check(("user", who.user_id), 240)
        if request.method not in ("GET", "HEAD"):
            same_origin(request)
            if not who.csrf_ok(request.headers.get("x-csrf-token", "")):
                raise HTTPException(403, "bad csrf token")
        return who

    # --- health --------------------------------------------------------------------------------
    @app.get("/healthz")
    def healthz():
        # Liveness only (process is up and serving), not readiness (DB/model reachable): a platform
        # restarting the whole container on a transient DB hiccup is worse than briefly serving 503s
        # from the routes that actually need the DB. No auth, no tenant data, nothing sensitive.
        return JSONResponse({"status": "ok"}, 200)

    # --- static UI -----------------------------------------------------------------------------
    def static(path: Path):
        def serve_file():  # no parameters: anything declared here would be settable by the client
            return FileResponse(path)
        return serve_file

    for route, name in UI_FILES.items():
        app.add_api_route(route, static(UI_DIR / name), methods=["GET"])

    # --- auth ----------------------------------------------------------------------------------
    @app.post("/api/auth/register/begin", dependencies=[Depends(anonymous)])
    def register_begin(body: Code):
        return auth.register_begin(engine, settings, body.code)

    @app.post("/api/auth/register/complete", dependencies=[Depends(anonymous)])
    def register_complete(body: Register):
        auth.register_complete(engine, settings, body.code, body.challenge_id, body.credential)
        return {}

    @app.post("/api/auth/login/begin", dependencies=[Depends(anonymous)])
    def login_begin(body: In):
        return auth.login_begin(engine, settings)

    @app.post("/api/auth/login/complete", dependencies=[Depends(anonymous)])
    def login_complete(body: Login, response: Response):
        token, csrf = auth.login_complete(engine, settings, body.challenge_id, body.credential)
        common = dict(max_age=settings.session_absolute_seconds, path="/", secure=secure, samesite="strict")
        response.set_cookie(session_cookie, token, httponly=True, **common)
        response.set_cookie(csrf_cookie, csrf, **common)
        return {}

    @app.post("/api/auth/logout")
    def logout(response: Response, who=Depends(user)):
        auth.logout(engine, settings, who)
        for name in (session_cookie, csrf_cookie):
            response.delete_cookie(name, path="/", secure=secure, samesite="strict")
        return {}

    @app.get("/api/me")
    def me(who=Depends(user)):
        return {"user_id": who.user_id, "username": who.username, "role": who.role,
                "immediate_reveal": settings.allow_immediate_reveal}

    # --- owner administration ------------------------------------------------------------------
    @app.get("/api/users")
    def users(who=Depends(user)):
        with tenant_tx(engine, tenant) as conn:
            require(conn, who.user_id, ("owner",))
            return [{"id": str(r.id), "username": r.username, "role": r.role, "active": r.active} for r in
                    conn.execute(text("SELECT id, username, role, active FROM users ORDER BY username"))]

    @app.post("/api/users")
    def create_user(body: NewUser, who=Depends(user)):
        user_id, code = auth.create_user(engine, tenant, actor_id=who.user_id, username=body.username,
                                         role=body.role)
        return {"user_id": user_id, "registration_code": code}

    @app.post("/api/users/{user_id}/deactivate")
    def deactivate(user_id: uuid.UUID, body: In, who=Depends(user)):
        auth.deactivate_user(engine, tenant, actor_id=who.user_id, user_id=str(user_id))
        return {}

    @app.get("/api/collections")
    def collections(who=Depends(user)):
        with tenant_tx(engine, tenant) as conn:
            role = require(conn, who.user_id, READERS)
            rows = conn.execute(text(
                "SELECT id, name FROM collections WHERE :owner OR id IN "
                "(SELECT collection_id FROM collection_members WHERE user_id=:u) ORDER BY name"),
                {"owner": role == "owner", "u": who.user_id})
            return [{"id": str(r.id), "name": r.name} for r in rows]

    @app.post("/api/collections")
    def create_collection(body: NewCollection, who=Depends(user)):
        cid = str(uuid.uuid4())
        with tenant_tx(engine, tenant) as conn:
            require(conn, who.user_id, ("owner",))
            conn.execute(text("INSERT INTO collections(tenant_id,id,name) VALUES (:t,:i,:n)"),
                         {"t": tenant, "i": cid, "n": body.name})
            audit.append(conn, tenant, actor=f"user:{who.user_id}", action="collection.create",
                         resource=f"collection:{cid}")
        return {"id": cid}

    @app.post("/api/collections/{collection_id}/members")
    def add_member(collection_id: uuid.UUID, body: Member, who=Depends(user)):
        with tenant_tx(engine, tenant) as conn:
            require(conn, who.user_id, ("owner",))
            conn.execute(text("INSERT INTO collection_members VALUES (:t,:u,:c) ON CONFLICT DO NOTHING"),
                         {"t": tenant, "u": body.user_id, "c": collection_id})
            audit.append(conn, tenant, actor=f"user:{who.user_id}", action="member.add",
                         resource=f"user:{body.user_id}")
        return {}

    # --- import and library --------------------------------------------------------------------
    @app.post("/api/imports")
    def upload(request: Request, body: Envelope):
        limiter.check(("import", client(request)), 30)
        scheme, _, bearer = request.headers.get("authorization", "").partition(" ")
        if scheme != "Bearer":
            raise auth.AuthError
        auth.authenticate_importer(engine, settings, bearer)
        try:
            parts = [base64.b64decode(x, validate=True) for x in (body.manifest, body.signature, body.content)]
        except (binascii.Error, ValueError):
            raise HTTPException(400, "invalid encoding") from None
        try:
            row = imports.accept(engine, settings, ring, *parts)
        except ev.EnvelopeError as e:
            status = 409 if e.code == "replayed" else 429 if e.code == "quota_exceeded" else 400
            return JSONResponse({"error": e.code}, status)
        try:
            version = imports.process(engine, settings, ring, row)
        except ParseError:
            return JSONResponse({"id": row, "status": "quarantined"}, 503)
        # the importer learns the outcome, never the content or the new document ids
        return {"id": row, "status": "parsed" if version else "rejected"}

    @app.get("/api/collections/{collection_id}/documents")
    def documents(collection_id: uuid.UUID, who=Depends(user)):
        with tenant_tx(engine, tenant) as conn:
            require(conn, who.user_id, STAFF, str(collection_id))
            rows = conn.execute(text(
                "SELECT v.id, d.title, v.fmt, v.created_at, "
                "(SELECT count(*) FROM chunks c WHERE c.version_id=v.id) AS chunks "
                "FROM documents d JOIN document_versions v ON v.tenant_id=d.tenant_id AND v.document_id=d.id "
                "WHERE d.collection_id=:c ORDER BY v.created_at DESC"), {"c": collection_id})
            return [{"version_id": str(r.id), "title": r.title, "fmt": r.fmt, "chunks": r.chunks,
                     "created_at": r.created_at.isoformat()} for r in rows]

    @app.post("/api/versions/{version_id}/delete")
    def delete_document(version_id: uuid.UUID, body: In, who=Depends(user)):
        lifecycle.delete_document(engine, settings, user_id=who.user_id, version_id=str(version_id))
        return {}

    @app.get("/api/me/export")
    def export_me(who=Depends(user)):
        limiter.check(("export", who.user_id), 5)
        return lifecycle.export_own_data(engine, settings, user_id=who.user_id)

    # --- generation and review -----------------------------------------------------------------
    @app.post("/api/versions/{version_id}/generate")
    def generate(version_id: uuid.UUID, body: Generate, who=Depends(user)):
        limiter.check(("generate", who.user_id), 10)
        if not generating.acquire(blocking=False):
            raise HTTPException(429, "a generation job is already running")
        try:
            return labs.generate(engine, tenant, model, user_id=who.user_id, version_id=str(version_id),
                                 collection_id=str(body.collection_id), qtype=body.qtype, count=body.count,
                                 start_seq=body.start_seq)
        finally:
            generating.release()

    @app.get("/api/collections/{collection_id}/review")
    def review_queue(collection_id: uuid.UUID, who=Depends(user)):
        with tenant_tx(engine, tenant) as conn:
            require(conn, who.user_id, STAFF, str(collection_id))
            rows = conn.execute(text(
                "SELECT q.id, q.qtype, q.stem, q.options, q.difficulty, q.objective, q.evidence, k.correct, "
                "k.explanation, k.rubric FROM questions q "
                "JOIN answer_keys k ON k.tenant_id=q.tenant_id AND k.question_id=q.id "
                "WHERE q.collection_id=:c AND q.review_status='pending_review' ORDER BY q.created_at LIMIT 100"),
                {"c": collection_id}).mappings()
            return [{**r, "id": str(r["id"])} for r in rows]

    @app.post("/api/questions/{question_id}/review")
    def review(question_id: uuid.UUID, body: Review, who=Depends(user)):
        labs.review(engine, tenant, user_id=who.user_id, question_id=str(question_id), approve=body.approve)
        return {}

    # --- study ---------------------------------------------------------------------------------
    @app.get("/api/collections/{collection_id}/flashcards")
    def flashcards(collection_id: uuid.UUID, who=Depends(user)):
        return exams.flashcards(engine, settings, user_id=who.user_id, collection_id=str(collection_id))

    @app.get("/api/exams")
    def history(who=Depends(user)):
        return exams.history(engine, settings, user_id=who.user_id)

    @app.post("/api/exams")
    def start_exam(body: NewExam, who=Depends(user)):
        return {"id": exams.start(engine, settings, user_id=who.user_id, collection_id=str(body.collection_id),
                                  count=body.count, difficulty=body.difficulty,
                                  time_limit_seconds=body.time_limit_seconds, immediate=body.immediate)}

    @app.get("/api/exams/{exam_id}")
    def view_exam(exam_id: uuid.UUID, who=Depends(user)):
        return exams.view(engine, settings, user_id=who.user_id, exam_id=str(exam_id))

    @app.post("/api/exams/{exam_id}/answers")
    def answer(exam_id: uuid.UUID, body: Answer, who=Depends(user)):
        exams.answer(engine, settings, user_id=who.user_id, exam_id=str(exam_id),
                     question_id=str(body.question_id), value=body.value)
        return {}

    @app.post("/api/exams/{exam_id}/finish")
    def finish(exam_id: uuid.UUID, body: In, who=Depends(user)):
        exams.finish(engine, settings, user_id=who.user_id, exam_id=str(exam_id))
        return {}

    @app.get("/api/grading")
    def grading(who=Depends(user)):
        return exams.grading_queue(engine, settings, user_id=who.user_id)

    @app.post("/api/attempts/{attempt_id}/grade")
    def grade(attempt_id: uuid.UUID, body: Grade, who=Depends(user)):
        exams.grade(engine, settings, user_id=who.user_id, attempt_id=str(attempt_id), score=body.score)
        return {}

    return app
