#!/usr/bin/env python3
"""Code Run pacing + running segment check (2D fallback, CDN blocked). Run after tools/build.py.
Checks: after feedback the player runs a segment between every question (phase 'run', length by speed: Chill 10 / Normal 8 / Fast 6 s),
coins +10, obstacles -50 and never a heart (none on Chill), next gate appears after the segment, boss/token heads-ups, one token per cycle,
and prints wall-clock segment length + display fps during the segment."""
import asyncio, os, sys
from playwright.async_api import async_playwright
URL = 'file://' + os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'dist/index.html') + '#run'
async def main():
    fails = []
    def check(c, m):
        if not c: fails.append(m); print('FAIL', m)
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page(viewport={'width': 1512, 'height': 860})
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.route('http*://**', lambda r: r.abort())
        await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runmute','true')")
        await pg.goto(URL); await pg.wait_for_timeout(500)
        ph = lambda: pg.evaluate("RUN.phase")
        for sp, dur in (('chill', 10), ('normal', 8), ('fast', 6)):
            await pg.evaluate(f"store.set('runspeed','{sp}')")
            await pg.evaluate("runStart();RUN.noToken=true;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane")
            await pg.wait_for_function("RUN.phase==='result'", timeout=15000)
            check(await pg.evaluate("!RUN.wait"), f'{sp}: correct answer should not wait')
            await pg.wait_for_function("RUN.phase==='run'", timeout=15000)
            check(await pg.evaluate("RUN.seg.dur") == dur, f'{sp}: segment length {await pg.evaluate("RUN.seg.dur")} != {dur}')
            check(await pg.evaluate("!document.querySelector('#runseg').hidden&&document.querySelector('#runflash').hidden&&document.querySelector('#runlanes').hidden"), f'{sp}: segment panel not shown')
            h0 = await pg.evaluate("RUN.hearts"); s0 = await pg.evaluate("RUN.score")
            # fps sampler + wall time across the segment; bot collects coins by following the nearest coin lane
            await pg.evaluate("window.__fr=[];requestAnimationFrame(function k(t){if(RUN&&RUN.phase==='run'){window.__fr.push(t);requestAnimationFrame(k)}})")
            await pg.evaluate("""window.__bot=setInterval(()=>{if(RUN.phase!=='run')return;const c=RUN.coins.filter(c=>c.z>1&&c.z<14).sort((a,b)=>a.z-b.z)[0];if(c)RUN.lane=c.lane},40)""")
            t0 = await pg.evaluate("performance.now()")
            await pg.wait_for_function("RUN.phase==='read'||RUN.phase==='boss'", timeout=40000)
            wall = (await pg.evaluate("performance.now()") - t0) / 1000
            fr = await pg.evaluate("window.__fr"); fps = (len(fr) - 1) / ((fr[-1] - fr[0]) / 1000) if len(fr) > 2 else 0
            await pg.evaluate("clearInterval(window.__bot)")
            r = await pg.evaluate("({h:RUN.hearts,s:RUN.score,c:RUN.coinN})")
            print(f'{sp}: segment wall {wall:.1f}s (target {dur}), fps during segment {fps:.0f}, coins {r["c"]}, score {s0}->{r["s"]}')
            check(abs(wall - dur) < 2.5, f'{sp}: segment wall time {wall:.1f}s vs {dur}')
            check(r['h'] == h0, f'{sp}: hearts changed during the segment ({h0}->{r["h"]})')
            check(await ph() == 'read', f'{sp}: next question gate not shown after the segment ({await ph()})')
        # coin = +10, obstacle = -50 and no heart (Normal), none on Chill
        await pg.evaluate("store.set('runspeed','normal');runStart();RUN.noToken=true;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane")
        await pg.wait_for_function("RUN.phase==='run'", timeout=15000)
        await pg.evaluate("RUN.score=500;RUN.coins=[];RUN.objs=[];RUN.nextCoin=1e9;RUN.nextObs=1e9;RUN.coins.push({lane:RUN.lane,z:1.2})"); await pg.wait_for_timeout(300)
        check(await pg.evaluate("RUN.score") == 510, f'coin should add 10 ({await pg.evaluate("RUN.score")})')
        h = await pg.evaluate("RUN.hearts"); await pg.evaluate("RUN.objs.push({k:'low',lane:RUN.lane,z:1.5})"); await pg.wait_for_timeout(300)
        check(await pg.evaluate("RUN.score") == 460 and await pg.evaluate("RUN.hearts") == h, f'obstacle should cost 50 points, no heart ({await pg.evaluate("[RUN.score,RUN.hearts]")})')
        await pg.evaluate("store.set('runspeed','chill');runStart();RUN.noToken=true;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane")
        await pg.wait_for_function("RUN.phase==='run'", timeout=15000); await pg.wait_for_timeout(3000)
        check(await pg.evaluate("RUN.objs.filter(o=>o.k==='low'||o.k==='high').length") == 0, 'Chill spawned obstacles in the segment')
        # wrong answer: Next Step (Continue) then the segment
        await pg.evaluate("store.set('runspeed','normal');runStart();RUN.noToken=true;runGo();RUN.gate.z=1.31;RUN.lane=(RUN.gate.ok+1)%3;RUN.x=RUN.lane")
        await pg.wait_for_function("RUN.wait", timeout=15000); h = await pg.evaluate("RUN.hearts")
        check(h == 4, f'wrong answer should cost one heart ({h})')
        await pg.evaluate("runContinue()"); await pg.wait_for_function("RUN.phase==='run'", timeout=15000)
        await pg.evaluate("runSegSkip()"); check(await ph() == 'read', 'Next Step skip did not open the next gate')
        # boss: warned before it opens, after the segment
        await pg.evaluate("RUN.gN=4;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane"); await pg.wait_for_function("RUN.phase==='run'", timeout=15000)
        check(await pg.evaluate("!document.querySelector('#runtoast').hidden&&/boss question/i.test(document.querySelector('#runtoast').textContent)"), 'no boss heads-up')
        await pg.wait_for_function("RUN.phase==='boss'", timeout=40000)
        # token heads-up
        await pg.evaluate("runStart();RUN.noToken=true;runGo();RUN.objs.push({k:'q',lane:RUN.lane,z:1.5})"); await pg.wait_for_timeout(500)
        check(await ph() == 'tokwarn', f'token question opened with no heads-up ({await ph()})')
        await pg.wait_for_function("RUN.phase==='token'", timeout=15000)
        n = await pg.evaluate("(()=>{let n=0;for(let i=0;i<5;i++){runStart();RUN.gN=i;RUN.bossDone=true;runNextGate();runGo();n+=RUN.objs.filter(o=>o.k==='q').length}return n})()")
        check(n == 1, f'tokens per 5 gates: {n}')
        await b.close()
    check(not errs, f'page errors {errs[:3]}')
    print('FAILS', fails); sys.exit(1 if fails else 0)
asyncio.run(main())
