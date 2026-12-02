/* At-a-glance differentiators per comparison group: rows = attribute labels, v[c][r] = short token. */
const GL={
m50a:{rows:['Route','Vaccine','Becomes chronic?','Signature drug fact','Exam clue words'],v:[
 ['Fecal-oral: shellfish, food handlers, water','A: yes · E: none','No','Immunoglobulin within 14 days','"raw oysters", "line cook", "travel"'],
 ['Blood, sex, birth, shared razors','Yes, 3 doses (also blocks D)','Yes','Tenofovir: kidneys + fall risk','"needlestick", "newborn", "shared razor"'],
 ['Blood: IV drug sharing #1','None','Yes → cirrhosis, cancer','NS5A: ask about hep B; no amiodarone','"born 1945–65", "transfusion pre-1992", "dialysis"']]},
m50b:{rows:['Hallmark cue','Key lab','First nursing action','Key drug','Kills by'],v:[
 ['Hematemesis / melena + shock','↓Hgb/Hct','Airway, 2 large-bore IVs','Octreotide','Hemorrhagic shock'],
 ['Confusion + asterixis','↑Ammonia','Lactulose + fix trigger','Lactulose','Cerebral edema, coma'],
 ['Urine under 500 mL/24 hr','↑Creatinine, ↓urine Na','Strict I&O, report','Stop nephrotoxins','Renal failure'],
 ['Dyspnea with tense ascites','↓SpO₂ (textbook: worse upright)','HOB up, O₂','Albumin with paracentesis','Respiratory failure']]},
m50c:{rows:['Mental status','Vital signs','Hallmark sign','Measure with','Treat with'],v:[
 ['Sleep reversal → confusion → coma','Usually stable','Asterixis, fetor hepaticus','Ammonia level','Lactulose'],
 ['Anxious → hallucinations','↑HR, ↑BP, diaphoresis','Tremor from 6–8 hr','CIWA-Ar score','Lorazepam'],
 ['Confusion, memory loss','Usually stable','Ataxia, eye findings','Clinical (Std)','IV thiamine before glucose']]},
m50d:{rows:['Purpose','Before','Success looks like','Red flag','Key drug / safety'],v:[
 ['Remove ascites','Void, weigh, HOB up','Weight ↓, easier breathing','BP drop = shock','IV albumin'],
 ['Lower portal pressure','Rule out right-sided HF','No rebleed','JVD, crackles, new confusion','Diuretics'],
 ['Stop variceal bleed','NPO','Bleeding stops','Rebleed','Octreotide'],
 ['Last-resort tamponade','Scissors at bedside','Bleeding controlled','Stridor = migration → cut','Blood products']]},
m50e:{rows:['When','Hallmark','Labs','Action'],v:[
 ['Days 7–14','Fever, ↑HR, flank pain, ↓bile','↑Bilirubin, prolonged PT','Report; antirejection drugs'],
 ['Early post-op','Distention + guarding, clay stools','↑Bilirubin, ↑transaminases','T-tube dependent; call surgeon'],
 ['Any time','Fever, foul drainage','Cultures','Remove lines early; hand hygiene'],
 ['Early','↓Urine output','↑BUN, ↑creatinine','Drug levels; prevent hypotension']]},
m50f:{rows:['Cause','Labs','Key teaching','Where it leads'],v:[
 ['Obesity, T2DM, lipids; NO alcohol','↑ALT, ↑AST','Diet + exercise; no herbals','~20% → NASH'],
 ['Chronic alcohol','↓Platelets first, ↑bilirubin, ↓albumin','Abstain; avoid OTC, acetaminophen','Decompensation']]},
m51a:{rows:['Pain','Key cue','Key lab','First action'],v:[
 ['Severe spasm from a moving stone','Pale, diaphoretic, ↑HR','—','Assess shock → RRT → stay → HOB flat'],
 ['RUQ → right shoulder after fatty meal','Murphy sign, fever','↑WBC','Pain control, rest the gut'],
 ['Vague, slow onset','Jaundice, clay stool, dark urine, itch','↑Total bilirubin','Check bilirubin; prep ERCP']]},
m51b:{rows:['Onset','Pain','Stool / glucose','Key lab','Key drug','First action'],v:[
 ['Sudden','Boring epigastric/LUQ → back; eased curled up','↑Glucose','↑Amylase + ↑lipase','PCA morphine','Check RR; NPO'],
 ['Flares and remissions','Burning, gnawing, continuous','Steatorrhea; diabetes','Stool count and character','PERT with meals + snacks','Enzymes; no alcohol']]},
m51c:{rows:['Pain → radiation','Onset','Telltale cue','Key test'],v:[
 ['RUQ → right shoulder','After a fatty meal','Murphy sign','Ultrasound'],
 ['Epigastric/LUQ → back','Sudden, after a binge','Relief curled up','Amylase + lipase'],
 ['Vague, dull → back','Slow','Weight loss, new diabetes, calf pain','EUS; CEA, CA 19-9']]},
m51d:{rows:['Expected','Red flag','Position','Key action'],v:[
 ['CO₂ shoulder pain','Fever, jaundice, ↑pain','Ambulate','Splint, cough, deep breathe'],
 ['Steady bile flow','Output drops','Bag below insertion site','Check kinks; report'],
 ['Serosanguineous drainage','Clear/bile/blood with ↑output (day 7–10)','Semi-Fowler\'s, HOB ≥30°','Glucose often; check NG pH']]},
m21a:{rows:['Skin','Depth','Location','Key action'],v:[
 ['Intact nonblanchable red, or open pink with no slough','Epidermis to dermis','Bony prominence','Offload; film dressing for Stage 2'],
 ['Fat or bone visible; slough or eschar','Full thickness','Bony prominence','Wound specialist; debride; watch osteomyelitis'],
 ['Diffuse red, macerated','Superficial','Perineum, skin folds','Clean right away; barrier cream']]},
m21b:{rows:['Wound bed','Drainage','Weekly measurement','Action'],v:[
 ['Beefy red, moist granulation','Scant serosanguineous','Shrinking','Continue plan'],
 ['Pale or necrotic; dry or macerated','Varies','No change','Find cause; debride; adjuncts'],
 ['Color/texture change','Purulent, or sudden ↑serosanguineous','Bigger or deeper','Clean and reassess; report']]},
m21c:{rows:['Look','Blisters','Pain','Heals'],v:[
 ['Dry, pink','No','Yes','~1 week'],['Moist, red, blanching','YES','MOST','~2 weeks'],['Less moist, soft dry eschar','Rare','Some','2–6 weeks'],['White, black, leathery','No','None','Needs graft'],['Black, to bone','No','None','Graft fails']]},
m21d:{rows:['Timing','Priority','Watch for','Nutrition'],v:[
 ['Injury → fluid shift resolves','Airway, then fluids','Shock, airway edema','—'],
 ['36–48 hr → wound closure','Infection, wound care','Sepsis, pneumonia, ulcers','High-calorie; PEG possible'],
 ['Closure → highest function','Function, psychosocial','Contractures','Maintain']]},
m21e:{rows:['Clue','Skin','Pattern','First action'],v:[
 ['Soot, hoarse, stridor','Facial burns','Wheeze → silence','Intubate early'],
 ['Enclosed-space fire','Cherry red','SpO₂ falsely normal','100% O₂ non-rebreather'],
 ['Burning wool, silk, foam','Flushed','HR and RR fast → slow','O₂; antidote']]},
m21f:{rows:['Danger','Clue','First action'],v:[
 ['Depth from temperature × time','Grease, tar burn deep','Stop the burning'],['Alkali burns deeper','Cleaners','Flush with water'],['Iceberg: inside worse','Entry and exit wounds','Cardiac monitor'],['Long exposure','Sun, x-ray, radiation therapy','Cool, protect']]},
m21g:{rows:['Pattern','Timing clue','Action'],v:[
 ['Grouped vesicles on a red base','Recurs in the same spot','Antiviral; avoid contact'],
 ['One-sided dermatome band','Pain before the rash','Antiviral within 72 hr'],
 ['Linear streaks','After plant contact','Avoid; steroid'],
 ['Widespread sloughing + mucosa','New drug','STOP the drug']]},
m21h:{rows:['Lesion','Where','Itch','Key action'],v:[
 ['Lichenified, scaly','Elbow and knee creases','Extreme','Dry-skin care'],
 ['Weeping → crusted','Hands, feet','Yes','Steroids'],
 ['Bright red macules','Trunk → outward','Moderate','Stop the drug'],
 ['Wheals','Anywhere','Yes','Remove trigger; avoid heat'],
 ['Scaly plaques','Elbows, knees, scalp','Varies','Touch without gloves; tar, steroid']]},
m21i:{rows:['Look','Organism','Key action'],v:[
 ['Red, warm, swollen, spreading','Staph, strep','Systemic antibiotics'],
 ['Deep, painful nodule','Staph aureus','I&D; precautions; vancomycin'],
 ['Ring with clear center','Fungus','Keep feet dry; antifungal'],
 ['Satellite lesions','Yeast','Keep folds dry'],
 ['Painless → black eschar','B. anthracis','Report if no animal contact']]},
m21j:{rows:['Behavior','Look','Key point'],v:[
 ['Premalignant','Rough, scaly','Sun protection'],['Rarely spreads','Unnoticed early','Most common'],['Invades locally','Epidermal','Excision first-line'],['Highly metastatic','Irregular; red, white, blue','ABCDE; soles/palms in dark skin']]}
};
