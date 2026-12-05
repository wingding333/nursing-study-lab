#!/bin/sh
# Fills deploy/db_roles.sql's {{MIGRATOR_PASSWORD}}/{{APP_PASSWORD}} placeholders from an env file
# (MIGRATOR_PASSWORD=... / APP_PASSWORD=... lines) and writes deploy/db_roles.rendered.sql, which
# docker-compose.yml actually mounts. Re-run after changing either password in .env; the db container
# only reads the init script on its FIRST boot (empty data volume) — changing it later needs either a
# fresh volume or manually running the equivalent ALTER ROLE statements against the live database.
set -eu
ENV_FILE="${1:?usage: render-db-roles.sh path/to/.env}"
DIR="$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)"

MIG_PW=$(grep -E '^MIGRATOR_PASSWORD=' "$ENV_FILE" | head -1 | cut -d= -f2-)
APP_PW=$(grep -E '^APP_PASSWORD='      "$ENV_FILE" | head -1 | cut -d= -f2-)
[ -n "$MIG_PW" ] || { echo "MIGRATOR_PASSWORD not set in $ENV_FILE" >&2; exit 1; }
[ -n "$APP_PW" ]  || { echo "APP_PASSWORD not set in $ENV_FILE" >&2; exit 1; }
# the values are substituted into sed and SQL, so keep them to characters that are inert in both
for pw in "$MIG_PW" "$APP_PW"; do
  case "$pw" in *[!A-Za-z0-9._~+=-]*) echo "passwords may use only A-Z a-z 0-9 . _ ~ + = -" >&2; exit 1;; esac
done

sed -e "s/{{MIGRATOR_PASSWORD}}/$MIG_PW/" -e "s/{{APP_PASSWORD}}/$APP_PW/" \
    "$DIR/db_roles.sql" > "$DIR/db_roles.rendered.sql"
# the postgres container reads this as its own user, so it must be world-readable inside this checkout;
# delete it after the first boot of the database
chmod 644 "$DIR/db_roles.rendered.sql"
echo "wrote $DIR/db_roles.rendered.sql (not committed — see deploy/.gitignore)"
