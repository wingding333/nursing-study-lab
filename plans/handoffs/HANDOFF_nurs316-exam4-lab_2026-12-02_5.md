# Exam 4 lab: bubble hero shipped, all pools audited, 7 agents still running (Code Run 3D, accuracy, XQ, concept map, cleanup, desktop Studio generator)

**Date:** 2026-12-02
**Status:** IN PROGRESS
**Bead(s):** none
**Epic:** NURS 316 Exam 4 Study Lab → reusable lab generator (desktop program)
**Chain:** `standalone-82f222b3` seq `5`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-02_4.md`
**Prior chain:** `HANDOFF_nurs316-exam4-lab_2026-12-02_3.md` (parallel chat) > `..._4.md` > this

---

## Since Last Handoff

- Parent step 3 (hero): tubes were rebuilt twice (WebGL tube stage, then soap bubbles) and Lia rejected both; final = dense LED-lit sensory-tube bubble field from her photo. Lia: "Good continue." SHIPPED.
- Parent step 4 (publish): Lia answered "everything" (Code Run included, keep improving the game). Published version `1796212251-975e` (1 retry for outside guests).
- Parent step 5 (scored burn math): verified by regression agent (play_drills: 120 scored + 75 unscored, default scored).
- Parent step 6 (NEAR 22 → 0): DONE. check.js `near-dup pairs 0`, `cross-pool dup ids 0`.
- Parent step 7 (Code Run): v3 (2D) built + tested; Lia: "Still looks rudimentary and not up to par" → 3D Three.js rebuild agent running. New heart rules (below).
- Parent step 8 (fx-tag audit, lab generator): fx audit done for all chapter pools; lab generator agent running, scope changed to a desktop program ("Study Lab Studio").
- Scheduled resume trigger: NOT attempted again this chat (was denied in seq 4). Still no auto-resume.
- New: `desktop` capability declared on the lab artifact → installable as Mac/Windows app from the Claude desktop app.

## Reference Documents

- `CLAUDE.md` — protocol, hard rules, ADR-1..4, NEW parallel-agents rule (lead added 12/2)
- `PROGRESS.md` — master log (tail has every 12/2 seq 5 entry), KEEP LIST, binding decisions
- `AGENT_BRIEF.md` — sub-agent rules + question schema
- `plans/specs/hero-bubbles.md` — hero spec + ADR-5 + revision notes
- `plans/specs/code-run-3d-guide.md` — 3D Code Run brief (the 3D agent follows it)
- `plans/specs/desktop-capability.md` — NEW: condensed `desktop` / `sample` / `downloads` capability API (contract 0.2.100)
- `plans/specs/lab-generator.md` — being written by the generator agent

## The Goal

Finish the NURS 316 Exam 4 Study Lab (Ch 50 Liver, Ch 51 Biliary/Pancreas, Ch 21 Skin/Burns) before the exam on Tue 2026-12-08: every section reachable, every question on its topic's blueprint focus, unique and factually correct, with a polished animated design for ADHD learners, including a real 3D Code Run. Then turn the engine into a Mac/Windows PROGRAM ("Study Lab Studio", a claude.ai artifact installed as a desktop app) that generates labs like this one for Lia's other classes (NURS 318 psych next) from slides, using Claude (`sample` capability) to write content.

## Where We Are

- Repo `origin/main` HEAD `b84bec2`. Working tree has UNCOMMITTED edits from running agents (Ch 51/21 accuracy, XQ, map, run) — do NOT `git add -A`; agents commit their own files.
- Live artifact slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`, URL https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1.
  - Live version `1796223276-7bfa` = content of `1796212251-975e` (bubble hero + all sections + Code Run v2 2D) + capabilities `{downloads:{}, desktop:{}}`.
  - NOT yet live: all 5 audit agents' rewrites (≈155 chapter items + ~17 accuracy fixes so far), regression fixes, Code Run v3, mod_install.js. These need a publish; Code Run must get Lia's screenshot OK first (redesign rule).
- `dist/index.html` 1,985,086 bytes at handoff (1,793,504 at bubble v2; 1,866,512 after audits + Code Run v3; grows with agents' work).
- check.js at last lead run: `NGN cases 47 []`, `cross-pool dup ids 0`, `near-dup pairs 0`.
- Lead regression after first agent wave: play_nav 0 problems (desk 58 checks, phone 45), playrun FAILS 0, playqb 141/141 both sizes, playngn 47/47 both, playmock 50+20 0 leaks; hero shots 4/4 errors 0.
- Hero: `build/mod_bubbles.js` (WebGL, 5 depth layers, grid-cell bubbles) + `build/css_bubbles.css`; container from `tubesHTML()` in `build/app.js` → `<div class=bubbles><canvas class=bubcv>`. Old `mod_tubes.js`/`css_tubes.css` deleted.
- Hero text changes: eyebrow "NURS 316 Exam 4 on Tuesday, Dec 8" (sentence case), sub "Liver, biliary and pancreas, skin and burns", solid countdown numeral (no gradient), `.ms-go` pulse removed, progress panel 82% surface + blur.
- Desktop: `build/mod_install.js` (NEW, lead) adds "Install as app"/"Open app" buttons to `nav.rail` and `.moregrid` when `desktop.install.state()` is available/installed; inside the installed app draws a 256 px bubble icon via `desktop.app.dock.setIcon`. CSS for `.instbtn` appended to css_bubbles.css. play_nav still 0 problems with it.
- Code Run rules (binding, Lia 12/2): 5 hearts; hearts lost ONLY for wrong answers (gates + boss); obstacles cost −50 points + streak reset at EVERY speed; boss correct +1 heart up to 5.
- Code Run v3 (2D, commit b04bfbb) is in run.js now; 3D agent is replacing it (keeps v3 as WebGL/CDN fallback).

### Agents (background, launched this chat)
| Agent | Owns | Status at handoff |
|---|---|---|
| Ch 51 uniqueness audit | ch51 pools | DONE 60ae22f (49 rewrites) |
| Ch 50 uniqueness audit (+follow-ups) | ch50 pools + pm_all.js | DONE eeb18d2, 8994bec, e62917c |
| Ch 21 uniqueness audit | ch21 pools | DONE f26892e (53 rewrites) |
| Code Run v3 (2D) | run.js, css_run.css, playrun.py | DONE b04bfbb |
| Full regression | shell/app/nav/mod_* , tools/ | DONE 4712f84 |
| Ch 50 accuracy audit | ch50 pools, pm_all.js, guide_ch50, cmp_ch50 | DONE 2a595fb (17 fixes) |
| Code Run 3D (Three.js 0.170.0) | run.js (+run3d.js), css_run.css, playrun.py | RUNNING |
| Ch 51 accuracy audit | ch51 pools, guide_ch51, cmp_ch51 (not pm_all) | RUNNING |
| Ch 21 accuracy audit | ch21 pools, guide_ch21, cmp_ch21 (not pm_all, not mod_drills) | RUNNING |
| XQ pools audit | mod_meds*, mod_sim*, mod_triage, mod_extras, mod_drills, mod_cram, rf_data, intr_data | RUNNING |
| Concept map #map | mod_map.js, css_map.css, play_map.py, template.html, mod_nav.js, focus.js | RUNNING |
| Cleanup + perf | app.js, shell.css, ui.js, home2.js, glance.js, qengine.js, qbank.js, ngn.js, mock.js, intr.js, cmp.js, build.py, check.js, fix1-4.py, shoot/shots2/shots3/shotpm.py | RUNNING |
| Lab generator → Study Lab Studio | generator/, plans/specs/lab-generator.md, plans/specs/studio-*.md | RUNNING (scope update sent) |

Agents do not survive a new chat. If any is not reported done in PROGRESS.md / git log, re-launch it with the same ownership (prompts summarized in Code Analysis).

## What We Tried (Chronological)

1. Session start: add_repo push, cloned to `/home/claude/hub` (register_repo_root refused that path again; read CLAUDE.md manually). Build OK, 22 NEAR.
2. Loaded `anthropic-skills:frontend-design`; wrote plan `plans/specs/hero-bubble-tubes-webgl.md` (tokens, layout, ADR-5) and built WebGL tube STAGE (3 tubes in a middle column: housing, LED ring, cylinder Fresnel, speculars, 34 bubbles + 26 aerator stream, floor reflection). Shots v1/v2 looked realistic-ish. → Lia: "forget the tubes it looks terrible … just a bubble background with varied colors and bubble sizes."
3. Soap-bubble field (40 iridescent bubbles 8–68 px, rise + sway, dimmed behind text) b1. Sent shots. → Lia: "look like the bubbles inside the sensory tubes, just no tubes … relaxing."
4. Lit-water version (3 LED zones, aerator streams, 78→114 bubbles). Mid-way Lia: "bubbles more 3d and realistic. the graphics were better with the other bubbles." → s3/s4: 3D air bubbles (refracted inverted water inside, dark band, iridescent Fresnel rim, two speculars, LED underglow).
5. Lia sent her purple LED tube photo (dense small glowing bubbles, dark water, depth blur). → s5/s6: grid-cell layered field (one bubble per cell per layer, per-column speed, 4 sharp layers + 1 bokeh, glow halo, near-black water + LED haze, slow hue cycle). Sent clips. Lia: "Good continue." Published.
6. Publish: publish_files → refused "outside guests" first time; retry OK → `1796212251-975e`. Warning: platform wrapped the doc in a base style (14px system font) — harmless.
7. Lia "Run all agents so it gets fixed" → 5 agents (3 chapter uniqueness audits, Code Run improvements, full regression). Server restarted mid-run; agents auto-resumed from transcripts.
8. Agent findings routed: pm21-08/pm21-01 collisions → Ch 50 agent (owns pm_all); ng-x50a off-focus → rebuilt as hepatitis A case; ng-b10-i0 off-focus → rejection baseline step.
9. Code Run v3 screenshots sent → Lia: rudimentary; obstacles cost points; hearts only for wrong answers; 5 lives. → 3D agent launched.
10. Lia: "keep as many agents running to finish the project asap" → 7 more agents (accuracy ×3, XQ, concept map, cleanup/perf, lab generator). Rule added to CLAUDE.md.
11. Lia asked for a way to open the lab without the chat, as a Mac/Windows app, and said the goal is a program that generates study programs. Checked `describe_capabilities`: `desktop` (Install as app from Claude desktop app; fs/processes with full-access) + `sample` (ask Claude, no API key). Declared desktop on the lab (version 1796223276-7bfa). Wrote mod_install.js + desktop-capability.md. Sent generator agent the Studio scope.
12. Lia: "At a good point initiate a handoff" → this file.

## Key Decisions

- Hero = WebGL shader (ADR-5): grid-cell layout gives ~1,500 bubbles at 5 lookups/pixel (vs 78–114 bubble tests per pixel in earlier versions). Rejected canvas 2D (flat, per-bubble gradients), CSS elements, Three.js for the hero (~670 KB).
- Hero colors: one LED color at a time with 3 zones offset by 0.35 step (photo shows single color; slight variation keeps "varied colors"). HUES 285→320→232→190→160→45, 12 s per step, eased last 30%.
- Hero dims to 45% behind text column (desktop), 60% phone; calm + reduced motion → one still frame.
- Code Run 3D engine = Three.js 0.170.0 via `import()` from cdn.jsdelivr.net/npm (artifact CSP allows it), loaded only on #run; v3 2D stays as fallback. Rejected Babylon Lite (WebGPU-only, bundler), inline three (page size).
- Desktop app path = claude.ai artifact + `desktop` capability (not Electron/Tauri): no code signing, auto-updates on publish, Claude access through `sample` without an API key. Trade-off: requires the Claude desktop app and sign-in; full-access only for artifacts of the person's own org.
- Med-vit alcohol-withdrawal items under x50a (med-vit-b4, b5, h2, h4, g1) left as is: Lia earlier said off-focus med topics "are not as important".
- PM pool single-owner rule: only the Ch 50 agent edits pm_all.js; other agents report pm issues.
- No downloadable file until the lab is finished (Lia).

## Evidence & Data

### Hero iterations
| Tag | Approach | Lia verdict |
|---|---|---|
| before | canvas 2D tubes (parallel chat) | "still terrible" (seq 4) |
| v1/v2 | WebGL tube stage, middle column | "forget the tubes it looks terrible" |
| b1 | soap bubbles, 40, iridescent | wanted sensory-tube bubbles |
| s1/s2 | lit water + aerator streams | "more 3d and realistic; other bubbles were better" |
| s3/s4 | 3D refracting bubbles | superseded by photo |
| s5/s6 | dense LED grid-cell field | "Good continue" → shipped |

### Artifact versions (slug e49dcf53…)
| Version | Content |
|---|---|
| 1796169607-674d | seq 2 last publish |
| 1796186833-d016 | + downloads capability |
| 1796212251-975e | bubble hero + all sections + Code Run v2 |
| 1796223276-7bfa | + desktop capability (same content) — LIVE |

### Audit totals
| Chapter | Items audited (uniqueness) | Rewritten | Accuracy |
|---|---|---|---|
| 50 | 361 | 48 + ng-x50a case + ng-b10-i0 + pm21-01/08 | 220 checked, 17 fixed (2a595fb) |
| 51 | 315 | 49 | running |
| 21 | 401 | 53 | running |
NEAR pairs: 22 → 0. Dup ids 0.

### Ch 50 accuracy fixes (2a595fb)
- Female creatinine range 0.6–1.2 → 0.5–1.1: qb50-25, ng-b2, ng-b9 (baseline 1.2 now H), pm50-11, guide b3/b9/b11, cmp m50b.
- Cites: tr50-04 S57–58→S59; tr50-17 S51→S52; tr50-22 ALT/AST "fall late" → Std.
- Std markers added: qb50-03, qb50-09, pm50-02, cmp m50c.
- sw50-03 age 60→58 (HCV 1945–1965 cohort ambiguity). ng-b10-i5 PT range wording.
- Slide 19 (encephalopathy stages II–III) exists only in the .smart.txt source.

### Regression (4712f84, all 0 errors)
play_nav desk 58/phone 45 checks; play_cram; play_drills (47 drills, burn math 120 scored + 75 unscored); play_extras; play_meds 240; play_sim 47; play_sim2 33; play_triage 30; playfocus; playintr; playmock 50+20; playngn 47; playhome; playqb 141; playtr 94.
Bugs fixed: mod_cram.js:476 crDL sync throw; shell.css:104 `.kc` overflow-wrap (phone 411 px in 390 view, topic b28); play_drills.py:78 scored default; playhome.py:16 intrOn init.

### Code Run v3 (b04bfbb) notable
Normal obstacles −50 pts (now binding for all speeds), pause menu with End run, wrong answer waits for Continue, keys A/B/C/1/2/3, arrows, P/Esc, swipe/tap thirds, phone stage 460–560 px, summary + Review these. Known gap: ambulance "slide" obstacle in middle lane can hide gate panel.

### Commits this chat
| Hash | Summary |
|---|---|
| bdf9482 | bubble background v1 (tubes removed), shot_hero tool, spec |
| 91da540 | bubble v2 LED field |
| 932c804 | PROGRESS publish + agents |
| 60ae22f | Ch 51 uniqueness |
| eeb18d2 | Ch 50 uniqueness |
| f26892e | Ch 21 uniqueness |
| b04bfbb | Code Run v3 |
| 8994bec | ng-x50a hep A case, fx tags, pm21-01/08 |
| e62917c | ng-b10-i0 rejection baseline |
| 4712f84 | regression + play_nav |
| b55e21d | dist rebuild |
| 94fc63c / a3808e9 | PROGRESS, CLAUDE.md parallel rule |
| 2a595fb | Ch 50 accuracy |
| b84bec2 | mod_install.js + desktop-capability.md |

## Code Analysis

- `mod_bubbles.js`: `layer(p,c,rmin,rmax,spd,blur,pres,seed)` returns vec2(rim/body alpha, highlight); 5 calls in main (bokeh c=62; sharp c=15/21/29/44). JS `draw(ms)` sets uR, uT, uD (dark), uS (dpr × 0.75 on <600 px), uV (text column fraction), uBg (computed hero bg), uC0..2 (hueAt(ms + i×STEP×.35)). Loop pauses when hidden/off-screen; `still` key re-renders a still frame on theme/size change in calm mode.
- `tools/shot_hero.py <tag> [--video]`: shots/hero_<tag>_<w>_<scheme>.png (+ .webm 12 s); swiftshader GL flags.
- `mod_install.js`: guarded on `window.claude.use`; `st(state)` re-renders buttons; in installed window `d.app.dock` exists → setIcon only.
- Capability order rule: existing page gaining a capability → declare first, then publish code.
- Agent prompt pattern (re-use if relaunching): repo path, read AGENT_BRIEF + PROGRESS rules, explicit OWN list, forbidden files, tests to pass, `git pull --rebase --autostash`, commit only owned files (never dist/index.html), co-author line, push with `-c push.negotiate=true`, no publish, terse report.
- 3D agent testing trick: `npm pack three@0.170.0` in /tmp and Playwright route `**/cdn.jsdelivr.net/npm/three@0.170.0/**` → local file.

## Files Changed

### Source (lead)
- build/mod_bubbles.js, build/css_bubbles.css — hero (new); build/mod_tubes.js, build/css_tubes.css — deleted
- build/app.js — tubesHTML markup, eyebrow/sub copy
- build/mod_install.js — desktop install button + icon (new)
### Tests/tools
- tools/shot_hero.py (new)
### Docs
- plans/specs/hero-bubbles.md, plans/specs/desktop-capability.md (new); CLAUDE.md parallel rule; PROGRESS.md entries
### Agents
- See commits table; plus running agents' files (ownership table).

## User Feedback & Preferences (REQUIRED — never omit)

- "forget the tubes it looks terrible. you are failing. it should just be a bubble background with varied colors and bubble sizes"
- "i want it to look like the bubbles inside the sensory tubes, just no tubes. this is supposed to a relaxing visual"
- "bubbles more 3d and realistic. the graphics were better with the other bubbles" + photo of purple LED tube (dense small glowing bubbles)
- "Good continue." (hero approved)
- Publish: "everything. but we still need to modify code run. that does not mean its the final version. still work on improvements for game."
- "Run all agents so it gets fixed."
- Code Run v3: "Still looks rudimentary and not up to par in terms of graphics and design. Obstacle should cost points- hearts are only for questions wrong and honestly you should have 5 lives"
- "A part of your critical instructions was to keep as many agents running to finish the project asap"
- "I also need a way to click into the lab without pulling up the chat? … available as an app or software I can download?"
- "I don't want a downloadable file until it's finished. I would prefer the Mac/windows app- the goal is to make this a program or software for generating this kind of study program"
- "At a good point initiate a handoff"
- Standing: neutral tone, no filler; ask brief targeted questions; never stop work waiting for answers; screenshots + OK before publishing visual changes.

## Where We're Going

1. New chat: clone to /home/claude/hub, read CLAUDE.md, this file, PROGRESS.md tail. `git pull --rebase --autostash`. Check `git log` for agent commits listed RUNNING above; re-launch any that did not land (same ownership).
2. When the 3D Code Run lands: build, run playrun.py, look at shots/run3d_*.png + mp4s, send Lia 6 best shots + clips, get OK.
3. Integrate accuracy (51, 21), XQ, map, cleanup results: build, check.js (must stay 0 NEAR/0 dup), run every tools/play*.py + play_map.py at both sizes; send concept-map screenshots for OK.
4. Publish everything to slug e49dcf53… (base version 1796223276-7bfa or newer; retry once on outside-guest refusal). Then verify in claude.ai: Install as app button, cram download button.
5. Study Lab Studio: review generator agent's app; publish as a NEW artifact, then declare `{desktop:{}, sample:{}, downloads:true}`; send Lia install steps; test generating the NURS 318 sample course.
6. Ask Lia to allow scheduled tasks so the 5-h auto-resume trigger works.

## Risks & Blockers

- Exam is 2026-12-08: audit fixes are not live until the next publish — publish as soon as Code Run 3D is OK'd (or publish without changing run.js if the 3D look is not approved quickly: Code Run v3 is already better than live v2).
- Many agents share one working tree: never `git add -A`; rebuild dist after pulls; dist conflicts → rebuild.
- 3D Code Run needs network on first load (jsdelivr); verify in the real artifact frame.
- `full-access` desktop permission is refused for artifacts outsiders wrote in; the lab has invited outside guests — keep Studio a separate, owner-only artifact.
- No auto-resume trigger (classifier denied in seq 4).

## Open Questions

- Lia's OK on Code Run 3D and concept map look (pending builds).
- Should the Exam 4 lab app request any desktop permissions (notifications for study reminders, menu-bar)? Currently none.
- Studio: which classes first (NURS 318 psych assumed), and whether Lia wants generated labs published as artifacts automatically (needs a separate publish flow — page cannot publish artifacts itself).

## Quick Start for Next Session

```bash
cd /home/claude && git clone --depth 1 https://github.com/wingding333/nursing-study-lab hub   # after add_repo
cd hub && git log --oneline -25 && python3 tools/build.py && node tools/check.js | tail -3
cat plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-02_5.md
tail -30 PROGRESS.md
python3 tools/play_nav.py | tail -1; python3 tools/playrun.py | tail -1
```
Key files: build/run.js, build/mod_bubbles.js, build/mod_install.js, generator/, plans/specs/desktop-capability.md
