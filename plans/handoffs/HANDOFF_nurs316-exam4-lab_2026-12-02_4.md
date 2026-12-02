# NURS 316 Exam 4 Lab — nav integrated (19 sections), Lia answered publish/burn-math/engine; bubble-tube hero rejected again, WebGL redo planned

**Date:** 2026-12-02
**Status:** IN PROGRESS
**Bead(s):** none
**Epic:** NURS 316 Med-Surg II Exam 4 Study Lab (exam Tue 2026-12-08) → reusable lab generator
**Chain:** `standalone-82f222b3` seq `4`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-02_2.md` (this chat was started from the seq 2 paste prompt)
**Prior chain:** `HANDOFF_nurs316-exam4-lab_2026-12-02.md` > `HANDOFF_nurs316-exam4-lab_2026-12-02_2.md` > this

Mining pass: Deep (~110K tokens, 40+ tool calls, two parallel chats pushing to the same repo)

---

## Related Handoffs

- `HANDOFF_nurs316-exam4-lab_2026-12-02_3.md` — written by a PARALLEL chat (session_01USpxyKDmmYMVzp5WTbwqwE) on the same chain; not this chat's parent. It holds the Code Run 3D guide decisions and the CLAUDE.md "usage limits" + "questions" rules. Read it too.
- A third chat (session_01USpxyKfYoq4yy69W78ezQM) pushed `90e6e80` (Take-a-break rail item, break timer in all sections, bubble-tube hero draft) and `ab65b7b` (bubble tubes v2 canvas). Its PROGRESS.md lines 128–134 describe that work. It wrote no handoff file.

## Since Last Handoff

Parent (seq 2) "Where We're Going" vs reality:

| Parent step | Result |
|---|---|
| 1. Clone, read docs, `git pull` | Done. Cloned to `/home/claude/hub` (register_repo_root refused that path: managed clone target is `/home/claude/nursing-study-lab`; read CLAUDE.md manually). |
| 2. Integrate meds + cram/night/redo, fix window.print, regression, publish | Integrated + tested + pushed (`b818981`, `0c3bb29`). window.print replaced with downloads capability. `downloads` capability DECLARED on the artifact (new version `1796186833-d016`, same content as 674d). Lia then said "Publish both" — but the publish was NOT executed (she interrupted the next tool call; see Where We Are). |
| 3. Ask Lia (bundle) | Asked via one AskUserQuestion. Answers below. |
| 4. Integrate agent files as they land | Done for triage, extras (prio/cascade/stops/cue), sim (all 47), drills, meds. All agents are finished (per seq 3). |
| 5. 3D Code Run | Not started here. Engine answer: Babylon Lite + Three fallback (seq 3 chat recorded a later, different answer: Babylon + Three.js via npx once package installs are enabled — reconcile, see Open Questions). |
| 6–7 | Not started. |

## Reference Documents

- `CLAUDE.md` — session protocol, usage-limit auto handoff/resume rule, questions rule, hard rules, ADR-1..4
- `PROGRESS.md` — master log, KEEP LIST (lava lamp → bubble tubes per Lia 12/2), binding user decisions (lab ranges, burn math scored)
- `AGENT_BRIEF.md` — sub-agent rules, question schema, blueprint-focus + uniqueness rules
- `plans/specs/code-run-3d-guide.md` — Code Run 3D guide (from parallel chat)
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_3.md` — parallel chat's handoff
- `.claude/skills/handoff/` — handoff procedure (this file follows it)

## The Goal

Finish and publish the complete Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) before the 2026-12-08 exam: every Psych/Pharm-lab section present and reachable from navigation, all questions on blueprint focus and unique across pools, high-quality animated design for ADHD learners (including a realistic, calming sensory bubble-tube hero), then Code Run 3D, then the lab generator.

## Where We Are

- Repo `origin/main` HEAD at handoff start: `ab65b7b` (parallel chat). This chat's commits: `b818981`, `0c3bb29`; this handoff commit adds BM_SCORED=true + this file.
- Live artifact slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`, URL https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1.
  - Live version now `1796186833-d016` = content of `1796169607-674d` + capability declaration `{downloads:{}}`, contract `0.2.100`. Declare needed one retry (first call refused: outside guests invited).
  - NOTHING new published in this chat. PROGRESS.md (parallel chat) says "publish on hold per Lia".
- Lia's AskUserQuestion answers (this chat, ~05:00 UTC):
  1. Publish new nav + Code Run v2 → "Publish both (Recommended)".
  2. Burn math → "Scored".
  3. Off-focus med-drill items (psoriasis drugs, SJS antivirals, pancreatic chemo, liver vitamins) → "they are not as important so I do not need to have much review on these topics." (Interpretation: no new x51a/x21a topics; keep items minimal; do not add more. Possibly trim — ask if unsure.)
  4. 3D engine → "Babylon Lite + Three fallback".
- After the answers I ran `sed -i 's/var BM_SCORED=false/var BM_SCORED=true/' build/mod_drills.js` + build + check + play_drills; Lia interrupted ("doesn't want to proceed… wait"). The sed DID apply (`build/mod_drills.js:290 var BM_SCORED=true;`); dist rebuilt later; play_drills.py with scored mode NOT re-verified in this chat (earlier run already exercised scored mode: 120 scored problems, 0 errors).
- Then Lia: "The bubble header is still terrible and it makes me think that you arent utliziing the proper tools/skills that i gave you. Please adjust to fit the instructions. you are also not follow handoff protocol which is when you are running out of credits- you must perform the handoff procedure". Then she ran `/handoff`.
- Navigation (desktop rail, `build/template.html`), current order on main (parallel chat may have reordered — check `nav.rail` in template): Home · Learn: Guide, Full guides, Compare, Cram sheet · Practice: Quiz bank, Mock exam, NGN cases, Sim lab, Drills, Med drills, Triage · Clinical judgment: Priorities, Cascades, Hard stops, Cue match · Last minute: Night before, Redo missed (+ Take a break added by parallel chat `90e6e80`).
- Rail at 1512×860: scrollHeight 1020 vs clientHeight 793 → rail scrolls (overflow-y:auto). Acceptable; could compact later.
- Phone bottom nav: Home, Guide, Compare, Quiz, Mock, More. "Full" removed from the bar (reachable from Guide and More). `#more` = tile grid built from the rail buttons (`build/mod_nav.js`). PROGRESS says Lia chose "THEIRS + my additions" between this chat's nav and the parallel chat's draft → current main = this chat's nav + parallel chat additions.
- WAYS (home "More ways to study") now 21 tiles (`build/focus.js` WAYS array).
- `node tools/check.js`: 22 NEAR pairs (none from new modules). Examples: qb51-38↔ng-b15-i3 0.44; sw21-21↔tr21-21 0.43; pm50-12↔mk50-03 0.60; pm50-12↔mk51-15 0.47; tr21-21↔mk21-11 0.43; tr21-23↔mk21-12 0.58; tr50-03↔ng-b9-i3 0.44.
- dist/index.html size: 1,794,427 bytes after tubes v2 (was 1,586,611 at seq 1; 1,663,349 after this chat's nav; 1,783,131 after triage/extras).
- Bubble-tube hero (parallel chat): `build/mod_tubes.js` (58 lines, canvas 2D, 4 tubes at x .1/.37/.64/.9, 70 small + 4 big bubbles per tube, 12 s per hue, modes sync/offset via `localStorage n316e4:tubeMode`), `build/css_tubes.css` (40 lines; has broken duplicated selectors like `:root[data-theme=light] :root[data-theme=light] :root[data-theme=light] .mission .ms-right` → those rules never match), `tubesHTML()` in `build/app.js:31`.
- Screenshots of current hero taken: `shots/hero_before_1512_light.png`, `shots/hero_before_1512_dark.png`, `shots/hero_before_390_dark.png` (shots/ is gitignored — regenerate with the script in Code Analysis).
- Scheduled auto-resume trigger: ATTEMPTED (create_trigger run_once_at 2026-12-02T10:45:00Z) → DENIED by auto-mode classifier ("Cowork Scheduled Task Write"). No resume trigger exists from this chat. Lia must approve/allow scheduled-task creation, or create it herself.
- Old 2D Code Run v2 is still in the build (`build/run.js`) and would go live with the next publish (Lia approved "Publish both").

## What We Tried (Chronological)

1. add_repo (push) → OK. Cloned to `/home/claude/hub` per Lia's instruction (colon-entry check clean). `register_repo_root` with that dir → error (must be `/home/claude/nursing-study-lab`). Read CLAUDE.md directly instead.
2. Build + check at start: dist 1,657,967 bytes; 31 NEAR pairs (agents had cut 61 → 31 before seq 3; seq 3 reports 22 later).
3. Located nav: rail + bottom nav are static HTML in `build/template.html`; aria-current logic in `build/app.js:23` (route head vs `data-v`; special cases mockrun→mock, case→ngn; added drill→drills).
4. window.print problem (cram + night views): artifact frame blocks print. Read `describe_capabilities downloads` (types: `save({filename,data})`, allowed extensions include html/pdf/md/txt; errors declined/rate_limited/host_unavailable/unavailable…). Implemented `crDL/crDLShow/crSave` in `build/mod_cram.js`: clone the sheet, open all `<details>`, strip buttons/jump bars, inline all page `<style>`, save `exam4-cram-sheet.html` / `exam4-night-before.html`. Button `.crdl` hidden unless `claude.use('downloads')` resolves non-null. Rejected: removing the button (loses feature); jsPDF (needs CDN lib + layout work).
5. Capability declaration order rule: existing page gaining a capability → declare FIRST, then publish code. Declared `{downloads:true}` on base 1796169607-674d → version 1796186833-d016 (retry after outside-guest refusal).
6. Nav: added rail buttons with inline SVG icons; bottom bar replaced Full with More; new `VIEWS.more` (ADR in mod_nav.js header). Added `.moregrid/.moretile` CSS to shell.css.
7. Regression (this chat): play_meds 240 items/size, 46/46 set scores, 0 errors; play_cram topics 47, redo 11 played/6 cleared, 0 errors; play_drills TOTAL PROBLEMS 0; play_sim2 33/33 but flagged vitals steps (b14,b16,b32,b37,b43,b45…) "overflow step".
8. Investigated sim overflow: offender = ECG `<path>` inside an SVG whose parent has overflow:hidden (right edge 2246 px) → false positive. Fix: `tools/play_sim2.py` OVF now excludes `e.closest('svg')`. Rerun 33/33 clean both sizes. Ch50 sim (14 modules via modified copy) clean. Later play_sim.py (parallel agent) 47/47 clean.
9. playhome.py failed: stale selector `#pmq .pager .btn.primary` (Next patient moved to `#pmnext` in Home bento). Fixed to `#pmnext .btn.primary`. Rerun clean (pm seen 7, 0 errors). "alert rotates False" is expected (20 s rotation > test wait).
10. Other regressions clean: playfocus, playngn (47 cases), playmock, playqb (141 answered, 8 formats).
11. Nav smoke test (`/tmp/nav.py`, not in repo): 22 routes × 2 sizes, no empty views, no overflow, correct aria-current incl. drill-burnmath→drills, meds-mix→meds.
12. Commit/push conflict: origin had moved (parallel chat seq 3 + agent commits). Rebase conflict only in `dist/index.html` → rebuilt dist, continued rebase, pushed `b818981`.
13. Integrated triage (`#triage`, mod_triage.js) + extras (`#prio #cascade #stops #cue`, mod_extras.js line 385). play_extras: prio 20, cascade 12, stops 25, cue 6, both sizes clean; play_triage 30 rounds both sizes PASS; play_sim 47/47. Pushed `0c3bb29`.
14. Sent Lia `shots/nav_desk_meds.png` + `shots/nav_phone_more.png`; AskUserQuestion (4 questions) → answers above.
15. BM_SCORED=true edit + build interrupted by Lia (see Where We Are).
16. Hero redo start: `git pull --rebase --autostash` brought `90e6e80` + `ab65b7b`; read mod_tubes.js + css_tubes.css; loaded `anthropic-skills:frontend-design`; tried scheduling resume trigger (denied); screenshotted current hero (findings below). Stopped for `/handoff`.
17. During handoff evidence gathering: check.js crashed on rAF (see Evidence) → guarded; 22 NEAR pairs confirmed.

## Key Decisions

- Cram/night export = downloads capability saving standalone HTML (prints to PDF from any browser). Rejected: window.print (blocked), remove button, client-side PDF lib.
- Phone overflow = `#more` tile view built from rail buttons at render time (single source of truth = rail markup). Rejected: horizontally scrolling bottom bar (hidden items), popover sheet (focus-trap/escape handling). Trade-off: one more tap.
- Sim overflow test excludes SVG descendants (clipped ECG paths are not layout overflow). Rejected: changing the sim engine's ECG width (owned by sim engine agent; not a real bug).
- Burn math scored (Lia). BM_SCORED=true; sim b38/b39/b45 num checks and ng-b33 Parkland item stay.
- Med-drill off-focus items: no new whole-chapter topics (Lia: low importance).
- Hero redo direction (planned, not built): see Code Analysis "Hero redesign plan". Key choice: WebGL fragment shader (procedural tubes, refraction rim, volumetric glow, spherical bubbles) in a DEDICATED stage column, never behind text. Rejected: tweak current canvas 2D (flat, reads as barcode lines); Three.js inline (670 KB); tubes behind the text (clutter, contrast).

## Evidence & Data

### Regression results (this chat)

| Script | Desk 1512 light | Phone 390 dark |
|---|---|---|
| play_meds.py | 240 items, 46/46 scores, 0 err | same |
| play_cram.py | 47 topics, redo 11/6 cleared, 0 err | same |
| play_drills.py | 0 problems (scored 120 + unscored 75 burn math) | same |
| play_sim2.py (after fix) | 33/33, 0 bad | 33/33, 0 bad |
| play_sim.py | 47/47 | 47/47 |
| Ch50 sim (copy) | 14/14 | 14/14 |
| play_extras.py | prio 20 / cascade 12 / stops 25 / cue 6 | same |
| play_triage.py | 30 rounds, PASS | PASS |
| playhome.py (fixed) | pm seen 7, 0 err | same |
| playfocus.py | 0 err | 0 err |
| playngn.py | 47 cases, 0 bad | 47 |
| playmock.py | 0 err | quick 20, 0 leaks |
| playqb.py | 141, 8 formats | 141 |

### Counts

| Item | Value |
|---|---|
| NEAR pairs | 66 (seq1) → 61 (seq2) → 31 (start here) → 22 |
| Med items | 225 (15 classes × 15) |
| Sim modules | 47 (Ch50 14, Ch51 14, Ch21 19) |
| Triage rounds | 30 (XQ tri-01..30) |
| Extras | prio 20, cascade 12, stops 25, cue 6×6 |
| NGN cases | 47 |
| WAYS tiles | 21 |
| Rail scroll | 1020 / 793 px at 860 h |

### Artifact versions

| Version | What |
|---|---|
| 1796169607-674d | Code Run v1 + railmin (last real content publish) |
| 1796186833-d016 | same content + `downloads` capability, contract 0.2.100 (live now) |

### Commits

| Hash | Author chat | Content |
|---|---|---|
| b818981 | this | nav integration, More view, cram download, test fixes |
| 0c3bb29 | this | triage + clinical-judgment nav, WAYS |
| 90e6e80 | parallel (Kfyo) | Take-a-break rail item, break timer, tube hero draft |
| ab65b7b | parallel (Kfyo) | Bubble tubes v2 canvas, sync/offset modes |
| 027c177 | parallel (KDmm) | Handoff seq 3, Code Run 3D guide, CLAUDE.md rules |

### All 22 NEAR pairs (check.js after rAF fix, Jaccard > 0.42)

| Pair | J | | Pair | J |
|---|---|---|---|---|
| pm50-12 ↔ mk50-03 | 0.60 | | qb50-36 ↔ ng-b1-i3 | 0.44 |
| qb21-57 ↔ ng-b9-i3 | 0.53 | | qb50-36 ↔ ng-b15-i3 | 0.44 |
| qb50-07 ↔ ng-b1-i0 | 0.53 | | qb51-02 ↔ mk51-12 | 0.44 |
| qb21-32 ↔ mk21-11 | 0.52 | | qb51-38 ↔ ng-b1-i3 | 0.44 |
| qb21-24 ↔ ng-b15-i3 | 0.47 | | qb51-38 ↔ ng-b15-i3 | 0.44 |
| qb21-57 ↔ ng-b15-i3 | 0.47 | | qb21-24 ↔ ng-b9-i3 | 0.44 |
| qb21-57 ↔ ng-b18-i4 | 0.47 | | qb50-28 ↔ ng-b10-i1 | 0.44 |
| qb51-15 ↔ ng-b9-i3 | 0.47 | | qb21-37 ↔ mk50-10 | 0.43 |
| pm50-12 ↔ mk51-15 | 0.47 | | qb21-20 ↔ mk51-12 | 0.42 |
| qb51-17 ↔ ng-b22-i3 | 0.46 | | qb50-10 ↔ mk50-05 | 0.42 |
| qb51-17 ↔ ng-b26-i2 | 0.46 | | | |
| qb51-17 ↔ ng-b27-i3 | 0.46 | | | |

- Hotspots: `ng-b15-i3` (5 pairs), `ng-b9-i3` (3), `qb51-17` (3), `qb21-57` (3). NGN i3 items likely share a generic stem template ("Which finding requires immediate follow-up…") → rewrite the stem wording per case rather than the fact; many may be stem-template collisions, not fact duplicates. Check `fx` tags before rewriting.
- check.js other output: NGN cases 47 [], cross-pool dup ids 0, no LONGEST-GIVEAWAY lines.

### check.js crash found at handoff time

- After `ab65b7b`, `node tools/check.js` crashed: `ReferenceError: requestAnimationFrame is not defined` (mod_tubes.js calls rAF at load; check.js runs the bundle in Node). Fixed in this handoff commit: `if(typeof requestAnimationFrame==="function")raf=requestAnimationFrame(loop)` in `build/mod_tubes.js`. Any new hero module must keep this guard (or not start loops at load).

### Current hero critique (from shots/hero_before_*)

- Tubes are thin 46–54 px poles spread across the full hero, behind the headline and behind the stats glass panel → read as barcode stripes; frosted panel hides two of four tubes.
- Hero height ~296 px; tube tops cut off at the top edge on one tube; no visible base/LED housing → not recognizable as bubble tubes.
- Light mode: whole hero washed pink (room tint applied full-width) and the stats panel turns muddy mauve.
- Flat: no refraction, no glass thickness, bubbles are uniform dots; big bubbles nearly invisible.
- CSS bug: tripled selectors in css_tubes.css lines 11, 23, 35, 40 never match.

## Code Analysis

### Hero redesign plan (not built; follow frontend-design skill: plan → review vs brief → build → screenshot critique)

- Subject: sensory-room bubble tube (Lia's recording; reference YouTube SKH747ndXX4 "SensoryMoon"). Job: calm, realistic, slow color fades; must not compete with countdown text. Audience: nursing students with ADHD.
- Layout (desktop ≥ 1100 px): three columns `ms-left (text + CTAs) | .tubes stage | ms-right (goal ring, streak, XP)`. Stage ~34% width, full hero height, its own dark "room" panel with rounded corners in dark mode; in light mode a pale frosted window with tubes still lit. Tubes fully visible: base housing + cap inside frame. Text never over tubes.
  ```
  [ 7 days to go        ] [ |o| |o| |o| ] [ ring  streak  XP ]
  [ Start sprint  pills ] [ |o| |o| |o| ] [ goal 15/25/40    ]
  ```
- Phone (< 820 px): stage becomes a band above the text (height ~140 px), 3 tubes.
- Renderer: WebGL1 fragment shader on a canvas in the stage. Per pixel: for each of 3 tubes test x within tube; cylinder normal from x → Fresnel rim + 2 specular streaks; water color = LED hue with height falloff (exp) + scattering; bubbles procedural: loop 40 per tube, y=fract(seed+t·speed), x wobble sin, sphere shading (rim + highlight), slight refraction offset; floor reflection (mirror y, blur via lower alpha); back-wall glow (radial). Render at ≤ 1.0 dpr, pause when off-screen/hidden; calm + reduced motion → static frame. Fallback if no WebGL: existing 2D canvas (keep `TUBES` logic) or static CSS gradient tubes.
- Colors: sensory palette hues 330 → 285 → 230 → 190 → 150 → 45, 12 s hold + ease (reuse `hueAt`).
- Light theme: stage background #EEF0FA-ish with soft hue tint only inside the stage; text colors unchanged.
- Fix tripled selectors in css_tubes.css when rewriting.
- KEEP LIST items in the hero (countdown, sprint CTA, goal ring, streak/XP, calm mode) stay; only positions change → before/after screenshots + short clip to Lia before publishing.
- "Proper tools/skills Lia gave": uploaded resource repos (open-design skills: motion-design, shader-dev, canvas-design, emilkowalski-motion, frontend-design, creative-director; hallmark sloplint; impeccable) lived in `/home/claude/res` of an OLD container and are NOT in the repo. Available here: `anthropic-skills:frontend-design`, `frontend-design:frontend-design`, `feima-design:*` (incl. feima-design-critique, feima-design-edit). Next chat: load frontend-design + use feima-design-critique for a second opinion; ask Lia to re-upload open-design (shader-dev, motion-design) if she wants those used, or copy them into `resources/` in the repo so they persist.

### Screenshot script used (recreate as tools/shot_hero.py)

```python
# chromium args: --no-sandbox --use-gl=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist
# sizes: (1512,860,'light'),(1512,860,'dark'),(390,844,'dark'); init: localStorage n316e4:intrOn=false
# goto dist/index.html#home, wait 3500 ms, element screenshot '.mission' → shots/hero_<tag>_<w>_<scheme>.png
```
Console shows `net::ERR_TUNNEL_CONNECTION_FAILED` (Google Fonts blocked offline) — harmless.

### Cram download (build/mod_cram.js ~472)

- `crDL()` memoizes `window.claude.use('downloads')` (null when absent). `crDLShow()` unhides `.crdl` buttons in `VIEWS.cram.after` / `VIEWS.night.after`. `crSave(kind)` handles declined/rate_limited (silent), host_unavailable (button text), others (hide buttons).

### Nav

- Rail + bottom nav: `build/template.html` lines ~17–40. aria-current: `build/app.js:23`. More view: `build/mod_nav.js`. Styles: `.moregrid/.moretile` end of `build/shell.css`.

## Files Changed

### This chat (committed b818981, 0c3bb29)
- `build/template.html` — rail entries (cram, sim, drills, meds, triage, prio, cascade, stops, cue, night, redo), bottom nav More
- `build/app.js` — aria-current drill→drills
- `build/focus.js` — WAYS +11 tiles
- `build/mod_nav.js` — NEW `#more` view + ADR
- `build/shell.css` — .moregrid/.moretile
- `build/mod_cram.js` — print → downloads save
- `tools/play_sim2.py` — OVF ignores SVG descendants
- `tools/playhome.py` — Next patient selector `#pmnext`
- `dist/index.html` — rebuilt

### This handoff commit
- `build/mod_drills.js` — `var BM_SCORED=true` (Lia: Scored)
- `build/mod_tubes.js` — guard requestAnimationFrame so check.js runs in Node
- `dist/index.html` — rebuilt
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_4.md` — this file

## User Feedback & Preferences (REQUIRED — never omit)

- "The bubble header is still terrible and it makes me think that you arent utliziing the proper tools/skills that i gave you. Please adjust to fit the instructions."
- "you are also not follow handoff protocol which is when you are running out of credits- you must perform the handoff procedure" → run `/handoff` (repo skill) BEFORE usage runs low; don't wait to be told.
- Publish question → "Publish both (Recommended)" (new nav + Code Run v2).
- Burn math → "Scored".
- Off-focus med items → "they are not as important so I do not need to have much review on these topics."
- Engine → "Babylon Lite + Three fallback".
- From parallel chats (PROGRESS/seq 3, same day): bubble tubes replace lava lamp; slow color cycling; follow theme (light header with dark text in light mode, dark room in dark mode); calm/reduced motion = off; v1 "not realistic or calming enough"; reference SensoryMoon video; coins = "Ask the charge nurse" points spent on one big easy HINT; question + 3 answers readable while running; Code Run in lab + downloadable file; wants 3 PLAYABLE Code Run options before any publish; "ask brief, targeted questions whenever requirements are ambiguous"; "this was supposed to be a new chat to minimize usage"; auto handoff + auto resume at usage limits.
- Standing: don't stop work waiting for answers; screenshots + OK before publishing redesigns; KEEP LIST; blueprint focus; uniqueness; neutral tone; document ADRs; ADHD-grade visuals.

## Where We're Going

1. New chat: clone, read CLAUDE.md, THIS file, seq 3, PROGRESS.md tail (lines 120+). `git pull --rebase --autostash` (other chats push).
2. Ask Lia to allow scheduled tasks (resume trigger was denied) — or have her create it. Then schedule the 5-h resume per CLAUDE.md before long steps.
3. Hero: load `anthropic-skills:frontend-design` (and feima-design-critique for review). Write the 5-part plan (color/type/layout/principles) and review vs brief; build WebGL bubble-tube stage per plan above in `build/mod_tubes.js` + `build/css_tubes.css` (fix tripled selectors); screenshots light/dark/phone + a short clip (playwright video) → send to Lia; wait for OK; meanwhile continue other steps.
4. Publish decision: Lia said "Publish both" (nav + Code Run v2) in this chat, but PROGRESS (parallel chat) says publish on hold and she wants 3 playable Code Run options before publishing the game. Confirm in one question: publish nav now with the current (or old lava?) hero, Code Run v2 included? Then `publish_files` patch of dist/index.html to slug (base_version 1796186833-d016 unless changed; retry once for outside guests).
5. Verify scored burn math: `python3 tools/play_drills.py` (BM_SCORED=true).
6. Drive NEAR 22 → 0 (pairs listed in Where We Are).
7. Code Run: 3 playable options (world + question format) per seq 3 + code-run-3d-guide.md; engine Babylon Lite + Three fallback (needs package installs/network → Lia enabling).
8. fx-tag uniqueness audit; resource passes; lab generator.

## Risks & Blockers

- Three chats pushed to the same repo today → always `git pull --rebase --autostash` before work and before push; dist conflicts → rebuild dist.
- Scheduled-task creation denied by classifier → no auto-resume.
- Network/package installs off → Babylon/Three via npm not possible until Lia enables; jsdelivr lazy-load works only in the artifact.
- Exam 2026-12-08 (6 days): unpublished work (19-section nav, meds, sim, triage, extras, cram) is not visible to Lia's study until a publish.
- Open-design/hallmark/impeccable resources not in this container.
- Cram download untested in the real artifact frame (Playwright has no `window.claude`, so `.crdl` stays hidden locally). After publishing, open #cram in claude.ai and confirm the button appears and saves.
- Old NGN results saved before mod_cram's id fix live under `QRES['undefined']` and cannot be recovered (seq 2 note; still true).

## Open Questions

- Publish now (nav + all sections) with which hero (current tubes v2 / old lava / new WebGL after OK)? Include Code Run v2 or wait for 3 playable options?
- Engine: this chat "Babylon Lite + Three fallback" vs seq 3 "Babylon + Three via npx" — same intent? Confirm when package installs are on.
- Trim the off-focus med items, or just leave them?
- Re-upload open-design skills (shader-dev, motion-design) into the repo `resources/`?
- Tube color mode: sync vs offset (parallel chat sent clips; unanswered).

## Quick Start for Next Session

```bash
# Restore
git clone https://github.com/wingding333/nursing-study-lab /home/claude/hub && cd /home/claude/hub
sed -n 1,80p CLAUDE.md; ls plans/handoffs/; sed -n 120,200p PROGRESS.md

# Key files
build/mod_tubes.js build/css_tubes.css build/app.js (tubesHTML, VIEWS.home) build/shell.css (.mission ~470)

# Verify
python3 tools/build.py && node tools/check.js | tail -3
python3 tools/play_drills.py | tail -2

# Next action
# Load frontend-design skill, plan + build WebGL bubble-tube stage, screenshot, send to Lia.
```

PASTE THIS INTO YOUR NEXT SESSION:
------------------------------------------------------------
attach repo wingding333/nursing-study-lab (push access) and clone it to /home/claude/hub.
Read `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_4.md` (seq 4, standalone-82f222b3)
and continue from "Where We're Going".
1. Read CLAUDE.md, then seq 3 handoff, then PROGRESS.md (lines 120+).
2. Run: python3 tools/build.py && node tools/check.js | tail -5
3. git pull --rebase --autostash; start with step 3 (WebGL bubble-tube hero, frontend-design skill).
------------------------------------------------------------
