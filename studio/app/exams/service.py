"""Exams, deterministic grading, rubric grading and answer reveal.

Answer keys leave the server only through `view` (after the exam is finished or past its deadline, or
per answered question when the server allows immediate reveal), through `flashcards` (whose purpose is
to show the back) and through the staff queues. One answer per question per exam; multiple select is
all-or-nothing. Short answers stay ungraded until an owner or editor scores them.

These are practice exams: a student who finishes one sees its keys and may meet the same question
again in a later one.
"""
from __future__ import annotations

import json
import random
import uuid

from sqlalchemy import Connection, text
from sqlalchemy.engine import Engine

from app.audit import log as audit
from app.authz import READERS, STAFF, require
from app.config import Settings
from app.db import tenant_tx

EXAM_TYPES = ("mc", "msel", "case", "short")
DIFFICULTIES = ("easy", "medium", "hard")
MAX_EXAM = 100


class ExamError(Exception):
    pass


def start(engine: Engine, settings: Settings, *, user_id: str, collection_id: str, count: int,
          difficulty: str | None = None, time_limit_seconds: int | None = None,
          immediate: bool = False) -> str:
    if not 1 <= count <= MAX_EXAM or difficulty not in (None, *DIFFICULTIES):
        raise ExamError("bad request")
    if time_limit_seconds is not None and not 30 <= time_limit_seconds <= 6 * 3600:
        raise ExamError("bad time limit")
    if immediate and not settings.allow_immediate_reveal:
        raise ExamError("immediate reveal is disabled")
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        require(conn, user_id, READERS, collection_id)
        ids = list(conn.execute(text(
            "SELECT id FROM questions WHERE collection_id=:c AND review_status='approved' "
            "AND qtype = ANY(:types) AND (CAST(:d AS text) IS NULL OR difficulty=:d)"),
            {"c": collection_id, "types": list(EXAM_TYPES), "d": difficulty}).scalars())
        if not ids:
            raise ExamError("no approved questions match")
        chosen = random.SystemRandom().sample(ids, min(count, len(ids)))
        exam = str(uuid.uuid4())
        conn.execute(text(
            "INSERT INTO exams(tenant_id,id,user_id,question_ids,reveal_policy,deadline) VALUES "
            "(:t,:i,:u,:q,:p, now() + make_interval(secs => CAST(:s AS double precision)))"),
            {"t": tenant, "i": exam, "u": user_id, "q": chosen, "p": "immediate" if immediate else "end",
             "s": time_limit_seconds})
        audit.append(conn, tenant, actor=f"user:{user_id}", action="exam.start", resource=f"exam:{exam}",
                     detail={"count": len(chosen)})
    return exam


def _own_exam(conn: Connection, user_id: str, exam_id: str, *, lock: bool = False):
    """Someone else's exam is indistinguishable from a missing one."""
    require(conn, user_id, READERS)
    row = conn.execute(text(
        "SELECT *, status='finished' OR coalesce(deadline < now(), false) AS closed, "
        "CASE WHEN deadline IS NOT NULL THEN greatest(0, extract(epoch FROM deadline - now()))::int END "
        "AS seconds_left "
        "FROM exams WHERE id=:e AND user_id=:u" + (" FOR UPDATE" if lock else "")),
        {"e": exam_id, "u": user_id}).one_or_none()
    if row is None:
        raise LookupError("no such exam")
    # membership may have been withdrawn since the exam started
    collection = conn.execute(text("SELECT collection_id FROM questions WHERE id=:q"),
                              {"q": row.question_ids[0]}).scalar()
    require(conn, user_id, READERS, str(collection))
    return row


def _score(qtype: str, options: list, correct: list, answer: object) -> float | None:
    if qtype == "short":
        if not isinstance(answer, str) or not 1 <= len(answer) <= 4000 or "\x00" in answer:
            raise ExamError("answer must be text")
        return None
    ids = {o["id"] for o in options}
    if (not isinstance(answer, list) or not answer or not all(isinstance(a, str) and a in ids for a in answer)
            or len(set(answer)) != len(answer) or (qtype != "msel" and len(answer) != 1)):
        raise ExamError("answer must be option ids")
    return 1.0 if set(answer) == set(correct) else 0.0


def answer(engine: Engine, settings: Settings, *, user_id: str, exam_id: str, question_id: str,
           value: object) -> None:
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        exam = _own_exam(conn, user_id, exam_id, lock=True)
        if exam.closed:
            raise ExamError("exam is closed")
        if question_id not in {str(q) for q in exam.question_ids}:
            raise LookupError("question is not part of this exam")
        q = conn.execute(text(
            "SELECT q.qtype, q.options, k.correct FROM questions q "
            "JOIN answer_keys k ON k.tenant_id=q.tenant_id AND k.question_id=q.id WHERE q.id=:q"),
            {"q": question_id}).one()
        score = _score(q.qtype, q.options, q.correct, value)
        if not conn.execute(text(
                "INSERT INTO attempts(tenant_id,exam_id,question_id,answer,score) "
                "VALUES (:t,:e,:q,CAST(:a AS jsonb),:s) ON CONFLICT (tenant_id,exam_id,question_id) DO NOTHING"),
                {"t": tenant, "e": exam_id, "q": question_id, "a": json.dumps(value), "s": score}).rowcount:
            raise ExamError("already answered")


def finish(engine: Engine, settings: Settings, *, user_id: str, exam_id: str) -> None:
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        _own_exam(conn, user_id, exam_id, lock=True)
        if conn.execute(text("UPDATE exams SET status='finished', finished_at=now() "
                             "WHERE id=:e AND status='open'"), {"e": exam_id}).rowcount:
            audit.append(conn, tenant, actor=f"user:{user_id}", action="exam.finish", resource=f"exam:{exam_id}")


def view(engine: Engine, settings: Settings, *, user_id: str, exam_id: str) -> dict:
    with tenant_tx(engine, settings.tenant_id) as conn:
        exam = _own_exam(conn, user_id, exam_id)
        questions = {str(r.id): r for r in conn.execute(text(
            "SELECT q.id, q.qtype, q.stem, q.options, q.difficulty, q.evidence, k.correct, k.explanation, k.rubric "
            "FROM questions q JOIN answer_keys k ON k.tenant_id=q.tenant_id AND k.question_id=q.id "
            "WHERE q.id = ANY(:ids)"), {"ids": exam.question_ids})}
        attempts = {str(r.question_id): r for r in conn.execute(text(
            "SELECT question_id, answer, score FROM attempts WHERE exam_id=:e"), {"e": exam_id})}
        locators = {str(r.id): r.locator for r in conn.execute(text(
            "SELECT id, locator FROM chunks WHERE id = ANY(:ids)"),
            {"ids": [uuid.UUID(e["chunk_id"]) for q in questions.values() for e in q.evidence]})}
    out = []
    for qid in map(str, exam.question_ids):
        q, a = questions[qid], attempts.get(qid)
        item = {"id": qid, "qtype": q.qtype, "stem": q.stem, "options": q.options, "difficulty": q.difficulty,
                "answered": a is not None, "answer": a.answer if a else None}
        if exam.closed or (exam.reveal_policy == "immediate" and a is not None):
            item["score"] = None if a is None or a.score is None else float(a.score)
            item["key"] = {"correct": q.correct, "explanation": q.explanation, "rubric": q.rubric,
                           "sources": [{"quote": e["quote"], "locator": locators.get(e["chunk_id"])}
                                       for e in q.evidence]}
        out.append(item)
    result = {"id": exam_id, "closed": exam.closed, "seconds_left": None if exam.closed else exam.seconds_left,
              "questions": out}
    if exam.closed:
        scored = [float(a.score) for a in attempts.values() if a.score is not None]
        pending = sum(a.score is None for a in attempts.values())
        result["summary"] = {"total": len(out), "answered": len(attempts), "points": sum(scored),
                             "awaiting_grading": pending}
    return result


def history(engine: Engine, settings: Settings, *, user_id: str) -> list[dict]:
    """The caller's own exams with progress. Scores are withheld while an exam is open."""
    with tenant_tx(engine, settings.tenant_id) as conn:
        require(conn, user_id, READERS)
        rows = conn.execute(text(
            "SELECT e.id, e.created_at, cardinality(e.question_ids) AS total, count(a.id) AS answered, "
            "e.status='finished' OR coalesce(e.deadline < now(), false) AS closed, "
            "coalesce(sum(a.score), 0) AS points, count(a.id) FILTER (WHERE a.score IS NULL) AS awaiting "
            "FROM exams e LEFT JOIN attempts a ON a.tenant_id=e.tenant_id AND a.exam_id=e.id "
            "WHERE e.user_id=:u GROUP BY e.tenant_id, e.id ORDER BY e.created_at DESC LIMIT 100"),
            {"u": user_id})
        return [{"id": str(r.id), "created_at": r.created_at.isoformat(), "total": r.total,
                 "answered": r.answered, "closed": r.closed,
                 "points": float(r.points) if r.closed else None, "awaiting_grading": r.awaiting} for r in rows]


def flashcards(engine: Engine, settings: Settings, *, user_id: str, collection_id: str) -> list[dict]:
    with tenant_tx(engine, settings.tenant_id) as conn:
        require(conn, user_id, READERS, collection_id)
        rows = conn.execute(text(
            "SELECT q.id, q.stem, k.correct, k.explanation FROM questions q "
            "JOIN answer_keys k ON k.tenant_id=q.tenant_id AND k.question_id=q.id "
            "WHERE q.collection_id=:c AND q.qtype='flashcard' AND q.review_status='approved' "
            "ORDER BY q.created_at, q.id"), {"c": collection_id})
        return [{"id": str(r.id), "front": r.stem, "back": r.correct[0], "explanation": r.explanation}
                for r in rows]


def grading_queue(engine: Engine, settings: Settings, *, user_id: str) -> list[dict]:
    """Ungraded short answers from closed exams in collections this staff member can reach."""
    with tenant_tx(engine, settings.tenant_id) as conn:
        role = require(conn, user_id, STAFF)
        rows = conn.execute(text(
            "SELECT a.id, a.answer, q.stem, k.correct, k.rubric FROM attempts a "
            "JOIN exams e ON e.tenant_id=a.tenant_id AND e.id=a.exam_id "
            "JOIN questions q ON q.tenant_id=a.tenant_id AND q.id=a.question_id "
            "JOIN answer_keys k ON k.tenant_id=q.tenant_id AND k.question_id=q.id "
            "WHERE a.score IS NULL AND e.user_id <> :u "
            "AND (e.status='finished' OR coalesce(e.deadline < now(), false)) "
            "AND (:owner OR q.collection_id IN (SELECT collection_id FROM collection_members WHERE user_id=:u)) "
            "ORDER BY a.created_at LIMIT 100"), {"u": user_id, "owner": role == "owner"})
        return [{"attempt_id": str(r.id), "stem": r.stem, "answer": r.answer, "model_answer": r.correct[0],
                 "rubric": r.rubric} for r in rows]


def grade(engine: Engine, settings: Settings, *, user_id: str, attempt_id: str, score: float) -> None:
    if not 0 <= score <= 1:
        raise ExamError("score must be between 0 and 1")
    tenant = settings.tenant_id
    with tenant_tx(engine, tenant) as conn:
        require(conn, user_id, STAFF)
        row = conn.execute(text(
            "SELECT q.collection_id, e.user_id, e.status='finished' OR coalesce(e.deadline < now(), false) "
            "AS closed FROM attempts a JOIN exams e ON e.tenant_id=a.tenant_id AND e.id=a.exam_id "
            "JOIN questions q ON q.tenant_id=a.tenant_id AND q.id=a.question_id WHERE a.id=:a"),
            {"a": attempt_id}).one_or_none()
        if row is None:
            raise LookupError("no such attempt")
        require(conn, user_id, STAFF, str(row.collection_id))
        if str(row.user_id) == user_id:
            raise PermissionError("cannot grade your own answer")
        if not row.closed or not conn.execute(text("UPDATE attempts SET score=:s WHERE id=:a AND score IS NULL"),
                                              {"s": score, "a": attempt_id}).rowcount:
            raise ExamError("not awaiting grading")
        audit.append(conn, tenant, actor=f"user:{user_id}", action="exam.grade", resource=f"attempt:{attempt_id}")
