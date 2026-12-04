import dataclasses
import os
import uuid

import pytest

from app.crypto import envelope_enc as ee

PLAIN = b"synthetic plaintext marker"


@pytest.fixture()
def ring(tmp_path):
    r = ee.KeyRing(tmp_path, "document")
    r.create_key()
    return r


def ctx(**kw):
    base = ee.Context(str(uuid.uuid4()), str(uuid.uuid4()), 1, "document")
    return dataclasses.replace(base, **kw)


def test_round_trip_and_no_plaintext(ring):
    c = ctx()
    blob = ee.encrypt(ring, c, PLAIN)
    assert PLAIN not in blob and ee.decrypt(ring, c, blob) == PLAIN
    assert ee.encrypt(ring, c, PLAIN) != blob


@pytest.mark.parametrize("change", [{"tenant_id": str(uuid.uuid4())}, {"object_id": str(uuid.uuid4())},
                                    {"version": 2}])
def test_context_is_bound(ring, change):
    c = ctx()
    blob = ee.encrypt(ring, c, PLAIN)
    with pytest.raises(ee.CryptoError):
        ee.decrypt(ring, dataclasses.replace(c, **change), blob)


def test_every_tampered_byte_fails_closed(ring):
    c = ctx()
    blob = ee.encrypt(ring, c, PLAIN)
    for i in range(len(blob)):
        bad = bytearray(blob)
        bad[i] ^= 1
        with pytest.raises(ee.CryptoError):
            ee.decrypt(ring, c, bytes(bad))
    with pytest.raises(ee.CryptoError):
        ee.decrypt(ring, c, blob[:-1])


def test_wrong_key_purpose_and_permissions(ring, tmp_path):
    c = ctx()
    blob = ee.encrypt(ring, c, PLAIN)
    other = ee.KeyRing(tmp_path / "other", "document")
    other.create_key()
    with pytest.raises(ee.CryptoError):
        ee.decrypt(other, c, blob)
    with pytest.raises(ee.CryptoError):
        ee.encrypt(ring, ctx(purpose="backup"), PLAIN)
    os.chmod(ring.dir / f"{ring.current_id()}.key", 0o644)
    with pytest.raises(ee.CryptoError):
        ee.decrypt(ring, c, blob)


def test_rotation_keeps_old_blobs_readable(ring):
    c = ctx()
    old_id, old = ring.current_id(), ee.encrypt(ring, c, PLAIN)
    assert ring.create_key() != old_id
    assert ee.decrypt(ring, c, old) == PLAIN
    assert ee.decrypt(ring, c, ee.encrypt(ring, c, PLAIN)) == PLAIN
