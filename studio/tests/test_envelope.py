import json
import uuid
from datetime import datetime, timedelta, timezone

import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

from app.imports import envelope as ev

KEY = Ed25519PrivateKey.generate()
PUB = KEY.public_key().public_bytes_raw()
NOW = datetime(2026, 1, 15, 12, 0, tzinfo=timezone.utc)
CONTENT = b"synthetic study text"


def make(**kw):
    args = dict(sender="synthetic-sender", recipient="studio-local", collection_id=str(uuid.uuid4()),
                content=CONTENT, fmt="txt", title="Synthetic", now=NOW)
    args.update(kw)
    return ev.build(KEY, **args)


def check(manifest, sig, content=CONTENT, now=NOW, key=PUB):
    return ev.verify(manifest, sig, content, lookup_key=lambda s: key, recipient="studio-local", now=now,
                     max_content_bytes=1000, max_lifetime_seconds=86400, clock_skew_seconds=120)


def code(*a, **kw):
    with pytest.raises(ev.EnvelopeError) as e:
        check(*a, **kw)
    return e.value.code


def resign(manifest, **changes):
    m = json.loads(manifest)
    m.update(changes)
    raw = json.dumps(m).encode()
    return raw, KEY.sign(ev.DOMAIN + raw)


def test_valid():
    assert check(*make()).content == CONTENT


def test_tampered_manifest_signature_and_content():
    m, s = make()
    assert code(m.replace(b"Synthetic", b"Synthetix"), s) == "bad_signature"
    assert code(m, bytes(64)) == "bad_signature"
    assert code(m, s, content=b"synthetic study texT") == "hash_mismatch"
    assert code(m, s, content=CONTENT + b"x") == "size_mismatch"


def test_wrong_or_unknown_key():
    m, s = make()
    other = Ed25519PrivateKey.generate().public_key().public_bytes_raw()
    assert code(m, s, key=other) == "bad_signature"
    assert code(m, s, key=None) == "unknown_sender"


def test_signature_without_domain_prefix_rejected():
    m, _ = make()
    assert code(m, KEY.sign(m)) == "bad_signature"


def test_freshness():
    m, s = make()
    assert code(m, s, now=NOW + timedelta(hours=2)) == "expired"
    assert code(m, s, now=NOW - timedelta(hours=1)) == "not_yet_valid"
    assert code(*make(lifetime_seconds=90000)) == "bad_lifetime"


@pytest.mark.parametrize("changes,expected", [
    ({"recipient": "other"}, "wrong_recipient"),
    ({"schema": "studio.envelope/2"}, "unsupported_schema"),
    ({"fmt": "exe"}, "unsupported_format"),
    ({"extra": 1}, "manifest_fields"),
    ({"import_id": "nope"}, "bad_uuid"),
    ({"size": True}, "size_mismatch"),
    ({"title": "a\nb"}, "bad_title"),
    ({"created": "2026-13-01T00:00:00Z"}, "bad_timestamp"),
])
def test_signed_but_invalid_claims(changes, expected):
    assert code(*resign(make()[0], **changes)) == expected


def test_duplicate_keys_oversize_and_garbage():
    m, s = make()
    assert code(m[:-1] + b',"sender":"x"}', s) == "manifest_duplicate_key"
    assert code(b"x" * 5000, s) == "manifest_too_large"
    assert code(b"[" * 4000, s) == "manifest_not_json"
    assert code(m, s, content=b"x" * 1001) == "content_too_large"
