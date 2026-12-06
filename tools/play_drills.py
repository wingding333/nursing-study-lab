"""Play every Targeted Drill mode (learn/recall/challenge incl. timeout) + Burn Math (3 tabs, right & wrong answers) at 1512 light and 390 dark."""
import asyncio,sys
from _serve import SERVE
from playwright.async_api import async_playwright
SH='/home/claude/hub/shots/'
ANS_RECALL="""(right)=>{const st=DRX._st;const s=st.steps[st.i];const d=DRX.D(location.hash.split('-')[1]);
 if(s.k==='which'){const gi=right?s.it.gi:s.opts.find(g=>g!==s.it.gi);DRX.pick(gi);return 'which'}
 s.chips.forEach((c,k)=>{if(!right&&!c.ok&&!s.picked[k]&&!s._w){s._w=1;DRX.chip(k)}});
 s.chips.forEach((c,k)=>{if(c.ok&&s.got<s.need)DRX.chip(k)});return 'fill'}"""
ANS_CHAL="""(right)=>{const st=DRX._st;if(!st.run)return 'stop';const s=st.q[st.i];const k=s.opts.findIndex(o=>right?o.ok:!o.ok);DRX.cpick(k);return s.k}"""
# independent checker for burn math
CHECK_BM="""()=>{const P=BM.P;const SL={hA:4.5,hP:4.5};let err=[];
 if(P.n){const t=P.n.parts.filter(p=>p.dep[1]).reduce((a,p)=>a+p.pct,0);if(Math.abs(t-P.n.tbsa)>1e-9)err.push('tbsa');if(!P.n.parts.some(p=>!p.dep[1]))err.push('nosup');
   const names=P.n.parts.map(p=>p.name);if(new Set(names).size!==names.length)err.push('dupname')}
 if(P.p){const p=P.p;const kg=p.lb?p.w/2.2:p.w;if(Math.abs(kg-p.kg)>0.3)err.push('kg '+p.w+' '+p.kg);const tot=4*p.kg*p.T;if(tot!==p.total)err.push('tot');
   const left=8-(p.arr-p.burn)/60;if(Math.abs(left-p.left)>1e-9||left<=0)err.push('left');const r1=(tot/2-p.given)/left;if(Math.abs(r1-p.first)>1e-6||r1<=0)err.push('r1');
   if(Math.abs(tot/2/16-p.nxt)>1e-9)err.push('r2');if(P.n&&P.n.tbsa!==p.T)err.push('bothT')}
 return err}"""
FILL="""(right)=>{const P=BM.P;const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=String(v)};
 if(P.n)set('bm_tb',right?P.n.tbsa:P.n.tbsa+9);if(P.p){set('bm_tot',right?P.p.total.toLocaleString('en-US'):P.p.total*2);set('bm_r1',right?Math.round(P.p.first):Math.round((P.p.half-P.p.given)/8)+7);set('bm_r2',right?Math.round(P.p.nxt):1)}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        total_err=0
        for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            ctx=await b.new_context(viewport={'width':w,'height':h},color_scheme=sch);pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            await pg.goto(SERVE+'/dist/index.html#drills');await pg.wait_for_timeout(300)
            ov=lambda:pg.evaluate("document.documentElement.scrollWidth>innerWidth||document.querySelector('#main').scrollWidth>document.querySelector('#main').clientWidth")
            overflow=[]
            async def chk(tag):
                if await ov():overflow.append(tag)
            await chk('list');await pg.screenshot(path=SH+f'drills_list_{n}.png',full_page=True)
            ids=await pg.evaluate("DRILLS.map(d=>d.id)")
            for i,did in enumerate(ids):
                await pg.evaluate(f"location.hash='drill-{did}'");await pg.wait_for_timeout(120)
                # LEARN: blur on, reveal 2 by click, then reveal all
                await pg.evaluate('DRX.blur(true)');await pg.wait_for_timeout(60)
                nbl=await pg.evaluate("document.querySelectorAll('#drbody li.bl').length")
                lis=await pg.query_selector_all('#drbody li.bl')
                for li in lis[:2]:await li.click()
                if i==0:await pg.screenshot(path=SH+f'drills_learn_blur_{n}.png',full_page=True)
                await pg.click('text=Reveal all');left=await pg.evaluate("document.querySelectorAll('#drbody li.bl').length")
                learned=await pg.evaluate(f"DRX.rec('{did}').learn")
                await chk(did+'-learn')
                if i in(0,7):await pg.screenshot(path=SH+f'drills_learn_{did}_{n}.png',full_page=True)
                await pg.click('.dr-next .btn');await pg.wait_for_timeout(60)
                # RECALL round 1: all right; round 2: mixed
                for rnd,mode in enumerate(['right','mixed']):
                    if rnd:await pg.evaluate("DRX.go('recall')")
                    kinds=[];k=0
                    while await pg.evaluate("!DRX._st.done"):
                        right=mode=='right' or k%2==0
                        kinds.append(await pg.evaluate(ANS_RECALL,right));await pg.wait_for_timeout(30)
                        if i==0 and rnd==1 and k in(0,2):await pg.screenshot(path=SH+f'drills_recall_{kinds[-1]}_{n}.png')
                        await chk(did+'-recall');await pg.click('#drnext');k+=1
                    if i==0 and rnd==1:await pg.screenshot(path=SH+f'drills_recall_end_{n}.png')
                rb=await pg.evaluate(f"DRX.rec('{did}').rb")
                # CHALLENGE: full play, mixed answers
                await pg.click('.dr-tabs button[data-m=chal]');await pg.click('#drstart');k=0;kinds2=[]
                while await pg.evaluate("DRX._st.run"):
                    r=await pg.evaluate(ANS_CHAL,k%4!=3);kinds2.append(r)
                    if i==0 and k==1:await pg.wait_for_timeout(50);await pg.screenshot(path=SH+f'drills_chal_{n}.png')
                    await chk(did+'-chal');await pg.wait_for_timeout(1350);k+=1
                cb=await pg.evaluate(f"DRX.rec('{did}').cb");await chk(did+'-chalend')
                if i==0:await pg.screenshot(path=SH+f'drills_chal_end_{n}.png',full_page=True)
                # timeout path
                await pg.evaluate("DRX.go('chal')");await pg.click('#drstart');await pg.evaluate(f"DRX.cpick(0)");await pg.wait_for_timeout(1400)
                await pg.evaluate("DRX._st.left=2");await pg.wait_for_timeout(2300)
                to=await pg.evaluate("DRX._st.done&&!DRX._st.run&&document.querySelectorAll('.dr-miss div').length")
                m=await pg.evaluate(f"DRX.mastery('{did}')")
                print(n,did,'blur',nbl,'left',left,'learned',learned,'recall kinds',''.join(x[0] for x in kinds),'rb',rb,'chal items',len(kinds2),set(kinds2),'cb',cb,'timeout-misses',to,'mastery',m)
            await pg.evaluate("location.hash='drills'");await pg.wait_for_timeout(150);await pg.screenshot(path=SH+f'drills_list_after_{n}.png',full_page=True)
            # BURN MATH
            await pg.evaluate("location.hash='drill-burnmath'");await pg.wait_for_timeout(150)
            bad=[];stats=[]
            # live default is BM_SCORED=true: scored stats must show on the list tile + view
            if not await pg.evaluate("BM_SCORED===true&&!!document.querySelector('#bmcheck')&&!document.querySelector('#bmshow')"):bad.append('default not scored')
            # unscored worked-example mode (flag off)
            await pg.evaluate("BM_SCORED=false")
            for tab in ['nines','park','both']:
                await pg.evaluate(f"BM.tab('{tab}')");await pg.wait_for_timeout(80)
                if await pg.query_selector('#bmbody input'):bad.append((tab,'inputs shown in unscored mode'))
                for r in range(25):
                    e=await pg.evaluate(CHECK_BM)
                    if e:bad.append((tab,e))
                    await pg.click('#bmshow');steps=await pg.evaluate("document.querySelectorAll('#bmres .bm-steps li').length")
                    if steps<3:bad.append((tab,'steps',steps))
                    if r==0:await pg.screenshot(path=SH+f'drills_bmref_{tab}_{n}.png',full_page=True)
                    await chk('bmref-'+tab);await pg.click('#bmnext');await pg.wait_for_timeout(10)
            print(n,'burnmath unscored seen',await pg.evaluate("bmRec().seen"))
            await pg.evaluate("BM_SCORED=true")
            for tab in ['nines','park','both']:
                await pg.evaluate(f"BM.tab('{tab}')");await pg.wait_for_timeout(80)
                for r in range(40):
                    e=await pg.evaluate(CHECK_BM)
                    if e:bad.append((tab,e,await pg.evaluate("JSON.stringify(BM.P)")))
                    right=r%5!=4
                    await pg.evaluate(FILL,right);await pg.click('#bmcheck')
                    okshown=await pg.evaluate("!!document.querySelector('#bmres .dr-fb.ok')");steps=await pg.evaluate("document.querySelectorAll('#bmres .bm-steps li').length")
                    if okshown!=right or steps<3:bad.append((tab,'feedback',right,okshown,steps))
                    if r==0:await pg.screenshot(path=SH+f'drills_bm_{tab}_{n}.png',full_page=True)
                    if r==4:await pg.screenshot(path=SH+f'drills_bm_{tab}_wrong_{n}.png',full_page=True)
                    await chk('bm-'+tab);await pg.click('#bmbody .dr-btns .btn:not(.primary)');await pg.wait_for_timeout(15)
            st=await pg.evaluate("bmRec()")
            print(n,'burnmath scored problems 120 + unscored 75, problems/feedback errors',len(bad),bad[:3],'rec',st)
            await pg.evaluate("location.hash='drills'");await pg.wait_for_timeout(150);await chk('list2')
            print(n,'overflow',overflow[:10],'errors',errs);total_err+=len(errs)+len(overflow)+len(bad)
            await ctx.close()
        await b.close()
        print('TOTAL PROBLEMS',total_err)
asyncio.run(main())
