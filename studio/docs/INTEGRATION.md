# Import integration contract (version 1)

`POST /api/imports`, header `Authorization: Bearer <importer credential>`, JSON body with base64
`manifest`, `signature` (Ed25519) and `content`. Build envelopes with `app.imports.envelope.build`
(the authoritative field list) or `python -m app.admin keygen` / `send`.

Setup: `keygen` on the sender, then on the server `add-sender --sender N --public-key HEX --collection UUID`
and `importer --name N`.

| Status | Meaning |
|---|---|
| 200 `{id, status}` | `parsed`, or `rejected` after parsing (issue a new envelope) |
| 400 `{error}` | envelope failed verification, or bad encoding |
| 401 | bad importer credential |
| 409 `replayed` | import ID already used |
| 429 | rate limit or quota |
| 503 `quarantined` | parser isolation unavailable on the server; file kept |

User data: `GET /api/me/export` (own exams and answers). `POST /api/versions/{id}/delete` (owner only,
session + CSRF) removes the whole document and everything derived from it.
