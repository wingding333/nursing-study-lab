import pathlib,re,json
R=pathlib.Path(__file__).resolve().parent.parent
b=R/'build'
t=(b/'template.html').read_text()
data='\n'.join((b/f).read_text() for f in ['guide_ch50.js','guide_ch51.js','guide_ch21.js'])
# order: blueprint, extras after each chapter
order_js="\nG.sort((a,b)=>{const o={'50':0,'21':1,'51':2};return o[a.ch]-o[b.ch]||((a.bp||99)-(b.bp||99))});\n"
css=(b/'shell.css').read_text()+'\n'+'\n'.join(x.read_text() for x in sorted(b.glob('css_*.css')) if x.name!='css_burnsim.css')
# Mock pools: bank/*.json (plain text strings) -> MKX. Text is HTML-escaped here and the stem wrapped in <p>.
def h(s): return re.sub(r'&(?=[#a-zA-Z0-9])','&amp;',s).replace('<','&lt;').replace('>','&gt;')
def walk(v): return h(v) if isinstance(v,str) else [walk(x) for x in v] if isinstance(v,list) else v
def bank():
    items,seen=[],set()
    for name in [f'ch{n}' for n in range(52,62)]+['all']+[f'ch{n}b' for n in range(52,62)]:
        f=R/'bank'/f'{name}.json'
        if not f.exists(): print('WARNING bank file missing:',f.name); continue
        try: qs=json.loads(f.read_text())
        except ValueError as e: print('WARNING bank file skipped (bad JSON):',f.name,e); continue
        for q in qs:
            if q['id'] in seen: print('WARNING duplicate bank id skipped:',q['id']); continue
            seen.add(q['id'])
            o={k:(v if k in ('id','tp','fmt') else walk(v)) for k,v in q.items()}
            o['mk']=name.removeprefix('ch'); o['stem']='<p>'+o['stem']+'</p>'
            items.append(o)
    print('bank items',len(items))
    return 'MKX.push(...'+json.dumps(items,ensure_ascii=False)+');'
import os,fnmatch
# Early publish: PENDING_FILES (globs) are left out while being rewritten; PENDING_VIEWS show a placeholder.
PF=[x for x in os.environ.get('PENDING_FILES','').split(',') if x]
PV=[x for x in os.environ.get('PENDING_VIEWS','').split(',') if x]
def js(f):
    if f.startswith('mk_') or any(fnmatch.fnmatch(f,g) for g in PF): return ''
    return bank() if f=='@bank' else (b/f).read_text()
# Text size (accessibility): every px inside a CSS font / font-size declaration is multiplied by --ts (1 = unchanged).
def scale(m): return m.group(1)+re.sub(r'(?<![\w.])(\d*\.?\d+)px',r'calc(\1px*var(--ts,1))',m.group(2))
css=re.sub(r'((?<![\w-])font(?:-size)?\s*:)([^;{}]+)',scale,css)
out=t.replace('/*CSS*/',css).replace('/*DATA*/',data+order_js).replace('/*APP*/','\n'.join(js(f) for f in ['app.js','ui.js','qengine.js','qbank.js','cmp.js','glance.js','home2.js','intr_data.js','intr.js','mock.js','ngn.js','rf_data.js','focus.js','xr_run.js','run.js']+sorted(x.name for x in b.glob('sw_*.js'))+sorted(x.name for x in b.glob('pm_*.js'))+sorted(x.name for x in b.glob('qb_*.js'))+sorted(x.name for x in b.glob('tr_*.js'))+sorted(x.name for x in b.glob('mk_*.js'))+['@bank']+sorted(x.name for x in b.glob('ng_*.js'))+sorted(x.name for x in b.glob('cmp_*.js'))+sorted(x.name for x in b.glob('mod_*.js') if x.name!='mod_burnsim.js')))
out=out.replace('n316e4','n210e4')
if PV: i=out.rfind('</body>'); out=out[:i]+('<script>'+';'.join("VIEWS[%r]=()=>'<div class=card style=padding:28px><h2>Being added</h2><p>This section is being rewritten for Pharm Exam 4 and will appear in the next update. The guide and mock exams are ready now.</p></div>'"%v for v in PV)+'</script>')+out[i:]
(R/'dist').mkdir(exist_ok=True)
p=R/'dist'/'index.html';p.write_text(out);print(len(out))
# real rigged nurse model (loaded at runtime from ./nurse.b64.txt, base64 because artifact hosting does not serve .glb; the page falls back to the procedural runner without it)
import shutil
_g = R/'assets'/'nurse.glb'
if _g.exists(): __import__('base64'); (R/'dist'/'nurse.b64.txt').write_bytes(__import__('base64').b64encode(_g.read_bytes())); print('nurse.b64.txt', (R/'dist'/'nurse.b64.txt').stat().st_size)
