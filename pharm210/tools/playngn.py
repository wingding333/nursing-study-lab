import asyncio,sys
from _serve import SERVE
from playwright.async_api import async_playwright
ANS="""()=>{const r=document.querySelector('#ngqq .q:not(.graded)');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();if(o[2])o[2].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,3).forEach(x=>x.click())}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1280,900,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[];await pg.add_init_script("localStorage.setItem('n210e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(SERVE+'/dist/index.html#ngn');await pg.wait_for_timeout(300)
            ids=await pg.evaluate("NGN.map(c=>c.id)");bad=[]
            for cid in ids:
                await pg.evaluate(f"NGS=null;location.hash='case-{cid}'");await pg.wait_for_timeout(150)
                for t in range(5):
                    await pg.evaluate(f"ngTab({t})");await pg.wait_for_timeout(20)
                    if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"):bad.append((cid,'overflow tab',t))
                await pg.evaluate("ngTab(0)")
                if cid==ids[0]:await pg.screenshot(path=f'shots/ngn_{n}.png',full_page=False)
                for i in range(6):
                    await pg.evaluate(ANS);await pg.click('#ngqq .sub');await pg.wait_for_timeout(30)
                    if not await pg.query_selector('#ngqq .q.graded'):bad.append((cid,'notgraded',i));break
                    if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"):bad.append((cid,'overflow item',i))
                    await pg.click('#ngqq .pager .btn');await pg.wait_for_timeout(60)
                if not await pg.query_selector('.ngn-end'):bad.append((cid,'no end'))
                if cid==ids[0]:await pg.screenshot(path=f'shots/ngn_end_{n}.png')
            print(n,'cases',len(ids),'bad',bad,'errors',errs);await pg.close()
        await b.close()
asyncio.run(main())
