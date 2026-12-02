import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
        for name,w,h,sch,hv,act in [('quizbar',1280,800,'light','quiz','pk'),('search',1280,800,'light','home','search'),('cmp_lap',1280,900,'light','compare-m50b',None),('cmp_phone',390,844,'dark','compare-m51b',None),('quizbar_phone',390,844,'light','quiz','pk'),('cloze',1280,800,'light','quiz','cloze')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto('file:///home/claude/hub/dist/index.html#'+hv);await pg.wait_for_timeout(300)
            if act=='pk':await pg.click('#pk-qbtp .pk-btn');await pg.wait_for_timeout(150)
            if act=='search':await pg.fill('#sq','albumin');await pg.wait_for_timeout(200)
            if act=='cloze':
                await pg.evaluate("location.hash='quiz'");await pg.wait_for_timeout(100)
                await pg.evaluate("qbStart('all');while(!document.querySelector('.dd')){QBS.i++;qbShow()}")
                await pg.wait_for_timeout(150)
            ov=await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
            print(name,'overflow',ov)
            await pg.screenshot(path=f'shots/{name}.png')
            await pg.close()
        print('errors',errs);await b.close()
asyncio.run(main())
