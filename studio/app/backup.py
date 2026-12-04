"""Encrypted logical backup and restore of one tenant.

The archive holds the database rows and the already-encrypted document files, sealed again with the
`backup` key ring. It holds NO keys: copy `<kek_dir>/document` and `<kek_dir>/backup` to separate
offline media, or the archive cannot be used. Sessions, login challenges and registration codes are
left out so a restore never revives them. A restore does bring back anything deleted or revoked after
the backup was taken. Everything is held in memory, which suits a single small install only.
"""
from __future__ import annotations

import base64
import json
import uuid
from pathlib import Path

from sqlalchemy import text
from sqlalchemy.engine import Engine

from app.audit import log as audit
from app.config import Settings
from app.crypto import envelope_enc as enc
from app.db import tenant_tx

# parents before children (foreign key order)
TABLES = ["tenants", "users", "webauthn_credentials", "api_credentials", "trusted_senders", "collections",
          "sender_collections", "collection_members", "documents", "document_versions", "imports", "chunks",
          "questions", "answer_keys", "exams", "attempts", "audit_log"]
MAGIC = b"STUB1"


class BackupError(Exception):
    pass


def _context(tenant: str, backup_id: uuid.UUID) -> enc.Context:
    return enc.Context(tenant, str(backup_id), 1, "backup")


def create(engine: Engine, settings: Settings, out: Path) -> uuid.UUID:
    tenant, backup_id = settings.tenant_id, uuid.uuid4()
    ring = enc.KeyRing(settings.kek_dir, "backup")
    if not (ring.dir / "current").exists():
        ring.create_key()
    with tenant_tx(engine.execution_options(isolation_level="REPEATABLE READ"), tenant) as conn:
        tables = {t: list(conn.execute(text(
            f"SELECT to_jsonb(x)::text FROM {t} x" + (" ORDER BY seq" if t == "audit_log" else ""))).scalars())
            for t in TABLES}
        refs = conn.execute(text(
            "SELECT blob_ref FROM document_versions UNION "
            "SELECT id::text FROM imports WHERE status='quarantined'")).scalars().all()
    try:
        files = {r: base64.b64encode((settings.quarantine_dir / r).read_bytes()).decode() for r in refs}
    except OSError:
        raise BackupError("a referenced document file is missing; backup not written") from None
    plain = json.dumps({"tables": tables, "files": files}).encode()
    enc.write_private(Path(out), MAGIC + backup_id.bytes + enc.encrypt(ring, _context(tenant, backup_id), plain))
    with tenant_tx(engine, tenant) as conn:
        audit.append(conn, tenant, actor="operator", action="backup.create", resource=f"backup:{backup_id}",
                     detail={"count": len(files)})
    return backup_id


def read(settings: Settings, path: Path) -> dict:
    """Decrypt and authenticate an archive without touching any database."""
    raw = Path(path).read_bytes()
    if raw[:5] != MAGIC or len(raw) < 21:
        raise BackupError("not a backup archive")
    ctx = _context(settings.tenant_id, uuid.UUID(bytes=raw[5:21]))
    try:
        return json.loads(enc.decrypt(enc.KeyRing(settings.kek_dir, "backup"), ctx, raw[21:]))
    except enc.CryptoError as e:
        raise BackupError(str(e)) from None


def restore(migrator: Engine, settings: Settings, path: Path) -> None:
    """Load into a migrated database that does not yet hold this tenant. Uses the migration role."""
    tenant, data = settings.tenant_id, read(settings, path)
    with tenant_tx(migrator, tenant) as conn:
        if conn.execute(text("SELECT 1 FROM tenants")).scalar():
            raise BackupError("tenant already present; restore into an empty database")
        for table in TABLES:
            override = "OVERRIDING SYSTEM VALUE " if table == "audit_log" else ""
            statement = text(f"INSERT INTO {table} {override}"
                             f"SELECT * FROM jsonb_populate_record(NULL::{table}, CAST(:r AS jsonb))")
            for row in data["tables"][table]:
                conn.execute(statement, {"r": row})
        # never move the shared sequence backwards: other tenants may use it
        conn.execute(text(
            "SELECT setval(pg_get_serial_sequence('audit_log','seq'), greatest("
            "(SELECT coalesce(max(seq),1) FROM audit_log), nextval(pg_get_serial_sequence('audit_log','seq'))))"))
        audit.verify_chain(conn, tenant)  # a broken chain rolls the whole restore back
        settings.quarantine_dir.mkdir(parents=True, exist_ok=True, mode=0o700)
        for ref, body in data["files"].items():
            target = settings.quarantine_dir / str(uuid.UUID(ref))
            enc.write_private(target, base64.b64decode(body), replace=True)
