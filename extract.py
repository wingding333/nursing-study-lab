import sys
from pptx import Presentation
p=Presentation(sys.argv[1])
for i,s in enumerate(p.slides,1):
    print(f"\n=== SLIDE {i} ===")
    for sh in s.shapes:
        if sh.has_text_frame:
            t="\n".join(par.text for par in sh.text_frame.paragraphs if par.text.strip())
            if t.strip(): print(t)
        if getattr(sh,"has_table",False) and sh.has_table:
            for r in sh.table.rows: print(" | ".join(c.text for c in r.cells))
        if sh.shape_type==13: print("[IMAGE]")
    if s.has_notes_slide:
        n=s.notes_slide.notes_text_frame.text.strip()
        if n: print("NOTES:",n)
