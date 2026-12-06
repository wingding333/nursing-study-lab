# V34 published as a separate preview artifact; live slug still V33 (read-gate)

**Date:** 2026-12-06
**Status:** BLOCKED (live slug update) / COMPLETED (preview publish)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 study lab (exam 12/8/2026)
**Chain:** `standalone-82f222b3` seq `20`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-06_2.md` (seq 19)
**Prior chain:** ... > `HANDOFF_nurs316-exam4-lab_2026-12-06.md` (seq 18) > `HANDOFF_nurs316-exam4-lab_2026-12-06_2.md` (seq 19) > this

---

## Since Last Handoff

- Parent "Where We're Going" #1 was "Publish V34 (fresh 1M session) or give Lia `dist/index.html`". This session was an unattended scheduled firing ("RESUME ALL TASKS") that attempted it.
- The publish to the live slug was refused by the read-gate, as the parent predicted.
- New finding: the full Read of the live page is about 1.15M tokens, not ~900k. So "a fresh 1M-context session" (CLAUDE.md) cannot meet the gate either. CLAUDE.md's guidance is now out of date.
- Stopgap done: V34 published as a separate private artifact, and Lia was notified by push with the link.
- Parent items #2 (fact/range spot-check) and #3 (full Playwright suite, server import, CI, studio tests) were not worked on.
- Trajectory: the content is finished. Delivery is the only blocker, and ADR-6 is now the only path an agent can take to update the live slug.

## Reference Documents

- `CLAUDE.md`: project rules, publish discipline, read-gate note, ADR-1..4
- `PROGRESS.md`: master log. The new entry is at the bottom (12/6 scheduled resume)
- `AGENT_BRIEF.md`: sub-agent rules, question schema
- Parent handoff: `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-06_2.md`

## The Goal

Lia's NURS 316 Exam 4 (12/8/2026) needs the study lab with the 200 original mock questions (50 each for Ch50, Ch51 and Ch21, plus a combined 50) in her hands before the exam. The mock content was finished in seq 19 and committed on main (e4b4070, handoff dbe23df). This session's goal was to get that build published. The canonical place is the live artifact slug e49dcf53 (https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1), which Lia already uses.

## Where We Are

- Live slug e49dcf53 is still Version 33, version id `1796466262-2c57`, built from source bdedd46.
- New preview artifact: https://claude.ai/artifact/AZTQNBDQGY3XPcY7o64Gbd
  - Version 1: `1796557321-7ef6`, published without capabilities, and the tool warned that desktop and downloads were undeclared.
  - Version 2: `1796557341-d78e`, with contract `0.2.103` and capabilities `{"desktop": {}, "downloads": true}`. This is the current one.
  - Built from `dist/index.html` at main dbe23df, with no source changes.
  - Its page title comes from the HTML `<title>`, "NURS 316 Exam 4 Study Lab". The `title` parameter ("NURS 316 Study Lab V34") was ignored because the tag wins.
  - It is not shared with the org or by link. Lia must share it from the Share menu if anyone else needs it.
  - The remote session cannot subscribe to it, so new comments and versions won't come back to this session.
- Lia was notified by PushNotification (mobile push requested) with the link, the blocker and the two ways to update the live slug.
- `PROGRESS.md` has a new entry plus the line `LAST PUBLISHED (live slug e49dcf53): 1796466262-2c57 (Version 33). PREVIEW V34: AZTQNBDQGY3XPcY7o64Gbd v2 1796557341-d78e from dbe23df.` It was committed as 7538932 on branch `lbc/cool-volta-zc91i3`.
- Build check this session: `python3 tools/build.py` passed. `dist/index.html` is 2,504,326 bytes and byte-stable with the committed copy (git status clean after the build).
- `node tools/check.js` tail: XQ 380, NGN cases 47, cross-pool dup ids 0, near-dup pairs 0, svg attr-slash lint 0.
- Playwright was not re-run this session, since no source changed. Seq 19's `playmock.py` pass stands.
- The scratch worktree for the bdedd46 build was removed (`git worktree remove --force`).

## What We Tried (Chronological)

1. **Sync.** The local branch `lbc/cool-volta-zc91i3` was at the same commit as origin/main dbe23df. The ff-merge said "Already up to date".
2. **Build and check.** Both passed (numbers above).
3. **Publish to the live slug, attempt 1.** The classifier asked for the identical call to be repeated, because it reviews the call with the artifact's facts (own artifact, outside guests invited). This matches the known "retry once" rule.
4. **Publish to the live slug, attempt 2.** Refused by the read-gate: "differs in 57 places: 136 lines on the live page that yours lacks and 1,038 only in yours". The tool saved the live source to `/root/.claude/projects/-home-user-nursing-study-lab/1f3b185c-014e-5936-accd-19e53fed4743/tool-results/artifact-e49dcf53-1796466262-2c57.html`: 16,275 lines, 2,294,872 bytes. It must be Read in full before a publish is allowed.
5. **Diff of live vs dist** (script, kept out of context). 140 `<` lines. They were the platform wrapper, the old MK mock code, and old versions of the pm51/pm21/qb21 lines from before the fx tags.
6. **Diff of live vs a build of bdedd46** (git worktree in the scratchpad). Only 3 diff lines: wrapper line 1, and a blank line plus `</body></html>` at the end. So live is exactly V33 source plus the wrapper, and main's dist is a strict superset. Nothing on live would be lost by publishing dist.
7. **Size planning.** awk chunking at 150 KB gives 16 chunks: 1-1553, 1554-2970, 2971-4118, 4119-5194, 5195-5956, 5957-6945, 6946-7582, 7583-8228, 8229-9026, 9027-10379, 10380-11510, 11511-12619, 12620-13696, 13697-14859, 14860-15986, 15987-16275. The longest line is 1,838 characters.
8. **Read of chunk 1 (lines 1-1553).** Refused: "File content (75177 tokens) exceeds maximum allowed tokens (25000)". That gives about 75k tokens per 150 KB, so roughly 1.15M tokens for the whole file. Abandoned: it is bigger than a 1M context. Reading it with `allow_large` plus compaction would cost several million cached input tokens with no guarantee that the gate's read tracking survives compaction.
9. **Stopgap: publish dist as a new artifact** (no `url`). It succeeded as Version 1. Earlier, on 12/3, a "private staging publish" had been denied by the classifier. This time it was allowed.
10. **Capabilities.** Checked the code: `build/mod_cram.js:476` calls `claude.use('downloads')` (cram sheet download), and `build/mod_install.js:27` calls `claude.use('desktop')` (install as app). Both are repo code that Lia approved, and the live slug already had them declared. Loaded the `artifact-capabilities` skill and republished with `{"desktop": {}, "downloads": true}` and contract 0.2.103. That became Version 2.
11. **Notification** sent to Lia with the preview link and the options.
12. **Recorded** in PROGRESS.md and committed (7538932).

## Key Decisions

1. **Publish to a separate preview URL rather than skipping the publish.**
   - Why: the exam is 12/8, two days away. The mock exams are the deliverable Lia asked for, and CLAUDE.md says to publish early and often before limits hit.
   - Alternative: wait for Lia to open `dist/index.html`. That is still offered, but it depends on her being at a computer with the repo.
   - Alternative: force the read with `allow_large` over many turns. Rejected: about 1.15M tokens is more than the context, and very costly.
   - Trade-off: there are now two URLs, and the preview's localStorage is separate (each artifact has its own origin). Her progress, XP, mock history and coins on the live slug don't carry over to the preview.
2. **No `force: true`.** That discards the newer live version and is only for when the person says so. Not applicable here: the gate wants a read, not a conflict override.
3. **Declared desktop and downloads on the preview.** Why: the page's own code needs them, and the live slug had them. Without them, the install and cram-download buttons resolve `null` and hide.
4. **Contract pinned to 0.2.103**, the current runtime contract, rather than `latest`. Why: the publish warning asked for a contract, and pinning makes behavior reproducible.
5. **No source changes this session.** Why: nothing was needed for the publish, and it keeps repo and preview identical (dbe23df dist).

## Evidence & Data

| Check | Result |
|---|---|
| build.py | ok, dist 2,504,326 B |
| check.js | 0 near-dup, 0 dup ids, NGN 47, XQ 380, svg lint 0 |
| live vs dist diff | 140 live-only lines (old MK and old item lines, wrapper) |
| live vs bdedd46 build | 3 lines (wrapper only) |
| live page | 16,275 lines, 2,294,872 B, ~75k tokens per 150 KB, ~1.15M tokens total |
| Read cap per call | 25,000 tokens unless `allow_large` |
| preview v1 | 1796557321-7ef6, no caps |
| preview v2 | 1796557341-d78e, contract 0.2.103, desktop + downloads |

| Artifact | URL | Version | Source |
|---|---|---|---|
| Live (canonical) | claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1 | V33 1796466262-2c57 | bdedd46 |
| Preview V34 | claude.ai/artifact/AZTQNBDQGY3XPcY7o64Gbd | v2 1796557341-d78e | dbe23df |

| Commit | Summary |
|---|---|
| dbe23df | Handoff seq 19: original mock exams (main, the source of the preview) |
| 7538932 | Record V34 preview publish; live slug blocked by read-gate (this session) |
| (next) | This handoff |

## Code Analysis

- `build/mod_install.js:27`: `claude.use('desktop')`, the install-as-app button.
- `build/mod_cram.js:476`: `claude.use('downloads')`, the cram sheet download. Returns `null` and hides when the capability is not granted.
- The live page's line 1 is the platform skeleton wrapper (`<!doctype html>...<style>:root{color-scheme:light}body{margin:0;...`). The trailing lines are a blank line and `</body></html>`. Our dist has neither, and the publish adds them.
- The mock engine (seq 19) serves pool `MKX`. The old `MK` code (`mkBuild(quick)`, `MKCH`, 50 items) is what live still runs.

## Files Changed

### Docs
- `PROGRESS.md`: appended the 12/6 scheduled-resume entry and the LAST PUBLISHED / PREVIEW line.
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-06_3.md`: this file.

### Source / data
- None.

### Scratch (not in repo)
- `/tmp/claude-0/-home-user-nursing-study-lab/1f3b185c-014e-5936-accd-19e53fed4743/scratchpad/live_vs_dist.diff`: the live vs dist diff.
- Live V33 source saved by the tool (path in What We Tried #4). It is ephemeral and goes away with the container.

## User Feedback & Preferences (REQUIRED — never omit)

None live this session; it was unattended. Standing direction from prior sessions:
- "ALL MOCK EXAMS SEPARATE BY CHAPTER AND COMBINED SHOULD BE ALL ORIGINAL QUESTIONS BASED OFF CHAPTERS + MOSTLY EXAM BLUEPRINT"
- "PUBLISH bypass rules" (12/5)
- "publish without checking with me" (12/4)
- "Publish now. Override limit." (12/3)
- CLAUDE.md 12/2: as many parallel agents as there are work streams, publish early and often, resume automatically.
- CLAUDE.md 12/3: commit and push source before publishing, and record the version id in PROGRESS.md.
- Visual redesigns need before/after screenshots and Lia's OK (V34 has no redesign, only new mock pools and a chapter picker from seq 18/19).

## Where We're Going

1. **Lia decides how V34 reaches the live slug.** The options, in the notification:
   a. She opens `dist/index.html` herself, or publishes it from her own claude.ai chat.
   b. She approves ADR-6: move the question pools (QB/SW/PM/TR/MK/MKX/NGN/XQ) out of `index.html` into supporting `files` (JS/JSON) so the page is small. The first publish to the live slug still needs one full read of the current live page, so (a) is also needed once.
   c. She uses the preview link (AZTQNBDQGY3XPcY7o64Gbd) for exam prep. Progress doesn't transfer.
2. If ADR-6 is approved, implement it: `tools/build.py` emits `dist/index.html` plus `dist/pools/*.js`, and the page loads them with `<script src>`. Publish with `files`. Verify with Playwright.
3. Spot-check the facts and lab ranges the agents chose (parent Open Issues): Ch50 Na fluid restriction, perinatal HCV, star-drawing test; Ch51 bilirubin threshold, Virchow node, EUS-FNA, PT/INR before PTC; Ch21 CO half-life, Auspitz, Levine swab, ABI, Nikolsky, infant BSA, 1.25 g/kg protein; ALP, bilirubin, Ca and CA 19-9 ranges.
4. Remaining seq 18 items: full Playwright suite, real server import (it does not import MKX), CI run, studio tests.
5. Update CLAUDE.md's read-gate note: a 1M session is NOT enough (about 1.15M tokens).

## Risks & Blockers

- **Read-gate** blocks every agent update to the live slug until ADR-6 or a manual publish by Lia.
- Two URLs can confuse Lia, and progress is split between them.
- The exam is 12/8. Lia must see the notification in time.
- The branch-vs-main push policy: the harness says to push only to `lbc/cool-volta-zc91i3`, while CLAUDE.md says to push to origin main. This session pushed to the branch, and to main only as a fast-forward of the handoff commits.

## Open Questions

- Does Lia want V34 on the main link (via a manual publish), or is the preview link enough for the exam?
- Approve ADR-6 (pools moved into supporting files)?

## Quick Start for Next Session

```bash
git pull && python3 tools/build.py && timeout 120 node tools/check.js
# Key files
cat plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-06_3.md
tail -5 PROGRESS.md
# Preview artifact (this session's): https://claude.ai/artifact/AZTQNBDQGY3XPcY7o64Gbd
# Next action: act on Lia's answer (manual publish / ADR-6 / preview only)
```
