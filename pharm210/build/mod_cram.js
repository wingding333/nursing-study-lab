/* ---------- Cram sheet (#cram), Night-before sheet (#night), Redo missed (#redo) ----------
   NURS 210 Pharm Exam 4 (Thu 12/10/2026). Content condensed from build/guide_ch50/21/51.js (Ch 52–61) and the slide text.
   Refs are full ("Ch 59 S6"); Ch 58 numbers come from the master study guide (slides not provided).
   Tags: P = PRIORITY, A = ADVERSE, H = HOLD, X = ANTIDOTE, T = TRAP, M = MUST-KNOW, '' = plain fact.
   Ref 'Std' = standard nursing knowledge, not on the slides. Internal slots: '50' Neuro, '21' Eye/Ear/Skin, '51' Psych & Substance. */
const CR_TAG={P:['PRIORITY','crP'],A:['ADVERSE','crA'],H:['HOLD','crH'],X:['ANTIDOTE','crX'],T:['TRAP','crT'],M:['MUST-KNOW','crM']};
const STD='<b class=std>Std</b>';
const CRAM={
/* ===== Neuro · Ch 52–53 ===== */
b1:[['M','<b>Cluster</b> = <b>severe, unilateral</b>, behind the eye, <b>same time every day for weeks</b>. <b>Tension</b> = <b>most common</b>, mild, intermittent, often vague.','Ch 52 S2'],
 ['M','<b>Stress</b> is the slide trigger for <b>both</b> cluster and tension headaches.','Ch 52 S2'],
 ['',`Cluster risks: <b>male</b>, 20–50, <b>smoking</b>, alcohol during a cluster period, nitroglycerin, family history ${STD}`,'Std'],
 ['',`Tension risks: fatigue, poor sleep, skipped meals, eyestrain, poor posture, jaw clenching, anxiety/depression ${STD}`,'Std'],
 ['T','Cluster client <b>paces and cannot lie still</b>; same-side tearing, red eye, congestion, ptosis. Migraine client lies still in a dark room.','Ch 52 S5']],
b2:[['M','<b>100% O₂ → cerebral vasoconstriction</b> → dilated vessels narrow → attack aborts.','Ch 52 S3'],
 ['P','<b>Non-rebreather, 12–15 L/min</b>, at attack onset. SubQ <b>sumatriptan 6 mg</b> if O₂ is not enough.','Ch 52 S5'],
 ['T',`Nasal cannula cannot deliver 100%. Sit upright about 15 min ${STD}`,'Std'],
 ['H',`No smoking or open flame near O₂; caution in COPD with CO₂ retention ${STD}`,'Std']],
b3:[['M','Sumatriptan binds <b>5-HT1D</b> receptors → <b>constricts cranial vessels</b>. Constriction = the hazard.','Ch 52 S10'],
 ['H','<b>Contraindicated: coronary artery disease, severe hepatic impairment.</b>','Ch 52 S10'],
 ['H',`Also no: angina, prior MI, stroke/TIA, PVD, <b>uncontrolled HTN</b>, hemiplegic/basilar migraine; MAOI within 14 days; ergotamine or another triptan within 24 hr ${STD}`,'Std'],
 ['A','<b>Serotonin syndrome</b> with other serotonin drugs (SSRIs, SNRIs). Monitor BP; report <b>chest pain</b>.','Ch 52 S11'],
 ['','Take at <b>onset</b> of migraine. Sumatriptan–naproxen combo: boxed MI/stroke + GI bleed.','Ch 52 S11']],
b4:[['A','<b>Boxed: cardiovascular events (MI, stroke) + GI bleeding/ulcer/perforation.</b>','Ch 52 S6, S11'],
 ['H','<b>Do not give:</b> aspirin/NSAID allergy, <b>pregnancy, lactation, renal disease</b>.','Ch 52 S6'],
 ['M','<b>Use cautiously:</b> asthma, CV disease, hypertension, GI bleeding, peptic ulcer.','Ch 52 S6'],
 ['A','Most severe effects: <b>bronchospasm, anaphylaxis, GI bleeding</b>.','Ch 52 S6'],
 ['',`More risk: older age, alcohol, corticosteroids, anticoagulants; dehydration or ACE inhibitor + diuretic (kidney). Take with food; report black stools ${STD}`,'Std']],
b38:[['P','<b>Never stop suddenly</b> → status epilepticus.','Ch 53 S20, S10'],
 ['M','<b>Dental checkups</b>: gingival hyperplasia (esp. children). <b>Medical alert bracelet.</b>','Ch 53 S20'],
 ['M','<b>Contraception</b> (birth defects); phenytoin weakens hormonal pills → add barrier method.','Ch 53 S20 + Std'],
 ['M','Long-term → <b>osteoporosis</b> (vitamin D metabolism). Blood levels drawn.','Ch 53 S20'],
 ['A','Levels: <b>low = seizures</b>; <b>high = nystagmus → lethargy → coma → death</b>. Therapeutic <b>10–20 mcg/mL</b>.','Ch 53 S20 + Std'],
 ['H',`New <b>rash → call now</b> (SJS). IV: <b>NS only</b>, ≤50 mg/min, ECG + BP ${STD}`,'Std']],
b39:[['A','<b>Most life-threatening: pancreatitis and hepatic failure.</b>','Ch 53 S22'],
 ['H','<b>Teratogen</b> (neural tube defects): not without <b>2 forms of birth control</b>.','Ch 53 S22'],
 ['A','<b>Bleeding/bruising</b>: platelets, bleeding and clotting times.','Ch 53 S22'],
 ['P',`Abdominal pain + N/V + anorexia → stop and get care (pancreatitis). Jaundice, dark urine → LFTs ${STD}`,'Std'],
 ['','Therapeutic <b>50–100 mcg/mL</b>. Contraindicated: significant hepatic impairment. Increases GABA; absence seizures, Lennox–Gastaut.','Ch 53 S21–22 + Std']],
b40:[['A','<b>CNS: drowsiness, dizziness, weakness, fatigue, confusion</b>, headache, insomnia.','Ch 53 S27'],
 ['A','<b>Hypotension, urinary frequency</b>; <b>↑ blood glucose</b> (may need an oral hypoglycemic).','Ch 53 S27'],
 ['M','GABA derivative; mainly for <b>MS spasticity</b>. Not for spasm from rheumatic disorders.','Ch 53 S27'],
 ['H',`<b>Do not stop abruptly</b>: hallucinations, seizures, rebound spasticity. No alcohol/CNS depressants; no driving until known ${STD}`,'Std']],
b41:[['P','<b>Do not stop abruptly.</b> <b>Take with food</b> to lessen GI upset.','Ch 53 S18'],
 ['A','<b>Dizziness, somnolence, ataxia</b>, insomnia; dry mouth, N/V; <b>suicidal ideation</b>.','Ch 53 S18'],
 ['','Uses: adjunct for partial seizures, <b>postherpetic neuralgia</b>; off-label neuropathic pain, alcohol withdrawal, RLS.','Ch 53 S17'],
 ['H',`Antacids: give gabapentin <b>2 hr after</b>. Reduce dose in kidney impairment. + opioids/alcohol → respiratory depression ${STD}`,'Std']],
x50a:[['','<b>Abortive</b> = at first sign. <b>Preventive</b> = &gt;8 headache days/month or debilitating. Medication overuse = acute drugs 10–15+ days/month × 3 months.','Ch 52 S2–4'],
 ['H','<b>Ergotamine</b>: no PVD, CAD, HTN, pregnancy. Boxed: + strong CYP3A4 inhibitors → ischemia.','Ch 52 S8–9'],
 ['','Prevention: propranolol, amitriptyline (night), valproate, Mg, riboflavin. Ubrogepant: no grapefruit.','Ch 52 S13–14']],
x50b:[['P','<b>Status epilepticus</b> = &gt;5 min or repeated without waking. #1 cause: stopping antiseizure drugs.','Ch 53 S8–10'],
 ['A','Diazepam / phenobarbital boxed: respiratory depression (esp. with opioids), dependence. Phenobarbital: spreading rash → care now.','Ch 53 S13–16']],

/* ===== Eye, Ear & Skin · Ch 59–61 ===== */
b5:[['M','<b>Lowest potency, shortest time.</b> <b>Affected skin only</b>, never healthy skin.','Ch 61 S13'],
 ['M','Usually <b>≤ 4 weeks</b>; longer → a drug "vacation".','Ch 61 S13'],
 ['A','<b>Occlusive dressing + long use → Cushing syndrome</b> (systemic absorption).','Ch 61 S13'],
 ['',`Thin film on clean, dry skin; no tight diaper or bandage over it; avoid face/groin unless ordered; not on infected skin ${STD}`,'Std']],
b6:[['P',`<b>Full glass of water</b> + <b>upright 30 min</b> (not at bedtime) → no esophagitis ${STD}`,'Std'],
 ['M',`<b>May take with food</b> if GI upset (doxycycline absorption barely affected) ${STD}`,'Std'],
 ['H',`Separate <b>dairy, antacids, calcium, iron, magnesium by ~2 hr</b> (they bind it) ${STD}`,'Std']],
b7:[['A','<b>Epigastric pain, GI distress, photosensitivity.</b>','Ch 61 S14'],
 ['A',`<b>Superinfection</b>: yeast, thrush; watery diarrhea + fever (C. diff) → report ${STD}`,'Std'],
 ['H',`<b>No: pregnancy, children under 8</b> (tooth staining). Never with isotretinoin (↑ICP) ${STD}`,'Std'],
 ['',`Sunscreen, hat, no tanning beds. Backup contraception ${STD}`,'Std']],
b8:[['T','<b>Acyclovir does NOT cure.</b> It shortens and eases outbreaks; HSV-1 and HSV-2 are chronic.','Ch 61 S15'],
 ['','HSV-1 = face/neck. HSV-2 = genitals. Also varicella-zoster. Topical or oral.','Ch 61 S6, S15'],
 ['M',`Start at the <b>first tingle</b>. Still contagious: no sex with lesions; condoms between. Fluids with oral/IV (kidneys) ${STD}`,'Std']],
b9:[['P','<b>Birth defects → 2 forms of birth control</b> (iPLEDGE; monthly pregnancy tests).','Ch 61 S17 + Std'],
 ['H','<b>No vitamin A supplements.</b> No tetracyclines (↑ICP). No blood donation.','Ch 61 S17 + Std'],
 ['A','<b>Very dry lips, skin, eyes; sun sensitivity.</b>','Ch 61 S17'],
 ['P','<b>Monitor LFTs</b> (+ triglycerides); report <b>depression or suicidal thoughts</b>.','Ch 61 S17']],
b10:[['P','<b>Tendon pain/swelling → stop, rest, call</b> (boxed: tendinitis, tendon rupture).','Ch 60 S8 + Std'],
 ['A','Boxed also: <b>peripheral neuropathy, CNS effects</b> (seizures, psychosis), <b>worsens myasthenia gravis</b>.','Ch 60 S8'],
 ['A','<b>QT prolongation</b>, photosensitivity, N/V, cramping, superinfection.','Ch 60 S8 · Ch 59 S10'],
 ['',`Higher tendon risk: <b>&gt;60, corticosteroids, transplant</b>. Separate dairy/antacids/iron ${STD}`,'Std'],
 ['M','Drug of choice for <b>necrotizing otitis externa</b>: IV until stable → oral.','Ch 60 S8']],
b11:[['M','<b>Why:</b> outer-ear infection (<b>Pseudomonas, Proteus, Staph aureus</b>). 2 antibiotics kill bacteria + <b>steroid reduces inflammation</b>.','Ch 60 S5–6'],
 ['','Neomycin = aminoglycoside. Polymyxin B = misc. anti-infective. Topical = high local concentration.','Ch 60 S6'],
 ['H','<b>Contraindicated: fungal infection.</b> Perforated eardrum → do not use (ototoxic).','Ch 60 S6 + Std'],
 ['A','Burning, stinging.','Ch 60 S6']],
b12:[['A','<b>Rash</b>, glossitis, stomatitis, gastritis, sore throat, <b>N/V/D</b>, superinfection.','Ch 60 S9'],
 ['H','<b>Hypersensitivity is common</b> → ask about <b>penicillin allergy</b> first.','Ch 60 S9'],
 ['P',`Hives, wheeze, lip/throat swelling = anaphylaxis → stop, epinephrine. Severe watery diarrhea + fever → C. diff ${STD}`,'Std'],
 ['','Oral penicillin; blocks cell wall synthesis; for <b>acute otitis media</b>. Finish the course.','Ch 60 S9']],
b13:[['M','<b>Externa → topical drops.</b> Oral if pinna involved; systemic if deep or immunocompromised.','Ch 60 S5'],
 ['M','<b>Media → oral amoxicillin</b>; <b>cephalosporin</b> if penicillin-allergic.','Ch 60 S5'],
 ['P','<b>Necrotizing externa</b> (Pseudomonas into skull) → <b>ciprofloxacin IV → oral</b>.','Ch 60 S3, S8'],
 ['','Externa: swimming, earbuds, hearing aids, scratching. Media: children, URI, eustachian tube.','Ch 60 S2–4'],
 ['T',`Pain/fever: acetaminophen, ibuprofen; <b>no aspirin in children</b> ${STD}`,'Ch 60 S10 + Std']],
b14:[['P','After the drop: <b>press the lacrimal sac (inner corner) 1–2 min</b> → less systemic absorption.','Ch 59 S5, S12'],
 ['M','<b>Different drops: wait 5–10 min</b> between.','Ch 59 S12'],
 ['',`Head back, look up, pull lower lid, drop into <b>conjunctival sac</b>, tip touches nothing, close gently ${STD}`,'Std'],
 ['','Inflamed, hyperemic eyes absorb more.','Ch 59 S12']],
b15:[['M','<b>Prostaglandin analog → ↑ OUTFLOW of aqueous humor → ↓ IOP.</b>','Ch 59 S6'],
 ['T','Timolol and brimonidine = <b>↓ production</b> + ↑ outflow. Pilocarpine = miosis. Bimatoprost = outflow only.','Ch 59 S7–9'],
 ['','Open-angle glaucoma, ocular HTN. Darkens iris/lids, longer lashes.','Ch 59 S6']],
b16:[['H','<b>Respiratory or cardiac disease</b>: asthma, COPD, bradycardia, heart block, heart failure.','Ch 59 S7 + Std'],
 ['M','Why: the <b>beta-blocker is absorbed systemically</b>.','Ch 59 S7'],
 ['P',`Check <b>apical pulse</b>; hold + call if low. Punctal occlusion. Diabetes: masks hypoglycemia ${STD}`,'Std'],
 ['','↓ Production + ↑ outflow. Local burning, stinging.','Ch 59 S7']],
b17:[['M','<b>Ophthalmic fluoroquinolone (ciprofloxacin)</b>, the most commonly prescribed.','Ch 59 S10'],
 ['T','<b>Allergic conjunctivitis / iritis → dexamethasone</b> (steroid), not an antibiotic.','Ch 59 S11'],
 ['',`Finish the course; no shared towels or makeup; no contacts until cleared; wipe inner → outer ${STD}`,'Std'],
 ['A','Superinfection; hypersensitivity.','Ch 59 S10']],
b18:[['A','<b>Stinging, photophobia, blurred vision</b>, all lessen over time.','Ch 59 S5'],
 ['M','<b>Sunglasses</b>; <b>no driving</b> until vision clears.','Ch 59 S5 + Std'],
 ['A',`Systemic (anticholinergic): fever, flushing, dry mouth, <b>tachycardia</b>, urinary retention, confusion; children, older adults ${STD}`,'Std'],
 ['H',`<b>Angle-closure glaucoma</b>: no (dilation ↑IOP) ${STD}`,'Std'],
 ['','Anticholinergic → <b>mydriasis + cycloplegia</b>; uveitis, refraction exams.','Ch 59 S5']],
x21a:[['','Primary skin disorders start in skin (acne, sunburn); secondary = systemic cause (measles, drug reaction).','Ch 61 S2'],
 ['','Goals: relieve symptoms, clear lesions, heal, restore integrity, prevent recurrence.','Ch 61 S9']],
x21b:[['','Cellulitis: <b>cephalexin</b> (IV ceftriaxone). Candida: nystatin, ketoconazole. Urticaria: diphenhydramine (sedating), loratadine.','Ch 61 S14–16'],
 ['A','Tacrolimus/pimecrolimus boxed: skin cancer, lymphoma. Etanercept/infliximab boxed: infection.','Ch 61 S16']],
x21c:[['','IOP normal <b>&lt; 21 mm Hg</b>. Miosis = constrict; mydriasis = dilate. Glaucoma = leading cause of US blindness.','Ch 59 S2–4'],
 ['H','Brimonidine: no MAOI within 14 days. Dexamethasone eye drops ↑IOP.','Ch 59 S8, S11']],

/* ===== Psych & Substance · Ch 54–58 ===== */
b19:[['X','<b>Opioid antidote. Intended effect = reverse opioid respiratory depression</b> (the usual cause of opioid death).','Ch 58 S3, S15'],
 ['P',`Success = <b>RR and arousal improve</b>. Airway first or at the same time ${STD}`,'Std'],
 ['T',`<b>Shorter acting than many opioids</b> → sedation returns; repeat q2–3 min, keep monitoring ${STD}`,'Std'],
 ['A',`Abrupt withdrawal: agitation, vomiting, sweating, tachycardia, pain returns ${STD}`,'Std'],
 ['T','Does NOT reverse benzodiazepines (flumazenil) or alcohol.','Ch 54 S16 + Std']],
b20:[['H','<b>No alcohol. No opioids</b> (boxed: respiratory arrest). <b>No other CNS depressants.</b>','Ch 54 S14, S16'],
 ['H','Avoid: severe COPD, sleep apnea, severe hepatic disease, <b>acute alcohol intoxication</b>, shock, coma, narrow-angle glaucoma, pregnancy.','Ch 54 S16 · Ch 53 S15'],
 ['X','Benzodiazepine overdose → <b>flumazenil</b>.','Ch 54 S16']],
b21:[['M','Benzodiazepine for <b>acute alcohol WITHDRAWAL</b>: tremor, agitation, <b>prevents seizures and DTs</b>.','Ch 58 S11 · Ch 54 S15'],
 ['A','Sedation, depression, lethargy, disorientation, delirium.','Ch 58 S11'],
 ['P',`Dose to <b>CIWA-Ar</b>; check sedation + RR before each dose; seizure precautions; <b>thiamine before glucose</b>; taper ${STD}`,'Std'],
 ['T',`Severe liver disease → shorter-acting <b>lorazepam</b> preferred ${STD}`,'Std']],
b22:[['A','<b>Any alcohol</b> → flushing, sweating, N/V, blurred vision, confusion → chest pain, dysrhythmias, CV collapse, MI, death.','Ch 58 S12'],
 ['M','<b>Why: acetaldehyde builds up 5–10×.</b> Starts 15–30 min after drinking; drug lasts <b>1–2 weeks</b>.','Ch 58 S12'],
 ['H','<b>Not within 12 hr of alcohol.</b> <b>Never without the client\'s knowledge/consent.</b> Avoid in cardiac disease.','Ch 58 S12'],
 ['P','<b>Hidden alcohol</b>: mouthwash, cough/cold syrups, hand sanitizer, perfume, topical products, vinegars, vanilla.','Ch 58 S12 + Std']],
b23:[['M','<b>Inhibits aldehyde dehydrogenase</b> → acetaldehyde cannot be cleared.','Ch 58 S12'],
 ['T','<b>Does NOT reduce cravings</b> (naltrexone does). Does not treat withdrawal (chlordiazepoxide does).','Ch 58 S11–13']],
b24:[['M','<b>Methadone</b> = full agonist; ↓cravings, blocks euphoria; <b>once daily at a clinic</b>.','Ch 58 S13'],
 ['M','<b>Buprenorphine</b> = agonist/antagonist; <b>sublingual, do not swallow</b>; fatal with CNS depressants.','Ch 58 S14'],
 ['T','<b>Buprenorphine/naloxone</b> can precipitate withdrawal in someone still using.','Ch 58 S14'],
 ['A','<b>Naltrexone</b> = pure antagonist; also ↓alcohol cravings; <b>boxed: liver injury → LFTs</b>. Opioid-free 7–10 days first.','Ch 58 S13 + Std'],
 ['',`<b>Clonidine</b> eases autonomic withdrawal (sweating, tachycardia); check BP ${STD}`,'Std']],
b25:[['A','<b>Life-threatening QT prolongation</b> and dangerous rhythm changes (torsades).','Ch 58 S13'],
 ['P',`<b>Baseline + follow-up ECG.</b> Keep K⁺ and Mg²⁺ normal. Report palpitations, dizziness, <b>fainting</b> ${STD}`,'Std'],
 ['H',`Avoid stacking QT drugs: haloperidol, ciprofloxacin, macrolides, ondansetron ${STD}`,'Std'],
 ['A','Also: respiratory depression, overdose, neonatal withdrawal.','Ch 58 S13']],
b26:[['P','<b>ECG and BP before starting.</b>','Ch 57 S8'],
 ['A','<b>Tachycardia, dysrhythmias, hypertension</b>; anxiety, N/V/D, <b>anorexia</b>.','Ch 57 S8–9'],
 ['A','<b>Boxed: misuse → sudden death</b> from CV events. Schedule II.','Ch 57 S8'],
 ['H','No: CV disorders, severe agitation/anxiety, pregnancy, history of drug misuse.','Ch 57 S8'],
 ['',`<b>Morning dosing</b>, last dose ≥ 6 hr before bed; breakfast first; track <b>height/weight</b> in children; limit caffeine ${STD}`,'Std']],
b27:[['P','Monitor <b>HR, rhythm, BP</b>; <b>weight</b> (growth in children); <b>sleep</b>; <b>CBC</b> (leukopenia, anemia).','Ch 57 S10 + Std'],
 ['A','<b>Priapism</b> (erection &gt;4 hr = emergency); exfoliative dermatitis, alopecia.','Ch 57 S10 + Std'],
 ['','Blocks reuptake of NE + dopamine. No: CV disease, drug misuse history, hyperthyroidism. Do not crush ER.','Ch 57 S10 + Std']],
b28:[['M','<b>Schedule II</b> with abuse/dependence risk; on the misused-stimulant list.','Ch 57 S10 · Ch 58 S4'],
 ['P',`<b>Diversion</b> = giving or selling to someone else. <b>Lock it up, count tablets, never share</b>; school nurse gives school doses ${STD}`,'Std'],
 ['T',`Red flags: <b>early refills, "lost" prescriptions</b>, missing pills, escalating dose ${STD}`,'Std']],
b29:[['M','First-generation antipsychotic: <b>acute psychosis, chronic schizophrenia, Tourette syndrome</b>.','Ch 56 S8'],
 ['M','<b>Blocks dopamine</b>; best on <b>positive symptoms</b> (hallucinations, delusions).','Ch 56 S5–8'],
 ['H','<b>NOT for dementia-related psychosis</b> (boxed: ↑death in older adults).','Ch 56 S8–9'],
 ['','Acute: IM, control in 48–72 hr → oral; maintenance once daily at bedtime.','Ch 56 S14']],
b30:[['A','<b>EPS</b>: acute dystonia, akathisia, parkinsonism, <b>tardive dyskinesia</b> (may be permanent; AIMS).','Ch 56 S10 + Std'],
 ['P','<b>NMS = fever + rigidity</b> + confusion, unstable VS → stop drug, emergency.','Ch 56 S10'],
 ['A','<b>QT prolongation</b>, torsades, sudden death.','Ch 56 S9'],
 ['X',`Acute dystonia → <b>IM/IV diphenhydramine or benztropine</b> ${STD}`,'Std']],
b31:[['A','<b>Fatal agranulocytosis</b> → ANC baseline (≥1500/mm³), weekly × 6 months; <b>fever/sore throat → call now</b>.','Ch 56 S11 + Std'],
 ['A','Boxed also: <b>seizures, hyperglycemia + weight gain</b>, ↑death with dementia.','Ch 56 S11'],
 ['A','<b>Myocarditis</b> (chest pain, tachycardia, dyspnea), <b>severe constipation</b>.','Ch 56 S11'],
 ['','Second generation: less EPS/TD; better for negative symptoms.','Ch 56 S5, S11']],
b32:[['M','<b>Daily, in the morning</b> (insomnia); <b>2–4 weeks</b> to work; <b>taper over 6–8 weeks</b>, never stop suddenly.','Ch 55 S8, S19 + Std'],
 ['P','Extra care: <b>children/young adults</b> (boxed SI), <b>diabetes</b> (hypoglycemia), <b>bleeding risk</b> (NSAIDs, anticoagulants).','Ch 55 S12 + Std'],
 ['H','<b>Never with an MAOI</b>; wait <b>5 weeks</b> after fluoxetine before an MAOI.','Ch 55 S12 + Std'],
 ['A','Serotonin syndrome: high fever, HTN, agitation, delirium, seizures. GI upset, sexual dysfunction, insomnia.','Ch 55 S12']],
b33:[['M','<b>SNRI: blocks reuptake of serotonin AND norepinephrine.</b>','Ch 55 S13'],
 ['T','SSRI = serotonin only. TCA = NE + 5-HT + anticholinergic. MAOI = blocks the MAO enzyme.','Ch 55 S11–14'],
 ['A','NE effect → <b>hypertension</b>, tachycardia, sweating, insomnia → check BP.','Ch 55 S13']],
b34:[['H','<b>MAOI + tyramine → hypertensive crisis.</b>','Ch 55 S14'],
 ['H',`Avoid: <b>aged cheese</b>, cured/smoked meats (salami, pepperoni), <b>soy sauce</b>, sauerkraut, kimchi, <b>tap beer, red wine</b>, fava beans, overripe fruit ${STD}`,'Std'],
 ['',`Safe: cottage/cream cheese, fresh meat/fish, fresh fruit and vegetables ${STD}`,'Std'],
 ['P',`Severe occipital headache, stiff neck, palpitations → emergency. Diet continues <b>2 weeks after stopping</b> ${STD}`,'Std']],
b35:[['A','<b>Seizures</b>; agitation, anxiety, excitement, restlessness.','Ch 55 S15'],
 ['A','Boxed: <b>neuropsychiatric reactions</b> when used for smoking cessation.','Ch 55 S15'],
 ['H',`Seizure risk ↑: <b>seizure disorder, bulimia/anorexia</b>, abrupt alcohol/benzo withdrawal, head injury ${STD}`,'Std'],
 ['','Uses: depression, seasonal affective disorder, smoking cessation. Weight loss, insomnia, dry mouth.','Ch 55 S15 + Std']],
b36:[['H','<b>Acute alcohol intoxication = contraindication</b>: additive CNS + respiratory depression.','Ch 53 S15 · Ch 54 S14'],
 ['T','Drunk now = <b>no benzo</b>. Withdrawing (tremor, ↑HR/BP) = <b>yes</b>.','Ch 54 S15'],
 ['X','Overdose: airway first → <b>flumazenil</b> (seizure risk in dependent clients).','Ch 54 S16 + Std']],
b37:[['A','<b>Short-term only.</b> Extended use → dependence: <b>rebound insomnia 1–2 nights</b> after stopping.','Ch 54 S20'],
 ['H','<b>Withdrawal</b> if stopped abruptly after <b>≥ 1 week</b> → taper.','Ch 54 S20'],
 ['A','Daytime drowsiness, dizziness, <b>anterograde amnesia</b>, hallucinations; overdose → screen for depression.','Ch 54 S20'],
 ['P',`Bedtime only with <b>7–8 hr</b> to sleep; no alcohol; <b>sleep-driving → stop and report</b> ${STD}`,'Std']],
x51a:[['','Chronic anxiety: <b>SSRIs first</b>; benzos short-term. Baseline before a benzo: <b>liver enzymes</b>.','Ch 54 S12–17'],
 ['','Ramelteon: not controlled. Zaleplon: 7–10 days. Suvorexant: no narcolepsy.','Ch 54 S18–21']],
x51b:[['A','<b>Lithium 0.6–1.2 mEq/L</b>; toxic <b>&gt; 1.5</b>. Steady salt/fluids; no NSAIDs; thyroid checks.','Ch 55 S16 + Std'],
 ['A','TCAs = most toxic in overdose (cardiac). Mirtazapine: ↑appetite/weight.','Ch 55 S11, S15']],
x51c:[['','Positive = added (hallucinations, delusions; ↑dopamine). Negative = lost (anhedonia, flat affect). Treat ≥ 1 year after 1st episode.','Ch 56 S6–7, S14']],
x51d:[['','Atomoxetine: not controlled; boxed SI. Guanfacine: bradycardia, hypotension. ADHD signs in <b>2+ settings</b>.','Ch 57 S2–4, S11']],
x51e:[['','Tolerance = more drug for same effect. Physical dependence = withdrawal. Opioid → naloxone; benzo → flumazenil.','Ch 58 S2–10']]
};

/* Mini comparison charts per topic: {cap, s (full ref), h:[...], r:[[...]]} */
const CRAMT={
b1:[{cap:'Cluster vs tension',s:'Ch 52 S2',h:['','Cluster','Tension'],r:[['Pain','<b>Severe, one-sided</b>, behind the eye','Mild, both sides, band-like'],['Pattern','Same time daily for weeks','Intermittent; most common type'],['Trigger','Stress (+ alcohol, smoking '+STD+')','Stress (+ fatigue, posture '+STD+')'],['Behavior','Paces, restless','Keeps functioning']]}],
b4:[{cap:'Naproxen risk sorting',s:'Ch 52 S6',h:['Level','Client factor'],r:[['<b>Do not give</b>','NSAID/aspirin allergy · pregnancy · lactation · renal disease'],['Use cautiously','Asthma · CV disease · HTN · GI bleed · peptic ulcer']]}],
b38:[{cap:'Antiseizure levels '+STD,s:'Ch 53 S20, S22',h:['Drug','Therapeutic','Too high'],r:[['Phenytoin','<b>10–20 mcg/mL</b>','Nystagmus → lethargy → coma'],['Valproate','<b>50–100 mcg/mL</b>','Pancreatitis, liver failure, lethargy']]}],
b13:[{cap:'Otitis externa vs media',s:'Ch 60 S2–5',h:['','Externa','Media'],r:[['Where','Canal + pinna','Middle ear'],['Who','Swimmers, earbuds, hearing aids','Young children, after URI'],['First-line','<b>Topical drops</b>','<b>Oral amoxicillin</b>'],['Escalate','Systemic if deep/immunocompromised; necrotizing → IV cipro','Cephalosporin if PCN-allergic']]}],
b15:[{cap:'Glaucoma drop MOAs',s:'Ch 59 S6–9',h:['Drug','How IOP falls'],r:[['<b>Bimatoprost</b> (prostaglandin)','<b>↑ Outflow</b>'],['Timolol (beta-blocker)','↓ Production + ↑ outflow'],['Brimonidine (alpha2)','↓ Production + ↑ outflow'],['Pilocarpine (cholinergic)','Miosis']]}],
b24:[{cap:'Opioid use disorder meds',s:'Ch 58 S13–14',h:['Drug','Type','Key point'],r:[['Methadone','Full agonist','Clinic daily; <b>QT</b>'],['Buprenorphine','Agonist/antagonist','<b>Sublingual</b>'],['Bup/naloxone','Combination','Withdrawal if still using'],['Naltrexone','Pure antagonist','<b>LFTs</b>; opioid-free 7–10 d'],['Clonidine '+STD,'Alpha2 agonist','Autonomic symptoms; BP']]}],
b30:[{cap:'EPS and NMS',s:'Ch 56 S10',h:['Effect','Looks like','When '+STD],r:[['Acute dystonia','Neck/face/tongue spasm','Hours–days'],['Akathisia','Cannot sit still','Days–weeks'],['Parkinsonism','Tremor, rigidity, shuffle','Weeks'],['Tardive dyskinesia','Lip smacking, tongue thrust','Months–years'],['<b>NMS</b>','<b>Fever + rigidity</b>, confusion','Any time']]}],
b33:[{cap:'Antidepressant MOAs',s:'Ch 55 S11–15',h:['Drug','Mechanism'],r:[['Fluoxetine (SSRI)','Blocks 5-HT reuptake'],['<b>Venlafaxine (SNRI)</b>','<b>Blocks 5-HT + NE reuptake</b>'],['Imipramine (TCA)','NE + 5-HT + anticholinergic'],['Phenelzine (MAOI)','Blocks MAO enzyme'],['Bupropion','Mainly NE + dopamine '+STD]]}],
b34:[{cap:'Tyramine '+STD,s:'Ch 55 S14',h:['Avoid','OK'],r:[['Aged cheese (cheddar, blue, swiss)','Cottage, cream cheese'],['Salami, pepperoni, smoked fish','Fresh meat, poultry, fish'],['Soy sauce, sauerkraut, kimchi, miso','Fresh vegetables'],['Tap beer, red wine','Water, juice'],['Fava beans, overripe fruit','Fresh fruit']]}],
b36:[{cap:'Benzodiazepine: yes or no?',s:'Ch 54 S15 · Ch 53 S15',h:['State','Benzo?'],r:[['Drunk now','<b>No</b> (additive depression)'],['Withdrawing: tremor, ↑HR/BP','<b>Yes</b> (prevents seizures, DTs)']]}]
};

/* Global tables. Row: [ch, col1, col2, col3?, ref] */
const CR_ANTI=[
['51','Opioid overdose / respiratory depression','<b>Naloxone</b>','Short-acting: re-sedation; repeat q2–3 min '+STD,'Ch 58 S3, S15'],
['51','Benzodiazepine overdose','<b>Flumazenil</b>','Seizure risk in dependent clients '+STD,'Ch 54 S16'],
['51','Acute dystonia from haloperidol','<b>Diphenhydramine or benztropine</b> IM/IV '+STD,'Watch airway','Std'],
['51','Alcohol withdrawal (prevent seizures, DTs)','<b>Chlordiazepoxide</b> (lorazepam if liver disease)','Not for intoxication','Ch 58 S11'],
['51','Opioid withdrawal autonomic signs','<b>Clonidine</b> '+STD,'Check BP','Std'],
['51','Wernicke risk in heavy alcohol use','<b>Thiamine</b> before glucose '+STD,'','Std'],
['21','Anaphylaxis (amoxicillin, any drug)','<b>Epinephrine</b> '+STD,'Stop the drug; airway','Std'],
['50','Cluster headache attack','<b>100% O₂</b> 12–15 L/min NRB','Then SubQ sumatriptan','Ch 52 S3, S5']];
const CR_HOLD=[
['50','Sumatriptan','CAD, severe hepatic impairment; uncontrolled HTN, MAOI within 14 days '+STD,'Ch 52 S10'],
['50','Naproxen','NSAID/aspirin allergy, pregnancy, lactation, renal disease','Ch 52 S6'],
['50','Phenytoin','New rash → hold and call (SJS) '+STD+'; never stop suddenly','Ch 53 S20 + Std'],
['50','Valproate','Abdominal pain + vomiting (pancreatitis); jaundice; pregnancy without 2 contraceptives','Ch 53 S22'],
['50','Baclofen · gabapentin','Never stop abruptly','Ch 53 S18 + Std'],
['21','Timolol drops','Asthma, COPD, bradycardia, heart block, heart failure','Ch 59 S7 + Std'],
['21','Atropine drops','Angle-closure glaucoma '+STD,'Std'],
['21','Neomycin–polymyxin B–HC','Fungal infection; perforated eardrum','Ch 60 S6 + Std'],
['21','Ciprofloxacin','Tendon pain → stop; myasthenia gravis','Ch 60 S8'],
['21','Doxycycline','Pregnancy, children under 8; isotretinoin '+STD,'Std'],
['21','Isotretinoin','Pregnancy; vitamin A supplements; tetracyclines','Ch 61 S17 + Std'],
['21','Amoxicillin','Penicillin allergy','Ch 60 S9'],
['51','Chlordiazepoxide / any benzo','Acute alcohol intoxication; opioids; other CNS depressants','Ch 54 S14–16'],
['51','Disulfiram','Alcohol within 12 hr; without consent; cardiac disease','Ch 58 S12'],
['51','Naltrexone','Opioids in the last 7–10 days '+STD,'Std'],
['51','Haloperidol','Dementia-related psychosis','Ch 56 S8–9'],
['51','Clozapine','Fever, sore throat, low ANC','Ch 56 S11 + Std'],
['51','Fluoxetine · venlafaxine','MAOI (5 weeks after fluoxetine; 14 days for others)','Ch 55 S12–13 + Std'],
['51','Phenelzine','Tyramine foods; SSRIs; elective surgery','Ch 55 S14'],
['51','Bupropion','Seizure disorder, bulimia/anorexia, abrupt alcohol/benzo withdrawal '+STD,'Std'],
['51','Dextroamphetamine · methylphenidate','CV disease, drug misuse history, pregnancy (dextroamphetamine), hyperthyroidism (methylphenidate)','Ch 57 S8, S10']];
const CR_WARN=[
['50','Sumatriptan–naproxen · naproxen','MI, stroke; GI bleeding, ulcer, perforation','Ch 52 S6, S11'],
['50','Ergotamine','+ strong CYP3A4 inhibitors → vasospasm, ischemia','Ch 52 S9'],
['50','Valproate','Hepatotoxicity, pancreatitis, teratogenicity','Ch 53 S22'],
['50','Diazepam · phenobarbital','Respiratory depression (esp. with opioids), dependence, withdrawal','Ch 53 S13–15'],
['21','Ciprofloxacin (systemic)','Tendinitis/rupture, neuropathy, CNS effects, myasthenia gravis','Ch 60 S8'],
['21','Tacrolimus, pimecrolimus','Skin cancer, lymphoma','Ch 61 S16'],
['21','Etanercept, infliximab','Serious infection','Ch 61 S16'],
['51','Chlordiazepoxide (benzos)','+ opioids → respiratory arrest','Ch 54 S14'],
['51','Disulfiram','Never within 12 hr of alcohol or without consent','Ch 58 S12'],
['51','Naltrexone','Hepatocellular injury','Ch 58 S13'],
['51','Methadone','QT prolongation, respiratory depression','Ch 58 S13'],
['51','Dextroamphetamine · methylphenidate','Misuse/dependence; sudden CV death','Ch 57 S8, S10'],
['51','Haloperidol · clozapine','↑Death in older adults with dementia-related psychosis','Ch 56 S8, S11'],
['51','Clozapine','Agranulocytosis, seizures, hyperglycemia, myocarditis','Ch 56 S11'],
['51','Fluoxetine, venlafaxine, imipramine','Suicidal ideation in children and young adults','Ch 55 S11–13'],
['51','Bupropion','Neuropsychiatric reactions (smoking cessation)','Ch 55 S15']];

/* Numbers: [ch, number, meaning, ref, night-sheet 1|0] */
const CR_NUM=[
['50','12–15 L/min · 100%','O₂ by non-rebreather for cluster headache','Ch 52 S5',1],
['50','6 mg SubQ','Sumatriptan for cluster if O₂ fails','Ch 52 S5',0],
['50','14 days · 24 hr','Sumatriptan: after MAOI · after another triptan/ergot '+STD,'Std',0],
['50','10–20 mcg/mL','Phenytoin therapeutic level '+STD,'Std',1],
['50','≤ 50 mg/min','Phenytoin IV rate (NS only) '+STD,'Std',0],
['50','50–100 mcg/mL','Valproate therapeutic level '+STD,'Std',1],
['50','2 forms','Birth control with valproate','Ch 53 S22',1],
['50','> 5 min','Status epilepticus','Ch 53 S8',1],
['50','2 hr','Gabapentin after an antacid '+STD,'Std',0],
['21','≤ 4 weeks','Topical hydrocortisone usual limit','Ch 61 S13',1],
['21','30 min · 2 hr','Doxycycline: stay upright · separate from dairy/minerals '+STD,'Std',1],
['21','under 8 yr','No tetracyclines (teeth) '+STD,'Std',0],
['21','1–2 min','Lacrimal sac pressure after eye drops','Ch 59 S5',1],
['21','5–10 min','Between different eye drops','Ch 59 S12',1],
['21','< 21 mm Hg','Normal IOP','Ch 59 S4',0],
['21','over 60','Higher cipro tendon risk '+STD,'Std',0],
['51','15–30 min · 1–2 wk','Disulfiram reaction onset · drug effect lasts','Ch 58 S12',1],
['51','12 hr','No disulfiram within this time after alcohol','Ch 58 S12',1],
['51','5–10×','Acetaldehyde rise with disulfiram + alcohol','Ch 58 S12',0],
['51','7–10 days','Opioid-free before naltrexone '+STD,'Std',0],
['51','6 hr','Last stimulant dose before bedtime '+STD,'Std',0],
['51','48–72 hr','Haloperidol acute control → switch to oral','Ch 56 S14',0],
['51','≥ 1500/mm³','Clozapine ANC to start '+STD,'Std',1],
['51','2–4 wk · 6–8 wk','Antidepressant onset · taper','Ch 55 S8, S19',1],
['51','5 wk · 14 d','Fluoxetine → MAOI · other antidepressant ↔ MAOI '+STD,'Std',1],
['51','2 wk','Tyramine diet continues after stopping phenelzine '+STD,'Std',0],
['51','0.6–1.2 · > 1.5','Lithium therapeutic · toxic (mEq/L)','Ch 55 S16 + Std',1],
['51','1–2 nights','Rebound insomnia after zolpidem','Ch 54 S20',1],
['51','≥ 1 week','Zolpidem use → withdrawal if stopped abruptly','Ch 54 S20',0],
['51','7–8 hr','Sleep time needed after zolpidem '+STD,'Std',0],
['51','> 4 hr','Priapism (methylphenidate) '+STD,'Std',0]];
const CR_LABS=[
['Phenytoin level','10–20 mcg/mL','Low → seizures; high → nystagmus, lethargy, coma'],
['Valproate level','50–100 mcg/mL','High → pancreatitis, liver failure'],
['Lithium level','0.6–1.2 mEq/L (toxic > 1.5)','Ch 55 lithium'],
['ALT · AST','4–36 · 0–35 U/L','↑ valproate, isotretinoin, naltrexone, disulfiram'],
['Amylase · lipase','30–110 · 0–160 U/L','↑ valproate pancreatitis'],
['Platelets','150,000–400,000/mm³','↓ valproate (bleeding)'],
['WBC','5,000–10,000/mm³','↓ methylphenidate (leukopenia), clozapine'],
['ANC','≥ 1500/mm³ to start clozapine','↓ agranulocytosis'],
['Hemoglobin','M 14–18 · F 12–16 g/dL','↓ methylphenidate (anemia), NSAID GI bleed'],
['Glucose, fasting','74–106 mg/dL','↑ baclofen, clozapine; ↓ fluoxetine in diabetes'],
['Triglycerides','below 150 mg/dL','↑ isotretinoin, clozapine'],
['Potassium','3.5–5.0 mEq/L','↓ raises QT risk (methadone, haloperidol)'],
['Magnesium','1.3–2.1 mEq/L','↓ raises QT risk'],
['BUN · creatinine','10–20 mg/dL · 0.6–1.2 mg/dL','↑ naproxen kidney injury; gabapentin dose'],
['QTc','below about 450 ms (M) / 470 ms (F)','Long: methadone, haloperidol, ciprofloxacin'],
['Heart rate','60–100/min','Hold timolol if low; ↑ stimulants, venlafaxine']];

/* Night-before: [ch, text, ref] */
const NIGHT=[
['50','Cluster = severe, one-sided, same time daily for weeks. Tension = most common, mild. Stress triggers both.','Ch 52 S2'],
['50','100% O₂ (12–15 L/min NRB) → cerebral vasoconstriction.','Ch 52 S3, S5'],
['50','Sumatriptan: <b>no CAD, no severe liver disease</b>; serotonin syndrome.','Ch 52 S10–11'],
['50','Naproxen: no allergy, pregnancy, lactation, renal disease. Boxed CV + GI bleed.','Ch 52 S6'],
['50','Phenytoin: never stop suddenly, dentist, med alert, contraception, levels 10–20.','Ch 53 S20'],
['50','Valproate: <b>pancreatitis + hepatic failure</b>; 2 forms of birth control.','Ch 53 S22'],
['50','Baclofen: drowsy, dizzy, weak, ↓BP, urinary frequency, ↑glucose.','Ch 53 S27'],
['50','Gabapentin: with food; don\'t stop abruptly; dizziness, SI.','Ch 53 S18'],
['21','Hydrocortisone cream: lowest potency, shortest time, affected skin only, ≤ 4 wk.','Ch 61 S13'],
['21','Doxycycline: full glass of water, upright 30 min, food OK, no dairy within 2 hr.','Std'],
['21','Doxycycline: epigastric pain, photosensitivity; not under 8 or pregnant.','Ch 61 S14 + Std'],
['21','Acyclovir eases and shortens; <b>does not cure</b>.','Ch 61 S15'],
['21','Isotretinoin: 2 forms of birth control, no vitamin A, LFTs, depression.','Ch 61 S17'],
['21','Cipro: tendon pain → stop and call; QT; myasthenia gravis.','Ch 60 S8'],
['21','Neo–poly–HC: kills Pseudomonas/Proteus/Staph + steroid; no fungal, no perforation.','Ch 60 S5–6'],
['21','Externa → topical. Media → oral amoxicillin (cephalosporin if PCN allergy).','Ch 60 S5'],
['21','Eye drops: lacrimal sac 1–2 min; 5–10 min between drops.','Ch 59 S5, S12'],
['21','Bimatoprost ↑ outflow. Timolol: no asthma/COPD/heart block/bradycardia.','Ch 59 S6–7'],
['21','Bacterial conjunctivitis = ophthalmic ciprofloxacin. Allergic = dexamethasone.','Ch 59 S10–11'],
['21','Atropine drops: stinging, photophobia, blurred vision → sunglasses.','Ch 59 S5'],
['51','Naloxone reverses opioid respiratory depression; watch for re-sedation.','Ch 58 S15 + Std'],
['51','Chlordiazepoxide: no alcohol, opioids, CNS depressants. For withdrawal, not intoxication.','Ch 54 S14–16'],
['51','Disulfiram blocks aldehyde dehydrogenase → acetaldehyde → flushing, vomiting, collapse.','Ch 58 S12'],
['51','Methadone = QT. Buprenorphine = sublingual. Naltrexone = liver.','Ch 58 S13–14'],
['51','Stimulants: ECG + BP first; HR, weight, sleep, CBC; lock up, count, never share.','Ch 57 S8–10'],
['51','Haloperidol: psychosis, schizophrenia, Tourette. EPS, NMS, QT; not for dementia.','Ch 56 S8–10'],
['51','Clozapine: agranulocytosis (fever/sore throat), seizures, myocarditis, constipation.','Ch 56 S11'],
['51','Fluoxetine: morning, 2–4 wk, taper; care in youth, diabetes, bleeding; no MAOI.','Ch 55 S12'],
['51','Venlafaxine = SNRI (5-HT + NE) → BP up.','Ch 55 S13'],
['51','Phenelzine: no tyramine (aged cheese, cured meat, soy sauce, tap beer, red wine).','Ch 55 S14'],
['51','Bupropion: seizures; agitation; neuropsychiatric boxed warning.','Ch 55 S15'],
['51','Zolpidem: short-term; rebound insomnia 1–2 nights; withdrawal after ≥ 1 week.','Ch 54 S20']];
const NTRAPS=[
['50','Cluster client paces; migraine client lies still in the dark.','Ch 52 S5'],
['50','Nasal cannula is not 100% O₂.','Std'],
['50','Phenytoin nystagmus = level too high, not a new problem.','Ch 53 S20'],
['21','Acyclovir "cures" herpes = needs teaching.','Ch 61 S15'],
['21','Doxycycline "lie down after the dose" = wrong.','Std'],
['21','Allergic conjunctivitis gets a steroid, not cipro.','Ch 59 S11'],
['21','Bimatoprost = outflow only; timolol = ↓ production too.','Ch 59 S6–7'],
['51','Benzos treat alcohol withdrawal, never intoxication.','Ch 54 S15'],
['51','Disulfiram does not reduce cravings; naltrexone does.','Ch 58 S12–13'],
['51','Naloxone wears off before most opioids.','Std'],
['51','Fever + sore throat on clozapine = agranulocytosis until proven otherwise.','Ch 56 S11'],
['51','Akathisia looks like anxiety; NMS = fever + rigidity.','Ch 56 S10']];

/* ---------- helpers ---------- */
function crRef(r,ch){if(r==='Std')return STD;if(/^Ch /.test(r))return `<span class=s>${r}</span>`;return `<span class=s>${ch?'':''}S${r}</span>`}
function crTag(t){const x=CR_TAG[t];return x?`<b class="crl ${x[1]}">${x[0]}</b>`:''}
function crTable(cap,h,rows,cls,s,ch){return `<div class="crtab ${cls||''}">${cap?`<div class=crcap>${cap}${s?` <span class=s>${/^(Ch |Std)/.test(s)?s:'S'+s}</span>`:''}</div>`:''}<div class=tablewrap><table class="t crt"><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i===0?' class=crk':''}>${c}</td>`).join('')}</tr>`).join('')}</table></div></div>`}
const crChs=()=>CH_ORDER.filter(c=>filter==='all'||filter===c);
const crRows=(T)=>T.filter(r=>filter==='all'||r[0]===filter);
let CRFLAG=store.get('cramflag',false);
function crClosed(){return new Set(store.get('cramclosed',[]))}
function crToggleSave(id,open){const s=crClosed();open?s.delete(id):s.add(id);store.set('cramclosed',[...s])}
function crGo(id){const e=document.getElementById(id);if(!e)return;if(e.tagName==='DETAILS'&&!e.open){e.open=true}e.scrollIntoView({behavior:'smooth',block:'start'})}
function crAll(open){document.querySelectorAll('#cram details.crtopic,#cram details.crsec').forEach(d=>d.open=open);store.set('cramclosed',open?[]:[...document.querySelectorAll('#cram details.crtopic,#cram details.crsec')].map(d=>d.id))}
function crFlag(){CRFLAG=!CRFLAG;store.set('cramflag',CRFLAG);const r=$('#cram');if(r)r.classList.toggle('flagonly',CRFLAG);const b=$('#crflagbtn');if(b)b.setAttribute('aria-pressed',CRFLAG)}
let CR_PRINT_OPEN=null;
/* Download sheet: the artifact frame blocks window.print(), so the sheet is saved as a standalone HTML file
   (all sections expanded, page CSS inlined) via the artifact `downloads` capability; the file prints to PDF from any browser.
   Button stays hidden when the capability is unavailable (local preview, old app). */
let CR_DL=null;
function crDL(){if(CR_DL)return CR_DL;CR_DL=Promise.resolve().then(()=>window.claude&&typeof window.claude.use==='function'?window.claude.use('downloads'):null).then(d=>d&&typeof d.save==='function'?d:null,()=>null);return CR_DL}
function crDLShow(){crDL().then(d=>{if(d)document.querySelectorAll('.crdl').forEach(b=>b.hidden=false)})}
async function crSave(kind){const d=await crDL();const root=document.querySelector(kind==='night'?'#main .night':'#cram');if(!d||!root)return;
  const clone=root.cloneNode(true);clone.querySelectorAll('details').forEach(x=>x.open=true);clone.querySelectorAll('button,.crbar,.crjump').forEach(x=>x.remove());clone.classList.remove('flagonly');
  const css=[...document.querySelectorAll('style')].map(x=>x.textContent).join('\n');const dark=document.documentElement.getAttribute('data-theme')==='dark';
  const title=kind==='night'?'Pharm Exam 4 night-before sheet':'Pharm Exam 4 cram sheet';
  const html=`<!DOCTYPE html><html lang=en${dark?' data-theme=dark':''}><head><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${title}</title><style>${css}\nbody{padding:24px;max-width:1100px;margin:0 auto}@media print{body{padding:0}}</style></head><body>${clone.outerHTML}</body></html>`;
  const b=document.querySelector('.crdl');const lab=b?b.textContent:'';
  try{await d.save({filename:(kind==='night'?'pharm-exam4-night-before':'pharm-exam4-cram-sheet')+'.html',data:html});if(b){b.textContent='Saved ✓';setTimeout(()=>b.textContent=lab,2500)}}
  catch(e){const c=e&&e.code;if(c==='declined'||c==='rate_limited')return;if(c==='host_unavailable'){if(b)b.textContent='Open in a browser to download';return}document.querySelectorAll('.crdl').forEach(x=>x.hidden=true)}}
window.addEventListener('beforeprint',()=>{const ds=document.querySelectorAll('#main details');CR_PRINT_OPEN=[...ds].map(d=>d.open);ds.forEach(d=>d.open=true)});
window.addEventListener('afterprint',()=>{if(!CR_PRINT_OPEN)return;document.querySelectorAll('#main details').forEach((d,i)=>{if(CR_PRINT_OPEN[i]===false)d.open=false});CR_PRINT_OPEN=null});

function crTopicHTML(t,closed){const L=CRAM[t.id]||[];const T=CRAMT[t.id]||[];const id='cr-'+t.id;
  return `<details class="crtopic ch${t.ch}" id="${id}" ${closed.has(id)?'':'open'} ontoggle="crToggleSave(this.id,this.open)">
  <summary><span class="pill ${CH[t.ch].cls}">${label(t)}</span><b>${esc(t.title)}</b><span class=s>${esc(t.slides)}</span><a class=crgo href="#topic-${t.id}" onclick="event.stopPropagation()" title="Open the full guide topic">Guide →</a></summary>
  <div class=crbody><p class=crkc><b class=lab>Know cold</b>${esc(t.kc)} <span class=s>${esc(chTag(t))}</span></p>
  <ul class=crl-list>${L.map(([tg,tx,rf])=>`<li class="${tg?'tg tg'+tg:'plain'}">${crTag(tg)}<span class=crtx>${tx}</span> ${crRef(rf)}</li>`).join('')}</ul>
  ${T.map(c=>crTable(c.cap,c.h,c.r,'mini',c.s)).join('')}</div></details>`}

function crSecHTML(id,title,cls,inner,closed,sub){return `<details class="crsec ${cls}" id="${id}" ${closed.has(id)?'':'open'} ontoggle="crToggleSave(this.id,this.open)"><summary><b>${title}</b>${sub?`<small>${sub}</small>`:''}</summary><div class=crbody>${inner}</div></details>`}

VIEWS.cram=()=>{const chs=crChs();const closed=crClosed();
  const chRef=r=>r[r.length-1];
  const anti=crRows(CR_ANTI),hold=crRows(CR_HOLD),warn=crRows(CR_WARN),nums=crRows(CR_NUM);
  const legend=Object.entries(CR_TAG).map(([k,v])=>`<b class="crl ${v[1]}">${v[0]}</b>`).join('')+STD;
  return `<div id=cram class="${CRFLAG?'flagonly':''}">
  <div class=sec-h><h2>Cram sheet</h2><p>Pharm Exam 4 (Thu 12/10): all 41 blueprint topics (#1–#41) on one scroll. Slide numbers on every line; ${STD} = standard nursing knowledge, not on the slides.</p></div>
  <div class=crbar><div class=crtabs role=navigation aria-label="Jump to">
   ${chs.map(c=>`<button class="crtab-b ch${c}" onclick="crGo('crch-${c}')"><i></i>${CH[c].tag}<span class=lg> ${CH[c].short}</span></button>`).join('')}
   <button class=crtab-b onclick="crGo('crs-anti')">Antidotes</button><button class=crtab-b onclick="crGo('crs-hold')">Hold</button><button class=crtab-b onclick="crGo('crs-warn')">Warnings</button><button class=crtab-b onclick="crGo('crs-num')">Numbers</button>${filter==='all'||true?`<button class=crtab-b onclick="crGo('crs-lab')">Labs</button>`:''}</div>
   <div class=crtools><button class=btn onclick="crAll(true)">Expand all</button><button class=btn onclick="crAll(false)">Collapse all</button><button class=btn id=crflagbtn aria-pressed=${CRFLAG} onclick="crFlag()" title="Hide plain lines; show only labeled lines">Flagged only</button><button class="btn primary crdl" hidden onclick="crSave('cram')" title="Saves an HTML file with every section open; open it and print to PDF">Download sheet</button></div></div>
  <div class=crlegend>${legend}</div>
  ${chs.map(c=>{const ts=G.filter(t=>t.ch===c);return `<section class="crch ch${c}" id="crch-${c}"><div class="chhead ch${c}"><span class=dot></span><h2>${CH[c].name}</h2><span class="pill ${CH[c].cls}">${ts.length} topics</span></div>
    <div class=crjump>${ts.map(t=>`<button class="crj ch${c}" onclick="crGo('cr-${t.id}')" title="${esc(t.title)}">${t.bp?'#'+t.bp:'+'}</button>`).join('')}</div>
    ${ts.map(t=>crTopicHTML(t,closed)).join('')}</section>`}).join('')}
  <section class=crtables>
  ${crSecHTML('crs-anti','Antidotes and reversal','sec-anti',crTable('',['Problem','Antidote / reversal','Note','Source'],anti.map(r=>[r[1],`<b class="crl crX">ANTIDOTE</b> ${r[2]}`,r[3],crRef(chRef(r))])),closed,'ANTIDOTE')}
  ${crSecHTML('crs-hold','Hold / question / never rules','sec-hold',crTable('',['Drug or action','Hold, question or avoid when','Source'],hold.map(r=>[r[1],`<b class="crl crH">HOLD</b> ${r[2]}`,crRef(chRef(r))])),closed,'HOLD')}
  ${crSecHTML('crs-warn','Black-box and key warnings','sec-warn',crTable('',['Drug','Warning','Source'],warn.map(r=>[r[1],`<b class="crl crA">ADVERSE</b> ${r[2]}`,crRef(chRef(r))])),closed,'ADVERSE')}
  ${crSecHTML('crs-num','Numbers to memorize','sec-num',crTable('',['Number','What it means','Source'],nums.map(r=>[`<b class=crn>${r[1]}</b>`,r[2],crRef(r[3])])),closed,nums.length+' numbers')}
  ${crSecHTML('crs-lab','Drug levels and lab ranges','sec-lab',`<p class=small>NCLEX standard ranges and drug levels (Std unless a slide is cited). Exam 4 is Thu 12/10/2026.</p>`+crTable('',['Lab','Reference range','Exam 4 link'],CR_LABS.map(r=>[`<b>${r[0]}</b>`,`<span class=crn>${r[1]}</span>`,r[2]])),closed,CR_LABS.length+' labs')}
  </section></div>`};
VIEWS.cram.after=()=>{crDLShow()};

/* ---------- Night-before sheet ---------- */
VIEWS.night=()=>{const chs=crChs();const items=crRows(NIGHT),traps=crRows(NTRAPS),nums=crRows(CR_NUM).filter(r=>r[4]);
  return `<div class=night>
  <div class=nt-head><div><span class=nt-eye>Night before · Pharm Exam 4 · Thu 12/10</span><h2>The short list</h2><p>${items.length} must-knows, ${nums.length} numbers, ${traps.length} traps${filter==='all'?'':' for '+CH[filter].name}. Read once, slowly. Then sleep.</p></div>
  <button class="btn primary crdl" hidden onclick="crSave('night')" title="Saves an HTML file; open it and print to PDF">Download sheet</button></div>
  <div class=nt-grid>
   <section class=nt-col><h3>Must-knows</h3>${chs.map(c=>{const it=items.filter(r=>r[0]===c);return it.length?`<div class="nt-ch ch${c}"><h4><i></i>${CH[c].name}</h4><ol>${it.map(r=>`<li>${r[1]} <span class=s>${r[2]}</span></li>`).join('')}</ol></div>`:''}).join('')}</section>
   <aside class=nt-side>
    <section class=nt-box><h3>Numbers</h3><table class=nt-num>${nums.map(r=>`<tr><td><b>${r[1]}</b></td><td>${r[2]} <span class=s>${r[3]}</span></td></tr>`).join('')}</table></section>
    <section class="nt-box nt-trap"><h3>Traps</h3><ul>${traps.map(r=>`<li>${r[1]} <span class=s>${r[2]}</span></li>`).join('')}</ul></section>
    <section class="nt-box nt-calm"><h3>Before you sleep</h3><p>Lay out ID, pencil, calculator if allowed. Set two alarms. Eat breakfast.</p></section>
   </aside></div></div>`};

VIEWS.night.after=()=>{crDLShow()};
/* ---------- Redo missed ---------- */
// NGN items carry no id; give them the id check.js uses so their results save under a unique key.
function crNgIds(){if(typeof NGN==='undefined')return;NGN.forEach(c=>c.items.forEach((q,k)=>{if(!q.id)q.id=c.id+'-i'+k}))}
crNgIds();
function rdNgEx(c,k){const E=c.ehr;const notes=E.notes.filter(x=>!x[3]).slice();let un=null;if(c.unfold){for(let j=k;j>=0;j--){if(c.unfold[j]){un=c.unfold[j];break}}}if(un)notes.push([un[0],un[1],1]);
  return [['Nurses\' notes',notes.map(n=>`<div class="note${n[2]?' today':''}"><b>${esc(n[0])}</b><div>${n[1]}</div></div>`).join('')],['History & physical',`<div class=hp>${E.hp}</div>`],
   ['Vital signs',`<table class=t><tr><th>Time</th><th>Temp</th><th>HR</th><th>RR</th><th>BP</th><th>SpO₂</th><th>Pain</th></tr>${E.vs.map(v=>`<tr>${v.map(x=>`<td>${esc(String(x))}</td>`).join('')}</tr>`).join('')}</table>`],
   ['Labs',`<table class=t><tr><th>Lab (reference range)</th><th>${esc(E.labcols[0])}</th><th>${esc(E.labcols[1])}</th></tr>${E.labs.map(l=>`<tr><td>${esc(l[0])} <span class=small>(${esc(l[1])})</span></td><td>${esc(l[2])}</td><td>${esc(l[3])}${l[4]?' '+l[4]:''}</td></tr>`).join('')}</table>`],
   ['Orders',`<ul class=orders>${E.orders.map(o=>`<li>${o}</li>`).join('')}</ul>`]]}
function rdPools(){crNgIds();const P=[];const add=(key,lab,arr,map)=>{if(typeof arr==='undefined'||!arr)return;arr.forEach(q=>P.push({key,lab,q:map?map(q):q}))};
  add('QB','Quiz bank',typeof QB!=='undefined'?QB:null);add('SW','Spin wheel',typeof SW!=='undefined'?SW:null);add('PM','Patient of the moment',typeof PM!=='undefined'?PM:null);
  add('TR','Check yourself',typeof TR!=='undefined'?TR:null);add('MK','Mock exam',typeof MK!=='undefined'?MK:null);
  if(typeof NGN!=='undefined')NGN.forEach(c=>c.items.forEach((it,k)=>P.push({key:'NGN',lab:'NGN case',q:Object.assign({tp:c.tp},it,{_case:c,_k:k})})));
  add('XQ','Practice',typeof XQ!=='undefined'?XQ:null);
  const seen=new Set();return P.filter(p=>{if(!p.q||!p.q.id||seen.has(p.q.id))return false;seen.add(p.q.id);return true})}
function rdMissed(){return rdPools().filter(p=>{const r=QRES[p.q.id];const t=TOPIC(p.q.tp);return r&&r[0]<r[1]&&t&&inFilter(t)})}
function rdPrep(p){const q=p.q;if(p.key==='PM'&&q.mon){const m=q.mon;return Object.assign({},q,{stem:`<div class=rd-mon><b>● ${esc(m.who)}</b> · ${esc(m.dx)}<span>HR ${m.hr} · BP ${esc(m.bp)} · SpO₂ ${m.spo2}% · RR ${m.rr} · T ${esc(m.t)}</span></div>`+q.stem})}
  if(p.key==='NGN'&&q._case){const c=q._case;return Object.assign({},q,{ex:rdNgEx(c,q._k),stem:`<p class=small><b>${esc(c.title)}</b> · ${esc(c.who)} · item ${q._k+1} of 6</p>`+q.stem})}
  return q}
const rdSnip=h=>{const s=String(h).replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').replace(/\s+/g,' ').trim();return s.length>150?s.slice(0,147)+'…':s};
let RDS=null;
function rdStart(ids,mode){if(!ids.length)return;RDS={list:mode==='shuffle'?shuffle(ids):ids.slice(),i:0,cleared:0,still:[],done:false};if(location.hash==='#redo-go')route();else location.hash='redo-go'}
function rdStartAll(mode){rdStart(rdMissed().map(p=>p.q.id),mode)}
function rdOne(id){rdStart([id],'order')}
VIEWS.redo=(arg)=>{if(arg==='go'&&RDS)return rdSessionHTML();
  const miss=rdMissed();const chs=crChs();
  if(!miss.length)return `<div class=sec-h><h2>Redo missed</h2><p>Every question you missed in any section: quiz bank, spin wheel, patient of the moment, check yourself, mock exam, NGN cases and practice sets.</p></div>
   <div class="card rd-empty"><div class=rd-emo>✓</div><h3>Nothing to redo${filter==='all'?'':' in '+CH[filter].name}</h3><p>No missed questions are saved. Questions you miss anywhere in the lab show up here until you get them right.</p><div class=qbtns><button class="btn primary" onclick="location.hash='quiz'">Go to the quiz bank</button><button class=btn onclick="location.hash='mock'">Take a mock exam</button></div></div>`;
  const byPool={};miss.forEach(p=>byPool[p.lab]=(byPool[p.lab]||0)+1);
  return `<div class=sec-h><h2>Redo missed</h2><p>Every question you missed across all sections, grouped by chapter and topic. Get one right and it leaves this list.</p></div>
  <div class="card rd-top"><div class=rd-big><b>${miss.length}</b><small>to redo</small></div><div class=rd-pools>${Object.entries(byPool).map(([k,n])=>`<span class=pill>${esc(k)} · ${n}</span>`).join('')}</div>
   <div class=qbtns><button class="btn primary big" onclick="rdStartAll('order')">Redo all (${miss.length})</button><button class=btn onclick="rdStartAll('shuffle')">Redo all, shuffled</button></div></div>
  ${chs.map(c=>{const ms=miss.filter(p=>TOPIC(p.q.tp).ch===c);if(!ms.length)return'';const tps=G.filter(t=>t.ch===c&&ms.some(p=>p.q.tp===t.id));
   return `<details class="crsec rd-ch ch${c}" open><summary><span class="pill ${CH[c].cls}">${CH[c].tag}</span><b>${CH[c].name}</b><small>${ms.length} missed</small><button class="btn rd-chbtn" onclick="event.preventDefault();rdStart(${esc(JSON.stringify(ms.map(p=>p.q.id))).replace(/"/g,'&quot;')},'order')">Redo chapter</button></summary><div class=crbody>
    ${tps.map(t=>{const tm=ms.filter(p=>p.q.tp===t.id);return `<div class=rd-topic><div class=rd-th><span class="pill ${CH[c].cls}">${label(t)}</span><b>${esc(t.title)}</b><span class=small>${tm.length}</span></div>
     ${tm.map(p=>{const r=QRES[p.q.id];return `<div class=rd-row><span class="pill rd-pool">${esc(p.lab)}</span><span class=rd-sn>${esc(rdSnip(p.q.stem))}</span><span class=rd-sc>${r[0]}/${r[1]}</span><button class=btn onclick="rdOne('${p.q.id}')">Redo</button></div>`}).join('')}</div>`}).join('')}</div></details>`}).join('')}`};
function rdSessionHTML(){const n=RDS.list.length;
  return `<div class=rd-sess><div class=rd-bar><a href="#redo" class=small onclick="RDS=null">← Back to the list</a><span class=pill>Redo · ${Math.min(RDS.i+1,n)} of ${n}</span><span class="pill ok" id=rdcl>${RDS.cleared} cleared</span></div><div class=progressbar><i id=rdprog style="width:${100*RDS.i/n}%"></i></div><div id=rdq></div></div>`}
VIEWS.redo.after=(arg)=>{if(arg==='go'&&RDS)rdShow()};
function rdShow(){const host=$('#rdq');if(!host||!RDS)return;const n=RDS.list.length;
  if(RDS.i>=n){RDS.done=true;const left=rdMissed().length;
    host.innerHTML=`<div class="card rd-end"><h2>${RDS.cleared} of ${n} cleared</h2><p>${RDS.still.length?`${RDS.still.length} still missed. They stay on your list.`:'Every question in this set is now correct.'} ${left} left to redo overall.</p>
    <div class=qbtns>${RDS.still.length?`<button class="btn primary" onclick="rdStart(RDS.still,'shuffle')">Redo the ${RDS.still.length} still missed</button>`:''}<button class=btn onclick="RDS=null;location.hash='redo'">Back to the list</button></div></div>`;return}
  const id=RDS.list[RDS.i];const p=rdPools().find(x=>x.q.id===id);if(!p){RDS.i++;return rdShow()}
  host.innerHTML='';const h=document.createElement('div');host.appendChild(h);
  renderQ(rdPrep(p),h,{counter:`${p.lab} · ${RDS.i+1} of ${n}`,onDone:(s,m)=>{const ok=s>=m;if(ok)RDS.cleared++;else RDS.still.push(id);
    const cl=$('#rdcl');if(cl)cl.textContent=RDS.cleared+' cleared';
    const b=document.createElement('div');b.className='pager';b.innerHTML=`<span class="rd-msg ${ok?'ok':'no'}">${ok?'✓ Cleared from your redo list':'Still missed: it stays on your list'}</span><button class="btn primary">${RDS.i+1<n?'Next →':'See results'}</button>`;
    b.querySelector('button').onclick=()=>{RDS.i++;const pr=$('#rdprog');if(pr)pr.style.width=(100*RDS.i/n)+'%';const sp=document.querySelector('.rd-bar .pill');if(sp)sp.textContent=`Redo · ${Math.min(RDS.i+1,n)} of ${n}`;rdShow();$('#main').scrollTop=0};h.appendChild(b)}})}
