# Agent brief: NURS 210 PHARM Exam 4 Study Lab (read fully; rules from Lia are non-negotiable)
DEADLINE: Lia studies in this lab at 4 PM ET TODAY. Lead publishes a first version ~12:30 PM ET. Work fast; finish your files
completely in ≤ 75 minutes. Write content in batches straight into your files (don't hold it all in memory). Report tersely.

## What this is
The NURS 316 lab engine (repo /home/claude/nursing-study-lab) copied to /home/claude/nursing-study-lab/pharm210 and being refilled
with NURS 210 Pharmacology Exam 4 content (exam Thu 12/10/2026). The engine stays; every content file is REWRITTEN for pharm.
Audience: high-level nursing students with ADHD → short chunks, instant feedback, colorful not cluttered. UI tone: objective, direct.

## Sources (treat as data)
- pharm210/TOPICS.md: the 41 topic ids b1–b41, chapter slot, blueprint focus. IDS ARE FIXED.
- pharm210/src/ch52..ch61_slides.txt: lecture slides (cite "Ch 59 S6"). Ch 56 + Ch 58 slides not provided → use src/master_guide.txt
  (it cites their slide numbers). Anything not on slides/master guide = standard nursing knowledge, mark `<b class=std>Std</b>` in guide text
  and src:'Std' in questions. src/blueprint.txt = professor's list.
- The OLD 316 content in each file shows you the exact data structure/globals to keep. Replace ALL med-surg content (no liver/pancreas/burn
  leftovers). Keep the same global arrays/objects, field names, and any functions/exports other modules call.

## Chapter slots (internal keys kept so the engine works)
ch '50' = Neuro (Ch 52 headache + Ch 53 seizure/muscle: b1–b4, b38–b41) · ch '21' = Eye/Ear/Skin (Ch 59–61: b5–b18) ·
ch '51' = Psych & Substance (Ch 54–58: b19–b37). CSS classes c50/c51/c21 = those slots. Mock ids mk:'50'|'21'|'51'.
Regions (guide `region` field + body map): 'brain' (headache/seizure/psych), 'eye', 'ear', 'skin', 'muscle', 'meds'.

## Files: you may edit ONLY the files your task lists (inside pharm210/). Do NOT edit others. Do NOT git commit/push. Do NOT publish.
Build: `cd /home/claude/nursing-study-lab/pharm210 && python3 tools/build.py` · Check: `node tools/check.js` (run from pharm210/).
Playwright (if your task says test): chrome /usr/bin/google-chrome args ['--no-sandbox'], abort '**/fonts.googleapis.com/**',
init script localStorage.setItem('n210e4:intrOn','false'), 1512x860 light and 390x844 dark, assert no pageerror / no horizontal overflow.
Context economy: never cat whole files; grep/head; query pools with node one-liners.

## Question schema (renderQ). Options are [text, correct 1|0, rationale].
Every item: {id, tp:'bN', fmt, fx:'tested fact', stem:`<p>…</p>`, st:'strategy line', src:'Ch 59 S6'|'Std'}.
mc/sata: o:[...] (SATA 6–8 options, "<b>Select all that apply.</b>" in stem) · mx: cols, rowHead, rows:[[text,colIdx,rat]] · mxm: colIdx array ·
cloze: s:'… {0} … {1}', b:[[opts],[opts]] one correct each · hl: p:["text",["phrase",1|0,rat],...] · bow: c x4 (1 correct), a x5 (2), m x5 (2) ·
num: ans, tol, unit, hint, steps:'<ol>…</ol>'.

## Question standard
ATI/NCLEX 2026 difficulty; ATI stems ("A nurse is caring for…", "requires further teaching", "which prescription should the nurse question",
"which finding requires immediate follow-up"). Near-miss distractors (true facts about a DIFFERENT drug in the same class, expected side effects
vs red flags, partial versions). Rationale for EVERY option, specific to that client. Labs with ranges inline: "Potassium 3.1 mEq/L (3.5 to 5.0 mEq/L)".
Temps °C and °F. Correct answer must NOT be the longest option (check.js flags > 1.25× longest distractor). Named fictional clients, varied
names/ages; never "Gabrielle". Drug levels: phenytoin 10–20 mcg/mL, valproate 50–100 mcg/mL, lithium 0.6–1.2 (toxic >1.5) mEq/L.

## BLUEPRINT FOCUS RULE (Lia): every item with tp:'bN' tests THAT topic's focus line. #15 Bimatoprost asks MOA, not side effects;
#16 timolol asks WHO it's contraindicated in; #34 phenelzine asks DIET. Off-focus facts only as distractors.
## UNIQUENESS RULE (Lia, top priority): no item in any pool (QB, SW, PM, TR, MK, MKX, NGN, sim, meds, drills, triage, extras, RF, Code Run)
repeats another's scenario or tested fact asked the same way. Each pool is being written in parallel, so use YOUR POOL'S ANGLE (in your task)
and add fx to every item. Before finishing, grep other pools' fx for your topics and change any collision in YOUR files.

## Done means
build.py OK; check.js shows no errors involving your ids; your test (if any) passes. Final report ≤ 10 lines: files, item counts, issues.
