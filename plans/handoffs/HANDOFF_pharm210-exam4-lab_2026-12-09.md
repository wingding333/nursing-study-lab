# NURS 210 Pharm Exam 4 lab: all sections converted and published
**Date:** 2026-12-09 · **Status:** PUBLISHED, awaiting Lia's check · Exam Thu 12/10/2026
**Parent:** HANDOFF_nurs316-exam4-lab_2026-12-07_4.md (NURS 316 exam is over; live 316 page unchanged at 1796702307-4d31)

## Where We Are
- Pharm lab: https://claude.ai/artifact/S1Ptj7Jg7n3mfUSn8jPzK1 LIVE 1796808782-225d = commit 94262c3 (branch pharm210-takeover, mirrored to lbc/great-hawking-u89lvy). Full build, nothing hidden.
- This run (scheduled resume): 10 agents rewrote the last NURS 316 sections for pharm: NGN cases (ng_ch50a-d, ng_ch21a/b, ng_ch51a/b: 41 cases x 6 items), Sim Lab (mod_sim.js regions brain/eye/ear/skin/muscle/meds + 41 modules), Interactions (mod_interact*.js: 22 sets, new eye/ear/skin/synapse/body SVGs), near-dup cleanup (16 real dups rewritten, 58 stems reworded).
- check.js: 0 NEAR, 0 bad tp, 0 dup ids, 0 giveaways. Smoke (1512 light, 390 dark): home, guide, quiz, meds, mock, ngn, cases, sim modules, interact: no pageerror, no overflow.
- Publish discipline: source + dist committed before publish; pharm210/PROGRESS.md records ids.

## Where We're Going
1. Lia opens the pharm lab and reports problems; fix and republish (publish = same url; the first publish in a new session is refused once, then goes through after the live source is saved).
2. Fix play_sim2.py keyboard test timing (150 -> 300 ms).
3. Confirm Std facts listed in pharm210/PROGRESS.md.
4. After the exam: merge pharm210-takeover into main (needs permission; this session could only push lbc/great-hawking-u89lvy).

## Risks
- Page references desktop/downloads capabilities that are not declared (cram-sheet save may not work); unchanged from earlier versions.
- tools/check.js writes /tmp/hubjs.js: don't run in parallel.

## Update 12/9 (scheduled resume, same seq)
- Found branch split: pharm210-takeover had 71662bd (copy-protection password lock, Lia 12/9) built on e65543a, never published; the full build (94262c3) lived on lbc/great-hawking-u89lvy. Cherry-picked 71662bd onto the full build on lbc/cool-volta-d6dkzc (f0b4741), rebuilt dist.
- PUBLISHED V7 1796817287-af0a (index.html only; nurse.b64.txt unchanged). Live before = 1796808782-225d matched committed 94262c3 dist byte-for-byte (plus host wrapper). Diff = guard lock only.
- Verified: smoke all 32 VIEWS at 1512 light + 390 dark: 0 pageerror, 0 overflow. Lock: password field shown, switch hidden, LabGuard.set ignored while locked, wrong password message.
- play_sim2.py fixed and passing (28 modules both sizes, KEYBOARD FAILS []): added pharm210/tools/_serve.py (scripts were importing ../tools/_serve.py, which serves the NURS 316 page), bowtie answers in ANSQ, same-hash route() in kbd test.
- play_mock_crash.py and play_nav.py still 316-era (BM_SCORED etc.); fail identically on live 94262c3. Not regressions; rewrite if needed.
- Next: Lia checks V7 (Settings > Copy protection now asks for password). After the 12/10 exam: merge into main (needs permission). Commit trailer on f0b4741 names the earlier session id by mistake.
