import dataclasses
import json
import re
import uuid

import pytest
from fastapi.testclient import TestClient

from app import admin
from app.ai.model import LocalModel
from app.api import create_app
from app.config import Settings
from app.crypto.envelope_enc import KeyRing
from app.db import make_engine
from tests.authenticator import Passkey
from tests.fake_llama import reply, serve
from tests.files import make_docx

ORIGIN = "https://studio.lan"
FACT = "The synthetic compound Zorbine is given every eight hours in this fictional protocol."


def model_reply(req):
    prompt = req["messages"][1]["content"]
    alias = re.search(r"<<SOURCE (p\d+) ", prompt).group(1)
    q = {"stem": "How often is Zorbine given?", "options": [{"id": i, "text": f"Choice {i}"} for i in "abc"],
         "correct": ["b"], "explanation": "SECRET-EXPLANATION", "difficulty": "easy", "objective": "Recall",
         "rubric": "", "evidence": [{"chunk": alias, "quote": "Zorbine is given every eight hours"}]}
    return reply(json.dumps({"status": "ok", "questions": [q]}))


class Browser:
    def __init__(self, app):
        self.c = TestClient(app, base_url=ORIGIN, raise_server_exceptions=False)
        self.key = Passkey()

    def post(self, path, body=None, *, origin=ORIGIN, csrf=None, **headers):
        h = {"Origin": origin, "X-CSRF-Token": csrf or self.c.cookies.get("__Host-studio-csrf") or "", **headers}
        return self.c.post(path, json=body or {}, headers=h)

    def get(self, path):
        return self.c.get(path)

    def sign_up(self, code):
        begin = self.post("/api/auth/register/begin", {"code": code}).json()
        r = self.post("/api/auth/register/complete", {"code": code, "challenge_id": begin["challenge_id"],
                                                      "credential": self.key.create(begin["options"])})
        assert r.status_code == 200, r.text
        return self.log_in()

    def log_in(self):
        begin = self.post("/api/auth/login/begin").json()
        return self.post("/api/auth/login/complete", {"challenge_id": begin["challenge_id"],
                                                      "credential": self.key.get(begin["options"])})


@pytest.fixture()
def site(pg, tmp_path):
    settings = Settings(database_url_app=pg["app"], tenant_id=str(uuid.uuid4()), data_dir=tmp_path / "data",
                        kek_dir=tmp_path / "keys")
    engine = make_engine(pg["app"])
    code = admin.init(engine, settings, "synthetic-owner")
    with serve(model_reply) as (url, seen):
        app = create_app(settings, engine, KeyRing(settings.kek_dir, "document"), LocalModel(url))
        yield dataclasses.make_dataclass("Site", ["app", "settings", "engine", "code", "seen", "tmp"])(
            app, settings, engine, code, seen, tmp_path)


def owner_and_collection(site):
    owner = Browser(site.app)
    assert owner.sign_up(site.code).status_code == 200
    return owner, owner.post("/api/collections", {"name": "Synthetic"}).json()["id"]


def send(site, collection, token=None, content=None):
    key = site.tmp / "sender.key"
    if not key.exists():
        admin.add_sender(site.engine, site.settings, "synthetic-sender", admin.keygen(key), collection)
        (site.tmp / "token").write_text(admin.importer(site.engine, site.settings, "synthetic-importer"))
    doc = site.tmp / "notes.docx"
    doc.write_bytes(content or make_docx([FACT]))
    body = admin.envelope_body(key, "synthetic-sender", "studio-local", collection, doc)
    client = TestClient(site.app, base_url=ORIGIN, raise_server_exceptions=False)
    token = token or (site.tmp / "token").read_text()
    return client, body, client.post("/api/imports", content=body, headers={
        "Content-Type": "application/json", "Authorization": f"Bearer {token}"})


def test_end_to_end(site):
    owner, coll = owner_and_collection(site)
    client, body, r = send(site, coll)
    assert r.status_code == 200 and r.json()["status"] == "parsed", r.text
    replay = client.post("/api/imports", content=body, headers={
        "Content-Type": "application/json", "Authorization": f"Bearer {(site.tmp / 'token').read_text()}"})
    assert replay.status_code == 409
    (doc,) = owner.get(f"/api/collections/{coll}/documents").json()
    out = owner.post(f"/api/versions/{doc['version_id']}/generate",
                     {"collection_id": coll, "qtype": "mc", "count": 1}).json()
    (pending,) = owner.get(f"/api/collections/{coll}/review").json()
    assert pending["id"] == out["created"][0] and pending["correct"] == ["b"]
    assert owner.post(f"/api/questions/{pending['id']}/review", {"approve": True}).status_code == 200

    made = owner.post("/api/users", {"username": "synthetic-student", "role": "student"}).json()
    student = Browser(site.app)
    student.sign_up(made["registration_code"])
    assert student.get("/api/collections").json() == []
    assert student.post("/api/exams", {"collection_id": coll, "count": 5}).status_code == 403
    owner.post(f"/api/collections/{coll}/members", {"user_id": made["user_id"]})
    exam = student.post("/api/exams", {"collection_id": coll, "count": 5}).json()["id"]
    shown = student.get(f"/api/exams/{exam}")
    assert "SECRET" not in shown.text and "correct" not in shown.text
    for path in (f"/api/collections/{coll}/review", f"/api/collections/{coll}/documents", "/api/users",
                 "/api/grading"):
        assert student.get(path).status_code == 403, path
    assert owner.get(f"/api/exams/{exam}").status_code == 404
    assert student.post(f"/api/exams/{exam}/answers",
                        {"question_id": pending["id"], "value": ["b"]}).status_code == 200
    assert student.post(f"/api/exams/{exam}/finish").status_code == 200
    done = student.get(f"/api/exams/{exam}").json()
    assert done["summary"]["points"] == 1 and done["questions"][0]["key"]["correct"] == ["b"]
    assert student.post("/api/auth/logout").status_code == 200
    assert student.get("/api/me").status_code == 401


def test_headers_cookies_host_and_no_docs(site):
    b = Browser(site.app)
    login = b.sign_up(site.code)
    cookies = login.headers.get_list("set-cookie")
    assert all(x in cookies[0] for x in ("__Host-studio=", "HttpOnly", "Secure", "SameSite=strict"))
    for response in (b.get("/api/me"), b.get("/api/nope")):
        assert response.headers["cache-control"] == "no-store"
        assert "default-src 'none'" in response.headers["content-security-policy"]
        assert "access-control-allow-origin" not in response.headers
    assert b.c.get("/api/me", headers={"Host": "evil.example"}).status_code == 421
    for path in ("/docs", "/openapi.json", "/redoc"):
        assert b.get(path).status_code == 404


def test_csrf_and_origin(site):
    owner, _ = owner_and_collection(site)
    assert owner.post("/api/collections", {"name": "x"}, csrf="wrong").status_code == 403
    assert owner.post("/api/collections", {"name": "x"}, origin="https://evil.example").status_code == 403
    assert owner.post("/api/auth/login/begin", origin="https://evil.example").status_code == 403
    assert len(owner.get("/api/collections").json()) == 1


def test_input_limits_errors_and_rate_limit(site):
    owner, coll = owner_and_collection(site)
    r = owner.post("/api/collections", {"name": "ECHO-ME" * 40})
    assert r.status_code == 422 and "ECHO-ME" not in r.text
    assert owner.post("/api/exams", {"collection_id": coll, "count": 1, "tenant_id": "x"}).status_code == 422
    assert owner.post("/api/collections", {"name": "x" * 70000}).status_code == 413
    assert owner.post("/api/collections", {"name": "Synthetic"}).status_code == 409
    assert owner.get("/api/exams/not-a-uuid").status_code == 422
    codes = [owner.post("/api/auth/register/begin", {"code": "guess"}).status_code for _ in range(25)]
    assert 401 in codes and codes[-1] == 429


def test_import_requires_importer_credential(site):
    owner, coll = owner_and_collection(site)
    *_, bad = send(site, coll, token=f"{uuid.uuid4()}.nope")
    assert bad.status_code == 401
    *_, hostile = send(site, coll, content=make_docx(["x"], {"word/vbaProject.bin": b"x"}))
    assert hostile.json()["status"] == "rejected"
    assert owner.c.post("/api/imports", json={"manifest": "", "signature": "", "content": ""}).status_code == 401


def test_reissue_revokes_old_passkey(site):
    owner, _ = owner_and_collection(site)
    code = admin.reissue(site.engine, site.settings, "synthetic-owner")
    assert owner.get("/api/me").status_code == 401 and owner.log_in().status_code == 401
    assert Browser(site.app).sign_up(code).status_code == 200


def test_non_loopback_needs_tls(monkeypatch, tmp_path):
    from app import serve as server
    monkeypatch.setenv("STUDIO_DATABASE_URL_APP", "postgresql+psycopg://x")
    monkeypatch.setenv("STUDIO_TENANT_ID", str(uuid.uuid4()))
    monkeypatch.setenv("STUDIO_BIND", "0.0.0.0")
    with pytest.raises(SystemExit):
        server.main()


def test_static_routes_ignore_client_input(site):
    b = Browser(site.app)
    plain = b.get("/app.js").content
    for path in ("/app.js?name=/etc/passwd", "/app.js?path=/etc/passwd", "/app.js?name=../config.py"):
        assert b.get(path).content == plain
    for path in ("/../config.py", "/%2e%2e/config.py", "/config.py"):
        assert b.get(path).status_code == 404


def test_anonymous_limit_holds_when_the_client_address_is_forged(site):
    """Behind a proxy the client address comes from a header the client can influence."""
    from fastapi.testclient import TestClient
    codes = []
    for i in range(130):
        c = TestClient(site.app, base_url=site.settings.origin, client=(f"10.9.{i // 250}.{i % 250}", 1))
        codes.append(c.post("/api/auth/register/begin", json={"code": "guess"},
                            headers={"Origin": site.settings.origin}).status_code)
    assert codes[0] == 401 and codes[-1] == 429
