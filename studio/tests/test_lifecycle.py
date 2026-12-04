import dataclasses
import uuid

import pytest
from sqlalchemy import create_engine, text

from app import backup, lifecycle
from app.audit import log as audit
from app.db import make_engine, tenant_tx
from tests.test_api import Browser, owner_and_collection, send, site  # noqa: F401  (fixture)


def populated(site):
    owner, coll = owner_and_collection(site)
    assert send(site, coll)[2].json()["status"] == "parsed"
    (doc,) = owner.get(f"/api/collections/{coll}/documents").json()
    (qid,) = owner.post(f"/api/versions/{doc['version_id']}/generate",
                        {"collection_id": coll, "qtype": "mc", "count": 1}).json()["created"]
    owner.post(f"/api/questions/{qid}/review", {"approve": True})
    exam = owner.post("/api/exams", {"collection_id": coll, "count": 1}).json()["id"]
    owner.post(f"/api/exams/{exam}/answers", {"question_id": qid, "value": ["b"]})
    return owner, coll, doc["version_id"], exam


def count(site, table):
    with tenant_tx(site.engine, site.settings.tenant_id) as conn:
        return conn.execute(text(f"SELECT count(*) FROM {table}")).scalar()


def test_export_own_data_withholds_open_scores(site):
    owner, _, _, exam = populated(site)
    out = owner.get("/api/me/export")
    assert out.status_code == 200 and "SECRET" not in out.text
    (e,) = out.json()["exams"]
    assert e["answers"][0]["answer"] == ["b"] and e["answers"][0]["score"] is None
    owner.post(f"/api/exams/{exam}/finish")
    assert owner.get("/api/me/export").json()["exams"][0]["answers"][0]["score"] == 1.0


def test_delete_document_cascades_and_is_owner_only(site):
    owner, _, version, _ = populated(site)
    made = owner.post("/api/users", {"username": "synthetic-editor", "role": "editor"}).json()
    editor = Browser(site.app)
    editor.sign_up(made["registration_code"])
    assert editor.post(f"/api/versions/{version}/delete").status_code == 403
    assert any(site.settings.quarantine_dir.iterdir())
    assert owner.post(f"/api/versions/{version}/delete").status_code == 200
    for table in ("documents", "document_versions", "chunks", "questions", "answer_keys", "attempts", "exams"):
        assert count(site, table) == 0, table
    assert count(site, "imports") == 1  # replay protection kept
    assert not any(site.settings.quarantine_dir.iterdir())
    assert owner.post(f"/api/versions/{version}/delete").status_code == 404
    with tenant_tx(site.engine, site.settings.tenant_id) as conn:
        audit.verify_chain(conn, site.settings.tenant_id)


def test_purge(site):
    owner, _ = owner_and_collection(site)
    owner.post("/api/auth/logout")
    assert lifecycle.purge_expired(site.engine, site.settings) >= 1
    assert count(site, "sessions") == 0


def test_backup_restore_drill(site, pg, tmp_path):
    populated(site)
    archive = tmp_path / "studio.bak"
    backup.create(site.engine, site.settings, archive)
    assert b"Zorbine" not in archive.read_bytes()
    data = backup.read(site.settings, archive)
    migrator = make_engine(pg["mig"])
    with pytest.raises(backup.BackupError):
        backup.restore(migrator, site.settings, archive)  # never over an existing tenant

    # restore into a second, empty database with a fresh data directory
    from alembic import command
    su = create_engine(pg["su"], isolation_level="AUTOCOMMIT")
    name = f"drill_{uuid.uuid4().hex[:8]}"
    with su.connect() as c:
        c.execute(text(f"CREATE DATABASE {name} OWNER studio_migrator"))
    url = pg["mig"].rsplit("/", 1)[0] + "/" + name
    cfg = pg["cfg"]
    original = cfg.get_main_option("sqlalchemy.url")
    try:
        cfg.set_main_option("sqlalchemy.url", url)
        command.upgrade(cfg, "head")
    finally:
        cfg.set_main_option("sqlalchemy.url", original.replace("%", "%%"))
    fresh = dataclasses.replace(site.settings, data_dir=tmp_path / "restored")
    target = make_engine(url)
    backup.restore(target, fresh, archive)
    with tenant_tx(target, fresh.tenant_id) as conn:
        for table in backup.TABLES:
            got = conn.execute(text(f"SELECT count(*) FROM {table}")).scalar()
            assert got == len(data["tables"][table]), table
        audit.verify_chain(conn, fresh.tenant_id)
        audit.append(conn, fresh.tenant_id, actor="operator", action="drill", resource="tenant:self")
    assert sorted(p.name for p in fresh.quarantine_dir.iterdir()) == sorted(data["files"])
    target.dispose()


def test_tampered_backup_rejected(site, tmp_path):
    populated(site)
    archive = tmp_path / "studio.bak"
    backup.create(site.engine, site.settings, archive)
    raw = bytearray(archive.read_bytes())
    raw[-1] ^= 1
    archive.write_bytes(bytes(raw))
    with pytest.raises(backup.BackupError):
        backup.read(site.settings, archive)
