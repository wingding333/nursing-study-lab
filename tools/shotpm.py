import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1280,900,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);
            errs=[];await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto('file:///home/claude/hub/dist/index.html#home');await pg.wait_for_timeout(500)
            el=await pg.query_selector('.potm-row');await el.scroll_into_view_if_needed()
            await pg.evaluate("document.querySelector('.bmon').scrollIntoView({block:'start'})");await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'shots/pm_{n}.png')
            # play 36 patients
            cnt=0
            for i in range(36):
                await pg.evaluate("""()=>{const r=document.querySelector('#pmq .q');const o=[...r.querySelectorAll('.qbody .opt')];if(o.length){o[0].click();if(o[2])o[2].click()}else{r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))})}}""")
                await pg.click('#pmq .sub');await pg.wait_for_timeout(30)
                if not await pg.query_selector('#pmq .q.graded'):print('not graded',i);break
                if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"):print('overflow',i)
                cnt+=1
                if i==0:await pg.screenshot(path=f'shots/pm_{n}_ans.png')
                await pg.click('#pmnext button');await pg.wait_for_timeout(40)
            ids=await pg.evaluate("JSON.parse(localStorage.getItem('n316e4:pmseen')||'[]').length")
            print(n,'played',cnt,'seen',ids,'errors',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
