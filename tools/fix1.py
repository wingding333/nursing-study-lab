import pathlib
def rep(f,a,b):
    p=pathlib.Path(f);s=p.read_text()
    if a not in s: raise SystemExit('NOTFOUND '+f+' :: '+a[:70])
    p.write_text(s.replace(a,b,1))
rep('guide_ch50.js',"""<div class=flag>Textbook hepatopulmonary syndrome (outside this slide set) is intrapulmonary vascular dilation → hypoxemia. Your professor defines it through ascites pressure. <b>Answer with her definition.</b></div>""",
"""<h4>Two definitions: know both</h4>
<table class=t><tr><th></th><th>Professor's definition (slides 26, 40)</th><th>Textbook / NCLEX definition <b class=std>Std</b></th></tr>
<tr><td>Mechanism</td><td>Massive ascites ↑intra-abdominal pressure → limits chest expansion and diaphragm movement</td><td>Liver disease → <b>intrapulmonary vascular dilation</b> → blood passes the alveoli too fast to oxygenate → <b>hypoxemia</b></td></tr>
<tr><td>Hallmark cues</td><td>Dyspnea, shallow rapid breathing, crackles with tense ascites</td><td>Dyspnea and SpO₂ that <b>worsen sitting/standing and improve lying down</b> (platypnea, orthodeoxia), cyanosis, clubbing</td></tr>
<tr><td>Care</td><td>HOB up, O₂, auscultate q4–8h, reduce ascites (paracentesis, diuretics, Na restriction)</td><td>Supplemental O₂; definitive treatment = liver transplant</td></tr></table>
<p>If a question describes ascites limiting breathing, it's her definition. If it describes low SpO₂ that drops when the client sits up, it's the textbook definition.</p>""")
rep('guide_ch51.js','↑<b>WBC</b> (ref 4,800 to 10,800/mm³ per slide 79 of this deck)','↑<b>WBC</b> (ref 5,000 to 10,000/mm³)')
rep('guide_ch51.js',"""<h4>Reference ranges your professor printed <span class=s>S78–79</span></h4>
<table class=t><tr><th>Lab</th><th>Range (slide 79 rationale)</th><th>In acute pancreatitis</th></tr>
<tr><td>Amylase</td><td><b>23 to 85 U/L</b></td><td>↑</td></tr>
<tr><td>Lipase</td><td><b>0 to 160 U/L</b></td><td>↑</td></tr>
<tr><td>WBC</td><td>4,800 to 10,800/mm³</td><td>↑</td></tr>
<tr><td>Glucose</td><td>82 to 110 mg/dL ("you need to know this")</td><td>↑ (endocrine injury)</td></tr></table>""","""<h4>Reference ranges used in this lab <span class=s>S78–79</span></h4>
<table class=t><tr><th>Lab</th><th>Range</th><th>In acute pancreatitis</th></tr>
<tr><td>Amylase</td><td><b>23 to 85 U/L</b> (slide 79)</td><td>↑</td></tr>
<tr><td>Lipase</td><td><b>0 to 160 U/L</b> (slide 79)</td><td>↑</td></tr>
<tr><td>WBC</td><td>5,000 to 10,000/mm³ (NCLEX standard; slide 79 says 4,800 to 10,800)</td><td>↑</td></tr>
<tr><td>Glucose, fasting</td><td>74 to 106 mg/dL (NCLEX standard; slide 79 says 82 to 110)</td><td>↑ (endocrine injury)</td></tr></table>""")
rep('guide_ch51.js',"On her exam, a value above its stated range supports pancreatitis, and both should be read together. Common textbook ranges <b class=std>Std</b>: amylase 30 to 110 U/L, lipase 0 to 160 U/L; lipase stays elevated longer and is more pancreas-specific.","This lab uses slide 79's ranges for amylase and lipase and reads them together. <b class=std>Std</b> Lipase stays elevated longer and is more pancreas-specific.")
rep('guide_ch21.js','<li>Classified by % body surface. Slide 172: "SJS … 10–20% BSA, TEN 30% BSA."</li>','<li>Classified by % body surface <b class=std>NCLEX standard</b>: <b>SJS under 10%</b> · <b>SJS/TEN overlap 10–30%</b> · <b>TEN over 30%</b> epidermal detachment.</li>')
rep('guide_ch21.js',"""<div class=flag>Slide 172's %BSA cut-offs differ from standard references <b class=std>Std</b>: SJS under 10%, SJS/TEN overlap 10–30%, TEN over 30%. Both student guides copied the slide. On her exam, use the slide unless the item states otherwise.</div>""","""<div class=flag>Slide 172 reads "SJS 10–20% BSA, TEN 30% BSA," and both student guides copied that. This lab uses the NCLEX standard cut-offs above.</div>""")
rep('guide_ch50.js',"<div class=flag>The slides don't print reference ranges for liver labs. Ranges here are common textbook values; your program's lab sheet takes precedence if it differs.</div>","<p><b>Ranges:</b> this lab uses NCLEX-standard reference ranges everywhere, except amylase and lipase, which follow slide 79 of Ch 51.</p>")
print('ok')
