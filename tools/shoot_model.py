#!/usr/bin/env python3
"""Rigged-nurse screenshots. Usage: python3 tools/shoot_model.py <desk|phone> <level 0-3> [noglb] [look]
-> shots/model_<vp>_L<level>_<state>.png (+ _zoom.png crop around the runner). 'noglb' 404s ./nurse.glb to test the procedural fallback."""
import asyncio, sys, os, functools, threading, json
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
from PIL import Image
vp = sys.argv[1] if len(sys.argv) > 1 else 'desk'; lv = int(sys.argv[2]) if len(sys.argv) > 2 else 0
noglb = 'noglb' in sys.argv; look = next((a for a in sys.argv[3:] if a.startswith('{')), '')
tag = 'fallback' if noglb else 'L%d' % lv
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
class H(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(H, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/dist/index.html#run'
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
VP = {'desk': dict(viewport={'width': 1512, 'height': 860}), 'phone': dict(viewport={'width': 390, 'height': 844}, color_scheme='dark', device_scale_factor=1)}[vp]
async def main():
    os.makedirs(f'{ROOT}/shots', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=GL); ctx = await b.new_context(**VP); pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e))); pg.on('console', lambda m: errs.append('console:' + m.text) if m.type == 'error' else None)
        async def three(r):
            fp = '/tmp/threepack/package/' + r.request.url.split('three@0.170.0/', 1)[1].split('?')[0]
            if os.path.isfile(fp): await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
            else: await r.fulfill(status=404, body='')
        await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
        await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
        if noglb: await pg.route('**/nurse.glb', lambda r: r.fulfill(status=404, body=''))
        extra = f"localStorage.setItem('n316e4:runlook','{look}');" if look else ''
        await pg.add_init_script(f"localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runq','\"high\"');localStorage.setItem('n316e4:runmute','true');localStorage.setItem('n316e4:runspeed','\"normal\"');{extra}")
        await pg.goto(URL); await pg.wait_for_timeout(1500)
        for _ in range(150):
            if await pg.evaluate("run3dOn()"): break
            await pg.wait_for_timeout(100)
        await pg.evaluate(f"RUN3D.setLevel({lv})")
        for _ in range(300):   # software GL is slow: wait for the glb to load and the hero to rebuild
            if noglb or await pg.evaluate("RUN3D.heroInfo().model===(%d<=2)" % lv): break
            await pg.wait_for_timeout(200)
        await pg.wait_for_timeout(1500)
        info = await pg.evaluate("RUN3D.heroInfo()"); print(tag, vp, 'hero', json.dumps(info))
        async def shot(n, menu=False):
            path = f'{ROOT}/shots/model_{vp}_{tag}_{n}.png'
            await pg.locator('#runstage').screenshot(path=path)
            im = Image.open(path); w, h = im.size
            box = (int(w*.58), int(h*.15), int(w*.88), int(h*.95)) if menu and vp == 'desk' else (int(w*.38), int(h*.22), int(w*.62), int(h*.80)) if vp == 'desk' else (int(w*.22), int(h*.30), int(w*.78), int(h*.66))
            c = im.crop(box); c = c.resize((c.width*3, c.height*3), Image.LANCZOS) if vp == 'desk' else c.resize((c.width*2, c.height*2), Image.LANCZOS); c.save(path.replace('.png', '_zoom.png'))
        await shot('menu', True)
        await pg.evaluate("runStart();RUN.noToken=true"); await pg.wait_for_timeout(800)
        await pg.evaluate("runGo()")
        for _ in range(300):
            if await pg.evaluate("RUN.phase==='run'&&RUN.seg&&RUN.seg.t>1.0"): break
            await pg.wait_for_timeout(100)
        await shot('run1'); await pg.wait_for_timeout(130); await shot('run2')
        await pg.keyboard.press('ArrowUp'); await pg.wait_for_timeout(200); await shot('jump1')
        await pg.wait_for_timeout(180); await shot('jump2')
        await pg.wait_for_timeout(900); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(260); await shot('slide')
        await pg.wait_for_timeout(1000); await pg.evaluate("RUN.lane=1;RUN.paused=true;RUN.inv=1.25;RUN.t=1.16"); await pg.wait_for_timeout(600); await shot('hit')
        print(tag, vp, 'errors', errs); await b.close()
asyncio.run(main())
