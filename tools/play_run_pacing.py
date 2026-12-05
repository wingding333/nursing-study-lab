#!/usr/bin/env python3
"""Code Run pacing: running break between questions; heads-up before boss and token popups.
Run after tools/build.py. Uses the 2D fallback (CDN blocked)."""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = 'file://' + os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist/index.html') + '#run'
async def main():
    fails = []
    def check(c, m):
        if not c: fails.append(m)
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1512, 'height': 860})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.route('http*://**', lambda r: r.abort())
        await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
        await pg.goto(URL); await pg.wait_for_timeout(500)
        ph = lambda: pg.evaluate("RUN.phase")
        start = "runStart();RUN.noToken=true;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane"
        await pg.evaluate(start); await pg.wait_for_timeout(2500)
        check(await ph() == 'result', f'next question opened under 2.5 s after a correct answer ({await ph()})')
        await pg.wait_for_function("RUN.phase==='read'", timeout=15000)
        # wrong answer: Continue also gives a running break
        await pg.evaluate("runGo();RUN.gate.z=1.31;RUN.lane=(RUN.gate.ok+1)%3;RUN.x=RUN.lane"); await pg.wait_for_function("RUN.wait", timeout=15000)
        await pg.evaluate("runContinue()"); await pg.wait_for_timeout(800)
        check(await ph() == 'result', f'next question opened right after Continue ({await ph()})')
        await pg.wait_for_function("RUN.phase==='read'", timeout=15000)
        # boss: warned before it opens
        await pg.evaluate("RUN.gN=4;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane"); await pg.wait_for_function("RUN.phase==='result'", timeout=15000)
        await pg.wait_for_timeout(300)
        check(await pg.evaluate("!document.querySelector('#runtoast').hidden&&/boss question/i.test(document.querySelector('#runtoast').textContent)"), 'no boss heads-up')
        await pg.wait_for_function("RUN.phase==='boss'", timeout=15000)
        # token: heads-up before the full question opens
        await pg.evaluate("runStart();RUN.noToken=true;runGo();RUN.objs.push({k:'q',lane:RUN.lane,z:1.5})"); await pg.wait_for_timeout(500)
        check(await ph() == 'tokwarn', f'token question opened with no heads-up ({await ph()})')
        await pg.wait_for_function("RUN.phase==='token'", timeout=15000)
        # at most one token per boss cycle
        n = await pg.evaluate("(()=>{let n=0;for(let i=0;i<5;i++){runStart();RUN.gN=i;RUN.bossDone=true;runNextGate();runGo();n+=RUN.objs.filter(o=>o.k==='q').length}return n})()")
        check(n == 1, f'tokens per 5 gates: {n}')
        await b.close()
    check(not errs, f'page errors {errs[:3]}')
    print('FAILS', fails); sys.exit(1 if fails else 0)
asyncio.run(main())
