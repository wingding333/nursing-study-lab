#!/bin/sh
# Render's free pserv has no persistent disk to mount a .gguf file onto (unlike the self-hosted Docker
# Compose path, which just bind-mounts one from the host) — so this container fetches its model from
# MODEL_URL on every boot instead. That means a slow cold start (however long the download takes) and
# re-downloading on every restart/redeploy; a paid Render Disk mounted on this service would avoid both,
# at the cost it stops being free. Point MODEL_URL at a direct, stable download link for a .gguf file
# (a Hugging Face "resolve/main/..." URL works; a redirect-heavy or auth-walled page will not).
set -eu
[ -n "${MODEL_URL:-}" ] || { echo "MODEL_URL not set" >&2; exit 1; }
mkdir -p /models
if [ ! -f /models/model.gguf ]; then
  echo "fetching model from MODEL_URL..."
  # download beside the target so an interrupted transfer is never loaded as a model
  curl -fSL --proto '=https' --proto-redir '=https' --retry 3 -o /models/model.part "$MODEL_URL"
  if [ -n "${MODEL_SHA256:-}" ]; then
    echo "$MODEL_SHA256  /models/model.part" | sha256sum -c - || { rm -f /models/model.part; exit 1; }
  fi
  mv /models/model.part /models/model.gguf
fi
exec /app/llama-server -m /models/model.gguf --host 0.0.0.0 --port "${PORT:-8080}"
