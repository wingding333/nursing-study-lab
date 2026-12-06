import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm, readdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import {
  evalPoolSource, mapItem, mockTag, mapNgnCase, buildExam, itemProblems, loadLab, DEFAULT_BUILD,
} from "../scripts/import-lab-pools.mjs";
import { publicItem } from "../lib/publicView.js";

const S = "SECRET";
const LONG = "<p>A nurse is caring for a client on the unit today who reports new symptoms after a procedure.</p>";
const opt = (t, c) => [t, c, `${S}-why-${t}`];
const base = (id, fmt) => ({ id, tp: "b1", fmt, fx: `${S}-fx-${id}`, st: `${S}-st`, src: `${S}-src` });

// One file per pool type, written in the lab's source style (X.push(...)).
const FILES = {
  "guide_ch50.js": `G.push({id:'b1',ch:'50',bp:1,title:'Cirrhosis care',body:'<p>x</p>'});`,
  "qb_ch50a.js": `QB.push({...${JSON.stringify(base("qb50-01", "mc"))},stem:${JSON.stringify("<p>Mr. Okafor has alcohol cirrhosis and an oozing gastric ulcer seen on endoscopy today. Which drug treats the bleeding source?</p>")},o:${JSON.stringify([opt("a", 1), opt("b", 0)])}});`,
  "sw_ch50.js": `SW.push({...${JSON.stringify(base("sw50-01", "sata"))},stem:${JSON.stringify("<p>Intense itching keeps a man with liver disease awake at night when the bedroom is warm. Which comfort measures apply?</p>")},o:${JSON.stringify([opt("a", 1), opt("b", 1), opt("c", 0)])}});`,
  "pm_all.js": `PM.push({...${JSON.stringify(base("pm50-01", "mc"))},mon:{who:'Mr. V, 61',dx:'Cirrhosis',hr:112,bp:'104/62',spo2:95,rr:22,t:'38.7',alarm:['t']},stem:${JSON.stringify("<p>New rigid abdomen, fever, hypoactive bowel sounds and worsening confusion are present on rounds. Which action should come first?</p>")},o:${JSON.stringify([opt("a", 0), opt("b", 1)])}});`,
  "tr_ch50.js": `TR.push({...${JSON.stringify(base("tr50-01", "num"))},stem:${JSON.stringify("<p>Parkland formula for a seventy kilogram adult with forty percent burns gives which rate during the first eight hours?</p>")},ans:125,tol:1,unit:'mL/hr',steps:'${S}-steps'});`,
  "mk_ch50.js": `MK.push({...${JSON.stringify(base("mk50-01", "cloze"))},stem:${JSON.stringify("<p>Lactulose titration aims for two to three soft stools each day; complete the sentence describing the expected outcome.</p>")},s:'Give {0}',b:[${JSON.stringify([opt("x", 1), opt("y", 0)])}]});`,
  "mkx_ch50.js": `MKX.push({...${JSON.stringify(base("mkc50-01", "mc"))},mk:'50',stem:${JSON.stringify("<p>Spironolactone was started for ascites last week and the morning potassium result came back elevated; which nursing action is the priority?</p>")},o:${JSON.stringify([opt("a", 1), opt("b", 0)])}});`,
  "ng_ch50a.js": `NGN.push({id:'ng-b1',tp:'b1',title:'Case',who:'Mr. A',ehr:{notes:[['Day 1','Ascites, alert.',0]],hp:'<p>History</p>',orders:['Daily weight']},
    unfold:{1:['Day 2','Now confused.']},check:['${S}-check'],outcome:'${S}-outcome',
    items:[{fmt:'mx',fx:'${S}-fx-n0',stem:${JSON.stringify("<p>Ascites with shallow breathing, tense abdomen and low urine output were charted overnight; mark which findings need follow-up now.</p>")},cols:['Yes','No'],rows:[['r0',0,'${S}-r'],['r1',1,'${S}-r']],st:'${S}-st'},
           {fmt:'hl',fx:'${S}-fx-n1',stem:${JSON.stringify("<p>The nurse reviews the overnight note for the client after the new cognitive change is reported by the family.</p>")},p:['Intro',['asterixis',1,'${S}-r'],['pink skin',0,'${S}-r']]}]});`,
  "mod_meds.js": `/* ui */\nconst MEDS=[];\nconst MD={\n  mc:(id,tp,fx,stem,o,st,src)=>({id:'med-'+id,tp,fx,fmt:'mc',stem,o,st,src})\n};\nfunction ui(){document.body.innerHTML='x'}\nui();`,
  "mod_meds_c50.js": `MEDS.push({id:'lact',ch:'50',basics:[MD.mc('lact-b1','b1','${S}-fx-med',${JSON.stringify("<p>Osmotic laxatives pull fluid into the colon and trap ammonia so it leaves in stool; what does this medication achieve?</p>")},${JSON.stringify([opt("a", 1), opt("b", 0)])},'${S}-st','S24')],hard:[],hg:[]});\nMEDS.filter(c=>c.ch==='50').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));`,
  "mod_extras.js": `document.body.innerHTML='must never run';`,
};

async function fixture() {
  const dir = await mkdtemp(join(tmpdir(), "lab-build-"));
  for (const [f, src] of Object.entries(FILES)) await writeFile(join(dir, f), src);
  return dir;
}

const META = { id: "nurs316-exam4", course: "nurs316", title: "T" };

test("maps one item per pool type and keeps every key field", async () => {
  const dir = await fixture();
  try {
    const lab = await loadLab(dir);
    assert.deepEqual(lab.errors, []);
    const { exam, counts, rejected, check } = buildExam(lab, META);
    assert.deepEqual(rejected, []);
    assert.equal(check.ok, true, check.problems.join("\n"));
    assert.deepEqual(exam.topics, [{ id: "b1", chapter: "ch50", blueprintFocus: "Cirrhosis care" }]);
    assert.deepEqual(exam.chapters, [{ id: "ch50", title: "Ch 50" }]);
    for (const k of ["QB", "SW", "PM", "TR", "MK", "MKX", "XQ"]) assert.equal(exam.pools[k].length, 1, k);
    assert.equal(exam.pools.MKX[0].mock, "ch50");
    assert.equal(exam.pools.MKX[0].mk, undefined);
    assert.equal(counts.NGN.items, 2);

    const [qb] = exam.pools.QB;
    assert.equal(qb.topic, "b1");
    assert.equal(qb.tp, undefined);
    assert.deepEqual(qb.o[0], ["a", 1, `${S}-why-a`]);
    assert.equal(exam.pools.SW[0].fmt, "sata");
    // PM monitor strip becomes an exhibit; the raw mon field is dropped
    const [pm] = exam.pools.PM;
    assert.equal(pm.mon, undefined);
    assert.equal(pm.ex[0][0], "Monitor");
    assert.match(pm.ex[0][1], /104\/62/);
    assert.equal(exam.pools.TR[0].ans, 125);
    assert.equal(exam.pools.MK[0].b[0][0][1], 1);
    assert.equal(exam.pools.XQ[0].id, "med-lact-b1");

    // NGN: one item per case step, ids as in tools/check.js, chart unfolds per step
    const [n0, n1] = exam.pools.NGN;
    assert.deepEqual([n0.id, n1.id], ["ng-b1-i0", "ng-b1-i1"]);
    assert.equal(n0.topic, "b1");
    const notes = (q) => q.ex.find((t) => t[0] === "Nurses' notes")[1];
    assert.doesNotMatch(notes(n0), /Now confused/);
    assert.match(notes(n1), /Now confused/);
    assert.ok(n0.ex.some((t) => t[0] === "Orders"));
    assert.equal(JSON.stringify(exam).includes(`${S}-check`), false); // case debrief not copied
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("imported items stay answer-free in the student view", async () => {
  const dir = await fixture();
  try {
    const { exam } = buildExam(await loadLab(dir), META);
    for (const arr of Object.values(exam.pools))
      for (const it of arr) {
        const pub = publicItem(it, "k".repeat(32), "scope");
        assert.ok(pub, it.id);
        const s = JSON.stringify(pub);
        assert.equal(s.includes(S), false, `${it.id} leaks: ${s}`);
        for (const k of ["ans", "tol", "steps", "st", "src", "fx", "topic"]) assert.equal(k in pub, false, `${it.id}.${k}`);
      }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("rejects a malformed item and reports why", () => {
  const topics = [{ id: "b1", chapter: "ch50" }];
  const good = mapItem({ ...base("qb-ok", "mc"), stem: LONG, o: [opt("a", 1), opt("b", 0)] });
  assert.deepEqual(itemProblems(good, topics), []);
  const twoKeys = mapItem({ ...base("qb-bad", "mc"), stem: LONG, o: [opt("a", 1), opt("b", 1)] });
  assert.match(itemProblems(twoKeys, topics).join(), /exactly one correct/);
  const noFx = mapItem({ ...base("qb-nofx", "mc"), fx: undefined, stem: LONG, o: [opt("a", 1), opt("b", 0)] });
  assert.match(itemProblems(noFx, topics).join(), /missing fx/);

  const lab = {
    guides: [{ id: "b1", ch: "50", title: "x" }],
    pools: { QB: [{ ...base("qb-ok", "mc"), stem: LONG, o: [opt("a", 1), opt("b", 0)] }, { ...base("qb-bad", "mc"), tp: "nope", stem: LONG, o: [opt("a", 1)] }] },
  };
  const { exam, rejected, counts } = buildExam(lab, META);
  assert.deepEqual(exam.pools.QB.map((q) => q.id), ["qb-ok"]);
  assert.equal(rejected.length, 1);
  assert.equal(rejected[0].id, "qb-bad");
  assert.match(rejected[0].problems.join(), /unknown topic 'nope'/);
  assert.deepEqual(counts.QB, { source: 2, items: 2, kept: 1 });
});

test("sandbox exposes only the pool arrays", () => {
  for (const code of ["process.exit(1)", "require('fs')", "document.title", "eval('1')", "new Function('return 1')()"])
    assert.throws(() => evalPoolSource(code), undefined, code);
  assert.throws(() => evalPoolSource("while(true){}"), /timed out/);
  assert.deepEqual(evalPoolSource("QB.push({id:'x',f:()=>1})").QB, [{ id: "x" }]);
});

test("NGN case without unfold maps every step", () => {
  const items = mapNgnCase({ id: "ng-z", tp: "b1", items: [{ fmt: "mc", stem: "s", o: [opt("a", 1)] }] });
  assert.equal(items[0].id, "ng-z-i0");
  assert.equal(items[0].ex, undefined);
});

test("real build/ loads without errors", async () => {
  const files = await readdir(DEFAULT_BUILD).catch(() => null);
  if (!files) return;
  const lab = await loadLab();
  assert.deepEqual(lab.errors, []);
  for (const k of ["QB", "SW", "PM", "TR", "MK", "MKX", "NGN", "XQ"]) assert.ok(lab.pools[k].length > 0, k);
  // MKX: 4 mock files (ch50, ch51, ch21, all) of 50 items each
  assert.equal(lab.pools.MKX.length, 200);
  const tags = {};
  for (const it of lab.pools.MKX) tags[mockTag(it.mk)] = (tags[mockTag(it.mk)] || 0) + 1;
  assert.deepEqual(tags, { ch50: 50, ch51: 50, ch21: 50, all: 50 });
});
