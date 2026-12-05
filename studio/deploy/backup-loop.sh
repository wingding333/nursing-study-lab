#!/bin/sh
# Runs backup-cron.sh once a day, forever, inside the `backup` container. A plain sleep-loop instead of
# a real cron daemon on purpose: the app's own image (python:3.13-slim) doesn't ship one, and adding a
# cron package just to run one job once a day is more moving parts than this needs. If you'd rather use
# real cron (e.g. for a different schedule), install `cron`/`busybox-cron` in deploy/Dockerfile's
# runtime stage and point docker-compose.yml's `backup` service entrypoint at it instead of this file.
set -eu
echo "backup loop starting; running once now, then every 24h"
while true; do
  /usr/local/bin/backup-cron.sh || echo "backup-cron.sh failed (see above); will retry in 24h" >&2
  sleep 86400
done
