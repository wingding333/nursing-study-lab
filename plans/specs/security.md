# Security — backlog item 4 (decision: Studio only + deterrents, Lia 12/3)

## Decision (ADR-5)

**Real content protection applies to the separate Studio product only. The lab artifact gets casual UI deterrents and stays fully offline and exam-day safe.**

- Why: the lab is one self-contained HTML page (ADR-1). Everything the page can show, including every answer and rationale, is already in the file the browser downloads. No client-side measure can hide it. Real protection needs the answer to stay on a server, which breaks offline use on exam day.
- Alternatives considered:
  1. *Serve the lab's answers from the exam-content server.* Real protection, but the lab then needs network and a hosted server, and a server outage on exam day becomes a study outage. Rejected by Lia for the lab.
  2. *Obfuscate the lab build.* Raises effort slightly, makes debugging and the concatenating build (ADR-2) harder, costs performance on a 2 MB page, and is bypassed by running the page. Rejected for the lab; kept for Studio.
  3. *Do nothing.* Rejected: casual copying (select-all, copy, print, save) is cheap to deter.
- Trade-offs: the deterrents hurt a few legitimate uses (see accessibility). They are one setting away from off.

## What the lab guard does (`build/mod_guard.js`, `build/css_guard.css`)

Setting: `localStorage` key `n316e4:guard` = `on` (default) or `off`. `LabGuard.set(true|false)` and `LabGuard.apply()` are exposed for the settings panel. The settings panel belongs to another module and is not wired to this key yet; until it is, the key is set by hand or via `LabGuard.set`.

When on:
- Text in `#main` cannot be selected (`user-select:none`, no iOS long-press callout). Inputs, selects, the glossary view and glossary tooltips stay selectable. The top search box is outside `#main` and is never affected.
- Copy and cut are blocked on content. They are allowed in inputs, the search box and the glossary.
- The right-click menu is blocked on content, allowed in inputs, search and glossary.
- Ctrl/Cmd+S, P, U, F12, Ctrl+Shift+I/J/C and Cmd+Opt+I/J/C/U are blocked when focus is not in an input. Ctrl/Cmd+K (lab search) and every other key keep working.
- Printing: `@media print` hides question content (stems, options, rationales, quiz, sprint, patient-of-the-moment, Code Run, triage and card elements). Guides, cram sheet and glossary still print.

Scoped to `html[data-guard=on]`, so the saved cram-sheet file (a standalone HTML download) is unaffected: it has no such attribute and keeps normal selection and print.

Never used: dialogs (the artifact blocks them), `aria-*` changes, `pointer-events` tricks, `dragstart` blocking (drag-to-order and swipe cards need it).

Tested by `tools/playguard.py` at 1512x860 light and 390x844 dark, including cram download, search, glossary, Tab navigation, print media, the off switch and zero page errors.

## What is NOT protected (be honest)

A determined person can still get everything:
- View the page source or the artifact's HTML through any other route; the question pools, answers and rationales are plain JS arrays in the file.
- Open devtools through the browser menu (only shortcuts are blocked), disable CSS or JavaScript, use reader mode, take screenshots, or copy with a script.
- Edit `localStorage` to turn the guard off.
- Anyone the artifact is shared with receives the full source.

The deterrents stop casual copy, paste, print and save. They do not stop copying with intent. Do not describe the lab as protected against that.

## Accessibility trade-off

- `user-select:none` stops people who select text to have it read aloud or translated by an OS tool, and stops students who copy a term into a dictionary. The glossary view and tooltips stay selectable to offset that, and the setting can be turned off.
- Screen readers read the DOM, not the selection, so they are unaffected. No ARIA attributes are changed, and keyboard focus and Tab order are untouched.
- Blocking the context menu removes right-click "Look up" and "Translate". Same offset and same off switch.
- Blocked shortcuts only fire outside inputs, so form entry and the search box behave normally.

## Studio plan (real protection)

### Status of `server/` (items 1-4 implemented; usage in `server/README.md`)

| Item | Implemented | Not done |
|---|---|---|
| 1 Answer-free payload | allowlisted public view; per-token option and row order; unknown shapes withheld | NGN unfolding case containers are not served; highlight segments and drop-down positions keep authored order; stems and exhibits are sent as authored |
| 2 Server grading | `POST /api/exams/:examId/answers` for mc, sata, mx, mxm, cloze, bow, hl, num; parity test against `build/qengine.js` | no attempt limit: after one answer reveals the key, a resubmission scores full marks. No client adapter |
| 3 Rate limiting | per IP, per token (content, answers), minimum answer interval; logs by token id | no detection of a token walking every item; counters are in memory; log is stdout only |
| 4 Auth | expiring, revocable, hashed opaque tokens; student and owner roles; exact-origin CORS; `/api/validate` owner only | no sign-in flow, MFA or TLS; tokens are bearer secrets managed by command line |

Items 5-7 are not started. The import script is still a stub and `server/data` holds sample items only.

This server does not meet the requirements in `plans/specs/studio-high-assurance/HIGH_ASSURANCE.md` (identity, mTLS, validated cryptography, domain isolation, audit domain and supply chain controls among them), and no compliance or certification is claimed. How it relates to the separate `studio/` code is not decided here.

The original plan follows. Where it differs from the table: tokens replace the client-supplied `sessionId`.

1. **Answer-free payload.** Public routes return items without `answer`, `rationale`, `cite` and any `fx` tag; only ids, stems, options and item type. Needs a `publicView(item)` function in `server/lib/store.js` and the two read routes switched to it. Option order should be shuffled server-side per session so an option index leaks nothing.
2. **Server-side answer resolution.** New `POST /api/exams/:examId/answers` taking `{itemId, response, sessionId}`; the server grades and returns correctness plus rationale for that item only, after the student has answered. Matrix, bowtie, highlight and calculation items need grading functions that mirror `build/qengine.js` (check how each type is scored there before porting). Never return the answer for an item before a response is posted.
3. **Rate limiting and abuse control.** Add `express-rate-limit` (per IP and per token): low limits on the pool routes (stops bulk scraping), moderate limits on the answers route. Reject sessions that answer faster than a human could and that request every item without answering. Log by token, not by IP alone.
4. **Auth.** Signed, expiring tokens per student (JWT or opaque tokens stored server-side). Lock `CLIENT_ORIGIN` to the Studio origin instead of `*`. Put `/api/validate` behind an admin token.
5. **Build pipeline for the Studio client.** Bundle and minify; ship no source maps; then run `javascript-obfuscator` with: `stringArray: true`, `stringArrayEncoding: ['rc4']`, `stringArrayThreshold: 0.75`, `controlFlowFlattening: true` with `controlFlowFlatteningThreshold: 0.5`, `identifierNamesGenerator: 'hexadecimal'`, `selfDefending: false`, `debugProtection: false` (they break on slow phones and add little), `splitStrings: true`. Expect a 2-3x size increase and slower start; measure on a mid-range phone. Treat obfuscation as friction, not protection: with answers on the server it only guards the client logic.
6. **License and watermark.** Per-student license token embedded at sign-in; show the student's name or short id faintly on question screens and on any export; log which items each token received so a leak can be traced to an account. Revoke by token.
7. **Offline exam-day mode.** Trade-off: an offline bundle must contain answers, so it can't be protected. Offer it only as an explicit per-student download, watermarked and tied to a license, and document that it is the weak point.

Work order: items 1-2 (needs `server/` changes and a client adapter), then 3-4, then 5, then 6, then 7. Items 1-2 are the ones that change what an attacker can get; the rest raise cost and give traceability.

## Open questions for Lia

- Hosting for the Studio server (cost, always-on) and who administers tokens.
- Whether classmates should get offline downloads at all.
