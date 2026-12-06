import asyncio
from _serve import SERVE
from playwright.async_api import async_playwright
ANS="""()=>{const r=document.querySelector('#spq .q:not(.graded)');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(x=>x.click())});return}
 if(o.length){o[0].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,2).forEach(x=>x.click())}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1280,900,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[];await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(SERVE+'/dist/index.html#home');await pg.wait_for_timeout(400)
            pmok=await pg.evaluate("!!document.querySelector('#pmq .q')")
            await pg.click('.ms-go');await pg.wait_for_timeout(300)
            for i in range(6):
                await pg.evaluate(ANS);await pg.click('#spq .sub');await pg.wait_for_timeout(120)
                if i==1:await pg.screenshot(path=f'shots/sprint_{n}.png')
                await pg.click('#spq .pager .btn')
            xp=await pg.evaluate("Gx.S.xp");tn=await pg.evaluate("Gx.todayN()")
            await pg.evaluate("SP.end=Date.now()-1;spTick()");await pg.evaluate(ANS);await pg.click('#spq .sub');await pg.wait_for_timeout(100);await pg.click('#spq .pager .btn')
            end=await pg.evaluate("!!document.querySelector('.sp-end')")
            await pg.evaluate("location.hash='rapid'");await pg.wait_for_timeout(200);await pg.click("text=Start")
            for i in range(8):
                await pg.click('.rf-o >> nth=0');await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'shots/rapid_{n}.png')
            await pg.evaluate("RFS.end=Date.now()-1");await pg.wait_for_timeout(400)
            rfend=await pg.evaluate("!!document.querySelector('.sp-end')")
            await pg.evaluate("location.hash='flip'");await pg.wait_for_timeout(200);await pg.click('#fccard');await pg.wait_for_timeout(600)
            await pg.screenshot(path=f'shots/flip_{n}.png');await pg.click("text=Got it");await pg.click("text=Again")
            await pg.evaluate("location.hash='break'");await pg.wait_for_timeout(700);brk=await pg.evaluate("document.getElementById('brkt').textContent")
            ov=await pg.evaluate("document.documentElement.scrollWidth>innerWidth")
            await pg.evaluate("location.hash='home'");await pg.wait_for_timeout(300);await pg.screenshot(path=f'shots/home_after_{n}.png')
            print(n,'pm',pmok,'xp',xp,'today',tn,'sprintEnd',end,'rfEnd',rfend,'break',brk,'overflow',ov,'errors',errs)
            await pg.close()
        await b.close()
asyncio.run(main())
