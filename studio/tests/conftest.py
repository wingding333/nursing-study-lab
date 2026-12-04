"""Throwaway Postgres 16 for tests. initdb runs as non-root user `pgtest`; TCP uses scram-sha-256."""
import os, pathlib, shutil, subprocess, tempfile, time, uuid
import pytest
from sqlalchemy import create_engine, text

PGBIN = "/usr/lib/postgresql/16/bin"
PORT = 54329
STUDIO = pathlib.Path(__file__).resolve().parents[1]
MIG_PW, APP_PW = "mig-test-pw", "app-test-pw"


def _as_pg(cmd, **kw):
    if os.geteuid() == 0:
        cmd = ["runuser", "-u", "pgtest", "--"] + cmd
    return subprocess.run(cmd, check=True, capture_output=True, text=True, **kw)


@pytest.fixture(scope="session")
def pg():
    base = pathlib.Path(tempfile.mkdtemp(prefix="studio-pg-"))
    os.chmod(base, 0o755)
    if os.geteuid() == 0:
        shutil.chown(base, "pgtest", "pgtest")
    data = base / "data"
    pwf = base / "pw"; pwf.write_text("postgres-test-pw")
    if os.geteuid() == 0:
        shutil.chown(pwf, "pgtest", "pgtest")
    _as_pg([f"{PGBIN}/initdb", "-D", str(data), "-U", "postgres", "-A", "scram-sha-256", f"--pwfile={pwf}"])
    _as_pg([f"{PGBIN}/pg_ctl", "-D", str(data), "-o",
            f"-p {PORT} -k {base} -c listen_addresses=127.0.0.1", "-w", "-l", str(base / "log"), "start"])
    su = create_engine(f"postgresql+psycopg://postgres:postgres-test-pw@127.0.0.1:{PORT}/postgres",
                       isolation_level="AUTOCOMMIT")
    sql = (STUDIO / "deploy/db_roles.sql").read_text().replace("{{MIGRATOR_PASSWORD}}", MIG_PW).replace("{{APP_PASSWORD}}", APP_PW)
    with su.connect() as c:
        body = "\n".join(l for l in sql.splitlines() if not l.strip().startswith("--"))
        for stmt in [x.strip() for x in body.split(";") if x.strip()]:
            c.execute(text(stmt))
    mig = f"postgresql+psycopg://studio_migrator:{MIG_PW}@127.0.0.1:{PORT}/studio"
    from alembic import command
    from alembic.config import Config
    cfg = Config(str(STUDIO / "alembic.ini")); cfg.set_main_option("script_location", str(STUDIO / "migrations"))
    cfg.set_main_option("sqlalchemy.url", mig.replace("%", "%%"))
    command.upgrade(cfg, "head")
    yield {"mig": mig, "app": f"postgresql+psycopg://studio_app:{APP_PW}@127.0.0.1:{PORT}/studio",
           "su": f"postgresql+psycopg://postgres:postgres-test-pw@127.0.0.1:{PORT}/studio", "cfg": cfg}
    try:
        _as_pg([f"{PGBIN}/pg_ctl", "-D", str(data), "-m", "immediate", "stop"])
    finally:
        shutil.rmtree(base, ignore_errors=True)


@pytest.fixture()
def tenants(pg):
    a, b = str(uuid.uuid4()), str(uuid.uuid4())
    su = create_engine(pg["su"], isolation_level="AUTOCOMMIT")
    with su.connect() as c:
        for t in (a, b):
            c.execute(text("INSERT INTO tenants(id,name) VALUES (:i,'t')"), {"i": t})
    return a, b
