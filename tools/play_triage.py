"""Play every triage round at 1512x860 light and 390x844 dark. Alternates right/wrong answers, tests pause, timeout, replay-missed."""
import asyncio, sys
from _serve import SERVE
from playwright.async_api import async_playwright

# answer the current round; good=True -> correct answer, else a wrong one
ANS = """(good)=>{const r=TG.q[TG.i];
 if(r.k==='see'){const order=r.cl.map((c,j)=>[c.r,j]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);if(!good)order.reverse();
   order.slice(0,3).forEach(j=>document.querySelector(`.tri-pt[data-j="${j}"]`).click());}
 else if(r.k==='del'){r.rows.forEach((w,j)=>{const c=good?w[1]:(w[1]+1)%3;document.querySelector(`.tri-row[data-j="${j}"] button[data-c="${c}"]`).click()})}
 else{const i=r.o.findIndex(o=>good?o[1]:!o[1]);document.querySelector(`.tri-act[data-i="${i}"]`).click()}
 return r.id}"""

async def run(b, w, h, scheme, tag):
    pg = await b.new_page(viewport={'width': w, 'height': h}, color_scheme=scheme)
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
    await pg.goto(SERVE+'/dist/index.html#triage')
    await pg.wait_for_timeout(300)
    over = lambda: pg.evaluate("document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('#main *')].some(e=>e.getBoundingClientRect().right>innerWidth+1&&e.offsetParent)")
    assert 'Triage' in await pg.inner_text('#main'), 'intro missing'
    await pg.screenshot(path=f'shots/triage_intro_{tag}.png')
    await pg.click('#tristart'); await pg.wait_for_timeout(200)
    n = await pg.evaluate('TG.q.length'); played = []; ovf = 0; bad = 0
    for k in range(n):
        kind = await pg.evaluate('TG.q[TG.i].k')
        if k == 1:  # pause test
            await pg.click('#tripause'); t0 = await pg.evaluate('TG.t'); await pg.wait_for_timeout(1200)
            t1 = await pg.evaluate('TG.t'); assert abs(t0 - t1) < 0.01, 'timer ran while paused'
            assert await pg.evaluate("document.querySelector('#trib').classList.contains('paused')")
            await pg.screenshot(path=f'shots/triage_paused_{tag}.png')
            await pg.click('#tripause')
        if k < 3:
            await pg.screenshot(path=f'shots/triage_r{k}_{kind}_{tag}.png', full_page=False)
        if k == 4:  # timeout path
            await pg.evaluate('TG.t=0.3'); await pg.wait_for_timeout(700)
            assert await pg.evaluate('TG.done'), 'timeout did not lock'
            rid = await pg.evaluate('TG.q[TG.i].id')
        else:
            good = (k % 3 != 2)
            rid = await pg.evaluate(ANS, good)
            assert not await pg.is_disabled('#trilock'), f'lock disabled {rid}'
            await pg.click('#trilock')
            hit = await pg.evaluate('TG.res[TG.i].hit')
            if hit != good: bad += 1; print('scoring mismatch', rid, good, hit)
        played.append(rid)
        rats = await pg.evaluate("document.querySelectorAll('#trires .ro').length")
        src = await pg.evaluate("!!document.querySelector('#trires .srcl')")
        if rats < 4 or not src: print('rationale missing', rid, rats, src); bad += 1
        if await over(): ovf += 1; print('overflow', rid)
        if k < 3: await pg.screenshot(path=f'shots/triage_r{k}_fb_{tag}.png', full_page=True)
        await pg.click('#trinext'); await pg.wait_for_timeout(60)
    await pg.wait_for_timeout(200)
    end = await pg.inner_text('#trib')
    assert 'shift complete' in end.lower()
    best = await pg.evaluate("localStorage.getItem('n316e4:tribest')")
    misses = await pg.evaluate("document.querySelectorAll('.tri-miss').length")
    await pg.evaluate("document.querySelectorAll('.tri-miss').forEach(d=>d.open=true)")
    if await over(): ovf += 1; print('overflow end')
    await pg.screenshot(path=f'shots/triage_end_{tag}.png', full_page=True)
    # replay missed
    await pg.click('text=/Replay \\d+ missed/'); await pg.wait_for_timeout(200)
    rn = await pg.evaluate('TG.q.length')
    for k in range(rn):
        await pg.evaluate(ANS, True); await pg.click('#trilock'); await pg.click('#trinext'); await pg.wait_for_timeout(40)
    end2 = await pg.inner_text('#trib')
    # chapter filter
    counts = {}
    for f in ['50', '51', '21']:
        await pg.evaluate(f"TG=null;setFilter('{f}')"); await pg.wait_for_timeout(100)
        await pg.click('#tristart'); counts[f] = await pg.evaluate('[TG.q.length,TG.q.every(r=>r.ch==="%s")]' % f)
    await pg.evaluate("TG=null;setFilter('all')")
    # navigating away stops the game
    await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(200)
    print(tag, 'rounds', n, 'played', len(set(played)), 'misses', misses, 'best', best, 'replayed', rn,
          'replay-clean', 'No misses' in end2, 'filter', counts, 'overflow', ovf, 'bad', bad, 'errors', errs)
    await pg.close()
    return not errs and not ovf and not bad and len(set(played)) == 30

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ok1 = await run(b, 1512, 860, 'light', 'desk')
        ok2 = await run(b, 390, 844, 'dark', 'phone')
        await b.close()
        print('PASS' if ok1 and ok2 else 'FAIL'); sys.exit(0 if ok1 and ok2 else 1)
asyncio.run(main())
