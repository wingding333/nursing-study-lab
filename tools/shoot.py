import sys,asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        errs=[]
        for name,w,h,scheme,hashv in [('home_lap',1280,900,'light','home'),('topic_lap_dark',1280,900,'dark','topic-b38'),('home_phone',390,844,'light','home'),('topic_phone',390,844,'dark','topic-b20'),('guide_phone',390,844,'light','guide'),('full_lap',1280,900,'light','full')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=scheme)
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto('file:///home/claude/hub/dist/index.html#'+hashv)
            await pg.wait_for_timeout(500)
            ov=await pg.evaluate("()=>{const m=document.querySelector('main');return [document.documentElement.scrollWidth>innerWidth, m.scrollWidth>m.clientWidth]}")
            print(name,'overflow',ov)
            await pg.screenshot(path=f'shots/{name}.png')
            await pg.close()
        # overflow scan every topic at phone width
        pg=await b.new_page(viewport={'width':360,'height':800})
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
        await pg.goto('file:///home/claude/hub/dist/index.html#home')
        ids=await pg.evaluate("G.map(t=>t.id)")
        bad=[]
        for i in ids:
            await pg.evaluate(f"location.hash='topic-{i}'");await pg.wait_for_timeout(60)
            w=await pg.evaluate("()=>{const m=document.querySelector('main');let worst=null;document.querySelectorAll('main *').forEach(e=>{const r=e.getBoundingClientRect();if(r.right>m.clientWidth+1&&!e.closest('.tablewrap'))worst=e.tagName+'.'+e.className+':'+Math.round(r.right)});return worst}")
            if w:bad.append((i,w))
        print('phone overflow issues:',bad[:10],len(bad))
        print('errors',errs)
        await b.close()
asyncio.run(main())
