"""Runtime configuration. Everything comes from the environment; nothing is read from the client.

The tenant is fixed by server configuration (single-owner install, decision D1 in
docs/decisions_unknowns.md). A request can never choose its tenant.
"""
from __future__ import annotations

import os
from dataclasses import dataclass, field
from pathlib import Path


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
    data_dir: Path = Path("/var/lib/studio")
    kek_dir: Path = Path("/var/lib/studio/keys")
    audit_checkpoint_dir: Path = Path("/var/lib/studio/audit-checkpoints")
    llama_url: str = "http://127.0.0.1:8080"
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


def load_settings() -> Settings:
    return Settings(
        database_url_app=os.environ["STUDIO_DATABASE_URL_APP"],
        tenant_id=os.environ["STUDIO_TENANT_ID"],
        server_id=os.environ.get("STUDIO_SERVER_ID", "studio-local"),
        rp_id=os.environ.get("STUDIO_RP_ID", "studio.lan"),
        origin=os.environ.get("STUDIO_ORIGIN", "https://studio.lan"),
        data_dir=Path(os.environ.get("STUDIO_DATA_DIR", "/var/lib/studio")),
        kek_dir=Path(os.environ.get("STUDIO_KEK_DIR", "/var/lib/studio/keys")),
        audit_checkpoint_dir=Path(os.environ.get("STUDIO_AUDIT_DIR", "/var/lib/studio/audit-checkpoints")),
        llama_url=os.environ.get("STUDIO_LLAMA_URL", "http://127.0.0.1:8080"),
        max_upload_bytes=_int("STUDIO_MAX_UPLOAD_BYTES", 25 * 1024 * 1024),
        allow_no_netns=os.environ.get("STUDIO_ALLOW_NO_NETNS", "0") == "1",
        allow_immediate_reveal=os.environ.get("STUDIO_IMMEDIATE_REVEAL", "0") == "1",
    )
