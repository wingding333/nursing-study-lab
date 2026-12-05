# Studio threat model (draft, unreviewed)

Synthetic data only. All release gates G01-G14 are NOT ASSESSED. Nothing here is a certification claim.

## Assets
Source documents and chunks; questions and answer keys; user accounts, passkey public keys, sessions;
KEKs; audit log; backups.

## Trust boundaries and flows
sender machine → (HTTPS, signed envelope + bearer credential) → API → encrypted quarantine → parser
subprocess → PostgreSQL → local llama.cpp (loopback, or a private network when enabled: DECISIONS.md) → human review → browser (passkey session).

| Threat | Mitigation in code | Residual risk |
|---|---|---|
| Malicious file | type checks, isolated parser with CPU/memory/time limits, netns | parser library flaws; no malware scanning; `STUDIO_ALLOW_NO_NETNS` must stay off |
| Document prompt injection | model has no tools; strict schema; exact-quote evidence; human review | reviewer may approve wrong content |
| Stolen credential | passkeys, idle/absolute expiry, revocation, rate limits, sender signature | a stolen unlocked device or session; the built-in-authenticator rule relies on unverified client values (AUTHENTICATORS.md); synced Apple passkeys |
| Cross-user / cross-tenant access | authorization in the action's transaction; FORCED RLS; composite foreign keys | database superuser bypasses RLS |
| Scraping | server-side keys, reveal policy, rate limits | authorized users can copy what they see |
| Replay | import ID uniqueness, short envelope lifetime; kept after document deletion | none known |
| Disk theft | per-object AES-256-GCM for files and backups | database rows are plaintext: needs disk and swap encryption; software KEKs on the same host |
| Log tampering | hash chain, signed checkpoints | checkpoints are not shipped off host |
| Dependency compromise | hash-pinned `supply/requirements.lock`, SBOM | builds are not signed; no provenance (SLSA L3 not met) |
| Forged client address behind a proxy | global cap on anonymous sign-in requests | one client can exhaust the cap and delay others' sign-in; per-address limits are advisory there |
| Unauthenticated large upload | body size cap | `/api/imports` buffers up to ~33 MB before checking the credential |
| Server compromise / insider | least-privilege DB role | full read of plaintext rows and local keys |

## Not built
Embeddings/pgvector retrieval, containers, firewall/WireGuard configuration, local IdP, HSM/TPM keys,
FIPS validation, off-host audit shipping, scheduled backups, independent review.
