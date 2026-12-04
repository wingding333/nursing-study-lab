"""Adapter for a local llama.cpp server. Loopback only; there is no cloud fallback.

The URL host must be a literal loopback address, so no DNS lookup happens. `http.client` is used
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
import time
from pathlib import Path
from urllib.parse import urlsplit

MAX_REQUEST_BYTES = 256 * 1024
MAX_RESPONSE_BYTES = 512 * 1024


class ModelError(Exception):
    pass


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
    def __init__(self, url: str, *, timeout: float = 120.0, max_tokens: int = 2048):
        parts = urlsplit(url)
        try:
            loopback = ipaddress.ip_address(parts.hostname or "").is_loopback
            port = parts.port
        except ValueError:
            loopback, port = False, None
        if (parts.scheme != "http" or not loopback or port is None or parts.username is not None
                or parts.path not in ("", "/") or parts.query or parts.fragment):
            raise ModelError("model URL must be http://<loopback address>:<port>")
        self.host, self.port = parts.hostname, port
        self.timeout, self.max_tokens = timeout, max_tokens

    def complete_json(self, system: str, user: str, schema: dict) -> object:
        body = json.dumps({
            "messages": [{"role": "system", "content": system}, {"role": "user", "content": user}],
            "temperature": 0.2, "max_tokens": self.max_tokens, "stream": False, "cache_prompt": False,
            "response_format": {"type": "json_schema", "json_schema": {"name": "result", "schema": schema}},
        }).encode()
        if len(body) > MAX_REQUEST_BYTES:
            raise ModelError("prompt too large")
        deadline = time.monotonic() + self.timeout
        conn = http.client.HTTPConnection(self.host, self.port, timeout=self.timeout)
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
