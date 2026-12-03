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
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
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

# ---- "More ways to study" glass tiles + bubble footer: structure, overflow, label contrast >= 4.5, calm/reduced motion ----
import io,struct
def _lum(c):
    f=lambda v:(v/255/12.92) if v/255<=.03928 else (((v/255)+.055)/1.055)**2.4
    return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])
def _cr(a,b):
    la,lb=_lum(a),_lum(b);hi,lo=max(la,lb),min(la,lb);return (hi+.05)/(lo+.05)
async def ways():
    from PIL import Image
    fails=[]
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w,h,sch,calm in ((1512,860,'light',False),(390,844,'dark',False),(1512,860,'light',True),(390,844,'dark',True)):
            ctx=await b.new_context(viewport={'width':w,'height':h},color_scheme=sch,reduced_motion='reduce' if calm else 'no-preference')
            pg=await ctx.new_page();errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.route('**/fonts.googleapis.com/**',lambda r:r.abort())
            await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
            await pg.goto('file:///home/claude/hub/dist/index.html#home');await pg.wait_for_timeout(900)
            tag=f'{w}{sch}{"-calm" if calm else ""}'
            info=await pg.evaluate("""()=>{const ws=[...document.querySelectorAll('.b-ways .way')];return {n:ws.length,svg:ws.filter(x=>x.querySelector('i svg')).length,field:!!document.querySelector('.b-ways .wy-field'),
              ofl:document.documentElement.scrollWidth>innerWidth,labelsOk:ws.every(x=>x.querySelector('span').textContent.trim().length>0),
              anim:[...document.querySelectorAll('.wy-field b')].some(b=>getComputedStyle(b).animationName!=='none'),
              smallTap:ws.filter(x=>{const r=x.getBoundingClientRect();return r.width<44||r.height<44}).length}}""")
            print(tag,info,'errors',errs)
            if info['n']<21:fails.append(tag+' tiles '+str(info['n']))
            if info['svg']!=info['n']:fails.append(tag+' svg glyphs '+str(info['svg']))
            if not info['field']:fails.append(tag+' no bubble field')
            if info['ofl']:fails.append(tag+' horizontal overflow')
            if info['smallTap']:fails.append(tag+' tap target <44px')
            if calm and info['anim']:fails.append(tag+' bubbles animate under reduced motion')
            if not calm and not info['anim']:fails.append(tag+' bubbles not animating')
            if errs:fails.append(tag+' page errors')
            # label contrast: hide label text, sample backdrop pixels behind each label, compare with the real text colour
            await pg.evaluate("document.querySelector('.b-ways').scrollIntoView({block:'center'})");await pg.wait_for_timeout(300)
            boxes=await pg.evaluate("""()=>[...document.querySelectorAll('.b-ways .way span')].map(s=>{const r=s.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,c:getComputedStyle(s).color}}).filter(b=>b.y>0&&b.y+b.h<innerHeight)""")
            await pg.add_style_tag(content='.b-ways .way span{color:transparent!important}')
            png=await pg.screenshot();im=Image.open(io.BytesIO(png)).convert('RGB')
            worst=99
            for bx in boxes:
                tc=[int(float(v)) for v in bx['c'].replace('rgba(','').replace('rgb(','').replace(')','').split(',')[:3]]
                for yy in range(int(bx['y']),int(bx['y']+bx['h']),2):
                    for xx in range(int(bx['x']),int(bx['x']+bx['w']),3):
                        if 0<=xx<im.width and 0<=yy<im.height:worst=min(worst,_cr(tc,im.getpixel((xx,yy))))
            print(tag,'labels sampled',len(boxes),'min contrast %.1f'%worst)
            if worst<4.5:fails.append(tag+' label contrast %.1f'%worst)
            await ctx.close()
        await b.close()
    print('WAYS FAILS',fails)
    if fails:raise SystemExit(1)
asyncio.run(ways())
