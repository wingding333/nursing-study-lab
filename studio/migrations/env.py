"""Alembic environment. The migration role URL comes from STUDIO_DATABASE_URL_MIGRATE or the config."""
import os
from alembic import context
from sqlalchemy import create_engine, pool

from app.db import driver_url

url = context.config.get_main_option("sqlalchemy.url") or os.environ["STUDIO_DATABASE_URL_MIGRATE"]
engine = create_engine(driver_url(url), poolclass=pool.NullPool, future=True)
with engine.connect() as conn:
    context.configure(connection=conn, target_metadata=None)
    with context.begin_transaction():
        context.run_migrations()
