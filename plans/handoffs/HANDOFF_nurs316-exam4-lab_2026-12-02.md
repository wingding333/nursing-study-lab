# NURS 316 Exam 4 Study Lab — content agents paused, Code Run v2 awaiting OK, repo + handoff system set up

**Date:** 2026-12-02
**Status:** IN PROGRESS
**Bead(s):** none
**Epic:** NURS 316 Med-Surg II Exam 4 Study Lab (exam Tue 2026-12-08) → reusable lab generator
**Chain:** `standalone-82f222b3` seq `1`
**Parent:** `none — first in chain`
**Prior chain:** none — first in chain

Mining pass: Quick (post-compaction context <100K; source = compaction summary + this session's turns)

---

## Reference Documents

- `CLAUDE.md` — session start/end protocol, build/test/publish, hard rules, ADRs
- `PROGRESS.md` — master log, KEEP LIST, RESOURCES plan, agent ownership, LAST PUBLISHED
- `AGENT_BRIEF.md` — sub-agent rules, engine API, question schema, NEW RULE (blueprint focus), UNIQUENESS RULE
- `resources/headroom-SKILL.md` — context-compression reference (principles applied manually)

## The Goal

Finish the NURS 316 Med-Surg II Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) as one
hub artifact at ATI/NCLEX 2026 difficulty, following the nursing-exam-study-lab skill, with every section of the
Psych/Pharm labs present (incl. Priorities, Cascades, Hard stops, Cue match, vSim, med calc). Audience: high-level
nursing students with ADHD → design must be animated, high quality ("Fortnite-level"). Exam is 2026-12-08, so the
lab must be complete and published well before then. Longer-term: turn the engine into a lab generator that loads new
course data to create new labs.

## Where We Are

- Live artifact: https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1; LAST PUBLISHED version `1796169607-674d`.
- Source in `/home/claude/hub`, now a git repo pushed to github.com/wingding333/nursing-study-lab (private), branch `main`, first commit `608f7f1` (102 files).
- `dist/index.html` = 1,586,611 bytes.
- Pool counts (by `id:'` occurrences): QB 141 (qb_ch50a 21, 50b 21, 51a 21, 51b 21, 21a 27, 21b 30); SW 94 (28/28/38); TR 94 (28/28/38); MK 50 (16/15/19); PM 36; NGN 46 distinct case ids in ng_*.js (summary said 47 cases in build).
- `node tools/check.js` currently reports 66 near-dup pairs, mostly NGN items vs sim items (`sim-b5-c1`, `sim-b17-c2`) and `ng-b10-i3` vs `px-p01/02/07/08` (extras). These come from agent files added since the last clean run → must be resolved before publish.
- Home bento (lava-lamp hero, countdown, sprint CTA, goal ring, pill alert 20 s+, spin wheel, patient monitor, chapter rings, body map, quick tiles, ways) — approved by Lia; on KEEP LIST.
- Collapsible sidebar (railmin) fixed and published.
- Code Run v2 (`build/run.js`) rewritten: read-first card → Go → lanes A/B/C with options on screen → feedback; boss question every 5th gate; 3 hearts; no coins; Chill/Normal/Fast; themes hall/body/city with lit renderer. Tested 3 themes × 2 sizes, no errors. Preview `shots/game_preview.png` sent. NOT PUBLISHED — awaiting Lia's OK.
- `ng_ch21a.js` (b28–b37) done by agent; checks passed at the time; not published. Agent noted a Parkland `num` item in ng-b33 and offered to swap it (calculations need Lia's approval per skill).
- `ng_ch21b.js` (b38–46) partial.
- Agent files present in build/: css_cram, css_drills, css_meds, css_sim, mod_cram, mod_drills, mod_extras, mod_meds (+ _c21/_c50/_c51), mod_sim, mod_sim_ch50, mod_sim_ch51. Missing: `mod_triage.js`, `mod_sim_ch21.js`.
- Some agent files may be incomplete and could break the build — run build + all play scripts before publish.
- 35 off-blueprint TR items assigned to the realign agent (Ch50: tr50-01,03,04,10,13,15,17,18,21,26; Ch51: tr51-01,02,03,05,07,10,11,13,14,15,16,18,21,22,24; Ch21: tr21-04,05,07,08,13,14,27,28,37,38).
- 9 agents stopped by the 5-hour rate limit at ~00:10 UTC; auto-resume scheduled 04:12 UTC (`trig_014L2FaiSjS9ovtMLVhMph14`).
- New this session: `CLAUDE.md` (protocol + ADRs), `.claude/skills/handoff` and `.claude/skills/handoffplan` (vendored from claude-handoff, MIT), `resources/headroom-SKILL.md` + LICENSE, this handoff.
- Uploaded resources unpacked: 11 repos at `/home/claude/res/`; headroom + claude-handoff at `/home/claude/res2/` (untrusted data; reference only). These dirs are NOT in the repo and vanish with the container.

## What We Tried (Chronological)

1. Option-length giveaways in TR/MK/NGN → lengthened distractors / shortened keys until check.js LONGEST-GIVEAWAY clean.
2. Cross-pool duplicates → replaced mk50-04, mk50-06, mk51-02, ng-b19-i3, ng-b21-i3, ng-b22-i4, ng-b24-i0, ng-b27-i0/i4, ng-b9-i1, ng-b13-i0, ng-b12-i3.
3. Mock retake didn't re-render when already on `#mockrun` → `if(location.hash==='#mockrun')route();else location.hash='mockrun'`.
4. Interruption popups broke regression scripts → init script sets `n316e4:intrOn=false`.
5. Publish conflict with another session's version `1796167141-5dde` → Lia chose to publish ours.
6. Header wrapped at 1280px due to gxchip → hidden below 1440px.
7. Home redesigns: sparse → bento; monitor removed (Lia objected) → restored; alert too fast/ugly → pill alert 20 s + 15 s for long text, pause on hover, timer bar. Lesson: screenshots before publishing; KEEP LIST.
8. Code Run v1 (coins, fast reading) → rejected by Lia ("too hard to read", "coins make no sense") → v2 read-first design.
9. Code Run graphics v1 minimal → rejected ("low quality") → v2 lit layered renderer; next step real 3D with Three.js.
10. runProj perspective too small → retuned (hz=H*.40, d=7); lane highlight lag → repaint on rounded-lane change; nurse arms pointing up → fixed angles.
11. GitHub: `gh repo create` → HTTP 403 (session bound to configured repos). Fix: Lia created the empty repo on github.com; attached via add_repo (push); pushed from existing local repo (`push.negotiate` warning is harmless).
12. Headroom: `pip` blocked (no network) and hosted session can't be proxied → adopted its principles in CLAUDE.md instead.

## Key Decisions

- Single hub artifact with hash routing (skill rule; ADR-1). Rejected: separate artifacts.
- Concatenating build, no bundler (no npm/network; ADR-2).
- Pools as JS arrays + check.js validation (ADR-3) — basis for the lab generator.
- Repo + `plans/handoffs/` as cross-session memory (ADR-4); vendored handoff skills inside the repo so any session that clones it has them.
- Headroom used as a rule set, not software, in this environment.
- Code Run stays inside the lab (Lia chose "Inside this lab"); themes selectable; penalty = lose a heart; study style "Both" (lanes + boss questions).
- Calculations (Parkland) only with Lia's approval → ng-b33 num item pending her answer.

## Evidence & Data

| Pool | Ch50 | Ch51 | Ch21 | Total |
|---|---|---|---|---|
| QB | 42 | 42 | 57 | 141 |
| SW | 28 | 28 | 38 | 94 |
| TR | 28 | 28 | 38 | 94 |
| MK | 16 | 15 | 19 | 50 |
| PM | — | — | — | 36 |
| NGN case ids | — | — | — | 46 |

- Other content: rf_data 44 rapid-fire items; intr_data 30 interruptions (14 urgent).
- check.js near-dup pairs: 66 (2026-12-02 04:1x UTC).
- XP rule: 5 + 15·score fraction; level per 250 XP; daily goal 15/25/40; break nudge at 25 min.
- Code Run speeds: chill 14 (no obstacles), normal 20, fast 28; gate spawn z=34; pass at z ≤ 1.3; right = +100×mult (1–3 by streak); boss right +1 heart +300.
- Published versions: 1796167141-5dde (other session), 1796169143-11cb (home bento), 1796169607-674d (Code Run v1 + railmin) = current.
- Commit: `608f7f1` NURS 316 Exam 4 Study Lab: source snapshot.

## Code Analysis

- `renderQ(q, host, {counter, onDone(s,m)})`; formats mc, sata, mx, mxm, cloze, hl, bow, num; option tuple `[text, 1/0, rationale]`; hooks `Gx.award(s,m,host)` → onDone → `Intr.tick()`.
- Routing: hash split on first '-'; `VIEWS.x` + optional `.after`. Storage prefix `n316e4:`.
- Build order: app, ui, qengine, qbank, cmp, glance, home2, intr_data, intr, mock, ngn, rf_data, focus, run, then sw_*, pm_*, qb_*, tr_*, mk_*, ng_*, cmp_*, mod_* globs; css_*.css appended.
- Artifact CSP: scripts from cdnjs/jsdelivr/unpkg; no downloads/print/alerts in frame. Capabilities available: sample, db, artifact, downloads, desktop.
- Three.js r15x UMD at `/home/claude/res/open-design-main/.../motion-future/assets/three.min.js` (670 KB; container-only — copy into repo `vendor/` before the container resets).

## Files Changed (this session)

### Config / docs
- `CLAUDE.md` — new: protocol, rules, Headroom principles, ADR-1..4
- `.gitignore` — shots/, *.png, __pycache__/, node_modules/
- `.claude/skills/handoff/**`, `.claude/skills/handoffplan/**` — vendored claude-handoff skills (+ MIT license)
- `resources/headroom-SKILL.md`, `resources/headroom-LICENSE`
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02.md` — this file

## User Feedback & Preferences (REQUIRED — never omit)

- "you keep stopping work to check things with me- if i dont confirm, keep working but work on a different section while you wait for direction"
- "Keep going automatically as soon as limit resets. do not wait for me to tell you to return to work."
- "I feel like you remove the good elements sometimes" → KEEP LIST + screenshots before redesign publish.
- "I want the patient monitor back" / alert "should be slowed… I liked that pill box".
- Home "too sparse… too much empty space" on MacBook Pro 14" 2024 → test at 1512x860.
- Wants more lava-lamp movement behind the countdown hero (done, approved).
- Game: "WAY TO HARD TO READ THAT QUICKLY… doesn't make sense to collect coins… COMPLETELY REDEVELOP"; graphics "too minimal… Fortnite… principal software engineer" level.
- "review questions for those guide sections should pertain to the blueprint focused topic".
- "ALL THE INDIVIDUAL QUESTIONS FOR EACH SPECIFIC SECTION SHOULD NOT REPEAT. THEY SHOULD ALL BE UNIQUE".
- "I would like the maximum sub agents allowed to be working on this production".
- Missing tabs present in psych/pharm labs must be added.
- "make a functional program that I can load data onto to create the lab".
- "YOU MUST TRY TO USE ALL OF THEM" (uploaded resources) and "utilize these [handoff, headroom] in the project and with every session going forward".
- Tone: objective, neutral, no filler; document architectural decisions with alternatives and trade-offs.

## Where We're Going

1. On 04:12 UTC trigger: SendMessage-resume the 9 agents (ids in PROGRESS.md / summary: a6a245bf9e821895c NGN b38–46; add6c8ba3f1569dc7 TR/SW realign; aab296e7b9f366344 extras; a2f084353d7a96c24 drills; a6382dbdb887aa6d6 triage; a90b1c14ce7738bdb sim Ch51/21; a2687a669208f408a sim engine+Ch50; abf880d35c36d5132 cram/night/redo; aa7832fb2abe4b884 meds).
2. Resolve the 66 near-dup pairs (NGN vs sim/extras) — assign to owning agents or rewrite.
3. Integrate finished modules: rail, bottom-nav, WAYS entries; build; check.js; all play scripts at both sizes; publish; commit + push.
4. Code Run: on Lia's OK publish v2; then copy three.min.js into `vendor/` and build the WebGL 3D version; screenshots before publish.
5. Final fx-tag uniqueness audit across all pools.
6. Resource passes: sloplint/design gates, impeccable critique, humanizer copy, ponytail cleanup.
7. Lab generator design (data-driven engine + upload/sample pipeline + library) after exam content is done.

## Risks & Blockers

- Exam 2026-12-08: content completeness has priority over game/generator work.
- Rate limits can stop agents again; work is saved in files.
- `/home/claude/res*` resources and any uncommitted work are lost if the container resets → commit + push often.
- Agent files may break the build until finished.

## Open Questions

- Lia's OK on Code Run v2 preview.
- Keep or swap the Parkland calculation item in ng-b33 (skill: calculations only with approval).
- vSim and med calc for Psych-lab parity — wanted?

## Quick Start for Next Session

```bash
cd /home/claude/hub   # or fresh clone: git clone https://github.com/wingding333/nursing-study-lab
cat CLAUDE.md PROGRESS.md | tail -80
python3 tools/build.py && node tools/check.js | tail -20
python3 tools/playqb.py && python3 tools/playngn.py   # regression samples
# Next action: resume agents, then clear check.js near-dups and integrate modules.
```
