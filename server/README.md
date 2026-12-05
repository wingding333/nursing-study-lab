# exam-content-server

Portable store-and-serve API for study-lab exam content. **New exam = new data file, no code change.** Reusable across courses.

## Run

```bash
cd server && npm ci
npm run token -- issue student 30   # prints the token once
npm run token -- issue owner 90     # your own, unlocked copy
npm start                           # http://127.0.0.1:8788
npm test
npm run validate                    # check all exams (CI-friendly)
```

| Variable | Default | Meaning |
|---|---|---|
| `CLIENT_ORIGIN` | none | comma-separated exact origins allowed from a browser; `*` stops startup |
| `HOST`, `PORT` | `127.0.0.1`, `8788` | listen address. There is no TLS here: put a TLS proxy in front before any non-local use |
| `DATA_DIR` | `data/` | content tree (`courses.json`, `exams/`) |
| `AUTH_TOKENS_FILE` | `.secrets/tokens.json` | token hashes (git-ignored) |
| `SHUFFLE_SECRET` | random per start | at least 32 characters; keeps option order stable across restarts |
| `TRUST_PROXY_HOPS` | `0` | number of reverse proxies, so per-IP limits see the client address |
| `MIN_ANSWER_MS` | `1500` | minimum gap between graded answers per token |
| `LIMIT_IP`, `LIMIT_CONTENT`, `LIMIT_ANSWERS` | 600, 30, 300 | requests per 15 minutes |

Numbers must be plain digits. The process exits at startup if the config is invalid or the content tree is unreadable, and drains requests on SIGTERM.

## Deploy

```bash
cd server && docker build -t exam-content-server .
docker run -d -p 127.0.0.1:8788:8788 -v exam-tokens:/var/lib/exam \
  -e SHUFFLE_SECRET="$(openssl rand -hex 32)" -e TRUST_PROXY_HOPS=1 exam-content-server
docker exec <container> node scripts/token.mjs issue student 30
```

- Put a TLS proxy in front. Set `TRUST_PROXY_HOPS` to the real number of proxies: too low puts all users in one per-IP limit, too high lets a client forge its address.
- The command above generates a new `SHUFFLE_SECRET`. In real use, generate it once, store it and pass the same value on every deploy.
- Run **one instance**: rate limits and answer timing are held in memory.
- Mount a persistent volume for the token file and back it up. The image contains answers.

## What answer protection does and does not cover

- Exam and pool reads carry no answers. Grading one item returns that item's full key and rationale (practice feedback), so a token holder can collect keys one item at a time, bounded by `MIN_ANSWER_MS` and `LIMIT_ANSWERS`. Do not use this server for a proctored or scored exam.
- Every valid token can read every published exam; there is no per-course enrolment.
- The current offline lab ships its own answers to the browser; this server does not change that.

## API

All routes except health need `Authorization: Bearer <token>`.

| Method | Path | Role | Returns |
|---|---|---|---|
| GET | `/api/health` | none | `{ok:true}` |
| GET | `/api/courses` | any | courses + exam ids |
| GET | `/api/exams/:examId` | any | answer-free exam |
| GET | `/api/exams/:examId/pools/:pool` | any | answer-free pool |
| POST | `/api/exams/:examId/answers` | any | grade one item `{itemId, v, response}`; returns score and that item's rationale |
| GET | `/api/owner/exams/:examId` | owner | full exam with answers |
| POST | `/api/validate` | owner | uniqueness/dup-id/blueprint checks on a posted exam |

Public items carry `v`. Send it back with the answer; a `409` means refetch the item. Response indexes refer to the order as displayed (shapes are listed at the top of `lib/grade.js`). A selectable highlight segment is `{sel: text}`.

## Add future exam content

1. Create `data/exams/<examId>.json` (schema below).
2. Add the `examId` to its course in `data/courses.json` (or add a new course).
3. `npm run validate` (must pass). Until step 2 is done the exam is a draft that only owner tokens can read.

A student client fetches `/api/exams/<examId>` and posts answers back for grading. Items may use this schema or the lab shape (`fmt`, `o`/`rows`/`b`..., see `build/qengine.js`). Items with an unrecognised shape are not served. The current lab does not call this server and stays offline.

### Exam schema

```jsonc
{
  "id": "nurs318-exam1",
  "course": "nurs318",
  "title": "...",
  "chapters": [{ "id": "...", "title": "..." }],
  "topics":   [{ "id": "t-...", "chapter": "...", "blueprintFocus": "..." }],
  "pools": {
    "QB":  [{ "id": "...", "topic": "t-...", "fx": "tested fact",
             "stem": "...", "options": ["..."], "answer": 0,
             "rationale": "...", "cite": "S12|Std" }],
    "NGN": [ ... ]
  }
}
```

### Import the lab's pools

```bash
node scripts/import-lab-pools.mjs nurs316-exam4 --dry-run   # counts per pool + every failure, writes nothing
node scripts/import-lab-pools.mjs nurs316-exam4             # writes data/exams/nurs316-exam4.json if it all validates
```

Options: `--build DIR` (default `../build`), `--out DATA_DIR` (default `DATA_DIR` or `data/`), `--force` (write even with problems).

- Loads `qb_`, `sw_`, `pm_`, `tr_`, `mk_`, `ng_*.js` and `guide_ch*.js` with `node:vm` in a fresh context that holds only the empty pool arrays (no `require`, `process`, DOM or timers; 2 s timeout). UI modules never run. XQ takes the medication drills only (`mod_meds_c*.js`, run with the `MD` helper literal cut out of `mod_meds.js`); the other XQ items are built inside UI modules and are not imported.
- Topics come from the guides (`id`, `ch`, `title` → `blueprintFocus`). Items keep the lab shape; `tp` becomes `topic`. A PM monitor strip becomes a `Monitor` exhibit. Each NGN case step becomes one item `<caseId>-i<k>` (the ids `tools/check.js` uses) with the case chart as exhibits (notes unfold up to that step; history, vitals, labs, orders). Case debriefs (`check`, `outcome`) are not copied.
- Every item is checked on its own with `validateExam`; failing items are left out and listed. The file is written only if the whole exam then passes (near-duplicate stems included), so `npm run validate` agrees.
- Course, title, date and chapter titles are kept from an existing file with the same id. The output contains answers; students only see it through the allowlisted public view.

Validation (extends `tools/check.js`): no duplicate ids, no near-duplicate stems (Jaccard > 0.42), every item has an `fx` tag and a `topic` (or `tp`) that exists in the exam, stems of at least 12 words, an id the API accepts, a recognised shape and a gradable answer key. The exam `id` must match its filename and every listed exam must exist.

## Sharing this as a desktop app vs a cloud service

| | Desktop app (artifact `desktop` capability) | Cloud host (Render/Fly/etc.) |
|---|---|---|
| Who gets it | anyone you share the artifact with + Claude desktop app | any device with the URL |
| Content sync | **none** — each install has its own copy | **one source of truth**, everyone sees updates |
| Hosting/cost | none, offline | account + always-on, possible cost |
| Local FS access | full-access **refused if outside guests edited the artifact** → keep this owner-only | n/a |
| Best for | distributing a fixed content set to classmates | a live, shared, updatable library |

The content format is identical either way, so the data/ tree moves between models unchanged. A bundle that ships `data/` to a student ships the answers.

## Architecture decisions

- **ADR-S1 — File-based JSON store, not a database.** Why: zero infra, content is diff-able in git, and the whole `data/` tree bundles into the desktop app or copies to any host unchanged. Alternative: SQLite/Postgres (rejected for a single-student tool — adds hosting + migration overhead). Trade-off: no concurrent-write safety; fine for read-mostly serving.
- **ADR-S2 — Content schema decoupled from the lab engine (ADR-3).** The server speaks the same item shape the lab validates, so "load new data → same engine" works for any future exam. Trade-off: a one-time import mapping per legacy pool file (`scripts/import-lab-pools.mjs`).
- **ADR-S3 — Validation shared between API and CLI.** `lib/validate.js` enforces the lab's rules at author time and at POST time, so the author-time check and the owner's pre-upload check agree. The server does not re-validate content at startup or per request: run `npm run validate` (the Docker build does). Trade-off: duplicates logic that also lives in `tools/check.js`; kept in sync manually.
- **ADR-S4 — Opaque hashed tokens, allowlisted public view, stateless shuffle.** Why: revocable without a database; a new item field cannot leak by default; option order needs no session store. Alternative: JWT (rejected: revocation needs a store anyway); deny-listing answer fields (rejected: fails open). Trade-offs: rate limits and answer timing live in memory (reset on restart, single process); `lib/grade.js` duplicates `build/qengine.js`, held together by `test/parity.test.js`.
- **ADR-S5 — Listing in `courses.json` publishes an exam.** Why: a file dropped in `data/exams/` was readable by any student who guessed its id. Alternative: a `published` flag per exam (rejected: second source of truth, and a missing flag needs a default). Trade-off: `courses.json` is read on each student exam request.
- **ADR-S6 — Lock file around token writes.** Why: concurrent commands could overwrite each other and restore a revoked token. Alternative: database (see ADR-S1). Trade-off: a killed command can leave `<tokens>.lock`, which must be deleted by hand (the error names it); no automatic stale-lock removal, because guessing wrong reopens the race.
- **ADR-S7 — Single small container.** Why: portable to any host. Alternative: platform-specific config (can be added on top). Trade-offs: content changes need an image rebuild unless `DATA_DIR` is mounted; one instance only.
