import asyncio
from _serve import SERVE
from playwright.async_api import async_playwright
ANS="""()=>{const r=document.querySelector('#mkq .q:not(.graded)');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();if(o[2])o[2].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='36';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,3).forEach(x=>x.click())}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1280,900,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(SERVE+'/dist/index.html#mock');await pg.evaluate("localStorage.setItem('n210e4:intrOn','false')");await pg.reload();await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'shots/mock_home_{n}.png')
            for quick,chm in [(False,None),(True,None),(False,'50'),(False,'51'),(False,'21')]:
                await pg.evaluate(f"mkStart({'true' if quick else 'false'}{(','+repr(chm)) if chm else ''})");await pg.wait_for_timeout(200)
                k=0;leak=0
                while await pg.query_selector('#mkq'):
                    await pg.evaluate(ANS);await pg.click('#mkq .sub');await pg.wait_for_timeout(20)
                    if await pg.evaluate("[...document.querySelectorAll('#mkq .qres>*')].some(e=>e.offsetParent!==null)"):leak+=1
                    if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"):print('overflow',k)
                    k+=1;await pg.click('#mkq .pager .btn')
                await pg.wait_for_timeout(100)
                miss=await pg.evaluate("document.querySelectorAll('#mkrev .mk-rev').length")
                revq=await pg.evaluate("[...document.querySelectorAll('#mkrev .qres')].filter(e=>e.offsetParent!==null&&e.textContent.length>20).length")
                await pg.screenshot(path=f'shots/mock_end_{n}_{quick}.png')
                print(n,'quick' if quick else ('ch'+chm if chm else 'combined'),'answered',k,'rationale-leaks',leak,'missed',miss,'review rationales visible',revq)
            print('errors',errs);await pg.close()
        await b.close()
asyncio.run(main())
