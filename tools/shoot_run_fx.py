#!/usr/bin/env python3
"""Game-feel FX sequences for Code Run 3D (v37). Usage: python3 tools/shoot_run_fx.py [lv0|lv2]
Writes shots/fx_<lv>_<seq>_<n>.png and contact sheets shots/fx_<lv>_sheet_<seq>.png (seqs: run, gate, hit). Software GL, 1100x640 (software GL is slow)."""
import asyncio, sys, os, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
from PIL import Image
QL = sys.argv[1] if len(sys.argv) > 1 else 'lv0'
ONLY = sys.argv[2] if len(sys.argv) > 2 else ''  # optional: run only one sequence (gate|run|hit)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class Q(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/dist/index.html#run'
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
def sheet(seq, files):
    ims = [Image.open(f).convert('RGB') for f in files]; w, h = ims[0].size; s = .5; tw, th = int(w * s), int(h * s)
    out = Image.new('RGB', (tw * 3, th * 2))
    for i, im in enumerate(ims[:6]): out.paste(im.resize((tw, th)), ((i % 3) * tw, (i // 3) * th))
    out.save(f'{ROOT}/shots/fx_{QL}_sheet_{seq}.png')
async def main():
    os.makedirs(f'{ROOT}/shots', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=GL); ctx = await b.new_context(viewport={'width': 1100, 'height': 640}); pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        async def three(r):
            fp = '/tmp/threepack/package/' + r.request.url.split('three@0.170.0/', 1)[1].split('?')[0]
            if os.path.isfile(fp): await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
            else: await r.fulfill(status=404, body='')
        await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
        await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
        await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runq','\"high\"');localStorage.setItem('n316e4:runmute','true');localStorage.setItem('n316e4:runspeed','\"normal\"')")
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        for _ in range(100):
            if await pg.evaluate("run3dOn()"): break
            await pg.wait_for_timeout(100)
        await pg.evaluate("runStart();RUN.noToken=true")
        if QL != 'lv0': await pg.evaluate("RQ.lv=%s;RQ.noUp=true;RQ.skip=1e9;runQApply()" % QL[2:])
        await pg.wait_for_timeout(600)
        async def seq(name, n=6, gap=140):
            if ONLY and ONLY != name.rstrip('2'): return
            fs = []
            for i in range(n):
                f = f'{ROOT}/shots/fx_{QL}_{name}_{i}.png'; await pg.locator('#runstage').screenshot(path=f); fs.append(f); await pg.wait_for_timeout(gap)
            sheet(name, fs)
        await pg.evaluate("runGo()")
        for _ in range(200):
            if await pg.evaluate("RUN.gate&&RUN.gate.z<16"): break
            await pg.wait_for_timeout(100)
        await pg.evaluate("RUN.lane=RUN.gate.ok"); await pg.wait_for_timeout(400)
        await pg.evaluate("RUN.gate.z=6"); await seq('gate', 3, 30)   # rise/glow on approach
        # correct: let it resolve
        await pg.evaluate("RUN.gate.z=1.31"); await pg.wait_for_timeout(250); await seq('gate2', 3, 60)
        for _ in range(300):
            if await pg.evaluate("RUN.phase==='run'&&RUN.seg&&RUN.seg.t>1.2"): break
            await pg.wait_for_timeout(100)
        # coin pickup: drop coins on the runner's lane
        await pg.evaluate("RUN.coins&&RUN.coins.push({lane:Math.round(RUN.lane),z:9,got:0},{lane:Math.round(RUN.lane),z:11,got:0},{lane:Math.round(RUN.lane),z:13,got:0})")
        await seq('run', 6, 160)
        await pg.evaluate("RUN.inv=0;runHit()"); await seq('hit', 4, 60)
        print('errors', errs, await pg.evaluate("[RUN.phase,RUN.score,JSON.stringify(RUN3D.info())]")); await b.close()
asyncio.run(main())
