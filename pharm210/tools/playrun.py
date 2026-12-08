"""Code Run v6 regression. Tests BOTH renderers:
 - 3D (Three.js 0.170.0 via dynamic import; CDN routed to a locally unpacked three.module.js), and
 - the 2.5D canvas fallback (WebGL stubbed out so the import never fires).
Plays every phase (read, keyboard/tap/swipe/click lanes, correct + wrong feedback, combo, boss, pause on hidden tab,
obstacle = -50 pts not a heart, end-run summary, Review these) at 1512x860 light and 390x844 dark, plus reduced-motion
and calm. Saves screenshots to shots/run3d_*.png and short clips to shots/run3d_<n>.webm/.mp4.
Fails (exit 1) on any page error, console error, horizontal overflow, overlay outside the stage, stuck state, small lane text,
or a broken heart/score rule. Run from repo root. Needs three@0.170.0 unpacked at THREE_LOCAL (npm pack three@0.170.0)."""
import asyncio, sys, os, glob, subprocess, threading, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.async_api import async_playwright

THREE_LOCAL = '/tmp/threepack/package/build/three.module.js'
THREE_ROOT = '/tmp/threepack/package'
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
os.makedirs('shots', exist_ok=True)
os.makedirs('shots/_vid', exist_ok=True)

ANS = """()=>{const r=document.querySelector('#runqq .q');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,2).forEach(x=>x.click())}"""
GEOM = """()=>{const st=document.querySelector('#runstage').getBoundingClientRect();const bad=[];
 for(const s of ['.run-rcard','#runlanes','#runflash','.run-card','.run-qcard','.run-hud']){const e=document.querySelector(s);if(!e||e.closest('[hidden]')||e.hidden)continue;
  const r=e.getBoundingClientRect();if(r.width===0)continue;if(r.left<st.left-1||r.right>st.right+1||r.top<st.top-1||r.bottom>st.bottom+1)bad.push(s+' outside stage');}
 const cvb=document.querySelector('#runcv').getBoundingClientRect();for(const s of ['#runlanes','#runflash']){const e=document.querySelector(s);if(e&&!e.hidden&&e.getBoundingClientRect().top<cvb.bottom-2)bad.push(s+' covers the playfield')}
 document.querySelectorAll('#runlanes:not([hidden]) .rl').forEach(b=>{if(b.scrollHeight>b.clientHeight+2)bad.push('answer card text clipped')});
 document.querySelectorAll('#runlanes:not([hidden]) .rl').forEach(b=>{if(parseFloat(getComputedStyle(b).fontSize)<12)bad.push('lane text <12px')});
 if(document.documentElement.scrollWidth>innerWidth)bad.push('horizontal overflow');return bad}"""
FAILS = []

# Serve the repo over http://127.0.0.1 instead of file://. Under file://, this headless Chrome intermittently gave a page a
# stale or disconnected localStorage view across reloads/new pages (import-then-reload lost the set ~1 run in 3; a reload
# could show only the keys from the first load while another page saw them all). Same steps over http: 0 of 8 failed.
class _Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        if self.path.split('?')[0] == '/favicon.ico':   # browser auto-request (no icon under file://); a 404 is a console error
            self.send_response(204); self.end_headers(); return
        super().do_GET()
_SRV = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(_Quiet, directory=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
threading.Thread(target=_SRV.serve_forever, daemon=True).start()
BASE = f'http://127.0.0.1:{_SRV.server_address[1]}'
THREE_DATA = open(THREE_LOCAL).read()

def check(cond, msg):
    if not cond:
        FAILS.append(msg); print('FAIL', msg)

async def guarded(flow, n):
    try:
        await flow()
    except Exception as e:
        check(False, f'{n} flow aborted: {str(e).splitlines()[0][:200]}')

async def probe_storage(pg, expr, tries=5):
    """Evaluate expr in fresh second pages of the same context (the server's /tools/ listing: same origin) until truthy."""
    v = None
    for _ in range(tries):
        pr = await pg.context.new_page()
        try:
            await pr.goto(BASE + '/tools/', wait_until='domcontentloaded')
            v = await pr.evaluate(expr)
        finally:
            await pr.close()
        if v: break
        await pg.wait_for_timeout(300)
    return v

async def reload_until(pg, n, expr, store_expr, tries=4):
    """Harness guard, not an app check (backup; seen only under file://, which this script no longer uses). A reloaded
    document sometimes came up with a STALE localStorage view: e.g. after goto -> reload -> import -> reload, the page
    still listed only the keys from the very first load for 10+ s, while a second page of the same context (the browser-side
    store) had every key and a second reload saw them all. So: reload; if the page does not see the value but the
    browser-side store does, reload again. If the store itself lacks the value, the app did not persist it and we stop."""
    for i in range(tries):
        await pg.reload(wait_until='load')
        await pg.wait_for_function("typeof runImpLoad==='function'&&!!document.querySelector('#runstage')", timeout=30000)
        await pg.wait_for_timeout(600)
        if await pg.evaluate(expr): return True
        if not await probe_storage(pg, store_expr, 2): return False
        print(f'{n}: reloaded page shows a stale localStorage view (attempt {i + 1}); reloading again')
    return False

async def route_cdn(pg):
    async def three(r):
        rel = r.request.url.split('three@0.170.0/', 1)[1].split('?')[0]
        fp = os.path.join(THREE_ROOT, rel)
        if not os.path.isfile(fp):
            await r.fulfill(status=404, body='')
            return
        await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
    async def font(r): await r.fulfill(status=200, body='', headers={'content-type': 'text/css'})
    await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
    await pg.route('**/fonts.googleapis.com/**', font)

async def geom(pg, tag):
    for bmsg in await pg.evaluate(GEOM):
        check(False, f'{tag}: {bmsg}')

async def wait3d(pg, ms=8000):
    for _ in range(ms // 100):
        if await pg.evaluate("typeof run3dOn==='function'&&run3dOn()"): return True
        await pg.wait_for_timeout(100)
    return False

async def wait_phase(pg, ph, ms=12000):
    for _ in range(ms // 50):
        if await pg.evaluate(f"RUN&&(RUN.phase==='{ph}'||RUN.over)"): return True
        await pg.wait_for_timeout(50)
    return False

async def to_read(pg, ms=12000):
    """wait for the next gate, skipping the running segment between questions (covered by tools/play_run_pacing.py)"""
    for _ in range(ms // 50):
        ph = await pg.evaluate("RUN.over?'over':RUN.phase")
        if ph == 'run': await pg.evaluate("runSegSkip()")
        if ph in ('read', 'over'): return True
        await pg.wait_for_timeout(50)
    return False

async def run_gate(pg, how, right, tag=None, shots=None):
    gn0 = await pg.evaluate("RUN.gN")
    ok = await pg.evaluate("RUN.gate.ok"); tgt = ok if right else (ok + 1) % 3
    if how == 'key':
        cur = await pg.evaluate("RUN.lane")
        while cur != tgt:
            await pg.keyboard.press('ArrowRight' if tgt > cur else 'ArrowLeft'); cur = await pg.evaluate("RUN.lane")
        await pg.keyboard.press('Space')
    elif how == 'letter':
        await pg.keyboard.press('abc'[tgt])
    else:
        await pg.click('.run-rgo .btn'); check(await pg.evaluate("RUN.phase==='approach'"), f'{tag} Go did not start approach')
        box = await pg.locator('#runcv').bounding_box(); cx = box['x'] + box['width'] / 2; cy = box['y'] + box['height'] * .7
        d = tgt - 1
        if d:
            if how == 'tap':
                x = box['x'] + box['width'] * (.15 if d < 0 else .85)
                await pg.touchscreen.tap(x, cy)
            else:
                await pg.mouse.move(cx, cy); await pg.mouse.down(); await pg.mouse.move(cx + 80 * d, cy, steps=4); await pg.mouse.up()
    await pg.wait_for_timeout(120)
    check(await pg.evaluate(f"RUN.phase==='approach'&&RUN.lane==={tgt}"), f'{tag} {how}: lane not set to {tgt}')
    shot = False
    for _ in range(1200):   # swiftshader renders at ~4-8 fps headless; dt is clamped, so game time runs slow here
        if shots and not shot and await pg.evaluate("RUN.phase==='approach'&&RUN.gate.z<12"):
            await geom(pg, f'{tag} approach'); await pg.locator('#runstage').screenshot(path=shots[0]); shot = True
        if await pg.evaluate("RUN.phase!=='approach'"): break
        await pg.wait_for_timeout(40)
    st = await pg.evaluate("[RUN.phase,RUN.paused,RUN.gate&&RUN.gate.z,document.hidden]")
    check(await pg.evaluate(f"RUN.gN>{gn0}||RUN.over"), f'{tag} gate never resolved {st}')
    await pg.wait_for_timeout(260)
    await geom(pg, f'{tag} feedback')
    if shots and len(shots) > 1:
        await pg.locator('#runstage').screenshot(path=shots[1])
    if not right:
        check(await pg.evaluate("RUN.wait===true"), f'{tag} wrong answer did not wait for Continue')
        await pg.keyboard.press('Enter')
    for _ in range(600):   # skip the running segment (covered by tools/play_run_pacing.py) and wait for the next gate or boss
        ph = await pg.evaluate("RUN.over?'over':RUN.phase")
        if ph == 'run': await pg.evaluate("runSegSkip()")
        elif ph not in ('result',): break
        await pg.wait_for_timeout(50)

async def boss(pg, tag, shot=None):
    check(await pg.evaluate("RUN.phase==='boss'"), f'{tag} expected boss')
    await pg.evaluate("document.querySelector('#runq').scrollTop=0")
    if shot:
        await pg.locator('#runstage').screenshot(path=shot)
    await geom(pg, f'{tag} boss')
    await pg.evaluate(ANS); await pg.click('#runqq .sub'); await pg.wait_for_timeout(100)
    await pg.click('#runqq .run-qnext .btn'); await pg.wait_for_timeout(200)

async def full_flow(pg, n, touch):
    """Comprehensive flow in the 3D renderer (CDN routed)."""
    await pg.goto(BASE + '/dist/index.html#run')
    await pg.evaluate("store.set('runtheme','hall');store.set('runspeed','normal');store.set('runskin','teal');store.set('runparty',false);route()")
    check(await wait3d(pg), f'{n} 3D renderer never became ready')
    check(await pg.evaluate("!!document.querySelector('#runcv3d')"), f'{n} 3D canvas missing')
    await pg.wait_for_timeout(300)
    await pg.locator('#runstage').scroll_into_view_if_needed()
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_setup_{n}.png'); await geom(pg, f'{n} setup')
    await pg.click('#runstartbtn'); await pg.wait_for_timeout(400)
    check(await pg.evaluate("RUN.hearts===5"), f'{n} did not start with 5 hearts')
    check(await pg.evaluate("RUN.phase==='read'&&!document.querySelector('#runread').hidden"), f'{n} read card missing')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_read_{n}.png'); await geom(pg, f'{n} read')
    await pg.evaluate("RUN.sp=RUN_SPEEDS.chill;RUN.noToken=true")  # no obstacles -> deterministic lane checks
    await run_gate(pg, 'key', True, f'{n} g1', [f'shots/run3d_approach_{n}.png', f'shots/run3d_fb_ok_{n}.png'])
    await run_gate(pg, 'letter', False, f'{n} g2', None)
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_fb_bad_{n}.png')
    await run_gate(pg, 'tap' if touch else 'swipe', True, f'{n} g3')
    await run_gate(pg, 'swipe', False, f'{n} g4')
    await run_gate(pg, 'click', True, f'{n} g5')
    check(await pg.evaluate("RUN.gN===5&&RUN.gOK===3&&RUN.hearts===3"), f'{n} counts after 5 gates ' + str(await pg.evaluate("[RUN.gN,RUN.gOK,RUN.hearts]")))
    # combo: three rights in a row builds the gauge
    for i in range(3):
        if await pg.evaluate("RUN.phase==='boss'"):
            await pg.evaluate("RUN.hearts=4;runHud()"); await boss(pg, f'{n} b', f'shots/run3d_boss_{n}.png'); continue
        await run_gate(pg, 'click', True, f'{n} combo{i}')
    check(await pg.evaluate("RUN.streak>=2"), f'{n} combo streak did not build')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_combo_{n}.png')
    check(await pg.evaluate("!document.querySelector('#runcombo').hidden"), f'{n} combo gauge not shown')
    # pause when tab hidden, resume with P
    await pg.evaluate("Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))")
    check(await pg.evaluate("RUN.paused&&!document.querySelector('#runpause').hidden"), f'{n} did not pause on hidden tab')
    await pg.evaluate("delete document.hidden"); await pg.keyboard.press('p')
    check(await pg.evaluate("!RUN.paused&&document.querySelector('#runpause').hidden"), f'{n} P did not resume')
    # obstacle in Normal: -50 points, streak reset, NO heart loss, at speed
    await pg.evaluate("RUN.sp=RUN_SPEEDS.normal;RUN.streak=5")
    hb = await pg.evaluate("RUN.hearts"); sc0 = await pg.evaluate("RUN.score")
    await pg.click('.run-rgo .btn'); await pg.evaluate("RUN.objs.push({k:'low',lane:RUN.lane,z:1.5})"); await pg.wait_for_timeout(220)
    check(await pg.evaluate(f"RUN.hearts==={hb}"), f'{n} obstacle cost a heart (must not)')
    check(await pg.evaluate("RUN.streak===0"), f'{n} obstacle did not reset streak')
    check(await pg.evaluate(f"RUN.score<={sc0}"), f'{n} obstacle did not deduct points')
    await wait_phase(pg, 'result'); await pg.wait_for_timeout(200)
    if await pg.evaluate("RUN.wait"): await pg.keyboard.press('Enter')
    await to_read(pg, 40000)
    # ? token: collecting it pauses for a full question; no heart at stake; run resumes
    await pg.evaluate("RUN.sp=RUN_SPEEDS.chill")
    hb = await pg.evaluate("RUN.hearts")
    await pg.click('.run-rgo .btn'); await pg.evaluate("RUN.objs.push({k:'q',lane:RUN.lane,z:1.5})")
    check(await wait_phase(pg, 'token'), f'{n} token did not open a question')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_token_{n}.png'); await geom(pg, f'{n} token')
    await pg.evaluate(ANS); await pg.click('#runqq .sub'); await pg.click('#runqq .run-qnext .btn')
    check(await pg.evaluate(f"RUN.phase==='approach'&&RUN.hearts==={hb}&&RUN.tN===1"), f'{n} token resume/heart rule')
    await wait_phase(pg, 'result'); await pg.wait_for_timeout(200)
    if await pg.evaluate("RUN.wait"): await pg.keyboard.press('Enter')
    await to_read(pg)
    # whole-lab bank: chapter filter respected, no repeats until exhausted
    check(await pg.evaluate("(()=>{const f=filter;filter='51';store.set('runseen',{});const g=runPool(),s=new Set();let ok=g.length>0&&g.every(x=>x[3]==='51');for(let i=0;i<g.length;i++)s.add(runTake('g')[6].id);ok=ok&&s.size===g.length&&!!runTake('g');filter=f;return ok})()"), f'{n} bank filter/no-repeat')
    # end run via pause menu -> summary
    await pg.keyboard.press('Escape'); await pg.click('#runpause >> text=End run'); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN.over&&!document.querySelector('#runover').hidden"), f'{n} summary not shown')
    nm = await pg.evaluate("document.querySelectorAll('.run-miss li').length")
    check(nm >= 2, f'{n} summary lists {nm} misses (expected >=2)')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_summary_{n}.png'); await geom(pg, f'{n} summary')
    # Review these: replay only the misses, no hearts lost (starts at 5)
    await pg.click('text=Retry missed'); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN.review&&RUN.qTotal==" + str(nm)), f'{n} review queue size')
    for i in range(nm + 2):
        if await pg.evaluate("RUN.over"): break
        if await pg.evaluate("RUN.phase==='boss'"):
            await boss(pg, f'{n} review'); continue
        await run_gate(pg, 'click', i % 2 == 0, f'{n} review{i}')
    await wait_phase(pg, 'zz', 3000)
    check(await pg.evaluate("RUN.over&&RUN.hearts===5"), f'{n} review changed hearts (should stay 5)')
    if n == 'phone':
        await pg.screenshot(path='shots/run3d_phone_full.png')
    # party mode in another world, obstacles on
    await pg.evaluate("store.set('runparty',true);store.set('runtheme','body');store.set('runspeed','fast');route()"); await pg.wait_for_timeout(300)
    await pg.click('#runstartbtn'); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN.party===true"), f'{n} party mode not active')
    await pg.evaluate("RUN.noToken=true")
    for g in range(6):
        if await pg.evaluate("RUN.over"): break
        if await pg.evaluate("RUN.phase==='boss'"): await boss(pg, f'{n} party'); continue
        await run_gate(pg, 'key', True, f'{n} party{g}', [f'shots/run3d_party_{n}.png'] if g == 1 else None)
    # leave route mid-run: loop stops cleanly
    await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(600)
    check(await pg.evaluate("!RUN||RUN.over"), f'{n} run kept going after leaving the route')

async def fallback_flow(pg, n, touch):
    """WebGL stubbed out -> 3D import never fires -> 2.5D canvas fallback must carry the game."""
    await pg.goto(BASE + '/dist/index.html#run')
    await pg.evaluate("store.set('runtheme','hall');store.set('runspeed','chill');route()"); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN3D_state==='failed'&&!run3dOn()"), f'{n} fallback: 3D should be unavailable')
    check(await pg.evaluate("!document.querySelector('#runcv3d')"), f'{n} fallback: 3D canvas should not exist')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_fallback_{n}.png'); await geom(pg, f'{n} fallback setup')
    await pg.click('#runstartbtn'); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN.hearts===5"), f'{n} fallback not 5 hearts')
    await pg.evaluate("RUN.noToken=true")
    await run_gate(pg, 'key', True, f'{n} fb g1')
    await run_gate(pg, 'letter', False, f'{n} fb g2')
    check(await pg.evaluate("RUN.hearts===4"), f'{n} fallback heart rule')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_fallback_play_{n}.png'); await geom(pg, f'{n} fallback play')
    await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(300)

STUB_WEBGL = """const _gc=HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext=function(t,...a){if(typeof t==='string'&&t.indexOf('webgl')>=0)return null;return _gc.call(this,t,...a)};"""

async def extras_flow(pg, n):
    """Coin trails, question import (all formats, validation, escaping, removal) and phone Start placement."""
    await pg.goto(BASE + '/dist/index.html#run')
    await pg.evaluate("localStorage.removeItem('n210e4:runimport');store.set('runsrc','both');store.set('runtheme','hall');store.set('runspeed','chill');store.set('runimpopen',false);route()")
    await pg.wait_for_timeout(600)
    if n == 'phone':
        r = await pg.locator('#rungotop').bounding_box()
        nav = await pg.evaluate("(()=>{const n=document.querySelector('nav.bottom');return n&&n.offsetParent!==undefined?n.getBoundingClientRect().top:innerHeight})()")
        check(bool(r) and r['y'] + r['height'] <= min(nav, 844), f'{n} Start run below the fold {r} nav {nav}')
        await pg.screenshot(path=f'shots/run3d_fold_{n}.png')
    if n == 'phone':
        await pg.click('#rungotop'); await pg.wait_for_timeout(500)
        top = await pg.evaluate("document.querySelector('#runstage').getBoundingClientRect().top")
        check(-1 <= top <= 140, f'{n} Start did not bring the stage into view (top {top})')
        await pg.evaluate("RUN.over=true;route();window.scrollTo({top:0,behavior:'instant'})")
    builtin = await pg.evaluate("[QB.length,RF.length,XQ.length]")
    # coins
    await pg.evaluate("runStart();RUN.noToken=true")
    await pg.evaluate("runGo()"); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN.coins.length>0&&RUN.coins.every(c=>c.z<RUN.gate.z-4)"), f'{n} no coin trail, or coins reach the gate')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_coins_{n}.png'); await geom(pg, f'{n} coins')
    before = await pg.evaluate("(()=>{RUN.noCoins=true;RUN.coins=[{lane:RUN.lane,z:1.6}];return [RUN.score,RUN.hearts,RUN.streak,RUN.coinN]})()")
    await pg.wait_for_function("RUN.coinN>0", timeout=15000)
    after = await pg.evaluate("[RUN.score,RUN.hearts,RUN.streak,RUN.coinN]")
    check(after == [before[0] + 10, before[1], before[2], before[3] + 1], f'{n} coin rule {before} {after}')
    await pg.evaluate("RUN.over=true;route()")
    # import: formats + validation
    res = await pg.evaluate('''(()=>{const J=JSON.stringify([{question:"J q?",answer:"yes",wrong:["no","maybe"]},{question:"J2",options:["a1","b1","c1"],answer:"B",chapter:51},{question:"bad",answer:"x",wrong:["y"]}]);
      const C='question,answer,wrong1,wrong2,chapter,rationale\\n"Comma, quoted ""q""?",one,two,three,50,because';
      const T='1. Text q?\\nA) right *\\nB) w1\\nC) w2\\nWhy: r\\n\\n2) Second?\\nA. x\\nB. y\\nC. z\\nAnswer: C';
      const P='pipe q | right | w1 | w2';
      return [J,C,T,P,'{oops','hello'].map(x=>{const r=runImpParse(x);return [r.items.length,r.errors.length,r.items.map(i=>i.a+'|'+i.ch)]})})()''')
    check(res[0][:2] == [2, 1] and res[0][2] == ['yes|my', 'b1|51'], f'{n} JSON import {res[0]}')
    check(res[1][:2] == [1, 0] and res[1][2] == ['one|50'], f'{n} CSV import {res[1]}')
    check(res[2][:2] == [2, 0] and res[2][2] == ['right|my', 'z|my'], f'{n} TXT import {res[2]}')
    check(res[3][:2] == [1, 0], f'{n} pipe import {res[3]}')
    check(res[4][0] == 0 and res[4][1] > 0 and res[5][0] == 0 and res[5][1] > 0, f'{n} bad input accepted {res[4:]}')
    # pasted hostile text through the UI, then play it
    await pg.click('.run-imp summary')
    evil = '<img src=x onerror="window.__xss=1">?'
    await pg.fill('#runimpname', '<b onclick=x>set</b>')
    await pg.fill('#runimptext', evil + '\nA) <script>window.__xss=1</script> *\nB) "><svg onload=window.__xss=1>\nC) plain\nWhy: <i>why</i>')
    await pg.click('#runimpbtn'); await pg.wait_for_timeout(300)
    check('Imported 1' in await pg.inner_text('#runimpmsg'), f'{n} import message')
    await pg.locator('.run-imp').screenshot(path=f'shots/run3d_import_{n}.png')
    check(await pg.evaluate("document.documentElement.scrollWidth<=innerWidth"), f'{n} import panel overflow')
    # the app saved synchronously; confirm another page of this context sees it (browser-side store) before reloading
    saved = await pg.evaluate("(localStorage.getItem('n210e4:runimport')||'').length")
    check(saved > 0, f'{n} import not written to storage before reload')
    seen = await probe_storage(pg, "(localStorage.getItem('n210e4:runimport')||'').length")
    check(seen == saved, f'{n} import never reached browser storage ({seen} of {saved} chars)')
    await reload_until(pg, n, "runImpLoad().sets.length===1", "!!localStorage.getItem('n210e4:runimport')")
    got = await pg.evaluate("[runImpLoad().sets.length,(localStorage.getItem('n210e4:runimport')||'').length,location.href,document.title]")
    check(got[0] == 1, f'{n} import not persisted {got} (saved {saved} chars)')
    await pg.evaluate("store.set('runsrc','mine');route();runStart()"); await pg.wait_for_timeout(300)
    check(await pg.evaluate("RUN.gate.it[6].imp===true"), f'{n} imported item not drawn')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_import_read_{n}.png')
    await pg.evaluate("RUN.lane=(RUN.gate.ok+1)%3;runGo();RUN.gate.z=1.4"); await pg.wait_for_function("RUN.phase==='result'", timeout=15000)
    await pg.evaluate("runEnd()"); await pg.wait_for_timeout(300)
    check(await pg.evaluate("!window.__xss&&!document.querySelector('#runstage img, #runstage script, #runstage .run-card svg')"), f'{n} imported markup executed or rendered')
    check(evil in await pg.inner_text('#runover'), f'{n} imported text not shown literally')
    await pg.evaluate("RUN.over=true;route()")
    if await pg.locator('.run-impsets button').count():
        await pg.click('.run-impsets button'); await pg.wait_for_timeout(300)
    else:
        check(False, f'{n} no imported set to remove')
    check(await pg.evaluate("runImpLoad().sets.length===0&&runSrc()==='both'"), f'{n} remove set')
    check(await pg.evaluate("[QB.length,RF.length,XQ.length]") == builtin, f'{n} built-in pools changed')
    await pg.evaluate("localStorage.setItem('n210e4:runimport','{broken');route()")
    check(await pg.evaluate("runImpLoad().sets.length===0&&runPool().length>0"), f'{n} corrupt storage not tolerated')
    await pg.evaluate("localStorage.removeItem('n210e4:runimport')")

async def power_flow(pg, n):
    """Hint Beacon, Extra Shield, volume and fullscreen."""
    await pg.goto(BASE + '/dist/index.html#run')
    await pg.evaluate("store.set('runtheme','hall');store.set('runspeed','chill');store.set('runvol',1);route()"); await pg.wait_for_timeout(500)
    await pg.evaluate("runStart();RUN.noToken=true;RUN.noCoins=true")
    # collect both pickups by running through them
    for k in ['hint', 'shield']:
        await pg.evaluate(f"if(RUN.phase==='read')runGo();RUN.gate.z=34;RUN.objs.push({{k:'{k}',lane:RUN.lane,z:1.6}})")
        await pg.wait_for_function("RUN.hints+RUN.shield>=" + ('1' if k == 'hint' else '2'), timeout=15000)
    check(await pg.evaluate("RUN.hints===1&&RUN.shield===1&&RUN.hearts===5"), f'{n} pickups')
    await pg.evaluate("runUseHint()")
    check(await pg.evaluate("RUN.gate.out!=null&&RUN.gate.out!==RUN.gate.ok&&RUN.hints===0&&document.querySelectorAll('#runlanes .rl.out').length===1"), f'{n} hint must rule out exactly one wrong answer')
    await pg.locator('#runstage').screenshot(path=f'shots/run3d_power_{n}.png'); await geom(pg, f'{n} power')
    await pg.evaluate("RUN.lane=(RUN.gate.ok+1)%3;RUN.gate.z=1.4"); await pg.wait_for_function("RUN.phase==='result'", timeout=15000)
    check(await pg.evaluate("RUN.hearts===5&&RUN.shield===0&&RUN.missRF.length===1&&RUN.streak===0"), f'{n} shield rule')
    await pg.evaluate("runContinue()"); await pg.wait_for_function("RUN.phase==='run'", timeout=60000); await pg.evaluate("runSegSkip()"); await pg.wait_for_function("RUN.phase==='read'", timeout=60000)
    await pg.evaluate("RUN.lane=(RUN.gate.ok+1)%3;runGo();RUN.gate.z=1.4"); await pg.wait_for_function("RUN.phase==='result'", timeout=15000)
    check(await pg.evaluate("RUN.hearts===4"), f'{n} unshielded wrong answer must cost a heart')
    await pg.evaluate("runContinue();runPause(true)")
    await pg.fill('#runvol2', '30')
    check(await pg.evaluate("Math.abs(runAudio.volume-.3)<.001&&store.get('runvol')===0.3"), f'{n} volume')
    await pg.evaluate("runPause(false)")
    await pg.click('#runfs'); await pg.wait_for_timeout(500)
    check(await pg.evaluate("runIsFull()&&document.querySelector('#runstage').clientHeight>=innerHeight-2"), f'{n} fullscreen')
    await geom(pg, f'{n} fullscreen')
    await pg.click('#runfs'); await pg.wait_for_timeout(500)
    check(await pg.evaluate("!runIsFull()"), f'{n} leave fullscreen')
    # fallback path when the Fullscreen API is refused
    await pg.evaluate("document.querySelector('#runstage').requestFullscreen=()=>Promise.reject(new Error('no'));runFull()"); await pg.wait_for_timeout(300)
    check(await pg.evaluate("document.querySelector('#runstage').classList.contains('run-max')"), f'{n} fullscreen fallback')
    await pg.screenshot(path=f'shots/run3d_max_{n}.png')
    await pg.evaluate("runFull();RUN.over=true;store.set('runvol',1);route()")

async def look_flow(pg, n):
    """Every character choice builds and renders in 3D without errors."""
    await pg.goto(BASE + '/dist/index.html#run')
    await pg.evaluate("store.set('runtheme','hall');route()"); check(await wait3d(pg), f'{n} look: 3D not ready')
    for i, (tone, hair, build) in enumerate([('deep', 'bun', 'broad'), ('tan', 'short', 'slim'), ('light', 'pony', 'std')]):
        await pg.evaluate(f"store.set('runlook',{{tone:'{tone}',hair:'{hair}',build:'{build}'}});route()"); await pg.wait_for_timeout(1500)
        check(await pg.evaluate(f"runLook().tone==='{tone}'&&runLook().hair==='{hair}'"), f'{n} look not applied')
        await pg.locator('#runstage').scroll_into_view_if_needed()
        await pg.locator('#runstage').screenshot(path=f'shots/run3d_look{i}_{n}.png')
        await pg.evaluate("runStart();RUN.noToken=true;runGo();RUN.step=2.2;RUN.gate.z=20"); await pg.wait_for_timeout(700)
        await pg.locator('#runstage').screenshot(path=f'shots/run3d_look{i}run_{n}.png')
        await pg.evaluate("RUN.over=true;route()")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=GL)
        for w, h, sch, n, touch in [(1512, 860, 'light', 'desk', False), (390, 844, 'dark', 'phone', True)]:
            # ---- 3D pass (records a clip)
            ctx = await b.new_context(viewport={'width': w, 'height': h}, color_scheme=sch, has_touch=touch, is_mobile=touch,
                                      record_video_dir='shots/_vid', record_video_size={'width': w, 'height': h})
            pg = await ctx.new_page(); errs = []; cerr = []
            await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false');window.RUN3D_HQ=1")
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' and 'ERR_TUNNEL_CONNECTION_FAILED' not in m.text else None)
            await route_cdn(pg)
            # each flow starts from a fresh goto; a timeout in one is recorded and the rest still run
            for flow in (lambda: full_flow(pg, n, touch), lambda: extras_flow(pg, n), lambda: power_flow(pg, n), lambda: look_flow(pg, n)):
                await guarded(flow, n)
            print(n, '3D pageerrors', errs); check(not errs, f'{n} 3D page errors {errs}')
            print(n, '3D console errors', cerr); check(not cerr, f'{n} 3D console errors {cerr}')
            vid = pg.video
            await ctx.close()
            if vid:
                src = await vid.path()
                dst = f'shots/run3d_{n}.webm'
                try:
                    if os.path.exists(dst): os.remove(dst)
                    os.replace(src, dst)
                    subprocess.run(['ffmpeg', '-y', '-i', dst, '-t', '12', '-vf', 'scale=iw/2:-2', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', f'shots/run3d_{n}.mp4'],
                                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                except Exception as e:
                    print('video save failed', e)
            # ---- fallback pass (WebGL stubbed)
            ctx = await b.new_context(viewport={'width': w, 'height': h}, color_scheme=sch, has_touch=touch, is_mobile=touch)
            pg = await ctx.new_page(); errs = []; cerr = []
            await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false')")
            await pg.add_init_script(STUB_WEBGL)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' and 'ERR_TUNNEL_CONNECTION_FAILED' not in m.text else None)
            await fallback_flow(pg, n, touch)
            print(n, 'fallback pageerrors', errs); check(not errs, f'{n} fallback page errors {errs}')
            print(n, 'fallback console errors', cerr); check(not cerr, f'{n} fallback console errors {cerr}')
            await ctx.close()
        # ---- reduced motion + calm: still playable, no particles/shake (3D routed)
        for mode in ['reduce', 'calm']:
            ctx = await b.new_context(viewport={'width': 1512, 'height': 860}, reduced_motion='reduce' if mode == 'reduce' else 'no-preference')
            pg = await ctx.new_page(); errs = []; cerr = []
            await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false')")
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' and 'ERR_TUNNEL_CONNECTION_FAILED' not in m.text else None)
            await route_cdn(pg)
            await pg.goto(BASE + '/dist/index.html#run')
            if mode == 'calm':
                await pg.evaluate("document.documentElement.classList.add('calm')")
            await pg.evaluate("store.set('runtheme','hall');store.set('runspeed','chill');store.set('runparty',true);route()"); await pg.wait_for_timeout(400)
            await pg.click('#runstartbtn'); await pg.wait_for_timeout(200)
            check(await pg.evaluate("runRM()"), f'{mode}: runRM false')
            await pg.evaluate("RUN.noToken=true")
            check(await pg.evaluate("RUN.party===false"), f'{mode}: party not damped under reduced motion')
            await run_gate(pg, 'key', True, mode); await run_gate(pg, 'letter', False, mode, [f'shots/run3d_{mode}.png', f'shots/run3d_fb_{mode}.png'])
            check(await pg.evaluate("RFX.parts.length===0&&RUN.shake===0"), f'{mode}: particles/shake present')
            check(not errs, f'{mode} page errors {errs}'); check(not cerr, f'{mode} console errors {cerr}'); print(mode, 'ok', errs, cerr)
            await ctx.close()
        await b.close()
    for f in glob.glob('shots/_vid/*'):
        try: os.remove(f)
        except Exception: pass
    print('FAILS', len(FAILS))
    for f in FAILS:
        print(' -', f)
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
