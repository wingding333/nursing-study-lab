#!/usr/bin/env python3
"""Plays every mock exam to the end and reports page errors, console errors and reload loss. Usage: python3 tools/play_mock_crash.py [explore]"""
import asyncio, sys, random
from _serve import SERVE
from playwright.async_api import async_playwright
URL = SERVE + '/dist/index.html#mock'
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox']); ctx = await b.new_context(viewport={'width': 1280, 'height': 800}); pg = await ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append('PAGEERR ' + str(e))); pg.on('console', lambda m: errs.append('CONSOLE ' + m.text) if m.type == 'error' else None)
        await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
        await pg.goto(URL); await pg.wait_for_timeout(800)
        if len(sys.argv) > 1:
            fm = await pg.evaluate("(()=>{const o={};MKX.forEach(q=>{if(!o[q.fmt])o[q.fmt]=q.id});return o})()"); print(fm)
            for f, qid in fm.items():
                await pg.evaluate("(id)=>{const h=document.createElement('div');h.id='tst';document.body.appendChild(h);renderQ(MKX.find(x=>x.id===id),h,{})}", qid)
                print(f, await pg.evaluate("[...document.querySelectorAll('#tst button, #tst input, #tst select')].map(e=>e.tagName+'.'+(e.className||'')+':'+(e.textContent||e.type||'').trim().slice(0,24)).slice(0,14)"))
                await pg.evaluate("document.getElementById('tst').remove()")
        ANS = '''()=>{const h=document.querySelector('#mkq');if(!h)return 'nohost';
          const pick=a=>a[Math.floor(Math.random()*a.length)];
          h.querySelectorAll('.dd').forEach(s=>{if(s.options.length>1){s.selectedIndex=1+Math.floor(Math.random()*(s.options.length-1));s.dispatchEvent(new Event('change',{bubbles:true}))}});
          const n=h.querySelector('.numin');if(n){n.value='3';n.dispatchEvent(new Event('input',{bubbles:true}))}
          const cells=[...h.querySelectorAll('.cell')];if(cells.length)for(let i=0;i<cells.length;i+=2)cells[i].click();
          const opts=[...h.querySelectorAll('.opt,.hlx')];if(opts.length){if(h.querySelector('[class*=bow]'))opts.forEach(x=>x.click());else{const k=1+Math.floor(Math.random()*2);for(let i=0;i<k;i++)pick(opts).click()}}
          const sub=h.querySelector('.sub');if(!sub)return 'nosub';sub.click();return 'ok'}'''
        NEXT = "()=>{const b=[...document.querySelectorAll('#mkq .pager .btn.primary')][0];if(!b)return false;b.click();return true}"
        kinds = [('all',"mkStart(false)"),('ch50',"mkStart(false,'50')"),('ch51',"mkStart(false,'51')"),('ch21',"mkStart(false,'21')"),('quick',"mkStart(true)")]
        for name, start in kinds:
            await pg.goto(URL); await pg.wait_for_timeout(300); await pg.evaluate(start); await pg.wait_for_timeout(300)
            n = await pg.evaluate("MKS.list.length"); bad = []
            for i in range(n):
                r = await pg.evaluate(ANS)
                if r != 'ok': bad.append((i, r))
                ok = await pg.evaluate(NEXT)
                for _ in range(8):
                    if ok: break
                    await pg.evaluate("()=>{const h=document.querySelector('#mkq');h.querySelectorAll('.opt.on,.hlx.on,.cell.on').forEach(x=>x.click())}"); await pg.evaluate(ANS); ok = await pg.evaluate(NEXT)
                if not ok: bad.append((i, 'nonext'))
            await pg.wait_for_timeout(200)
            rev = await pg.evaluate("[document.querySelectorAll('.mk-rev').length, !!document.querySelector('.mk-score'), document.querySelectorAll('.mk-rev .rorat').length, document.querySelectorAll('.mk-rev .pager').length, !!localStorage.getItem('n316e4:mkprog') && localStorage.getItem('n316e4:mkprog')!=='null']")
            if rev[0] != n or rev[2] < n or rev[3] or rev[4]: bad.append(('review', rev))
            print(name, 'n', n, 'bad', bad[:5], 'review', rev, 'errs', len(errs))
        # reload mid-exam must resume with saved answers
        await pg.goto(URL); await pg.wait_for_timeout(300); await pg.evaluate("mkStart(true)"); await pg.wait_for_timeout(300)
        for i in range(7):
            for _ in range(9):
                await pg.evaluate(ANS)
                if await pg.evaluate(NEXT): break
                await pg.evaluate("()=>{document.querySelectorAll('#mkq .opt.on,#mkq .hlx.on,#mkq .cell.on').forEach(x=>x.click())}")
        await pg.reload(); await pg.wait_for_timeout(800)
        card = await pg.evaluate("!!document.querySelector('.mk-resume')"); await pg.evaluate("mkResume()"); await pg.wait_for_timeout(400)
        st = await pg.evaluate("[MKS.i, Object.keys(MKS.res).length, MKS.list.length, document.querySelector('.mk-top')?document.querySelector('.mk-top').innerText:'']")
        print('resume card', card, 'state after reload', st)
        for i in range(st[0], st[2]):
            for _ in range(9):
                await pg.evaluate(ANS)
                if await pg.evaluate(NEXT): break
                await pg.evaluate("()=>{document.querySelectorAll('#mkq .opt.on,#mkq .hlx.on,#mkq .cell.on').forEach(x=>x.click())}")
        await pg.wait_for_timeout(300)
        print('post-resume review', await pg.evaluate("[document.querySelectorAll('.mk-rev').length, document.querySelectorAll('.mk-rev .rorat').length]"))
        # two-tap end exam
        await pg.evaluate("mkStart(true)"); await pg.wait_for_timeout(200)
        await pg.evaluate("document.querySelector('.mk-top .btn').click()"); await pg.evaluate("document.querySelector('.mk-top .btn').click()"); await pg.wait_for_timeout(300)
        print('end exam early shows score', await pg.evaluate("!!document.querySelector('.mk-score')"))
        await b.close(); print('errors', errs[:10])
asyncio.run(main())
