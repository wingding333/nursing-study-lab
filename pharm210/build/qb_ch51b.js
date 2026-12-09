/* Quiz bank slot 51 (Psych & Substance), part B: #27–#37. */
QB.push(
/* ---------- #27 Methylphenidate: what to monitor ---------- */
{id:'qb51-17',tp:'b27',fmt:'mc',fx:'Methylphenidate: monitor CBC; leukopenia (WBC 3,100) needs follow-up',
stem:`<p>The nurse reviews the 6-month follow-up record of Theo, 10, who takes extended-release methylphenidate.</p><p>Which finding requires follow-up?</p>`,
o:[["WBC 3,100/mm³ (5,000 to 10,000/mm³)",1,"Leukopenia is a listed adverse effect of methylphenidate; the CBC is part of monitoring (Ch 57 S10)."],
["Weight up 0.5 kg since last visit",0,"Weight gain means appetite suppression is not limiting growth."],
["BP 104/66 mm Hg",0,"Normal for a 10-year-old <b class=std>Std</b>."],
["HR 92/min, regular",0,"Within the normal range for his age <b class=std>Std</b>."]],
st:"Stimulant monitoring includes blood counts, not just vitals.",src:"Ch 57 S10"},

{id:'qb51-18',tp:'b27',fmt:'mx',fx:'Methylphenidate monitoring by system: HR/BP/rhythm, CBC (leukopenia/anemia), weight, skin/hair (exfoliative dermatitis, alopecia)',
stem:`<p>A clinic nurse builds a monitoring checklist for clients taking methylphenidate.</p><p>For each finding to watch for, specify the area being monitored.</p>`,
cols:['Cardiovascular','Hematologic','Nutrition/growth','Skin and hair'],rowHead:'Finding',
rows:[["Dysrhythmias",0,"Ch 57 S10."],["Anemia",1,"Ch 57 S10: check CBC."],["Weight loss from poor appetite",2,"Appetite suppression <b class=std>Std</b>."],["Hair thinning (alopecia)",3,"Ch 57 S10."],["Hypertension",0,"Ch 57 S10."],["Peeling, red rash (exfoliative dermatitis)",3,"Ch 57 S10."]],
st:"Heart, blood, growth, skin.",src:"Ch 57 S10 · Std"},

/* ---------- #28 Methylphenidate: diversion ---------- */
{id:'qb51-19',tp:'b28',fmt:'hl',fx:'Diversion red flags in a refill record: early refills, repeated lost scripts, multiple prescribers, uncontrolled symptoms despite refills',
stem:`<p>The nurse reviews the pharmacy and clinic record for Devin, 19, who takes methylphenidate for ADHD.</p><p>Highlight the findings that suggest possible diversion.</p>`,
p:["Prescribed 20 mg twice daily. ",["Requested refills 9 and 11 days early.",1,"Early refills are a diversion red flag <b class=std>Std</b>; methylphenidate is Schedule II (Ch 57 S10)."]," ",["Reported the prescription “lost” twice this semester.",1,"Repeated lost prescriptions are a red flag <b class=std>Std</b>."]," ",["Filled at three different pharmacies.",1,"One prescriber, one pharmacy is the safe pattern <b class=std>Std</b>."]," ",["Grades unchanged and still cannot focus in class.",1,"Symptoms not controlled despite refills suggests the drug is not being taken as prescribed <b class=std>Std</b>."]," ",["Reports a smaller lunch appetite.",0,"Expected appetite suppression."]," ",["Takes the morning dose before 0800.",0,"Correct timing."]],
st:"Diversion clues: early, lost, many pharmacies, no benefit.",src:"Ch 57 S10 · Std"},

{id:'qb51-20',tp:'b28',fmt:'mc',fx:'School doses of a Schedule II stimulant: nurse keeps supply locked in the health office and counts it',
stem:`<p>A school nurse learns that Ava, 12, carries a week of methylphenidate tablets in her backpack for her noon dose.</p><p>Which action should the nurse take?</p>`,
o:[["Store the supply locked in the health office and give each dose",1,"Schedule II with abuse risk (Ch 57 S10; Ch 58 S4). Locked storage, counts and nurse-given doses prevent diversion <b class=std>Std</b>."],
["Let her keep it if she shows she takes it on time",0,"Pills carried by a child are easily shared or taken by peers."],
["Ask her teacher to keep the bottle in a desk drawer",0,"An unlocked desk is not secure storage."],
["Send the tablets home and stop the noon dose",0,"Stopping a prescribed dose is not the nurse's decision."]],
st:"Controlled drug at school = locked, counted, nurse-given.",src:"Ch 57 S10 · Ch 58 S4 · Std"},

/* ---------- #29 Haloperidol: use ---------- */
{id:'qb51-21',tp:'b29',fmt:'mc',fx:'Haloperidol not approved for dementia-related psychosis (boxed: higher death risk in older adults)',
stem:`<p>During a geropsychiatric consult day, haloperidol is newly ordered for four clients on different units.</p><p>Which order warrants clarification before the first dose?</p>`,
o:[["Mrs. Albright, 84: Alzheimer disease with new paranoid accusations",1,"Haloperidol is not approved for dementia-related psychosis; boxed warning for higher death risk in older adults (Ch 56 S8–9)."],
["Mr. Soto, 24: first episode of acute psychosis with hallucinations",0,"Acute psychosis is a listed use (Ch 56 S8)."],
["Ms. Kerr, 39: chronic schizophrenia",0,"Chronic schizophrenia is a listed use (Ch 56 S8)."],
["Liam, 14: Tourette syndrome with severe vocal and motor tics",0,"Tourette syndrome is a listed use (Ch 56 S8)."]],
st:"Psychosis + dementia + older adult = question the antipsychotic.",src:"Ch 56 S8–9"},

{id:'qb51-22',tp:'b29',fmt:'cloze',fx:'Acute psychosis on haloperidol: symptom control usually in 48–72 hr, then switch from IM to oral',
stem:`<p>Mr. Achebe, 28, is hospitalized with acute psychosis and is receiving IM haloperidol. His sister asks what to expect.</p><p>Complete the sentence.</p>`,
s:'Symptoms are usually controlled within {0}, and then the medication is changed to {1}.',
b:[[["48 to 72 hours",1,"Ch 56 S14."],["2 to 4 weeks",0,"That is the antidepressant timeline."],["30 minutes",0,"Calming may start early, but control takes days."]],
[["the oral route",1,"After control, oral medication is given (Ch 56 S14)."],["a monthly IV infusion",0,"Not described."],["a PRN-only schedule",0,"Maintenance is scheduled, preferably once daily (Ch 56 S14)."]]],
st:"IM in crisis → oral in 2–3 days.",src:"Ch 56 S14"},

/* ---------- #30 Haloperidol: side effects ---------- */
{id:'qb51-23',tp:'b30',fmt:'mx',fx:'Classify EPS/NMS findings: tardive dyskinesia, akathisia, dystonia, parkinsonism, NMS',
stem:`<p>The nurse on an inpatient psychiatric unit observes clients who take haloperidol.</p><p>For each finding, specify the adverse effect.</p>`,
cols:['Tardive dyskinesia','Akathisia','Dystonia','Parkinsonism','NMS'],rowHead:'Finding',
rows:[["Lip smacking and tongue thrusting",0,"Late, possibly permanent EPS (Ch 56 S10)."],["Paces and says he cannot sit still",1,"Restlessness (Ch 56 S10)."],["Neck twisted to one side, eyes rolled upward",2,"Twisting, repetitive neck, face, eye movements (Ch 56 S10)."],["Shuffling gait, mask-like face, drooling",3,"Drug-induced parkinsonism (Ch 56 S10)."],["Temperature 40.2 °C (104.4 °F) with rigid muscles",4,"Neuroleptic malignant syndrome (Ch 56 S10)."]],
st:"Sort by timing and look: twist, restless, shuffle, late grimace, fever + rigid.",src:"Ch 56 S10"},

{id:'qb51-24',tp:'b30',fmt:'bow',fx:'Bowtie NMS on haloperidol: stop drug, cool, hydrate; monitor temp and kidney function',
stem:`<p>Mr. Feld, 33, started haloperidol 5 days ago. He is confused and diaphoretic. Temperature 40.1 °C (104.2 °F), BP 172/104 then 96/58 mm Hg, HR 126/min, severe muscle rigidity, urine dark.</p><p>Complete the diagram: the condition, 2 actions, and 2 parameters to monitor.</p>`,
c:[["Neuroleptic malignant syndrome",1,"Fever, rigidity, confusion and unstable vitals on an antipsychotic (Ch 56 S10)."],["Acute dystonia",0,"No fever; twisting movements."],["Serotonin syndrome",0,"Linked to serotonergic drugs, not haloperidol alone."],["Akathisia",0,"Restlessness without fever."]],
a:[["Hold haloperidol and notify the provider",1,"Stop the drug; this is an emergency <b class=std>Std</b>."],["Begin cooling measures and IV fluids",1,"Treat hyperthermia and protect the kidneys <b class=std>Std</b>."],["Give a PRN IM haloperidol dose",0,"More antipsychotic worsens NMS."],["Give benztropine and continue the drug",0,"Benztropine treats dystonia or parkinsonism, not NMS."],["Encourage ambulation",0,"Rigidity and instability make this unsafe."]],
m:[["Core temperature",1,"Hyperthermia drives the danger (Ch 56 S10)."],["Urine output and kidney function",1,"Kidney injury is a listed NMS effect (Ch 56 S10)."],["AIMS score",0,"Screens tardive dyskinesia, not NMS."],["Height and weight",0,"Not acute priorities."],["Pupil size",0,"Not a key NMS parameter."]],
st:"Antipsychotic + fever + rigidity = NMS: stop, cool, hydrate.",src:"Ch 56 S10 · Std"},

/* ---------- #31 Clozapine: side effects ---------- */
{id:'qb51-25',tp:'b31',fmt:'hl',fx:'Clozapine myocarditis cues (chest pain, resting tachycardia, dyspnea, fever) need follow-up; normal ANC does not rule it out',
stem:`<p>Ms. Moreau, 30, started clozapine 3 weeks ago. The nurse reviews today's assessment.</p><p>Highlight the findings that require follow-up.</p>`,
p:["ANC 2,400/mm³ (stable). ",["Reports chest pain when lying down.",1,"Myocarditis and MI are listed clozapine effects (Ch 56 S11)."]," ",["HR 124/min at rest.",1,"Unexplained resting tachycardia is an early myocarditis cue <b class=std>Std</b>."]," ",["Short of breath walking to the bathroom.",1,"Dyspnea with chest pain suggests heart involvement <b class=std>Std</b>."]," ",["Temperature 38.2 °C (100.8 °F).",1,"Fever can accompany myocarditis and also needs infection follow-up <b class=std>Std</b>."]," ",["Drooling on her pillow at night.",0,"Common nuisance effect; not urgent <b class=std>Std</b>."]," ",["Drowsy after the evening dose.",0,"Sedation is expected."]],
st:"Clozapine boxed list includes the heart.",src:"Ch 56 S11 · Std"},

{id:'qb51-26',tp:'b31',fmt:'sata',fx:'Clozapine reportable findings: seizure, fever/sore throat, hyperglycemia signs, rapid weight gain',
stem:`<p>The nurse is teaching Mr. Haddad, 35, and his partner about clozapine.</p><p>Which findings should they report to the provider promptly? <b>Select all that apply.</b></p>`,
o:[["Fever and a sore throat",1,"Possible agranulocytosis, a boxed warning (Ch 56 S11)."],
["A seizure or sudden jerking episode",1,"Seizures are a boxed warning (Ch 56 S11)."],
["Constant thirst and frequent urination",1,"Signs of hyperglycemia, a boxed warning (Ch 56 S11)."],
["Gaining 4 kg in a month",1,"Weight gain is a boxed warning (Ch 56 S11)."],
["Mouth sores that don't heal",1,"Can signal low white cells <b class=std>Std</b>."],
["Mild drowsiness the first week",0,"Expected sedation; avoid driving until known."],
["Drooling at night",0,"Common and not dangerous <b class=std>Std</b>."],
["Fewer tremors than with his old antipsychotic",0,"Lower EPS is a benefit of second-generation drugs (Ch 56 S5)."]],
st:"Clozapine report list: infection, seizure, sugar, weight.",src:"Ch 56 S11 · Std"},

/* ---------- #32 Fluoxetine: how to take & who needs extra care ---------- */
{id:'qb51-27',tp:'b32',fmt:'mc',fx:'Fluoxetine is taken in the morning to avoid insomnia',
stem:`<p>The nurse teaches Ms. Banerjee, 42, who is starting fluoxetine.</p><p>Which statement shows she understood how to take it?</p>`,
o:[["“I'll take it every morning with breakfast.”",1,"Morning dosing avoids insomnia; food helps GI upset <b class=std>Std</b>. Insomnia is a listed effect (Ch 55 S12)."],
["“I'll take it at bedtime so it helps me sleep.”",0,"Fluoxetine is activating; bedtime dosing worsens insomnia."],
["“I'll take it only on days I feel down.”",0,"It must be taken daily to work (Ch 55 S8)."],
["“I'll stop it once I feel better in a week.”",0,"Improvement takes 2–4 weeks and stopping must be tapered (Ch 55 S8, 19)."]],
st:"SSRI fluoxetine: morning, daily.",src:"Ch 55 S8, 12 · Std"},

{id:'qb51-28',tp:'b32',fmt:'cloze',fx:'Fluoxetine: 2–4 weeks to improve; taper over 6–8 weeks to stop',
stem:`<p>Mr. Quinlan, 50, has taken fluoxetine for 10 days and says it is not working, so he wants to quit.</p><p>Complete the nurse's teaching.</p>`,
s:'Improvement usually takes {0}. When it is time to stop, the dose is {1}.',
b:[[["2 to 4 weeks",1,"Ch 55 S8."],["48 to 72 hours",0,"That is the antipsychotic acute control window."],["6 months",0,"Too long; benefit is expected within weeks."]],
[["tapered over 6 to 8 weeks",1,"Ch 55 S19: taper to avoid discontinuation syndrome."],["stopped the same day",0,"Abrupt stop can cause discontinuation symptoms."],["doubled for 1 week and then stopped",0,"Not a safe practice."]]],
st:"Weeks to work, weeks to stop.",src:"Ch 55 S8, 19"},

/* ---------- #33 Venlafaxine: MOA ---------- */
{id:'qb51-29',tp:'b33',fmt:'mx',fx:'Mechanism matrix: fluoxetine 5-HT only, venlafaxine 5-HT + NE, phenelzine MAO enzyme, bupropion NE + DA',
stem:`<p>The nurse reviews antidepressant mechanisms with a nursing student.</p><p>For each medication, specify its main mechanism.</p>`,
cols:['Blocks serotonin reuptake only','Blocks serotonin and norepinephrine reuptake','Irreversibly inhibits MAO','Blocks norepinephrine and dopamine reuptake'],rowHead:'Medication',
rows:[["Venlafaxine",1,"SNRI: prevents reuptake of serotonin and norepinephrine (Ch 55 S13)."],["Fluoxetine",0,"SSRI (Ch 55 S12)."],["Phenelzine",2,"MAOI, binds MAO irreversibly (Ch 55 S14)."],["Bupropion",3,"Mainly NE and dopamine reuptake <b class=std>Std</b>; slide 15 also lists serotonin."]],
st:"Name tells the mechanism: SSRI, SNRI, MAOI.",src:"Ch 55 S12–15 · Std"},

{id:'qb51-30',tp:'b33',fmt:'mc',fx:'Venlafaxine norepinephrine reuptake block explains sweating, tachycardia, hypertension',
stem:`<p>Mr. Ferreira, 47, switched to venlafaxine and reports sweating and a racing heart. BP 146/92 mm Hg.</p><p>Which part of venlafaxine's mechanism explains these findings?</p>`,
o:[["More norepinephrine stays in the synapse",1,"Blocking norepinephrine reuptake raises sympathetic tone: hypertension, tachycardia, sweating (Ch 55 S13)."],
["It blocks acetylcholine receptors",0,"Anticholinergic effects are a TCA feature (Ch 55 S11)."],
["It inhibits the enzyme MAO",0,"That is phenelzine's mechanism."],
["It blocks dopamine receptors",0,"That is how antipsychotics work (Ch 56 S8)."]],
st:"The N in SNRI = sympathetic effects.",src:"Ch 55 S13"},

/* ---------- #34 Phenelzine: diet ---------- */
{id:'qb51-31',tp:'b34',fmt:'mx',fx:'Phenelzine menu sort: tyramine foods to avoid vs safe fresh foods',
stem:`<p>Mrs. Kowalczyk, 66, takes phenelzine. The nurse reviews a restaurant menu with her.</p><p>For each menu item, specify whether she should avoid it or may choose it.</p>`,
cols:['Avoid','May choose'],rowHead:'Menu item',
rows:[["Pepperoni flatbread",0,"Cured meat is high in tyramine <b class=std>Std</b>; MAOI + tyramine → hypertensive crisis (Ch 55 S14)."],["Grilled fresh salmon",1,"Fresh fish is low in tyramine."],["Aged parmesan salad topping",0,"Aged cheese is high in tyramine."],["Stir-fry with soy sauce",0,"Fermented soy is high in tyramine."],["Cottage cheese fruit plate (fresh fruit)",1,"Fresh, unaged cheese and fresh fruit are safe."],["Draft beer",0,"Tap beer is high in tyramine."]],
st:"Aged, cured, fermented, tap = avoid. Fresh = OK.",src:"Ch 55 S14 · Std"},

{id:'qb51-32',tp:'b34',fmt:'mc',fx:'Tyramine-induced hypertensive crisis on phenelzine: occipital headache, stiff neck, palpitations → emergency',
stem:`<p>Mr. Delacroix, 59, takes phenelzine. An hour after a salami and blue cheese sandwich, he calls the clinic with a pounding headache at the back of his head, stiff neck and palpitations.</p><p>Which instruction should the nurse give?</p>`,
o:[["“Call 911 now; this may be a dangerous rise in blood pressure.”",1,"MAOI + tyramine causes hypertensive crisis (Ch 55 S14). Severe headache, stiff neck and palpitations are emergency signs <b class=std>Std</b>."],
["“Take acetaminophen and lie down in a dark room.”",0,"Treating it like a tension headache delays emergency care."],
["“Skip tonight's phenelzine dose and call us tomorrow.”",0,"Holding a dose does not reverse a crisis already happening."],
["“Drink a large glass of water to flush the cheese out.”",0,"Fluids do not treat a hypertensive crisis."]],
st:"Tyramine meal + sudden headache = hypertensive emergency.",src:"Ch 55 S14 · Std"},

/* ---------- #35 Bupropion: adverse effects ---------- */
{id:'qb51-33',tp:'b35',fmt:'sata',fx:'Conditions raising bupropion seizure risk: seizure disorder, anorexia, head injury, abrupt alcohol/benzo withdrawal, high dose',
stem:`<p>The nurse reviews histories of clients prescribed bupropion.</p><p>Which conditions increase the risk of bupropion's most serious adverse effect? <b>Select all that apply.</b></p>`,
o:[["Anorexia nervosa",1,"Eating disorders raise seizure risk <b class=std>Std</b>; seizures are the key adverse effect (Ch 55 S15)."],
["Recent traumatic brain injury",1,"Head injury lowers the seizure threshold <b class=std>Std</b>."],
["Stopped daily alprazolam abruptly last week",1,"Abrupt benzodiazepine withdrawal raises seizure risk <b class=std>Std</b>."],
["Childhood epilepsy, still on levetiracetam",1,"A seizure disorder is a contraindication <b class=std>Std</b>."],
["Took two extra tablets to “catch up”",1,"Seizure risk rises with dose <b class=std>Std</b>."],
["Controlled hypertension",0,"Not a seizure risk factor."],
["Seasonal affective disorder",0,"An approved use (Ch 55 S15)."],
["Smokes one pack per day",0,"Smoking cessation is an approved use (Ch 55 S15)."]],
st:"Bupropion: anything that lowers the seizure threshold.",src:"Ch 55 S15 · Std"},

{id:'qb51-34',tp:'b35',fmt:'mc',fx:'Bupropion for smoking cessation boxed warning: neuropsychiatric changes (hostility, depression, suicidal thoughts) → stop and report',
stem:`<p>Mr. Yilmaz, 45, takes bupropion to quit smoking. His wife calls: for 3 days he has been hostile, says “nothing matters,” and mentioned not wanting to wake up.</p><p>Which response should the nurse give?</p>`,
o:[["“Stop the medication and get him evaluated today.”",1,"Boxed warning: serious neuropsychiatric reactions when used for smoking cessation (Ch 55 S15). Suicidal statements need same-day evaluation <b class=std>Std</b>."],
["“This is nicotine withdrawal; it will pass in a week.”",0,"Attributing it to withdrawal misses the boxed warning."],
["“Double the dose so the cravings stop.”",0,"Higher doses raise seizure risk and do not treat this."],
["“Have him smoke a few cigarettes to calm down.”",0,"Does not address a possible drug reaction."]],
st:"Quit-smoking bupropion: mood or behavior change = stop and report.",src:"Ch 55 S15 · Std"},

/* ---------- #36 Acute EtOH use & benzodiazepines ---------- */
{id:'qb51-35',tp:'b36',fmt:'cloze',fx:'Why alcohol + benzodiazepine is dangerous: both enhance GABA → additive CNS/respiratory depression; flumazenil can trigger seizures in dependent clients',
stem:`<p>A nursing student asks why benzodiazepines are contraindicated during acute alcohol intoxication.</p><p>Complete the nurse's explanation.</p>`,
s:'Alcohol and benzodiazepines both enhance {0}, so together they cause {1}.',
b:[[["GABA",1,"Benzodiazepines enhance GABA (Ch 54 S14); alcohol also acts on GABA <b class=std>Std</b>."],["dopamine",0,"Dopamine is the target of stimulants and antipsychotics."],["serotonin",0,"Serotonin is the SSRI target."]],
[["additive CNS and respiratory depression",1,"Ch 54 S14, 16: additive CNS depression; overdose can be fatal."],["seizures from overstimulation",0,"The combination depresses, not stimulates."],["a hypertensive crisis",0,"That is MAOI + tyramine."]]],
st:"Same brake pedal, pressed twice.",src:"Ch 54 S14, 16 · Std"},

{id:'qb51-36',tp:'b36',fmt:'mc',fx:'Client using alcohol to boost a prescribed benzodiazepine: teach additive depression, no alcohol at all',
stem:`<p>Ms. Arkwright, 38, takes diazepam for generalized anxiety. She says, “On bad days I have a couple glasses of wine so the pill kicks in faster.”</p><p>Which response is appropriate?</p>`,
o:[["“Wine and diazepam together can slow your breathing; avoid alcohol.”",1,"Alcohol adds to benzodiazepine CNS depression; the combination can be fatal (Ch 54 S14, 16)."],
["“One glass is fine, but not two.”",0,"No amount is safe with a benzodiazepine."],
["“Wait 1 hour after the pill before drinking.”",0,"Diazepam is long acting; waiting does not prevent the interaction."],
["“That's fine as long as you don't drive or operate machinery.”",0,"Driving is not the only risk; respiratory depression is."]],
st:"Benzo + alcohol: zero alcohol.",src:"Ch 54 S14, 16"},

/* ---------- #37 Zolpidem: risk with extended use ---------- */
{id:'qb51-37',tp:'b37',fmt:'mc',fx:'Stopping zolpidem abruptly after weeks of nightly use → rebound insomnia/withdrawal; taper',
stem:`<p>Mr. Sorensen, 62, took zolpidem nightly for 5 weeks and stopped it abruptly 2 days ago. He cannot sleep and feels shaky and anxious.</p><p>Which interpretation is accurate?</p>`,
o:[["His symptoms reflect rebound and withdrawal from extended use",1,"Rebound insomnia occurs 1–2 nights after stopping, and withdrawal follows abrupt stopping after a week or more (Ch 54 S20)."],
["His original insomnia has worsened and needs a higher dose",0,"Increasing the dose deepens dependence."],
["He is having an allergic reaction to the drug",0,"Shakiness and insomnia after stopping are not allergy."],
["This is serotonin syndrome from stopping the drug",0,"Zolpidem is not serotonergic."]],
st:"Weeks of nightly use + sudden stop = rebound and withdrawal.",src:"Ch 54 S20"},

{id:'qb51-38',tp:'b37',fmt:'sata',fx:'Teaching extended zolpidem use risks: short-term only, rebound insomnia, withdrawal if stopped abruptly, do not self-increase',
stem:`<p>The nurse teaches Ms. Lattimore, 54, who wants to keep using zolpidem indefinitely.</p><p>Which statements should the nurse include? <b>Select all that apply.</b></p>`,
o:[["“It is approved for short-term use.”",1,"Ch 54 S20."],
["“You may sleep worse for 1 to 2 nights after stopping.”",1,"Rebound insomnia (Ch 54 S20)."],
["“After a week or more, stopping suddenly can cause withdrawal.”",1,"Ch 54 S20."],
["“It is a controlled substance because dependence can develop.”",1,"Ch 54 S20."],
["“Tell us if it stops working instead of taking more.”",1,"Tolerance and self-escalation signal dependence <b class=std>Std</b>."],
["“It is safe to take nightly for years.”",0,"Contradicts short-term approval."],
["“Take an extra tablet if you wake at 4 AM.”",0,"Not enough time to sleep it off; raises next-day impairment."],
["“A glass of wine helps it work better.”",0,"No alcohol with zolpidem <b class=std>Std</b>."]],
st:"Zolpidem: short-term, taper, don't escalate.",src:"Ch 54 S20 · Std"}
);
