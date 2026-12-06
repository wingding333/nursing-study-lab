// Import the lab's question pools (build/*.js, ADR-3) into this server's exam JSON.
//
//   node scripts/import-lab-pools.mjs [examId] [--dry-run] [--force] [--build DIR] [--out DATA_DIR]
//
// examId defaults to nurs316-exam4. Output: <DATA_DIR>/exams/<examId>.json
// (DATA_DIR defaults to the server config: env DATA_DIR or server/data).
// --dry-run prints counts per pool and every validation failure, writes nothing.
// Without --force, nothing is written unless the whole exam passes validateExam
// (the same check `npm run validate` runs).
//
// Loading: each pool data file is run with node:vm in a fresh context that holds
// only the empty pool arrays (no require, process, document, window, timers;
// string code generation off; 2 s timeout). Files that need anything else fail
// and are reported. vm is not a security boundary: this only runs repo source.
// UI modules are never run. The one exception is the `const MD={...};` helper
// literal cut out of mod_meds.js, which only builds item objects.
//
// Pools:
//   QB SW PM TR MK  qb_ / sw_ / pm_ / tr_ / mk_*.js, items already in lab shape
//   MKX             mkx_*.js original mock pool (served by mock.js). The lab's
//                   mk:'50'|'51'|'21'|'all' tag is kept as mock:'ch50'|'ch51'|'ch21'|'all'.
//   NGN             ng_*.js cases; each case step becomes one item `<caseId>-i<k>`
//                   (same ids as tools/check.js), with the case chart as exhibits
//   XQ              medication drills only (mod_meds_c*.js -> med-*). The other
//                   XQ items are generated inside UI modules (mod_extras, mod_triage,
//                   mod_sim) and are not imported.
// Topics come from the guide files (G: id, ch, title).
//
// Answers stay in the written file (owner data). Student routes serve items
// through lib/publicView.js, which copies an allowlist of fields only.

import vm from "node:vm";
import { readFile, readdir, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateExam } from "../lib/validate.js";

const HERE = dirname(fileURLToPath(import.meta.url));
export const DEFAULT_BUILD = resolve(HERE, "..", "..", "build");
const DEFAULT_DATA = resolve(HERE, "..", "data");

// pool key -> file pattern in build/
export const SOURCES = [
  { key: "QB", re: /^qb_.*\.js$/ },
  { key: "SW", re: /^sw_.*\.js$/ },
  { key: "PM", re: /^pm_.*\.js$/ },
  { key: "TR", re: /^tr_.*\.js$/ },
  { key: "MK", re: /^mk_.*\.js$/ },
  { key: "MKX", re: /^mkx_.*\.js$/ },
  { key: "NGN", re: /^ng_.*\.js$/ },
  { key: "XQ", re: /^mod_meds_c\d+\.js$/, prelude: "meds" },
];
const GUIDE_RE = /^guide_ch\d+\.js$/;
const POOL_NAMES = ["QB", "SW", "PM", "TR", "MK", "MKX", "NGN", "XQ", "G", "MEDS"];

// Fields copied from a lab item. Everything else (UI flags such as hg, mon) is
// dropped or converted. tp is written as `topic`.
const ITEM_FIELDS = [
  "id", "fmt", "fx", "stem", "ex", "o", "rows", "cols", "rowHead", "s", "b", "c", "a", "m", "p",
  "ans", "tol", "unit", "hint", "steps", "st", "src", "mock",
];

// MKX mock tag: lab mk:'50' -> 'ch50'; 'all' stays 'all'.
export const mockTag = (mk) => (mk == null ? undefined : /^\d+$/.test(String(mk)) ? `ch${mk}` : String(mk));

// ---------- loading ----------

// Run one source string in a fresh context with only the pool arrays defined.
export function evalPoolSource(code, filename = "pool.js") {
  const ctx = Object.fromEntries(POOL_NAMES.map((k) => [k, []]));
  vm.createContext(ctx, { codeGeneration: { strings: false, wasm: false } });
  vm.runInContext(code, ctx, { filename, timeout: 2000 });
  // JSON round trip: plain objects/arrays from this realm, no functions
  const out = {};
  for (const k of POOL_NAMES) out[k] = JSON.parse(JSON.stringify(ctx[k]));
  return out;
}

// `const MD={...};` from mod_meds.js, renamed so it is visible on the context.
async function medsPrelude(buildDir) {
  const src = await readFile(join(buildDir, "mod_meds.js"), "utf8");
  const m = src.match(/^const MD=\{[\s\S]*?^\};/m);
  if (!m) throw new Error("mod_meds.js: MD helper not found");
  return m[0].replace(/^const MD=/, "var MD=");
}

export async function loadLab(buildDir = DEFAULT_BUILD) {
  const files = (await readdir(buildDir)).sort();
  const errors = [];
  const run = async (file, prelude = "") => {
    try {
      return evalPoolSource(prelude + "\n" + (await readFile(join(buildDir, file), "utf8")), file);
    } catch (e) {
      errors.push(`${file}: ${e.message}`);
      return null;
    }
  };
  const guides = [];
  for (const f of files.filter((f) => GUIDE_RE.test(f))) guides.push(...((await run(f))?.G || []));
  const pools = {};
  const sourceFiles = {};
  let meds = null;
  for (const { key, re, prelude } of SOURCES) {
    pools[key] = [];
    sourceFiles[key] = files.filter((f) => re.test(f));
    for (const f of sourceFiles[key]) {
      if (prelude === "meds" && meds === null) meds = await medsPrelude(buildDir).catch((e) => (errors.push(e.message), ""));
      const got = await run(f, prelude === "meds" ? meds : "");
      if (got) pools[key].push(...got[key]);
    }
  }
  return { guides, pools, sourceFiles, errors };
}

// ---------- mapping ----------

const esc = (s) => String(s ?? "");
const table = (head, rows) =>
  `<table><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
    .join("")}</table>`;

// PM monitor strip -> one exhibit tab (display only; carries no key)
function monitorExhibit(mon) {
  if (!mon || typeof mon !== "object") return null;
  const v = [["HR", mon.hr], ["BP", mon.bp], ["SpO2", mon.spo2 != null ? `${mon.spo2}%` : null], ["RR", mon.rr], ["Temp", mon.t]]
    .filter((x) => x[1] != null);
  return ["Monitor", `<p><b>${esc(mon.who)}</b>${mon.dx ? ` · ${esc(mon.dx)}` : ""}</p>${table(v.map((x) => x[0]), [v.map((x) => x[1])])}`];
}

// NGN case chart as seen at step k: notes plus any unfolded notes up to k.
export function caseExhibits(c, k) {
  const e = c.ehr || {};
  const ex = [];
  const notes = [...(e.notes || []).map((n) => [n[0], n[1]])];
  for (const [at, n] of Object.entries(c.unfold || {})) if (Number(at) <= k) notes.push([n[0], n[1]]);
  if (notes.length) ex.push(["Nurses' notes", notes.map((n) => `<p><b>${esc(n[0])}</b> ${esc(n[1])}</p>`).join("")]);
  if (e.hp) ex.push(["History", esc(e.hp)]);
  if (Array.isArray(e.vs) && e.vs.length) ex.push(["Vital signs", table(["Time", "Temp", "HR", "RR", "BP", "SpO2", "Pain"], e.vs)]);
  if (Array.isArray(e.labs) && e.labs.length)
    ex.push(["Labs", table(["Test", "Range", ...(e.labcols || [])], e.labs.map((r) => r.slice(0, 2 + (e.labcols || []).length)))]);
  if (Array.isArray(e.orders) && e.orders.length) ex.push(["Orders", `<ul>${e.orders.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>`]);
  return ex;
}

// One lab item -> server item (lab shape, `topic` instead of `tp`).
export function mapItem(raw, extra = {}) {
  const it = { ...raw, ...extra };
  const out = {};
  for (const f of ITEM_FIELDS) if (it[f] !== undefined) out[f] = it[f];
  out.topic = it.topic ?? it.tp;
  if (it.mock === undefined && it.mk !== undefined) out.mock = mockTag(it.mk);
  const ex = [...(Array.isArray(out.ex) ? out.ex : [])];
  const mon = monitorExhibit(it.mon);
  if (mon) ex.unshift(mon);
  if (ex.length) out.ex = ex;
  else delete out.ex;
  return JSON.parse(JSON.stringify(out));
}

export function mapNgnCase(c) {
  return (c.items || []).map((step, k) =>
    mapItem(step, { id: `${c.id}-i${k}`, tp: step.tp ?? c.tp, ex: [...caseExhibits(c, k), ...(step.ex || [])] }),
  );
}

export function mapTopics(guides) {
  const topics = guides.map((g) => ({ id: g.id, chapter: `ch${g.ch}`, blueprintFocus: g.title }));
  const chapters = [...new Set(guides.map((g) => `ch${g.ch}`))].map((id) => ({ id, title: `Ch ${id.slice(2)}` }));
  return { topics, chapters };
}

// Per-item validation: the item checks of validateExam (no cross-item checks).
export function itemProblems(item, topics, pool = "P") {
  return validateExam({ topics, pools: { [pool]: [item] } }).problems;
}

// Build the exam. Items with per-item problems are rejected (left out) and listed.
export function buildExam(lab, meta) {
  const { topics, chapters: guessed } = mapTopics(lab.guides);
  // keep titles and order from the existing exam file; new chapters go last
  const prev = meta.chapters || [];
  const rank = (c) => {
    const i = prev.findIndex((m) => m.id === c.id);
    return i < 0 ? prev.length : i;
  };
  const chapters = guessed.map((c) => prev.find((m) => m.id === c.id) || c).sort((x, y) => rank(x) - rank(y));
  const pools = {};
  const counts = {};
  const rejected = [];
  for (const [key, arr] of Object.entries(lab.pools)) {
    const mapped = key === "NGN" ? arr.flatMap(mapNgnCase) : arr.map((it) => mapItem(it));
    pools[key] = [];
    for (const item of mapped) {
      const p = itemProblems(item, topics, key);
      if (p.length) rejected.push({ pool: key, id: item.id, problems: p });
      else pools[key].push(item);
    }
    counts[key] = { source: key === "NGN" ? `${arr.length} cases` : arr.length, items: mapped.length, kept: pools[key].length };
  }
  const exam = {
    id: meta.id,
    course: meta.course,
    title: meta.title,
    ...(meta.date ? { date: meta.date } : {}),
    chapters,
    topics,
    pools,
  };
  return { exam, counts, rejected, check: validateExam(exam) };
}

// ---------- CLI ----------

function parseArgs(argv) {
  const o = { examId: "nurs316-exam4", dryRun: false, force: false, build: DEFAULT_BUILD, out: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") o.dryRun = true;
    else if (a === "--force") o.force = true;
    else if (a === "--build") o.build = resolve(argv[++i]);
    else if (a === "--out") o.out = resolve(argv[++i]);
    else if (a.startsWith("-")) throw new Error(`unknown option ${a}`);
    else o.examId = a;
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(o.examId)) throw new Error(`bad exam id ${o.examId}`);
  return o;
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const dataDir = o.out || (process.env.DATA_DIR ? resolve(process.env.DATA_DIR) : DEFAULT_DATA);
  const target = join(dataDir, "exams", `${o.examId}.json`);
  // keep course/title/date/chapter titles from an existing file of the same id
  const prev = existsSync(target) ? JSON.parse(await readFile(target, "utf8")) : {};
  const meta = {
    id: o.examId,
    course: prev.course || o.examId.split("-")[0],
    title: prev.title || o.examId,
    date: prev.date,
    chapters: prev.chapters,
  };
  const lab = await loadLab(o.build);
  const { exam, counts, rejected, check } = buildExam(lab, meta);

  console.log(`import ${o.examId} from ${o.build}`);
  console.log(`topics: ${exam.topics.length}  chapters: ${exam.chapters.map((c) => c.id).join(", ")}`);
  for (const [k, c] of Object.entries(counts))
    console.log(`  ${k.padEnd(4)} files ${String(lab.sourceFiles[k].length).padStart(2)}  source ${String(c.source).padStart(8)}  items ${String(c.items).padStart(4)}  kept ${String(c.kept).padStart(4)}`);
  const total = Object.values(exam.pools).reduce((n, a) => n + a.length, 0);
  console.log(`  total kept ${total}, rejected ${rejected.length}`);
  for (const e of lab.errors) console.log(`  load error: ${e}`);
  for (const r of rejected) for (const p of r.problems) console.log(`  rejected [${r.pool}] ${p}`);
  const examLevel = check.problems;
  console.log(`exam-level validation: ${examLevel.length ? `${examLevel.length} problems` : "OK"}`);
  for (const p of examLevel) console.log(`  - ${p}`);

  const failed = lab.errors.length > 0 || rejected.length > 0 || !check.ok;
  if (o.dryRun) {
    console.log("dry run: nothing written");
    process.exit(failed ? 1 : 0);
  }
  if (failed && !o.force) {
    console.log("not written: fix the problems above or pass --force");
    process.exit(1);
  }
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(exam, null, 1) + "\n");
  console.log(`wrote ${target} (${total} items). List ${o.examId} in courses.json to publish it, then npm run validate.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(`import failed: ${e.message}`);
    process.exit(2);
  });
}
