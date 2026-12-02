# NURS 316 Exam 4 Lab — scheduled resume: uniqueness NEAR 22→0, full regression green, NOT published

**Date:** 2026-12-02
**Status:** IN PROGRESS
**Bead(s):** none
**Epic:** NURS 316 Med-Surg II Exam 4 Study Lab (exam Tue 2026-12-08) → reusable lab generator
**Chain:** `standalone-82f222b3` seq `5`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-02_4.md`
**Prior chain:** `HANDOFF_nurs316-exam4-lab_2026-12-02.md` > `HANDOFF_nurs316-exam4-lab_2026-12-02_2.md` > `HANDOFF_nurs316-exam4-lab_2026-12-02_4.md` > this

Mining pass: Quick (~95K tokens, ~50 tool calls, one unattended scheduled run). No live user input in this run.

> **SUPERSEDED — read before using this file.** While this run worked, the seq-5 background agents' commits landed on `origin/main` (60ae22f, eeb18d2, 8994bec, e62917c, f26892e, b04bfbb, 4712f84, b55e21d): 150 item rewrites, fx tags (remaining untagged on main: QB 39, PM 22, MK 10), Code Run v3, play_nav.py, the same playhome/play_drills test fixes. Main also has `near-dup pairs 0`. This branch (`lbc/gallant-bardeen-z4bkfp`) conflicts with main on the same item files and should NOT be merged. Worth porting by hand only: `tools/build.py` script-relative paths. Next session: work from `origin/main` and its PROGRESS.md tail; open items there = Code Run v3 screenshot OK + Normal-mode obstacle decision, publish (LAST PUBLISHED still 1796212251-975e), finish fx tags.

---

## Related Handoffs

- `HANDOFF_nurs316-exam4-lab_2026-12-02_3.md` — parallel chat (Code Run 3D guide, usage-limit + questions rules). Separate work stream, still relevant for Code Run.
- There is NO handoff file for the chat after seq 4 (called "seq 5 / 5b" in PROGRESS.md). Its record is only in PROGRESS.md (last ~8 lines before this run's line) and commits `bdf9482`, `91da540`, `932c804`. That chat: removed tubes, built WebGL LED bubble-field hero (`build/mod_bubbles.js`, `build/css_bubbles.css`, `plans/specs/hero-bubbles.md`, ADR-5), got Lia's OK ("Good continue"), PUBLISHED everything as version `1796212251-975e`, then launched 5 background agents.

## Since Last Handoff

| Seq 4 "Where We're Going" step | Result (seq 5 chat + this run) |
|---|---|
| 1. Clone/read docs | Done this run (repo already cloned at `/home/user/nursing-study-lab`, branch `lbc/gallant-bardeen-z4bkfp`). |
| 2. Ask Lia to allow scheduled tasks | Apparently resolved: this run was started by a scheduled task ("RESUME WORK ON TASKS"). |
| 3. Hero WebGL tubes | Superseded in seq 5 chat: tubes dropped per Lia; WebGL bubble-field hero built, OK'd, published. |
| 4. Publish decision | Done in seq 5 chat: Lia said "everything" → published `1796212251-975e` (hero + all 19 sections + Code Run v2). |
| 5. Verify scored burn math | Done this run: play_drills 120 scored + 75 unscored, 0 problems, both sizes. |
| 6. NEAR 22 → 0 | Done this run: `near-dup pairs 0`. |
| 7. Code Run 3 playable options | Not done. Seq-5 "Code Run improvements" agent left no commits. |
| 8. fx-tag audit / resource passes / generator | Not done. fx counts measured (see Evidence). |

- The 5 background agents launched at the end of the seq-5 chat (uniqueness Ch50/Ch51/Ch21, Code Run, regression+play_nav) left NO commits on origin/main (HEAD stayed `932c804`). Their work is lost (old container). This run redid the uniqueness and regression parts by hand. Code Run and `play_nav.py` were not redone.

## Reference Documents

- `CLAUDE.md` — session protocol, hard rules, ADR-1..4 (ADR-5 hero bubbles in spec)
- `PROGRESS.md` — master log + KEEP LIST (last line = this run)
- `AGENT_BRIEF.md` — sub-agent rules, question schema, uniqueness/blueprint rules
- `plans/specs/code-run-3d-guide.md`, `plans/specs/hero-bubbles.md`
- `.claude/skills/handoff/` — this procedure

## The Goal

Finish the Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) before the 2026-12-08 exam: every section reachable, every question on blueprint focus and unique across all pools (QB, SW, PM, TR, MK, NGN, XQ, drills, sim), animated high-quality design for ADHD learners. Then Code Run (3 playable options for Lia to choose), then the reusable lab generator.

## Where We Are

- Branch `lbc/gallant-bardeen-z4bkfp` (harness-designated), pushed. Commits this run: `0ec08e8` (content + build.py), `7a584c4` (tests + PROGRESS), plus this handoff commit. NOT yet merged to `origin/main` at time of writing (see Key Decisions / close step).
- origin/main HEAD when run started: `932c804` (PROGRESS: published 1796212251-975e; 5 agents launched).
- Live artifact: slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`, URL https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1, version `1796212251-975e`, contract 0.2.100, capabilities `{downloads:{}}`. Size 1,803,815 bytes (wrapper + dist).
- Verified via bash: live page contains `git show 932c804:dist/index.html` byte-for-byte (offset 349, after the host wrapper). So live = last committed dist; publishing now would ship only this run's content fixes.
- NOT PUBLISHED this run. Reason: Artifact tool refuses a publish unless the live version was Read in full (12,580 lines, ~1.8 MB ≈ 500K tokens) — too expensive for an unattended run. Next interactive session should publish (attempt publish; on refusal it hands back live version — merge = just republish dist since live == old dist).
- `tools/build.py`: paths now relative to the script (`pathlib.Path(__file__).resolve().parent.parent/'build'` and `.../'dist'/'index.html'`). Was hardcoded `/home/claude/hub`.
- All other `tools/play*.py` still hardcode `file:///home/claude/hub/dist/index.html`. Workaround used: `mkdir -p /home/claude && ln -sfn /home/user/nursing-study-lab /home/claude/hub`.
- Python Playwright was missing; installed with `python3 -m pip install playwright==1.63.0` (matches node playwright 1.63.0; `/usr/local/bin/python3` is 3.13, `pip` points to 3.11 — use `python3 -m pip`). Chromium launches with no options. Some scripts use `executable_path='/usr/bin/google-chrome'` and still worked.
- `node tools/check.js`: 47 topics, QB 141 (3 per topic), SW 94, PM 36, TR 94, MK 50, NGN items 282 (47 cases × 6), XQ 380, cross-pool dup ids 0, `near-dup pairs 0`, no bad tp / giveaway / MISSING lines.
- dist/index.html size: 1,794,510 bytes (was 1,793,504 before this run's edits).
- Full Playwright regression green at 1512/1280 light and 390 dark (table in Evidence).
- fx tags (tested-fact tags required by CLAUDE.md uniqueness rule) still missing on 393 items: QB 139/141, PM 36/36, MK 50/50, NGN 168/282. SW, TR, XQ fully tagged. No duplicate fx strings among tagged items.
- Code Run: still v2 2D (`build/run.js`); playrun.py passes (hall/body/city themes, 0 errors). 3-option prototype work not started.
- Hero: LED bubble field (`build/mod_bubbles.js`) — unchanged this run.

## What We Tried (Chronological)

1. Read CLAUDE.md, seq 4 handoff, PROGRESS tail. Found no seq 5 handoff; PROGRESS showed publish `1796212251-975e` and 5 agents launched. `git fetch origin main`: no commits after `932c804` → agents' output lost.
2. `python3 tools/build.py` failed: `FileNotFoundError /home/claude/hub/build/template.html`. Fixed build.py to script-relative paths; symlinked `/home/claude/hub` for the play scripts. dist rebuilt identical (git showed no dist change).
3. Dumped NEAR-pair stems with a node helper. Gotcha: requiring `/tmp/hubjs.js` needs check.js lines 4–5 (global document/window/localStorage stubs) prepended, and `process.exit(0)` at the end — otherwise timers keep node alive forever (first attempt hung 2+ min and was killed). Helpers: `/tmp/claude-0/hdr.js` (stubs), `near2.js`, `show2.js`, `opts2.js`, `tp2.js` (topic dump), `fx2.js` (fx counts), `o4.js` (PM/MK options).
4. Classified the 22 pairs: most were generic-stem collisions (NGN item stems like "Which actions are appropriate? Select all that apply." have few words, so Jaccard on words >3 chars spikes). Three were REAL scenario/fact duplicates:
   - qb50-28 vs ng-b10-i1: both day-9 post-liver-transplant highlight "findings of acute rejection" (fever, HR, flank pain, ↓T-tube bile, more yellow sclera).
   - qb51-38 vs ng-b26 (i1/i2/i3): both NG maintenance after pancreatic surgery (HOB ≥30°, secure tube, suction settings, output).
   - qb51-15 vs ng-b18-i4: both PCS teaching with "report recurring pain, vomiting or diarrhea".
5. Rewrote qb50-28 (`build/qb_ch50b.js`): day 13, at-home phone call after 3 missed tacrolimus doses; highlight rejection cues (38.2 °C, pulse 110, yellow eyes, RUQ ache) vs expected drug effects (fine tremor = tacrolimus, rounder face = prednisone, healed incision, eating). fx tagged.
6. Rewrote qb51-38 (`build/qb_ch51b.js`): day 4, NG comfort/skin care SATA (inspect nares, oral care, retape keeping mark, anchor without tension; wrong: free ice chips, pull back 2 cm). fx tagged. Topic b26 already had 17+ items, so a new angle (comfort/skin) was the only uncovered fact.
7. ng-b18-i4 (`build/ng_ch51a.js`): option "Report recurring pain, vomiting or diarrhea" → "Keep a log of symptoms and the foods eaten before them" (correct). qb51-15 keeps the reporting fact.
8. Made 8 NGN stems case-specific via `/tmp/claude-0/restem.py` (case-anchored replace, because identical stems exist in the same file): ng-b15-i3, ng-b9-i3, ng-b1-i0, ng-b1-i3, ng-b18-i4, ng-b22-i3, ng-b26-i2, ng-b27-i3. Then corrected two to match case text: b22 tingling is "around mouth and in fingers" (not lips); b26 note says "marking moved 4 cm" (dropped "not draining" claim); b1-i0 note is "0800" (not "admission"). Result 22 → 7.
9. MK/PM stems reworded (mk51-12, mk51-15, mk50-10, mk50-05, mk50-03, pm50-12, mk21-11). Result 7 → 0. Two self-introduced clues caught and removed: pm50-12 temporary stem "Whose breathing problem makes them the priority?" (gave away answer) → reverted to "Which client should be seen first?"; mk50-03 temporary "familiar chronic stigmata" (hinted the 3 stigmata options are expected) → "are on the day assignment". Final 0 NEAR.
10. mk21-11 rewording verified against its steps: burn 0600, arrival 0900, 1,000 mL given, ans 700 mL/hr, first half due 1400 — stem now says "delivers the rest of the first-half volume by 1400".
11. Regression batch (15 scripts, background, ~25 min). 13 pass; 2 failed: play_drills (`waiting for locator("#bmshow")` timeout) and playhome (incoming-call dialog `.callov` intercepts clicks).
12. Diagnosed both as stale tests: (a) BM_SCORED default became true in seq 4, so unscored `#bmshow` button never renders; test now sets `BM_SCORED=false` before its unscored loop (it already sets true later for the scored loop). (b) playhome lacked the CLAUDE.md-required init `localStorage n316e4:intrOn=false`; added `add_init_script`. Reruns pass. play_drills needs >500 s (first rerun killed by `timeout 500`; second with 1500 s passed).
13. Tried to prep publish: `Artifact read` saved live HTML to `/root/.claude/projects/.../tool-results/artifact-e49dcf53-1796212251-975e.html`; compared to old dist (contained exactly). Did not publish (full-read requirement).

## Key Decisions

- Fixed REAL duplicates by changing the QB item's tested fact (keep the NGN case intact because a 6-item case is a coherent story; QB items are standalone and cheaper to rewrite). Rejected: deleting qb51-38 (would leave b26 with 2 QB items; check.js expects coverage and the bank is 3/topic).
- Fixed template collisions by making stems case-specific rather than raising the Jaccard threshold in check.js. Why: specific stems are also better NCLEX-style items; raising the threshold would hide future real duplicates. Rejected: editing check.js.
- Kept "Which client should the nurse see first?" wording in prioritization items (students expect standard NCLEX phrasing) and changed only the scenario sentence.
- Tests adapted to app (BM_SCORED=true is Lia's decision), not app to tests.
- Did not publish unattended (tool's full-read gate ≈ 500K tokens). Rejected: force publish (would discard nothing here but force is for explicit user discard only).
- Branch: work committed to `lbc/gallant-bardeen-z4bkfp` (harness instruction). CLAUDE.md says push handoffs to `origin main`; close step fast-forwards main from this branch if possible (main had no new commits).
- Did not spawn sub-agents (cost; work fit inline). fx-tagging (393 items) is a good candidate for 3 per-chapter agents next time.

## Evidence & Data

### NEAR pairs (check.js, Jaccard > 0.42 on words > 3 chars)

| Stage | Pairs |
|---|---|
| Start of run (= seq 4 end) | 22 |
| After qb50-28 + qb51-38 rewrite | 19 |
| After 8 NGN stems + ng-b18-i4 option | 7 |
| After MK/PM stems | 0 (1 transient: pm50-12↔mk50-03 0.42 after clue revert, fixed) |

### Regression (this run, after content edits)

| Script | Desktop | Phone 390 dark |
|---|---|---|
| playqb | 1280: 141 answered, 8 formats, errors [] | 141, errors [] |
| playngn | 47 cases, bad [] | 47, bad [] |
| playmock | errors [] | full 50 answered, 0 leaks; quick 20, 0 leaks |
| play_drills (fixed) | burnmath scored 120 + unscored 75, 0 errors; overflow [] | same |
| playhome (fixed) | (desk ran) | spun 3, SW+PM failures [], pm seen 7, overflow False |
| playfocus | xp 51, sprintEnd, rfEnd, break 4:59, overflow False | xp 45, same |
| play_extras | prio 20 (95%), cascade 12 (96%), stops 25 (96%), cue 6 (97%) | same |
| play_triage | 30 rounds, 11 misses, best 2565, PASS | best 2535, PASS |
| play_meds | 15 classes, 240 items, 46/46 set scores | same |
| play_cram | 47 topics, redo 11 played/6 cleared | same |
| play_sim | 47/47, kinds calc/order/pick/sort/vitals | 47/47 |
| play_sim2 | (33 modules) | 33/33, bad [] |
| playrun | hall/body ok | city over=True (game over in run; expected), overflow False, errors [] |
| playtr | 1280: 94 answered, bad [] | 94 |
| playintr | 14 answers, 3 calls | same |

- Drills per-deck lines: e.g. `phone sjs blur 27 left 0 learned True ... mastery 88`; `TOTAL PROBLEMS 0`.
- Raw outputs: `/tmp/claude-0/regress.txt`, `/tmp/claude-0/drills.txt` (ephemeral).

### Stem rewrites (before → after, first sentence / question)

| Id | Before | After |
|---|---|---|
| ng-b15-i3 | Which actions should the nurse include? | His bile duct is still blocked. Which actions address his jaundice, itching and vitamin K loss? |
| ng-b9-i3 | Which teaching points should the nurse include? | She will stay on tenofovir long term. Which teaching points protect her kidneys, bones and viral control? |
| ng-b1-i0 | Review today's 0800 nurses' note. | Review Mr. Achterberg's 0800 note on his fluid status and drinking history. |
| ng-b1-i3 | The nurse plans care for today. Which interventions…? | Day 1 plan: track his fluid gain, bleeding risk and alcohol withdrawal. Which interventions belong in it? |
| ng-b18-i4 | Which teaching should the nurse provide now? | Her PCS workup is underway. Which diet and symptom-tracking teaching fits now? |
| ng-b22-i3 | Which actions are appropriate? | Her calcium is low and her mouth and fingers tingle. Which actions are appropriate? |
| ng-b26-i2 | Which actions are appropriate? | The NG tube marking has moved 4 cm. Which actions are appropriate? |
| ng-b27-i3 | Which actions are appropriate now? | The POD 8 drain output looks like a leak with sepsis risk. Which actions are appropriate now? |
| mk51-12 | A nurse is reviewing four clients at an occupational health clinic. | An occupational health nurse screens four factory workers during annual physicals. Whose history carries the greatest pancreatic cancer risk? |
| mk51-15 | A nurse is caring for four clients after Whipple procedures. | Four clients on the surgical oncology unit are 2 to 6 days past Whipple procedures. |
| mk50-10 | A hepatology nurse is reviewing four new clients with cirrhosis. | Four people newly diagnosed with cirrhosis give their histories at intake. |
| mk50-05 | A nurse is reviewing Ms. Quill's day… For each finding… | Ms. Quill, 58, … Her daughter asks what today's events mean. For each event… |
| mk50-03 | A nurse receives report on four clients with ESLD. | Mr. Abbey, Ms. Biel, Mr. Cho and Ms. Dahl all have end-stage liver disease and are on the day assignment. |
| pm50-12 | The charge nurse receives report on four clients. | The charge nurse on a liver unit hears report on clients with ascites, cirrhosis, hepatitis A and fatty liver disease. (question unchanged) |
| mk21-11 | …arrives at 0900 having received 1,000 mL… remainder of the first 8 hours? | Paramedics gave 1,000 mL… reached the burn center at 0900. What hourly rate delivers the rest of the first-half volume by 1400? |

### fx-tag coverage

| Pool | Items | Untagged |
|---|---|---|
| QB | 141 | 139 (only qb50-28, qb51-38 tagged) |
| SW | 94 | 0 |
| PM | 36 | 36 |
| TR | 94 | 0 |
| MK | 50 | 50 |
| NGN items | 282 | 168 |
| XQ | 380 | 0 |

### Topic b10 (liver transplant rejection) inventory — saturation example

QB 3, SW 2, PM 1, TR 2, MK 1, NGN 6, med-immu 15 (b1–b5, h1–h5, g1–g5), sim 2, tri-05. Topic b26 (NG maintenance): QB 3, SW 2, PM 1, TR 2, MK 1, NGN 6, sim 2, tri-12. These narrow topics are where future duplicate risk concentrates.

### Commits

| Hash | Content |
|---|---|
| 932c804 | (seq 5 chat) PROGRESS: published 1796212251-975e; 5 agents launched |
| 0ec08e8 | Uniqueness NEAR 22→0; qb50-28/qb51-38 rewritten; NGN/MK/PM stems; build.py relative |
| 7a584c4 | play_drills/playhome test fixes; PROGRESS line |

### Artifact versions

| Version | What |
|---|---|
| 1796186833-d016 | downloads capability declared |
| 1796212251-975e | LIVE: bubble hero + all sections + Code Run v2 (= dist at 932c804) |

## Code Analysis

- check.js NEAR: `norm(stem)` strips tags, lowercases, keeps words length > 3; pairs compared only across different pools; threshold 0.42 (comment says .55, stale). NGN item ids are synthesized `caseId-i{k}`; NGN item stems are short, so case-specific nouns matter.
- check.js loads the bundle by writing `/tmp/hubjs.js` and requiring it with DOM stubs (lines 3–5). Any module that starts timers/rAF at load must guard (seq 4: mod_tubes rAF guard; mod_bubbles presumably same).
- hl item format: `p:[string, [text, 0|1, rationale], ...]`; mc/sata `o:[[text, 0|1, rationale],...]`, `st` strategy, `src` slide refs, optional `fx`.
- `BM_SCORED` is a top-level `var` in `build/mod_drills.js:290`; `body()` renders `#bmshow` only when false; scored mode renders `#bmcheck` + inputs.
- Incoming-call interruptions (`intr.js`) pop `.callov` modal; tests must set `n316e4:intrOn=false` via init script.
- Build order (ADR-2): template + shell.css + css_* + app/ui/qengine/... then sw_/pm_/qb_/tr_/mk_/ng_/cmp_/mod_ globs sorted.

## Files Changed

### Source (content)
- `build/qb_ch50b.js` — qb50-28 rewritten (home call, missed tacrolimus; fx tag).
- `build/qb_ch51b.js` — qb51-38 rewritten (NG comfort/skin care; fx tag).
- `build/ng_ch50a.js` — ng-b1-i0, ng-b1-i3 stems.
- `build/ng_ch50d.js` — ng-b9-i3 stem.
- `build/ng_ch51a.js` — ng-b15-i3, ng-b18-i4 stems; ng-b18-i4 option swap.
- `build/ng_ch51b.js` — ng-b22-i3, ng-b26-i2, ng-b27-i3 stems.
- `build/mk_ch50.js` — mk50-10, mk50-05, mk50-03 stems.
- `build/mk_ch51.js` — mk51-12, mk51-15 stems.
- `build/mk_ch21.js` — mk21-11 stem (rate to finish first half by 1400).
- `build/pm_all.js` — pm50-12 first sentence.
- `dist/index.html` — rebuilt.

### Tools / tests
- `tools/build.py` — script-relative paths.
- `tools/play_drills.py` — sets `BM_SCORED=false` before unscored loop.
- `tools/playhome.py` — init script `n316e4:intrOn=false`.

### Docs
- `PROGRESS.md` — one line for this run.
- this handoff.

## User Feedback & Preferences (REQUIRED — never omit)

No live user input this run (scheduled). Standing preferences from CLAUDE.md/PROGRESS that governed this run:
- Uniqueness: no item in any pool repeats another item's scenario or tested fact; tag items `fx:'tested fact'`.
- Blueprint focus: every item under a topic tests that topic's focus (rewrites kept within b10/b26 focus).
- Visual redesigns need before/after screenshots + OK before publish (none made this run; content-only changes).
- Don't stop to wait for confirmation; work another section.
- Neutral, direct tone; document decisions.
- Lia (seq 4): burn math scored; off-focus med items low priority, don't add more.
- Lia (seq 5 chat): "forget the tubes"; bubble background OK'd ("Good continue"); publish "everything"; "Run all agents so it gets fixed"; keep improving the game.
- Lia (seq 3): wants 3 PLAYABLE Code Run options (world + question format) before choosing; questions asked before filling details; Babylon + Three via npx once package installs are on.
- Lia (seq 4): must follow handoff protocol when running out of credits.

## Where We're Going

1. Publish the content fixes: in an interactive session, publish `dist/index.html` to slug `e49dcf53-…` (URL above). If refused for unread live version, the refusal hands back live; live == dist at 932c804, so republishing current dist is the correct merge. Retry once on outside-guest refusal. Record version in PROGRESS "LAST PUBLISHED".
2. fx-tag the 393 untagged items (QB 139, PM 36, MK 50, NGN 168), then run a semantic duplicate pass on fx strings per topic (Jaccard on fx + manual review of saturated topics b10, b26). Good fit for 3 per-chapter agents (Ch50 owns pm_all.js too); agents don't commit dist.
3. Make `tools/play*.py` path-relative (replace `file:///home/claude/hub/` with a root computed from `__file__`) so no symlink is needed.
4. Code Run: build 3 playable options per `plans/specs/code-run-3d-guide.md`; check whether package installs/network are now enabled (Babylon/Three). Send clips to Lia, ask which.
5. Write `tools/play_nav.py` (seq-5 agent's lost task): all routes × 2 sizes, aria-current, no empty views/overflow.
6. Lab generator after exam content is final.

## Risks & Blockers

- Exam 2026-12-08 (6 days): unpublished fixes don't reach Lia until a publish.
- Artifact full-read gate makes unattended publishing impractical (~500K tokens).
- Branch split: this run's work is on `lbc/gallant-bardeen-z4bkfp`; parallel chats push to `main`. Always `git pull --rebase --autostash`; dist conflicts → rebuild.
- play_drills takes > 500 s; use `timeout 1500` or background.
- Background agents in claude.ai containers die with the container; require them to commit+push incrementally (CLAUDE.md says so; seq-5 agents evidently didn't).

## Open Questions

- Should scheduled runs publish (accepting the read cost), or leave publishing to Lia's sessions?
- Trim off-focus med items or leave them (seq 4, still open)?
- Are package installs/network enabled for Babylon/Three now?
- Code Run 3 options: which worlds/question formats does Lia want prototyped first?

## Quick Start for Next Session

```bash
cd /home/user/nursing-study-lab   # or clone wingding333/nursing-study-lab
git pull --rebase --autostash
mkdir -p /home/claude && ln -sfn "$PWD" /home/claude/hub   # play scripts still hardcode this path
python3 -m pip install -q playwright==1.63.0               # if python playwright missing

# Key files
plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_5.md
PROGRESS.md (tail)  AGENT_BRIEF.md  plans/specs/code-run-3d-guide.md

# Verify
python3 tools/build.py && node tools/check.js | tail -3   # expect near-dup pairs 0

# Next action
# Publish dist/index.html to the artifact slug (content fixes), then fx-tag the 393 untagged items.
```

## Session Closed
**Closed at:** 2026-12-02T13:02:07Z
**Commit:** the `session: uniqueness-regression` commit that includes this note
**Session status:** Handed off to next session (scheduled run; no user to ask — default Yes flow)
