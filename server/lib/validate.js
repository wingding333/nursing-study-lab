// Content validation — the same rules the lab's tools/check.js enforces, so new
// exam content meets the bar before it is served. Reused by the API and the CLI.
//
// Rules:
//  - dup ids: no item id repeats within an exam (across all pools)
//  - uniqueness: no two items share a near-identical stem (Jaccard > 0.42)
//  - blueprint focus: every item declares a topic that exists in the exam
//  - fx tag: every item declares fx (the single tested fact)
//  - giveaway: stem not trivially answerable (length floor)
//  - servable: the API can accept the id, show the item and grade it

import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { normalise, ITEM_ID } from "./items.js";

const JACCARD_MAX = 0.42;
const STEM_MIN = 8; // words, after stripping markup
// NGN unfolding-case steps carry their scenario in the case exhibits, so their own prompt is short.
// Steps often hold only a generic prompt ("Review the nurse's note"); the tested content is in the exhibits and cloze/option fields.
const STEM_MIN_BY_POOL = { NGN: 0 };
const stemMin = (pool) => STEM_MIN_BY_POOL[pool] ?? STEM_MIN;
export const MAX_ITEMS = 3000; // the duplicate check is quadratic

function words(s) {
  return (typeof s === "string" ? s : "")
    .replace(/<[^>]*>/g, " ") // markup is not content: tags must not inflate overlap
    .replace(/&[a-z#0-9]+;/gi, " ")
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

const keyed = (list) => list.filter((o) => o[1]).length;

// Why grading would fail or be wrong for this item, or null. Mirrors the shapes in grade.js.
function answerKeyProblem(raw) {
  const q = normalise(raw);
  if (!q) return "unrecognised shape or answer out of range";
  if (q.ex !== undefined && !(Array.isArray(q.ex) && q.ex.every(Array.isArray))) return "ex must be a list of [title, html]";
  const col = (c) => Number.isInteger(c) && c >= 0 && c < q.cols.length;
  switch (q.fmt) {
    case "mc":
      return keyed(q.o) === 1 ? null : "mc needs exactly one correct option";
    case "sata":
      return keyed(q.o) >= 1 ? null : "sata needs a correct option";
    case "mx":
      return q.rows.every((r) => col(r[1])) ? null : "row answer is not a column";
    case "mxm":
      return q.rows.every((r) => Array.isArray(r[1]) && r[1].every(col)) ? null : "row answer must list columns";
    case "cloze":
      return q.b.every((b, i) => keyed(b) === 1 && q.s.includes(`{${i}}`))
        ? null : "each blank needs a placeholder and exactly one correct option";
    case "bow":
      return keyed(q.a) === 2 && keyed(q.c) === 1 && keyed(q.m) === 2 ? null : "bowtie needs 2 actions, 1 condition, 2 parameters correct";
    case "hl":
      return q.p.some((s) => typeof s !== "string" && s[1]) ? null : "highlight needs a correct segment";
    default:
      return null;
  }
}

export function validateExam(exam) {
  const problems = [];
  const topics = new Set((exam.topics || []).map((t) => t.id));
  const items = [];
  for (const [pool, arr] of Object.entries(exam.pools || {})) {
    if (!Array.isArray(arr)) problems.push(`pool ${pool} is not a list`);
    else for (const it of arr) items.push({ ...it, pool });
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
    const topic = it.topic ?? it.tp;
    if (!topic) problems.push(`missing topic: ${it.id}`);
    else if (topics.size && !topics.has(topic)) problems.push(`unknown topic '${topic}': ${it.id}`);
    if (typeof it.id !== "string" || !ITEM_ID.test(it.id)) problems.push(`bad id: ${it.id}`);
    const key = answerKeyProblem(it);
    if (key) problems.push(`bad item ${it.id}: ${key}`);
    if (words(it.stem).length < stemMin(it.pool))
      problems.push(`stem too short (giveaway risk): ${it.id}`);
  }

  // near-duplicate stems
  // Mirrors tools/check.js: content words only (>3 chars) and cross-pool pairs only.
  // Same-pool items (NGN steps of one case, med-* drills) share templated prompts by design.
  const tok = items.map((it) => ({ id: it.id, pool: it.pool, w: words(it.stem).filter((w) => w.length > 3) }));
  for (let i = 0; i < tok.length; i++)
    for (let j = i + 1; j < tok.length; j++)
      if (tok[i].pool !== tok[j].pool && jaccard(tok[i].w, tok[j].w) > JACCARD_MAX)
        problems.push(`near-dup stems: ${tok[i].id} ~ ${tok[j].id}`);

  return { ok: problems.length === 0, count: items.length, problems };
}

// Whole content tree: every file parses and validates, ids match filenames,
// and every exam listed in courses.json exists.
export async function validateStore(root) {
  const problems = [];
  const exams = [];
  const json = async (path, name) => {
    try {
      return JSON.parse(await readFile(path, "utf8"));
    } catch (e) {
      problems.push(`${name}: cannot read (${e.message})`);
      return null;
    }
  };
  const files = (await readdir(join(root, "exams"))).filter((f) => f.endsWith(".json")).sort();
  for (const file of files) {
    const exam = await json(join(root, "exams", file), file);
    if (!exam) continue;
    const result = validateExam(exam);
    if (`${exam.id}.json` !== file) result.problems.push(`id '${exam.id}' does not match the filename`);
    exams.push({ file, count: result.count, problems: result.problems });
    problems.push(...result.problems.map((p) => `${file}: ${p}`));
  }
  const courses = await json(join(root, "courses.json"), "courses.json");
  if (courses && !Array.isArray(courses)) problems.push("courses.json must be an array");
  else
    for (const c of courses || [])
      for (const id of Array.isArray(c.exams) ? c.exams : [])
        if (!files.includes(`${id}.json`)) problems.push(`courses.json: exam '${id}' has no file`);
  return { ok: problems.length === 0, exams, problems };
}
