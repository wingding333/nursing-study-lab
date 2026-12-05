# Deployment decisions

None of this is release-gate evidence; nothing here has run on Render or Docker.

## 1. The model may sit on a private network (opt-in)
- Decision: `STUDIO_LLAMA_ALLOW_PRIVATE=1` lets the model URL be a single-label service name or a
  private-range address. Names are resolved per call, every answer must be loopback, RFC 1918 or
  fc00::/7, and the connection goes to the checked address. Default stays loopback only.
- Why: both deploy files run the model in its own container, and the loopback-only check stopped the
  app at startup in both.
- Alternatives: run llama.cpp inside the app container (keeps loopback, but model and keys share a
  process space and one small instance); a sidecar proxy on loopback (more parts, same network hop).
- Trade-offs: passages travel as plain HTTP on the provider's network. llama-server has no
  authentication here, so any other service on that private network can call it. If Render names
  resolve outside these ranges, generation fails closed.

## 2. Pre-deploy provisioning and a restricted runtime role
- Decision: `python -m app.provision` creates `studio_app` and migrates; the server logs in as that
  role using `STUDIO_APP_DB_PASSWORD`.
- Why: Render only supplies the owner login, the migrations grant to a role that did not exist, and
  running as owner would allow editing the audit log.
- Alternatives: manual SQL (error prone); run as owner (rejected).
- Trade-off: the owner URL stays in the service environment, so code execution in the app reaches it.
  Render gives pre-deploy and runtime the same variables.

## 3. First document key is created at startup
- Decision: only when no key exists and the database records no stored or quarantined file.
- Why: `admin init` must run in the running service's shell (only it can reach the disk), but the
  server refused to start without the key `init` creates.
- Trade-off: losing the key directory of an empty install goes unnoticed (nothing to lose).

## 4. No scheduled backup on Render
A Render disk is reachable from one service only, so the earlier commented-out backup service could
not have worked. Alternative, not built: a scheduler inside the web process with off-site upload.
