# Studio app image. Builds the FastAPI app from the locked dependency set (supply/requirements.lock),
# not from requirements.txt, so the image matches the SBOM (supply/sbom.cdx.json) exactly.
FROM python:3.13-slim AS base

# Build tools only in the build stage; the runtime stage below doesn't keep them.
FROM base AS build
WORKDIR /build
RUN apt-get update && apt-get install -y --no-install-recommends gcc libpq-dev && rm -rf /var/lib/apt/lists/*
COPY supply/requirements.lock ./requirements.lock
RUN pip install --no-cache-dir --require-hashes -r requirements.lock --prefix=/install

FROM base AS runtime
# curl: used by deploy/backup-cron.sh to upload a verified backup to BACKUP_DEST_URL on a platform
# with no persistent disk (see deploy/render.yaml's `backup` service).
RUN apt-get update && apt-get install -y --no-install-recommends libpq5 curl && rm -rf /var/lib/apt/lists/* \
    && useradd -m -u 10001 -s /usr/sbin/nologin studio
COPY --from=build /install /usr/local
WORKDIR /app
COPY app ./app
COPY migrations ./migrations
COPY alembic.ini ./alembic.ini
COPY deploy/db_roles.sql ./deploy/db_roles.sql

# Data/key/audit directories are bind-mounted volumes at runtime (see docker-compose.yml); this just
# makes sure the directory exists with the right owner before the app tries to write into it.
RUN mkdir -p /var/lib/studio/keys /var/lib/studio/audit-checkpoints /var/lib/studio/quarantine /var/lib/studio/blobs \
    && chown -R studio:studio /var/lib/studio /app
USER studio

EXPOSE 8443
ENTRYPOINT ["python", "-m", "app.serve"]
