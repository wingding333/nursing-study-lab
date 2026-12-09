# Lead notes for sub-agents (12/9 resume). Overrides paths in AGENT_BRIEF.md.
- Repo worktree: /home/user/ph (branch pharm210-takeover). Lab root: /home/user/ph/pharm210. Ignore /home/claude/... paths in AGENT_BRIEF.md.
- Ch 56 and Ch 58 slides are not available: use src/master_guide.txt (its CH 56 / CH 58 sections) and cite its slide numbers.
- Exam is Thu 12/10/2026. Lia studies today. Finish in <= 60 min.
- Live page currently hides views ngn, case, sim, interact (they still hold NURS 316 med-surg content). You are rewriting them for pharm.
- Build: cd /home/user/ph/pharm210 && python3 tools/build.py   (full build, no env vars).  Check: node tools/check.js
  check.js prints NEAR <idA> <idB> <score> for near-duplicate stems across all pools: none of YOUR ids may appear in a NEAR line,
  and no 'bad tp' / dup id lines for your ids. Valid tp: b1..b41 or the extra-topic ids (x50a,x50b,x21a,x21b,x21c,x51a..x51e).
- Uniqueness: before writing, collect other pools' fx for your topics, e.g.
  grep -ho "fx:'[^']*'" build/*.js | ...   and   python3 -c "import json,glob;[print(q['tp'],q['fx']) for f in glob.glob('bank/*.json') for q in json.load(open(f))]"
  Use a different scenario AND a different angle on the blueprint focus than any existing item.
- Playwright: python3 + playwright (installed), chromium.launch() with no options. Route-abort '**/fonts.googleapis.com/**'.
  Init script: localStorage.setItem('n210e4:intrOn','false'). Open file:///home/user/ph/pharm210/dist/index.html#<view>.
  Check 1512x860 light and 390x844 dark (emulate color_scheme). Assert no pageerror, no horizontal overflow
  (document.documentElement.scrollWidth <= innerWidth+1), and that your content renders and can be clicked through.
- Commit ONLY your own files: git -C /home/user/ph add <files> && git -C /home/user/ph commit -m "pharm210: ..." -- <files>
  If you hit index.lock, wait a few seconds and retry. Do NOT push, do NOT publish, do NOT edit files you do not own.
  Commit when your work is done (and once mid-way if it takes long).
- Final report <= 10 lines: files, counts, check.js status for your ids, test result, anything blocked.
