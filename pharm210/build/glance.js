/* At-a-glance differentiators per comparison group: rows = attribute labels, v[c][r] = short token. Pharm Exam 4. */
const GL={
m50a:{rows:['How it works','Do NOT give if','Signature red flag','Teaching hook'],v:[
 ['5-HT1D → cranial vasoconstriction','CAD, severe liver disease, other serotonergic drugs','Chest pain, HTN, serotonin syndrome','Take at first sign'],
 ['Vascular smooth-muscle constriction','PVD, CAD, HTN; CYP3A4 inhibitors (black box)','Absent pulse, cyanosis','Report cold, numb fingers'],
 ['Blocks CGRP','Strong CYP3A4 inhibitors, grapefruit','Drowsiness, dry mouth','No high-fat meal'],
 ['COX → ↓prostaglandins','GI bleed, recent CV event','GI bleed; MI, stroke (black box)','Take with food']]},
m50b:{rows:['Role','How','Who should not','Key teaching'],v:[
 ['Cluster attack','Cerebral vasoconstriction','None','Non-rebreather 12–15 L/min, 15–20 min'],
 ['Prevention','Beta blockade','Asthma/COPD, bradycardia','Do not stop abruptly'],
 ['Prevention (migraine + tension)','TCA','Recent MI, MAOI','Take at bedtime'],
 ['Menstrual migraine','Blunts estrogen drop','Clot history, pregnancy','Report calf or chest pain']]},
m50c:{rows:['Range','Deadly risk','Signature teaching','Clue words'],v:[
 ['10–20 mcg/mL','Toxicity: nystagmus → coma','Floss; medical alert ID','"gums", "nystagmus"'],
 ['50–100 mcg/mL','Pancreatitis, liver failure','Report abdominal pain, jaundice','"absence seizures", "pregnancy"'],
 ['4–12 mcg/mL (Std)','SJS, agranulocytosis','Report rash, sore throat','"HLA-B*1502"'],
 ['No routine level','Suicidal ideation, aggression','Report mood change','"irritable"'],
 ['No routine level','Ataxia, suicidal ideation','Do not stop abruptly; take with food','"postherpetic neuralgia"']]},
m50d:{rows:['Treats','Acts on','Key adverse','Must teach'],v:[
 ['Acute spasm','CNS (TCA-like)','Dry mouth, drowsiness','Short-term only'],
 ['MS spasticity','Spinal cord','Drowsiness, weakness, ↑glucose','Never stop abruptly'],
 ['Spasticity; malignant hyperthermia','Muscle (calcium)','Hepatotoxicity','Report jaundice'],
 ['Spasm, status epilepticus','GABA (limbic)','Respiratory depression','No alcohol; taper']]},
m21a:{rows:['MOA','Main cue','Who cannot use','Teaching'],v:[
 ['↑Outflow (prostaglandin)','Brown iris, long lashes','Pregnancy','Bedtime; iris may darken'],
 ['↓Production (beta block)','Burning; ↓HR','Asthma/COPD, bradycardia, HF','Press inner canthus'],
 ['↓Production + ↑outflow (α₂)','Pruritus, BP swings','MAOI in 14 days, severe CVD','Report dizziness'],
 ['↓Production (CAI)','Bitter taste','Sulfa allergy','Report rash'],
 ['Miosis opens angle','Dim vision','Iritis','Caution night driving']]},
m21b:{rows:['Effect','Used for','Watch for','Teaching'],v:[
 ['Dilates + paralyzes focus','Exams, iritis','Blurred vision, photophobia, dry mouth','Sunglasses; no driving'],
 ['Dilates only','Eye exam','HTN, tachycardia','Light sensitivity'],
 ['Kills bacteria','Bacterial conjunctivitis','Tendon pain','Finish course; no sharing'],
 ['↓Inflammation','Allergic conjunctivitis, iritis','↑IOP','Report vision change']]},
m21c:{rows:['For','Route','Key adverse','Teaching'],v:[
 ['Otitis media','PO','Diarrhea, rash, anaphylaxis','Finish all doses'],
 ['Otitis externa','Ear drops','Tendon pain','Keep canal dry'],
 ['Externa + inflammation','Ear drops','Burning; no fungal infection','Lie on side 2–5 min'],
 ['Earwax','Ear drops','Fizzing','No cotton swabs']]},
m21d:{rows:['Severity','Key adverse','Contraindication','Teaching'],v:[
 ['Mild','Dryness, bleaches fabric','Hypersensitivity','Avoid eyes, lips'],
 ['Mild–moderate','Photosensitivity','Pregnancy caution','Sunscreen'],
 ['Moderate','GI upset, photosensitivity','Pregnancy, under 8','Full glass water, upright; no dairy'],
 ['Severe cystic','Dry lips/skin/eyes, mood','Pregnancy','No vitamin A; 2 birth control']]},
m21e:{rows:['Treats','Key rule','Key adverse','Teaching'],v:[
 ['Dermatitis','Lowest potency, shortest time','Thin skin; systemic absorption','No occlusion'],
 ['HSV, shingles','Start at first tingle','Nephrotoxicity (IV)','Does not cure'],
 ['Psoriasis','Topical first','Hypercalcemia; liver (MTX)','Avoid face'],
 ['Itch, hives','1st gen = sedating','Anticholinergic','No driving']]},
m51a:{rows:['Onset','Big danger','Never with','Teaching'],v:[
 ['Fast','Respiratory depression','Alcohol, opioids','Taper; no alcohol'],
 ['1–2+ weeks','Low','MAOI','Not PRN'],
 ['Fast','Dependence, sleep-driving','Alcohol','Short-term only']]},
m51b:{rows:['MOA','Signature risk','Contraindication','Teaching'],v:[
 ['Serotonin reuptake','Suicidality, serotonin syndrome','MAOI','Take in morning'],
 ['Serotonin + NE reuptake','HTN, discontinuation','MAOI','Check BP'],
 ['NE + serotonin; anticholinergic','Lethal overdose','Recent MI','Bedtime'],
 ['MAO inhibition','Hypertensive crisis','Tyramine','No aged cheese, cured meat'],
 ['Dopamine + NE reuptake','Seizures','Seizure, eating disorder','Do not double dose']]},
m51c:{rows:['Use','Monitor','Danger','Teaching'],v:[
 ['Mania','Level 0.6–1.2 (toxic >1.5)','Toxicity with low sodium','Steady salt + fluids'],
 ['Mania, rapid cycling','LFTs, platelets','Pancreatitis, liver','Report abdominal pain'],
 ['Bipolar depression','Slow titration','SJS rash','Report any rash']]},
m51d:{rows:['Class','Signature adverse','Monitor','Teaching'],v:[
 ['Typical (D2)','EPS, TD, NMS','AIMS','Report fever + rigidity'],
 ['Atypical','Metabolic','Weight, glucose, lipids','Diet, exercise'],
 ['Atypical (resistant)','Agranulocytosis','ANC/WBC','Report sore throat, fever']]},
m51e:{rows:['Class','Key adverse','Monitor','Teaching'],v:[
 ['Stimulant','Dysrhythmias, insomnia','ECG, BP, weight','Morning dosing'],
 ['Stimulant','Diversion, anorexia','BP, HR, growth','Lock up, never share'],
 ['NE reuptake (not controlled)','Suicidal ideation','Mood','Report mood change'],
 ['Wake promoter','Headache','BP','Avoid alcohol']]},
m51f:{rows:['MOA','With alcohol','Key rule','Teaching'],v:[
 ['Blocks aldehyde dehydrogenase','Severe reaction','Sober ≥12 hr','Avoid hidden alcohol'],
 ['Opioid antagonist','Less reward','Opioid-free 7–10 days','Opioids won’t work'],
 ['GABA/glutamate balance','Cravings ↓','Renal check','Take even if relapse'],
 ['Nicotine partial agonist','—','Mood watch','Quit date in 1 week']]},
m51g:{rows:['Type','Risk','Monitor','Teaching'],v:[
 ['Full agonist','QT prolongation','ECG','Report palpitations'],
 ['Partial agonist','Precipitated withdrawal','Withdrawal score','Sublingual'],
 ['Antagonist','Withdrawal; re-sedation','RR','Call 911'],
 ['Alpha₂ agonist','Hypotension','BP','No abrupt stop']]}
};
