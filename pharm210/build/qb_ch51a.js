/* Quiz bank slot 51 (Psych & Substance), part A: #19–#26. */
QB.push(
/* ---------- #19 Naloxone: intended effect ---------- */
{id:'qb51-01',tp:'b19',fmt:'mc',fx:'Naloxone intended effect = respiratory rate and arousal return (not pain relief or pupil change)',
stem:`<p>Mr. Castellanos, 67, is 1 day postop on a hydromorphone PCA. He is arousable only to a sternal rub. Respiratory rate 7/min, SpO2 86% on room air, pupils pinpoint. The nurse supports his airway and gives naloxone IV per protocol.</p><p>Which finding 3 minutes later best shows the medication had its intended effect?</p>`,
o:[["Respiratory rate 14/min and he opens his eyes when spoken to",1,"Naloxone is the opioid antidote; its goal is to reverse opioid respiratory depression, the usual cause of opioid death (Ch 58 S3, 15). Breathing and arousal returning are the intended effect."],
["Pupils now 5 mm and briskly reactive",0,"Pupils may enlarge as the opioid is reversed, but pupil size is not the goal; breathing is."],
["He rates his incisional pain as 0/10 for the first time today",0,"Reversal removes analgesia, so pain usually returns. A pain score of 0 does not show the antidote worked."],
["Blood pressure 162/94 mm Hg and he is sweating heavily",0,"Hypertension and sweating suggest abrupt withdrawal from the reversal, an unwanted effect <b class=std>Std</b>."]],
st:"Antidote goal = the problem that kills: breathing.",src:"Ch 58 S3, 15"},

{id:'qb51-02',tp:'b19',fmt:'hl',fx:'Naloxone wears off before long-acting opioids: re-sedation 60+ min later needs follow-up and a repeat dose',
stem:`<p>Ms. Pruitt, 44, took extended-release morphine tablets in an overdose. The nurse reviews the flow sheet.</p><p>Highlight the findings that require follow-up.</p>`,
p:["0910: naloxone 0.4 mg IV given. ",["0913: RR 16/min, awake, oriented ×3.",0,"This is the intended reversal of respiratory depression (Ch 58 S3)."]," ",["0915: says “I feel sick,” yawning, nose running.",0,"Mild withdrawal signs after reversal are expected; keep monitoring <b class=std>Std</b>."]," ",["1015: RR 9/min, drowsy, SpO2 89%.",1,"Naloxone is shorter acting than many opioids, especially extended-release forms. Sedation and slow breathing are returning: repeat dose and keep monitoring <b class=std>Std</b>."]," ",["1020: falls back asleep mid-sentence.",1,"Re-sedation after the antidote wears off is a sign the opioid is still active <b class=std>Std</b>."]," ",["1020: BP 118/72 mm Hg, HR 78/min.",0,"Stable vital signs; not the concern here."]],
st:"Antidote half-life shorter than the drug = watch for the comeback.",src:"Ch 58 S3, 15 · Std"},

/* ---------- #20 Chlordiazepoxide: what not to take with it ---------- */
{id:'qb51-03',tp:'b20',fmt:'cloze',fx:'Opioid + benzodiazepine boxed warning: respiratory arrest; if an opioid is needed start low and titrate',
stem:`<p>Mr. Adeyemi, 52, is on scheduled chlordiazepoxide for alcohol withdrawal. He fractured his wrist and the provider is considering an opioid.</p><p>Complete the sentence.</p>`,
s:'The boxed warning for combining an opioid with a benzodiazepine is {0}. If an opioid is still needed, the nurse expects the provider to {1}.',
b:[[["respiratory depression and arrest",1,"Opioid + benzodiazepine carries a boxed warning for profound respiratory depression (Ch 54 S14)."],["severe hypertension",0,"Both drugs depress the CNS; hypertension is not the warning."],["serotonin syndrome",0,"That is an SSRI/MAOI interaction."]],
[["start a low opioid dose and increase it gradually",1,"Ch 54 S16: when a benzodiazepine client needs an analgesic, start low and titrate."],["give the usual full opioid dose",0,"Additive depression makes a full starting dose unsafe."],["stop chlordiazepoxide abruptly first",0,"Stopping during withdrawal risks seizures and DTs."]]],
st:"Two CNS depressants: low and slow.",src:"Ch 54 S14, 16"},

{id:'qb51-04',tp:'b20',fmt:'mc',fx:'OTC sedating antihistamine (diphenhydramine sleep aid) is an additive CNS depressant with chlordiazepoxide',
stem:`<p>Ms. Holloway, 58, is being discharged on a chlordiazepoxide taper. She says, “I'll keep using my drugstore sleep aid with diphenhydramine. It's not a prescription, so it's fine.”</p><p>Which response by the nurse is appropriate?</p>`,
o:[["“That sleep aid adds to the sedation and can slow your breathing.”",1,"Sedating antihistamines are CNS depressants; combined with a benzodiazepine they add to sedation and respiratory depression (Ch 54 S16; Std)."],
["“It's safe if you take it 2 hours after your dose.”",0,"Spacing doses does not remove additive depression from long-acting chlordiazepoxide."],
["“Over-the-counter products don't interact with your taper.”",0,"OTC antihistamines do interact; OTC does not mean safe."],
["“Take it only on nights you skip a taper dose.”",0,"Skipping taper doses risks withdrawal and does not make the combination safe."]],
st:"OTC sleep aid = hidden CNS depressant.",src:"Ch 54 S16 · Std"},

/* ---------- #21 Chlordiazepoxide for EtOH withdrawal ---------- */
{id:'qb51-05',tp:'b21',fmt:'sata',fx:'Chlordiazepoxide effectiveness in withdrawal: less tremor/agitation, HR down, no seizure, calm but arousable',
stem:`<p>Mr. Nakamura-Reid, 49, is 30 hours from his last drink and receiving chlordiazepoxide. On admission: tremor, agitation, HR 118/min, BP 164/96 mm Hg.</p><p>Which findings indicate the medication is having the intended effect? <b>Select all that apply.</b></p>`,
o:[["Hand tremor is now barely visible",1,"Chlordiazepoxide helps tremors in acute alcohol withdrawal (Ch 58 S11)."],
["He is resting quietly and answers questions",1,"Calming agitation is a listed effect (Ch 58 S11; Ch 54 S15)."],
["HR 88/min, BP 136/84 mm Hg",1,"Falling autonomic hyperactivity shows withdrawal is controlled <b class=std>Std</b>."],
["No seizure activity since admission",1,"Its anticonvulsant effect helps prevent withdrawal seizures (Ch 58 S11)."],
["No hallucinations or disorientation",1,"Preventing delirium tremens is a stated goal (Ch 54 S15)."],
["He no longer craves alcohol",0,"Reducing cravings is naltrexone's role (Ch 58 S13), not chlordiazepoxide's."],
["RR 9/min and difficult to arouse",0,"This is oversedation, an adverse effect; hold and notify <b class=std>Std</b>."],
["Blood alcohol level is zero",0,"A zero level confirms abstinence, not drug effect."]],
st:"Effective = withdrawal signs down, breathing intact.",src:"Ch 58 S11 · Ch 54 S15"},

{id:'qb51-06',tp:'b21',fmt:'mc',fx:'Severe liver disease: long-acting chlordiazepoxide is a concern; shorter-acting lorazepam preferred',
stem:`<p>The nurse reviews admission prescriptions for four clients entering alcohol withdrawal.</p><p>Which prescription for chlordiazepoxide should the nurse clarify with the provider?</p>`,
o:[["Mr. Ruiz, 61: ascites, INR 2.1, albumin 2.4 g/dL (3.5 to 5.0 g/dL)",1,"Severe hepatic disease is listed as a condition to avoid (Ch 54 S16). Long-acting chlordiazepoxide accumulates; a shorter-acting benzodiazepine such as lorazepam is preferred <b class=std>Std</b>."],
["Ms. Farrow, 45: hand tremor, heavy sweating, HR 112/min, BP 158/92 mm Hg",0,"Active withdrawal with autonomic signs is the indication (Ch 58 S11)."],
["Mr. Ito, 38: withdrawal seizure 2 years ago",0,"Past withdrawal seizures support treatment; the drug's anticonvulsant effect helps (Ch 58 S11)."],
["Ms. Delgado, 55: anxious, last drink 20 hours ago",0,"Early withdrawal anxiety is an expected reason to start it."]],
st:"Liver can't clear it → pick a shorter-acting benzo.",src:"Ch 54 S16 · Std"},

/* ---------- #22 Disulfiram: side effects & why ---------- */
{id:'qb51-07',tp:'b22',fmt:'mx',fx:'Hidden alcohol sources to avoid on disulfiram (mouthwash, cough syrup, sanitizer, perfume, vanilla) vs alcohol-free products',
stem:`<p>Ms. Okonjo, 41, starts disulfiram tomorrow. She brings her bathroom and kitchen items to the teaching session.</p><p>For each product, specify whether she should avoid it or may use it.</p>`,
cols:['Avoid','May use'],rowHead:'Product',
rows:[["Regular mouthwash",0,"Listed hidden alcohol source (Ch 58 S12)."],["Liquid nighttime cold medicine",0,"Cold medicines can contain alcohol (Ch 58 S12)."],["Alcohol-based hand sanitizer",0,"Listed: topical alcohol can trigger a reaction (Ch 58 S12)."],["Pure vanilla extract",0,"Extracts contain alcohol <b class=std>Std</b>."],["Unscented lotion labeled alcohol-free",1,"No alcohol; safe to use."],["Acetaminophen tablets",1,"No alcohol in the tablet form."]],
st:"Read every label for alcohol: mouth, skin, medicine, kitchen.",src:"Ch 58 S12 · Std"},

{id:'qb51-08',tp:'b22',fmt:'mc',fx:'Disulfiram reaction: chest pain with irregular pulse is the severe (cardiac) finding vs expected flushing/N/V',
stem:`<p>Mr. Brennan, 53, takes disulfiram. He drank two beers 25 minutes ago. Findings: face flushed, sweating, nausea, vomited once, blurred vision.</p><p>Which additional finding requires the nurse's immediate follow-up?</p>`,
o:[["Chest pressure and an irregular pulse of 132/min",1,"Chest pain, dysrhythmias and cardiovascular collapse are the life-threatening part of the reaction (Ch 58 S12)."],
["He reports a throbbing headache behind both of his eyes",0,"Headache fits the acetaldehyde reaction; uncomfortable but not the priority."],
["He says, “I feel really embarrassed”",0,"Address later; not physiologically unstable."],
["He has vomited a second time",0,"Vomiting is an expected part of the reaction (Ch 58 S12); monitor fluids."]],
st:"Reaction ladder: flushing and vomiting → chest pain, dysrhythmia, collapse.",src:"Ch 58 S12"},

/* ---------- #23 Disulfiram: MOA ---------- */
{id:'qb51-09',tp:'b23',fmt:'cloze',fx:'Disulfiram blocks aldehyde dehydrogenase so acetaldehyde (from alcohol) cannot be cleared',
stem:`<p>A nursing student is completing a concept map for disulfiram.</p><p>Complete the sentence.</p>`,
s:'The body first converts alcohol to {0}. Disulfiram inhibits the enzyme {1}, so that substance builds up.',
b:[[["acetaldehyde",1,"Alcohol → acetaldehyde is the normal first step (Ch 58 S12)."],["acetic acid",0,"Acetic acid is the product after acetaldehyde is cleared."],["acetylcholine",0,"A neurotransmitter; not part of alcohol metabolism."]],
[["aldehyde dehydrogenase",1,"Disulfiram inhibits aldehyde dehydrogenase; acetaldehyde accumulates (Ch 58 S12)."],["monoamine oxidase",0,"MAO is the enzyme phenelzine blocks."],["alcohol dehydrogenase",0,"That enzyme makes acetaldehyde; disulfiram blocks the next step."]]],
st:"Alcohol → acetaldehyde → (blocked here) → acetic acid.",src:"Ch 58 S12"},

{id:'qb51-10',tp:'b23',fmt:'mc',fx:'Enzyme blockade persists 1–2 weeks after the last disulfiram dose (drug stored in fat)',
stem:`<p>Mr. Lindgren, 46, has taken disulfiram for 3 months. He says, “I'll skip my pill Friday morning so I can have champagne at my daughter's wedding Saturday.”</p><p>Which response by the nurse is accurate?</p>`,
o:[["“The enzyme stays blocked for 1 to 2 weeks after your last dose.”",1,"Disulfiram's effect lasts 1–2 weeks because it is stored in fat (Ch 58 S12). One skipped dose does not restore acetaldehyde clearance."],
["“Skipping one dose clears it, but keep it to one glass.”",0,"A reaction can still occur for 1–2 weeks after stopping."],
["“Champagne is lower in alcohol, so it won't react.”",0,"Any alcohol triggers the reaction; even topical amounts can."],
["“Take your pill after the toast instead of before.”",0,"Timing the pill does not change the ongoing enzyme blockade."]],
st:"Disulfiram outlasts the last pill by 1–2 weeks.",src:"Ch 58 S12"},

/* ---------- #24 Meds for opiate withdrawal / dependence ---------- */
{id:'qb51-11',tp:'b24',fmt:'mx',fx:'Match opioid-use-disorder drugs to type/key point: methadone full agonist clinic, buprenorphine SL partial, naltrexone pure antagonist LFTs, clonidine autonomic',
stem:`<p>The nurse is preparing a teaching sheet for an opioid treatment program.</p><p>For each description, specify the medication.</p>`,
cols:['Methadone','Buprenorphine','Naltrexone','Clonidine'],rowHead:'Description',
rows:[["Full opioid agonist given as one daily dose at a clinic",0,"Ch 58 S13."],["Agonist/antagonist dissolved under the tongue",1,"Sublingual; do not swallow (Ch 58 S14)."],["Pure opioid antagonist with a boxed warning for liver cell injury",2,"Monitor LFTs (Ch 58 S13)."],["Alpha2 agonist that eases sweating, tachycardia and agitation",3,"Treats autonomic withdrawal symptoms <b class=std>Std</b>."],["Also reduces alcohol cravings",2,"Naltrexone is used for alcohol and opioid dependence (Ch 58 S13)."],["Critics say it replaces one opioid addiction with another",0,"Ch 58 S13."]],
st:"Full agonist, partial agonist, antagonist, symptom-only.",src:"Ch 58 S13–14 · Std"},

{id:'qb51-12',tp:'b24',fmt:'mc',fx:'Clonidine for opioid withdrawal symptoms: check BP first, hold for hypotension',
stem:`<p>Ms. Whitaker, 31, is in opioid withdrawal on a detox unit. Clonidine 0.1 mg PO is due. She is sweating and anxious. BP 88/52 mm Hg, HR 58/min.</p><p>Which action should the nurse take?</p>`,
o:[["Hold the dose and notify the provider",1,"Clonidine treats autonomic withdrawal signs but lowers BP and HR. Hypotension and bradycardia call for holding the dose <b class=std>Std</b>."],
["Give the dose since she is still sweating",0,"Sweating does not outweigh hypotension and a low heart rate."],
["Give half the dose and recheck in 1 hour",0,"Dose changes need a prescription."],
["Give the dose with an extra glass of water",0,"Fluids do not make a hypotensive dose safe."]],
st:"Clonidine: BP and HR before every dose.",src:"Std"},

/* ---------- #25 Methadone: cardiac risks ---------- */
{id:'qb51-13',tp:'b25',fmt:'hl',fx:'Methadone QT findings needing follow-up: QTc >500, low K, low Mg, syncope',
stem:`<p>Mr. Esposito, 57, takes methadone 90 mg daily. The nurse reviews today's clinic note.</p><p>Highlight the findings that require follow-up.</p>`,
p:["Reports good control of cravings. ",["Fainted briefly in the shower yesterday.",1,"Fainting can signal a dangerous rhythm from QT prolongation (Ch 58 S13)."]," ",["ECG: QTc 512 ms.",1,"Methadone causes life-threatening QT prolongation (Ch 58 S13). A QTc over 500 ms raises torsades risk <b class=std>Std</b>."]," ",["Potassium 3.1 mEq/L (3.5 to 5.0 mEq/L).",1,"Low potassium adds to QT risk; correct it <b class=std>Std</b>."]," ",["Magnesium 1.1 mEq/L (1.3 to 2.1 mEq/L).",1,"Low magnesium adds to torsades risk <b class=std>Std</b>."]," ",["BP 128/78 mm Hg.",0,"Within normal limits."]," ",["Mild constipation.",0,"A common opioid effect, not a cardiac risk."]],
st:"QT + low K + low Mg + syncope = torsades setup.",src:"Ch 58 S13 · Std"},

{id:'qb51-14',tp:'b25',fmt:'mc',fx:'Methadone cardiac teaching: report palpitations, dizziness or fainting right away',
stem:`<p>The nurse teaches Ms. Gallagher, 36, about cardiac risks of methadone maintenance.</p><p>Which statement shows she understood?</p>`,
o:[["“If my heart pounds or I feel faint, I'll get help right away.”",1,"Palpitations, dizziness and fainting can mean QT prolongation progressing to a dangerous rhythm (Ch 58 S13; Std)."],
["“Heart effects only happen during the first week.”",0,"QT risk continues with ongoing use and dose increases."],
["“My heart risk is low because I'm under 40.”",0,"Young age does not remove methadone's QT effect."],
["“If my pulse is fast I'll take an extra dose to calm down.”",0,"Extra methadone raises QT and respiratory risk."]],
st:"Teach the symptoms of a bad rhythm.",src:"Ch 58 S13 · Std"},

/* ---------- #26 Dextroamphetamine ---------- */
{id:'qb51-15',tp:'b26',fmt:'sata',fx:'Dextroamphetamine teaching for a child: morning dosing, last dose 6 hr before bed, breakfast first, track growth, lock up',
stem:`<p>Rowan, 9, starts dextroamphetamine for ADHD next week. His parents work early shifts; he often skips breakfast and drinks cola at lunch.</p><p>Which points belong in the parents' teaching plan? <b>Select all that apply.</b></p>`,
o:[["Give the dose in the morning",1,"Morning dosing limits insomnia <b class=std>Std</b>."],
["Give any second dose at least 6 hours before bedtime",1,"Prevents insomnia <b class=std>Std</b>."],
["Offer breakfast before the dose",1,"Anorexia is a listed effect (Ch 57 S9); eating first protects intake."],
["Record his height and weight regularly",1,"Appetite suppression can slow growth in children <b class=std>Std</b>."],
["Store the medication locked",1,"Schedule II with high misuse potential (Ch 57 S8)."],
["Give it with cola to boost focus",0,"Caffeine adds to stimulant effects; limit it <b class=std>Std</b>."],
["Give a double dose after a missed morning dose",0,"Doubling raises cardiovascular risk and insomnia."],
["Give it at bedtime to avoid daytime side effects",0,"Bedtime dosing causes insomnia."]],
st:"Stimulants: morning, food first, growth chart, locked box.",src:"Ch 57 S8–9 · Std"},

{id:'qb51-16',tp:'b26',fmt:'mx',fx:'Dextroamphetamine: expected effects to monitor vs findings to report (chest pain, BP 152/98, HR 128 irregular)',
stem:`<p>Ms. Vance, 26, started dextroamphetamine for narcolepsy 2 weeks ago. The nurse reviews her symptom log.</p><p>For each finding, specify the appropriate nursing response.</p>`,
cols:['Expected: monitor and teach','Report to provider now'],rowHead:'Finding',
rows:[["Eating less at lunch",0,"Anorexia is a listed side effect (Ch 57 S9); teach nutritious snacks."],["Mild nausea in the morning",0,"Listed GI effect (Ch 57 S9)."],["Chest tightness when climbing stairs",1,"Possible cardiac event; misuse and CV effects can cause sudden death (Ch 57 S8)."],["BP 152/98 mm Hg on two readings",1,"Hypertension is a listed adverse effect and CV contraindication (Ch 57 S8–9)."],["Irregular pulse of 128/min at rest",1,"Tachycardia with dysrhythmia must be reported (Ch 57 S9)."],["Feels more alert in the afternoon",0,"The intended effect."]],
st:"Appetite and GI = teach. Heart and BP = report.",src:"Ch 57 S8–9"}
);
