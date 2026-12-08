"""Settings regression (backlog #3, #5, #6, #10) at 1512x860 light and 390x844 dark.
Asserts: #settings renders + rail/More entry; every control persists to its n316e4:* key and survives reload;
theme/calm applied to <html>; interruption pace (low ~7-10 answers, normal 3-5); chapter-specific interruption content
(topic in Ch 21 -> only Ch 21 calls; global fallback on Home); Intr button no longer disabled under a 1-chapter filter;
bubble cursor mounts on mouse move only when enabled and not calm; inline reset confirm (no dialogs) erases progress
but keeps settings; default landing section; 0 page/console errors (proxy/font noise ignored); no horizontal overflow.
Screenshots: shots/settings_after_*.png."""
import asyncio, sys, json
from _serve import SERVE
from playwright.async_api import async_playwright
URL = SERVE+'/dist/index.html'
SH = '/home/claude/hub/shots/'
NOISE = ('fonts.googleapis', 'fonts.gstatic', 'ERR_FAILED', 'ERR_BLOCKED', 'ERR_TUNNEL_CONNECTION_FAILED')
FAILS = []

def check(c, m):
    if not c:
        FAILS.append(m); print('FAIL', m)

async def ls(pg, k):
    return await pg.evaluate(f"(()=>{{const v=localStorage.getItem('n316e4:{k}');return v==null?null:JSON.parse(v)}})()")

async def run(b, w, h, sch, tag):
    ctx = await b.new_context(viewport={'width': w, 'height': h}, color_scheme=sch, **({'has_touch': True, 'is_mobile': True} if tag == 'phone' else {}))
    pg = await ctx.new_page(); errs = []; cons = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('dialog', lambda d: (errs.append('dialog ' + d.message), asyncio.ensure_future(d.dismiss())))
    pg.on('console', lambda m: cons.append(m.text) if m.type == 'error' and not any(n in m.text for n in NOISE) else None)
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    await pg.goto(URL + '#home'); await pg.wait_for_timeout(300)
    await pg.evaluate("localStorage.clear()"); await pg.goto(URL + '#settings'); await pg.reload(); await pg.wait_for_timeout(400)
    # nav entry
    check(await pg.evaluate("!!document.querySelector('nav.rail button[data-v=settings]')"), f'{tag} rail settings button')
    check(await pg.evaluate("document.querySelector('nav.rail button[data-v=settings]').getAttribute('aria-current')==='page'"), f'{tag} aria-current settings')
    check(await pg.evaluate("document.querySelectorAll('.st-group').length") == 7, f'{tag} 7 groups')
    await pg.screenshot(path=SH + f'settings_after_{tag}.png', full_page=False)
    await pg.evaluate("document.getElementById('main').scrollTop=1e5"); await pg.wait_for_timeout(150)
    await pg.screenshot(path=SH + f'settings_after_{tag}_bottom.png')
    await pg.evaluate("document.getElementById('main').scrollTop=0")
    # defaults
    check(await pg.evaluate("Intr.pace()") == 'low', f'{tag} default pace low')
    # segmented controls persist
    segs = {'intrPace': ('normal', 'normal'), 'contrast': ('std', None), 'theme': ('dark', 'dark'), 'textsize': ('115', None),
            'breakMode': ('box', 'box'), 'breakMin': ('10', 10), 'goal': ('40', None)}
    for k, (v, exp) in segs.items():
        await pg.click(f'.st-seg button[data-k={k}][data-v="{v}"]'); await pg.wait_for_timeout(80)
        check(await pg.evaluate(f"document.querySelector('.st-seg button[data-k={k}][data-v=\"{v}\"]').getAttribute('aria-checked')") == 'true', f'{tag} seg {k} checked')
        if exp is not None:
            check(await ls(pg, k) == exp, f'{tag} seg {k} stored {await ls(pg, k)}')
    check((await ls(pg, 'gx') or {}).get('goal') == 40, f'{tag} goal stored')
    check(await pg.evaluate("document.documentElement.getAttribute('data-theme')") == 'dark', f'{tag} theme applied')
    # switches
    for k, key in [('sound', 'sound'), ('party', 'runparty')]:
        before = await pg.evaluate(f"document.querySelector('.st-sw[data-k={k}]').getAttribute('aria-checked')")
        await pg.click(f'.st-sw[data-k={k}]'); await pg.wait_for_timeout(80)
        after = await pg.evaluate(f"document.querySelector('.st-sw[data-k={k}]').getAttribute('aria-checked')")
        check(before != after, f'{tag} switch {k} toggles')
        check(await ls(pg, key) == (after == 'true'), f'{tag} switch {k} stored')
    check(await ls(pg, 'runmute') is True, f'{tag} sound off -> runmute')
    # landing select
    await pg.select_option('select.st-sel[data-k=landing]', 'quiz'); await pg.wait_for_timeout(80)
    check(await ls(pg, 'landing') == 'quiz', f'{tag} landing stored')
    # persistence across reload
    await pg.reload(); await pg.wait_for_timeout(400)
    for k, v in [('intrPace', 'normal'), ('theme', 'dark'), ('textsize', '115'), ('breakMode', 'box'), ('breakMin', '10'), ('goal', '40')]:
        check(await pg.evaluate(f"document.querySelector('.st-seg button[data-k={k}][data-v=\"{v}\"]').getAttribute('aria-checked')") == 'true', f'{tag} reload {k}')
    # landing on empty hash
    await pg.goto(URL); await pg.wait_for_timeout(400)
    check(await pg.evaluate("location.hash") == '#quiz', f'{tag} landing -> quiz got {await pg.evaluate("location.hash")}')
    await pg.goto(URL + '#settings'); await pg.wait_for_timeout(300)
    # cursor: desktop mounts on mouse move; calm removes
    if tag == 'desk':
        check(not await pg.evaluate("LabCursor.active()"), f'{tag} no cursor by default (V42 look)')
        await pg.click('.st-sw[data-k=pointer]'); await pg.wait_for_timeout(80)
        await pg.mouse.move(300, 300); await pg.mouse.move(420, 360, steps=8); await pg.wait_for_timeout(60)
        check(await pg.evaluate("LabCursor.active()&&LabCursor.count()>0"), f'{tag} cursor bubbles spawn')
        await pg.screenshot(path=SH + f'settings_after_cursor_{tag}.png', clip={'x': 250, 'y': 250, 'width': 260, 'height': 180})
        check(await pg.evaluate("getComputedStyle(document.getElementById('bubcursor')).pointerEvents") == 'none', f'{tag} cursor pointer-events none')
        await pg.click('.st-sw[data-k=calm]'); await pg.wait_for_timeout(80)
        check(await pg.evaluate("document.documentElement.classList.contains('calm')"), f'{tag} calm applied')
        check(not await pg.evaluate("LabCursor.active()"), f'{tag} cursor off under calm')
        await pg.click('.st-sw[data-k=calm]'); await pg.wait_for_timeout(80)
        await pg.click('.st-sw[data-k=pointer]'); await pg.mouse.move(500, 500, steps=6)
        check(not await pg.evaluate("LabCursor.active()"), f'{tag} cursor default unmounted')
        await pg.click('.st-seg button[data-k=cursor][data-v=bubbles]'); await pg.mouse.move(300, 300, steps=8); await pg.wait_for_timeout(60)
        check(await pg.evaluate("LabCursor.mode()==='soft'&&LabCursor.active()&&LabCursor.count()>0"), f'{tag} soft V42 bubbles')
        await pg.click('.st-seg button[data-k=cursor][data-v=default]'); await pg.mouse.move(500, 500, steps=6)
        check(not await pg.evaluate("LabCursor.active()"), f'{tag} soft bubbles off')
    else:
        await pg.evaluate("document.dispatchEvent(new Event('x'))")
        check(not await pg.evaluate("LabCursor.active()"), f'{tag} no cursor on coarse/touch viewport')
    # interruptions: chapter-specific + pacing
    await pg.click('.st-seg button[data-k=intrPace][data-v=low]'); await pg.wait_for_timeout(50)
    # direct cadence probe: count answers between scheduled fires using a stubbed setTimeout
    cad = await pg.evaluate("""(()=>{const res={};const st=window.setTimeout;
      for(const p of ['low','normal']){Intr.setOn(true);Intr.setPace(p);let n=0,fires=0;window.setTimeout=(f,ms)=>{if(ms===900)fires++;return 0};
        for(let i=0;i<600;i++)Intr.tick();window.setTimeout=st;res[p]=600/fires}return res})()""")
    check(6.5 <= cad['low'] <= 11, f"{tag} low cadence {cad['low']:.1f} answers/call")
    check(3 <= cad['normal'] <= 5.2, f"{tag} normal cadence {cad['normal']:.1f} answers/call")
    chk = await pg.evaluate("""(()=>{const t=G.find(x=>x.ch==='21');location.hash='topic-'+t.id;return t.id})()"""); await pg.wait_for_timeout(250)
    ch = await pg.evaluate("Intr.activeCh()")
    check(ch == '21', f'{tag} activeCh topic -> {ch}')
    srcs = []
    for i in range(14):
        await pg.evaluate("document.querySelectorAll('.callov').forEach(e=>e.remove());Intr.setOn(false);Intr.setOn(true);Intr.fire()")
        await pg.wait_for_timeout(30)
        await pg.evaluate("document.getElementById('callans')&&document.getElementById('callans').click()")
        await pg.evaluate("(()=>{const o=document.querySelector('.copt');o&&o.click()})()")
        s = await pg.evaluate("(()=>{const e=document.querySelector('.call-src');return e?e.textContent:''})()")
        srcs.append(s)
        await pg.evaluate("(()=>{const c=document.getElementById('callclose');c&&c.click()})()")
    check(all('Ch 21' in s for s in srcs if s) and any(srcs), f'{tag} chapter-only calls {srcs[:3]}')
    if tag == 'desk':
        await pg.evaluate("location.hash='guide-ch50'"); await pg.wait_for_timeout(200)
        await pg.evaluate("Intr.fire()"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=SH + f'settings_after_intr_{tag}.png')
        await pg.evaluate("document.querySelectorAll('.callov').forEach(e=>e.remove())")
    await pg.evaluate("location.hash='settings'"); await pg.wait_for_timeout(100)
    check(await pg.evaluate("Intr.activeCh()") in (None,), f'{tag} activeCh home/settings null')
    # 1-chapter filter no longer disables the button
    await pg.evaluate("setFilter('51')"); await pg.wait_for_timeout(100)
    check(await pg.evaluate("!document.getElementById('intrbtn').disabled"), f'{tag} intrbtn enabled under 1-chapter filter')
    check('Ch 51' in await pg.evaluate("document.getElementById('intrbtn').textContent"), f'{tag} intrbtn shows Ch 51')
    await pg.evaluate("setFilter('all')")
    # off switch
    await pg.evaluate("location.hash='settings'"); await pg.wait_for_timeout(200)
    if await pg.evaluate("document.querySelector('.st-sw[data-k=intrOn]').getAttribute('aria-checked')") == 'true':
        await pg.click('.st-sw[data-k=intrOn]')
    check(await ls(pg, 'intrOn') is False, f'{tag} intrOn off stored')
    await pg.evaluate("Intr.fire()"); check(await pg.evaluate("!document.querySelector('.callov')"), f'{tag} no call when off')
    # reset with inline confirm
    await pg.evaluate("localStorage.setItem('n316e4:qres',JSON.stringify({a:1}));localStorage.setItem('n316e4:runbest','900')")
    await pg.click('button[data-act=reset]'); await pg.wait_for_timeout(80)
    check(await pg.evaluate("!!document.querySelector('.st-confirm')"), f'{tag} inline confirm shown')
    await pg.screenshot(path=SH + f'settings_after_reset_{tag}.png')
    await pg.click('button[data-act=cancelreset]'); await pg.wait_for_timeout(60)
    check(await ls(pg, 'qres') is not None, f'{tag} cancel keeps progress')
    await pg.click('button[data-act=reset]'); await pg.click('button[data-act=doreset]'); await pg.wait_for_timeout(700)
    check(await ls(pg, 'qres') is None and await ls(pg, 'runbest') is None, f'{tag} reset erased progress')
    check(await ls(pg, 'theme') == 'dark' and await ls(pg, 'breakMode') == 'box', f'{tag} reset kept settings')
    # overflow
    await pg.evaluate("location.hash='settings'"); await pg.wait_for_timeout(200)
    ov = await pg.evaluate("(()=>{const m=document.getElementById('main');return [document.documentElement.scrollWidth>innerWidth,m.scrollWidth>m.clientWidth+1]})()")
    check(not any(ov), f'{tag} overflow {ov}')
    # restore auto theme for a clean final screenshot in the requested scheme
    await pg.click('.st-seg button[data-k=theme][data-v=auto]'); await pg.wait_for_timeout(100)
    await pg.screenshot(path=SH + f'settings_after_{tag}_final.png')
    check(not errs, f'{tag} pageerrors {errs[:3]}'); check(not cons, f'{tag} console {cons[:3]}')
    await ctx.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        await run(b, 1512, 860, 'light', 'desk')
        await run(b, 390, 844, 'dark', 'phone')
        await b.close()
    print('FAILS', len(FAILS))
    for f in FAILS: print(' -', f)
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
