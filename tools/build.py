import pathlib,re
R=pathlib.Path(__file__).resolve().parent.parent
b=R/'build'
t=(b/'template.html').read_text()
data='\n'.join((b/f).read_text() for f in ['guide_ch50.js','guide_ch51.js','guide_ch21.js'])
# order: blueprint, extras after each chapter
order_js="\nG.sort((a,b)=>{const o={'50':0,'51':1,'21':2};return o[a.ch]-o[b.ch]||((a.bp||99)-(b.bp||99))});\n"
css=(b/'shell.css').read_text()+'\n'+'\n'.join(x.read_text() for x in sorted(b.glob('css_*.css')))
# Text size (accessibility): every px inside a CSS font / font-size declaration is multiplied by --ts (1 = unchanged).
def scale(m): return m.group(1)+re.sub(r'(?<![\w.])(\d*\.?\d+)px',r'calc(\1px*var(--ts,1))',m.group(2))
css=re.sub(r'((?<![\w-])font(?:-size)?\s*:)([^;{}]+)',scale,css)
out=t.replace('/*CSS*/',css).replace('/*DATA*/',data+order_js).replace('/*APP*/','\n'.join((b/f).read_text() for f in ['app.js','ui.js','qengine.js','qbank.js','cmp.js','glance.js','home2.js','intr_data.js','intr.js','mock.js','ngn.js','rf_data.js','focus.js','run.js']+sorted(x.name for x in b.glob('sw_*.js'))+sorted(x.name for x in b.glob('pm_*.js'))+sorted(x.name for x in b.glob('qb_*.js'))+sorted(x.name for x in b.glob('tr_*.js'))+sorted(x.name for x in b.glob('mk_*.js'))+sorted(x.name for x in b.glob('mkx_*.js'))+sorted(x.name for x in b.glob('ng_*.js'))+sorted(x.name for x in b.glob('cmp_*.js'))+sorted(x.name for x in b.glob('mod_*.js'))))
p=R/'dist'/'index.html';p.write_text(out);print(len(out))
# real rigged nurse model (loaded at runtime from ./nurse.b64.txt, base64 because artifact hosting does not serve .glb; the page falls back to the procedural runner without it)
import shutil
_g = R/'assets'/'nurse.glb'
if _g.exists(): __import__('base64'); (R/'dist'/'nurse.b64.txt').write_bytes(__import__('base64').b64encode(_g.read_bytes())); print('nurse.b64.txt', (R/'dist'/'nurse.b64.txt').stat().st_size)
