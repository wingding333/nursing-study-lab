# Handoff — NURS 316 Exam 4 Study Lab + Studio

- Date: 2026-12-05
- Status: Render deploy finalized at Starter (paid). Platform choice re-litigated and settled this
  session — final answer is Render, nothing further to build until Lia does the first real deploy.
- Chain: standalone-82f222b3
- Parent: seq 14 (`HANDOFF_nurs316-exam4-lab_2026-12-05.md`)
- Seq: 15

## Reference Documents
- `CLAUDE.md` (session-start rules, hard rules, ADRs)
- `plans/handoffs/HANDOFF_nurs316-exam4-lab_2026-12-05.md` (seq 14, this one's parent)
- `plans/specs/studio-high-assurance/RELEASE_GATES.tsv` and `GATE_STATUS.md`
- `studio/docs/OPERATIONS.md`
- `studio/deploy/render.yaml` (the live config)

## The Goal
Same two tracks as always: (1) the claude.ai study-lab artifact, untouched this session; (2) `studio/`,
the self-hosted FastAPI app, governed by `RELEASE_GATES.tsv`. This handoff covers only track 2.

## Where We Are
- Seq 14 left `studio/deploy/render.yaml` as a **free-tier** Blueprint: app + free Postgres only, no
  model server, no auto-backup (Render's free plan has no Private Service/Background Worker/Cron Job
  at all — confirmed against Render's docs).
- Lia then asked "is render the best option though???" — a fair question given the real cost once
  Private Service pricing is added. Did NOT just reassure her; launched a background research agent to
  compare Railway, Fly.io, DigitalOcean App Platform, and a bare VPS (Hetzner + the existing Docker
  Compose file) on real 2026 pricing, private-networking support, persistent storage, and ops burden
  for a non-technical solo user. Agent's ranking: Railway first (real private networking by default, no
  free-DB-expiry trap, ~$15-30/mo), Render close second (~$14.30/mo, already built), Fly third (cheap
  Postgres auto-pauses — a footgun), bare VPS/Coolify last (cheapest but leaves OS/DB patching risk on
  a non-sysadmin for data she says must never be lost).
- Presented this as a comparison card (not prose) and asked her to pick. She picked **Railway**.
- Before building anything for Railway, verified its actual 2026 config-as-code system rather than
  assuming it works like Render's `render.yaml`:
  - Railway's old `railway.json`/`railway.toml` (single-service build/deploy settings) is **deprecated**,
    hard cutoff 2026-12-01 — i.e. essentially now. New services can't even opt into it.
  - The replacement, Infrastructure as Code (`.railway/railway.ts`), is a **TypeScript file evaluated by
    the Railway CLI** (`railway config plan` / `railway config apply`), not something Railway reads
    automatically off a git push the way Render reads `render.yaml`. Real CLI install + `railway login`
    + `railway link` + `railway config apply` required — a materially more hands-on first-deploy flow
    than Render's "connect repo in dashboard."
  - Two things Railway's own docs **do not state**: (a) whether `service()` supports building from a
    Dockerfile at all (documented build examples are only command strings like `pnpm build`), and (b)
    whether a service with no `domains` entry is actually unreachable from the public internet, or
    whether Railway still assigns a public `*.up.railway.app` URL by default that you'd have to
    separately disable.
  - (b) is the one fact that matters most, since the whole point of isolating the model server is that
    it must never be public. Could not resolve it further without an actual Railway account to test
    empirically (not available in this sandbox).
- Surfaced this plainly rather than guessing or building a config on an unverified security property.
  Lia's answer: **"i need privacy wtf"** — stick with Render, where private-service isolation is
  confirmed and documented, over an unverified Railway config.
- **Final outcome: Render stays the host.** No repo changes resulted from the Railway detour — nothing
  was built or committed for it, since the unresolved question was caught before writing anything.
  `studio/deploy/render.yaml` at commit `1697fa7` (Starter web + disk + Starter model pserv, ~$14.30/mo,
  free Postgres) is the final, current config. Nothing new to commit this session.

## What We Tried
- Drafted the free-tier `render.yaml` (seq 14) → Lia questioned the cost → researched alternatives via
  a background agent rather than defending the choice from memory → presented findings as a comparison
  card → she picked Railway → researched Railway's actual config system before building anything →
  found an unresolved public-exposure-by-default question → flagged it rather than guessing → she chose
  to stay on Render given that gap. No code written or discarded in this chain; the only "waste" was
  research time, which is the correct place to spend it rather than a wrong deploy.

## Key Decisions
1. **Render over Railway, final.** Driven by one hard requirement (model server must never be public)
   that Render's docs confirm and Railway's docs don't. Not a cost decision in the end — Railway was
   plausibly cheaper and technically comparable on paper, but "plausibly" isn't good enough for a
   security property Lia was explicit about.
2. **No Railway config written at all.** Could have written a best-effort `.railway/railway.ts` and
   told her to verify privacy herself post-deploy (the other option offered). She declined that
   trade-off outright — correctly, since verifying "is my private model server actually private" after
   the fact means a window where it might not have been.

## Evidence & Data
- Railway Config as Code deprecation / hard cutoff 2026-12-01, and IaC (`​.railway/railway.ts`,
  TypeScript GA, Python/Go beta) as the only current system: `docs.railway.com/infrastructure-as-code`,
  `docs.railway.com/config-as-code`.
- Railway IaC reference gaps (Dockerfile builds undocumented; public-exposure-by-default undocumented):
  `docs.railway.com/infrastructure-as-code/reference` — confirmed via direct WebFetch, not inferred.
  `RAILWAY_PRIVATE_DOMAIN` is the one documented private-reference mechanism (a service's own env var
  exposing its internal hostname to other services) — this part IS confirmed, just not the "is this
  service's default state actually private" part.
- Render Starter pricing confirmed this session (prior handoff, seq 14): ~$7/mo web, ~$0.25-0.30/mo per
  GB disk, ~$7/mo private service.
- Comparison agent's figures (Railway ~$15-30/mo with a Hobby $5 credit floor then metered; Fly cheap
  Postgres auto-pauses at 15min idle, real always-on Postgres ~$38/mo; Hetzner CX23 ~€5.99-6.49/mo)
  came from a background research agent's web searches — not independently re-verified line-by-line,
  but the agent cited its sources and none of it ended up load-bearing since Render was kept.

## Code Analysis
N/A this session — no application code touched; this was entirely a hosting-platform decision.

## Reference: what WAS confirmed about Railway IaC (if ever revisited)
Kept here so a future session doesn't re-derive it from scratch, since most of the research stands even
though the decision went the other way:
- `postgres("name")` is a database helper; `db.env.DATABASE_URL` gives the connection string to another
  service's `env` block — this part is documented and solid.
- `RAILWAY_PRIVATE_DOMAIN` on a service's own `.env` exposes its internal hostname to other services in
  the same project (e.g. `api.env.RAILWAY_PRIVATE_DOMAIN` from a `web` service's config) — also solid.
  Combining it with a specific port wasn't shown in the docs.
- `volume("name", { region, sizeMB })` + `volumeMounts: { "/path": volumeRef }` on a `service()` call is
  the persistent-storage syntax; volumes attach to exactly one service; size can grow but not shrink.
- What would need live-account testing before ever trusting Railway for this app again: whether
  `service()` can build from a Dockerfile (only command-string builds like `"pnpm build"` are
  documented) and, critically, whether a service with no `domains` entry is actually unreachable from
  outside the project or merely lacks a *custom* domain while still getting a default public one.

## Files Changed
None. `studio/deploy/render.yaml` is unchanged from seq 14's final commit (`1697fa7`).

## User Feedback & Preferences (verbatim, this session)
- "is render the best option though???"
- (After a comparison card + pick) "not enough indepth research performed" — triggered the background
  research agent rather than a shallower follow-up answer.
- "this needs to be worth the charge. i need to be able to upload new content and generate without
  use[issue]" — drove the switch from free-tier to paid Render (disk + model server) in the prior
  session (seq 14), referenced here for continuity.
- "Railway — rebuild config, ~$15-30/mo, no expiry trap" (her click-through pick)
- "i need privacy wtf" — final word; settled Render as the host, full stop.
- Standing from earlier sessions, still in force: short, click-through (AskUserQuestion) questions, not
  prose blocks; don't pause work waiting on her; stop only at genuine, hard decision points.

## Where We're Going
1. Lia does the actual first deploy on Render: connect the repo, set the Blueprint path to
   `studio/deploy/render.yaml` (not repo root), set `STUDIO_TENANT_ID` and `MODEL_URL` (`sync: false`
   vars), deploy. This is the first time any of this runs outside a sandbox with no Docker daemon —
   expect real errors to debug.
2. If she wants scheduled backups later, the commented block at the bottom of `render.yaml` adds a
   `studio-backup` Private Service (~$7/mo more) with no other changes needed.
3. Unchanged, longer-term: `RELEASE_GATES.tsv`'s G03/G05/G06/G12/G13 need external action (hardware,
   paid certification, accredited audits) — a decision for her to explicitly descope or pursue, not
   something further coding sessions should keep re-attempting.

## Risks & Blockers
- Nothing in `studio/deploy/` has been run end-to-end anywhere this was written (no Docker daemon, no
  Render account available in this sandbox). Flagged in `render.yaml` and `OPERATIONS.md`. Treat the
  first real deploy as a trial run, not a known-good path.
- Free Postgres (kept free this round per her cost call) expires 30 days after creation — needs a
  restore plan before then.

## Open Questions
None blocking. The one real open question (Railway's public-exposure default) is resolved by *not*
using Railway, not by answering it.

## Quick Start for Next Session
```
cd ~/hub && git fetch && git log --oneline HEAD..origin/main   # check for parallel unattended work first
cat studio/deploy/render.yaml                                   # current, final Render Blueprint
```
Next action: wait on Lia's actual Render dashboard deploy attempt; fix whatever it reports as broken.
