"""Import pipeline: verify -> reserve import ID -> encrypted quarantine -> isolated parse -> chunks.

Rejections are audited in their own transaction so they persist. Only verification failures with a
fixed code are recorded; nothing from the manifest or file is copied into the log.
An envelope that fails verification does not consume its import ID. A file that verifies and then
fails parsing does: the sender must issue a new envelope.
"""
from __future__ import annotations

import json
import uuid
from datetime import datetime, timezone

from sqlalchemy import text
from sqlalchemy.engine import Engine

from app.audit import log as audit
from app.config import Settings
from app.crypto import envelope_enc as enc
from app.db import tenant_tx
from app.imports import envelope as ev
from app.parsing import sandbox

CHUNK_CHARS = 1500
MAX_CHUNKS = 3000


def accept(engine: Engine, settings: Settings, ring: enc.KeyRing, manifest: bytes, signature: bytes,
           content: bytes, *, now: datetime | None = None) -> str:
    """Returns the quarantined import's row id. Raises EnvelopeError."""
    tenant = settings.tenant_id
    try:
        with tenant_tx(engine, tenant) as conn:
            def lookup(sender):
                return conn.execute(text("SELECT public_key FROM trusted_senders WHERE sender=:s AND active"),
                                    {"s": sender}).scalar()

            v = ev.verify(manifest, signature, content, lookup_key=lookup, recipient=settings.server_id,
                          now=now or datetime.now(timezone.utc), max_content_bytes=settings.max_upload_bytes,
                          max_lifetime_seconds=settings.envelope_max_lifetime_seconds,
                          clock_skew_seconds=settings.envelope_clock_skew_seconds)
            allowed = conn.execute(text(
                "SELECT 1 FROM sender_collections sc JOIN trusted_senders s "
                "ON s.tenant_id=sc.tenant_id AND s.id=sc.sender_id "
                "WHERE s.sender=:s AND s.active AND sc.collection_id=:c"),
                {"s": v.sender, "c": v.collection_id}).scalar()
            if not allowed:
                raise ev.EnvelopeError("sender_not_authorized")
            conn.execute(text("SELECT pg_advisory_xact_lock(hashtextextended(:k, 2))"), {"k": tenant})
            today, total = conn.execute(text(
                "SELECT count(*) FILTER (WHERE created_at > now() - interval '1 day'), "
                "coalesce(sum(size) FILTER (WHERE status <> 'rejected'), 0) FROM imports")).one()
            if today >= settings.max_imports_per_day or total + v.size > settings.max_total_bytes:
                raise ev.EnvelopeError("quota_exceeded")
            row = str(uuid.uuid4())
            inserted = conn.execute(text(
                "INSERT INTO imports(tenant_id,id,import_id,sender,collection_id,content_sha256,size,status) "
                "VALUES (:t,:id,:imp,:s,:c,:h,:n,'quarantined') ON CONFLICT (tenant_id, import_id) DO NOTHING"),
                {"t": tenant, "id": row, "imp": v.import_id, "s": v.sender, "c": v.collection_id,
                 "h": v.content_sha256, "n": v.size}).rowcount
            if not inserted:
                raise ev.EnvelopeError("replayed")
            # title and format are signed claims needed at parse time; they travel inside the ciphertext
            header = json.dumps({"title": v.title, "fmt": v.fmt}).encode()
            blob = enc.encrypt(ring, enc.Context(tenant, row, 1, "document"),
                               len(header).to_bytes(4, "big") + header + v.content)
            settings.quarantine_dir.mkdir(parents=True, exist_ok=True, mode=0o700)
            enc.write_private(settings.quarantine_dir / row, blob)
            audit.append(conn, tenant, actor=f"sender:{v.sender}", action="import.accept",
                         resource=f"import:{row}", detail={"fmt": v.fmt})
        return row
    except ev.EnvelopeError as e:
        with tenant_tx(engine, tenant) as conn:
            audit.append(conn, tenant, actor="sender:unverified", action="import.accept", resource="import:none",
                         decision="deny", result="rejected", detail={"reason": e.code})
        raise


def _chunks(segments: list[dict]):
    for s in segments:
        rest = s["text"]
        while rest:
            if len(rest) <= CHUNK_CHARS:
                cut = len(rest)
            else:
                cut = rest.rfind(" ", CHUNK_CHARS // 2, CHUNK_CHARS)
                cut = cut if cut > 0 else CHUNK_CHARS
            piece, rest = rest[:cut].strip(), rest[cut:].strip()
            if piece:
                yield s["locator"], piece


def process(engine: Engine, settings: Settings, ring: enc.KeyRing, row: str) -> str | None:
    """Parse one quarantined import. Returns the new document version id, or None if rejected."""
    tenant = settings.tenant_id
    path = settings.quarantine_dir / str(uuid.UUID(row))
    with tenant_tx(engine, tenant) as conn:
        imp = conn.execute(text("SELECT * FROM imports WHERE id=:i AND status='quarantined' FOR UPDATE"),
                           {"i": row}).one_or_none()
        if imp is None:
            raise LookupError("no quarantined import with that id")
        try:
            plain = enc.decrypt(ring, enc.Context(tenant, row, 1, "document"), path.read_bytes())
            n = int.from_bytes(plain[:4], "big")
            header, content = json.loads(plain[4:4 + n]), plain[4 + n:]
            chunks = list(_chunks(sandbox.parse(content, header["fmt"], settings)))
            if len(chunks) > MAX_CHUNKS:
                raise sandbox.ParseError("too_many_chunks")
            reason = None
        except sandbox.ParseError as e:
            if e.code == "isolation_unavailable":
                raise  # deployment fault: leave the file quarantined
            reason = e.code
        if reason:
            conn.execute(text("UPDATE imports SET status='rejected', reason=:r WHERE id=:i"),
                         {"r": reason, "i": row})
            audit.append(conn, tenant, actor="system:parser", action="import.parse", resource=f"import:{row}",
                         decision="deny", result="rejected", detail={"reason": reason})
            version = None
        else:
            document, version = str(uuid.uuid4()), str(uuid.uuid4())
            conn.execute(text("INSERT INTO documents(tenant_id,id,collection_id,title) VALUES (:t,:i,:c,:n)"),
                         {"t": tenant, "i": document, "c": imp.collection_id, "n": header["title"]})
            conn.execute(text(
                "INSERT INTO document_versions(tenant_id,id,document_id,version,content_sha256,fmt,blob_ref,status) "
                "VALUES (:t,:i,:d,1,:h,:f,:b,'parsed')"),
                {"t": tenant, "i": version, "d": document, "h": imp.content_sha256, "f": header["fmt"], "b": row})
            conn.execute(text("INSERT INTO chunks(tenant_id,version_id,seq,locator,text) "
                              "VALUES (:t,:v,:s,CAST(:l AS jsonb),:x)"),
                         [{"t": tenant, "v": version, "s": i, "l": json.dumps(loc), "x": body}
                          for i, (loc, body) in enumerate(chunks)])
            conn.execute(text("UPDATE imports SET status='parsed', version_id=:v WHERE id=:i"),
                         {"v": version, "i": row})
            audit.append(conn, tenant, actor="system:parser", action="import.parse", resource=f"import:{row}",
                         detail={"chunks": len(chunks)})
    if version is None:
        path.unlink(missing_ok=True)
    return version
