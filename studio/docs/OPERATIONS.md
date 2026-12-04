# Setup, backup, recovery, rollback

Synthetic data only.

## Setup
1. PostgreSQL 16: run `deploy/db_roles.sql` as superuser with real passwords.
2. `pip install --require-hashes -r supply/requirements.lock`
3. Set `STUDIO_DATABASE_URL_MIGRATE` to the migrator URL, then `alembic upgrade head`.
4. Set `STUDIO_DATABASE_URL_APP`, `STUDIO_TENANT_ID` (a UUID you keep), directories (see `app/config.py`).
5. `python -m app.admin init --owner NAME`, then `python -m app.serve` (TLS required beyond loopback).

Sign-in accepts only Touch ID (Mac) or Windows Hello passkeys; see `AUTHENTICATORS.md`. After
upgrading to migration 0004, run `reissue` for every existing user.

## Backup
`python -m app.admin backup --out FILE`, then `verify-backup --file FILE`. Move the file offline.
Keep copies of `<kek_dir>/document` and `<kek_dir>/backup` on **separate** offline media. Without them
the backup is unreadable. Audit signing keys and TLS keys are not included.
Nothing schedules or expires backups: set a retention period and delete old archives yourself.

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
