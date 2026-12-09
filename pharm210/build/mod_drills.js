/* Targeted drills: learn (grouped + memory hooks + blur self-test) → recall (which-group / fill-the-group) → timed challenge.
   Routes: #drills (list), #drill-<id>. Mastery in store('drills'). Content from build/guide_*.js + src slides; group cite g.s = "Ch 59 S6".
   POOL ANGLE: sorting list-heavy facts into groups (class, drug, reaction type). Std = standard nursing knowledge. */
const DRILLS=[
{id:'glau',ch:'21',tp:'b15',ic:'👁️',title:'Eye drugs: glaucoma classes + atropine',src:'Ch 59 S5–9',
 intro:'Glaucoma = high intraocular pressure (normal below 21 mm Hg). Every glaucoma class lowers IOP by making less aqueous humor, draining more, or both. Atropine is the opposite drop: it dilates.',
 groups:[
  {n:'Prostaglandin analog · bimatoprost',h:'"Prosta-GLOW lashes": opens the drain (outflow) and grows lashes. Most prescribed.',s:'Ch 59 S6',i:['Increases outflow of aqueous humor','Lengthens the eyelash growth phase','Darkens the iris and eyelid','Most widely prescribed glaucoma drug','Pregnancy: miscarriage and anomaly risk']},
  {n:'Beta blocker · timolol',h:'"TimoLOL can stop the heart and lungs": think beta blocker pill in drop form.',s:'Ch 59 S7',i:['Reduces aqueous humor production','Avoid in asthma or COPD','Avoid in bradycardia or heart block','Systemic effects in cardiac or lung disease','Burning and stinging on instillation']},
  {n:'Alpha2 agonist · brimonidine',h:'"Brim-MAOI-dine": no MAOI in the last 14 days; BP swings both ways.',s:'Ch 59 S8',i:['Contraindicated within 14 days of an MAOI','BP changes up and down','Pruritus in 10–20% of clients','Avoid in severe cardiovascular disease']},
  {n:'Cholinergic · pilocarpine',h:'"PILO-pinpoint": constricts the pupil (miosis); cholinergic = wet (salivation, lacrimation).',s:'Ch 59 S9',i:['Causes miosis (pupil constriction)','Used for acute angle-closure glaucoma','Can cause retinal detachment','Salivation and lacrimation']},
  {n:'Anticholinergic · atropine',h:'"ATROPINE opens the window": blocks acetylcholine → wide pupil (mydriasis); hot, dry, fast if absorbed.',s:'Ch 59 S5',i:['Causes mydriasis (pupil dilation)','Photophobia: wear sunglasses','No driving until blurred vision clears','Avoid in narrow-angle glaucoma','Systemic: flushing, fever, tachycardia']}],
 facts:[
  {q:'Normal intraocular pressure (Ch 59 S4)',a:'Below 21 mm Hg',o:['Below 30 mm Hg','Between 25 and 35 mm Hg','Below 12 mm Hg'],fx:'drill: normal IOP cut-off'},
  {q:'Press here after any eye drop (Ch 59 S12)',a:'Lacrimal sac at the inner corner, 1–2 min',o:['Outer corner of the eye, 10 seconds','Center of the closed eyelid, 5 min','Bridge of the nose, 30 seconds'],fx:'drill: nasolacrimal occlusion site and time'},
  {q:'Wait between two different eye drops (Ch 59 S12)',a:'5 to 10 minutes',o:['30 seconds','1 hour','No wait needed'],fx:'drill: interval between different drops'},
  {q:'Bimatoprost lowers IOP by (Ch 59 S6)',a:'Increasing aqueous humor outflow',o:['Reducing aqueous production only','Constricting the pupil','Blocking beta receptors'],fx:'drill: bimatoprost MOA one-liner'}]},

{id:'aed',ch:'50',tp:'b38',ic:'⚡',title:'Antiseizure drugs: adverse effects by drug',src:'Ch 53 S14–22',
 intro:'Five drugs, five signatures. Learn the one finding that belongs only to each drug, then the levels.',
 groups:[
  {n:'Phenytoin',h:'"PHENY-TOOTH": gums grow, bones thin, eyes jiggle when the level is high.',s:'Ch 53 S19–20',i:['Gingival hyperplasia','Osteoporosis with long-term use','Nystagmus when the level is high','Birth defects: use contraception','Delays sodium influx into neurons']},
  {n:'Valproate',h:'"VAL-PANC-LIVER": the pancreas and liver can fail; it thins the platelets and the neural tube.',s:'Ch 53 S21–22',i:['Pancreatitis (boxed warning)','Hepatic failure','Thrombocytopenia and altered bleeding time','Neural tube defects: 2 forms of birth control','Contraindicated in significant hepatic impairment']},
  {n:'Gabapentin',h:'"GABA-DIZZY": dizzy, sleepy, wobbly; taper it and take it with food.',s:'Ch 53 S17–18',i:['Dizziness, somnolence, ataxia','Approved for postherpetic neuralgia','Take with food to lessen GI upset','Suicidal ideation (report mood change)']},
  {n:'Phenobarbital',h:'"PHENO-BARB-RASH": a spreading rash or slowed breathing means call now.',s:'Ch 53 S12–13, S16',i:['Rash spreading from trunk to limbs: report now','Respiratory depression','Dependence with long-term use']},
  {n:'Diazepam (benzodiazepine)',h:'"DIAZ-STAT": the benzo for status epilepticus; never with alcohol or opioids.',s:'Ch 53 S14–15',i:['Given for status epilepticus','Boxed: with opioids, respiratory arrest','Paradoxical excitement in the first 2 weeks','Contraindicated in acute alcohol intoxication']}],
 facts:[
  {q:'Phenytoin therapeutic level',a:'10–20 mcg/mL',o:['50–100 mcg/mL','0.6–1.2 mEq/L','1–2 mcg/mL'],fx:'drill: phenytoin range'},
  {q:'Valproate therapeutic level',a:'50–100 mcg/mL',o:['10–20 mcg/mL','0.6–1.2 mEq/L','150–200 mcg/mL'],fx:'drill: valproate range'},
  {q:'Low AED level means (Ch 53 S20, S22)',a:'Seizure risk',o:['Hepatic failure','Nystagmus','Pancreatitis'],fx:'drill: low level consequence'},
  {q:'Status epilepticus is (Ch 53 S8)',a:'A life-threatening emergency',o:['An expected postictal phase','A partial seizure with aura','A side effect of gabapentin'],fx:'drill: status epilepticus definition'}]},

{id:'eps',ch:'51',tp:'b30',ic:'🌀',title:'Antipsychotic movement effects (EPS) + NMS',src:'Ch 56 S8–10 (master guide)',
 intro:'Haloperidol blocks dopamine, and movement suffers. Name each reaction by what you SEE, then spot the emergency (NMS).',
 groups:[
  {n:'Acute dystonia',h:'"DYS-TWIST": muscles twist and lock (neck, eyes, tongue). Early and scary.',s:'Ch 56 S9',i:['Neck twisting (torticollis)','Eyes roll upward (oculogyric crisis)','Tongue protrusion spasm, hard to swallow']},
  {n:'Akathisia',h:'"A-KATH-can\'t-SIT": inner restlessness, constant pacing.',s:'Ch 56 S9',i:['Cannot sit still','Paces the hallway','Rocks from foot to foot']},
  {n:'Parkinsonism',h:'"Looks like Parkinson\'s": stiff, shaky, shuffling, mask face.',s:'Ch 56 S9',i:['Shuffling gait','Mask-like face','Resting tremor and drooling','Cogwheel rigidity']},
  {n:'Tardive dyskinesia',h:'"TARDY = LATE": shows up after months to years, can be permanent; mouth moves.',s:'Ch 56 S9',i:['Lip smacking','Tongue thrusting','Facial grimacing','Appears after long-term use']},
  {n:'Neuroleptic malignant syndrome',h:'"FEVER + RIGID = STOP the drug": hot, stiff, confused, kidneys failing.',s:'Ch 56 S10',i:['High fever','Lead-pipe rigidity','Respiratory failure','Acute kidney injury','Altered mental status']}],
 facts:[
  {q:'Haloperidol boxed warning (Ch 56 S10)',a:'Increased death in older adults with dementia',o:['Agranulocytosis','Neural tube defects','Pancreatitis'],fx:'drill: haloperidol boxed warning'},
  {q:'Haloperidol cardiac risk (Ch 56 S10)',a:'QT prolongation and torsades',o:['Myocarditis in the first month','Heart block from bradycardia','Hypertensive crisis with cheese'],fx:'drill: haloperidol cardiac'},
  {q:'Haloperidol mechanism (Ch 56 S8)',a:'Blocks postsynaptic dopamine receptors',o:['Blocks serotonin reuptake','Inhibits monoamine oxidase','Enhances GABA'],fx:'drill: haloperidol MOA'},
  {q:'Newborn risk from third-trimester haloperidol (Ch 56 S10)',a:'EPS and withdrawal signs',o:['Neural tube defect','Gray baby syndrome','Tooth discoloration'],fx:'drill: haloperidol pregnancy'}]},

{id:'halcloz',ch:'51',tp:'b31',ic:'🧩',title:'Haloperidol vs clozapine: typical vs atypical',src:'Ch 56 S8–11',
 intro:'Typical (haloperidol) = strong on positive symptoms, heavy EPS. Atypical (clozapine) = also helps negative symptoms, low EPS, but it attacks blood, heart, gut and sugar.',
 groups:[
  {n:'Haloperidol only',h:'"HALO-POSITIVE": positive symptoms, Tourette, IM for acute psychosis.',s:'Ch 56 S8, S12–15',i:['First generation (typical)','Used for Tourette syndrome','Best on positive symptoms','IM first in acute psychosis, oral in 48–72 hr','High EPS risk']},
  {n:'Clozapine only',h:'"CLOZ-ANC": check the ANC; fever or sore throat = hold and call.',s:'Ch 56 S11',i:['Fatal agranulocytosis (boxed)','Myocarditis','Severe constipation','Seizures (boxed)','Hyperglycemia and weight gain','Low EPS and TD risk']},
  {n:'Schizophrenia symptoms: positive',h:'Positive = ADDED: things that should not be there.',s:'Ch 56 S2–7',i:['Hallucinations','Delusions','Disorganized speech']},
  {n:'Schizophrenia symptoms: negative',h:'Negative = LOST: things that should be there are gone.',s:'Ch 56 S2–7',i:['Anhedonia','Blunted affect','Avolition','Poor hygiene, social withdrawal']}],
 facts:[
  {q:'Therapy length after a first episode (Ch 56 S12–15)',a:'At least 1 year',o:['2 to 4 weeks','Until hallucinations stop','At least 10 years'],fx:'drill: first-episode duration'},
  {q:'Week-1 goal of antipsychotic therapy (Ch 56 S12–15)',a:'Fewer symptoms; normal sleep and eating',o:['Return to work','Full insight into illness','Stop all PRNs'],fx:'drill: week 1 goal'},
  {q:'Maintenance antipsychotic timing (Ch 56 S12–15)',a:'Once daily at bedtime',o:['Three times daily with meals','Every morning on an empty stomach','Only when symptoms flare'],fx:'drill: maintenance timing'},
  {q:'Clozapine lab to follow (Std)',a:'ANC (absolute neutrophil count)',o:['Serum lithium','INR','Serum amylase'],fx:'drill: clozapine lab'}]},

{id:'wd',ch:'51',tp:'b24',ic:'🧪',title:'Substance use agents: antidotes, withdrawal, dependence',src:'Ch 58 S2–15 (master guide)',
 intro:'Sort by job: REVERSE an overdose, CALM withdrawal, KEEP someone off the substance. Each drug has one fact the exam loves.',
 groups:[
  {n:'Naloxone',h:'"NAL-NO opioid": reverses opioid respiratory depression; wears off first.',s:'Ch 58 S3, S15',i:['Reverses opioid respiratory depression','Short acting: sedation can return','Can bring on acute opioid withdrawal']},
  {n:'Flumazenil',h:'"FLU-MAZE-out of benzos": benzo antidote only.',s:'Ch 58 S2–10 · Ch 54 S14',i:['Reverses benzodiazepine overdose','Does not reverse alcohol or opioids','Can cause seizures in long-term benzo users']},
  {n:'Chlordiazepoxide',h:'"CHLOR-DTs": benzo for alcohol WITHDRAWAL, never with alcohol or opioids.',s:'Ch 58 S11',i:['Treats alcohol withdrawal tremor and agitation','Prevents delirium tremens','Boxed: with opioids, respiratory depression']},
  {n:'Disulfiram',h:'"DIS-SULF-ALDEHYDE": blocks aldehyde dehydrogenase, so acetaldehyde builds up.',s:'Ch 58 S12',i:['Inhibits aldehyde dehydrogenase','Not within 12 hours of alcohol','Reaction possible up to 2 weeks after stopping','Hidden alcohol: mouthwash, cough syrup','Does NOT reduce cravings']},
  {n:'Methadone',h:'"METH-A-DONE daily at the clinic": full agonist, QT risk.',s:'Ch 58 S13',i:['Full opioid agonist','Single daily dose at a clinic','QT prolongation, torsades','Blocks euphoria and reduces cravings']},
  {n:'Buprenorphine (± naloxone)',h:'"BUPE under the tongue": partial agonist; the combo can trigger withdrawal.',s:'Ch 58 S14',i:['Opioid agonist-antagonist','Sublingual: dissolve, do not swallow','Fatal with other CNS depressants','Combo with naloxone can precipitate withdrawal']},
  {n:'Naltrexone',h:'"NAL-TREX = no high, sore liver": pure antagonist, checks LFTs.',s:'Ch 58 S14',i:['Pure opioid antagonist','Boxed: hepatocellular injury','Reduces alcohol cravings too']}],
 facts:[
  {q:'Tolerance means (Ch 58 S2–10)',a:'Needing more drug for the same effect',o:['Withdrawal when the drug stops','Craving the drug','Using it despite harm'],fx:'drill: tolerance definition'},
  {q:'Physical dependence means (Ch 58 S2–10)',a:'Withdrawal signs when the drug stops',o:['Needing more drug for the same effect','Selling the drug to others','A craving for satisfaction'],fx:'drill: physical dependence definition'},
  {q:'Acetaldehyde rises with disulfiram + alcohol to about (Ch 58 S12)',a:'5–10 times normal',o:['Twice normal','50 times normal','It does not rise'],fx:'drill: acetaldehyde multiple'},
  {q:'Standard add-on for opioid withdrawal autonomic signs (Std)',a:'Clonidine',o:['Flumazenil','Disulfiram','Haloperidol'],fx:'drill: clonidine for withdrawal'}]},

{id:'maoi',ch:'51',tp:'b34',ic:'🧀',title:'Phenelzine (MAOI): tyramine foods',src:'Ch 55 S14 (foods Std)',
 intro:'MAO normally breaks down tyramine. Phenelzine blocks MAO, so tyramine releases norepinephrine and BP spikes. Rule: aged, fermented, cured, tap = avoid. Fresh = fine.',
 groups:[
  {n:'Avoid: aged and fermented',h:'"AGED or FERMENTED = AVOID": time and bacteria build tyramine.',s:'Ch 55 S14 Std',i:['Aged cheddar, blue cheese, parmesan','Sauerkraut and kimchi','Soy sauce and miso','Yeast extract spreads (Marmite)']},
  {n:'Avoid: cured, smoked, tap',h:'"CURED, SMOKED, ON TAP = AVOID".',s:'Ch 55 S14 Std',i:['Salami and pepperoni','Smoked or pickled fish','Tap (draft) beer','Red wine (Chianti)','Fava (broad) bean pods']},
  {n:'Generally OK: fresh',h:'"FRESH is fine": tyramine has not had time to form.',s:'Std',i:['Fresh cottage cheese or cream cheese','Freshly cooked chicken','Fresh fruit like apples','Plain bread and rice']},
  {n:'Hypertensive crisis signs',h:'"Back-of-head HEADACHE + sky-high BP = crisis."',s:'Ch 55 S14 Std',i:['Severe occipital headache','Stiff neck','Palpitations, chest pain','Very high blood pressure']}],
 facts:[
  {q:'Keep the tyramine diet after stopping phenelzine for about',a:'2 weeks',o:['24 hours','3 days','6 months'],fx:'drill: post-MAOI diet duration'},
  {q:'Phenelzine is which line of therapy (Ch 55 S14)',a:'Third line (irreversible MAOI)',o:['First line','Second line, reversible','Only for children'],fx:'drill: MAOI line of therapy'},
  {q:'Common phenelzine effect that is NOT a crisis (Ch 55 S14)',a:'Orthostatic hypotension',o:['BP 210/120 with headache','Stiff neck with palpitations','Chest pain after cheese'],fx:'drill: MAOI orthostasis'},
  {q:'Phenelzine plus elective surgery (master guide)',a:'Avoid elective surgery while taking it',o:['No restriction','Double the dose before surgery','Stop it the morning of surgery'],fx:'drill: MAOI and surgery'}]},

{id:'antidep',ch:'51',tp:'b33',ic:'💊',title:'Mood drugs: mechanism + signature risk',src:'Ch 55 S8–16',
 intro:'Name the class from the mechanism, then attach the one risk each class is known for.',
 groups:[
  {n:'SSRI · fluoxetine',h:'"FLU-MORNING": serotonin only; take in the morning; 2–4 weeks to work.',s:'Ch 55 S12',i:['Blocks serotonin reuptake only','Take in the morning (insomnia)','Boxed: suicidality in youth','Hypoglycemia in diabetes']},
  {n:'SNRI · venlafaxine',h:'"VENLA-TWO": serotonin AND norepinephrine, so watch BP.',s:'Ch 55 S13',i:['Blocks serotonin and norepinephrine reuptake','Raises blood pressure','Sweating and anorexia']},
  {n:'MAOI · phenelzine',h:'"Stops the cleanup enzyme": all monoamines rise.',s:'Ch 55 S14',i:['Inhibits monoamine oxidase (irreversible)','Tyramine causes hypertensive crisis','14 days apart from SSRIs and SNRIs']},
  {n:'Atypical · bupropion',h:'"BUPRO-SEIZE": dopamine + NE; seizures; smoking cessation.',s:'Ch 55 S15',i:['Lowers the seizure threshold','Used for smoking cessation','Agitation and restlessness at first']},
  {n:'Mood stabilizer · lithium',h:'"LITHIUM acts like salt": fluid or sodium loss pushes the level up; keep it below 1.5.',s:'Ch 55 S16',i:['Keep level below 1.5 mEq/L','Metallic taste and fine tremor','Check thyroid function','Polyuria and polydipsia']},
  {n:'TCA · imipramine',h:'"TCA = Toxic Cardiac Arrest" in overdose.',s:'Ch 55 S11, S18',i:['Most toxic antidepressant in overdose','Anticholinergic effects']}],
 facts:[
  {q:'Antidepressant onset (Ch 55 S8)',a:'2–4 weeks',o:['24–48 hours','1 week exactly','3 months'],fx:'drill: antidepressant onset'},
  {q:'Antidepressant taper period (Ch 55 S19)',a:'6–8 weeks',o:['2–3 days','1 week','Not needed'],fx:'drill: antidepressant taper'},
  {q:'Lithium level once stable is checked (Ch 55 S16)',a:'Every 3 months',o:['Daily','Weekly for life','Only if toxic signs'],fx:'drill: lithium check interval'},
  {q:'Lithium therapeutic range',a:'0.6–1.2 mEq/L',o:['10–20 mcg/mL','50–100 mcg/mL','1.5–2.5 mEq/L'],fx:'drill: lithium range'}]},

{id:'head',ch:'50',tp:'b3',ic:'🤕',title:'Headache drugs: who cannot take them',src:'Ch 52 S2–11',
 intro:'Sumatriptan squeezes vessels. Naproxen thins blood and hurts kidneys and the stomach. Ask: whose vessels, blood, kidneys or stomach cannot handle that?',
 groups:[
  {n:'Sumatriptan: do NOT give',h:'"TRIP-STOP": bad vessels, bad liver, recent ergot or MAOI.',s:'Ch 52 S10–11',i:['Coronary artery disease','Severe hepatic impairment','Ergotamine within 24 hours','MAOI within 14 days','Uncontrolled hypertension (Std)']},
  {n:'Naproxen: risk factors',h:'"NAP-BLEED": anticoagulants, old age, ulcers, kidneys.',s:'Ch 52 S6',i:['Taking warfarin or another anticoagulant','Renal disease','History of GI ulcer','Aspirin or NSAID allergy','Boxed: MI and stroke']},
  {n:'Cluster headache',h:'"CLUSTER = CLOCK": same time daily for weeks, one eye, paces.',s:'Ch 52 S2, S5',i:['Severe one-sided pain behind the eye','Same time each day for weeks','Restless pacing during attacks','Aborted by 100% oxygen']},
  {n:'Tension-type headache',h:'"TENSION = most common, mild, band."',s:'Ch 52 S2',i:['Most common headache type','Mild and intermittent','Triggered by stress, poor posture']}],
 facts:[
  {q:'Why 100% oxygen works (Ch 52 S3)',a:'Cerebral vasoconstriction',o:['Raises serotonin','Blocks prostaglandins','Sedates the brainstem'],fx:'drill: oxygen mechanism'},
  {q:'Oxygen flow for cluster (Ch 52 S5)',a:'12–15 L/min by non-rebreather',o:['2 L/min by cannula','6 L/min by simple mask','40% Venturi mask'],fx:'drill: oxygen flow'},
  {q:'Sumatriptan receptor (Ch 52 S10)',a:'5-HT1 serotonin',o:['Dopamine D2','Beta-1 adrenergic','GABA-A'],fx:'drill: triptan receptor'},
  {q:'Backup if oxygen fails in cluster (Ch 52 S5)',a:'Sumatriptan 6 mg subcutaneously',o:['Naproxen 500 mg PO','Propranolol 40 mg PO','Haloperidol IM'],fx:'drill: cluster backup'}]},

{id:'ear',ch:'21',tp:'b13',ic:'👂',title:'Ear infections + their drugs',src:'Ch 60 S2–11',
 intro:'Externa (canal, outside the eardrum) = drops. Media (behind the eardrum) = oral amoxicillin. Then learn each drug\'s red flag.',
 groups:[
  {n:'Otitis externa',h:'"EXTERNA = EXTERNAL drops": swimmer\'s ear, pinna tug hurts.',s:'Ch 60 S4–5, S10',i:['Topical otic drops first','Swimmer\'s ear','Pain when the pinna is pulled','Necrotizing: IV then oral ciprofloxacin']},
  {n:'Otitis media',h:'"MEDIA = MOUTH (oral)": middle ear behind the drum.',s:'Ch 60 S3, S11',i:['Oral amoxicillin is drug of choice','Cephalosporin if penicillin-allergic','Bulging tympanic membrane']},
  {n:'Neomycin–polymyxin B–hydrocortisone',h:'"2 kill + 1 calm": two antibiotics plus a steroid.',s:'Ch 60 S5–6',i:['Two antibiotics plus a steroid','Treats Pseudomonas and Staph aureus','Contraindicated in fungal ear infection','Burning on instillation is expected']},
  {n:'Ciprofloxacin',h:'"CIPRO-SNAP": tendons, nerves, myasthenia, sun.',s:'Ch 60 S8',i:['Boxed: tendon rupture','Worsens myasthenia gravis','Photosensitivity','Peripheral neuropathy']},
  {n:'Amoxicillin',h:'"AMOX-ALLERGY": the classic hypersensitivity drug.',s:'Ch 60 S9',i:['Check for penicillin allergy','Rash, glossitis, stomatitis','Superinfection (thrush)','Inhibits cell wall synthesis']}],
 facts:[
  {q:'Systemic therapy for otitis externa is used when (Ch 60 S10)',a:'Infection is deep, involves the pinna, or immunocompromised',o:['Always, for every case','Never','Only if pain lasts 1 day'],fx:'drill: externa systemic indications'},
  {q:'First action for tendon pain on ciprofloxacin (Ch 60 S8)',a:'Stop, rest the limb, call the provider',o:['Exercise it gently','Take the next dose with milk','Apply heat and keep taking it'],fx:'drill: cipro tendon action'},
  {q:'Amoxicillin anaphylaxis first drug (Std)',a:'Epinephrine',o:['Diphenhydramine PO','Acetaminophen','Hydrocortisone cream'],fx:'drill: anaphylaxis drug'},
  {q:'Ear-drop combination steroid is there to (Ch 60 S5)',a:'Reduce inflammation',o:['Kill fungi','Numb the canal','Dry the canal'],fx:'drill: otic steroid role'}]},

{id:'skin',ch:'21',tp:'b9',ic:'🧴',title:'Skin drugs: how to take + what to watch',src:'Ch 61 S6, S13–17',
 intro:'Four skin drugs, four rules. Sort each teaching point to its drug.',
 groups:[
  {n:'Isotretinoin',h:'"ISO = I Shouldn\'t get pregnant, Or sad": 2 birth controls, watch mood.',s:'Ch 61 S17',i:['Two forms of birth control','Watch for depression and suicidal ideation','No vitamin A supplements','No blood donation','Dry lips, eyes and skin']},
  {n:'Doxycycline',h:'"DOXY = DRINK + UPRIGHT + SHADE".',s:'Ch 61 S14',i:['Full glass of water; stay upright 30 min','Separate from dairy, antacids, iron','Photosensitivity','Avoid in pregnancy and under age 8']},
  {n:'Acyclovir',h:'"ACYCLO-VIRUS, not a CURE": start at the tingle.',s:'Ch 61 S6, S15',i:['Shortens HSV outbreaks; does not cure','Start at the first tingling','Wear gloves to apply ointment']},
  {n:'Topical hydrocortisone',h:'"Lowest, shortest, thinnest": lowest potency, short course, thin layer.',s:'Ch 61 S13',i:['Thin layer on affected skin only','Usually 4 weeks or less','No occlusive dressing unless prescribed','Long use: Cushing syndrome']}],
 facts:[
  {q:'Stay upright after doxycycline (Ch 61 S14)',a:'At least 30 minutes',o:['5 minutes','Not needed','4 hours'],fx:'drill: doxy upright time'},
  {q:'Separate doxycycline from dairy or antacids by about',a:'2 hours',o:['10 minutes','12 hours','No separation'],fx:'drill: doxy separation interval'},
  {q:'Can doxycycline be taken with food? (Ch 61 S14)',a:'Yes, non-dairy food eases GI upset',o:['No, only on an empty stomach','Only with milk','Only at bedtime lying down'],fx:'drill: doxy with food'},
  {q:'Isotretinoin is which kind of drug (Ch 61 S17)',a:'A vitamin A derivative (retinoid)',o:['A tetracycline','A corticosteroid','An antiviral'],fx:'drill: isotretinoin class'}]},

{id:'stim',ch:'51',tp:'b27',ic:'🚀',title:'ADHD drugs: monitoring + diversion',src:'Ch 57 S7–11 · Ch 58 S4',
 intro:'Stimulants speed the heart and shrink the appetite. They are Schedule II, so they get diverted. Non-stimulants have their own boxed risks.',
 groups:[
  {n:'Dextroamphetamine',h:'"DEXTRO-ECG": ECG and BP before starting; dysrhythmias.',s:'Ch 57 S8–9',i:['ECG and BP before starting','Cardiac dysrhythmias','Boxed: misuse → sudden cardiac death','Contraindicated with history of illicit drug use']},
  {n:'Methylphenidate: monitor',h:'"METHYL-MEASURE": heart, height, blood counts, sleep.',s:'Ch 57 S10',i:['Height and weight in children','CBC: leukopenia, anemia','Priapism is an emergency','Exfoliative dermatitis, alopecia']},
  {n:'Diversion: signs + prevention',h:'"LOCK, COUNT, NEVER SHARE."',s:'Ch 57 S10 · Ch 58 S4',i:['Refills run out early','Reported lost pills','Keep in a locked place','Count tablets','No refills on Schedule II prescriptions']},
  {n:'Non-stimulants',h:'"ATOMOX = mood watch; GUANFA = low BP."',s:'Ch 57 S11',i:['Atomoxetine: boxed suicidal ideation in youth','Atomoxetine: not a controlled substance','Guanfacine: bradycardia and hypotension']}],
 facts:[
  {q:'Stimulant dose timing (Std)',a:'Early in the day',o:['At bedtime','Midnight','Only on weekends'],fx:'drill: stimulant timing'},
  {q:'Methylphenidate mechanism (Ch 57 S10)',a:'Blocks reuptake of NE and dopamine',o:['Blocks dopamine receptors','Inhibits MAO','Enhances GABA'],fx:'drill: methylphenidate MOA'},
  {q:'ADHD symptoms must occur in (Ch 57 S3)',a:'2 or more settings',o:['School only','Home only','Sleep only'],fx:'drill: ADHD settings'},
  {q:'Controlled schedule of both stimulants (Ch 57 S8, S10)',a:'Schedule II',o:['Schedule IV','Not controlled','Schedule V'],fx:'drill: stimulant schedule'}]},

{id:'sleep',ch:'51',tp:'b37',ic:'🌙',title:'Sleep + anxiety drugs: which one is which',src:'Ch 54 S13–21',
 intro:'Short-term vs long-term, controlled vs not. One hook per drug.',
 groups:[
  {n:'Zolpidem',h:'"ZOL-SHORT": short-term only; rebound insomnia 1–2 nights.',s:'Ch 54 S20',i:['Approved for short-term use only','Rebound insomnia for 1–2 nights','Withdrawal if stopped after a week or more','Complex sleep behaviors: stop and report']},
  {n:'Eszopiclone',h:'"ES-LONG": the long-term option; skip the high-fat meal.',s:'Ch 54 S18',i:['Approved for long-term use','Not with a high-fat meal']},
  {n:'Ramelteon',h:'"RAM-MELATONIN": not controlled.',s:'Ch 54 S19',i:['Melatonin receptor agonist','Not a controlled substance','May lower testosterone']},
  {n:'Suvorexant',h:'"SUV-OREXIN blocker": no narcolepsy.',s:'Ch 54 S21',i:['Orexin receptor blocker','Contraindicated in narcolepsy']},
  {n:'Diazepam (benzodiazepine)',h:'"BENZO + BOOZE = BREATHING STOPS"; taper.',s:'Ch 54 S14–16',i:['Contraindicated in acute alcohol intoxication','Antidote: flumazenil','Taper; never stop abruptly','Baseline liver enzymes']}],
 facts:[
  {q:'First-line drugs for chronic anxiety (Ch 54 S13)',a:'SSRIs and other antidepressants',o:['Benzodiazepines','Zolpidem','Barbiturates'],fx:'drill: chronic anxiety first line'},
  {q:'Zaleplon use limit (Ch 54 S19)',a:'7–10 days',o:['6 months','Unlimited','1 dose only'],fx:'drill: zaleplon limit'},
  {q:'Needing more zolpidem for the same sleep means',a:'Tolerance',o:['Rebound insomnia','Addiction cure','Expected first-night effect'],fx:'drill: zolpidem tolerance'},
  {q:'Screen zolpidem users for (master guide)',a:'Depression (overdose risk)',o:['Hearing loss','Hyperglycemia','Tooth decay'],fx:'drill: zolpidem depression screen'}]}
];

const DRX=(()=>{
  const PAL=['#2563EB','#DB2777','#059669','#D97706','#7C3AED','#DC2626','#0891B2','#65A30D'];
  let cur=null,mode='learn',st=null;
  const get=()=>store.get('drills',{});
  const rec=id=>Object.assign({learn:false,rb:0,rn:0,cb:0,cn:0},get()[id]||{});
  const save=(id,o)=>{const a=get();a[id]=Object.assign(rec(id),o,{last:Date.now()});store.set('drills',a)};
  const mastery=id=>{const r=rec(id);return Math.round((r.learn?20:0)+.3*r.rb+.5*r.cb)};
  const D=id=>DRILLS.find(d=>d.id===id);
  const col=(d,gi)=>PAL[gi%PAL.length];
  const allItems=d=>d.groups.flatMap((g,gi)=>g.i.map(t=>({t,gi})));
  const bar=(p,c)=>`<span class=dr-bar><i style="width:${Math.max(0,Math.min(100,p))}%;${c?`background:${c}`:''}"></i></span>`;
  const aw=ok=>{if(typeof Gx!=='undefined')Gx.award(ok?1:0,1,null)};

  /* ---------- LIST ---------- */
  function list(){const ds=DRILLS.filter(d=>filter==='all'||filter===d.ch);
    const ids=ds.map(d=>d.id);const avg=ids.length?Math.round(ids.reduce((s,i)=>s+mastery(i),0)/ids.length):0;
    return `<div class=sec-h><h2>Targeted drills</h2><p>Learn → Recall → Challenge. Short rounds, instant feedback.</p></div>
    <div class="card dr-sum"><div><b>${avg}%</b><small>overall mastery · ${ids.filter(i=>mastery(i)>=80).length} of ${ids.length} mastered</small></div>${bar(avg)}</div>
    <div class=dr-grid>${ds.map(d=>{const r=rec(d.id),m=mastery(d.id);return `<button class="dr-card ch${d.ch}" onclick="location.hash='drill-${d.id}'">
      <span class=dr-top><span class="pill ${CH[d.ch].cls}">${esc(CH[d.ch].tag)}</span><span class=dr-ic>${d.ic}</span></span>
      <b>${esc(d.title)}</b><small>${d.groups.length} groups · ${allItems(d).length} items · ${d.facts.length} key numbers</small>
      <span class=dr-steps><i class="${r.learn?'on':''}">Learn${r.learn?' ✓':''}</i><i class="${r.rn?'on':''}">Recall ${r.rn?r.rb+'%':'–'}</i><i class="${r.cn?'on':''}">Challenge ${r.cn?r.cb+'%':'–'}</i></span>
      <span class=dr-mrow>${bar(m,`var(--c${d.ch})`)}<em>${m}%</em></span></button>`}).join('')}</div>
    ${ds.length?'':'<p style="color:var(--muted)">No drills for this chapter.</p>'}`}

  /* ---------- DRILL SHELL ---------- */
  function view(id){const d=D(id);if(!d)return list();if(cur!==id){cur=id;mode='learn';st=null}
    const m=mastery(id);
    return `<div class=dr-head style="--dc:var(--c${d.ch})"><button class="btn" onclick="location.hash='drills'">← Drills</button>
      <div class=dr-ht><span class="pill ${CH[d.ch].cls}">${CH[d.ch].name} · ${esc(d.src)}</span><h1>${d.ic} ${esc(d.title)}</h1></div>
      <div class=dr-hm><small>Mastery</small>${bar(m,`var(--c${d.ch})`)}<b id=drm>${m}%</b></div></div>
      <div class=dr-tabs role=tablist>${[['learn','1','Learn'],['recall','2','Recall'],['chal','3','Challenge']].map(([k,n,l])=>`<button role=tab aria-selected=${mode===k} data-m="${k}" onclick="DRX.go('${k}')"><i>${n}</i>${l}</button>`).join('')}</div>
      <div id=drbody></div>`}
  function after(id){if(!D(id))return;paint()}
  function go(m){mode=m;st=null;document.querySelectorAll('.dr-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));paint();const mb=$('#main');if(mb&&innerWidth<760)mb.scrollTop=0}
  function paint(){const b=$('#drbody');if(!b)return;const d=D(cur);b.innerHTML=mode==='learn'?learn(d):mode==='recall'?recallHTML(d):chalHTML(d);
    const m=mastery(cur);const e=$('#drm');if(e){e.textContent=m+'%';e.previousElementSibling.firstElementChild.style.width=m+'%'}
    if(mode==='chal'&&st&&st.run)tick()}

  /* ---------- LEARN ---------- */
  let blur=false;
  function learn(d){const n=allItems(d).length+d.facts.length;
    return `<div class="dr-intro">${esc(d.intro)}</div>
    <div class=dr-lbar><label class=dr-sw><input type=checkbox ${blur?'checked':''} onchange="DRX.blur(this.checked)"><span></span>Self-test blur</label>
      <span class=dr-rv id=drrv>${blur?`Tap a blurred line to reveal · <b>0</b>/${n}`:'Turn on blur to quiz yourself, then tap to reveal.'}</span>
      ${blur?`<button class=btn onclick="DRX.revealAll()">Reveal all</button>`:''}</div>
    <div class=dr-groups>${d.groups.map((g,gi)=>`<section class=dr-g style="--gc:${col(d,gi)}"><header><b>${esc(g.n)}</b><small>${esc(g.s)}</small></header>
      <p class=dr-hook><i>💡</i>${esc(g.h)}</p><ul>${g.i.map(t=>`<li class="${blur?'bl':''}" onclick="DRX.rv(this)">${esc(t)}</li>`).join('')}</ul></section>`).join('')}</div>
    <section class="dr-g dr-facts" style="--gc:#475569"><header><b>Key numbers & one-liners</b></header><ul>${d.facts.map(f=>`<li class="${blur?'bl':''}" onclick="DRX.rv(this)"><span>${esc(f.q)}</span><b>${esc(f.a)}</b></li>`).join('')}</ul></section>
    <div class=dr-next><button class="btn primary big" onclick="DRX.learned()">I've got it → Recall rounds</button></div>`}
  function setBlur(v){blur=v;paint()}
  function rv(li){if(!li.classList.contains('bl'))return;li.classList.remove('bl');li.classList.add('shown');cnt()}
  function revealAll(){document.querySelectorAll('#drbody li.bl').forEach(li=>{li.classList.remove('bl');li.classList.add('shown')});cnt()}
  function cnt(){const e=$('#drrv');if(!e)return;const n=document.querySelectorAll('#drbody .dr-g li').length,s=document.querySelectorAll('#drbody li.shown').length;
    e.innerHTML=`Revealed <b>${s}</b>/${n}`;if(s===n){save(cur,{learn:true});e.innerHTML+=' · ✓ learn step done'}}
  function learned(){save(cur,{learn:true});go('recall')}

  /* ---------- RECALL ---------- */
  function mkWhich(d,it){const opts=shuffle([it.gi,...shuffle(d.groups.map((g,i)=>i).filter(i=>i!==it.gi)).slice(0,3)]);return {k:'which',it,opts}}
  function mkFill(d,gi){const g=d.groups[gi];const mine=shuffle(g.i).slice(0,Math.min(4,g.i.length));const others=shuffle(allItems(d).filter(x=>x.gi!==gi)).slice(0,Math.max(3,7-mine.length));
    return {k:'fill',gi,chips:shuffle([...mine.map(t=>({t,ok:1})),...others.map(x=>({t:x.t,ok:0}))]),need:mine.length,got:0,bad:0,picked:{}}}
  function newRound(d){const its=shuffle(allItems(d));const gis=shuffle(d.groups.map((g,i)=>i));const steps=[];
    for(let k=0;k<6;k++)steps.push(k%3===2?mkFill(d,gis[(k/3|0)%gis.length]):mkWhich(d,its[k]));
    return {steps,i:0,res:[],done:false,ans:null}}
  function recallHTML(d){if(!st)st=newRound(d);const r=rec(d.id);
    if(st.done){const p=Math.round(100*st.res.reduce((a,b)=>a+b,0)/st.res.length);return `<div class="card dr-end"><div class=dr-big>${p}%</div>
      <p>${p>=85?'Solid recall. Move to the timed challenge.':p>=60?'Getting there. One more round locks it in.':'Re-read the groups in Learn, then try again.'}</p>
      <div class=dr-dots>${st.res.map(v=>`<i class="${v>=1?'ok':v>0?'part':'no'}"></i>`).join('')}</div><small>Best recall ${r.rb}% · rounds played ${r.rn}</small>
      <div class=dr-btns><button class="btn" onclick="DRX.go('learn')">Back to Learn</button><button class="btn" onclick="DRX.go('recall')">Another round</button><button class="btn primary" onclick="DRX.go('chal')">Challenge →</button></div></div>`}
    const s=st.steps[st.i];
    const top=`<div class=dr-prog><span>Round · ${st.i+1} of ${st.steps.length}</span><div class=dr-dots>${st.steps.map((x,k)=>`<i class="${k<st.res.length?(st.res[k]>=1?'ok':st.res[k]>0?'part':'no'):k===st.i?'cur':''}"></i>`).join('')}</div></div>`;
    if(s.k==='which'){const a=st.ans;return top+`<div class="card dr-q"><small class=dr-qk>Which group?</small><div class=dr-item>${esc(s.it.t)}</div>
      <div class=dr-opts>${s.opts.map(gi=>{let c='';if(a!=null){if(gi===s.it.gi)c='ok';else if(gi===a)c='no'}return `<button class="dr-opt ${c}" style="--gc:${col(d,gi)}" ${a!=null?'disabled':''} onclick="DRX.pick(${gi})">${esc(d.groups[gi].n)}</button>`}).join('')}</div>
      ${a!=null?fb(a===s.it.gi,a===s.it.gi?'Correct.':`It belongs to <b>${esc(d.groups[s.it.gi].n)}</b>.`,d.groups[s.it.gi])+nextBtn():''}</div>`}
    const g=d.groups[s.gi];const fin=s.got>=s.need;
    return top+`<div class="card dr-q"><small class=dr-qk>Fill the group · tap every item that belongs</small><div class=dr-item style="--gc:${col(d,s.gi)}"><span class=dr-gtag>${esc(g.n)}</span> <small>${s.got}/${s.need} found${s.bad?` · ${s.bad} wrong tap${s.bad>1?'s':''}`:''}</small></div>
      <div class=dr-chips>${s.chips.map((c,k)=>{const p=s.picked[k];return `<button class="dr-chip ${p?(c.ok?'ok':'no'):''} ${fin&&c.ok&&!p?'miss':''}" ${p||fin?'disabled':''} onclick="DRX.chip(${k})">${esc(c.t)}</button>`}).join('')}</div>
      ${fin?fb(!s.bad,s.bad?`All found, with ${s.bad} wrong tap${s.bad>1?'s':''}.`:'Perfect: every item found, no wrong taps.',g)+nextBtn():''}</div>`}
  const fb=(ok,msg,g)=>`<div class="dr-fb ${ok?'ok':'no'}"><b>${ok?'✓':'✗'}</b><span>${msg}<br><small>💡 ${esc(g.h)} · ${esc(g.s)}</small></span></div>`;
  const nextBtn=()=>`<div class=dr-btns><button class="btn primary" id=drnext onclick="DRX.next()">Next →</button></div>`;
  function pick(gi){const s=st.steps[st.i];if(st.ans!=null)return;st.ans=gi;const ok=gi===s.it.gi;st.res.push(ok?1:0);aw(ok);paint();focusNext()}
  function chip(k){const s=st.steps[st.i];if(s.picked[k]||s.got>=s.need)return;s.picked[k]=1;const ok=s.chips[k].ok;if(ok)s.got++;else s.bad++;
    if(s.got>=s.need){const v=s.need/(s.need+s.bad);st.res.push(v);aw(!s.bad)}paint();if(s.got>=s.need)focusNext()}
  function focusNext(){const n=$('#drnext');if(n)n.focus({preventScroll:true})}
  function next(){st.i++;st.ans=null;if(st.i>=st.steps.length){st.done=true;const p=Math.round(100*st.res.reduce((a,b)=>a+b,0)/st.res.length);const r=rec(cur);save(cur,{rb:Math.max(r.rb,p),rn:r.rn+1})}paint()}

  /* ---------- CHALLENGE ---------- */
  const CT=90,CN=12;let timer=null;
  function mkOdd(d){const gs=d.groups.map((g,i)=>i).filter(i=>d.groups[i].i.length>=3);const gi=shuffle(gs)[0];const three=shuffle(d.groups[gi].i).slice(0,3);
    const o=shuffle(allItems(d).filter(x=>x.gi!==gi))[0];return {k:'odd',gi,oi:o.gi,opts:shuffle([...three.map(t=>({t,ok:0})),{t:o.t,ok:1}])}}
  function mkFact(f){return {k:'fact',f,opts:shuffle([{t:f.a,ok:1},...f.o.slice(0,3).map(t=>({t,ok:0}))])}}
  function newChal(d){const its=shuffle(allItems(d));const fs=shuffle(d.facts);const q=[];let a=0,b=0;
    for(let k=0;k<CN;k++){const t=k%3;if(t===1&&b<fs.length)q.push(mkFact(fs[b++]));else if(t===2)q.push(mkOdd(d));else{const w=mkWhich(d,its[a++%its.length]);q.push({k:'which',it:w.it,opts:w.opts.map(gi=>({t:d.groups[gi].n,ok:gi===w.it.gi?1:0,gi}))})}}
    return {q:shuffle(q),i:0,ok:0,left:CT,run:false,done:false,miss:[],ans:null}}
  function chalHTML(d){const r=rec(d.id);if(!st)st=newChal(d);
    if(!st.run&&!st.done)return `<div class="card dr-end"><div class=dr-big>⏱ ${CT}s</div><p>${CN} mixed items: which group, odd one out, key numbers. Instant feedback. Best: ${r.cn?r.cb+'%':'none yet'}.</p>
      <div class=dr-btns><button class="btn primary big" id=drstart onclick="DRX.start()">Start challenge</button></div></div>`;
    if(st.done){const p=Math.round(100*st.ok/CN);return `<div class="card dr-end"><div class=dr-big>${st.ok}/${CN}</div><p>${p}% · ${st.left}s left${p>=r.cb&&p>0?' · new best or tied':''} · best ${r.cb}%</p>
      ${st.miss.length?`<div class=dr-miss><b>Review your misses</b>${st.miss.map(m=>`<div><span>${m[0]}</span><em>→ ${m[1]}</em></div>`).join('')}</div>`:'<p class=dr-ok>No misses.</p>'}
      <div class=dr-btns><button class="btn" onclick="DRX.go('learn')">Learn</button><button class="btn" onclick="DRX.go('recall')">Recall round</button><button class="btn primary" onclick="DRX.go('chal')">Try again</button></div></div>`}
    const s=st.q[st.i];const a=st.ans;
    const head=`<div class=dr-timer><span>⏱ <b id=drt>${st.left}</b>s</span><span class=dr-tbar><i id=drtb style="width:${100*st.left/CT}%"></i></span><span>${st.i+1}/${CN} · ✓ ${st.ok}</span></div>`;
    const prompt=s.k==='which'?`<small class=dr-qk>Which group?</small><div class=dr-item>${esc(s.it.t)}</div>`:s.k==='odd'?`<small class=dr-qk>Odd one out · which does NOT belong with the others?</small>`:`<small class=dr-qk>Key number</small><div class=dr-item>${esc(s.f.q)}</div>`;
    return head+`<div class="card dr-q">${prompt}<div class="dr-opts ${s.k==='which'?'':'col'}">${s.opts.map((o,k)=>{let c='';if(a!=null){if(o.ok)c='ok';else if(k===a)c='no'}
      return `<button class="dr-opt ${c}" ${s.k==='which'?`style="--gc:${col(d,o.gi)}"`:''} ${a!=null?'disabled':''} onclick="DRX.cpick(${k})">${esc(o.t)}</button>`}).join('')}</div>
      ${a!=null&&s.k==='odd'?`<div class="dr-fb ${s.opts[a].ok?'ok':'no'}"><b>${s.opts[a].ok?'✓':'✗'}</b><span>Odd one: ${esc(s.opts.find(o=>o.ok).t)} (${esc(d.groups[s.oi].n)}); others = ${esc(d.groups[s.gi].n)}</span></div>`:''}</div>`}
  function start(){st.run=true;paint();clearInterval(timer);timer=setInterval(()=>{if(!st||!st.run||!$('#drt')){clearInterval(timer);return}st.left--;if(st.left<=0){st.left=0;end()}else{$('#drt').textContent=st.left;$('#drtb').style.width=(100*st.left/CT)+'%'}},1000)}
  function tick(){}
  function cpick(k){if(st.ans!=null||!st.run)return;const d=D(cur);const s=st.q[st.i];st.ans=k;const ok=!!s.opts[k].ok;if(ok)st.ok++;else{
      const right=s.opts.find(o=>o.ok).t;st.miss.push(s.k==='which'?[esc(s.it.t),esc(right)]:s.k==='odd'?[`Odd one out (others = ${esc(d.groups[s.gi].n)})`,esc(right)]:[esc(s.f.q),esc(right)])}
    aw(ok);paint();setTimeout(()=>{if(!st||!st.run)return;st.i++;st.ans=null;if(st.i>=CN)end();else paint()},ok?550:1300)}
  function end(){clearInterval(timer);st.run=false;st.done=true;for(let k=st.i+(st.ans!=null?1:0);k<CN;k++){const s=st.q[k];if(!s)continue;st.miss.push([s.k==='which'?esc(s.it.t):s.k==='fact'?esc(s.f.q):'Odd one out (time ran out)',esc(s.opts.find(o=>o.ok).t)])}
    const p=Math.round(100*st.ok/CN);const r=rec(cur);save(cur,{cb:Math.max(r.cb,p),cn:r.cn+1});paint()}
  window.addEventListener('hashchange',()=>{clearInterval(timer);if(st)st.run=false});
  return {list,view,after,go,blur:setBlur,rv,revealAll,learned,pick,chip,next,start,cpick,mastery,rec,D,get _st(){return st}}
})();


VIEWS.drills=()=>DRX.list();
VIEWS.drill=id=>DRX.view(id);
VIEWS.drill.after=id=>DRX.after(id);
