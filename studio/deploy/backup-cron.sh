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

# Delete anything past the retention window. Uses mtime, not the filename timestamp, so a restored or
# touched file doesn't get kept past its actual age by accident.
find "$OUT_DIR" -maxdepth 1 -name 'studio-*.bak' -mtime "+${RETENTION_DAYS}" -print -delete

echo "backup ok: $FILE (retention: ${RETENTION_DAYS}d)"
