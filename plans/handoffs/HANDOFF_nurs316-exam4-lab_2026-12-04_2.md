# NURS 316 Exam 4 Study Lab: Version 31 live, seq-10 action list closed out, ih-bili-q1 reworded (unpublished), remaining work is optional polish before the 12/8 exam

**Date:** 2026-12-04
**Status:** IN PROGRESS (lab feature-complete for the exam; polish + Studio continue)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 Study Lab + reusable lab generator (Studio)
**Chain:** `standalone-82f222b3` seq `11`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-04.md`
**Prior chain:** `..._2026-12-02.md` > `..._2026-12-02_2.md` > `..._2026-12-02_3.md` > `..._2026-12-02_4.md` > `..._2026-12-02_5.md` > `..._2026-12-03.md` > `..._2026-12-03_2.md` > `..._2026-12-03_3.md` > `..._2026-12-03_4.md` > `..._2026-12-04.md` > this

---

## Since Last Handoff

Parent (seq 10) was written while three agents (GAME-ART, SECURITY-2, STUDIO-HA) were stopped mid-work, with an
uncommitted tree. Its "Where We're Going" list was 7 steps. Between seq 10 and this session (12/4 ~05:58 to 07:22 UTC)
another session finished nearly all of it. Verified from `git log` and `PROGRESS.md`:

| Seq-10 step | Status now | Evidence |
|---|---|---|
| 1. Make the tree safe (triage stopped-agent work) | DONE | Tree clean; SECURITY-2 landed as `a996a4f` (server token auth, origin allowlist, answer-free payloads, server grading, rate limits, tests) |
| 2. Game art vs Lia's references | DONE (v6), still short of commercial | `b4e3b80` v6 art, `c8b4cd3` gate/HUD fixes, `5c18fdf` dist; `plans/specs/run_critique.md` lists gaps |
| 3. Publish Version 31 | DONE | `LAST PUBLISHED: 1796368909-9b25` (Version 31, 12/4 07:21 UTC, source `5c18fdf`). Lia: "publish without checking with me" |
| 4. Reword `ih-bili-q1` | DONE this session | `bebbd6c` |
| 5. Studio next slices | DONE (large) | `2edf8ce` Ed25519 envelope, `269995c` AES-GCM, `19f922e` audit chain, `b4fca81` llama.cpp adapter, `8913f39` parser/import/generation, `01c78d3` passkeys/roles, `150e08b` exams/grading, `f8efd5d` HTTP API, `e85ccad` browser UI |
| 6. Report audit-tool scan to Lia | NOT CONFIRMED sent | Included in this run's push notification |
| 7. Backlog leftovers | Mostly done | backlog items 1-12 all landed (item 12 home tiles live in V31) |

## This Session (scheduled, unattended, 12/4 ~09:00 UTC)

Trigger prompt: "RESUME ALL PROJECT TASKS." No human present.

1. Session start per CLAUDE.md: read seq-10 handoff, PROGRESS.md tail, ran `python3 tools/build.py` (2255132 bytes),
   `node tools/check.js` (NGN cases 47, 0 dup ids, 0 near-dup, 0 svg lint), `node tools/check_repeats.js` (0/0).
2. Found seq 10 stale (see table). Working tree clean; local branch `lbc/great-hawking-xr28dj` == `origin/main` (`1ebf4cd`).
3. **Reworded `ih-bili-q1`** (`build/mod_interact_data.js`, hotspot set `ih-bili`, second question, zone `cbd`):
   - Old stem tested "jaundice, dark urine, clay stools" — same tested fact as `sim-b18-c2`
     ("Recognizing obstructive signs (jaundice, dark urine, clay stools) when PCS is caused by a retained stone"), fx Jaccard 0.44.
   - New stem: rising direct (conjugated) bilirubin + alkaline phosphatase, ERCP planned, stone in the shared duct below
     the cystic-duct junction → common bile duct.
   - New fx: `locating a stone below the cystic duct junction from cholestatic labs (direct bilirubin, ALP)`.
   - Avoided ERCP in fx because `ng_ch51a.js:143` already has `ERCP anticipated to find a retained stone`.
   - Blueprint focus unchanged (Ch 51 biliary anatomy → clinical picture).
4. Verified: build 2255245 bytes; check.js clean; check_repeats 0/0.
5. Python Playwright is NOT installed in this container (`ModuleNotFoundError: playwright`), so `tools/play*.py` cannot run.
   Node Playwright works. Wrote a smoke script (scratchpad `smoke.js`, not in repo): loads `dist/index.html` at
   1512x860 light and 390x844 dark with `n316e4:intrOn=false`, visits `#interact #home #qb #ngn #mock #burnsim #sim #run`.
   Result: `pageerror` list empty at both sizes.
6. Committed `bebbd6c`. Pushed to `origin main` and `origin lbc/great-hawking-xr28dj`.
7. **Did NOT publish.** Reason: unattended; the live page is ~2.25 MB so the artifact read-gate requires a force publish,
   and `force` is only allowed when Lia explicitly says to discard the live version. The change is one reworded item,
   low value vs risk. Next attended session (or Lia) can publish `dist/index.html` from `main`.

## Where We Are

- **LIVE:** Version 31, `1796368909-9b25`, built from `5c18fdf`. Contains Code Run v6, whole-lab game bank, round 2
  (interactive modes, burn Learn mode, Sim levels, home glass tiles, copy guard), break experience, settings, glossary + search.
- **main:** `bebbd6c` (+ this handoff commit). Only difference vs live: `ih-bili-q1` reword.
- **Exam:** NURS 316 Exam 4 on **2026-12-08** (4 days).
- **Content integrity:** QB 141, SW 94, PM 36, TR 94, MK 50, NGN items 282 (47 cases), XQ 380. All checks 0.
- **Code Run v6 gaps** (from `plans/specs/run_critique.md`): primitive non-skinned characters; one nurse body/skin tone;
  hallway is one repeating 24 m module; flat hallway lighting; box city buildings; gate signs crowd the hero pre-pass;
  missing: coin trail, Hint Beacon, Shield, named speeds (0.5x/1x/1.5x), custom question import, volume slider, fullscreen;
  DRILLS / interactive items / phone-call interruptions not in game bank; real-GPU fps unmeasured. Reference images were
  never viewed (proxy 403 on `references.tsv` URLs).
- **Studio:** all slices of `plans/specs/studio-high-assurance/BUILD.md` through browser UI exist. Release gates G01-G14
  remain NOT ASSESSED (correct: no independent evidence). Synthetic data only.
- **Server (`server/`):** token auth, origin allowlist, answer-free payloads, server grading, rate limits, tests (`a996a4f`).

## What We Tried (this session)

- `tools/playinteract.py` → failed to start (no Python Playwright). Did not `pip install playwright` because the
  environment rule says do not install another Playwright (it would not find `/opt/pw-browsers`). Used Node instead.
- Considered launching background agents per CLAUDE.md "launch as many agents as possible". Declined this run: the only
  open streams are Code Run visual polish (visual redesign → Lia's screenshot OK rule) and Studio (no exam value before
  12/8). Unattended agents would produce unpublishable work. Recorded here so the next attended session can decide.

## Key Decisions

- **No unattended force-publish.** Force discards the live version; only Lia can authorize it per publish.
- **Push to both `main` and the harness dev branch.** CLAUDE.md requires `origin main` after each handoff; the harness
  assigns `lbc/great-hawking-xr28dj`. Both are fast-forwards of the same history.
- **fx wording avoids neighbors.** New fx tags must not reuse the distinctive noun of an existing fx (here ERCP).

## Evidence & Data

```
build: 2255132 -> 2255245 bytes (dist/index.html)
check.js: NGN-items 282, XQ 380, NGN cases 47 [], cross-pool dup ids 0, near-dup pairs 0, svg attr-slash lint 0
check_repeats.js: PM collisions 0 | other collisions 0 | QB=141 SW=94 PM=36 TR=94 MK=50 NGN=282 XQ=380
node smoke: 1512x860 errors [] ; 390x844 errors []
```

## User Feedback (carried, binding)

- Code Run rules: 5 hearts, hearts lost ONLY on wrong answers, obstacles −50 points.
- Lia on V31: "publish without checking with me" (applied to that publish; do not generalize to force-publishing).
- Hard rules in CLAUDE.md unchanged (KEEP LIST, blueprint focus, uniqueness + fx tags, neutral tone, ADHD audience).

## Where We're Going

1. **Publish `main`** (ih-bili-q1 reword) in an attended session: commit is already pushed; publish `dist/index.html`
   to slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`; record `LAST PUBLISHED:` in PROGRESS.md. Low priority — one item.
2. **Ask Lia** what matters most in the last 4 days before 12/8: (a) more exam content/practice volume on weak topics,
   (b) Code Run polish from `run_critique.md`, (c) Studio. Recommendation: (a) — the exam is the deadline; game and Studio are not.
3. If (b): give the game agent `plans/specs/code-run-3d-guide.md` + `plans/specs/code-blue-rush/AI_BRIEF.md`; Lia must
   attach the reference images directly (proxy blocks their URLs). Measure fps on real hardware (Lia's laptop/phone).
4. Install-free test path: port `tools/play*.py` checks to Node Playwright, or document `pip install playwright` only
   where `/opt/pw-browsers` matches. Current container cannot run the Python suite.
5. ADR-6 (move pools out of index.html into supporting files) still undecided; it would make every publish cheap.

## Risks & Blockers

- Read-gate: every publish of the ~2.25 MB page needs force or a fresh 1M-context session.
- Python regression suite unavailable in this container image.
- Game art quality judged without the actual reference images.
