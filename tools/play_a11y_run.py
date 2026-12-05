import asyncio, os, sys
from playwright.async_api import async_playwright
URL='file:///home/user/nursing-study-lab/dist/index.html#run'
ROLES={'button','slider','textbox','checkbox','radio','spinbutton','combobox','switch','menuitem','link','tab'}
async def scan(pg,cdp,state,out):
    t=await cdp.send('Accessibility.getFullAXTree')
    for n in t['nodes']:
        if n.get('ignored'):continue
        r=(n.get('role') or {}).get('value');nm=((n.get('name') or {}).get('value') or '').strip()
        if r in ROLES and not nm:
            d=''
            if 'backendDOMNodeId' in n:
                try:
                    o=await cdp.send('DOM.resolveNode',{'backendNodeId':n['backendDOMNodeId']})
                    d=(await cdp.send('Runtime.callFunctionOn',{'objectId':o['object']['objectId'],'functionDeclaration':'function(){return this.outerHTML.slice(0,160)}','returnByValue':True}))['result']['value']
                except Exception as e: d=str(e)
            out.add((state,r,d))
    # DOM fallback: every button/[role=button]/input inside run screen incl. hidden
async def run(vw,vh,scheme):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome');ctx=await b.new_context(viewport={'width':vw,'height':vh},color_scheme=scheme)
        pg=await ctx.new_page();await pg.route('http*://**',lambda r:r.abort())
        await pg.add_init_script("localStorage.setItem('n316e4:intrOn','false')")
        await pg.goto(URL);await pg.wait_for_timeout(600)
        cdp=await ctx.new_cdp_session(pg);out=set()
        await scan(pg,cdp,'menu',out)
        await pg.evaluate("runStart()");await pg.wait_for_timeout(500);await scan(pg,cdp,'read',out)
        await pg.evaluate("RUN.noToken=true;runGo()");await pg.wait_for_timeout(300);await scan(pg,cdp,'approach',out)
        await pg.evaluate("runPause(true)");await pg.wait_for_timeout(300);await scan(pg,cdp,'pause',out)
        await pg.evaluate("runPause(false)")
        await pg.evaluate("RUN.gate.z=1.31;RUN.lane=(RUN.gate.ok+1)%3;RUN.x=RUN.lane");await pg.wait_for_function("RUN.wait",timeout=15000);await scan(pg,cdp,'miss',out)
        await pg.evaluate("runContinue()");await pg.wait_for_function("RUN.phase==='read'",timeout=15000)
        await pg.evaluate("runGo();RUN.objs.push({k:'q',lane:RUN.lane,z:1.5})");await pg.wait_for_function("RUN.phase==='token'",timeout=15000);await pg.wait_for_timeout(300);await scan(pg,cdp,'token',out)
        await pg.evaluate("runStart();RUN.noToken=true;RUN.gN=4;runGo();RUN.gate.z=1.31;RUN.lane=RUN.gate.ok;RUN.x=RUN.lane");await pg.wait_for_function("RUN.phase==='boss'",timeout=20000);await pg.wait_for_timeout(300);await scan(pg,cdp,'boss',out)
        await pg.evaluate("runEnd()");await pg.wait_for_timeout(500);await scan(pg,cdp,'summary',out)
        # DOM-level check across all run elements including hidden (names computed by heuristic)
        dom=await pg.evaluate("""(()=>{route();return 0})()""");await pg.wait_for_timeout(300);await scan(pg,cdp,'menu2',out)
        await pg.evaluate("runStart()");await pg.wait_for_timeout(300)
        hid=await pg.evaluate("""[...document.querySelectorAll('button,[role=button],input')].filter(e=>{const t=(e.getAttribute('aria-label')||e.title||'').trim()||(e.labels&&[...e.labels].map(l=>l.textContent).join('').trim())||(e.tagName!=='INPUT'&&e.textContent.replace(/[\\s▲▼◀▶❚⛶🔊🔇]/gu,'').trim());return !t}).map(e=>e.outerHTML.slice(0,140))""")
        await b.close()
        print(f'{vw}x{vh} {scheme}: {len(out)} unnamed (AX)')
        for o in sorted(out):print('  ',o)
        print('  DOM heuristic (incl hidden, symbol-only text counted as unnamed):',len(hid));[print('   ',h) for h in hid]
        return len(out)
async def main():
    n=await run(1512,860,'light')+await run(390,844,'dark');sys.exit(1 if n else 0)
asyncio.run(main())
