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
    if not ipaddress.ip_address(host).is_loopback and not (cert and key):
        raise SystemExit("refusing to listen beyond loopback without STUDIO_TLS_CERT and STUDIO_TLS_KEY")
    ring = KeyRing(settings.kek_dir, "document")
    ring.current_id()
    app = create_app(settings, make_engine(settings.database_url_app), ring, LocalModel(settings.llama_url))
    uvicorn.run(app, host=host, port=int(os.environ.get("STUDIO_PORT", "8443")), ssl_certfile=cert,
                ssl_keyfile=key, proxy_headers=False, server_header=False, access_log=False)


if __name__ == "__main__":
    main()
