"""Code Run regression: plays every phase (read, keyboard/tap/swipe/click lanes, correct + wrong feedback, boss,
pause on hidden tab, end-run summary, Review these) at 1512x860 light and 390x844 dark, plus reduced-motion and calm.
Fails (exit 1) on any page error, horizontal overflow, overlay outside the stage, stuck state or small lane text."""
import asyncio, sys
from playwright.async_api import async_playwright
ANS = """()=>{const r=document.querySelector('#runqq .q');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,2).forEach(x=>x.click())}"""
# overlays must sit inside the stage; lane text must be >= 12px
GEOM = """()=>{const st=document.querySelector('#runstage').getBoundingClientRect();const bad=[];
 for(const s of ['.run-rcard','#runlanes','#runflash','.run-card','.run-qcard','.run-hud']){const e=document.querySelector(s);if(!e||e.closest('[hidden]')||e.hidden)continue;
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

async def wait_phase(pg, ph, ms=12000):
    for _ in range(ms // 50):
        if await pg.evaluate(f"RUN&&(RUN.phase==='{ph}'||RUN.over)"):
            return True
        await pg.wait_for_timeout(50)
    return False

async def run_gate(pg, how, right, tag=None, shots=None):
    """answer one gate; how = 'key' | 'click' | 'tap' | 'swipe'"""
    ok = await pg.evaluate("RUN.gate.ok"); tgt = ok if right else (ok + 1) % 3
    if how == 'key':
        cur = await pg.evaluate("RUN.lane")
        while cur != tgt:
            await pg.keyboard.press('ArrowRight' if tgt > cur else 'ArrowLeft'); cur = await pg.evaluate("RUN.lane")
        await pg.keyboard.press('Space')
    elif how == 'letter':
        await pg.keyboard.press('abc'[tgt])
    else:
        # start in the middle lane, then steer on the canvas
        await pg.click('.run-rgo .btn'); check(await pg.evaluate("RUN.phase==='approach'"), f'{tag} Go did not start approach')
        box = await pg.locator('#runcv').bounding_box(); cx = box['x'] + box['width'] / 2; cy = box['y'] + box['height'] * .7
        d = tgt - 1
        if d:
            if how == 'tap':
                x = box['x'] + box['width'] * (.15 if d < 0 else .85)
                await pg.touchscreen.tap(x, cy)
            else:  # swipe with mouse-driven pointer events
                await pg.mouse.move(cx, cy); await pg.mouse.down(); await pg.mouse.move(cx + 80 * d, cy, steps=4); await pg.mouse.up()
    await pg.wait_for_timeout(120)
    check(await pg.evaluate(f"RUN.phase==='approach'&&RUN.lane==={tgt}"), f'{tag} {how}: lane not set to {tgt}')
    shot = False
    for _ in range(300):
        if shots and not shot and await pg.evaluate("RUN.phase==='approach'&&RUN.gate.z<12"):
            await geom(pg, f'{tag} approach'); await pg.locator('#runstage').screenshot(path=shots[0]); shot = True
        if await pg.evaluate("RUN.phase!=='approach'"):
            break
        await pg.wait_for_timeout(40)
    check(await pg.evaluate("RUN.phase==='result'||RUN.over"), f'{tag} gate never resolved')
    await pg.wait_for_timeout(250)
    await geom(pg, f'{tag} feedback')
    if shots and len(shots) > 1:
        await pg.locator('#runstage').screenshot(path=shots[1])
    if not right:
        check(await pg.evaluate("RUN.wait===true"), f'{tag} wrong answer did not wait for Continue')
        await pg.keyboard.press('Enter')
    await pg.wait_for_timeout(1300 if right else 200)

async def boss(pg, tag, shot=None):
    check(await pg.evaluate("RUN.phase==='boss'"), f'{tag} expected boss')
    await pg.evaluate("document.querySelector('#runq').scrollTop=0")
    if shot:
        await pg.locator('#runstage').screenshot(path=shot)
    await geom(pg, f'{tag} boss')
    await pg.evaluate(ANS); await pg.click('#runqq .sub'); await pg.wait_for_timeout(100)
    await pg.click('#runqq .run-qnext .btn'); await pg.wait_for_timeout(200)

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for w, h, sch, n, touch in [(1512, 860, 'light', 'desk', False), (390, 844, 'dark', 'phone', True)]:
            ctx = await b.new_context(viewport={'width': w, 'height': h}, color_scheme=sch, has_touch=touch, is_mobile=touch)
            pg = await ctx.new_page(); errs = []
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
            # ---- full flow in the hallway
            await pg.goto('file:///home/claude/hub/dist/index.html#run')
            await pg.evaluate("store.set('runtheme','hall');store.set('runspeed','normal');route()"); await pg.wait_for_timeout(400)
            await pg.locator('#runstage').scroll_into_view_if_needed()
            await pg.locator('#runstage').screenshot(path=f'shots/run_start_{n}.png'); await geom(pg, f'{n} start')
            await pg.click('#runstartbtn'); await pg.wait_for_timeout(300)
            check(await pg.evaluate("RUN.phase==='read'&&!document.querySelector('#runread').hidden"), f'{n} read card missing')
            await pg.locator('#runstage').screenshot(path=f'shots/run_read_{n}.png'); await geom(pg, f'{n} read')
            await pg.evaluate("RUN.sp=RUN_SPEEDS.chill")  # no obstacles so the lane checks are deterministic
            await run_gate(pg, 'key', True, f'{n} g1', [f'shots/run_gate_{n}.png', f'shots/run_fb_ok_{n}.png'])
            await run_gate(pg, 'letter', False, f'{n} g2', [f'shots/run_gate2_{n}.png', f'shots/run_fb_bad_{n}.png'])
            await run_gate(pg, 'tap' if touch else 'swipe', True, f'{n} g3')
            await run_gate(pg, 'swipe', False, f'{n} g4')
            await run_gate(pg, 'click', True, f'{n} g5')
            check(await pg.evaluate("RUN.gN===5&&RUN.gOK===3&&RUN.hearts===1"), f'{n} counts after 5 gates ' + str(await pg.evaluate("[RUN.gN,RUN.gOK,RUN.hearts]")))
            await pg.evaluate("RUN.hearts=3;runHud()")
            await boss(pg, f'{n}', f'shots/run_boss_{n}.png')
            check(await pg.evaluate("RUN.phase==='read'"), f'{n} no read card after boss')
            # pause when tab hidden, resume with P
            await pg.evaluate("Object.defineProperty(document,'hidden',{get:()=>true,configurable:true});document.dispatchEvent(new Event('visibilitychange'))")
            check(await pg.evaluate("RUN.paused&&!document.querySelector('#runpause').hidden"), f'{n} did not pause on hidden tab')
            await pg.evaluate("delete document.hidden"); await pg.keyboard.press('p')
            check(await pg.evaluate("!RUN.paused&&document.querySelector('#runpause').hidden"), f'{n} P did not resume')
            # obstacles in Normal: bump costs points, not hearts
            await pg.evaluate("RUN.sp=RUN_SPEEDS.normal"); hb = await pg.evaluate("RUN.hearts")
            await pg.click('.run-rgo .btn'); await pg.evaluate("RUN.objs.push({k:'low',lane:RUN.lane,z:1.5})"); await pg.wait_for_timeout(200)
            check(await pg.evaluate(f"RUN.hearts==={hb}"), f'{n} Normal obstacle cost a heart')
            await wait_phase(pg, 'result'); await pg.wait_for_timeout(200)
            if await pg.evaluate("RUN.wait"):
                await pg.keyboard.press('Enter')
            await wait_phase(pg, 'read')
            # end run via pause menu → summary
            await pg.keyboard.press('Escape'); await pg.click('#runpause >> text=End run'); await pg.wait_for_timeout(300)
            check(await pg.evaluate("RUN.over&&!document.querySelector('#runover').hidden"), f'{n} summary not shown')
            nm = await pg.evaluate("document.querySelectorAll('.run-miss li').length")
            check(nm >= 2, f'{n} summary lists {nm} misses (expected >=2)')
            await pg.locator('#runstage').screenshot(path=f'shots/run_summary_{n}.png'); await geom(pg, f'{n} summary')
            # Review these: replay only the misses, no hearts lost
            await pg.click('text=Review these'); await pg.wait_for_timeout(300)
            check(await pg.evaluate("RUN.review&&RUN.qTotal==" + str(nm)), f'{n} review queue size')
            for i in range(nm + 2):
                if await pg.evaluate("RUN.over"):
                    break
                if await pg.evaluate("RUN.phase==='boss'"):
                    await boss(pg, f'{n} review'); continue
                await run_gate(pg, 'click', i % 2 == 0, f'{n} review{i}')
            await wait_phase(pg, 'zz', 3000)
            check(await pg.evaluate("RUN.over&&RUN.hearts===3"), f'{n} review did not end cleanly / lost hearts')
            await pg.locator('#runstage').screenshot(path=f'shots/run_review_{n}.png')
            if n == 'phone':
                await pg.screenshot(path='shots/run_phone_full.png')
            # ---- other worlds: 6 gates each with obstacles on (Fast), boss included
            for th in ['body', 'city']:
                await pg.evaluate(f"store.set('runtheme','{th}');store.set('runspeed','fast');route()"); await pg.wait_for_timeout(300)
                await pg.click('#runstartbtn'); await pg.wait_for_timeout(200)
                for g in range(6):
                    if await pg.evaluate("RUN.over"):
                        break
                    if await pg.evaluate("RUN.phase==='boss'"):
                        await boss(pg, f'{n} {th}'); continue
                    await run_gate(pg, 'key', True, f'{n} {th}{g}', [f'shots/run_gate_{th}_{n}.png'] if g == 1 else None)
                print(n, th, await pg.evaluate("({g:RUN.gN,ok:RUN.gOK,q:RUN.qN,h:RUN.hearts,phase:RUN.phase,over:RUN.over})"))
            # route away mid-run: loop must stop without errors
            await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(600)
            check(await pg.evaluate("!RUN||RUN.over"), f'{n} run kept going after leaving the route')
            print(n, 'errors', errs); check(not errs, f'{n} page errors {errs}')
            await ctx.close()
        # ---- reduced motion + calm: still playable
        for mode in ['reduce', 'calm']:
            ctx = await b.new_context(viewport={'width': 1512, 'height': 860}, reduced_motion='reduce' if mode == 'reduce' else 'no-preference')
            pg = await ctx.new_page(); errs = []
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
            await pg.goto('file:///home/claude/hub/dist/index.html#run')
            if mode == 'calm':
                await pg.evaluate("document.documentElement.classList.add('calm')")
            await pg.evaluate("store.set('runtheme','hall');store.set('runspeed','chill');route()"); await pg.wait_for_timeout(300)
            await pg.click('#runstartbtn'); await pg.wait_for_timeout(200)
            check(await pg.evaluate("runRM()"), f'{mode}: runRM false')
            await run_gate(pg, 'key', True, mode); await run_gate(pg, 'letter', False, mode, [f'shots/run_{mode}.png', f'shots/run_fb_{mode}.png'])
            check(await pg.evaluate("RFX.parts.length===0&&RUN.shake===0"), f'{mode}: particles/shake present')
            check(not errs, f'{mode} page errors {errs}'); print(mode, 'ok', errs)
            await ctx.close()
        await b.close()
    print('FAILS', len(FAILS))
    for f in FAILS:
        print(' -', f)
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
