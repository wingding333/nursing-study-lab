"""Run the parser worker with no network, resource limits and a wall clock limit.

This is process confinement, not a disposable VM: no filesystem namespace, seccomp or MAC policy is
applied, so a compromised parser could read whatever its user can read. As root it drops to uid 65534;
as a normal user it keeps that user's file access. Release gate G08 is NOT ASSESSED.
If a network namespace cannot be created, parsing fails closed unless `allow_no_netns` is set.
"""
from __future__ import annotations

import json
import os
import subprocess
import sys
from pathlib import Path

from app.config import Settings

_WORKER = Path(__file__).with_name("worker.py")
_LOCATOR_KEYS = {"page", "paragraph", "section", "row"}


class ParseError(Exception):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def isolation_prefix(settings: Settings) -> list[str]:
    if os.geteuid() == 0:
        prefix = ["unshare", "--net", "--pid", "--fork", "--kill-child",
                  "setpriv", "--reuid=65534", "--regid=65534", "--clear-groups", "--no-new-privs"]
    else:
        prefix = ["unshare", "--user", "--map-current-user", "--net", "--pid", "--fork", "--kill-child"]
    try:
        available = subprocess.run(prefix + ["true"], capture_output=True, timeout=10).returncode == 0
    except (OSError, subprocess.TimeoutExpired):
        available = False
    if available:
        return prefix
    if settings.allow_no_netns:
        return []
    raise ParseError("isolation_unavailable")


def parse(content: bytes, fmt: str, settings: Settings) -> list[dict]:
    command = isolation_prefix(settings) + [
        sys.executable, "-I", "-B", "-c", _WORKER.read_text(), fmt, str(settings.parser_cpu_seconds),
        str(settings.parser_memory_bytes), str(settings.parser_output_bytes)]
    # memory-backed files: no plaintext on disk, and RLIMIT_FSIZE bounds what the worker can emit
    with os.fdopen(os.memfd_create("in"), "w+b") as source, os.fdopen(os.memfd_create("out"), "w+b") as sink:
        source.write(content)
        source.seek(0)
        try:
            done = subprocess.run(command, stdin=source, stdout=sink, stderr=subprocess.DEVNULL, env={},
                                  cwd="/", timeout=settings.parser_wall_seconds)
        except subprocess.TimeoutExpired:
            raise ParseError("parser_timeout") from None
        if done.returncode != 0:
            raise ParseError("parser_crashed")
        sink.seek(0)
        raw = sink.read(settings.parser_output_bytes + 1)
    try:
        result = json.loads(raw)
        if "error" in result:
            code = result["error"]
            raise ParseError(code if isinstance(code, str) and code.replace("_", "").isalpha() else "parse_failed")
        segments = result["segments"]
        for s in segments:
            loc = s["locator"]
            if (set(s) != {"locator", "text"} or not isinstance(s["text"], str) or "\x00" in s["text"]
                    or not set(loc) <= _LOCATOR_KEYS or not all(type(v) is int for v in loc.values())):
                raise ParseError("bad_parser_output")
        if not segments:
            raise ParseError("no_text")
    except (ValueError, KeyError, TypeError, AttributeError, RecursionError):
        raise ParseError("bad_parser_output") from None
    return segments
