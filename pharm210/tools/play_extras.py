"""Play every round of #prio, #cascade, #stops, #cue at 1512x860 light and 390x844 dark.
Plays mostly correct, with deliberate misses in round 1 of each mode to exercise the miss review."""
import asyncio
from _serve import SERVE
from playwright.async_api import async_playwright

OVER = "document.documentElement.scrollWidth>innerWidth+1 || [...document.querySelectorAll('#main *')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&getComputedStyle(e).position!=='fixed'})"

async def check_over(pg, tag, bad):
    if await pg.evaluate(OVER):
        bad.append(tag)

async def play(pg, n, shots):
    res = {}
    bad = []
    # ---- PRIORITIES
    await pg.evaluate("location.hash='prio'"); await pg.wait_for_timeout(250)
    await pg.screenshot(path=f'shots/extras_prio_intro_{n}.png')
    await pg.click('.xm-go'); await pg.wait_for_timeout(150)
    total = await pg.evaluate("XS.list.length")
    for i in range(total):
        wrong = (i == 0)
        order = [3, 2, 1, 0] if wrong else [0, 1, 2, 3]
        for k in order[:3]:
            await pg.click(f'.xp-o[data-k="{k}"]')
        # 4th auto-fills; verify the check button is enabled
        assert await pg.evaluate("!$('#xpchk').disabled"), 'check not enabled'
        if i == 1: await pg.screenshot(path=f'shots/extras_prio_rank_{n}.png')
        await check_over(pg, f'prio{i}', bad)
        await pg.click('#xpchk'); await pg.wait_for_timeout(60)
        if i == 0: await pg.screenshot(path=f'shots/extras_prio_fb_{n}.png', full_page=True)
        await check_over(pg, f'prio-fb{i}', bad)
        await pg.click('.xm-next .btn')
    await pg.wait_for_timeout(100)
    await pg.screenshot(path=f'shots/extras_prio_end_{n}.png', full_page=True)
    res['prio'] = (total, await pg.evaluate("store.get('xbest',{}).prio"), await pg.evaluate("document.querySelectorAll('.xm-mi').length"))
    await check_over(pg, 'prio-end', bad)

    # ---- CASCADES
    await pg.evaluate("location.hash='cascade'"); await pg.wait_for_timeout(250)
    await pg.click('.xm-go'); await pg.wait_for_timeout(150)
    total = await pg.evaluate("XS.list.length")
    for i in range(total):
        if i == 0:  # tap decoy + an out-of-order card first
            await pg.evaluate("(()=>{const c=XS.sub.cards;cascTap(c.findIndex(x=>x.k<0));cascTap(c.findIndex(x=>x.k===c.length-1))})()")
            await pg.screenshot(path=f'shots/extras_cascade_wrong_{n}.png')
        steps = await pg.evaluate("XS.sub.cards.length")
        for k in range(1, steps):
            idx = await pg.evaluate(f"XS.sub.cards.findIndex(x=>x.k==={k})")
            await pg.click(f'.xc-card[data-i="{idx}"]')
            if i == 1 and k == 3: await pg.screenshot(path=f'shots/extras_cascade_mid_{n}.png')
        await pg.wait_for_timeout(60)
        if i == 1: await pg.screenshot(path=f'shots/extras_cascade_done_{n}.png', full_page=True)
        await check_over(pg, f'casc{i}', bad)
        await pg.click('.xm-next .btn')
    await pg.wait_for_timeout(100)
    await pg.screenshot(path=f'shots/extras_cascade_end_{n}.png', full_page=True)
    res['cascade'] = (total, await pg.evaluate("store.get('xbest',{}).cascade"), await pg.evaluate("document.querySelectorAll('.xm-mi').length"))

    # ---- HARD STOPS
    await pg.evaluate("location.hash='stops'"); await pg.wait_for_timeout(250)
    await pg.click('.xm-go'); await pg.wait_for_timeout(150)
    total = await pg.evaluate("XS.list.length")
    for i in range(total):
        ans = await pg.evaluate("XS.list[XS.i].r[4]")
        pick = (1 - ans) if i == 0 else ans
        if i == 0: await pg.screenshot(path=f'shots/extras_stops_card_{n}.png')
        if i == 2:  # real swipe with the mouse
            box = await pg.locator('#xscard').bounding_box()
            x, y = box['x'] + box['width'] / 2, box['y'] + box['height'] / 2
            await pg.mouse.move(x, y); await pg.mouse.down()
            dx = -160 if pick == 1 else 160
            for s in range(1, 9):
                await pg.mouse.move(x + dx * s / 8, y)
            await pg.mouse.up()
        elif i == 3:
            await pg.keyboard.press('ArrowLeft' if pick == 1 else 'ArrowRight')
        else:
            await pg.click('.xs-b.stop' if pick == 1 else '.xs-b.safe')
        await pg.wait_for_timeout(450 if i == 2 else 60)
        done = await pg.evaluate("XS.sub.done")
        assert done, f'stop {i} not decided'
        if i == 0: await pg.screenshot(path=f'shots/extras_stops_fb_{n}.png', full_page=True)
        await check_over(pg, f'stop{i}', bad)
        await pg.click('.xm-next .btn')
    await pg.wait_for_timeout(100)
    await pg.screenshot(path=f'shots/extras_stops_end_{n}.png', full_page=True)
    res['stops'] = (total, await pg.evaluate("store.get('xbest',{}).stops"), await pg.evaluate("document.querySelectorAll('.xm-mi').length"))

    # ---- CUE MATCH
    await pg.evaluate("location.hash='cue'"); await pg.wait_for_timeout(250)
    await pg.click('.xm-go'); await pg.wait_for_timeout(150)
    total = await pg.evaluate("XS.list.length")
    for i in range(total):
        if i == 0:
            await pg.click('.xq-b.cue[data-k="0"]'); await pg.click('.xq-b.cond[data-k="1"]')
            await pg.screenshot(path=f'shots/extras_cue_wrong_{n}.png')
        for k in range(6):
            if k % 2:  # condition first, then cue
                await pg.click(f'.xq-b.cond[data-k="{k}"]'); await pg.click(f'.xq-b.cue[data-k="{k}"]')
            else:
                await pg.click(f'.xq-b.cue[data-k="{k}"]'); await pg.click(f'.xq-b.cond[data-k="{k}"]')
            if i == 1 and k == 2: await pg.screenshot(path=f'shots/extras_cue_mid_{n}.png')
        await pg.wait_for_timeout(60)
        if i == 1: await pg.screenshot(path=f'shots/extras_cue_done_{n}.png', full_page=True)
        await check_over(pg, f'cue{i}', bad)
        await pg.click('.xm-next .btn')
    await pg.wait_for_timeout(100)
    await pg.screenshot(path=f'shots/extras_cue_end_{n}.png', full_page=True)
    res['cue'] = (total, await pg.evaluate("store.get('xbest',{}).cue"), await pg.evaluate("document.querySelectorAll('.xm-mi').length"))
    # redo-misses button works
    await pg.click('text=Redo misses'); await pg.wait_for_timeout(100)
    res['redo_cue'] = await pg.evaluate("XS&&XS.list.length")
    return res, bad

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for w, h, sch, n in [(1512, 860, 'light', 'desk'), (390, 844, 'dark', 'phone')]:
            pg = await b.new_page(viewport={'width': w, 'height': h}, color_scheme=sch)
            errs = []
            await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false')")
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
            await pg.goto(SERVE+'/dist/index.html#home'); await pg.wait_for_timeout(300)
            res, bad = await play(pg, n, True)
            print(n, res, 'overflow:', bad or 'none', 'errors:', errs or 'none')
            await pg.close()
        await b.close()

asyncio.run(main())
