/* ---------- Triage / priority game: charge-nurse rounds (see first · delegate · first action) ----------
   Route #triage. 30 rounds (Neuro / Eye-Ear-Skin / Psych & Substance × 10). Each round is also pushed to XQ (see/act → mc, del → mx).
   POOL ANGLE: cross-client pharm prioritization, delegation of med tasks by scope, and first action at the bedside.
   Round: {id,tp,ch,k:'see'|'del'|'act',unit,stem,cl|rows|o,st,src,fx}
   see client: {rm,nm,dx,v:'HR · BP · …',n:'note',sum:'short line (XQ option)',r:rank 1–4,rat} */
const TRI=[
/* ===================== Neuro · Ch 52–53 (slot 50) ===================== */
{id:'tri-01',tp:'b39',ch:'50',k:'see',unit:'5 West · Neuroscience',fx:'Charge-nurse ranking: valproate pancreatitis (epigastric pain to the back, lipase up) outranks phenytoin toxicity, baclofen glucose and gum overgrowth',
stem:`<p>The charge nurse receives 0700 report on four clients taking antiseizure or antispasticity drugs.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'512',nm:'Ms. Albescu, 27',dx:'Absence seizures, valproate',v:'HR 112 · BP 104/66 · RR 22 · T 37.9 °C (100.2 °F)',n:"Epigastric pain boring through to her back since 0400; vomited twice. Lipase 640 U/L (0 to 160 U/L). Valproate level 112 mcg/mL (50 to 100 mcg/mL).",sum:'Valproate: epigastric pain to the back, vomiting, lipase 640 U/L',r:1,
  rat:"Pancreatitis is one of valproate's two most life-threatening adverse effects, and the boxed warning says to stop the drug at any sign of it. High levels raise the risk. Hold the 0900 dose and notify the provider."},
 {rm:'514',nm:'Mr. Kowalczyk, 44',dx:'Tonic-clonic seizures, phenytoin',v:'HR 78 · BP 128/76 · RR 16 · SpO₂ 98%',n:"Phenytoin level 24 mcg/mL (10 to 20 mcg/mL). New nystagmus and an unsteady gait.",sum:'Phenytoin 24 mcg/mL; new nystagmus, unsteady gait',r:2,
  rat:"High phenytoin levels cause nystagmus, lethargy and, if they keep climbing, coma. He needs the dose held and a fall plan, but his airway and vital signs are stable."},
 {rm:'516',nm:'Ms. Ferraro, 58',dx:'Multiple sclerosis, baclofen',v:'HR 82 · BP 118/72 · RR 16 · SpO₂ 97%',n:"Fasting glucose 146 mg/dL (74 to 106 mg/dL); 132 mg/dL last week. No symptoms.",sum:'Baclofen: fasting glucose 146 mg/dL, no symptoms',r:3,
  rat:"Baclofen can raise blood glucose, sometimes enough to need an oral hypoglycemic. Report it today; she has no symptoms."},
 {rm:'518',nm:'Liam Ostrowski, 15',dx:'Epilepsy, phenytoin × 3 years',v:'HR 74 · BP 112/68 · RR 14 · SpO₂ 99%',n:"Gums are overgrown and bleed a little when he brushes. Level 14 mcg/mL.",sum:'Phenytoin: overgrown gums that bleed slightly with brushing',r:4,
  rat:"Gingival hyperplasia is a common phenytoin effect, especially in young clients. He needs oral-care teaching and a dental referral, not the first visit."}],
st:'A boxed-warning organ injury with lab proof outranks an out-of-range level with stable vital signs.',src:'Ch 53 S20, S22, S27'},

{id:'tri-02',tp:'b38',ch:'50',k:'see',unit:'Neurology clinic · phone triage',fx:'Phone triage: stopping phenytoin abruptly with a returning aura is the priority call over contraceptive, gum and ID-bracelet questions',
stem:`<p>A clinic nurse has four voicemails from clients who take phenytoin.</p><p>Which client should the nurse call back <b>first</b>?</p>`,
cl:[{rm:'V1',nm:'Mr. Delacroix, 36',dx:'Phenytoin × 4 years',v:'Voicemail 0815',n:"“I quit the phenytoin Saturday because my gums look bad. This morning I got that funny smell I used to get before a seizure.”",sum:'Stopped phenytoin 3 days ago; an aura came back this morning',r:1,
  rat:"Stopping phenytoin suddenly can bring on seizures, including status epilepticus, and the returning aura is a warning. He needs instructions now (do not drive, restart or get seen today per the provider)."},
 {rm:'V2',nm:'Ms. Haddad, 23',dx:'Phenytoin × 1 year',v:'Voicemail 0840',n:"“I just started dating someone. Do I need birth control if I'm on this?”",sum:'Asks whether she needs birth control on phenytoin',r:2,
  rat:"Phenytoin can cause birth defects, so the slide teaches contraception for clients who can become pregnant. Call back today, but nothing is happening to her right now."},
 {rm:'V3',nm:'Mr. Yilmaz, 51',dx:'Phenytoin × 8 years',v:'Voicemail 0905',n:"“My gums bleed a bit when I brush. Is that from the pill?”",sum:'Gums bleed a little when brushing',r:3,
  rat:"Gingival hyperplasia is expected. Reinforce soft-brush oral care and regular dental checkups."},
 {rm:'V4',nm:'Ms. Brannock, 67',dx:'Phenytoin, new start',v:'Voicemail 0920',n:"“Where do I get the bracelet the nurse mentioned?”",sum:'Asks where to get a medical alert bracelet',r:4,
  rat:"The medical alert bracelet is correct teaching; this is an information request with no risk today."}],
st:'In phone triage, a client who already stopped the drug and has symptoms beats every question about future use.',src:'Ch 53 S20'},

{id:'tri-03',tp:'b40',ch:'50',k:'del',unit:'Rehab · MS unit',fx:'Baclofen care by scope: gait-belt walking and fingerstick glucose = AP, oral baclofen and reinforcing no abrupt stop = LPN, new confusion and first hyperglycemia teaching = RN',
stem:`<p>Mr. Achterberg, 49, has multiple sclerosis and takes baclofen 10 mg PO three times daily. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Walk him to the bathroom with a gait belt",2,"Baclofen causes drowsiness, dizziness and weakness, so he is a fall risk. Assisted ambulation of a stable client is within AP scope."],
 ["Obtain his before-lunch fingerstick glucose",2,"A routine capillary glucose on a stable client is a standard AP skill; the RN interprets it because baclofen can raise glucose."],
 ["Give the scheduled 1300 dose of oral baclofen",1,"A routine oral medication for a stable client is within LPN scope."],
 ["Reinforce that baclofen must never be stopped suddenly",1,"The LPN reinforces teaching the RN has started. <b class=std>Std</b> Abrupt withdrawal can cause hallucinations and seizures."],
 ["Assess new confusion and decide whether to hold the next dose",0,"Confusion is a listed baclofen effect, but deciding what a change means and whether to hold a drug is RN judgment."],
 ["Teach him why his glucose may run high and what to report",0,"Initial teaching is an RN responsibility. Elevated glucose may need an oral hypoglycemic."]],
st:'Doing a routine skill can be delegated; judging a new finding and first-time teaching cannot.',src:'Ch 53 S27'},

{id:'tri-04',tp:'b41',ch:'50',k:'act',unit:'Pre-op holding',fx:"A surgeon's “stop all home meds” order for long-term gabapentin is clarified first because gabapentin must not be stopped abruptly",
stem:`<p>Ms. Nakashima, 61, is admitted for a hip replacement tomorrow. She has taken gabapentin 600 mg PO three times daily for 2 years for postherpetic neuralgia and has a history of partial seizures. The admission order reads: “Discontinue all home medications.” She can take oral medications.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Clarify the gabapentin order with the surgeon",1,"Gabapentin should not be stopped abruptly; the slide teaching is to taper. A sudden stop after 2 years risks withdrawal and seizures, so the blanket order needs clarification before the next dose is missed."],
 ["Hold the gabapentin as the order is written",0,"Following the order without questioning it leads to an abrupt stop in a client with a seizure history."],
 ["Give the dose with an antacid to protect her stomach",0,"Antacids reduce gabapentin absorption, and this does not address the discontinuation order."],
 ["Tell her to take her own supply at the usual times",0,"<b class=std>Std</b> Home medications are not self-administered without a prescription; this bypasses the order instead of clarifying it."]],
st:'A blanket order is still an order to question when one drug on the list cannot stop suddenly.',src:'Ch 53 S17–18'},

{id:'tri-05',tp:'b3',ch:'50',k:'act',unit:'Emergency department',fx:'Sumatriptan is held and clarified when BP is 182/106 (uncontrolled hypertension) even though the migraine is severe',
stem:`<p>Mr. Okafor, 47, has a severe migraine with photophobia and nausea. He has a history of hypertension and ran out of lisinopril 5 days ago. BP 182/106 mm Hg, HR 94/min, SpO₂ 98%. The provider prescribes sumatriptan 6 mg subcutaneously now.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Hold the sumatriptan and contact the provider",1,"Sumatriptan constricts blood vessels through 5-HT1 receptors. <b class=std>Std</b> Uncontrolled hypertension is a contraindication because the drug can raise BP further and cause ischemia."],
 ["Give the injection and recheck BP in 1 hour",0,"Giving a vasoconstrictor with a BP of 182/106 risks a hypertensive emergency, stroke or MI."],
 ["Give it orally instead of subcutaneously",0,"Changing the route does not remove the vasoconstriction; the contraindication is the drug itself."],
 ["Darken the room and give the dose in 30 minutes",0,"A quiet, dark room helps migraine, but delaying an unsafe dose does not make it safe."]],
st:'Ask what the drug does to vessels, then check whether those vessels can tolerate it.',src:'Ch 52 S10–11 (Std)'},

{id:'tri-06',tp:'b4',ch:'50',k:'see',unit:'Medical unit',fx:'Of four clients with naproxen prescribed, black stools on warfarin is seen first; CKD creatinine second',
stem:`<p>Four clients on a medical unit have naproxen 500 mg PO prescribed at 0900.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'302',nm:'Mr. Lindqvist, 74',dx:'Atrial fibrillation on warfarin; back pain',v:'HR 108 · BP 102/60 · RR 18 · SpO₂ 97%',n:"Two black, tarry stools overnight. INR 3.4 (2.0 to 3.0 target).",sum:'On warfarin: black stools overnight, HR 108, INR 3.4',r:1,
  rat:"Anticoagulant use is a naproxen risk factor for bleeding, and tarry stools with a rising HR suggest an active GI bleed. Hold the naproxen and assess him first."},
 {rm:'304',nm:'Ms. Abernethy, 66',dx:'Chronic kidney disease, gout flare',v:'HR 80 · BP 138/84 · RR 16 · SpO₂ 98%',n:"Creatinine 2.3 mg/dL (0.5 to 1.1 mg/dL), unchanged from last month.",sum:'CKD: creatinine 2.3 mg/dL, unchanged',r:2,
  rat:"NSAIDs reduce kidney blood flow, so renal disease is a reason to avoid naproxen. Hold and clarify before 0900; she is stable."},
 {rm:'306',nm:'Mr. Petrakis, 52',dx:'Migraine',v:'HR 76 · BP 124/78 · RR 16 · SpO₂ 99%',n:"Mild stomach upset after yesterday's dose, taken without food.",sum:'Mild stomach upset after a dose taken without food',r:3,
  rat:"GI upset is common and is reduced by taking naproxen with food or milk. Teach after the higher-risk clients."},
 {rm:'308',nm:'Ms. Quintero, 39',dx:'Tension headache',v:'HR 72 · BP 118/70 · RR 14 · SpO₂ 99%',n:"Asks how long she can keep using naproxen for her headaches.",sum:'Asks how long she can keep using naproxen',r:4,
  rat:"A question about duration is a teaching need with no current risk. <b class=std>Std</b> Frequent analgesic use can cause medication-overuse headache."}],
st:'A risk factor that is already causing harm outranks a risk factor that might.',src:'Ch 52 S6'},

{id:'tri-07',tp:'b2',ch:'50',k:'act',unit:'Emergency department',fx:'At the start of a cluster attack the first action is 100% oxygen, which aborts it by cerebral vasoconstriction, before oral analgesics',
stem:`<p>Mr. Halvorsen, 34, arrives 5 minutes into a cluster headache attack: stabbing pain behind his right eye, right-sided tearing and nasal congestion. He is pacing and cannot sit still. Prescriptions include 100% oxygen, sumatriptan 6 mg subcutaneously PRN, and naproxen 500 mg PO PRN.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Start 100% oxygen by non-rebreather mask",1,"High-concentration oxygen causes cerebral vasoconstriction, which narrows the dilated vessels and can abort the attack within minutes. It is the first-line abortive at onset."],
 ["Give the PRN naproxen with a glass of milk",0,"Oral NSAIDs act too slowly for a cluster attack that peaks within minutes."],
 ["Help him lie flat in a dark, quiet room",0,"Clients with cluster headache cannot lie still, and lying down does not abort the attack. A dark room fits migraine."],
 ["Give the sumatriptan before trying oxygen",0,"Subcutaneous sumatriptan is the backup if oxygen is not enough; oxygen comes first."]],
st:'Pick the treatment that works fastest on the mechanism: dilated vessels need constriction.',src:'Ch 52 S3, S5'},

{id:'tri-08',tp:'b1',ch:'50',k:'del',unit:'Headache clinic',fx:'Cluster/tension risk-factor work by scope: vital signs and dimming lights = AP, reinforcing alcohol and smoking avoidance = LPN, risk-factor teaching plan and a new neuro deficit = RN',
stem:`<p>Mr. Barzani, 42, smokes 1 pack per day and has had cluster headaches every night at 0200 for 3 weeks. Today he also reports tension-type headaches at work. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Measure his vital signs on arrival",2,"Routine vital signs on a stable client are within AP scope."],
 ["Dim the room lights while he waits",2,"Comfort measures are within AP scope."],
 ["Reinforce that alcohol during a cluster period can set off an attack",1,"Reinforcing a known risk factor the RN has taught is within LPN scope."],
 ["Give him the clinic's printed smoking-cessation resources the RN selected",1,"Smoking is a cluster risk factor. Providing and reinforcing materials the RN chose is within LPN scope."],
 ["Identify his tension-headache triggers (stress, skipped meals, posture) and plan the teaching",0,"Assessing risk factors and planning teaching are RN responsibilities. Stress triggers both headache types."],
 ["Assess new weakness in his left hand that began today",0,"A new neurologic deficit is not part of cluster headache and needs immediate RN assessment."]],
st:'Reinforcing a risk factor can be shared; identifying them and planning the teaching stay with the RN.',src:'Ch 52 S2, S5 (Std)'},

{id:'tri-09',tp:'x50b',ch:'50',k:'see',unit:'Epilepsy monitoring unit',fx:'A seizure lasting over 5 minutes (status epilepticus) outranks a spreading phenobarbital rash',
stem:`<p>The charge nurse hears four reports at once on the epilepsy monitoring unit.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'E1',nm:'Mr. Ruiz-Abadi, 29',dx:'Epilepsy, phenytoin',v:'SpO₂ 88% · HR 132',n:"Tonic-clonic seizure that began 6 minutes ago and has not stopped.",sum:'Tonic-clonic seizure still going after 6 minutes; SpO₂ 88%',r:1,
  rat:"Status epilepticus is a medical emergency. He needs airway support, oxygen and IV diazepam or lorazepam now."},
 {rm:'E2',nm:'Ms. Pruitt, 33',dx:'Epilepsy, phenobarbital',v:'HR 96 · BP 122/78 · T 38.0 °C (100.4 °F)',n:"Rash that started on her trunk this morning has spread to her arms and legs.",sum:'Phenobarbital: rash spreading from trunk to arms and legs',r:2,
  rat:"A spreading rash on phenobarbital can be Stevens-Johnson syndrome and needs prompt evaluation, right after the client who is actively seizing."},
 {rm:'E3',nm:'Mr. Whitcombe, 55',dx:'Received IV diazepam at 0940',v:'RR 14 · SpO₂ 96% · BP 116/72',n:"Sleepy but rouses to voice 30 minutes after the dose.",sum:'Sleepy but rousable 30 minutes after IV diazepam; RR 14',r:3,
  rat:"Drowsiness is expected after diazepam. His breathing is adequate; keep monitoring respirations."},
 {rm:'E4',nm:'Ms. Calloway, 41',dx:'Partial seizures, gabapentin add-on',v:'HR 80 · BP 120/74 · RR 16',n:"Mild dizziness on standing since the dose was increased.",sum:'Gabapentin: mild dizziness on standing after a dose increase',r:4,
  rat:"Dizziness is a common gabapentin effect. Teach fall precautions after the others."}],
st:'An ongoing seizure is an airway problem happening now.',src:'Ch 53 S8–10, S14–16'},

{id:'tri-10',tp:'b39',ch:'50',k:'act',unit:'Neurology clinic',fx:'Positive pregnancy test on valproate at a visit: report to the provider before the next dose because of neural tube defect risk',
stem:`<p>Ms. Varga, 26, takes valproate 500 mg PO twice daily for absence seizures. At today's visit her urine pregnancy test is positive; she estimates she is 5 weeks pregnant. Valproate level 78 mcg/mL (50 to 100 mcg/mL). She asks whether she should stop the drug today.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Notify the provider before her next dose is due",1,"Valproate is teratogenic and causes major malformations, especially neural tube defects. The provider must decide how to change therapy without triggering seizures."],
 ["Tell her to stop valproate immediately",0,"An abrupt stop can cause seizures, which also harm the fetus. The change must be planned by the provider."],
 ["Reassure her that a level of 78 is therapeutic",0,"A therapeutic level does not lower the risk of birth defects."],
 ["Schedule a follow-up level in 3 months",0,"Routine monitoring delays a decision that must be made during early pregnancy."]],
st:'When the drug threatens the fetus and stopping it threatens the client, the provider decides; the nurse reports now.',src:'Ch 53 S22'},

/* ===================== Eye, Ear & Skin · Ch 59–61 (slot 21) ===================== */
{id:'tri-11',tp:'b16',ch:'21',k:'see',unit:'Ophthalmology clinic',fx:'Among timolol clients, new wheezing in a client with asthma is seen first, before bradycardia 52 and expected stinging',
stem:`<p>Four clients received their first dose of timolol 0.5% eye drops in the clinic 20 minutes ago.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'C1',nm:'Ms. Adeyemi, 38',dx:'Open-angle glaucoma; asthma',v:'RR 26 · SpO₂ 91% · HR 104',n:"New wheezing and chest tightness; using accessory muscles.",sum:'Asthma history: new wheezing, SpO₂ 91%, accessory muscles',r:1,
  rat:"Timolol is a nonselective beta blocker. Absorbed systemically, it can cause bronchospasm, which is why asthma is a contraindication. Her airway is the priority."},
 {rm:'C2',nm:'Mr. Fitzwilliam, 72',dx:'Ocular hypertension',v:'HR 52 · BP 118/70 · RR 16',n:"HR 64 before the drops. No dizziness.",sum:'HR 64 → 52 after the drops; no dizziness',r:2,
  rat:"Bradycardia suggests systemic beta blockade. He has no symptoms, so he is seen after the client who cannot breathe."},
 {rm:'C3',nm:'Ms. Larkspur, 59',dx:'Open-angle glaucoma',v:'HR 76 · BP 126/80 · RR 16',n:"Burning and stinging in both eyes after the drops.",sum:'Burning and stinging in both eyes',r:3,
  rat:"Burning and stinging are expected local effects of timolol."},
 {rm:'C4',nm:'Mr. Osei, 64',dx:'Open-angle glaucoma',v:'HR 80 · BP 130/82 · RR 16',n:"Asks why he should press on the inner corner of his eye.",sum:'Asks why to press the inner corner of the eye',r:4,
  rat:"Nasolacrimal occlusion limits systemic absorption. This is a teaching question with no risk now."}],
st:'An eye drop that reaches the lungs makes the airway the priority.',src:'Ch 59 S7'},

{id:'tri-12',tp:'b18',ch:'21',k:'see',unit:'Pediatric eye clinic',fx:'Atropine drops in a child: hot, flushed skin with tachycardia and confusion (systemic toxicity) outranks blurred vision and photophobia',
stem:`<p>Four clients had atropine 1% eye drops instilled this morning.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'P1',nm:'Mateo Reyes, 4',dx:'Amblyopia, atropine drops',v:'T 39.2 °C (102.6 °F) · HR 168 · RR 28',n:"Skin hot, red and dry; mother says he is “talking to people who aren't there.”",sum:'Age 4: T 39.2 °C (102.6 °F), HR 168, hot dry skin, confused',r:1,
  rat:"These are signs of systemic anticholinergic toxicity from absorbed atropine. Small children are at highest risk."},
 {rm:'P2',nm:'Mr. Gallagher, 45',dx:'Uveitis, atropine drops',v:'HR 84 · BP 128/80 · RR 16',n:"Blurred vision; says he will drive himself home.",sum:'Blurred vision; plans to drive himself home',r:2,
  rat:"Blurred vision is expected, but driving before it clears is a safety risk. Address it before he leaves."},
 {rm:'P3',nm:'Ms. Tanaka, 31',dx:'Eye exam, atropine drops',v:'HR 78 · BP 116/72 · RR 14',n:"Light bothers her eyes in the bright hallway.",sum:'Light sensitivity in the bright hallway',r:3,
  rat:"Photophobia from mydriasis is expected; sunglasses help."},
 {rm:'P4',nm:'Mr. Lindgren, 52',dx:'Uveitis, atropine drops',v:'HR 76 · BP 124/78 · RR 16',n:"Asks how long the stinging will last.",sum:'Asks how long the stinging will last',r:4,
  rat:"Stinging is expected and lessens over time."}],
st:'Expected local effects wait; signs that the drug reached the whole body do not.',src:'Ch 59 S5 (Std)'},

{id:'tri-13',tp:'b14',ch:'21',k:'del',unit:'Ophthalmology unit',fx:'Atropine eye drops by scope: instilling and lacrimal-sac pressure = LPN, dimming lights and walking with blurred vision = AP, first technique teaching and new eye pain = RN',
stem:`<p>Mr. Castellanos, 60, has anterior uveitis and has atropine 1% eye drops and prednisolone eye drops prescribed. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Instill the atropine drop into the lower conjunctival sac",1,"Giving a prescribed ophthalmic drug to a stable client is within LPN scope."],
 ["Press over the lacrimal sac for 1 to 2 minutes after the drop",1,"Nasolacrimal occlusion is part of correct administration; it limits systemic absorption."],
 ["Wait 5 to 10 minutes before the second eye drop",1,"Separating different drops is part of administration, so it stays with the person giving them."],
 ["Close the blinds and lower the room lights",2,"A comfort measure for photophobia is within AP scope."],
 ["Walk with him to the bathroom while his vision is blurred",2,"Assisted ambulation for a fall risk is within AP scope."],
 ["Teach him the eye-drop technique for home before discharge",0,"Initial teaching is an RN responsibility."]],
st:'Whoever gives the drop does every step of giving it; AP handles safety and comfort.',src:'Ch 59 S5, S12'},

{id:'tri-14',tp:'b9',ch:'21',k:'see',unit:'Dermatology clinic · phone triage',fx:'Isotretinoin calls: hopelessness is returned first, before a late period, dry lips with nosebleeds, and a vitamin A question',
stem:`<p>A dermatology nurse is returning four calls from clients taking isotretinoin.</p><p>Which client should the nurse call back <b>first</b>?</p>`,
cl:[{rm:'D1',nm:'Jaden Moore, 18',dx:'Isotretinoin × 2 months',v:'Message from his mother',n:"“He stays in his room, gave away his guitar and said nothing matters anymore.”",sum:'Withdrawn, gave away his guitar, says nothing matters',r:1,
  rat:"Depression and suicidal ideation are serious isotretinoin effects. Giving away possessions is a warning sign that needs action now."},
 {rm:'D2',nm:'Ms. Pellegrini, 22',dx:'Isotretinoin × 4 months',v:'Voicemail',n:"“My period is 9 days late. I've been using condoms only.”",sum:'Period 9 days late; using condoms only',r:2,
  rat:"Isotretinoin causes birth defects and requires two forms of birth control. She needs a pregnancy test and to stop the drug today, right after the safety call."},
 {rm:'D3',nm:'Mr. Huang, 19',dx:'Isotretinoin × 6 weeks',v:'Voicemail',n:"Cracked lips and occasional nosebleeds.",sum:'Cracked lips and occasional nosebleeds',r:3,
  rat:"Dry lips, skin and mucous membranes are expected. Teach lip balm and humidification."},
 {rm:'D4',nm:'Ms. Okonkwo, 24',dx:'Isotretinoin, starting next week',v:'Portal message',n:"Asks whether she can keep taking her vitamin A gummies.",sum:'Asks whether she can keep taking vitamin A gummies',r:4,
  rat:"Vitamin A supplements are avoided with isotretinoin. Answer today; she has not started the drug."}],
st:'Safety of the client (suicide risk) comes before safety of a possible pregnancy, and both before expected effects.',src:'Ch 61 S17'},

{id:'tri-15',tp:'b12',ch:'21',k:'see',unit:'Pediatric unit',fx:'Amoxicillin: stridor with hives after the first dose outranks profuse diarrhea, thrush and nausea',
stem:`<p>The charge nurse receives reports on four children taking amoxicillin.</p><p>Which child should the nurse see <b>first</b>?</p>`,
cl:[{rm:'210',nm:'Ava Lindholm, 6',dx:'Otitis media, first dose 20 min ago',v:'RR 32 · SpO₂ 92% · HR 140',n:"Hives on her chest; high-pitched noise when she breathes in; lips swelling.",sum:'First dose 20 min ago: hives, stridor, lip swelling',r:1,
  rat:"Stridor and lip swelling after a penicillin dose mean anaphylaxis with airway involvement. Stop the drug and give epinephrine per protocol."},
 {rm:'212',nm:'Noah Petrov, 3',dx:'Pneumonia, day 6',v:'T 38.6 °C (101.5 °F) · HR 128',n:"Seven watery stools since midnight with cramping.",sum:'Day 6: seven watery stools since midnight, T 38.6 °C (101.5 °F)',r:2,
  rat:"Profuse watery diarrhea with fever can be C. difficile from disrupted flora. It needs a stool test and contact precautions."},
 {rm:'214',nm:'Lily Brandt, 2',dx:'Otitis media, day 5',v:'T 37.1 °C (98.8 °F) · HR 110',n:"White patches on her tongue that do not wipe off.",sum:'Day 5: white patches on the tongue',r:3,
  rat:"Oral thrush is a superinfection that needs treatment but is not urgent."},
 {rm:'216',nm:'Ethan Moreau, 8',dx:'Strep pharyngitis, day 2',v:'T 37.0 °C (98.6 °F) · HR 92',n:"Mild nausea after doses.",sum:'Day 2: mild nausea after doses',r:4,
  rat:"Nausea is a common, expected GI effect; giving the dose with food can help."}],
st:'Airway first: a new noise on inspiration after a first dose is anaphylaxis until proven otherwise.',src:'Ch 60 S9'},

{id:'tri-16',tp:'b7',ch:'21',k:'see',unit:'Dermatology clinic',fx:'Doxycycline clinic: a new pregnancy is the first follow-up, then blistering sunburn, then yeast superinfection, then mild nausea',
stem:`<p>Four clients taking doxycycline for acne are in the clinic today.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'A1',nm:'Ms. Delgado, 25',dx:'Doxycycline × 3 months',v:'HR 78 · BP 112/70',n:"Home pregnancy test positive 2 days ago; still taking doxycycline.",sum:'Positive home pregnancy test; still taking doxycycline',r:1,
  rat:"Doxycycline is avoided in pregnancy because it affects fetal bones and teeth. Stop the drug and notify the provider today."},
 {rm:'A2',nm:'Mr. Strand, 19',dx:'Doxycycline × 6 weeks',v:'HR 82 · BP 120/76',n:"Blistering sunburn on his shoulders after 30 minutes outdoors.",sum:'Blistering sunburn after 30 minutes outdoors',r:2,
  rat:"Photosensitivity is a doxycycline side effect. He needs burn care and sun-protection teaching."},
 {rm:'A3',nm:'Ms. Ito, 28',dx:'Doxycycline × 2 months',v:'HR 76 · BP 114/72',n:"Vaginal itching with a thick white discharge.",sum:'Vaginal itching with thick white discharge',r:3,
  rat:"A yeast superinfection needs an antifungal, but it is not urgent."},
 {rm:'A4',nm:'Mr. Kaplan, 21',dx:'Doxycycline × 1 week',v:'HR 72 · BP 118/74',n:"Mild nausea that eases when he takes it with breakfast.",sum:'Mild nausea that eases when taken with breakfast',r:4,
  rat:"GI distress is common and already managed with food."}],
st:'A drug effect on a second person (the fetus) ranks above an uncomfortable effect on the client.',src:'Ch 61 S14'},

{id:'tri-17',tp:'b17',ch:'21',k:'del',unit:'Urgent care',fx:'Bacterial conjunctivitis by scope: hand hygiene and separate towels = AP/LPN reinforcement, ciprofloxacin drops = LPN, assessing vision loss and initial teaching = RN',
stem:`<p>Ms. Albright, 30, has bacterial conjunctivitis with thick yellow discharge. Ciprofloxacin 0.3% ophthalmic solution is prescribed. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Clean the exam chair and supply area after she leaves",2,"Environmental cleaning to prevent spread is within AP scope."],
 ["Bring her a separate towel and tissues for her eyes",2,"Providing supplies is within AP scope; not sharing towels prevents spread."],
 ["Instill the first dose of ciprofloxacin drops",1,"Giving a prescribed eye drop to a stable client is within LPN scope."],
 ["Reinforce finishing the full course of drops",1,"Reinforcing teaching the RN has given is within LPN scope."],
 ["Assess her report of blurred vision that does not clear with blinking",0,"Vision change is not typical of simple conjunctivitis and needs RN assessment."],
 ["Teach her how to keep the dropper tip from touching the eye",0,"Initial teaching on technique and preventing contamination is an RN responsibility."]],
st:'Infection control tasks go to AP; giving and reinforcing go to LPN; new findings and first teaching go to RN.',src:'Ch 59 S4, S10'},

{id:'tri-18',tp:'b10',ch:'21',k:'act',unit:'Medical unit',fx:'Ciprofloxacin in myasthenia gravis with new dysphagia and weak cough: assess breathing first, then hold and report',
stem:`<p>Mr. Draper, 68, has myasthenia gravis and was started on oral ciprofloxacin yesterday for a complicated ear infection. This morning he has trouble swallowing his breakfast, a weak cough and drooping eyelids. RR 24/min, SpO₂ 93%.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Assess his breathing and cough strength",1,"Fluoroquinolones carry a boxed warning for worsening myasthenia gravis. Swallowing and cough weakness can progress to respiratory failure, so breathing comes first."],
 ["Hold the next ciprofloxacin dose",0,"The drug should be held, but checking his airway and breathing comes first."],
 ["Give his pyridostigmine early",0,"Changing his myasthenia medication needs a prescription and does not address his breathing now."],
 ["Tell him to take ciprofloxacin with yogurt",0,"Dairy reduces ciprofloxacin absorption and has nothing to do with muscle weakness."]],
st:'When a drug threatens the muscles of breathing, assess breathing before acting on the drug.',src:'Ch 60 S8'},

{id:'tri-19',tp:'b13',ch:'21',k:'act',unit:'Pediatric clinic',fx:'An oral amoxicillin order for uncomplicated otitis externa is clarified, since externa is treated with topical otic drops',
stem:`<p>Zoe Andersen, 9, swims daily. She has ear pain that worsens when the pinna is pulled, a swollen ear canal and an intact tympanic membrane. She is afebrile and not immunocompromised. The prescription reads amoxicillin 500 mg PO every 12 hours for 10 days.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Clarify the prescription with the provider",1,"These findings fit otitis externa, which is treated with topical otic drops. Oral amoxicillin is the drug of choice for otitis media. Systemic therapy for externa is for deep infection, pinna involvement or immunocompromise."],
 ["Give the first amoxicillin dose now",0,"Giving a drug that does not match the diagnosis delays the right treatment."],
 ["Teach her to keep swimming with earplugs",0,"Prevention teaching comes later and does not address the mismatched order."],
 ["Instill the amoxicillin suspension into her ear",0,"Oral suspensions are never given by the otic route."]],
st:'Match the infection site to the route: outside the eardrum gets drops, behind it gets an oral drug.',src:'Ch 60 S2–5, S10–11'},

{id:'tri-20',tp:'b6',ch:'21',k:'act',unit:'Medical unit · med pass',fx:'Med pass with nausea from doxycycline: give it with the non-dairy part of the breakfast tray, a full glass of water and upright',
stem:`<p>At 0800, the nurse brings doxycycline 100 mg PO to Ms. Winslow, 34. She says, “It made me sick to my stomach yesterday.” Her breakfast tray holds scrambled eggs, toast, yogurt and a carton of milk. She is lying flat in bed.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Sit her upright; give it with water and the eggs",1,"Doxycycline can be taken with food to reduce GI upset, with a full glass of water, staying upright at least 30 minutes. Eggs and toast do not bind the drug."],
 ["Give it with the milk to coat her stomach",0,"Dairy binds doxycycline and lowers absorption; keep dairy about 2 hours apart."],
 ["Give an antacid with it to prevent nausea",0,"Antacids contain minerals that bind doxycycline."],
 ["Hold it until her stomach is empty at 1100",0,"Taking it on an empty stomach makes the nausea worse, and holding it delays the dose."]],
st:'Food is fine; minerals (dairy, antacids, iron) are the problem.',src:'Ch 61 S14'},

/* ===================== Psych & Substance · Ch 54–58 (slot 51) ===================== */
{id:'tri-21',tp:'b31',ch:'51',k:'see',unit:'Inpatient psychiatry',fx:'Psych unit ranking: clozapine with fever, sore throat and low ANC outranks lithium with vomiting, akathisia and clozapine weight gain',
stem:`<p>The charge nurse on an inpatient psychiatric unit reviews four clients at 0700.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'401',nm:'Mr. Faulkner, 31',dx:'Schizophrenia, clozapine × 7 weeks',v:'T 38.7 °C (101.7 °F) · HR 112 · BP 112/70',n:"Sore throat and chills. ANC 800/mm³ (1,500 to 8,000/mm³).",sum:'Clozapine: T 38.7 °C (101.7 °F), sore throat, ANC 800/mm³',r:1,
  rat:"Fever and sore throat with a very low ANC mean clozapine agranulocytosis, a boxed warning that can be fatal. Hold the dose, start neutropenic precautions and notify the provider."},
 {rm:'403',nm:'Ms. Dunmore, 45',dx:'Bipolar I, lithium',v:'HR 88 · BP 118/74 · RR 16',n:"Vomited twice overnight. Last lithium level 1.1 mEq/L (0.6 to 1.2 mEq/L).",sum:'Lithium 1.1 mEq/L; vomited twice overnight',r:2,
  rat:"Vomiting causes fluid and sodium loss, which can push lithium toward toxicity. Check her next, along with a new level."},
 {rm:'405',nm:'Mr. Szabo, 27',dx:'Schizophrenia, haloperidol',v:'HR 90 · BP 126/80 · RR 18',n:"Pacing the hall, says he “can't sit still.”",sum:'Haloperidol: pacing, says he cannot sit still',r:3,
  rat:"Akathisia is an uncomfortable extrapyramidal effect that needs treatment, but it is not life-threatening."},
 {rm:'407',nm:'Ms. Kerrigan, 38',dx:'Schizoaffective, clozapine × 6 months',v:'HR 76 · BP 124/78 · RR 16',n:"Gained 2 kg (4.4 lb) this month. Fasting glucose 98 mg/dL.",sum:'Clozapine: up 2 kg (4.4 lb) this month; glucose 98 mg/dL',r:4,
  rat:"Weight gain is a known clozapine effect that needs metabolic monitoring; her glucose is normal."}],
st:'Fever plus a collapsing white count beats every other psych finding.',src:'Ch 56 S9–11 · Ch 55 S16'},

{id:'tri-22',tp:'x51b',ch:'51',k:'see',unit:'Inpatient psychiatry',fx:'Lithium 1.9 mEq/L with coarse tremor, confusion and ataxia is seen before clozapine constipation, MAOI orthostasis and metallic taste',
stem:`<p>The charge nurse receives morning labs and reports for four clients.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'410',nm:'Mr. Abernathy, 52',dx:'Bipolar I, lithium',v:'HR 58 · BP 104/62 · RR 18',n:"Lithium 1.9 mEq/L (0.6 to 1.2 mEq/L). Coarse hand tremor, confused, staggering when he walks.",sum:'Lithium 1.9 mEq/L; coarse tremor, confusion, ataxia',r:1,
  rat:"Levels must stay below 1.5 mEq/L. A level of 1.9 with neurologic signs is toxicity; hold lithium and notify the provider now."},
 {rm:'412',nm:'Ms. Velasquez, 33',dx:'Schizophrenia, clozapine',v:'HR 84 · BP 120/76 · RR 16',n:"No bowel movement for 3 days; abdomen soft, bowel sounds present.",sum:'Clozapine: no BM × 3 days; abdomen soft',r:2,
  rat:"Clozapine causes severe constipation that can become ileus. Start the bowel plan and keep assessing."},
 {rm:'414',nm:'Mr. Rahimi, 60',dx:'Treatment-resistant depression, phenelzine',v:'BP 128/80 lying, 112/70 standing · HR 84',n:"Lightheaded when he stands up quickly.",sum:'Phenelzine: lightheaded on standing; BP drops 16 mm Hg',r:3,
  rat:"Orthostatic hypotension is a common MAOI effect. Teach slow position changes."},
 {rm:'416',nm:'Ms. Ostrander, 29',dx:'Bipolar II, lithium × 2 weeks',v:'HR 76 · BP 116/74 · RR 14',n:"Complains of a metallic taste. Level 0.9 mEq/L.",sum:'Lithium 0.9 mEq/L; metallic taste',r:4,
  rat:"A metallic taste is a common adverse effect at a therapeutic level."}],
st:'A level above the ceiling plus new neurologic signs is toxicity, not a side effect.',src:'Ch 55 S14, S16 · Ch 56 S11'},

{id:'tri-23',tp:'b34',ch:'51',k:'see',unit:'Behavioral health unit',fx:'After a family visit with aged cheese and salami, the phenelzine client with occipital headache and BP 214/120 is seen first',
stem:`<p>It is Sunday evening after family visiting hours. Four clients have concerns.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'502',nm:'Ms. Hargrove, 56',dx:'Depression, phenelzine',v:'BP 214/120 · HR 52 · RR 20',n:"Her son brought aged cheddar and salami. Now has a pounding headache at the back of her head and a stiff neck.",sum:'Phenelzine: ate aged cheese; BP 214/120, headache',r:1,
  rat:"Tyramine in aged cheese and cured meats cannot be broken down while MAO is inhibited, so norepinephrine surges and causes hypertensive crisis. This is an emergency."},
 {rm:'504',nm:'Mr. Castillo, 44',dx:'Schizophrenia, haloperidol × 5 years',v:'HR 78 · BP 122/76 · RR 16',n:"Family noticed lip smacking and tongue thrusting.",sum:'Haloperidol: lip smacking and tongue thrusting',r:2,
  rat:"These are signs of tardive dyskinesia, which can become permanent. Report and screen, but he is stable."},
 {rm:'506',nm:'Mr. Feld, 62',dx:'Depression, phenelzine',v:'BP 130/80 lying, 116/72 standing · HR 82',n:"Dizzy when he got up to greet visitors.",sum:'Phenelzine: dizzy standing up; BP 130/80 → 116/72',r:3,
  rat:"Orthostatic hypotension is an expected MAOI effect. Teach slow position changes."},
 {rm:'508',nm:'Ms. Ng, 37',dx:'Depression, venlafaxine',v:'HR 84 · BP 132/84 · RR 16',n:"Sweating more than usual.",sum:'Venlafaxine: sweating more than usual',r:4,
  rat:"Sweating is a common SNRI effect."}],
st:'On an MAOI, a food history plus a severe headache plus a very high BP is a crisis.',src:'Ch 55 S14 (Std foods)'},

{id:'tri-24',tp:'b30',ch:'51',k:'act',unit:'Inpatient psychiatry',fx:'Haloperidol with T 40.1 °C, lead-pipe rigidity and labile BP: hold the next dose and notify the provider first (NMS)',
stem:`<p>Mr. Imre, 26, has received haloperidol 5 mg IM every 6 hours for 3 days for acute psychosis. Now: T 40.1 °C (104.2 °F), HR 128/min, BP 168/98 mm Hg (an hour ago 104/60), diaphoretic, rigid in all four limbs, and confused. His next dose is due now.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Hold the haloperidol and notify the provider",1,"Fever, rigidity, unstable vital signs and confusion are neuroleptic malignant syndrome, a life-threatening reaction. Stop the cause and get emergency treatment; cooling and fluids follow."],
 ["Give the dose; the agitation is from psychosis",0,"More antipsychotic worsens NMS."],
 ["Give acetaminophen and recheck in 1 hour",0,"NMS fever comes from muscle rigidity, not infection, and an hour's delay risks respiratory failure and kidney injury."],
 ["Give PRN benztropine for the rigidity",0,"Benztropine treats dystonia and parkinsonism; it does not treat NMS."]],
st:'Fever plus rigidity on an antipsychotic: stop the drug first.',src:'Ch 56 S9–10'},

{id:'tri-25',tp:'b26',ch:'51',k:'del',unit:'Pediatric unit',fx:'Dextroamphetamine care by scope: height/weight and BP = AP, morning dose with breakfast = LPN, irregular pulse and starting teaching = RN',
stem:`<p>Elijah Brooks, 9, started dextroamphetamine for ADHD 2 weeks ago and is admitted for observation. The team is an RN, an LPN and assistive personnel (AP).</p><p>For each task, specify who should perform it.</p>`,
rows:[["Measure his height and weight on the unit scale",2,"Routine measurement on a stable child is within AP scope; the RN tracks growth because stimulants suppress appetite."],
 ["Take his morning blood pressure and pulse",2,"Routine vital signs are within AP scope; the RN interprets them."],
 ["Give the 0700 dose with his breakfast",1,"A routine oral dose is within LPN scope. Morning dosing avoids insomnia; giving it with food helps with anorexia."],
 ["Count the remaining capsules with the RN at shift change",1,"Schedule II counts are done by licensed nurses."],
 ["Assess the irregular pulse the AP reports",0,"Dysrhythmia is a key dextroamphetamine adverse effect; assessing it is RN work."],
 ["Teach the parents what to report at home",0,"Initial teaching is an RN responsibility."]],
st:'Measuring can be delegated; interpreting a cardiac finding cannot.',src:'Ch 57 S7–9'},

{id:'tri-26',tp:'b19',ch:'51',k:'see',unit:'Emergency department',fx:'Opioid overdose with RR 6 is seen first for naloxone; recurring sedation after naloxone second; precipitated withdrawal third',
stem:`<p>The charge nurse in the ED is assigning four clients.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'ED3',nm:'Mr. Petrosyan, 24',dx:'Suspected fentanyl overdose',v:'RR 6 · SpO₂ 78% · HR 52',n:"Unresponsive, pinpoint pupils.",sum:'Unresponsive, RR 6, SpO₂ 78%, pinpoint pupils',r:1,
  rat:"Respiratory depression is the usual cause of opioid death. Naloxone's intended effect is to reverse it; support ventilation and give naloxone now."},
 {rm:'ED5',nm:'Ms. Ferreira, 41',dx:'Oxycodone overdose; naloxone given 80 min ago',v:'RR 10 · SpO₂ 91% · HR 64',n:"Was talking after naloxone; now hard to wake again.",sum:'80 min after naloxone: hard to wake again, RR 10',r:2,
  rat:"Naloxone is short acting, so sedation can return after it wears off. She may need a repeat dose."},
 {rm:'ED7',nm:'Mr. Holloway, 35',dx:'Heroin use; naloxone given 20 min ago',v:'RR 18 · HR 116 · BP 148/90',n:"Yawning, runny nose, sweating, angry that “you ruined my high.”",sum:'20 min after naloxone: yawning, sweating, HR 116, angry',r:3,
  rat:"Naloxone can bring on acute withdrawal in an opioid-dependent client. Uncomfortable, but his breathing is adequate."},
 {rm:'ED9',nm:'Ms. Pratt, 58',dx:'Alcohol withdrawal on chlordiazepoxide',v:'RR 16 · HR 92 · BP 136/84',n:"Tremor less than at admission.",sum:'Chlordiazepoxide: tremor less than at admission',r:4,
  rat:"Less tremor is the intended effect of chlordiazepoxide in alcohol withdrawal."}],
st:'Breathing that is failing now beats breathing that may fail later.',src:'Ch 58 S3, S11, S15'},

{id:'tri-27',tp:'b25',ch:'51',k:'del',unit:'Opioid treatment program',fx:'Methadone cardiac safety by scope: obtaining the 12-lead ECG = trained AP, giving the observed oral dose = LPN, reading the QTc and deciding with palpitations = RN',
stem:`<p>Mr. Whitaker, 47, takes methadone 90 mg PO daily for opioid use disorder. He reports palpitations since yesterday. The team is an RN, an LPN and assistive personnel (AP) trained in ECG.</p><p>For each task, specify who should perform it.</p>`,
rows:[["Obtain a 12-lead ECG",2,"A trained AP can record an ECG; interpreting it is not delegated."],
 ["Take his vital signs while he waits",2,"Routine vital signs are within AP scope."],
 ["Give today's observed oral dose once the RN clears it",1,"Giving a routine oral dose to a stable client is within LPN scope after the RN decides it is safe."],
 ["Reinforce teaching to report fainting or a racing heartbeat",1,"Reinforcing teaching the RN started is within LPN scope."],
 ["Compare his QTc with his baseline and decide whether to hold the dose",0,"Methadone can cause life-threatening QT prolongation. Interpreting the ECG and deciding to hold is RN judgment with the provider."],
 ["Review his potassium and his other QT-prolonging drugs",0,"Analyzing labs and drug interactions for cardiac risk is RN assessment."]],
st:'Recording data can be delegated; reading it for risk cannot.',src:'Ch 58 S13'},

{id:'tri-28',tp:'b22',ch:'51',k:'see',unit:'Addiction medicine clinic',fx:'Disulfiram reaction with chest pain and BP 80/50 outranks naltrexone jaundice, a hidden-alcohol question and a swallowed buprenorphine tablet',
stem:`<p>A nurse in an addiction medicine clinic receives four reports.</p><p>Which client should the nurse see <b>first</b>?</p>`,
cl:[{rm:'R1',nm:'Mr. Galloway, 50',dx:'Alcohol use disorder, disulfiram',v:'BP 80/50 · HR 132 · RR 24',n:"Drank two beers at lunch. Flushed, vomiting, chest pain.",sum:'Disulfiram: drank beer; chest pain, BP 80/50, HR 132',r:1,
  rat:"Acetaldehyde builds up when alcohol is taken with disulfiram. Chest pain and hypotension point to cardiovascular collapse, which can be fatal."},
 {rm:'R2',nm:'Ms. Oduya, 39',dx:'Opioid use disorder, naltrexone',v:'HR 80 · BP 124/78',n:"Yellow sclera and dark urine for 2 days.",sum:'Naltrexone: yellow sclera and dark urine × 2 days',r:2,
  rat:"Naltrexone carries a boxed warning for hepatocellular injury. She needs liver tests today, after the unstable client."},
 {rm:'R3',nm:'Mr. Brandt, 57',dx:'Alcohol use disorder, disulfiram',v:'HR 72 · BP 128/80',n:"Asks whether he can use his alcohol-based aftershave.",sum:'Disulfiram: asks about alcohol-based aftershave',r:3,
  rat:"Hidden alcohol in topical products can trigger a reaction; he needs teaching but has no symptoms."},
 {rm:'R4',nm:'Ms. Lyle, 31',dx:'Opioid use disorder, buprenorphine',v:'HR 76 · BP 118/72',n:"Says she swallowed her tablet instead of letting it dissolve.",sum:'Buprenorphine: swallowed the tablet instead of dissolving it',r:4,
  rat:"The tablet must dissolve under the tongue; swallowing lowers absorption. Reteach; there is no immediate danger."}],
st:'A drug reaction with hypotension and chest pain is circulation; everything else is teaching.',src:'Ch 58 S12–14'},

{id:'tri-29',tp:'b20',ch:'51',k:'act',unit:'Detox unit',fx:'Client on chlordiazepoxide asks for PRN oxycodone: check RR and sedation level before any opioid (boxed respiratory depression risk)',
stem:`<p>Ms. Rasmussen, 48, is on day 2 of alcohol withdrawal and received chlordiazepoxide 50 mg PO 1 hour ago. She now asks for her PRN oxycodone 10 mg for chronic back pain. She is drowsy and slow to answer.</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Check her respiratory rate, SpO₂ and sedation level",1,"Combining an opioid with a benzodiazepine like chlordiazepoxide carries a boxed warning for profound respiratory depression. She is already drowsy, so assess before any opioid."],
 ["Give the oxycodone because the order is valid",0,"A valid order does not make the combination safe in a drowsy client."],
 ["Give half the oxycodone dose",0,"Splitting the dose is not the nurse's decision and still adds CNS depression."],
 ["Ask the provider to stop the chlordiazepoxide",0,"Chlordiazepoxide is treating her withdrawal; stopping it risks seizures and delirium tremens."]],
st:'Two CNS depressants: assess breathing before you add the second.',src:'Ch 58 S11 · Ch 54 S14–16'},

{id:'tri-30',tp:'b28',ch:'51',k:'see',unit:'High school health office',fx:"School nurse: the student who took a friend's methylphenidate and has chest pain is seen first, before an early-refill diversion concern",
stem:`<p>A school nurse has four students and calls waiting.</p><p>Which should the nurse handle <b>first</b>?</p>`,
cl:[{rm:'H1',nm:'Tyler Grant, 16',dx:'No prescriptions',v:'HR 142 · BP 162/98',n:"Took 3 of a friend's methylphenidate tablets before an exam; chest pain and shaking.",sum:"Took a friend's methylphenidate; chest pain, HR 142",r:1,
  rat:"Diverted stimulant use can cause dysrhythmias and hypertension; chest pain makes this an emergency. Call EMS, then address the diversion."},
 {rm:'H2',nm:'Mrs. Bell (parent)',dx:'Son takes methylphenidate',v:'Phone call',n:"Pharmacy says his monthly supply ran out 10 days early.",sum:'Parent: monthly supply ran out 10 days early',r:2,
  rat:"Running out early is a sign of diversion or misuse. Follow up today with the parent and prescriber."},
 {rm:'H3',nm:'Maya Ortiz, 12',dx:'Methylphenidate ER',v:'HR 88 · BP 110/68',n:"Has eaten little at lunch since starting.",sum:'Eats little at lunch since starting',r:3,
  rat:"Decreased appetite is an expected effect; track weight and growth."},
 {rm:'H4',nm:'Mr. Chen (parent)',dx:'Daughter starting methylphenidate',v:'Email',n:"Asks how to store the medication at home.",sum:'Parent asks how to store the medication at home',r:4,
  rat:"Correct teaching (locked storage, counted tablets) prevents diversion and can wait until the others are handled."}],
st:'Diversion becomes an emergency when someone has already taken the drug.',src:'Ch 57 S10 · Ch 58 S4'}
];

/* ---- push to XQ (renderQ formats) so check.js validates and dedups ---- */
TRI.forEach(r=>{const b={id:r.id,tp:r.tp,stem:r.stem,st:r.st,src:r.src,fx:r.fx};
  if(r.k==='see')XQ.push(Object.assign(b,{stem:r.stem.replace(/<p>(Which client[^<]*|Which [^<]*first[^<]*)<\/p>$/,'')+'<ul>'+r.cl.map(c=>`<li><b>Room ${c.rm} · ${c.nm}</b> (${c.dx}): ${c.v}. ${c.n}</li>`).join('')+'</ul>'+(r.stem.match(/<p>[^<]*(<b>[^<]*<\/b>[^<]*)?<\/p>$/)||[''])[0],fmt:'mc',o:r.cl.map(c=>[`Room ${c.rm} · ${c.nm}: ${c.sum}`,c.r===1?1:0,c.rat])}));
  else if(r.k==='act')XQ.push(Object.assign(b,{fmt:'mc',o:r.o}));
  else XQ.push(Object.assign(b,{fmt:'mx',cols:['RN','LPN','AP'],rowHead:'Task',rows:r.rows}))});

/* ---------- game engine ---------- */
const TRI_K={see:['See first','#DC2626','Tap clients in the order you would see them (1 = first).'],del:['Delegate','#7C3AED','Assign each task to the RN, LPN or AP.'],act:['First action','#0891B2','Choose the action to take first.']};
const TRI_SEC=60;let TG=null;
function triPool(){return TRI.filter(r=>filter==='all'||r.ch===filter)}
VIEWS.triage=()=>{if(TG&&TG.live)return triBoardHTML();const p=triPool(),best=store.get('tribest',0);
  const cnt=k=>p.filter(r=>r.k===k).length;
  return `<div class=tri-intro><div class=tri-hero><span class=tri-eye>Charge nurse · shift board</span><h2>Triage &amp; priority</h2>
   <p>${p.length} rounds${filter!=='all'?' · '+esc(CH[filter].name):' · all chapters'}. Each round has a ${TRI_SEC}-second clock you can pause. Rationale for every client after you lock in.</p>
   <div class=tri-kinds>${Object.keys(TRI_K).map(k=>`<span style="--k:${TRI_K[k][1]}"><b>${cnt(k)}</b>${TRI_K[k][0]}</span>`).join('')}</div>
   <div class=tri-cta><button class="btn primary big" id=tristart onclick="triStart()">▶ Start shift</button><span class=tri-best>Best score: <b>${best}</b></span></div></div></div>`};
function triStart(ids){const pool=ids?TRI.filter(r=>ids.includes(r.id)):shuffle(triPool());if(!pool.length)return;
  TG={live:true,replay:!!ids,q:pool,i:0,score:0,streak:0,bestStreak:0,res:[],t:TRI_SEC,paused:false,done:false,sel:null};
  if(location.hash!=='#triage')location.hash='triage';else route()}
VIEWS.triage.after=()=>{if(TG&&TG.live)triRound()};
function triBoardHTML(){return `<div class=tri-board id=trib><div class=tri-bar>
  <div class=tri-unit><small>Shift board</small><b id=triunit></b></div>
  <div class=tri-stat><small>Score</small><b id=triscore>0</b></div><div class=tri-stat><small>Streak</small><b id=tristreak>0</b></div>
  <div class=tri-clock><svg viewBox="0 0 44 44"><circle cx=22 cy=22 r=19 class=trk /><circle cx=22 cy=22 r=19 class=val id=triring /></svg><b id=tritime>${TRI_SEC}</b></div>
  <button class="btn tri-pause" id=tripause onclick="triPause()" aria-label="Pause timer">❚❚</button></div>
  <div class=tri-dots id=tridots></div><div id=trihost></div></div>`}
function triDots(){$('#tridots').innerHTML=TG.q.map((r,i)=>{const x=TG.res[i];return `<i class="${x?(x.hit?'hit':'miss'):''}${i===TG.i&&!TG.done?' cur':''}" style="--c:var(--c${r.ch})" title="Round ${i+1}"></i>`}).join('')}
function triHud(){$('#triscore').textContent=TG.score;$('#tristreak').textContent=TG.streak?('🔥 '+TG.streak):'0'}
function triRound(){const r=TG.q[TG.i];TG.t=TRI_SEC;TG.done=false;TG.paused=false;TG.sel=r.k==='see'?[]:r.k==='del'?{}:null;
  const ord=n=>shuffle([...Array(n).keys()]);if(r.k==='act')r.oo=ord(r.o.length);
  $('#triunit').textContent=`Round ${TG.i+1}/${TG.q.length} · ${r.unit}`;triDots();triHud();
  const K=TRI_K[r.k],t=TOPIC(r.tp);
  let body='';
  if(r.k==='see')body=`<div class=tri-pts>${ord(r.cl.length).map(j=>[r.cl[j],j]).map(([c,j])=>`<button class=tri-pt data-j=${j} onclick="triPick(${j})"><span class=tri-ord></span>
    <span class=tri-rm>${esc(c.rm)}</span><b>${esc(c.nm)}</b><small>${esc(c.dx)}</small>
    <span class=tri-vs>${c.v.split(' · ').map(x=>`<em>${esc(x)}</em>`).join('')}</span><span class=tri-note>${esc(c.n)}</span></button>`).join('')}</div>`;
  if(r.k==='del')body=`<div class=tri-del>${ord(r.rows.length).map(j=>[r.rows[j],j]).map(([w,j])=>`<div class=tri-row data-j=${j}><span>${esc(w[0])}</span><div class=tri-seg role=group aria-label="Assign task">${['RN','LPN','AP'].map((c,ci)=>`<button data-c=${ci} onclick="triAssign(${j},${ci})">${c}</button>`).join('')}</div></div>`).join('')}</div>`;
  if(r.k==='act')body=`<div class=tri-acts>${r.oo.map((oi,j)=>`<button class=tri-act data-i=${oi} onclick="triAct(${oi})"><span class=tri-let>${String.fromCharCode(65+j)}</span><span>${esc(r.o[oi][0])}</span></button>`).join('')}</div>`;
  $('#trihost').innerHTML=`<div class="tri-card" style="--k:${K[1]}"><div class=tri-head><span class=tri-kind>${K[0]}</span><span class="pill ${t?CH[t.ch].cls:''}">${t?(chTag(t)+' · '+label(t)):''}</span></div>
   <div class=tri-stem>${r.stem}</div><p class=tri-how>${K[2]}</p>${body}
   <div class=tri-foot><button class=btn onclick="triClear()">Clear</button><button class="btn primary" id=trilock onclick="triLock()" disabled>Lock in</button></div><div id=trires></div></div>`;
  clearInterval(TG.tm);TG.tm=setInterval(triTick,250);TG.last=Date.now();triClock()}
TRI.forEach(r=>{if(r.k==='act')r.oo=r.o.map((x,i)=>i)});
function triTick(){if(!$('#trib')||!TG){clearInterval(TG&&TG.tm);return}const now=Date.now(),dt=(now-TG.last)/1000;TG.last=now;
  if(TG.paused||TG.done)return;TG.t=Math.max(0,TG.t-dt);triClock();if(TG.t<=0)triLock(true)}
function triClock(){const el=$('#tritime');if(!el)return;el.textContent=Math.ceil(TG.t);const C=2*Math.PI*19,ring=$('#triring');ring.style.strokeDasharray=C;ring.style.strokeDashoffset=C*(1-TG.t/TRI_SEC);
  $('#trib').classList.toggle('low',TG.t<=10&&!TG.done)}
function triPause(){if(!TG||TG.done)return;TG.paused=!TG.paused;$('#trib').classList.toggle('paused',TG.paused);const b=$('#tripause');b.textContent=TG.paused?'▶':'❚❚';b.setAttribute('aria-label',TG.paused?'Resume timer':'Pause timer')}
function triReady(){const r=TG.q[TG.i];const ok=r.k==='see'?TG.sel.length>=1:r.k==='del'?Object.keys(TG.sel).length===r.rows.length:TG.sel!=null;$('#trilock').disabled=!ok}
function triPick(j){if(TG.done||TG.paused)return;const s=TG.sel,k=s.indexOf(j);if(k>=0)s.splice(k);else s.push(j);
  if(s.length===3){const last=[0,1,2,3].find(x=>!s.includes(x));s.push(last)}
  document.querySelectorAll('.tri-pt').forEach(b=>{const n=s.indexOf(+b.dataset.j);b.classList.toggle('on',n>=0);b.querySelector('.tri-ord').textContent=n>=0?n+1:''});triReady()}
function triAssign(j,c){if(TG.done||TG.paused)return;TG.sel[j]=c;document.querySelectorAll(`.tri-row[data-j="${j}"] button`).forEach(b=>b.classList.toggle('on',+b.dataset.c===c));triReady()}
function triAct(i){if(TG.done||TG.paused)return;TG.sel=i;document.querySelectorAll('.tri-act').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));triReady()}
function triClear(){if(TG.done)return;const r=TG.q[TG.i];TG.sel=r.k==='see'?[]:r.k==='del'?{}:null;
  document.querySelectorAll('.tri-pt,.tri-seg button,.tri-act').forEach(b=>b.classList.remove('on'));document.querySelectorAll('.tri-ord').forEach(o=>o.textContent='');triReady()}
function triLock(timeout){if(TG.done)return;TG.done=true;clearInterval(TG.tm);const r=TG.q[TG.i];let hit=false,pts=0,html='';
  const B=(c)=>`<span class="badge ${c?'bc':'bi'}">${c?'CORRECT':'INCORRECT'}</span>`;
  if(r.k==='see'){const s=TG.sel;hit=s.length>0&&r.cl[s[0]].r===1;let pos=0;s.forEach((j,n)=>{if(n>0&&r.cl[j].r===n+1)pos++});pts=hit?100+10*pos:0;
    document.querySelectorAll('.tri-pt').forEach(b=>{const c=r.cl[+b.dataset.j];b.classList.add(c.r===1?'right':s[0]===+b.dataset.j?'wrong':'dim');b.insertAdjacentHTML('beforeend',`<span class=tri-key>Priority ${c.r}</span>`)});
    html=r.cl.slice().sort((a,b)=>a.r-b.r).map(c=>{const mine=s.indexOf(r.cl.indexOf(c));return `<div class="ro ${c.r===1?'rc':'ri'}"><div class=rohead>${B(c.r===1)}${mine===0?'<span class="badge my">My Answer</span>':''}<span class=rot><b>${c.r}. Room ${esc(c.rm)} · ${esc(c.nm)}</b>${mine>=0?` <small class=tri-yr>you ranked ${mine+1}</small>`:''}</span></div><div class=rorat>${c.rat}</div></div>`}).join('')}
  if(r.k==='act'){hit=TG.sel!=null&&r.o[TG.sel][1]===1;pts=hit?100:0;
    document.querySelectorAll('.tri-act').forEach(b=>{const o=r.o[+b.dataset.i];b.classList.add(o[1]?'right':TG.sel===+b.dataset.i?'wrong':'dim')});
    html=r.oo.map(i=>{const o=r.o[i],me=TG.sel===i;return `<div class="ro ${o[1]?'rc':'ri'}"><div class=rohead>${B(o[1])}${me?'<span class="badge my">My Answer</span>':''}<span class=rot>${esc(o[0])}</span></div><div class=rorat>${me?`<b class=${o[1]?'yc':'yi'}>Your response is ${o[1]?'correct':'incorrect'}:</b> `:''}${o[2]}</div></div>`}).join('')}
  if(r.k==='del'){const cols=['RN','LPN','AP'];let n=0;r.rows.forEach((w,j)=>{if(TG.sel[j]===w[1])n++});hit=n===r.rows.length;pts=Math.round(100*n/r.rows.length);
    document.querySelectorAll('.tri-row').forEach(row=>{const j=+row.dataset.j,w=r.rows[j];row.classList.add(TG.sel[j]===w[1]?'right':'wrong');row.querySelectorAll('button').forEach(b=>{if(+b.dataset.c===w[1])b.classList.add('key')})});
    html=`<p class=tri-tally>${n} of ${r.rows.length} tasks assigned correctly.</p>`+r.rows.map((w,j)=>{const me=TG.sel[j],ok=me===w[1];return `<div class="ro ${ok?'rc':'ri'}"><div class=rohead>${B(ok)}<span class=rot>${esc(w[0])}</span></div><div class=rorat><b class=${ok?'yc':'yi'}>${me==null?'Not assigned':'You chose '+cols[me]}${ok?'.':'; the answer is '+cols[w[1]]+'.'}</b> ${w[2]}</div></div>`}).join('')}
  if(hit){TG.streak++;TG.bestStreak=Math.max(TG.bestStreak,TG.streak);pts+=Math.round(Math.min(20,TG.t/3))+Math.min(25,5*(TG.streak-1))}else TG.streak=0;
  TG.score+=pts;TG.res[TG.i]={id:r.id,hit,pts,timeout:!!timeout};saveRes(r.id,hit?1:0,1);
  if(typeof Gx!=='undefined')Gx.award(hit?1:0,1,null);triHud();triDots();$('#trib').classList.remove('low','paused');
  document.querySelectorAll('.tri-foot').forEach(f=>f.remove());const last=TG.i===TG.q.length-1;
  $('#trires').innerHTML=`<div class="tri-verdict ${hit?'ok':'no'}"><b>${hit?'✓ Correct':timeout?'⏱ Time\'s up':'✗ Not quite'}</b><span>${hit?'+'+pts+' points':pts?'+'+pts+' partial':'0 points'}${hit&&TG.streak>1?' · streak '+TG.streak:''}</span></div>
   <div class=tri-rats>${html}</div><p class=strat><b>Test-taking strategy:</b> ${r.st}</p><p class=srcl>Source: ${r.src}</p>
   <div class=tri-next><button class="btn primary big" id=trinext onclick="triNext()">${last?'See shift results':'Next round →'}</button></div>`;
  $('#trires').scrollIntoView({behavior:'smooth',block:'nearest'})}
function triNext(){if(TG.i<TG.q.length-1){TG.i++;triRound();$('#main').scrollTop=0}else triEnd()}
function triEnd(){TG.live=false;clearInterval(TG.tm);const n=TG.q.length,h=TG.res.filter(x=>x&&x.hit).length,miss=TG.q.filter((r,i)=>!TG.res[i]||!TG.res[i].hit);
  let best=store.get('tribest',0),nb=false;if(!TG.replay&&TG.score>best){best=TG.score;store.set('tribest',best);nb=true}
  const pct=Math.round(100*h/n);
  const ans=r=>r.k==='see'?r.cl.slice().sort((a,b)=>a.r-b.r).map(c=>`<li><b>${c.r}. Room ${esc(c.rm)} · ${esc(c.nm)}</b> — ${c.rat}</li>`).join(''):r.k==='act'?r.o.map(o=>`<li>${o[1]?'<b>✓ '+esc(o[0])+'</b>':esc(o[0])} — ${o[2]}</li>`).join(''):r.rows.map(w=>`<li><b>${['RN','LPN','AP'][w[1]]}</b>: ${esc(w[0])} — ${w[2]}</li>`).join('');
  $('#trib').innerHTML=`<div class=tri-end><span class=tri-eye>Shift complete</span><div class=tri-big>${TG.score}<small>points</small></div>
   <div class=tri-endstats><span><b>${h}/${n}</b>rounds correct (${pct}%)</span><span><b>${TG.bestStreak}</b>best streak</span><span><b>${best}</b>${nb?'new best!':'best score'}</span></div>
   <div class=tri-dots>${TG.q.map((r,i)=>`<i class="${TG.res[i]&&TG.res[i].hit?'hit':'miss'}" style="--c:var(--c${r.ch})"></i>`).join('')}</div>
   <div class=tri-endbtns>${miss.length?`<button class="btn primary big" onclick="triStart(${esc(JSON.stringify(miss.map(r=>r.id)))})">↺ Replay ${miss.length} missed</button>`:''}<button class="btn big" onclick="TG=null;triStart()">New shift</button><button class=btn onclick="TG=null;location.hash='home'">Home</button></div>
   ${miss.length?`<h3 class=tri-mh>Missed rounds</h3>${miss.map(r=>`<details class=tri-miss style="--c:var(--c${r.ch})"><summary><span class=tri-kind style="--k:${TRI_K[r.k][1]}">${TRI_K[r.k][0]}</span>${r.stem.replace(/<[^>]+>/g,' ').slice(0,140)}…</summary><ul>${ans(r)}</ul><p class=strat><b>Strategy:</b> ${r.st}</p><p class=srcl>Source: ${r.src}</p></details>`).join('')}`:'<p class=tri-clean>No misses this shift.</p>'}</div>`;
  $('#main').scrollTop=0}
window.addEventListener('hashchange',()=>{if(TG&&TG.live&&!location.hash.startsWith('#triage')){clearInterval(TG.tm);TG=null}});
