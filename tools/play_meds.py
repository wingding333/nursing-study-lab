"""Play every Medication drill: each class x Basics / NCLEX-hard / Hold-or-give, plus Hold-or-give mixed.
1512x860 light + 390x844 dark. Asserts: no page errors, no horizontal overflow, 5 items per set, every item graded with
rationales, hold/give options in fixed order, scores saved in store('meds'). Screenshots -> shots/meds_*.png"""
import asyncio, json
from _serve import SERVE
from playwright.async_api import async_playwright
URL=SERVE+'/dist/index.html'
ANS="""(mode)=>{const r=document.querySelector('#medq .q:not(.graded)');if(!r)return 'none';
 const o=[...r.querySelectorAll('.qbody .opt')];
 if(o.length){ if(mode==='right'){ /* pick the correct option(s) from item data */ }
   o[0].click();if(r.querySelector('.hint')||/Select all/i.test(r.textContent)){if(o[2])o[2].click()}return 'opt'}
 r.querySelectorAll('tr[data-r]').forEach(t=>t.querySelector('.cell').click());
 r.querySelectorAll('.dd').forEach(s=>{s.selectedIndex=1;s.dispatchEvent(new Event('change'))});return 'grid'}"""
async def play_set(pg,label,errs,n):
    k=0;bad=[]
    while await pg.query_selector('#medq'):
        if k>30: bad.append('loop');break
        if k==0 and await pg.query_selector('#medq.hgq'):
            order=await pg.evaluate("[...document.querySelectorAll('#medq .qbody .opt')].map(b=>b.innerText.trim().replace(/^[A-D]\\s*/,''))")
            if order!=['Hold the dose','Give as ordered','Give and monitor','Clarify the order']: bad.append('hg order '+str(order))
        await pg.evaluate(ANS,'first');await pg.evaluate("(()=>{const b=document.querySelector('#medq .sub');b.scrollIntoView({block:'center'});b.click()})()");await pg.wait_for_timeout(15)
        ok=await pg.evaluate("(()=>{const q=document.querySelector('#medq .q');return q&&q.classList.contains('graded')&&document.querySelectorAll('#medq .ro').length>0&&!!document.querySelector('#medq .srcl')})()")
        if not ok: bad.append(f'not graded {k}')
        if await pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"): bad.append(f'overflow {k}')
        if n and k in (0,) : await pg.screenshot(path=f'shots/meds_{label}_graded_{n}.png',full_page=False)
        k+=1
        if not await pg.query_selector('#medq .pager .btn'):
            info=await pg.evaluate("({hash:location.hash,id:(MDS&&MDS.list[MDS.i]||{}).id,res:(document.querySelector('#medq .qres')||{}).innerText,overlay:[...document.querySelectorAll('body > div')].filter(d=>getComputedStyle(d).position==='fixed'&&d.offsetHeight>200).map(d=>d.className)})")
            await pg.screenshot(path=f'shots/meds_FAIL_{label}.png');bad.append(('no pager',info));break
        await pg.evaluate("document.querySelector('#medq .pager .btn').click()");await pg.wait_for_timeout(15)
    end=await pg.query_selector('#medhost .med-end')
    return k,bad,bool(end)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            ctx=await b.new_context(viewport={'width':w,'height':h},color_scheme=sch)
            pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            await pg.goto(URL+'#meds');await pg.wait_for_timeout(400)
            await pg.evaluate("localStorage.removeItem('n316e4:meds')");await pg.evaluate("route()");await pg.wait_for_timeout(100)
            await pg.screenshot(path=f'shots/meds_list_{n}.png',full_page=True)
            ids=await pg.evaluate("MEDS.map(c=>c.id)")
            tiles=await pg.evaluate("document.querySelectorAll('.med-tile').length")
            ov=await pg.evaluate("document.documentElement.scrollWidth>innerWidth+1")
            print(n,'classes',len(ids),'tiles',tiles,'list overflow',ov)
            total=0;problems=[]
            for i,cid in enumerate(ids):
                await pg.evaluate(f"location.hash='meds-{cid}'");await pg.wait_for_timeout(120)
                if await pg.evaluate("document.documentElement.scrollWidth>innerWidth+1"):problems.append(cid+' card overflow')
                if i in (0,8,12): await pg.screenshot(path=f'shots/meds_card_{cid}_{n}.png',full_page=True)
                for s in ['b','h','g']:
                    await pg.evaluate(f"medStart('{cid}','{s}')");await pg.wait_for_timeout(40)
                    shot=n if (cid in ('lact','burn') ) else None
                    k,bad,end=await play_set(pg,f'{cid}_{s}',errs,shot)
                    total+=k
                    if k!=5 or bad or not end: problems.append((cid,s,k,bad,end))
                    if cid=='pert' and s=='g': await pg.screenshot(path=f'shots/meds_end_{n}.png')
            await pg.evaluate("location.hash='meds-mix'");await pg.wait_for_timeout(150)
            await pg.screenshot(path=f'shots/meds_mix_home_{n}.png')
            await pg.evaluate("medStart('mix','g')");await pg.wait_for_timeout(50)
            await pg.screenshot(path=f'shots/meds_mix_q_{n}.png')
            k,bad,end=await play_set(pg,'mix',errs,n);total+=k
            if k!=15 or bad or not end: problems.append(('mix',k,bad,end))
            await pg.screenshot(path=f'shots/meds_mix_end_{n}.png')
            st=await pg.evaluate("JSON.parse(localStorage.getItem('n316e4:meds')||'{}')")
            saved=sum(len(v) for v in st.values())
            await pg.evaluate("location.hash='meds'");await pg.wait_for_timeout(150)
            await pg.screenshot(path=f'shots/meds_list_after_{n}.png',full_page=True)
            print(n,'items played',total,'saved set scores',saved,'(expect',len(ids)*3+1,')','problems',problems,'errors',errs)
            await ctx.close()
        await b.close()
asyncio.run(main())
