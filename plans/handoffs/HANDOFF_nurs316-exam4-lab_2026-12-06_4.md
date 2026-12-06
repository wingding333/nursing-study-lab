# MKX fact-check + server MKX import done; live slug still blocked, newest build unpublished

**Date:** 2026-12-06
**Status:** BLOCKED (delivery to live slug, waiting on Lia) / COMPLETED (fact-check, server import, CLAUDE.md fix)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 study lab (exam 12/8/2026)
**Chain:** `standalone-82f222b3` seq `21`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-06_3.md` (seq 20)
**Prior chain:** ... > `HANDOFF_nurs316-exam4-lab_2026-12-06_2.md` (seq 19) > `HANDOFF_nurs316-exam4-lab_2026-12-06_3.md` (seq 20) > this

---

## Since Last Handoff

- Parent item #1 (Lia picks how V34 reaches the live slug): still no answer. The artifact list shows the live slug last updated 12/5 (V33) and the preview updated 12/6. Lia has not published manually.
- Parent item #2 (ADR-6): not approved, not started. It needs Lia's decision.
- Parent item #3 (fact and range spot-check): DONE by a sub-agent against `src/*.txt` slides. One citation fixed, and lab ranges normalized.
- Parent item #4 (server import of MKX): DONE. Full Playwright suite, CI and studio tests are still open. The api and studio tests cannot run here because dependencies are missing.
- Parent item #5 (CLAUDE.md read-gate note): DONE (commit 1f7a737).
- New finding: the preview artifact cannot be updated either. It was published by another session and is about 2.5 MB, so the same read-gate applies. Each future publish by an agent would be a new URL.
- Trajectory: the content is final and slightly more correct than the preview. Delivery is still the only blocker.

## Reference Documents

- `CLAUDE.md`: project rules. Its read-gate note was updated this session.
- `PROGRESS.md`: master log. The new entry is at the bottom ("12/6 scheduled resume #2").
- `AGENT_BRIEF.md`: sub-agent rules, question schema
- Parent: `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-06_3.md`

## The Goal

Get Lia's NURS 316 Exam 4 study lab (exam 12/8/2026), including the 200 original MKX mock questions (50 each for Ch50, Ch51, Ch21 and combined), into her hands in a correct, verified state. The canonical delivery point is the live artifact slug e49dcf53 (https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1). Agents can no longer update that slug, because of the read-gate. The V34 preview (https://claude.ai/artifact/AZTQNBDQGY3XPcY7o64Gbd) is the interim delivery. This session cleared the remaining verification items that didn't depend on Lia.

## Where We Are

- Branch `lbc/gallant-bardeen-2vwqr3` (harness-assigned) is pushed. Head before this handoff: 1cee667. main is at a715b4d. The handoff commit fast-forwards main per CLAUDE.md ("push to origin main after each handoff").
- Live slug e49dcf53: still V33 `1796466262-2c57` (source bdedd46).
- Preview AZTQNBDQGY3XPcY7o64Gbd: v2 `1796557341-d78e` (source dbe23df). It lacks this session's citation and range fixes.
- Newest build (unpublished): `dist/index.html` at 1cee667, 2,504,328 bytes (preview build was 2,504,326).
- `python3 tools/build.py`: OK. `node tools/check.js` tail: NGN cases 47, cross-pool dup ids 0, near-dup pairs 0, svg attr-slash lint 0. The agent also reported MKX 200 and XQ 380.
- `tools/playmock.py`: PASS (agent run). 5 modes on desktop (1512x860) and phone (390x844), no page errors, 0 rationale leaks. The agent had to `pip install playwright` (Python binding) first, using the pre-installed browser.
- MKX fact-check results: every fact listed in the parent was verified, or confirmed as standard teaching. Detail in Evidence.
- Fix: mkall-01's slide citation changed from "S51-53" to "Ch 50 S35, S38 · Std".
- Lab ranges in MKX normalized to the majority of the other pools (none of these are on the slides).
- Server importer imports MKX now. `server/test/import.test.js` passes 6/6. A real import gives 1122 items, MKX 200 (50 per tag), 0 rejected.
- `npm test` in server/: 9/11 pass. `api.test.js` and `hardening.test.js` fail only because `express` isn't installed (no node_modules). This existed before and is not a regression.
- Studio pytest cannot start because `sqlalchemy` is missing. Studio has no pool importer, so it didn't need changes.
- `server/data/exams/nurs316-exam4.json` is still the 2-item sample, left unchanged on purpose. The full import went to the scratchpad only.
- The CLAUDE.md read-gate note now says a 1M session is not enough (~1.15M tokens), and names the preview stopgap.
- No push notification was sent this run. Nothing new needs Lia beyond seq 20's notification (same open question), and the content changes are minor.

## What We Tried (Chronological)

1. **Session start.** Read seq 20 handoff, checked git: the local branch equaled origin/main a715b4d after fetch (stale local ref showed 6948c2d before fetch).
2. **Checked for Lia's response** via Artifact list: live slug last updated 2026-12-05, preview 2026-12-06. Neither shows a manual V34 publish. No new instructions.
3. **Launched 2 background agents in parallel** with split file ownership (CLAUDE.md parallelism rule):
   - A: fact-check, owning only `build/mkx_*.js`.
   - B: server import, owning only `server/` and `studio/`.
   - Both were told not to commit; the lead commits.
4. **Lead edited CLAUDE.md** read-gate note (while agents ran). Committed 1f7a737 and pushed (stop hook demanded commit of dirty tree).
5. **Agent B finished.** Committed its server changes as 0a3eb0a.
6. **Stop hook fired again** while agent A was mid-edit. Ran build + check.js on the snapshot (both passed), then committed A's in-progress edits plus dist as 1cee667 "WIP: MKX fact-check fixes". Agent A then reported that its final edits were exactly what was in HEAD (git status clean), so the WIP commit is the final state of that work.
7. **Considered republishing.** The preview URL was published by a different session, so this session has neither read nor published it. Updating it requires a full Read (~2.5 MB, over 1M tokens). Blocked, same as the live slug. Creating a third URL for citation and range-only changes was rejected (see Decisions).
8. **Recorded** the work in PROGRESS.md and wrote this handoff.

## Key Decisions

1. **Agents edit only; the lead commits.** Why: both agents share one working tree and git index, so concurrent commits could collide. Trade-off: the stop hook forced a "WIP" commit message for work that turned out to be complete.
2. **Lab ranges follow the majority of the existing pools, not the agent-chosen ranges.** Why: none of the ranges are on the slides, and consistency across pools avoids contradicting the QB/PM items Lia already studies. Alternative: textbook (Brunner) ranges, which vary by lab. Trade-off: ALP 30-120 is narrower than some references (44-147), but item values stay on the same side of the range, so no answer changed.
3. **No third artifact URL.** Why: there are already two URLs (live, preview) with split localStorage progress. A third for small citation and range changes adds confusion two days before the exam. Alternative: publish V34.1 as a new artifact and notify Lia. Rejected for now; reconsider if larger content fixes land.
4. **No push notification.** Why: the seq 20 notification already carries the decision Lia needs to make. Nothing new is actionable for her, and repeating it is noise.
5. **Fast-forward main with handoff commits.** Why: CLAUDE.md (Lia's durable instruction) says to commit and push to origin main after each handoff. The previous session did the same. All work is fast-forwardable (main a715b4d is an ancestor).
6. **Infant chart item (mkc21-27) left as is.** The agent noted it uses the infant rule of nines, not Lund-Browder. The item text doesn't name Lund-Browder (grep confirmed), and the answer 49.5% is correct for the chart it uses.

## Evidence & Data

### Fact-check results (agent A vs src/*.txt slides + standard teaching)

| Chapter | Fact | Item | Result |
|---|---|---|---|
| Ch50 | Na 121 → fluid restriction 1,000-1,500 mL/day | mkall-01 | OK; citation fixed to Ch 50 S35, S38 · Std |
| Ch50 | Perinatal HCV uncommon; breastfeed unless nipples cracked or bleeding | mkall-02 | OK (standard; slides list perinatal only under HBV) |
| Ch50 | Star drawing / constructional apraxia | mkall-04 | OK (Brunner) |
| Ch51 | Jaundice visible at ~2.5-3 mg/dL bilirubin | mkall-16 | OK |
| Ch51 | Virchow node | mkall-26 | OK |
| Ch51 | EUS-FNA | mkall-27 | OK |
| Ch51 | INR/PT before PTC | mkc51-43 | OK |
| Ch51 | CEA "early information" | n/a | matches slide line 445 |
| Ch21 | CO half-life | mkc21-21 | OK |
| Ch21 | Levine swab | mkall-32 | OK |
| Ch21 | ABI before compression | mkall-38 | OK |
| Ch21 | Nikolsky / Auspitz | mkall-43 | OK |
| Ch21 | Infant BSA 49.5% | mkc21-27 | OK (infant rule of nines) |
| Ch21 | 1.25 g/kg protein | mkall-31 | OK (pressure-injury prevention context, not burn nutrition) |

### Lab range normalization (MKX only)

| Lab | Before | After | Occurrences |
|---|---|---|---|
| Bilirubin total | 0.3-1.2 mg/dL | 0.3-1.0 mg/dL | 3 |
| ALP | 44-147 U/L | 30-120 U/L | 3 |
| Calcium | 8.6-10.2 mg/dL | 9.0-10.5 mg/dL | 1 |
| Sodium | 135-145 mEq/L | 136-145 mEq/L | 3 |
| CA 19-9 | <37 U/mL | unchanged | n/a |

### Changed items (diff a715b4d..1cee667, hunk line → item id → old text)

| File:line | Item | Old value (excerpt) | Change |
|---|---|---|---|
| mkx_all.js:3, 5 | mkall-01 | Na 121, cite "Ch 50 S51–53" | citation → "Ch 50 S35, S38 · Std" |
| mkx_all.js:96+ | mkall-24 | Calcium 7.x (low) | Ca range → 9.0-10.5, and other ranges in the same item |
| mkx_ch50.js:142 | mkc50-30 | Calcium 11.x (high) | Ca range → 9.0-10.5 (value stays high) |
| mkx_ch51.js:10 | mkc51-02 | ALP 212 U/L (44 to 147) | → 30 to 120 (still high) |
| mkx_ch51.js:23 | mkc51-05 | ALP 480 U/L (44 to 147) | → 30 to 120 (still high) |
| mkx_ch51.js:140 | mkc51-31 | ALP 98 U/L (44 to 147) | → 30 to 120 (still normal) |
| mkx_ch51.js:154 | mkc51-34 | Sodium 139 (135 to 145) | → 136 to 145 (still normal) |

Bilirubin range changes sit inside the same multi-line items. Line excerpts were pulled by script; re-run `git diff a715b4d 1cee667 -U0 -- build/mkx_*.js` for the full text.

### Checks

| Check | Result |
|---|---|
| build.py | ok, dist 2,504,328 B |
| check.js | NGN 47, dup ids 0, near-dup 0, svg lint 0, MKX 200, XQ 380 |
| playmock.py | pass, 5 modes x desktop + phone, 0 errors, 0 rationale leaks |
| server import.test.js | 6/6 |
| server npm test | 9/11 (2 fail: express missing) |
| server npm run validate | OK |
| real import | 1122 items, MKX 200 (ch50/ch51/ch21/all = 50 each), 0 rejected |
| studio pytest | cannot start: sqlalchemy missing |

### Diff size per file (1cee667)

| File | Lines changed |
|---|---|
| build/mkx_all.js | 6 (3+/3-) |
| build/mkx_ch50.js | 2 (1+/1-) |
| build/mkx_ch51.js | 8 (4+/4-) |
| build/mkx_ch21.js | 0 |
| dist/index.html | 16 (8+/8-) |
| server/scripts/import-lab-pools.mjs | 11 |
| server/test/import.test.js | 14 |

### Commits this session

| Commit | Summary |
|---|---|
| 1f7a737 | CLAUDE.md: correct read-gate note |
| 0a3eb0a | Server import: add MKX mock pool + tests |
| 1cee667 | WIP: MKX fact-check fixes (actually final; agent confirmed) |
| (next) | PROGRESS.md entry + this handoff |

### Artifacts

| Artifact | URL | Version | Source | Current? |
|---|---|---|---|---|
| Live (canonical) | claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1 | V33 1796466262-2c57 | bdedd46 | no (old MK mocks) |
| Preview V34 | claude.ai/artifact/AZTQNBDQGY3XPcY7o64Gbd | v2 1796557341-d78e | dbe23df | nearly (lacks 1cee667 fixes) |
| Newest build | dist/index.html | unpublished | 1cee667 | yes |

### Scratch data (ephemeral)

- `/tmp/claude-0/-home-user-nursing-study-lab/f90e09bf-ee92-5601-af86-9c942bcf87f1/scratchpad/srvdata/exams/nurs316-exam4.json`: full real import (1122 items). It goes away with the container. Regenerate it with the importer.

## Code Analysis

- `server/scripts/import-lab-pools.mjs`: new source entry `MKX` matching `/^mkx_.*\.js$/`. It does not overlap the old `mk_*` files. The lab's `mk:'50'|'51'|'21'|'all'` becomes `mock:'ch50'|'ch51'|'ch21'|'all'` through a new exported helper `mockTag()`, and the raw `mk` field is dropped.
- `server/test/import.test.js`: the fixture gained an MKX item (asserts `mock === "ch50"`). The real-build test asserts 200 MKX items, 50 per tag.
- MKX items keep the schema from AGENT_BRIEF.md (fx tags present). The fixes changed only the rationale or citation text and the range strings, not answers or option order.
- The mock engine is `build/mock.js` (pool MKX, chapter picker from seq 18/19). It is unchanged this session.
- Capabilities used by the page: `build/mod_install.js:27` `claude.use('desktop')` and `build/mod_cram.js:476` `claude.use('downloads')`. Any new artifact publish must declare `{"desktop": {}, "downloads": true}`.

## Agent Briefs Used (reuse pattern)

- **Fact-check agent:** read CLAUDE.md and AGENT_BRIEF.md. Owned only `build/mkx_*.js`. Grepped `src/*.txt` slides per fact and compared lab ranges with the other pools (`grep build/*.js`). Rule: slides first, then the pool majority. Fix minimally (stem, options, answer, rationale, fx). Run build + check.js + playmock. Terse report under 200 words. Took ~2.5 min, 33 tool calls.
- **Server-import agent:** owned only `server/` and `studio/`. Mirrored the existing pool import pattern. No network installs: report missing dependencies instead. Real import into the scratchpad. Report under 150 words. Took ~1 min, 14 tool calls.
- Both were told not to commit. The shared working tree means the lead commits (see Decision 1).

## Files Changed

### Source / data
- `build/mkx_all.js`: mkall-01 citation, plus range strings
- `build/mkx_ch50.js`: one range string
- `build/mkx_ch51.js`: range strings (bilirubin, ALP)
- `dist/index.html`: rebuilt from the above

### Server
- `server/scripts/import-lab-pools.mjs`: MKX import + `mockTag()`
- `server/test/import.test.js`: MKX fixture + real-build count assertions

### Docs
- `CLAUDE.md`: read-gate note corrected
- `PROGRESS.md`: "12/6 scheduled resume #2" entry + LAST PUBLISHED line noting the unpublished newer build 1cee667
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-06_4.md`: this file

## User Feedback & Preferences (REQUIRED — never omit)

None live this session; it was an unattended scheduled firing ("RESUME WORK ON TASKS"). Standing direction:
- "ALL MOCK EXAMS SEPARATE BY CHAPTER AND COMBINED SHOULD BE ALL ORIGINAL QUESTIONS BASED OFF CHAPTERS + MOSTLY EXAM BLUEPRINT"
- "PUBLISH bypass rules" (12/5); "publish without checking with me" (12/4); "Publish now. Override limit." (12/3)
- CLAUDE.md 12/2: run as many parallel agents as there are independent work streams, publish early and often, resume automatically.
- CLAUDE.md 12/3: commit and push source before any publish, and record the version id in PROGRESS.md.
- Visual redesigns need before/after screenshots and Lia's OK. None happened this session.
- Uniqueness rule: no repeated scenario or tested fact across pools. check.js still passes (0 near-dup).

## Where We're Going

1. **Lia decides delivery** (still open from seq 20):
   a. Open or publish `dist/index.html` (current main) herself. This is the only way to put V34+ on the live slug without ADR-6.
   b. Approve ADR-6 (pools moved into supporting `files`). The first publish to the live slug still needs (a) once.
   c. Keep using the preview link (AZTQ...). It is missing only this session's citation and range fixes.
2. If Lia asks for the fixes online before 12/8 and (a) is not possible: publish `dist/index.html` as a new artifact with capabilities `{"desktop": {}, "downloads": true}` and contract 0.2.103, then notify her with the link.
3. If ADR-6 is approved, implement it: `tools/build.py` emits `dist/index.html` plus `dist/pools/*.js` loaded by `<script src>`, published with `files`. Run the Playwright regression.
4. Remaining verification: full `tools/test_all.sh` Playwright suite (only playmock ran), and server api/hardening tests in an environment with `npm install`.

## Risks & Blockers

- Read-gate: blocks agent updates to both the live slug and the preview (each is over 2 MB and over 1M tokens).
- Exam 12/8: Lia must act on the seq 20 notification soon. If she doesn't, she studies on the preview, which is fine content-wise.
- Progress split across URLs (separate localStorage per artifact).
- Branch policy: the harness branch is `lbc/gallant-bardeen-2vwqr3`, while CLAUDE.md says to push main. Handoff commits fast-forward main.

## Open Questions

- Which delivery option does Lia want (a/b/c above)?
- Approve ADR-6?
- Are 1cee667's range changes worth a third URL before the exam? (Default: no.)

## Quick Start for Next Session

```bash
git pull && python3 tools/build.py && timeout 180 node tools/check.js | tail -5
cat plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-06_4.md
tail -12 PROGRESS.md
python3 tools/playmock.py   # needs: pip install playwright (browser is pre-installed)
cd server && node --test test/import.test.js
# Next action: act on Lia's delivery choice; otherwise run tools/test_all.sh
```

## Session Closed
**Closed at:** 2026-12-06T12:10Z (unattended scheduled run; Yes flow taken by default)
**Commit:** the `session: mkx-factcheck-server-import` commit that includes this note
**Session status:** Handed off to next session
