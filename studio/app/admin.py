"""Local operator tool. It has the same database role as the server and is run on the server console.

  python -m app.admin init --owner NAME           tenant row, document key, owner registration code
  python -m app.admin reissue --user NAME         revoke a user's passkeys and sessions, new code
  python -m app.admin rotate-key
  python -m app.admin add-sender --sender NAME --public-key HEX --collection UUID
  python -m app.admin revoke-sender --sender NAME
  python -m app.admin importer --name NAME        importer account and API credential (shown once)

Sender side (no database):
  python -m app.admin keygen --out FILE
  python -m app.admin backup --out FILE | verify-backup --file FILE | purge
  python -m app.admin restore --file FILE   (needs STUDIO_DATABASE_URL_MIGRATE)
  python -m app.admin send --key FILE --sender NAME --collection UUID --url URL FILE
      (API credential from STUDIO_IMPORT_TOKEN, recipient from STUDIO_SERVER_ID)
"""
from __future__ import annotations

import argparse
import base64
import json
import os
import sys
import urllib.request
from pathlib import Path

from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from sqlalchemy import text

from app import backup, lifecycle
from app.audit import log as audit
from app.auth import service as auth
from app.config import Settings, load_settings
from app.crypto.envelope_enc import KeyRing, write_private
from app.db import make_engine, tenant_tx
from app.imports import envelope as ev

ACTOR = "operator"


def init(engine, settings: Settings, owner: str) -> str:
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        conn.execute(text("INSERT INTO tenants(id,name) VALUES (:t,'studio') ON CONFLICT DO NOTHING"), {"t": tenant})
        if conn.execute(text("SELECT 1 FROM users WHERE role='owner'")).scalar():
            raise SystemExit("already initialised")
        _, code = auth.new_user(conn, tenant, owner, "owner", ACTOR)
        ring = KeyRing(settings.kek_dir, "document")
        if not (ring.dir / "current").exists():
            ring.create_key()
    return code


def _user_id(conn, username: str) -> str:
    uid = conn.execute(text("SELECT id FROM users WHERE username=:n AND active"), {"n": username}).scalar()
    if uid is None:
        raise SystemExit("no such active user")
    return str(uid)


def reissue(engine, settings: Settings, username: str) -> str:
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        uid = _user_id(conn, username)
        auth.revoke_access(conn, uid)
        code = auth.new_code(conn, tenant, uid)
        audit.append(conn, tenant, actor=ACTOR, action="user.reissue", resource=f"user:{uid}")
    return code


def add_sender(engine, settings: Settings, sender: str, public_key_hex: str, collection: str) -> None:
    tenant, key = settings.tenant_id, bytes.fromhex(public_key_hex)
    if len(key) != 32 or not ev._SENDER.fullmatch(sender):
        raise SystemExit("bad sender name or key")
    with tenant_tx(engine, tenant) as conn:
        row = conn.execute(text("SELECT id, public_key FROM trusted_senders WHERE sender=:s"),
                           {"s": sender}).one_or_none()
        if row is not None and bytes(row.public_key) != key:
            raise SystemExit("sender exists with a different key; use a new sender name to rotate")
        sid = row.id if row else conn.execute(text(
            "INSERT INTO trusted_senders(tenant_id,sender,public_key) VALUES (:t,:s,:k) RETURNING id"),
            {"t": tenant, "s": sender, "k": key}).scalar()
        conn.execute(text("UPDATE trusted_senders SET active=true WHERE id=:i"), {"i": sid})
        conn.execute(text("INSERT INTO sender_collections VALUES (:t,:s,:c) ON CONFLICT DO NOTHING"),
                     {"t": tenant, "s": sid, "c": collection})
        audit.append(conn, tenant, actor=ACTOR, action="sender.authorize", resource=f"sender:{sender}")


def revoke_sender(engine, settings: Settings, sender: str) -> None:
    with tenant_tx(engine, settings.tenant_id) as conn:
        if not conn.execute(text("UPDATE trusted_senders SET active=false WHERE sender=:s"), {"s": sender}).rowcount:
            raise SystemExit("no such sender")
        audit.append(conn, settings.tenant_id, actor=ACTOR, action="sender.revoke", resource=f"sender:{sender}")


def importer(engine, settings: Settings, name: str) -> str:
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        uid, _ = auth.new_user(conn, tenant, name, "importer", ACTOR)
        return auth.new_api_credential(conn, tenant, uid, ACTOR)


def keygen(out: Path) -> str:
    key = Ed25519PrivateKey.generate()
    write_private(out, key.private_bytes_raw())
    return key.public_key().public_bytes_raw().hex()


def envelope_body(key_file: Path, sender: str, recipient: str, collection: str, path: Path) -> bytes:
    key = Ed25519PrivateKey.from_private_bytes(key_file.read_bytes())
    content = path.read_bytes()
    manifest, signature = ev.build(key, sender=sender, recipient=recipient, collection_id=collection,
                                   content=content, fmt=path.suffix.lstrip(".").lower(), title=path.stem[:200])
    return json.dumps({n: base64.b64encode(v).decode() for n, v in
                       (("manifest", manifest), ("signature", signature), ("content", content))}).encode()


def main(argv: list[str] | None = None) -> None:
    parser = argparse.ArgumentParser(prog="app.admin")
    sub = parser.add_subparsers(dest="cmd", required=True)
    for name, flags in (("init", ["--owner"]), ("reissue", ["--user"]), ("rotate-key", []),
                        ("add-sender", ["--sender", "--public-key", "--collection"]),
                        ("revoke-sender", ["--sender"]), ("importer", ["--name"]), ("keygen", ["--out"]),
                        ("backup", ["--out"]), ("verify-backup", ["--file"]), ("restore", ["--file"]), ("purge", []),
                        ("send", ["--key", "--sender", "--collection", "--url"])):
        command = sub.add_parser(name)
        for flag in flags:
            command.add_argument(flag, required=True)
        if name == "send":
            command.add_argument("file")
    a = parser.parse_args(argv)
    if a.cmd == "keygen":
        return print(keygen(Path(a.out)))
    if a.cmd == "send":
        body = envelope_body(Path(a.key), a.sender, os.environ.get("STUDIO_SERVER_ID", "studio-local"),
                             a.collection, Path(a.file))
        request = urllib.request.Request(a.url.rstrip("/") + "/api/imports", body, {
            "Content-Type": "application/json", "Authorization": f"Bearer {os.environ['STUDIO_IMPORT_TOKEN']}"})
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        with opener.open(request, timeout=120) as response:
            return print(response.read().decode())
    settings = load_settings()
    engine = make_engine(settings.database_url_app)
    if a.cmd == "init":
        print("registration code (24 h, single use):", init(engine, settings, a.owner))
    elif a.cmd == "reissue":
        print("registration code (24 h, single use):", reissue(engine, settings, a.user))
    elif a.cmd == "rotate-key":
        print("new key id:", KeyRing(settings.kek_dir, "document").create_key())
    elif a.cmd == "add-sender":
        add_sender(engine, settings, a.sender, a.public_key, a.collection)
    elif a.cmd == "backup":
        print("backup id:", backup.create(engine, settings, Path(a.out)))
    elif a.cmd == "verify-backup":
        data = backup.read(settings, Path(a.file))
        print("authentic; rows:", sum(map(len, data["tables"].values())), "files:", len(data["files"]))
    elif a.cmd == "restore":
        backup.restore(make_engine(os.environ["STUDIO_DATABASE_URL_MIGRATE"]), settings, Path(a.file))
        print("restored")
    elif a.cmd == "purge":
        print("rows removed:", lifecycle.purge_expired(engine, settings))
    elif a.cmd == "revoke-sender":
        revoke_sender(engine, settings, a.sender)
    else:
        print("API credential (shown once):", importer(engine, settings, a.name))


if __name__ == "__main__":
    sys.exit(main())
