# exam-content-server

Portable store-and-serve API for study-lab exam content. **New exam = new data file, no code change.** Reusable across courses.

## Run

```bash
cd server && npm install && npm start          # http://localhost:8788
node scripts/validate-all.mjs                   # check all exams (CI-friendly)
```

## API

| Method | Path | Returns |
|---|---|---|
| GET | `/api/courses` | all courses + their exam ids |
| GET | `/api/exams/:examId` | one exam (chapters, topics, pools) |
| GET | `/api/exams/:examId/pools/:pool` | one pool array (e.g. `QB`, `NGN`) |
| POST | `/api/validate` | run uniqueness/dup-id/blueprint checks on a posted exam |
| GET | `/api/health` | `{ok:true}` |

## Add future exam content

1. Create `data/exams/<examId>.json` (schema below).
2. Add the `examId` to its course in `data/courses.json` (or add a new course).
3. `node scripts/validate-all.mjs` — must pass.

A lab frontend fetches `/api/exams/<examId>` and runs the same engine on whatever content comes back.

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

The content format is identical either way, so the data/ tree moves between models unchanged.

## Architecture decisions

- **ADR-S1 — File-based JSON store, not a database.** Why: zero infra, content is diff-able in git, and the whole `data/` tree bundles into the desktop app or copies to any host unchanged. Alternative: SQLite/Postgres (rejected for a single-student tool — adds hosting + migration overhead). Trade-off: no concurrent-write safety; fine for read-mostly serving.
- **ADR-S2 — Content schema decoupled from the lab engine (ADR-3).** The server speaks the same item shape the lab validates, so "load new data → same engine" works for any future exam. Trade-off: a one-time import mapping per legacy pool file (`scripts/import-lab-pools.mjs`).
- **ADR-S3 — Validation shared between API and CLI.** `lib/validate.js` enforces the lab's rules at author time and at POST time, so bad content can't enter the store. Trade-off: duplicates logic that also lives in `tools/check.js`; kept in sync manually.
