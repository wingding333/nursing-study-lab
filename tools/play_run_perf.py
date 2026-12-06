#!/usr/bin/env python3
"""Code Run performance profile (headless Chromium over http://127.0.0.1, software GL).
Usage: python3 tools/play_run_perf.py HTML_FILE LABEL [SECONDS] [CONFIG ...]   (HTML_FILE is served from its own directory)
CONFIG = <desk|phone>-<hall|body|city>-<3d|2d>; default: all desk themes in 3d + 2d hall, phone hall 3d + 2d hall.
Needs three@0.170.0 unpacked at /tmp/threepack (cd /tmp && npm pack three@0.170.0 && mkdir -p threepack && tar xzf three-0.170.0.tgz -C threepack).
A bot plays correct answers (boss/token popups skipped) for SECONDS wall seconds. Reports per config:
 fps (display rAF cadence), p50/p95/max frame ms, JS ms per game frame (runLoop incl. render submit), long tasks (>50 ms),
 JS heap start->end, DOM nodes start->end, and renderer.info geometries/textures/programs start->end where exposed.
NOTE: this machine has no GPU (SwiftShader). Frame-time numbers are CPU-rasterised, so they measure relative GPU cost
(fill rate, shadows, post) and absolute CPU-side JS cost, not real-GPU fps."""
import asyncio, sys, os, json, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright
THREE_ROOT = '/tmp/threepack/package'
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-precise-memory-info']
html, label = sys.argv[1], sys.argv[2]
secs = int(sys.argv[3]) if len(sys.argv) > 3 else 60
cfgs = sys.argv[4:] or ['desk-hall-3d', 'desk-body-3d', 'desk-city-3d', 'desk-hall-2d', 'phone-hall-3d', 'phone-body-3d', 'phone-city-3d', 'phone-hall-2d']
class Q(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path.split('?')[0] == '/favicon.ico': self.send_response(204); self.end_headers(); return
        super().do_GET()
srv = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=os.path.dirname(os.path.abspath(html))))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{srv.server_address[1]}/{os.path.basename(html)}#run'
VIEW = {'desk': dict(viewport={'width': 1512, 'height': 860}, device_scale_factor=2),
        'phone': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=3, is_mobile=True, has_touch=True)}
INIT = """
localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:runtheme',JSON.stringify(%s));localStorage.setItem('n316e4:runspeed',JSON.stringify('normal'));localStorage.setItem('n316e4:runmute','true');localStorage.setItem('n316e4:runq',JSON.stringify('__Q__'));
window.__f=[];window.__lt=[];window.__rt=[];
(function s(){let l=0;function k(t){if(l)window.__f.push(t-l);l=t;requestAnimationFrame(k)}requestAnimationFrame(k)})();
try{new PerformanceObserver(l=>l.getEntries().forEach(e=>window.__lt.push(e.duration))).observe({entryTypes:['longtask']})}catch(e){}
%s
"""
NO3D = "const gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){if(/webgl/.test(t))return null;return gc.call(this,t,...a)};"
BOT = """(()=>{if(window.__bot)return;window.__bot=setInterval(()=>{const R=RUN;if(!R||R.over){window.runStart();return}
 if(R.phase==='read')window.runGo();
 else if(R.phase==='approach'&&R.gate)R.lane=R.gate.ok;
 else if(R.phase==='boss'||R.phase==='token'){const q=document.querySelector('#runq');if(q)q.hidden=true;R.bossDone=true;R.phase='approach';window.runNextGate()}
 else if(R.phase==='run'){if(R.seg&&!R.seg._s){R.seg._s=1;window.__segs=(window.__segs||0)+1}/* running segment: collect coins by lane, dodge obstacles by jump */const o=(R.objs||[]).filter(o=>o.z>0&&o.z<9&&o.lane===Math.round(R.x))[0];if(o&&R.y===0&&R.vy===0&&o.k!=='high')window.runKey&&window.runKey('U')}
 if(R.wait)window.runContinue()},120)})()"""
WRAP = """(()=>{const o=window.runLoop;window.runLoop=function(n){const a=performance.now();const r=o.apply(this,arguments);window.__rt.push(performance.now()-a);return r}})()"""
def pct(a, p): a = sorted(a); return a[min(len(a) - 1, int(len(a) * p))] if a else 0
async def one(p, cfg):
    dev, th, mode = cfg.split('-')
    b = await p.chromium.launch(args=GL)
    ctx = await b.new_context(**VIEW[dev])
    pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    async def three(r):
        fp = os.path.join(THREE_ROOT, r.request.url.split('three@0.170.0/', 1)[1].split('?')[0])
        if os.path.isfile(fp): await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
        else: await r.fulfill(status=404, body='')
    await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
    await pg.add_init_script(INIT.replace('__Q__', os.environ.get('RUNQ', 'auto')) % (json.dumps(th), NO3D if mode == '2d' else ''))
    await pg.goto(URL); await pg.wait_for_timeout(800)
    if mode == '3d':
        for _ in range(100):
            if await pg.evaluate("typeof run3dOn==='function'&&run3dOn()"): break
            await pg.wait_for_timeout(100)
        else: print(cfg, '3D never became ready'); await b.close(); return None
    await pg.evaluate("runStart()"); await pg.evaluate(WRAP); await pg.evaluate(BOT)
    await pg.wait_for_timeout(2500)
    snap = "(()=>{const m=performance.memory||{};const i=(typeof RUN3D!=='undefined'&&RUN3D&&RUN3D.info)?RUN3D.info():null;return{heap:m.usedJSHeapSize||0,dom:document.getElementsByTagName('*').length,geo:i?i.geo:null,tex:i?i.tex:null,prog:i?i.prog:null,calls:i?i.calls:null,tri:i?i.tri:null,q:typeof RQ!=='undefined'?RQ.lv:null,gfps:typeof RQ!=='undefined'?RQ.fps:null,is3d:run3dOn(),segs:window.__segs||0,pr:i?i.pr:null}})()"
    await pg.evaluate("window.__f.length=0;window.__lt.length=0;window.__rt.length=0")
    s0 = await pg.evaluate(snap); heaps = []
    for i in range(secs // 5):
        await pg.wait_for_timeout(5000); heaps.append((await pg.evaluate(snap))['heap'])
    s1 = await pg.evaluate(snap)
    f = await pg.evaluate("window.__f"); lt = await pg.evaluate("window.__lt"); rt = await pg.evaluate("window.__rt")
    st = await pg.evaluate("({gN:RUN.gN,score:RUN.score,phase:RUN.phase,hearts:RUN.hearts,coin:RUN.coinN,dist:Math.round(RUN.dist)})")
    await b.close()
    tot = sum(f) / 1000 if f else 1
    r = dict(cfg=cfg, fps=round(len(f) / tot, 1), p50=round(pct(f, .5), 1), p95=round(pct(f, .95), 1), max=round(max(f or [0]), 1),
             js_ms_avg=round(sum(rt) / max(1, len(rt)), 2), js_ms_p95=round(pct(rt, .95), 2), game_frames=len(rt), longtasks=len(lt), lt_max=round(max(lt or [0]), 0),
             heap_mb=[round(s0['heap'] / 1e6, 1), round(s1['heap'] / 1e6, 1), round(max(heaps) / 1e6, 1)], dom=[s0['dom'], s1['dom']],
             geo=[s0['geo'], s1['geo']], tex=[s0['tex'], s1['tex']], prog=[s0['prog'], s1['prog']], calls=s1['calls'], tri=s1['tri'], quality=s1['q'],gov_fps=s1['gfps'],is3d=s1['is3d'],segs=s1['segs'],pr=s1['pr'], state=st, errs=errs[:2])
    print(json.dumps(r), flush=True); return r
async def main():
    out = []
    async with async_playwright() as p:
        for c in cfgs: out.append(await one(p, c))
    json.dump(out, open(f'/tmp/perf_{label}.json', 'w'))
asyncio.run(main())
