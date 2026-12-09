# NURS 210 Pharm Exam 4 lab — progress (exam Thu 12/10/2026)
Artifact: https://claude.ai/artifact/S1Ptj7Jg7n3mfUSn8jPzK1 (index.html + nurse.b64.txt). Source branch: pharm210-takeover (mirrored to lbc/great-hawking-u89lvy).
LAST PUBLISHED: 1796808478-ee2c (12/9 ~10:00 UTC) = commit fc6e17d built with PENDING_FILES='mod_sim_*' PENDING_VIEWS=sim
  (41 NGN cases rewritten for pharm, Interactions rewritten, near-dup cleanup in mock bank/meds; Sim Lab still hidden while rewritten).
PREVIOUS: 1796776780-1f41 = e65543a with PENDING_FILES='ng_*,mod_sim_*,mod_interact_data.js' PENDING_VIEWS=ngn,case,sim,interact.
Reproduce a publish: git archive <commit> pharm210 | tar -x -C <dir>; cd <dir>/pharm210; PENDING_...=... python3 tools/build.py
Open: Sim Lab (mod_sim.js + mod_sim_ch50/21/51.js) agents running; final full build + check + publish without PENDING.
Note: tools/check.js writes /tmp/hubjs.js (shared); do not run it from parallel agents simultaneously.
Note: page references desktop/downloads capabilities (cram-sheet save) but none are declared on this artifact (same as before).
