import dataclasses
import uuid

import pytest
from sqlalchemy import text

from app.auth import service as auth
from app.authz import require
from app.config import BUILTIN_AAGUIDS, Settings
from app.db import make_engine, tenant_tx
from tests.authenticator import Passkey


@pytest.fixture()
def env(pg, tenants):
    s = Settings(database_url_app=pg["app"], tenant_id=tenants[0])
    e = make_engine(pg["app"])
    with tenant_tx(e, s.tenant_id) as c:
        owner, code = auth.new_user(c, s.tenant_id, "synthetic-owner", "owner", "operator")
    return e, s, owner, code


def register(e, s, code, key=None, **kw):
    key = key or Passkey()
    begin = auth.register_begin(e, s, code)
    auth.register_complete(e, s, code, begin["challenge_id"], key.create(begin["options"], **kw))
    return key


def login(e, s, key, **kw):
    begin = auth.login_begin(e, s)
    return auth.login_complete(e, s, begin["challenge_id"], key.get(begin["options"], **kw))


def sql(e, s, statement):
    with tenant_tx(e, s.tenant_id) as c:
        c.execute(text(statement))


def test_register_login_logout(env):
    e, s, owner, code = env
    token, csrf = login(e, s, register(e, s, code))
    who = auth.authenticate(e, s, token)
    assert who.user_id == owner and who.role == "owner" and who.csrf_ok(csrf) and not who.csrf_ok("x")
    with tenant_tx(e, s.tenant_id) as c:
        stored = str(c.execute(text("SELECT * FROM sessions")).all())
        assert token not in stored and csrf not in stored
    auth.logout(e, s, who)
    with pytest.raises(auth.AuthError):
        auth.authenticate(e, s, token)


def test_code_is_single_use_and_expires(env):
    e, s, _, code = env
    register(e, s, code)
    with pytest.raises(auth.AuthError):
        auth.register_begin(e, s, code)
    with tenant_tx(e, s.tenant_id) as c:
        _, other = auth.new_user(c, s.tenant_id, "u2", "student", "operator")
    sql(e, s, "UPDATE registration_codes SET expires_at = now() - interval '1 second'")
    with pytest.raises(auth.AuthError):
        auth.register_begin(e, s, other)


@pytest.mark.parametrize("aaguid", sorted(BUILTIN_AAGUIDS))
def test_every_builtin_model_registers_and_signs_in(env, aaguid):
    e, s, _, code = env
    login(e, s, register(e, s, code, Passkey(aaguid=aaguid)))


def test_synced_apple_passkey_is_accepted(env):
    """Documented limit: backup flags set and "hybrid" listed, as iCloud Keychain does."""
    e, s, _, code = env
    key = Passkey(aaguid="fbfc3007-154e-4ecc-8c0b-6e020557d7bd", transports=("internal", "hybrid"))
    register(e, s, code, key, flags=0x5D)
    login(e, s, key, flags=0x1D)


@pytest.mark.parametrize("kw", [
    {"attachment": "cross-platform"}, {"attachment": None},
    {"transports": ("usb",)}, {"transports": ("internal", "nfc")}, {"transports": ("hybrid",)}, {"transports": ()},
    {"aaguid": "00000000-0000-0000-0000-000000000000"},
    {"aaguid": "ea9b8d66-4d01-1d21-3ce4-b6b48cb575d4"},   # Google Password Manager
])
def test_registration_rejects_other_authenticators(env, kw):
    e, s, _, code = env
    with pytest.raises(auth.AuthError):
        register(e, s, code, Passkey(**kw))
    register(e, s, code)  # the refused attempt did not use up the invite


@pytest.mark.parametrize("attachment", ["cross-platform", None])
def test_login_rejects_non_platform_attachment(env, attachment):
    e, s, _, code = env
    key = register(e, s, code)
    key.attachment = attachment
    with pytest.raises(auth.AuthError):
        login(e, s, key)


@pytest.mark.parametrize("value", ["NULL", "'00000000-0000-0000-0000-000000000000'"])
def test_login_rejects_credential_registered_outside_policy(env, value):
    e, s, _, code = env
    key = register(e, s, code)
    sql(e, s, f"UPDATE webauthn_credentials SET aaguid = {value}")
    with pytest.raises(auth.AuthError):
        login(e, s, key)


def test_options_ask_for_the_built_in_authenticator(env):
    e, s, _, code = env
    options = auth.register_begin(e, s, code)["options"]
    assert options["authenticatorSelection"]["authenticatorAttachment"] == "platform"
    assert options["authenticatorSelection"]["userVerification"] == "required"
    assert options["hints"] == ["client-device"] and options["attestation"] == "direct"
    assert auth.login_begin(e, s)["options"]["hints"] == ["client-device"]


@pytest.mark.parametrize("kw", [{"origin": "https://evil.example"}, {"flags": 0x41}])
def test_registration_rejects_wrong_origin_or_no_user_verification(env, kw):
    e, s, _, code = env
    with pytest.raises(auth.AuthError):
        register(e, s, code, **kw)


@pytest.mark.parametrize("kw", [{"origin": "https://evil.example"}, {"flags": 0x01}])
def test_login_rejects_wrong_origin_or_no_user_verification(env, kw):
    e, s, _, code = env
    key = register(e, s, code)
    with pytest.raises(auth.AuthError):
        login(e, s, key, **kw)


def test_replay_forgery_and_counter(env):
    e, s, _, code = env
    key = register(e, s, code)
    begin = auth.login_begin(e, s)
    assertion = key.get(begin["options"])
    auth.login_complete(e, s, begin["challenge_id"], assertion)
    with pytest.raises(auth.AuthError):
        auth.login_complete(e, s, begin["challenge_id"], assertion)
    impostor = Passkey()
    impostor.id = key.id
    with pytest.raises(auth.AuthError):
        login(e, s, impostor)
    key.count = 0  # cloned authenticator: counter goes backwards
    with pytest.raises(auth.AuthError):
        login(e, s, key)


@pytest.mark.parametrize("statement", [
    "UPDATE sessions SET last_seen = now() - interval '16 minutes'",
    "UPDATE sessions SET expires_at = now() - interval '1 second'",
])
def test_session_timeouts(env, statement):
    e, s, _, code = env
    token, _ = login(e, s, register(e, s, code))
    sql(e, s, statement)
    with pytest.raises(auth.AuthError):
        auth.authenticate(e, s, token)


def test_deactivation_revokes_everything(env):
    e, s, owner, code = env
    uid, student_code = auth.create_user(e, s.tenant_id, actor_id=owner, username="st", role="student")
    key = register(e, s, student_code)
    token, _ = login(e, s, key)
    with pytest.raises(PermissionError):
        auth.create_user(e, s.tenant_id, actor_id=uid, username="x", role="owner")
    auth.deactivate_user(e, s.tenant_id, actor_id=owner, user_id=uid)
    for attempt in (lambda: auth.authenticate(e, s, token), lambda: login(e, s, key)):
        with pytest.raises(auth.AuthError):
            attempt()


def test_importer_credentials(env):
    e, s, owner, _ = env
    uid, code = auth.create_user(e, s.tenant_id, actor_id=owner, username="imp", role="importer")
    assert code is None
    with tenant_tx(e, s.tenant_id) as c:
        bearer = auth.new_api_credential(c, s.tenant_id, uid, "operator")
        with pytest.raises(ValueError):
            auth.new_api_credential(c, s.tenant_id, owner, "operator")
    assert auth.authenticate_importer(e, s, bearer) == uid
    for bad in (bearer + "x", "junk", f"{uuid.uuid4()}.abc"):
        with pytest.raises(auth.AuthError):
            auth.authenticate_importer(e, s, bad)
    with pytest.raises(auth.AuthError):
        auth.authenticate_importer(e, dataclasses.replace(s, tenant_id=str(uuid.uuid4())), bearer)
    auth.deactivate_user(e, s.tenant_id, actor_id=owner, user_id=uid)
    with pytest.raises(auth.AuthError):
        auth.authenticate_importer(e, s, bearer)


def test_membership_scoping(env):
    e, s, owner, _ = env
    editor, _ = auth.create_user(e, s.tenant_id, actor_id=owner, username="ed", role="editor")
    cid = str(uuid.uuid4())
    with tenant_tx(e, s.tenant_id) as c:
        c.execute(text("INSERT INTO collections(tenant_id,id,name) VALUES (:t,:i,'c')"),
                  {"t": s.tenant_id, "i": cid})
        assert require(c, owner, ("owner", "editor"), cid) == "owner"
        with pytest.raises(PermissionError):
            require(c, editor, ("editor",), cid)
        c.execute(text("INSERT INTO collection_members VALUES (:t,:u,:c)"), {"t": s.tenant_id, "u": editor, "c": cid})
        assert require(c, editor, ("editor",), cid) == "editor"
