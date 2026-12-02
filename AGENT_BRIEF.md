# Agent brief: NURS 316 Exam 4 Study Lab (shared rules for every sub-agent)

You are building ONE section of a single-page study hub for a BSN student (Med-Surg II, Exam 4 on Tue 12/8/2026):
Ch 50 Liver, Ch 51 Biliary & Pancreas, Ch 21 Skin/Hair/Nails & Burns. Audience: high-level nursing students, many with ADHD →
short chunks, instant feedback, visible progress, colorful but not cluttered. Tone in UI text: objective, matter-of-fact.

## Project layout (/home/claude/hub)
- build/*.js modules are concatenated by `python3 tools/build.py` into dist/index.html. Run it after every change.
- Source of truth for content: build/guide_ch50.js, guide_ch51.js, guide_ch21.js (G array: {id:'b1'..'b46','x50a', ch:'50'|'51'|'21', bp, title, region, slides, kc, body}).
  Raw slide text: src/*Chapter_050*.txt, *Chapter_051*.txt, *Chapter_021*.txt (+ .smart.txt). Student guides src/student1.txt, student2.txt are UNVERIFIED.
  Cite slide numbers like "Ch 50 S44". Anything not on the slides is labeled `<b class=std>Std</b>` (standard nursing knowledge).
- Existing question pools (DO NOT duplicate their scenarios/facts-as-asked): QB (build/qb_*.js), SW (sw_*.js), PM (pm_all.js), TR (tr_*.js), MK (mk_*.js), NGN (ng_*.js), RF (rf_data.js), INTR (intr_data.js).
  Before writing questions, grep these files for the same fact/scenario and pick a new angle + new client name.
- PROGRESS.md has the KEEP LIST and decisions. Read it. Never modify files you don't own.

## Files you may create (and ONLY these, unless your task says otherwise)
- Your module(s): build/mod_<name>.js (auto-included by build.py, alphabetical, AFTER all engine + data files).
- Your CSS: build/css_<name>.css (auto-appended after shell.css).
- Your test: tools/play_<name>.py (Playwright, chrome at /usr/bin/google-chrome, args ['--no-sandbox']; route '**/fonts.googleapis.com/**' to abort;
  `await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")`; test at 1512x860 light AND 390x844 dark; assert no pageerror and no horizontal overflow).
Do NOT edit: template.html, app.js, shell.css, build.py, check.js, other agents' files. Do NOT publish. The lead integrates nav links and publishes.

## Engine API (globals available to your module)
- `VIEWS.<name>=(arg)=>htmlString`; optional `VIEWS.<name>.after=(arg)=>{}` runs after render. Route = `#name` or `#name-arg` (split on first '-'). Navigate with `location.hash='name'`.
- `G` topics, `TOPIC(id)`, `topics()` (respects chapter filter), `inFilter(t)`, `filter` ('all'|'50'|'51'|'21'), `CH[ch].name/.short/.cls`, `CH_ORDER`, `label(t)` ('#12').
- `store.get(k,def)/store.set(k,v)` (localStorage, prefix n316e4:), `esc(s)`, `$(sel)`, `shuffle(arr)`.
- `renderQ(q, hostEl, {counter, onDone:(score,max)=>{}})` renders any question with full rationale UI, scoring, XP. Use it for ALL questions.
- `Gx.award(score,max,hostEl)` is called automatically by renderQ. For non-renderQ mini-games call `Gx.award(1,1,null)` / `Gx.award(0,1,null)`.
- `QRES[id]` = [score,max] saved results. Chapter colors: CSS vars `--c50 --c51 --c21` and `--c50-bg` etc.; classes `.pill.c50`, `.ch50`.
- Existing CSS classes you can reuse: .card .sec-h .btn .btn.primary .btn.big .pill .tablewrap table.t .pager .qbtns .kc .flag .trap .gbody

## Question schema (renderQ formats)
Every option is a tuple [text, correct(1/0), rationale]. Every question: {id, tp:'b12', fmt, stem:`<p>…</p>`, st:'strategy line', src:'Ch 50 S44'}.
- mc / sata: `o:[[text,1|0,rationale],...]` (SATA 6–8 options; put "<b>Select all that apply.</b>" in stem).
- mx (single-response matrix): `cols:['A','B'], rowHead:'Finding', rows:[[rowText, colIndex, rationale],...]`
- mxm (multi-response matrix): same but colIndex is an array.
- cloze: `s:'Text {0} more {1}.', b:[[[opt,1,rat],[opt,0,rat],[opt,0,rat]], [...]]`
- hl (highlight): `p:["plain text",[ "highlightable phrase",1|0,rationale ],"plain", ...]`
- bow (bowtie): `c:[[cond,1|0,rat]x4], a:[[action,1|0,rat]x5] (2 correct), m:[[param,1|0,rat]x5] (2 correct)`
- num: `ans:300, tol:0, unit:'mL/hr', hint:'…', steps:'<ol>…</ol>'`
Any question you write MUST also be pushed to the global `XQ` array (e.g. `XQ.push(...myQs)`) with unique ids prefixed by your section
(e.g. 'tri-01') so `node tools/check.js` validates it and checks near-duplicates against every pool.

## Question standard (non-negotiable)
ATI/NCLEX 2026 difficulty. ATI-style stems ("A nurse is caring for…", "requires follow-up", "needs further teaching", "see first", "which prescription should the nurse question").
Near-miss distractors (borderline labs, expected findings for the diagnosis, a correct rule from a different condition, partial versions of the right answer). Never obviously wrong.
Rationale for EVERY option, specific to THIS client's data. Labs always with range inline e.g. "Potassium 5.6 mEq/L (3.5 to 5.0 mEq/L)". Temps in °C and °F.
The correct answer must NOT be the longest option (check.js flags correct > 1.25× longest distractor). Named clients, no real names, never "Gabrielle".
Ranges: NCLEX standard EXCEPT amylase 23–85 U/L and lipase 0–160 U/L (slide 79). SJS <10% / overlap 10–30% / TEN >30% BSA.

## Done means
1. `python3 tools/build.py` succeeds. 2. `node tools/check.js` shows no errors for your ids (no LONGEST-GIVEAWAY, no NEAR pairs with your ids, no bad tp/dup ids).
3. Your Playwright test plays EVERY item/screen of your section at both sizes with zero page errors and no overflow; take screenshots to shots/<name>_*.png and LOOK at them.
4. Final report to the lead: files created, item counts, route name(s), what you tested, anything unverified.

## NEW RULE (Lia, 12/2): questions must target the BLUEPRINT FOCUS of their topic
Each topic's `title` in G is the professor's blueprint line (e.g. "#2 Hepatitis C: how it is contracted", "#9 Treatment for chronic hepatitis B: tenofovir",
"#41 Psoriasis: signs & symptoms"). Every question/step attached to a topic (tp) must test THAT focus — e.g. #2 asks about transmission, not drug therapy;
#41 asks about signs & symptoms, not treatment; #34 asks about burn RISK FACTORS. Off-focus facts may appear only as distractors. Re-check your items against this.

## UNIQUENESS RULE (Lia, repeated 12/2 — highest priority)
Every question in every part of the lab must be UNIQUE: the guide's topic-review (TR), spin wheel (SW), patient of the moment (PM), quiz bank (QB),
mock (MK), NGN items, sim checks, drills, med drills, triage, extras (XQ) must never repeat each other — not the same scenario, AND not the same tested fact
asked the same way. Being on the same blueprint focus is fine; asking the same thing is not.
Procedure before writing ANY item for topic bN: grep every pool for tp:'bN' (build/qb_*.js sw_*.js pm_all.js tr_*.js mk_*.js ng_*.js mod_*.js),
list the fact each existing item tests, then choose a DIFFERENT fact/angle within the blueprint focus (different finding, different action, different lab,
different client situation, different item format). Add a short `fx:'tested fact'` field to every item you write so the lead can audit per topic.
