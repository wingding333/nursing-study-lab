# Code Run V39 glass/graphics build published then rolled back; mock exams fixed (V40/V41); nurse .glb loader in progress

**Date:** 2026-12-07
**Status:** IN PROGRESS (live V41 stable; exam is 12/8/2026; V39 visual build parked on branches; nurse model WIP unfinished)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 study lab (exam 12/8/2026)
**Chain:** `standalone-82f222b3` seq `25`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-07_2.md` (seq 24)
**Prior chain:** ... > `HANDOFF_nurs316-exam4-lab_2026-12-06_5.md` (seq 22) > `HANDOFF_nurs316-exam4-lab_2026-12-07.md` (seq 23) > `HANDOFF_nurs316-exam4-lab_2026-12-07_2.md` (seq 24) > this

Chain note: this interactive session started 2026-12-06 ~12:44 UTC with the bare message "`plans/handoffs/` in your `nursing-study-lab` repo" (no paste prompt), read seq 22 as the newest file and continued from its "Where We're Going". Scheduled sessions wrote seq 23 and 24 (V37, V38 charge-nurse coins) on `main` while this session ran. This file takes the next free number (25) and names seq 24 as parent so the chain stays linear. The session's own starting point was seq 22.

Mining pass: Deep (about 250k tokens, about 110 tool calls, 8 background agents, 4 publishes, 1 rollback).

---

## Stale References

- Parent seq 24 "Nothing else in the backlog is actionable without Lia ... a further scheduled run should not invent new features the day of the exam" — superseded: Lia drove a large Code Run visual round and a mock-exam fix round on 12/6-12/7 (see below).
- Parent seq 24 "live V38" — live is now V41 (`1796686320-1da1`), which is V38 + mock fixes only (see Evidence).
- Parent seq 22 "shared working checkout sits on `sims-patient`" and worktrees `/home/claude/wt-burn`, `wt-import`, `wt-tools`, `wt-int` — not present in this container; this session created different worktrees (listed under Quick Start). `wt-run2` was reused name (branch `coderun-polish2`).
- `tools/test_run_segplan.js` — was briefly on `main` but tests V39 code (`/*PLAN-BEGIN*/` markers in run.js); removed from `main` in commit 8186cd0. It lives on branch `v39-glass` and `coderun-fun`.
- Identifiers from parent still present: `RUN_CN_COST`, `runCNGain`, `rs-cn`, `run-cnbtn` (checked in the merged build).

## Related Handoffs

- None outside the chain. Seq 23 and 24 were written by scheduled sessions in parallel with this one and are chain siblings of this session's work (V37/V38 charge-nurse coins).

## Since Last Handoff

- Parent seq 24 item 1 (get Lia's real-device feedback on V38): she gave it, in volume. The V36-V39 visual rounds are all her feedback ("looks too plain", "10% match to the zip graphics", "not glass like", "runner still so blocky").
- Parent item 4 (photoreal assets when Lia supplies `.glb`): she supplied one on 12/7 (rigged nurse `.glb` + 3 Mixamo FBX animations). Integration is in progress on branch `v39-model` (uncommitted-then-WIP-committed, untested).
- Parent item 3 (run `tools/test_all.sh --fast` before the next publish): NOT run before V39, which was published and had to be rolled back. V40/V41 were verified by the new `tools/play_mock_crash.py` plus `check.js`, not by `test_all.sh`.
- A risk the parent listed as unmeasured (3D speed on a real GPU, phone HUD) materialized as "CANT READ QUESTIONS" on V39 on Mac/PC with Graphics Auto; root cause NOT found (see Open Questions).
- New thread opened mid-session by Lia: mock exam rationales, and a viewer who "keeps crashing" while taking mock exams. V40 and V41 shipped; the crash is not reproduced and not confirmed fixed.
- Trajectory: priorities shifted from Code Run polish to exam-critical mock exam behavior the night before the exam. Code Run visual work is paused by Lia ("PAUSE").

## Reference Documents

- `CLAUDE.md` — session start, build/test/publish rules, hard rules from Lia, ADR-1..4. Hard rule: visual redesigns need before/after screenshots and Lia's OK before publishing.
- `PROGRESS.md` — master log, KEEP LIST, `LAST PUBLISHED:` lines (top of file is newest).
- `AGENT_BRIEF.md` — sub-agent rules and question schema.
- `resources/reference-images/README.md` and the six zip images: `ref_code_run_defib.jpg` (corridor render + glass HUD target), `ref_characters.jpg`, `ref_equipment.jpg`, `ref_sim_ards_briefing.jpg`, `ref_adhd_workstation.jpg`, `ref_anatomy_explorer.jpg`.
- `plans/adr-nurse-model.md` — ADR draft for the nurse model (on branch `v39-model` only).

## The Goal

Lia (BSN student, University of Bridgeport) is taking the NURS 316 Exam 4 on 12/8/2026 and uses this lab to study. Goal 1 (exam-critical): the mock exams must work for every viewer, show rationales for every answer while taking it, and a shared viewer must see the current version. Goal 2 (project): Code Run should look like the zip reference images (photoreal hospital corridor, glass HUD, realistic nurse runner) and be fun between questions; outside testers rated it poorly. End state: a published lab that matches the reference at a glance, reads clearly on a Mac/PC browser with Graphics Auto, and never breaks a mock exam in progress.

## Where We Are

- Live version: V41 `1796686320-1da1` (published 2026-12-07 ~23:32 UTC). Source on `main` at `7b7fc22` (PROGRESS) / `baabe54` (code). Live == repo; V41 dist = V38 (`51108de`) + mock fixes.
- Mock exams (`build/mock.js`, `build/shell.css`): rationale for every option shows immediately after each answer (removed the rule `.exam .qres>:not(.warnmsg){display:none}` from shell.css line 425); pager text now "Answer scored. Read the rationale, then continue."; the Mock home intro text updated.
- Mock exams: finishing review now lists ALL questions (missed first, then correct) with filter buttons All/Missed/Correct (`mkFilter`, CSS `.mk-revlist.f-missed/.f-ok`). Before V40 it listed only missed.
- Mock exams: in-progress exam persists in `localStorage` key `n316e4:mkprog` ({quick,ch,list,i,res,html,t}); `mkSave()` after each answer and each Next; `mkRestore()`/`mkResume()`/`mkClear()`; graded question HTML (`outerHTML`) stored so the end review keeps rationales; `VIEWS.mockrun.after` restores instead of redirecting home; Mock home shows an "Exam in progress" card with Resume / Discard when `i>0`.
- Mock exams: `End exam` no longer uses `confirm()` (blocked in sandboxed shared frames); two-tap `mkEndAsk(button)` with a 5 s timeout.
- New test `tools/play_mock_crash.py` plays all five mocks (all, ch50, ch51, ch21, quick) end to end, asserts review count == n and rationale rows present, reloads mid-exam and resumes, tests early end. Last run: all five pass, `errors []`; counts: all 50 questions/249 `.rorat`, ch50 50/243, ch51 50/245, ch21 50/240, quick 20/103; resume at Q8 of 20 with 7 answers saved.
- Code Run on `main`/live V41 is V38 content: V36 door + compact mid-width cards, V37/V38 charge-nurse coins (20 coins = 1 call, hold 1, key X), no V39 changes.
- Parked visual build (NOT live): branch `v39-glass` (`499f822`) = V39 as published (glass overlay HUD, steel-blue PBR corridor with bloom/mirror floor, detailed nurse, FX, fun segment, segplan). Lia reported it unreadable on Mac/PC with Graphics Auto; rolled back.
- Nurse model WIP: branch `v39-model` (`5502cef`, WIP commit, UNTESTED, pushed): `assets/nurse.glb` (2,001,124 bytes), `tools/prep_nurse.mjs`, `plans/adr-nurse-model.md`, loader edits in `build/run.js` (+62/-? lines), `tools/build.py` copies the glb to `dist/nurse.glb`. The background agent `ac4fff44ac5727ef9` was still running at handoff time and had not reported; its final report (screenshots `shots/model_*`, verification) may or may not arrive.
- Viewer visibility: Lia's friend ("she") cannot see updates. Page `read` is `owner`, `link_fails_for: everyone but the people it is shared with`, and outside guests are invited. Published versions only reach shared viewers when the owner moves the shared version forward in the share menu on claude.ai (tools cannot do it). Link given: https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1.
- Artifact slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`; page size about 2.60 MB (`dist/index.html` 2,601,641 bytes at V41).
- Uploaded assets (Lia, 12/7): `/mnt/user-data/uploads/10ad9fc1-nurse_surgical_rigged.glb` (22,638,512 bytes), `dae0eac2-Running_Forward_Flip.fbx` (1.85 MB), `403deca2-Running_Slide.fbx` (1.89 MB), `d8abc781-Running.fbx` (1.81 MB). Copies in `/home/claude/assets/in/` (container-local; not in git).
- Test infra needed in a fresh container: `/tmp/threepack/package` (`npm pack three@0.170.0` + untar) for `tools/shoot_*.py`; `/home/claude/assettools` (npm: `@gltf-transform/core,functions,extensions`, `meshoptimizer`, `sharp`) for `tools/prep_nurse.mjs`.

## What We Tried (Chronological)

1. **Code Run polish, two agents on separate files (12/6).** Hypothesis from seq 22: fix phone/narrow overlap and draw a code-room door. CSS agent (`5f6eb8e`): compact cards for 601-1100 px (step card small text hidden, monitor 150 px, side column 190 px; `#runpower` moved to a bottom-left row at <=1100 px). Overlap measured with a corridor-rectangle proxy (x 25-75%, y from 30% of stage to dock top): 800x900 had 2 overlaps (st-card 4,186 px², `#runmon` 552 px²) -> 0; 1512x860, 600x900, 390x844 were 0 before and after. Door agent (`bf6a5c9`): see Code Analysis. Result: published as V36 after Lia said "its okay... but still needs improvements publish now". Residual: 3D gate signs at close range still pass behind the step card at 800x900; door sign at 390x844 partly behind top HUD cards.
2. **First "better graphics + fun" round (12/6-12/7).** Lia chose all of: fade cards near gates, more fun running part, better graphics, speed; "still wrong: looks too plain". Isolated-worktree agents were refused (`Agent(isolation:*)` denied in Auto mode), so worktrees were created manually with `git worktree add` and agents given paths. Agent gfx (`4adc0af`) built wall panels, ceiling strips, signage atlas, props, glow decals, fog; agent fun (`3aec21f`) built segment plan, dodge chain, magnet and the card fade. Merged cleanly (`0c99242`). Result: I sent screenshots and said "closer"; Lia answered "i dont notice a difference and the comparison to the zip graphics is 10%".
3. **Question round + four parallel agents (12/7).** After Lia's complaint I asked four questions (target look "1+2", device Mac/PC, biggest gaps all four, quality "Best visuals, Auto adapts"), then four agents on branches `v37-runner` (`edcaa24`), `v37-light` (`98e2bce`), `v37-hud` (`1f3ce0e`), `v37-fx` (`08e88ec`), plus follow-up answers relayed by SendMessage (mood "same as zip", runner "realistic nurse", HUD matches the six zip images exactly). Merged into `v37-integrate` (merge commit `67f37a4`; one conflict in `draw()` in run.js between fx and light, resolved by keeping light's try/catch composer fallback plus the FX block).
4. **Screenshots were misleading.** I sent "merged build" shots without saying `tools/shoot_run_hud.py` forces `runq` to `"low"` (RQ level 3), which skips bloom, mirror floor, nurse extras and effects. Lia: "why is the graphics still not glass like and the runner is still so blocky". Re-shot at level 0 with `tools/shoot_run_gfx.py lv0` (frame_ms 770.9 at 1512x860 software GL) but never examined those images. Root cause admitted: code-built primitives cannot reach photoreal; a real rigged model and a full-bleed overlay HUD are needed.
5. **Questions -> asset route.** Lia chose "Overlay everything on the scene" for the HUD, "I'll set Graphics to High" (never reported back), and for the runner "I upload a .glb". Ready Player Me no longer exists (Lia); WebSearch confirmed Mixamo is free with an Adobe ID but exports FBX only and is in maintenance mode; she chose Mixamo FBX and uploaded the nurse glb + three FBX.
6. **Overlay agent (`73c3641`).** Canvas made full-bleed; dock/lanes/segment/feedback became rounded 8 px-inset glass panels (`backdrop-filter: blur(16px) saturate(1.35)`, `rgba(10,22,40,.66)`, `-webkit-` prefix, `@supports not` solid fallback `rgba(19,36,61,.97)`); camera `applyVO()` frames the scene above the dock via `setViewOffset(Wd,Hd-dock,0,0,Wd,Hd)`. Overlap 0 at 1512x860, 800x900, 600x900; `play_run_cn.py` FAILS []. Not verified: `.nearsign` fade, fullscreen, phone phases other than approach.
7. **Merge with scheduled sessions' V37/V38.** `origin/main` moved to V38 (charge-nurse coins `b5405a5`, key X `4608a68`). Merged into `v37-integrate` (`fa0bcf4`): conflicts resolved in `runSegStart` template (keep both `rs-chain` and `rs-cn` spans), `runCoins` (keep magnet + trail logic AND `runCNGain(R)` + `#rscn` update), and `css_run.css` (keep both blocks). `play_run_cn.py` passed on the merge.
8. **Publish V39 on Lia's single word "pub".** Main checkout fast-forwarded to `06510d5`; published `1796684871-b428` (the first publish_files call is not refused when `read` is `owner`; guests-refusal appeared on V36 only). Within about a minute Lia: "REVERSE ITS BROKEN NO". Rolled back by republishing `git show 51108de:dist/index.html` as `1796684926-c319` (V38 content), then restored `main`'s tree to `51108de` (commit `80f91cc`, V39 kept on branch `v39-glass`). Mistake to avoid: `git revert 06510d5` alone only reverted the last commit; the earlier merge commits had also been fast-forwarded to `main` by `git push HEAD:main`, so a second step (`git checkout 51108de -- .`) was needed. Verified rebuilt dist == the republished rollback file (`cmp`).
9. **Diagnosing "CANT READ QUESTIONS".** Lia selected: question/answer card, answer lanes, side cards and monitor all unreadable (Mac/PC, Graphics Auto). My `overlay_3d_desk_read.png` (Low quality) showed a readable question card and faded left cards. Started `tools/shoot_run_gfx.py lv0` on `v39-glass` in `/home/claude/wt-v39`, then killed it when Lia's mock-exam message arrived. Not resolved.
10. **Mock exam crash hunt (12/7).** Read `build/mock.js` (39 lines) and `build/qengine.js` (`renderQ`, `grade`). Wrote `tools/play_mock_crash.py`; first runs stalled at bowtie questions (random single click cannot complete a bowtie; needs `.opt` clicks on all three columns) and later random stalls (a script artifact: Submit returns "Answer every part"), fixed with retries; zero page errors in all runs. Leading hypothesis for the viewer "crash": my publishes at 23:07 and 23:08 UTC reloaded open pages ("open pages move to the new version at their next quiet moment") and `MKS` lived only in memory, so a mid-exam reload erased the exam. Secondary: `confirm()` in the End exam button is refused in sandboxed frames (button did nothing). Not reproduced as an actual crash.
11. **V40 and V41.** V40 (`678bdd9`): resume-after-reload persistence, all-question review, two-tap End exam; published `1796686091-efbc` after Lia chose "Publish now" (warned a viewer mid-exam would lose that one exam). Lia then: "i dont want rationales locked, i want them given for every answer while taking it" -> V41 (`baabe54`): removed the CSS rule that hid `.qres` rationales inside `.exam`. Verified in browser: 4 visible `.rorat` after answering one question. Published `1796686320-1da1`.
12. **"she said she cant see updates".** Not a publish failure: shared viewers stay on the version the share points to until the owner advances it. I cannot change sharing; told Lia to move the shared version to `1796686320-1da1` and have the viewer reload, and gave her the link.

## Key Decisions

- Manual worktrees instead of `isolation: "worktree"` agents. Why: `Agent(isolation:*)` and `Agent(cwd:*)` are denied in Auto mode; Alternative: sequential work in one checkout (rejected: slower, contradicts Lia's "as many parallel agents as possible"). Trade-off: agents share the filesystem, so file ownership per agent must be explicit and merges done by git.
- Roll back V39 by republishing the V38 dist file rather than `edit_version`. Why: fastest, exact bytes, verified by `cmp`; Alternative: revert commits then rebuild (rejected: slower under an active outage). Trade-off: live was V38 content under a new version id.
- Keep V39 work on branches (`v39-glass`, `v37-*`, `v38-overlay`) and restore `main` to V38 + later mock fixes. Why: publish discipline needs repo == live; Alternative: leave V39 on `main` and republish only the dist (rejected: drift, caused a recovery session on 12/3).
- Persist mock progress with graded HTML in localStorage. Why: the only data the review needs; Alternative: persist selections and replay UI (rejected: complex across eight question formats). Trade-off: restored review nodes are inert HTML snapshots; storage cost about 5 KB per question; a quota failure is swallowed by try/catch in `store.set`.
- Remove the in-exam rationale hiding rather than add a toggle. Why: Lia explicitly asked for rationales on every answer while taking it; Alternative: "exam mode / study mode" switch (not asked; could be added later).
- Nurse model delivery as a sibling `nurse.glb` with named clips `run`, `jump`, `slide` baked in, loaded by relative URL with the procedural runner as fallback (draft ADR in `plans/adr-nurse-model.md`). Why: 22.6 MB source cannot be inlined (page limit 16 MiB); Alternatives: runtime FBX loading of three files (more requests, retarget at runtime), embedding base64 in index.html (page bloat), Draco/meshopt (extra decoders). Trade-off: needs `publish_files` with two files and an outside-guest review of the glb.
- Do not publish visual changes without Lia's explicit "pub"/OK: kept, but V39 shows that her "pub" was not sufficient protection; verify at level 0 under realistic conditions first (Evidence 4).

## Evidence & Data

### 1. Published versions this session

| Version | Id | Time (UTC) | Repo commit | Content |
|---|---|---|---|---|
| V36 | `1796600059-98ed` | 12/6 23:34 | `f5dc73c` | CODE ROOM door + compact mid-width cards |
| V37 | `1796634989-d659` | 12/7 | `b5405a5` | charge-nurse coins (scheduled session, not this one) |
| V38 | `1796643805-f509` | 12/7 | `4608a68` | key X + end stat (scheduled session) |
| V39 | `1796684871-b428` | 12/7 23:07 | `06510d5` | glass overlay HUD, PBR corridor, nurse detail, FX, fun segment |
| rollback | `1796684926-c319` | 12/7 23:08 | `51108de` sources | V38 content republished (Lia: "REVERSE ITS BROKEN NO") |
| V40 | `1796686091-efbc` | 12/7 23:28 | `678bdd9` | mock: all-question review, resume, two-tap End exam |
| V41 | `1796686320-1da1` | 12/7 23:32 | `baabe54` | mock: rationale shown right after each answer |

### 2. Branch map (remote)

| Branch | Head | Contents |
|---|---|---|
| `main` | `8186cd0` | V41 code + PROGRESS; stale `test_run_segplan.js` removed |
| `v39-glass` | `499f822` | the V39 build as published (all visual work merged) |
| `v37-integrate` | `73c3641` (remote) | merge of runner, hud, fx, light, fun, gfx, overlay + V38 |
| `v38-overlay` | `73c3641` | full-bleed glass overlay |
| `v37-runner` | `edcaa24` | procedural realistic nurse |
| `v37-light` | `98e2bce` | corridor palette, PMREM, mirror floor, bloom |
| `v37-hud` | `1f3ce0e` | glass HUD CSS block |
| `v37-fx` | `08e88ec` | FX pools, auras, camera feel |
| `coderun-fun` | `0c99242` | segment plan + card fade + gfx merged |
| `coderun-gfx` | `4adc0af` | wall panels, signage, props |
| `coderun-polish2` | `5f6eb8e` | V36 door + overlap CSS (merged to main) |
| `v39-model` | `5502cef` | nurse glb WIP, untested |

### 3. Software-GL frame times (ms/frame; 1512x860 desk / 390x844 phone; ratios only, no GPU)

| Build / level | Desk | Phone |
|---|---|---|
| gfx round, before (main `dcb9db0`), lv1 | 317 | 96 |
| gfx round, after, lv1 | 406 (+28%) | 118 |
| gfx round, before, lv3 (low) | 204 | 52 |
| gfx round, after, lv3 | 220 (+8%) | 57 |
| gfx round, after, lv0 | 404 | 133 |
| light round at 1100x640: lv0 | 520-570 | not measured |
| lv1 | about 480 | not measured |
| lv2 | about 177 | not measured |
| lv3 (low) | about 131 | not measured |
| merged V39 at lv0 (my run, 1512x860) | 770.9 | not captured |

### 4. What the screenshot script actually shoots

`tools/shoot_run_hud.py` writes `localStorage n316e4:runq = "low"` -> RQ level 3 (no bloom, mirror floor, nurse extras, FX). `tools/shoot_run_gfx.py lv0|lv1|lv2|low` forces `RQ.lv=N; RQ.noUp=true; RQ.skip=1e9; runQApply()`. All V37-V39 review screenshots I sent before the level-0 re-shoot were Low. The `.nearsign` fade (opacity .06) is driven by `runHudFade(R)`: on when `gate.z<18` in approach, while the gate is ahead in result, or `S.dz<28` in a segment.

### 5. Segment plan test (branch `coderun-fun` / `v39-glass`)

12,000 segments simulated, 15,387 obstacle rows: 3,583 walls, 1,170 combos, 3,562 staggers; failures 0. `play_run_pacing.py`: segment wall-clock Chill 11.8 s (target 10), Normal 8.0 s, Fast 6.0 s; fps Chill 45, others 60. Rules asserted: no obstacles on Chill; at least one free lane at every moment; gap >= 0.85 s except wall/same-lane combo; no event after `RUN_SEG_STOP`; every obstacle arrives >= 0.4 s before the end.

### 6. Reference palette sampled by agents (PIL, from `ref_code_run_defib.jpg`)

| Item | Sampled | Used in scene |
|---|---|---|
| Wall | `#35516c` to `#5d7a9d` | wall tint `#86a6cc` |
| Ceiling | `#23415d` | `#5a7a9e` |
| Deep shade | `#182837` | hemisphere ground |
| Background wall | `#293f54` | fog/background `#22374c` |
| Floor | `#3e454e` | floor tint `#7b8794` |
| Ceiling light | `#f4f6f9` | key `#e6eeff`, exposure .85 |
| Cart red | `#5f2629` | end-of-hall cart |
| HUD Next Step | `#3476f1` | primary button |
| HUD step card | `#254466` | card fill |
| HUD active row | `#2a5684` / border `#5eb0ff` | selected row |
| HUD pips / checks / pills | `#74dafb` / `#38bb78` / `#363b45` | pips, checks, prompt pills |

Light round settings: bloom strength .3, radius .45, threshold 1.1, 4x multisampled half-float composer + OutputPass; floor roughness .16 with flipped baked-scenery mirror at 26% strength; PCFSoftShadowMap; fog 20-74.

### 7. FX round caps

Pools: 150 additive glow sprites, 110 solid chips, 8 ring meshes, 30 speed-streak instances; at lv0: 360 draw calls, about 280k triangles. Gating: RQ 0-1 everything; RQ 2 cheap subset (40% bursts, 10 streaks, fewer rings, no combo trail, no edge tint); RQ 3+ only shield aura; `runRM()`/calm: static shield aura only. Camera: roll lean, 1.8 degree FOV kick, step bob. CSS hooks `fx-ok`, `fx-bad`, `fx-hit` added to `#runstage` for about 450 ms; no CSS exists for them yet.

### 8. Mock exam test results (`tools/play_mock_crash.py`, final run)

| Mock | Questions | Review rows | Rationale rows (`.mk-rev .rorat`) | Errors |
|---|---|---|---|---|
| all | 50 | 50 | 249 | 0 |
| ch50 | 50 | 50 | 243 | 0 |
| ch51 | 50 | 50 | 245 | 0 |
| ch21 | 50 | 50 | 240 | 0 |
| quick | 20 | 20 | 103 | 0 |

Reload test: Quick 20, 7 answers, reload -> restored at "Question 8 of 20", then completed, review 20 rows / 94 rationale rows. Early end (two taps) shows the score. Question formats in the pool: mc, sata, hl, cloze, bow, mx, num, mxm (ids like `mkall-01`, `mkc50-22`, `mkc21-40`).

### 9. Nurse model inspection (`/home/claude/assettools/inspect.mjs`)

- Meshes (verts/tris): Body 10,402/18,306; Bottoms 1,186/1,984; Eyelashes 98/106; Eyes 804/1,520; Gloves 1,332/2,168; Hair 4,203/5,600; Hats 840/1,306; Masks 652/926; Shoes 1,370/1,984; Tops 1,000/1,612.
- 1 skin, 66 joints. Names: `Biped_00` (hips), `Spine_01`, `Spine1_02`, `Spine2_03`, `Neck_04`, `Head_05`, `LeftShoulder_06`, `LeftArm_07`, `LeftForeArm_08`, `LeftHand_09`, finger chains `_010`-`_024`, right side `_025`-`_043`, `Left/RightUpLeg_044/_048`, `Leg_045/_049`, `Foot_046/_050`, `ToeBase_047/_051`; duplicate nodes with `_0`/`_1` suffixes (ignore for animation). Armature has a Sketchfab_model rotation (r=0.71,0,0,0.71).
- 24 PNG textures: 3x 2048² (3.97, 1.33, 3.38 MB) and 1024²/512² rest; 8 materials, spec-gloss extension `KHR_materials_pbrSpecularGlossiness` (removed from three.js GLTFLoader; needs conversion to metal-rough); bind-pose bbox y in [-1.74, 0.004].
- FBX: Mixamo naming `mixamorig:Hips` etc. (260 name hits in Running.fbx). `Running_Forward_Flip` is intended as the jump clip.
- Agent output so far: `assets/nurse.glb` 2,001,124 bytes (target <= 4 MB).

### 10. Commit log this session (main)

| Hash | Summary |
|---|---|
| `bf6a5c9` | Code Run: CODE ROOM door (3D+2D) |
| `5f6eb8e` | HUD cards compact at mid widths + overlap script |
| `f5dc73c` | merge to main, rebuild dist (V36) |
| `dcb9db0` | PROGRESS: V36 published |
| `06510d5` / `499f822` | V39 build and PROGRESS (parked) |
| `432badd` | accidental revert of last V39 commit only |
| `9834cbc` / `80f91cc` | rollback: PROGRESS record, then tree restored to `51108de` |
| `678bdd9` | mock fixes (review all, resume, two-tap end) |
| `c469030` | PROGRESS V40 |
| `baabe54` | mock rationale shown immediately |
| `7b7fc22` | PROGRESS V41 |
| `8186cd0` | remove stale `test_run_segplan.js` from main |

## Code Analysis

- `build/mock.js`: `MKS={quick,ch,list,i,res,nodes,html}`; `mkSave()` writes `store.set('mkprog', ...)`; `mkRestore()` validates `d.list.every(id=>MKX.find(...))` and rebuilds `nodes` from `html` via `<template>`; `mkEnd(host)` calls `mkClear()` and appends history `mockhist` (last 20); review order `missed.concat(rest)`; `mkFilter(btn)` swaps class `f-all|f-missed|f-ok` on `#mkrev`.
- `build/qengine.js`: `renderQ(q,host,opts)` fills `.qres` with `r.html` (per-option rationale rows `optRow`, `tally`, `.strat`, `.srcl`, `.scoreline`) on Submit; `grade(q,st)` returns null for incomplete (shows "Answer every part before submitting."); Submit button class `.sub`; formats mc/sata/hl/cloze/bow/mx/mxm/num. Bowtie needs a=2, c=1, m=2 selections.
- `build/shell.css` line 425 (V38) `.exam .qres>:not(.warnmsg){display:none}` — hid rationales in exam mode; removed in V41. Only `#mkq.exam` uses the `.exam` class.
- `build/run.js` (V38/main): `runSegStart/runSegStep` (segment), `runCoins`, `runCNGain(R)`, `RUN_CN_COST=20`, `runHudFade` does NOT exist on main (V39 only).
- V39 door code: `S.dz=(S.dur-S.t)*S.v` (smoothed forward speed `S.v`, about 10 units/s, frozen during hitstop); `runDoorState(R,rm)` returns {z,open,flash}; door swings open over last about 1.1 s; reduced motion: static, snaps open at 0.6 s remaining; 3D door about 12 meshes + one 512x128 sign texture, glow plane hidden at quality level >= 2; 2D `drawDoor` depth-sorted with obstacles.
- V39 camera: `applyVO()` sets `camera.aspect=w/(h-dock)` and `setViewOffset(Wd,Hd-dock,0,0,Wd,Hd)`; `runnerCam(px,jy,fovAdd)`; `fxCamera(R,dt,running,px)`; `draw(party)` renders composer at `lvl<2` with try/catch fallback to `renderer.render`.
- V39 fun: `runSegPlan(rnd,lv,dur,v)` bracketed by `/*PLAN-BEGIN*/ ... /*PLAN-END*/`; spawns from plan; trail bonus +25 when a trail of >=5 coins fully collected; clean dodge +15, close call +10; every 3rd dodge in a chain +30 and a 5 s magnet (`R.seg.mag`); speed ramp up to +10% (visual only).
- Nurse loader (branch `v39-model`): not yet reviewed by me; expected `nurseOk` gate, GLTFLoader from `RUN3D_ADD` (jsdelivr three@0.170.0 examples/jsm), `AnimationMixer`, procedural fallback at lv>=3 or load failure.
- Publishing: `publish_files` with `base_version` from `get_artifact`; when `read` is `owner` no `shared_live` is needed; warning text "live page had a base style" is cosmetic.

## Files Changed

### Source code (on `main`)
- `build/mock.js` — persistence (`mkSave/mkRestore/mkResume/mkClear`), Resume card, all-question review + filter, `mkEndAsk` two-tap end, new pager text and intro text.
- `build/shell.css` — removed `.exam .qres` hide rule; added `.mk-filter`, `.mk-revlist`, `.mk-rev.miss/.ok`, `.mk-resume` styles.
- `build/css_run.css` — mid-width compact cards (V36, `5f6eb8e`).
- `build/run.js` — CODE ROOM door (V36, `bf6a5c9`).
- `dist/index.html` — rebuilt each commit; live V41 matches `baabe54`.
- `PROGRESS.md` — `LAST PUBLISHED:` lines for V36, V39, rollback, V40, V41.

### Tests / tools (on `main`)
- `tools/play_mock_crash.py` — new; plays all mocks, reload-resume, early end.
- `tools/shoot_run_door.py`, `tools/shoot_run_overlap.py` — V36 helpers.
- `tools/shoot_light.py`, `tools/shoot_run_gfx.py`, `tools/shoot_run_fx.py`, `tools/shoot_runner.py` — present on `main` but target V39 features (harmless; will matter again if V39 is re-landed).

### Branch-only
- `v39-glass` (and `v37-*`, `v38-overlay`, `coderun-*`): all V39 visual/gameplay work, `tools/test_run_segplan.js`.
- `v39-model`: `assets/nurse.glb`, `tools/prep_nurse.mjs`, `tools/build.py` (copies glb to dist), `plans/adr-nurse-model.md`, `build/run.js` loader, `.gitignore`.

### Not in git
- `/home/claude/assets/in/*` (copies of Lia's uploads), `/home/claude/assettools/` (npm tooling), `/tmp/threepack/`, `shots/` (gitignored; shot paths in worktrees `/home/claude/wt-*/shots/`).

## User Feedback & Preferences (REQUIRED — never omit)

- "its okay... but still needs improvements publish now but we can still work on it through asking me questions" — publish current state, and continue by asking her questions (she wants questions to drive content).
- "ask me further questions to generate better content because i dont notice a difference and the comparison to the zip graphics is 10%" — she wants targeted questions and visible change, measured against the zip reference images.
- "how long u didnt ask enough questions" — I should ask more, earlier, before building.
- "why is the graphics still not glass like and the runner is still so blocky" — wants a glass look and a non-blocky character; do not call procedural shapes finished.
- "ready player me does not exists" — do not suggest Ready Player Me; she uploaded a Sketchfab nurse glb and Mixamo FBX animations instead.
- "pub" — one-word publish command; V39 went live on that and broke for her.
- "REVERSE ITS BROKEN NO" — roll back immediately without questions when she says it is broken.
- "CANT READ QUESTIONS" — readability is a hard requirement; she selected question card, answer lanes, side cards/monitor, on Mac/PC, Graphics Auto.
- "PAUSE- I NEED YOU TO PROVIDE RATIONALES AFTER EACH MOCK EXAM AND FROM A VIEWER IT KEEPS CRASHING WHILE SHE TAKES THE MOCK EXAMS THIS SHOULDNT BE HAPPENING" — mock exams take priority over Code Run; a viewer (friend/classmate) takes mocks on the shared page.
- "i dont want rationales locked, i want them given for every answer while taking it" — rationales appear immediately after each answer, no lock.
- "she said she cant see updates" / "shes shared on the artifact herself. give me link i can send to her for this access." — viewer visibility needs the share version moved; she wants a link to send.
- "pause- create handoff." — current instruction; stop building, write this handoff.
- Earlier standing preferences (from memory/CLAUDE.md): neutral, matter-of-fact tone with no filler; ask brief targeted questions when ambiguous; keep work going on other parts while a question is open; run as many parallel agents as possible; publish completed work before limits; auto-resume.
- Answers she gave to my questions: target look "1 + 2" (corridor render and glass HUD); device Mac or PC browser, Graphics Auto; all four gaps (runner, corridor lighting/realism, HUD panels/buttons, motion/effects); quality "Best visuals, Auto adapts"; corridor mood "Same as the zip image"; runner "Realistic nurse"; fun factor "Collect supplies for points, Dodge hazards, Story and rewards"; reference "Use the zip as is"; HUD "Overlay everything on the scene"; character route "I upload a .glb", then "Mixamo FBX"; Graphics "I'll set Graphics to High" (no result reported).
- Unanswered questions I put to her: supply item types (syringes/gloves/meds/masks), reward unlocks, hazard types; where the nurse model came from and its license.

## Where We're Going

1. Confirm with Lia that the viewer now sees V41: have her move the shared version forward in the share menu to `1796686320-1da1` (or latest), viewer reloads and takes a mock; ask what she sees if anything still fails (blank screen, error text, freeze, which question). Do not publish while someone is mid-exam unless she says so (publish reloads open pages).
2. Reproduce the "CANT READ QUESTIONS" V39 failure before re-landing any visual build: run `python3 tools/shoot_run_gfx.py lv0` and `lv1` in a worktree of `v39-glass`, look at read/approach/run PNGs for contrast of the question card, answer dock, side cards (check `.nearsign` fading during the read phase), and test with real WebGL if possible (Lia's own browser, Graphics Auto and High).
3. Finish the nurse model on branch `v39-model`: read `plans/adr-nurse-model.md`, review `tools/prep_nurse.mjs` and the run.js loader, shoot run/jump/slide/hit at lv0 and lv2 plus the 404 fallback, run `check.js`, `play_run_cn.py`, `play_mock_crash.py`. Check retargeting (twisted limbs, T-pose, hair alpha, feet height, facing -z).
4. Decide the re-landing plan for the V39 visuals as small, separately publishable pieces (overlay HUD with readability fixes; corridor lighting; nurse model; fun segment) with before/after screenshots at the level Lia actually uses, and her OK, instead of one big merge.
5. Ask Lia the three unanswered content questions (supply items, rewards, hazards) before building the fun/story stream; ask the nurse model's source and license.
6. After the exam (12/8): consider an optional study-mode/exam-mode toggle for mock rationales; delete merged remote branches (list in Evidence 2 plus `lbc/*` harness branches, `sims-burn`, `sims-patient`, `coderun-perf`, `integrate/*`) with her OK; consider ADR-6 (pools to supporting files).

## Risks & Blockers

- Exam is 12/8/2026: any publish can reload viewers' open pages; mid-exam state was lost before V40. Persistence now exists only in V40+ pages.
- The viewer crash is unreproduced; V40/V41 may not fix whatever she saw. Evidence is only my hypotheses (reload from publish; blocked `confirm()`).
- The shared-version pin cannot be changed by tools; Lia must act in the claude.ai share menu. A link to the page only opens for people it is shared with.
- V39 visuals are unverified on a real GPU and at the Graphics Auto level; frame times are software-GL ratios only.
- Nurse model: license/provenance unknown (Sketchfab model; Mixamo terms forbid redistributing raw files); published page would ship the glb to every viewer; glb must pass the post-publish outside-guest review or guests cannot open that version.
- Parallel scheduled sessions publish to the same slug (V37, V38 happened mid-session): always `git fetch`, merge `origin/main`, and `get_artifact` for the live version before publishing.
- Container state (`/home/claude/assets`, `/tmp/threepack`, worktrees) may not survive; uploads are in `/mnt/user-data/uploads/` and the WIP is pushed to `v39-model`.

## Open Questions

- What exactly did the viewer see when "it keeps crashing" during mocks (blank page, JS error, frozen question)? Was she on V38 or a pinned older version? Did the reload hypothesis match when it happened?
- Why was V39 unreadable for Lia on Auto (fade at `.nearsign`, bright bloom behind glass, canvas z-order at lv0 on a real GPU, or something else)?
- Which Graphics setting did Lia see after she set High, and did the nurse/corridor differ from before?
- Which supply items, reward unlocks and hazards does she want? Where did the nurse model come from?
- Should mock exams get a study-mode toggle (immediate rationale) vs exam-mode (rationale at end)? She asked for immediate rationales only.

## Quick Start for Next Session

```bash
# Restore context
cd /home/claude && git clone https://github.com/wingding333/nursing-study-lab 2>/dev/null; cd nursing-study-lab
git fetch origin && git switch main && git pull --ff-only
ls plans/handoffs | tail -5

# Reference docs
head -60 CLAUDE.md; head -8 PROGRESS.md
cat plans/adr-nurse-model.md   # only after: git show origin/v39-model:plans/adr-nurse-model.md

# Key files to read first
#   build/mock.js, build/qengine.js, build/shell.css (mock + rationale)
#   build/run.js, build/css_run.css (Code Run; V39 variants on branch v39-glass)
#   tools/play_mock_crash.py (mock test), tools/shoot_run_gfx.py (level-0 shots)
#   branch v39-model: tools/prep_nurse.mjs, assets/nurse.glb, build/run.js loader

# Evidence / data files
#   /mnt/user-data/uploads/*nurse_surgical_rigged.glb, *Running*.fbx (Lia's uploads, if still present)
#   branch v39-glass dist build; shots in /home/claude/wt-*/shots/ (container-local, may be gone)
#   /tmp/threepack: mkdir -p /tmp/threepack && cd /tmp/threepack && npm pack three@0.170.0 && tar xzf *.tgz

# Verify current state
python3 tools/build.py && node tools/check.js
python3 tools/play_mock_crash.py        # all five mocks + reload resume (about 3-5 min)
python3 tools/play_run_cn.py            # charge-nurse regression

# Live check
#   get_artifact slug e49dcf53-305d-4a52-96d6-be2d951d6ab8 -> expect version 1796686320-1da1 unless another session published

# Next action
# Ask Lia whether the viewer now sees V41 (share version moved forward) and what she sees in a mock; then reproduce the V39 readability failure at lv0 before re-landing any visual work.
```
