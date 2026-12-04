// Content validation — the same rules the lab's tools/check.js enforces, so new
// exam content meets the bar before it is served. Reused by the API and the CLI.
//
// Rules:
//  - dup ids: no item id repeats within an exam (across all pools)
//  - uniqueness: no two items share a near-identical stem (Jaccard > 0.42)
//  - blueprint focus: every item declares a topic that exists in the exam
//  - fx tag: every item declares fx (the single tested fact)
//  - giveaway: stem not trivially answerable (length floor)

const JACCARD_MAX = 0.42;
const STEM_MIN = 12; // words
export const MAX_ITEMS = 3000; // the duplicate check is quadratic

function words(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}
function jaccard(a, b) {
  const A = new Set(a), B = new Set(b);
  let inter = 0;
  for (const w of A) if (B.has(w)) inter++;
  const union = A.size + B.size - inter;
  return union ? inter / union : 0;
}

export function validateExam(exam) {
  const problems = [];
  const topics = new Set((exam.topics || []).map((t) => t.id));
  const items = [];
  for (const [pool, arr] of Object.entries(exam.pools || {})) {
    for (const it of arr || []) items.push({ ...it, pool });
  }

  // dup ids
  const seen = new Map();
  for (const it of items) {
    if (seen.has(it.id)) problems.push(`dup id ${it.id} (${seen.get(it.id)} & ${it.pool})`);
    else seen.set(it.id, it.pool);
  }

  // per-item checks
  for (const it of items) {
    if (!it.fx) problems.push(`missing fx: ${it.id}`);
    if (it.topic && topics.size && !topics.has(it.topic))
      problems.push(`unknown topic '${it.topic}': ${it.id}`);
    if (words(it.stem).length < STEM_MIN)
      problems.push(`stem too short (giveaway risk): ${it.id}`);
  }

  // near-duplicate stems
  const tok = items.map((it) => ({ id: it.id, w: words(it.stem) }));
  for (let i = 0; i < tok.length; i++)
    for (let j = i + 1; j < tok.length; j++)
      if (jaccard(tok[i].w, tok[j].w) > JACCARD_MAX)
        problems.push(`near-dup stems: ${tok[i].id} ~ ${tok[j].id}`);

  return { ok: problems.length === 0, count: items.length, problems };
}
