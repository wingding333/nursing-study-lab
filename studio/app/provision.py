"""Prepare the database before the server starts (Render pre-deploy step). Safe to repeat.

  STUDIO_DATABASE_URL_MIGRATE=... STUDIO_APP_DB_PASSWORD=... python -m app.provision

Creates or updates the restricted runtime role with the connected (owner) account, then migrates.
Without STUDIO_APP_DB_PASSWORD the role is assumed to exist already (deploy/db_roles.sql).
"""
from __future__ import annotations

import os
from pathlib import Path

from alembic import command
from alembic.config import Config
from sqlalchemy import text
from sqlalchemy.engine import Engine

from app.config import APP_ROLE
from app.db import make_engine

ROOT = Path(__file__).resolve().parents[1]


def ensure_app_role(engine: Engine, role: str, password: str) -> None:
    with engine.begin() as conn:
        row = conn.execute(text("SELECT rolsuper, rolbypassrls, rolname = current_user AS self "
                                "FROM pg_roles WHERE rolname=:r"), {"r": role}).one_or_none()
        if row is not None and (row.rolsuper or row.rolbypassrls or row.self):
            raise SystemExit(f"refusing: {role} is privileged or is the owner account")
        verb = "CREATE" if row is None else "ALTER"
        # role DDL takes no bind parameters; let the server quote both values
        statement = conn.execute(text(
            "SELECT format('%s ROLE %I LOGIN PASSWORD %L', CAST(:v AS text), CAST(:r AS text), "
            "CAST(:p AS text))"), {"v": verb, "r": role, "p": password}).scalar()
        with conn.connection.cursor() as cursor:
            cursor.execute(statement)


def main() -> None:
    url = os.environ["STUDIO_DATABASE_URL_MIGRATE"]
    password = os.environ.get("STUDIO_APP_DB_PASSWORD")
    if password:
        engine = make_engine(url)
        ensure_app_role(engine, APP_ROLE, password)
        engine.dispose()
    config = Config(str(ROOT / "alembic.ini"))
    config.set_main_option("script_location", str(ROOT / "migrations"))
    command.upgrade(config, "head")
    print("database ready")


if __name__ == "__main__":
    main()
