#!/usr/bin/env python3
"""Runner character close-ups. Usage: python3 tools/shoot_runner.py [high|low]  -> shots/runner_<q>_<pose>.png (+ zoomed crops)"""
import asyncio, sys, os, functools, threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
from PIL import Image
q = sys.argv[1] if len(sys.argv) > 1 else 'high'
look = sys.argv[2] if len(sys.argv) > 2 else ''
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/dist/index.html#run'
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
async def main():
    os.makedirs(f'{ROOT}/shots', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=GL); ctx = await b.new_context(viewport={'width': 1512, 'height': 860}); pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        async def three(r):
            fp = '/tmp/threepack/package/' + r.request.url.split('three@0.170.0/', 1)[1].split('?')[0]
            if os.path.isfile(fp): await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
            else: await r.fulfill(status=404, body='')
        await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
        await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
        extra = f"localStorage.setItem('n316e4:runlook','{look}');" if look else ''
        await pg.add_init_script(f"localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runq','\"{q}\"');localStorage.setItem('n316e4:runmute','true');localStorage.setItem('n316e4:runspeed','\"normal\"');{extra}")
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        for _ in range(100):
            if await pg.evaluate("run3dOn()"): break
            await pg.wait_for_timeout(100)
        await pg.evaluate("runStart();RUN.noToken=true"); await pg.wait_for_timeout(800)
        await pg.evaluate("runGo()")
        for _ in range(300):
            if await pg.evaluate("RUN.phase==='run'&&RUN.seg&&RUN.seg.t>1.0"): break
            await pg.wait_for_timeout(100)
        async def shot(n):
            path = f'{ROOT}/shots/runner_{q}_{n}.png'
            await pg.locator('#runstage').screenshot(path=path)
            im = Image.open(path); w, h = im.size
            im.crop((int(w*.44), int(h*.30), int(w*.66), int(h*.78))).resize((int(w*.22)*3, int(h*.48)*3), Image.LANCZOS).save(path.replace('.png', '_zoom.png'))
        await shot('run1'); await pg.wait_for_timeout(130); await shot('run2')
        await pg.keyboard.press('ArrowUp'); await pg.wait_for_timeout(260); await shot('jump')
        await pg.wait_for_timeout(900); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200); await shot('slide')
        await pg.wait_for_timeout(900); await pg.evaluate("RUN.inv=1.25;RUN.lane=0"); await pg.wait_for_timeout(120); await shot('hit')
        print(q, 'errors', errs); await b.close()
asyncio.run(main())
