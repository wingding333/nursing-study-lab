"""Runtime configuration. Everything comes from the environment; nothing is read from the client.

The tenant is fixed by server configuration (single-owner install, decision D1 in
docs/decisions_unknowns.md). A request can never choose its tenant.
"""
from __future__ import annotations

import os
import uuid
from dataclasses import dataclass, field
from pathlib import Path

from sqlalchemy.engine import make_url

from app.db import driver_url

APP_ROLE = "studio_app"  # the runtime role the migrations grant to

# Self-reported authenticator model IDs, names from github.com/passkeydeveloper/passkey-authenticator-aaguids
BUILTIN_AAGUIDS = frozenset({
    "08987058-cadc-4b81-b6e1-30de50dcbe96",    # Windows Hello
    "9ddd1817-af5a-4672-a2b9-3e3dd95000a9",    # Windows Hello
    "6028b017-b1d4-4c02-b4b3-afcdafc96bb2",    # Windows Hello
    "fbfc3007-154e-4ecc-8c0b-6e020557d7bd",    # Apple Passwords (synced)
    "dd4ec289-e01d-41c9-bb89-70fa845d4bf2",    # iCloud Keychain, managed (synced)
    "adce0002-35bc-c60a-648b-0b25f1f05503",    # Chrome on Mac (browser profile, Touch ID)
    "771b48fd-d3d4-4f74-9232-fc157ab0507a",    # Edge on Mac (browser profile, Touch ID)
})


def _int(name: str, default: int) -> int:
    return int(os.environ.get(name, default))


@dataclass(frozen=True)
class Settings:
    database_url_app: str
    tenant_id: str
    server_id: str = "studio-local"            # envelope `recipient` must equal this
    rp_id: str = "studio.lan"                  # WebAuthn relying party id
    rp_name: str = "Private Study Lab"
    origin: str = "https://studio.lan"         # exact expected WebAuthn origin
    allowed_aaguids: frozenset[str] = BUILTIN_AAGUIDS  # not settable from the environment
    data_dir: Path = Path("/var/lib/studio")
    kek_dir: Path = Path("/var/lib/studio/keys")
    audit_checkpoint_dir: Path = Path("/var/lib/studio/audit-checkpoints")
    llama_url: str = "http://127.0.0.1:8080"
    llama_allow_private: bool = False          # model on a private network instead of loopback
    session_idle_seconds: int = 15 * 60
    session_absolute_seconds: int = 8 * 3600
    max_upload_bytes: int = 25 * 1024 * 1024
    max_imports_per_day: int = 200
    max_total_bytes: int = 5 * 1024 ** 3
    envelope_max_lifetime_seconds: int = 24 * 3600
    envelope_clock_skew_seconds: int = 120
    parser_cpu_seconds: int = 20
    parser_memory_bytes: int = 1024 * 1024 * 1024
    parser_wall_seconds: int = 40
    parser_output_bytes: int = 8 * 1024 * 1024
    allow_no_netns: bool = False               # dev escape hatch; production must be False
    secure_cookies: bool = True
    allow_immediate_reveal: bool = False       # exams reveal keys only after finishing unless set

    @property
    def quarantine_dir(self) -> Path:
        return self.data_dir / "quarantine"

    @property
    def blob_dir(self) -> Path:
        return self.data_dir / "blobs"


def _database_url() -> str:
    """With STUDIO_APP_DB_PASSWORD set, the URL only supplies host and database: the server logs in as
    the restricted runtime role, never as the provider's owner account."""
    url = os.environ["STUDIO_DATABASE_URL_APP"]
    password = os.environ.get("STUDIO_APP_DB_PASSWORD")
    if not password:
        return url
    return make_url(driver_url(url)).set(username=APP_ROLE, password=password).render_as_string(hide_password=False)


def _tenant_id() -> str:
    try:
        return str(uuid.UUID(os.environ.get("STUDIO_TENANT_ID", "")))
    except ValueError:
        raise SystemExit("STUDIO_TENANT_ID must be set to a UUID") from None


def load_settings() -> Settings:
    # RENDER_EXTERNAL_HOSTNAME/RENDER_EXTERNAL_URL are injected automatically by Render for a web
    # service (https://render.com/docs/environment-variables) — if STUDIO_RP_ID/STUDIO_ORIGIN aren't
    # set explicitly, fall back to them so a Render deploy doesn't need to hand-enter its own public
    # hostname into render.yaml (which can't self-reference a service's own auto-injected value). An
    # explicit STUDIO_RP_ID/STUDIO_ORIGIN, e.g. for a custom domain, always takes precedence.
    render_host = os.environ.get("RENDER_EXTERNAL_HOSTNAME", "")
    return Settings(
        database_url_app=_database_url(),
        tenant_id=_tenant_id(),
        server_id=os.environ.get("STUDIO_SERVER_ID", "studio-local"),
        rp_id=os.environ.get("STUDIO_RP_ID") or render_host or "studio.lan",
        origin=os.environ.get("STUDIO_ORIGIN") or (f"https://{render_host}" if render_host else "https://studio.lan"),
        data_dir=Path(os.environ.get("STUDIO_DATA_DIR", "/var/lib/studio")),
        kek_dir=Path(os.environ.get("STUDIO_KEK_DIR", "/var/lib/studio/keys")),
        audit_checkpoint_dir=Path(os.environ.get("STUDIO_AUDIT_DIR", "/var/lib/studio/audit-checkpoints")),
        # STUDIO_LLAMA_HOSTPORT is for a Render fromService wiring (property: hostport gives "host:port"
        # with no scheme, and render.yaml can't prefix it with "http://" inline) — STUDIO_LLAMA_URL
        # (a full URL) wins if both happen to be set.
        llama_url=os.environ.get("STUDIO_LLAMA_URL") or
                  (f"http://{h}" if (h := os.environ.get("STUDIO_LLAMA_HOSTPORT")) else "http://127.0.0.1:8080"),
        llama_allow_private=os.environ.get("STUDIO_LLAMA_ALLOW_PRIVATE", "0") == "1",
        max_upload_bytes=_int("STUDIO_MAX_UPLOAD_BYTES", 25 * 1024 * 1024),
        allow_no_netns=os.environ.get("STUDIO_ALLOW_NO_NETNS", "0") == "1",
        allow_immediate_reveal=os.environ.get("STUDIO_IMMEDIATE_REVEAL", "0") == "1",
    )
