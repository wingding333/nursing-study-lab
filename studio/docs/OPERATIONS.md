# Setup, backup, recovery, rollback

Synthetic data only.

## Setup — Docker Compose (recommended)

`deploy/docker-compose.yml` runs the whole stack: Postgres, a local llama.cpp model server, the app, and
a backup container, on a machine with Docker installed. **This has been written and syntax-validated
(`docker compose config`) but not actually run end-to-end** — no Docker daemon was available in the
session that wrote it. Treat the first `up` on real hardware as a trial run, not a known-good path:

1. `cp deploy/.env.example deploy/.env`, fill in real passwords, a generated `STUDIO_TENANT_ID`
   (`python3 -c "import uuid; print(uuid.uuid4())"`), your real hostname, and the path to a `.gguf`
   model file. For a closed/offline install with no real domain, `deploy/generate-selfsigned-tls.sh
   OUTPUT_DIR HOSTNAME` makes a self-signed cert — every device will need to be told to trust it
   manually, and passkeys are fussier about this than ordinary browsing (test sign-in from each device).
   For anything reachable from the open internet, use a real CA-issued cert instead (e.g. Let's
   Encrypt/certbot against your actual domain). The app runs as uid 10001, which must be able to read
   the TLS key (for example `chown 10001 privkey.pem`).
2. `./deploy/render-db-roles.sh deploy/.env` — fills `db_roles.sql`'s password placeholders; Postgres's
   own init-script mechanism does not do variable substitution. Passwords may use only
   `A-Z a-z 0-9 . _ ~ + = -`. Delete `db_roles.rendered.sql` after the database's first boot.
3. `docker compose -f deploy/docker-compose.yml --env-file deploy/.env up -d --build`
4. `docker compose -f deploy/docker-compose.yml exec app alembic upgrade head`
5. `docker compose -f deploy/docker-compose.yml exec app python -m app.admin init --owner NAME`

`db` and `model` are on an `internal: true` network with no route to the host or the outside world;
only `app`'s own published TLS port leaves the container. This is the concrete, single-machine version
of RELEASE_GATES.tsv's G04 requirement ("DB/model/admin unavailable to clients") — it is not the same
as having done G04's actual evidence gathering (network policy document, packet-capture logs, egress/
route tests) against the real host that ends up running this.

The `backup` service (same compose file) runs `deploy/backup-cron.sh` once a day via
`deploy/backup-loop.sh`: takes a backup, verifies it, deletes anything older than
`BACKUP_RETENTION_DAYS` (default 30). This closes the "nothing schedules or expires backups" gap
below — but it only manages the on-host copies; see the Backup section for what it still does not do.

## Setup — Render (paid, Starter — chosen 12/5)
`deploy/render.yaml` deploys: `studio` (web, Starter, with a 1GB disk) + `studio-model` (private
service, Starter, the isolated local-AI model server) + a free Postgres database. Real cost, billed
per-second: ~$7/mo (`studio`) + ~$0.25-0.30/mo (1GB disk) + ~$7/mo (`studio-model`) ≈ $14.30/mo.
- The disk means `STUDIO_KEK_DIR`/`STUDIO_AUDIT_DIR` (encryption + audit-signing keys) survive a
  restart — this was the point of paying instead of staying free.
- `studio-model` is a private service with no public URL. See "Not known to work" below before relying
  on it.
- Content upload/import uses the signed-envelope pipeline; see "Not known to work" for parsing.
- There is no scheduled backup, and a separate backup service cannot be added: a Render disk is
  readable only by its own service.
- The free Postgres expires 30 days after creation, has no backups, and is deleted 14 days after that
  unless upgraded. Upgrade it before storing anything you cannot lose.

First deploy:
1. In the Render dashboard create a Blueprint from the repo, path `studio/deploy/render.yaml`.
2. Enter `STUDIO_TENANT_ID` (`python3 -c "import uuid; print(uuid.uuid4())"`, keep a copy), `MODEL_URL`
   (https link to a small `.gguf`) and `MODEL_SHA256` (may be left empty, which skips the check).
3. The pre-deploy command creates the database role and tables. The server creates its first key.
4. Open the `studio` service's Shell and run `python -m app.admin init --owner NAME`.
5. Check the `studio` log for "parser isolation is unavailable".

Backup by hand, from that Shell: `python -m app.admin backup --out /var/lib/studio/backup.bak`, then
`verify-backup`, then copy the archive and `/var/lib/studio/keys/{document,backup}` off Render. Keep
the keys apart from the archive. An archive left only on the same disk is not a backup.

Not known to work (nothing has been deployed):
- Parsing needs to create a network namespace. Container hosts often forbid this; uploads then stay
  quarantined, with no retry command. Do not set `STUDIO_ALLOW_NO_NETNS` without accepting that a
  hostile file's parser would have network access and could read the keys.
- A Starter instance is small. A model may not fit in its memory, download before Render's port scan
  gives up, or answer within the 120 s limit.
- The parser's 1 GB address-space limit exceeds the instance's memory.
- Whether the mounted disk is writable by the image's non-root user.
- Render's documentation is inconsistent on whether `dockerfilePath`/`dockerContext` are relative to
  `rootDir`. If the build cannot find the Dockerfile, prefix both with `studio/`.
- The model image tag is not pinned, and `/app/llama-server` has not been checked in it.

## Setup — manual (no Docker)
1. PostgreSQL 16: run `deploy/db_roles.sql` as superuser with real passwords.
2. `pip install --require-hashes -r supply/requirements.lock`
3. Set `STUDIO_DATABASE_URL_MIGRATE` to the migrator URL, then `alembic upgrade head`.
4. Set `STUDIO_DATABASE_URL_APP`, `STUDIO_TENANT_ID` (a UUID you keep), directories (see `app/config.py`).
5. `python -m app.admin init --owner NAME`, then `python -m app.serve` (TLS required beyond loopback).
6. Nothing schedules or expires backups this way — run `deploy/backup-cron.sh`'s logic yourself on a
   cron/systemd timer, or use the Docker path above, which does this for you.

Sign-in accepts only Touch ID (Mac) or Windows Hello passkeys; see `AUTHENTICATORS.md`. After
upgrading to migration 0004, run `reissue` for every existing user.

## Backup
`python -m app.admin backup --out FILE`, then `verify-backup --file FILE`. Move the file offline.
Keep copies of `<kek_dir>/document` and `<kek_dir>/backup` on **separate** offline media. Without them
the backup is unreadable. Audit signing keys and TLS keys are not included.
On-host scheduling and retention are now automated by the Docker `backup` service (or
`deploy/backup-cron.sh` run on a timer manually) — but **nothing automates moving the file to separate
offline media**, which is the one part of this that has to stay a periodic human action: an automated
off-host copy would need its own destination and its own credentials, which is a new thing to secure,
not a solved problem to wire up by default.

## Restore drill
New database, `upgrade head`, restore the two key directories (mode 0600), set the same
`STUDIO_TENANT_ID`, set `STUDIO_DATABASE_URL_MIGRATE`, run `restore --file FILE`. The restore refuses a
database that already holds the tenant and rolls back if the audit chain does not verify.
Users sign in again with their passkeys. Re-apply any deletions and revocations made after the backup.
Automated version: `tests/test_lifecycle.py::test_backup_restore_drill`.

## Retention
`python -m app.admin purge` removes expired challenges, codes and sessions.

## Rollback
Take a backup first. Check out the previous release; downgrade with Alembic only if the release added a
migration (0002 downgrade drops quarantined imports; 0004 downgrade drops recorded passkey model IDs).
