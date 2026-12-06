# Handoff — NURS 316 Exam 4 Study Lab + Studio + server

- Date: 2026-12-06
- Status: Importer dry run clean (922 kept, 0 rejected, exit 0); play scripts moved off `file://`; pushed to main; nothing published (live is still Version 33)
- Chain: standalone-82f222b3
- Parent: seq 17 (`HANDOFF_nurs316-exam4-lab_2026-12-05_4.md`)
- Seq: 18

## Reference Documents
- `CLAUDE.md`, `PROGRESS.md` (LAST PUBLISHED), `server/README.md` (import section)
- `server/lib/validate.js`, `server/scripts/import-lab-pools.mjs`, `tools/_serve.py`

## The Goal
- Resume from seq 17 "Where We're Going", items that need no decision from Lia (user chose "Resume from latest handoff").
- Exam 4: 12/8/2026.

## Where We Are
- Commit `1d9b464` on `origin/main`. Push-enabled clone at `/home/claude/nursing-study-lab`.
- Live artifact unchanged (Version 33). `dist/index.html` was rebuilt and committed (one med-chemo stem changed). Not published: read-gate needs a fresh 1M-context session (CLAUDE.md).
- Unpublished app changes since V33: seq 17 items plus the `med-chemo-b1` stem. No visual change.

## Done This Session
1. `server/lib/validate.js`: near-duplicate check now mirrors `tools/check.js` (content words longer than 3 chars, cross-pool pairs only). NGN stem minimum set to 0.
2. `server/scripts/import-lab-pools.mjs`: `itemProblems` takes the real pool key. It was validating every item under the pool name `P`, so the per-pool stem minimum never applied.
3. `build/mod_meds_c51.js` line 308: `med-chemo-b1` stem lengthened (same fx) so it passes the 8-word minimum.
4. `tools/_serve.py` added; 22 `tools/play*.py` scripts use `SERVE + '/dist/index.html'`. `playrun.py` keeps its own server. `play_nav.py` and `playgloss.py` ran: 0 problems.
5. `tools/test_all.sh --fast`: PASS after commit. Importer dry run: QB 141, SW 94, PM 36, TR 94, MK 50, NGN 282, XQ 225; exam-level validation OK.

## Key Decisions
1. Server duplicate check compares across pools only, using content words over 3 chars.
   - Why: same-pool items share templated prompts by design (NGN steps of one case, med-* drills). `check.js` already worked this way; the server's stricter check produced 315 false pairs.
   - Alternative: strip HTML only (already in place; left 315 pairs). Another: per-case scoping for NGN.
   - Trade-off: two near-identical stems in the same pool are no longer caught by the server; `check.js` has the same gap.
2. NGN stem minimum 0.
   - Why: many steps hold a generic prompt; the tested content is in the exhibits or cloze fields.
   - Alternative: minimum 4 (rejected 39 valid steps).
   - Trade-off: the giveaway-length heuristic no longer covers NGN.
3. One shared `tools/_serve.py` instead of copying `playrun.py`'s server into each script.
   - Why: one place to fix. Trade-off: scripts must run from `tools/` on `sys.path` (they do: `python3 tools/x.py`).

## Evidence
| Check | Result |
|---|---|
| server npm test | 31 pass |
| importer --dry-run | 922 kept, 0 rejected, exam-level OK |
| check.js | near-dup pairs 0, cross-pool dup ids 0 |
| play_nav / playgloss | 0 problems / FAILS 0 |
| test_all.sh --fast | PASS (after commit) |

## Open Issues
- The 4 QB pairs from seq 17 (qb50-31~qb51-03, qb50-38~qb51-20, qb50-39~qb51-09, qb50-41~qb51-19) no longer flag under the aligned check. They were not reviewed by hand; one pass over the stems would confirm they differ in scenario and fact.
- Only 2 of the 22 migrated play scripts were run. Run the rest (`tools/test_all.sh` without `--fast`).
- Real import not run (`--dry-run` only). XQ import still covers only the 225 medication items.
- CI has not run on GitHub; studio tests (`--only studio`) not run.

## Where We're Going
1. Run the full Playwright suite; fix any script that broke in the migration.
2. Real import: `node server/scripts/import-lab-pools.mjs` (no `--dry-run`), then `npm test`.
3. Publish V34 from a fresh 1M-context session (read live page, publish `dist/index.html` from main). No visual change.
4. Lia: pacing feedback on V33; Studio deploy decisions (seq 16 Risks).
5. Run CI on GitHub; run studio tests.

## User Feedback (verbatim, prior)
- "the questions in code run came up way too fast"
- "PUBLISH bypass rules"

## Quick Start
```
git pull && python3 tools/build.py && node tools/check.js
tools/test_all.sh --fast
```
