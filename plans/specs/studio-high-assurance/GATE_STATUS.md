# Release gate status (honest, as of 2026-12-05)

Tracks `RELEASE_GATES.tsv`'s 14 gates against what actually exists right now. Three statuses:

- **CODE-COMPLETE** — the software/config this gate needs has been written and, where testable without
  real infrastructure, verified (tests pass, config renders correctly). Not the same as the gate being
  *passed* — several gates also require evidence-gathering or sign-off that only exists once this runs
  on real infrastructure with a real reviewer.
- **PARTIAL** — some of the gate's requirement is met; the rest needs either more engineering or
  non-engineering action (see note).
- **REQUIRES EXTERNAL ACTION** — nothing a coding session can do closes this gate. It needs a named
  real-world action: hardware, money, an accredited third party, or a human's accountable signature.
  No amount of further unattended agent work changes this category — that is the point of recording it
  here plainly, so "finish the security work" is never read as "keep coding until these go away."

| Gate | Status | Note |
|---|---|---|
| G01 | PARTIAL | Threat model, classification, topology exist (`THREAT_MODEL.md`, `INTEGRATION.md`). No named independent reviewer has signed off on "no unknown trust boundaries" — that's a second-person review action, not a document-writing one. |
| G02 | PARTIAL | Controls exist in code (RLS, encryption, auth, rate limits) and map informally to ASVS-style categories. No formal control-by-control mapping document exists, and no independent reviewer has checked it. |
| G03 | REQUIRES EXTERNAL ACTION | Boot measurement / firmware inventory / VM confinement is a hardware and hosting-platform property, not an application property. Depends entirely on what machine this ends up running on. |
| G04 | PARTIAL — improved this session | `studio/deploy/docker-compose.yml` now puts Postgres and the model server on a Docker `internal: true` network with no route out and no published ports; only the app's TLS port reaches the host. That is the actual mechanism G04 wants. Still missing: the gate's own listed *evidence* (a written network-policy document, real packet-capture logs, actual egress/route tests against a running deployment) — those only exist once this is deployed somewhere real and someone captures that evidence, which a config file alone cannot manufacture. A second deploy path, `studio/deploy/render.yaml` (Render Starter, Lia 12/5), is weaker and is not equivalent: `studio-model` is a private service with no public URL, but Render's private network is reachable from every other service in the same Render workspace and region, the model server has no authentication and speaks plain HTTP on it (`docs/DECISIONS.md` §1), the owner database URL stays in the running service's environment, and nothing blocks outbound internet from the app or model containers. Parser isolation (network namespace) is likely unavailable on Render, in which case uploads stay quarantined (`docs/OPERATIONS.md`). Scheduled backup is not deployed on Render (a disk is readable only by its own service; the former commented backup block was removed) — backups are manual from the `studio` shell. Nothing has been deployed or measured on either path. |
| G05 | REQUIRES EXTERNAL ACTION | Hardware security key purchase, enrollment, and a real "dual custody" exercise (two specific humans each holding part of a recovery/approval process) are physical, organizational facts. Passkey *support* is implemented (`AUTHENTICATORS.md`, Mac/Windows built-in authenticators only per Lia's 12/4 choice) — but G05 as written asks for more than that (phishing-resistance exercises, stolen-device revocation drills, dual custody), which needs real people and real devices to actually run, not just code that would support it if run. |
| G06 | REQUIRES EXTERNAL ACTION | "Active CMVP certs" means NIST's Cryptographic Module Validation Program — a government-run, paid, multi-month certification process performed by an accredited lab against a specific, frozen build. The app uses the `cryptography` library correctly (AES-256-GCM envelope encryption, tested in `test_crypto.py`/`test_envelope.py`) but using a well-regarded library is not the same thing as that library's build holding an active FIPS 140-3 validation certificate, and no coding session can obtain one. |
| G07 | CODE-COMPLETE | Authorization matrix exists in `app/authz.py`; RLS + tenant-boundary tests exist and pass (`test_rls.py`, part of the 156 passing this session). This is a case where the gate's own technical requirement genuinely is just code + tests, and both exist. |
| G08 | CODE-COMPLETE | Signed import envelopes, quarantine pipeline, and a malicious-file test corpus exist and pass (`test_envelope.py`, `test_parsing.py`, `test_pipeline.py`, `tests/files.py`). |
| G09 | PARTIAL | Grounding/citation-checking logic exists (`app/labs/service.py`, `app/ai/model.py`'s loopback-only local model adapter). "Reviewed exam sample" — an actual human subject-matter review of AI-generated question content before real use — has not happened and can't be substituted by more code. |
| G10 | PARTIAL — improved this session | SBOM and a locked, hash-pinned dependency set exist (`supply/sbom.cdx.json`, `supply/requirements.lock`). Ran a real vulnerability scan this session (`pip-audit` against all 29 locked packages) — **no known vulnerabilities found**, result saved at `supply/scans/pip-audit-2026-12-05.json`. This should be re-run on a schedule (new CVEs get published against old versions constantly; a clean scan today says nothing about next month) — a doable next engineering step is wiring this into a recurring job rather than a one-off manual run. SLSA provenance and a signed-update mechanism still don't exist; both are genuine remaining engineering work, not blocked on anything external. |
| G11 | CODE-COMPLETE for what's testable; PARTIAL overall | Audit hash-chaining, incident-response-relevant logging, and an automated backup/restore drill all exist and pass (`test_lifecycle.py::test_backup_restore_drill`, part of this session's 156). Backup *scheduling and retention* — previously a documented gap ("nothing schedules or expires backups") — was closed this session (`studio/deploy/backup-cron.sh` + `backup-loop.sh`, wired into `docker-compose.yml`'s `backup` service). What remains structurally outside a coding session: actually moving a backup file to separate, offline physical media on a schedule — that's a recurring human action by design (an automated off-host copy needs its own new credentials and its own new attack surface, which isn't a problem this gate wants solved by adding more automation). |
| G12 | REQUIRES EXTERNAL ACTION | "Independent source review, infrastructure/app/AI penetration report and retest" is, by definition, work done by a party other than whoever wrote the code — paying a third-party security firm (or finding a qualified volunteer) to actually attack this and write a report. An agent reviewing its own code is not independent review, however thorough. |
| G13 | REQUIRES EXTERNAL ACTION | ISO/IEC 27001 (ISMS) certification requires an accredited external certification body auditing actual operating practice over time, not a point-in-time document. Not obtainable from inside a coding session at any price of effort. |
| G14 | REQUIRES EXTERNAL ACTION (sign-off); PARTIAL (mechanics) | A rollback *procedure* exists (`OPERATIONS.md`'s Rollback section, Alembic downgrade paths). The gate's actual requirement is a **signed** deployment record and a **privacy approval** — an accountable human (Lia, or whoever owns this if it ever leaves her personal use) stating in their own name that they reviewed and approve a specific release for a specific kind of data. `APPROVALS.md` already distinguishes a relayed instruction from a signature; this file keeps that same distinction rather than blurring it. |

## What this means in practice

Five of fourteen gates (G03, G05, G06, G12, G13) cannot be closed by writing more code, however much of
it, however many sessions run unattended. They need, respectively: a hosting platform decision, real
hardware + a live drill with named people, a paid government-accredited lab certification, a paid (or
volunteered) independent security firm, and a paid external ISO audit. Two more (G09, part of G14) need
an accountable human's actual review and signature, not a document describing what review would look
like.

This is not a reason to stop building what's left (G10's vulnerability scan and provenance work is
genuinely just engineering, and is a reasonable next target). It is a reason not to describe Studio as
"complete" in the sense `RELEASE_GATES.tsv` defines completeness — that sense was deliberately written
to require things beyond any coding session, which is a legitimate design choice for something meant to
eventually hold real student data, but means "finish it" has a real, external, non-code remainder no
matter how much unattended work runs against this repo.

If the actual goal is "good enough for a private nursing-study tool shared with classmates" rather than
the government/enterprise-grade bar this file's own `RELEASE_GATES.tsv` sets, the proportionate move is
to explicitly descope G03/G05/G06/G12/G13 for that use case (document that decision, don't just quietly
stop mentioning them) rather than either pretending they're done or treating them as a blocking todo
list forever.
