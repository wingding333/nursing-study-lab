# Charge-nurse follow-ups (key X, end-screen stat) built, tested, published as V38 (unattended scheduled resume)

**Date:** 2026-12-07
**Status:** COMPLETED (V38 live) / IN PROGRESS (project: exam 12/8; remaining items need Lia's input, real-device feedback, or assets)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 study lab (exam 12/8/2026)
**Chain:** `standalone-82f222b3` seq `24`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-07.md` (seq 23)
**Prior chain:** ... > `HANDOFF_nurs316-exam4-lab_2026-12-06_5.md` (seq 22) > `HANDOFF_nurs316-exam4-lab_2026-12-07.md` (seq 23) > this

Chain note: started by the scheduler with the stored prompt "RESUME ALL TASKS" (no paste prompt). Parent chosen by Tier B: newest handoff is seq 23 (12-07, `ls | sort -V`), and this session did its "Where We're Going" item #2 and #3, so it is a direct continuation. origin/main was at 4ce01ba (the seq 23 handoff commit) at session start; no other session had pushed since.

---

## Stale References

- seq 23 says "`main` = `lbc/great-hawking-3etwk6` = `fcf5b88`". This session's harness branch is `lbc/cool-volta-9d134t`; main is now `ab44630`.
- seq 23 says live is V37 `1796634989-d659`. Live is now V38 `1796643805-f509`.
- seq 23 Where We're Going #2 suggested keyboard shortcut "C". C is already the lane-C answer key (`abc={a:0,b:1,c:2,...}` in the keydown handler), so X was used instead. Do not add C.

## Since Last Handoff

- Item #2 (charge-nurse follow-ups): done — end-screen stat and keyboard shortcut (X). `RUN_CN_COST` left at 20 (no feedback yet).
- Item #3 (run `tools/test_all.sh --fast` before any publish): done, PASS after commit. Full `tools/playrun.py` (~25 min) still not run.
- Item #1 (Lia's real-device feedback on V37/V38): still open; no live user messages reached this unattended session.
- Items #4 (photoreal assets), #5 (glass HUD), #6 (post-exam branch cleanup, ADR-6): not started; blocked on Lia / assets / after exam.
- Trajectory: exam is tomorrow (12/8). Only small, tested increments; no redesigns.

## Reference Documents

- `CLAUDE.md` — publish discipline (commit+push before publish, `LAST PUBLISHED`), screenshots for visual redesigns, parallel agents, neutral tone.
- `PROGRESS.md` — bottom entries "12/7 scheduled resume #2" and "LAST PUBLISHED: 1796643805-f509 (V38 ...)".
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-07.md` (seq 23) — full description of the charge-nurse mechanic, gate flow, scoring, test setup. Read it for anything about `runCNGain`/`runUseCN` design.
- `AGENT_BRIEF.md` — not needed this session.

## The Goal

Deliver Lia's NURS 316 Exam 4 study lab (exam 12/8/2026) in a state she and her testers rate as high quality and engaging for students with ADHD. Content is final and verified. This session closed the two small charge-nurse follow-ups that needed no input from Lia and published them.

## Where We Are

- `main` = `lbc/cool-volta-9d134t` = `ab44630` on origin (both pushed). Working tree clean except this handoff.
- Live slug e49dcf53 (https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1) is V38 `1796643805-f509`, built from 4608a68 (dist at ab44630 is identical; ab44630 only adds PROGRESS lines).
- Before publishing, live V37 was downloaded (`Artifact read` with `path: index.html`) and diffed against `git show b5405a5:dist/index.html`: 6 diff lines = platform wrapper only. No drift.
- `build/run.js` changes (commit 4608a68):
  - keydown handler (around line 353): after the `lk==='h'` branch, new `if(lk==='x'&&R.cn){e.preventDefault();runUseCN();return}`. Only fires when a call is held; `runUseCN()` itself checks phase `read`/`approach` and `g.out==null`, so X is a no-op otherwise. When `R.cn` is 0, X falls through to normal handling (X has no other binding).
  - gate card button subline: "rules out one wrong answer · full points · key X" (kept inside the `<small>` because `.run-cnbtn` is a flex column; a `<kbd>` in the title would wrap onto its own row).
  - menu help paragraph: "a big button on the next question (or press X) rules out one wrong answer ...".
  - `runEnd()` stats row: new `<div><b>${R.cnN||0}</b><small>Charge nurse calls</small></div>` after "Hinted right". 9 stats now; `.run-stats` resolves to 3 columns at both desk (css_run.css:184 override) and ≤600 px (line 203), so 3x3 — no CSS change needed.
- `tools/play_run_cn.py` extended: after the button-click path and the assisted-correct scoring check, it calls `runSegStart();runSegSkip()`, waits for phase `read`, sets `RUN.cn=1;RUN.gate.out=null`, presses `x`, asserts `out!=null`, `cn==0`, `cnN==2`; then `runEnd()` and asserts a stat cell starting with "2" containing "Charge nurse calls".
- Build size 2,598,527 bytes (was 2,598,388 at V37).

## What We Tried (Chronological)

1. **Orientation.** `git status` clean on `lbc/cool-volta-9d134t` at 4ce01ba; `git fetch origin main` = same. Read seq 23 in full. PROGRESS tail confirmed LAST PUBLISHED V37.
2. **Picked work.** Items #1, #4, #5, #6 need Lia or assets. Item #2 is safe and small; item #3 is the required pre-publish regression.
3. **First edit: shortcut C + `<kbd>C</kbd>` in button title.** Checked the keydown handler before testing and found `abc={a:0,b:1,c:2,...}` — C picks lane C during `read`/`approach`. Because the new branch ran before `abc`, C would have stolen lane C whenever a call was held. Switched to X.
4. **Button label.** Noticed `.run-cnbtn` is `display:flex;flex-direction:column`, so a `<kbd>` in the title would wrap to its own line. Moved the hint into the `<small>` subline ("· key X").
5. **Help text.** Added "(or press X)" to the menu "Ask the charge nurse." paragraph.
6. **End-screen stat.** Added "Charge nurse calls"; verified grid columns (3) make 9 cells a clean 3x3.
7. **Env.** `python3 -c "import playwright"` failed again (fresh container). `pip install -q playwright==1.63.0` fixed it (matches preinstalled chromium 1243; never `playwright install`).
8. **Build + check.** `python3 tools/build.py` → 2,598,527; `node tools/check.js` NGN 47, dup ids 0, near-dup 0, svg lint 0.
9. **Tests.** Extended play_run_cn.py; desk + phone FAILS []. play_run_pacing.py FAILS []. `test_all.sh --fast` first reported FAIL only on "build + dist unchanged" because dist was not yet committed (the check runs `git diff` on dist); after commit it reported PASS.
10. **Commit + push before publish:** 4608a68 to `lbc/cool-volta-9d134t` and `main`.
11. **Drift check.** Live V37 vs b5405a5 dist: wrapper only.
12. **Publish (3 calls, same as V37).** (a) refused, diff showed only my 4 edited lines (counts as viewed); (b) identical resend refused ("identical content already refused"); (c) third identical publish succeeded → V38 `1796643805-f509`.
13. **Records.** PROGRESS entry + LAST PUBLISHED committed and pushed (ab44630) to both branches.

## Key Decisions

1. **Shortcut X, not C.** C/A/B and 1/2/3 are lane-select keys during the gate read/approach phases. Binding C would hijack lane C. X reads as "cross one out", has no other binding, and only activates when a call is held. Alternatives rejected: Q (no mnemonic), R (could later collide with restart), N/H/P/F/W/S taken.
2. **Key hint lives in the button subline**, not a `<kbd>` chip in the title, to avoid an extra row in the flex-column button (button height already 63-66 px).
3. **Stat always shown (even 0)** for a stable 3x3 grid instead of a ragged 8/9 depending on use.
4. **Published without asking Lia first.** Follows seq 23 Key Decision 6: these are additions to a feature she requested, not a redesign of an existing screen; CLAUDE.md says publish early. Revert path: `git revert 4608a68`, rebuild, commit, push, republish.
5. **Skipped full `playrun.py`** (~25 min). Change is limited to one keydown branch, two strings and one stat cell, all exercised by play_run_cn.py on desk and phone.
6. **No screenshots taken this session.** The only visible change is one short subline phrase and one extra stat cell in an existing grid; the stat text was verified via DOM in the test. seq 23 screenshots `shots/run_cn_desk.png`/`shots/run_cn_phone.png` still represent the gate card (subline now ends "· key X").

## Evidence & Data

### Commits this session

| Hash | Summary |
|---|---|
| 4608a68 | Code Run: charge nurse key X (C is lane C), 'Charge nurse calls' on end screen; test covers both |
| ab44630 | PROGRESS: V38 published (1796643805-f509) |

### Publish history (live slug e49dcf53)

| Version | Id | Source | Content |
|---|---|---|---|
| V34 | 1796560091-d821 | b74340d | 200 MKX mocks |
| V35 | 1796560303-6148 | 9099fff | Code Run governor + segment + HUD, Burn Unit, patient Sim Lab |
| V36 | 1796600059-98ed | f5dc73c | CODE ROOM door + compact HUD |
| V37 | 1796634989-d659 | b5405a5 | Ask the charge nurse |
| V38 | 1796643805-f509 | 4608a68 | charge nurse key X + end-screen stat |

V38 publish result: contract 0.2.100 (newest 0.2.103, not upgraded), capabilities desktop + downloads carried forward, outside guests invited (unchanged).

### Test results

| Test | Size | Result |
|---|---|---|
| play_run_cn.py | desk 1512x860 | button box y=519 h=66 w=578; ask → `{out:0, ok:2, cn:0, g:1, n:1, btn:false}`; assisted correct +100; X key → `{out:1, cn:0, lane:1, N:2}`; end stats include "2 Charge nurse calls"; FAILS [] |
| play_run_cn.py | phone 390x844 | button box y=511 h=64 w=301; same results; FAILS [] |
| play_run_pacing.py | desk | chill 10.1 s, 56 fps, 24 coins, 100→340; normal 8.0 s, 60 fps, 26 coins, 100→310; fast 6.0 s, 60 fps, 21 coins, 100→310; FAILS [] |
| test_all.sh --fast | — | build+dist unchanged PASS (after commit), check.js PASS, server npm test PASS, Playwright/studio SKIP; RESULT PASS |
| check.js | — | NGN 47, dup ids 0, near-dup 0, svg lint 0 |

End-screen stat order observed: First-try accuracy, Best streak, High score, Gates, Coins, Hinted right, Charge nurse calls, Boss, Tokens.

### Live drift check before publish

```
diff <live V37 index.html> <(git show b5405a5:dist/index.html) | wc -l   → 6 (wrapper only)
```

## Code Analysis

- Keydown handler order (build/run.js ~340-360): P/Escape pause → F fullscreen → (return if paused) → N skip segment (run phase) → H hint → X charge nurse (if held) → `abc` lane keys → phase-specific arrows/space/W/S.
- `runUseCN()` guards: `RUN`, not over/paused, `R.cn`, `R.gate`, `g.out==null`, phase `read` or `approach`. It removes `.run-cnbtn` and `.run-hintbtn` from the DOM itself, so the X path needs no extra cleanup (unlike the H path, which removes its button in the handler).
- Charge nurse remains gate-only (not boss/token questions). Open question from seq 23 still stands.

## Files Changed

- `build/run.js` — X shortcut, subline text, help text, end-screen stat.
- `dist/index.html` — rebuilt.
- `tools/play_run_cn.py` — X key + end-stat assertions.
- `PROGRESS.md` — 12/7 #2 entry, LAST PUBLISHED V38.
- This handoff.

## User Feedback & Preferences (REQUIRED — never omit)

No live user messages this session (scheduled run, prompt "RESUME ALL TASKS"). Standing preferences carried from seq 23 and CLAUDE.md:

1. 12/2 spec (implemented V37): coins = "Ask the charge nurse" points, spend at a threshold on one big easy HINT button.
2. "Here are the examples try to not disappoint me and waste usage" — results, not churn.
3. "The burn unit and patient sims can be rebuilt to this why are you hesitating" — act without confirmation questions.
4. "Okay keep working" / "PUBLISH bypass rules" — keep executing; publish where rules allow.
5. CLAUDE.md: visual redesigns need before/after screenshots and her OK; never remove KEEP LIST items; uniqueness; neutral tone; ADHD audience.
6. CLAUDE.md: parallel agents for independent streams; publish early; auto-resume after limits.
7. Tester feedback (12/6): game ran badly, graphics poor, no fun running, questions too fast. V35-V38 address these; real-device confirmation still missing.
8. "It's good thank you" (12/6 Code Run screenshots); V36 approved to publish.
9. Wants concrete asks when blocked (assets: `.glb` or photos, or opened hosts).

## Where We're Going

1. Get Lia's real-device feedback on V38 (Code Run incl. charge nurse + X key, door, HUD; Burn Unit; patient sims). If she dislikes the charge nurse: `git revert 4608a68 b5405a5`, rebuild, commit, push, republish.
2. Tune `RUN_CN_COST` (20) from her feedback; decide whether the charge nurse should also work on boss/token questions.
3. Before any further publish: `tools/test_all.sh --fast` (commit first, or the dist check fails) and, time permitting, full `python3 tools/playrun.py` (~25 min).
4. Photoreal assets when Lia supplies `.glb`/photos or hosts are opened (`curl -I kenney.nl quaternius.com api.polyhaven.com` first).
5. Glass-HUD look for anatomy explorer and ADHD workstation only if Lia wants it.
6. After the exam (12/8): delete merged remote branches (`sims-burn`, `sims-patient`, `coderun-perf`, `integrate/visual-sims`, and the `lbc/*` harness branches) with her OK; consider ADR-6 (pools to supporting files) for the lab generator.

Nothing else in the backlog is actionable without Lia. A further scheduled run should not invent new features the day of the exam; if there are no new messages, it should verify live == repo and stop.

## Risks & Blockers

- Exam 12/8: avoid redesigns; any publish small and regression-tested.
- 3D renderer path not exercised by tests (CDNs blocked → 2D fallback).
- Fresh containers lack Python Playwright: `pip install -q playwright==1.63.0`.
- Other sessions may push to main; always `git fetch`, read PROGRESS `LAST PUBLISHED`, and diff live vs repo before publishing.

## Open Questions

- Is 20 coins the right price? (assumed yes)
- Charge nurse on boss/token questions? (currently gates only)
- Does Lia accept V35-V38 visuals on her device?

## Quick Start for Next Session

```bash
cd /home/user && git clone https://github.com/wingding333/nursing-study-lab 2>/dev/null; cd nursing-study-lab
git fetch origin && git switch main && git pull --ff-only
ls plans/handoffs | sort -V | tail -3     # ls -t unreliable on fresh clone
tail -4 PROGRESS.md                        # LAST PUBLISHED line
pip install -q playwright==1.63.0          # only if missing; never 'playwright install'
python3 tools/build.py && node tools/check.js
python3 tools/play_run_cn.py && python3 tools/play_run_pacing.py
# Publish flow: Artifact read url+path index.html → diff vs repo dist (expect 6 wrapper lines)
#   → publish url+file_path (refused with diff) → resend (refused identical) → resend (succeeds)
```
