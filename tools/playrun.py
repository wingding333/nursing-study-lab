"""Code Run v4 regression (3D renderer + 2D fallback).
Default: plays every phase (read, keyboard/letter/tap/swipe/click lanes, correct + wrong feedback, boss, pause on hidden tab,
obstacles, end-run summary, Review these) in all three worlds at 1512x860 light and 390x844 dark, plus reduced-motion and calm,
plus the 2D fallback with the CDN blocked. Rules checked: 5 hearts; obstacles never cost a heart (−50 points); wrong gate or
boss answer costs a heart; boss right restores one (max 5). Also checks: one WebGL canvas per view, renderer disposed on
route leave, no overlay outside the stage, no horizontal overflow, lane text >= 12px. Exit 1 on any failure.
`python3 tools/playrun.py shots` → screenshots shots/run3d_*.png (each world: start, read, gate, jump, slide, feedback ok/bad,
boss, summary) at both sizes + 10 s clips shots/run3d_<world>.webm/.mp4.
Three.js is served locally: the CDN URL is routed to /tmp/three/package/build/three.module.min.js (fetched with npm pack)."""
import asyncio, os, subprocess, sys
from playwright.async_api import async_playwright

THREE = os.environ.get('THREE_JS', '/tmp/three/package/build/three.module.min.js')
CDN = '**/cdn.jsdelivr.net/npm/three@0.170.0/**'
ARGS = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
URL = 'file:///home/claude/hub/dist/index.html#run'
SHOTS = '/home/claude/hub/shots'
HEARTS = 5

def ensure_three():
    if os.path.exists(THREE):
        return
    os.makedirs('/tmp/three', exist_ok=True)
    subprocess.run('npm pack three@0.170.0 >/dev/null && tar xzf three-0.170.0.tgz', shell=True, cwd='/tmp/three', check=True)

ANS = """(right)=>{const r=document.querySelector('#runqq .q');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,2).forEach(x=>x.click())}"""
GEOM = """()=>{const st=document.querySelector('#runstage').getBoundingClientRect();const bad=[];
 for(const s of ['.run-rcard','#runlanes','#runflash','.run-card','.run-qcard','.run-hud','#runnote']){const e=document.querySelector(s);if(!e||e.closest('[hidden]')||e.hidden)continue;
  const r=e.getBoundingClientRect();if(r.width===0)continue;if(r.left<st.left-1||r.right>st.right+1||r.top<st.top-1||r.bottom>st.bottom+1)bad.push(s+' outside stage');}
 document.querySelectorAll('#runlanes:not([hidden]) .rl').forEach(b=>{if(parseFloat(getComputedStyle(b).fontSize)<12)bad.push('lane text <12px')});
 if(document.documentElement.scrollWidth>innerWidth)bad.push('horizontal overflow');return bad}"""
FAILS = []

def check(cond, msg):
    if not cond:
        FAILS.append(msg); print('FAIL', msg)

async def geom(pg, tag):
    for b in await pg.evaluate(GEOM):
        check(False, f'{tag}: {b}')

async def wait_phase(pg, ph, ms=15000):
    for _ in range(ms // 50):
        if await pg.evaluate(f"RUN&&(RUN.phase==='{ph}'||RUN.over)"):
            return True
        await pg.wait_for_timeout(50)
    return False

async def new_page(b, w, h, sch='light', touch=False, rm='no-preference', cdn=True, video=None):
    kw = dict(viewport={'width': w, 'height': h}, color_scheme=sch, has_touch=touch, is_mobile=touch, reduced_motion=rm)
    if video:
        kw.update(record_video_dir=video, record_video_size={'width': w, 'height': h})
    ctx = await b.new_context(**kw)
    pg = await ctx.new_page(); errs = []
    await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    if cdn:
        async def serve(r):
            await r.fulfill(path=THREE, headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
        await pg.route(CDN, serve)
    else:
        await pg.route(CDN, lambda r: r.abort())
    return ctx, pg, errs

async def open_world(pg, th, speed='normal', want3d=True):
    await pg.evaluate(f"store.set('runtheme','{th}');store.set('runspeed','{speed}');location.hash!=='#run'?location.hash='run':route()")
    if want3d:
        await pg.wait_for_function("R3&&R3.ok", timeout=20000)
    else:
        await pg.wait_for_function("!document.querySelector('#runnote').hidden", timeout=20000)
    await pg.wait_for_timeout(250)

async def run_gate(pg, how, right, tag=None, shots=None, fast=True):
    """answer one gate; how = 'key' | 'letter' | 'click' | 'tap' | 'swipe'"""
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
        box = await pg.locator('#runstage').bounding_box(); cx = box['x'] + box['width'] / 2; cy = box['y'] + box['height'] * .75
        d = tgt - 1
        if d:
            if how == 'tap':
                await pg.touchscreen.tap(box['x'] + box['width'] * (.12 if d < 0 else .88), cy)
            else:
                await pg.mouse.move(cx, cy); await pg.mouse.down(); await pg.mouse.move(cx + 80 * d, cy, steps=4); await pg.mouse.up()
    await pg.wait_for_timeout(120)
    check(await pg.evaluate(f"RUN.phase==='approach'&&RUN.lane==={tgt}"), f'{tag} {how}: lane not set to {tgt}')
    if fast and not shots:  # software GL is slow; skip most of the run-up
        await pg.evaluate("RUN.gate.z=Math.min(RUN.gate.z,9)")
    shot = False
    for _ in range(600):
        if shots and not shot and await pg.evaluate("RUN.phase==='approach'&&RUN.gate.z<10"):
            await geom(pg, f'{tag} approach'); await pg.locator('#runstage').screenshot(path=shots[0]); shot = True
        if await pg.evaluate("RUN.phase!=='approach'"):
            break
        await pg.wait_for_timeout(40)
    check(await pg.evaluate("RUN.phase==='result'||RUN.over"), f'{tag} gate never resolved ' + str(await pg.evaluate("[RUN.phase,RUN.gate&&RUN.gate.z,RUN.paused,RUN.over]")))
    await pg.wait_for_timeout(350)
    await geom(pg, f'{tag} feedback')
    if shots and len(shots) > 1:
        await pg.locator('#runstage').screenshot(path=shots[1])
    if not right:
        check(await pg.evaluate("RUN.wait===true"), f'{tag} wrong answer did not wait for Continue')
        await pg.keyboard.press('Enter')
    if right:
        await wait_phase(pg, 'read', 6000)
    await pg.wait_for_timeout(150)

async def boss(pg, tag, shot=None):
    check(await pg.evaluate("RUN.phase==='boss'"), f'{tag} expected boss')
    await pg.evaluate("document.querySelector('#runq').scrollTop=0")
    if shot:
        await pg.locator('#runstage').screenshot(path=shot)
    await geom(pg, f'{tag} boss')
    hb, okb, rev = await pg.evaluate("[RUN.hearts,RUN.qOK,RUN.review]")
    await pg.evaluate(ANS); await pg.click('#runqq .sub'); await pg.wait_for_timeout(150)
    h2, ok2 = await pg.evaluate("[RUN.hearts,RUN.qOK]")
    want = hb if rev else (min(HEARTS, hb + 1) if ok2 > okb else hb - 1)
    check(h2 == want, f'{tag} boss hearts {hb}->{h2}, expected {want} (right={ok2>okb})')
    await pg.click('#runqq .run-qnext .btn'); await pg.wait_for_timeout(200)

async def hud_hearts(pg, tag):
    n, lab, h = await pg.evaluate("[document.querySelectorAll('#runhearts i').length,document.querySelector('#runhearts').getAttribute('aria-label'),RUN.hearts]")
    check(n == HEARTS and lab == f'{h} of {HEARTS} hearts', f'{tag} HUD hearts {n} / {lab!r}')

async def flows(b):
    for w, h, sch, n, touch in [x for x in [(1512, 860, 'light', 'desk', False), (390, 844, 'dark', 'phone', True)] if x[3] in os.environ.get('RUN_SIZES', 'desk,phone')]:
        ctx, pg, errs = await new_page(b, w, h, sch, touch)
        await pg.goto(URL)
        await open_world(pg, 'hall')
        await pg.locator('#runstage').scroll_into_view_if_needed()
        txt = await pg.evaluate("document.querySelector('main')?document.querySelector('main').innerText:document.body.innerText")
        check('5 hearts' in txt and '3 hearts' not in txt.lower() and 'three hearts' not in txt.lower(), f'{n} intro copy does not state 5 hearts')
        check(await pg.evaluate("document.querySelectorAll('#run3d').length===1&&document.querySelector('#runcv').classList.contains('r3off')"), f'{n} 3D canvas not active')
        await geom(pg, f'{n} start')
        r3 = await pg.evaluate("window.__r3a=R3,1")
        await pg.click('#runstartbtn'); await pg.wait_for_timeout(300)
        check(await pg.evaluate("RUN.phase==='read'&&!document.querySelector('#runread').hidden"), f'{n} read card missing')
        check(await pg.evaluate("RUN.hearts===5"), f'{n} run does not start with 5 hearts')
        await hud_hearts(pg, f'{n} start'); await geom(pg, f'{n} read')
        await pg.evaluate("RUN.sp=RUN_SPEEDS.chill")
        await run_gate(pg, 'key', True, f'{n} g1')
        await run_gate(pg, 'letter', False, f'{n} g2')
        await hud_hearts(pg, f'{n} after wrong')
        await run_gate(pg, 'tap' if touch else 'swipe', True, f'{n} g3')
        await run_gate(pg, 'swipe', False, f'{n} g4')
        await run_gate(pg, 'click', True, f'{n} g5')
        check(await pg.evaluate("RUN.gN===5&&RUN.gOK===3&&RUN.hearts===3"), f'{n} counts after 5 gates (2 wrong → 3 hearts) ' + str(await pg.evaluate("[RUN.gN,RUN.gOK,RUN.hearts]")))
        await boss(pg, f'{n}')
        check(await pg.evaluate("RUN.phase==='read'"), f'{n} no read card after boss')
        check(await pg.evaluate("R3===window.__r3a"), f'{n} renderer was recreated during the run')
        # pause when tab hidden, resume with P
        await pg.evaluate("Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))")
        check(await pg.evaluate("RUN.paused&&!document.querySelector('#runpause').hidden"), f'{n} did not pause on hidden tab')
        await pg.evaluate("delete document.hidden"); await pg.keyboard.press('p')
        check(await pg.evaluate("!RUN.paused&&document.querySelector('#runpause').hidden"), f'{n} P did not resume')
        # obstacles at every speed: −50 points, streak reset, never a heart
        for sp in ['normal', 'fast']:
            await pg.evaluate(f"RUN.sp=RUN_SPEEDS.{sp};RUN.score=Math.max(RUN.score,200);RUN.streak=4")
            hb, sb = await pg.evaluate("[RUN.hearts,RUN.score]")
            await pg.evaluate("runSel(RUN.gate.ok-RUN.lane)"); await pg.click('.run-rgo .btn'); await pg.evaluate("RUN.inv=0;RUN.y=0;RUN.slide=0;RUN.objs.push({k:'low',lane:RUN.lane,z:1.5})"); await pg.wait_for_timeout(300)
            h2, s2, st = await pg.evaluate("[RUN.hearts,RUN.score,RUN.streak]")
            check(h2 == hb, f'{n} {sp} obstacle cost a heart ({hb}->{h2})')
            check(s2 == sb - 50 and st == 0, f'{n} {sp} obstacle: score {sb}->{s2}, streak {st}')
            await pg.evaluate("RUN.gate.z=Math.min(RUN.gate.z,6)")
            await wait_phase(pg, 'result'); await pg.wait_for_timeout(200)
            if await pg.evaluate("RUN.wait"):
                await pg.keyboard.press('Enter')
            await wait_phase(pg, 'read')
        # jump + slide states render without errors
        await pg.evaluate("runSel(RUN.gate.ok-RUN.lane)"); await pg.click('.run-rgo .btn'); await pg.keyboard.press('ArrowUp'); await pg.wait_for_timeout(200)
        check(await pg.evaluate("RUN.y>0||RUN.vy!==0"), f'{n} jump did not lift')
        await pg.wait_for_timeout(700); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(150)
        check(await pg.evaluate("RUN.slide>0"), f'{n} slide not active')
        await pg.evaluate("RUN.gate.z=Math.min(RUN.gate.z,6)"); await wait_phase(pg, 'result'); await pg.wait_for_timeout(200)
        if await pg.evaluate("RUN.wait"):
            await pg.keyboard.press('Enter')
        await wait_phase(pg, 'read')
        # end run via pause menu → summary
        print(n, 'before end', await pg.evaluate("[RUN.phase,RUN.paused,RUN.wait,RUN.over]"))
        await pg.keyboard.press('Escape'); await pg.click('#runpause >> text=End run'); await pg.wait_for_timeout(300)
        check(await pg.evaluate("RUN.over&&!document.querySelector('#runover').hidden"), f'{n} summary not shown')
        nm = await pg.evaluate("document.querySelectorAll('.run-miss li').length")
        check(nm >= 2, f'{n} summary lists {nm} misses (expected >=2)')
        await geom(pg, f'{n} summary')
        await pg.click('text=Review these'); await pg.wait_for_timeout(300)
        check(await pg.evaluate("RUN.review&&RUN.qTotal==" + str(nm)), f'{n} review queue size')
        for i in range(nm + 2):
            if await pg.evaluate("RUN.over"):
                break
            if await pg.evaluate("RUN.phase==='boss'"):
                await boss(pg, f'{n} review'); continue
            await run_gate(pg, 'click', i % 2 == 0, f'{n} review{i}')
        await wait_phase(pg, 'zz', 3000)
        check(await pg.evaluate("RUN.over&&RUN.hearts===5"), f'{n} review did not end cleanly / lost hearts')
        # other worlds: Fast with obstacles, boss included; out-of-hearts path in the city
        for th in ['body', 'city']:
            await open_world(pg, th, 'fast')
            check(await pg.evaluate("document.querySelectorAll('canvas#run3d').length===1"), f'{n} {th}: not exactly one WebGL canvas')
            await pg.click('#runstartbtn'); await pg.wait_for_timeout(200)
            for g in range(6):
                if await pg.evaluate("RUN.over"):
                    break
                if await pg.evaluate("RUN.phase==='boss'"):
                    await boss(pg, f'{n} {th}'); continue
                await run_gate(pg, 'key', g != 2, f'{n} {th}{g}')
            print(n, th, await pg.evaluate("({g:RUN.gN,ok:RUN.gOK,q:RUN.qN,h:RUN.hearts,phase:RUN.phase,over:RUN.over,r3:R3.stats()})"))
        await pg.evaluate("RUN.hearts=1;runHud()")
        while not await pg.evaluate("RUN.over"):
            if await pg.evaluate("RUN.phase==='boss'"):
                await boss(pg, f'{n} last'); continue
            await run_gate(pg, 'key', False, f'{n} last')
        check(await pg.evaluate("RUN.over&&RUN.hearts===0&&/Out of hearts/.test(document.querySelector('.run-sum').innerText)"), f'{n} out-of-hearts summary')
        # route away: renderer disposed, loop stopped; come back twice: still one canvas
        await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(600)
        check(await pg.evaluate("(!RUN||RUN.over)&&!R3&&!document.querySelector('#run3d')"), f'{n} renderer/run not disposed after leaving the route')
        for _ in range(2):
            await pg.evaluate("location.hash='run'"); await pg.wait_for_function("R3&&R3.ok", timeout=20000)
            await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(300)
        await pg.evaluate("location.hash='run'"); await pg.wait_for_function("R3&&R3.ok", timeout=20000)
        check(await pg.evaluate("document.querySelectorAll('canvas').length<=3&&document.querySelectorAll('#run3d').length===1"), f'{n} canvases accumulate after re-entry')
        print(n, 'errors', errs); check(not errs, f'{n} page errors {errs}')
        await ctx.close()

async def modes(b):
    for mode in ['reduce', 'calm']:
        ctx, pg, errs = await new_page(b, 1512, 860, rm='reduce' if mode == 'reduce' else 'no-preference')
        await pg.goto(URL)
        if mode == 'calm':
            await pg.evaluate("document.documentElement.classList.add('calm')")
        await open_world(pg, 'city', 'chill')
        await pg.click('#runstartbtn'); await pg.wait_for_timeout(200)
        check(await pg.evaluate("runRM()"), f'{mode}: runRM false')
        await run_gate(pg, 'key', True, mode); await run_gate(pg, 'letter', False, mode)
        check(await pg.evaluate("RFX.parts.length===0&&RUN.shake===0&&R3.stats().alive===0"), f'{mode}: particles/shake present')
        check(not errs, f'{mode} page errors {errs}'); print(mode, 'ok', errs)
        await ctx.close()

async def fallback(b):
    for w, h, sch, n, touch in [(1512, 860, 'light', 'desk', False), (390, 844, 'dark', 'phone', True)]:
        ctx, pg, errs = await new_page(b, w, h, sch, touch, cdn=False)
        await pg.goto(URL)
        await open_world(pg, 'hall', 'normal', want3d=False)
        note = await pg.evaluate("document.querySelector('#runnote').textContent")
        check('2D' in note and await pg.evaluate("!R3&&!document.querySelector('#runcv').classList.contains('r3off')"), f'fallback {n}: note/2D state wrong ({note!r})')
        await pg.click('#runstartbtn'); await pg.wait_for_timeout(200)
        await run_gate(pg, 'key', True, f'fallback {n}'); await run_gate(pg, 'letter', False, f'fallback {n}')
        check(await pg.evaluate("RUN.hearts===4"), f'fallback {n}: hearts after one wrong')
        await geom(pg, f'fallback {n}')
        await pg.locator('#runstage').screenshot(path=f'{SHOTS}/run3d_fallback_{n}.png')
        check(not errs, f'fallback {n} page errors {errs}'); print('fallback', n, 'ok', errs)
        await ctx.close()

async def shots(b):
    for w, h, sch, n, touch in [(1512, 860, 'light', 'desk', False), (390, 844, 'dark', 'phone', True)]:
        ctx, pg, errs = await new_page(b, w, h, sch, touch)
        await pg.goto(URL)
        for th in ['hall', 'body', 'city']:
            await open_world(pg, th, 'normal')
            await pg.evaluate("R3.lockPR(innerWidth<600?1:1.5)")
            await pg.locator('#runstage').scroll_into_view_if_needed(); await pg.wait_for_timeout(500)
            S = lambda k: f'{SHOTS}/run3d_{th}_{n}_{k}.png'
            await pg.locator('#runstage').screenshot(path=S('start'))
            await pg.click('#runstartbtn'); await pg.wait_for_timeout(700)
            await pg.locator('#runstage').screenshot(path=S('read'))
            await pg.evaluate("RUN.sp=RUN_SPEEDS.chill")
            await run_gate(pg, 'key', True, f'shot {th}', [S('gate'), S('fb_ok')])
            # jump over / slide under obstacles
            await pg.click('.run-rgo .btn'); await pg.evaluate("RUN.gate.z=20;RUN.objs.push({k:'low',lane:RUN.lane,z:4.2},{k:'high',lane:(RUN.lane+1)%3,z:6})")
            await pg.wait_for_timeout(150); await pg.keyboard.press('ArrowUp'); await pg.wait_for_timeout(230)
            await pg.locator('#runstage').screenshot(path=S('jump'))
            await pg.wait_for_timeout(500); await pg.evaluate("RUN.objs.push({k:'high',lane:RUN.lane,z:3.6})"); await pg.keyboard.press('ArrowDown'); await pg.wait_for_timeout(200)
            await pg.locator('#runstage').screenshot(path=S('slide'))
            await pg.evaluate("RUN.gate.z=Math.min(RUN.gate.z,6)"); await wait_phase(pg, 'result'); await pg.wait_for_timeout(200)
            if await pg.evaluate("RUN.wait"):
                await pg.keyboard.press('Enter')
            await wait_phase(pg, 'read')
            await run_gate(pg, 'letter', False, f'shot {th}', [S('gate2'), S('fb_bad')])
            await pg.evaluate("RUN.gN=5;RUN.bossDone=false;runNextGate()"); await pg.wait_for_timeout(300)
            await boss(pg, f'shot {th}', S('boss'))
            await pg.keyboard.press('Escape'); await pg.click('#runpause >> text=End run'); await pg.wait_for_timeout(400)
            await pg.locator('#runstage').screenshot(path=S('summary'))
            print('shots', th, n, errs)
        await ctx.close()
    # 10 s clips per world
    for th in ['hall', 'body', 'city']:
        vd = f'/tmp/runvid_{th}'; os.makedirs(vd, exist_ok=True)
        for f in os.listdir(vd):
            os.remove(os.path.join(vd, f))
        ctx, pg, errs = await new_page(b, 960, 540, video=vd)
        await pg.goto(URL); await open_world(pg, th, 'normal')
        await pg.evaluate("document.querySelector('#runstage').scrollIntoView({block:'center'});R3.lockPR(1)")
        await pg.wait_for_timeout(1500)
        await pg.click('#runstartbtn'); await pg.wait_for_timeout(1200)
        ok = await pg.evaluate("RUN.gate.ok"); await pg.keyboard.press('abc'[ok])
        t0 = asyncio.get_event_loop().time()
        await pg.evaluate("RUN.objs.push({k:'low',lane:RUN.lane,z:12},{k:'high',lane:RUN.lane,z:22})")
        jumped = slid = False
        while asyncio.get_event_loop().time() - t0 < 9:
            st = await pg.evaluate("RUN.over?null:[RUN.phase,RUN.gate&&RUN.gate.ok,RUN.wait,RUN.objs.filter(o=>o.lane===RUN.lane&&o.z>1.9&&o.z<4.2).map(o=>o.k)]")
            if not st:
                break
            ph, gok, wt, near = st
            if ph == 'read':
                await pg.wait_for_timeout(500); await pg.keyboard.press('abc'[gok])
            elif ph == 'approach':
                if 'low' in near: await pg.keyboard.press('ArrowUp')
                if 'high' in near: await pg.keyboard.press('ArrowDown')
            elif ph == 'result' and wt:
                await pg.wait_for_timeout(800); await pg.keyboard.press('Enter')
            elif ph == 'boss':
                break
            await pg.wait_for_timeout(60)
        await ctx.close()
        src = [os.path.join(vd, f) for f in os.listdir(vd) if f.endswith('.webm')][0]
        dst = f'{SHOTS}/run3d_{th}.webm'; os.replace(src, dst)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', dst, '-c:v', 'libx264', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', dst[:-5] + '.mp4'], check=True)
        print('clip', th, errs)

async def main():
    ensure_three()
    os.makedirs(SHOTS, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=ARGS)
        if len(sys.argv) > 1 and sys.argv[1] == 'shots':
            await shots(b)
        else:
            await flows(b); await modes(b); await fallback(b)
        await b.close()
    print('FAILS', len(FAILS))
    for f in FAILS:
        print(' -', f)
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
