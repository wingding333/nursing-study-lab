"""Record the authenticator model ID of each passkey. Rows without one can no longer sign in.

Revision ID: 0004
"""
from alembic import op

revision = "0004"
down_revision = "0003"


def upgrade() -> None:
    op.execute("ALTER TABLE webauthn_credentials ADD COLUMN aaguid uuid")


def downgrade() -> None:
    op.execute("ALTER TABLE webauthn_credentials DROP COLUMN aaguid")
