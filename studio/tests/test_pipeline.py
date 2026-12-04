"""Uploaded file -> signed import -> quarantine -> parse -> generate -> review -> lab, on real Postgres.
The model is a protocol stand-in: these tests say nothing about real model output quality."""
import dataclasses
import json
import re
import uuid

import pytest
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from sqlalchemy import text

from app.ai.model import LocalModel
from app.audit import log as audit
from app.config import Settings
from app.crypto import envelope_enc as enc
from app.db import make_engine, tenant_tx
from app.imports import envelope as ev, service as imports
from app.labs import service as labs
from tests.fake_llama import reply, serve
from tests.files import make_docx, make_pdf

FACT = "The synthetic compound Zorbine is given every eight hours in this fictional protocol."


@dataclasses.dataclass
class World:
    engine: object
    settings: Settings
    ring: enc.KeyRing
    key: Ed25519PrivateKey
    collection: str
    owner: str
    importer: str

    def envelope(self, content=None, fmt="docx", **kw):
        content = make_docx([FACT]) if content is None else content
        kw.setdefault("collection_id", self.collection)
        m, s = ev.build(self.key, sender="synthetic-sender", recipient="studio-local", content=content,
                        fmt=fmt, title="Synthetic doc", **kw)
        return m, s, content

    def accept(self, env, settings=None):
        return imports.accept(self.engine, settings or self.settings, self.ring, *env)

    def process(self, row):
        return imports.process(self.engine, self.settings, self.ring, row)

    def scalar(self, sql, **p):
        with tenant_tx(self.engine, self.settings.tenant_id) as c:
            return c.execute(text(sql), p).scalar()


@pytest.fixture()
def world(pg, tenants, tmp_path):
    tenant = tenants[0]
    settings = Settings(database_url_app=pg["app"], tenant_id=tenant, data_dir=tmp_path / "data")
    ring = enc.KeyRing(tmp_path / "keys", "document")
    ring.create_key()
    key, engine = Ed25519PrivateKey.generate(), make_engine(pg["app"])
    coll, owner, importer, sender = (str(uuid.uuid4()) for _ in range(4))
    with tenant_tx(engine, tenant) as c:
        c.execute(text("INSERT INTO collections(tenant_id,id,name) VALUES (:t,:i,'c')"), {"t": tenant, "i": coll})
        for uid, role in ((owner, "owner"), (importer, "importer")):
            c.execute(text("INSERT INTO users(tenant_id,id,username,role) VALUES (:t,:i,:r,:r)"),
                      {"t": tenant, "i": uid, "r": role})
        c.execute(text("INSERT INTO trusted_senders(tenant_id,id,sender,public_key) "
                       "VALUES (:t,:i,'synthetic-sender',:k)"),
                  {"t": tenant, "i": sender, "k": key.public_key().public_bytes_raw()})
        c.execute(text("INSERT INTO sender_collections VALUES (:t,:s,:c)"), {"t": tenant, "s": sender, "c": coll})
    return World(engine, settings, ring, key, coll, owner, importer)


def denied(world, env, **kw):
    with pytest.raises(ev.EnvelopeError) as e:
        world.accept(env, **kw)
    return e.value.code


def question(req, **changes):
    alias = re.search(r"<<SOURCE (p\d+) ", req["messages"][1]["content"]).group(1)
    q = {"stem": "How often is Zorbine given in the fictional protocol?",
         "options": [{"id": "a", "text": "Every four hours"}, {"id": "b", "text": "Every eight hours"},
                     {"id": "c", "text": "Once daily"}],
         "correct": ["b"], "explanation": "SECRET-EXPLANATION", "difficulty": "easy", "objective": "Recall",
         "rubric": "", "evidence": [{"chunk": alias, "quote": "Zorbine is given every eight hours"}]}
    q.update(changes)
    return q


def model_replying(make):
    return serve(lambda r: reply(json.dumps({"status": "ok", "questions": make(r)})))


def generate(world, url, version, **kw):
    args = dict(user_id=world.owner, collection_id=world.collection, version_id=version, qtype="mc", count=5)
    args.update(kw)
    return labs.generate(world.engine, world.settings.tenant_id, LocalModel(url), **args)


@pytest.mark.parametrize("fmt,content", [("docx", make_docx([FACT])), ("pdf", make_pdf(FACT)),
                                         ("txt", FACT.encode()), ("csv", FACT.encode())])
def test_file_to_lab(world, fmt, content):
    row = world.accept(world.envelope(content, fmt))
    blob = (world.settings.quarantine_dir / row).read_bytes()
    assert b"Zorbine" not in blob and b"Synthetic doc" not in blob
    version = world.process(row)
    tenant = world.settings.tenant_id
    with model_replying(lambda r: [question(r)]) as (url, seen):
        out = generate(world, url, version)
    assert len(out["created"]) == 1 and not out["rejected"] and FACT in seen[0][1]["messages"][1]["content"]
    view = lambda: labs.lab(world.engine, tenant, user_id=world.owner, collection_id=world.collection)
    assert view() == []  # nothing is visible before human review
    labs.review(world.engine, tenant, user_id=world.owner, question_id=out["created"][0], approve=True)
    (item,) = view()
    assert set(item) == {"id", "qtype", "stem", "options", "difficulty", "objective"}
    assert "SECRET" not in json.dumps(item)
    with tenant_tx(world.engine, tenant) as c:
        assert len(audit.verify_chain(c, tenant)) == 4
        logged = str(c.execute(text("SELECT * FROM audit_log")).all())
    assert "Zorbine" not in logged and "SECRET" not in logged


def test_replay_forgery_and_authorization(world):
    env = world.envelope()
    world.accept(env)
    assert denied(world, env) == "replayed"
    assert denied(world, (env[0], bytes(64), env[2])) == "bad_signature"
    assert denied(world, world.envelope(collection_id=str(uuid.uuid4()))) == "sender_not_authorized"
    assert world.scalar("SELECT count(*) FROM imports") == 1
    assert world.scalar("SELECT count(*) FROM audit_log WHERE decision='deny'") == 3
    with tenant_tx(world.engine, world.settings.tenant_id) as c:
        c.execute(text("UPDATE trusted_senders SET active=false"))
    assert denied(world, world.envelope()) == "unknown_sender"


def test_quotas(world):
    assert denied(world, world.envelope(), settings=dataclasses.replace(world.settings, max_imports_per_day=0)) \
        == "quota_exceeded"
    assert denied(world, world.envelope(), settings=dataclasses.replace(world.settings, max_total_bytes=10)) \
        == "quota_exceeded"


def test_signed_but_hostile_file_is_rejected_and_removed(world):
    row = world.accept(world.envelope(make_docx(["x"], {"word/vbaProject.bin": b"x"})))
    assert world.process(row) is None
    assert world.scalar("SELECT reason FROM imports WHERE id=:i", i=row) == "active_content"
    assert not (world.settings.quarantine_dir / row).exists()
    assert world.scalar("SELECT count(*) FROM chunks") == 0
    with pytest.raises(LookupError):
        world.process(row)


def test_tampered_quarantine_blob_fails_closed(world):
    row = world.accept(world.envelope())
    path = world.settings.quarantine_dir / row
    path.write_bytes(path.read_bytes()[:-1] + b"\x00\x01")
    with pytest.raises(enc.CryptoError):
        world.process(row)
    assert world.scalar("SELECT count(*) FROM chunks") == 0


@pytest.mark.parametrize("changes,reason", [
    ({"evidence": [{"chunk": "p99", "quote": "Zorbine is given every eight hours"}]}, "unknown_chunk"),
    ({"evidence": [{"chunk": "p1", "quote": "Zorbine is given every two hours daily"}]}, "quote_not_in_source"),
    ({"evidence": [{"chunk": "p1", "quote": "Zorbine"}]}, "quote_not_in_source"),
    ({"evidence": []}, "evidence"),
    ({"correct": ["z"]}, "correct_not_in_options"),
    ({"correct": ["a", "b"]}, "single_correct"),
    ({"options": []}, "correct_not_in_options"),
    ({"review_status": "approved"}, "fields"),
])
def test_unsupported_model_output_is_dropped(world, changes, reason):
    version = world.process(world.accept(world.envelope()))
    with model_replying(lambda r: [question(r, **changes)]) as (url, _):
        out = generate(world, url, version)
    assert out["created"] == [] and out["rejected"] == [reason]
    assert world.scalar("SELECT count(*) FROM questions") == 0


@pytest.mark.parametrize("qtype,changes", [
    ("case", {}), ("msel", {"options": [{"id": i, "text": f"Choice {i}"} for i in "abcd"], "correct": ["a", "b"]}),
    ("short", {"options": [], "correct": ["Every eight hours"], "rubric": "Names the interval"}),
    ("flashcard", {"options": [], "correct": ["Every eight hours"]}),
])
def test_other_question_types_and_duplicates(world, qtype, changes):
    version = world.process(world.accept(world.envelope()))
    with model_replying(lambda r: [question(r, **changes), question(r, **changes)]) as (url, _):
        out = generate(world, url, version, qtype=qtype)
    assert len(out["created"]) == 1 and out["rejected"] == ["duplicate_stem"]


def test_authorization_before_model_is_called(world):
    version = world.process(world.accept(world.envelope()))
    with model_replying(lambda r: []) as (url, seen):
        with pytest.raises(PermissionError):
            generate(world, url, version, user_id=world.importer)
        with pytest.raises(labs.LabError):
            generate(world, url, version, collection_id=str(uuid.uuid4()))
        other = dataclasses.replace(world.settings, tenant_id=str(uuid.uuid4()))
        with pytest.raises(PermissionError):
            labs.generate(world.engine, other.tenant_id, LocalModel(url), user_id=world.owner,
                          collection_id=world.collection, version_id=version, qtype="mc", count=1)
        assert seen == []


def test_insufficient_evidence(world):
    version = world.process(world.accept(world.envelope()))
    with serve(lambda r: reply('{"status":"insufficient_evidence","questions":[]}')) as (url, _):
        assert generate(world, url, version) == {"status": "insufficient_evidence", "created": [], "rejected": []}
