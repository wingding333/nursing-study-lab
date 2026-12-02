import asyncio
from playwright.async_api import async_playwright
ANS="""()=>{const r=document.querySelector('#runqq .q:not(.graded)');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,2).forEach(x=>x.click())}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1512,860,'light','mbp'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[];await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            for th in ['hall','body','city']:
                await pg.goto('file:///home/claude/hub/dist/index.html#run');await pg.evaluate(f"store.set('runtheme','{th}');store.set('runspeed','normal');route()");await pg.wait_for_timeout(300)
                await pg.click('text=Start');await pg.wait_for_timeout(400)
                if n=='mbp':await pg.locator('#runstage').screenshot(path=f'shots/run2_read_{th}.png')
                shot=False
                for gate in range(6):
                    if await pg.evaluate("RUN.over"):break
                    if await pg.evaluate("RUN.phase==='boss'"):
                        await pg.evaluate(ANS);await pg.click('#runqq .sub');await pg.wait_for_timeout(80);await pg.click('#runqq .pager .btn');await pg.wait_for_timeout(200);continue
                    ok=await pg.evaluate("RUN.gate.ok")
                    await pg.click(f'.ro-opt.l{ok}');await pg.wait_for_timeout(100)
                    for i in range(80):
                        await pg.wait_for_timeout(60)
                        if not shot and n=='mbp' and await pg.evaluate("RUN.phase==='approach'&&RUN.gate.z<14"):
                            await pg.locator('#runstage').screenshot(path=f'shots/run2_gate_{th}.png');shot=True
                        if await pg.evaluate("RUN.phase!=='approach'"):break
                    await pg.wait_for_timeout(1500)
                st=await pg.evaluate("({g:RUN.gN,ok:RUN.gOK,q:RUN.qN,h:RUN.hearts,phase:RUN.phase,over:RUN.over})")
                ov=await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
                if n=='phone' and th=='hall':await pg.screenshot(path='shots/run2_phone.png')
                print(n,th,st,'overflow',ov)
            print('errors',errs);await pg.close()
        await b.close()
asyncio.run(main())
