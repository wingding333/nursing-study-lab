/* ---------- Extra study modes: Priorities (#prio), Cascades (#cascade), Hard stops (#stops), Cue match (#cue) ----------
   NURS 210 Pharm Exam 4 (Ch 52–61). Facts from guide_ch50/21/51 + slides; "Std" = standard nursing knowledge (not on slides).
   Pool angle (uniqueness rule): extras test ORDERING (priorities), CAUSE→EFFECT CHAINS (cascades), NEVER-DO ACTIONS (hard stops)
   and CUE→DRUG/EFFECT MATCHING (cue match). Every item carries fx. */

/* PRIORITIES: items are listed in the CORRECT order. [text, why-this-position]. ask: act | find | see. fx = tested fact (audit). */
const XPRIO=[
{id:'p01',ch:'50',tp:'b2',ask:'act',fx:'Cluster attack order: 100% O2 NRB first → upright → SubQ sumatriptan if O2 fails → teach trigger avoidance',sc:'Mr. Okafor, 38, presses his palm over his left eye and paces the hallway at 0200. Left eye is red and tearing. Prescriptions: oxygen, sumatriptan 6 mg SubQ PRN.',
 items:[['Apply 100% oxygen by non-rebreather at 12–15 L/min','High-flow O₂ causes cerebral vasoconstriction and aborts the cluster attack (Ch 52 S3, S5).'],
  ['Have him sit upright and breathe the oxygen for about 15 minutes','Seated position for the O₂ trial (Std); keeps him from pacing away from the mask.'],
  ['Give sumatriptan 6 mg SubQ if pain persists after oxygen','The slide second-line when O₂ is not enough (Ch 52 S5).'],
  ['Review avoiding alcohol during the cluster period','Prevention teaching waits until the attack is controlled (Std).']],
 rule:'Treat the attack, then teach prevention',src:'Ch 52 S3, S5'},
{id:'p02',ch:'50',tp:'b39',ask:'find',fx:'Valproate findings: pancreatitis pain > jaundice > bruising > expected nausea',sc:'Ms. Delgado, 27, takes valproate for absence seizures. At a clinic visit she mentions four things.',
 items:[['Severe upper abdominal pain radiating to her back with vomiting','Pancreatitis is a life-threatening valproate risk; stop the drug and get care now (Ch 53 S22).'],
  ['Yellow tint to her eyes and dark urine since last week','Hepatic failure is the other life-threatening risk; urgent LFTs (Ch 53 S22).'],
  ['Several new bruises on her shins','Bleeding risk needs a platelet count, but is less immediately dangerous (Ch 53 S22).'],
  ['Mild nausea when she takes the dose on an empty stomach','Common, expected GI effect (Ch 53 S22); take with food (Std).']],
 rule:'Life-threatening boxed risks before expected effects',src:'Ch 53 S22'},
{id:'p03',ch:'50',tp:'b38',ask:'find',fx:'Phenytoin findings: missed doses + seizure-free (status risk) vs nystagmus vs gums vs rash ordering — rash first',sc:'A nurse reviews 4 messages from clients who take phenytoin.',
 items:[['"I have a new red rash spreading across my chest."','A new rash can be Stevens-Johnson syndrome: hold and call now (Std).'],
  ['"My eyes keep jerking side to side and I feel very sleepy."','Nystagmus + lethargy = level too high; needs a level today (Ch 53 S20).'],
  ['"My gums are puffy and bleed when I brush."','Gingival hyperplasia: dental follow-up, not urgent (Ch 53 S20).'],
  ['"Can I get a medical alert bracelet through the pharmacy?"','Routine teaching request (Ch 53 S20).']],
 rule:'Possible SJS > toxicity > expected effect > routine',src:'Ch 53 S20 + Std'},
{id:'p04',ch:'21',tp:'b10',ask:'find',fx:'Ciprofloxacin: Achilles pain/swelling > palpitations/QT > photosensitivity > mild nausea',sc:'Mr. Haddad, 67, is on oral ciprofloxacin for necrotizing otitis externa and takes prednisone for COPD. He reports four things.',
 items:[['Sudden pain and swelling at the back of his left heel','Tendinitis → rupture risk is boxed and higher over 60 on steroids: stop and call (Ch 60 S8 + Std).'],
  ['Fluttering in his chest and one near-fainting spell','QT prolongation is serious (Ch 60 S8) but listed after the boxed tendon finding he has now.'],
  ['A sunburn after 20 minutes outside','Photosensitivity: sunscreen and covering (Ch 60 S8).'],
  ['Mild nausea after each dose','Expected GI effect (Ch 60 S8).']],
 rule:'Boxed warning finding first; expected effects last',src:'Ch 60 S8'},
{id:'p05',ch:'21',tp:'b14',ask:'act',fx:'Eye drop sequence: hand hygiene → pull lower lid, drop in sac → lacrimal pressure 1–2 min → wait 5–10 min before next drop',sc:'A nurse is giving atropine 1% and a second prescribed eye drop to Leah Park, 9, before an eye exam.',
 items:[['Perform hand hygiene and have her tilt her head back','Clean technique first (Std).'],
  ['Pull down the lower lid and place the drop in the conjunctival sac','Drop goes in the sac; the tip touches nothing (Std).'],
  ['Press over the inner corner of the eye for 1–2 minutes','Lacrimal sac pressure limits systemic anticholinergic absorption (Ch 59 S5).'],
  ['Wait 5–10 minutes, then instill the second drop','Different drops need 5–10 minutes between them (Ch 59 S12).']],
 rule:'Clean → instill → occlude → wait',src:'Ch 59 S5, S12'},
{id:'p06',ch:'21',tp:'b16',ask:'see',fx:'Timolol: see client with HR 48 first; asthma client next; then teaching',sc:'Four clients have new prescriptions for timolol eye drops.',
 items:[['Mr. Brandt, 74, apical pulse 48/min, dizzy on standing','Systemic beta-blockade with bradycardia now: hold and call (Ch 59 S7 + Std).'],
  ['Ms. Ito, 45, history of asthma, no wheeze today','Asthma = contraindication; question the order before the first dose (Ch 59 S7).'],
  ['Mr. Lund, 60, type 2 diabetes, asks about low sugars','Timolol can mask hypoglycemia: teaching (Std).'],
  ['Ms. Ruiz, 52, asks why her eye stings after the drop','Local burning and stinging are expected (Ch 59 S7).']],
 rule:'Active harm > contraindication not yet given > teaching > expected',src:'Ch 59 S7'},
{id:'p07',ch:'51',tp:'b19',ask:'act',fx:'Opioid OD order: open airway/ventilate → naloxone → monitor for re-sedation → withdrawal comfort',sc:'Darnell Price, 24, is found unresponsive with pinpoint pupils, RR 4/min, SpO₂ 78%. Naloxone is prescribed.',
 items:[['Open the airway and give rescue breaths with a bag-valve mask','Airway and breathing first or with the antidote (Std).'],
  ['Give naloxone as prescribed','Intended effect: reverse opioid respiratory depression (Ch 58 S3, S15).'],
  ['Stay and monitor RR and sedation; repeat naloxone if he re-sedates','Naloxone wears off before many opioids (Std).'],
  ['Treat withdrawal symptoms such as vomiting and agitation','Expected after reversal; comfort comes last (Std).']],
 rule:'Airway → antidote → monitor → comfort',src:'Ch 58 S3, S15 + Std'},
{id:'p08',ch:'51',tp:'b21',ask:'act',fx:'Alcohol withdrawal on chlordiazepoxide: seizure precautions/CIWA → thiamine before glucose → dose → taper teach',sc:'Mr. Novak, 52, last drink 10 hours ago: tremor, sweating, HR 118, BP 162/96. Prescriptions: chlordiazepoxide per CIWA-Ar, thiamine, IV dextrose.',
 items:[['Score him on CIWA-Ar and start seizure precautions','The score drives the dose; withdrawal can seize (Std).'],
  ['Give the chlordiazepoxide dose the score calls for','Benzodiazepine prevents seizures and DTs (Ch 58 S11).'],
  ['Give thiamine before starting the dextrose','Thiamine before glucose prevents Wernicke encephalopathy (Std).'],
  ['Explain the planned taper over the next days','Teaching after symptoms are controlled (Std).']],
 rule:'Assess and protect → treat → prevent complication → teach',src:'Ch 58 S11 + Std'},
{id:'p09',ch:'51',tp:'b22',ask:'act',fx:'Disulfiram-alcohol reaction: lie flat/airway, VS + ECG, IV fluids, then find hidden alcohol source',sc:'Mrs. Abara, 49, took disulfiram this morning. An hour after dinner she is flushed, vomiting, BP 84/50, HR 132.',
 items:[['Lay her flat on her side and protect the airway','Vomiting with hypotension: airway and perfusion first (Std).'],
  ['Place her on a cardiac monitor and recheck vital signs','The reaction can cause dysrhythmias and CV collapse (Ch 58 S12).'],
  ['Start IV fluids as prescribed','Treats the hypotension (Std).'],
  ['Ask about cooking wine, sauces or mouthwash at dinner','Hidden alcohol triggers the reaction (Ch 58 S12); teaching once stable.']],
 rule:'ABCs → monitor → treat → teach',src:'Ch 58 S12'},
{id:'p10',ch:'51',tp:'b30',ask:'find',fx:'Haloperidol: NMS (fever + rigidity) > dystonia airway > akathisia > dry mouth',sc:'A nurse on an inpatient psychiatric unit reviews 4 clients on haloperidol.',
 items:[['Temp 40.1 °C (104.2 °F), rigid arms, confused','Neuroleptic malignant syndrome: stop the drug, emergency (Ch 56 S10).'],
  ['Neck twisted to one side, tongue protruding, speech slurred','Acute dystonia can threaten the airway (Ch 56 S10); antidote next (Std).'],
  ['Cannot sit still, paces, says "I feel like jumping out of my skin"','Akathisia: report; not life-threatening (Ch 56 S10).'],
  ['Dry mouth and mild constipation','Expected anticholinergic effects (Std).']],
 rule:'Life-threatening → airway risk → distress → expected',src:'Ch 56 S10'},
{id:'p11',ch:'51',tp:'b31',ask:'find',fx:'Clozapine: fever/sore throat (agranulocytosis) > chest pain (myocarditis) > no BM 4 days > weight gain',sc:'Mr. Feld, 31, started clozapine 5 weeks ago. He reports four things.',
 items:[['Fever of 38.6 °C (101.5 °F) and a sore throat','Possible agranulocytosis: ANC and provider now (Ch 56 S11).'],
  ['Chest discomfort and a resting HR of 112/min','Myocarditis is listed (Ch 56 S11); urgent, but infection with no neutrophils is first.'],
  ['No bowel movement for 4 days','Severe constipation is a clozapine risk (Ch 56 S11); act today.'],
  ['A 3 kg weight gain since starting','Metabolic effect; monitor glucose and lipids (Ch 56 S11).']],
 rule:'Boxed fatal risk first; chronic metabolic change last',src:'Ch 56 S11'},
{id:'p12',ch:'51',tp:'b34',ask:'act',fx:'Hypertensive crisis on phenelzine: hold MAOI, BP, call provider, then food recall',sc:'Ms. Greer, 58, takes phenelzine. After a party she has a pounding occipital headache, stiff neck and BP 218/118.',
 items:[['Withhold the next phenelzine dose and stay with her','Stop further MAOI effect; she is in crisis (Std).'],
  ['Recheck BP and check for chest pain and vision change','Hypertensive crisis can damage organs (Ch 55 S14).'],
  ['Notify the provider for an antihypertensive','Prescribed treatment is needed (Std).'],
  ['Ask what she ate and drank at the party','Identify the tyramine source for teaching (Std).']],
 rule:'Stop the cause → assess → treat → teach',src:'Ch 55 S14 + Std'},
{id:'p13',ch:'51',tp:'b32',ask:'see',fx:'Fluoxetine: 19-yr-old with new SI first; diabetic low glucose; bleeding on NSAIDs; routine',sc:'Four clients started fluoxetine 10 days ago.',
 items:[['Jayden, 19, says "everyone would be better off without me"','Boxed warning: suicidal ideation in young adults (Ch 55 S12).'],
  ['Mrs. Holt, 61, diabetic, glucose 58 mg/dL (74–106 mg/dL)','Hypoglycemia is a fluoxetine risk in diabetes (Ch 55 S12).'],
  ['Mr. Vance, 70, takes daily naproxen, noticed dark stools','Bleeding risk with NSAIDs (Ch 55 S12 + Std).'],
  ['Ms. Cho, 33, asks why she does not feel better yet','Expected: 2–4 weeks to work (Ch 55 S8).']],
 rule:'Safety → physiologic emergency → bleeding → teaching',src:'Ch 55 S8, S12'},
{id:'p14',ch:'51',tp:'b36',ask:'act',fx:'Intoxicated client with benzo order: hold benzo, airway/RR, notify, give when withdrawal begins',sc:'Mr. Shaw, 44, arrives intoxicated, blood alcohol 0.26%, RR 10/min, drowsy. A lorazepam PRN for anxiety is on his chart.',
 items:[['Withhold the lorazepam','Acute alcohol intoxication is a contraindication: additive depression (Ch 53 S15).'],
  ['Position him on his side and monitor RR and SpO₂','Respiratory depression risk (Ch 54 S14).'],
  ['Notify the provider about the PRN benzodiazepine order','Clarify the order (Std).'],
  ['Watch for tremor and rising HR as alcohol clears','Withdrawal is when a benzodiazepine is indicated (Ch 54 S15).']],
 rule:'Prevent harm → support breathing → clarify → anticipate',src:'Ch 53 S15 · Ch 54 S14–15'}
];

/* CASCADES: steps in order (step 0 = the IF trigger, shown). decoy = [text, why it doesn't belong]. fx = tested chain. */
const XCASC=[
{id:'c01',ch:'50',tp:'b2',fx:'O2 → vasoconstriction → cluster relief chain',t:'100% oxygen → cluster headache relief',
 steps:['Cluster attack: cranial blood vessels dilate','100% O₂ by non-rebreather at 12–15 L/min','Arterial oxygen rises sharply','Cerebral blood vessels constrict','Dilated vessels narrow','Attack aborts, pain eases'],
 decoy:['Oxygen blocks serotonin reuptake','Serotonin effects belong to triptans and SSRIs; O₂ works by vasoconstriction (Ch 52 S3).'],
 act:['Start O₂ at onset (Ch 52 S5)','Sit upright about 15 min (Std)','SubQ sumatriptan if O₂ fails (Ch 52 S5)','No flame near O₂ (Std)'],src:'Ch 52 S3, S5'},
{id:'c02',ch:'50',tp:'b3',fx:'Sumatriptan vasoconstriction → coronary ischemia in CAD',t:'Sumatriptan in coronary artery disease',
 steps:['Client with CAD takes sumatriptan for migraine','Drug binds 5-HT1D receptors','Blood vessels constrict (cranial and others)','Narrowed coronary arteries constrict further','Myocardial oxygen supply falls','Chest pain, MI risk'],
 decoy:['Platelets are destroyed','Not a sumatriptan effect; the hazard is vasoconstriction (Ch 52 S10).'],
 act:['Screen CAD history before giving (Ch 52 S10)','Check BP (Ch 52 S11)','Report chest pain at once (Ch 52 S11)','Avoid other serotonin drugs (Ch 52 S11)'],src:'Ch 52 S10–11'},
{id:'c03',ch:'50',tp:'b38',fx:'Abrupt phenytoin stop → status epilepticus',t:'Stopping phenytoin suddenly',
 steps:['Client stops phenytoin on his own','Serum level falls below therapeutic','Neuron sodium channels are no longer stabilized','Seizure threshold drops','Repeated seizures without waking','Status epilepticus: hypoxia, dysrhythmias'],
 decoy:['Gums overgrow','Gingival hyperplasia comes with taking phenytoin, not stopping it (Ch 53 S20).'],
 act:['Teach never stop suddenly (Ch 53 S20)','Check level (Ch 53 S20)','Airway, side-lying, time it (Std)','IV benzodiazepine per order (Ch 53 S14)'],src:'Ch 53 S8–10, 19–20'},
{id:'c04',ch:'21',tp:'b16',fx:'Timolol systemic absorption → bradycardia/bronchospasm',t:'Timolol drop → systemic beta-blockade',
 steps:['Timolol drop placed without lacrimal pressure','Drug drains through the tear duct','Absorbed by nasal mucosa into the bloodstream','Systemic beta receptors are blocked','Heart rate slows; airways narrow','Bradycardia, heart block, bronchospasm'],
 decoy:['Pupil dilates widely','Mydriasis is atropine\'s effect, not timolol\'s (Ch 59 S5).'],
 act:['Lacrimal sac pressure 1–2 min (Ch 59 S5)','Apical pulse before dosing (Std)','Screen asthma/COPD/heart block (Ch 59 S7)','Report wheeze or HR drop (Std)'],src:'Ch 59 S5, S7'},
{id:'c05',ch:'21',tp:'b18',fx:'Atropine drop → anticholinergic mydriasis/cycloplegia → photophobia/blur',t:'Atropine eye drop → vision effects',
 steps:['Atropine drop instilled','Acetylcholine blocked at the iris and ciliary muscle','Pupil dilates (mydriasis)','Focusing muscle paralyzed (cycloplegia)','Extra light enters; near focus lost','Photophobia and blurred vision'],
 decoy:['Aqueous outflow increases','That is bimatoprost\'s mechanism (Ch 59 S6).'],
 act:['Sunglasses (Ch 59 S5)','No driving until clear (Std)','Lacrimal pressure (Ch 59 S5)','Report flushing, fast HR (Std)'],src:'Ch 59 S5'},
{id:'c06',ch:'21',tp:'b5',fx:'Occlusion + high potency → systemic steroid → Cushing',t:'Steroid cream under occlusion',
 steps:['High-potency steroid cream applied widely','Covered with plastic wrap for weeks','Occlusion boosts skin absorption','Steroid enters the bloodstream','Systemic corticosteroid excess','Cushing syndrome signs'],
 decoy:['Herpes virus reactivates','Not the cascade on the slide; the slide risk is Cushing syndrome (Ch 61 S13).'],
 act:['Lowest potency, shortest time (Ch 61 S13)','Affected skin only (Ch 61 S13)','No occlusion unless prescribed (Std)','Limit to ≤ 4 weeks (Ch 61 S13)'],src:'Ch 61 S13'},
{id:'c07',ch:'51',tp:'b23',fx:'Disulfiram ALDH block → acetaldehyde → reaction',t:'Disulfiram + a drink',
 steps:['Client on disulfiram drinks alcohol','Liver converts alcohol to acetaldehyde','Aldehyde dehydrogenase is blocked','Acetaldehyde builds up 5–10×','Flushing, sweating, vomiting within 15–30 min','Hypotension, dysrhythmias, collapse'],
 decoy:['Alcohol cravings fall','Disulfiram does not reduce cravings; naltrexone does (Ch 58 S12–13).'],
 act:['Consent and 12-hr alcohol-free check (Ch 58 S12)','Hidden-alcohol teaching (Ch 58 S12)','Wallet card (Std)','Reaction: airway, fluids, monitor (Std)'],src:'Ch 58 S12'},
{id:'c08',ch:'51',tp:'b25',fx:'Methadone QT + low K → torsades',t:'Methadone → torsades',
 steps:['Client on high-dose methadone','QT interval lengthens','Vomiting lowers potassium','Repolarization slows further','Torsades de pointes','Fainting, sudden death'],
 decoy:['Pupils dilate','Opioids constrict pupils; not part of the cardiac chain (Std).'],
 act:['Baseline and follow-up ECG (Std)','Keep K⁺/Mg²⁺ normal (Std)','Avoid other QT drugs (Std)','Report palpitations, fainting (Std)'],src:'Ch 58 S13 + Std'},
{id:'c09',ch:'51',tp:'b34',fx:'MAOI + tyramine → NE surge → hypertensive crisis',t:'Phenelzine + aged cheese',
 steps:['Client on phenelzine eats aged cheddar','MAO in the gut cannot break down tyramine','Tyramine enters circulation','Large norepinephrine release','Severe vasoconstriction','Hypertensive crisis: occipital headache, stiff neck'],
 decoy:['Serotonin reuptake is blocked','That is the SSRI mechanism (Ch 55 S12).'],
 act:['Avoid tyramine foods (Ch 55 S14)','Diet 2 weeks after stopping (Std)','Report severe headache (Std)','No SSRIs (Ch 55 S12)'],src:'Ch 55 S14 + Std'},
{id:'c10',ch:'51',tp:'b37',fx:'Zolpidem extended use → dependence → rebound insomnia/withdrawal',t:'Zolpidem every night for months',
 steps:['Zolpidem taken nightly for months','Tolerance develops','Physical dependence','Client stops suddenly','Rebound insomnia 1–2 nights','Withdrawal symptoms'],
 decoy:['Seizure threshold rises','Not a zolpidem effect; abrupt stop causes withdrawal (Ch 54 S20).'],
 act:['Short-term use only (Ch 54 S20)','Taper (Std)','Sleep hygiene (Std)','Screen for depression (Ch 54 S20)'],src:'Ch 54 S20'}
];

/* HARD STOPS: [id, ch, tp, action, stop(1)/safe(0), why, src, fx] */
const XSTOP=[
['s01','50','b3','Give sumatriptan to a client with a history of coronary artery disease.',1,'Contraindicated: vasoconstriction worsens coronary ischemia.','Ch 52 S10','No triptan in CAD'],
['s02','50','b2','Deliver oxygen by nasal cannula at 6 L/min for a cluster attack.',1,'Cluster needs 100% O₂ by non-rebreather at 12–15 L/min; a cannula cannot deliver it.','Ch 52 S5 + Std','O2 for cluster: NRB 12–15 L/min'],
['s03','50','b4','Give naproxen to a client who had hives after aspirin.',1,'Aspirin/NSAID allergy is a do-not-give.','Ch 52 S6','No naproxen with NSAID/aspirin allergy'],
['s04','50','b38','Tell a client on phenytoin to schedule regular dental cleanings.',0,'Correct: gingival hyperplasia.','Ch 53 S20','Phenytoin: dental visits'],
['s05','50','b39','Start valproate in a client who uses no contraception.',1,'Teratogen: not without 2 forms of birth control.','Ch 53 S22','Valproate: 2 forms of birth control'],
['s06','21','b6','Tell a client to take doxycycline with a glass of milk at bedtime.',1,'Dairy binds it; lying down causes esophagitis.','Std','Doxy: no dairy, not at bedtime'],
['s07','21','b5','Apply hydrocortisone cream to healthy skin around the rash "to prevent spread".',1,'Apply only to affected areas.','Ch 61 S13','Hydrocortisone: affected skin only'],
['s08','21','b9','Tell a client on isotretinoin to keep taking a daily vitamin A supplement.',1,'No vitamin A supplements with isotretinoin.','Ch 61 S17','Isotretinoin: no vitamin A'],
['s09','21','b11','Instill neomycin–polymyxin B–hydrocortisone drops for a fungal ear infection.',1,'Contraindicated in fungal infection.','Ch 60 S6','Neo-poly-HC: no fungal'],
['s10','21','b14','Press on the inner corner of the eye for 1–2 minutes after an atropine drop.',0,'Correct: limits systemic absorption.','Ch 59 S5','Atropine: lacrimal pressure'],
['s11','51','b20','Give a PRN oxycodone dose with scheduled chlordiazepoxide without checking RR or sedation.',1,'Boxed: opioid + benzo → respiratory arrest; assess first.','Ch 54 S14','No unmonitored opioid + benzo'],
['s12','51','b22','Add disulfiram to a client\'s coffee without telling him.',1,'Boxed: never without knowledge and consent.','Ch 58 S12','Disulfiram: consent'],
['s13','21','b16','Give timolol eye drops to a client with an apical pulse of 46/min.',1,'Systemic beta-blockade: hold and call.','Ch 59 S7 + Std','Timolol: hold for bradycardia'],
['s14','51','b24','Tell a client to chew and swallow buprenorphine tablets.',1,'Sublingual: dissolve under the tongue, do not swallow.','Ch 58 S14','Buprenorphine sublingual'],
['s15','51','b26','Obtain an ECG and BP before a child starts dextroamphetamine.',0,'Correct baseline.','Ch 57 S8','Stimulant: baseline ECG'],
['s16','51','b28','Let a parent store methylphenidate in an unlocked kitchen cabinet with the family vitamins.',1,'Schedule II: lock it up to prevent diversion.','Ch 57 S10 + Std','Methylphenidate: lock up'],
['s17','51','b29','Give haloperidol for agitation from dementia-related psychosis without questioning it.',1,'Boxed: ↑death; not approved for dementia-related psychosis.','Ch 56 S8–9','Haloperidol: not dementia psychosis'],
['s18','51','b31','Give the next clozapine dose to a client with a fever and sore throat without calling.',1,'Possible agranulocytosis: hold, ANC, call.','Ch 56 S11 + Std','Clozapine: fever + sore throat'],
['s19','51','b32','Start phenelzine the day after fluoxetine is stopped.',1,'Wait 5 weeks after fluoxetine (serotonin syndrome).','Ch 55 S12 + Std','Fluoxetine → MAOI washout'],
['s20','51','b34','Serve aged cheddar and salami on the tray of a client on phenelzine.',1,'Tyramine → hypertensive crisis.','Ch 55 S14 + Std','Phenelzine: no aged cheese, cured meat'],
['s21','51','b35','Give bupropion to a client with bulimia nervosa.',1,'Higher seizure risk: contraindicated.','Std','Bupropion: no bulimia'],
['s22','51','b36','Give lorazepam to a client who is acutely intoxicated with alcohol.',1,'Additive CNS and respiratory depression.','Ch 53 S15','No benzo in acute intoxication'],
['s23','51','b37','Tell a client to take zolpidem only when 7–8 hours of sleep are possible.',0,'Correct teaching.','Std','Zolpidem: 7–8 hr sleep'],
['s24','51','b19','Leave a client alone 5 minutes after naloxone because he woke up.',1,'Naloxone wears off; re-sedation risk. Keep monitoring.','Std','Naloxone: stay and monitor'],
['s25','50','b40','Tell a client to stop baclofen today because she feels drowsy.',1,'Abrupt stop: hallucinations, seizures, rebound spasticity.','Std','Baclofen: no abrupt stop']
];

/* CUE MATCH: 6 rounds x 6 pairs. [cue, condition, why, src]. fx = round focus. */
const XCUE=[
{id:'q1',ch:'50',tp:'b38',fx:'Neuro drug adverse cue → drug (phenytoin, valproate, baclofen, gabapentin, sumatriptan, naproxen)',t:'Neuro: name the drug',pairs:[
 ['Puffy, bleeding gums and nystagmus','Phenytoin','Gingival hyperplasia; nystagmus = high level.','Ch 53 S20'],
 ['Severe abdominal pain to the back and jaundice','Valproate','Pancreatitis and hepatic failure.','Ch 53 S22'],
 ['Drowsy, urinary frequency, glucose up in a client with MS','Baclofen','CNS depression, frequency, ↑glucose.','Ch 53 S27'],
 ['Dizzy and unsteady; taken with food for postherpetic pain','Gabapentin','Dizziness, ataxia; approved for postherpetic neuralgia.','Ch 53 S17–18'],
 ['Chest tightness 20 minutes after a migraine dose','Sumatriptan','Vasoconstriction; report chest pain.','Ch 52 S10–11'],
 ['Black stools after daily use for headaches','Naproxen','Boxed GI bleeding.','Ch 52 S6']]},
{id:'q2',ch:'21',tp:'b10',fx:'Ear/skin antibiotic side effect → drug (cipro, amoxicillin, doxy, neo-poly-HC, isotretinoin, acyclovir)',t:'Ear & skin: name the drug',pairs:[
 ['Achilles pain in a 68-year-old on prednisone','Ciprofloxacin','Boxed tendinitis/rupture.','Ch 60 S8'],
 ['Sore, swollen tongue and mouth sores in a child treated for otitis media','Amoxicillin','Glossitis, stomatitis.','Ch 60 S9'],
 ['Severe sunburn and epigastric pain in a client treated for rosacea','Doxycycline','Photosensitivity, GI distress.','Ch 61 S14'],
 ['Burning, stinging in the ear canal after drops for swimmer\'s ear','Neomycin–polymyxin B–hydrocortisone','Local burning, stinging.','Ch 60 S6'],
 ['Cracked lips, dry eyes and low mood on acne therapy','Isotretinoin','Dryness; depression.','Ch 61 S17'],
 ['Cold sore heals faster but comes back next month','Acyclovir','Shortens outbreaks; no cure.','Ch 61 S15']]},
{id:'q3',ch:'21',tp:'b15',fx:'Eye drop cue → drug (bimatoprost, timolol, atropine, ophthalmic cipro, dexamethasone, pilocarpine)',t:'Eye: name the drop',pairs:[
 ['Iris darkens and lashes grow longer','Bimatoprost','Prostaglandin analog effects.','Ch 59 S6'],
 ['Wheezing in a client with asthma after glaucoma drops','Timolol','Systemic beta-blockade.','Ch 59 S7'],
 ['Wide pupils, light sensitivity, blurred near vision','Atropine','Mydriasis + cycloplegia.','Ch 59 S5'],
 ['Purulent eye discharge treated with a fluoroquinolone','Ophthalmic ciprofloxacin','Bacterial conjunctivitis.','Ch 59 S10'],
 ['Itchy allergic conjunctivitis; IOP later rises','Dexamethasone','Steroid; ↑IOP.','Ch 59 S11'],
 ['Small pupils and dim vision at night','Pilocarpine','Cholinergic miosis.','Ch 59 S9']]},
{id:'q4',ch:'51',tp:'b24',fx:'Substance-use med → defining cue (naloxone, chlordiazepoxide, disulfiram, methadone, buprenorphine, naltrexone)',t:'Substance use: name the drug',pairs:[
 ['RR rises from 6 to 14 within minutes of the dose','Naloxone','Reverses opioid respiratory depression.','Ch 58 S15'],
 ['Given per CIWA-Ar score for tremor and agitation','Chlordiazepoxide','Alcohol withdrawal.','Ch 58 S11'],
 ['Flushing and vomiting after using mouthwash','Disulfiram','Acetaldehyde buildup.','Ch 58 S12'],
 ['Daily clinic dose; ECG shows a long QT','Methadone','Full agonist; QT.','Ch 58 S13'],
 ['Film dissolved under the tongue','Buprenorphine','Sublingual.','Ch 58 S14'],
 ['Rising ALT and fewer alcohol cravings','Naltrexone','Liver injury; ↓cravings.','Ch 58 S13']]},
{id:'q5',ch:'51',tp:'b30',fx:'Antipsychotic/stimulant cue → effect (dystonia, akathisia, TD, NMS, agranulocytosis, priapism)',t:'Psych meds: name the effect',pairs:[
 ['Neck twisted, eyes rolled up, 1 day after haloperidol','Acute dystonia','EPS; airway risk.','Ch 56 S10'],
 ['Constant pacing, cannot sit through a meal','Akathisia','EPS restlessness.','Ch 56 S10'],
 ['Lip smacking and tongue thrusting after 3 years','Tardive dyskinesia','Late EPS; may be permanent.','Ch 56 S10'],
 ['Temp 40 °C (104 °F), lead-pipe rigidity, confused','Neuroleptic malignant syndrome','Emergency.','Ch 56 S10'],
 ['Fever, sore throat, ANC 400/mm³ on clozapine','Agranulocytosis','Boxed, fatal.','Ch 56 S11'],
 ['Painful erection over 4 hours in a teen on methylphenidate','Priapism','Emergency.','Ch 57 S10 + Std']]},
{id:'q6',ch:'51',tp:'b33',fx:'Antidepressant/sleep cue → drug (fluoxetine, venlafaxine, phenelzine, bupropion, zolpidem, chlordiazepoxide)',t:'Mood & sleep: name the drug',pairs:[
 ['BP climbs from 122/78 to 148/94 after starting; blocks 5-HT + NE reuptake','Venlafaxine','SNRI; NE raises BP.','Ch 55 S13'],
 ['Taken each morning; low glucose in a client with diabetes','Fluoxetine','SSRI; hypoglycemia.','Ch 55 S12'],
 ['Severe headache after salami and red wine','Phenelzine','MAOI + tyramine.','Ch 55 S14'],
 ['First seizure in a client using it to quit smoking','Bupropion','Seizure risk.','Ch 55 S15'],
 ['Two nights of worse sleep after stopping','Zolpidem','Rebound insomnia.','Ch 54 S20'],
 ['Sedated and RR 8 after it was given with oxycodone','Chlordiazepoxide','Benzo + opioid boxed.','Ch 54 S14']]}
];
/* ---------- Push renderQ-format versions to XQ for validation (ids px-…) ---------- */
(function(){const ASK={act:'Place these nursing actions in priority order. Select the one that belongs at the top.',find:'Place these findings in priority order. Select the one that belongs at the top.',see:'Place these clients in priority order. Select the one that belongs at the top.'};
  XPRIO.forEach(p=>XQ.push({id:'px-'+p.id,tp:p.tp,fx:p.fx,fmt:'mc',stem:`<p>${p.sc}</p><p>${ASK[p.ask]}</p>`,
    o:p.items.map((it,k)=>[it[0],k===0?1:0,(k===0?'This comes first. ':`This is priority ${k+1} of 4, not first. `)+it[1]]),st:p.rule,src:p.src}));
  for(let g=0;g<5;g++){const rows=XSTOP.slice(g*5,g*5+5);
    XQ.push({id:'px-stop'+(g+1),tp:rows[0][2],fx:rows.map(r=>r[7]).join(' | '),fmt:'mx',stem:`<p>A nurse educator is observing a newly hired nurse. For each planned action, indicate whether it is appropriate or requires follow-up.</p>`,
      cols:['Appropriate','Requires follow-up'],rowHead:'Planned action',rows:rows.map(r=>[r[3],r[4]?1:0,r[5]]),st:'Hard stops are rules with no exceptions: compare each action with the rule, not with what seems helpful.',src:[...new Set(rows.map(r=>r[6]))].join('; ')})}
  XCUE.forEach(r=>XQ.push({id:'px-'+r.id,tp:r.tp,fx:r.fx,fmt:'mx',stem:`<p>A nurse is reviewing findings from several clients (${r.t.toLowerCase()}). For each finding, select the condition it most suggests.</p>`,
    cols:r.pairs.map(p=>p[1]),rowHead:'Finding',rows:r.pairs.map((p,k)=>[p[0],k,p[2]]),st:'Match the single hallmark cue, then rule out look-alikes.',src:[...new Set(r.pairs.map(p=>p[3]))].join('; ')}))})();

/* ---------- Shared engine ---------- */
const XMODES={
  prio:{t:'Priorities',ic:'⇅',col:'#C2410C',d:'Tap 4 actions, findings or clients in priority order. ABCs, Maslow, acute over chronic, safety.',unit:'rounds'},
  cascade:{t:'Cascades',ic:'⛓',col:'#7C3AED',d:'Start from the IF. Tap the cards in order to build the THEN chain. One card is a decoy.',unit:'chains'},
  stops:{t:'Hard stops',ic:'✋',col:'#DC2626',d:'Swipe or tap: Safe to do, or a Hard stop you never do. Instant rationale.',unit:'cards'},
  cue:{t:'Cue match',ic:'🎯',col:'#0E7490',d:'Tap a cue, then the condition it points to. Six pairs per round.',unit:'rounds'}};
let XS=null;
const xBest=()=>store.get('xbest',{});
function xPool(m){const src=m==='prio'?XPRIO:m==='cascade'?XCASC:m==='stops'?XSTOP.map(r=>({id:r[0],ch:r[1],tp:r[2],r})):XCUE;
  const f=src.filter(x=>filter==='all'||x.ch===filter||x.ch==='mix');return f.length?f:src}
function xTabs(cur){return `<div class=xm-tabs role=tablist>${Object.entries(XMODES).map(([k,v])=>`<button role=tab aria-selected=${k===cur} style="--xc:${v.col}" onclick="location.hash='${k}'"><i>${v.ic}</i><span>${v.t}</span></button>`).join('')}</div>`}
function xView(m){const v=XMODES[m];return `<div class=xm style="--xc:${v.col}">${xTabs(m)}<div id=xhost></div></div>`}
function xIntro(m){const v=XMODES[m],b=xBest()[m],n=xPool(m).length;XS=null;
  $('#xhost').innerHTML=`<div class=xm-intro><div class=xm-badge>${v.ic}</div><h2>${v.t}</h2><p>${v.d}</p>
  <div class=xm-meta><span><b>${n}</b> ${v.unit}${filter!=='all'?` · ${CH[filter].short}`:''}</span><span>Best <b>${b?b.pct+'%':'—'}</b></span><span>Best streak <b>${b?b.streak:0}</b></span></div>
  <button class="btn primary big xm-go" onclick="xStart('${m}')">Start</button></div>`}
function xStart(m,ids){let list=shuffle(xPool(m).slice());if(ids){const all=m==='prio'?XPRIO:m==='cascade'?XCASC:m==='stops'?XSTOP.map(r=>({id:r[0],ch:r[1],tp:r[2],r})):XCUE;list=shuffle(all.filter(x=>ids.includes(x.id)))}
  XS={m,list,i:0,pts:0,max:0,streak:0,bs:0,miss:[],missIds:[]};xShow()}
function xHead(){const n=XS.list.length,b=xBest()[XS.m];return `<div class=xh><div class=xh-row><span class=xh-n>${XMODES[XS.m].unit==='cards'?'Card':XMODES[XS.m].unit==='chains'?'Chain':'Round'} <b>${XS.i+1}</b>/${n}</span>
  <span class="xh-st${XS.streak>=2?' hot':''}" aria-label="streak">🔥 ${XS.streak}</span><span class=xh-sc>★ ${XS.pts}</span><span class=xh-b>Best ${b?b.pct+'%':'—'}</span></div>
  <div class=xh-bar><i style="width:${100*XS.i/n}%"></i></div></div>`}
function xShow(){const h=$('#xhost');if(!h||!XS)return;if(XS.i>=XS.list.length)return xEnd();
  h.innerHTML=xHead()+'<div id=xbody></div>';({prio:prioShow,cascade:cascShow,stops:stopShow,cue:cueShow})[XS.m](XS.list[XS.i]);$('#main').scrollTop=0}
function xScore(s,m,perfect){XS.pts+=s;XS.max+=m;XS.streak=perfect?XS.streak+1:0;XS.bs=Math.max(XS.bs,XS.streak);
  if(typeof Gx!=='undefined')Gx.award(perfect?1:0,1,null);
  const st=document.querySelector('.xh-st');if(st){st.textContent='🔥 '+XS.streak;st.classList.toggle('hot',XS.streak>=2)}const sc=document.querySelector('.xh-sc');if(sc)sc.textContent='★ '+XS.pts;
  const bar=document.querySelector('.xh-bar i');if(bar)bar.style.width=(100*(XS.i+1)/XS.list.length)+'%'}
function xNextBtn(){return `<div class=xm-next><button class="btn primary big" onclick="XS.i++;xShow()">${XS.i+1>=XS.list.length?'See results':'Next →'}</button></div>`}
function xEnd(){const p=XS.max?Math.round(100*XS.pts/XS.max):0;const all=xBest();const old=all[XS.m]||{pct:0,streak:0};const nb=p>old.pct;
  all[XS.m]={pct:Math.max(p,old.pct),streak:Math.max(XS.bs,old.streak)};store.set('xbest',all);const m=XS.m,ids=[...new Set(XS.missIds)];
  $('#xhost').innerHTML=`<div class="xm-end"><div class=xm-trophy>${p>=90?'🏆':p>=70?'⭐':'💪'}</div><h2>${XS.pts} / ${XS.max} · ${p}%${nb?' · new best!':''}</h2>
  <p>Longest streak <b>${XS.bs}</b> · ${XS.miss.length?`${XS.miss.length} to review`:'No misses'}</p>
  <div class=xm-endbtn><button class="btn primary" onclick="xStart('${m}')">Play again</button>${ids.length?`<button class=btn onclick="xStart('${m}',${esc(JSON.stringify(ids)).replace(/&quot;/g,"'")})">Redo misses (${ids.length})</button>`:''}<button class=btn onclick="location.hash='home'">Home</button></div></div>
  ${XS.miss.length?`<h3 class=xm-mh>Review your misses</h3><div class=xm-miss>${XS.miss.map(x=>`<div class=xm-mi><span class="pill ${x.ch&&CH[x.ch]?CH[x.ch].cls:''}">${x.ch&&CH[x.ch]?'Ch '+x.ch:'Mixed'}</span><b>${esc(x.q)}</b>${x.you?`<div class=xm-you><span>You</span>${esc(x.you)}</div>`:''}<div class=xm-ans><span>Answer</span>${esc(x.ans)}</div><p>${esc(x.why)}</p><small>${esc(x.src)}</small></div>`).join('')}</div>`:''}`;XS=null}

/* ---------- Priorities ---------- */
const RANKC=['#DC2626','#EA580C','#CA8A04','#0D9488'];
const XASK={act:'Rank the actions · 1 = do first',find:'Rank the findings · 1 = address first',see:'Rank the clients · 1 = see first'};
function prioShow(it){XS.sub={order:[],sh:shuffle([0,1,2,3])};
  $('#xbody').innerHTML=`<div class="xcard xp-sc"><span class="pill ${CH[it.ch].cls}">${CH[it.ch].name}</span><p>${esc(it.sc)}</p><b class=xp-ask>${XASK[it.ask]}</b></div>
  <div class=xp-list id=xplist>${XS.sub.sh.map(k=>`<button class=xp-o data-k=${k} onclick="prioTap(${k})"><em class=xp-rk></em><span>${esc(it.items[k][0])}</span></button>`).join('')}</div>
  <div class=xm-acts><button class=btn onclick="prioClear()">Clear</button><button class="btn primary big" id=xpchk disabled onclick="prioCheck()">Check order</button></div>`}
function prioPaint(){const o=XS.sub.order;document.querySelectorAll('.xp-o').forEach(b=>{const k=+b.dataset.k,r=o.indexOf(k);const e=b.querySelector('.xp-rk');
  e.textContent=r<0?'':r+1;b.classList.toggle('on',r>=0);b.style.setProperty('--rk',r<0?'transparent':RANKC[r])});const c=$('#xpchk');if(c)c.disabled=o.length<4}
function prioTap(k){const o=XS.sub.order,r=o.indexOf(k);if(r>=0)o.splice(r,1);else{o.push(k);if(o.length===3){const last=[0,1,2,3].find(x=>!o.includes(x));o.push(last)}}prioPaint()}
function prioClear(){XS.sub.order=[];prioPaint()}
function prioCheck(){const it=XS.list[XS.i],o=XS.sub.order;let s=0;o.forEach((k,p)=>{if(k===p)s++});const perfect=s===4;xScore(s,4,perfect);
  if(!perfect){XS.missIds.push(it.id);XS.miss.push({ch:it.ch,q:it.sc,you:o.map((k,p)=>`${p+1}. ${it.items[k][0]}`).join('  '),ans:it.items.map((x,p)=>`${p+1}. ${x[0]}`).join('  '),why:it.rule,src:it.src})}
  $('#xbody').innerHTML=`<div class="xcard xp-sc"><span class="pill ${CH[it.ch].cls}">${CH[it.ch].name}</span><p>${esc(it.sc)}</p></div>
  <div class="xm-verdict ${perfect?'ok':s>=2?'mid':'no'}"><b>${perfect?'Perfect order':`${s} of 4 in the right spot`}</b><span>${esc(it.rule)}</span></div>
  <ol class=xp-res>${it.items.map((x,p)=>{const y=o.indexOf(p);return `<li class="${y===p?'ok':'no'}" style="--rk:${RANKC[p]}"><em>${p+1}</em><div><b>${esc(x[0])}</b><span class=xp-you>${y===p?'✓ You ranked it '+(y+1):'✗ You ranked it '+(y+1)}</span><p>${esc(x[1])}</p></div></li>`}).join('')}</ol>
  <p class=xm-src>Source: ${esc(it.src)}</p>${xNextBtn()}`}

/* ---------- Cascades ---------- */
function cascShow(it){const cards=shuffle([...it.steps.slice(1).map((t,k)=>({t,k:k+1})),{t:it.decoy[0],k:-1}]);XS.sub={pos:1,mis:0,wrong:[],cards,done:false};
  $('#xbody').innerHTML=`<div class="xcard xc-top"><span class="pill ${CH[it.ch].cls}">${CH[it.ch].name}</span><h3>${esc(it.t)}</h3><small>Tap the next card in the chain. ${it.steps.length-1} steps + 1 decoy.</small></div>
  <div class=xc-grid><ol class=xc-chain id=xcchain>${it.steps.map((s,k)=>`<li class="xc-slot${k===0?' fill if':''}" data-k=${k}><em>${k===0?'IF':'THEN'}</em><span>${k===0?esc(s):'?'}</span></li>`).join('')}</ol>
  <div><div class=xc-msg id=xcmsg aria-live=polite>Which happens next?</div><div class=xc-pool id=xcpool>${cards.map((c,i)=>`<button class=xc-card data-i=${i} onclick="cascTap(${i})">${esc(c.t)}</button>`).join('')}</div></div></div><div id=xcrev></div>`}
function cascTap(i){const it=XS.list[XS.i],S=XS.sub;if(S.done)return;const c=S.cards[i],b=document.querySelector(`.xc-card[data-i="${i}"]`);if(!b||b.disabled)return;const msg=$('#xcmsg');
  if(c.k===S.pos){b.disabled=true;b.classList.add('used');const sl=document.querySelector(`.xc-slot[data-k="${S.pos}"]`);sl.classList.add('fill','pop');sl.querySelector('span').textContent=c.t;S.pos++;
    msg.textContent=S.pos<it.steps.length?'✓ Yes. What follows?':'✓ Chain complete';msg.className='xc-msg ok';if(S.pos>=it.steps.length)cascDone()}
  else{S.mis++;S.wrong.push(c.t);b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');msg.className='xc-msg no';msg.textContent=c.k<0?'✗ Not next. Ask: does this card belong in this chain at all?':'✗ Not next: that step comes later.'}}
function cascDone(){const it=XS.list[XS.i],S=XS.sub;S.done=true;const m=it.steps.length-1,s=Math.max(0,m-S.mis);xScore(s,m,S.mis===0);
  if(S.mis){XS.missIds.push(it.id);XS.miss.push({ch:it.ch,q:it.t,you:`${S.mis} wrong tap${S.mis>1?'s':''}: ${[...new Set(S.wrong)].join(' · ')}`,ans:it.steps.join(' → '),why:'Decoy: '+it.decoy[0]+'. '+it.decoy[1],src:it.src})}
  document.querySelectorAll('.xc-card').forEach(b=>{b.disabled=true;if(S.cards[+b.dataset.i].k<0)b.classList.add('decoy')});
  $('#xcrev').innerHTML=`<div class="xm-verdict ${S.mis===0?'ok':S.mis<=2?'mid':'no'}"><b>${S.mis===0?'Clean chain':`${S.mis} wrong tap${S.mis>1?'s':''}`}</b><span>${s} / ${m} points</span></div>
  <div class="xcard xc-rev"><div class=xc-decoy><b>Decoy:</b> ${esc(it.decoy[0])}. ${esc(it.decoy[1])}</div><h4>Then the nurse…</h4><ul>${it.act.map(a=>`<li>${esc(a)}</li>`).join('')}</ul><p class=xm-src>Source: ${esc(it.src)}</p></div>${xNextBtn()}`;
  $('#xcrev').scrollIntoView({behavior:'smooth',block:'start'})}

/* ---------- Hard stops ---------- */
function stopShow(it){const r=it.r;XS.sub={done:false};
  $('#xbody').innerHTML=`<div class=xs-stage><div class=xs-deck><div class=xs-ghost></div><div class=xs-ghost g2></div>
  <div class=xs-card id=xscard tabindex=0><span class="pill ${CH[r[1]].cls}">${CH[r[1]].name}</span><b class=xs-q>Would you do this?</b><p>${esc(r[3])}</p><small class=xs-hint>← Hard stop · swipe or tap · Safe →</small>
  <i class="xs-lean l">✋ HARD STOP</i><i class="xs-lean r">✓ SAFE</i></div></div></div>
  <div class=xs-btns><button class="xs-b stop" onclick="stopDecide(1)"><i>✋</i>Hard stop</button><button class="xs-b safe" onclick="stopDecide(0)"><i>✓</i>Safe</button></div><div id=xsrev></div>`;
  stopSwipe($('#xscard'))}
function stopSwipe(el){let x0=null,dx=0;el.addEventListener('pointerdown',e=>{if(XS.sub.done)return;x0=e.clientX;dx=0;el.setPointerCapture(e.pointerId);el.style.transition='none'});
  el.addEventListener('pointermove',e=>{if(x0==null)return;dx=e.clientX-x0;el.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`;el.dataset.lean=dx<-30?'l':dx>30?'r':''});
  const up=()=>{if(x0==null)return;x0=null;el.style.transition='';if(Math.abs(dx)>80)stopDecide(dx<0?1:0);else{el.style.transform='';el.dataset.lean=''}dx=0};
  el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
function stopDecide(v){if(!XS||XS.m!=='stops'||XS.sub.done)return;XS.sub.done=true;const r=XS.list[XS.i].r,ok=v===r[4];xScore(ok?1:0,1,ok);
  if(!ok){XS.missIds.push(r[0]);XS.miss.push({ch:r[1],q:r[3],you:v?'Hard stop':'Safe',ans:r[4]?'Hard stop':'Safe',why:r[5],src:r[6]})}
  const el=$('#xscard');el.style.transition='';el.style.transform='';el.dataset.lean='';el.classList.add('out',v?'gl':'gr');
  document.querySelectorAll('.xs-b').forEach(b=>b.disabled=true);
  $('#xsrev').innerHTML=`<div class="xm-verdict ${ok?'ok':'no'}"><b>${ok?'Correct':'Not quite'}: ${r[4]?'✋ Hard stop':'✓ Safe to do'}</b><span>You chose ${v?'Hard stop':'Safe'}</span></div>
  <div class="xcard xs-why"><p>${esc(r[5])}</p><p class=xm-src>Source: ${esc(r[6])}</p></div>${xNextBtn()}`}
document.addEventListener('keydown',e=>{if(!XS||XS.m!=='stops'||XS.sub.done)return;if(e.key==='ArrowLeft')stopDecide(1);else if(e.key==='ArrowRight')stopDecide(0)});

/* ---------- Cue match ---------- */
const PAIRC=['#2563EB','#DB2777','#0D9488','#D97706','#7C3AED','#DC2626'];
function cueShow(it){XS.sub={sel:null,side:null,done:{},mis:0,wrong:[],cu:shuffle([0,1,2,3,4,5]),co:shuffle([0,1,2,3,4,5]),n:0};
  $('#xbody').innerHTML=`<div class="xcard xq-top"><span class="pill ${it.ch==='mix'?'':CH[it.ch].cls}">${it.ch==='mix'?'Mixed chapters':CH[it.ch].name}</span><h3>${esc(it.t)}</h3><small>Tap a cue, then the condition it points to.</small></div>
  <div class=xq-grid><div><h4 class=xq-h>Cues</h4><div class=xq-col>${XS.sub.cu.map(k=>`<button class="xq-b cue" data-k=${k} onclick="cueTap('cue',${k})">${esc(it.pairs[k][0])}</button>`).join('')}</div></div>
  <div><h4 class=xq-h>Conditions</h4><div class="xq-col xq-conds">${XS.sub.co.map(k=>`<button class="xq-b cond" data-k=${k} onclick="cueTap('cond',${k})">${esc(it.pairs[k][1])}</button>`).join('')}</div></div></div>
  <div class=xc-msg id=xqmsg aria-live=polite>0 of 6 matched</div><div id=xqrev></div>`}
function cueTap(side,k){const S=XS.sub,it=XS.list[XS.i];const me=document.querySelector(`.xq-b.${side}[data-k="${k}"]`);if(!me||me.classList.contains('lock'))return;
  if(S.sel==null||S.side===side){S.sel=k;S.side=side;document.querySelectorAll('.xq-b').forEach(b=>b.classList.toggle('sel',b.classList.contains(side)&&+b.dataset.k===k));return}
  const cue=side==='cue'?k:S.sel,cond=side==='cond'?k:S.sel;const bc=document.querySelector(`.xq-b.cue[data-k="${cue}"]`),bd=document.querySelector(`.xq-b.cond[data-k="${cond}"]`);
  document.querySelectorAll('.xq-b').forEach(b=>b.classList.remove('sel'));S.sel=null;S.side=null;const msg=$('#xqmsg');
  if(cue===cond){S.done[cue]=1;const col=PAIRC[S.n%6];S.n++;[bc,bd].forEach(b=>{b.classList.add('lock');b.style.setProperty('--pc',col);b.disabled=true});msg.className='xc-msg ok';msg.textContent=`✓ Match · ${S.n} of 6`;if(S.n===6)cueDone()}
  else{S.mis++;S.wrong.push([cue,cond]);[bc,bd].forEach(b=>{b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake')});msg.className='xc-msg no';msg.textContent=`✗ Not a match · ${S.n} of 6`}}
function cueDone(){const it=XS.list[XS.i],S=XS.sub;const s=Math.max(0,6-S.mis);xScore(s,6,S.mis===0);
  if(S.mis){XS.missIds.push(it.id);const seen=new Set();S.wrong.forEach(([c,d])=>{if(seen.has(c))return;seen.add(c);const p=it.pairs[c];XS.miss.push({ch:it.ch==='mix'?'':it.ch,q:p[0],you:it.pairs[d][1],ans:p[1],why:p[2],src:p[3]})})}
  $('#xqrev').innerHTML=`<div class="xm-verdict ${S.mis===0?'ok':S.mis<=2?'mid':'no'}"><b>${S.mis===0?'All six, no misses':`${S.mis} wrong match${S.mis>1?'es':''}`}</b><span>${s} / 6 points</span></div>
  <div class="xcard xq-rev">${it.pairs.map((p,k)=>`<div class=xq-ri><b>${esc(p[0])}</b><span class=xq-arrow>→ ${esc(p[1])}</span><p>${esc(p[2])} <small>${esc(p[3])}</small></p></div>`).join('')}</div>${xNextBtn()}`;
  $('#xqrev').scrollIntoView({behavior:'smooth',block:'start'})}

/* ---------- Routes ---------- */
['prio','cascade','stops','cue'].forEach(m=>{VIEWS[m]=()=>xView(m);VIEWS[m].after=()=>xIntro(m)});
