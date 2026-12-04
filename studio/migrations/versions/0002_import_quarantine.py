"""Quarantine status and per-collection sender authorization.

Revision ID: 0002
"""
from alembic import op

revision = "0002"
down_revision = "0001"


def upgrade() -> None:
    op.execute("ALTER TABLE imports DROP CONSTRAINT imports_status_check")
    op.execute("ALTER TABLE imports ADD CONSTRAINT imports_status_check "
               "CHECK (status IN ('quarantined','parsed','rejected'))")
    op.execute("""
        CREATE TABLE sender_collections (
          tenant_id uuid NOT NULL, sender_id uuid NOT NULL, collection_id uuid NOT NULL,
          PRIMARY KEY (tenant_id, sender_id, collection_id),
          FOREIGN KEY (tenant_id, sender_id) REFERENCES trusted_senders(tenant_id, id),
          FOREIGN KEY (tenant_id, collection_id) REFERENCES collections(tenant_id, id))""")
    op.execute("ALTER TABLE sender_collections ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE sender_collections FORCE ROW LEVEL SECURITY")
    op.execute("CREATE POLICY tenant_isolation ON sender_collections USING (tenant_id = studio_tenant()) "
               "WITH CHECK (tenant_id = studio_tenant())")
    op.execute("REVOKE ALL ON sender_collections FROM PUBLIC")
    op.execute("GRANT SELECT, INSERT, UPDATE, DELETE ON sender_collections TO studio_app")


def downgrade() -> None:
    op.execute("DROP TABLE sender_collections")
    op.execute("DELETE FROM imports WHERE status='quarantined'")
    op.execute("ALTER TABLE imports DROP CONSTRAINT imports_status_check")
    op.execute("ALTER TABLE imports ADD CONSTRAINT imports_status_check CHECK (status IN ('parsed','rejected'))")
