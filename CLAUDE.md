# CLAUDE.md — Nursing Study Lab (NURS 316 Exam 4 + lab generator)

Owner: Lia (BSN student, University of Bridgeport). Repo: github.com/wingding333/nursing-study-lab (private).
Live artifact: https://claude.ai/artifact/VENWoYrcoRZ8koDeLgLXm1 (slug e49dcf53-305d-4a52-96d6-be2d951d6ab8).

## Session start (every session)
1. Read the newest file in `plans/handoffs/` (highest date/seq). Continue from its "Where We're Going".
2. Read `PROGRESS.md` (master log, KEEP LIST, rules) and `AGENT_BRIEF.md` (sub-agent rules, question schema).
3. Verify state: `python3 tools/build.py && node tools/check.js`.

## Session end / saving progress
- ALWAYS use the `/handoff` skill (`.claude/skills/handoff`). NEVER write freeform handoff summaries.
- Use `/handoffplan` when research is done and the next session should execute a phased plan.
- Handoffs go in `plans/handoffs/`. Commit and push to `origin main` after each handoff.
- If the session is in claude.ai (no slash commands): read `.claude/skills/handoff/SKILL.md` and follow it manually.

## Usage limits: auto handoff + auto resume (Lia, 12/2)
- Keep each chat short; do heavy work in fresh chats. After every milestone: update the current handoff, commit, push.
- Before any long step (big build, many agents), schedule a one-off resume (create_trigger run_once_at ≈ 5 h later) whose
  prompt says: attach + clone wingding333/nursing-study-lab, read CLAUDE.md and newest plans/handoffs file, continue.
  Delete it (delete_trigger) if the work finishes first. When a limit stops work, the trigger restarts it.
- Sub-agents commit + push their own files when done (`git pull --rebase --autostash` first).
- Parallelism (Lia, 12/2, critical): keep as many background agents running as there are independent work streams, to finish ASAP.
  Split by file ownership (no two agents edit the same file); lead integrates, rebuilds dist, regresses, publishes.
- CRITICAL (Lia, 12/2): when resuming work, launch AS MANY agents as possible to finish quickly. Make agents live immediately
  on resume (don't just plan them). Make sure completed work is PUBLISHED before the usage limit is hit — publish early and
  often rather than batching to the end. ALWAYS resume work automatically when the usage limit resets.

## Questions
- When requirements are ambiguous, ask brief, targeted questions (one AskUserQuestion call, ≤4) instead of assuming or over-explaining; keep working on other parts meanwhile.

## Build / test / publish
- Build: `python3 tools/build.py` → `dist/index.html` (single file; artifact page).
- Content checks: `node tools/check.js` (giveaway length, near-duplicate stems Jaccard > 0.42, bad tp, dup ids).
- Playwright regression: `tools/play*.py` at 1512x860 light (MacBook Pro 14") and 390x844 dark. Init script sets `n316e4:intrOn=false`.
- Publish via the artifact tool to the slug above; retry once if refused for outside guests.
- CRITICAL (publish discipline, 12/3): ALWAYS `git commit && push` source BEFORE publishing, and record the published version id in PROGRESS.md (`LAST PUBLISHED: <id>`). A session that published without committing (12/3 ~01:50) created a live-vs-repo drift that cost a full recovery session. Never publish from a build you did not also commit.
- READ-GATE reality (12/3, corrected 12/6): updating the live artifact requires the tool to have Read every line of the current live page first. Live V33 is 2.29 MB / 16,275 lines ≈ 1.15M tokens (~75k tokens per 150 KB) — it does NOT fit even a fresh 1M-context session. CORRECTION 12/6 (seq 22): `publish_files` with `base_version` from `get_artifact` DID update the live slug (V34 `1796560091-d821`, V35 `1796560303-6148`) without a full-page Read; the first call is refused for outside guests, an identical retry succeeds. Try that first. Older options: Lia publishes/opens `dist/index.html` herself, or ADR-6 below. Stopgap used 12/6: publish dist as a separate preview artifact (V34 preview: claude.ai/artifact/AZTQNBDQGY3XPcY7o64Gbd; separate localStorage). DURABLE FIX (ADR-6 candidate, needs decision): move the question pools out of `index.html` into supporting `files` (JSON/JS) so the page is small and every future publish is cheap.

## Hard rules (from Lia)
- Visual redesigns: send before/after screenshots and get her OK before publishing. Never remove items on the KEEP LIST.
- Blueprint focus: every question under a topic tests that topic's blueprint focus.
- Uniqueness: no item in any pool (QB, SW, PM, TR, MK, NGN, XQ, drills, sim) repeats another item's scenario or tested fact. Tag items `fx:'tested fact'`.
- Don't stop work to wait for confirmation; work another section while a question is open.
- Neutral, direct tone; no filler. Document architectural decisions (why, alternatives, trade-offs).
- Audience: high-level nursing students with ADHD; design must be high-quality, animated, engaging.

## Context economy (Headroom principles — `resources/headroom-SKILL.md`)
Headroom (headroom-ai) compresses tool outputs/logs/history before they reach the model. It cannot run inside
hosted claude.ai sessions (no package installs, no proxy). Apply its rules by hand:
- Pipe long command output through `tail`/`head`/`grep`; keep error lines, first/last items, outliers.
- Never paste whole data files (question pools) into context; query them with node/python one-liners.
- Sub-agents report tersely (counts, ids, failures), not full content.
- Running Claude Code locally: `uv tool install --python 3.13 "headroom-ai[all]"` then `headroom wrap claude`.

## Architecture decisions
- ADR-1 Single-file hub artifact, hash routing. Why: skill requires one seamless hub; artifact hosts one page.
  Alternative: multi-artifact links (rejected: breaks flow). Trade-off: 1.6 MB page; build concatenation keeps source modular.
- ADR-2 Concatenating build (template + css + modules in fixed order) instead of a bundler. Why: no network/npm in sessions;
  zero dependencies. Trade-off: global scope, order-sensitive modules.
- ADR-3 Pools as plain JS arrays (QB/SW/PM/TR/MK/NGN/XQ) validated by `check.js`. Enables the planned lab generator
  (load new data → same engine). Trade-off: content edits require rebuild.
- ADR-4 Repo + handoff files as cross-session memory. Why: chats compact and expire; repo is durable and versioned.
