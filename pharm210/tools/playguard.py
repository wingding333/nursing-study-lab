"""Guard (casual copy deterrents) regression. Run from repo root: python3 tools/playguard.py
Checks at 1512x860 light and 390x844 dark: user-select on question stems, copy/cut/contextmenu blocked on content but allowed in
inputs/search/glossary, shortcuts blocked outside inputs and allowed inside, Ctrl+K search still works, Tab navigation unaffected,
cram-sheet download still saves (and the saved file carries no guard attribute), @media print hides question content, n210e4:guard=off
disables everything, no horizontal overflow, 0 page/console errors (ERR_TUNNEL_CONNECTION_FAILED ignored)."""
import asyncio, sys
from _serve import SERVE
from playwright.async_api import async_playwright

FAILS = []
def check(c, m):
    if not c:
        FAILS.append(m); print('FAIL', m)

INIT = """localStorage.setItem('n210e4:intrOn','false');
window.__saved=null;
window.claude={use:async()=>({save:async o=>{window.__saved={filename:o.filename,len:(o.data||'').length,guard:/<html[^>]*data-guard/.test(o.data||''),theme:(o.data||'').slice(0,200)}}})};"""

EV = """(sel)=>{const t=document.querySelector(sel);if(!t)return null;const out={};
 const mk=(type)=>{const e=new Event(type,{bubbles:true,cancelable:true});t.dispatchEvent(e);return e.defaultPrevented};
 out.copy=mk('copy');out.cut=mk('cut');out.ctx=mk('contextmenu');
 const key=(o)=>{const e=new KeyboardEvent('keydown',Object.assign({bubbles:true,cancelable:true},o));t.dispatchEvent(e);return e.defaultPrevented};
 out.f12=key({key:'F12'});out.cs=key({key:'s',ctrlKey:true});out.cp=key({key:'p',ctrlKey:true});out.cu=key({key:'u',ctrlKey:true});
 out.cmds=key({key:'s',metaKey:true});out.csi=key({key:'I',ctrlKey:true,shiftKey:true});out.csj=key({key:'J',ctrlKey:true,shiftKey:true});
 out.csc=key({key:'C',ctrlKey:true,shiftKey:true});out.plain=key({key:'a'});out.ctrlc=key({key:'c',ctrlKey:true});return out}"""

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        for w, h, sch, n in [(1512, 860, 'light', 'desk'), (390, 844, 'dark', 'phone')]:
            pg = await b.new_page(viewport={'width': w, 'height': h}, color_scheme=sch)
            errs = []
            await pg.add_init_script(INIT)
            pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'ERR_TUNNEL_CONNECTION_FAILED' not in m.text else None)
            await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
            await pg.goto(SERVE+'/dist/index.html#home'); await pg.wait_for_timeout(500)
            check(await pg.evaluate("document.documentElement.getAttribute('data-guard')") == 'on', f'{n}: data-guard on by default')
            # quiz content
            await pg.click('.ms-go'); await pg.wait_for_timeout(400)
            stem = '#spq .stem'
            check(await pg.query_selector(stem) is not None, f'{n}: no question stem found')
            us = await pg.evaluate("s=>getComputedStyle(document.querySelector(s)).userSelect", stem)
            check(us == 'none', f'{n}: stem user-select is {us}')
            r = await pg.evaluate(EV, stem)
            for k in ['copy', 'cut', 'ctx', 'f12', 'cs', 'cp', 'cu', 'cmds', 'csi', 'csj', 'csc']:
                check(r and r[k] is True, f'{n}: {k} not blocked on stem')
            check(r and r['plain'] is False and r['ctrlc'] is False, f'{n}: plain keys / ctrl+c keydown wrongly blocked')
            # question still answerable (touch/click unaffected)
            await pg.evaluate("document.querySelector('#spq .qbody .opt')&&document.querySelector('#spq .qbody .opt').click()")
            # search box: allowed
            await pg.keyboard.press('Control+k'); await pg.wait_for_timeout(250)
            focused = await pg.evaluate("document.activeElement&&document.activeElement.id")
            check(focused == 'sq', f'{n}: Ctrl+K did not focus search (active={focused})')
            check(await pg.evaluate("getComputedStyle(document.getElementById('sq')).userSelect") != 'none', f'{n}: search input not selectable')
            r2 = await pg.evaluate(EV, '#sq')
            for k in ['copy', 'cut', 'ctx', 'f12', 'cs', 'cp', 'cu', 'csi']:
                check(r2 and r2[k] is False, f'{n}: {k} wrongly blocked in search input')
            await pg.keyboard.type('parkland'); await pg.wait_for_timeout(300)
            check(await pg.evaluate("document.getElementById('sq').value") == 'parkland', f'{n}: cannot type in search')
            await pg.keyboard.press('Escape')
            # glossary view allows selection and menus
            await pg.evaluate("location.hash='glossary'"); await pg.wait_for_timeout(500)
            gsel = '.gl-card' if await pg.query_selector('.gl-card') else '.gl-head'
            check(await pg.evaluate("s=>getComputedStyle(document.querySelector(s)).userSelect", gsel) == 'text', f'{n}: glossary not selectable')
            r3 = await pg.evaluate(EV, gsel)
            check(r3 and r3['copy'] is False and r3['ctx'] is False, f'{n}: glossary copy/contextmenu wrongly blocked')
            # keyboard navigation unaffected
            await pg.evaluate("document.activeElement&&document.activeElement.blur()")
            a0 = await pg.evaluate("document.activeElement&&document.activeElement.tagName+'#'+document.activeElement.id")
            await pg.keyboard.press('Tab'); await pg.keyboard.press('Tab')
            a1 = await pg.evaluate("document.activeElement&&document.activeElement.tagName+'#'+document.activeElement.id")
            check(a0 != a1 and a1 not in (None, 'BODY#'), f'{n}: Tab navigation not moving focus ({a0} -> {a1})')
            # cram download still works
            await pg.evaluate("location.hash='cram'"); await pg.wait_for_timeout(700)
            btn = await pg.query_selector('.crdl')
            check(btn is not None and await btn.is_visible(), f'{n}: cram Download button not visible')
            if btn:
                await btn.click(); await pg.wait_for_timeout(600)
                sv = await pg.evaluate("window.__saved")
                check(sv and sv['filename'] == 'exam4-cram-sheet.html' and sv['len'] > 5000, f'{n}: cram save failed {sv}')
                check(sv and sv['guard'] is False, f'{n}: saved cram file carries data-guard')
            # print media hides question content, keeps guides
            await pg.evaluate("location.hash='home'"); await pg.wait_for_timeout(300)
            await pg.evaluate("location.hash='quiz'"); await pg.wait_for_timeout(500)
            await pg.emulate_media(media='print')
            vis = await pg.evaluate("[...document.querySelectorAll('#main .q,#main .stem,#main .opt')].filter(e=>getComputedStyle(e).display!=='none').length")
            tot = await pg.evaluate("document.querySelectorAll('#main .q,#main .stem,#main .opt').length")
            check(vis == 0, f'{n}: {vis}/{tot} question nodes visible in print')
            await pg.emulate_media(media='screen')
            # off switch
            await pg.evaluate("localStorage.setItem('n210e4:guard','off');LabGuard.apply()")
            check(await pg.evaluate("document.documentElement.hasAttribute('data-guard')") is False, f'{n}: attribute remains when off')
            r4 = await pg.evaluate(EV, 'body')
            check(r4 and not any(r4[k] for k in ['copy', 'ctx', 'f12', 'cs', 'csi']), f'{n}: still blocking when off {r4}')
            await pg.evaluate("localStorage.setItem('n210e4:guard','on');LabGuard.apply()")
            check(await pg.evaluate("document.documentElement.getAttribute('data-guard')") == 'on', f'{n}: cannot re-enable')
            ov = await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
            check(not ov, f'{n}: horizontal overflow')
            check(errs == [], f'{n}: errors {errs}')
            print(n, 'ok' if not FAILS else 'see fails', 'errors', errs)
            await pg.close()
        await b.close()
    print('FAILS', len(FAILS))
    sys.exit(1 if FAILS else 0)
asyncio.run(main())
