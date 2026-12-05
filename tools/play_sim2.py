import asyncio,sys
from playwright.async_api import async_playwright
import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
URL='file://'+os.path.join(ROOT,'dist','index.html')
os.makedirs(os.path.join(ROOT,'shots'),exist_ok=True);os.chdir(ROOT)
ANSQ="""()=>{const r=document.querySelector('#simq .q:not(.graded)');if(!r)return;const o=[...r.querySelectorAll('.qbody .opt')];
 if(o.length){o[0].click();if(o[2]&&!r.querySelector('.box:not(:empty)'))o[2].click();return}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});
 const ni=r.querySelector('.numin');if(ni){ni.value='5';ni.dispatchEvent(new Event('input'))}
 [...r.querySelectorAll('.hlx')].slice(0,3).forEach(x=>x.click())}"""
OVF="document.documentElement.scrollWidth>innerWidth+1||[...document.querySelectorAll('#main *')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('.tablewrap')&&!e.closest('svg')})"
async def step(pg,key,i,wrong,shots,n):
    s=await pg.evaluate(f"(()=>{{const m=SIM.find(x=>x.id==='sim-{key}');return m.steps[{i}]}})()")
    k=s['kind']
    if k in('pick','vitals'):
        if wrong:
            await pg.evaluate("(()=>{const s=SIM.find(x=>x.id===SIMS.id).steps[SIMS.i];const b=[...document.querySelectorAll('.sim-opt')].find(b=>!s.options[+b.dataset.i][1]);b.click()})()")
        await pg.evaluate("(()=>{const s=SIM.find(x=>x.id===SIMS.id).steps[SIMS.i];[...document.querySelectorAll('.sim-opt')].find(b=>s.options[+b.dataset.i][1]).click()})()")
    elif k=='sort':
        items=s['items']
        # Guided level pre-places one random item as a locked chip on step 1; it cannot be moved, so the
        # deliberate wrong placement must target the first item that is still in the tray (not item 0).
        tray=await pg.evaluate("[...document.querySelectorAll('.sim-tray .sim-chip')].map(c=>+c.dataset.i)")
        wj=min(tray) if tray else None
        for j in tray:
            tgt=(items[j][1]+1)%len(s['buckets']) if (wrong and j==wj) else items[j][1]
            await pg.click(f'.sim-chip[data-i="{j}"]');await pg.click(f'.sim-bucket[data-b="{tgt}"] .sim-bh')
        await pg.click('#simchk')
        if wrong and wj is not None:
            if shots:await pg.screenshot(path=f'shots/sim2_sortwrong_{n}.png',full_page=True)
            await pg.click('#simfix');await pg.click(f'.sim-chip[data-i="{wj}"]');await pg.click(f'.sim-bucket[data-b="{items[wj][1]}"] .sim-bh');await pg.click('#simchk')
    elif k=='order':
        # Guided level pre-places step 1 (locked) on the first step, so start the wrong sequence after the locked prefix.
        lock=await pg.evaluate("document.querySelectorAll('.sim-seq .sim-chip').length")
        if wrong and len(s['items'])-lock>=2:
            await pg.click(f'.sim-tray .sim-chip[data-i="{lock+1}"]')
            for j in range(lock,len(s['items'])):
                if j!=lock+1:await pg.click(f'.sim-tray .sim-chip[data-i="{j}"]')
            await pg.click('#simchk');await pg.click('#simfix')
        while await pg.query_selector('.sim-tray .sim-chip'):
            filled=await pg.evaluate("document.querySelectorAll('.sim-seq .sim-chip').length")
            await pg.click(f'.sim-tray .sim-chip[data-i="{filled}"]')
        await pg.click('#simchk')
    elif k=='calc':
        if wrong:
            await pg.fill('.sim-in','99999');await pg.click('#simchk')
        await pg.fill('.sim-in',str(s['ans']));await pg.click('#simchk')
    return k
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(URL+'#sim');await pg.wait_for_timeout(400)
            if await pg.evaluate(OVF):errs.append('overflow home')
            await pg.screenshot(path=f'shots/sim2_home_{n}.png',full_page=True)
            keys=await pg.evaluate("SIM.filter(m=>+m.tp.slice(1)>=14).map(m=>m.id.replace(/^sim-/,''))");bad=[];seen=set()
            for mi,key in enumerate(keys):
                await pg.evaluate(f"SIMS=null;location.hash='sim-{key}'");await pg.wait_for_timeout(120)
                ns=await pg.evaluate(f"SIM.find(x=>x.id==='sim-{key}').steps.length");nc=await pg.evaluate(f"SIM.find(x=>x.id==='sim-{key}').check.length")
                for i in range(ns):
                    wrong=(mi%3==0)
                    print(key,i,flush=True);k=await step(pg,key,i,wrong,mi==0,n)
                    if not await pg.query_selector('#simnext button'):bad.append((key,'step not done',i,k));break
                    if await pg.evaluate(OVF):bad.append((key,'overflow step',i,k))
                    if k not in seen:seen.add(k);await pg.screenshot(path=f'shots/sim2_{k}_{n}.png',full_page=True)
                    await pg.click('#simnext button');await pg.wait_for_timeout(40)
                for c in range(nc):
                    await pg.evaluate(ANSQ);await pg.click('#simq .sub');await pg.wait_for_timeout(30)
                    if not await pg.query_selector('#simq .q.graded'):bad.append((key,'check not graded',c));break
                    if await pg.evaluate(OVF):bad.append((key,'overflow check',c))
                    if mi==0 and c==0:await pg.screenshot(path=f'shots/sim2_check_{n}.png',full_page=True)
                    await pg.click('#simnext button');await pg.wait_for_timeout(40)
                if not await pg.query_selector('.sim-res'):bad.append((key,'no result'))
                if mi==0:await pg.screenshot(path=f'shots/sim2_result_{n}.png',full_page=True)
            await pg.goto(URL+'#sim');await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'shots/sim2_home_done_{n}.png',full_page=True)
            done=await pg.evaluate("Object.keys(store.get('simdone',{})).length")
            for f in ['50','51','21']:
                await pg.evaluate(f"setFilter('{f}')");await pg.wait_for_timeout(80)
                if await pg.evaluate(OVF):bad.append(('filter',f,'overflow'))
            await pg.evaluate("setFilter('all')")
            print(n,'modules',len(keys),'done',done,'kinds',sorted(seen),'bad',bad,'errors',errs);await pg.close()
        await b.close()
asyncio.run(main())
