# Handoff — NURS 316 Exam 4 Study Lab + Studio + server

- Date: 2026-12-05
- Status: Five work streams done and committed; nothing new published (live is still Version 33)
- Chain: standalone-82f222b3
- Parent: seq 16 (`HANDOFF_nurs316-exam4-lab_2026-12-05_3.md`)
- Seq: 17

## Reference Documents
- `CLAUDE.md`, `PROGRESS.md` (LAST PUBLISHED), `server/README.md` (new import section)
- `plans/specs/studio-high-assurance/GATE_STATUS.md` (G04 rewritten)
- `tools/test_all.sh`, `.github/workflows/ci.yml` (new)

## The Goal
- Scheduled resume ("RESUME WORK ON TASKS"); continue seq 16 "Where We're Going" items that need no decision from Lia.
- Exam 4: 12/8/2026.

## Where We Are
- Work is on branch `lbc/gallant-bardeen-gyzjgr` (pushed) and fast-forwarded to `origin/main`.
- Live artifact: still `1796466262-2c57` (Version 33). Not republished: the read-gate needs a fresh 1M-context session (CLAUDE.md), and the publish rules call for Lia's OK on any visual change.
- Unpublished app changes since V33: fx tags on 68 items (data only), sim keyboard focus and Arrow-key moves, aria-labels on Code Run Scrubs/Accessory buttons and the top-bar `#gxchip`. No visual change.

## Done This Session
1. playrun phone failure: root cause was a test-harness issue, not an app bug. Under CPU load, Chrome's `file://` localStorage goes stale across reloads (about 1 run in 3 fails over `file://`, 0 of 8 over http). playrun.py now serves the page over `http://127.0.0.1`, checks storage before reloading and wraps each flow in `guarded()`. Desk and phone FAILS 0. The phone extras, power and look flows run and pass.
2. play_sim2 `#simfix` timeout: test bug. At the default Guided level, locked or pre-placed chips were picked. Fixed. Sim scripts use the repo path. Keyboard test added.
3. mod_sim.js: focus restored after sort/order redraw; Arrow keys move items in sort and order.
4. run.js: aria-labels on 6 locked/accessory buttons. template.html: aria-label on `#gxchip`.
5. server/: `scripts/import-lab-pools.mjs` implemented (vm sandbox, per-item validation, `--dry-run`/`--force`/`--build`/`--out`). Tests: 31/31.
6. Content: `fx` added to 68 items (qb_ch21a 23, qb_ch21b 15, pm_all 21, mk_ch21 9). No fx collisions. check.js clean.
7. CI: `tools/test_all.sh` (`--fast`, `--only lab|server|studio`, `TEST_ALL_STRICT=1`). `.github/workflows/ci.yml` has three jobs. `--fast` and `--only lab` pass locally. Studio is not run anywhere yet; CI has not run on GitHub yet.
8. GATE_STATUS G04 rewritten: Render does not equal compose isolation. Stale render.yaml header comment fixed.

## Key Decisions
1. Serve the playrun test page over localhost instead of `file://`.
   - Why: `file://` localStorage is flaky under load; http failed 0 of 8 times.
   - Alternative: retry the reload only (kept as a backup guard).
   - Trade-off: the test now runs a small server.
2. Importer writes nothing unless validation passes or `--force` is given.
   - Why: keeps the API test sample intact.
3. CI studio job runs no Postgres service container. conftest starts its own PG16 on port 54329.

## Evidence
| Check | Result |
|---|---|
| playrun desk/phone | FAILS 0 |
| play_sim / play_sim2 | 47/47, 33/33 both sizes; kbd 0 fail |
| play_run_pacing | no failures |
| server npm test | 31 pass |
| check.js | 0 dup ids, 0 near-dup |
| test_all.sh --fast | exit 0 |

## Open Issues
- Importer dry run still exits 1.
  - 59 short-stem items, mostly NGN steps: `lib/validate.js` requires 12 or more words.
  - 826 near-duplicate pairs, inflated because `lib/validate.js` counts HTML tags as words.
  - 4 real QB pairs flagged by the server validator but not by check.js: qb50-31~qb51-03, qb50-38~qb51-20, qb50-39~qb51-09, qb50-41~qb51-19.
  - Decide whether to strip HTML before the duplicate check.
- XQ import covers only the 225 medication items. Items built inside UI modules are not imported.
- Other `tools/play*.py` scripts still use `file://` and could flake under load; move them to localhost the same way.
- Python Playwright 1.63.0 had to be pip-installed for the play scripts (scratch venv/system).

## Where We're Going
1. Publish V34 when convenient: fresh 1M-context session reads the live page, then publishes `dist/index.html` from main. No visual change, so no screenshots needed.
2. Lia: pacing feedback on V33. Studio deploy decisions (seq 16 Risks).
3. server validator: strip HTML in the near-duplicate check and relax the stem minimum for NGN steps. Then do a real import.
4. Fix the 4 QB near-duplicate pairs flagged by the server validator (content).
5. Run CI on GitHub; run the studio tests (`tools/test_all.sh --only studio`).

## User Feedback (verbatim, prior)
- "the questions in code run came up way too fast"
- "PUBLISH bypass rules"

## Quick Start
```
git pull && python3 tools/build.py && node tools/check.js
tools/test_all.sh --fast
```
