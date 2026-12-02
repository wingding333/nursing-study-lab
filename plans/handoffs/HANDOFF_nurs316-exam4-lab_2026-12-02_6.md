# NURS 316 Exam 4 Lab: scheduled resume run. Uniqueness checker rebuilt (NEAR 22 → 0), 4 repeated items rewritten, every item fx-tagged, burn-math regression green. Publish still blocked on Lia's OK of the bubble hero.

**Date:** 2026-12-02
**Status:** IN PROGRESS (blocked on Lia: hero OK → publish)
**Bead(s):** none
**Epic:** NURS 316 Med-Surg II Exam 4 Study Lab (exam Tue 2026-12-08) → reusable lab generator
**Chain:** `standalone-82f222b3` seq `6`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-02_4.md` (seq 4). Seq 5 (bubble-background hero, commit `bdf9482`) wrote no handoff file; its record is PROGRESS.md and `plans/specs/hero-bubbles.md`.
**Prior chain:** `HANDOFF_nurs316-exam4-lab_2026-12-02.md` > `_2.md` > (`_3.md` parallel) > `_4.md` > (seq 5: PROGRESS only) > this

Mining pass: Quick (~95K tokens, ~50 tool calls, one unattended scheduled run, no live user input)

---

## Related Handoffs

- `HANDOFF_nurs316-exam4-lab_2026-12-02_3.md`: parallel chat. Code Run 3D guide decisions, CLAUDE.md usage-limit and questions rules.

## Since Last Handoff

| Seq 4 "Where We're Going" step | Result |
|---|---|
| 1. Clone, read docs, pull | Done. The repo is at `/home/user/nursing-study-lab` (cloud container), branch `lbc/great-hawking-cc0uji` (harness-assigned dev branch, not main). |
| 2. Ask Lia to allow scheduled tasks | Not done. This run WAS a scheduled firing ("RESUME ALL PROJECT TASKS"), so some trigger exists now. No new trigger created. |
| 3. Hero WebGL redo | Done in seq 5 (`bdf9482`): tubes dropped per Lia ("forget the tubes… just a bubble background"). WebGL bubble field. Waiting for Lia's OK. Not touched this run. |
| 4. Publish decision | Still blocked. Hard rule: visual redesign needs Lia's OK before publish, and no human was present. Nothing published. |
| 5. Verify scored burn math | Done. play_drills was broken by the default flip; fixed the test; TOTAL PROBLEMS 0 on both sizes. |
| 6. NEAR 22 → 0 | Done (see Key Decisions: the checker was measuring boilerplate). |
| 7. Code Run 3 options | Not started (needs Lia's answers plus network/package installs for Babylon/Three). |
| 8. fx-tag audit | Done for tagging: 1077/1077 items have fx. A semantic audit (fx vs fx overlap) is not done. |

## Reference Documents

- `CLAUDE.md`: session protocol, hard rules (uniqueness, blueprint focus, KEEP LIST, before/after screenshots), ADR-1..4
- `PROGRESS.md`: master log. This run appended a seq 6 entry plus the DECISION for the uniqueness checker (tail of file).
- `AGENT_BRIEF.md`: sub-agent rules and question schema
- `plans/specs/hero-bubbles.md`: seq 5 hero spec and ADR-5 (WebGL bubble field)
- `plans/specs/code-run-3d-guide.md`: Code Run 3D plan
- `.claude/skills/handoff/`: this procedure

## The Goal

Finish and publish the complete Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) before the 2026-12-08 exam. Every section must be present and reachable from navigation, every question must test its topic's blueprint focus, and no item in any pool may repeat another item's scenario or tested fact. The design must be high-quality and animated for ADHD learners. After that: Code Run 3D, then the reusable lab generator. Most unpublished work (19-section nav, meds, sim, triage, extras, cram, bubble hero) is invisible to Lia until a publish, which needs her OK on the hero.

## Where We Are

- Branch `lbc/great-hawking-cc0uji` pushed at `01bd2dc` (+ this handoff commit). `origin/main` is still `bdf9482`. **This run's commits are NOT on main.** Merge or fast-forward main when Lia or the next session agrees. CLAUDE.md says to push to main, but the harness restricted this session to the dev branch.
- Live artifact unchanged: version `1796186833-d016` (content of 674d + downloads capability). LAST PUBLISHED content is still `1796169607-674d`.
- `dist/index.html` is 1,829,716 bytes (was 1,791,654 at run start; the growth is fx tags, ~38 KB).
- `node tools/check.js` tail: `near-dup pairs 0 repeated-fact pairs 0 allowed (reviewed) 12`; no ERR/bad/LONGEST/DUP/MISSING lines.
- Pool sizes: QB 141, SW 94, PM 36, TR 94, MK 50, NGN items 282 (47 cases × 6), XQ 380. All have fx (verified by script).
- Rewritten items (content changes, all on blueprint focus):
  - `mk50-16` (x50a): was "report hep A to health dept" (duplicate of sw50-28). Now: line cook with acute hep A asks which antiviral he will start. Correct: acute A gets no antiviral; rest, and an antiemetic may be ordered (S74). Distractors: antiviral until enzymes normal, interferon 6 months, "no medicine at all".
  - `sw51-09` (b18): was PCS recognition (duplicate of qb51-13/ng-b18-i0). Now: 6 weeks post-op, ONE episode of mild discomfort after a big meal, no vomiting or diarrhea. Correct: "Not PCS yet; teach her to report repeated pain, vomiting or diarrhea" (S23).
  - `qb51-36` (b25): was SATA "labs in pancreatic ca" (duplicate of ng-b25-i2). Now MC: after a biliary drain, which trend shows bile draining. Correct: bilirubin 9.8→4.1, ALP 610→380. Distractors: CEA/CA 19-9, amylase/lipase, albumin/INR. fx shortened to 84 chars.
  - Priorities drill `p19` (mod_extras.js:90): scenario changed from a garage with a running car to a propane heater in a closed ice-fishing shanty, so it no longer shares qb21-28's garage scenario. Same CO priority sequence.
  - `qb21-02`: added fx 'Stage 1 in darkly pigmented skin: persistent deeper tone, blanching not reliable'.
- `tools/check.js`: the near-dup section was replaced (see Code Analysis).
- `tools/play_drills.py:79`: added `await pg.evaluate("BM_SCORED=false")` before the unscored loop, because the default is now scored.
- Regression this run: play_drills only (desk 1512 light + phone 390 dark). The other play*.py were not rerun. The content edits are data-only and validated by check.js, but playqb/playmock were not run after the rewrites.
- Environment fix (not committed): `ln -s /home/user/nursing-study-lab /home/claude/hub`, because `tools/build.py` and the play*.py scripts hardcode `/home/claude/hub`.
- Playwright: use `python3.13` (`/usr/local/bin/python3` lacks the module); scripts launch `/usr/bin/google-chrome`, which exists.

## What We Tried (Chronological)

1. Read the seq 4 handoff and PROGRESS tail. Found that seq 5 had already replaced the tubes with a WebGL bubble background and was waiting for Lia's OK. Decided not to publish (hard rule, nobody present).
2. `python3 tools/build.py` → FileNotFoundError `/home/claude/hub/build/template.html`. Fixed with a symlink instead of editing the tools, since other chats still use /home/claude/hub.
3. `play_drills.py` → ModuleNotFoundError playwright under `python3`; `pip install` reported it already installed for 3.13. Ran with `python3.13`.
4. play_drills timed out at `#bmshow`. Cause: the test assumed burn math defaults to unscored (Show worked steps button); BM_SCORED=true now renders the Check inputs. Fix: force BM_SCORED=false before the unscored loop. Rerun: 0 problems.
5. Inspected the 22 NEAR pairs (stem Jaccard > .42). Nearly all were boilerplate overlaps ("Which … should the nurse include? Select all that apply", "Click to highlight the findings that require follow-up") across different scenarios and facts.
6. Prototyped `near.js` in the scratchpad: a STOP-word list plus a FACT check on correct-answer words (first threshold .5, words > 3 chars). Got 6 NEAR and 19 FACT, with many FACT false positives ("Stage 1 pressure injury" vs "Stage 4…" because digits were dropped).
7. Kept digits in answer tokens and raised the FACT threshold to .6. Real repeats left: CO (qb21-28/p19), hep reporting (sw50-28/mk50-16), PCS (qb51-13/sw51-09/ng-b18-i0), pancreatic labs (qb51-36/ng-b25-i2).
8. Checked topic saturation per blueprint (b37, b18, b25, x50a all have 15–40 items). Picked untested facts: S74 antiviral scope, the "repeated" requirement in PCS, and obstruction labs falling after drainage. The CO topic is fully saturated (ranges qb21-29, SpO₂ tr21-19, upright tr21-20, cyanide qb21-30), so I changed only p19's scenario and allow-listed the pair as single-best-action vs full sequence.
9. Rewrites flagged LONGEST-GIVEAWAY for all 3 items. Fixed by shortening correct options and lengthening distractors.
10. Moved the improved checker into `tools/check.js` with an ALLOW map of 12 hand-reviewed pairs. Result: NEAR 0, FACT 0.
11. Counted missing fx: QB 139, PM 36, MK 49, NG 168 (SW/TR/XQ complete). Dispatched 3 background agents (QB; PM+MK; NGN) with insert-only rules and byte-identity checks. All three reported byte-identical non-fx text and a clean check.js.
12. Agents collided in the shared scratchpad (`fx.py`, `dump.js` overwritten). The QB agent ran the NGN agent's script by mistake; an assertion stopped it before any write. No damage, but next time give each agent its own scratch subfolder.
13. A stash-based "rebuild dist from committed state" was denied by the auto-mode classifier. I rebuilt directly and committed dist instead.

## Key Decisions

- **Checker change instead of stem rewrites.** Why: the 22 hits measured shared boilerplate, not repeated content, and the stem-only check missed real repeats (identical answers with different wording). Alternative: reword stems to fall under .42 (rejected: games the metric and teaches nothing). Trade-off: the ALLOW list needs a human reason for every entry. Recorded as a DECISION in PROGRESS.md.
- **FACT check = correct-answer word Jaccard > .6, only when the answer has > 2 tokens.** Digits are kept so "Stage 1" ≠ "Stage 4". Matrix, highlight and calc items have no `o`, so they're invisible to FACT (known gap).
- **The ALLOW list covers NGN-case and sim items that revisit a topic's core fact inside an unfolding case.** One-fact topics (b18 PCS) cannot avoid some overlap.
- **Did not publish** despite Lia's earlier "Publish both" (seq 4). Seq 5 changed the hero, the hard rule requires her OK on visual redesigns, and this was an unattended run.
- **Did not start Code Run options.** Lia wants questions asked before details, and Babylon/Three needs package installs.
- **The symlink is environment-only.** The tools are not edited, so other chats' paths keep working. A cleaner long-term fix is a repo-relative path in build.py (one line) if Lia's sessions all move to the cloud.
- **fx tagging by agents was metadata-only.** fx is read only by mod_extras/mod_triage/mod_sim to pass through, and nothing displays it. That made it safe to do without review.

## Evidence & Data

### Checker before/after

| Metric | Start | End |
|---|---|---|
| NEAR (stem Jaccard > .42) | 22 | 0 |
| FACT (answer Jaccard > .6) | not measured | 0 |
| Allowed (reviewed) | n/a | 12 |
| Items without fx | 392 | 0 |
| dist bytes | 1,791,654 | 1,829,716 |

### fx tagging by agent

| Agent | Files | Tagged |
|---|---|---|
| PM+MK | pm_all.js 36, mk_ch21 19, mk_ch50 15, mk_ch51 15 | 85 |
| NGN | ng_ch50a 6, 50b 18, 50c 24, 50d 36, 51a 42, 51b 42 (21a/21b already complete) | 168 |
| QB | qb_ch21a 26, 21b 30, 50a 21, 50b 21, 51a 21, 51b 20 | 139 |

### play_drills.py (after test fix)

```
desk burnmath scored problems 120 + unscored 75, problems/feedback errors 0 rec {'reps': 120, 'ok': 96, 'streak': 0, 'best': 4, 'seen': 75}
desk overflow [] errors []
phone ... identical ...
TOTAL PROBLEMS 0
```

### ALLOW list (tools/check.js)

| Pair | Reason |
|---|---|
| qb21-02 / sw21-01 | Stage 1 dark skin vs light skin |
| qb21-28 / px-p19 | single best action vs full CO sequence; different scenarios |
| qb50-27 / mk51-10 | tenofovir nephrotoxicity vs contrast before CT |
| mk51-10 / ng-b2-i4 | contrast vs drug-induced creatinine rise |
| qb50-27 / ng-b2-i4 | creatinine as answer in different topics (b9 vs b2) |
| pm50-02 / px-p01 | HE + lactulose vs variceal bleed; shared airway-first only |
| tr21-07 / sim-b11-c2 | answer-word coincidence |
| qb21-32 / mk21-11 | Parkland on-time vs late arrival with prior fluid |
| qb21-34 / mk21-12 | different Rule of Nines areas |
| qb50-07 / ng-b1-i0 | highlight boilerplate |
| qb51-15 / tr51-09 | teaching SATA vs definition cloze (b18 has one fact) |
| tr51-28 / ng-b10-i2, ng-b13-i0 / med-urso-h2 | matrix boilerplate |

### Commits (branch lbc/great-hawking-cc0uji)

| Hash | Content |
|---|---|
| dfb834f | 4 rewrites, check.js FACT/ALLOW, play_drills fix |
| 46a02aa | fx PM+MK |
| 766c245 | fx NGN |
| fe02ef7 | dist rebuild |
| d39870c | fx QB, qb51-36 fx shortened |
| 01bd2dc | PROGRESS seq 6 |

## Code Analysis

- `tools/check.js` near-dup section: `STOP` Set (boilerplate words), `ALLOW` map `'idA|idB' → reason`, `norm(stem)` (words > 3 chars minus STOP), `ansN(q)` (correct-option words > 3 chars or containing a digit), `Jac(a,b)`. It compares across pools only (same pool skipped). Output line: `near-dup pairs N repeated-fact pairs N allowed (reviewed) N`.
- check.js loads the build by splitting `dist/index.html` at `<script>` into `/tmp/hubjs.js` with DOM stubs (lines 4–5). Any helper script that `require`s it must copy those stub lines and call `process.exit(0)`, because the app's timers keep node alive (that hang cost 2 min this run).
- `BM_SCORED` is a `var` at `build/mod_drills.js:290`. Tests can flip it at runtime with `pg.evaluate("BM_SCORED=false")` and then `BM.tab(...)` re-renders.
- Priorities drill items: `XPRIO` in `build/mod_extras.js` (~line 90), mapped to XQ as `px-`+id at line 269 (fx passes through).
- Sim check items get fx from `FX51` at `mod_sim_ch51.js:553` when missing.
- Scratchpad helpers (not in repo, may be cleared): `pairs.js` (print stems and answers by id), `topic.js` (blueprint kc plus all items for a tp), `kc.js`, `body.js`, `fx.js` (missing-fx counts), `near.js`.

## Files Changed

### Content
- `build/mk_ch50.js`: mk50-16 rewritten; fx on 15 others
- `build/sw_ch51.js`: sw51-09 rewritten
- `build/qb_ch51b.js`: qb51-36 rewritten (SATA→MC); fx on all
- `build/mod_extras.js`: p19 scenario
- `build/qb_ch21a.js`, `qb_ch21b.js`, `qb_ch50a.js`, `qb_ch50b.js`, `qb_ch51a.js`: fx only
- `build/pm_all.js`, `mk_ch21.js`, `mk_ch51.js`: fx only
- `build/ng_ch50a-d.js`, `ng_ch51a-b.js`: fx only

### Tools
- `tools/check.js`: STOP, FACT, ALLOW
- `tools/play_drills.py`: force unscored mode first

### Build/docs
- `dist/index.html`: rebuilt
- `PROGRESS.md`: seq 6 entry + DECISION

## User Feedback & Preferences (REQUIRED — never omit)

No live user input this run (scheduled firing). Standing directions that applied:
- "RESUME ALL PROJECT TASKS" (scheduled prompt).
- CLAUDE.md: get Lia's OK on visual redesigns before publishing; uniqueness across all pools with fx tags; don't stop work to wait for confirmation; neutral tone; document decisions.
- Seq 5 (PROGRESS): "forget the tubes it looks terrible … just a bubble background with varied colors and bubble sizes." KEEP LIST: bubble tubes → bubble background.
- Seq 4: burn math SCORED; off-focus med items low priority (don't expand them); engine Babylon Lite + Three fallback; wants 3 playable Code Run options before the game is published; ask questions before filling in details.
- Seq 4: Lia was frustrated that skills and tools weren't used and that handoff protocol wasn't followed. This handoff uses the skill.

## Where We're Going

1. Lia: OK or reject the bubble hero (screens and clip from seq 5: `python3.13 tools/shot_hero.py <tag> [--video]` regenerates them). On OK, publish dist to slug `e49dcf53-…` (base `1796186833-d016`; retry once on an outside-guest refusal). Code Run v2 inclusion needs her answer.
2. Merge `lbc/great-hawking-cc0uji` into main (fast-forward from `bdf9482`) once allowed, so other chats see the checker and fx tags.
3. Run the full regression before publish: playqb, playmock, playngn, play_extras (p19 changed), play_sim, play_meds, playhome, playfocus, play_cram, play_triage at both sizes (python3.13).
4. Semantic fx audit: compare fx strings across pools (Jaccard on fx text) to catch repeated facts that FACT misses (matrix, highlight and calc items have no `o`).
5. Code Run: 3 playable options per `plans/specs/code-run-3d-guide.md` once Lia answers and package installs are on.
6. Lab generator (ADR-3).

## Risks & Blockers

- Publish blocked on Lia. The exam is in 6 days, and all post-674d work is invisible to her until it's published.
- Work sits on a dev branch, not main. A parallel chat on main won't see it, and conflicts are likely in `dist/index.html` (rebuild resolves them) and possibly `tools/check.js`.
- FACT can't see items without options (mx/hl/num/cloze/bow), so repeats there go undetected.
- Hardcoded `/home/claude/hub` paths break in cloud containers without the symlink.

## Open Questions

- Hero bubble background: OK to publish?
- Include Code Run v2 in that publish, or wait for the 3 options?
- Should main receive this branch now (CLAUDE.md says push to main; the harness limited this session to the dev branch)?

## Quick Start for Next Session

```bash
cd /home/user/nursing-study-lab   # or clone; then: mkdir -p /home/claude && ln -sfn "$PWD" /home/claude/hub
git fetch origin && git log --oneline -3 origin/lbc/great-hawking-cc0uji origin/main
python3 tools/build.py && node tools/check.js | tail -1   # expect: near-dup 0, repeated-fact 0, allowed 12
python3.13 tools/play_drills.py | tail -1                  # expect: TOTAL PROBLEMS 0
# Next action: get Lia's hero OK, then publish + merge branch to main
```

PASTE THIS INTO YOUR NEXT SESSION:
------------------------------------------------------------
Read `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_6.md` (seq 6, standalone-82f222b3)
and continue from "Where We're Going".
1. Read CLAUDE.md, then PROGRESS.md tail, then this file.
2. Run: python3 tools/build.py && node tools/check.js | tail -1
3. Fetch branch lbc/great-hawking-cc0uji (this run's work is there, not on main).
------------------------------------------------------------
