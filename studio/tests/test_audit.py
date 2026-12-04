import threading

import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from sqlalchemy import create_engine, text

from app.audit import log
from app.db import make_engine, tenant_tx


@pytest.fixture()
def env(pg, tenants):
    a, b = tenants
    return make_engine(pg["app"]), create_engine(pg["su"], isolation_level="AUTOCOMMIT"), a, b


def add(e, t, n=3):
    for i in range(n):
        with tenant_tx(e, t) as c:
            log.append(c, t, actor="user:synthetic", action="test", resource=f"r:{i}", detail={"count": i})


def verify(e, t):
    with tenant_tx(e, t) as c:
        return log.verify_chain(c, t)


def tamper(su, sql, t):
    with su.connect() as c:  # superuser plays the attacker
        c.execute(text(sql), {"t": t})


def test_chain_verifies_and_is_per_tenant(env):
    e, _, a, b = env
    add(e, a)
    add(e, b, 2)
    assert len(verify(e, a)) == 3 and len(verify(e, b)) == 2


@pytest.mark.parametrize("sql", [
    "UPDATE audit_log SET result='x' WHERE tenant_id=:t AND resource='r:1'",
    "UPDATE audit_log SET detail='{\"count\": 9}' WHERE tenant_id=:t AND resource='r:1'",
    "DELETE FROM audit_log WHERE tenant_id=:t AND resource='r:1'",
    "DELETE FROM audit_log WHERE tenant_id=:t AND resource='r:0'",
])
def test_tampering_detected(env, sql):
    e, su, a, _ = env
    add(e, a)
    tamper(su, sql, a)
    with pytest.raises(log.AuditError):
        verify(e, a)


def test_checkpoint_detects_tail_truncation_and_forgery(env, tmp_path):
    e, su, a, b = env
    key = Ed25519PrivateKey.generate()
    add(e, a)
    with tenant_tx(e, a) as c:
        cp = log.checkpoint(c, a, key, tmp_path)
    add(e, a, 1)
    with tenant_tx(e, a) as c:
        log.verify_against_checkpoint(c, a, cp, key.public_key())
        with pytest.raises(log.AuditError):
            log.verify_against_checkpoint(c, a, cp, Ed25519PrivateKey.generate().public_key())
    with tenant_tx(e, b) as c, pytest.raises(log.AuditError, match="another tenant"):
        log.verify_against_checkpoint(c, b, cp, key.public_key())
    tamper(su, "DELETE FROM audit_log WHERE tenant_id=:t AND seq IN "
               "(SELECT seq FROM audit_log WHERE tenant_id=:t ORDER BY seq DESC LIMIT 2)", a)
    verify(e, a)  # the chain alone cannot see a cut tail
    with tenant_tx(e, a) as c, pytest.raises(log.AuditError, match="truncated"):
        log.verify_against_checkpoint(c, a, cp, key.public_key())


def test_concurrent_appends_stay_linear(env):
    e, _, a, _ = env
    errors = []

    def worker():
        try:
            add(e, a, 10)
        except Exception as exc:
            errors.append(exc)

    threads = [threading.Thread(target=worker) for _ in range(5)]
    for t in threads:
        t.start()
    for t in threads:
        t.join()
    assert not errors and len(verify(e, a)) == 50


@pytest.mark.parametrize("kw", [
    {"detail": {"password": "x"}}, {"detail": {"reason": "free text with spaces"}},
    {"detail": {"reason": ["x"]}}, {"actor": "a b"}, {"resource": "x" * 200},
])
def test_content_cannot_be_logged(env, kw):
    e, _, a, _ = env
    args = dict(actor="u", action="test", resource="r")
    args.update(kw)
    with tenant_tx(e, a) as c, pytest.raises(log.AuditError):
        log.append(c, a, **args)
