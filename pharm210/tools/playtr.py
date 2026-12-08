import asyncio,re
from _serve import SERVE
from playwright.async_api import async_playwright
JS_ANS="""(r)=>{const opts=[...r.querySelectorAll('.qbody .opt')];
 if(opts.length){opts[0].click();if(opts[2])opts[2].click();return}
 [...r.querySelectorAll('tr[data-r]')].forEach(tr=>tr.querySelector('.cell').click());
 r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='28';ni.dispatchEvent(new Event('input'))}}"""
async def main():
    tids=sorted(set(re.findall(r"tp:'([^']+)'",''.join(open(f'build/tr_ch{c}.js').read() for c in ['50','51','21']))))
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch in [(1280,900,'light'),(390,844,'dark')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);
            errs=[];await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(SERVE+'/dist/index.html#home');await pg.wait_for_timeout(200)
            n=0;bad=[]
            for t in tids:
                await pg.evaluate(f"location.hash='topic-{t}'");await pg.wait_for_timeout(60)
                qs=await pg.query_selector_all('.trsec .q')
                if len(qs)!=2:bad.append((t,'count',len(qs)))
                for q in qs:
                    await q.evaluate(JS_ANS);sub=await q.query_selector('.sub');await sub.click();await pg.wait_for_timeout(20)
                    if not await q.evaluate("e=>e.classList.contains('graded')&&!!e.querySelector('.scoreline')"):bad.append((t,'notgraded'))
                    n+=1
                if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"):bad.append((t,'overflow'))
                if t=='b39' and w<500:
                    el=await pg.query_selector('.trsec');await el.screenshot(path='shots/tr_b39_phone.png')
                if t=='b30' and w>500:
                    el=await pg.query_selector('.trsec');await el.screenshot(path='shots/tr_b30_desk.png')
            print(w,sch,'answered',n,'bad',bad,'errors',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
