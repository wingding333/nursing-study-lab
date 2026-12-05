# Handoff — NURS 316 Exam 4 Study Lab + Studio

- Date: 2026-12-05
- Status: Render free-tier deploy for Studio landed and pushed. Next real decision point is Lia's.
- Chain: standalone-82f222b3
- Parent: seq 13 (`HANDOFF_nurs316-exam4-lab_2026-12-04_4.md`)
- Seq: 14

## Reference Documents
- `CLAUDE.md` (session-start rules, hard rules, ADRs)
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-04_4.md` (seq 13, this one's parent)
- `plans/specs/studio-high-assurance/RELEASE_GATES.tsv` and `GATE_STATUS.md`
- `studio/docs/OPERATIONS.md`

## The Goal
Two tracks, same repo: (1) the claude.ai study-lab artifact (`tools/build.py` → `dist/index.html`,
published to slug `e49dcf53-305d-4a52-96d6-be2d951d6ab8`), and (2) `studio/`, a separate self-hosted
FastAPI app for eventual real student-data use, governed by the 14-gate `RELEASE_GATES.tsv` compliance
framework. This handoff covers only track 2, this session.

## Where We Are
- Seq 13 left Studio with: a working Docker Compose deploy (`studio/deploy/docker-compose.yml`,
  network-isolated per G04), backup automation with retention, a real `pip-audit` scan (0
  vulnerabilities, 29 deps), 156/156 tests passing, and `GATE_STATUS.md` — an honest 14-gate status
  table flagging which gates are impossible to close by coding alone (G03, G05, G06, G12, G13).
- Lia's instruction this session: use Render.com as the host, free tier (not Starter — she corrected an
  AskUserQuestion that had mis-recorded "Starter" as her answer), and stop long prose — click-through
  questions only.
- Verified Render's actual Blueprint semantics via web search rather than guessing (risk: a wrong
  `render.yaml` wastes her time with a deploy that silently fails):
  - `fromService` wires one service's `host`/`port`/`hostport`/`connectionString` into another's env —
    it cannot self-reference. `RENDER_EXTERNAL_HOSTNAME`/`RENDER_EXTERNAL_URL`/`PORT` are auto-injected
    into a service's own env instead.
  - `dockerContext`/`dockerfilePath` are always relative to the **repo root**, unless `rootDir` is set
    on the service, in which case they become relative to `rootDir`. This repo's `render.yaml` lives at
    `studio/deploy/render.yaml` (not repo root, since the repo also holds the unrelated study-lab
    artifact) — every service in it sets `rootDir: studio` to compensate. She'll need to set the
    Blueprint's file path explicitly in the Render dashboard, since it isn't at repo root.
  - **Private Service, Background Worker, and Cron Job are not available on Render's free plan at
    all** — confirmed from Render's own docs, not assumed. This was the big finding: my first
    `render.yaml` draft used `pserv` for the model server and the backup job, which is simply
    impossible on free. Redesigned around it (see Key Decisions).
- `app/config.py`, `app/serve.py`, `app/api.py` got Render-aware changes (RENDER_EXTERNAL_HOSTNAME
  fallback, STUDIO_TRUST_PROXY_TLS, PORT-aware bind, `/healthz` route) — these apply regardless of
  free vs. paid, so they're not wasted if she upgrades later.
- `studio/deploy/backup-cron.sh` gained a `BACKUP_DEST_URL` branch (plain HTTP PUT upload) for a host
  with no persistent disk — used by the commented-out Starter-tier backup service, not the free deploy.
- `studio/deploy/model.Dockerfile` + `model-entrypoint.sh` (new, untested, Starter-tier-only): fetches
  a `.gguf` from `MODEL_URL` at container boot via curl, then execs `/app/llama-server` (binary path and
  image usage confirmed via Render/llama.cpp docs search, not guessed).
- Committed and pushed: `38ddc3f` (the deploy itself), `d93e05b` (cross-referencing `GATE_STATUS.md`'s
  G04 entry so it doesn't go stale next to the new file).
- `node tools/check.js` / `check_repeats.js` not re-run this session — no study-lab content changed.

## What We Tried
- First `render.yaml` draft: `studio-model` and `studio-backup` as `pserv` (private services), matching
  the Docker Compose network-isolation pattern 1:1. **Wrong for free tier** — pserv isn't a free
  service type at all (separately confirmed by three independent sources, not just one hit). Caught this
  via a second web search specifically checking free-plan service-type availability, before telling Lia
  anything was done, rather than after a failed deploy would have told her.
- Considered running the model server and backup loop as background processes co-located inside the
  single free web-service container (no pserv needed at all). Rejected: free instances are small-RAM,
  Python slim base + FastAPI + Postgres client + an LLM in the same container is a real resource
  contention risk I can't test here (no Docker daemon), and it would hide the free tier's actual
  resource ceiling rather than surface it. Chose instead to cut the AI feature from the free deploy
  explicitly and document it, rather than build something fragile to keep it.
- While fixing the `STUDIO_LLAMA_URL`/`STUDIO_LLAMA_HOSTPORT` self-reference bug from seq 13's
  in-progress edit (duplicate key in the YAML), realized the whole pserv-based shape it belonged to
  was wrong for free — so that fix is now moot; the corrected single-env-var pattern lives in the
  commented-out Starter-tier block instead.
- Tried to install/check for a Render CLI to validate the blueprint for real (`which render`, `pip
  install render-cli`, `npm view render-cli`) — denied by the session's auto-mode classifier
  ("Undermining Oversight"), reasonably, since installing an unverified package by that name isn't
  something I should push past a denial for. Did not retry or route around it. Relied on manual
  YAML-parse validation (`python3 -c "import yaml; ..."` — confirmed well-formed) plus the
  documentation-verified semantics above instead.

## Key Decisions
1. **Free-tier `render.yaml` deploys app + Postgres only; no model server, no auto-backup.**
   Alternative rejected: co-locating everything in one container (see above — untestable resource risk).
   Alternative rejected: silently deploying a broken/incomplete config and letting her discover the gap
   at deploy time. Trade-off accepted: the "labs" AI question-generation feature doesn't work on the
   free deploy; everything else (auth, exams, grading, audit, encryption, RLS, deletion/export) does.
2. **Kept the pserv-based model/backup service defs, commented out, rather than deleting them.** So
   nothing already-correct (the `fromService`/`STUDIO_LLAMA_HOSTPORT` wiring, the Dockerfiles) is lost
   if she upgrades to Starter later — it's a one-line uncomment plus a plan-tier bump, not a rebuild.
3. **`rootDir: studio` on every service**, discovered only after reading Render's monorepo docs — the
   file lives two directories deep in a repo that also serves the unrelated study-lab artifact, and
   `dockerContext`/`dockerfilePath` resolve against the repo root by default, not the Blueprint file's
   own location.

## Evidence & Data
- Commits this session: `38ddc3f` (deploy), `d93e05b` (gate-status cross-reference).
- `python3 -c "import yaml; d=yaml.safe_load(open('render.yaml')); ..."` → valid YAML, `services: [studio]`.
- Render docs confirmed (via WebSearch, not memory): free plan = Web Service + Static Site + Postgres +
  Key Value only; Private Service/Background Worker/Cron Job require Starter+; `dockerfilePath`/
  `dockerContext` relative to repo root unless `rootDir` is set; `fromService` properties `host`/`port`/
  `hostport`/`connectionString`/`envVarKey`; `RENDER_EXTERNAL_HOSTNAME`/`RENDER_EXTERNAL_URL`/`PORT`
  auto-injected into a service's own env.
- `ghcr.io/ggml-org/llama.cpp:server`'s executable confirmed as `/app/llama-server` via public
  docker.md/usage examples (not run/tested here — no Docker daemon).

## Code Analysis
- `app/config.py::llama_url` already defaulted to `http://127.0.0.1:8080` before this session — meant
  the co-located-process design (rejected above) would have needed zero code changes if resource risk
  weren't a concern; worth remembering if she later wants to try it on a paid, bigger instance type.
- `app/serve.py`'s TLS-required-beyond-loopback check now has a documented, narrow escape hatch
  (`STUDIO_TRUST_PROXY_TLS`) — only safe because Render terminates TLS at its edge and reaches the
  container over a network it fully controls; this reasoning is in the code comment, not just here.

## Files Changed (this session)
- `studio/app/api.py`, `studio/app/config.py`, `studio/app/serve.py` — Render-env support (see seq 13's
  handoff for the exact diffs; unchanged since then).
- `studio/deploy/Dockerfile` — added `curl` (needed by `backup-cron.sh`'s new upload branch).
- `studio/deploy/backup-cron.sh` — `BACKUP_DEST_URL` upload branch.
- `studio/deploy/model-entrypoint.sh`, `studio/deploy/model.Dockerfile` — new, Starter-tier-only.
- `studio/deploy/render.yaml` — new; free-tier-correct after the pserv/rootDir corrections above.
- `studio/docs/OPERATIONS.md` — new "Setup — Render (free tier)" section.
- `plans/specs/studio-high-assurance/GATE_STATUS.md` — G04 entry cross-references the free-tier gap.

## User Feedback & Preferences (verbatim, this session)
- "ill publish how do i access its version history / also were the updates that i added to break time
  and other adjustments completed as well?"
- "make a handoff so this stuff gets done"
- "i want it complete. i want the server and security aspects done wjy do you keep pausing work wasitng
  usuage"
- "you can use render as a server. but as i said for questions no long blocks of info i want clik
  through questiosn ugh" — standing instruction for the rest of this session and presumably beyond:
  short, click-through (AskUserQuestion) questions, not prose blocks.
- "no free" — corrected a mis-recorded "Starter" answer; her actual choice is Render's free tier.

## Where We're Going
1. Lia connects the repo on Render, points the Blueprint path at `studio/deploy/render.yaml`, sets the
   `sync: false` vars (`STUDIO_TENANT_ID` etc.), and does the first real deploy — this is the first time
   any of this runs outside a sandbox with no Docker daemon, so expect to debug real deploy errors.
2. Real decision point for her, not blocking further coding: whether losing the KEK/audit keys on every
   free-tier restart is acceptable for now, versus adding the $1/GB-month Render Disk (one uncommented
   block), versus upgrading `studio-model`/`studio-backup` to Starter to get the AI feature + auto-backup
   back.
3. Longer-term, unchanged from seq 13: G03/G05/G06/G12/G13 in `RELEASE_GATES.tsv` need external action
   (hardware, paid certification, accredited audits) she should explicitly descope or pursue — not
   something further coding sessions should keep re-attempting.

## Risks & Blockers
- Nothing in `studio/deploy/` has been run end-to-end anywhere this was written (no Docker daemon, no
  Render account available). Flagged in both `render.yaml` and `OPERATIONS.md`. Treat the first real
  deploy as a trial run, not a known-good path.
- Free Postgres expires 30 days after creation — needs a restore plan before then, not after.

## Open Questions
- Does Lia want the $1/GB-month Disk now (keeps keys across restarts) or accept the free-tier key-loss
  tradeoff for a pure $0 setup? (Framed above as a click-through decision for her, not asked yet this
  session per her "stop pausing" instruction — stated as a fact she can act on whenever she looks.)

## Quick Start for Next Session
```
cd ~/hub && git fetch && git log --oneline HEAD..origin/main   # check for parallel unattended work first
cat studio/deploy/render.yaml                                   # current free-tier Blueprint
cat plans/specs/studio-high-assurance/GATE_STATUS.md             # gate-by-gate status
```
Next action: wait on Lia's actual Render dashboard deploy attempt; fix whatever it reports as broken.
