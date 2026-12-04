"""Invite-only passkey (WebAuthn) registration and login, sessions, importer credentials.

Only Mac (Touch ID) and Windows (Windows Hello) built-in authenticators are accepted: see
`_require_builtin` and docs/AUTHENTICATORS.md. This is a policy filter on what the client reports,
not proof of hardware.

Signature and attestation parsing is done by the `webauthn` library. User verification is required.
Login is usernameless (discoverable credentials), so it does not reveal which accounts exist.
Registration codes, session tokens, CSRF tokens and importer secrets are 256-bit random values and
only their SHA-256 is stored. Challenges are deleted on first use, whether or not it succeeds.

Not enforced: attestation trust. No root certificates are checked, so software that imitates an
allowed authenticator is accepted. Hardware-key and AAL requirements (release gate G05) are NOT
ASSESSED.
"""
from __future__ import annotations

import hashlib
import hmac
import json
import secrets
import uuid
from dataclasses import dataclass

import webauthn
from sqlalchemy import Connection, text
from sqlalchemy.engine import Engine
from webauthn.helpers.structs import (AttestationConveyancePreference, AuthenticatorAttachment,
                                      AuthenticatorSelectionCriteria, PublicKeyCredentialHint,
                                      ResidentKeyRequirement, UserVerificationRequirement)

from app.audit import log as audit
from app.authz import require
from app.config import Settings
from app.db import tenant_tx

ROLES = ("owner", "editor", "student", "importer")
CODE_HOURS = 24
CHALLENGE_SECONDS = 300


class AuthError(Exception):
    """Deliberately carries no detail for the client."""


@dataclass(frozen=True)
class Principal:
    user_id: str
    role: str
    username: str
    session_id: str
    csrf_hash: bytes

    def csrf_ok(self, token: str) -> bool:
        return hmac.compare_digest(_hash(token), self.csrf_hash)


def _hash(value: str) -> bytes:
    return hashlib.sha256(value.encode()).digest()


def _audit(conn, tenant, actor, action, resource, **kw):
    audit.append(conn, tenant, actor=actor, action=action, resource=resource, **kw)


# --- accounts ---------------------------------------------------------------------------------

def new_user(conn: Connection, tenant: str, username: str, role: str, actor: str) -> tuple[str, str | None]:
    """Unchecked primitive for `create_user` and the local operator tool. Returns (id, registration code)."""
    if role not in ROLES or not (1 <= len(username) <= 64 and username.isprintable()):
        raise ValueError("bad username or role")
    user_id = str(uuid.uuid4())
    conn.execute(text("INSERT INTO users(tenant_id,id,username,role) VALUES (:t,:i,:n,:r)"),
                 {"t": tenant, "i": user_id, "n": username, "r": role})
    code = None if role == "importer" else new_code(conn, tenant, user_id)
    _audit(conn, tenant, actor, "user.create", f"user:{user_id}")
    return user_id, code


def new_code(conn: Connection, tenant: str, user_id: str) -> str:
    code = secrets.token_urlsafe(32)
    conn.execute(text("UPDATE registration_codes SET used=true WHERE user_id=:u"), {"u": user_id})
    conn.execute(text("INSERT INTO registration_codes(tenant_id,user_id,code_hash,expires_at) "
                      "VALUES (:t,:u,:h, now() + make_interval(hours => :n))"),
                 {"t": tenant, "u": user_id, "h": _hash(code).hex(), "n": CODE_HOURS})
    return code


def create_user(engine: Engine, tenant: str, *, actor_id: str, username: str, role: str):
    with tenant_tx(engine, tenant) as conn:
        require(conn, actor_id, ("owner",))
        return new_user(conn, tenant, username, role, f"user:{actor_id}")


def revoke_access(conn: Connection, user_id: str) -> None:
    for sql in ("UPDATE sessions SET revoked=true WHERE user_id=:u",
                "UPDATE api_credentials SET active=false WHERE user_id=:u",
                "UPDATE registration_codes SET used=true WHERE user_id=:u",
                "DELETE FROM webauthn_challenges WHERE user_id=:u",
                "DELETE FROM webauthn_credentials WHERE user_id=:u"):
        conn.execute(text(sql), {"u": user_id})


def deactivate_user(engine: Engine, tenant: str, *, actor_id: str, user_id: str) -> None:
    with tenant_tx(engine, tenant) as conn:
        require(conn, actor_id, ("owner",))
        if actor_id == user_id:
            raise ValueError("cannot deactivate yourself")
        if not conn.execute(text("UPDATE users SET active=false WHERE id=:u"), {"u": user_id}).rowcount:
            raise LookupError("no such user")
        revoke_access(conn, user_id)
        _audit(conn, tenant, f"user:{actor_id}", "user.deactivate", f"user:{user_id}")


# --- WebAuthn ---------------------------------------------------------------------------------

def _challenge(conn: Connection, tenant: str, user_id: str | None, purpose: str) -> tuple[str, bytes]:
    cid, value = str(uuid.uuid4()), secrets.token_bytes(32)
    conn.execute(text("DELETE FROM webauthn_challenges WHERE expires_at < now()"))
    conn.execute(text("INSERT INTO webauthn_challenges(tenant_id,id,user_id,purpose,challenge,expires_at) "
                      "VALUES (:t,:i,:u,:p,:c, now() + make_interval(secs => :s))"),
                 {"t": tenant, "i": cid, "u": user_id, "p": purpose, "c": value, "s": CHALLENGE_SECONDS})
    return cid, value


def _consume(engine: Engine, tenant: str, challenge_id: str, purpose: str):
    """Own transaction, so a failed ceremony cannot be retried against the same challenge."""
    with tenant_tx(engine, tenant) as conn:
        row = conn.execute(text("DELETE FROM webauthn_challenges WHERE id=:i AND purpose=:p "
                                "RETURNING user_id, challenge, expires_at > now() AS live"),
                           {"i": _uuid(challenge_id), "p": purpose}).one_or_none()
    if row is None or not row.live:
        raise AuthError
    return row


def _uuid(value: str) -> str:
    try:
        return str(uuid.UUID(value))
    except (ValueError, TypeError, AttributeError):
        raise AuthError from None


def _code_user(conn: Connection, code: str):
    row = conn.execute(text(
        "SELECT r.id AS code_id, u.id AS user_id, u.username FROM registration_codes r "
        "JOIN users u ON u.tenant_id=r.tenant_id AND u.id=r.user_id "
        "WHERE r.code_hash=:h AND NOT r.used AND r.expires_at > now() AND u.active"),
        {"h": _hash(code).hex()}).one_or_none()
    if row is None:
        raise AuthError
    return row


def _require_builtin(credential: dict, *, registering: bool) -> None:
    """Reject responses the browser reports as coming from a security key or another device.

    Both values are outside the signed data, so a modified client can send anything.
    """
    if credential.get("authenticatorAttachment") != "platform":
        raise AuthError
    if registering:
        response = credential.get("response")
        transports = response.get("transports") if isinstance(response, dict) else None
        # "hybrid" is also listed by synced Apple passkeys; "internal" must be there
        if (not isinstance(transports, list) or "internal" not in transports
                or any(t not in ("internal", "hybrid") for t in transports)):
            raise AuthError


def register_begin(engine: Engine, settings: Settings, code: str) -> dict:
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        user = _code_user(conn, code)
        cid, value = _challenge(conn, tenant, str(user.user_id), "register")
    options = webauthn.generate_registration_options(
        rp_id=settings.rp_id, rp_name=settings.rp_name, user_id=user.user_id.bytes, user_name=user.username,
        challenge=value, attestation=AttestationConveyancePreference.DIRECT,  # so the AAGUID is not zeroed
        hints=[PublicKeyCredentialHint.CLIENT_DEVICE], authenticator_selection=AuthenticatorSelectionCriteria(
            authenticator_attachment=AuthenticatorAttachment.PLATFORM,
            resident_key=ResidentKeyRequirement.REQUIRED, user_verification=UserVerificationRequirement.REQUIRED))
    return {"challenge_id": cid, "options": json.loads(webauthn.options_to_json(options))}


def register_complete(engine: Engine, settings: Settings, code: str, challenge_id: str, credential: dict) -> None:
    tenant = settings.tenant_id
    challenge = _consume(engine, tenant, challenge_id, "register")
    with tenant_tx(engine, tenant) as conn:
        user = _code_user(conn, code)
        if user.user_id != challenge.user_id:
            raise AuthError
        try:
            result = webauthn.verify_registration_response(
                credential=credential, expected_challenge=bytes(challenge.challenge),
                expected_rp_id=settings.rp_id, expected_origin=settings.origin, require_user_verification=True)
        except Exception:
            raise AuthError from None
        _require_builtin(credential, registering=True)
        if result.aaguid not in settings.allowed_aaguids:
            raise AuthError
        if not conn.execute(text("UPDATE registration_codes SET used=true WHERE id=:i AND NOT used"),
                            {"i": user.code_id}).rowcount:
            raise AuthError
        if not conn.execute(text(
                "INSERT INTO webauthn_credentials(tenant_id,user_id,credential_id,public_key,sign_count,aaguid) "
                "VALUES (:t,:u,:c,:k,:n,:a) ON CONFLICT (tenant_id, credential_id) DO NOTHING"),
                {"t": tenant, "u": user.user_id, "c": result.credential_id,
                 "k": result.credential_public_key, "n": result.sign_count, "a": result.aaguid}).rowcount:
            raise AuthError
        _audit(conn, tenant, f"user:{user.user_id}", "auth.register", f"user:{user.user_id}")


def login_begin(engine: Engine, settings: Settings) -> dict:
    with tenant_tx(engine, settings.tenant_id) as conn:
        cid, value = _challenge(conn, settings.tenant_id, None, "login")
    options = webauthn.generate_authentication_options(
        rp_id=settings.rp_id, challenge=value, user_verification=UserVerificationRequirement.REQUIRED)
    public_key = json.loads(webauthn.options_to_json(options))
    public_key["hints"] = ["client-device"]  # the library has no parameter for this on login
    return {"challenge_id": cid, "options": public_key}


def login_complete(engine: Engine, settings: Settings, challenge_id: str, credential: dict) -> tuple[str, str]:
    """Returns (session token, CSRF token)."""
    tenant = settings.tenant_id
    challenge = _consume(engine, tenant, challenge_id, "login")
    try:
        raw_id = webauthn.base64url_to_bytes(credential["rawId"])
    except Exception:
        raise AuthError from None
    _require_builtin(credential, registering=False)
    with tenant_tx(engine, tenant) as conn:
        row = conn.execute(text(
            "SELECT c.id, c.user_id, c.public_key, c.sign_count, c.aaguid FROM webauthn_credentials c "
            "JOIN users u ON u.tenant_id=c.tenant_id AND u.id=c.user_id "
            "WHERE c.credential_id=:c AND u.active AND u.role <> 'importer' FOR UPDATE OF c"),
            {"c": raw_id}).one_or_none()
        if row is None or str(row.aaguid) not in settings.allowed_aaguids:
            raise AuthError
        try:
            result = webauthn.verify_authentication_response(
                credential=credential, expected_challenge=bytes(challenge.challenge),
                expected_rp_id=settings.rp_id, expected_origin=settings.origin,
                credential_public_key=bytes(row.public_key), credential_current_sign_count=row.sign_count,
                require_user_verification=True)
        except Exception:
            raise AuthError from None
        conn.execute(text("UPDATE webauthn_credentials SET sign_count=:n WHERE id=:i"),
                     {"n": result.new_sign_count, "i": row.id})
        token, csrf = secrets.token_urlsafe(32), secrets.token_urlsafe(32)
        conn.execute(text(
            "INSERT INTO sessions(tenant_id,user_id,token_hash,csrf_hash,expires_at) "
            "VALUES (:t,:u,:h,:c, now() + make_interval(secs => :s))"),
            {"t": tenant, "u": row.user_id, "h": _hash(token), "c": _hash(csrf),
             "s": settings.session_absolute_seconds})
        _audit(conn, tenant, f"user:{row.user_id}", "auth.login", f"user:{row.user_id}")
    return token, csrf


# --- sessions ---------------------------------------------------------------------------------

def authenticate(engine: Engine, settings: Settings, token: str) -> Principal:
    with tenant_tx(engine, settings.tenant_id) as conn:
        row = conn.execute(text(
            "UPDATE sessions s SET last_seen=now() FROM users u "
            "WHERE s.token_hash=:h AND NOT s.revoked AND s.expires_at > now() "
            "AND s.last_seen > now() - make_interval(secs => :idle) "
            "AND u.tenant_id=s.tenant_id AND u.id=s.user_id AND u.active "
            "RETURNING s.id, s.csrf_hash, u.id AS user_id, u.role, u.username"),
            {"h": _hash(token), "idle": settings.session_idle_seconds}).one_or_none()
    if row is None:
        raise AuthError
    return Principal(str(row.user_id), row.role, row.username, str(row.id), bytes(row.csrf_hash))


def logout(engine: Engine, settings: Settings, who: Principal) -> None:
    with tenant_tx(engine, settings.tenant_id) as conn:
        conn.execute(text("UPDATE sessions SET revoked=true WHERE id=:i"), {"i": who.session_id})
        _audit(conn, settings.tenant_id, f"user:{who.user_id}", "auth.logout", f"user:{who.user_id}")


# --- importer credentials ---------------------------------------------------------------------

def new_api_credential(conn: Connection, tenant: str, user_id: str, actor: str) -> str:
    if conn.execute(text("SELECT role FROM users WHERE id=:u AND active"), {"u": user_id}).scalar() != "importer":
        raise ValueError("credentials are issued to active importers only")
    cid, secret = str(uuid.uuid4()), secrets.token_urlsafe(32)
    conn.execute(text("INSERT INTO api_credentials(tenant_id,id,user_id,secret_hash) VALUES (:t,:i,:u,:h)"),
                 {"t": tenant, "i": cid, "u": user_id, "h": _hash(secret).hex()})
    _audit(conn, tenant, actor, "credential.create", f"credential:{cid}")
    return f"{cid}.{secret}"


def authenticate_importer(engine: Engine, settings: Settings, bearer: str) -> str:
    cid, _, secret = bearer.partition(".")
    with tenant_tx(engine, settings.tenant_id) as conn:
        row = conn.execute(text(
            "SELECT a.user_id, a.secret_hash FROM api_credentials a "
            "JOIN users u ON u.tenant_id=a.tenant_id AND u.id=a.user_id "
            "WHERE a.id=:i AND a.active AND u.active AND u.role='importer'"), {"i": _uuid(cid)}).one_or_none()
    if row is None or not hmac.compare_digest(row.secret_hash, _hash(secret).hex()):
        raise AuthError
    return str(row.user_id)
