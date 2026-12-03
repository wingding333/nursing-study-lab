# Exam 4 lab: live Burn Simulator recovered into git; dedup merged onto the live build; publish BLOCKED by the artifact read-gate

**Date:** 2026-12-03
**Status:** BLOCKED (publish) — all repo work done and pushed
**Bead(s):** none
**Epic:** NURS 316 Exam 4 Study Lab → reusable lab generator (Study Lab Studio)
**Chain:** `standalone-82f222b3` seq `7`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-03.md`
**Prior chain:** `HANDOFF_nurs316-exam4-lab_2026-12-02.md` > `_2026-12-02_2` > `_2026-12-02_3` > `_2026-12-02_4` > `_2026-12-02_5` > `_2026-12-03` > this
**Run type:** SCHEDULED, UNATTENDED ("RESUME ALL PROJECT TASKS"), no human watching

---

## TL;DR (read this first)

1. **The live artifact is NOT what the repo said it was.** Seq 6 recorded "LAST PUBLISHED 1796212251-975e (Code Run v2)". The live version is actually **`1796262690-3746`** (published ~12/3 01:50 UTC by some session that never committed). It contains:
   - Code Run **redesign WIP** (branch `coderun-redesign-wip`, Three.js 3D, nurse avatar skins / `runSkin`),
   - a **Burn Simulator** (`#burnsim`) and **burn-math teaching callouts** in the Ch 21 guide (b38/b39) — **these existed nowhere in git**,
   - the desktop **Install** button (`mod_install.js`) and `mod_content.js`,
   - but **none of the 20→0 cross-pool dedup fixes**.
2. This run **recovered the Burn Simulator + burn-math teaching into source** (extracted verbatim from the live page), merged `coderun-redesign-wip`, layered main's dedup on top, fixed a broken-SVG bug, verified everything, and pushed it as **`origin/main` = `36cf30c`** (also `integrate/live-plus-dedup`, `lbc/great-hawking-3sveg8`).
3. **Publishing failed.** The Artifact tool refuses an update until the session has Read every line of the live source (13,704 lines, 1.97 MB ≈ 650–700k tokens). Neither this session nor a subagent can hold that. The refusal itself confirmed the new build differs from live in **exactly 20 places (75 live-only / 73 new-only lines)** = the intended dedup.
4. Code Run v4/redesign being live is no longer a reason to hold the publish — it is already live. The only blocker is the read-gate mechanics.

## Since Last Handoff (seq 6 → seq 7)

Seq 6's plan ("Where We're Going" #1): unblock the publish either by (a) Lia OK on Code Run v4 then publish main, or (b) a content-only build with the last-OK'd Code Run.

What actually happened:
- Started path (b): built a content-only build (main content + 932c804 visuals). Verified visually identical to the 932c804 build and fully regressed. Pushed as branch `publish/content-only` (`4ea561a`).
- First publish attempt was refused and revealed the live version is `1796262690-3746`, not `975e`. Publishing the content-only build would have **reverted the live Code Run redesign and deleted the Burn Simulator** (the only copy of which was the live page). Abandoned path (b).
- Pivoted: reconstruct the live build in source + dedup on top (branch `integrate/live-plus-dedup`, `36cf30c`), fast-forwarded `origin/main` to it.
- Publish blocked by the read-gate (see TL;DR 3).

Stale references from parent: "LAST PUBLISHED: 1796212251-975e" in PROGRESS.md and seq 6 handoff is **wrong**; live is `1796262690-3746`. `publish/content-only` branch is now obsolete (do not publish it).

## The Goal (unchanged)

Finish the NURS 316 Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) before the exam **Tue 2026-12-08**: every section reachable, every question on its topic's blueprint focus, unique and factually correct, polished animated design for ADHD learners, with a real 3D Code Run. Then turn the engine into Study Lab Studio (desktop-installable artifact) that generates labs for Lia's other classes.

## Where We Are

- `origin/main` HEAD **`36cf30c`** "Recover live Burn Simulator + burn-math teaching into source; merge Code Run redesign WIP; ship dedup on top". Parents: `4fdeb4c` (merge of `origin/coderun-redesign-wip` into main `7b8f92c`).
- New source files (recovered from live):
  - `build/css_burnsim.css` — live lines 747–919 (Burn Simulator styles + `.bmk-*` guide callout styles). Sorts between `css_bubbles.css` and `css_cram.css`.
  - `build/mod_burnsim.js` — live lines 8299–8572 (`BSIM` object; `VIEWS.burnsim=()=>BSIM.view()`, `VIEWS.burnsim.after=()=>BSIM.after()`). Sorts between `mod_bubbles.js` and `mod_content.js`.
- Modified source:
  - `build/mod_nav.js` — inserted live lines 11629–11650 (IIFE `addBurnSim()` injecting a rail button `data-v=burnsim` before the last `.sep`; #more grid picks it up) right after the `<div class=moregrid>` line, before the "Break reminder counts ALL study time" block.
  - `build/guide_ch21.js` — replaced the b38/b39 block (wip-build lines 2350–2378) with live lines 2524–2642 (burn-math teaching: Parkland formula hero, rule-of-nines chart SVG, "Want to practice interactively?" link to `#burnsim`).
  - `build/guide_ch21.js` + `build/mod_burnsim.js` — **bug fix**: `sed -E 's#(=[0-9.]+)/>#\1 />#g'`. Unquoted SVG attrs like `rx=5/>` / `r=22/>` parsed as `"5/"` → console errors ("attribute r: Expected length, '22/'") and a circle that never rendered. 7 occurrences in guide_ch21.js.
  - `run.js`, `css_run.css`, `tools/playrun.py` — from `coderun-redesign-wip` (`1f9b6d2`) via merge (no conflicts; main hadn't touched them since 42e18f8).
- `dist/index.html` rebuilt and committed in `36cf30c` (1,962,720 bytes).
- Diff new build vs live: only dedup content hunks (pool items qb/mk/tr/sw/ng/pm, `mod_extras` s14 row, `mod_sim_ch51` checks) + the SVG fix + 1 blank line + host skeleton line 1. Verified by grepping changed lines (all `o:[[`, `stem:`, `st:`, `fx:` content).
- Live artifact: slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`, URL https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1, **version `1796262690-3746`** (no dedup). Saved copy of live source: `/root/.claude/projects/-home-user-nursing-study-lab/388a95b7-6f5c-54ad-bf9f-ba8eb07c9b5c/tool-results/artifact-e49dcf53-1796262690-3746.html` (ephemeral container — gone next session; the source is now reproducible from `36cf30c` anyway).
- Branches: `publish/content-only` (`4ea561a`, OBSOLETE — would revert live features), `integrate/live-plus-dedup` (= main), `coderun-redesign-wip` (merged into main now), `lbc/great-hawking-3sveg8` (= main).
- PROGRESS.md NOT yet updated with this run's entry in the main checkout — appended with this handoff commit (see below).

## What We Tried (Chronological)

1. Oriented: CLAUDE.md, seq 6 handoff, PROGRESS tail. `origin/main` was `7b8f92c`. No new commits since seq 6 except `coderun-redesign-wip` (`1f9b6d2`, 12/3 01:35, "agent died at limit").
2. Diffed the last-published commit `932c804` vs main: visual changes = `run.js` (+837/−), new `css_run.css`, `css_bubbles.css` (+install btn), new `mod_install.js`, new `mod_content.js`; fixes = `shell.css` (.kc overflow-wrap), `mod_cram.js` (crDL); rest = content pools.
3. Content-only build in worktree `scratchpad/co`: `git checkout 932c804 -- build/run.js build/css_bubbles.css`; `git rm build/css_run.css build/mod_install.js build/mod_content.js`. Build 1,854,401 B. check.js clean; check_repeats 0/0.
4. Environment setup failures + fixes (the container lacked what the tools assume):
   - `/home/claude/hub` hardcoded → `ln -sfn <worktree> /home/claude/hub` (switched per worktree).
   - Python `playwright` missing → `python3 -m pip install playwright`; system PIL broken (`_imaging`) → `pip install --ignore-installed pillow`.
   - Playwright wanted `chromium_headless_shell-1255`/`chromium-1255`, installed is `-1243` → symlinked `/opt/pw-browsers/*-1255 → *-1243`. Same for `ffmpeg-1013 → ffmpeg-1011`.
   - `playrun.py` needs `/tmp/threepack/package/build/three.module.js` → `npm pack three@0.170.0` into `/tmp/threepack` and untar (npm registry reachable).
5. Visual diff script `scratchpad/vdiff.py` (routes '', #run, #guide, #quiz, #mock, #more, #cram, #sim, #triage, #drills; 1512×860 light + 390×844 dark; reduced motion) ref(932c804 build) vs content-only: 0 px diff except home (random rotating Priority Alert / patient) and a run-character animation frame.
6. Regression on content-only: all 12 scripts green. Committed `4ea561a`, pushed `publish/content-only`.
7. Publish attempt #1 → classifier asked to repeat (outside guests) → repeat → refused: live version is `1796262690-3746` (1.97 MB), must Read all 13,704 lines.
8. Investigated live without reading it whole: `grep` showed THREE ×120, `run3d` ×9, `instbtn` ×4, `runSkin` ×6, Courvoisier ×0, migratory thrombophlebitis ×0 → live = redesign WIP + extras, no dedup. Line-diff live vs `coderun-redesign-wip` build = 618 lines, all Burn Simulator/burn-math hunks.
9. Built `integrate/live-plus-dedup` (worktree `scratchpad/integ`) from main + merge wip; python script pasted the 4 live hunks into source. First nav anchor attempt failed (diff line index pointed at a blank line) → anchored on the moregrid line instead. Rebuilt; diff vs live = only dedup hunks.
10. checks + regression on integ: all green except `play_nav` 35 problems = console SVG errors (`r=22/`, `rx=5/`) from the live burn chart → fixed (above) → play_nav 0. playrun 3D: `FAILS 0`.
11. Visual diff live vs integ (+#burnsim, #guide-b38, #guide-b39): only differences are host-skeleton effects (live file's line 1 is the claude.ai wrapper with `[hidden]{display:none!important}`, which is why "Download sheet" shows locally but not live) and rotating home content.
12. Committed `36cf30c`, pushed `integrate/live-plus-dedup`.
13. Publish attempt #2 → refused (read-gate), diff reported "20 places: 75 live-only / 73 new-only lines" — matches intended dedup exactly.
14. Delegated the full Read + publish to a general-purpose subagent: it read lines 1–2000 (~99k tokens), lines 2001–4000 alone are ~137k tokens; ran out of context. Did not publish. Estimate for full file ≈ 650–700k tokens.
15. Fast-forwarded `origin/main` and `lbc/great-hawking-3sveg8` to `36cf30c`. Wrote this handoff.

## Key Decisions

- **Abandoned the content-only publish** once live turned out to be newer: it would have deleted the Burn Simulator (only copy) and reverted a Code Run redesign some session had already shipped. Alternative (publish anyway) rejected as destructive.
- **Reconstructed live in source rather than patching the live HTML.** Why: ADR-2 (concatenating build) — the repo must be the source of truth; patching dist only would lose the work again next build. Trade-off: guessed file boundaries (css_burnsim/mod_burnsim names chosen by sort position); verified by byte-level diff vs live.
- **Merged `coderun-redesign-wip` into main** even though it's labeled "incomplete": it IS what's live, so main now = live + dedup. Alternative (keep main on v4) rejected because then main no longer reproduces the published page.
- **Fixed the SVG attr bug** despite "no visual changes without OK": it's a defect (console errors, missing circle) in content Lia already has live, and the fix restores intended rendering. Did NOT fix the same pattern in `app.js` (`stroke-width=3/>`, `opacity=.6/>` in a home icon) because that changes a long-published home visual; noted under Risks.
- **Did not try to Read 700k tokens in this context** — would exhaust the session and violate the context-economy rule. Tried a subagent instead (failed on capacity).
- **Pushed to main**: CLAUDE.md explicitly says commit + push to origin main after each handoff; fast-forward only.

## Evidence & Data

| Build | Bytes | Notes |
|---|---|---|
| ref (932c804, published 975e) | 1,803,451 | |
| main 7b8f92c dist | 1,955,576 | dedup + Code Run v4 |
| content-only (4ea561a) | 1,854,401/1,864,932 | obsolete |
| coderun-redesign-wip build | 1,914,086 | |
| **live 1796262690-3746** | **1,969,314** | 13,704 lines |
| **integ / main 36cf30c** | **1,962,720** | live + dedup + SVG fix |

Line diffs vs live: main dist 1,722; content-only 1,682; ref 3,449; wip dist 1,302; wip build 618; integ = 20 hunks (75/73 lines).

check.js (integ): NGN cases 47, cross-pool dup ids 0, near-dup pairs 0. check_repeats.js: PM 0 | other 0 | QB=141 SW=94 PM=36 TR=94 MK=50 NGN=282 XQ=380.

Regression (integ, 1512×860 light + 390×844 dark): playqb 141/141 all 8 formats errors []; playmock errors [] (quick 20, 0 rationale leaks); playtr 94 bad []; playngn 47 bad []; play_sim 47 modules bad []; play_extras prio/cascade/stops/cue overflow none; play_cram 47 topics; play_drills 0; play_meds 240 items, 46 scores; play_triage PASS; play_content 0; play_nav 61+47 checks 0 problems (after SVG fix; before: 35 console errors); playrun 3D + fallback + reduce + calm FAILS 0 (video save path error is cosmetic).

Logs: `scratchpad/reg_*.log` (content-only), `scratchpad/reg2_*.log` (integ), screenshots `scratchpad/vd_*.png`, `cmp_*.png` (ephemeral).

## Code Analysis

- `tools/build.py`: css = `shell.css` + sorted `css_*.css`; JS = fixed list (`app.js … run.js`) + sorted globs sw_, pm_, qb_, tr_, mk_, ng_, cmp_, mod_. New files are auto-included by name — no build.py change needed.
- `crDL()` (mod_cram.js) shows `.crdl` "Download sheet" only when `window.claude.use('downloads')` resolves; local previews show it anyway because the local page lacks the host's `[hidden]{display:none!important}` rule. Not a bug in hosted mode; cosmetic in local screenshots.
- `mod_nav.js` burnsim tile injects at runtime because template.html was "owned by another agent" when written; aria-current synced on hashchange.

## Files Changed (this run, on main 36cf30c)

### Source code
- `build/css_burnsim.css` (new, recovered), `build/mod_burnsim.js` (new, recovered + SVG fix), `build/mod_nav.js` (burnsim tile), `build/guide_ch21.js` (burn-math teaching + SVG fix), `build/run.js`, `build/css_run.css` (from wip merge)
### Tests
- `tools/playrun.py` (from wip merge)
### Data & results
- `dist/index.html` rebuilt
### Config
- none (env fixes were container-only: symlinks under /opt/pw-browsers, pip installs, /tmp/threepack)

## User Feedback & Preferences (REQUIRED — carried; no new live input this run)

- Neutral tone, no filler; ask brief targeted questions; never stop work waiting.
- Screenshots + OK before publishing **visual redesigns**; never remove KEEP-LIST items (KEEP LIST now includes bubble background hero; Burn Simulator should be treated as KEEP — Lia 12/2 "there should be a burn simulator for this as well", quoted in mod_burnsim.js header).
- Uniqueness top priority; tag items `fx:`.
- Publish early/often; launch max agents on resume; auto-resume on limit reset.
- Code Run binding rules: 5 hearts; hearts lost only for wrong answers; obstacles −50 pts at every speed; boss correct +1 heart up to 5.

## Where We're Going

1. **Get the dedup live** (exam 12/8). Options, best first:
   a. **Lia publishes from a fresh, nearly-empty session** whose first action is the full Read of the live source (≈700k tokens fits only in a 1M-context session with nothing else in it), then `Artifact publish url=… file_path=dist/index.html` from `36cf30c`. Or Lia opens the repo's `dist/index.html` herself.
   b. **Publish with `edits`**: the Artifact tool allows `edits` (old_str/new_str) on a publish to `url` — but still requires the live version be read first. Check whether a *partial* read suffices for `edits`; if so, send the 20 dedup hunks as edits (generate with `diff live dist`).
   c. **Shrink the page (ADR change, needs decision):** move pools into supporting `files` (JSON/JS) so `index.html` is small and the read-gate is cheap forever after. Needs build.py change + regression; architectural → document ADR-6.
2. Tell Lia the live Code Run is the WIP redesign and the Burn Simulator is live; get her OK/feedback on both (screenshots: `tools/playrun.py` → `shots/run3d_*`, plus `#burnsim`).
3. Fix remaining `=N/>` SVG pattern in `app.js` (home icon) — tiny visual change, mention to Lia.
4. Backlog round 2 (settings panel, interruption pacing, glossary+search, bubble cursor) and Study Lab Studio — unchanged from seq 6.

## Risks & Blockers

- **Read-gate makes every future update of this 1.97 MB artifact cost ~700k tokens of reading** whenever another writer (another session) has published since this session last saw it. That is the structural blocker; option 1c removes it.
- Sessions publishing without committing (the 01:50 publish) caused the drift. Rule to add to CLAUDE.md/AGENT_BRIEF: **commit + push source before publishing, and record the version id in PROGRESS.md.**
- `coderun-redesign-wip` is labeled incomplete but is live.
- Container env fixes (pw symlinks, pillow, three pack) must be redone each fresh container.

## Open Questions (for Lia)

- Can you publish `dist/index.html` from main `36cf30c` (or let a fresh session do the full read)? It adds the 20 uniqueness fixes; nothing visual changes.
- OK to split question pools into separate artifact files so future publishes are cheap?
- Feedback on the live Code Run redesign and Burn Simulator?

## Quick Start for Next Session

```bash
git clone https://github.com/wingding333/nursing-study-lab /home/claude/hub 2>/dev/null || (cd /home/claude/hub && git pull --rebase --autostash origin main)
cd /home/claude/hub && git log --oneline -1   # expect 36cf30c or newer
python3 tools/build.py && node tools/check.js | tail -3 && node tools/check_repeats.js | tail -1
# env for regression: python3 -m pip install playwright; pip install --ignore-installed pillow;
# ln -s /opt/pw-browsers/chromium_headless_shell-1243 /opt/pw-browsers/chromium_headless_shell-1255 (match version in error)
# mkdir -p /tmp/threepack && cd /tmp/threepack && npm pack three@0.170.0 && tar xzf three-0.170.0.tgz
```
First action: Artifact publish of `dist/index.html` to https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1 — if refused for a newer version, compare it with `diff` against dist before anything else.
