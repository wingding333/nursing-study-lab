import dataclasses
import json
import uuid

import pytest
from sqlalchemy import text

from app.config import Settings
from app.db import make_engine, tenant_tx
from app.auth.service import new_user
from app.exams import service as exams


@dataclasses.dataclass
class W:
    e: object
    s: Settings
    owner: str
    student: str
    other: str
    collection: str
    q: dict


def seed(e, tenant, collection):
    """Approved synthetic questions with one source chunk each. Returns {qtype: id}."""
    ids = {}
    with tenant_tx(e, tenant) as c:
        doc, ver, chunk = (str(uuid.uuid4()) for _ in range(3))
        c.execute(text("INSERT INTO documents(tenant_id,id,collection_id,title) VALUES (:t,:i,:c,'d')"),
                  {"t": tenant, "i": doc, "c": collection})
        c.execute(text("INSERT INTO document_versions(tenant_id,id,document_id,version,content_sha256,fmt,"
                       "blob_ref,status) VALUES (:t,:i,:d,1,'\\x00','txt','x','parsed')"),
                  {"t": tenant, "i": ver, "d": doc})
        c.execute(text("INSERT INTO chunks(tenant_id,id,version_id,seq,locator,text) "
                       "VALUES (:t,:i,:v,0,CAST(:l AS jsonb),'synthetic source')"),
                  {"t": tenant, "i": chunk, "v": ver, "l": json.dumps({"section": 1})})
        options = [{"id": i, "text": f"Option {i}"} for i in "abcd"]
        for qtype, correct in (("mc", ["a"]), ("msel", ["a", "b"]), ("short", ["MODEL-ANSWER"]),
                               ("flashcard", ["BACK"])):
            ids[qtype] = qid = str(uuid.uuid4())
            c.execute(text(
                "INSERT INTO questions(tenant_id,id,collection_id,version_id,qtype,stem,options,difficulty,"
                "objective,evidence,review_status) VALUES (:t,:i,:c,:v,:q,:s,CAST(:o AS jsonb),'easy','o',"
                "CAST(:e AS jsonb),'approved')"),
                {"t": tenant, "i": qid, "c": collection, "v": ver, "q": qtype, "s": f"Synthetic {qtype}?",
                 "o": json.dumps(options if qtype in ("mc", "msel") else []),
                 "e": json.dumps([{"chunk_id": chunk, "quote": "SECRET-QUOTE"}])})
            c.execute(text("INSERT INTO answer_keys(tenant_id,question_id,correct,explanation) "
                           "VALUES (:t,:i,CAST(:c AS jsonb),'SECRET-EXPLANATION')"),
                      {"t": tenant, "i": qid, "c": json.dumps(correct)})
    return ids


@pytest.fixture()
def w(pg, tenants):
    s = Settings(database_url_app=pg["app"], tenant_id=tenants[0])
    e, coll = make_engine(pg["app"]), str(uuid.uuid4())
    with tenant_tx(e, s.tenant_id) as c:
        c.execute(text("INSERT INTO collections(tenant_id,id,name) VALUES (:t,:i,'c')"),
                  {"t": s.tenant_id, "i": coll})
        owner, student, other = (new_user(c, s.tenant_id, n, r, "operator")[0]
                                 for n, r in (("o", "owner"), ("s", "student"), ("x", "student")))
        c.execute(text("INSERT INTO collection_members VALUES (:t,:u,:c)"),
                  {"t": s.tenant_id, "u": student, "c": coll})
    return W(e, s, owner, student, other, coll, seed(e, s.tenant_id, coll))


def begin(w, **kw):
    args = dict(user_id=w.student, collection_id=w.collection, count=10)
    args.update(kw)
    return exams.start(w.e, w.s, **args)


def put(w, exam, qtype, value, user=None, settings=None):
    exams.answer(w.e, settings or w.s, user_id=user or w.student, exam_id=exam, question_id=w.q[qtype],
                 value=value)


def test_no_keys_until_finished_then_graded(w):
    exam = begin(w)
    put(w, exam, "mc", ["a"])
    put(w, exam, "msel", ["a"])
    put(w, exam, "short", "my answer")
    open_view = exams.view(w.e, w.s, user_id=w.student, exam_id=exam)
    dumped = json.dumps(open_view)
    assert not any(x in dumped for x in ("SECRET", "MODEL-ANSWER", '"key"', '"score"'))
    assert {q["qtype"] for q in open_view["questions"]} == {"mc", "msel", "short"}  # no flashcards in exams
    assert exams.history(w.e, w.s, user_id=w.student)[0]["points"] is None
    assert exams.grading_queue(w.e, w.s, user_id=w.owner) == []
    exams.finish(w.e, w.s, user_id=w.student, exam_id=exam)
    done = exams.view(w.e, w.s, user_id=w.student, exam_id=exam)
    scores = {q["qtype"]: q["score"] for q in done["questions"]}
    assert scores == {"mc": 1.0, "msel": 0.0, "short": None}
    assert done["summary"] == {"total": 3, "answered": 3, "points": 1.0, "awaiting_grading": 1}
    assert done["questions"][0]["key"]["sources"] == [{"quote": "SECRET-QUOTE", "locator": {"section": 1}}]
    (item,) = exams.grading_queue(w.e, w.s, user_id=w.owner)
    with pytest.raises(PermissionError):
        exams.grade(w.e, w.s, user_id=w.student, attempt_id=item["attempt_id"], score=1)
    exams.grade(w.e, w.s, user_id=w.owner, attempt_id=item["attempt_id"], score=0.5)
    with pytest.raises(exams.ExamError):
        exams.grade(w.e, w.s, user_id=w.owner, attempt_id=item["attempt_id"], score=1)
    assert exams.history(w.e, w.s, user_id=w.student)[0]["points"] == 1.5


def test_one_attempt_closed_and_deadline(w):
    exam = begin(w, time_limit_seconds=60)
    put(w, exam, "mc", ["b"])
    with pytest.raises(exams.ExamError, match="already"):
        put(w, exam, "mc", ["a"])
    with tenant_tx(w.e, w.s.tenant_id) as c:
        c.execute(text("UPDATE exams SET deadline = now() - interval '1 second'"))
    with pytest.raises(exams.ExamError, match="closed"):
        put(w, exam, "msel", ["a", "b"])
    assert exams.view(w.e, w.s, user_id=w.student, exam_id=exam)["closed"]


@pytest.mark.parametrize("value", [[], ["z"], ["a", "b"], ["a", "a"], "a", [1], None])
def test_malformed_answers(w, value):
    with pytest.raises(exams.ExamError):
        put(w, begin(w), "mc", value)


def test_isolation_between_users(w):
    exam = begin(w)
    for user in (w.other, w.owner):
        with pytest.raises(LookupError):
            exams.view(w.e, w.s, user_id=user, exam_id=exam)
        with pytest.raises(LookupError):
            put(w, exam, "mc", ["a"], user=user)
    for call in (lambda: begin(w, user_id=w.other),
                 lambda: exams.flashcards(w.e, w.s, user_id=w.other, collection_id=w.collection)):
        with pytest.raises(PermissionError):
            call()
    with tenant_tx(w.e, w.s.tenant_id) as c:
        c.execute(text("DELETE FROM collection_members"))
    with pytest.raises(PermissionError):
        exams.view(w.e, w.s, user_id=w.student, exam_id=exam)


def test_immediate_reveal_is_a_server_policy(w):
    with pytest.raises(exams.ExamError):
        begin(w, immediate=True)
    allowed = dataclasses.replace(w.s, allow_immediate_reveal=True)
    exam = exams.start(w.e, allowed, user_id=w.student, collection_id=w.collection, count=10, immediate=True)
    put(w, exam, "mc", ["a"], settings=allowed)
    shown = {q["qtype"]: "key" in q for q in exams.view(w.e, allowed, user_id=w.student, exam_id=exam)["questions"]}
    assert shown == {"mc": True, "msel": False, "short": False}


def test_flashcards(w):
    (card,) = exams.flashcards(w.e, w.s, user_id=w.student, collection_id=w.collection)
    assert card["back"] == "BACK"


def test_seconds_left_only_for_timed_exams(w):
    def left(exam):
        return exams.view(w.e, w.s, user_id=w.student, exam_id=exam)["seconds_left"]

    assert left(begin(w)) is None
    assert 55 <= left(begin(w, time_limit_seconds=60)) <= 60
