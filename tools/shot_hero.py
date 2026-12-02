"""Screenshot the Home hero (.mission) at desktop light/dark and phone dark.
Usage: python3 tools/shot_hero.py <tag> [--video]
Writes shots/hero_<tag>_<w>_<scheme>.png (+ shots/hero_<tag>_<w>_<scheme>.webm with --video, 12 s)."""
import sys, pathlib, time
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).resolve().parent.parent
tag = sys.argv[1] if len(sys.argv) > 1 else 'now'
video = '--video' in sys.argv
out = root / 'shots'; out.mkdir(exist_ok=True)
url = (root / 'dist' / 'index.html').as_uri() + '#home'
SIZES = [(1512, 860, 'light'), (1512, 860, 'dark'), (390, 844, 'dark'), (390, 844, 'light')]
with sync_playwright() as p:
    b = p.chromium.launch(args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    for w, h, sc in SIZES:
        kw = dict(viewport={'width': w, 'height': h}, color_scheme=sc)
        if video: kw['record_video_dir'] = str(out / 'vid'); kw['record_video_size'] = {'width': w, 'height': h}
        ctx = b.new_context(**kw)
        ctx.add_init_script("try{localStorage.setItem('n316e4:intrOn','false')}catch(e){}")
        pg = ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: m.type == 'error' and 'ERR_' not in m.text and errs.append(m.text))
        pg.goto(url); pg.wait_for_timeout(3500)
        pg.locator('.mission').screenshot(path=str(out / f'hero_{tag}_{w}_{sc}.png'))
        info = pg.evaluate("()=>{const s=document.querySelector('.mission .bubbles');const c=s&&s.querySelector('canvas');return {stage:s?s.getBoundingClientRect().toJSON():null,mode:c?c.dataset.r:null}}")
        if video: pg.wait_for_timeout(12000)
        vp = pg.video.path() if video else None
        ctx.close()
        if vp: pathlib.Path(vp).rename(out / f'hero_{tag}_{w}_{sc}.webm')
        print(w, sc, 'errors', len(errs), errs[:2], info)
    b.close()
