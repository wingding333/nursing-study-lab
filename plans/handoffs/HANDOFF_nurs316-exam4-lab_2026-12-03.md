# Exam 4 lab: ALL cross-pool repeats resolved (20 → 0), verified, pushed; publish still gated on Lia's visual OK

**Date:** 2026-12-03
**Status:** DEDUP COMPLETE — not published
**Bead(s):** none
**Epic:** NURS 316 Exam 4 Study Lab → reusable lab generator (desktop program)
**Chain:** `standalone-82f222b3` seq `6`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-02_5.md`
**Run type:** SCHEDULED, UNATTENDED (no human watching; auto-fired resume prompt)

---

## Since Last Handoff (seq 5 → seq 6)

Seq 5 left 7 agents running (Code Run 3D, accuracy ×3, XQ, concept map, cleanup, Studio generator). Between seq 5 and this run, several landed on `origin/main` directly (see git log): Code Run **v4** 3D renderer (42e18f8), Ch 21 accuracy (8669bd7), Ch 51 accuracy (c6d322f, 84aa9db), exam-content-server (206f2ac/d6d089b), a new **cross-pool repeat detector** `tools/check_repeats.js` + a partial PM dedup (f1da50a), and a "backlog round 2" planning commit (82faec5). The Code Run redesign lives on branch `coderun-redesign-wip` (not merged).

This run did ONE thing, fully: **finished the cross-pool uniqueness dedup** that `check_repeats.js` flags. It went from **20 collisions → 0** (2 build-failing PM + 18 "other"). Nothing else was attempted, by design (unattended + hard rule, see below).

## The Goal (unchanged)

Finish the NURS 316 Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) before the exam **Tue 2026-12-08**: every section reachable, every question on its topic's blueprint focus, unique and factually correct, polished animated design for ADHD learners, with a real 3D Code Run. Then turn the engine into "Study Lab Studio" (a claude.ai artifact installed as a desktop app via the `desktop` + `sample` capabilities) that generates labs for Lia's other classes.

## What This Run Did (cross-pool dedup, the #1 unfinished item)

`node tools/check_repeats.js` compares every pool pair (QB/SW/PM/TR/MK/NGN/XQ) on (a) fx-tag token overlap and (b) within-topic clinical-signature overlap. PM collisions fail the build (exit 1); others are reported.

**Principle applied for every pair:** keep QB/NGN (source of truth / richest scenario) on the canonical fact; move the *derived* pool item (MK, SW, TR, XQ, sim, extras, PM) to a genuinely different tested fact **on the same blueprint focus**, and rewrite its `fx:` tag. Several movers cleared multiple pairs at once (px-p15 cleared 3; mk51-05's partners both cleared).

### Commit 08595cf — 2 build-failing PM collisions
| Item | Topic | Was | Now (distinct fact) | Partner kept as |
|---|---|---|---|---|
| mk51-07 | b20 | position of comfort | **hypocalcemia / Trousseau sign** (carpal spasm on cuff inflation, Ca binds in fat necrosis) | pm51-02 keeps position of comfort |
| pm21-08 | b32 | upper-airway-vs-lung-tissue injury | **carbon monoxide recognition** (falsely-normal SpO₂, headache/confusion, 100% O₂) | ng-b32-i1 keeps the distinction |

### Commit fb437da — 10 "other" collisions (plain-pool movers)
| Item | Topic | Was | Now | Partner kept |
|---|---|---|---|---|
| qb50-04 | b2 | cohort + pre-1992 transfusion (SATA) | swapped those 2 options → **tattoo (unsterile) + perinatal** HCV risks | ng-b2-i0 |
| tr51-21 | b24 | taste change / tumor demand | **Courvoisier sign** (palpable nontender GB + painless jaundice) | ng-b24-i4 keeps weight-loss/demand |
| tr51-23 | b25 | CEA role | **CA 19-9 false elevation** in biliary obstruction | qb51-34 keeps test-roles |
| qb51-36 | b25 | "labs increased in cancer" list | **amylase/lipase nonspecificity** (renal failure, bowel ischemia, salivary) | ng-b25-i2 keeps the list |
| qb21-32 | b38 | superficial-exclusion calc (num) | **second-24h colloid phase** (fmt num→**mc**) | tr21-24 keeps exclusion |
| qb21-34 / mk21-12 | b39 | both = 36% rule-of-nines, no fx | added fx to both; **mk21-12 → distinct 27% area set** + reworded stem | — |
| qb51-04 | b15 | — | dropped the "priority lab = total bilirubin" sentence overlapping ng-b15-i1 | ng-b15-i1 |
| tr21-02 | b28 | Stage 3 vs 4 (cloze) | **unstageable + stable dry heel eschar left intact** (fmt cloze→**mc**) | ng-b28-i4 keeps reclassification |
| mk51-05 | b18 | PCS definition | **dyspeptic symptom cluster** (bloating, gas, fat intolerance, heartburn) | sw51-10 / tr51-09 keep definition |
| ng-b12-i1 | b12 | restated professor-HPS definition | **absent-orthodeoxia positional cue** (SpO₂ stable upright → ascites, not vessels) | qb50-35 keeps the sort-matrix |

### Commit ba920d1 — final 7 collisions (extras + sim)
| Item | Topic | Was | Now | Clears |
|---|---|---|---|---|
| px-p15 (mod_extras p15, drag-order) | b33 | emergent-phase order | **escharotomy circulation priority** (circumferential burn, lost distal pulse) | 3 pairs: ng-b33-i0, ng-b33-i2, sw21-11 |
| px-stop3 row s14 (mod_extras) | b30→b29 | NPWT change interval 48–120h | **offloading q2h + support surface** | sw21-06 keeps NPWT interval |
| sim-b21-c2 (mod_sim_ch51 check) | b21 | respiratory priority | **fat-soluble vitamin deficiency signs** (easy bruising, low vit K) | qb51-24 keeps respiratory |
| sim-b24-c1 | b24 | new-diabetes+back-pain cue | **migratory thrombophlebitis** (Trousseau sign of malignancy) | qb51-31 keeps the cue list |
| sim-b18-c2 | b18 | PCS-definition matrix | **retained-stone obstructive-sign matrix** (jaundice/dark urine/clay stool) | ng-b18-i0 keeps recognition |

Note: sim items carry `fx` via the `FX51={}` lookup table (line ~552) **and** content in the `S51[].check[]` arrays — both were edited for each of the three.

## Where We Are

- `origin/main` HEAD `3537c4d`. Working tree clean except `dist/index.html` (rebuilt locally; per project rule dist is NOT committed — `tools/build.py` regenerates it).
- `node tools/check.js`: **0 NEAR, 0 dup ids, 0 LONGEST-GIVEAWAY, 47 NGN cases, no bad tp.**
- `node tools/check_repeats.js`: **PM 0 | other 0** — exit 0.
- Regression (Playwright, 1512×860 light + 390×844 dark): **playqb 141, playmock 50+20, playtr 94, play_sim 47 modules, play_extras (prio/cascade/stops/cue), playngn 47 — all `errors []` / `bad []` / overflow none.** (play_sim and play_extras each take >2 min; run them with a longer timeout.)
- Live artifact slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`, URL https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1. **LAST PUBLISHED: `1796212251-975e` (Code Run v2 content). Dedup fixes are NOT live.**

## Setup note (every session)

`tools/build.py` and every `tools/play*.py` **hardcode `/home/claude/hub`**. This session's repo was attached at `/home/claude/nursing-study-lab`, so I ran `ln -s /home/claude/nursing-study-lab /home/claude/hub` and worked through the symlink. Either clone to `/home/claude/hub` (as the resume prompt says) or re-create that symlink, or the build fails with `FileNotFoundError: /home/claude/hub/build/template.html`.

## Key Decisions

- **Did NOT publish.** `main` carries un-OK'd visual changes — chiefly **Code Run v4 (3D renderer, 42e18f8)** — that Lia has never seen. The hard rule forbids publishing visual changes without her screenshot OK, and publishing `main` would push that redesign live. The irreversibility guard (unattended) also says: do the work, surface the decision, stop. So dedup is in the repo, not live.
- **Did the dedup serially myself, not via parallel agents.** Dedup needs both sides of each pair seen together and a single coordinated choice of which side moves (several movers clear multiple pairs). Parallel agents on this repo have repeatedly collided / lost uncommitted work. For medical content correctness a single editor + continuous `check_repeats.js` verification was safer. (This is a deliberate exception to CLAUDE.md's "max agents" rule, justified by the task shape.)
- **Mover selection rule:** QB/NGN keep the canonical fact; derived pool moves. Every new fact stays on the topic's blueprint focus (title line) and was checked against the full per-topic fx inventory so it tests something no other item in that topic tests.
- **Two format conversions** were needed to break fact-identity cleanly: qb21-32 num→mc (b38 keeps its calc via sim-b38-c1), tr21-02 cloze→mc.
- New facts labeled `(Std)` where not on a specific slide (hypocalcemia/Trousseau, CO poisoning, Courvoisier, unstageable/heel-eschar, colloid phase, migratory thrombophlebitis) — all standard NCLEX content within the stated blueprint focus.

## What We Tried (chronological)

1. Oriented: read CLAUDE.md, seq-5 handoff, PROGRESS tail, AGENT_BRIEF (question schema + uniqueness rule). Symlinked hub. Build OK; check.js clean; `check_repeats.js` = 2 PM + 18 other = 20.
2. Built a per-topic fx inventory across all pools (`/tmp/inv.js` against dist) so rewrites pick facts not already used. (Node hangs on exit from the dist's timers → added `process.exit(0)`.)
3. Fixed the 2 PM collisions (08595cf), verified PM→0, committed+pushed.
4. Rewrote 10 plain-pool movers (fb437da). First rebuild surfaced 2 self-inflicted regressions: qb21-32's new fx collided with tr21-22 ("LR is the Parkland fluid") and mk21-12 was a stem near-dup of qb21-34 (0.46). Reworded both; then a LONGEST-GIVEAWAY on qb21-32 (correct option too long vs shortened distractors) → lengthened a distractor. All clear; committed+pushed.
5. Rewrote px-p15, px-stop3 s14, and the 3 sim items (ba920d1). Verified check.js clean + check_repeats 0; ran regression on every changed pool; committed+pushed.
6. Appended PROGRESS entry (3537c4d). Wrote this handoff.

## Evidence & Data

### check_repeats.js progression
| After | PM | other |
|---|---|---|
| start | 2 | 18 |
| 08595cf | 0 | 18 |
| fb437da | 0 | 7 |
| ba920d1 | 0 | 0 |

### Detector thresholds (tools/check_repeats.js)
FX_MIN 4 salient tokens, FX_T 0.62 (fx Dice), FX_C 0.82 (fx containment), OV_T 0.52 (within-topic sig Jaccard), OV_C 0.72 (sig containment). fx-check is topic-independent; scenario-check only within same `tp`. fx tags under 4 salient tokens are ignored for fx-match (so a short fx like "Recognizing PCS…" only trips via scenario overlap — that's why sim-b18-c2 needed a content/scenario change, not just an fx reword).

### Commits this run
| Hash | Summary |
|---|---|
| 08595cf | 2 build-failing PM collisions |
| fb437da | 10 plain-pool movers |
| ba920d1 | 7 extras + sim movers |
| 3537c4d | PROGRESS entry |

## User Feedback & Preferences (carried from seq 5 — never omit)

- Standing: neutral tone, no filler; ask brief targeted questions; never stop work waiting for answers; **screenshots + OK before publishing visual changes; never remove KEEP-LIST items**.
- Uniqueness is top priority: no item repeats another's scenario or tested fact; same blueprint focus OK, same fact asked the same way is not. Tag items `fx:`.
- Publish early/often and always auto-resume on limit reset (CLAUDE.md). **Tension this run:** "publish before the limit" vs "no visual changes without OK" — resolved in favor of the hard rule because main is entangled with Code Run v4.
- Code Run binding rules (Lia 12/2): 5 hearts; hearts lost ONLY for wrong answers; obstacles cost −50 pts at every speed; boss correct +1 heart up to 5.

## Where We're Going (next session — ask Lia these first)

1. **Unblock the publish.** The dedup + accuracy fixes are valuable for the 12/8 exam but NOT live. Two paths:
   a. Show Lia Code Run v4 (3D) screenshots/clips (build, run `tools/playrun.py`, look at `shots/run3d_*`) → if OK, publish `main` to slug `e49dcf53…` (base `1796223276-7bfa` or newer; retry once on outside-guest refusal). This ships dedup + v4 together.
   b. If she won't review the game now, publish a **content-only** build: check out the last-OK'd Code Run and build with current content. (Trickier — confirm which run.js was live. Last published `1796212251-975e` = Code Run v2.)
2. **Code Run redesign** on `coderun-redesign-wip` — continue/finish, send Lia screenshots, get OK before merge→main→publish.
3. **Burn-math teaching + burn simulator** (exam critical) — not started. Burn-math teaching is content (safe); burn simulator is a new interactive/visual feature (needs OK).
4. **Backlog round 2** (82faec5 planning): settings panel, interruption pacing, glossary+search, bubble cursor, interactivity — mostly visual, need OK.
5. Study Lab Studio generator (generator/) — review, publish as a separate owner-only artifact with `{desktop,sample,downloads}`.

## Risks & Blockers

- **Exam is 2026-12-08.** Dedup/accuracy fixes are not live until a publish happens; that publish is blocked on Lia's visual OK (see above). This is the single most important thing to resolve next session.
- `main` mixes content fixes with un-approved visuals (Code Run v4) → cannot cherry-publish content without reconstructing a build. Keep future content and visual work on separate branches so content can ship independently.
- Many tools hardcode `/home/claude/hub` (symlink or clone there).
- Auto-resume scheduled trigger was previously denied by the classifier (seq 4/5); this run WAS a successful scheduled fire, so scheduling now appears to work.

## Open Questions for Lia

- OK to publish Code Run v4 (3D) so the dedup/accuracy fixes go live before the exam? Or publish content-only without the game change?
- Code Run redesign (coderun-redesign-wip) — review screenshots now?
- Burn simulator scope / any desktop permissions for the lab app (study reminders)?

## Quick Start for Next Session

```bash
# attach repo, then:
ln -s /home/claude/nursing-study-lab /home/claude/hub 2>/dev/null || \
  git clone https://github.com/wingding333/nursing-study-lab /home/claude/hub
cd /home/claude/hub && git pull --rebase --autostash origin main
python3 tools/build.py && node tools/check.js | tail -3 && node tools/check_repeats.js | tail -1
cat plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-03.md
tail -30 PROGRESS.md
git log --oneline -12   # confirm 3537c4d..., check coderun-redesign-wip branch
```
Key files touched this run: build/mk_ch51.js, pm_all.js, qb_ch50a.js, qb_ch21b.js, mk_ch21.js, qb_ch51a.js, qb_ch51b.js, tr_ch21.js, tr_ch51.js, ng_ch50d.js, mod_extras.js, mod_sim_ch51.js. Detector: tools/check_repeats.js.
