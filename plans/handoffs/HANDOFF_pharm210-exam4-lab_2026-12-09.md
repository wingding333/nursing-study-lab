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
