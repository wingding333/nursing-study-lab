#!/usr/bin/env python3
"""Code Run 'Ask the charge nurse' check (2D fallback). Coins fill a meter; RUN_CN_COST coins earn one call (max 1);
the big gate-card button rules out one wrong answer and a correct answer keeps full points (hint = half). Desk + phone."""
import asyncio, sys
from _serve import SERVE
from playwright.async_api import async_playwright
URL = SERVE+'/dist/index.html#run'
async def main():
    fails = []
    def check(c, m):
        if not c: fails.append(m); print('FAIL', m)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--disable-webgl', '--disable-webgl2', '--disable-3d-apis'])   # really test the 2D path (software 3D is too slow for the 15 s waits)
        for vw, vh, tag in ((1512, 860, 'desk'), (390, 844, 'phone')):
            pg = await b.new_page(viewport={'width': vw, 'height': vh})
            errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('http*://**', lambda r: r.abort())
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runmute','true')")
            await pg.goto(URL); await pg.wait_for_timeout(500)
            await pg.evaluate("store.set('runspeed','normal');runStart();RUN.noToken=true;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane")
            await pg.wait_for_function("RUN.phase==='run'", timeout=15000)
            check(await pg.evaluate("!!document.querySelector('#rscn')"), f'{tag}: meter missing from segment bar')
            await pg.evaluate("RUN.objs=[];RUN.nextObs=1e9;RUN.nextCoin=1e9;RUN.coins=[];for(let i=0;i<RUN_CN_COST;i++)RUN.coins.push({lane:RUN.lane,z:1.2+i*.05})")
            await pg.wait_for_timeout(500)
            r = await pg.evaluate("({cn:RUN.cn,pts:RUN.cnPts,txt:(document.querySelector('#rscn')||{}).textContent})")
            print(tag, 'after coins', r)
            check(r['cn'] == 1 and r['pts'] == 0 and r['txt'] == 'ready', f'{tag}: meter did not convert {r}')
            await pg.evaluate("runSegSkip()"); await pg.wait_for_function("RUN.phase==='read'", timeout=5000)
            btn = await pg.query_selector('.run-cnbtn')
            check(btn is not None, f'{tag}: charge-nurse button missing on gate card')
            if btn:
                box = await btn.bounding_box(); print(tag, 'button box', box)
                check(box['height'] >= 44 and box['y'] + box['height'] <= vh, f'{tag}: button too small or off-screen {box}')
                await pg.wait_for_timeout(900); await pg.screenshot(path=f'shots/run_cn_{tag}.png')
                await btn.click()
                r = await pg.evaluate("({out:RUN.gate.out,ok:RUN.gate.ok,cn:RUN.cn,g:RUN.gate.cn,n:document.querySelectorAll('.ro-opt.out').length,btn:!!document.querySelector('.run-cnbtn')})")
                print(tag, 'after ask', r)
                check(r['out'] is not None and r['out'] != r['ok'] and r['cn'] == 0 and r['n'] == 1 and not r['btn'], f'{tag}: ask failed {r}')
                s0 = await pg.evaluate("RUN.score")
                await pg.evaluate("RUN.streak=0;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane")
                await pg.wait_for_function("RUN.phase==='result'", timeout=15000)
                gain = await pg.evaluate("RUN.score") - s0
                print(tag, 'points for charge-nurse-assisted correct', gain)
                check(gain >= 100, f'{tag}: assisted correct scored {gain}, expected full 100')
                # X key path: grant a call, advance to next gate, press X
                await pg.evaluate("runSegStart();runSegSkip()"); await pg.wait_for_function("RUN.phase==='read'", timeout=8000)
                await pg.evaluate("RUN.cn=1;RUN.gate.out=null")
                await pg.keyboard.press('x')
                r = await pg.evaluate("({out:RUN.gate.out,cn:RUN.cn,lane:RUN.lane,N:RUN.cnN})")
                print(tag, 'X key', r)
                check(r['out'] is not None and r['cn'] == 0 and r['N'] == 2, f'{tag}: X key did not use the call {r}')
                await pg.evaluate("runEnd()"); await pg.wait_for_timeout(400)
                st = await pg.evaluate("[...document.querySelectorAll('.run-stats div')].map(d=>d.textContent)")
                print(tag, 'end stats', st)
                check(any('Charge nurse calls' in t and t.startswith('2') for t in st), f'{tag}: end-screen charge-nurse stat missing {st}')
            check(not errs, f'{tag}: page errors {errs[:3]}')
            await pg.close()
        await b.close()
    print('FAILS', fails); sys.exit(1 if fails else 0)
asyncio.run(main())
