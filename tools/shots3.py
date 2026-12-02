import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
        for w,sch in ((1280,'light'),(390,'dark')):
            pg=await b.new_page(viewport={'width':w,'height':900},color_scheme=sch);pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto('file:///home/claude/hub/dist/index.html#compare-m50b');await pg.wait_for_timeout(300)
            ids=await pg.evaluate("CMP.map(g=>g.id)")
            miss=await pg.evaluate("CMP.filter(g=>!GL[g.id]||GL[g.id].v.length!==g.conds.length||GL[g.id].v.some(r=>r.length!==GL[g.id].rows.length)).map(g=>g.id)")
            print('glance mismatches',miss)
            await pg.screenshot(path=f'shots/glance_{w}.png')
            for tab in ['full','recall','glance']:
                await pg.evaluate(f"setCmpTab('{tab}')")
                for i in ids:
                    await pg.evaluate(f"location.hash='compare-{i}'");await pg.wait_for_timeout(30)
                    if await pg.evaluate("document.documentElement.scrollWidth>innerWidth"):print('overflow',w,tab,i)
            await pg.evaluate("location.hash='compare-m21c'");await pg.wait_for_timeout(100)
            await pg.screenshot(path=f'shots/glance2_{w}.png')
            await pg.close()
        print('errors',errs);await b.close()
asyncio.run(main())
