# Handoff — NURS 316 Exam 4 Study Lab: mock fact-check + importer

- Date: 2026-12-06
- Status: mocks fact-checked (a83b1db, 26f6d18), MKX in server importer (d21798e); NOT published (live still Version 33)
- Chain: standalone-82f222b3
- Parent: seq 19 (`HANDOFF_nurs316-exam4-lab_2026-12-06_2.md`)
- Seq: 20

## Reference Documents
- `PROGRESS.md` (12/6 fact-check entry), `AGENT_BRIEF.md`
- `build/mkx_*.js`, `server/scripts/import-lab-pools.mjs`, `tools/playmock.py`

## The Goal
- All mock exams original, per chapter + combined, mostly blueprint (Lia). Exam 12/8/2026. Get them live.

## Where We Are
- 200 MKX items fact-checked against slide text by 2 agents (129 Ch50/51, 71 Ch21).
- Live V33 (1796466262-2c57) is byte-identical to commit bdedd46's dist apart from the host's wrapper line. bdedd46 is an ancestor of HEAD, so publishing HEAD's dist loses nothing.
- Publish without force refused by the read-gate (live source 16,275 lines / 2.29 MB must be Read in full). Unattended run: did not force.

## Done This Session
1. Ch50/51 fix (a83b1db): mkall-12 key changed to orthodeoxia (old key "barely improves on 100% O2" unreliable); mkc50-36 distractor (hypothermia does cause AKI per S86) → NSAID; mkc51-16, -22 rationales; 5 slide cites; lab ranges aligned to other pools (ALP 30-120, bili 0.3-1.0, Ca 9.0-10.5, INR 0.8-1.1, NH3 10-80).
2. Ch21 fix (26f6d18): no wrong keys; 13 cite/wording fixes; mkall-45 14% → 18% so "moderate" holds under both severity schemes; mkc21-23, -25 src → Std.
3. Server importer imports MKX (200 kept, 0 rejected); server tests 31/31 after `npm ci`.

## Evidence
| Check | Result |
|---|---|
| check.js | 0 NEAR, 0 dup ids, svg lint 0 |
| playmock.py (5 flows x desk/phone) | errors [], rationale-leaks 0 |
| test_all.sh --fast | PASS |
| studio pytest | 187 passed |
| live vs bdedd46 dist | identical (diff = host wrapper only) |

## Open Issues (instructor questions)
- Ch50 S26/S40 define hepatopulmonary syndrome as ascites-caused dyspnea; mkall-12 tests the textbook vascular form.
- mkall-10 rejection cues (ascites, weight gain, itching, dark urine) not those on S83.
- mkc50-05 lists perinatal transmission under HBV only; mkall-02 teaches HCV perinatal (uncommon). Compatible but may confuse.
- CO half-life/affinity, burn-severity cut-offs not in slide text (image slides).
- mkc21-33 (propranolol psoriasis trigger) is off the b41 signs & symptoms focus.
- Python Playwright not preinstalled: `pip install playwright==1.56.0`; playmock uses /usr/bin/google-chrome.

## Where We're Going
1. PUBLISH V34: Lia approves `force:true` (safe: live == bdedd46 ⊂ HEAD), or she opens/publishes `dist/index.html`. Then record LAST PUBLISHED in PROGRESS.md.
2. Optionally rewrite mkc21-33 to a b41 signs item; settle instructor questions.
3. Full play*.py serial regression (only playmock run this session).

## User Feedback (verbatim, prior)
- "ALL MOCK EXAMS SEPARATE BY CHAPTER AND COMBINED SHOULD BE ALL ORIGINAL QUESTIONS BASED OFF CHAPTERS + MOSTLY EXAM BLUEPRINT"
- "PUBLISH bypass rules"

## Quick Start
```
git pull && python3 tools/build.py && timeout 120 node tools/check.js
pip install playwright==1.56.0 && python3 tools/playmock.py
```
