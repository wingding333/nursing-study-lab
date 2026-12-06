"""Glossary + tap-a-term + search regression (backlog #11).
Runs at 1512x860 light and 390x844 dark. Checks: inline terms on a guide topic, popover open/Esc close, no terms inside answer
options, glossary list/filter/chapter chip/deep link, global search groups + keyboard Enter to a term and to a single question
(#qx-), mock exam has no underlines, underline toggle off. Fails (exit 1) on any page/console error (sandbox
ERR_TUNNEL_CONNECTION_FAILED ignored), horizontal overflow or popover outside the viewport. Saves shots/gloss_after_*.png.
Run from repo root after python3 tools/build.py."""
import asyncio, sys, os
from _serve import SERVE
from playwright.async_api import async_playwright

URL = SERVE+'/dist/index.html'
os.makedirs('shots', exist_ok=True)
FAILS = []

def check(cond, msg):
    print(('ok   ' if cond else 'FAIL ') + msg)
    if not cond: FAILS.append(msg)

async def run(p, tag, w, h, scheme):
    b = await p.chromium.launch(args=['--no-sandbox'])
    pg = await b.new_page(viewport={'width': w, 'height': h}, color_scheme=scheme, has_touch=(w < 600))
    errs = []
    pg.on('pageerror', lambda e: errs.append('page: ' + str(e)))
    pg.on('console', lambda m: m.type == 'error' and 'ERR_TUNNEL' not in m.text and errs.append('console: ' + m.text))
    await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');" + ("localStorage.setItem('n316e4:theme','\"dark\"');" if scheme == 'dark' else ''))
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
    await pg.goto(URL + '#home'); await pg.wait_for_timeout(400)
    rail = await pg.evaluate("!!document.querySelector('nav.rail button[data-v=glossary]')")
    check(rail, f'{tag} rail has Glossary button')

    # guide topic: inline terms + popover
    tid = await pg.evaluate("(G.find(t=>/ascites|paracentesis/i.test(t.body))||G[0]).id")
    await pg.evaluate(f"location.hash='topic-{tid}'"); await pg.wait_for_timeout(500)
    n = await pg.evaluate("document.querySelectorAll('#main .gl-t').length")
    check(n >= 3, f'{tag} topic {tid} has inline terms ({n})')
    dup = await pg.evaluate("(()=>{const s=[...document.querySelectorAll('#main .gl-t')].map(x=>x.dataset.g);return s.length-new Set(s).size})()")
    check(dup == 0, f'{tag} first occurrence only (dups {dup})')
    t = pg.locator('#main .gbody .gl-t').first
    await t.scroll_into_view_if_needed(); await t.click(); await pg.wait_for_timeout(300)
    vis = await pg.evaluate("(()=>{const p=document.querySelector('.gl-pop');if(!p||p.hidden)return null;const r=p.getBoundingClientRect();return {l:r.left,r:r.right,t:r.top,b:r.bottom,txt:p.textContent.length,why:!!p.querySelector('.gl-why')}})()")
    check(vis is not None and vis['txt'] > 20, f'{tag} popover opens with definition')
    if vis: check(vis['l'] >= 0 and vis['r'] <= w and vis['t'] >= 0 and vis['b'] <= h, f'{tag} popover inside viewport {vis}')
    await pg.screenshot(path=f'shots/gloss_after_tooltip_{tag}.png')
    await pg.keyboard.press('Escape'); await pg.wait_for_timeout(150)
    hid = await pg.evaluate("document.querySelector('.gl-pop').hidden")
    check(hid, f'{tag} Esc closes popover')
    # keyboard open
    await pg.evaluate("document.querySelector('#main .gl-t').focus()"); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(200)
    check(not await pg.evaluate("document.querySelector('.gl-pop').hidden"), f'{tag} Enter opens popover from keyboard')
    await pg.keyboard.press('Escape')

    # quiz: never inside options / rationales; stem popover hides the "why" line
    await pg.evaluate("location.hash='quiz'"); await pg.wait_for_timeout(300)
    await pg.evaluate("qbStart('all')"); await pg.wait_for_timeout(400)
    bad = 0; stemhits = 0
    for i in range(12):
        bad += await pg.evaluate("document.querySelectorAll('#main .opt .gl-t,#main .qbody .gl-t,#main .qres .gl-t').length")
        stemhits += await pg.evaluate("document.querySelectorAll('#main .stem .gl-t').length")
        await pg.evaluate("QBS.i++;qbShow()"); await pg.wait_for_timeout(120)
    check(bad == 0, f'{tag} no terms inside answer options/rationales ({bad})')
    check(stemhits > 0, f'{tag} question stems get terms ({stemhits} over 12 items)')
    if stemhits:
        await pg.evaluate("(()=>{for(let k=0;k<40;k++){if(document.querySelector('#main .stem .gl-t'))return;QBS.i++;qbShow()}})()"); await pg.wait_for_timeout(200)
        s = pg.locator('#main .stem .gl-t').first
        if await s.count():
            await s.scroll_into_view_if_needed(); await s.click(); await pg.wait_for_timeout(250)
            why = await pg.evaluate("!!document.querySelector('.gl-pop:not([hidden]) .gl-why')")
            check(not why, f'{tag} stem popover shows definition only (no "why it matters")')
            await pg.screenshot(path=f'shots/gloss_after_stem_{tag}.png'); await pg.keyboard.press('Escape')

    # mock exam: no underlines
    await pg.evaluate("location.hash='mock'"); await pg.wait_for_timeout(300)
    await pg.evaluate("mkStart(true)"); await pg.wait_for_timeout(600)
    mk = await pg.evaluate("document.querySelectorAll('#main .gl-t').length")
    stems = await pg.evaluate("document.querySelectorAll('#main .stem').length")
    check(stems > 0 and mk == 0, f'{tag} mock exam has no underlines (stems {stems}, terms {mk})')

    # glossary view
    await pg.evaluate("location.hash='glossary'"); await pg.wait_for_timeout(700)
    cards = await pg.evaluate("document.querySelectorAll('.gl-card').length")
    total = await pg.evaluate("GLOSS.length")
    check(cards == total and total >= 150, f'{tag} glossary lists all {total} terms ({cards})')
    await pg.screenshot(path=f'shots/gloss_after_list_{tag}.png')
    await pg.fill('#glq', 'varic'); await pg.wait_for_timeout(250)
    f = await pg.evaluate("[...document.querySelectorAll('.gl-card')].map(c=>c.textContent.toLowerCase().includes('varic'))")
    check(len(f) >= 1 and all(f), f'{tag} filter "varic" -> {len(f)} matching cards')
    await pg.fill('#glq', 'zzqx'); await pg.wait_for_timeout(250)
    check(await pg.evaluate("!!document.querySelector('.gl-empty')"), f'{tag} empty state shown')
    await pg.fill('#glq', ''); await pg.wait_for_timeout(200)
    await pg.click('.gl-chips button[data-c="21"]'); await pg.wait_for_timeout(250)
    ok21 = await pg.evaluate("[...document.querySelectorAll('.gl-card')].every(c=>c.querySelector('.pill.c21'))")
    n21 = await pg.evaluate("document.querySelectorAll('.gl-card').length")
    check(ok21 and n21 > 20, f'{tag} Ch 21 chip filters ({n21})')
    await pg.screenshot(path=f'shots/gloss_after_ch21_{tag}.png')
    await pg.click('.gl-chips button[data-c="all"]'); await pg.wait_for_timeout(150)
    await pg.evaluate("location.hash='glossary-eschar'"); await pg.wait_for_timeout(600)
    fl = await pg.evaluate("(()=>{const c=document.getElementById('gl-eschar');if(!c)return null;const r=c.getBoundingClientRect();return {flash:c.classList.contains('flash'),inview:r.top<innerHeight&&r.bottom>0}})()")
    check(fl and fl['flash'] and fl['inview'], f'{tag} deep link #glossary-eschar flashes card in view {fl}')
    ov = await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
    check(not ov, f'{tag} no horizontal overflow on glossary')

    # search: term + question, keyboard
    await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(300)
    await pg.evaluate("openSearch()"); await pg.wait_for_timeout(150)
    await pg.fill('#sq', 'lipase'); await pg.wait_for_timeout(450)
    groups = await pg.evaluate("[...document.querySelectorAll('#sres .sr-g')].map(g=>g.firstChild.textContent)")
    check('Glossary' in groups and 'Questions' in groups, f'{tag} search groups {groups}')
    leak = await pg.evaluate("[...document.querySelectorAll('#sres .sr-it')].filter(b=>/mockrun|qx-mk/.test(b.getAttribute('onclick'))).length")
    check(leak == 0, f'{tag} search excludes mock items')
    await pg.screenshot(path=f'shots/gloss_after_search_{tag}.png')
    await pg.keyboard.press('Enter'); await pg.wait_for_timeout(700)
    hsh = await pg.evaluate("location.hash")
    check(hsh == '#glossary-lipase', f'{tag} Enter opens top hit (term) -> {hsh}')
    await pg.evaluate("openSearch()"); await pg.wait_for_timeout(150)
    await pg.fill('#sq', 'pancrelipase meal'); await pg.wait_for_timeout(450)
    idx = await pg.evaluate("[...document.querySelectorAll('#sres .sr-it')].findIndex(b=>/qx-/.test(b.getAttribute('onclick')))")
    check(idx >= 0, f'{tag} question hit present ({idx})')
    if idx >= 0:
        await pg.evaluate("document.getElementById('sq').focus()")
        for _ in range(idx): await pg.keyboard.press('ArrowDown')
        await pg.keyboard.press('Enter'); await pg.wait_for_timeout(700)
        hsh = await pg.evaluate("location.hash"); q = await pg.evaluate("!!document.querySelector('#qxhost .q')")
        check(hsh.startswith('#qx-') and q, f'{tag} ArrowDown+Enter opens single question {hsh}')
        await pg.screenshot(path=f'shots/gloss_after_qx_{tag}.png')

    # toggle off
    await pg.evaluate("location.hash='glossary'"); await pg.wait_for_timeout(400)
    await pg.click('.gl-toggle input'); await pg.wait_for_timeout(100)
    await pg.evaluate(f"location.hash='topic-{tid}'"); await pg.wait_for_timeout(500)
    off = await pg.evaluate("document.querySelectorAll('#main .gl-t').length")
    check(off == 0, f'{tag} toggle off removes underlines ({off})')
    await pg.evaluate("localStorage.setItem('n316e4:glossOn','true')")

    check(not errs, f'{tag} no page/console errors {errs[:3]}')
    await b.close()

async def main():
    async with async_playwright() as p:
        await run(p, 'desk', 1512, 860, 'light')
        await run(p, 'phone', 390, 844, 'dark')
    print('FAILS', len(FAILS))
    for f in FAILS: print(' -', f)
    sys.exit(1 if FAILS else 0)

asyncio.run(main())
