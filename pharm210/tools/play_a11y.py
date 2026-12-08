#!/usr/bin/env python3
"""Accessibility audit over every view and common inner states: contrast, 150% overflow, screenshots.
Usage: python3 tools/play_a11y.py [--modes hcy,hcd,hcl] [--ts 100] [--shots DIR] [--views a,b]"""
import asyncio, sys, json, os, argparse
from _serve import SERVE
from playwright.async_api import async_playwright

ap = argparse.ArgumentParser(); ap.add_argument('--modes', default='hcy,hcd,hcl'); ap.add_argument('--ts', default='100'); ap.add_argument('--shots', default=''); ap.add_argument('--views', default=''); ap.add_argument('--read', action='store_true')
A = ap.parse_args()
AUDIT = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'a11y_audit.js')).read()
URL = SERVE + '/dist/index.html'

ANSWER = '''()=>{const h=document.querySelector('main');h.querySelectorAll('.dd').forEach(s=>{if(s.options.length>1){s.selectedIndex=1;s.dispatchEvent(new Event('change',{bubbles:true}))}});
 const n=h.querySelector('.numin');if(n){n.value='3';n.dispatchEvent(new Event('input',{bubbles:true}))}
 const c=[...h.querySelectorAll('.cell')];for(let i=0;i<c.length;i+=2)c[i].click();
 const o=[...h.querySelectorAll('.opt,.hlx')];if(o.length){if(h.querySelector('[class*=bow]'))o.forEach(x=>x.click());else{o[0].click();if(o[1])o[1].click()}}}'''
SUBMIT = "()=>{const s=document.querySelector('main .sub');if(s)s.click()}"
START = "(i)=>{const b=[...document.querySelectorAll('main button:not([disabled]),main [onclick],main a[href^=\"#\"]')].filter(e=>e.offsetParent&&!/download|print|reset|erase|full ?screen|ring a call|end exam/i.test(e.textContent));const x=b[i];if(!x)return false;x.click();return true}"

async def views(pg):
    ids = await pg.evaluate("({t:G.slice(0,1).concat(G.filter(g=>g.ch==='21').slice(0,1)).map(g=>g.id),c:NGN.slice(0,1).map(c=>c.id)})")
    v = ['home', 'guide', 'full', 'compare', 'cram', 'quiz', 'mock', 'ngn', 'sim', 'drills', 'meds', 'triage', 'prio', 'cascade', 'stops', 'cue', 'night', 'redo', 'break', 'burnsim', 'glossary', 'interact', 'rapid', 'sprint', 'flip', 'run', 'more', 'settings']
    return v + ['topic-' + t for t in ids['t']] + ['case-' + c for c in ids['c']]

async def main():
    agg, cagg, errs, mins, over = {}, {}, [], {}, []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--no-sandbox'])
        for tag, vp, touch in [('desk', {'width': 1512, 'height': 860}, False), ('phone', {'width': 390, 'height': 844}, True)]:
            for mode in A.modes.split(','):
                ctx = await b.new_context(viewport=vp, has_touch=touch, is_mobile=touch, reduced_motion='reduce'); pg = await ctx.new_page()
                pg.on('pageerror', lambda e: errs.append(str(e)))
                await pg.add_init_script(f"localStorage.setItem('n210e4:intrOn','false');localStorage.setItem('n210e4:a11yContrast','\"{mode}\"');localStorage.setItem('n210e4:a11yText','{A.ts}');localStorage.setItem('n210e4:a11yRead','{str(A.read).lower()}')")
                await pg.goto(URL); await pg.wait_for_timeout(700)
                vs = A.views.split(',') if A.views else await views(pg)

                async def audit(label, shot=False):
                    r = await pg.evaluate(AUDIT)
                    key = f'{tag}/{mode}'
                    if r['min'] < mins.get(key, (99, ''))[0]: mins[key] = (r['min'], label + ' ' + r['minAt'])
                    for t in r['text']:
                        k = (mode, t['s'], t['g']); a = agg.setdefault(k, [99, 0, label, t['t'], t['fg'], t['bg']]); a[1] += 1
                        if t['r'] < a[0]: a[0] = t['r']
                    for c in r['ctl']:
                        a = cagg.setdefault((mode, c['s']), [99, 0, label]); a[0] = min(a[0], c['r']); a[1] += 1
                    o = await pg.evaluate('''()=>{const m=document.querySelector('main');const bad=[];const W=innerWidth;
                      if(document.documentElement.scrollWidth>W+1)bad.push('page '+document.documentElement.scrollWidth);
                      if(m.scrollWidth>m.clientWidth+1)bad.push('main '+m.scrollWidth+'>'+m.clientWidth);
                      for(const e of document.querySelectorAll('button,.pill,.chip,h1,h2,h3,.opt,.rl,.ro-opt,header.top *,nav.bottom button,nav.rail button')){if(!e.offsetParent)continue;const s=getComputedStyle(e);
                        const clipX=e.scrollWidth>e.clientWidth+2&&s.overflowX!=='visible'&&!/auto|scroll/.test(s.overflowX),clipY=e.scrollHeight>e.clientHeight+3&&s.overflowY==='hidden';
                        const spill=s.overflowX==='visible'&&e.tagName==='BUTTON'&&e.scrollWidth>e.clientWidth+3;
                        const r=e.getBoundingClientRect();let scr=false;for(let q=e.parentElement;q&&q!==m;q=q.parentElement){if(/auto|scroll|hidden/.test(getComputedStyle(q).overflowX))scr=true}
                        if(clipX||clipY||spill||(!scr&&r.width&&r.right>W+2&&r.left<W))bad.push(e.tagName+'.'+e.className+' "'+e.textContent.trim().slice(0,20)+'"'+(clipX?' clipX':clipY?' clipY':spill?' spill':' offR'))}
                      return bad.slice(0,6)}''')
                    for x in o: over.append(f'{tag}/{mode} {label}: {x}')
                    if shot and A.shots: await pg.screenshot(path=f'{A.shots}/{tag}_{mode}_{A.ts}_{label.replace(":", "_")}.png')

                async def go(v):
                    await pg.goto(URL + '#' + v); await pg.reload(); await pg.wait_for_timeout(350)

                for v in vs:
                    await go(v); await audit(v, True)
                    await pg.evaluate(ANSWER); await audit(v + ':sel'); await pg.evaluate(SUBMIT); await pg.wait_for_timeout(60); await audit(v + ':graded')
                    if v in ('settings', 'more'): continue
                    for i in range(int(os.environ.get('STARTS','4'))):
                        await go(v)
                        if not await pg.evaluate(START, i): break
                        await pg.wait_for_timeout(250); await audit(f'{v}:c{i}', i == 0)
                        await pg.evaluate(ANSWER); await audit(f'{v}:c{i}sel', i == 0); await pg.evaluate(SUBMIT); await pg.wait_for_timeout(80); await audit(f'{v}:c{i}graded', i == 0)
                        if await pg.evaluate(START, 1 + i): await pg.wait_for_timeout(250); await audit(f'{v}:c{i}next')
                if not A.views:
                    await go('mock'); await pg.evaluate("mkStart(true)"); await pg.wait_for_timeout(300); await audit('mockrun', True)
                    await pg.evaluate(ANSWER); await audit('mockrun:sel', True); await pg.evaluate(SUBMIT); await audit('mockrun:graded', True)
                    await go('quiz'); await pg.evaluate("(()=>{const m=document.querySelector('main .wrap')||document.querySelector('main');for(const f of ['mc','sata','mx','mxm','cloze','bow','hl','num']){const q=QB.concat(MKX).find(x=>x.fmt===f);if(!q)continue;const h=document.createElement('div');m.appendChild(h);renderQ(q,h,{})}})()")
                    await pg.evaluate(ANSWER); await audit('allfmt:sel', True)
                    await pg.evaluate("document.querySelectorAll('main .sub').forEach(s=>s.click())"); await audit('allfmt:graded', True)
                    await go('home'); await pg.evaluate("Intr.setOn(true);Intr.fire()"); await pg.wait_for_timeout(400); await audit('call', True)
                    await pg.evaluate("(()=>{const b=[...document.querySelectorAll('.callov button')].find(x=>/answer/i.test(x.textContent));if(b)b.click()})()"); await pg.wait_for_timeout(300); await audit('call:answer', True)
                    await pg.evaluate("(()=>{const b=document.querySelector('.callov button:not([disabled])');if(b)b.click()})()"); await pg.wait_for_timeout(300); await audit('call:verdict', True)
                    await go('home'); await pg.evaluate("(()=>{if(innerWidth<761)openSearch();const i=document.querySelector('#sq');i.focus();doSearch('burn')})()"); await pg.wait_for_timeout(200); await audit('search', True)
                await ctx.close()
        await b.close()
    print('--- text failures (mode selector kind | min count where sample fg bg)')
    for k, a in sorted(agg.items(), key=lambda x: (x[1][0])): print(k[0], k[1], k[2], '|', a[0], a[1], a[2], repr(a[3]), a[4], 'on', a[5])
    print('--- control edge failures')
    for k, a in sorted(cagg.items(), key=lambda x: x[1][0]): print(k[0], k[1], a)
    print('--- overflow'); print('\n'.join(sorted(set(over))[:80]) or 'none')
    print('--- min solid-background text ratio', json.dumps(mins))
    print('text fail kinds', len(agg), 'ctl fail kinds', len(cagg), 'overflow', len(set(over)), 'errors', errs[:5])
asyncio.run(main())
