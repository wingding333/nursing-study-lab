#!/usr/bin/env python3
"""Rigged-nurse screenshots (needs a built dist/ and three@0.170.0 unpacked at /tmp/threepack/package).
Freezes the game loop and poses the runner deterministically: run / jump / slide / hit at quality lv0 and lv2, menu,
plus the procedural fallback with nurse.glb answering 404. Output: shots/nurse_<tag>_<pose>[_zoom].png
Usage: python3 tools/shoot_run_nurse.py [lv0 lv2 404 look]   (default: all)"""
import asyncio, os, sys, json
from _serve import SERVE, ROOT
from playwright.async_api import async_playwright
from PIL import Image, ImageDraw
GL = ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
# pose = R fields. step: run phase = step*1.3/2pi; jump frame follows vy; slide frame follows the slide countdown
POSES = [('run', {}), ('run2', {'step': 2.4}), ('jump_up', {'y': .8, 'vy': 7}), ('jump_top', {'y': 1.3, 'vy': 0}),
         ('jump_down', {'y': .6, 'vy': -7}), ('slide', {'slide': .4}), ('hit', {'inv': 1.3, 't': 1.14})]

async def three(r):
    fp = '/tmp/threepack/package/' + r.request.url.split('three@0.170.0/', 1)[1].split('?')[0]
    if os.path.isfile(fp): await r.fulfill(status=200, body=open(fp, 'rb').read(), headers={'content-type': 'text/javascript', 'access-control-allow-origin': '*'})
    else: await r.fulfill(status=404, body='')

def zoom(path):
    im = Image.open(path); w, h = im.size
    im.crop((int(w*.40), int(h*.28), int(w*.60), int(h*.92))).resize((int(w*.2)*2, int(h*.64)*2), Image.LANCZOS).save(path.replace('.png', '_zoom.png'))

async def run(b, tag, lv, missing=False, look=None, skin=None, acc=None, poses=POSES, vp=(1512, 860)):
    ctx = await b.new_context(viewport={'width': vp[0], 'height': vp[1]}); pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append(m.text) if m.type in ('error', 'warning') and 'GL Driver' not in m.text else None)
    await pg.route('**/cdn.jsdelivr.net/npm/three@0.170.0/**', three)
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(status=200, body='', headers={'content-type': 'text/css'}))
    if missing: await pg.route('**/nurse.b64.txt', lambda r: r.fulfill(status=404, body=''))
    st = {'intrOn': False, 'runmute': True, 'runspeed': 'normal', 'runq': 'high'}
    if look: st['runlook'] = look
    if skin: st['runskin'] = skin; st['runbest'] = {'x': 999999}
    if acc: st['runaccessory'] = acc
    await pg.add_init_script(''.join(f"localStorage.setItem('n316e4:{k}',{json.dumps(json.dumps(v))});" for k, v in st.items()))
    await pg.goto(SERVE + '/dist/index.html#run')
    await pg.wait_for_function('run3dOn()', timeout=60000)
    loaded = await pg.evaluate('runNurseLoad().then(n=>!!n)')
    assert loaded != missing, f'{tag}: nurse.glb loaded={loaded}, expected {not missing} (screenshots would show the wrong runner)'
    await pg.wait_for_timeout(1500)
    await pg.locator('#runstage').screenshot(path=f'{ROOT}/shots/nurse_{tag}_menu.png')
    # skip the quiz/gate (software GL is far too slow to play to the segment): stop the loop and stage the running phase by hand
    await pg.evaluate(f"""runStart();cancelAnimationFrame(RUN.raf);RQ.lv={lv};runQApply();$('#runread').hidden=true;$('#runlanes').hidden=true;$('#runstage').classList.add('segrun');
      Object.assign(RUN,{{phase:'run',gate:null,seg:null,objs:[],coins:[],x:1,lane:1,vx:0,shake:0}})""")
    info = None
    for name, s in poses:
        base = {'y': 0, 'vy': 0, 'slide': 0, 'inv': 0, 't': 5.14, 'step': .6, **s}
        # many frames so the 0.12 s crossfade and the squash settle
        await pg.evaluate(f"""new Promise(done=>{{let n=0;Object.assign(RUN,{json.dumps(base)});const f=()=>{{runRender(RUN);if(++n<5)setTimeout(f,40);else done()}};f()}})""")
        path = f'{ROOT}/shots/nurse_{tag}_{name}.png'
        await pg.locator('#runstage').screenshot(path=path); zoom(path)
        info = await pg.evaluate('RUN3D.heroInfo()')
        assert bool(info['model']) != missing, f'{tag} {name}: glb in use={info["model"]}, expected {not missing}'
    if len(poses) > 1:   # contact sheet at game-camera distance
        ims = [Image.open(f'{ROOT}/shots/nurse_{tag}_{n}.png') for n, _ in poses]
        w, h = ims[0].size; cw, ch = int(w*.26), int(h*.68)
        out = Image.new('RGB', (cw*4, ch*2), 'black')
        for i, ((n, _), im) in enumerate(zip(poses, ims)):
            c = im.crop((int(w*.37), int(h*.22), int(w*.37)+cw, int(h*.22)+ch)); ImageDraw.Draw(c).text((8, 8), f'{tag} {n}', fill='red'); out.paste(c, ((i % 4)*cw, (i//4)*ch))
        out.save(f'{ROOT}/shots/nurse_{tag}_contact.png')
    print(tag, 'model', info and info['model'], 'lv', info and info['lvl'], 'info', await pg.evaluate('RUN3D.info()'), 'errors', errs[:5])
    await ctx.close()
    return info

async def main():
    want = sys.argv[1:] or ['lv0', 'lv2', '404', 'look']
    os.makedirs(f'{ROOT}/shots', exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch(args=GL)
        for tag, lv, missing in (('lv0', 0, False), ('lv2', 2, False), ('404', 0, True)):
            if tag in want:
                i = await run(b, tag, lv, missing)
                assert i
        if 'look' in want:
            await run(b, 'look_deep_violet_glasses', 0, look={'tone': 'deep', 'hair': 'bun', 'build': 'std'}, skin='violet', acc='glasses', poses=POSES[:1])
            await run(b, 'look_rose_pin', 0, look={'tone': 'tan', 'hair': 'pony', 'build': 'broad'}, skin='rose', acc='badge', poses=POSES[:1])
            await run(b, 'phone', 1, poses=POSES[:1], vp=(390, 844))
        await b.close()
    print('ALL SHOTS OK (glb use asserted on every pose)')
asyncio.run(main())
