"""Initial schema with FORCED row-level security.

Revision ID: 0001
Runs as the migration role (table owner). The runtime role `studio_app` is NOT the owner, has no
SUPERUSER and no BYPASSRLS, and only receives the grants listed at the bottom. FORCE ROW LEVEL SECURITY
means even the owner is subject to the policies (superusers still bypass: never use one at runtime).
"""
from alembic import op

revision = "0001"
down_revision = None

TENANT_TABLES = [
    "users", "webauthn_credentials", "webauthn_challenges", "registration_codes", "sessions",
    "api_credentials", "trusted_senders", "collections", "imports", "documents", "document_versions",
    "chunks", "questions", "answer_keys", "exams", "attempts", "audit_log",
]

DDL = """
CREATE FUNCTION studio_tenant() RETURNS uuid LANGUAGE sql STABLE AS
$$ SELECT NULLIF(current_setting('app.tenant_id', true), '')::uuid $$;

CREATE TABLE tenants (id uuid PRIMARY KEY, name text NOT NULL);

CREATE TABLE users (
  tenant_id uuid NOT NULL REFERENCES tenants(id), id uuid NOT NULL DEFAULT gen_random_uuid(),
  username text NOT NULL, role text NOT NULL CHECK (role IN ('owner','importer')),
  active boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, username));

CREATE TABLE webauthn_credentials (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
  credential_id bytea NOT NULL, public_key bytea NOT NULL, sign_count bigint NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, credential_id),
  FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id));

CREATE TABLE webauthn_challenges (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
  purpose text NOT NULL CHECK (purpose IN ('register','login')), challenge bytea NOT NULL,
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (tenant_id, id), FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id));

CREATE TABLE registration_codes (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
  code_hash text NOT NULL, expires_at timestamptz NOT NULL, used boolean NOT NULL DEFAULT false,
  PRIMARY KEY (tenant_id, id), FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id));

CREATE TABLE sessions (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
  token_hash bytea NOT NULL UNIQUE, csrf_hash bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(), last_seen timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL, revoked boolean NOT NULL DEFAULT false,
  PRIMARY KEY (tenant_id, id), FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id));

CREATE TABLE api_credentials (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
  secret_hash text NOT NULL, active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id));

CREATE TABLE trusted_senders (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), sender text NOT NULL,
  public_key bytea NOT NULL, active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, sender));

CREATE TABLE collections (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), name text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, name));

CREATE TABLE documents (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), collection_id uuid NOT NULL,
  title text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), FOREIGN KEY (tenant_id, collection_id) REFERENCES collections(tenant_id, id));

CREATE TABLE document_versions (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), document_id uuid NOT NULL,
  version int NOT NULL, content_sha256 bytea NOT NULL, fmt text NOT NULL, blob_ref text NOT NULL,
  status text NOT NULL CHECK (status IN ('parsed')), created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, document_id, version),
  FOREIGN KEY (tenant_id, document_id) REFERENCES documents(tenant_id, id));

CREATE TABLE imports (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), import_id uuid NOT NULL,
  sender text NOT NULL, collection_id uuid NOT NULL, content_sha256 bytea NOT NULL, size bigint NOT NULL,
  status text NOT NULL CHECK (status IN ('parsed','rejected')), reason text,
  version_id uuid, created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, import_id),
  FOREIGN KEY (tenant_id, collection_id) REFERENCES collections(tenant_id, id),
  FOREIGN KEY (tenant_id, version_id) REFERENCES document_versions(tenant_id, id));

CREATE TABLE chunks (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), version_id uuid NOT NULL,
  seq int NOT NULL, locator jsonb NOT NULL, text text NOT NULL,
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, version_id, seq),
  FOREIGN KEY (tenant_id, version_id) REFERENCES document_versions(tenant_id, id));

CREATE TABLE questions (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), collection_id uuid NOT NULL,
  version_id uuid NOT NULL,
  qtype text NOT NULL CHECK (qtype IN ('mc','msel','case','short','flashcard')),
  stem text NOT NULL, options jsonb NOT NULL, difficulty text NOT NULL, objective text NOT NULL,
  evidence jsonb NOT NULL,
  review_status text NOT NULL DEFAULT 'pending_review'
    CHECK (review_status IN ('pending_review','approved','rejected')),
  reviewed_by uuid, created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id),
  FOREIGN KEY (tenant_id, collection_id) REFERENCES collections(tenant_id, id),
  FOREIGN KEY (tenant_id, version_id) REFERENCES document_versions(tenant_id, id));

CREATE TABLE answer_keys (
  tenant_id uuid NOT NULL, question_id uuid NOT NULL, correct jsonb NOT NULL,
  explanation text NOT NULL, rubric jsonb,
  PRIMARY KEY (tenant_id, question_id),
  FOREIGN KEY (tenant_id, question_id) REFERENCES questions(tenant_id, id));

CREATE TABLE exams (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), user_id uuid NOT NULL,
  question_ids uuid[] NOT NULL, reveal_policy text NOT NULL CHECK (reveal_policy IN ('immediate','end')),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','finished')),
  created_at timestamptz NOT NULL DEFAULT now(), finished_at timestamptz,
  PRIMARY KEY (tenant_id, id), FOREIGN KEY (tenant_id, user_id) REFERENCES users(tenant_id, id));

CREATE TABLE attempts (
  tenant_id uuid NOT NULL, id uuid NOT NULL DEFAULT gen_random_uuid(), exam_id uuid NOT NULL,
  question_id uuid NOT NULL, answer jsonb NOT NULL, score numeric NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (tenant_id, id), UNIQUE (tenant_id, exam_id, question_id),
  FOREIGN KEY (tenant_id, exam_id) REFERENCES exams(tenant_id, id),
  FOREIGN KEY (tenant_id, question_id) REFERENCES questions(tenant_id, id));

CREATE TABLE audit_log (
  tenant_id uuid NOT NULL, seq bigint GENERATED ALWAYS AS IDENTITY, ts timestamptz NOT NULL,
  actor text NOT NULL, action text NOT NULL, resource text NOT NULL, decision text NOT NULL,
  result text NOT NULL, detail jsonb NOT NULL DEFAULT '{}', prev_hash bytea NOT NULL, hash bytea NOT NULL,
  PRIMARY KEY (tenant_id, seq));
"""


def upgrade() -> None:
    op.execute(DDL)
    op.execute("ALTER TABLE tenants ENABLE ROW LEVEL SECURITY")
    op.execute("ALTER TABLE tenants FORCE ROW LEVEL SECURITY")
    op.execute("CREATE POLICY tenant_isolation ON tenants USING (id = studio_tenant()) "
               "WITH CHECK (id = studio_tenant())")
    for t in TENANT_TABLES:
        op.execute(f"ALTER TABLE {t} ENABLE ROW LEVEL SECURITY")
        op.execute(f"ALTER TABLE {t} FORCE ROW LEVEL SECURITY")
        op.execute(f"CREATE POLICY tenant_isolation ON {t} USING (tenant_id = studio_tenant()) "
                   f"WITH CHECK (tenant_id = studio_tenant())")
    op.execute("REVOKE ALL ON ALL TABLES IN SCHEMA public FROM PUBLIC")
    op.execute("REVOKE ALL ON FUNCTION studio_tenant() FROM PUBLIC")
    full = [t for t in TENANT_TABLES if t != "audit_log"] + ["tenants"]
    op.execute(f"GRANT SELECT, INSERT, UPDATE, DELETE ON {', '.join(full)} TO studio_app")
    # audit log is append-only for the runtime role: no UPDATE, no DELETE, no TRUNCATE.
    op.execute("GRANT SELECT, INSERT ON audit_log TO studio_app")
    op.execute("GRANT EXECUTE ON FUNCTION studio_tenant() TO studio_app")


def downgrade() -> None:
    for t in reversed(["tenants"] + TENANT_TABLES):
        op.execute(f"DROP TABLE IF EXISTS {t} CASCADE")
    op.execute("DROP FUNCTION IF EXISTS studio_tenant()")
