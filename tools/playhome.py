import asyncio
from playwright.async_api import async_playwright
ANS="""()=>{const r=document.querySelector('.q:not(.graded)');if(!r)return 'none';
 if(r.querySelector('.bowgrid')){['a','c','m'].forEach(k=>{const os=[...r.querySelectorAll('.opt[data-k='+k+']')];os.slice(0,k==='c'?1:2).forEach(o=>o.click())});}
 else{const opts=[...r.querySelectorAll('.qbody .opt')];if(opts.length){opts[0].click();if(opts[2]&&r.querySelector('.hint'))opts[2].click()}
 r.querySelectorAll('tr[data-r]').forEach(tr=>tr.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}}
 r.querySelector('.sub').click();return r.classList.contains('graded')?'ok':'fail:'+r.querySelector('.qres').textContent}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,sch in ((1280,'light'),(390,'dark')):
            pg=await b.new_page(viewport={'width':w,'height':900},color_scheme=sch);errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto('file:///home/claude/hub/dist/index.html#home');await pg.wait_for_timeout(400)
            t1=await pg.evaluate("document.querySelector('#al-txt').textContent");await pg.click('.al-nav .btn:nth-child(2)');t2=await pg.evaluate("document.querySelector('#al-txt').textContent")
            print(w,'alert rotates',t1!=t2)
            # 3 real spins
            for i in range(3):
                await pg.click('#swbtn');await pg.wait_for_timeout(2900)
                for k in range(2):
                    r=await pg.evaluate(ANS)
                    if r!='ok':print('SW fail',r)
                    await pg.click('#swq .pager .btn.primary');await pg.wait_for_timeout(50)
            spun=await pg.evaluate("SPUN.size");print(w,'spun',spun)
            if w>500:await pg.screenshot(path='shots/home_full.png',full_page=True)
            # every SW and PM item through the engine
            res=await pg.evaluate("""async()=>{const bad=[];const host=document.createElement('div');document.querySelector('#main .wrap').appendChild(host);
              for(const q of [...SW,...PM]){renderQ(q,host,{});await new Promise(r=>setTimeout(r,0));const r=(%s)();if(r!=='ok')bad.push(q.id+':'+r)}return bad}"""%ANS)
            print(w,'SW+PM engine failures',res)
            # POTM next patient cycle
            await pg.evaluate("location.hash='quiz';");await pg.wait_for_timeout(50);await pg.evaluate("location.hash='home'");await pg.wait_for_timeout(300)
            for i in range(5):
                r=await pg.evaluate(ANS)
                if r!='ok':print('PM fail',r)
                await pg.evaluate("document.querySelector('#pmnext .btn.primary').click()");await pg.wait_for_timeout(60)
            print(w,'pm seen',await pg.evaluate("PMSEEN.size"),'overflow',await pg.evaluate("document.documentElement.scrollWidth>innerWidth"),'errors',errs)
            if w<500:await pg.screenshot(path='shots/home_phone_potm.png');
            await pg.close()
        await b.close()
asyncio.run(main())
