# NURS 316 lab + Studio: Studio buildable-in-cloud items done and pushed; scheduled task could not be disabled

**Date:** 2026-12-04
**Status:** BLOCKED (Studio remainder needs hardware/deployment decisions; trigger disable denied)
**Bead(s):** none
**Epic:** NURS 316 Exam 4 Study Lab + reusable lab generator (Studio)
**Chain:** `standalone-82f222b3` seq `12`
**Parent:** `HANDOFF_nurs316-exam4-lab_2026-12-04_2.md`
**Prior chain:** `..._2026-12-02.md` > `_2` > `_3` > `_4` > `_5` > `..._2026-12-03.md` > `_2` > `_3` > `_4` > `..._2026-12-04.md` > `..._2026-12-04_2.md` > this

---

## STOP RULE for later firings of "Resume NURS 316 game work"

Studio work from that task is finished or blocked. A later firing should make no changes, publish nothing, and
tell Lia to switch the task off (id `trig_01Si4YjbWNdyumqAZEgdkEvx`) unless she has given new direction.

## Since Last Handoff

- Seq 11 listed Studio as "all slices through browser UI exist". This run compared the code with `BUILD.md` and found
  missing items: deletion cascade, data export, retention, encrypted backup/restore, lockfile, SBOM, delivery docs.
- Those are now built and pushed (`e4a70ba`, `6d8172d`).
- Seq 11 step 1 (publish `ih-bili-q1` reword) is still open. Not attempted: the task forbids publishing.
- Seq 11 step 2 (ask Lia about priorities before 12/8) is still open.

## Reference Documents

- `CLAUDE.md`, `PROGRESS.md`
- `plans/specs/studio-high-assurance/BUILD.md`, `RELEASE_GATES.tsv`
- `studio/docs/THREAT_MODEL.md`, `studio/docs/INTEGRATION.md`, `studio/docs/OPERATIONS.md` (new, unreviewed drafts)

## The Goal

Lia has NURS 316 Exam 4 on 2026-12-08 and a live study lab (Version 31). Studio is the longer-term private, self-hosted
lab generator built from a program's own files. She approved Studio work ("STUDIO APPROVED") with synthetic data only
and release gates left NOT ASSESSED. This run's job was the unbuilt Studio items, with no new publishing.

## Where We Are

- LIVE artifact unchanged: Version 31 `1796368909-9b25`. Nothing published this run.
- `studio/app/lifecycle.py` (new): `delete_document`, `export_own_data`, `purge_expired`.
- `studio/app/backup.py` (new): `create`, `read`, `restore`, `TABLES`, `MAGIC = b"STUB1"`, `BackupError`.
- `studio/app/api.py`: `POST /api/versions/{version_id}/delete` (owner), `GET /api/me/export` (5 per rate window).
- `studio/app/admin.py`: new subcommands `backup --out`, `verify-backup --file`, `restore --file`, `purge`.
- `studio/app/audit/log.py`: fixed `verify_chain` leaving the connection in streaming mode.
- `studio/app/ui/app.js`: "Delete document" (owner, with confirm) and "Download my data".
- `studio/tests/test_lifecycle.py` (new): 5 tests. `tests/test_ui.py`: journey now downloads and deletes.
- `studio/supply/requirements.lock` (hash-pinned) and `studio/supply/sbom.cdx.json` (29 components).
- Studio tests: 130 passed before this run's changes, 135 passed after.
- Fresh venv install with `pip install --require-hashes` succeeded and `app.api`, `app.admin`, `app.serve` import.
- `pip-audit` on the lockfile: "No known vulnerabilities found" (as of 2026-12-04).
- `main` == `origin/main` after each commit.
- Release gates G01-G14: NOT ASSESSED. Synthetic data only.
- The web lab code, pools and `dist/` were not touched.

## What We Tried (Chronological)

1. Ran studio tests in a new venv. Result: 54 passed, 76 errors, `LookupError: no such user: 'pgtest'`.
   Cause: `tests/conftest.py` runs initdb through `runuser -u pgtest`. Fix: `useradd -r pgtest`. Then 130 passed.
2. Looked for `studio/docs`, `studio/evidence` that seq 10 mentions. Only `supply/keys`, `supply/dist`,
   `evidence/out` are git-ignored, and `git log --all -- docs supply evidence` returned nothing, so they were never
   committed. Wrote docs and supply files fresh.
3. Added lifecycle + backup + tests. Result: 134 passed, 1 failed (`test_backup_restore_drill`):
   `syntax error at or near "INSERT"` inside `DECLARE ... CURSOR FOR INSERT INTO audit_log`.
4. Root cause: `Connection.execution_options(stream_results=True)` changes the connection itself, so a later insert on
   the same connection used a server-side cursor. Fix: pass `execution_options` to that one `execute`. 135 passed.
5. First draft of the restore command used `STUDIO_DATABASE_URL_MIGRATOR`; `migrations/env.py` already uses
   `STUDIO_DATABASE_URL_MIGRATE`. Renamed to match.
6. Added UI buttons and extended the real-Chromium journey. 135 passed.
7. Tried to disable the scheduled task with `update_trigger enabled=false`. Denied by the auto mode classifier
   ("Cowork Scheduled Task Delete"). Not retried and not worked around.

## Key Decisions

- Delete keeps the `imports` row (version link nulled) so a signed envelope cannot be replayed. Rejected: deleting
  the row, which would reopen replay.
- Delete removes the whole document (all versions), owner only. Editors cannot delete.
- Encrypted files are unlinked after commit. A crash leaves an orphan ciphertext, never a dangling row.
- Backup is a logical JSON dump through the app role under tenant scope. Rejected: `pg_dump`, which needs RLS
  bypass or `--enable-row-security` setup and would not include the files.
- Backup holds no keys. Document and backup KEKs must be copied separately (stated in `OPERATIONS.md`).
- Sessions, challenges and registration codes are excluded so a restore does not revive them.
- Restore refuses an existing tenant and rolls back if the audit chain fails to verify.
- Export contains own answers only; scores of open exams are withheld; no stems or keys.
- No sub-agents: one dependent work stream in one directory.

## Evidence & Data

| Check | Result |
|---|---|
| Studio tests, baseline (without `pgtest` user) | 54 passed, 76 errors |
| Studio tests, baseline (with `pgtest`) | 130 passed |
| After lifecycle/backup, before audit fix | 134 passed, 1 failed |
| Final | 135 passed, 1 deprecation warning, about 38 s |
| Lockfile entries / SBOM components | 29 / 29 |
| pip-audit | no known vulnerabilities |

| Commit | Content |
|---|---|
| `e4a70ba` | deletion/export/purge, backup + restore drill, lockfile, SBOM, docs, audit fix |
| `6d8172d` | delete-document and download-my-data buttons |

| BUILD.md item | State |
|---|---|
| Import, quarantine, isolated parser, roles, passkeys, RLS, audit, generation, review, exams, UI | built earlier |
| Deletion cascade, own-data export, expiry purge | built this run |
| Encrypted backup + restore drill (manual command) | built this run |
| Lockfile, SBOM, threat model, integration + operations docs | built this run (docs are drafts) |
| Embeddings / pgvector retrieval | not built: needs a chosen embedding model, license and hardware check |
| Rootless containers, firewall, WireGuard, HTTPS deployment | not built: needs the target server |
| Local identity provider | not built; passkeys are handled in-app |
| HSM/TPM keys, FIPS 140-3 | not built: hardware |
| Signed builds, provenance | not built: needs a signing key and CI decision |
| Off-host audit shipping, scheduled/expiring backups | not built: needs destination and retention decision |
| Malware screening, upload progress indicator | not built |
| Model license and hardware inspection | not done |

## Code Analysis

- `lifecycle.delete_document(engine, settings, *, user_id, version_id)`: order is attempts, exam id arrays, empty
  exams, answer_keys, questions, imports link, chunks, document_versions, documents. `exams.question_ids` is a uuid
  array without a foreign key, so it is rewritten explicitly.
- `lifecycle.export_own_data(...)` returns `{username, role, created_at, exams:[{id,status,created_at,finished_at,answers}]}`.
- `backup.create(engine, settings, out)` uses REPEATABLE READ; creates the `backup` key ring on first use;
  fails if a referenced file is missing.
- Archive layout: 5 magic bytes, 16-byte backup UUID, then the envelope-encrypted payload bound to tenant + backup id.
- `backup.restore(migrator, settings, path)`: `OVERRIDING SYSTEM VALUE` for `audit_log.seq`; `setval` never moves the
  shared sequence backwards.
- A restore brings back anything deleted or revoked after the backup.
- Backup is held in memory; suits a small single install only.

## Files Changed

### Source
- `studio/app/lifecycle.py`, `studio/app/backup.py` (new)
- `studio/app/api.py`, `studio/app/admin.py`, `studio/app/audit/log.py`, `studio/app/ui/app.js`

### Tests
- `studio/tests/test_lifecycle.py` (new), `studio/tests/test_ui.py`

### Docs, supply, log
- `studio/docs/{THREAT_MODEL,INTEGRATION,OPERATIONS}.md`
- `studio/supply/requirements.lock`, `studio/supply/sbom.cdx.json`
- `PROGRESS.md`

## User Feedback & Preferences (REQUIRED — never omit)

No live user input this run. From the stored task prompt and CLAUDE.md:

- Code Run v6 is published (Version 31); do not republish it.
- "STUDIO APPROVED": synthetic data only, gates NOT ASSESSED.
- Do not publish anything new.
- Do not work around permission denials; report them.
- Do not duplicate another active session (latest commit was about 50 minutes old at start; none seen).
- Disable the scheduled task when Studio work is finished or blocked (attempted, denied).
- Neutral, direct tone; document architectural decisions.

## Where We're Going

1. Lia switches off "Resume NURS 316 game work" (or allows a session to).
2. Attended session: publish the `ih-bili-q1` reword if she wants it before 12/8.
3. Before 12/8, exam content practice is the recommendation over game or Studio work.
4. Studio later: pick the target server, then containers/network, backup schedule and retention, embedding model.
5. Independent review of Studio docs and code before any real data.

## Risks & Blockers

- Other daily scheduled tasks exist (BEGIN, KEEP GOING, RISE N SHINE) with prompts like "RESUME ALL PROJECT TASKS".
  They may keep starting sessions on this repo. Left untouched.
- Publishing the 2.25 MB page still needs force or a large fresh session.
- Studio tests need Postgres 16 and a system user `pgtest`.

## Open Questions

- Should the three daily "resume" tasks stay on?
- Which machine will host Studio?

## Quick Start for Next Session

```bash
cd studio
python3 -m venv .venv && .venv/bin/pip install -q -r requirements-dev.txt
id pgtest || useradd -r pgtest
.venv/bin/python -m pytest -q        # expect 135 passed
# Next action: ask Lia (step 1 and 3 above). Change nothing if this is an unattended firing of the stopped task.
```

## Session Closed
**Closed at:** 2026-12-04T10:10:26Z
**Commit:** the `session:` commit that includes this note
**Session status:** Handed off to next session
