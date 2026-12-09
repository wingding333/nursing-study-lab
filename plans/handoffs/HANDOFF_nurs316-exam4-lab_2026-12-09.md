# Scheduled resume 12/9: backed up live NURS 210 Pharm lab; nothing published

## Where We Are
- NURS 316 exam (12/8) is over. main = accessibility opt-in build, READY NOT PUBLISHED (needs Lia's OK; see 2026-12-07_4 handoff, 12/8 update). Live 316 = 1796702307-4d31 (V42).
- NURS 210 Pharm Exam 4 (Thu 12/10) lab is LIVE at https://claude.ai/artifact/S1Ptj7Jg7n3mfUSn8jPzK1, version 1796817287-af0a (index.html 2,823,812 B + nurse.b64.txt). ~519 tp:'bN' items.
- Its build sources (pharm210/build/*) were never committed: repo main has only the scaffold (396bfb3); branch `pharm-lab` (8226b19) holds a separate "Pharm Study Lab" (FBFfxPAZrE19KQ1D7s2jAr). Live-vs-repo drift.
- This run saved the live page to `pharm210/live/index.html` (sha256 85b303fd…) so the published version is durable and recoverable.

## Where We're Going
1. Ask Lia where the pharm210 source lives (other account/session?). Push its `pharm210/build/` to the repo; or, if lost, extract content pools from `pharm210/live/index.html` back into build files.
2. Pharm exam is tomorrow: any fixes go to the S1Ptj7 artifact only with commit-before-publish.
3. 316 a11y opt-in publish still waits on Lia's OK (low priority now the exam is over).

## Risks
- Republishing S1Ptj7 needs its source; working from the live backup is the only option until the real source is pushed.
