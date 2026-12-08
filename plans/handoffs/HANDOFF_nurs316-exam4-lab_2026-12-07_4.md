# V42 published (blue-scrubs nurse + readability fix + V41 mocks); accessibility in progress on branch a11y

**Date:** 2026-12-07 (local) / 2026-12-08 UTC
**Status:** IN PROGRESS (V42 live, unverified on a real GPU; accessibility not published; exam is 12/8/2026)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 study lab
**Chain:** `standalone-82f222b3` seq `26`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-07_3.md` (seq 25)

Mining pass: Quick, deliberately short: the owner is close to her usage limit. A Deep pass (300 lines) was not run.

## Reference Documents
- `CLAUDE.md` (rules), `PROGRESS.md` (top line = live version), `AGENT_BRIEF.md`
- `plans/adr-nurse-model.md`, `ATTRIBUTION.md`
- Parent handoff seq 25

## The Goal
Lia (low vision with astigmatism, needs high contrast) studies with this lab for the 12/8 exam. Mock exams must keep working. Code Run should look like her references with a realistic nurse in scrubs. The lab needs real low-vision options and an easy-to-find high-contrast bubble pointer.

## Where We Are
- LIVE: V42 `1796695465-0140`, slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`, source `4328d70` on `main`.
- Live files: `index.html` and `nurse.b64.txt` (2,825,064 bytes, sha256 ae814d1b...).
- Live index.html differs from dist by a 364-byte base-style wrapper added by the host.
- BACKUP: V41 as a separate page `d01fffd2-d44f-4111-85d4-a11f6be4ec75`, version `1796695150-c2bf`, https://claude.ai/artifact/ShcLzvv5QbTWpHHNBnHJ6Y
- Backup has no `desktop`/`downloads` capability declared (cram-sheet save will not work there) and has its own saved progress.
- V42 contains: V39 visuals (glass HUD, corridor, effects, fun segment), readability fix, rigged blue nurse, V41 mock fixes, V38 charge-nurse coins, CODE ROOM door.
- Mock test on `a95a5a2`: all (50), ch50, ch51, ch21 (50 each), quick (20): 0 errors; reload resumed at Q8 of 20; early end ok.
- `play_run_cn.py`: FAILS [] (WebGL disabled in the test).
- `check.js`: 0 duplicate ids, 0 near-duplicate pairs.
- Nurse model confirmed loading from the base64 file at lv0 (shoot_run_nurse.py, errors []).
- Readability screenshots at lv0: light (desk, phone) and dark (desk) question cards readable. Dark phone not captured (container restart).
- Mock and run_cn tests were NOT rerun after `4328d70` (change touched only the model loader, build.py, a shoot script, ADR).
- Not verified on the published page: model fetch, texture decode inside the artifact sandbox, real GPU speed. Fallback is the code-built runner.
- Shared viewer stays on the version the share points to until Lia moves it.
- Accessibility: branch `a11y`, commits `9e2c7d1` (WIP) and `af09f7a` (contrast fixes + audit script); an agent was still running tests (`tools/play_a11y.py`) when this was written. NOT merged, NOT published.

## What We Tried
1. Reproduced the V39 "CANT READ QUESTIONS" failure: dark theme had near-white card fill with near-white text; side HUD also faded to 6%. Fixed in `9b5e4af`.
2. Surgical nurse model (bachelorgkv): arm slivers through shirt, crumpled flip, collapsed slide. Abandoned when Lia uploaded other models.
3. "Nurse 1" (Diddy_Blud_117, T-pose, white dress): dropped, Lia wants scrubs.
4. Blue scrubs scan (restore50, static, 253k tris): rigged in code (`tools/prep_blue_nurse.py`, 13 bones, about 36k tris, 2.1 MB). Lia approved ("yes").
5. First combine and accessibility agents were stopped by Lia's interrupt; accessibility restarted on "restart accessibility"; combine had already committed `a95a5a2`, tested by the lead.
6. Publish with `nurse.glb` failed: host does not serve `.glb`. Converted to base64 text. First publish call also refused once for outside guests; the tool said to resend.
7. Dark-mode screenshot run died with a container restart; the desk read shot had been written.

## Key Decisions
- Rig the static scan in code. Rejected: Mixamo auto-rig (needs her login, pose unsuitable), another model (she chose this one). Trade-off: right arm stays on the stethoscope; armpit and shoe edges imperfect.
- Ship model as `nurse.b64.txt`. Rejected: artifact asset upload, inlining in index.html. Trade-off: +33% size, main-thread decode.
- Backup as a separate artifact instead of relying on republish. Trade-off: separate saved progress, no capabilities.
- Publish nurse build before accessibility is done (usage limit). Trade-off: a second publish is needed; publishing reloads open pages (mock progress is restored since V40).

## Evidence & Data
| Version | Id | Commit | Content |
|---|---|---|---|
| V41 | 1796686320-1da1 | baabe54 | mock fixes |
| V41 backup page | 1796695150-c2bf | baabe54 dist | revert copy |
| V42 | 1796695465-0140 | 4328d70 | nurse + readability + V39 visuals |

| Branch | Head | Note |
|---|---|---|
| main | 4328d70 + this handoff | equals live |
| v39-integrate | 4328d70 | same code |
| v39-model | 3529d47 | nurse rig |
| v39-glass | 9b5e4af | readability fix |
| a11y | af09f7a+ | in progress, based on V41 |
| v39-surgical | local only | abandoned |

Licenses: nurse = "Blue Scrubs Nurse with Stethoscope" by restore50, CC BY 4.0 (credit in Code Run setup panel and ATTRIBUTION.md). Run motion is Mixamo-derived: check terms before public release.

## Code Analysis
- `build/run.js` `runNurseLoad()`: fetches `./nurse.b64.txt`, atob to ArrayBuffer, GLTFLoader.parse, requires clips run/jump/slide and a texture, else procedural runner; 90 s timeout.
- `tools/build.py`: writes `dist/nurse.b64.txt` from `assets/nurse.glb`.
- `a11y` branch adds `build/css_zz_a11y.css`, `tools/a11y_audit.js`, `tools/play_a11y.py`; edits app.js, mod_cursor.js, mod_settings.js, template.html, build.py. It is based on V41, so merging into V42 may conflict in template.html, build.py, app.js and dist (rebuild dist, do not hand-merge it).

## Files Changed
- On main since seq 25: V39 visual set, nurse rig and asset, readability CSS, `ATTRIBUTION.md`, base64 delivery, ADR note, PROGRESS.
- Branch a11y only: accessibility work listed above.

## User Feedback & Preferences
- "the character still looks messed up"
- "want nurse in scrubs."
- "you never made the updates with the bubble pointer and also you did not increase acessability options for low vision users such as myself that need high contrast and suffer from astigmatism"
- Pointer: "High-contrast, easy to find", "more bubbles trail behind - and high contrast."
- Reading theme: "Light text, dark background". She then said "i want to switch options" without naming which; not clarified.
- "restart accessibility. test results."
- "publish before i reach limit but make handoff and accessible revert version in case it is a fail . before limit is reached."

## Where We're Going
1. Ask Lia to open V42, play one Code Run gate in her usual theme, and confirm: question readable, blue nurse visible.
2. If it fails: republish V41 immediately (`git show baabe54:dist/index.html > file`, publish_files to the live slug with base_version from get_artifact). Do not ask first when she says it is broken.
3. Finish accessibility: check `git log origin/a11y`, run `play_a11y.py` and `play_mock_crash.py`, merge into main (rebuild dist), screenshot, get her OK, publish.
4. Confirm the accessibility default theme (she may want to switch).
5. After she approves V42: move the shared version forward so the other viewer gets it.
6. Later: slide pose, hit tint, hair speckles; delete old branches with her OK.

## Risks & Blockers
- V42 untested on a real GPU and inside the published sandbox. V39 visuals broke for her once.
- Publishing reloads open pages.
- Accessibility agent may be cut off by the usage limit; unpushed edits live only in `/home/claude/wt-a11y`.
- No auto-resume is scheduled.

## Open Questions
- Which choice did she want to switch?
- Does V42 render the model in her browser or fall back?
- Does the V42 build work for her in light and dark?

## Quick Start for Next Session
```bash
cd /home/claude && git clone https://github.com/wingding333/nursing-study-lab; cd nursing-study-lab
head -1 PROGRESS.md; git ls-remote --heads origin main a11y
python3 tools/build.py && node tools/check.js
python3 tools/play_mock_crash.py
# live: get_artifact e49dcf53-305d-4a52-96d6-be2d951d6ab8 -> expect 1796695465-0140
```
Next action: get Lia's check of V42; then finish and publish accessibility.

## Update 12/7 ~22:56 ET (same seq, next session)
- Lia confirmed V42: questions readable, blue nurse shows.
- a11y merged into main (dist rebuilt, not hand-merged). Added `hcy` Yellow on black mode, now the default; top-bar theme button cycles hcy -> hcd -> hcl.
- Tuned hcy to the astigmatism article she linked: not maximum contrast (warm yellow on near-black, about 12:1), warm off-white accents, font-weight 500, default text 115%. She: "i like the softer yellow".
- Fixed `tools/a11y_audit.js`: its colour cache returned shared arrays that got mutated, so some colours (bright yellow) read as near-black and produced false failures. Remaining audit failures match hcd baseline (wheel numbers are stroked, false positive; unlabeled inputs and bodymap groups).
- Mock crash test passes on 6c44788.
- PUBLISHED V43 `1796702193-8dac` (index.html only; nurse.b64.txt unchanged). Revert point: V42 = `git show 4328d70:dist/index.html`.
- This chat ran under her backup account, invited as Editor of the live artifact; publish needs `shared_live: already_open_to_outside_guests` and `artifact_title: NURS 316 Exam 4 Study Lab`.
- Imported only the study-lab project from her other account's memory export into this account's memory (her choice).
- Next: she checks V43 in her browser; move the shared version forward for the other viewer (owner does this in the share menu); slide pose, hit tint, hair speckles later.

## Update 12/8 (scheduled resume, same seq)
- Lia reverted V43 (a11y default-on removed her gradients/glass/bubbles). Rule: accessibility is opt-in; default must equal V42.
- Done on main: `A11Y_DEFAULT` = std/100/off/off/off; V42 soft-bubble Cursor row restored (LabCursor now has 'soft' and 'hc' modes; hc wins); unscoped a11y CSS (check-mark answer cues, `.run-th` HUD rules) scoped to a11y classes / larger text sizes.
- Verified: pixel diff vs `4328d70` dist on home, quiz, mock, settings, guide, wheel in light and dark: only the top-bar "Aa" button (and Settings content). `playsettings.py` FAILS 0 (new checks: no cursor by default, soft bubbles on/off). `play_mock_crash.py` errors []. `play_a11y.py --views home,quiz,mock`: known baseline only.
- NOT published: exam day, publishing reloads open pages, and the Aa button + Settings group are visible changes (needs her OK). Live = 1796702307-4d31.
- Python Playwright was missing in the container: `pip install playwright==1.63.0` (matches the preinstalled browser).
- Next: Lia says yes -> publish `dist/index.html` only (nurse.b64.txt unchanged) to the live slug, record id in PROGRESS. If she does not want the Aa button, remove it from template.html (Settings > Accessibility still reachable).
