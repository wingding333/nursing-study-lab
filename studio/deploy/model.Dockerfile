# Only used by the Render path (deploy/render.yaml's `studio-model` service). The self-hosted Docker
# Compose path (deploy/docker-compose.yml) uses the upstream image directly with a bind-mounted model
# file instead — this Dockerfile exists because Render's free tier has no persistent disk to mount one
# onto, so the model has to be fetched at container start instead (see model-entrypoint.sh's comment on
# the cold-start cost of that).
#
# NOT built or run anywhere this was written (no Docker daemon in that sandbox) — the base image's
# exact OS (and therefore whether `apt-get` is even the right package manager) was not independently
# confirmed beyond public docs/examples. Treat the first build of this on real infrastructure as a
# trial run, same caveat as the rest of deploy/.
FROM ghcr.io/ggml-org/llama.cpp:server
RUN apt-get update && apt-get install -y --no-install-recommends curl && rm -rf /var/lib/apt/lists/*
COPY deploy/model-entrypoint.sh /usr/local/bin/model-entrypoint.sh
ENTRYPOINT ["/bin/sh", "/usr/local/bin/model-entrypoint.sh"]
