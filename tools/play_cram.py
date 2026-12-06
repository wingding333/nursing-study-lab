import asyncio,json
from _serve import SERVE
from playwright.async_api import async_playwright
SEED={'qb50-01':[0,1],'qb50-02':[1,3],'qb50-03':[2,5],'sw51-01':[0,1],'pm50-01':[0,1],'tr21-01':[0,1],'tr21-02':[0,2],'mk50-03':[0,1],'mk50-01':[1,4],
      'ng-b1-i0':[1,3],'ng-b1-i4':[0,1],'qb50-04':[1,1]}
# answer: mc -> correct option (so it clears); everything else -> first-option style (likely stays missed)
JS_ANS="""(r)=>{const q=window.__curQ;const opts=[...r.querySelectorAll('.qbody .opt')];
 if(q&&q.fmt==='mc'){const b=opts.find(o=>q.o[+o.dataset.i][1]);b.click();return}
 if(opts.length){opts[0].click();if(opts[2])opts[2].click();return}
 [...r.querySelectorAll('tr[data-r]')].forEach(tr=>tr.querySelector('.cell').click());
 r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const h=r.querySelector('.hlx');if(h)h.click();
 const ni=r.querySelector('.numin');if(ni){ni.value='1';ni.dispatchEvent(new Event('input'))}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,tag in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch)
            errs=[];bad=[]
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            ov="document.documentElement.scrollWidth>innerWidth||[...document.querySelectorAll('#main .wrap>*')].some(e=>e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).overflowX!=='auto')"
            # ---- redo empty state
            await pg.goto(SERVE+'/dist/index.html#redo');await pg.wait_for_timeout(300)
            if not await pg.query_selector('.rd-empty'):bad.append('no empty state')
            await pg.screenshot(path=f'shots/cram_redo_empty_{tag}.png')
            # ---- cram
            await pg.evaluate("location.hash='cram'");await pg.wait_for_timeout(300)
            n=await pg.evaluate("document.querySelectorAll('#cram details.crtopic').length")
            nG=await pg.evaluate("G.length")
            if n!=nG:bad.append(('topics',n,nG))
            miss=await pg.evaluate("G.filter(t=>!CRAM[t.id]).map(t=>t.id)")
            if miss:bad.append(('no cram lines',miss))
            noref=await pg.evaluate("[...document.querySelectorAll('.crl-list li')].filter(li=>!li.querySelector('.s,.std')).length")
            if noref:bad.append(('lines without slide ref',noref))
            order=await pg.evaluate("[...document.querySelectorAll('#cram details.crtopic')].map(d=>d.id.slice(3)).join(',')===G.map(t=>t.id).join(',')")
            if not order:bad.append('not blueprint order')
            if await pg.evaluate(ov):bad.append('cram overflow')
            await pg.screenshot(path=f'shots/cram_top_{tag}.png')
            # jump buttons + sticky bar stays visible
            for tgt in ['crch-51','crch-21','crs-anti','crs-num','crs-lab']:
                await pg.evaluate(f"crGo('{tgt}')");await pg.wait_for_timeout(700)
                vis=await pg.evaluate("(()=>{const r=document.querySelector('.crbar').getBoundingClientRect();const m=document.getElementById('main').getBoundingClientRect();return r.top>=m.top-1&&r.top<m.top+5})()")
                if not vis:bad.append(('sticky bar not at top',tgt))
            await pg.screenshot(path=f'shots/cram_tables_{tag}.png')
            await pg.evaluate("crGo('cr-b38')");await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'shots/cram_b38_{tag}.png')
            # flagged only / collapse / expand
            await pg.click('#crflagbtn');await pg.wait_for_timeout(100)
            hid=await pg.evaluate("[...document.querySelectorAll('.crl-list li.plain')].every(l=>getComputedStyle(l).display==='none')")
            if not hid:bad.append('flag toggle')
            await pg.click('#crflagbtn')
            await pg.click('text=Collapse all');await pg.wait_for_timeout(100)
            if await pg.evaluate("[...document.querySelectorAll('#cram details')].some(d=>d.open)"):bad.append('collapse')
            await pg.evaluate("document.getElementById('main').scrollTop=0");await pg.screenshot(path=f'shots/cram_collapsed_{tag}.png')
            await pg.click('text=Expand all');await pg.wait_for_timeout(100)
            # filter respect
            await pg.evaluate("setFilter('21')");await pg.wait_for_timeout(200)
            c=await pg.evaluate("[...new Set([...document.querySelectorAll('#cram details.crtopic')].map(d=>TOPIC(d.id.slice(3)).ch))].join()")
            if c!='21':bad.append(('filter',c))
            await pg.evaluate("setFilter('all')");await pg.wait_for_timeout(200)
            # print emulation
            if tag=='desk':
                await pg.click('text=Collapse all')
                await pg.evaluate("window.dispatchEvent(new Event('beforeprint'))")
                await pg.emulate_media(media='print')
                if not await pg.evaluate("[...document.querySelectorAll('#cram details')].every(d=>d.open)"):bad.append('print not expanded')
                if await pg.evaluate("getComputedStyle(document.querySelector('header.top')).display!=='none'"):bad.append('print header visible')
                await pg.pdf(path='shots/cram_print.pdf',format='Letter',print_background=True)
                await pg.screenshot(path='shots/cram_print_desk.png')
                await pg.emulate_media(media='screen');await pg.evaluate("window.dispatchEvent(new Event('afterprint'))");await pg.click('text=Expand all')
            # ---- night
            await pg.evaluate("location.hash='night'");await pg.wait_for_timeout(300)
            ni=await pg.evaluate("document.querySelectorAll('.nt-ch li').length")
            if ni<38:bad.append(('night items',ni))
            if await pg.evaluate(ov):bad.append('night overflow')
            await pg.screenshot(path=f'shots/night_{tag}.png',full_page=False)
            el=await pg.query_selector('.night');await el.screenshot(path=f'shots/night_full_{tag}.png')
            if tag=='desk':
                await pg.emulate_media(media='print');await pg.pdf(path='shots/night_print.pdf',format='Letter',print_background=True);await pg.emulate_media(media='screen')
            # ---- redo with seeded misses
            await pg.evaluate(f"localStorage.setItem('n316e4:qres',JSON.stringify({json.dumps(SEED)}))")
            await pg.reload();await pg.wait_for_timeout(300)
            await pg.evaluate("location.hash='redo'");await pg.wait_for_timeout(300)
            cnt=await pg.evaluate("rdMissed().length")
            if cnt!=11:bad.append(('missed count',cnt))
            rows=await pg.evaluate("document.querySelectorAll('.rd-row').length")
            if rows!=11:bad.append(('rows',rows))
            if await pg.evaluate(ov):bad.append('redo overflow')
            await pg.screenshot(path=f'shots/redo_list_{tag}.png')
            el=await pg.query_selector('#main .wrap');await el.screenshot(path=f'shots/redo_list_full_{tag}.png')
            await pg.click('text=/^Redo all \\(/');await pg.wait_for_timeout(300)
            played=0;cleared_mc=0
            for i in range(cnt):
                await pg.evaluate("(()=>{const id=RDS.list[RDS.i];window.__curQ=rdPools().find(p=>p.q.id===id).q})()")
                fmt=await pg.evaluate("window.__curQ.fmt")
                q=await pg.query_selector('#rdq .q')
                if i==0 or (await pg.evaluate("RDS.list[RDS.i]"))=='ng-b1-i0':
                    await pg.screenshot(path=f'shots/redo_q{i}_{tag}.png')
                await q.evaluate(JS_ANS);await (await q.query_selector('.sub')).click();await pg.wait_for_timeout(60)
                if not await q.evaluate("e=>e.classList.contains('graded')"):bad.append(('not graded',i,fmt))
                if await pg.evaluate(ov):bad.append(('session overflow',i))
                if fmt=='mc':cleared_mc+=1
                played+=1
                await pg.click('#rdq .pager .btn.primary');await pg.wait_for_timeout(80)
            await pg.screenshot(path=f'shots/redo_end_{tag}.png')
            left=await pg.evaluate("rdMissed().length")
            clr=await pg.evaluate("RDS.cleared")
            if clr<cleared_mc or left!=cnt-clr:bad.append(('clear accounting',clr,cleared_mc,left))
            # check mc ids gone from list
            await pg.evaluate("RDS=null;location.hash='redo'");await pg.wait_for_timeout(200)
            rows2=await pg.evaluate("document.querySelectorAll('.rd-row').length")
            if rows2!=left:bad.append(('rows after',rows2,left))
            # NGN id patch: ngn.js should now save under c.id-iK
            await pg.evaluate("location.hash='case-ng-b2'");await pg.wait_for_timeout(300)
            q=await pg.query_selector('#ngq .q');await q.evaluate(JS_ANS.replace('window.__curQ','null'));await (await q.query_selector('.sub')).click();await pg.wait_for_timeout(60)
            saved=await pg.evaluate("!!QRES['ng-b2-i0']&&!QRES['undefined']")
            if not saved:bad.append('ngn id not saved')
            print(tag,w,sch,'topics',n,'redo played',played,'cleared',clr,'left',left,'bad',bad,'errors',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
