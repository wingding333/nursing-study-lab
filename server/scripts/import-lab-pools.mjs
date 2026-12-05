// Imports the lab's question pools into this server's store as data/exams/<examId>.json.
//
//   node scripts/import-lab-pools.mjs <examId> [--dry-run] [--html ../dist/index.html]
//        [--data-dir DIR] [--pools QB,SW,...] [--course ID] [--title TEXT]
//
// Source: the built lab page (dist/index.html, `python3 tools/build.py`). Like
// tools/check.js, its single <script> is evaluated (here in a vm sandbox with
// DOM stubs) and the pool arrays are read back. The page is the same code the
// students run, so runtime-generated items (XQ from mod_extras.js) are included.
//
// Mapping (lab shape is the server's canonical item shape, lib/items.js):
//   QB SW TR MK XQ  items copied as is; `topic` added from `tp`.
//   PM              + exhibit "Monitor" built from `mon` (the item is unreadable without it).
//   NGN             cases flattened: each of the 6 items becomes one item (its own id),
//                   tp from the case, `caseId` + `step`, and exhibits rebuilt from the
//                   case EHR as the lab shows them at that step (notes incl. unfold
//                   entries up to the step, H&P, vitals, labs, orders, monitor).
//                   Not imported: title/who/room, `check` (debrief list) and
//                   `outcome`, because the server has no case type; the exam keeps
//                   only gradable items. Clients regroup by `caseId`/`step`.
//   SIM             only `check` items (lab shape, own ids). `steps` (sort/sequence
//                   interactions) are not a gradable item shape and are skipped.
//   DRILL           each drill fact {q,a,o,fx} becomes an mc item `<drillId>-f<k>`;
//                   drill `groups` are recall lists, not questions, and are skipped.
// Not imported at all: CMP (comparison tables), BSIM/DRX/BM (interaction engines).
//
// Every candidate item is checked with lib/validate.js. Items that fail are
// dropped and listed (with the validator's reason); the written exam always
// passes `npm run validate`.
//
// Upsert: an existing exam file keeps its other pools, chapters and topics
// (imported ones replace by id) plus id/course/title/date. Output is
// deterministic, so a re-run with unchanged sources writes nothing.
// courses.json is never edited: a new exam stays a draft (owner tokens only)
// until it is listed there by hand (ADR-S5). Answers stay out of student
// payloads through lib/publicView.js as for any other content.

import vm from "node:vm";
import { readFile, writeFile, rename, readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { validateExam } from "../lib/validate.js";

const SERVER = join(dirname(fileURLToPath(import.meta.url)), "..");
const REPO = join(SERVER, "..");

export const FLAT_POOLS = ["QB", "SW", "PM", "TR", "MK", "XQ"];
export const ALL_POOLS = [...FLAT_POOLS, "NGN", "SIM", "DRILL"];
const LAB_VARS = ["G", "CH", "CH_ORDER", ...FLAT_POOLS, "NGN", "SIM", "DRILLS"];

// ---------- loading ----------

function stubs() {
  const noop = () => {};
  const el = new Proxy(function () {}, {
    get: (_, k) => (k === Symbol.toPrimitive ? () => "" : el),
    apply: () => el,
    construct: () => el,
  });
  const store = { getItem: () => null, setItem: noop, removeItem: noop };
  const g = {
    console: { log: noop, warn: noop, error: noop, info: noop },
    document: {
      addEventListener: noop,
      querySelector: () => el,
      querySelectorAll: () => [],
      getElementById: () => el,
      createElement: () => el,
      documentElement: { setAttribute: noop, removeAttribute: noop, style: {} },
      body: el,
    },
    location: { hash: "" },
    navigator: {},
    localStorage: store,
    sessionStorage: store,
    matchMedia: () => ({ matches: false, addEventListener: noop }),
    setTimeout: noop, clearTimeout: noop, setInterval: noop, clearInterval: noop,
    requestAnimationFrame: noop, cancelAnimationFrame: noop,
    addEventListener: noop, removeEventListener: noop, dispatchEvent: noop,
    innerWidth: 1512, innerHeight: 860,
  };
  // the page's top level is the window
  g.window = g.self = g;
  g.__inert = el;
  return g;
}

// Evaluates the lab page's script and returns its pools (plain JSON copies).
export function loadLabPools(html) {
  const parts = html.split("<script>");
  if (parts.length < 2) throw new Error("no inline <script> in the lab page");
  const js = parts[1].split("</script>")[0].replace("boot();", "");
  const grab = LAB_VARS.map((n) => `${n}:typeof ${n}!=="undefined"?${n}:null`).join(",");
  const script = new vm.Script(`${js}\n;globalThis.__LAB={${grab}};`);
  const extra = [];
  // Browser APIs touched at load time and not stubbed above get an inert stub,
  // then the page is evaluated again in a fresh context.
  for (let attempt = 0; attempt < 40; attempt++) {
    const g = stubs();
    for (const name of extra) g[name] = g.__inert;
    const ctx = vm.createContext(g);
    try {
      script.runInContext(ctx, { timeout: 20000 });
      // JSON round trip: drops functions, leaves no references into the sandbox
      return JSON.parse(JSON.stringify(ctx.__LAB));
    } catch (e) {
      const m = /^(\w+) is not defined$/.exec(e?.message || "");
      if (!m || extra.includes(m[1])) throw new Error(`lab page failed to load: ${e?.message || e}`);
      extra.push(m[1]);
    }
  }
  throw new Error("lab page needs too many browser APIs to load");
}

// ---------- mapping ----------

const chapterId = (ch) => `ch${ch}`;

export function mapTopics(lab) {
  const order = lab.CH_ORDER || [...new Set((lab.G || []).map((t) => String(t.ch)))];
  const chapters = order.map((ch) => ({ id: chapterId(ch), title: lab.CH?.[ch]?.name || `Ch ${ch}` }));
  const topics = (lab.G || []).map((t) => ({
    id: t.id,
    chapter: chapterId(t.ch),
    blueprintFocus: t.title,
    ...(t.bp !== undefined ? { bp: t.bp } : {}),
  }));
  return { chapters, topics };
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const table = (head, rows) =>
  `<table><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr>${rows
    .map((r) => `<tr>${r.map((x) => `<td>${esc(x ?? "")}</td>`).join("")}</tr>`)
    .join("")}</table>`;

export function monitorHTML(m) {
  if (!m) return "";
  const rows = [["HR", m.hr], ["BP", m.bp], ["SpO₂", m.spo2 !== undefined ? `${m.spo2}%` : undefined], ["RR", m.rr], ["Temp", m.t]]
    .filter((r) => r[1] !== undefined);
  return `<p><b>${esc(m.who || "")}</b>${m.dx ? ` · ${esc(m.dx)}` : ""}</p>${table(["Vital", "Value"], rows)}`;
}

// The EHR exhibits the lab shows when the case reaches item `step` (see build/ngn.js).
export function caseExhibits(c, step) {
  const ehr = c.ehr || {};
  const ex = [];
  const notes = (ehr.notes || []).filter((n) => !n[3]).map((n) => [n[0], n[1]]);
  for (let j = 0; j <= step; j++) if (c.unfold?.[j]) notes.push([c.unfold[j][0], c.unfold[j][1]]);
  if (notes.length) ex.push(["Nurses' Notes", notes.map((n) => `<p><b>${esc(n[0])}</b> ${n[1]}</p>`).join("")]);
  if (ehr.hp) ex.push(["History and Physical", ehr.hp]);
  if (ehr.vs?.length) ex.push(["Vital Signs", table(["Time", "Temp", "HR", "RR", "BP", "SpO₂", "Pain"], ehr.vs)]);
  if (ehr.labs?.length)
    ex.push(["Laboratory Results", table(["Lab (reference range)", ...(ehr.labcols || [])], ehr.labs.map((l) => [`${l[0]} (${l[1]})`, ...l.slice(2, 2 + (ehr.labcols || []).length)]))]);
  if (ehr.orders?.length) ex.push(["Orders", `<ul>${ehr.orders.map((o) => `<li>${o}</li>`).join("")}</ul>`]);
  const mon = Array.isArray(c.mon) ? c.mon[Math.min(step, c.mon.length - 1)] : null;
  if (mon) ex.push(["Monitor", monitorHTML(mon)]);
  return ex;
}

const withTopic = (it, tp) => ({ ...it, tp, topic: tp });

// pool -> list of { item } or { id, skip } candidates
export function mapPool(pool, list) {
  const out = [];
  for (const raw of list || []) {
    if (FLAT_POOLS.includes(pool)) {
      const it = withTopic(raw, raw.tp);
      if (pool === "PM" && raw.mon) it.ex = [["Monitor", monitorHTML(raw.mon)], ...(raw.ex || [])];
      out.push({ item: it });
    } else if (pool === "NGN") {
      (raw.items || []).forEach((q, k) => {
        const ex = caseExhibits(raw, k);
        out.push({ item: { ...withTopic({ id: q.id ?? `${raw.id}-i${k}`, ...q }, raw.tp), caseId: raw.id, step: k, ...(ex.length ? { ex } : {}) } });
      });
      out.push({ id: raw.id, skip: "case title/check/outcome not imported (no case type in server schema); items kept" , info: true });
    } else if (pool === "SIM") {
      (raw.check || []).forEach((q, k) => out.push({ item: { ...withTopic({ id: q.id ?? `${raw.id}-c${k}`, ...q }, raw.tp), simId: raw.id } }));
      if (raw.steps?.length) out.push({ id: raw.id, skip: `${raw.steps.length} interactive steps not a gradable shape`, info: true });
    } else if (pool === "DRILL") {
      (raw.facts || []).forEach((f, k) =>
        out.push({
          item: withTopic({
            id: `${raw.id}-f${k}`, fmt: "mc", fx: f.fx, stem: f.q,
            o: [[f.a, 1, ""], ...(f.o || []).map((x) => [x, 0, ""])],
            ...(raw.src ? { src: raw.src } : {}), drillId: raw.id,
          }, raw.tp),
        }));
      if (raw.groups?.length) out.push({ id: raw.id, skip: `${raw.groups.length} recall groups are not questions`, info: true });
    }
  }
  return out;
}

const labList = (lab, pool) => (pool === "DRILL" ? lab.DRILLS : lab[pool]);

// ---------- validation / pruning ----------

// Drops items the validator rejects. Item-level rules run per item; then the
// whole exam is checked and the later item of each dup/near-dup pair is dropped.
export function prune(exam, importedPools) {
  const dropped = [];
  const ctx = { topics: exam.topics };
  const pools = { ...exam.pools };
  for (const pool of importedPools) {
    pools[pool] = (pools[pool] || []).filter((it) => {
      const r = validateExam({ ...ctx, pools: { [pool]: [it] } });
      if (!r.ok) dropped.push({ pool, id: it.id, reasons: r.problems.map((p) => p.split(it.id).join("#")) });
      return r.ok;
    });
  }
  const owner = new Map();
  for (const [pool, arr] of Object.entries(pools)) for (const it of arr) if (!owner.has(it.id)) owner.set(it.id, pool);
  for (let guard = 0; guard < 50; guard++) {
    const r = validateExam({ ...exam, pools });
    if (r.ok) return { exam: { ...exam, pools }, dropped };
    const drop = new Map();
    for (const p of r.problems) {
      let m;
      if ((m = /^near-dup stems: (\S+) ~ (\S+)$/.exec(p))) {
        if (!drop.has(m[1]) && !drop.has(m[2])) drop.set(m[2], `near-dup stem of ${m[1]}`);
      } else if ((m = /^dup id (\S+) \((\S+) & (\S+)\)$/.exec(p))) {
        drop.set(m[1], { reason: `dup id (also in ${m[2]})`, pool: m[3] });
      }
    }
    let progress = false;
    for (const [id, d] of drop) {
      const reason = typeof d === "string" ? d : d.reason;
      for (const pool of typeof d === "string" ? importedPools : [d.pool].filter((x) => importedPools.includes(x))) {
        const arr = pools[pool] || [];
        // a dup id goes from the second pool named (last occurrence); otherwise the item with that id
        const idx = typeof d === "string" ? arr.findIndex((x) => x.id === id) : arr.map((x) => x.id).lastIndexOf(id);
        if (idx >= 0) {
          pools[pool] = arr.filter((_, i) => i !== idx);
          dropped.push({ pool, id, reasons: [reason] });
          progress = true;
          break;
        }
      }
    }
    if (!progress) throw new Error(`validation problems outside the imported pools:\n  ${r.problems.slice(0, 20).join("\n  ")}`);
  }
  throw new Error("pruning did not converge");
}

// ---------- exam assembly ----------

const byId = (a, b) => {
  const m = new Map((a || []).map((x) => [x.id, x]));
  for (const x of b) m.set(x.id, x);
  return [...m.values()];
};

export function buildExam(lab, { examId, existing = null, pools = ALL_POOLS, course, title }) {
  const { chapters, topics } = mapTopics(lab);
  const candidates = {};
  const notes = [];
  for (const pool of pools) {
    candidates[pool] = [];
    for (const c of mapPool(pool, labList(lab, pool))) {
      if (c.item) candidates[pool].push(c.item);
      else notes.push({ pool, id: c.id, reasons: [c.skip] });
    }
  }
  // The lab copies every sim check into XQ at load time (build/mod_sim.js);
  // when SIM is imported they live there only, with their simId.
  if (candidates.XQ && candidates.SIM) {
    const sim = new Set(candidates.SIM.map((it) => it.id));
    const n = candidates.XQ.length;
    candidates.XQ = candidates.XQ.filter((it) => !sim.has(it.id));
    if (n !== candidates.XQ.length) notes.push({ pool: "XQ", id: "sim-*", reasons: [`${n - candidates.XQ.length} sim checks imported under SIM instead`] });
  }
  const base = existing || {};
  const exam = {
    id: examId,
    course: base.course ?? course ?? null,
    title: base.title ?? title ?? examId,
    ...(base.date !== undefined ? { date: base.date } : {}),
    chapters: byId(base.chapters, chapters),
    topics: byId(base.topics, topics),
    // imported pools first, in a fixed order; other existing pools kept after them
    pools: { ...candidates, ...Object.fromEntries(Object.entries(base.pools || {}).filter(([k]) => !pools.includes(k))) },
  };
  if (base._note !== undefined) exam._note = base._note;
  const { exam: pruned, dropped } = prune(exam, pools);
  const counts = Object.fromEntries(pools.map((p) => [p, { candidates: candidates[p].length, kept: pruned.pools[p].length }]));
  return { exam: pruned, counts, dropped, notes };
}

export const serialise = (exam) => `${JSON.stringify(exam, null, 1)}\n`;

// Writes only when content changed; atomic rename so a running server never reads half a file.
export async function writeExam(dataDir, exam) {
  const path = join(dataDir, "exams", `${exam.id}.json`);
  const text = serialise(exam);
  if (existsSync(path) && (await readFile(path, "utf8")) === text) return { path, changed: false };
  const tmp = join(dataDir, "exams", `.${exam.id}.json.tmp`);
  await writeFile(tmp, text);
  await rename(tmp, path);
  return { path, changed: true };
}

// ---------- CLI ----------

function parseArgs(argv) {
  const a = { pools: ALL_POOLS, dryRun: false, html: join(REPO, "dist", "index.html") };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const val = () => {
      if (i + 1 >= argv.length) throw new Error(`${k} needs a value`);
      return argv[++i];
    };
    if (k === "--dry-run") a.dryRun = true;
    else if (k === "--html") a.html = resolve(val());
    else if (k === "--data-dir") a.dataDir = resolve(val());
    else if (k === "--course") a.course = val();
    else if (k === "--title") a.title = val();
    else if (k === "--pools") a.pools = val().split(",").map((s) => s.trim().toUpperCase());
    else if (k.startsWith("--")) throw new Error(`unknown option ${k}`);
    else a.examId = k;
  }
  if (!a.examId || !/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(a.examId)) throw new Error("usage: import-lab-pools.mjs <examId> [--dry-run] [--html FILE] [--data-dir DIR] [--pools QB,...] [--course ID] [--title TEXT]");
  const bad = a.pools.filter((p) => !ALL_POOLS.includes(p));
  if (bad.length) throw new Error(`unknown pool(s) ${bad.join(",")}; choose from ${ALL_POOLS.join(",")}`);
  return a;
}

async function staleWarning(htmlPath) {
  const dir = join(REPO, "build");
  if (!existsSync(dir)) return;
  const built = (await stat(htmlPath)).mtimeMs;
  for (const f of await readdir(dir))
    if ((await stat(join(dir, f))).mtimeMs > built) {
      console.warn(`warning: build/${f} is newer than ${htmlPath}; run python3 tools/build.py first`);
      return;
    }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const dataDir = args.dataDir || process.env.DATA_DIR || join(SERVER, "data");
  if (!existsSync(args.html)) throw new Error(`${args.html} not found; run python3 tools/build.py first`);
  await staleWarning(args.html);
  const lab = loadLabPools(await readFile(args.html, "utf8"));
  const path = join(dataDir, "exams", `${args.examId}.json`);
  const existing = existsSync(path) ? JSON.parse(await readFile(path, "utf8")) : null;
  if (!existing && !args.course) throw new Error(`new exam ${args.examId}: pass --course`);
  const { exam, counts, dropped, notes } = buildExam(lab, { ...args, existing });

  console.log(`${args.dryRun ? "[dry run] " : ""}${args.examId}: ${exam.topics.length} topics, ${exam.chapters.length} chapters`);
  for (const [p, c] of Object.entries(counts)) console.log(`  ${p.padEnd(5)} candidates ${String(c.candidates).padStart(4)}  kept ${String(c.kept).padStart(4)}  dropped ${c.candidates - c.kept}`);
  const total = Object.values(exam.pools).reduce((n, a) => n + a.length, 0);
  console.log(`  total items in exam: ${total}`);
  if (dropped.length) {
    const why = {};
    for (const d of dropped) for (const r of d.reasons) (why[r.replace(/ of \S+$/, " of …")] ||= []).push(`${d.pool}:${d.id}`);
    console.log(`validation drops (${dropped.length}):`);
    for (const [r, ids] of Object.entries(why)) console.log(`  ${r}: ${ids.length}  ${ids.slice(0, 8).join(" ")}${ids.length > 8 ? " …" : ""}`);
  }
  if (notes.length) {
    const why = {};
    for (const n of notes) (why[`${n.pool}: ${n.reasons[0].replace(/^\d+ /, "")}`] ||= []).push(n.id);
    console.log("not imported (by design):");
    for (const [r, ids] of Object.entries(why)) console.log(`  ${r}: ${ids.length}`);
  }
  if (args.dryRun) return;
  const { changed } = await writeExam(dataDir, exam);
  console.log(changed ? `wrote ${path}` : `unchanged ${path}`);
  const courses = JSON.parse(await readFile(join(dataDir, "courses.json"), "utf8"));
  const listed = Array.isArray(courses) && courses.some((c) => Array.isArray(c.exams) && c.exams.includes(exam.id));
  console.log(listed ? "exam is listed in courses.json (published to all student tokens)" : "exam is not in courses.json: draft, owner tokens only");
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
