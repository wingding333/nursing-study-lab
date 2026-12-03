#!/usr/bin/env node
/* check_repeats.js — cross-pool repeat detector (dependency-free).
 *
 * Catches what tools/check.js misses: the SAME scenario or tested fact reused
 * with a reworded stem across DIFFERENT pools. check.js only flags stem-level
 * near-dups (Jaccard>0.42) and duplicate ids; a fact reworded enough to drop
 * stem Jaccard below 0.42 slips through. This loads every pool from the built
 * dist and flags, across ALL pools (QB/SW/PM/TR/MK/NGN/XQ — the XQ pool also
 * holds drills/sim/meds/triage/extras, which push into it):
 *   (a) identical / near-identical fx tags  — normalized token-set ratio;
 *   (b) high scenario overlap — same patient situation / tested fact even when
 *       the stems differ — compared on fx + key clinical nouns (labs, drugs,
 *       values, the correct answer), not just the stem.
 *
 * Output: colliding id pairs with pool + fx. Exit nonzero if ANY Patient-of-
 * the-Moment (PM) item collides with a non-PM item (PM is the mover; QB is the
 * source of truth). Other cross-pool collisions are printed for the lead to
 * route but do NOT by themselves fail the build.
 *
 * Usage: python3 tools/build.py && node tools/check_repeats.js
 */
'use strict';
const fs = require('fs');

// ---- Load the built dist exactly like check.js does -----------------------
const h = fs.readFileSync('dist/index.html', 'utf8');
const js = h.split('<script>')[1].split('</script>')[0].replace('boot();', '');
const shim = '\nmodule.exports={QB:typeof QB!=="undefined"?QB:[],SW:typeof SW!=="undefined"?SW:[],'
  + 'PM:typeof PM!=="undefined"?PM:[],TR:typeof TR!=="undefined"?TR:[],MK:typeof MK!=="undefined"?MK:[],'
  + 'NGN:typeof NGN!=="undefined"?NGN:[],XQ:typeof XQ!=="undefined"?XQ:[]};';
fs.writeFileSync('/tmp/hub_repeats.js', js + shim);
global.document = { addEventListener(){}, querySelector:()=>({}), querySelectorAll:()=>[],
  documentElement:{ setAttribute(){}, removeAttribute(){} } };
global.window = { addEventListener(){} };
global.location = { hash:'' };
global.localStorage = { getItem:()=>null, setItem(){} };
let M;
try { M = require('/tmp/hub_repeats.js'); }
catch (e) { console.log('LOAD ERR', e.message); process.exit(2); }

// ---- Flatten NGN cases into per-item records ------------------------------
const NGI = [];
M.NGN.forEach(c => (c.items || []).forEach((q, k) =>
  NGI.push(Object.assign({ id: c.id + '-i' + k, tp: c.tp }, q))));

const POOLS = [
  ['QB', M.QB], ['SW', M.SW], ['PM', M.PM], ['TR', M.TR],
  ['MK', M.MK], ['NGN', NGI], ['XQ', M.XQ],
];

// ---- Text helpers ----------------------------------------------------------
const STOP = new Set(('a an the and or but of to in on at for with without into from by '
  + 'is are was were be been being has have had do does did will would should could may might '
  + 'this that these those which what who whom whose when where why how then than so if not no '
  + 'nurse client patient patients care caring unit nursing provider action actions take takes '
  + 'taken first next most which finding findings following should would require requires needs '
  + 'assess assessment report plan priority prioritize expect expected anticipate note notes '
  + 'statement statements teaching reports states asks says due now her his him she he they them '
  + 'about above after before during while because mg dl ml hr min day days hour hours year old '
  + 'select all apply correct right wrong because their there here').split(/\s+/));

const stripTags = s => String(s || '').replace(/<[^>]+>/g, ' ');

// Normalize to a token set: lowercase, strip punctuation, drop short/stop words.
// Numbers (lab values, %, doses) are KEPT — they carry the scenario's identity.
function tokenSet(s) {
  const out = new Set();
  for (let w of stripTags(s).toLowerCase().replace(/[^a-z0-9.%/]+/g, ' ').split(/\s+/)) {
    w = w.replace(/^[.%/]+|[.%/]+$/g, '');
    if (!w) continue;
    if (/^[0-9][0-9.,%/]*$/.test(w)) { out.add(w); continue; } // numeric value
    if (w.length < 4 || STOP.has(w)) continue;
    out.add(w);
  }
  return out;
}

// token-set ratio (symmetric Dice) and containment (asymmetric, catches
// "same fact, extra words" rewordings).
function dice(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0; a.forEach(w => { if (b.has(w)) inter++; });
  return (2 * inter) / (a.size + b.size);
}
function containment(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0; a.forEach(w => { if (b.has(w)) inter++; });
  return inter / Math.min(a.size, b.size);
}

// Pull the "answer text" (correct options + rationale + strategy line) across
// every renderQ format, so the fact signature reflects what is actually tested,
// not just the stem.
function answerText(q) {
  const parts = [];
  if (q.st) parts.push(q.st);
  if (Array.isArray(q.o)) q.o.forEach(o => { if (o[1]) parts.push(o[0], o[2]); });
  if (Array.isArray(q.rows)) q.rows.forEach(r => parts.push(r[0], r[2] || ''));
  if (Array.isArray(q.b)) q.b.forEach(bl => bl.forEach(o => { if (o[1]) parts.push(o[0], o[2]); }));
  ['c', 'a', 'm'].forEach(k => { if (Array.isArray(q[k])) q[k].forEach(o => { if (o[1]) parts.push(o[0], o[2]); }); });
  if (Array.isArray(q.p)) q.p.forEach(x => { if (Array.isArray(x) && x[1]) parts.push(x[0], x[2] || ''); });
  if (q.ans !== undefined) parts.push(String(q.ans), q.unit || '', q.hint || '');
  return parts.join(' ');
}

// Clinical signature = key nouns/labs/drugs/values from fx + stem + answer.
// This is the "same tested fact even when stems differ" signal.
function clinicalSig(q) {
  return tokenSet([(q.fx || ''), stripTags(q.stem), answerText(q)].join(' '));
}

// ---- Build records ---------------------------------------------------------
const recs = [];
for (const [pool, arr] of POOLS)
  for (const q of arr)
    recs.push({ pool, id: q.id, tp: q.tp, fx: q.fx || '',
      fxSet: q.fx ? tokenSet(q.fx) : null, sig: clinicalSig(q) });

// ---- Thresholds ------------------------------------------------------------
const FX_MIN = 4;    // ignore fx tags that reduce to fewer salient tokens than this
                     // (a degenerate fx like "Paracentesis care ..." -> {paracentesis}
                     //  would otherwise match any fx mentioning that one word). Genuine
                     //  same-topic repeats are still caught by the scenario signature.
const FX_T = 0.62;   // fx token-set ratio (Dice) — near-identical fx tags
const FX_C = 0.82;   // fx containment — one fx is a reworded superset of the other
const OV_T = 0.52;   // clinical-signature Jaccard for SAME-topic pairs (scenario overlap)
const OV_C = 0.72;   // clinical-signature containment for SAME-topic pairs

function jaccard(a, b) {
  let inter = 0; a.forEach(w => { if (b.has(w)) inter++; });
  return inter / (a.size + b.size - inter);
}

// ---- Compare every cross-pool pair ----------------------------------------
const collisions = [];
for (let i = 0; i < recs.length; i++) {
  for (let j = i + 1; j < recs.length; j++) {
    const A = recs[i], B = recs[j];
    if (A.pool === B.pool) continue;            // only cross-pool
    let why = null, score = 0;

    // (a) fx-tag collision — regardless of topic. Require both fx tags to carry
    // enough salient tokens, so a one-word fx can't match everything.
    if (A.fxSet && B.fxSet && A.fxSet.size >= FX_MIN && B.fxSet.size >= FX_MIN) {
      const d = dice(A.fxSet, B.fxSet), c = containment(A.fxSet, B.fxSet);
      if (d >= FX_T || c >= FX_C) { why = 'fx'; score = Math.max(d, c); }
    }
    // (b) scenario / tested-fact overlap — only meaningful within a topic
    if (!why && A.tp === B.tp) {
      const jac = jaccard(A.sig, B.sig), con = containment(A.sig, B.sig);
      if (jac >= OV_T || con >= OV_C) { why = 'scenario'; score = Math.max(jac, con); }
    }
    if (why) {
      const pm = A.pool === 'PM' || B.pool === 'PM';
      collisions.push({ A, B, why, score, pm });
    }
  }
}

// ---- Report ----------------------------------------------------------------
collisions.sort((x, y) => (y.pm - x.pm) || (y.score - x.score));
const pmCol = collisions.filter(c => c.pm);
const other = collisions.filter(c => !c.pm);

function line(c) {
  const a = c.A, b = c.B;
  return `  [${c.why} ${c.score.toFixed(2)}] ${a.pool}:${a.id} (tp:${a.tp}) <-> ${b.pool}:${b.id} (tp:${b.tp})\n`
    + `      ${a.pool} fx: ${a.fx || '(none)'}\n`
    + `      ${b.pool} fx: ${b.fx || '(none)'}`;
}

console.log('=== PM cross-pool collisions (BUILD-FAILING) ===');
if (pmCol.length === 0) console.log('  none');
else pmCol.forEach(c => console.log(line(c)));

console.log('\n=== Other cross-pool collisions (report to lead; non-failing) ===');
if (other.length === 0) console.log('  none');
else other.forEach(c => console.log(line(c)));

console.log(`\nPM collisions: ${pmCol.length} | other collisions: ${other.length} | pools scanned: `
  + POOLS.map(p => `${p[0]}=${p[1].length}`).join(' '));

process.exit(pmCol.length > 0 ? 1 : 0);
