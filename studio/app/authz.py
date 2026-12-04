"""Authorization, checked inside the same transaction as the action it protects.

The owner reaches every collection in the tenant. Editors and students reach only collections they
are members of. Importers have no read access at all.
"""
from __future__ import annotations

from sqlalchemy import Connection, text

STAFF = ("owner", "editor")
READERS = ("owner", "editor", "student")


def require(conn: Connection, user_id: str, roles: tuple[str, ...], collection_id: str | None = None) -> str:
    role = conn.execute(text("SELECT role FROM users WHERE id=:u AND active"), {"u": user_id}).scalar()
    if role not in roles:
        raise PermissionError("not permitted")
    if collection_id is not None and role != "owner" and not conn.execute(
            text("SELECT 1 FROM collection_members WHERE user_id=:u AND collection_id=:c"),
            {"u": user_id, "c": collection_id}).scalar():
        raise PermissionError("not permitted")
    return role
