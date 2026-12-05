"""Start the server. Plain HTTP is allowed only on loopback; any other address requires TLS files."""
from __future__ import annotations

import ipaddress
import logging
import os

import uvicorn
from sqlalchemy import text
from sqlalchemy.engine import Engine

from app.ai.model import LocalModel
from app.api import create_app
from app.config import Settings, load_settings
from app.crypto.envelope_enc import CryptoError, KeyRing
from app.db import make_engine, tenant_tx
from app.parsing import sandbox

log = logging.getLogger("studio")


def ensure_document_key(engine: Engine, settings: Settings, ring: KeyRing) -> None:
    """Create the first document key on a fresh install, so the server can start before `admin init`
    (on a managed host `init` can only run inside the already-running service). If anything encrypted
    is on record and the key is gone, refuse: a new key would hide the loss."""
    if (ring.dir / "current").exists():
        return
    with tenant_tx(engine, settings.tenant_id) as conn:
        if conn.execute(text("SELECT to_regclass('imports')")).scalar() is None:
            log.warning("database is not migrated yet; run `alembic upgrade head`")
            return
        if conn.execute(text("SELECT EXISTS (SELECT 1 FROM document_versions) OR "
                             "EXISTS (SELECT 1 FROM imports WHERE status='quarantined')")).scalar():
            raise CryptoError("document key missing but documents exist; restore the key directory")
    ring.create_key()


def main() -> None:
    settings = load_settings()
    host = os.environ.get("STUDIO_BIND", "127.0.0.1")
    cert, key = os.environ.get("STUDIO_TLS_CERT"), os.environ.get("STUDIO_TLS_KEY")
    # STUDIO_TRUST_PROXY_TLS: only for a platform that (a) terminates TLS itself at its own edge and
    # (b) reaches this container exclusively over a network the platform controls, not the open
    # internet — e.g. Render's web services, which proxy from their edge to the container over a
    # private network with no other path in. Setting this on anything else (a plain reverse proxy you
    # run yourself, a host with other services on the same network) would mean this process accepts
    # plaintext HTTP and trusts forwarded headers from whoever can reach it, which is exactly what the
    # cert/key requirement below exists to prevent.
    trust_proxy_tls = os.environ.get("STUDIO_TRUST_PROXY_TLS", "0") == "1"
    if not ipaddress.ip_address(host).is_loopback and not (cert and key) and not trust_proxy_tls:
        raise SystemExit("refusing to listen beyond loopback without STUDIO_TLS_CERT and STUDIO_TLS_KEY "
                          "(or STUDIO_TRUST_PROXY_TLS=1 on a platform that terminates TLS for you)")
    ring = KeyRing(settings.kek_dir, "document")
    engine = make_engine(settings.database_url_app)
    ensure_document_key(engine, settings, ring)
    try:
        sandbox.isolation_prefix(settings)
    except sandbox.ParseError:
        log.warning("parser isolation is unavailable on this host: uploads will stay quarantined")
    model = LocalModel(settings.llama_url, allow_private=settings.llama_allow_private)
    app = create_app(settings, engine, ring, model)
    # Render (and similar platforms) inject PORT and expect the container to bind to it; STUDIO_PORT
    # wins if set explicitly (e.g. the self-hosted Docker Compose path, which always sets it to 8443).
    port = int(os.environ.get("STUDIO_PORT") or os.environ.get("PORT", "8443"))
    uvicorn.run(app, host=host, port=port,
                ssl_certfile=None if trust_proxy_tls else cert, ssl_keyfile=None if trust_proxy_tls else key,
                proxy_headers=trust_proxy_tls, forwarded_allow_ips="*" if trust_proxy_tls else None,
                server_header=False, access_log=False)


if __name__ == "__main__":
    main()
