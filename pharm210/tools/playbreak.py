"""Break-time experience regression (mod_break.js / css_break.css).
Checks at 1512x860 light and 390x844 dark: each breathing mode (circle/box/mandala/alternate) renders and animates,
phase cues advance, mode + length persist, timer counts down and completes, +1 min, quote rotation, back button
returns to the previous section, 25-min nudge, reduced-motion and calm (visuals still, cues advance).
Fails (exit 1) on any page error, console error (sandbox network errors ignored) or horizontal overflow.
Screenshots: shots/break_after_*.png. Run from repo root after python3 tools/build.py."""
import asyncio, sys, os
from _serve import SERVE
from playwright.async_api import async_playwright

URL = SERVE+'/dist/index.html'
FAILS = []
os.makedirs('shots', exist_ok=True)

def check(cond, msg):
    if not cond:
        FAILS.append(msg); print('FAIL', msg)

def hook(pg, errs):
    pg.on('pageerror', lambda e: errs.append('page: ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'ERR_TUNNEL' not in m.text and 'ERR_NAME' not in m.text
          and 'Failed to load resource' not in m.text and errs.append('console: ' + m.text))

async def page(b, w, h, sch, reduce=False, extra=''):
    pg = await b.new_page(viewport={'width': w, 'height': h}, color_scheme=sch, reduced_motion='reduce' if reduce else 'no-preference')
    errs = []; hook(pg, errs)
    await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false');" + extra)
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    return pg, errs

async def attr(pg, sel, a):
    return await pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');return e?e.getAttribute('{a}'):null}})()")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        for w, h, sch, n in [(1512, 860, 'light', 'desk'), (390, 844, 'dark', 'phone')]:
            pg, errs = await page(b, w, h, sch, extra="localStorage.setItem('n210e4:breakMode','\"circle\"')")
            await pg.goto(URL + '#quiz'); await pg.wait_for_timeout(500)
            await pg.evaluate("location.hash='break'"); await pg.wait_for_timeout(1200)
            check(await pg.evaluate("!!document.querySelector('#brk2 .bk-hero h2')"), f'{n} hero missing')
            check(await pg.evaluate("document.querySelector('#brkvis').dataset.mode") == 'circle', f'{n} circle mode not mounted')
            s1 = await attr(pg, '.bk-orb', 'transform'); await pg.wait_for_timeout(700); s2 = await attr(pg, '.bk-orb', 'transform')
            check(s1 != s2, f'{n} circle not animating ({s1})')
            ph1 = await pg.evaluate("document.getElementById('brkph').textContent")
            await pg.wait_for_timeout(1500)
            await pg.screenshot(path=f'shots/break_after_circle_{n}.png')
            await pg.wait_for_timeout(2500)
            ph2 = await pg.evaluate("document.getElementById('brkph').textContent")
            check(ph1 != ph2, f'{n} phase did not advance ({ph1} -> {ph2})')
            t = await pg.evaluate("document.getElementById('brkt').textContent")
            check(t.startswith('4:5'), f'{n} timer not counting from 5:00 ({t})')
            # box
            await pg.click('[data-m=box]'); await pg.wait_for_timeout(1800)
            d1 = await attr(pg, '.bk-dot', 'cx'); await pg.wait_for_timeout(600); d2 = await attr(pg, '.bk-dot', 'cx')
            check(d1 != d2, f'{n} box dot not moving ({d1})')
            check(await pg.evaluate("localStorage.getItem('n210e4:breakMode')") == '"box"', f'{n} mode not persisted')
            await pg.screenshot(path=f'shots/break_after_box_{n}.png')
            # mandala
            await pg.click('[data-m=mandala]'); await pg.wait_for_timeout(2600)
            r1 = await attr(pg, '.bk-ml', 'transform'); await pg.wait_for_timeout(500); r2 = await attr(pg, '.bk-ml', 'transform')
            check(r1 != r2, f'{n} mandala not rotating')
            await pg.screenshot(path=f'shots/break_after_mandala_{n}.png')
            if n == 'phone':
                await pg.screenshot(path=f'shots/break_after_full_{n}.png', full_page=True)
                await pg.evaluate("document.querySelector('.bk-side').scrollIntoView()"); await pg.wait_for_timeout(300)
                await pg.screenshot(path=f'shots/break_after_side_{n}.png')
            # alternate cycles to the next mode
            await pg.click('[data-m=alternate]'); await pg.wait_for_timeout(300)
            check(await pg.evaluate("document.querySelector('#brkvis').dataset.mode") == 'circle', f'{n} alternate did not advance mode')
            # quote rotation
            q1 = await pg.evaluate("document.querySelector('#brkq blockquote').textContent")
            await pg.click('#brkqn'); q2 = await pg.evaluate("document.querySelector('#brkq blockquote').textContent")
            check(q1 != q2, f'{n} quote did not rotate')
            # length + completion + plus
            await pg.click('[data-len="3"]'); await pg.wait_for_timeout(700)
            t = await pg.evaluate("document.getElementById('brkt').textContent")
            check(t.startswith('2:5') or t == '3:00', f'{n} length 3 not applied ({t})')
            check(await pg.evaluate("localStorage.getItem('n210e4:breakMin')") == '3', f'{n} length not persisted')
            await pg.evaluate("BRK.end=Date.now()-1"); await pg.wait_for_timeout(700)
            check(await pg.evaluate("document.getElementById('brkt').textContent") == 'Ready', f'{n} timer did not complete')
            check(await pg.evaluate("document.getElementById('brk2').classList.contains('done')"), f'{n} done state missing')
            await pg.screenshot(path=f'shots/break_after_done_{n}.png')
            await pg.click('#brkplus'); await pg.wait_for_timeout(600)
            t = await pg.evaluate("document.getElementById('brkt').textContent")
            check(t.startswith('0:5') or t == '1:00', f'{n} +1 min after done ({t})')
            check(not await pg.evaluate("document.documentElement.scrollWidth>innerWidth"), f'{n} horizontal overflow')
            # back returns to previous section
            await pg.click('#brkback'); await pg.wait_for_timeout(400)
            check(await pg.evaluate("location.hash") == '#quiz', f'{n} back did not return to #quiz')
            # audio hook
            await pg.evaluate("window.__a=[];window.LabAudio={onBreakStart:m=>__a.push('s:'+m),onPhase:p=>__a.push('p:'+p),onBreakEnd:()=>__a.push('e')}")
            await pg.evaluate("location.hash='break'"); await pg.wait_for_timeout(600)
            await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(500)
            a = await pg.evaluate("__a")
            check(any(x.startswith('s:') for x in a) and any(x.startswith('p:') for x in a) and 'e' in a, f'{n} audio hooks {a}')
            # nudge
            await pg.evaluate("location.hash='quiz'"); await pg.wait_for_timeout(300)
            await pg.evaluate("breakNudgeUI()"); await pg.wait_for_timeout(600)
            check(await pg.evaluate("!!document.querySelector('.bn2 .bn2-orb')"), f'{n} nudge missing')
            await pg.screenshot(path=f'shots/break_after_nudge_{n}.png')
            await pg.click('.bn2 [data-go]'); await pg.wait_for_timeout(500)
            check(await pg.evaluate("location.hash") == '#break', f'{n} nudge did not open break')
            print(n, 'errors', errs); check(not errs, f'{n} errors {errs}')
            await pg.close()
        # reduced motion + calm: visuals still, cues advance
        for label, reduce, extra in [('reduce', True, ''), ('calm', False, "localStorage.setItem('n210e4:gx',JSON.stringify({xp:0,days:[],daily:{},goal:25,best:0,calm:true}))")]:
            pg, errs = await page(b, 1512, 860, 'light', reduce, extra + ";localStorage.setItem('n210e4:breakMode','\"mandala\"')")
            await pg.goto(URL + '#break'); await pg.wait_for_timeout(800)
            r1 = await attr(pg, '.bk-ml', 'transform'); ph1 = await pg.evaluate("document.getElementById('brkph').textContent")
            await pg.wait_for_timeout(4600)
            r2 = await attr(pg, '.bk-ml', 'transform'); ph2 = await pg.evaluate("document.getElementById('brkph').textContent")
            check(r1 == r2, f'{label} mandala moved ({r1} -> {r2})')
            check(ph1 != ph2, f'{label} cue did not advance')
            await pg.click('[data-m=box]'); await pg.wait_for_timeout(1200)
            d1 = await attr(pg, '.bk-dot', 'cx'); await pg.wait_for_timeout(800); d2 = await attr(pg, '.bk-dot', 'cx')
            check(d1 == d2, f'{label} box dot moved')
            await pg.screenshot(path=f'shots/break_after_{label}.png')
            print(label, 'errors', errs); check(not errs, f'{label} errors {errs}')
            await pg.close()
        await b.close()
    print('FAILS', len(FAILS))
    for f in FAILS: print(' -', f)
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
