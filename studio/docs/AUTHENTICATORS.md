# Built-in authenticator rule

Goal: passkeys come from Touch ID on a Mac or from Windows Hello. Code: `app/auth/service.py`,
allowlist `BUILTIN_AAGUIDS` in `app/config.py`.

| Check | When | Who controls the value |
|---|---|---|
| `authenticatorAttachment: platform` and `client-device` hint in options | both | a request to the browser only |
| response `authenticatorAttachment` is `platform` | both | client; unsigned |
| transports include `internal`, nothing but `internal`/`hybrid` | registration | client; unsigned |
| AAGUID is in the allowlist | registration; stored value rechecked at login | authenticator or client; not verified |
| user verification flag, signature, origin, RP ID | both | signed at login by the registered key |

## What this does
With an unmodified browser it refuses security keys, sign-in from a phone by QR code, and password
managers whose AAGUID is not listed.

## What it cannot do
- **It does not prove hardware or platform.** A holder of a valid registration code (or of a
  passkey) who modifies the client can send every value above.
- **Attestation is requested but not trusted.** No root certificates are configured, so certificate
  chains are not validated (`py_webauthn` skips that step without roots). Apple passkeys give no
  usable attestation, so requiring it would exclude Macs.
- **Synced Apple passkeys are accepted.** An iCloud Keychain passkey is copied to the owner's other
  Apple devices, including iPhone and iPad, which also report `platform` and the same AAGUID. The
  server cannot tell those from a Mac. Rejecting backup-eligible credentials would exclude these Mac
  passkeys altogether, so backup flags are not used.
- User verification does not say how: a Windows Hello PIN or the Mac password also satisfies it.
- Linux and Android are excluded only by the allowlist and the checks above.

## Compatibility (not tested on real Mac or Windows hardware)
Tests use a software authenticator and Chromium's virtual one. A browser or OS that reports an
all-zero or unlisted AAGUID is refused, with only "authentication failed" shown. Try registration on
each real device before relying on it.

## Existing passkeys
Passkeys registered before migration 0004 have no AAGUID and are refused. Run
`python -m app.admin reissue --user NAME` for each user.
