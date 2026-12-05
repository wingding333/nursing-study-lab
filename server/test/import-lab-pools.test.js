import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  loadLabPools, mapTopics, mapPool, caseExhibits, buildExam, writeExam, serialise,
} from "../scripts/import-lab-pools.mjs";
import { validateExam, validateStore } from "../lib/validate.js";
import { publicItem } from "../lib/publicView.js";

// Small fixtures in the lab's shapes (build/*.js). Each stem is distinct and long enough.
const S = "SECRET";
const G = [
  { id: "b1", ch: "50", bp: 1, title: "Cirrhosis: treatment & lactulose" },
  { id: "b2", ch: "21", bp: 2, title: "Burns: fluid resuscitation" },
];
const CH = { 50: { name: "Ch 50 · Liver" }, 21: { name: "Ch 21 · Skin & Burns" } };
const mc = (id, tp, stem, extra = {}) => ({
  id, tp, fmt: "mc", fx: `${S}-fx-${id}`, stem, st: `${S}-st`, src: "S12",
  o: [["alpha", 1, `${S}-why-a`], ["bravo", 0, `${S}-why-b`], ["charlie", 0, "c"], ["delta", 0, "d"]], ...extra,
});
const LAB = {
  G, CH, CH_ORDER: ["50", "21"],
  QB: [
    mc("qb-1", "b1", "A client with cirrhosis takes lactulose three times daily; which stool pattern shows the drug is working as intended?"),
    { id: "qb-2", tp: "b2", fmt: "sata", stem: "An adult burned over forty percent of the body arrives; select every finding that shows resuscitation is adequate today.", o: [["urine 40 mL/h", 1, "r"], ["MAP 70", 1, "r"], ["HR 140", 0, "r"]] },
  ],
  SW: [mc("sw-1", "b1", "Short stem here")],
  PM: [mc("pm-1", "b2", "The monitor shows the burned client below; which value should the nurse report to the provider before anything else?", { mon: { who: "Mr. A, 40", dx: "Burns", hr: 132, bp: "88/50", spo2: 93, rr: 28, t: "37 °C" } })],
  TR: [], MK: [],
  XQ: [mc("sim-b1-c0", "b1", "Copied into XQ by the lab at runtime: this sim check about ammonia and lactulose dosing for a cirrhosis client."), mc("med-1", "b2", "A client receiving silver sulfadiazine to a partial thickness burn has a falling white count; what should the nurse do next?")],
  NGN: [{
    id: "ng-b1", tp: "b1", title: "Case", who: "Mr. B", room: "4",
    mon: [{ who: "Mr. B, 59", dx: "Cirrhosis", hr: 100 }, { who: "Mr. B, 59", dx: "Cirrhosis", hr: 120 }],
    ehr: { notes: [["Day 1", "Admitted with ascites.", 0], ["Hidden", "only after unfold", 0, 1]], hp: "<p>History</p>", vs: [["Day 1", "37", 90, 18, "120/80", "96%", "2/10"]], labcols: ["Day 1"], labs: [["Ammonia", "15 to 45", "88", "H"]], orders: ["Lactulose 30 mL"] },
    unfold: { 1: ["Day 2", "Now confused with asterixis."] },
    check: ["x"], outcome: "done",
    items: [
      mc("ng-b1-i0", undefined, "Reviewing the admission note and vital signs, which finding from this cirrhosis client is the most concerning cue right now?"),
      { ...mc("ng-b1-i1", undefined, "After the overnight change in mental status, which action should the nurse take first for this client with hepatic encephalopathy?"), tp: undefined },
    ],
  }],
  SIM: [{ id: "sim-b1", tp: "b1", steps: [{ kind: "sort" }], check: [mc("sim-b1-c0", undefined, "Copied into XQ by the lab at runtime: this sim check about ammonia and lactulose dosing for a cirrhosis client.")] }],
  DRILLS: [{ id: "dr-he", tp: "b1", src: "S17", groups: [{}], facts: [{ q: "Hepatic encephalopathy can be", a: "Reversible", o: ["Permanent", "Ignored"], fx: "HE is reversible" }] }],
};

test("loadLabPools evaluates the page script in a sandbox with browser stubs", () => {
  const html = `<html><script>const G=[{id:'b1',ch:'50',bp:1,title:'t'}];const QB=[];QB.push({id:'q1'});
    window.addEventListener('x',()=>{});new MutationObserver(()=>{}).observe(document.body);
    const XQ=[];XQ.push({id:'x1'});function boot(){throw new Error('boot must not run')}boot();</script></html>`;
  const lab = loadLabPools(html);
  assert.deepEqual(lab.QB, [{ id: "q1" }]);
  assert.deepEqual(lab.XQ, [{ id: "x1" }]);
  assert.equal(lab.SW, null);
  assert.equal(lab.G[0].id, "b1");
});

test("topics and chapters come from G / CH", () => {
  const { chapters, topics } = mapTopics(LAB);
  assert.deepEqual(chapters, [{ id: "ch50", title: "Ch 50 · Liver" }, { id: "ch21", title: "Ch 21 · Skin & Burns" }]);
  assert.deepEqual(topics[0], { id: "b1", chapter: "ch50", blueprintFocus: "Cirrhosis: treatment & lactulose", bp: 1 });
});

test("flat items keep id, type, fx, rationales and gain topic", () => {
  const [{ item }] = mapPool("QB", [LAB.QB[0]]);
  assert.equal(item.id, "qb-1");
  assert.equal(item.fmt, "mc");
  assert.equal(item.tp, "b1");
  assert.equal(item.topic, "b1");
  assert.equal(item.fx, `${S}-fx-qb-1`);
  assert.equal(item.o[0][2], `${S}-why-a`);
  assert.equal(item.st, `${S}-st`);
  assert.notEqual(item, LAB.QB[0]); // copy, source untouched
});

test("PM monitor becomes an exhibit", () => {
  const [{ item }] = mapPool("PM", LAB.PM);
  assert.equal(item.ex[0][0], "Monitor");
  assert.match(item.ex[0][1], /132/);
  assert.match(item.ex[0][1], /88\/50/);
});

test("NGN cases flatten to their items with step-accurate EHR exhibits", () => {
  const out = mapPool("NGN", LAB.NGN);
  const items = out.filter((c) => c.item).map((c) => c.item);
  assert.deepEqual(items.map((i) => [i.id, i.tp, i.caseId, i.step]), [["ng-b1-i0", "b1", "ng-b1", 0], ["ng-b1-i1", "b1", "ng-b1", 1]]);
  const notes0 = items[0].ex.find((e) => e[0] === "Nurses' Notes")[1];
  const notes1 = items[1].ex.find((e) => e[0] === "Nurses' Notes")[1];
  assert.doesNotMatch(notes0, /asterixis|only after unfold/);
  assert.match(notes1, /asterixis/);
  assert.match(items[1].ex.find((e) => e[0] === "Monitor")[1], /120/);
  assert.deepEqual(caseExhibits(LAB.NGN[0], 0).map((e) => e[0]), ["Nurses' Notes", "History and Physical", "Vital Signs", "Laboratory Results", "Orders", "Monitor"]);
  assert.ok(out.some((c) => c.skip && c.id === "ng-b1"));
});

test("SIM keeps check items only; drill facts become mc", () => {
  const sim = mapPool("SIM", LAB.SIM);
  assert.deepEqual(sim.filter((c) => c.item).map((c) => [c.item.id, c.item.tp, c.item.simId]), [["sim-b1-c0", "b1", "sim-b1"]]);
  assert.ok(sim.some((c) => c.skip));
  const [{ item }] = mapPool("DRILL", LAB.DRILLS);
  assert.equal(item.id, "dr-he-f0");
  assert.equal(item.fx, "HE is reversible");
  assert.deepEqual(item.o.map((o) => o[1]), [1, 0, 0]);
});

test("buildExam validates, drops failures with reasons, dedupes sim checks out of XQ", () => {
  const { exam, counts, dropped, notes } = buildExam(LAB, { examId: "e1", course: "c1" });
  assert.equal(validateExam(exam).ok, true);
  assert.deepEqual(dropped.map((d) => d.id).sort(), ["dr-he-f0", "qb-2", "sw-1"]); // short stems; qb-2 has no fx
  assert.match(dropped.find((d) => d.id === "sw-1").reasons[0], /stem too short/);
  assert.deepEqual(exam.pools.XQ.map((i) => i.id), ["med-1"]);
  assert.deepEqual(exam.pools.SIM.map((i) => i.id), ["sim-b1-c0"]);
  assert.equal(counts.QB.kept, 1); // qb-2 has no fx
  assert.ok(notes.some((n) => n.pool === "XQ"));
});

test("near-duplicate stems: the later item is dropped", () => {
  const stem = "A client with cirrhosis takes lactulose three times daily; which stool pattern shows the drug is working well?";
  const lab = { ...LAB, SW: [mc("sw-dup", "b1", stem)], NGN: [], SIM: [], DRILLS: [] };
  const { exam, dropped } = buildExam(lab, { examId: "e1", course: "c1", pools: ["QB", "SW"] });
  assert.ok(exam.pools.QB.some((i) => i.id === "qb-1"));
  assert.deepEqual(exam.pools.SW, []);
  assert.match(dropped.find((d) => d.id === "sw-dup").reasons[0], /near-dup stem of qb-1/);
});

test("upsert keeps other pools and metadata; re-run is a no-op; store validates", async () => {
  const dir = await mkdtemp(join(tmpdir(), "import-"));
  try {
    await mkdir(join(dir, "exams"));
    const existing = {
      id: "e1", course: "c1", title: "Kept title", date: "2026-12-10",
      chapters: [{ id: "ch99", title: "Other" }],
      topics: [{ id: "t-x", chapter: "ch99", blueprintFocus: "other" }],
      pools: {
        QB: [mc("old-qb", "t-x", "This old sample item should be replaced by the import because QB is an imported pool here.")],
        EXTRA: [mc("keep-1", "t-x", "An item in a pool the importer does not own must survive every re-run of the import unchanged.")],
      },
    };
    await writeFile(join(dir, "exams", "e1.json"), JSON.stringify(existing));
    await writeFile(join(dir, "courses.json"), JSON.stringify([{ id: "c1", exams: [] }]));

    const run = () => buildExam(LAB, { examId: "e1", existing, pools: ["QB", "PM", "NGN"] }).exam;
    const exam = run();
    assert.equal(exam.title, "Kept title");
    assert.equal(exam.date, "2026-12-10");
    assert.deepEqual(exam.pools.EXTRA.map((i) => i.id), ["keep-1"]);
    assert.ok(!exam.pools.QB.some((i) => i.id === "old-qb"));
    assert.ok(exam.topics.some((t) => t.id === "t-x") && exam.topics.some((t) => t.id === "b1"));

    assert.equal((await writeExam(dir, exam)).changed, true);
    const again = run();
    assert.equal(serialise(again), serialise(exam));
    assert.equal((await writeExam(dir, again)).changed, false);
    assert.equal(await readFile(join(dir, "courses.json"), "utf8"), JSON.stringify([{ id: "c1", exams: [] }])); // never published by import
    assert.equal((await validateStore(dir)).ok, true);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("imported items leak no keys, rationales, fx, strategy or case links to students", () => {
  const { exam } = buildExam(LAB, { examId: "e1", course: "c1" });
  for (const it of Object.values(exam.pools).flat()) {
    const pub = publicItem(it, "k".repeat(32), "tok|e1");
    assert.ok(pub, `${it.id} is servable`);
    const text = JSON.stringify(pub);
    assert.doesNotMatch(text, new RegExp(S));
    for (const k of ["fx", "st", "src", "caseId", "simId", "drillId", "mon", "topic"]) assert.equal(pub[k], undefined, `${it.id}.${k}`);
  }
});
