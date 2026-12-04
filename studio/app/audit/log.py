"""Hash-chained audit log with signed head checkpoints.

Each row hashes its own fields plus the previous row's hash. Appends are serialised per tenant with a
transaction-scoped advisory lock, so `seq` order is chain order. The runtime role can only INSERT and
SELECT.

What this detects: edits, reordering and deletion inside the chain; with a checkpoint, also truncation
of the tail and a full rewrite up to the checkpoint. What it does not do: prevent anything, or protect
against someone who holds both database admin rights and the checkpoint signing key. Checkpoints are
written to a local directory; shipping them off host is a deployment task that is not built.

Entries carry identifiers only. `detail` accepts a fixed set of keys with short token values, so
document text, prompts, answers and secrets cannot be logged through it.
"""
from __future__ import annotations

import hashlib
import json
import re
from datetime import datetime, timezone
from pathlib import Path

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey, Ed25519PublicKey
from sqlalchemy import Connection, text

from app.crypto.envelope_enc import write_private

GENESIS = bytes(32)
DETAIL_KEYS = {"reason", "count", "rejected", "model_sha256", "chunks", "qtype", "fmt"}
_TOKEN = re.compile(r"[A-Za-z0-9_.:/-]{1,128}")
_CHECKPOINT_DOMAIN = b"studio.audit.checkpoint/1\x00"


class AuditError(Exception):
    pass


def _token(value: str) -> str:
    if not isinstance(value, str) or not _TOKEN.fullmatch(value):
        raise AuditError("audit field is not a short token")
    return value


def _digest(tenant_id, ts: datetime, actor, action, resource, decision, result, detail, prev: bytes) -> bytes:
    body = [str(tenant_id), ts.astimezone(timezone.utc).isoformat(timespec="microseconds"), actor, action,
            resource, decision, result, detail, prev.hex()]
    return hashlib.sha256(json.dumps(body, sort_keys=True, separators=(",", ":")).encode()).digest()


def _lock(conn: Connection, tenant_id: str) -> None:
    conn.execute(text("SELECT pg_advisory_xact_lock(hashtextextended(:k, 1))"), {"k": f"audit:{tenant_id}"})


def append(conn: Connection, tenant_id: str, *, actor: str, action: str, resource: str,
           decision: str = "allow", result: str = "ok", detail: dict | None = None) -> bytes:
    """Append inside the caller's tenant transaction, so the entry commits with the action it records."""
    detail = dict(detail or {})
    for k, v in detail.items():
        if k not in DETAIL_KEYS or not (type(v) is int or isinstance(v, str)):
            raise AuditError("detail key or type not allowed")
        if isinstance(v, str):
            _token(v)
    fields = [_token(x) for x in (actor, action, resource, decision, result)]
    _lock(conn, tenant_id)
    prev = conn.execute(text("SELECT hash FROM audit_log ORDER BY seq DESC LIMIT 1")).scalar()
    prev = bytes(prev) if prev is not None else GENESIS
    ts = datetime.now(timezone.utc)
    h = _digest(tenant_id, ts, *fields, detail, prev)
    conn.execute(text(
        "INSERT INTO audit_log(tenant_id,ts,actor,action,resource,decision,result,detail,prev_hash,hash) "
        "VALUES (:t,:ts,:actor,:action,:resource,:decision,:result,CAST(:detail AS jsonb),:prev,:h)"),
        {"t": str(tenant_id), "ts": ts, "actor": actor, "action": action, "resource": resource,
         "decision": decision, "result": result, "detail": json.dumps(detail), "prev": prev, "h": h})
    return h


def verify_chain(conn: Connection, tenant_id: str) -> list[bytes]:
    """Recompute the whole chain. Returns the hashes in order; raises on the first break."""
    prev, hashes = GENESIS, []
    # per-statement option: Connection.execution_options would leave the whole connection streaming
    rows = conn.execute(text(
        "SELECT seq,ts,actor,action,resource,decision,result,detail,prev_hash,hash FROM audit_log "
        "WHERE tenant_id=:t ORDER BY seq"), {"t": str(tenant_id)}, execution_options={"stream_results": True})
    for r in rows:
        if bytes(r.prev_hash) != prev:
            raise AuditError(f"chain broken before seq {r.seq}")
        expect = _digest(tenant_id, r.ts, r.actor, r.action, r.resource, r.decision, r.result, r.detail, prev)
        if bytes(r.hash) != expect:
            raise AuditError(f"entry altered at seq {r.seq}")
        prev = expect
        hashes.append(expect)
    return hashes


def checkpoint(conn: Connection, tenant_id: str, signing_key: Ed25519PrivateKey, directory: Path) -> Path:
    _lock(conn, tenant_id)
    hashes = verify_chain(conn, tenant_id)
    body = json.dumps({"tenant": str(tenant_id), "count": len(hashes),
                       "head": (hashes[-1] if hashes else GENESIS).hex(),
                       "ts": datetime.now(timezone.utc).isoformat()}, sort_keys=True)
    doc = json.dumps({"body": body, "sig": signing_key.sign(_CHECKPOINT_DOMAIN + body.encode()).hex()})
    Path(directory).mkdir(parents=True, exist_ok=True, mode=0o700)
    path = Path(directory) / f"{tenant_id}-{len(hashes):012d}-{datetime.now(timezone.utc):%Y%m%dT%H%M%S%f}.json"
    write_private(path, doc.encode())
    return path


def verify_against_checkpoint(conn: Connection, tenant_id: str, path: Path, public_key: Ed25519PublicKey) -> None:
    try:
        doc = json.loads(Path(path).read_bytes())
        public_key.verify(bytes.fromhex(doc["sig"]), _CHECKPOINT_DOMAIN + doc["body"].encode())
        body = json.loads(doc["body"])
    except (InvalidSignature, ValueError, KeyError, TypeError, OSError):
        raise AuditError("checkpoint invalid") from None
    if body["tenant"] != str(tenant_id):
        raise AuditError("checkpoint belongs to another tenant")
    hashes = verify_chain(conn, tenant_id)
    n = body["count"]
    if len(hashes) < n:
        raise AuditError("log truncated since checkpoint")
    if (hashes[n - 1] if n else GENESIS).hex() != body["head"]:
        raise AuditError("history rewritten since checkpoint")
