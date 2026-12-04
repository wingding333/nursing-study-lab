import dataclasses
import io
import socket
import zipfile

import pytest

from app.config import Settings
from app.parsing import sandbox
from tests.files import make_docx, make_pdf

S = Settings(database_url_app="", tenant_id="")


def code(content, fmt, settings=S):
    with pytest.raises(sandbox.ParseError) as e:
        sandbox.parse(content, fmt, settings)
    return e.value.code


def test_each_format_with_locators():
    assert sandbox.parse(b"one\n\ntwo", "txt", S)[1] == {"locator": {"section": 2}, "text": "two"}
    assert sandbox.parse(b"a,b\nc,d\n", "csv", S)[1] == {"locator": {"row": 2}, "text": "c | d"}
    assert sandbox.parse(make_docx(["Synthetic paragraph"]), "docx", S) == [
        {"locator": {"paragraph": 1}, "text": "Synthetic paragraph"}]
    assert sandbox.parse(make_pdf("Synthetic page text"), "pdf", S) == [
        {"locator": {"page": 1}, "text": "Synthetic page text"}]


@pytest.mark.parametrize("extra,expected", [
    ({"word/vbaProject.bin": b"x"}, "active_content"),
    ({"../evil": b"x"}, "archive_traversal"),
    ({"word/big.bin": bytes(20_000_000)}, "decompression_bomb"),
    ({"word/x.xml": b'<?xml version="1.0"?><!DOCTYPE a [<!ENTITY b "c">]><a>&b;</a>'}, "xml_entities"),
    ({"word/x.xml": '<?xml version="1.0"?><!DOCTYPE a><a/>'.encode("utf-16")}, "xml_encoding"),
    ({"word/x.xml": b'<?xml version="1.0" encoding="UTF-7"?><a/>'}, "xml_encoding"),
    ({"word/_rels/document.xml.rels": b'<R><Relationship TargetMode="External" Target="http://x/"/></R>'},
     "external_reference"),
])
def test_hostile_docx(extra, expected):
    assert code(make_docx(["t"], extra), "docx") == expected


def test_hostile_pdf_and_text():
    assert code(make_pdf("t", catalog="/OpenAction << /S /JavaScript /JS (app.alert\\(1\\)) >>"), "pdf") \
        == "active_content"
    assert code(b"%PDF-1.7 garbage", "pdf") == "parse_failed"
    assert code(b"plain text", "pdf") == "not_pdf"
    assert code(b"MZ\x00\x00", "txt") == "binary_content"
    assert code(b"   ", "txt") == "no_text"
    buf = io.BytesIO()
    zipfile.ZipFile(buf, "w").close()
    assert code(buf.getvalue(), "docx") == "not_docx"


def test_output_and_memory_limits():
    small = dataclasses.replace(S, parser_output_bytes=1000)
    assert code(b"word " * 10000, "txt", small) in {"parser_crashed", "bad_parser_output"}
    assert code(b"x " * 4_000_000, "txt", dataclasses.replace(S, parser_memory_bytes=8 * 1024 * 1024)) \
        in {"parser_crashed", "parse_failed"}


def test_isolation_has_no_network():
    """A listener on host loopback is unreachable from inside the parser's namespace."""
    import subprocess, sys
    with socket.socket() as server:
        server.bind(("127.0.0.1", 0))
        server.listen()
        probe = f"import socket; socket.create_connection(('127.0.0.1', {server.getsockname()[1]}), 2)"
        assert subprocess.run([sys.executable, "-I", "-c", probe]).returncode == 0
        inside = subprocess.run(sandbox.isolation_prefix(S) + [sys.executable, "-I", "-c", probe],
                                capture_output=True)
        assert inside.returncode != 0 and b"unreachable" in inside.stderr


def test_fails_closed_without_namespace(monkeypatch):
    monkeypatch.setenv("PATH", "/nonexistent")
    assert code(b"text", "txt") == "isolation_unavailable"
