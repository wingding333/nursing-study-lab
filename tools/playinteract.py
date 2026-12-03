"""Interactive practice (#interact) regression: order / hotspots / match / branching flow.
Run from repo root after `python3 tools/build.py`; needs /home/claude/hub -> repo symlink (dist is loaded from file://).
Plays EVERY set in all four modes at 1512x860 light and 390x844 dark, plus calm mode and prefers-reduced-motion, and checks:
 - 0 page errors / console errors (sandbox ERR_TUNNEL_CONNECTION_FAILED ignored), no horizontal overflow on any screen
 - order: shuffled start, up/down buttons, keyboard (arrow on grip), real mouse drag, exact-position scoring, why text after check
 - hotspots: every zone is hit-testable by a real mouse click at a point on its shape (no zone shadowed by another), wrong tap
   marks the zone and does not advance, correct tap shows the explanation, first-try scoring
 - match: left/right text really pair, wrong pairing resets streak, timer runs, best time stored, summary
 - flow: vitals panel shows the narrative numbers, best path = 100%, worst path = low and 'Harmful', timer expiry picks the
   passive choice (Playwright clock), timed toggle
 - data sanity: every node has exactly one best choice, next ids exist, zone ids exist, counts within spec
 - fx collision: each new item's fx tag is compared with every pool fx tag (token Jaccard); >= 0.45 fails
 - calm / reduced motion: no shake class, no FLIP inline transitions
Saves screenshots to shots/interact_after_*.png. Run test scripts one at a time (parallel runs cause false timing failures)."""
import asyncio, os, sys
from playwright.async_api import async_playwright

URL = 'file:///home/claude/hub/dist/index.html'
os.makedirs('shots', exist_ok=True)
FAILS = []
IGN = ('ERR_TUNNEL_CONNECTION_FAILED', 'fonts.googleapis', 'net::ERR_FAILED')  # ERR_FAILED = our own aborted font request


def check(cond, msg):
    if not cond:
        FAILS.append(msg)
        print('FAIL', msg)


POINT = """(z)=>{const g=document.querySelector('.ix-svg [data-z="'+z+'"]');if(!g)return null;g.scrollIntoView({block:'center'});
 const h=g.querySelector('.ix-hit');const svg=g.ownerSVGElement;let x,y;
 if(h.tagName==='path'){const L=h.getTotalLength();const p=h.getPointAtLength(L*0.5);x=p.x;y=p.y}
 else if(h.tagName==='rect'){x=+h.getAttribute('x')+ +h.getAttribute('width')/2;y=+h.getAttribute('y')+ +h.getAttribute('height')/2}
 else{x=+h.getAttribute('cx');y=+h.getAttribute('cy')}
 const pt=svg.createSVGPoint();pt.x=x;pt.y=y;const s=pt.matrixTransform(svg.getScreenCTM());
 const top=document.elementFromPoint(s.x,s.y);const hit=top&&top.closest('[data-z]');return [s.x,s.y,hit?hit.dataset.z:null]}"""


async def new_page(b, w, h, scheme, reduced=False, clock=False):
    ctx = await b.new_context(viewport={'width': w, 'height': h}, color_scheme=scheme,
                              reduced_motion='reduce' if reduced else 'no-preference')
    pg = await ctx.new_page()
    errs = []
    pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
    pg.on('console', lambda m: errs.append('console: ' + m.text) if m.type == 'error' and not any(i in m.text for i in IGN) else None)
    await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort())
    if clock:
        await pg.clock.install()
    await pg.goto(URL + '#interact')
    await pg.wait_for_timeout(500)
    return pg, errs


async def go(pg, hash_):
    await pg.evaluate(f"location.hash='{hash_}'")
    await pg.wait_for_timeout(250)


async def overflow(pg, tag, label):
    ok = await pg.evaluate("(()=>{const m=document.querySelector('#main');return document.documentElement.scrollWidth<=innerWidth+1&&m.scrollWidth<=m.clientWidth+1})()")
    check(ok, f'{tag} horizontal overflow: {label}')


async def xp(pg):
    return await pg.evaluate("Gx.S.xp")


async def order_ids(pg):
    return await pg.evaluate("[...document.querySelectorAll('.ix-card')].map(c=>+c.dataset.i)")


async def solve_order(pg, n):
    for pos in range(n):
        for _ in range(n):
            ids = await order_ids(pg)
            at = ids.index(pos)
            if at <= pos:
                break
            await pg.click(f'.ix-card[data-i="{pos}"] [data-d="-1"]')
            await pg.wait_for_timeout(40)


async def test_order(pg, tag, desk):
    await go(pg, 'interact-order')
    ids = await pg.evaluate("IX.order.map(s=>s.id)")
    check(await pg.locator('.ix-set').count() == len(ids), f'{tag} order set list count')
    await overflow(pg, tag, 'order sets')
    await pg.screenshot(path=f'shots/interact_after_order_sets_{tag}.png')
    for k, sid in enumerate(ids):
        await pg.click(f'.ix-set[data-id="{sid}"]')
        await pg.wait_for_timeout(150)
        n = await pg.evaluate(f"IX.order[{k}].steps.length")
        check(await pg.locator('.ix-card').count() == n, f'{tag} order {sid} card count')
        start = await order_ids(pg)
        check(start != list(range(n)), f'{tag} order {sid} starts shuffled')
        await overflow(pg, tag, f'order {sid}')
        if k == 0:
            await pg.screenshot(path=f'shots/interact_after_order_play_{tag}.png')
            # keyboard: arrow down on the first card's grip moves it one place
            first = start[0]
            await pg.focus(f'.ix-card[data-i="{first}"] .ix-grip')
            await pg.keyboard.press('ArrowDown')
            await pg.wait_for_timeout(300)
            now = await order_ids(pg)
            check(now.index(first) == 1, f'{tag} order keyboard ArrowDown moves card (got {now.index(first)})')
            await pg.keyboard.press('ArrowUp')
            await pg.wait_for_timeout(300)
            check((await order_ids(pg)).index(first) == 0, f'{tag} order keyboard ArrowUp moves card back')
        if k == 2:
            # real mouse drag: first card dragged down past the third card's midpoint -> index 2
            ids0 = await order_ids(pg)
            g0 = await pg.locator('.ix-card').nth(0).locator('.ix-grip').bounding_box()
            c2 = await pg.locator('.ix-card').nth(2).bounding_box()
            await pg.mouse.move(g0['x'] + g0['width'] / 2, g0['y'] + g0['height'] / 2)
            await pg.mouse.down()
            sy = g0['y'] + g0['height'] / 2
            ty = c2['y'] + c2['height'] * 0.75
            for s in range(1, 9):
                await pg.mouse.move(g0['x'] + g0['width'] / 2, sy + (ty - sy) * s / 8)
                await pg.wait_for_timeout(30)
            await pg.screenshot(path=f'shots/interact_after_order_drag_{tag}.png')
            await pg.mouse.up()
            await pg.wait_for_timeout(350)
            ids1 = await order_ids(pg)
            check(ids1.index(ids0[0]) == 2, f'{tag} order mouse drag lands at index 2 (got {ids1.index(ids0[0])})')
            check(sorted(ids1) == list(range(n)), f'{tag} order drag keeps all cards')
            nums = await pg.evaluate("[...document.querySelectorAll('.ix-n')].map(e=>+e.textContent)")
            check(nums == list(range(1, n + 1)), f'{tag} order numbers renumbered after drag')
            check(await pg.evaluate("!document.querySelector('.ix-card.drag')"), f'{tag} order drag class cleared')
        x0 = await xp(pg)
        if k == 1:
            # wrong on purpose (still shuffled): expect bad cards and the correct order afterwards
            await pg.click('[data-act=check]')
            await pg.wait_for_timeout(700)
            check(await pg.locator('.ix-card.bad').count() >= 1, f'{tag} order {sid} wrong order shows bad cards')
            await pg.screenshot(path=f'shots/interact_after_order_wrong_{tag}.png', full_page=False)
        else:
            await solve_order(pg, n)
            check(await order_ids(pg) == list(range(n)), f'{tag} order {sid} solved by buttons')
            await pg.click('[data-act=check]')
            await pg.wait_for_timeout(700)
            check(await pg.locator('.ix-card.ok').count() == n, f'{tag} order {sid} all ok when correct')
            check('100%' in await pg.inner_text('.ix-ring'), f'{tag} order {sid} 100% ring')
            if k == 0:
                await pg.screenshot(path=f'shots/interact_after_order_done_{tag}.png')
        check(await order_ids(pg) == list(range(n)), f'{tag} order {sid} list shows correct order after check')
        check(await pg.locator('.ix-why').count() == n, f'{tag} order {sid} why text on every step')
        check(await xp(pg) > x0, f'{tag} order {sid} awards XP')
        await overflow(pg, tag, f'order {sid} result')
        await pg.click('[data-act=sets]')
        await pg.wait_for_timeout(120)


async def test_hot(pg, tag, desk):
    await go(pg, 'interact-hot')
    ids = await pg.evaluate("IX.hot.map(s=>s.id)")
    for bi, sid in enumerate(ids):
        await pg.click(f'.ix-set[data-id="{sid}"]')
        await pg.wait_for_timeout(200)
        zones = await pg.evaluate(f"IX.hot[{bi}].zones.map(a=>a[0])")
        nq = await pg.evaluate(f"IX.hot[{bi}].qs.length")
        await overflow(pg, tag, f'hot {sid}')
        # every zone must be hit-testable at a point on its own shape
        for z in zones:
            r = await pg.evaluate(POINT, z)
            check(r is not None and r[2] == z, f'{tag} hot {sid} zone {z} hit-test (got {None if r is None else r[2]})')
        await pg.evaluate("window.scrollTo(0,0);document.querySelector('#main').scrollTop=0")
        await pg.wait_for_timeout(100)
        await pg.screenshot(path=f'shots/interact_after_hot_{bi}_{tag}.png')
        for j in range(nq):
            z = await pg.evaluate(f"IX.hot[{bi}].qs[{j}].z")
            if j == 0:
                wrong = next(x for x in zones if x != z)
                if desk:
                    r = await pg.evaluate(POINT, wrong)
                    await pg.mouse.click(r[0], r[1])
                else:
                    await pg.click(f'.ix-zc[data-z="{wrong}"]')
                await pg.wait_for_timeout(150)
                check(await pg.evaluate(f"!!document.querySelector('.ix-z[data-z=\"{wrong}\"].bad')"), f'{tag} hot {sid} wrong zone marked')
                check(await pg.evaluate("document.querySelector('#ixfb').classList.contains('bad')"), f'{tag} hot {sid} wrong feedback shown')
                check('prompt 1 of' in (await pg.inner_text('.ix-qn')).lower(), f'{tag} hot {sid} wrong tap does not advance')
                if bi == 0:
                    await pg.screenshot(path=f'shots/interact_after_hot_wrong_{tag}.png')
            if desk or j % 2 == 0:
                r = await pg.evaluate(POINT, z)
                await pg.mouse.click(r[0], r[1])
            else:
                await pg.click(f'.ix-zc[data-z="{z}"]')
            await pg.wait_for_timeout(200)
            check(await pg.evaluate("document.querySelector('#ixfb').classList.contains('ok')"), f'{tag} hot {sid} q{j} correct feedback')
            check(await pg.locator('[data-act=hnext]').count() == 1, f'{tag} hot {sid} q{j} next button')
            if j == 1 and bi == 0:
                await pg.screenshot(path=f'shots/interact_after_hot_correct_{tag}.png')
            if j == nq - 1:
                x0 = await xp(pg)
            await pg.click('[data-act=hnext]')
            await pg.wait_for_timeout(200)
        check('%' in await pg.inner_text('.ix-ring'), f'{tag} hot {sid} summary')
        want = round((nq - 1) / nq * 100)
        check(f'{want}%' in await pg.inner_text('.ix-ring'), f'{tag} hot {sid} first-try score {want}% (wrong tap on q1 costs one)')
        check(await xp(pg) > x0, f'{tag} hot {sid} awards XP')
        if bi == 0:
            await pg.screenshot(path=f'shots/interact_after_hot_done_{tag}.png')
        await overflow(pg, tag, f'hot {sid} result')
        await pg.click('[data-act=sets]')
        await pg.wait_for_timeout(120)


async def test_match(pg, tag):
    await go(pg, 'interact-match')
    ids = await pg.evaluate("IX.match.map(s=>s.id)")
    for k, sid in enumerate(ids):
        await pg.click(f'.ix-set[data-id="{sid}"]')
        await pg.wait_for_timeout(200)
        pairs = await pg.evaluate(f"IX.match[{k}].pairs")
        n = len(pairs)
        for i in (0, n - 1):
            lt = await pg.inner_text(f'.ix-mi[data-side=l][data-pi="{i}"]')
            rt = await pg.inner_text(f'.ix-mi[data-side=r][data-pi="{i}"]')
            check(pairs[i][0] in lt and pairs[i][1] in rt, f'{tag} match {sid} pair {i} text mapping')
        await overflow(pg, tag, f'match {sid}')
        await pg.wait_for_timeout(1300)
        check(await pg.inner_text('#ixmt') != '0:00', f'{tag} match {sid} timer runs')
        # two right, then one wrong, then the rest
        await pg.click('.ix-mi[data-side=l][data-pi="0"]')
        await pg.click('.ix-mi[data-side=r][data-pi="0"]')
        await pg.click('.ix-mi[data-side=l][data-pi="1"]')
        await pg.click('.ix-mi[data-side=r][data-pi="1"]')
        check(await pg.inner_text('#ixms') == '2', f'{tag} match {sid} streak counts to 2')
        await pg.click('.ix-mi[data-side=l][data-pi="2"]')
        await pg.click('.ix-mi[data-side=r][data-pi="3"]')
        await pg.wait_for_timeout(120)
        check(await pg.inner_text('#ixms') == '0', f'{tag} match {sid} wrong pairing resets streak')
        check(await pg.evaluate("!!document.querySelector('.ix-mi.wrong')"), f'{tag} match {sid} wrong pair flagged')
        if k == 0:
            await pg.screenshot(path=f'shots/interact_after_match_wrong_{tag}.png')
        await pg.wait_for_timeout(700)
        x0 = await xp(pg)
        for i in range(2, n):
            await pg.click(f'.ix-mi[data-side=l][data-pi="{i}"]')
            await pg.click(f'.ix-mi[data-side=r][data-pi="{i}"]')
            if k == 0 and i == 3:
                await pg.screenshot(path=f'shots/interact_after_match_play_{tag}.png')
        await pg.wait_for_timeout(800)
        check(await pg.locator('.ix-sum').count() == 1, f'{tag} match {sid} summary after last pair')
        check(await xp(pg) > x0, f'{tag} match {sid} awards XP')
        check(await pg.evaluate(f"(prog=>!!(prog['{sid}']&&prog['{sid}'].bestT>=0))(store.get('ix',{{}}))"), f'{tag} match {sid} best time stored')
        if k == 0:
            await pg.screenshot(path=f'shots/interact_after_match_done_{tag}.png')
        await overflow(pg, tag, f'match {sid} result')
        await pg.click('[data-act=sets]')
        await pg.wait_for_timeout(120)


async def flow_path(pg, k, pick):
    """follow nodes from the first; pick = 'best' | 'worst'; returns list of node ids"""
    seen = []
    while True:
        node = await pg.evaluate("ST_NODE=IXM.test.ST.g.node.id")
        info = await pg.evaluate("(()=>{const nd=IXM.test.ST.g.node;return {sc:nd.ch.map(c=>c.sc)}})()")
        want = 2 if pick == 'best' else 0
        idx = info['sc'].index(want)
        await pg.click(f'.ix-chc[data-i="{idx}"]')
        await pg.wait_for_timeout(120)
        seen.append(node)
        cls = 'ok' if want == 2 else 'bad'
        check(await pg.evaluate(f"!!document.querySelector('.ix-fb.{cls}')"), f'flow {k} {node} feedback class {cls}')
        nxt = await pg.evaluate("IXM.test.ST.g.ans.c.next")
        await pg.click('[data-act=fnext]')
        await pg.wait_for_timeout(150)
        if not nxt:
            return seen


async def test_flow(pg, tag):
    await go(pg, 'interact-flow')
    ids = await pg.evaluate("IX.flow.map(s=>s.id)")
    for k, sid in enumerate(ids):
        await pg.click(f'.ix-set[data-id="{sid}"]')
        await pg.wait_for_timeout(250)
        await overflow(pg, tag, f'flow {sid}')
        check(await pg.locator('.ix-vt').count() == 5, f'{tag} flow {sid} five vital tiles')
        check(await pg.locator('.ix-timer').count() == 1, f'{tag} flow {sid} timer visible when timed')
        if k == 0:
            vt = await pg.evaluate("[...document.querySelectorAll('.ix-vt b')].map(e=>e.textContent)")
            check(vt[:3] == ['118', '124/70', '89'], f'{tag} flow {sid} vitals match narrative (got {vt})')
            check(await pg.evaluate("document.querySelectorAll('.ix-vt')[2].classList.contains('crit')"), f'{tag} flow {sid} SpO2 89 flagged critical')
            await pg.screenshot(path=f'shots/interact_after_flow_play_{tag}.png')
            # timed toggle off/on
            await pg.click('[data-act=timed]')
            await pg.wait_for_timeout(100)
            check(await pg.locator('.ix-timer').count() == 0, f'{tag} flow timed off hides timer')
            await pg.click('[data-act=timed]')
            await pg.wait_for_timeout(100)
        x0 = await xp(pg)
        pick = 'worst' if k == 2 else 'best'
        if k == 0:
            # first choice, then check the vitals moved (SpO2 89 + 3)
            best = (await pg.evaluate("IXM.test.ST.g.node.ch.map(c=>c.sc)")).index(2)
            await pg.click(f'.ix-chc[data-i="{best}"]')
            await pg.wait_for_timeout(200)
            sp = await pg.evaluate("[...document.querySelectorAll('.ix-vt b')].map(e=>e.textContent)[2]")
            check(sp == '92', f'{tag} flow {sid} best choice raises SpO2 to 92 (got {sp})')
            await pg.screenshot(path=f'shots/interact_after_flow_feedback_{tag}.png')
            await pg.click('[data-act=fnext]')
            await pg.wait_for_timeout(150)
        seen = await flow_path(pg, sid, pick)
        n = await pg.evaluate(f"IX.flow[{k}].nodes.length")
        check(len(seen) + (1 if k == 0 else 0) == n or len(seen) == n, f'{tag} flow {sid} walked {len(seen)} nodes of {n}')
        await pg.wait_for_timeout(250)
        txt = await pg.inner_text('.ix-ring')
        if pick == 'best':
            check('100%' in txt, f'{tag} flow {sid} best path scores 100% (got {txt})')
        else:
            check(await pg.evaluate("document.querySelector('.ix-sum').classList.contains('low')"), f'{tag} flow {sid} worst path is low')
        check(await xp(pg) > x0, f'{tag} flow {sid} awards XP')
        check(await pg.locator('.ix-steps li').count() >= 5, f'{tag} flow {sid} debrief lists decisions')
        if k == 0:
            await pg.screenshot(path=f'shots/interact_after_flow_done_{tag}.png')
        if k == 2:
            await pg.screenshot(path=f'shots/interact_after_flow_worst_{tag}.png')
        await overflow(pg, tag, f'flow {sid} debrief')
        await pg.click('[data-act=sets]')
        await pg.wait_for_timeout(120)


async def test_timer_expiry(b):
    pg, errs = await new_page(b, 1512, 860, 'light', clock=True)
    await go(pg, 'interact-flow')
    await pg.click('.ix-set >> nth=0')
    await pg.wait_for_timeout(300)
    await pg.clock.fast_forward(42000)
    await pg.wait_for_timeout(300)
    txt = await pg.inner_text('.ix-fb')
    check('Time ran out' in txt, f'timer expiry picks the passive choice (got "{txt[:60]}")')
    await pg.close()
    check(not errs, f'timer-expiry page errors {errs}')


async def test_calm(b, reduced):
    name = 'reduced-motion' if reduced else 'calm'
    pg, errs = await new_page(b, 1512, 860, 'light', reduced=reduced)
    if not reduced:
        await pg.evaluate("Gx.setCalm(true)")
    await go(pg, 'interact-match')
    await pg.click('.ix-set >> nth=0')
    await pg.wait_for_timeout(200)
    await pg.click('.ix-mi[data-side=l][data-pi="0"]')
    await pg.click('.ix-mi[data-side=r][data-pi="1"]')
    await pg.wait_for_timeout(80)
    check(await pg.evaluate("!document.querySelector('.ix-mi.shake')"), f'{name}: no shake animation')
    check(await pg.evaluate("!!document.querySelector('.ix-mi.wrong')"), f'{name}: wrong pairing still flagged without motion')
    await go(pg, 'interact-order')
    await pg.click('.ix-set >> nth=0')
    await pg.wait_for_timeout(200)
    await pg.click('.ix-card >> nth=1 >> [data-d="-1"]')
    await pg.wait_for_timeout(120)
    check(await pg.evaluate("[...document.querySelectorAll('.ix-card')].every(c=>c.style.transition===''||c.style.transition==='none')"), f'{name}: no FLIP transition on reorder')
    await go(pg, 'interact-flow')
    await pg.click('.ix-set >> nth=0')
    await pg.wait_for_timeout(200)
    if not reduced:
        check(await pg.locator('.ix-timer').count() == 0, f'{name}: timed defaults off in calm mode')
    await pg.close()
    check(not errs, f'{name} page errors {errs}')


async def test_data(pg):
    r = await pg.evaluate("""(()=>{const bad=[];
     IX.order.forEach(s=>{if(s.steps.length<4)bad.push('order '+s.id+' <4 steps');if(!s.fx)bad.push('order '+s.id+' no fx')});
     IX.hot.forEach(s=>{const zs=s.zones.map(a=>a[0]);s.qs.forEach((q,i)=>{if(!zs.includes(q.z))bad.push('hot '+s.id+' q'+i+' zone missing');if(!q.fx)bad.push('hot '+s.id+' q'+i+' no fx')});
       if(s.qs.length<6||s.qs.length>10)bad.push('hot '+s.id+' prompt count '+s.qs.length)});
     IX.match.forEach(s=>{if(s.pairs.length<6||s.pairs.length>10)bad.push('match '+s.id+' pairs '+s.pairs.length);const t=new Set(s.pairs.map(p=>p[0]));if(t.size!==s.pairs.length)bad.push('match '+s.id+' dup term');if(!s.fx)bad.push('match '+s.id+' no fx')});
     IX.flow.forEach(s=>{const ids=new Set(s.nodes.map(n=>n.id));if(s.nodes.length<5||s.nodes.length>8)bad.push('flow '+s.id+' nodes '+s.nodes.length);if(!s.fx)bad.push('flow '+s.id+' no fx');
       s.nodes.forEach(n=>{const b=n.ch.filter(c=>c.sc===2).length;if(b!==1)bad.push('flow '+s.id+' '+n.id+' best count '+b);if(!(n.late>=0&&n.late<n.ch.length))bad.push('flow '+s.id+' '+n.id+' late idx');
         n.ch.forEach(c=>{if(c.next&&!ids.has(c.next))bad.push('flow '+s.id+' '+n.id+' next '+c.next)})})});
     if(IX.order.length<6||IX.order.length>10)bad.push('order set count '+IX.order.length);
     return bad})()""")
    check(not r, f'data sanity: {r}')


async def test_fx(pg):
    """compare every new fx tag with every pool fx tag; high token overlap = repeated tested fact"""
    res = await pg.evaluate("""(()=>{
     const stop=new Set('a an the and or of to in on at for with by is are was be from as that this it its after before not no vs'.split(' '));
     const tok=s=>new Set(String(s).toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\\s+/).filter(w=>w.length>2&&!stop.has(w)));
     const jac=(a,b)=>{let i=0;a.forEach(x=>{if(b.has(x))i++});return i/(a.size+b.size-i||1)};
     const pools={QB,SW,PM,TR,MK,NGN,XQ};const old=[];
     for(const [n,p] of Object.entries(pools))(p||[]).forEach(q=>{const items=q.items?q.items.map((x,i)=>[q.id+'-i'+i,x]):[[q.id,q]];items.forEach(([id,x])=>{if(x.fx)old.push([n+' '+id,tok(x.fx)])})});
     const mine=[];IX.order.forEach(s=>mine.push([s.id,s.fx]));IX.hot.forEach(s=>s.qs.forEach((q,i)=>mine.push([s.id+'-q'+i,q.fx])));IX.match.forEach(s=>mine.push([s.id,s.fx]));IX.flow.forEach(s=>mine.push([s.id,s.fx]));
     const out=[];mine.forEach(([id,fx])=>{const t=tok(fx);let best=0,bid='';old.forEach(([oid,ot])=>{const j=jac(t,ot);if(j>best){best=j;bid=oid}});out.push([id,Math.round(best*100)/100,bid])});
     return {n:mine.length,pool:old.length,top:out.sort((a,b)=>b[1]-a[1]).slice(0,5)}})()""")
    print(f"fx collision: {res['n']} new tags vs {res['pool']} pool tags; nearest:", res['top'])
    for id_, j, oid in res['top']:
        check(j < 0.45, f'fx collision {id_} ~ {oid} Jaccard {j}')


async def test_nav(pg, tag, desk):
    if desk:
        check(await pg.locator('nav.rail button[data-v=interact]').count() == 1, f'{tag} rail has Interactive button')
        await pg.click('nav.rail button[data-v=interact]')
        await pg.wait_for_timeout(250)
        check(await pg.evaluate("document.querySelector('nav.rail button[data-v=interact]').getAttribute('aria-current')==='page'"), f'{tag} rail marks Interactive current')
    else:
        await go(pg, 'more')
        check(await pg.evaluate("[...document.querySelectorAll('.moretile span')].some(s=>s.textContent==='Interactive')"), f'{tag} More grid lists Interactive')
        await go(pg, 'interact')


async def run_viewport(b, w, h, scheme, tag, desk):
    pg, errs = await new_page(b, w, h, scheme)
    await test_data(pg)
    if desk:
        await test_fx(pg)
    await test_nav(pg, tag, desk)
    check(await pg.locator('.ix-mode').count() == 4, f'{tag} hub shows four modes')
    await overflow(pg, tag, 'hub')
    await pg.screenshot(path=f'shots/interact_after_hub_{tag}.png')
    await test_order(pg, tag, desk)
    await test_hot(pg, tag, desk)
    await test_match(pg, tag)
    await test_flow(pg, tag)
    await go(pg, 'interact')
    check(await pg.evaluate("[...document.querySelectorAll('.ix-mdone')].every(e=>/^\\d+\\/\\d+ tried$/.test(e.textContent))"), f'{tag} hub progress labels')
    await pg.screenshot(path=f'shots/interact_after_hub_done_{tag}.png')
    print(tag, 'errors', errs)
    check(not errs, f'{tag} page/console errors {errs}')
    await pg.close()


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        await run_viewport(b, 1512, 860, 'light', 'desk', True)
        await run_viewport(b, 390, 844, 'dark', 'phone', False)
        await test_timer_expiry(b)
        await test_calm(b, False)
        await test_calm(b, True)
        await b.close()
    print('FAILS', len(FAILS))
    for f in FAILS:
        print(' -', f)
    sys.exit(1 if FAILS else 0)


asyncio.run(main())
