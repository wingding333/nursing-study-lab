"""Deletion cascade, personal data export and expiry purge.

Deleting a document removes its text, questions, answer keys, attempts on those questions and the
encrypted file. The import row stays (without its version link) so the envelope cannot be replayed.
Existing backups still contain deleted data until they expire; the audit log keeps identifiers only.
"""
from __future__ import annotations

from sqlalchemy import text
from sqlalchemy.engine import Engine

from app.audit import log as audit
from app.authz import require
from app.config import Settings
from app.db import tenant_tx


def delete_document(engine: Engine, settings: Settings, *, user_id: str, version_id: str) -> None:
    """Owner only. Removes every version of the document that `version_id` belongs to."""
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        require(conn, user_id, ("owner",))
        document = conn.execute(text("SELECT document_id FROM document_versions WHERE id=:v FOR UPDATE"),
                                {"v": version_id}).scalar()
        if document is None:
            raise LookupError("no such document")
        rows = conn.execute(text("SELECT id, blob_ref FROM document_versions WHERE document_id=:d FOR UPDATE"),
                            {"d": document}).all()
        versions = [r.id for r in rows]
        questions = list(conn.execute(text("SELECT id FROM questions WHERE version_id = ANY(:v)"),
                                      {"v": versions}).scalars())
        p = {"v": versions, "q": questions, "d": document}
        for statement in (
                "DELETE FROM attempts WHERE question_id = ANY(:q)",
                "UPDATE exams SET question_ids = ARRAY(SELECT x FROM unnest(question_ids) WITH ORDINALITY "
                "AS u(x,n) WHERE x <> ALL(:q) ORDER BY n) WHERE question_ids && :q",
                "DELETE FROM exams WHERE cardinality(question_ids) = 0",
                "DELETE FROM answer_keys WHERE question_id = ANY(:q)",
                "DELETE FROM questions WHERE id = ANY(:q)",
                "UPDATE imports SET version_id=NULL WHERE version_id = ANY(:v)",
                "DELETE FROM chunks WHERE version_id = ANY(:v)",
                "DELETE FROM document_versions WHERE id = ANY(:v)",
                "DELETE FROM documents WHERE id=:d"):
            conn.execute(text(statement), p)
        audit.append(conn, tenant, actor=f"user:{user_id}", action="document.delete",
                     resource=f"document:{document}", detail={"count": len(questions)})
    # after commit: a crash here leaves an unreferenced ciphertext, never a dangling database row
    for r in rows:
        (settings.quarantine_dir / r.blob_ref).unlink(missing_ok=True)


def export_own_data(engine: Engine, settings: Settings, *, user_id: str) -> dict:
    """The caller's own account, exams and answers. No stems, keys or other users' data."""
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        require(conn, user_id, ("owner", "editor", "student"))
        account = conn.execute(text("SELECT username, role, created_at FROM users WHERE id=:u"),
                               {"u": user_id}).one()
        exams = {}
        for r in conn.execute(text(
                "SELECT id, status, created_at, finished_at FROM exams WHERE user_id=:u ORDER BY created_at"),
                {"u": user_id}):
            exams[r.id] = {"id": str(r.id), "status": r.status, "created_at": r.created_at.isoformat(),
                           "finished_at": r.finished_at and r.finished_at.isoformat(), "answers": []}
        for r in conn.execute(text(
                "SELECT a.exam_id, a.question_id, a.answer, a.score FROM attempts a JOIN exams e "
                "ON e.tenant_id=a.tenant_id AND e.id=a.exam_id WHERE e.user_id=:u ORDER BY a.created_at"),
                {"u": user_id}):
            exam = exams[r.exam_id]
            # scores are withheld while an exam is open, as everywhere else
            score = float(r.score) if exam["status"] == "finished" and r.score is not None else None
            exam["answers"].append({"question_id": str(r.question_id), "answer": r.answer, "score": score})
        audit.append(conn, tenant, actor=f"user:{user_id}", action="data.export", resource=f"user:{user_id}")
    return {"username": account.username, "role": account.role,
            "created_at": account.created_at.isoformat(), "exams": list(exams.values())}


def purge_expired(engine: Engine, settings: Settings) -> int:
    """Remove expired challenges, registration codes and sessions. Returns the number of rows removed."""
    with tenant_tx(engine, settings.tenant_id) as conn:
        n = sum(conn.execute(text(s)).rowcount for s in (
            "DELETE FROM webauthn_challenges WHERE expires_at < now()",
            "DELETE FROM registration_codes WHERE used OR expires_at < now()",
            "DELETE FROM sessions WHERE revoked OR expires_at < now()"))
        audit.append(conn, settings.tenant_id, actor="operator", action="retention.purge",
                     resource="tenant:self", detail={"count": n})
    return n
