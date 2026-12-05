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
        order=list(range(len(items)))
        for j in order:
            tgt=(items[j][1]+1)%len(s['buckets']) if (wrong and j==0) else items[j][1]
            await pg.click(f'.sim-chip[data-i="{j}"]');await pg.click(f'.sim-bucket[data-b="{tgt}"] .sim-bh')
        await pg.click('#simchk')
        if wrong:
            if shots:await pg.screenshot(path=f'shots/sim_sortwrong_{n}.png',full_page=True)
            await pg.click('#simfix');await pg.click('.sim-chip[data-i="0"]');await pg.click(f'.sim-bucket[data-b="{items[0][1]}"] .sim-bh');await pg.click('#simchk')
    elif k=='order':
        if wrong:
            await pg.click('.sim-tray .sim-chip[data-i="1"]')
            for j in range(len(s['items'])):
                if j!=1:await pg.click(f'.sim-tray .sim-chip[data-i="{j}"]')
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
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:simLevel','\"challenge\"')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(URL+'#sim');await pg.wait_for_timeout(400)
            if await pg.evaluate(OVF):errs.append('overflow home')
            await pg.screenshot(path=f'shots/sim_home_{n}.png',full_page=True)
            keys=await pg.evaluate("SIM.map(m=>m.id.replace(/^sim-/,''))");bad=[];seen=set()
            for mi,key in enumerate(keys):
                await pg.evaluate(f"SIMS=null;location.hash='sim-{key}'");await pg.wait_for_timeout(120)
                ns=await pg.evaluate(f"SIM.find(x=>x.id==='sim-{key}').steps.length");nc=await pg.evaluate(f"SIM.find(x=>x.id==='sim-{key}').check.length")
                for i in range(ns):
                    wrong=(mi%3==0)
                    k=await step(pg,key,i,wrong,mi==0,n)
                    if not await pg.query_selector('#simnext button'):bad.append((key,'step not done',i,k));break
                    if await pg.evaluate(OVF):bad.append((key,'overflow step',i,k))
                    if k not in seen:seen.add(k);await pg.screenshot(path=f'shots/sim_{k}_{n}.png',full_page=True)
                    await pg.click('#simnext button');await pg.wait_for_timeout(40)
                for c in range(nc):
                    await pg.evaluate(ANSQ);await pg.click('#simq .sub');await pg.wait_for_timeout(30)
                    if not await pg.query_selector('#simq .q.graded'):bad.append((key,'check not graded',c));break
                    if await pg.evaluate(OVF):bad.append((key,'overflow check',c))
                    if mi==0 and c==0:await pg.screenshot(path=f'shots/sim_check_{n}.png',full_page=True)
                    await pg.click('#simnext button');await pg.wait_for_timeout(40)
                if not await pg.query_selector('.sim-res'):bad.append((key,'no result'))
                if mi==0:await pg.screenshot(path=f'shots/sim_result_{n}.png',full_page=True)
            await pg.goto(URL+'#sim');await pg.wait_for_timeout(300)
            await pg.screenshot(path=f'shots/sim_home_done_{n}.png',full_page=True)
            done=await pg.evaluate("Object.keys(store.get('simdone',{})).length")
            for f in ['50','51','21']:
                await pg.evaluate(f"setFilter('{f}')");await pg.wait_for_timeout(80)
                if await pg.evaluate(OVF):bad.append(('filter',f,'overflow'))
            await pg.evaluate("setFilter('all')")
            print(n,'modules',len(keys),'done',done,'kinds',sorted(seen),'bad',bad,'errors',errs);await pg.close()
        await levels(b)
        await focuscheck(b)
        await b.close()
    print('LEVEL FAILS',LFAILS)
    sys.exit(1 if LFAILS else 0)

LFAILS=[]
def lck(c,m):
    if not c: LFAILS.append(m);print('FAIL',m)
FIND="(kind)=>{for(const m of SIM){const i=m.steps.findIndex(s=>s.kind===kind);if(i>=0)return [m.id.replace(/^sim-/,''),i]}}"
async def at_step(pg,key,i):
    await pg.evaluate(f"SIMS=null;if(location.hash!=='#sim-{key}')location.hash='sim-{key}';else route()");await pg.wait_for_timeout(150)
    await pg.evaluate(f"SIMS.i={i};simPaint(simCur())");await pg.wait_for_timeout(60)
async def credit(pg,i): return await pg.evaluate(f"SIMS.st[{i}]")
CORRECT_PICK="(()=>{const s=SIM.find(x=>x.id===SIMS.id).steps[SIMS.i];[...document.querySelectorAll('.sim-opt')].find(b=>s.options[+b.dataset.i][1]).click()})()"
WRONG_PICK="(()=>{const s=SIM.find(x=>x.id===SIMS.id).steps[SIMS.i];[...document.querySelectorAll('.sim-opt:not(:disabled)')].find(b=>!s.options[+b.dataset.i][1]).click()})()"
async def levels(b):
    """Difficulty levels: Guided / Standard / Challenge scaffolding + scoring, persisted n316e4:simLevel, both sizes."""
    for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
        for lv in ('guided','standard','challenge'):
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(URL+'#sim');await pg.wait_for_timeout(300)
            dflt=await pg.evaluate("simLevel()");lck(dflt=='guided',f'{n} default level {dflt}')
            await pg.click(f'.sim-lv button:nth-child({["guided","standard","challenge"].index(lv)+1})');await pg.wait_for_timeout(80)
            lck(await pg.evaluate("store.get('simLevel')")==lv,f'{n} {lv} not persisted')
            # (a real reload is not used: headless file:// localStorage can lose a just-written key on reload; navigating away and back exercises the same read path)
            await pg.evaluate("location.hash='home'");await pg.wait_for_timeout(150);await pg.evaluate("location.hash='sim'");await pg.wait_for_timeout(200)
            lck(await pg.evaluate("simLevel()")==lv,f'{n} {lv} lost after navigating away')
            lck(await pg.evaluate("document.querySelector('.sim-lv button.on').textContent.toLowerCase()")==lv,f'{n} {lv} level bar not showing selection')
            if lv=='guided':await pg.screenshot(path=f'shots/sim_after_levels_{n}.png',full_page=True)
            # PICK: scaffold + hint presence, wrong-then-right credit
            key,i=await pg.evaluate(FIND,'pick');await at_step(pg,key,i)
            hint=await pg.query_selector('#simhint');out0=await pg.evaluate("document.querySelectorAll('.sim-opt.out').length")
            lck((hint is not None)==(lv!='challenge'),f'{n} {lv} pick hint button presence')
            lck((out0>=1)==(lv=='guided' and i==0),f'{n} {lv} pick scaffold out={out0} i={i}')
            await pg.evaluate(WRONG_PICK);await pg.evaluate(CORRECT_PICK)
            c=await credit(pg,i);want=1 if lv=='guided' else 0
            lck(c and c[0]==want,f'{n} {lv} pick wrong-then-right credit {c} want {want}')
            if lv=='standard':
                await at_step(pg,key,i);await pg.click('#simhint');await pg.evaluate(CORRECT_PICK)
                c=await credit(pg,i);lck(c and c[0]==0,f'{n} standard hinted pick credit {c}')
            if lv=='guided':
                await at_step(pg,key,i);await pg.screenshot(path=f'shots/sim_after_pick_{n}.png',full_page=True)
            # SORT: deliberately misplace item 0 (if free), then repair
            key,i=await pg.evaluate(FIND,'sort');await at_step(pg,key,i)
            st=await pg.evaluate("(()=>{const s=SIM.find(x=>x.id===SIMS.id).steps[SIMS.i];return {items:s.items,nb:s.buckets.length,locked:document.querySelectorAll('.sim-chip.lock').length}})()")
            lck((st['locked']>=1)==(lv=='guided' and i==0),f'{n} {lv} sort scaffold locked={st["locked"]} i={i}')
            misplaced=False
            for j,it in enumerate(st['items']):
                if await pg.query_selector(f'.sim-tray .sim-chip[data-i="{j}"]') is None:continue
                tgt=it[1]
                if not misplaced:tgt=(it[1]+1)%st['nb'];misplaced=True
                await pg.click(f'.sim-tray .sim-chip[data-i="{j}"]');await pg.click(f'.sim-bucket[data-b="{tgt}"] .sim-bh')
            await pg.click('#simchk');await pg.wait_for_timeout(40)
            first=await credit(pg,i)
            if await pg.query_selector('#simfix'):
                await pg.click('#simfix')
                for j,it in enumerate(st['items']):
                    if await pg.query_selector(f'.sim-tray .sim-chip[data-i="{j}"]') is None:continue
                    await pg.click(f'.sim-tray .sim-chip[data-i="{j}"]');await pg.click(f'.sim-bucket[data-b="{it[1]}"] .sim-bh')
                await pg.click('#simchk');await pg.wait_for_timeout(40)
            fin=await credit(pg,i);n_items=len(st['items'])
            if lv=='guided':lck(fin and fin[0]==n_items,f'{n} guided sort best-attempt credit {fin}/{n_items}')
            else:lck(fin and fin[0]==first[0] and fin[0]<n_items,f'{n} {lv} sort first-check credit {fin} first {first}')
            # ORDER
            key,i=await pg.evaluate(FIND,'order');await at_step(pg,key,i)
            lk=await pg.evaluate("document.querySelectorAll('.sim-chip.lock').length")
            lck((lk>=1)==(lv=='guided' and i==0),f'{n} {lv} order scaffold {lk} i={i}')
            if lv!='challenge':
                await pg.click('#simhint');await pg.wait_for_timeout(30)
                lck(await pg.evaluate("document.querySelectorAll('.sim-chip.lock').length")>=1,f'{n} {lv} order hint did not lock')
            while await pg.query_selector('.sim-tray .sim-chip'):
                filled=await pg.evaluate("document.querySelectorAll('.sim-seq .sim-chip').length")
                await pg.click(f'.sim-tray .sim-chip[data-i="{filled}"]')
            await pg.click('#simchk');c=await credit(pg,i);ni=await pg.evaluate("SIM.find(x=>x.id===SIMS.id).steps[SIMS.i].items.length")
            if lv=='standard':lck(c and c[0]<ni,f'{n} standard order hinted should lose credit {c}/{ni}')
            else:lck(c and c[0]==ni,f'{n} {lv} order credit {c}/{ni}')
            # CALC
            r=await pg.evaluate(FIND,'calc')
            if r:
                key,i=r;await at_step(pg,key,i)
                await pg.fill('.sim-in','99999');await pg.click('#simchk');await pg.wait_for_timeout(30)
                if lv=='guided':lck(await pg.query_selector('#simsteps .steps') is not None,f'{n} guided calc should reveal setup after a miss')
                ans=await pg.evaluate("SIM.find(x=>x.id===SIMS.id).steps[SIMS.i].ans")
                await pg.fill('.sim-in',str(ans));await pg.click('#simchk');await pg.wait_for_timeout(30)
                c=await credit(pg,i);want=1 if lv=='guided' else 0
                lck(c and c[0]==want,f'{n} {lv} calc wrong-then-right credit {c} want {want}')
            lck(not await pg.evaluate(OVF),f'{n} {lv} overflow in module')
            lck(not errs,f'{n} {lv} errors {errs[:2]}');await pg.close()
AE="(()=>{const a=document.activeElement;return a&&a!==document.body?{tag:a.tagName,id:a.id,i:a.dataset.i??null,q:a.dataset.q??null,b:(a.closest('.sim-bucket')||{dataset:{}}).dataset.b??null,tray:!!a.closest('.sim-tray'),seq:!!a.closest('.sim-seq'),sel:a.classList.contains('sel'),txt:a.textContent}:null})()"
async def focuscheck(b):
    """Keyboard focus survives sort/order re-renders (Space/Enter select+place, arrow keys move); both sizes."""
    for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
        pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
        await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false');localStorage.setItem('n316e4:simLevel','\\"challenge\\"')")
        pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
        await pg.goto(URL+'#sim');await pg.wait_for_timeout(300)
        # SORT
        key,i=await pg.evaluate(FIND,'sort');await at_step(pg,key,i)
        nb=await pg.evaluate("SIM.find(x=>x.id===SIMS.id).steps[SIMS.i].buckets.length")
        j=await pg.evaluate("(()=>{const c=document.querySelector('.sim-tray .sim-chip');c.focus();return +c.dataset.i})()")
        await pg.keyboard.press('Space');a=await pg.evaluate(AE)
        lck(a and a['i']==str(j) and a['sel'],f'{n} sort: focus lost after Space select {a}')
        await pg.evaluate("document.querySelector('.sim-bucket[data-b=\"0\"]').focus()");await pg.keyboard.press('Enter');a=await pg.evaluate(AE)
        lck(a and a['i']==str(j) and a['b']=='0',f'{n} sort: focus not on placed item after Enter {a}')
        if nb>1:
            await pg.keyboard.press('ArrowRight');a=await pg.evaluate(AE)
            lck(a and a['i']==str(j) and a['b']=='1',f'{n} sort: ArrowRight did not move+keep focus {a}')
            await pg.keyboard.press('ArrowLeft');a=await pg.evaluate(AE)
            lck(a and a['i']==str(j) and a['b']=='0',f'{n} sort: ArrowLeft did not move+keep focus {a}')
        # ORDER
        key,i=await pg.evaluate(FIND,'order');await at_step(pg,key,i)
        ni=await pg.evaluate("SIM.find(x=>x.id===SIMS.id).steps[SIMS.i].items.length")
        await pg.evaluate("document.querySelector('.sim-tray .sim-chip').focus()")
        for k in range(ni):
            await pg.keyboard.press('Enter');a=await pg.evaluate(AE)
            want_tray=k<ni-1
            lck(a and (a['tray'] if want_tray else (a['seq'] or a['id']=='simchk')),f'{n} order: focus lost after placing {k+1}/{ni} {a}')
            if not a:break
        await pg.evaluate("document.querySelector('.sim-seq .sim-chip[data-q=\"1\"]').focus()")
        t1=(await pg.evaluate(AE))['txt']
        await pg.keyboard.press('ArrowUp');a=await pg.evaluate(AE)
        lck(a and a['q']=='0' and a['txt']==t1,f'{n} order: ArrowUp did not move+keep focus {a}')
        await pg.keyboard.press('ArrowDown');a=await pg.evaluate(AE)
        lck(a and a['q']=='1' and a['txt']==t1,f'{n} order: ArrowDown did not move+keep focus {a}')
        await pg.evaluate("document.querySelector('.sim-seq .sim-chip[data-q=\"1\"]').click()");a=await pg.evaluate(AE)
        lck(a and a['tray'] and a['txt']==t1,f'{n} order: focus not on item returned to tray {a}')
        lck(not errs,f'{n} focus errors {errs[:2]}')
        print(n,'focuscheck done');await pg.close()
asyncio.run(main())

