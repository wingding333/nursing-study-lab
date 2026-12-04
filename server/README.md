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
| `AUTH_TOKENS_FILE` | `.secrets/tokens.json` | token hashes (git-ignored) |
| `SHUFFLE_SECRET` | random per start | at least 32 characters; keeps option order stable across restarts |
| `TRUST_PROXY_HOPS` | `0` | number of reverse proxies, so per-IP limits see the client address |
| `MIN_ANSWER_MS` | `1500` | minimum gap between graded answers per token |
| `LIMIT_IP`, `LIMIT_CONTENT`, `LIMIT_ANSWERS` | 600, 30, 300 | requests per 15 minutes |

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
3. `node scripts/validate-all.mjs` — must pass.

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

Validation (mirrors `tools/check.js`): no duplicate ids, no near-duplicate stems (Jaccard > 0.42), every item has an `fx` tag and a `topic` that exists in the exam, stems long enough to avoid giveaways.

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
- **ADR-S3 — Validation shared between API and CLI.** `lib/validate.js` enforces the lab's rules at author time and at POST time, so bad content can't enter the store. Trade-off: duplicates logic that also lives in `tools/check.js`; kept in sync manually.
- **ADR-S4 — Opaque hashed tokens, allowlisted public view, stateless shuffle.** Why: revocable without a database; a new item field cannot leak by default; option order needs no session store. Alternative: JWT (rejected: revocation needs a store anyway); deny-listing answer fields (rejected: fails open). Trade-offs: rate limits and answer timing live in memory (reset on restart, single process); `lib/grade.js` duplicates `build/qengine.js`, held together by `test/parity.test.js`.
