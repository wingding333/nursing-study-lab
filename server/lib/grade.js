// Server-side grading. Mirrors grade() in build/qengine.js; test/parity.test.js
// runs both on the same items and compares scores. Change them together.
//
// Responses use displayed indexes (see publicView.viewOrders):
//   mc, sata, hl  {selected:[i,...]}      (hl: indexes into p)
//   mx, mxm       {rows:[[col,...],...]}  (one array per displayed row)
//   cloze         {blanks:[i,...]}
//   bow           {a:[i,i], c:[i], m:[i,i]}
//   num           {value:"12.5"}

export class BadResponse extends Error {}
const bad = (msg) => {
  throw new BadResponse(msg);
};

function exactKeys(obj, keys) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) bad("response must be an object");
  const got = Object.keys(obj);
  if (got.length !== keys.length || !keys.every((k) => Object.hasOwn(obj, k)))
    bad(`response needs exactly: ${keys.join(", ")}`);
}

function indexes(list, n) {
  if (!Array.isArray(list) || list.length > n) bad("expected a list of indexes");
  if (!list.every((i) => Number.isInteger(i) && i >= 0 && i < n)) bad("index out of range");
  if (new Set(list).size !== list.length) bad("repeated index");
  return list;
}

// +/- scoring: one point per correct pick, minus one per wrong pick, floor 0
const plusMinus = (picked, correct) => {
  let cs = 0, wi = 0, nc = 0;
  correct.forEach((c, i) => {
    if (c) nc++;
    if (picked[i]) c ? cs++ : wi++;
  });
  return { score: Math.max(0, cs - wi), max: nc };
};

const option = (list, ord, chosen) =>
  ord.map((src, shown) => ({
    index: shown,
    correct: !!list[src][1],
    selected: chosen.includes(shown),
    rationale: list[src][2] ?? "",
  }));

export function grade(q, ord, response) {
  switch (q.fmt) {
    case "mc":
    case "sata": {
      exactKeys(response, ["selected"]);
      const sel = indexes(response.selected, q.o.length);
      if (q.fmt === "mc" ? sel.length !== 1 : sel.length < 1) bad("incomplete response");
      const detail = option(q.o, ord.o, sel);
      if (q.fmt === "mc") return { score: detail[sel[0]].correct ? 1 : 0, max: 1, detail };
      return { ...plusMinus(detail.map((d) => d.selected), detail.map((d) => d.correct)), detail };
    }
    case "hl": {
      exactKeys(response, ["selected"]);
      const sel = indexes(response.selected, q.p.length);
      if (!sel.length) bad("incomplete response");
      if (sel.some((i) => typeof q.p[i] === "string")) bad("segment is not selectable");
      const keys = q.p.map((s, i) => (typeof s === "string" ? null : i)).filter((i) => i !== null);
      const detail = keys.map((i) => ({
        index: i, correct: !!q.p[i][1], selected: sel.includes(i), rationale: q.p[i][2] ?? "",
      }));
      return { ...plusMinus(detail.map((d) => d.selected), detail.map((d) => d.correct)), detail };
    }
    case "mx":
    case "mxm": {
      exactKeys(response, ["rows"]);
      if (!Array.isArray(response.rows) || response.rows.length !== q.rows.length) bad("one entry per row");
      const rows = response.rows.map((r) => indexes(r, q.cols.length));
      const cols = q.cols.map((_, i) => i);
      if (q.fmt === "mx") {
        if (rows.some((r) => r.length !== 1)) bad("incomplete response");
        const detail = ord.rows.map((src, shown) => ({
          index: shown,
          correct: rows[shown][0] === q.rows[src][1],
          answer: [q.rows[src][1]],
          rationale: q.rows[src][2] ?? "",
        }));
        return { score: detail.filter((d) => d.correct).length, max: q.rows.length, detail };
      }
      if (!rows.some((r) => r.length)) bad("incomplete response");
      const picked = [], correct = [];
      const detail = ord.rows.map((src, shown) => {
        const want = cols.map((c) => q.rows[src][1].includes(c));
        const got = cols.map((c) => rows[shown].includes(c));
        picked.push(...got);
        correct.push(...want);
        return {
          index: shown,
          correct: got.every((g, c) => g === want[c]),
          answer: cols.filter((c) => want[c]),
          rationale: q.rows[src][2] ?? "",
        };
      });
      return { ...plusMinus(picked, correct), detail };
    }
    case "cloze": {
      exactKeys(response, ["blanks"]);
      const picks = response.blanks;
      if (!Array.isArray(picks) || picks.length !== q.b.length) bad("incomplete response");
      let score = 0;
      const detail = q.b.map((bl, bi) => {
        const [pick] = indexes([picks[bi]], bl.length);
        const options = option(bl, ord.b[bi], [pick]);
        if (options[pick].correct) score++;
        return { blank: bi, options };
      });
      return { score, max: q.b.length, detail };
    }
    case "bow": {
      exactKeys(response, ["a", "c", "m"]);
      const need = { a: 2, c: 1, m: 2 };
      let score = 0;
      const detail = {};
      for (const k of ["a", "c", "m"]) {
        const sel = indexes(response[k], q[k].length);
        if (sel.length !== need[k]) bad("incomplete response");
        detail[k] = option(q[k], ord[k], sel);
        score += detail[k].filter((d) => d.selected && d.correct).length;
      }
      return { score, max: 5, detail };
    }
    case "num": {
      exactKeys(response, ["value"]);
      if (typeof response.value !== "string" || response.value.length > 32) bad("value must be a short string");
      const v = parseFloat(response.value.replace(/,/g, "").trim());
      if (Number.isNaN(v)) bad("incomplete response");
      const ok = Math.abs(v - q.ans) <= (q.tol || 0);
      return { score: ok ? 1 : 0, max: 1, detail: { correct: ok, answer: q.ans, steps: q.steps ?? "" } };
    }
    default:
      return bad("unsupported item");
  }
}
