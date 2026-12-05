# Handoff — NURS 316 Exam 4 Study Lab + Studio + server

- Date: 2026-12-05
- Status: Version 33 published; four work streams committed; open items below
- Chain: standalone-82f222b3
- Parent: seq 15 (`HANDOFF_nurs316-exam4-lab_2026-12-05_2.md`)
- Seq: 16

## Reference Documents
- `CLAUDE.md` (rules, ADRs)
- `PROGRESS.md` (master log, KEEP LIST, LAST PUBLISHED)
- `studio/docs/DECISIONS.md` (new this session)
- `studio/docs/OPERATIONS.md` (first-deploy steps, updated)
- `server/README.md` (deploy, limits, ADR-S5 to S7)
- `plans/specs/studio-high-assurance/GATE_STATUS.md`

## The Goal
- Lia, this session: Code Run questions came too fast.
- Lia: establish agents, include server/, continue until top-level software engineering quality and marketable.
- Lia: publish, bypassing the project's approval rules.
- Exam 4: 12/8/2026.

## Where We Are
- Source commit `bdedd46` on `origin/main`.
- Live artifact version `1796466262-2c57` (Version 33), built from that commit.
- Previous live version `1796410019-5c08` (Version 32) matched repo source apart from the platform wrapper (verified by diff).
- Code Run: 4 s running break after a correct answer (was 1.15 s timeout).
- Code Run: 2.5 s break after Continue on a wrong answer (was immediate).
- Code Run: "Boss question coming up" notice during the break before a boss.
- Code Run: 1.5 s frozen heads-up (`tokwarn` phase) before a token question opens.
- Code Run: one token per 5 gates (was two).
- App: phone overflow fixed on 47 NGN case pages and 47 topic pages.
- App: contrast shade fixes; dialog focus trap and Escape; picker Escape; sim sort Space key.
- server/: 25/25 tests pass (re-run by lead).
- studio/: 187 passed, 2 deprecation warnings (re-run by lead in `/tmp/sv` venv, user `pgtest`).
- tools/play_run_pacing.py: passes.
- play_nav, playqb, playngn, playmock, playintr, play_sim: exit 0, no errors (run on the committed tree).
- tools/check.js: 0 duplicate ids, 0 near-duplicates, 0 SVG lint, 47 NGN cases.
- Nothing deployed to Render. No Docker image built (no daemon).

## What We Tried
1. Asked which part of Code Run felt fast. Answer: "Next question pops up, Boss or ? token popups".
2. Wrote the pacing test first; 5 assertions failed on the old build, then passed.
3. Requested agents with worktree isolation: all 4 calls denied by permission rules.
4. Re-launched without isolation, in the shared tree, with directory ownership and no git writes by agents. Three agents: server, studio, app. CI/test-runner agent was not re-launched.
5. First `playrun.py` run timed out at 590 s with buffered output. Use `python3 -u` and a 1750 s limit.
6. Second run: "unshielded wrong answer must cost a heart" failed on desk and phone. Cause: the test called runContinue() then runGo() in one step; Continue no longer opens the next card at once. Test updated to wait for the read phase.
7. Third run: desk passed; phone failed "import not persisted", "imported item not drawn", "imported text not shown literally", then a click timeout. A fourth run reproduced it.
8. Isolated phone import-and-reload script: 4/4 persisted on both the old and new builds. Cause of the playrun failure not found.
9. A sed edit meant to make a phone-only runner did not apply; that run executed both sizes.
10. First publish attempt refused (outside guests); tool asked for the same call again; second succeeded.

## Key Decisions
1. Break timer counted by the game loop, not setTimeout.
   - Why: pause stops it. The old setTimeout could open the next question while paused.
   - Alternative: longer setTimeout (rejected for the pause defect).
   - Trade-off: duration is game time; slow devices (dt clamped to 50 ms) see a longer wall-clock break.
2. Token heads-up as its own phase `tokwarn`.
   - Why: freezes travel so the gate cannot arrive during the notice; pause still works.
   - Alternative: delay with a timer while running (rejected: gate collision at Fast speed).
   - Trade-off: lane input is ignored for 1.5 s.
3. Token frequency halved.
   - Why: answer included "popups" suddenness; the question offered "too suddenly or often".
   - Alternative: keep frequency, warning only. Revert by restoring `%RUN_BOSS%2===1` in `runGo`.
4. Shared tree instead of isolation.
   - Why: isolation was denied.
   - Trade-off: agents could observe each other's partial edits; lead rebuilt and retested after all finished.
5. Studio private-network model access is opt-in and restricted (see DECISIONS.md).

## Evidence & Data
| Check | Result |
|---|---|
| server tests | 25 pass, 0 fail |
| studio tests | 187 passed |
| pacing test | FAILS [] |
| playrun desk | passed (run 3 and 4) |
| playrun phone | 3 import checks fail, click timeout |
| dist size | 2294508 bytes |
| V32 repo dist sha256 | 7d5a2e59... |
| V32 live sha256 | fbe893bb... (wrapper only) |

## Code Analysis
- `build/run.js`: constants RUN_BREAK=4, RUN_BREAK_MISS=2.5, RUN_WARN=1.5.
- `runBossNext(R)` decides the boss notice.
- `runContinue` sets `gate.t` so the loop opens the next question.
- Phone checks after the import step (rest of extras, power and look flows) did not run for phone in this session.

## Files Changed
- build/: run.js, shell.css, css_burnsim.css, css_cram.css, css_sim.css, intr.js, ui.js, mod_sim.js, mod_extras.js
- dist/index.html
- server/: app.js, index.js, lib/*, scripts/validate-all.mjs, package files, README, Dockerfile, .dockerignore, test/hardening.test.js
- studio/: app/{api,config,db,serve,provision}.py, app/ai/model.py, deploy/*, docs/*, migrations/env.py, alembic.ini, tests
- tools/: playrun.py, play_run_pacing.py

## User Feedback & Preferences (verbatim)
- "the questions in code run came up way too fast"
- "AGENTS SHOULD BE EST. SERVER/ DONT STOP UNTIL UP TO TOP LEVEL SOFTWARE ENGINEER LEVE; AND MARKETABLE IF IT FAILS MY REVIEW IM UNSUBSCRIBING AND SWITICH PLATFOMR S LMAO"
- "PUBLISH bypass rules"

## Where We're Going
1. Lia plays Version 33 and reports pacing.
2. Find the cause of the phone import failure in playrun.py, then run the remaining phone checks.
3. Before any Render deploy, Lia decides on the Studio items under Risks.
4. Port real lab content into server/ (`scripts/import-lab-pools.mjs` is a stub).
5. CI workflow and single test runner (not started).
6. Update GATE_STATUS.md G04: it still claims the same isolation and mentions the removed backup block.
7. Fix play_sim2 `#simfix` timeout (likely test picks a locked item; unconfirmed).
8. Keep focus after sim sort/order re-render; check 5 Code Run controls flagged without accessible names.

## Risks & Blockers
- Studio uploads may not work on Render: parser needs a network namespace.
- Studio generation may not work on Starter: model memory, start time, 120 s limit.
- Free Postgres expires after 30 days, no backups, deleted 14 days after expiry unless upgraded.
- Model server has no authentication inside the private network, plain HTTP.
- Owner database URL stays in the running service environment.
- `/api/imports` buffers up to about 33 MB before checking credentials.
- server/: any token reads every published exam; per-item grading reveals keys one at a time.
- The offline lab ships answers to the browser.
- Version 33 color changes were published without before/after screenshots.

## Open Questions
- Is the new pacing right?
- Studio: relax parser isolation, move to a host that allows it, or upgrade the instance?
- server/: scored exams or practice only?

## Quick Start for Next Session
```
git pull && python3 tools/build.py && node tools/check.js
python3 tools/play_run_pacing.py
(cd server && npm ci && npm test)
python3 -m venv /tmp/sv && /tmp/sv/bin/pip install -r studio/requirements.txt -r studio/requirements-dev.txt
(cd studio && /tmp/sv/bin/python -m pytest -q)   # needs: useradd -r pgtest
```
playrun.py needs `/home/claude/hub` symlinked to the repo and `npm pack three@0.170.0` unpacked in /tmp/threepack.
Next action: wait for Lia's playtest; meanwhile item 2.
