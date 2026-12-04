"""Signed import envelope, version 1.

An envelope is three byte strings: `manifest` (JSON), `signature` (Ed25519) and `content`.
The signature covers DOMAIN + the manifest bytes exactly as transmitted, so there is no
canonicalisation step to disagree about. The manifest binds the content by SHA-256 and size.

Order of checks: size bounds, strict parse, sender key lookup, signature, then every claim.
Nothing in the manifest is acted on before the signature verifies except `sender`, which only
selects the candidate public key. A valid signature authenticates the sender; the content stays
untrusted.
"""
from __future__ import annotations

import hashlib
import json
import re
import uuid
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from typing import Callable

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey, Ed25519PublicKey

SCHEMA = "studio.envelope/1"
DOMAIN = b"studio.envelope/1\x00"
FORMATS = ("pdf", "docx", "txt", "csv")
MAX_MANIFEST_BYTES = 4096
FIELDS = {"schema", "sender", "recipient", "collection_id", "import_id", "created", "expires",
          "content_sha256", "size", "fmt", "title"}
_SENDER = re.compile(r"[A-Za-z0-9._-]{1,64}")
_TS = re.compile(r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z")
_HEX64 = re.compile(r"[0-9a-f]{64}")


class EnvelopeError(Exception):
    """`code` is a fixed identifier, safe to log. It never contains manifest data."""

    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


@dataclass(frozen=True)
class Verified:
    sender: str
    collection_id: str
    import_id: str
    content_sha256: bytes
    size: int
    fmt: str
    title: str
    content: bytes


def _no_duplicates(pairs):
    keys = [k for k, _ in pairs]
    if len(keys) != len(set(keys)):
        raise EnvelopeError("manifest_duplicate_key")
    return dict(pairs)


def _canonical_uuid(value: object) -> str:
    try:
        if isinstance(value, str) and str(uuid.UUID(value)) == value:
            return value
    except ValueError:
        pass
    raise EnvelopeError("bad_uuid")


def _timestamp(value: object) -> datetime:
    if isinstance(value, str) and _TS.fullmatch(value):
        try:
            return datetime.strptime(value, "%Y-%m-%dT%H:%M:%SZ").replace(tzinfo=timezone.utc)
        except ValueError:
            pass
    raise EnvelopeError("bad_timestamp")


def verify(manifest: bytes, signature: bytes, content: bytes, *,
           lookup_key: Callable[[str], bytes | None], recipient: str, now: datetime,
           max_content_bytes: int, max_lifetime_seconds: int, clock_skew_seconds: int) -> Verified:
    if len(manifest) > MAX_MANIFEST_BYTES:
        raise EnvelopeError("manifest_too_large")
    if len(content) > max_content_bytes:
        raise EnvelopeError("content_too_large")
    try:
        m = json.loads(manifest.decode("utf-8"), object_pairs_hook=_no_duplicates)
    except EnvelopeError:
        raise
    except (ValueError, RecursionError):
        raise EnvelopeError("manifest_not_json") from None
    if not isinstance(m, dict) or set(m) != FIELDS:
        raise EnvelopeError("manifest_fields")
    sender = m["sender"]
    if not isinstance(sender, str) or not _SENDER.fullmatch(sender):
        raise EnvelopeError("bad_sender")
    key = lookup_key(sender)
    if key is None:
        raise EnvelopeError("unknown_sender")
    try:
        Ed25519PublicKey.from_public_bytes(bytes(key)).verify(signature, DOMAIN + manifest)
    except (InvalidSignature, ValueError):
        raise EnvelopeError("bad_signature") from None

    if m["schema"] != SCHEMA:
        raise EnvelopeError("unsupported_schema")
    if m["recipient"] != recipient:
        raise EnvelopeError("wrong_recipient")
    created, expires = _timestamp(m["created"]), _timestamp(m["expires"])
    skew = timedelta(seconds=clock_skew_seconds)
    if expires <= created or (expires - created).total_seconds() > max_lifetime_seconds:
        raise EnvelopeError("bad_lifetime")
    if created > now + skew:
        raise EnvelopeError("not_yet_valid")
    if now > expires + skew:
        raise EnvelopeError("expired")
    if m["fmt"] not in FORMATS:
        raise EnvelopeError("unsupported_format")
    title = m["title"]
    if not isinstance(title, str) or not 1 <= len(title) <= 200 or not title.isprintable():
        raise EnvelopeError("bad_title")
    size = m["size"]
    if type(size) is not int or size != len(content) or size == 0:
        raise EnvelopeError("size_mismatch")
    digest = hashlib.sha256(content).digest()
    declared = m["content_sha256"]
    if not isinstance(declared, str) or not _HEX64.fullmatch(declared) or bytes.fromhex(declared) != digest:
        raise EnvelopeError("hash_mismatch")
    return Verified(sender=sender, collection_id=_canonical_uuid(m["collection_id"]),
                    import_id=_canonical_uuid(m["import_id"]), content_sha256=digest, size=size,
                    fmt=m["fmt"], title=title, content=content)


def build(private_key: Ed25519PrivateKey, *, sender: str, recipient: str, collection_id: str,
          content: bytes, fmt: str, title: str, now: datetime | None = None,
          lifetime_seconds: int = 3600, import_id: str | None = None) -> tuple[bytes, bytes]:
    """Sender side: returns (manifest, signature) for `content`."""
    now = (now or datetime.now(timezone.utc)).replace(microsecond=0)
    stamp = "%Y-%m-%dT%H:%M:%SZ"
    manifest = json.dumps({
        "schema": SCHEMA, "sender": sender, "recipient": recipient, "collection_id": collection_id,
        "import_id": import_id or str(uuid.uuid4()), "created": now.strftime(stamp),
        "expires": (now + timedelta(seconds=lifetime_seconds)).strftime(stamp),
        "content_sha256": hashlib.sha256(content).hexdigest(), "size": len(content),
        "fmt": fmt, "title": title,
    }, sort_keys=True, separators=(",", ":")).encode()
    return manifest, private_key.sign(DOMAIN + manifest)
