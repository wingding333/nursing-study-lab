import asyncio
from _serve import SERVE
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1280,900,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(SERVE+'/dist/index.html#quiz');await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'shots/intr_hdr_{n}.png',clip={'x':0,'y':0,'width':w,'height':130})
            await pg.click("text=Start (")
            calls=0;ans=0
            for i in range(14):
                await pg.evaluate("""()=>{const r=document.querySelector('.q:not(.graded)');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
                 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
                 if(o.length){o[0].click();if(o[2])o[2].click();return}
                 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
                 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
                 [...r.querySelectorAll('.hlx')].slice(0,3).forEach(x=>x.click())}""")
                await pg.click('.q .sub');ans+=1;await pg.wait_for_timeout(1100)
                if await pg.query_selector('.callov'):
                    calls+=1
                    if calls==1:await pg.screenshot(path=f'shots/intr_ring_{n}.png')
                    await pg.click('#callans',force=True);await pg.wait_for_timeout(100)
                    if calls==1:await pg.screenshot(path=f'shots/intr_msg_{n}.png')
                    await pg.click('.copt[data-c=go]');await pg.wait_for_timeout(100)
                    if calls==1:await pg.screenshot(path=f'shots/intr_res_{n}.png')
                    if await pg.evaluate("document.querySelector('.callcard').scrollWidth>document.querySelector('.callcard').clientWidth+1"):print('card overflow')
                    await pg.click('#callclose')
                await pg.click('text=Next →')
            # single chapter disables
            await pg.evaluate("setFilter('50')");dis=await pg.evaluate("document.getElementById('intrbtn').disabled")
            await pg.evaluate("setFilter('all')")
            print(n,'answers',ans,'calls',calls,'disabled-on-single',dis,'errors',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
