#!/bin/sh
# Runs inside the `backup` container (see docker-compose.yml). Takes a backup with the app's own
# `admin backup` command, verifies it before trusting it, then deletes backups older than
# BACKUP_RETENTION_DAYS. This is the retention piece OPERATIONS.md explicitly says doesn't exist yet:
# "Nothing schedules or expires backups: set a retention period and delete old archives yourself."
#
# What this does NOT do, by design (see docs/OPERATIONS.md's own warning): move the backup file off
# this host onto separate offline media, or back up the KEK directories (<kek_dir>/document,
# <kek_dir>/backup) or TLS/audit-signing keys. Without those, an on-host backup file is unreadable
# anyway and is not a substitute for a real offline/off-site copy. A human still has to do that part
# periodically; this script only stops the on-host copies from accumulating forever or silently rotting
# unverified.
set -eu
RETENTION_DAYS="${BACKUP_RETENTION_DAYS:-30}"
OUT_DIR=/var/lib/studio-backups
STAMP=$(date -u +%Y%m%dT%H%M%SZ)
FILE="$OUT_DIR/studio-$STAMP.bak"

mkdir -p "$OUT_DIR"
python -m app.admin backup --out "$FILE"
python -m app.admin verify-backup --file "$FILE" || { echo "verify-backup failed for $FILE, deleting it" >&2; rm -f "$FILE"; exit 1; }

# BACKUP_DEST_URL: for a platform with no persistent disk on this service (e.g. Render's free tier —
# see deploy/render.yaml), upload the verified file with a plain HTTP PUT instead of (or as well as)
# keeping it on local disk, since local retention is pointless on storage that's wiped on every
# restart. Works with any URL that accepts a PUT of the raw bytes (a presigned S3/R2/B2 URL is the
# usual fit — generate one with your provider's CLI/console and put it in BACKUP_DEST_URL; a bare
# bucket URL without a valid signature/credential will just fail the curl call, which is logged below,
# not silently skipped).
if [ -n "${BACKUP_DEST_URL:-}" ]; then
  # a presigned URL (has a query string) names one object and is signed: use it unchanged
  case "$BACKUP_DEST_URL" in
    *\?*) DEST="$BACKUP_DEST_URL" ;;
    *) DEST="${BACKUP_DEST_URL%/}/$(basename "$FILE")" ;;
  esac
  curl -fsS --retry 3 -T "$FILE" "$DEST"
  echo "uploaded $(basename "$FILE")"
  rm -f "$FILE"   # nothing to keep locally once it's off-host and this host's disk may not persist anyway
fi

# Local retention: only meaningful when this host's disk actually persists across restarts (the
# self-hosted Docker Compose path). Uses mtime, not the filename timestamp, so a restored or touched
# file doesn't get kept past its actual age by accident. A no-op if BACKUP_DEST_URL already removed
# everything above.
find "$OUT_DIR" -maxdepth 1 -name 'studio-*.bak' -mtime "+${RETENTION_DAYS}" -print -delete

echo "backup ok: $FILE (retention: ${RETENTION_DAYS}d)"
