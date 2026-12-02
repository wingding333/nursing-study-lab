# NURS 316 Exam 4 Lab — all content agents done; integrate + publish; then Code Run 3D (Babylon Lite)

**Date:** 2026-12-02
**Status:** IN PROGRESS
**Bead(s):** none
**Epic:** NURS 316 Med-Surg II Exam 4 Study Lab (exam Tue 2026-12-08) → reusable lab generator
**Chain:** `standalone-82f222b3` seq `3`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-02_2.md`
**Prior chain:** `HANDOFF_nurs316-exam4-lab_2026-12-02.md` > `HANDOFF_nurs316-exam4-lab_2026-12-02_2.md` > this

Mining pass: Quick (<100K context since compaction)

---

## Reference Documents

- `CLAUDE.md` — session protocol, hard rules, Headroom principles, ADR-1..4
- `PROGRESS.md` — master log, KEEP LIST, LAST PUBLISHED
- `AGENT_BRIEF.md` — sub-agent rules, engine API, blueprint-focus + uniqueness rules
- Seq 1 handoff — full history, evidence tables, all of Lia's feedback (read it once)
- Seq 2 handoff — meds/cram/drills/sim/triage details, agent ownership, 3D renderer design notes
- `plans/specs/code-run-3d-guide.md` — Lia's pasted Code Run 3D brief (a GUIDE, not strict spec — her words: "you do not need to follow the role/objectives explicitly, it is just a guide")

## Since Last Handoff

- Every sub-agent finished and pushed. No agents are running. The old chat should be closed; work continues only in a new chat.
- check.js NEAR pairs: 61 → 22. None involve tr/sw/px/sim/med/tri/ng-b38..46 ids per agent reports.
- Lia's new instructions (this segment, verbatim intent):
  - "ask brief, targeted questions whenever requirements are ambiguous instead of assuming or over-explaining"
  - "you should use babylon lite for game as well" (uploaded Babylon-Lite-master.zip)
  - "make sure to perform auto handoff and auto resume once usage limit is reached"
  - "this was supposed to be a new chat to minimize usage" → do heavy work in fresh chats; keep each chat short.
- My AskUserQuestion (4 questions: engine fallback, coins, placement, auto-resume) was REJECTED/interrupted by Lia — unanswered. Re-ask briefly in the new chat (see Open Questions), fewer at a time.

## The Goal

Integrate all finished modules into the lab's navigation, clear remaining check.js flags, regression-test, and publish
the complete Exam 4 lab before the 2026-12-08 exam. Then upgrade Code Run to real 3D (Babylon Lite per Lia), keeping
all existing game logic/questions/scores. Then the lab generator.

## Where We Are

- Repo `wingding333/nursing-study-lab` main HEAD ≥ `891be1e` + this handoff commit.
- LAST PUBLISHED artifact version `1796169607-674d` (slug e49dcf53-305d-4a52-96d6-be2d951d6ab8). Nothing published since.
- Finished, unpublished, NOT in nav yet (routes):
  - Meds `#meds`, `#meds-<class>`, `#meds-mix` (225 items) — mod_meds*.js
  - Cram `#cram`, Night-before `#night`, Redo missed `#redo` — mod_cram.js
  - Drills `#drills`, `#drill-<id>`, `#drill-burnmath` — mod_drills.js (BM_SCORED=false)
  - Sim Lab `#sim`, `#sim-<key>` — mod_sim.js + mod_sim_ch50/51/21.js (47 modules, 94 checks; scored burn calc checks in b38/b39/b45)
  - Triage `#triage` — mod_triage.js (30 rounds)
  - Extras `#prio`, `#cascade`, `#stops`, `#cue` — mod_extras.js
  - NGN: 47 cases complete (ng_ch21b.js b38–46 done)
- TR/SW realigned: 35 flagged TR + 7 more TR + 22 SW rewritten; all 188 TR/SW items carry fx tags.
- Code Run v2 (2D, run.js) still awaiting Lia's OK; superseded in priority by the 3D upgrade request.
- Babylon Lite unpacked at /home/claude/res3/Babylon-Lite-master in the OLD container only (not in repo; 189 MB).

## What We Tried (this segment)

1. Inspected Babylon Lite: packages `babylon-lite` (npm name `@babylonjs/lite`, v0.1.0, TypeScript source, `"type":"module"`), `babylon-lite-gl` (WebGL2 micro-engine for fullscreen effects/sprites/dynamic textures only — not a 3D scene engine), `lite-compat`.
   - Docs: "Lite is WebGPU-exclusive … There is no WebGL fallback by design." Requires a bundler (Vite/ESM).
   - No prebuilt bundle in the repo; `pnpm install` impossible (network off). `tsc` IS available at /home/claude/.npm-global/bin/tsc; esbuild is not.
2. Tried WebFetch of npmjs.com/package/@babylonjs/lite to see if it's published (for a jsdelivr `+esm` load) → needed approval, unanswered. Unknown whether it's on npm/jsdelivr.
3. AskUserQuestion with 4 questions → rejected by Lia (she wanted a new chat first).

## Key Decisions

- Heavy work moves to fresh chats; each chat ends with /handoff + push (Lia: minimize usage).
- Integration + publish of finished content comes BEFORE Code Run 3D (exam 12/8).
- Code Run 3D will be an add-on renderer that keeps run.js game logic (see seq 2 design); engine choice pending Lia's answer (Babylon Lite needs WebGPU).
- Babylon Lite build options to evaluate: (a) `@babylonjs/lite` via jsdelivr `+esm` if published (CSP allows jsdelivr); (b) transpile packages/babylon-lite/src with tsc to ESM and inline as module scripts / import map with blob URLs; (c) Three.js fallback (vendor/three.min.js, r150–159) for non-WebGPU devices.

## Evidence & Data

| Module | Items | Tests |
|---|---|---|
| Meds | 225 | play_meds 240/size, 0 err |
| Cram/Night/Redo | 47 topics; 41/17/13 | play_cram pass |
| Drills | 11 drills + burn math | play_drills 0 err; 75 unscored + 120 scored burn problems verified |
| Sim | 47 modules, 94 checks | play_sim 47/47 both sizes |
| Triage | 30 rounds (tri-01..30) | play_triage PASS |
| Extras | 20 prio, 12 cascades, 25 stops, 6×6 cue; 31 XQ | play_extras 0 err |
| NGN | 47 cases × 6 | playngn 0 err |
| TR/SW | 94 + 94 | playtr 94/94 |
| check.js NEAR | 66 → 61 → 22 | |

Commits this segment: 40509f5 (sim 51/21), af480cb (triage), d878e68 (extras), 8daa52b (ng_ch21b), 0323b3b (play_sim), 891be1e (sw21-34), plus handoff commits.

## Code Analysis / Known issues to fix during integration

- mod_cram "Print / save as PDF" uses `window.print()` — BLOCKED in the artifact frame → swap to artifact `downloads` capability or remove.
- mod_cram assigns NGN item ids at load (`c.id+'-i'+k`); ngn.js previously saved under QRES['undefined'].
- extras: Gx.award per round levels XP very fast (test hit Lv 5 in one run) → consider scaling.
- `tools/playhome.py` times out at the Patient-of-the-moment next button (`#pmq .pager`) — investigate.
- Phone: ECG line in stripHTML monitor draws almost flat (shared styling).
- Triage/extras/meds/drills note some Std facts (not on slides), labeled.

## Files Changed (this segment)

- `plans/specs/code-run-3d-guide.md` — Lia's Code Run 3D brief (copied from upload)
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_3.md` — this file
- Agent commits listed above.

## User Feedback & Preferences (REQUIRED — never omit)

- "ask brief, targeted questions whenever requirements are ambiguous instead of assuming or over-explaining"
- "use babylon lite for game as well"
- Code Run brief "is just a guide" — don't follow role/objective text literally.
- "make sure to perform auto handoff and auto resume once usage limit is reached"
- "this was supposed to be a new chat to minimize usage"
- Earlier (still binding): coins "don't make sense"; reading must not be timed; screenshots + OK before publishing redesigns; KEEP LIST; blueprint focus; uniqueness; don't stop work waiting for answers.

## Where We're Going

1. New chat: attach + clone repo; read CLAUDE.md, this handoff (skim seq 1–2 as needed).
2. Ask Lia (brief, ≤4, one AskUserQuestion call), then keep working while waiting:
   - Engine: Babylon Lite + Three.js fallback / Babylon Lite only / Three.js only
   - Coins: none (earlier preference) / coins that buy hints-shields / as in guide
   - Placement: inside lab / both + downloadable file / standalone
   - Auto-resume: one-off scheduled resume per limit / recurring every 5 h
   - Also pending: scored burn math OK (BM_SCORED, sim b38/39/45 calc checks, ng-b33)? vSim + med calc wanted?
3. Integrate all finished routes into rail, bottom nav, WAYS/home; fix window.print; build; check.js (drive NEAR 22 → 0); run all play*.py at 1512 light + 390 dark; screenshots of new nav to Lia; publish (publish_files patch; retry once); log PROGRESS.md; /handoff; push.
4. Code Run 3D per answers (Babylon Lite feasibility first: npm/jsdelivr check or tsc transpile).
5. Uniqueness audit via fx tags; resource passes; lab generator.

## Risks & Blockers

- Babylon Lite: WebGPU-only; no network for install; headless Chrome WebGPU testing may need `--enable-unsafe-webgpu` and may not work in the sandbox.
- Re-upload Babylon-Lite-master.zip in the new chat if building from source (old container's copy doesn't transfer).
- Usage limits: commit + update handoff after every milestone so a stop loses nothing.

## Open Questions

- The 4 rejected questions above + burn-math scoring + vSim/med calc.

## Quick Start for Next Session

```bash
git clone https://github.com/wingding333/nursing-study-lab /home/claude/hub && cd /home/claude/hub
python3 tools/build.py && node tools/check.js | tail -5
grep -n "rail\|bnav\|WAYS" build/template.html build/focus.js | head
# Next action: ask the brief questions, then wire all new routes into nav and publish.
```
