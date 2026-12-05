// Item shapes. The lab's shape (build/qengine.js) is canonical:
//   {id,tp,fmt,stem,ex?, o | rows+cols | s+b | c+a+m | p | ans+tol, st?, src?}
// The server's older shape {options, answer:<index>, rationale, cite} is
// mapped onto it. Anything unrecognised returns null and is never served.

const isText = (v) => typeof v === "string";
export const ITEM_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;

const options = (a) => Array.isArray(a) && a.length > 0 && a.every((o) => Array.isArray(o) && isText(o[0]));

export function normalise(it) {
  if (!it || !isText(it.id) || !isText(it.stem)) return null;
  if (!it.fmt && Array.isArray(it.options)) {
    const answer = it.answer;
    if (!it.options.every(isText) || !Number.isInteger(answer) || answer < 0 || answer >= it.options.length) return null;
    return {
      ...it,
      fmt: "mc",
      tp: it.tp ?? it.topic,
      o: it.options.map((text, i) => [text, i === answer ? 1 : 0, ""]),
      rationale: it.rationale,
      src: it.src ?? it.cite,
    };
  }
  const q = { ...it, tp: it.tp ?? it.topic };
  switch (q.fmt) {
    case "mc":
    case "sata":
      return options(q.o) ? q : null;
    case "mx":
    case "mxm":
      return options(q.rows) && Array.isArray(q.cols) && q.cols.every(isText) ? q : null;
    case "cloze":
      return isText(q.s) && Array.isArray(q.b) && q.b.length > 0 && q.b.every(options) ? q : null;
    case "bow":
      return options(q.a) && options(q.c) && options(q.m) ? q : null;
    case "hl":
      return Array.isArray(q.p) && q.p.every((s) => isText(s) || (Array.isArray(s) && isText(s[0]))) ? q : null;
    case "num":
      return Number.isFinite(q.ans) ? q : null;
    default:
      return null;
  }
}
