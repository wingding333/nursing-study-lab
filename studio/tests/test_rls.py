import uuid
import pytest
from sqlalchemy import create_engine, text
from sqlalchemy.exc import DBAPIError, ProgrammingError
from app.db import tenant_tx, make_engine


def test_app_role_not_privileged(pg):
    e = create_engine(pg["app"])
    with e.connect() as c:
        r = c.execute(text("SELECT rolsuper, rolbypassrls FROM pg_roles WHERE rolname=current_user")).one()
        assert r == (False, False)
        owns = c.execute(text("SELECT count(*) FROM pg_tables WHERE schemaname='public' AND tableowner=current_user")).scalar()
        assert owns == 0


def test_rls_enabled_and_forced_everywhere(pg):
    e = create_engine(pg["mig"])
    with e.connect() as c:
        rows = c.execute(text("SELECT relname, relrowsecurity, relforcerowsecurity FROM pg_class "
                              "WHERE relnamespace='public'::regnamespace AND relkind='r' "
                              "AND relname <> 'alembic_version'")).all()  # migration bookkeeping, no tenant data
    assert rows and all(r[1] and r[2] for r in rows), [r for r in rows if not (r[1] and r[2])]


def test_cross_tenant_read_write_denied(pg, tenants):
    a, b = tenants
    e = make_engine(pg["app"])
    with tenant_tx(e, a) as c:
        c.execute(text("INSERT INTO collections(tenant_id,name) VALUES (:t,'A-coll')"), {"t": a})
    with tenant_tx(e, b) as c:
        assert c.execute(text("SELECT count(*) FROM collections")).scalar() == 0
        # cannot update/delete A's rows
        assert c.execute(text("UPDATE collections SET name='x'")).rowcount == 0
        assert c.execute(text("DELETE FROM collections")).rowcount == 0
        # cannot insert rows for A
        with pytest.raises(DBAPIError):
            c.execute(text("INSERT INTO collections(tenant_id,name) VALUES (:t,'evil')"), {"t": a})
    with tenant_tx(e, a) as c:
        assert c.execute(text("SELECT count(*) FROM collections")).scalar() == 1


def test_unset_scope_fails_closed(pg, tenants):
    a, _ = tenants
    e = make_engine(pg["app"])
    with tenant_tx(e, a) as c:
        c.execute(text("INSERT INTO collections(tenant_id,name) VALUES (:t,'c')"), {"t": a})
    with e.connect() as c:  # no tenant set
        assert c.execute(text("SELECT count(*) FROM collections")).scalar() == 0


def test_pooled_connection_does_not_leak_tenant(pg, tenants):
    a, b = tenants
    e = make_engine(pg["app"], pool_size=1, max_overflow=0)
    with tenant_tx(e, a) as c:
        c.execute(text("INSERT INTO collections(tenant_id,name) VALUES (:t,'c')"), {"t": a})
        pid_a = c.execute(text("SELECT pg_backend_pid()")).scalar()
    # same physical connection reused, no tenant set -> must see nothing and GUC must be empty
    with e.connect() as c:
        assert c.execute(text("SELECT pg_backend_pid()")).scalar() == pid_a
        assert (c.execute(text("SELECT current_setting('app.tenant_id', true)")).scalar() or "") == ""
        assert c.execute(text("SELECT count(*) FROM collections")).scalar() == 0
    with tenant_tx(e, b) as c:
        assert c.execute(text("SELECT count(*) FROM collections")).scalar() == 0


def test_rollback_clears_scope(pg, tenants):
    a, _ = tenants
    e = make_engine(pg["app"], pool_size=1, max_overflow=0)
    with pytest.raises(RuntimeError):
        with tenant_tx(e, a) as c:
            raise RuntimeError
    with e.connect() as c:
        assert (c.execute(text("SELECT current_setting('app.tenant_id', true)")).scalar() or "") == ""


def test_composite_fk_blocks_cross_tenant_reference(pg, tenants):
    a, b = tenants
    su = create_engine(pg["su"], isolation_level="AUTOCOMMIT")  # superuser bypasses RLS; FK must still hold
    cid = str(uuid.uuid4())
    with su.connect() as c:
        c.execute(text("INSERT INTO collections(tenant_id,id,name) VALUES (:t,:i,'c')"), {"t": a, "i": cid})
        with pytest.raises(DBAPIError):
            c.execute(text("INSERT INTO documents(tenant_id,collection_id,title) VALUES (:t,:c,'d')"), {"t": b, "c": cid})


def test_audit_log_append_only_for_app_role(pg, tenants):
    a, _ = tenants
    e = make_engine(pg["app"])
    with tenant_tx(e, a) as c:
        c.execute(text("INSERT INTO audit_log(tenant_id,ts,actor,action,resource,decision,result,prev_hash,hash) "
                       "VALUES (:t,now(),'x','a','r','allow','ok','\\x00','\\x01')"), {"t": a})
    for stmt in ("UPDATE audit_log SET actor='y'", "DELETE FROM audit_log", "TRUNCATE audit_log"):
        with pytest.raises(DBAPIError):
            with tenant_tx(e, a) as c:
                c.execute(text(stmt))


def test_bad_tenant_id_rejected(pg):
    e = make_engine(pg["app"])
    with pytest.raises(ValueError):
        with tenant_tx(e, "x'; drop table users;--"):
            pass
