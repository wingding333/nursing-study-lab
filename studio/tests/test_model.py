import hashlib

import pytest

from app.ai.model import LocalModel, ModelError, verify_model_file
from tests.fake_llama import reply, serve


@pytest.mark.parametrize("url", [
    "http://example.com:80", "http://localhost:8080", "http://10.0.0.5:8080", "https://127.0.0.1:8080",
    "http://127.0.0.1", "http://127.0.0.1:8080/x", "http://u@127.0.0.1:8080", "http://0.0.0.0:8080",
    "http://127.0.0.1.example.com:80", "http://127.0.0.1:99999",
])
def test_non_loopback_urls_refused(url):
    with pytest.raises(ModelError):
        LocalModel(url)


def test_round_trip_ignores_proxy_and_sends_no_tools(monkeypatch):
    monkeypatch.setenv("HTTP_PROXY", "http://192.0.2.1:9")
    monkeypatch.setenv("http_proxy", "http://192.0.2.1:9")
    with serve(lambda r: reply('{"a": 1}')) as (url, seen):
        assert LocalModel(url).complete_json("s", "u", {"type": "object"}) == {"a": 1}
    path, req = seen[0]
    assert path == "/v1/chat/completions" and not {"tools", "functions"} & set(req)
    assert req["response_format"]["type"] == "json_schema"


@pytest.mark.parametrize("response", [
    (302, b"", {"Location": "http://example.com/"}),
    (500, b"{}", {}),
    (200, b"not json", {}),
    (200, b'{"choices": []}', {}),
    (200, b"x" * 600_000, {}),
    reply("not json"),
    reply('{"a":1}', finish="length"),
    reply('{"a":1}', tool_calls=[{"id": "1"}]),
])
def test_bad_replies_raise(response):
    with serve(lambda r: response) as (url, _), pytest.raises(ModelError):
        LocalModel(url).complete_json("s", "u", {})


def test_model_file_pinning(tmp_path):
    good = tmp_path / "m.gguf"
    good.write_bytes(b"GGUFsynthetic")
    digest = hashlib.sha256(b"GGUFsynthetic").hexdigest()
    assert verify_model_file(good, digest) == digest
    with pytest.raises(ModelError, match="mismatch"):
        verify_model_file(good, "0" * 64)
    bad = tmp_path / "m.pt"
    bad.write_bytes(b"\x80\x04pickle")
    with pytest.raises(ModelError, match="GGUF"):
        verify_model_file(bad, digest)
