# Handoff — NURS 316 Exam 4 Study Lab + Studio + server

- Date: 2026-12-05
- Status: scheduled "RESUME ALL TASKS" run; items 2, 4, 5, 6, 7, 8 from seq 16 done; nothing published
- Chain: standalone-82f222b3
- Parent: seq 16 (`HANDOFF_nurs316-exam4-lab_2026-12-05_3.md`)
- Seq: 17

## Reference Documents
- `CLAUDE.md`, `PROGRESS.md`, `server/README.md` (new "Repo-wide tests and CI" section)
- `plans/specs/studio-high-assurance/GATE_STATUS.md` (G04 rewritten)

## The Goal
- Same as seq 16. Exam 4: 12/8/2026. This run had no live user input (scheduled task).

## Where We Are
- Branch `lbc/cool-volta-b2n441` pushed to origin (head = this handoff's commit). `origin/main` is still 6948c2d:
  bdedd46 (V33 source) and fa411bf were NOT on any remote before this run; now they are, on the branch only.
- Live artifact still Version 33 (`1796466262-2c57`). The dist on the branch differs from live (run.js labels, sim focus).
- Full suite `tools/test_all.sh --full`: 12/12 PASS (studio 187, server 35 at that time, playrun FAILS 0).
- check.js: 0 dup ids, 0 near-dup, 0 SVG lint.

## What Was Done
1. G04 (item 6): Render path documented as weaker, not equivalent isolation (shared private network, no model auth,
   plain HTTP, no egress block, parser namespace likely unavailable); stale backup-block references removed from
   GATE_STATUS and render.yaml header. (ad7e9ce)
2. Code Run a11y (item 8): 6 locked unlock buttons named ("Rose scrubs, locked: reach best 500 to unlock"), mute
   toggles label, phone Jump/Slide labels, hearts role=img. Scan `tools/play_a11y_run.py`: 0 unnamed at both sizes.
   Pacing test still passes. Constants unchanged. (ca57cba)
3. Sim (items 7, 8): play_sim2 `#simfix` timeout = test bug (Guided locks a random first item; test always
   misplaced item 0). Sort/order focus kept across re-renders; arrow keys move/swap items; focus outline CSS;
   `focuscheck()` in play_sim.py (catches 5 failures with fix disabled). play_sim 47/47, play_sim2 33/33.
4. server (item 4): `server/scripts/import-lab-pools.mjs` implemented (vm-load dist, map, validate, atomic idempotent
   upsert, --dry-run). Dry run: 793/1121 items kept. Real import NOT run. server tests 35/35. (5b205fa)
5. CI (item 5): `tools/test_all.sh` (flags --full, --no-lab/server/studio/play) and `.github/workflows/ci.yml`
   (lab, server, studio with local initdb, playwright). (154c58a)
6. playrun phone failure (item 2): cause = headless Chromium randomly drops localStorage on reload over file://
   (3/15 vs 0/30 over http). playrun now serves dist via local http server; FAILS 0 desk + phone. (ec2134a)

## Key Decisions
1. playrun over http, not file://. Why: measured storage loss on file:// reload. Trade-off: other play_*.py still use
   file:// and could flake the same way on reload-based checks.
2. Import script never edits courses.json and the real import was not run. Why: nurs316-exam4 is already listed in
   courses.json, so a real import publishes 793 items to every student token at once.
3. Studio CI uses conftest's own initdb cluster, not a postgres service container (service would be unused).
4. Lead committed agents' in-progress files as WIP commits because the Stop hook requires a clean tree.

## Evidence & Data
| Check | Result |
|---|---|
| test_all.sh --full | 12/12 PASS, playrun 980 s |
| server tests | 35/35 |
| import dry run kept | QB 99/141, SW 93/94, PM 15/36, TR 93/94, MK 41/50, XQ 204/286, NGN 154/282, SIM 94/94, DRILL 0/44 |
| dropped reasons | 68 missing fx (38 QB, 21 PM, 9 MK); 103 stems <12 words; 157 near-dup (server compares within pool and counts HTML tags as words) |

## Where We're Going
1. Publish the current branch build (needs a FRESH 1M-context session: full Read of the live page first) — or Lia
   publishes dist/index.html. Commit already pushed. Also decide whether to merge the branch to main.
2. Lia decides: fix content (68 fx tags, short stems) vs relax server near-dup rule to match check.js; and whether
   nurs316-exam4 should stay in courses.json before a real import.
3. Lia plays Version 33 and reports pacing (still open).
4. Studio Render decisions under Risks (unchanged from seq 16).
5. Port the other play_*.py and check.js off hardcoded `file:///home/claude/hub` (use repo-relative + http like playrun).
6. Site search box `#sq` has only a placeholder for its name; add a label.
7. Watch the first GitHub Actions run of ci.yml on the branch (not yet checked).

## Risks & Blockers
- All seq 16 Studio/server risks remain.
- Live page != branch dist; publish gate needs a 1M-context fresh session.
- playrun deletes shots/_vid/* at end; parallel runs clobber each other's videos (checks unaffected).

## Open Questions
- Pacing right? Server import content policy? exam4 visibility? Merge branch to main?

## Quick Start for Next Session
```
git fetch origin lbc/cool-volta-b2n441 && git checkout lbc/cool-volta-b2n441
tools/test_all.sh            # ~10 min; --full adds playrun (~16 min)
(cd server && node scripts/import-lab-pools.mjs --dry-run)
```
