"""Software passkey for tests: builds real WebAuthn "none" attestations and ES256 assertions."""
import base64
import hashlib
import json
import os
import struct
import uuid

import cbor2
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import ec


def b64(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


WINDOWS_HELLO = "08987058-cadc-4b81-b6e1-30de50dcbe96"


class Passkey:
    def __init__(self, rp_id="studio.lan", origin="https://studio.lan", aaguid=WINDOWS_HELLO,
                 attachment="platform", transports=("internal",)):
        self.aaguid, self.attachment, self.transports = aaguid, attachment, list(transports)
        self.rp_id, self.origin = rp_id, origin
        self.key = ec.generate_private_key(ec.SECP256R1())
        self.id, self.count = os.urandom(32), 0

    def _client(self, kind, options, origin):
        return json.dumps({"type": kind, "challenge": options["challenge"],
                           "origin": origin or self.origin}).encode()

    def _auth_data(self, flags, extra=b""):
        self.count += 1
        return hashlib.sha256(self.rp_id.encode()).digest() + bytes([flags]) + struct.pack(">I", self.count) + extra

    def create(self, options, *, origin=None, flags=0x45):
        n = self.key.public_key().public_numbers()
        cose = cbor2.dumps({1: 2, 3: -7, -1: 1, -2: n.x.to_bytes(32, "big"), -3: n.y.to_bytes(32, "big")})
        data = self._auth_data(flags, uuid.UUID(self.aaguid).bytes + struct.pack(">H", len(self.id)) + self.id + cose)
        return {"id": b64(self.id), "rawId": b64(self.id), "type": "public-key",
                "authenticatorAttachment": self.attachment, "response": {"transports": self.transports,
            "clientDataJSON": b64(self._client("webauthn.create", options, origin)),
            "attestationObject": b64(cbor2.dumps({"fmt": "none", "attStmt": {}, "authData": data}))}}

    def get(self, options, *, origin=None, flags=0x05):
        client, data = self._client("webauthn.get", options, origin), self._auth_data(flags)
        signature = self.key.sign(data + hashlib.sha256(client).digest(), ec.ECDSA(hashes.SHA256()))
        return {"id": b64(self.id), "rawId": b64(self.id), "type": "public-key",
                "authenticatorAttachment": self.attachment, "response": {
            "clientDataJSON": b64(client), "authenticatorData": b64(data), "signature": b64(signature)}}
