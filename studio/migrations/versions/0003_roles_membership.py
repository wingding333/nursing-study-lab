"""Student and editor roles, collection membership, usernameless login challenges, timed exams.

Revision ID: 0003
"""
from alembic import op

revision = "0003"
down_revision = "0002"


def upgrade() -> None:
    op.execute("ALTER TABLE users DROP CONSTRAINT users_role_check")
    op.execute("ALTER TABLE users ADD CONSTRAINT users_role_check "
               "CHECK (role IN ('owner','editor','student','importer'))")
    op.execute("ALTER TABLE webauthn_challenges ALTER COLUMN user_id DROP NOT NULL")
    op.execute("ALTER TABLE exams ADD COLUMN deadline timestamptz")
    op.execute("ALTER TABLE attempts ALTER COLUMN score DROP NOT NULL")
    op.execute("ALTER TABLE attempts ADD CONSTRAINT attempts_score_range CHECK (score >= 0 AND score <= 1)")
    op.execute("""
        CREATE TABLE collection_members (
          tenant_id uuid NOT NULL, user_id uuid NOT NULL, collection_id uuid NOT NULL,
          PRIMARY KEY (tenant_id, user_id, collection_id),
          FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id),
          FOREIGN KEY (tenant_id, collection_id) REFERENCES collections(tenant_id, id))""")
    op.execute("ALTER TABLE collection_members ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE collection_members FORCE ROW LEVEL SECURITY")
    op.execute("CREATE POLICY tenant_isolation ON collection_members USING (tenant_id = studio_tenant()) "
               "WITH CHECK (tenant_id = studio_tenant())")
    op.execute("REVOKE ALL ON collection_members FROM PUBLIC")
    op.execute("GRANT SELECT, INSERT, UPDATE, DELETE ON collection_members TO studio_app")


def downgrade() -> None:
    op.execute("DROP TABLE collection_members")
    op.execute("ALTER TABLE attempts DROP CONSTRAINT attempts_score_range")
    op.execute("ALTER TABLE exams DROP COLUMN deadline")
