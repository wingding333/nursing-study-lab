/* Medication drills — slot '21' = Eye, Ear & Skin: Ch 59 eye, Ch 60 ear, Ch 61 skin. Slide refs = those decks.
   Std = standard nursing knowledge (not on slides). Pool angle: bedside administration, hold/give decisions, order checks. */
MEDS.push(
/* ===================== GLAUCOMA DROPS ===================== */
{id:'glau',ch:'21',name:'Glaucoma eye drops',drugs:'Bimatoprost (prostaglandin analog) · timolol (beta blocker) · brimonidine (alpha2 agonist) · pilocarpine (cholinergic)',src:'Ch 59 S4, S6–9, S12',
card:{act:'Glaucoma = optic nerve damage + visual field changes from high IOP (normal below 21 mm Hg) <span class=s>S4</span>. <b>Bimatoprost</b> (prostaglandin analog, most prescribed): lowers IOP by <b>increasing aqueous humor outflow</b> <span class=s>S6</span>. <b>Timolol</b> (beta blocker): <b>reduces aqueous production</b> and increases outflow <span class=s>S7</span>. <b>Brimonidine</b> (alpha2 agonist): reduces production, increases outflow <span class=s>S8</span>. <b>Pilocarpine</b> (cholinergic): miosis <span class=s>S9</span>.',
 nurse:['<b>Timolol contraindicated/caution (blueprint #16):</b> clients with respiratory (asthma, COPD) or cardiac disease (bradycardia, heart block, HF): systemic beta blockade <span class=s>S7</span>','Bimatoprost: avoid in pregnancy (miscarriage, anomalies) <span class=s>S6</span>','Brimonidine: not with MAOI in last 14 days or severe CV disease <span class=s>S8</span>','Punctal (nasolacrimal) occlusion lowers systemic absorption <span class=s>S12</span>; wait 5–10 min between drop types <span class=s>S12</span>','<b>Interactions</b> <b class=std>Std</b>: timolol + oral beta blockers or verapamil/diltiazem → additive bradycardia'],
 hold:['Timolol: HR below 60, wheezing, new HF signs → hold, report <span class=s>S7</span> <b class=std>Std</b>','Bimatoprost: positive pregnancy test → clarify <span class=s>S6</span>','Pilocarpine: sudden flashes/floaters (retinal detachment) → report <span class=s>S9</span>'],
 ae:['Bimatoprost: iris/eyelid hyperpigmentation, longer lashes, photophobia, pain, tearing <span class=s>S6</span>','Timolol: burning, stinging; systemic effects in heart/lung disease <span class=s>S7</span>','Brimonidine: BP changes, bradycardia, pruritus 10–20% <span class=s>S8</span>','Pilocarpine: burning, lens opacity, retinal detachment, salivation <span class=s>S9</span>'],
 teach:['Bimatoprost may permanently darken a light iris <span class=s>S6</span> <b class=std>Std</b>','Press inner corner of eye 1–2 min after each drop <span class=s>S5, S12</span>','Space different drops 5–10 min <span class=s>S12</span>','Lifelong therapy; untreated glaucoma causes blindness <span class=s>S4</span>']},
basics:[
MD.mc('glau-b1','b15','Bimatoprost MOA: increases aqueous humor outflow','Ms. Akande, 64, asks how bimatoprost lowers her eye pressure. Which explanation is accurate?',[
 ['It helps fluid drain out of the eye faster',1,'Slide 6: bimatoprost increases outflow of aqueous humor, lowering IOP.'],
 ['It makes the eye produce less fluid',0,'Reduced production is how timolol mainly works (S7).'],
 ['It constricts the pupil to open the drainage angle',0,'Miosis is pilocarpine\'s mechanism (S9).'],
 ['It blocks acetylcholine to relax the pupil',0,'That is atropine (S5), which can raise IOP.']],
 'Outflow (prostaglandin) vs production (beta blocker).','Ch 59 S6'),
MD.mc('glau-b2','b16','Timolol contraindicated: asthma','Which client should the nurse question a timolol eye drop prescription for?',[
 ['Mr. Bello, 58, with moderate persistent asthma',1,'Systemic beta blockade from timolol can cause bronchospasm; respiratory disease limits use (S7).'],
 ['Ms. Carver, 70, with bilateral cataracts and mild glare',0,'Cataracts do not limit timolol.'],
 ['Mr. Dunn, 61, with type 2 diabetes',0,'Diabetes needs hypoglycemia awareness (Std) but the slide focus is heart and lung disease.'],
 ['Ms. Eze, 66, with osteoarthritis of both hips',0,'Not relevant.']],
 'Beta blocker drops still reach the lungs and heart.','Ch 59 S7'),
MD.mc('glau-b3','b16','Timolol contraindicated: bradycardia / heart block','A nurse reviews history before giving timolol 0.5% drops. Which finding is the concern?',[
 ['Second-degree heart block, HR 48/min',1,'Cardiac disease limits timolol (S7); beta blockade slows HR further (Std).'],
 ['BP 128/82 mm Hg',0,'Normal.'],
 ['History of myopia',0,'Refractive errors are not relevant (S4).'],
 ['Seasonal allergies',0,'Not relevant.']],
 'Ask: heart rate and conduction before a beta blocker.','Ch 59 S7; Std'),
MD.mc('glau-b4','b15','Bimatoprost class: prostaglandin analog (most prescribed)','Which class does bimatoprost belong to?',[
 ['Prostaglandin analog',1,'S6.'],
 ['Beta-adrenergic blocker',0,'Timolol.'],
 ['Alpha2-adrenergic agonist',0,'Brimonidine.'],
 ['Cholinergic agonist',0,'Pilocarpine.']],
 'Class name predicts MOA.','Ch 59 S6'),
MD.mc('glau-b5','b15','Bimatoprost MOA side note: lash growth via hair growth phase','Ms. Flores notices longer eyelashes on bimatoprost. Which statement explains this?',[
 ['It lengthens the growth phase of lash hairs',1,'Topical bimatoprost increases duration of lashes in growth phase (S6).'],
 ['It is an allergic reaction',0,'Not allergy.'],
 ['It signals toxicity',0,'Not toxicity.'],
 ['It is from reduced aqueous production',0,'That is timolol\'s main action.']],
 'Same drug, second action.','Ch 59 S6')],
hard:[
MD.sata('glau-h1','b16','Timolol: who to question — asthma, COPD, bradycardia, heart block, HF','For which clients should the nurse contact the provider before starting timolol drops?',[
 ['Client with COPD',1,'Respiratory disease (S7).'],
 ['Client with HR 50/min',1,'Cardiac (S7; Std).'],
 ['Client with decompensated HF',1,'Cardiac disease (S7).'],
 ['Client with asthma',1,'Respiratory (S7).'],
 ['Client with open-angle glaucoma only',0,'Indication.'],
 ['Client with ocular hypertension',0,'Indication.'],
 ['Client with presbyopia',0,'Not relevant.']],
 'Systemic beta-blockade risks.','Ch 59 S7'),
MD.mx('glau-h2','b15','Glaucoma drop MOA matrix','Specify each drug\'s main mechanism.',
 ['Increases outflow','Reduces production + increases outflow','Causes miosis'],[
 ['Bimatoprost',0,'S6.'],
 ['Timolol',1,'S7.'],
 ['Brimonidine',1,'S8.'],
 ['Pilocarpine',2,'S9.']],
 'Know which lowers production.','Ch 59 S6–9','Drug'),
MD.mc('glau-h3','b16','Timolol + wheeze after drops → hold, report','After starting timolol, Ms. Gale, 59, reports wheezing. Priority?',[
 ['Hold the drops and notify the provider',1,'Systemic beta blockade causing bronchospasm (S7).'],
 ['Use punctal occlusion next time and continue',0,'Occlusion helps but she already has a reaction.'],
 ['Give with an antihistamine',0,'Not the issue.'],
 ['Reassure; burning is expected',0,'Burning is expected; wheezing is not.']],
 'Expected local vs systemic red flag.','Ch 59 S7'),
MD.cz('glau-h4','b15','Bimatoprost: increases outflow; side effect iris darkening','Complete:',
 'Bimatoprost lowers IOP by {0}; a teaching point is {1}.',[
 [['increasing aqueous humor outflow',1,'S6.'],['blocking beta receptors',0,'Timolol.'],['constricting the pupil',0,'Pilocarpine.']],
 [['possible darkening of the iris',1,'S6.'],['slow heart rate',0,'Timolol.'],['dry mouth',0,'Atropine (systemic).']]],
 'MOA plus key teaching.','Ch 59 S6'),
MD.mc('glau-h5','b15','Brimonidine: no MAOI within 14 days','Which order should the nurse question?',[
 ['Brimonidine for a client who took phenelzine 7 days ago',1,'MAOI in last 14 days contraindicated (S8).'],
 ['Bimatoprost for open-angle glaucoma',0,'Indication.'],
 ['Timolol for ocular hypertension in a client with normal HR',0,'Appropriate.'],
 ['Pilocarpine for angle-closure glaucoma',0,'Indication (S9).']],
 'Look for the drug interaction.','Ch 59 S8')],
hg:[
MD.hg('glau-g1','b16','Hold timolol: HR 46',{who:'Mr. Hart, 72 · open-angle glaucoma',med:'Timolol 0.5% 1 drop each eye',data:[['HR','46/min','L'],['BP','100/60 mm Hg','L'],['Dizzy','Yes','H']],note:''},0,[
 'Bradycardia and hypotension: hold, report (S7; Std).',
 'Further beta blockade risks worse bradycardia.',
 'Needs hold.',
 'Hold first.'],'Slow HR + beta blocker = hold.','Ch 59 S7'),
MD.hg('glau-g2','b15','Give bimatoprost',{who:'Ms. Iqbal, 67 · glaucoma',med:'Bimatoprost 0.01% 1 drop at bedtime',data:[['IOP','26 mm Hg (below 21)','H'],['Iris','Slight darkening'],['Pregnant','No']],note:''},1,[
 'No reason to hold.',
 'High IOP is the indication; iris darkening is expected (S6).',
 'No extra monitoring needed.',
 'Order fine.'],'Indication + expected effect = give.','Ch 59 S6'),
MD.hg('glau-g3','b16','Clarify timolol: asthma history',{who:'Mr. Jones, 55 · asthma, glaucoma',med:'Timolol 0.25% 1 drop BID (new)',data:[['Peak flow','60% of best','L'],['HR','74/min'],['SpO₂','94%']],note:''},3,[
 'He still needs IOP control.',
 'Respiratory disease limits timolol (S7).',
 'Monitoring does not prevent bronchospasm.',
 'Clarify for another class (S7).'],'Contraindicated class = clarify.','Ch 59 S7'),
MD.hg('glau-g4','b15','Clarify bimatoprost: pregnant',{who:'Ms. Kerr, 33 · ocular hypertension, 10 weeks pregnant',med:'Bimatoprost 0.01% at bedtime',data:[['IOP','24 mm Hg','H'],['hCG','Positive','H'],['HR','80/min']],note:''},3,[
 'IOP still needs treatment.',
 'Pregnancy risk (S6).',
 'Cannot monitor away risk.',
 'Clarify (S6).'],'Pregnancy risk = clarify.','Ch 59 S6'),
MD.hg('glau-g5','b16','Give + monitor timolol: HR 62 borderline',{who:'Mr. Lee, 69 · glaucoma',med:'Timolol 0.5% 1 drop BID',data:[['HR','62/min'],['Lungs','Clear'],['BP','118/70 mm Hg']],note:''},2,[
 'HR above 60 is acceptable.',
 'Borderline HR needs follow-up.',
 'Give with punctal occlusion; recheck HR (S12; Std).',
 'Order fine.'],'Borderline = give and monitor.','Ch 59 S7, S12')]},

/* ===================== ATROPINE EYE DROPS ===================== */
{id:'atro',ch:'21',name:'Atropine eye drops (anticholinergic)',drugs:'Atropine sulfate ophthalmic (prototype mydriatic/cycloplegic)',src:'Ch 59 S2, S5, S12',
card:{act:'<b>Class:</b> anticholinergic. <b>MOA:</b> blocks acetylcholine → mydriasis (pupil dilation) and cycloplegia <span class=s>S5</span>. <b>Use:</b> inflammation of iris/uveal tract (uveitis), refraction measurement <span class=s>S5</span>.',
 nurse:['<b>Proper administration (blueprint #14):</b> instill into conjunctival sac, then <b>press on the lacrimal sac 1–2 min</b> (nasolacrimal occlusion) to prevent systemic absorption <span class=s>S5</span>','Wait 5–10 min between different drops <span class=s>S12</span>','Absorption increases with hyperemia/inflammation <span class=s>S12</span>','<b class=std>Std</b> Contraindicated: angle-closure glaucoma (dilation blocks drainage)','<b class=std>Std</b> Systemic anticholinergic signs: dry mouth, flushing, tachycardia, fever, confusion (especially children, older adults)'],
 hold:['<b class=std>Std</b> Narrow/angle-closure glaucoma, eye pain with halos → hold, report','<b class=std>Std</b> Tachycardia, flushing, confusion → hold (systemic toxicity)','Stinging, photophobia, blurred vision are expected: do not hold <span class=s>S5</span>'],
 ae:['Stinging <span class=s>S5</span>','Photophobia <span class=s>S5</span>','Blurred vision (diminishes over time) <span class=s>S5</span>','<b class=std>Std</b> Systemic: dry mouth, tachycardia, flushing'],
 teach:['Wear sunglasses (photophobia) <span class=s>S5</span>','Do not drive while vision is blurred <b class=std>Std</b>','Effects diminish over time <span class=s>S5</span>','Press inner corner of eye 1–2 min after drops <span class=s>S5</span>']},
basics:[
MD.mc('atro-b1','b14','Atropine drops: press lacrimal sac 1–2 min','After instilling atropine drops for Mr. Mendez, 40, what does the nurse do next?',[
 ['Press the lacrimal sac for 1–2 minutes',1,'Nasolacrimal occlusion prevents systemic absorption (S5).'],
 ['Have him blink rapidly several times',0,'Blinking pumps drug into the duct.'],
 ['Rub the closed eyelid gently',0,'Rubbing can irritate and spread drug.'],
 ['Rinse the eye with sterile saline',0,'Washes the drug out.']],
 'Occlusion = fewer systemic effects.','Ch 59 S5'),
MD.mc('atro-b2','b18','Atropine side effect: photophobia → sunglasses','Ms. Nash says light hurts after atropine drops. Teaching?',[
 ['Wear sunglasses; it improves over time',1,'S5.'],
 ['Stop the drops',0,'Expected effect.'],
 ['Patch both eyes',0,'Not indicated.'],
 ['Use the drops only at night',0,'Not per order.']],
 'Expected = teach, not stop.','Ch 59 S5'),
MD.mc('atro-b3','b18','Atropine side effect: blurred vision diminishes','Which teaching about blurred vision after atropine is accurate?',[
 ['It is expected and lessens over time',1,'S5.'],
 ['It means retinal detachment',0,'Pilocarpine risk.'],
 ['It is permanent',0,'It diminishes.'],
 ['It means infection',0,'No.']],
 'Know which effects are temporary.','Ch 59 S5'),
MD.mc('atro-b4','b14','Atropine MOA: blocks ACh → mydriasis','What effect does the nurse expect from atropine eye drops?',[
 ['Pupil dilation',1,'Mydriasis (S5).'],
 ['Pupil constriction',0,'Miosis = pilocarpine.'],
 ['Lower IOP',0,'Atropine can raise IOP in narrow angles (Std).'],
 ['Increased tears',0,'Not expected.']],
 'Anticholinergic = dilation.','Ch 59 S2, S5'),
MD.mc('atro-b5','b14','Atropine: multiple drops wait 5–10 min','Mr. Ortiz has atropine and dexamethasone drops due now. How should the nurse give them?',[
 ['Wait 5–10 minutes between the two drops',1,'S12.'],
 ['Give both at once',0,'Second washes out first.'],
 ['Wait 1 hour',0,'Unneeded.'],
 ['Mix them in one bottle',0,'Never mix.']],
 'Space different drops.','Ch 59 S12')],
hard:[
MD.sata('atro-h1','b14','Atropine eye drop administration steps','Which steps are correct for instilling atropine drops?',[
 ['Perform hand hygiene and check the eye (right/left)',1,'Std.'],
 ['Pull lower lid down to form a pocket',1,'Std.'],
 ['Avoid touching the dropper to the eye',1,'Std: contamination.'],
 ['Apply pressure to the inner canthus for 1–2 minutes',1,'S5.'],
 ['Wait 5–10 minutes before a different drop',1,'S12.'],
 ['Instill directly onto the cornea',0,'Use conjunctival sac (Std).'],
 ['Have the client squeeze eyes shut tightly',0,'Squeezing expels the drug (Std).']],
 'Technique + occlusion.','Ch 59 S5, S12; Std'),
MD.mx('atro-h2','b18','Atropine: expected vs report','Classify each finding.',
 ['Expected; teach','Report'],[
 ['Stinging on instillation',0,'S5.'],
 ['Light sensitivity',0,'S5.'],
 ['HR 128/min, flushed, confused (child)',1,'Systemic toxicity (Std).'],
 ['Blurred vision',0,'S5.'],
 ['Severe eye pain with halos',1,'Possible angle closure (Std).']],
 'Local expected vs systemic/acute.','Ch 59 S5; Std','Finding'),
MD.mc('atro-h3','b14','Atropine: question order in angle-closure glaucoma','Which order should the nurse question?',[
 ['Atropine for angle-closure glaucoma',1,'Dilation blocks drainage (Std).'],
 ['Atropine for acute uveitis',0,'Indication (S5).'],
 ['Atropine before refraction',0,'Indication (S5).'],
 ['Pilocarpine for angle-closure',0,'Indication (S9).']],
 'Dilator vs narrow angle.','Std; Ch 59 S5, S9'),
MD.cz('atro-h4','b18','Atropine teaching: sunglasses; no driving until vision clears','Complete:',
 'Because atropine causes {0}, the client should {1}.',[
 [['photophobia and blurred vision',1,'S5.'],['miosis',0,'Opposite.'],['tearing',0,'Bimatoprost.']],
 [['wear sunglasses and avoid driving until vision clears',1,'S5; Std.'],['stop the drug',0,'Expected effect.'],['patch the eye',0,'Not needed.']]],
 'Effect → teaching.','Ch 59 S5'),
MD.mc('atro-h5','b18','Atropine teaching needing correction','Which statement shows more teaching is needed?',[
 ['"If my vision is blurry, I will stop the drops."',1,'Blurring is expected and diminishes (S5).'],
 ['"I will wear sunglasses."',0,'Correct.'],
 ['"I will press the corner of my eye."',0,'Correct.'],
 ['"I will not drive until I see clearly."',0,'Correct.']],
 'Find the unsafe plan.','Ch 59 S5')],
hg:[
MD.hg('atro-g1','b14','Give atropine with occlusion',{who:'Mr. Price, 50 · uveitis',med:'Atropine 1% 1 drop right eye',data:[['HR','76/min'],['Eye','Red, painful (uveitis)'],['Glaucoma','None']],note:''},1,[
 'No reason to hold.',
 'Indication; give with lacrimal pressure (S5).',
 'Nothing special.',
 'Order fine.'],'Indication = give with technique.','Ch 59 S5'),
MD.hg('atro-g2','b14','Hold atropine: tachycardia + flushing child',{who:'Lily R., 6 · refraction exam',med:'Atropine 0.5% 1 drop each eye',data:[['HR','150/min','H'],['Skin','Flushed, hot','H'],['Temp','38.6 °C (101.5 °F)','H']],note:''},0,[
 'Systemic anticholinergic toxicity (Std); hold, report.',
 'More drug worsens it.',
 'Act now.',
 'Hold first.'],'Systemic signs = hold.','Std'),
MD.hg('atro-g3','b18','Give atropine: photophobia only',{who:'Ms. Quill, 45 · uveitis',med:'Atropine 1% 1 drop left eye',data:[['Eye','Light sensitive'],['Vision','Blurred'],['HR','80/min']],note:''},2,[
 'Expected effects.',
 'Needs teaching.',
 'Give; teach sunglasses (S5).',
 'Fine.'],'Expected effect = give + teach.','Ch 59 S5'),
MD.hg('atro-g4','b14','Clarify atropine in narrow-angle glaucoma',{who:'Mr. Rao, 68 · narrow-angle glaucoma',med:'Atropine 1% 1 drop',data:[['IOP','28 mm Hg','H'],['Eye pain','Halos','H'],['HR','82/min']],note:''},3,[
 'Hold alone leaves no plan.',
 'Risk of angle closure (Std).',
 'Cannot monitor away.',
 'Clarify (Std).'],'Narrow angle + dilator = clarify.','Std'),
MD.hg('atro-g5','b14','Clarify atropine drops ordered for wrong eye',{who:'Ms. Sato, 52 · uveitis left eye',med:'Atropine 1% right eye',data:[['Eye','Left red, painful'],['Right','Normal'],['HR','78/min']],note:''},3,[
 'She needs treatment.',
 'Right eye normal.',
 'Monitoring will not fix wrong site.',
 'Clarify eye (Std).'],'Wrong site = clarify.','Std')]},

/* ===================== EYE INFECTIONS & INFLAMMATION ===================== */
{id:'eyeinf',ch:'21',name:'Eye anti-infectives & steroids',drugs:'Ciprofloxacin ophthalmic (fluoroquinolone) · dexamethasone ophthalmic (corticosteroid)',src:'Ch 59 S4, S10–12',
card:{act:'<b>Ciprofloxacin ophthalmic</b> (fluoroquinolone): most commonly prescribed for <b>bacterial conjunctivitis</b> and corneal ulcers <span class=s>S10</span>; bactericidal <b class=std>Std</b>. <b>Dexamethasone</b>: reduces inflammation in allergic conjunctivitis and iritis <span class=s>S11</span>.',
 nurse:['<b>Bacterial conjunctivitis treatment (blueprint #17):</b> topical antibiotic drops such as ciprofloxacin <span class=s>S10</span>','Hand hygiene; separate towels; no eye makeup sharing <b class=std>Std</b>','<b>Interactions:</b> with other fluoroquinolones → hypersensitivity, tendon inflammation/rupture <span class=s>S10</span>','Dexamethasone: monitor IOP <span class=s>S11</span>'],
 hold:['Hives, swelling → stop (hypersensitivity) <span class=s>S10</span>','Heel/calf pain on combined fluoroquinolones → report <span class=s>S10</span>','Dexamethasone: rising IOP or vision change → report <span class=s>S11</span>'],
 ae:['Cipro: hypersensitivity, tendon inflammation, superinfection <span class=s>S10</span>','Dexamethasone: blurred vision, increased IOP <span class=s>S11</span>'],
 teach:['Use full course <b class=std>Std</b>','Do not touch tip to eye <b class=std>Std</b>','Wash hands; do not share towels <b class=std>Std</b>','Space drops 5–10 min <span class=s>S12</span>']},
basics:[
MD.mc('eyeinf-b1','b17','Bacterial conjunctivitis Rx: ciprofloxacin ophthalmic','Ms. Tate, 22, has purulent eye discharge from bacterial conjunctivitis. Which drug does the nurse expect?',[
 ['Ciprofloxacin ophthalmic drops',1,'Most commonly prescribed for bacterial conjunctivitis (S10).'],
 ['Dexamethasone drops alone',0,'Steroid for allergic conjunctivitis (S11).'],
 ['Atropine drops',0,'Uveitis (S5).'],
 ['Timolol drops',0,'Glaucoma (S7).']],
 'Bacteria = antibiotic.','Ch 59 S10'),
MD.mc('eyeinf-b2','b17','Dexamethasone eye = allergic conjunctivitis, not bacterial','Which condition is dexamethasone eye drops used for?',[
 ['Allergic conjunctivitis',1,'S11.'],
 ['Bacterial conjunctivitis alone',0,'Antibiotic (S10).'],
 ['Open-angle glaucoma',0,'Steroids can raise IOP.'],
 ['Refraction exam',0,'Atropine.']],
 'Allergic vs bacterial.','Ch 59 S10–11'),
MD.mc('eyeinf-b3','b17','Cipro ophthalmic: also corneal ulcers','Besides bacterial conjunctivitis, ciprofloxacin drops treat:',[
 ['Corneal ulcers',1,'S10.'],
 ['Presbyopia',0,'Refractive.'],
 ['Glaucoma',0,'No.'],
 ['Cataracts',0,'No.']],
 'Know both slide uses.','Ch 59 S10'),
MD.mc('eyeinf-b4','b17','Bacterial conjunctivitis teaching: hand hygiene, no sharing towels','Which teaching for bacterial conjunctivitis is a priority?',[
 ['Wash hands and do not share towels',1,'Prevents spread (Std).'],
 ['Wear contacts during treatment',0,'Avoid (Std).'],
 ['Stop drops once redness fades',0,'Full course (Std).'],
 ['Use a steroid drop instead',0,'Not for bacterial.']],
 'Contagious = infection control.','Std'),
MD.mc('eyeinf-b5','b17','Dexamethasone eye AE: increased IOP','What should the nurse monitor with dexamethasone eye drops?',[
 ['Intraocular pressure',1,'S11.'],
 ['Blood glucose',0,'Not slide focus.'],
 ['Platelets',0,'No.'],
 ['Hearing',0,'No.']],
 'Steroid eye drops raise IOP.','Ch 59 S11')],
hard:[
MD.sata('eyeinf-h1','b17','Bacterial conjunctivitis care set','Which belong in care for Mr. Ueda, 30, with bacterial conjunctivitis?',[
 ['Ciprofloxacin ophthalmic as ordered',1,'S10.'],
 ['Hand hygiene before/after drops',1,'Std.'],
 ['Discard eye makeup used during infection',1,'Std.'],
 ['Do not touch dropper tip to eye',1,'Std.'],
 ['Complete the full course',1,'Std.'],
 ['Share drops with family members who get red eyes',0,'Never share.'],
 ['Apply dexamethasone instead of the antibiotic',0,'Not for bacterial.']],
 'Treat + prevent spread.','Ch 59 S10; Std'),
MD.mx('eyeinf-h2','b17','Drug for each eye condition','Match the drug class to each condition.',
 ['Fluoroquinolone (cipro)','Corticosteroid (dexamethasone)','Anticholinergic (atropine)'],[
 ['Bacterial conjunctivitis',0,'S10.'],
 ['Allergic conjunctivitis',1,'S11.'],
 ['Uveitis needing pupil dilation',2,'S5.'],
 ['Corneal ulcer',0,'S10.'],
 ['Iritis inflammation',1,'S11.']],
 'Know the condition-drug pairs.','Ch 59 S5, S10–11','Condition'),
MD.mc('eyeinf-h3','b17','Cipro + oral levofloxacin: tendon pain → report','Mr. Vance on cipro eye drops and oral levofloxacin reports heel pain. Priority?',[
 ['Report possible tendon inflammation',1,'Combined fluoroquinolones → tendon rupture risk (S10).'],
 ['Give an NSAID and continue',0,'Masks a risk.'],
 ['Encourage running to stretch',0,'Could rupture.'],
 ['Ignore; eye drops are local',0,'Combined risk is on the slide.']],
 'Same-class stacking.','Ch 59 S10'),
MD.cz('eyeinf-h4','b17','Bacterial conjunctivitis: cipro; allergic: dexamethasone','Complete:',
 'Bacterial conjunctivitis is treated with {0}; allergic conjunctivitis is treated with {1}.',[
 [['ciprofloxacin drops',1,'S10.'],['dexamethasone drops',0,'Allergic.'],['pilocarpine',0,'Glaucoma.']],
 [['dexamethasone drops',1,'S11.'],['ciprofloxacin drops',0,'Bacterial.'],['bimatoprost',0,'Glaucoma.']]],
 'Pair cause with drug.','Ch 59 S10–11'),
MD.mc('eyeinf-h5','b17','Cipro drops: superinfection signs','Which finding after 10 days of cipro drops suggests superinfection?',[
 ['New white plaques, more discharge',1,'Superinfection (S10).'],
 ['Less redness than on day 1',0,'Improvement.'],
 ['Mild stinging with each drop',0,'Expected.'],
 ['Clear, watery tears in the morning',0,'Normal.']],
 'New infection signs during antibiotics.','Ch 59 S10')],
hg:[
MD.hg('eyeinf-g1','b17','Give cipro eye drops',{who:'Ms. Wong, 27 · bacterial conjunctivitis',med:'Ciprofloxacin 0.3% 2 drops q4h',data:[['Discharge','Purulent'],['Allergies','None'],['Temp','37 °C (98.6 °F)']],note:''},1,[
 'No reason to hold.',
 'Indication (S10).',
 'Nothing special.',
 'Fine.'],'Indication = give.','Ch 59 S10'),
MD.hg('eyeinf-g2','b17','Hold cipro: hives after dose',{who:'Mr. Xu, 35 · corneal ulcer',med:'Ciprofloxacin 0.3% 1 drop',data:[['Skin','Hives, lip swelling','H'],['RR','22/min','H'],['SpO₂','95%']],note:''},0,[
 'Hypersensitivity (S10); hold, report.',
 'Unsafe.',
 'Act.',
 'Hold.'],'Allergy = hold.','Ch 59 S10'),
MD.hg('eyeinf-g3','b17','Clarify dexamethasone only for bacterial',{who:'Ms. Yoon, 24 · bacterial conjunctivitis',med:'Dexamethasone 0.1% 1 drop QID (no antibiotic)',data:[['Discharge','Thick yellow','H'],['IOP','16 mm Hg'],['Culture','Staph aureus']],note:''},3,[
 'She needs treatment.',
 'Steroid alone does not treat bacteria (S10–11).',
 'Monitoring does not fix.',
 'Clarify for an antibiotic.'],'Wrong drug for cause = clarify.','Ch 59 S10–11'),
MD.hg('eyeinf-g4','b17','Give + monitor dexamethasone: IOP 20',{who:'Mr. Zeller, 58 · iritis',med:'Dexamethasone 0.1% 1 drop QID',data:[['IOP','20 mm Hg (below 21)'],['Vision','Slight blur'],['Eye','Inflamed']],note:''},2,[
 'Within range.',
 'Needs follow-up.',
 'Give; recheck IOP (S11).',
 'Fine.'],'Near limit = give and monitor.','Ch 59 S11'),
MD.hg('eyeinf-g5','b17','Hold dexamethasone: IOP 30',{who:'Ms. Adams, 61 · allergic conjunctivitis',med:'Dexamethasone 0.1% 1 drop',data:[['IOP','30 mm Hg (below 21)','H'],['Vision','Blurred','H'],['Pain','Mild']],note:''},0,[
 'Increased IOP (S11).',
 'Worsens IOP.',
 'Needs hold.',
 'Hold first.'],'High IOP on steroid = hold.','Ch 59 S11')]},

/* ===================== EAR DRUGS ===================== */
{id:'otic',ch:'21',name:'Ear infection drugs',drugs:'Neomycin–polymyxin B–hydrocortisone otic · ciprofloxacin (necrotizing otitis externa) · amoxicillin (otitis media) · cephalosporins (PCN allergy) · adjuvants: aspirin, acetaminophen, ibuprofen',src:'Ch 60 S2–11',
card:{act:'<b>Otitis externa:</b> topical agents first <span class=s>S5</span>; <b>neomycin (aminoglycoside)–polymyxin B–hydrocortisone</b> (2 antibiotics + steroid) for acute external otitis from Pseudomonas, Proteus, Staph aureus <span class=s>S6</span>. <b>Necrotizing otitis externa:</b> ciprofloxacin IV then PO <span class=s>S8</span>. <b>Otitis media:</b> oral <b>amoxicillin</b> is drug of choice (bactericidal, blocks cell wall synthesis); cephalosporins if PCN-allergic <span class=s>S5, S9</span>.',
 nurse:['Neo-poly-HC: <b>fungal infection is a contraindication</b> <span class=s>S6</span>; <b class=std>Std</b> check TM intact (neomycin ototoxic)','Amoxicillin: ask about penicillin allergy <span class=s>S5, S9</span>','Cipro black box: tendinitis/rupture, neuropathy, CNS (seizures, psychosis, SI), worsens myasthenia gravis, QT prolongation <span class=s>S8</span>','<b>Interactions</b> <b class=std>Std</b>: cipro + antacids/iron/calcium lowers absorption; + QT drugs; + steroids raises tendon risk','Risk factors for otitis externa: moisture, swimming without earplugs, hearing aids, earbuds <span class=s>S2</span>'],
 hold:['Cipro: tendon pain/swelling → stop, rest limb, report <span class=s>S8</span>','Cipro: muscle weakness in MG, palpitations/QT → report <span class=s>S8</span>','Amoxicillin: hives, wheeze → stop (hypersensitivity) <span class=s>S9</span>','Neo-poly-HC: fungal signs or perforated TM → clarify <span class=s>S6</span> <b class=std>Std</b>'],
 ae:['Neo-poly-HC: burning, stinging <span class=s>S6</span>','Cipro: N/V, cramping, photosensitivity; tendon rupture, neuropathy, seizures <span class=s>S8</span>','Amoxicillin: rash, glossitis, stomatitis, gastritis, sore throat, N/V/D, superinfection; hypersensitivity common <span class=s>S9</span>'],
 teach:['Take entire anti-infective course <span class=s>S11</span>','Earplugs when swimming; dry ears carefully; nothing in the ear <span class=s>S11</span>','Cipro: sunscreen; report tendon pain at once <span class=s>S8</span>','Warm otic drops to body temp; pull pinna up and back in adults <b class=std>Std</b>']},
basics:[
MD.mc('otic-b1','b11','Neo-poly-HC: why — acute otitis externa (Pseudomonas, Proteus, Staph)','Why is neomycin–polymyxin B–hydrocortisone ordered for Ms. Baird, 19, a swimmer?',[
 ['To treat bacterial otitis externa and swelling',1,'Two antibiotics plus a steroid for acute external otitis (S6).'],
 ['To treat otitis media systemically',0,'Amoxicillin PO (S5).'],
 ['To treat a fungal ear infection',0,'Fungal infection is a contraindication (S6).'],
 ['To dry the ear canal before each swim',0,'Not its purpose.']],
 'Combination = each part has a job.','Ch 60 S6'),
MD.mc('otic-b2','b12','Amoxicillin side effects: rash, GI, superinfection','Which is an expected amoxicillin side effect to teach about?',[
 ['Nausea and loose stools',1,'N/V/D (S9).'],
 ['Tendon rupture',0,'Cipro.'],
 ['Hearing loss',0,'Not listed.'],
 ['Photophobia',0,'Atropine.']],
 'Know amoxicillin\'s list.','Ch 60 S9'),
MD.mc('otic-b3','b13','Otitis media: oral amoxicillin; externa: topical','Which treatment matches otitis media in Liam, 3?',[
 ['Oral amoxicillin',1,'Drug of choice (S5).'],
 ['Neomycin–polymyxin B–hydrocortisone drops',0,'Otitis externa (S6).'],
 ['IV ciprofloxacin',0,'Necrotizing otitis externa (S8).'],
 ['Ear irrigation only',0,'Not slide treatment.']],
 'Middle ear = systemic; outer ear = topical.','Ch 60 S5'),
MD.mc('otic-b4','b10','Cipro side effect: tendon pain → stop, report','Mr. Cho, 67, on ciprofloxacin reports Achilles pain. Teaching?',[
 ['Rest the leg and call the provider now',1,'Black box tendinitis/rupture (S8).'],
 ['Stretch the tendon more each morning',0,'Could rupture.'],
 ['Take ibuprofen and keep taking cipro',0,'Masks.'],
 ['It is expected; ignore',0,'Black box.']],
 'Tendon pain = stop and report.','Ch 60 S8'),
MD.mc('otic-b5','b13','PCN allergy + otitis media → cephalosporin','Ava, 5, has otitis media and a penicillin allergy (hives). Which drug is expected?',[
 ['A cephalosporin',1,'S5.'],
 ['Amoxicillin',0,'A penicillin.'],
 ['Neo-poly-HC drops',0,'Externa.'],
 ['Hydrocortisone only',0,'No.']],
 'Allergy alternative.','Ch 60 S5')],
hard:[
MD.sata('otic-h1','b10','Cipro side effects and actions (black box list)','Which findings on ciprofloxacin require the nurse to notify the provider?',[
 ['Heel tendon swelling',1,'Black box (S8).'],
 ['Tingling, burning in feet',1,'Peripheral neuropathy (S8).'],
 ['New seizure',1,'CNS (S8).'],
 ['Increased weakness in MG',1,'Exacerbation (S8).'],
 ['QTc 520 ms',1,'QT prolongation (S8).'],
 ['Mild nausea',0,'Expected GI (S8).'],
 ['Sunburn after brief exposure',0,'Photosensitivity: teach sunscreen (S8).']],
 'Black box = report.','Ch 60 S8'),
MD.mx('otic-h2','b13','Otitis media vs externa vs necrotizing: treatment','Specify the treatment.',
 ['Oral amoxicillin','Topical neo-poly-HC','IV then PO ciprofloxacin'],[
 ['Child with otalgia, bulging TM after URI',0,'Otitis media (S4–5).'],
 ['Swimmer with itchy red canal',1,'Externa (S2–3, S6).'],
 ['Diabetic, Pseudomonas, purulent drainage, not responding',2,'Necrotizing (S3, S8).'],
 ['Hearing-aid user with tender canal',1,'Externa (S2).'],
 ['Adult with otitis media, no PCN allergy',0,'S5.']],
 'Location = route.','Ch 60 S2–8','Client'),
MD.mc('otic-h3','b11','Neo-poly-HC contraindicated: fungal infection','Which finding means the nurse questions neo-poly-HC otic?',[
 ['Culture shows Candida (fungal)',1,'Contraindication (S6).'],
 ['Culture shows Pseudomonas',0,'Indication (S6).'],
 ['Culture shows Staph aureus',0,'Indication.'],
 ['Mild stinging after drops',0,'Expected.']],
 'Steroid + fungus = worse.','Ch 60 S6'),
MD.cz('otic-h4','b12','Amoxicillin: bactericidal cell wall; hypersensitivity common','Complete:',
 'Amoxicillin kills bacteria by {0}; a reaction the nurse watches for is {1}.',[
 [['inhibiting cell wall synthesis',1,'S9.'],['blocking protein synthesis',0,'Tetracyclines.'],['inhibiting DNA gyrase',0,'Fluoroquinolones (Std).']],
 [['hypersensitivity',1,'Common (S9).'],['tendon rupture',0,'Cipro.'],['ototoxicity',0,'Aminoglycoside (Std).']]],
 'MOA + red flag.','Ch 60 S9'),
MD.mc('otic-h5','b12','Amoxicillin superinfection: white oral patches','Ella, 4, on amoxicillin for 8 days has white mouth patches. Interpretation?',[
 ['Superinfection (thrush) to report',1,'Superinfection (S9).'],
 ['Expected glossitis',0,'Different.'],
 ['Allergic reaction',0,'Not rash.'],
 ['Milk residue',0,'Assume infection.']],
 'Antibiotic → superinfection.','Ch 60 S9; Ch 61 S15')],
hg:[
MD.hg('otic-g1','b10','Hold cipro: Achilles pain',{who:'Mr. Diaz, 70 · necrotizing otitis externa',med:'Ciprofloxacin 750 mg PO',data:[['Achilles','Painful, swollen','H'],['Also','Prednisone daily'],['Temp','37.1 °C (98.8 °F)']],note:''},0,[
 'Tendinitis (S8): hold, report.',
 'Risk rupture.',
 'Act.',
 'Hold.'],'Tendon pain = hold.','Ch 60 S8'),
MD.hg('otic-g2','b12','Give amoxicillin: no allergy',{who:'Noah, 2 · otitis media',med:'Amoxicillin 400 mg PO BID',data:[['Allergies','None'],['Temp','38.5 °C (101.3 °F)','H'],['Stool','Normal']],note:''},1,[
 'No reason to hold.',
 'Indication (S5).',
 'Nothing special.',
 'Fine.'],'Indication = give.','Ch 60 S5'),
MD.hg('otic-g3','b12','Hold amoxicillin: hives + wheeze',{who:'Mia, 6 · otitis media',med:'Amoxicillin 500 mg PO',data:[['Skin','Hives','H'],['Lungs','Wheeze','H'],['SpO₂','93%','L']],note:''},0,[
 'Hypersensitivity (S9).',
 'Unsafe.',
 'Act.',
 'Hold.'],'Allergy = hold.','Ch 60 S9'),
MD.hg('otic-g4','b11','Clarify neo-poly-HC: perforated TM',{who:'Ms. Flynn, 30 · otitis externa',med:'Neo-poly-HC 4 drops left ear QID',data:[['TM','Perforated','H'],['Canal','Red, itchy'],['Culture','Pending']],note:''},3,[
 'She needs treatment.',
 'Neomycin can reach the inner ear (Std).',
 'Cannot monitor.',
 'Clarify (Std).'],'Perforated TM = clarify.','Std; Ch 60 S6'),
MD.hg('otic-g5','b10','Clarify cipro with QTc 540',{who:'Mr. Gray, 64 · necrotizing otitis externa',med:'Ciprofloxacin 400 mg IV',data:[['QTc','540 ms','H'],['K⁺','3.2 mEq/L (3.5 to 5.0)','L'],['Also','Methadone']],note:''},3,[
 'He needs coverage.',
 'QT prolongation risk (S8).',
 'Monitoring alone unsafe.',
 'Clarify drug choice.'],'QT risk = clarify.','Ch 60 S8')]},

/* ===================== TOPICAL STEROIDS & SKIN ANTI-INFECTIVES ===================== */
{id:'topi',ch:'21',name:'Topical steroids, antivirals & other skin drugs',drugs:'Hydrocortisone (topical corticosteroid) · acyclovir · nystatin · ketoconazole · bacitracin · tacrolimus, pimecrolimus · biologics (etanercept, infliximab, dupilumab) · diphenhydramine, loratadine',src:'Ch 61 S3–6, S10–16',
card:{act:'<b>Topical corticosteroids</b> (hydrocortisone common): reduce redness, itching, inflammation; psoriasis, seborrheic dermatitis <span class=s>S13</span>. <b>Acyclovir</b> (antiviral): topical or oral for HSV-1/2, shingles, chickenpox; shortens length/severity, not curative <span class=s>S15</span>. <b>Nystatin</b>: Candida <span class=s>S15</span>. <b>Tacrolimus/pimecrolimus</b>: immunosuppressants <span class=s>S16</span>. <b>Antihistamines</b>: urticaria <span class=s>S16</span>.',
 nurse:['<b>Hydrocortisone correct use (blueprint #5):</b> lowest potency, shortest duration; apply only to affected areas, avoid healthy skin; usually 4 weeks or less <span class=s>S13</span>','Occlusive dressings and long use raise systemic absorption → Cushing syndrome <span class=s>S13</span>','Acyclovir: start early; HSV is chronic <span class=s>S15</span>','Tacrolimus/pimecrolimus black box: skin cancer/lymphoma, infection <span class=s>S16</span>; biologics: infection <span class=s>S16</span>'],
 hold:['Site hypersensitivity (burning rash worse) → stop, report <span class=s>S13</span>','Moon face, weight gain, thin skin on long-term high-potency → report <span class=s>S13</span>','<b class=std>Std</b> Topical steroid on infected/open lesion → clarify'],
 ae:['Hydrocortisone: site hypersensitivity; Cushing syndrome with high potency/occlusion/long use <span class=s>S13</span>','Acyclovir <b class=std>Std</b>: local burning (topical); nausea, headache; renal effects IV','First-gen antihistamine: sedation <span class=s>S16</span>'],
 teach:['Thin layer, affected area only <span class=s>S13</span>','Do not cover with an occlusive dressing unless ordered <span class=s>S13</span>','Use 4 weeks or less; ask about a drug vacation if longer <span class=s>S13</span>','Acyclovir reduces outbreaks length/severity; not a cure <span class=s>S15</span>','<b class=std>Std</b> Avoid sexual contact during HSV lesions']},
basics:[
MD.mc('topi-b1','b5','Hydrocortisone: affected areas only, avoid healthy skin','Which instruction about topical hydrocortisone is correct?',[
 ['Apply a thin layer only to the affected skin',1,'S13.'],
 ['Spread widely to prevent new patches',0,'Avoid healthy skin.'],
 ['Cover tightly with plastic wrap',0,'Occlusion raises absorption.'],
 ['Use as long as needed for years',0,'4 weeks or less.']],
 'Least drug, least area.','Ch 61 S13'),
MD.mc('topi-b2','b5','Hydrocortisone duration ≤4 weeks','Ms. Hale, 40, asks how long she can use hydrocortisone cream. Reply?',[
 ['"Usually 4 weeks or less."',1,'S13.'],
 ['"Indefinitely."',0,'No.'],
 ['"Only 1 day."',0,'Too short.'],
 ['"Until skin thins."',0,'Thinning is harmful (Std).']],
 'Know the time limit.','Ch 61 S13'),
MD.mc('topi-b3','b8','Acyclovir: reduces length/severity, not curative','Mr. Ivers, 28, on acyclovir for genital HSV asks if it cures herpes. Reply?',[
 ['"It shortens outbreaks; it is not a cure."',1,'S15.'],
 ['"Yes, after 10 days."',0,'HSV is chronic.'],
 ['"Only if taken with a steroid."',0,'No.'],
 ['"It prevents all future outbreaks."',0,'No.']],
 'Antiviral ≠ cure.','Ch 61 S15'),
MD.mc('topi-b4','b8','Acyclovir routes: topical or oral','Which route options exist for acyclovir in HSV?',[
 ['Topical or oral',1,'S15.'],
 ['Inhaled only',0,'No.'],
 ['Otic drops',0,'No.'],
 ['IM only',0,'No.']],
 'Know the routes.','Ch 61 S15'),
MD.mc('topi-b5','b5','Hydrocortisone: start lowest potency','Which approach does the nurse expect for a new topical steroid order?',[
 ['Start with the lowest potency',1,'S13.'],
 ['Start with highest then taper',0,'Opposite.'],
 ['Use oral first',0,'Topical preferred.'],
 ['Use under occlusion first',0,'Raises absorption.']],
 'Lowest, shortest.','Ch 61 S13')],
hard:[
MD.sata('topi-h1','b5','Hydrocortisone correct use statements','Which statements by Ms. Jain, 33, show correct hydrocortisone use?',[
 ['"I apply a thin layer only on the red patches."',1,'S13.'],
 ['"I will not wrap it in plastic unless told."',1,'S13.'],
 ['"I will use it for 4 weeks or less."',1,'S13.'],
 ['"I will ask about a break if I need it longer."',1,'S13.'],
 ['"I rub it all over my arms to prevent spread."',0,'Avoid healthy skin.'],
 ['"A stronger cream works faster, so I will borrow my sister\'s."',0,'Lowest potency first.'],
 ['"I put it on my face and eyelids daily for months."',0,'Duration; risk (Std).']],
 'Each statement vs S13 rules.','Ch 61 S13'),
MD.mx('topi-h2','b8','Skin drug for each condition','Match.',
 ['Acyclovir','Nystatin','Hydrocortisone'],[
 ['Cold sores (HSV-1)',0,'S15.'],
 ['Oral thrush',1,'S15.'],
 ['Seborrheic dermatitis itch',2,'S13.'],
 ['Shingles',0,'S15.'],
 ['Candida in skin folds',1,'S15.']],
 'Organism → drug.','Ch 61 S13, S15','Condition'),
MD.mc('topi-h3','b5','Occlusive + high potency → Cushing syndrome','Which finding suggests systemic steroid excess from a topical steroid?',[
 ['Rounder face and weight gain',1,'Cushing syndrome (S13).'],
 ['Mild burning at the site',0,'Local reaction.'],
 ['Less itching at night',0,'Intended.'],
 ['Fading redness on the arms',0,'Intended.']],
 'Systemic vs local.','Ch 61 S13'),
MD.cz('topi-h4','b8','Acyclovir: HSV chronic, start early','Complete:',
 'Acyclovir helps {0} of HSV outbreaks because HSV-1 and HSV-2 are {1}.',[
 [['reduce the length and severity',1,'S15.'],['cure',0,'No.'],['prevent transmission completely',0,'No.']],
 [['chronic',1,'S15.'],['bacterial',0,'Viral.'],['self-limited',0,'No.']]],
 'Slide wording.','Ch 61 S15'),
MD.mc('topi-h5','b8','Acyclovir teaching needing correction','Which statement needs more teaching?',[
 ['"After this course, herpes is gone for good."',1,'Not curative (S15).'],
 ['"I will start at the first tingle."',0,'Std.'],
 ['"I will avoid contact during lesions."',0,'Std.'],
 ['"It shortens my outbreaks."',0,'S15.']],
 'Find the false belief.','Ch 61 S15')],
hg:[
MD.hg('topi-g1','b5','Give hydrocortisone: thin layer',{who:'Ms. Kent, 45 · contact dermatitis',med:'Hydrocortisone 1% cream BID to forearm',data:[['Skin','Red, itchy forearm'],['Duration','Day 5'],['Infection','None']],note:''},1,[
 'No reason to hold.',
 'Correct use (S13).',
 'Nothing special.',
 'Fine.'],'Indication = give.','Ch 61 S13'),
MD.hg('topi-g2','b5','Clarify high-potency steroid with occlusion for 3 months',{who:'Mr. Lyle, 60 · psoriasis',med:'Clobetasol 0.05% under occlusive wrap nightly x 3 months',data:[['Face','Rounder','H'],['Weight','+4 kg','H'],['Skin','Thin']],note:''},3,[
 'He needs psoriasis care.',
 'Cushing signs (S13).',
 'Monitoring insufficient.',
 'Clarify duration/occlusion (S13).'],'Steroid excess signs = clarify.','Ch 61 S13'),
MD.hg('topi-g3','b8','Give acyclovir at first outbreak tingle',{who:'Ms. Moore, 26 · HSV-2',med:'Acyclovir 400 mg PO TID',data:[['Lesions','Tingling, early'],['Creatinine','0.8 mg/dL'],['Allergies','None']],note:''},1,[
 'No reason.',
 'Indication (S15).',
 'Nothing.',
 'Fine.'],'Early dose = give.','Ch 61 S15'),
MD.hg('topi-g4','b5','Hold hydrocortisone: site hypersensitivity',{who:'Mr. North, 50 · eczema',med:'Hydrocortisone 1% cream',data:[['Site','Burning, worse rash','H'],['Vesicles','New','H'],['Itch','Worse']],note:''},0,[
 'Site hypersensitivity (S13).',
 'Worsens.',
 'Hold.',
 'Hold.'],'Reaction = hold.','Ch 61 S13'),
MD.hg('topi-g5','b8','Give + monitor acyclovir IV: creatinine borderline (Std)',{who:'Ms. Oakes, 70 · shingles',med:'Acyclovir IV q8h',data:[['Creatinine','1.2 mg/dL (0.6 to 1.2)'],['Urine','40 mL/h'],['Lesions','Dermatomal']],note:''},2,[
 'Within range.',
 'Needs follow-up.',
 'Give; hydrate, watch renal (Std).',
 'Fine.'],'Borderline renal = monitor.','Ch 61 S15; Std')]},

/* ===================== ACNE: DOXYCYCLINE & ISOTRETINOIN ===================== */
{id:'acne',ch:'21',name:'Acne & skin antibiotics',drugs:'Doxycycline (tetracycline) · isotretinoin (retinoid) · clindamycin topical · cephalexin / ceftriaxone (cellulitis)',src:'Ch 61 S8, S12, S14, S17',
card:{act:'<b>Doxycycline</b> (tetracycline): acne, rosacea <span class=s>S14</span>; <b class=std>Std</b> blocks bacterial protein synthesis. <b>Isotretinoin</b> (vitamin A retinoid): severe acne unresponsive to other drugs; shrinks sebaceous glands, lowers oil, bacteria and inflammation <span class=s>S17</span>. <b>Cephalexin</b>/ceftriaxone: cellulitis <span class=s>S14</span>.',
 nurse:['<b>Doxy GI upset (blueprint #6):</b> <b class=std>Std</b> take with a full glass of water and food (not dairy); stay upright 30 min; separate from antacids, iron, calcium, dairy by 2 h','<b>Doxy side effects (#7):</b> epigastric pain, GI distress, photosensitivity <span class=s>S14</span>; <b class=std>Std</b> tooth staining (not under 8 or pregnant), esophagitis','<b>Isotretinoin (#9):</b> birth defects: 2 forms of birth control; no vitamin A supplements; monitor LFTs; screen depression/SI <span class=s>S17</span>'],
 hold:['Doxy: pregnancy or child under 8 → clarify <b class=std>Std</b>','Doxy: severe heartburn, painful swallowing → report (esophagitis) <b class=std>Std</b>','Isotretinoin: positive pregnancy test, high LFTs, depressed mood/SI → hold, report <span class=s>S17</span>'],
 ae:['Doxy: epigastric pain, GI distress, photosensitivity <span class=s>S14</span>','Isotretinoin: very dry lips, skin, eyes; sun sensitivity; liver effects; depression/SI; birth defects <span class=s>S17</span>'],
 teach:['Doxy: sunscreen, protective clothing <span class=s>S14</span>','Doxy: full glass of water; upright 30 min; avoid dairy/antacids near dose <b class=std>Std</b>','Isotretinoin: lip balm, eye drops, sunscreen <span class=s>S17</span>','Isotretinoin: report mood changes <span class=s>S17</span>']},
basics:[
MD.mc('acne-b1','b6','Doxy: full glass water + food (not dairy) to reduce GI upset','How should Mr. Pratt, 19, take doxycycline to reduce stomach upset?',[
 ['With a full glass of water and food',1,'Std; dairy lowers absorption.'],
 ['With a glass of milk',0,'Calcium binds doxy (Std).'],
 ['Dry swallow at bedtime lying down',0,'Esophagitis (Std).'],
 ['With an antacid',0,'Binds doxy (Std).']],
 'Reduce GI upset without blocking absorption.','Std; Ch 61 S14'),
MD.mc('acne-b2','b7','Doxy side effect: photosensitivity','Which side effect of doxycycline needs sun teaching?',[
 ['Photosensitivity',1,'S14.'],
 ['Hair loss',0,'Methylphenidate.'],
 ['Tinnitus',0,'Aspirin.'],
 ['Gum overgrowth',0,'Phenytoin.']],
 'Doxy = sun.','Ch 61 S14'),
MD.mc('acne-b3','b9','Isotretinoin: 2 forms of birth control','Ms. Quinn, 18, starts isotretinoin. Most important teaching?',[
 ['Use two forms of birth control',1,'Birth defects (S17).'],
 ['Take with vitamin A',0,'Avoid vitamin A.'],
 ['Avoid all fats',0,'Not listed.'],
 ['Stop if lips dry',0,'Expected.']],
 'Teratogen = 2 forms.','Ch 61 S17'),
MD.mc('acne-b4','b9','Isotretinoin: no vitamin A supplements','Which product should be avoided with isotretinoin?',[
 ['Vitamin A supplement',1,'S17.'],
 ['Vitamin C',0,'No.'],
 ['Lip balm',0,'Helpful.'],
 ['Sunscreen',0,'Helpful.']],
 'Retinoid + vitamin A = toxicity.','Ch 61 S17'),
MD.mc('acne-b5','b7','Doxy side effect: epigastric pain','Which effect does the nurse tell Ms. Rios to expect from doxycycline?',[
 ['Epigastric pain or GI distress',1,'S14.'],
 ['Constipation from opioid effect',0,'No.'],
 ['Drowsiness',0,'No.'],
 ['Hypoglycemia',0,'No.']],
 'Slide list.','Ch 61 S14')],
hard:[
MD.sata('acne-h1','b9','Isotretinoin teaching set','Which belong in isotretinoin teaching for Ms. Sims, 20?',[
 ['Two forms of birth control',1,'S17.'],
 ['No vitamin A supplements',1,'S17.'],
 ['Liver function tests as ordered',1,'S17.'],
 ['Report sadness or thoughts of self-harm',1,'S17.'],
 ['Use lip balm and eye lubricant',1,'S17.'],
 ['Tanning beds help acne heal',0,'Sun sensitivity.'],
 ['Share leftover capsules with siblings',0,'Never.']],
 'Slide S17 checklist.','Ch 61 S17'),
MD.mx('acne-h2','b7','Doxy vs isotretinoin effects','Specify drug.',
 ['Doxycycline','Isotretinoin','Both'],[
 ['Photosensitivity',2,'S14, S17.'],
 ['Very dry lips and eyes',1,'S17.'],
 ['Epigastric pain',0,'S14.'],
 ['Depression and SI',1,'S17.'],
 ['Needs LFT monitoring',1,'S17.']],
 'Unique vs shared.','Ch 61 S14, S17','Effect'),
MD.mc('acne-h3','b6','Doxy GI upset: stay upright 30 min','Which instruction prevents esophageal irritation from doxycycline?',[
 ['Stay upright 30 minutes after the dose',1,'Std.'],
 ['Lie down after the dose',0,'Risk.'],
 ['Take with milk',0,'Absorption.'],
 ['Chew the tablet',0,'No.']],
 'Pill esophagitis prevention.','Std'),
MD.cz('acne-h4','b6','Doxy: water + food; separate dairy/antacids','Complete:',
 'Take doxycycline with {0}, and separate it from {1}.',[
 [['a full glass of water and food',1,'Std.'],['milk',0,'No.'],['nothing',0,'GI upset.']],
 [['dairy, antacids and iron',1,'Std.'],['water',0,'No.'],['vitamin C',0,'No.']]],
 'Absorption + comfort.','Std'),
MD.mc('acne-h5','b9','Isotretinoin: hold for positive hCG','Ms. Tate on isotretinoin has a positive pregnancy test. Priority?',[
 ['Hold the drug and notify the provider',1,'S17.'],
 ['Continue; risk is low',0,'Teratogen.'],
 ['Reduce the dose',0,'No.'],
 ['Add vitamin A',0,'No.']],
 'Teratogen + pregnancy = hold.','Ch 61 S17')],
hg:[
MD.hg('acne-g1','b9','Hold isotretinoin: SI',{who:'Mr. Underwood, 17 · severe acne',med:'Isotretinoin 40 mg PO',data:[['Mood','"Nothing matters anymore"','H'],['ALT','30 units/L'],['Lips','Dry']],note:''},0,[
 'Depression/SI (S17).',
 'Unsafe.',
 'Act.',
 'Hold.'],'SI = hold.','Ch 61 S17'),
MD.hg('acne-g2','b6','Give doxy with water and food',{who:'Ms. Vale, 22 · acne',med:'Doxycycline 100 mg PO with breakfast',data:[['hCG','Negative'],['GI','Mild upset'],['Sun','Indoor job']],note:''},2,[
 'Expected.',
 'Needs teaching.',
 'Give with water/food; upright (Std).',
 'Fine.'],'Expected GI = give + teach.','Std; Ch 61 S14'),
MD.hg('acne-g3','b7','Clarify doxy for 6-year-old',{who:'Ben, 6 · cellulitis',med:'Doxycycline 50 mg PO',data:[['Age','6','H'],['Teeth','Permanent erupting'],['Allergies','None']],note:''},3,[
 'He needs treatment.',
 'Tooth staining (Std).',
 'Cannot monitor.',
 'Clarify (Std; cephalexin S14).'],'Age limit = clarify.','Std; Ch 61 S14'),
MD.hg('acne-g4','b9','Hold isotretinoin: ALT 180',{who:'Ms. West, 21 · acne',med:'Isotretinoin 40 mg PO',data:[['ALT','180 units/L (7 to 56)','H'],['hCG','Negative'],['Mood','Fine']],note:''},0,[
 'LFT monitoring (S17).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Liver = hold.','Ch 61 S17'),
MD.hg('acne-g5','b6','Clarify doxy with antacid at same time',{who:'Mr. Xavi, 30 · rosacea',med:'Doxycycline 100 mg PO with Maalox',data:[['GI','Heartburn'],['hCG','N/A'],['Allergies','None']],note:''},3,[
 'Needs drug.',
 'Antacid binds doxy (Std).',
 'Cannot monitor.',
 'Clarify spacing (Std).'],'Binding interaction = clarify.','Std')]}
);
MEDS.filter(c=>c.ch==='21').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));
