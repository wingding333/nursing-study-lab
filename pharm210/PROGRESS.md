# NURS 210 Pharm Exam 4 lab — progress (exam Thu 12/10/2026)
Artifact: https://claude.ai/artifact/S1Ptj7Jg7n3mfUSn8jPzK1 (index.html + nurse.b64.txt). Source branch: pharm210-takeover (mirrored to lbc/great-hawking-u89lvy).
LAST PUBLISHED: 1796894318-c291 (V20, 12/10 ~04:20 ET scheduled resume) = commit dc99e40 on lbc/great-hawking-cxce5q (index.html only; audio/*.mp3 + nurse.b64.txt unchanged). Content = merge of full build (cool-volta-d6dkzc) + pharm210-takeover + live-only edits recovered from 1796868956-3eeb (Back bar, 8-part podcast list) + fix: Listen-to-this-topic map and how-to card pointed at the removed episodes. 32 mock items keep 12/9 near-dup fixes that 3eeb had dropped. play_smoke.py: 33 views x (1512 light, 390 dark) 0 errors/overflow.
PREVIOUS: 1796868956-3eeb (12/10 ~02:15 UTC) was published from an UNCOMMITTED integration (drift; recovered in 9194bd2).
OPEN: check.js shows 83 NEAR pairs (Jaccard>0.42), mostly introduced by the 12/9 blueprint-focus rewrites (takeover). Not fixed on exam day.
LAST PUBLISHED: 1796817287-af0a (V7, 12/9 scheduled resume) = commit f0b4741: 94262c3 + copy-protection password lock (71662bd from branch pharm210-takeover, cherry-picked). Tests: smoke 32 views x (1512 light, 390 dark) 0 errors/overflow; lock test ok; play_sim2 28 modules + KEYBOARD FAILS [] (test fixed: bowtie answers, same-hash route, pharm210/tools/_serve.py added so scripts serve pharm210 not the 316 page). play_mock_crash.py/play_nav.py are stale 316 scripts (fail identically on live 94262c3).
LAST PUBLISHED: 1796808782-225d (12/9 ~10:15 UTC) = commit 94262c3 full build, no PENDING: every section is pharm (NGN 41 cases, Sim Lab 41 modules, Interactions 22 sets, mock bank 501).
PREVIOUS: 1796808478-ee2c (12/9 ~10:00 UTC) = commit fc6e17d built with PENDING_FILES='mod_sim_*' PENDING_VIEWS=sim
  (41 NGN cases rewritten for pharm, Interactions rewritten, near-dup cleanup in mock bank/meds; Sim Lab still hidden while rewritten).
PREVIOUS: 1796776780-1f41 = e65543a with PENDING_FILES='ng_*,mod_sim_*,mod_interact_data.js' PENDING_VIEWS=ngn,case,sim,interact.
Reproduce a publish: git archive <commit> pharm210 | tar -x -C <dir>; cd <dir>/pharm210; PENDING_...=... python3 tools/build.py
Open: Lia checks the lab. play_sim2.py keyboard test needs wait 150->300 ms (timing, not a bug). Std facts to confirm: WPW/ischemic bowel vs sumatriptan, POLG with valproate, DRESS/pediatric behavior with gabapentin. Some facts repeat across pools in different scenarios (e.g., qb50-07 vs m52b-10 Prinzmetal).
Note: tools/check.js writes /tmp/hubjs.js (shared); do not run it from parallel agents simultaneously.
Note: page references desktop/downloads capabilities (cram-sheet save) but none are declared on this artifact (same as before).
