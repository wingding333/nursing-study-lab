import asyncio,random
from _serve import SERVE
from playwright.async_api import async_playwright
async def answer(pg):
    # fill whatever is on screen
    await pg.evaluate("""()=>{const r=document.querySelector('.q:not(.graded)');if(!r)return;
    const opts=[...r.querySelectorAll('.qbody .opt')];
    if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];const n=k==='c'?1:2;os.slice(0,n).forEach(o=>o.click())});return}
    if(opts.length){opts[0].click();if(opts[2])opts[2].click();return}
    const rows=[...r.querySelectorAll('tr[data-r]')];rows.forEach(tr=>{tr.querySelector('.cell').click()});
    r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
    const ni=r.querySelector('.numin');if(ni){ni.value='100';ni.dispatchEvent(new Event('input'));return}
    const hl=[...r.querySelectorAll('.hlx')];hl.slice(0,3).forEach(h=>h.click());}""")
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch in [(1280,900,'light'),(390,844,'dark')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);
            errs=[];await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(SERVE+'/dist/index.html#quiz');await pg.wait_for_timeout(300)
            await pg.click("text=Start (")
            n=0;fmts=set();shot=set()
            while True:
                if await pg.query_selector('text=Set complete'):break
                fmt=await pg.evaluate("document.querySelector('.qmeta .pill:nth-child(2)').textContent")
                await answer(pg);await pg.click('.q .sub');await pg.wait_for_timeout(40)
                res=await pg.evaluate("!!document.querySelector('.q.graded .scoreline')")
                if not res:print('NOT GRADED',fmt,await pg.evaluate("document.querySelector('.qres').textContent"));break
                ov=await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
                if ov:print('OVERFLOW',fmt)
                if fmt not in shot and w<500 and fmt in('Bowtie','Matrix','Highlight'):
                    shot.add(fmt);await pg.screenshot(path=f'shots/q_{fmt}.png',full_page=False)
                fmts.add(fmt);n+=1
                await pg.click('text=Next →')
            print(w,'answered',n,sorted(fmts),'errors',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
