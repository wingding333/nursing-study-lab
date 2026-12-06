"""Burn Simulator regression: Learn stepper (worked + try), mistake diagnosis, patient generator math, case TBSA, sandbox, both sizes.
Run from repo root: python3 tools/playburn.py  (needs /home/claude/hub -> repo, dist built)."""
import asyncio, sys, math
from _serve import SERVE
from playwright.async_api import async_playwright
URL=SERVE+'/dist/index.html#burnsim'
OVF="document.documentElement.scrollWidth>innerWidth+1||[...document.querySelectorAll('#main *')].some(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+2&&getComputedStyle(e).position!=='fixed'&&!e.closest('.bl-tabs,.bsim-case-grid')})"
FAILS=[]
def ck(c,m):
    if not c: FAILS.append(m); print('FAIL',m)

GEN="""()=>{const bad=[];let peds=0,lb=0,sup=0,ph=0,cls={low:0,ok:0,hi:0};
 for(let s=1;s<=400;s++){const p=BSIM._gen(s),E=p.E;
  if(p.peds)peds++;if(p.lb)lb++;if(p.ph>0)ph++;cls[p.uoCls]++;if(Object.values(p.sel).includes('sup'))sup++;
  if(!(E.T>=9))bad.push(['T<9',s,E.T]);if(!(E.due>0))bad.push(['due<=0',s]);if(p.kg%5)bad.push(['kg',s]);
  if(p.lb&&Math.abs(p.lb/2.2-p.kg)>0.06)bad.push(['lb',s]);
  if(Math.abs(E.total-4*p.kg*E.T)>1e-6)bad.push(['total',s]);
  if(Math.abs(E.rate1-E.due/(8-p.burnMin/60))>1e-6)bad.push(['rate1',s]);
  if(p.peds&&p.kg>=30)bad.push(['pedskg',s]);
  if(p.ph>=E.half)bad.push(['ph>=half',s]);}
 return {bad:bad.slice(0,6),nbad:bad.length,peds,lb,sup,ph,cls}}"""
CASES="""()=>{const out=[];for(const c of BSIM._CASES){BSIM.loadCase(c.id);const T=BSIM._tbsa();const p=BSIM._park();
  out.push([c.id,T,c.tbsa,Math.round(p.rate1),p.total])}return out}"""
# Solve every step through the UI using the generator's own expected values (independent of the UI's checking code path).
SOLVE="""async(seed)=>{BSIM.nextPatient(seed);await new Promise(r=>setTimeout(r,60));const L=BSIM._lrn(),E=L.pt.E,pt=L.pt;
 const ans=[{v:E.T},{v:E.total},{half:E.half,left:E.left},{v:E.due},{r1:E.rate1,r2:E.rate2},{t:E.uoT,a:pt.uoCls==='low'?'up':pt.uoCls==='hi'?'down':'keep'}];
 const log=[];
 for(let i=0;i<6;i++){const a=ans[i];
  for(const k in a){if(k==='a'){document.querySelector('.bl-cb[data-k="'+a[k]+'"]').click()}else{const el=document.querySelector('.bl-in[data-f="'+k+'"]');el.value=String(Math.round(a[k]*100)/100);el.dispatchEvent(new Event('input'))}}
  document.getElementById('bl-chk').click();await new Promise(r=>setTimeout(r,20));
  const ok=!!document.getElementById('bl-go');log.push(ok);if(!ok){log.push(document.getElementById('bl-fb').innerText);break}
  document.getElementById('bl-go').click();await new Promise(r=>setTimeout(r,20))}
 return {log,sum:!!document.querySelector('.bl-sum'),score:(document.querySelector('.bl-score')||{}).innerText}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,n in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            pg=await b.new_page(viewport={'width':w,'height':h},color_scheme=sch);errs=[]
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_TUNNEL' not in m.text and 'Failed to load resource' not in m.text else None)
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.goto(URL);await pg.wait_for_timeout(500)
            # default = Learn tab, worked example
            ck(await pg.query_selector('#bl-root') is not None,n+' learn tab not default')
            ck(not await pg.evaluate(OVF),n+' overflow learn worked')
            await pg.evaluate("BSIM.nextPatient(7)");await pg.wait_for_timeout(100)
            await pg.screenshot(path=f'shots/burn_after_worked1_{n}.png',full_page=True)
            # walk the worked example to the summary
            for i in range(6):
                await pg.click('#bl-next');await pg.wait_for_timeout(40)
                if i==2:
                    await pg.screenshot(path=f'shots/burn_after_worked4_{n}.png',full_page=True)
            ck(await pg.query_selector('.bl-sum') is not None,n+' worked summary missing')
            await pg.screenshot(path=f'shots/burn_after_summary_{n}.png',full_page=True)
            # generator invariants (once)
            if n=='desk':
                g=await pg.evaluate(GEN);print('gen',g);ck(g['nbad']==0,'generator invariants '+str(g['bad']))
                ck(g['peds']>40 and g['lb']>40 and g['sup']>100 and g['ph']>100 and min(g['cls'].values())>60,'generator variety '+str(g))
                cs=await pg.evaluate(CASES);print('cases',cs)
                for c in cs: ck(abs(c[1]-c[2])<=0.5,'case tbsa '+str(c))
                await pg.evaluate("setTimeout(()=>{},0)")
            # try mode: solve 6 random patients via the UI
            await pg.goto(URL);await pg.wait_for_timeout(300)
            await pg.evaluate("BSIM.setLMode('try')");await pg.wait_for_timeout(80)
            for seed in (3,11,29,64,101,222):
                r=await pg.evaluate(f"({SOLVE})({seed})")
                ck(all(x is True for x in r['log']) and r['sum'],f'{n} solve seed {seed}: {r}')
                ck(r['score'] and r['score'].startswith('6/6'),f'{n} score seed {seed}: {r["score"]}')
            # diagnosis messages
            await pg.evaluate("BSIM.nextPatient(11)");await pg.wait_for_timeout(60)
            pt=await pg.evaluate("(()=>{const L=BSIM._lrn();return {ph:L.pt.ph,kg:L.pt.kg,peds:L.pt.peds,lb:L.pt.lb,burnMin:L.pt.burnMin,E:L.pt.E}})()")
            print('diag patient',pt['kg'],pt['peds'],pt['ph'],pt['burnMin'])
            async def try_step(vals,idx):
                # jump to step idx (internal), fill, check, return feedback text
                await pg.evaluate(f"BSIM._goto({idx})")
                await pg.wait_for_timeout(40)
                return await pg.evaluate("""async(vals)=>{for(const k in vals){if(k==='a'){document.querySelector('.bl-cb[data-k="'+vals[k]+'"]').click()}else{const el=document.querySelector('.bl-in[data-f="'+k+'"]');el.value=String(vals[k]);el.dispatchEvent(new Event('input'))}}
                  document.getElementById('bl-chk').click();await new Promise(r=>setTimeout(r,20));return document.getElementById('bl-root').innerText}""",vals)
            E=pt['E']
            async def expect(idx,vals,phrase):
                t=await try_step(vals,idx);ck(phrase.lower() in t.lower(),f'{n} diag step{idx} {vals} expected "{phrase}" got: {t[-260:]!r}')
            # step 1: counted superficial
            ex=await pg.evaluate("(()=>{const L=BSIM._lrn();return L.pt.E.Tall!==L.pt.E.T})()")
            if ex: await expect(0,{'v':E['Tall']},'counted the superficial')
            await expect(0,{'v':E['Tother']} if E['Tother']!=E['T'] else {'v':E['T']+9},'wrong chart' if E['Tother']!=E['T'] else 'Too high')
            await expect(1,{'v':E['total']/2},'gave only half')
            await expect(1,{'v':2*pt['kg']*E['T']},'2 mL/kg')
            await expect(1,{'v':3*pt['kg']*E['T']},'used 3 mL')
            await expect(2,{'half':E['half'],'left':8},'started the 8-hour clock at arrival')
            if abs(E['eh']-E['left'])>0.05: await expect(2,{'half':E['half'],'left':E['eh']},'hours elapsed')
            await expect(2,{'half':E['total'],'left':E['left']},'whole 24-hr total')
            if pt['ph']>0:
                await expect(3,{'v':E['half']},'forgot to subtract')
                await expect(3,{'v':E['total']-pt['ph']},'24-hr total')
                await expect(3,{'v':E['half']+pt['ph']},'added instead')
            await expect(4,{'r1':E['due']/8,'r2':E['rate2']},'divided by 8')
            await expect(4,{'r1':E['rate1'],'r2':E['total']/16},'whole 24-hr total')
            await expect(5,{'t':pt['kg']*(0.5 if pt['peds'] or pt['kg']<30 else 1),'a':'keep'},'factor')
            wrong={'low':'down','hi':'up','ok':'up'}[await pg.evaluate("BSIM._lrn().pt.uoCls")]
            await expect(5,{'t':E['uoT'],'a':wrong},'Mistake')
            await pg.screenshot(path=f'shots/burn_after_miss_{n}.png',full_page=True)
            # hint + show-me path
            await pg.evaluate("BSIM._goto(4)");await pg.wait_for_timeout(40)
            await pg.click('#bl-hint');await pg.wait_for_timeout(40)
            ck(await pg.query_selector('.bl-hintbox') is not None,n+' hint box missing')
            await pg.screenshot(path=f'shots/burn_after_try5_{n}.png',full_page=True)
            ck(not await pg.evaluate(OVF),n+' overflow try')
            # advanced hides formulas
            await pg.evaluate("BSIM.setLevel('adv')");await pg.wait_for_timeout(60)
            ck(await pg.query_selector('.bl-formula') is None,n+' advanced still shows formula')
            await pg.evaluate("BSIM.setLevel('beg')")
            # sandbox tab still works
            await pg.evaluate("BSIM.setTab('sandbox')");await pg.wait_for_timeout(80)
            await pg.evaluate("BSIM.reset()");await pg.wait_for_timeout(40)
            await pg.click('.bsim-zone[data-k="ch"]');await pg.wait_for_timeout(40)
            await pg.click('.bsim-zone[data-k="ab"]');await pg.wait_for_timeout(40)
            tb=await pg.evaluate("BSIM._tbsa()");ck(tb==18,f'{n} sandbox tbsa {tb}')
            await pg.evaluate("BSIM.loadCase('c3')");await pg.wait_for_timeout(80)
            ck(await pg.evaluate("Math.round(BSIM._park().rate1)")==560,n+' c3 rate')
            ck(await pg.query_selector('.bsim-case.ok') is not None,n+' case check should show ok for loaded case')
            ck(not await pg.evaluate(OVF),n+' overflow sandbox')
            await pg.screenshot(path=f'shots/burn_after_sandbox_{n}.png',full_page=True)
            print(n,'errors',errs);ck(not errs,n+' errors '+str(errs[:3]));await pg.close()
        await b.close()
    print('FAILS',len(FAILS));sys.exit(1 if FAILS else 0)
asyncio.run(main())
