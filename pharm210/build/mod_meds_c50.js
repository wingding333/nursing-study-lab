/* Medication drills — slot '50' = Neuro: Ch 52 headache + Ch 53 seizure & skeletal muscle. Slide refs = Ch 52 / Ch 53 decks.
   Std = standard nursing knowledge (not on slides). Pool angle: bedside administration, hold/give decisions, order checks. */
MEDS.push(
/* ===================== HEADACHE ANALGESICS: NAPROXEN ===================== */
{id:'nsaid',ch:'50',name:'Headache analgesics (NSAIDs)',drugs:'Naproxen / naproxen sodium (prototype) · acetaminophen–aspirin–caffeine combo · ibuprofen',src:'Ch 52 S2–3, S6–7',
card:{act:'<b>Class:</b> nonsteroidal anti-inflammatory drug. <b>MOA</b> <b class=std>Std</b>: blocks COX enzymes → fewer prostaglandins → less pain and inflammation. <b>Use:</b> pain of acute migraine and tension headache <span class=s>S6</span>; tension headache also gets acetaminophen, aspirin, NSAIDs plus rest and stress reduction <span class=s>S3</span>. Combo product: acetaminophen = analgesic, aspirin = blocks prostaglandins, caffeine = narrows blood vessels <span class=s>S7</span>.',
 nurse:['<b>Risk factors to screen (blueprint #4):</b> aspirin/NSAID allergy, pregnancy or lactation, renal disease (avoid) <span class=s>S6</span>','Use cautiously: asthma, CV disease, HTN, GI bleeding or peptic ulcer history <span class=s>S6</span>','<b>Black box:</b> increased CV events (MI, stroke) and GI bleeding <span class=s>S6</span>','<b>Interactions</b> <b class=std>Std</b>: anticoagulants/antiplatelets and SSRIs raise bleed risk; other NSAIDs or OTC combos duplicate doses','Headache triggers to ask about: stress (cluster, tension), menstruation (migraine) <span class=s>S2</span>; overuse headache if acute drugs used 10–15+ days/month for 3 months <span class=s>S2</span>'],
 hold:['Wheezing, hives, facial swelling after a dose → stop, call rapid response (bronchospasm/anaphylaxis = most severe) <span class=s>S6</span>','Black/tarry stool, coffee-ground emesis → hold, report (GI bleed) <span class=s>S6</span>','<b class=std>Std</b> Rising creatinine or low urine output → hold, report','Chest pain, one-sided weakness → emergency (CV black box) <span class=s>S6</span>'],
 ae:['Nausea, dyspepsia, GI upset (common) <span class=s>S6</span>','GI bleeding <span class=s>S6</span>','Bronchospasm, anaphylaxis (most severe) <span class=s>S6</span>','Combo: acetaminophen → liver injury; aspirin → tinnitus, occult blood loss; caffeine → insomnia, tremor, tachycardia <span class=s>S7</span>'],
 teach:['Take with food or milk <b class=std>Std</b>; take the combo product with meals <span class=s>S7</span>','Do not add other OTC pain relievers containing acetaminophen or aspirin <span class=s>S7</span>','Limit acute headache drugs to fewer than 10 days a month to avoid medication-overuse headache <span class=s>S2</span>','Avoid extra caffeine with the combo product <span class=s>S7</span>']},
basics:[
MD.mc('nsaid-b1','b4','Naproxen risk factor at bedside: aspirin allergy on MAR = do not give','Before giving naproxen 500 mg PO for a migraine, the nurse scans the allergy band of Ms. Okafor, 29. Which band entry stops the dose?',[
 ['Aspirin: wheezing and hives',1,'A known aspirin or NSAID allergy is a contraindication to naproxen (S6); cross-reactivity can cause bronchospasm.'],
 ['Codeine: nausea',0,'Nausea with codeine is an intolerance to an opioid; it does not affect naproxen.'],
 ['Latex: contact rash',0,'Latex allergy matters for gloves and equipment, not for an oral NSAID.'],
 ['Sulfa: itching',0,'Sulfa allergy does not cross-react with naproxen.']],
 'Scan the allergy list for the same class or a cross-reacting class.','Ch 52 S6'),
MD.mc('nsaid-b2','b4','Naproxen avoided in renal disease','Mr. Lindqvist, 61, asks for naproxen for a tension headache. Which item in his history makes naproxen a drug to avoid?',[
 ['Stage 3 chronic kidney disease',1,'Slide 6: avoid naproxen in clients with a history of renal disease; NSAIDs cut renal blood flow.'],
 ['Seasonal allergic rhinitis',0,'Allergic rhinitis is not a naproxen risk factor.'],
 ['Osteoarthritis of both knees',0,'Osteoarthritis is a common reason to take an NSAID, not a reason to avoid one.'],
 ['Hypothyroidism on levothyroxine',0,'Thyroid replacement does not interact with naproxen in a clinically important way.']],
 'Know which organ system each drug class stresses.','Ch 52 S6'),
MD.mc('nsaid-b3','b4','Naproxen black box = CV events + GI bleeding','A nurse reviews the boxed warning for naproxen sodium. Which pair of risks does it name?',[
 ['Cardiovascular events and GI bleeding',1,'Slide 6: the black box warns of increased CV events (MI, stroke) and GI bleeding.'],
 ['Hepatic failure and pancreatitis',0,'Those are the life-threatening effects of valproate (Ch 53 S22), not naproxen.'],
 ['Tendon rupture and neuropathy',0,'That boxed warning belongs to fluoroquinolones such as ciprofloxacin.'],
 ['Agranulocytosis and seizures',0,'Those boxed warnings belong to clozapine.']],
 'Pair each black box with its drug: a common near-miss source.','Ch 52 S6'),
MD.mc('nsaid-b4','b1','Tension headache: stress trigger + first-line OTC analgesic','Ms. Haddad, 38, describes a mild band-like headache on stressful workdays. Which plan fits this headache type?',[
 ['Rest, stress reduction, and acetaminophen or an NSAID',1,'Slide 3: tension headache is treated with rest, relaxation, stress reduction plus acetaminophen, aspirin or NSAIDs; stress is a trigger (S2).'],
 ['100% oxygen by non-rebreather mask',0,'High-flow oxygen is for cluster headache (S3).'],
 ['Daily estradiol starting 2 days before menses',0,'Estradiol is for menstrual migraine (S12).'],
 ['Ergotamine at the first sign of pain',0,'Ergot alkaloids are for migraine, cluster or vascular headache (S8).']],
 'Match the headache type to its first-line treatment.','Ch 52 S2–3'),
MD.mc('nsaid-b5','b4','Naproxen caution in asthma (bronchospasm risk)','Mr. Delacroix, 22, has asthma and requests naproxen. What is the nurse\'s best action?',[
 ['Check with the provider about using naproxen cautiously',1,'Slide 6: use naproxen cautiously in asthma; bronchospasm is one of its most severe effects.'],
 ['Give it with his rescue inhaler as a premedication',0,'Premedicating with albuterol is not a standard way to make an NSAID safe.'],
 ['Give it; asthma affects only opioid choices',0,'Asthma is a listed caution for NSAIDs, not just opioids.'],
 ['Refuse it permanently; asthma is an absolute contraindication',0,'The slide lists asthma as a caution, not an absolute contraindication; the provider decides.']],
 '"Use cautiously" means assess and clarify, not refuse or ignore.','Ch 52 S6')],
hard:[
MD.sata('nsaid-h1','b4','Naproxen risk factors on intake: allergy, pregnancy, lactation, renal dz, PUD, HTN, CV dz','A nurse is completing intake for clients who want naproxen for migraine pain. Which findings are risk factors the nurse reports before the first dose?',[
 ['Breastfeeding a 2-month-old',1,'Lactation is listed as a contraindication (S6).'],
 ['History of a bleeding duodenal ulcer',1,'GI bleeding and peptic ulcer history call for caution (S6); NSAIDs can cause GI bleeding.'],
 ['Blood pressure 168/98 mm Hg on 2 agents',1,'HTN is a listed caution (S6) and NSAIDs can raise BP.'],
 ['Prior MI with a coronary stent',1,'CV dysfunction is a caution and the black box warns of CV events (S6).'],
 ['Takes a daily multivitamin',0,'A multivitamin is not a naproxen risk factor.'],
 ['Migraine with visual aura',0,'Aura does not change NSAID risk; triptans, not NSAIDs, are limited by vascular disease.'],
 ['Age 30 with no chronic illness',0,'Age alone is not a risk factor on the slides.']],
 'Sort each history item by the organ the drug threatens: gut, kidney, heart, airway.','Ch 52 S6'),
MD.mx('nsaid-h2','b4','Acetaminophen–aspirin–caffeine: which component causes each effect','Ms. Yuen, 44, uses an acetaminophen–aspirin–caffeine tablet. For each finding, specify the component most likely responsible.',
 ['Acetaminophen','Aspirin','Caffeine'],[
 ['Ringing in both ears',1,'Tinnitus is an aspirin effect (S7).'],
 ['Insomnia and tremor',2,'Caffeine causes insomnia, restlessness and tremor (S7).'],
 ['Elevated liver enzymes',0,'Acetaminophen can cause hepatic impairment (S7).'],
 ['Positive stool test for occult blood',1,'Aspirin causes occult GI blood loss (S7).'],
 ['Heart rate 112/min',2,'Caffeine causes tachycardia (S7).']],
 'Know what each part of a combo product adds, including its harm.','Ch 52 S7','Finding'),
MD.mc('nsaid-h3','b4','Priority: naproxen client with tarry stool + dizziness (GI bleed)','Four clients took naproxen today. Which client does the nurse assess first?',[
 ['Mr. Abara, 67, with a black, tarry stool and dizziness on standing',1,'Tarry stool plus orthostatic dizziness suggests a GI bleed with volume loss, a black box risk (S6).'],
 ['Ms. Brandt, 41, with mild heartburn after the dose',0,'Dyspepsia is an expected, common effect (S6).'],
 ['Mr. Chao, 35, whose headache is 4/10 after 30 minutes',0,'Pain is improving; reassess later.'],
 ['Ms. Duval, 52, with nausea that eased after crackers',0,'Mild nausea that resolves with food is expected.']],
 'Expected GI upset versus signs of bleeding with hypovolemia.','Ch 52 S6'),
MD.cz('nsaid-h4','b4','Naproxen contraindicated pregnancy + lactation; caution with HTN','Complete the nurse\'s note for Ms. Ferreira, 27, who requests naproxen.',
 'Naproxen is contraindicated because the client is {0}. It would also need caution because she has {1}.',[
 [['26 weeks pregnant',1,'Pregnancy is a listed contraindication (S6).'],['taking oral iron',0,'Iron is not a naproxen contraindication.'],['a migraine with aura',0,'Aura is not an NSAID contraindication.']],
 [['chronic hypertension',1,'HTN is a listed caution (S6).'],['seasonal allergies',0,'Seasonal allergies are not listed.'],['iron-deficiency anemia',0,'Anemia is not a listed naproxen caution.']]],
 'Contraindication = do not give; caution = give only with provider review.','Ch 52 S6'),
MD.mc('nsaid-h5','b1','Medication-overuse headache: acute drugs 10–15+ d/month x3 months','Mr. Gallo, 47, has taken naproxen or an OTC combo tablet almost every day for 4 months and now has daily headaches. Which explanation is most accurate?',[
 ['Overuse of acute headache drugs can itself cause headaches',1,'Slide 2: medication-overuse headache follows acute drug use 10–15 or more days a month for 3 months.'],
 ['He has developed cluster headaches from stress',0,'Cluster headache is orbital, unilateral and occurs at the same time daily for weeks (S2).'],
 ['He needs a stronger NSAID taken on a fixed schedule',0,'More acute drug use would worsen overuse headache.'],
 ['Daily naproxen causes tension headache by raising BP',0,'This is not the mechanism on the slides; frequency of acute drug use is the issue.']],
 'Frequency of acute drug use is itself a headache risk factor.','Ch 52 S2')],
hg:[
MD.hg('nsaid-g1','b4','Hold naproxen: creatinine rising (renal disease)',{who:'Mr. Ikeda, 70 · migraine, CKD',med:'Naproxen 500 mg PO',data:[['Creatinine','2.4 mg/dL (0.6 to 1.2)','H'],['Urine output','18 mL/h over 6 h','L'],['Pain','6/10']],note:''},0,[
 'Renal disease is a reason to avoid naproxen (S6); his creatinine and output show his kidneys are already failing, so hold and report.',
 'Giving an NSAID now could worsen acute kidney injury.',
 'Monitoring does not undo NSAID-induced loss of renal blood flow.',
 'The order is not unclear; the client data make it unsafe, so hold and notify.'],'Kidney data out of range + NSAID = hold.','Ch 52 S6; Std'),
MD.hg('nsaid-g2','b4','Give naproxen: no risk factors, with food',{who:'Ms. Jansen, 31 · tension headache',med:'Naproxen 250 mg PO with breakfast',data:[['BP','118/74 mm Hg'],['Creatinine','0.8 mg/dL (0.6 to 1.2)'],['Allergies','None known']],note:'Not pregnant; no GI history.'},1,[
 'Nothing in her data makes this dose unsafe.',
 'No allergy, renal, CV, GI or pregnancy risk factor is present (S6); give with food.',
 'There is no specific risk needing more than routine follow-up.',
 'The order is complete and appropriate.'],'Screen the S6 list; if clear, give.','Ch 52 S6'),
MD.hg('nsaid-g3','b4','Hold naproxen: coffee-ground emesis',{who:'Mr. Kowalczyk, 58 · migraine',med:'Naproxen sodium 550 mg PO',data:[['Emesis','Coffee-ground, 150 mL','H'],['HR','108/min','H'],['Hgb','10.1 g/dL (13.5 to 17.5)','L']],note:''},0,[
 'Coffee-ground emesis with tachycardia and low Hgb suggests a GI bleed, a black box risk (S6); hold and report.',
 'Another NSAID dose would worsen bleeding.',
 'Active bleeding needs the drug stopped, not watched.',
 'The problem is the client, not the order wording.'],'Signs of GI bleeding = hold NSAIDs.','Ch 52 S6'),
MD.hg('nsaid-g4','b4','Give + monitor naproxen in controlled HTN',{who:'Ms. Lombardi, 55 · tension headache, HTN',med:'Naproxen 250 mg PO once',data:[['BP','134/82 mm Hg'],['Creatinine','0.9 mg/dL (0.6 to 1.2)'],['GI history','None']],note:'Provider aware of HTN and ordered a single dose.'},2,[
 'HTN is a caution, not a contraindication, and the provider has reviewed it.',
 'HTN calls for follow-up BP checks rather than routine giving.',
 'Give and recheck BP; HTN is a listed caution (S6).',
 'The provider already addressed the HTN in the order.'],'Caution + provider aware = give and monitor.','Ch 52 S6'),
MD.hg('nsaid-g5','b4','Clarify naproxen ordered for client 30 weeks pregnant',{who:'Ms. Mbeki, 26 · 30 weeks pregnant, migraine',med:'Naproxen 500 mg PO q12h',data:[['BP','116/70 mm Hg'],['Pain','7/10','H'],['Gestation','30 weeks']],note:''},3,[
 'Holding alone leaves her pain untreated without a new plan.',
 'Naproxen is contraindicated in pregnancy (S6).',
 'Monitoring does not make a contraindicated drug safe.',
 'Clarify: pregnancy is a contraindication (S6); ask for a safer analgesic.'],'Contraindicated drug ordered = clarify for an alternative.','Ch 52 S6')]},

/* ===================== TRIPTANS, OXYGEN & OTHER MIGRAINE DRUGS ===================== */
{id:'trip',ch:'50',name:'Triptans, oxygen & other migraine drugs',drugs:'Sumatriptan (prototype) · 100% O₂ for cluster · ergotamine · ubrogepant · estradiol · preventives: valproic acid, propranolol, amitriptyline/imipramine, magnesium, riboflavin · antiemetics',src:'Ch 52 S3–5, S8–15',
card:{act:'<b>Triptans:</b> bind serotonin 5-HT1D receptors → constrict cranial vessels; also relieve nausea, photophobia, phonophobia <span class=s>S10</span>. <b>100% O₂</b> (12–15 L/min non-rebreather) for cluster: high O₂ causes cerebral vasoconstriction <span class=s>S3, S5</span>. <b>Ergotamine:</b> stimulates cranial vascular smooth muscle <span class=s>S8</span>. <b>Ubrogepant:</b> CGRP receptor antagonist <span class=s>S13</span>. <b>Estradiol:</b> prevents premenstrual estrogen drop in menstrual migraine <span class=s>S12</span>. Preventives for more than 8 headache days/month <span class=s>S4, S14</span>.',
 nurse:['Give sumatriptan at the <b>onset</b> of migraine symptoms <span class=s>S11</span>; SubQ sumatriptan for cluster <span class=s>S3</span>','Monitor BP for hypertension; assess chest pain, shock, dizziness, vertigo <span class=s>S11</span>','<b>Contraindicated:</b> coronary artery disease, severe hepatic impairment <span class=s>S10</span>','<b>Interactions:</b> other serotonergic drugs (SSRIs, SNRIs, MAOIs) → serotonin syndrome <span class=s>S11</span>; ergotamine + CYP3A4 inhibitors (azoles, macrolides) → vasospasm, ischemia <span class=s>S9</span>; ubrogepant + strong CYP3A4 inhibitors or grapefruit <span class=s>S13</span>','Propranolol preventive: not for asthma or bradycardia <b class=std>Std</b> <span class=s>S14</span>; TCAs sedate, give at night <span class=s>S14</span>'],
 hold:['Chest pain or pressure after sumatriptan → stop, ECG, report <span class=s>S10–11</span>','New HTN reading before a dose in a client with CAD history → hold, clarify <span class=s>S10</span>','Fever, agitation, tremor on an SSRI + triptan → serotonin syndrome; hold, report <span class=s>S11</span>','Ergotamine: absent pulses, cold or numb limbs → vasospasm; hold <span class=s>S9</span>'],
 ae:['Sumatriptan: dizziness, vertigo, anxiety, malaise, myalgia, fatigue; BP changes, chest pain, cardiogenic shock <span class=s>S10</span>','Sumatriptan–naproxen black box: MI/stroke + GI bleeding <span class=s>S11</span>','Ergotamine: bradycardia, vasospasm, absent pulse, paresthesia, fibrosis <span class=s>S9</span>','Ubrogepant: drowsiness, nausea, dry mouth <span class=s>S13</span>; estradiol: thromboembolism <span class=s>S12</span>'],
 teach:['Take sumatriptan at the first sign of migraine <span class=s>S11</span>','Do not combine with other serotonin-raising drugs <span class=s>S11</span>','Ubrogepant: avoid grapefruit juice and high-fat meals (delays absorption about 2 hours) <span class=s>S13</span>','Estradiol: report calf or chest pain right away <span class=s>S12</span>','Cluster headache risk factors: stress trigger; attacks at the same time daily for weeks <span class=s>S2</span>']},
basics:[
MD.mc('trip-b1','b2','100% O2 for cluster: high O2 causes cerebral vasoconstriction','The nurse starts 100% oxygen at 12 L/min by non-rebreather for Mr. Navarro, 34, during a cluster headache. He asks how oxygen helps pain. Which reply is accurate?',[
 ['"High oxygen narrows the blood vessels in your brain."',1,'Slide 3: high FIO₂ causes cerebral vasoconstriction, which relieves cluster pain.'],
 ['"Oxygen sedates you so you can sleep through it."',0,'Oxygen is not a sedative.'],
 ['"Oxygen raises your blood pressure to push the pain out."',0,'Oxygen does not treat pain by raising BP.'],
 ['"Oxygen dilates the vessels behind your eye."',0,'This is the opposite: oxygen constricts cerebral vessels.']],
 'Know the mechanism behind a non-drug treatment, too.','Ch 52 S3'),
MD.mc('trip-b2','b3','Sumatriptan contraindicated in CAD','Which client history means the nurse should question a prescription for sumatriptan?',[
 ['Ms. Osei, 52, with coronary artery disease',1,'Slide 10: CAD is a contraindication; sumatriptan constricts vessels and can cause chest pain or MI.'],
 ['Mr. Petrov, 28, with seasonal allergies',0,'Allergic rhinitis is not a triptan contraindication.'],
 ['Ms. Quinn, 35, with migraine with aura',0,'Migraine with or without aura is the indication.'],
 ['Mr. Rossi, 40, with controlled GERD',0,'GERD does not affect triptan safety.']],
 'Vasoconstrictor + diseased coronary arteries = ischemia.','Ch 52 S10'),
MD.mc('trip-b3','b3','Sumatriptan timing: at onset of migraine','Ms. Sato, 31, has a new prescription for oral sumatriptan. When should she take it?',[
 ['At the first sign of a migraine',1,'Slide 11: take sumatriptan at the onset of migraine symptoms (abortive therapy, S4).'],
 ['Every morning to prevent migraines',0,'Sumatriptan is abortive, not preventive.'],
 ['Only after over-the-counter drugs have failed for 24 hours',0,'Waiting lowers its effect.'],
 ['At bedtime on days with a headache',0,'Bedtime timing delays treatment.']],
 'Abortive drugs work best early.','Ch 52 S4, S11'),
MD.mc('trip-b4','b3','Sumatriptan contraindicated in severe hepatic impairment','Which lab result in the history of Mr. Tran, 49, makes sumatriptan a drug to question?',[
 ['Severe cirrhosis, ALT 210 units/L (7 to 56 units/L)',1,'Severe hepatic impairment is a contraindication (S10).'],
 ['Fasting glucose 98 mg/dL (70 to 99 mg/dL)',0,'Normal glucose does not affect sumatriptan.'],
 ['Potassium 4.2 mEq/L (3.5 to 5.0 mEq/L)',0,'Normal potassium is not a concern.'],
 ['TSH 2.1 mIU/L (0.4 to 4.0 mIU/L)',0,'Normal thyroid function is not relevant.']],
 'Two slide contraindications: CAD and severe liver disease.','Ch 52 S10'),
MD.mc('trip-b5','b1','Cluster headache pattern: same time daily for weeks, stress trigger','Which client description matches cluster headache and its risk factors?',[
 ['Pain behind one eye nightly at the same time for weeks',1,'Slide 2: cluster headaches are unilateral, orbitotemporal, recur daily for weeks, and can be triggered by stress.'],
 ['Bilateral mild band-like pressure after long workdays',0,'This is tension-type headache (S2).'],
 ['Throbbing pain with aura and nausea before menses',0,'This is migraine, which menstruation can trigger (S2).'],
 ['Daily headache after taking pain pills most days for months',0,'This is medication-overuse headache (S2).']],
 'Match location and timing pattern to headache type.','Ch 52 S2')],
hard:[
MD.sata('trip-h1','b3','Sumatriptan: question if CAD, severe liver dz, SSRI/MAOI use, chest pain hx','A nurse reviews clients with new sumatriptan prescriptions. For which clients should the nurse contact the provider?',[
 ['Mr. Ueda, who had an MI 2 years ago',1,'CAD is a contraindication (S10).'],
 ['Ms. Varga, who takes sertraline daily',1,'Combining with another serotonergic drug risks serotonin syndrome (S11).'],
 ['Mr. Walsh, with severe hepatic impairment',1,'Severe hepatic impairment is a contraindication (S10).'],
 ['Ms. Xu, who reports photophobia with her migraines',0,'Photophobia is a migraine symptom that sumatriptan relieves (S10).'],
 ['Mr. Young, whose migraines cause nausea',0,'Sumatriptan also relieves nausea (S10).'],
 ['Ms. Zahid, who takes phenelzine',1,'An MAOI raises serotonin; serotonin syndrome risk (S11; Ch 55 S12).'],
 ['Mr. Adler, with migraine and normal BP',0,'No risk factor is present.']],
 'Contraindications plus serotonergic interactions.','Ch 52 S10–11'),
MD.mx('trip-h2','b3','Abortive vs preventive vs cluster-specific migraine therapies','For each therapy, specify how it is used.',
 ['Abortive','Preventive','Cluster attack'],[
 ['Sumatriptan PO at symptom onset',0,'Abortive: take at onset (S4, S11).'],
 ['Propranolol daily',1,'Beta blockers are preventive (S14).'],
 ['100% O₂ by non-rebreather',2,'Cluster headache treatment (S3, S5).'],
 ['Amitriptyline at night',1,'TCAs are preventive and sedating (S14).'],
 ['Ubrogepant at onset',0,'Gepants treat episodic migraine attacks (S13).']],
 'Abortive = take at onset; preventive = daily.','Ch 52 S3–4, S13–14','Therapy'),
MD.mc('trip-h3','b3','After sumatriptan: chest tightness = stop, ECG, report','Thirty minutes after SubQ sumatriptan, Mr. Bianchi, 46, reports chest tightness and BP 172/96 mm Hg. Which action is the priority?',[
 ['Stop further doses, obtain an ECG, and notify the provider',1,'Sumatriptan can cause chest pain and BP changes (S10); monitor BP and chest pain (S11).'],
 ['Reassure him chest tightness is common and expected',0,'Chest pain may signal coronary vasospasm.'],
 ['Give a second dose since the migraine persists',0,'More vasoconstrictor worsens ischemia.'],
 ['Apply 100% O₂ and resume the dose in 1 hour',0,'Resuming the drug ignores the cardiac warning.']],
 'Chest pain after a vasoconstrictor is cardiac until proven otherwise.','Ch 52 S10–11'),
MD.cz('trip-h4','b2','Cluster acute: 100% O2 12–15 L/min NRB; SubQ sumatriptan 6 mg if not enough','Complete the plan for Mr. Cole, 34, in an acute cluster attack (BP 118/74 mm Hg, no CV disease).',
 'First give {0}; if that is not enough, give {1}.',[
 [['100% O₂ at 12–15 L/min by non-rebreather',1,'Slide 5 answer C: high-flow oxygen first.'],['2 L/min O₂ by nasal cannula',0,'Low flow does not deliver enough O₂ for vasoconstriction.'],['oral ibuprofen 800 mg',0,'Oral NSAIDs act too slowly for cluster attacks.']],
 [['sumatriptan 6 mg SubQ',1,'SubQ sumatriptan is used for cluster (S3, S5).'],['oral verapamil 80 mg',0,'Verapamil is preventive, not acute.'],['IV dihydroergotamine plus an opioid',0,'Not first-line on the slide question.']]],
 'Fast routes and fast mechanisms for short, intense attacks.','Ch 52 S3, S5'),
MD.mc('trip-h5','b3','Ergotamine + clarithromycin (CYP3A4) = vasospasm, question','Ms. Diaz, 38, takes ergotamine for migraine and has a new clarithromycin prescription. What is the concern?',[
 ['Vasospasm with limb ischemia',1,'Slide 9: ergotamine with strong CYP3A4 inhibitors such as macrolides can cause vasospasm.'],
 ['Serotonin syndrome',0,'That is the triptan interaction with serotonergic drugs.'],
 ['Reduced ergotamine absorption',0,'CYP3A4 inhibitors raise, not lower, ergotamine levels.'],
 ['Achilles tendon rupture',0,'That is a fluoroquinolone risk.']],
 'Know the interaction class and its outcome.','Ch 52 S9')],
hg:[
MD.hg('trip-g1','b3','Hold sumatriptan: chest pain + CAD',{who:'Mr. Ellis, 59 · migraine, CAD',med:'Sumatriptan 50 mg PO',data:[['BP','164/94 mm Hg','H'],['Chest','Pressure 4/10 since morning','H'],['History','CABG 2023']],note:''},0,[
 'CAD is a contraindication (S10) and he has active chest pressure; hold and report.',
 'Giving could trigger MI.',
 'Monitoring cannot offset a contraindication with active symptoms.',
 'The order is clear; the client is unsafe for it.'],'Contraindication + active symptom = hold.','Ch 52 S10'),
MD.hg('trip-g2','b3','Give sumatriptan at onset in healthy client',{who:'Ms. Frost, 29 · migraine onset 10 min ago',med:'Sumatriptan 50 mg PO',data:[['BP','116/72 mm Hg'],['HR','78/min'],['Meds','None other']],note:''},1,[
 'Her data are normal.',
 'No CAD, no hepatic disease, no serotonergic drugs; give at onset (S11).',
 'No specific risk needs extra follow-up.',
 'The order is appropriate.'],'Early dose, no risks = give.','Ch 52 S11'),
MD.hg('trip-g3','b3','Clarify sumatriptan with SSRI (serotonin syndrome)',{who:'Ms. Gupta, 36 · migraine',med:'Sumatriptan 6 mg SubQ',data:[['Meds','Fluoxetine 20 mg daily'],['BP','120/76 mm Hg'],['HR','82/min']],note:''},3,[
 'Holding without a plan leaves her migraine untreated.',
 'Combining serotonergic drugs risks serotonin syndrome (S11).',
 'Monitoring alone skips the provider check on the interaction.',
 'Clarify the combination with the provider (S11).'],'Interaction the prescriber may not know = clarify.','Ch 52 S11'),
MD.hg('trip-g4','b2','Give 100% O2 to cluster client',{who:'Mr. Harlow, 41 · cluster attack',med:'O₂ 100% at 12 L/min by non-rebreather',data:[['SpO₂','97%'],['BP','122/78 mm Hg'],['History','No COPD']],note:''},1,[
 'Nothing makes oxygen unsafe here.',
 'High-flow O₂ causes cerebral vasoconstriction and is first-line (S3, S5).',
 'No CO₂ retention risk is present.',
 'Flow and device match the slide.'],'Right therapy, no risk = give.','Ch 52 S3, S5'),
MD.hg('trip-g5','b3','Hold ergotamine: cold numb fingers absent radial pulse',{who:'Ms. Ibarra, 50 · migraine',med:'Ergotamine 1 mg PO',data:[['Radial pulse','Absent, left','H'],['Fingers','Cold, numb','H'],['BP','150/92 mm Hg','H']],note:''},0,[
 'Absent pulse and numbness signal vasospasm (S9); hold and report.',
 'More drug worsens ischemia.',
 'This needs intervention, not observation.',
 'The order is clear; the data make it unsafe.'],'Signs of ischemia = hold the vasoconstrictor.','Ch 52 S9')]},

/* ===================== PHENYTOIN ===================== */
{id:'phen',ch:'50',name:'Phenytoin & older antiseizure drugs',drugs:'Phenytoin (hydantoin prototype) · phenobarbital (barbiturate) · diazepam (benzodiazepine, status epilepticus)',src:'Ch 53 S8–16, S19–20, S23–24',
card:{act:'<b>Phenytoin (hydantoin):</b> stabilizes the neuronal membrane by delaying sodium influx → less excitability <span class=s>S19</span>. Use: tonic–clonic, psychomotor and non-epileptic seizures; often first choice in adults <span class=s>S19</span>. <b>Phenobarbital:</b> depresses the reticular activating system <span class=s>S12</span>. <b>Diazepam:</b> severe recurrent seizures and status epilepticus <span class=s>S14</span>.',
 nurse:['<b>Therapeutic level 10–20 mcg/mL</b> <b class=std>Std</b>; low = seizure risk, high = nystagmus, lethargy, coma, death <span class=s>S20</span>','Levels guide dose, check adherence and malabsorption <span class=s>S23</span>','<b class=std>Std</b> IV phenytoin: normal saline only, max 50 mg/min, cardiac monitor','<b>Interactions</b> <b class=std>Std</b>: alcohol, many CYP drugs; lowers oral contraceptive effect','Status epilepticus causes: abrupt AED stop, trauma, infection, alcohol withdrawal <span class=s>S10</span>'],
 hold:['Level above 20 mcg/mL or nystagmus, ataxia, lethargy → hold, report <span class=s>S20</span>','Rash spreading from trunk (phenobarbital or phenytoin) → hold, report: Stevens-Johnson <span class=s>S13, S16</span>','<b class=std>Std</b> IV phenytoin: bradycardia or hypotension → stop infusion','Do <b>not</b> hold for a level of 10–20 mcg/mL or for gum overgrowth'],
 ae:['Ataxia, drowsiness, lethargy, N/V <span class=s>S20</span>','Gingival hyperplasia (common, especially children) <span class=s>S20</span>','Osteoporosis with long-term use (vitamin D) <span class=s>S20</span>','Uncommon: allergy, hepatitis, nephritis, bone marrow depression, confusion; birth defects <span class=s>S20</span>'],
 teach:['Wear a medical alert bracelet <span class=s>S20</span>','Do not stop suddenly (status epilepticus risk) <span class=s>S10, S20</span>','Use contraception if sexually active and able to become pregnant: causes birth defects <span class=s>S20</span>','Regular dental checkups and good oral hygiene <span class=s>S20</span>','Keep lab appointments for drug levels <span class=s>S20, S23</span>']},
basics:[
MD.mc('phen-b1','b38','Phenytoin teaching: medical alert bracelet','Which item does the nurse include on the discharge checklist for Mr. Juarez, 24, starting phenytoin?',[
 ['Wear a medical alert bracelet',1,'Slide 20 lists the medical alert bracelet as phenytoin teaching.'],
 ['Take an extra dose if a seizure feels near',0,'Self-dosing risks toxicity.'],
 ['Stop the drug if gums swell',0,'Gingival hyperplasia needs dental care, not stopping (S20).'],
 ['Skip levels once seizure-free 1 month',0,'Levels are monitored ongoing (S23).']],
 'Medication safety includes identification.','Ch 53 S20'),
MD.mc('phen-b2','b38','Phenytoin teaching: regular dental checkups (gingival hyperplasia)','Why does the nurse teach Ms. Kahale, 15, on phenytoin to see her dentist regularly?',[
 ['Phenytoin often causes gum overgrowth',1,'Gingival hyperplasia is common, especially in children (S20).'],
 ['Phenytoin stains the teeth brown',0,'Tooth staining is a tetracycline effect.'],
 ['Phenytoin causes dry mouth and cavities',0,'Dry mouth is not a listed phenytoin effect.'],
 ['Phenytoin weakens tooth enamel',0,'The bone effect is osteoporosis, not enamel loss.']],
 'Connect each teaching point to its adverse effect.','Ch 53 S20'),
MD.mc('phen-b3','b38','Phenytoin + childbearing: use contraception (birth defects)','Ms. Lau, 26, sexually active, starts phenytoin. Which teaching is essential?',[
 ['Use contraception: birth defect risk',1,'Slide 20 instructs contraception because phenytoin is teratogenic.'],
 ['Avoid sun exposure',0,'Photosensitivity is not a slide effect.'],
 ['Limit dairy products',0,'Dairy is not a phenytoin restriction.'],
 ['Take only when seizures cluster',0,'Phenytoin is taken daily.']],
 'Teratogenic AED = contraception teaching.','Ch 53 S20'),
MD.mc('phen-b4','b38','Phenytoin level 10–20; high = nystagmus, lethargy','Mr. Moreau, 33, has a phenytoin level of 27 mcg/mL (10 to 20 mcg/mL). Which finding does the nurse expect?',[
 ['Nystagmus and lethargy',1,'High levels cause nystagmus, lethargy, coma, death (S20).'],
 ['Increased seizure frequency',0,'Seizures are linked to low levels.'],
 ['Gingival bleeding only',0,'Gum overgrowth is a long-term effect, not a toxicity sign.'],
 ['Hypertension and tachycardia',0,'Not phenytoin toxicity signs.']],
 'High level = CNS depression signs; low level = seizures.','Ch 53 S20'),
MD.mc('phen-b5','b38','Do not stop phenytoin suddenly','Mr. Nkosi, 40, plans to stop phenytoin because he has had no seizures for a year. What does the nurse teach?',[
 ['Stopping suddenly can trigger seizures',1,'Do not stop suddenly (S20); abrupt AED stop causes status epilepticus (S10).'],
 ['He may stop if his level is therapeutic',0,'A therapeutic level shows the drug works.'],
 ['He may stop if he takes it with alcohol',0,'Alcohol is a cause of therapy failure (S24).'],
 ['Stopping is safe after 6 seizure-free months',0,'No such rule; the provider tapers.']],
 'AEDs: never stop abruptly.','Ch 53 S10, S20')],
hard:[
MD.sata('phen-h1','b38','Phenytoin home teaching: bracelet, no abrupt stop, contraception, dental, levels','Which statements by Ms. Ortega, 22, show correct understanding of phenytoin teaching?',[
 ['"I will wear my medical alert bracelet."',1,'Correct (S20).'],
 ['"I will see my dentist regularly."',1,'Correct: gingival hyperplasia (S20).'],
 ['"I will use contraception while sexually active."',1,'Correct: birth defects (S20).'],
 ['"I can stop it if I feel too tired."',0,'Do not stop suddenly (S20).'],
 ['"I will keep my blood level appointments."',1,'Correct (S20, S23).'],
 ['"Swollen gums mean I should stop it."',0,'Gum overgrowth needs dental care, not stopping.'],
 ['"A few drinks will not affect my seizures."',0,'Alcohol contributes to therapy failure (S24).']],
 'Each correct statement maps to a slide teaching point.','Ch 53 S20, S24'),
MD.mx('phen-h2','b38','Phenytoin level interpretation: low/therapeutic/high','Specify what each phenytoin level means for the client.',
 ['Seizure risk (low)','Therapeutic','Toxic (high)'],[
 ['6 mcg/mL',0,'Below 10 = seizure risk (S20).'],
 ['14 mcg/mL',1,'Within 10–20 (Std).'],
 ['28 mcg/mL',2,'Above 20 = toxicity (S20).'],
 ['19 mcg/mL',1,'Within range.'],
 ['8 mcg/mL',0,'Below range.']],
 'Memorize 10–20 mcg/mL.','Ch 53 S20; Std','Level'),
MD.mc('phen-h3','b38','Phenytoin: report osteoporosis risk — vitamin D/calcium & bone scans','Mr. Patel, 58, has taken phenytoin for 20 years. Which teaching addresses a long-term effect?',[
 ['Ask about a bone density scan',1,'Long-term use increases osteoporosis risk by affecting vitamin D (S20).'],
 ['Check blood glucose each day',0,'Hyperglycemia is a baclofen effect.'],
 ['Avoid tyramine foods',0,'That is MAOI teaching.'],
 ['Wear sunglasses outdoors',0,'That is atropine eye-drop teaching.']],
 'Long-term therapy = long-term effects.','Ch 53 S20'),
MD.cz('phen-h4','b38','Phenytoin MOA: delays Na influx; tonic–clonic','Complete the explanation for Ms. Quispe, 30.',
 'Phenytoin delays {0} into nerve cells, which {1}.',[
 [['sodium influx',1,'S19.'],['calcium efflux',0,'Not the slide mechanism.'],['GABA uptake',0,'GABA effects are valproate/benzo-related.']],
 [['reduces excitability',1,'S19.'],['increases dopamine',0,'Not phenytoin.'],['blocks acetylcholine',0,'Anticholinergic action is atropine.']]],
 'Mechanism in plain words.','Ch 53 S19'),
MD.mc('phen-h5','b38','Phenobarbital rash trunk→limbs = see provider now (SJS)','A client taking phenobarbital makes these statements. Which requires immediate provider follow-up?',[
 ['"My trunk rash spread to my arms."',1,'Spreading rash suggests Stevens-Johnson syndrome (S13, S16).'],
 ['"I rest when I feel tired."',0,'Appropriate response to sedation.'],
 ['"I never skip a dose."',0,'Correct adherence.'],
 ['"I get my blood levels checked as ordered."',0,'Correct monitoring.']],
 'Spreading rash on an AED = emergency.','Ch 53 S13, S16')],
hg:[
MD.hg('phen-g1','b38','Hold phenytoin: level 26 + nystagmus',{who:'Mr. Quinn, 45 · epilepsy',med:'Phenytoin 100 mg PO TID',data:[['Phenytoin','26 mcg/mL (10 to 20)','H'],['Eyes','Nystagmus','H'],['LOC','Drowsy']],note:''},0,[
 'Level above 20 with nystagmus = toxicity (S20); hold and report.',
 'More drug worsens toxicity.',
 'Toxicity needs the dose withheld.',
 'The order is clear; the data make it unsafe.'],'Level above range + symptoms = hold.','Ch 53 S20'),
MD.hg('phen-g2','b38','Give phenytoin: level 15, gum overgrowth only',{who:'Ms. Reyes, 12 · epilepsy',med:'Phenytoin 50 mg PO BID',data:[['Phenytoin','15 mcg/mL (10 to 20)'],['Gums','Mild overgrowth'],['Seizures','None this week']],note:''},1,[
 'Gum overgrowth is not a reason to hold.',
 'Level is therapeutic; gingival hyperplasia is expected (S20); give and reinforce dental care.',
 'Nothing needs extra monitoring.',
 'Order is appropriate.'],'Expected effect + therapeutic level = give.','Ch 53 S20'),
MD.hg('phen-g3','b38','Give and monitor: phenytoin level 8 (seizure risk), provider aware',{who:'Mr. Stone, 37 · epilepsy',med:'Phenytoin 100 mg PO (dose increased today)',data:[['Phenytoin','8 mcg/mL (10 to 20)','L'],['Seizures','1 yesterday','H'],['Provider','Increased dose today']],note:''},2,[
 'Holding raises seizure risk further.',
 'A low level means seizure risk (S20); extra precautions are needed.',
 'Give the increased dose; seizure precautions and repeat level (S20, S23).',
 'The provider already addressed the low level.'],'Low level = give and watch for seizures.','Ch 53 S20, S23'),
MD.hg('phen-g4','b38','Hold phenytoin: spreading rash (SJS)',{who:'Ms. Tanaka, 28 · new phenytoin',med:'Phenytoin 100 mg PO',data:[['Skin','Rash trunk → arms, blisters','H'],['Temp','38.4 °C (101.1 °F)','H'],['Phenytoin','12 mcg/mL']],note:''},0,[
 'Spreading blistering rash with fever suggests Stevens-Johnson (S13, S16; Std for phenytoin); hold and report.',
 'Continuing could be fatal.',
 'This needs action, not watching.',
 'Hold first; the provider will change the AED.'],'Rash + fever on an AED = hold.','Ch 53 S16; Std'),
MD.hg('phen-g5','b38','Clarify IV phenytoin mixed in D5W (Std)',{who:'Mr. Ulloa, 52 · seizure',med:'Phenytoin 1 g IV in D5W 100 mL',data:[['BP','128/80 mm Hg'],['HR','84/min'],['Level','Not yet drawn']],note:''},3,[
 'He needs the loading dose.',
 'Phenytoin precipitates in dextrose (Std).',
 'Monitoring cannot fix the precipitate.',
 'Clarify to normal saline (Std).'],'Wrong diluent = clarify.','Std')]},

/* ===================== VALPROATE ===================== */
{id:'valp',ch:'50',name:'Valproate',drugs:'Valproate / divalproex (Depakote, Depakote ER) · histone deacetylase inhibitor',src:'Ch 53 S21–23; Ch 52 S14',
card:{act:'<b>Class:</b> histone deacetylase inhibitor (carboxylic acid derivative). <b>MOA:</b> not fully known; increases GABA effects → less electrical activity <span class=s>S21</span>. <b>Use:</b> simple and complex absence seizures, Lennox–Gastaut syndrome <span class=s>S21</span>; migraine prevention <span class=s>Ch 52 S14</span>.',
 nurse:['<b>Severe risks (blueprint #39):</b> pancreatitis and hepatic failure (most life-threatening) <span class=s>S22</span>','Level 50–100 mcg/mL <b class=std>Std</b>; high = pancreatitis, liver failure, lethargy; low = seizures <span class=s>S22</span>','Platelets, bleeding time, clotting times as ordered <span class=s>S22</span>','<b class=std>Std</b> Baseline and periodic LFTs, amylase/lipase','<b>Contraindicated:</b> significant hepatic impairment, hypersensitivity <span class=s>S22</span>'],
 hold:['Abdominal pain radiating to back, vomiting, high lipase → stop (black box: pancreatitis) <span class=s>S22</span>','Jaundice, dark urine, high ALT → hold, report (hepatic failure) <span class=s>S22</span>','<b class=std>Std</b> Platelets below 100,000/mm³ or bruising, bleeding → hold, report <span class=s>S22</span>','Pregnancy or no birth control → clarify (teratogen) <span class=s>S22</span>'],
 ae:['Pancreatitis, hepatic failure <span class=s>S22</span>','Thrombocytopenia, altered bleeding time, bruising, hemorrhage <span class=s>S22</span>','N/V, indigestion, diarrhea, cramps <span class=s>S22</span>','Sedation, tremor, weakness, suicidal ideation, brain atrophy <span class=s>S22</span>','Neural tube defects <span class=s>S22</span>'],
 teach:['Stop and report at any sign of pancreatitis <span class=s>S22</span>','Two forms of birth control if of childbearing age <span class=s>S22</span>','Check for bleeding/bruising; keep platelet and clotting labs <span class=s>S22</span>','Report yellow skin, dark urine <b class=std>Std</b>','Do not stop abruptly <span class=s>Ch 53 S10</span>']},
basics:[
MD.mc('valp-b1','b39','Valproate most life-threatening: pancreatitis + hepatic failure','Which adverse effects of valproate are the most life-threatening?',[
 ['Pancreatitis and hepatic failure',1,'Slide 22.'],
 ['Gingival hyperplasia and osteoporosis',0,'Phenytoin effects (S20).'],
 ['Urinary frequency and hyperglycemia',0,'Baclofen effects (S27).'],
 ['Dizziness and ataxia',0,'Gabapentin effects (S18).']],
 'Know each AED\'s signature severe risk.','Ch 53 S22'),
MD.mc('valp-b2','b39','Valproate: two forms of birth control (neural tube defects)','Ms. Vance, 19, starts valproate. Which teaching is required by the boxed warning?',[
 ['Use two forms of birth control',1,'Valproate causes major malformations, especially neural tube defects (S22).'],
 ['Avoid all dairy products',0,'Not a valproate rule.'],
 ['Take with grapefruit juice',0,'Not related.'],
 ['Avoid sunlight',0,'Not a valproate effect.']],
 'Valproate = TWO forms of contraception.','Ch 53 S22'),
MD.mc('valp-b3','b39','Valproate pancreatitis sign: epigastric pain radiating to back','Which report from Mr. West, 35, on valproate is most concerning?',[
 ['Upper belly pain into his back',1,'Pancreatitis sign; black box: stop drug (S22).'],
 ['Mild nausea after doses',0,'Expected GI effect (S22).'],
 ['Slight hand tremor',0,'Known CNS effect.'],
 ['Drowsiness in the evening',0,'Sedation is expected.']],
 'Severe vs expected GI effects.','Ch 53 S22'),
MD.mc('valp-b4','b39','Valproate high level = pancreatitis/liver failure/lethargy','A valproate level is 132 mcg/mL (50 to 100 mcg/mL). Which finding does the nurse assess for?',[
 ['Lethargy and signs of liver failure',1,'High levels: pancreatitis, liver failure, lethargy (S22).'],
 ['Increased seizure activity',0,'Low levels raise seizure risk.'],
 ['Gingival overgrowth',0,'Phenytoin effect.'],
 ['Hypertension',0,'Not listed.']],
 'High level = toxicity; low = seizures.','Ch 53 S22; Std'),
MD.mc('valp-b5','b39','Valproate contraindicated in significant hepatic impairment','Which history makes valproate contraindicated?',[
 ['Severe hepatic impairment',1,'Slide 22 contraindication.'],
 ['Migraine headaches',0,'Valproate is used to prevent migraine (Ch 52 S14).'],
 ['Absence seizures',0,'An indication (S21).'],
 ['Mild asthma',0,'Not a contraindication.']],
 'Liver toxic drug + liver disease = contraindicated.','Ch 53 S22')],
hard:[
MD.sata('valp-h1','b39','Valproate labs to monitor: LFTs, platelets, bleeding/clotting times, amylase/lipase, level','Which labs does the nurse expect to monitor for Ms. Xiong, 27, on valproate?',[
 ['Liver function tests',1,'Hepatic failure risk (S22; Std).'],
 ['Platelet count',1,'Thrombocytopenia (S22).'],
 ['Bleeding and clotting times',1,'Slide 22.'],
 ['Serum lipase',1,'Pancreatitis (S22; Std).'],
 ['Serum valproate level',1,'Levels needed (S22).'],
 ['Serum lithium level',0,'Lithium is a different drug.'],
 ['TSH',0,'Thyroid is a lithium concern.']],
 'Labs follow the adverse effect list.','Ch 53 S22; Std'),
MD.mx('valp-h2','b39','Valproate vs phenytoin severe risks','For each risk, specify the drug.',
 ['Valproate','Phenytoin'],[
 ['Pancreatitis',0,'S22.'],
 ['Gingival hyperplasia',1,'S20.'],
 ['Neural tube defects (2 birth control forms)',0,'S22.'],
 ['Thrombocytopenia',0,'S22.'],
 ['Nystagmus with high level',1,'S20.']],
 'Compare signature risks.','Ch 53 S20, S22','Risk'),
MD.mc('valp-h3','b39','Valproate + bruising + platelets 62K = report','Ms. Young, 24, on valproate has many bruises. Platelets 62,000/mm³ (150,000 to 400,000/mm³). What is the priority?',[
 ['Hold the dose; notify the provider',1,'Thrombocytopenia with bruising; bleeding risk (S22).'],
 ['Apply ice and continue',0,'Ignores the lab.'],
 ['Increase fluids',0,'Not related.'],
 ['Recheck platelets at next month\'s visit',0,'Too late.']],
 'Low platelets + bleeding = act now.','Ch 53 S22'),
MD.cz('valp-h4','b39','Valproate MOA: increases GABA; absence seizures','Complete the description.',
 'Valproate is thought to increase {0}, and it is used for {1}.',[
 [['GABA effects',1,'S21.'],['sodium influx',0,'Phenytoin delays sodium influx.'],['dopamine release',0,'Stimulant MOA.']],
 [['absence seizures',1,'S21.'],['spasticity in MS',0,'Baclofen.'],['postherpetic neuralgia',0,'Gabapentin.']]],
 'MOA plus indication.','Ch 53 S21'),
MD.mc('valp-h5','b39','Valproate jaundice + RUQ pain = hepatic failure, stop & report','Mr. Zane, 4, on valproate has yellow sclera and vomiting. What should the nurse suspect?',[
 ['Hepatic failure',1,'Life-threatening valproate effect (S22).'],
 ['Expected GI upset',0,'Jaundice is not expected.'],
 ['Phenytoin toxicity',0,'Wrong drug.'],
 ['Dehydration only',0,'Jaundice points to the liver.']],
 'Jaundice = liver.','Ch 53 S22')],
hg:[
MD.hg('valp-g1','b39','Hold valproate: lipase high + back pain',{who:'Ms. Abbott, 31 · absence seizures',med:'Valproate 500 mg PO',data:[['Lipase','480 units/L (0 to 160)','H'],['Pain','Epigastric → back 8/10','H'],['Emesis','×3']],note:''},0,[
 'Pancreatitis signs: stop the drug (S22 black box).',
 'Continuing is life-threatening.',
 'This needs action.',
 'Data, not the order, are the problem.'],'Pancreatitis = stop valproate.','Ch 53 S22'),
MD.hg('valp-g2','b39','Give valproate: level 78, labs normal',{who:'Mr. Baker, 40 · epilepsy',med:'Valproate 500 mg PO BID',data:[['Valproate','78 mcg/mL (50 to 100)'],['ALT','30 units/L (7 to 56)'],['Platelets','210,000/mm³']],note:''},1,[
 'No reason to hold.',
 'Level and labs normal; give.',
 'Nothing needs extra monitoring.',
 'Order appropriate.'],'Normal data = give.','Ch 53 S22'),
MD.hg('valp-g3','b39','Hold valproate: ALT high + jaundice',{who:'Ms. Cruz, 22 · epilepsy',med:'Valproate 250 mg PO',data:[['ALT','420 units/L (7 to 56)','H'],['Bilirubin','3.4 mg/dL (0.1 to 1.2)','H'],['Skin','Yellow']],note:''},0,[
 'Hepatic failure signs (S22).',
 'More drug worsens it.',
 'Needs hold.',
 'Hold first.'],'Liver failure = hold.','Ch 53 S22'),
MD.hg('valp-g4','b39','Clarify valproate: positive pregnancy test',{who:'Ms. Diallo, 25 · new valproate',med:'Valproate 250 mg PO',data:[['hCG','Positive','H'],['Seizures','Controlled on prior AED'],['Platelets','240,000/mm³']],note:''},3,[
 'She still needs seizure control.',
 'Neural tube defect risk (S22).',
 'Monitoring cannot prevent birth defects.',
 'Clarify the order with the provider (S22).'],'Teratogen + pregnancy = clarify.','Ch 53 S22'),
MD.hg('valp-g5','b39','Give and monitor: valproate level 48 (low)',{who:'Mr. Evans, 29 · epilepsy',med:'Valproate 750 mg PO (new higher dose)',data:[['Valproate','48 mcg/mL (50 to 100)','L'],['Seizures','2 this week','H'],['LFTs','Normal']],note:'Provider raised dose.'},2,[
 'Holding raises seizure risk.',
 'Low level = seizure risk (S22).',
 'Give; seizure precautions; recheck level.',
 'Provider already adjusted.'],'Low level + higher dose = give and monitor.','Ch 53 S22')]},

/* ===================== GABAPENTIN ===================== */
{id:'gaba',ch:'50',name:'Gabapentin (GABA analogs)',drugs:'Gabapentin (prototype)',src:'Ch 53 S17–18',
card:{act:'<b>Class:</b> GABA structural analog. <b>MOA:</b> inhibits postsynaptic responses and blocks post-tetanic potentiation → keeps synaptic transmission in check <span class=s>S17</span>. <b>Use:</b> adjunct for partial seizures; postherpetic neuralgia (FDA-approved); off-label: alcohol withdrawal, anxiety, fibromyalgia, neuropathic pain, restless legs, hiccups, cough <span class=s>S17</span>.',
 nurse:['Assess dizziness, somnolence, ataxia: fall precautions <span class=s>S18</span>','Screen mood: suicidal ideation is listed <span class=s>S18</span>','<b>Interactions</b> <b class=std>Std</b>: opioids, alcohol, other CNS depressants → more sedation and respiratory depression; antacids lower absorption (separate 2 h)','<b class=std>Std</b> Renal dosing'],
 hold:['New suicidal thoughts → report <span class=s>S18</span>','<b class=std>Std</b> RR below 12 or excessive sedation with opioids → hold, report','Do not hold for mild dizziness: give, fall precautions'],
 ae:['Dizziness, somnolence, insomnia, ataxia <span class=s>S18</span>','Pruritus, dry mouth, dyspepsia, N/V <span class=s>S18</span>','Suicidal ideation <span class=s>S18</span>'],
 teach:['Do not stop abruptly <span class=s>S18</span>','Take with food to lessen GI upset <span class=s>S18</span>','Avoid driving until response known <b class=std>Std</b>','Avoid alcohol <b class=std>Std</b>']},
basics:[
MD.mc('gaba-b1','b41','Gabapentin guidance: take with food for GI upset','Ms. Fischer, 50, has nausea from gabapentin. What does the nurse advise?',[
 ['Take it with food',1,'S18.'],
 ['Take it on an empty stomach',0,'Increases GI upset.'],
 ['Skip doses when nauseated',0,'Do not stop abruptly.'],
 ['Take with an antacid at the same time',0,'Antacids reduce absorption (Std).']],
 'Simple GI teaching.','Ch 53 S18'),
MD.mc('gaba-b2','b41','Gabapentin guidance: do not stop abruptly','Mr. Garza, 63, wants to stop gabapentin today. Which guidance is correct?',[
 ['Ask the provider about a taper',1,'S18.'],
 ['Stop it if the pain is gone',0,'Abrupt stop risks seizures.'],
 ['Cut to half for 1 day then stop',0,'Not provider directed.'],
 ['Stop it if he feels dizzy',0,'Dizziness is expected.']],
 'Every AED: taper.','Ch 53 S18'),
MD.mc('gaba-b3','b41','Gabapentin FDA uses: adjunct partial seizures + postherpetic neuralgia','Which FDA-approved use fits gabapentin?',[
 ['Postherpetic neuralgia after shingles',1,'S17.'],
 ['Absence seizures',0,'Valproate.'],
 ['MS spasticity',0,'Baclofen.'],
 ['Status epilepticus',0,'Diazepam.']],
 'Know FDA vs off-label.','Ch 53 S17'),
MD.mc('gaba-b4','b41','Gabapentin AE: dizziness, ataxia → fall precautions','Which nursing action addresses gabapentin\'s common effects?',[
 ['Fall precautions',1,'Dizziness, somnolence, ataxia (S18).'],
 ['Monitor blood glucose',0,'Baclofen.'],
 ['Check platelets weekly',0,'Valproate.'],
 ['Daily weights',0,'Not related.']],
 'CNS effects = safety.','Ch 53 S18'),
MD.mc('gaba-b5','b41','Gabapentin: screen for suicidal ideation','Which assessment is part of gabapentin monitoring?',[
 ['Mood changes and suicidal thoughts',1,'S18.'],
 ['Hearing loss',0,'Not listed.'],
 ['Gum overgrowth',0,'Phenytoin.'],
 ['Tyramine intake',0,'MAOI.']],
 'AEDs carry SI warnings.','Ch 53 S18')],
hard:[
MD.sata('gaba-h1','b41','Gabapentin guidance set: food, no abrupt stop, avoid alcohol, caution driving, report SI','Which guidance belongs in gabapentin discharge teaching for Ms. Hall, 57?',[
 ['Take with food',1,'S18.'],
 ['Do not stop abruptly',1,'S18.'],
 ['Avoid alcohol',1,'Std: additive CNS depression.'],
 ['Avoid driving until you know how it affects you',1,'Std: dizziness, somnolence.'],
 ['Report thoughts of self-harm',1,'S18.'],
 ['Double the dose if pain returns',0,'Self-dosing unsafe.'],
 ['Take with antacids to protect the stomach',0,'Antacids reduce absorption (Std).']],
 'Guidance = safety + adherence.','Ch 53 S18; Std'),
MD.mx('gaba-h2','b41','Gabapentin: FDA vs off-label uses','Classify each use.',
 ['FDA-approved','Off-label'],[
 ['Adjunct for partial seizures',0,'S17.'],
 ['Postherpetic neuralgia',0,'S17.'],
 ['Alcohol withdrawal',1,'S17.'],
 ['Restless legs',1,'S17.'],
 ['Fibromyalgia',1,'S17.']],
 'Slide lists both.','Ch 53 S17','Use'),
MD.mc('gaba-h3','b41','Gabapentin + opioid: sedation/RR priority','Mr. Ito, 70, on gabapentin and oxycodone is difficult to arouse, RR 9/min. Priority?',[
 ['Support airway; notify provider',1,'Additive CNS/respiratory depression (Std).'],
 ['Give the next gabapentin dose',0,'Worsens depression.'],
 ['Document as expected',0,'RR 9 is dangerous.'],
 ['Encourage oral fluids',0,'Not priority.']],
 'Airway first.','Std'),
MD.cz('gaba-h4','b41','Gabapentin MOA: blocks post-tetanic potentiation','Complete:',
 'Gabapentin inhibits {0} and blocks {1}.',[
 [['postsynaptic responses',1,'S17.'],['sodium influx',0,'Phenytoin.'],['MAO',0,'Phenelzine.']],
 [['post-tetanic potentiation',1,'S17.'],['dopamine receptors',0,'Haloperidol.'],['acetylcholine',0,'Atropine.']]],
 'Slide wording.','Ch 53 S17'),
MD.mc('gaba-h5','b41','Gabapentin teaching needing correction: "I can stop when pain is gone"','Which statement by Ms. Jung, 66, needs more teaching?',[
 ['"I can stop once the pain is gone."',1,'Do not stop abruptly (S18).'],
 ['"I will take it with a snack."',0,'Correct.'],
 ['"I will be careful getting up."',0,'Correct.'],
 ['"I will avoid wine."',0,'Correct.']],
 'Find the unsafe statement.','Ch 53 S18')],
hg:[
MD.hg('gaba-g1','b41','Give gabapentin with food, mild dizziness',{who:'Mr. Kim, 55 · postherpetic neuralgia',med:'Gabapentin 300 mg PO with lunch',data:[['Dizziness','Mild'],['RR','16/min'],['Mood','Stable']],note:''},2,[
 'Mild dizziness is expected.',
 'Dizziness needs safety follow-up.',
 'Give with food; fall precautions (S18).',
 'Order appropriate.'],'Expected effect = give with safety.','Ch 53 S18'),
MD.hg('gaba-g2','b41','Hold gabapentin: RR 8 with opioid',{who:'Ms. Lopez, 72 · neuropathic pain',med:'Gabapentin 600 mg PO',data:[['RR','8/min','L'],['SpO₂','88%','L'],['Also','Morphine 4 mg IV 1 h ago']],note:''},0,[
 'Respiratory depression; hold and report (Std).',
 'Adds CNS depression.',
 'Needs action.',
 'Hold first.'],'Low RR = hold depressants.','Std'),
MD.hg('gaba-g3','b41','Clarify gabapentin with antacid at same time',{who:'Mr. Moss, 48 · seizures',med:'Gabapentin 300 mg PO with aluminum hydroxide',data:[['Seizures','None'],['RR','18/min'],['GI','Heartburn']],note:''},3,[
 'He needs seizure control.',
 'Antacids reduce gabapentin absorption (Std).',
 'Monitoring will not fix absorption.',
 'Clarify spacing 2 h (Std).'],'Interaction timing = clarify.','Std'),
MD.hg('gaba-g4','b41','Hold gabapentin + report new SI',{who:'Ms. Novak, 34 · partial seizures',med:'Gabapentin 400 mg PO',data:[['Mood','"I want to die"','H'],['Seizures','None'],['RR','16/min']],note:''},0,[
 'Suicidal ideation (S18): safety first, report.',
 'Continue only per provider.',
 'Safety plan first.',
 'Report before giving.'],'SI = safety and report.','Ch 53 S18'),
MD.hg('gaba-g5','b41','Give gabapentin routine',{who:'Mr. Owens, 61 · partial seizures',med:'Gabapentin 300 mg PO TID',data:[['RR','18/min'],['Mood','Stable'],['Gait','Steady']],note:''},1,[
 'No reason to hold.',
 'All data normal.',
 'Nothing specific.',
 'Order fine.'],'Normal = give.','Ch 53 S18')]},

/* ===================== BACLOFEN & MUSCLE RELAXANTS ===================== */
{id:'bacl',ch:'50',name:'Baclofen & skeletal muscle relaxants',drugs:'Baclofen (GABA derivative prototype) · diazepam (muscle relaxant use)',src:'Ch 53 S2, S14, S25–27',
card:{act:'<b>Class:</b> GABA derivative skeletal muscle relaxant. <b>MOA:</b> exact unknown; reduces impulse transmission from spinal cord to skeletal muscle <span class=s>S27</span>. <b>Use:</b> spasticity, mainly in MS <span class=s>S27</span>; relaxants also for SCI, ALS, muscle injury <span class=s>S25</span>.',
 nurse:['Goal: relieve spasm without impairing self-care <span class=s>S26</span>','Monitor BP (hypotension), glucose (hyperglycemia) <span class=s>S27</span>','<b>Contraindicated:</b> hypersensitivity, spasm from rheumatic disorders <span class=s>S27</span>; relaxants avoided with kidney/liver impairment, respiratory depression, clients who must be alert <span class=s>S26</span>','<b>Interactions</b> <b class=std>Std</b>: alcohol, opioids, benzodiazepines → more CNS depression'],
 hold:['Systolic BP below 90 or orthostatic symptoms → hold, report <span class=s>S27</span>','Glucose high → report (may need oral hypoglycemic) <span class=s>S27</span>','Excess sedation, respiratory depression → hold <span class=s>S26</span>','<b class=std>Std</b> Do not stop abruptly: withdrawal seizures, hallucinations'],
 ae:['Transient drowsiness, dizziness, weakness, fatigue, confusion <span class=s>S27</span>','Headache, insomnia <span class=s>S27</span>','Hypotension, urinary frequency <span class=s>S27</span>','Elevated blood sugar <span class=s>S27</span>'],
 teach:['Rise slowly <b class=std>Std</b>','Drowsiness is often transient <span class=s>S27</span>','Diabetes: check glucose more often <span class=s>S27</span>','Avoid alcohol; do not stop abruptly <b class=std>Std</b>']},
basics:[
MD.mc('bacl-b1','b40','Baclofen AE: transient drowsiness','Which baclofen side effect is most common early on?',[
 ['Transient drowsiness',1,'S27.'],
 ['Gingival hyperplasia',0,'Phenytoin.'],
 ['Tinnitus',0,'Aspirin.'],
 ['Photophobia',0,'Atropine drops.']],
 'Know the first-listed effect.','Ch 53 S27'),
MD.mc('bacl-b2','b40','Baclofen AE: elevated blood sugar','Mr. Park, 52, with diabetes starts baclofen. What does the nurse monitor?',[
 ['Blood glucose',1,'Baclofen can raise blood sugar (S27).'],
 ['Platelets',0,'Valproate.'],
 ['Drug level',0,'Not required.'],
 ['ANC',0,'Clozapine.']],
 'Unusual effect = testable.','Ch 53 S27'),
MD.mc('bacl-b3','b40','Baclofen AE: urinary frequency','Which baclofen effect should the nurse expect?',[
 ['Urinary frequency',1,'S27.'],
 ['Urinary retention',0,'Anticholinergic.'],
 ['Polyuria from lithium',0,'Wrong drug.'],
 ['Hematuria',0,'Not listed.']],
 'Frequency vs retention.','Ch 53 S27'),
MD.mc('bacl-b4','b40','Baclofen use: MS spasticity','Which client is the typical baclofen candidate?',[
 ['Ms. Quan, with MS spasticity',1,'S27.'],
 ['Mr. Ruiz, with rheumatic muscle spasm',0,'Contraindicated (S27).'],
 ['Ms. Shah, with absence seizures',0,'Valproate.'],
 ['Mr. Tate, with migraine',0,'Not baclofen.']],
 'Indication + contraindication.','Ch 53 S27'),
MD.mc('bacl-b5','b40','Baclofen AE: hypotension → rise slowly','Which teaching addresses a baclofen effect?',[
 ['Rise slowly from lying or sitting',1,'Hypotension, dizziness (S27).'],
 ['Avoid aged cheese',0,'MAOI.'],
 ['Use sunscreen',0,'Doxycycline.'],
 ['See your dentist',0,'Phenytoin.']],
 'Hypotension = rise slowly.','Ch 53 S27')],
hard:[
MD.sata('bacl-h1','b40','Baclofen side effects list (S27)','Which effects are listed for baclofen?',[
 ['Drowsiness',1,'S27.'],['Hypotension',1,'S27.'],['Urinary frequency',1,'S27.'],['Elevated blood sugar',1,'S27.'],['Confusion',1,'S27.'],['Gingival hyperplasia',0,'Phenytoin.'],['Thrombocytopenia',0,'Valproate.']],
 'Recall the slide list.','Ch 53 S27'),
MD.mx('bacl-h2','b40','Expected baclofen effect vs report','Classify each finding.',
 ['Expected; teach','Report now'],[
 ['Mild drowsiness on day 2',0,'Transient (S27).'],
 ['BP 82/48 mm Hg with fainting',1,'Hypotension severe.'],
 ['Glucose 310 mg/dL (70 to 99)',1,'Hyperglycemia needs treatment (S27).'],
 ['Urinary frequency',0,'Listed (S27).'],
 ['RR 8/min and unresponsive',1,'CNS/respiratory depression (S26).']],
 'Mild/transient vs dangerous.','Ch 53 S26–27','Finding'),
MD.mc('bacl-h3','b40','Baclofen contraindicated: spasm from rheumatic disorder','Which order should the nurse question?',[
 ['Baclofen for muscle spasm from rheumatoid arthritis',1,'Contraindicated (S27).'],
 ['Baclofen for MS spasticity',0,'Indication.'],
 ['Baclofen for spinal cord injury spasticity',0,'Relaxants used (S25).'],
 ['Diazepam for status epilepticus',0,'Indication (S14).']],
 'Contraindications matter.','Ch 53 S27'),
MD.cz('bacl-h4','b40','Baclofen + diabetes: hyperglycemia may need oral hypoglycemic','Complete:',
 'Baclofen can raise {0}, which may require {1}.',[
 [['blood sugar',1,'S27.'],['potassium',0,'No.'],['ammonia',0,'No.']],
 [['an oral hypoglycemic agent',1,'S27.'],['insulin drip',0,'Not stated.'],['stopping baclofen at once',0,'Abrupt stop unsafe (Std).']]],
 'Slide wording.','Ch 53 S27'),
MD.mc('bacl-h4b','b40','Baclofen: needs to be alert = caution','Which client may not be a good candidate for a muscle relaxant?',[
 ['A crane operator who must stay alert',1,'Relaxants avoided in clients who must be alert (S26).'],
 ['A retired client with MS spasticity',0,'Indication.'],
 ['A client with SCI spasticity',0,'Indication.'],
 ['A client with ALS spasticity',0,'Indication.']],
 'Sedation vs job safety.','Ch 53 S26')],
hg:[
MD.hg('bacl-g1','b40','Hold baclofen: BP 84/50 orthostatic',{who:'Ms. Ueno, 45 · MS',med:'Baclofen 10 mg PO',data:[['BP','84/50 mm Hg','L'],['Dizzy','Yes, nearly fell','H'],['Glucose','98 mg/dL']],note:''},0,[
 'Hypotension (S27); hold and report.',
 'Worsens fall risk.',
 'Need to hold.',
 'Data problem.'],'Low BP = hold.','Ch 53 S27'),
MD.hg('bacl-g2','b40','Give baclofen: mild drowsiness',{who:'Mr. Vega, 38 · SCI',med:'Baclofen 5 mg PO TID',data:[['BP','118/72 mm Hg'],['Drowsy','Mild, day 2'],['Glucose','104 mg/dL']],note:''},2,[
 'Mild transient drowsiness is expected.',
 'Needs safety follow-up.',
 'Give; fall precautions (S27).',
 'Order fine.'],'Expected effect = give and monitor.','Ch 53 S27'),
MD.hg('bacl-g3','b40','Give + monitor: baclofen diabetic glucose 210',{who:'Ms. Wade, 60 · MS, type 2 DM',med:'Baclofen 10 mg PO',data:[['Glucose','210 mg/dL (70 to 99)','H'],['BP','124/78 mm Hg'],['Provider','Aware']],note:''},2,[
 'Glucose elevation is managed, not a hold.',
 'Needs follow-up.',
 'Give; recheck glucose (S27).',
 'Provider aware.'],'Known effect, provider aware = give and monitor.','Ch 53 S27'),
MD.hg('bacl-g4','b40','Hold baclofen: RR 9 with lorazepam',{who:'Mr. Xavier, 66 · SCI',med:'Baclofen 20 mg PO',data:[['RR','9/min','L'],['LOC','Hard to arouse','H'],['Also','Lorazepam 2 mg 1 h ago']],note:''},0,[
 'CNS/respiratory depression (S26).',
 'Adds depression.',
 'Act now.',
 'Hold first.'],'Respiratory depression = hold.','Ch 53 S26'),
MD.hg('bacl-g5','b40','Clarify baclofen for rheumatic spasm',{who:'Ms. Yates, 58 · rheumatoid arthritis spasm',med:'Baclofen 5 mg PO TID',data:[['BP','122/78 mm Hg'],['Pain','6/10'],['Dx','RA flare']],note:''},3,[
 'She needs relief.',
 'Contraindicated (S27).',
 'Monitoring does not fix it.',
 'Clarify (S27).'],'Contraindication = clarify.','Ch 53 S27')]}
);
MEDS.filter(c=>c.ch==='50').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));
