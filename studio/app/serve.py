"""Start the server. Plain HTTP is allowed only on loopback; any other address requires TLS files."""
from __future__ import annotations

import ipaddress
import os

import uvicorn

from app.ai.model import LocalModel
from app.api import create_app
from app.config import load_settings
from app.crypto.envelope_enc import KeyRing
from app.db import make_engine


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
    ring.current_id()
    app = create_app(settings, make_engine(settings.database_url_app), ring, LocalModel(settings.llama_url))
    # Render (and similar platforms) inject PORT and expect the container to bind to it; STUDIO_PORT
    # wins if set explicitly (e.g. the self-hosted Docker Compose path, which always sets it to 8443).
    port = int(os.environ.get("STUDIO_PORT") or os.environ.get("PORT", "8443"))
    uvicorn.run(app, host=host, port=port,
                ssl_certfile=None if trust_proxy_tls else cert, ssl_keyfile=None if trust_proxy_tls else key,
                proxy_headers=trust_proxy_tls, forwarded_allow_ips="*" if trust_proxy_tls else None,
                server_header=False, access_log=False)


if __name__ == "__main__":
    main()
