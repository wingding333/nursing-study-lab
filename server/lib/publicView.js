// Answer-free payloads. Built from an allowlist of fields: a field that is not
// copied here cannot leak. Excluded: correct flags, answer, ans, tol, rationale,
// st (test-taking strategy), steps, src/cite, fx, blueprintFocus, notes.
//
// Option order is a keyed permutation per (token, exam, item), so the position
// of an option says nothing about whether it is correct. `v` identifies the
// exact view; grading rejects a response made against a different one.

import { createHmac, createHash } from "node:crypto";
import { normalise } from "./items.js";

function permutation(secret, key, n) {
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const h = createHmac("sha256", secret).update(`${key}|${i}`).digest();
    const j = h.readUInt32BE(0) % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

// order maps displayed index -> authored index
export function viewOrders(q, secret, scope) {
  const p = (field, n) => permutation(secret, `${scope}|${q.id}|${field}`, n);
  switch (q.fmt) {
    case "mc":
    case "sata":
      return { o: p("o", q.o.length) };
    case "mx":
    case "mxm":
      return { rows: p("rows", q.rows.length) };
    case "cloze":
      return { b: q.b.map((bl, i) => p(`b${i}`, bl.length)) };
    case "bow":
      return { a: p("a", q.a.length), c: p("c", q.c.length), m: p("m", q.m.length) };
    default:
      return {};
  }
}

function body(q, ord) {
  const out = { id: q.id, tp: q.tp, fmt: q.fmt, stem: q.stem };
  if (Array.isArray(q.ex)) out.ex = q.ex.map((t) => [t[0], t[1]]);
  const texts = (list, order) => order.map((i) => list[i][0]);
  switch (q.fmt) {
    case "mc":
    case "sata":
      out.o = texts(q.o, ord.o);
      break;
    case "mx":
    case "mxm":
      out.rows = texts(q.rows, ord.rows);
      out.cols = [...q.cols];
      if (q.rowHead) out.rowHead = q.rowHead;
      break;
    case "cloze":
      out.s = q.s;
      out.b = q.b.map((bl, i) => texts(bl, ord.b[i]));
      break;
    case "bow":
      for (const k of ["a", "c", "m"]) out[k] = texts(q[k], ord[k]);
      break;
    case "hl":
      // plain text stays a string; a selectable segment is {sel:text}
      out.p = q.p.map((s) => (typeof s === "string" ? s : { sel: s[0] }));
      break;
    case "num":
      if (q.unit) out.unit = q.unit;
      if (q.hint) out.hint = q.hint;
      break;
  }
  return out;
}

export function publicItem(raw, secret, scope) {
  const q = normalise(raw);
  if (!q) return null;
  const out = body(q, viewOrders(q, secret, scope));
  out.v = createHash("sha256").update(JSON.stringify(out)).digest("hex").slice(0, 16);
  return out;
}

export function publicPool(pool, secret, scope) {
  return pool.map((it) => publicItem(it, secret, scope)).filter(Boolean);
}

export function publicExam(exam, secret, scope) {
  const pools = {};
  for (const [key, arr] of Object.entries(exam.pools || {}))
    if (Array.isArray(arr)) pools[key] = publicPool(arr, secret, scope);
  return {
    id: exam.id,
    course: exam.course,
    title: exam.title,
    date: exam.date,
    chapters: (exam.chapters || []).map((c) => ({ id: c.id, title: c.title })),
    topics: (exam.topics || []).map((t) => ({ id: t.id, chapter: t.chapter })),
    pools,
  };
}
