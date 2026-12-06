#!/usr/bin/env python3
"""Screenshots of the Code Run HUD for review: read / approach / running segment, desk 1512x860 and phone 390x844.
Usage: python3 tools/shoot_run_hud.py [3d|2d]   -> shots/runhud_<mode>_<dev>_<phase>.png  (3D uses forced Low quality; software GL)"""
import asyncio, sys, os, json, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
mode = sys.argv[1] if len(sys.argv) > 1 else '3d'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path.split('?')[0] == '/favicon.ico': self.send_response(204); self.end_headers(); return
        super().do_GET()
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/dist/index.html#run'
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
NO3D = "const gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){if(/webgl/.test(t))return null;return gc.call(this,t,...a)};"
MEASURE = '''(()=>{const R=s=>[...document.querySelectorAll(s)].filter(e=>{const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'&&e.getClientRects().length}).map(e=>[s,e.getBoundingClientRect()]);
const cards=[...R('#runmon'),...R('.run-side .st-card'),...R('.run-side .ck-card'),...R('#runpower'),...R('.run-top')];
const st=document.querySelector('#runstage').getBoundingClientRect();const lk=document.querySelector('#runlanes').getBoundingClientRect();const cor={left:st.left+.25*st.width,right:st.left+.75*st.width,top:st.top+.30*st.height,bottom:lk.top};const lanes=[['#runlanes',lk],['corridor(gates+player)',cor]];out0={st:[st.left,st.top,st.width,st.height].map(Math.round),dock:Math.round(lk.top-st.top)};const ix=(a,b)=>Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
const out={vsLanes:[],pairs:[],geo:out0,rects:cards.map(([n,r])=>[n,Math.round(r.left-st.left),Math.round(r.top-st.top),Math.round(r.right-st.left),Math.round(r.bottom-st.top)])};
for(const [n,r] of cards){for(const [ln,l] of lanes){const a=ix(r,l);if(a>1)out.vsLanes.push([n,ln,Math.round(a)])}}
for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){const a=ix(cards[i][1],cards[j][1]);if(a>1)out.pairs.push([cards[i][0],cards[j][0],Math.round(a)])}
out.n=out.vsLanes.length+out.pairs.length;return out})()'''
async def main():
    os.makedirs(os.path.join(ROOT, 'shots'), exist_ok=True)
    async with async_playwright() as p:
        TAG = sys.argv[2] if len(sys.argv) > 2 else 'polish'
        for dev, vp, kw in [('1512x860', {'width': 1512, 'height': 860}, {}), ('800x900', {'width': 800, 'height': 900}, {}), ('600x900', {'width': 600, 'height': 900}, {}), ('390x844', {'width': 390, 'height': 844}, {'device_scale_factor': 2, 'is_mobile': True, 'has_touch': True})]:
            b = await p.chromium.launch(args=GL); ctx = await b.new_context(viewport=vp, **kw); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            async def three(r):
                fp = '/tmp/threepack/package/' + r.request.url.split('three@0.170.0/', 1)[1].split('?')[0]
                if os.path.isfile(fp): await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
                else: await r.fulfill(status=404, body='')
            await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
            await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runq','\"low\"');localStorage.setItem('n316e4:runmute','true');localStorage.setItem('n316e4:runspeed','\"normal\"')" + (";" + NO3D if mode == '2d' else ''))
            await pg.goto(URL); await pg.wait_for_timeout(1500)
            if mode == '3d':
                for _ in range(100):
                    if await pg.evaluate("run3dOn()"): break
                    await pg.wait_for_timeout(100)
            await pg.evaluate("runStart();RUN.noToken=true"); await pg.wait_for_timeout(800)
            shot = lambda n: pg.locator('#runstage').screenshot(path=f'{ROOT}/shots/{TAG}_{mode}_{dev}_{n}.png')
            await shot('read')
            await pg.evaluate("runGo()")
            for _ in range(200):
                if await pg.evaluate("RUN.gate.z<14"): break
                await pg.wait_for_timeout(100)
            await pg.evaluate("RUN.lane=RUN.gate.ok"); await pg.wait_for_timeout(600); await shot('approach'); print(dev, mode, 'OVERLAP', json.dumps(await pg.evaluate(MEASURE)))
            await pg.evaluate("RUN.gate.z=1.31")
            for _ in range(300):
                if await pg.evaluate("RUN.phase==='run'&&RUN.seg&&RUN.seg.t>1.2"): break
                await pg.wait_for_timeout(100)
            await shot('run')
            print(dev, mode, 'errors', errs, await pg.evaluate("[RUN.phase,RUN.score,RUN.coinN]")); await b.close()
asyncio.run(main())
