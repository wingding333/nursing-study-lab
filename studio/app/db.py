"""Database access. Tenant scope is transaction-local (SET LOCAL semantics via set_config(..., true)).

Every unit of work runs inside `tenant_tx`. The GUC is cleared automatically at commit/rollback, so a
pooled connection can never carry a tenant from one request into the next. RLS policies read the GUC
with NULLIF(..., '') so an unset scope matches no rows (fail closed).
"""
from __future__ import annotations

import contextlib
import uuid
from typing import Iterator

from sqlalchemy import Connection, create_engine, text
from sqlalchemy.engine import Engine


def driver_url(url: str) -> str:
    """Managed providers hand out `postgresql://`, which SQLAlchemy maps to a driver we do not ship."""
    scheme, sep, rest = url.partition("://")
    return f"postgresql+psycopg://{rest}" if sep and scheme in ("postgres", "postgresql") else url


def make_engine(url: str, **kw) -> Engine:
    return create_engine(driver_url(url), pool_size=kw.pop("pool_size", 5), max_overflow=kw.pop("max_overflow", 5),
                         pool_pre_ping=True, future=True, **kw)


@contextlib.contextmanager
def tenant_tx(engine: Engine, tenant_id: str) -> Iterator[Connection]:
    uuid.UUID(str(tenant_id))  # reject anything that is not a UUID before it reaches SQL
    with engine.connect() as conn:
        with conn.begin():
            conn.execute(text("SELECT set_config('app.tenant_id', :t, true)"), {"t": str(tenant_id)})
            yield conn
