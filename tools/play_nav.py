"""Nav regression: every rail route + every #more tile + bottom bar, at 1512x860 light and 390x844 dark.
Asserts: no pageerror, no console error, non-empty view, no horizontal overflow, correct aria-current.
Also: drill-burnmath with BM_SCORED=true (answers scored), cram/night download button (hidden when claude.use('downloads') is unavailable)."""
import asyncio,sys
from _serve import SERVE
from playwright.async_api import async_playwright
URL=SERVE+'/dist/index.html'
SH='/home/claude/hub/shots/'
OV="""(()=>{const m=document.getElementById('main');const bad=[];if(document.documentElement.scrollWidth>innerWidth)bad.push('doc '+document.documentElement.scrollWidth);
 if(m.scrollWidth>m.clientWidth+1)bad.push('main '+m.scrollWidth+'>'+m.clientWidth);return bad})()"""
STATE="""(v)=>{const w=document.querySelector('#main .wrap');const txt=w?w.innerText.trim().length:0;
 const navs=[...document.querySelectorAll('nav button[data-v]')];
 const wrong=navs.filter(b=>{const exp=b.dataset.v===v;return (b.getAttribute('aria-current')==='page')!==exp}).map(b=>b.closest('nav').className+':'+b.dataset.v+'='+b.getAttribute('aria-current'));
 const cur=navs.filter(b=>b.getAttribute('aria-current')==='page'&&b.offsetParent!==null).length;
 return {txt,wrong,cur,hash:location.hash}}"""
FILL_BM="""()=>{const P=BM.P;const set=(id,v)=>{const e=document.getElementById(id);if(e)e.value=String(v)};
 if(P.n)set('bm_tb',P.n.tbsa);if(P.p){set('bm_tot',P.p.total);set('bm_r1',Math.round(P.p.first));set('bm_r2',Math.round(P.p.nxt))}}"""
NOISE=('fonts.googleapis','fonts.gstatic','ERR_FAILED','ERR_BLOCKED')

async def main():
    total=0
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,tag in [(1512,860,'light','desk'),(390,844,'dark','phone')]:
            ctx=await b.new_context(viewport={'width':w,'height':h},color_scheme=sch);pg=await ctx.new_page()
            errs=[];cons=[];bad=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m:cons.append(m.text) if m.type=='error' and not any(n in m.text for n in NOISE) else None)
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            await pg.goto(URL+'#home');await pg.wait_for_timeout(400)
            rail=await pg.evaluate("[...document.querySelectorAll('nav.rail button[data-v]')].map(b=>b.dataset.v)")
            bottom=await pg.evaluate("[...document.querySelectorAll('nav.bottom button[data-v]')].map(b=>b.dataset.v)")
            railvis=await pg.evaluate("getComputedStyle(document.querySelector('nav.rail')).display!=='none'")
            botvis=await pg.evaluate("getComputedStyle(document.querySelector('nav.bottom')).display!=='none'")
            async def verify(v,how):
                await pg.wait_for_timeout(250)
                s=await pg.evaluate(STATE,v);o=await pg.evaluate(OV)
                if s['txt']<20:bad.append((how,v,'empty view',s['txt']))
                if s['wrong']:bad.append((how,v,'aria-current',s['wrong'][:4]))
                if s['cur']<1 and v in rail+bottom and (railvis and v in rail or botvis and v in bottom):bad.append((how,v,'no visible aria-current'))
                if o:bad.append((how,v,'overflow',o))
            n=0
            # 1) every rail route via hash
            for v in rail+['more']:
                await pg.evaluate(f"location.hash='{v}'");await verify(v,'hash');n+=1
                await pg.screenshot(path=SH+f'nav_{v}_{tag}.png')
            # 2) click the visible nav (rail on desk, bottom bar on phone)
            navsel='nav.rail' if railvis else 'nav.bottom'
            for v in (rail if railvis else bottom):
                await pg.evaluate("location.hash='home'");await pg.wait_for_timeout(150)
                await pg.click(f'{navsel} button[data-v="{v}"]');await verify(v,'click-'+navsel);n+=1
            # 3) every #more tile
            await pg.evaluate("location.hash='more'");await pg.wait_for_timeout(200)
            tiles=await pg.evaluate("document.querySelectorAll('.moregrid .moretile').length")
            if tiles!=len(rail):bad.append(('more tiles',tiles,'rail',len(rail)))
            for i in range(tiles):
                await pg.evaluate("location.hash='more'");await pg.wait_for_timeout(150)
                await pg.locator('.moregrid .moretile').nth(i).click()
                v=(await pg.evaluate("location.hash.slice(1)")).split('-')[0];await verify(v,'more-tile');n+=1
            # 4) subroutes keep parent nav current
            for hsh,par in [('drill-burnmath','drills'),('mockrun','mock')]:
                await pg.evaluate(f"location.hash='{hsh}'");await pg.wait_for_timeout(250)
                cur=await pg.evaluate("[...document.querySelectorAll('nav button[aria-current=page]')].map(b=>b.dataset.v)")
                if any(c!=par for c in cur) or not cur:bad.append(('subroute current',hsh,cur))
                await pg.evaluate("location.hash='home'");await pg.wait_for_timeout(150)
            # 5) burn math scored
            await pg.evaluate("location.hash='drill-burnmath'");await pg.wait_for_timeout(250)
            if not await pg.evaluate("BM_SCORED===true"):bad.append('BM_SCORED not true')
            for tab in ['nines','park','both']:
                await pg.evaluate(f"BM.tab('{tab}')");await pg.wait_for_timeout(120)
                before=await pg.evaluate("bmRec()")
                if not await pg.query_selector('#bmcheck'):bad.append((tab,'no check button'));continue
                await pg.evaluate(FILL_BM);await pg.click('#bmcheck');await pg.wait_for_timeout(80)
                after=await pg.evaluate("bmRec()")
                ok=await pg.evaluate("!!document.querySelector('#bmres .dr-fb.ok')")
                if not ok or after['reps']!=before['reps']+1 or after['ok']!=before['ok']+1:bad.append((tab,'right answer not scored',before,after))
                st=await pg.evaluate("document.getElementById('bmstreak').textContent")
                if str(after['streak'])!=st:bad.append((tab,'streak ui',st,after['streak']))
                # wrong answer scored as wrong
                await pg.click('#bmbody .dr-btns .btn:not(.primary)');await pg.wait_for_timeout(60)
                await pg.evaluate("document.querySelectorAll('#bmbody input').forEach(e=>e.value='1')");await pg.click('#bmcheck');await pg.wait_for_timeout(80)
                a2=await pg.evaluate("bmRec()")
                if await pg.evaluate("!!document.querySelector('#bmres .dr-fb.ok')") or a2['reps']!=after['reps']+1 or a2['streak']!=0:bad.append((tab,'wrong answer not scored',a2))
                # double check does not double count
                await pg.click('#bmcheck');await pg.wait_for_timeout(50)
                if (await pg.evaluate("bmRec()"))['reps']!=a2['reps']:bad.append((tab,'double count'))
                if await pg.evaluate(OV):bad.append((tab,'bm overflow'))
            await pg.screenshot(path=SH+f'nav_burnmath_{tag}.png',full_page=True)
            # 6) download button paths on cram + night
            SCEN={
             'absent':"delete window.claude",
             'no-use':"window.claude={}",
             'sync-throw':"window.claude={use(){throw Object.assign(new Error('nope'),{code:'unsupported'})}}",
             'reject':"window.claude={use(){return Promise.reject(Object.assign(new Error('nope'),{code:'unsupported'}))}}",
             'null':"window.claude={use(){return Promise.resolve(null)}}",
             'ok':"window.__saved=[];window.claude={use(c){return Promise.resolve(c==='downloads'?{save(o){window.__saved.push(o);return Promise.resolve()}}:null)}}",
             'save-fail':"window.claude={use(){return Promise.resolve({save(){return Promise.reject(Object.assign(new Error('x'),{code:'weird'}))}})}}",
             'save-host':"window.claude={use(){return Promise.resolve({save(){return Promise.reject(Object.assign(new Error('x'),{code:'host_unavailable'}))}})}}",
            }
            for sc,js in SCEN.items():
                for view,kind in [('cram','cram'),('night','night')]:
                    e0=len(errs)
                    await pg.evaluate("location.hash='home'");await pg.wait_for_timeout(100)
                    await pg.evaluate(js+";CR_DL=null");await pg.evaluate(f"location.hash='{view}'");await pg.wait_for_timeout(250)
                    vis=await pg.evaluate("[...document.querySelectorAll('.crdl')].some(b=>!b.hidden)")
                    expect=sc in('ok','save-fail','save-host')
                    if vis!=expect:bad.append(('download',sc,view,'visible',vis))
                    # calling crSave directly must never throw
                    r=await pg.evaluate(f"crSave('{kind}').then(()=>'ok',e=>'THROW '+e)")
                    await pg.wait_for_timeout(80)
                    if r!='ok':bad.append(('download',sc,view,r))
                    if sc=='ok':
                        sv=await pg.evaluate("window.__saved.map(o=>[o.filename,o.data.length,(!/<details/.test(o.data)||/<details[^>]*open/.test(o.data)),/<button/.test(o.data)])")
                        if not sv or not sv[-1][2] or sv[-1][3] or sv[-1][1]<2000:bad.append(('download ok payload',view,sv))
                        lab=await pg.evaluate("document.querySelector('.crdl').textContent")
                        if 'Saved' not in lab:bad.append(('download ok label',view,lab))
                    if sc=='save-fail' and await pg.evaluate("[...document.querySelectorAll('.crdl')].some(b=>!b.hidden)"):bad.append(('download fail not hidden',view))
                    if len(errs)>e0:bad.append(('download pageerror',sc,view,errs[e0:]))
            await pg.evaluate("delete window.claude;CR_DL=null")
            print(tag,f'{w}x{h}',sch,'rail',len(rail),'bottom',len(bottom),'checks',n,'bad',len(bad),bad[:8],'pageerrors',errs[:3],'console',cons[:3])
            total+=len(bad)+len(errs)+len(cons)
            await ctx.close()
        await b.close()
    print('TOTAL PROBLEMS',total)
    sys.exit(1 if total else 0)
asyncio.run(main())
