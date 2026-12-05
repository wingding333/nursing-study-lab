"""Adapter for a self-hosted llama.cpp server. There is no cloud fallback.

By default the URL host must be a literal loopback address, so no DNS lookup happens. With
`allow_private` (a separate model container, see docs/DECISIONS.md) it may also be a private-range
address or a single-label service name; the name is resolved on every call, every answer must be in a
private range, and the connection goes to the checked address. That traffic is plain HTTP.
`http.client` is used
directly: it ignores proxy environment variables and does not follow redirects. The request carries
no tool or function definitions. `response_format` is only a hint to the server; callers must
validate the reply themselves.

`verify_model_file` checks a model file against a pinned hash before an operator or launcher loads
it. It cannot prove which weights an already running server holds; the launcher that ties the two
together is not built.
"""
from __future__ import annotations

import hashlib
import http.client
import ipaddress
import json
import re
import socket
import time
from pathlib import Path
from urllib.parse import urlsplit

MAX_REQUEST_BYTES = 256 * 1024
MAX_RESPONSE_BYTES = 512 * 1024


_PRIVATE = tuple(map(ipaddress.ip_network, ("127.0.0.0/8", "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16",
                                            "::1/128", "fc00::/7")))
_SERVICE_NAME = re.compile(r"[A-Za-z]([A-Za-z0-9-]{0,61}[A-Za-z0-9])?")  # no dots: never a public domain


class ModelError(Exception):
    pass


def _private(address: str) -> bool:
    ip = ipaddress.ip_address(address)
    return any(ip in net for net in _PRIVATE)


def verify_model_file(path: Path, expected_sha256: str) -> str:
    """GGUF only (no pickle-based formats), content must match the pinned hash."""
    h = hashlib.sha256()
    try:
        with open(path, "rb") as f:
            first = f.read(4)
            if first != b"GGUF":
                raise ModelError("not a GGUF file")
            h.update(first)
            while block := f.read(1 << 20):
                h.update(block)
    except OSError:
        raise ModelError("model file unreadable") from None
    if h.hexdigest() != expected_sha256.lower():
        raise ModelError("model hash mismatch")
    return h.hexdigest()


class LocalModel:
    def __init__(self, url: str, *, allow_private: bool = False, timeout: float = 120.0, max_tokens: int = 2048):
        parts = urlsplit(url)
        host = parts.hostname or ""
        try:
            port = parts.port
        except ValueError:
            port = None
        try:
            address = ipaddress.ip_address(host)
            self.resolve = False
            allowed = address.is_loopback or (allow_private and _private(host))
        except ValueError:
            self.resolve = True
            allowed = allow_private and bool(_SERVICE_NAME.fullmatch(host))
        if (parts.scheme != "http" or not allowed or port is None or parts.username is not None
                or parts.path not in ("", "/") or parts.query or parts.fragment):
            raise ModelError("model URL must be http://<loopback address>:<port>, or a private-network "
                             "service when that is enabled")
        self.host, self.port = host, port
        self.timeout, self.max_tokens = timeout, max_tokens

    def _address(self) -> str:
        if not self.resolve:
            return self.host
        try:
            found = [r[4][0] for r in socket.getaddrinfo(self.host, self.port, type=socket.SOCK_STREAM)]
            if not found or not all(map(_private, found)):
                raise ModelError("model host is not on a private network")
        except (OSError, ValueError):
            raise ModelError("model unavailable") from None
        return found[0]

    def complete_json(self, system: str, user: str, schema: dict) -> object:
        body = json.dumps({
            "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
            "temperature": 0.2, "max_tokens": self.max_tokens, "stream": False, "cache_prompt": False,
            "response_format": {"type": "json_schema", "json_schema": {"name": "result", "schema": schema}},
        }).encode()
        if len(body) > MAX_REQUEST_BYTES:
            raise ModelError("prompt too large")
        deadline = time.monotonic() + self.timeout
        conn = http.client.HTTPConnection(self._address(), self.port, timeout=self.timeout)
        try:
            conn.request("POST", "/v1/chat/completions", body, {"Content-Type": "application/json"})
            sock = conn.sock
            response = conn.getresponse()
            if response.status != 200:
                raise ModelError("model server error")
            data = bytearray()
            while True:
                remaining = deadline - time.monotonic()
                if remaining <= 0:
                    raise ModelError("model timeout")
                if sock.fileno() >= 0:
                    sock.settimeout(remaining)
                block = response.read1(65536)
                if not block:
                    break
                data += block
                if len(data) > MAX_RESPONSE_BYTES:
                    raise ModelError("model response too large")
        except (OSError, http.client.HTTPException):
            raise ModelError("model unavailable") from None
        finally:
            conn.close()
        try:
            choice = json.loads(bytes(data))["choices"][0]
            message = choice["message"]
            if choice.get("finish_reason") != "stop" or message.get("tool_calls"):
                raise ModelError("model reply incomplete or attempted a tool call")
            return json.loads(message["content"])
        except (ValueError, KeyError, IndexError, TypeError, AttributeError, RecursionError):
            raise ModelError("model reply malformed") from None
