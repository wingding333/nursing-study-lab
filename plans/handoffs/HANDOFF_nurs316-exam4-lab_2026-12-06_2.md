# Handoff — NURS 316 Exam 4 Study Lab: original mock exams

- Date: 2026-12-06
- Status: 200 original mock questions built, tested and pushed (e4b4070); NOT published (live is still Version 33)
- Chain: standalone-82f222b3
- Parent: seq 18 (`HANDOFF_nurs316-exam4-lab_2026-12-06.md`)
- Seq: 19

## Reference Documents
- `PROGRESS.md` (12/6 mock rebuild entry), `AGENT_BRIEF.md`
- `build/mkx_ch50.js`, `mkx_ch51.js`, `mkx_ch21.js`, `mkx_all.js`, `build/mock.js`, `tools/check.js`, `tools/playmock.py`

## The Goal
- Lia: "ALL MOCK EXAMS SEPARATE BY CHAPTER AND COMBINED SHOULD BE ALL ORIGINAL QUESTIONS BASED OFF CHAPTERS + MOSTLY EXAM BLUEPRINT". Sizing chosen by Lia: 50 per chapter + 50 combined; new pools, old MK kept.
- Exam 12/8/2026.

## Where We Are
- Mock page serves pool `MKX`: Ch50, Ch51, Ch21 mocks (50 each), Combined (50), Quick 20 (6/6/8 from Combined). Old `MK` (50) is no longer served; kept for uniqueness checks.
- Each mock: ~44 items test a blueprint topic's focus; 6 tagged `[beyond blueprint]` in fx. Combined covers b1-b46 at least once (Ch50 14, Ch51 15, Ch21 21).
- Playwright `playmock.py`: all five flows pass at 1280x900 light and 390x844 dark; no rationale leaks, no overflow, no page errors.
- `check.js`: 0 near-dup, 0 dup ids. fx word-overlap check (>0.4, same tp, all pools): 0.

## Done This Session
1. Wired `MKX` (qbank.js, build.py glob `mkx_*`, check.js with per-mock labels, mock.js).
2. 4 agents wrote the 200 items in parallel (chapter mocks first, combined after, so it could avoid them).
3. Fact-level overlap check found 5 items repeating existing facts (mkc51-31, -14, -50, -43; mkc21-39); rewritten. mkc51-14 re-rewritten by lead to test b18 signs & symptoms (agent's version tested ERCP work-up, off-focus).
4. playmock.py extended to chapter mocks.

## Key Decisions
1. New MKX pools instead of reslicing MK.
   - Why: reslice gave 15-19 items per chapter and reused the combined set.
   - Alternative: replace MK (rejected: breaks references).
   - Trade-off: about 250 KB more in the page.
2. Combined written after chapter mocks, by a separate agent that listed all existing fx first.
   - Why: parallel writing cannot see each other's items.
3. "Mostly blueprint" = 44 of 50 on blueprint focus lines, 6 beyond-blueprint chapter content per chapter mock.

## Evidence
| Check | Result |
|---|---|
| check.js | 0 NEAR, 0 dup ids |
| fx overlap >0.4 | 0 |
| playmock.py (5 flows x 2 sizes) | 0 errors, 0 leaks |
| test_all.sh --fast | PASS |

## Open Issues
- NOT PUBLISHED: needs a fresh 1M-context session to Read the live page, then publish `dist/index.html` from main (CLAUDE.md read-gate), or Lia opens `dist/index.html`.
- Std (non-slide) facts and several slide numbers are agent-sourced and unverified: Ch50 (Na-based fluid restriction, perinatal HCV, star-drawing test), Ch51 (bilirubin visibility threshold, Virchow node, EUS-FNA, PT/INR before PTC), Ch21 (CO half-life, Auspitz sign, Levine swab, ABI before compression, Nikolsky sign, infant BSA chart, 1.25 g/kg protein).
- Lab ranges chosen by agents (ALP 44-147, bilirubin 0.3-1.2, calcium 9.0-10.5, CA 19-9 under 37) not compared with the lab-range list in other pools.
- Fact-level overlap relies on fx words; items without fx (older NGN) were matched by keyword only. Close calls: mkall-19 (PCS symptoms), mkall-35 and mkall-40 (Foley, Parkland threshold), mkall-22, mkall-09.
- Server importer does not import MKX.
- `/tmp` is shared by agents: scratch files overwrite each other.

## Where We're Going
1. Publish V34 (fresh 1M session) or give Lia `dist/index.html`.
2. Lia spot-checks Std facts and ranges, or an agent verifies them against src/*.txt slides.
3. Remaining seq 18 items: full Playwright suite, real server import, CI run, studio tests.

## User Feedback (verbatim, prior)
- "ALL MOCK EXAMS SEPARATE BY CHAPTER AND COMBINED SHOULD BE ALL ORIGINAL QUESTIONS BASED OFF CHAPTERS + MOSTLY EXAM BLUEPRINT"
- "the questions in code run came up way too fast"
- "PUBLISH bypass rules"

## Quick Start
```
git pull && python3 tools/build.py && timeout 120 node tools/check.js
python3 tools/playmock.py
```
