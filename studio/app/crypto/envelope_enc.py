"""Envelope encryption: AES-256-GCM from `cryptography`, one random DEK per object, DEK wrapped by a KEK.

The context (tenant, object id, version, purpose) is authenticated as associated data on both the
wrapped DEK and the ciphertext, so a blob moved to another tenant, object or purpose does not open.

Limits, stated plainly: KEKs here are software keys in 0600 files, not HSM or TPM backed, and the
library build is not asserted to be FIPS 140-3 validated. Release gate G06 is NOT ASSESSED.
Random 96-bit wrap nonces bound each KEK to well under 2^32 wraps; rotate long before that.
"""
from __future__ import annotations

import json
import os
import re
import secrets
import stat
import uuid
from dataclasses import dataclass
from pathlib import Path

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

MAGIC = b"STU1"
PURPOSES = ("document", "backup", "audit")
_KEK_ID = re.compile(r"[0-9a-f]{16}")


class CryptoError(Exception):
    pass


@dataclass(frozen=True)
class Context:
    tenant_id: str
    object_id: str
    version: int
    purpose: str

    def aad(self, kek_id: str, layer: str) -> bytes:
        if self.purpose not in PURPOSES:
            raise CryptoError("unknown purpose")
        return json.dumps(["studio.enc/1", layer, kek_id, str(self.tenant_id), str(self.object_id),
                           int(self.version), self.purpose], separators=(",", ":")).encode()


class KeyRing:
    """KEKs for one purpose: <root>/<purpose>/<kek_id>.key plus a `current` pointer. No plaintext fallback."""

    def __init__(self, root: Path, purpose: str):
        if purpose not in PURPOSES:
            raise CryptoError("unknown purpose")
        self.purpose = purpose
        self.dir = Path(root) / purpose

    def create_key(self) -> str:
        """Add a new KEK and make it current (also the rotation step). Old keys are kept for reading."""
        self.dir.mkdir(parents=True, exist_ok=True, mode=0o700)
        kek_id = secrets.token_hex(8)
        write_private(self.dir / f"{kek_id}.key", secrets.token_bytes(32))
        write_private(self.dir / "current", kek_id.encode(), replace=True)
        return kek_id

    def current_id(self) -> str:
        try:
            return (self.dir / "current").read_text()
        except OSError:
            raise CryptoError("no current key") from None

    def key(self, kek_id: str) -> bytes:
        if not _KEK_ID.fullmatch(kek_id):
            raise CryptoError("bad key id")
        path = self.dir / f"{kek_id}.key"
        try:
            if stat.S_IMODE(path.stat().st_mode) & 0o077:
                raise CryptoError("key file permissions too open")
            raw = path.read_bytes()
        except OSError:
            raise CryptoError("unknown key") from None
        if len(raw) != 32:
            raise CryptoError("bad key length")
        return raw


def write_private(path: Path, data: bytes, *, replace: bool = False) -> None:
    """Atomic 0600 write. Without `replace`, an existing file is never overwritten."""
    tmp = path.with_name(f".{uuid.uuid4().hex}.tmp")
    fd = os.open(tmp, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    try:
        with os.fdopen(fd, "wb") as f:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        if replace:
            os.replace(tmp, path)
        else:
            os.link(tmp, path)
    finally:
        tmp.unlink(missing_ok=True)


def _pack(header: dict, body: bytes) -> bytes:
    raw = json.dumps(header, separators=(",", ":")).encode()
    return MAGIC + len(raw).to_bytes(2, "big") + raw + body


def _unpack(blob: bytes) -> tuple[str, bytes, bytes, bytes, bytes]:
    try:
        if blob[:4] != MAGIC:
            raise ValueError
        n = int.from_bytes(blob[4:6], "big")
        h = json.loads(blob[6:6 + n])
        return (str(h["kek"]), bytes.fromhex(h["wn"]), bytes.fromhex(h["wk"]), bytes.fromhex(h["n"]),
                blob[6 + n:])
    except (ValueError, KeyError, TypeError):
        raise CryptoError("malformed blob") from None


def encrypt(ring: KeyRing, ctx: Context, plaintext: bytes) -> bytes:
    if ctx.purpose != ring.purpose:
        raise CryptoError("key purpose mismatch")
    kek_id = ring.current_id()
    dek, wrap_nonce, nonce = AESGCM.generate_key(256), os.urandom(12), os.urandom(12)
    wrapped = AESGCM(ring.key(kek_id)).encrypt(wrap_nonce, dek, ctx.aad(kek_id, "dek"))
    body = AESGCM(dek).encrypt(nonce, plaintext, ctx.aad(kek_id, "data"))
    return _pack({"kek": kek_id, "wn": wrap_nonce.hex(), "wk": wrapped.hex(), "n": nonce.hex()}, body)


def decrypt(ring: KeyRing, ctx: Context, blob: bytes) -> bytes:
    if ctx.purpose != ring.purpose:
        raise CryptoError("key purpose mismatch")
    kek_id, wrap_nonce, wrapped, nonce, body = _unpack(blob)
    kek = ring.key(kek_id)
    try:
        dek = AESGCM(kek).decrypt(wrap_nonce, wrapped, ctx.aad(kek_id, "dek"))
        return AESGCM(dek).decrypt(nonce, body, ctx.aad(kek_id, "data"))
    except (InvalidTag, ValueError):
        raise CryptoError("authentication failed") from None
