#!/usr/bin/env python3
"""Smoke test: every VIEWS route at 1512x860 light and 390x844 dark.
Fails on pageerror or horizontal overflow. Also checks the podcast topic map
(Listen to this topic -> correct Part). Run from pharm210/: python3 tools/play_smoke.py"""
import http.server, threading, functools, sys
from playwright.sync_api import sync_playwright

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory='dist'))
srv.RequestHandlerClass.log_message = lambda *a: None
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_port}/index.html'
fails = []
EXPECT = {'b1': '01', 'b40': '02', 'b6': '03', 'b12': '04', 'b16': '05', 'b22': '06', 'b27': '07', 'b37': '07', 'b31': '08'}
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox'])
    for w, h, scheme in [(1512, 860, 'light'), (390, 844, 'dark')]:
        ctx = b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme)
        ctx.route('**/fonts.googleapis.com/**', lambda r: r.abort())
        ctx.add_init_script("try{localStorage.setItem('n210e4:intrOn','false')}catch(e){}")
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.goto(URL); pg.wait_for_timeout(1500)
        views = pg.evaluate("Object.keys(VIEWS)")
        for v in views:
            if v in ('run',):  # WebGL route; covered by play_run_* scripts
                continue
            n = len(errs)
            pg.evaluate(f"location.hash='{v}'"); pg.wait_for_timeout(350)
            ov = pg.evaluate("document.documentElement.scrollWidth-window.innerWidth")
            if len(errs) > n: fails.append((w, v, 'pageerror', errs[n:]))
            if ov > 1: fails.append((w, v, 'overflow', ov))
        got = pg.evaluate("Object.fromEntries(%r.map(t=>[t,podFor(t)]))" % list(EXPECT))
        for t, e in EXPECT.items():
            if got.get(t) != e: fails.append((w, 'podFor', t, got.get(t), e))
        pg.evaluate("location.hash='topic-b16'"); pg.wait_for_timeout(400)
        print(w, scheme, 'views', len(views), 'errors', len(errs))
        ctx.close()
    b.close()
print('FAILS', fails)
sys.exit(1 if fails else 0)
