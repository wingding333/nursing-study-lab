import sys,zipfile,re
z=zipfile.ZipFile(sys.argv[1]); names=z.namelist()
def slnum(n): return int(re.search(r'slide(\d+)\.xml',n).group(1))
for s in sorted([n for n in names if re.match(r'ppt/slides/slide\d+\.xml$',n)],key=slnum):
    rel=s.replace('slides/','slides/_rels/')+'.rels'
    if rel not in names: continue
    r=z.read(rel).decode()
    for t in re.findall(r'Target="\.\./diagrams/(data\d+\.xml)"',r):
        x=z.read('ppt/diagrams/'+t).decode()
        txt=[]
        for p in re.findall(r'<a:p>(.*?)</a:p>',x,re.S):
            w=''.join(re.findall(r'<a:t>(.*?)</a:t>',p))
            if w.strip(): txt.append(w.strip())
        print(f"\n=== SLIDE {slnum(s)} [smartart] ===\n"+"\n".join(txt))
