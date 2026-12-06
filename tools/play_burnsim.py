"""Burn Unit simulator regression (rebuilt scene). Serves dist over http://127.0.0.1; 1512x860 light + 390x844 dark.
Run from repo root: python3 tools/play_burnsim.py   (python3 tools/build.py first). Shots -> shots/burnsim_*.png"""
import asyncio, os, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=os.path.join(ROOT,'dist')))
threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_address[1]}/index.html#burnsim'
os.makedirs(os.path.join(ROOT,'shots'),exist_ok=True)
OVF="document.documentElement.scrollWidth>innerWidth+1||[...document.querySelectorAll('#main *')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('.bl-tabs,.bs-art')})"
FAILS=[]
def ck(c,m):
    if not c: FAILS.append(m); print('FAIL',m)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.removeItem('n316e4:burnsim')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(URL);await pg.wait_for_timeout(700)
            await pg.evaluate("BSIM.newSim(7)");await pg.wait_for_timeout(300)
            ck(await pg.query_selector('#bs-stage') is not None,n+' no stage')
            await pg.screenshot(path=f'shots/burnsim_{n}_scene.png')
            ck(not await pg.evaluate(OVF),n+' overflow sim')
            # play the scenario through the UI
            for a in ['o2','iv','strip','cover','foley','pain','ice']:
                await pg.click(f'[data-a="{a}"]')
            sim=await pg.evaluate("(()=>{const s=BSIM._sim();return {flags:s.flags,obj:s.obj,E:s.pt.E,peds:s.pt.peds}})()")
            ck(sim['flags']==1 and sim['obj'][0]==1,n+f' actions {sim}')
            E=sim['E']
            await pg.fill('#bs-t',str(E['T']+9));await pg.click('#bs-ct')
            ck('Mistake' in await pg.inner_text('#bs-ft') or 'high' in (await pg.inner_text('#bs-ft')).lower(),n+' wrong tbsa not diagnosed')
            await pg.fill('#bs-t',str(E['T']));await pg.click('#bs-ct')
            await pg.fill('#bs-tot',str(round(E['total'])));await pg.fill('#bs-rt',str(round(E['due']/8)));await pg.click('#bs-go')
            ck('divided by 8' in await pg.inner_text('#bs-fr') or 'Mistake' in await pg.inner_text('#bs-fr') or E['left']==8,n+' div-by-8 not named')
            await pg.click('#bs-re')
            await pg.fill('#bs-rt',str(round(E['rate1'])));await pg.click('#bs-go');await pg.click('#bs-re')
            await pg.click('[data-t=sbar]')
            for k in 'SBAR':
                for i in range(3):
                    if await pg.evaluate(f"BSIM._sim().sbOpts['{k}'][1][{i}][1]"): await pg.click(f'[data-k="{k}"][data-i="{i}"]')
            st=await pg.evaluate("(()=>{const s=BSIM._sim();return {obj:s.obj,uo:s.uo,pump:s.pump,rt:s.pt.E.rate1,xp:s.xp}})()")
            ck(st['obj']==[1,1,1,1,1],n+f' objectives {st}')
            await pg.wait_for_timeout(400)
            ck(await pg.query_selector('#bs-new') is not None,n+' no completion')
            await pg.evaluate("document.querySelector('#bs-win').scrollIntoView()");await pg.screenshot(path=f'shots/burnsim_{n}_done.png')
            ck(not await pg.evaluate(OVF),n+' overflow done')
            await pg.evaluate("BSIM.newSim(11)");await pg.wait_for_timeout(200)
            await pg.click('[data-t=sbar]');await pg.screenshot(path=f'shots/burnsim_{n}_sbar.png')
            # focus mode + pause
            await pg.click('#bs-focus');await pg.click('#bs-pause')
            ck(await pg.evaluate("document.getElementById('bs-stage').classList.contains('bs-focus')"),n+' focus')
            await pg.screenshot(path=f'shots/burnsim_{n}_focus.png')
            # learn + sandbox tabs
            for t in ('learn','sandbox'):
                await pg.evaluate(f"BSIM.setTab('{t}')");await pg.wait_for_timeout(300)
                ck(not await pg.evaluate(OVF),n+' overflow '+t);await pg.screenshot(path=f'shots/burnsim_{n}_{t}.png')
            if n=='desk':
                # perf: fps + heap in sim, normal mode
                await pg.evaluate("BSIM.setFocus(false);BSIM.setTab('sim')");await pg.wait_for_timeout(500)
                r=await pg.evaluate("""()=>new Promise(res=>{let f=0,t0=performance.now(),mx=0,l=t0;const k=t=>{f++;mx=Math.max(mx,t-l);l=t;if(t-t0<4000)requestAnimationFrame(k);else res({fps:f/((t-t0)/1000),max:mx})};requestAnimationFrame(k)})""")
                print('fps',r);ck(r['fps']>=50,'fps '+str(r))
            print(n,'errors',errs);ck(not errs,n+' page errors '+str(errs))
            await pg.close()
        await b.close()
    print('FAILS',FAILS);raise SystemExit(1 if FAILS else 0)
asyncio.run(main())
