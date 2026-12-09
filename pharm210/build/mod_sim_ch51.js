/* Sim Lab module data: Psych & Substance (slot '51', Ch 54–58, topics b19–b37). Engine: mod_sim.js (SIM[]).
   One module per blueprint topic; every step and check tests that topic's blueprint focus.
   Sources: src/ch54_slides.txt, ch55_slides.txt, ch57_slides.txt; Ch 56/58 via src/master_guide.txt (its slide numbers). Std = standard nursing knowledge. */
{
const S51=[
/* ---------- b19 #19 Naloxone: intended effect ---------- */
{id:'sim-b19',tp:'b19',title:'Naloxone: did it do its job?',region:'meds',
intro:"Mr. Okonkwo, 58, is 6 hours after a hip replacement on a morphine PCA. His spouse calls the nurse because he will not wake up. Decide what naloxone is meant to fix and judge the response (Ch 58 S3, S15).",
steps:[
{kind:'vitals',prompt:"This is his monitor when you arrive. Which finding is naloxone meant to reverse?",mon:{who:'Mr. Okonkwo, 58',dx:'Post-op day 0, morphine PCA',hr:62,bp:'104/64',spo2:84,rr:5,t:'36.9 °C (98.4 °F)',alarm:['rr','spo2']},options:[
["RR 5/min with SpO₂ 84%: opioid respiratory depression",1,"Respiratory depression is the most common cause of opioid death; naloxone's intended effect is to reverse it (Ch 58 S3, S15)."],
["HR 62/min: opioid-induced bradycardia",0,"HR 62 is within normal limits; it is not the target of the antidote."],
["BP 104/64 mm Hg: postoperative blood loss",0,"Bleeding is not treated by naloxone; this BP is acceptable after surgery and does not explain RR 5."],
["Temp 36.9 °C (98.4 °F): early infection",0,"Normal temperature; naloxone has no effect on infection."]]},
{kind:'sort',prompt:"Two minutes after a small titrated IV dose of naloxone <b class=std>Std</b>. Sort each change.",buckets:['Intended effect','Unwanted effect of reversal'],items:[
["Opens his eyes and answers to his name",0,"Reversal of opioid sedation is an intended effect (S15)."],
["RR rises from 5 to 14/min",0,"Restored breathing is the main intended effect (S3, S15)."],
["SpO₂ climbs from 84% to 95%",0,"Better oxygenation follows restored ventilation: intended."],
["Hip pain jumps to 9/10",1,"Naloxone also reverses analgesia; small titrated doses limit this <b class=std>Std</b>."],
["Shivering, yawning and sudden nausea",1,"Withdrawal-type effects from abrupt opioid reversal (master guide: may precipitate withdrawal, Std)."]]},
{kind:'pick',prompt:"Forty-five minutes later his RR is 8/min and he is drowsy again. What explains this?",scene:"<p>The PCA was paused. No other opioid was given.</p>",options:[
["Naloxone is short-acting and wore off before the morphine did",1,"Naloxone is short-acting, so repeat doses may be needed (master guide Ch 58 S15)."],
["He became tolerant to naloxone after one dose",0,"Antidote tolerance does not develop after one dose."],
["Naloxone itself causes delayed sedation",0,"Naloxone does not sedate; the opioid effect returned."],
["The hip incision is bleeding internally",0,"Bleeding would raise HR and drop BP; returning sedation with low RR points to opioid effect."]]}],
check:[
{fmt:'mc',fx:"Naloxone titrated in small doses for a post-op client: goal is breathing, not zero pain relief",stem:"<p>A nurse gives small, repeated IV doses of naloxone to Ms. Haugen, 66, who is post-op with RR 6/min after hydromorphone.</p><p>Which outcome shows the dosing achieved its intended effect?</p>",
o:[["RR 14/min, arousable to voice, pain 4/10",1,"Correct: breathing and arousal restored while some analgesia remains, the aim of titrated doses (S15; titration Std)."],
["Pain 10/10 with tremor and vomiting",0,"Incorrect: full reversal with withdrawal is an unwanted result, not the goal."],
["Asleep, RR 7/min, SpO₂ 88%",0,"Incorrect: respiratory depression persists; another dose is needed."],
["BP 168/96 mm Hg and HR 118/min",0,"Incorrect: a sympathetic surge reflects abrupt reversal, not the intended effect."]],
st:"Naloxone's job is to restore breathing and arousal.",src:"Ch 58 S3, S15; Std"},
{fmt:'mc',fx:"Mixed overdose: naloxone reverses only the opioid share of depression",stem:"<p>Mr. Ruiz, 34, took oxycodone and diazepam. After naloxone, he opens his eyes, but RR stays 9/min and he drifts off.</p><p>What is the best interpretation?</p>",
o:[["The diazepam effect remains; naloxone acts only on opioids",1,"Correct: naloxone is the opioid antidote; flumazenil is the benzodiazepine antidote (Ch 58 S3, Ch 54 S16)."],
["Naloxone failed because the dose was expired",0,"Incorrect: partial opioid response occurred; the remaining depression has another cause."],
["He is now in opioid withdrawal",0,"Incorrect: withdrawal causes agitation and a fast RR, not drowsiness."],
["Naloxone has its own sedating effect",0,"Incorrect: naloxone does not sedate."]],
st:"Match antidote to drug: naloxone = opioid; flumazenil = benzo.",src:"Ch 58 S3; Ch 54 S16"}]},

/* ---------- b20 #20 Chlordiazepoxide: what not to take with it ---------- */
{id:'sim-b20',tp:'b20',title:'Chlordiazepoxide: clear the med list',region:'brain',
intro:"Mr. Deschamps, 49, goes home on a chlordiazepoxide taper after alcohol withdrawal. He brings a bag of home medicines to discharge teaching. Find what cannot go with it (Ch 58 S11, Ch 54 S16).",
steps:[
{kind:'sort',prompt:"Sort the items in his bag.",buckets:['Avoid with chlordiazepoxide','OK to keep'],items:[
["Promethazine-codeine cough syrup",0,"Contains an opioid: benzodiazepine plus opioid carries a boxed warning for respiratory depression (Ch 58 S11, Ch 54 S14)."],
["Nighttime liquid cold medicine (alcohol plus sedating antihistamine)",0,"Alcohol and a sedating antihistamine add CNS depression (Ch 54 S16; label content Std)."],
["Zolpidem left over from a past prescription",0,"Another CNS depressant: additive sedation (Ch 54 S16)."],
["Thiamine 100 mg daily",1,"Vitamin replacement after alcohol use <b class=std>Std</b>; no CNS depression."],
["Folic acid 1 mg daily",1,"Nutritional supplement <b class=std>Std</b>; no interaction with the benzodiazepine."],
["Omeprazole 20 mg daily",1,"Not a CNS depressant; not on the avoid list."]]},
{kind:'pick',prompt:"He says, “One beer at my brother's party won't hurt.” Best response?",scene:"<p>Day 4 of the taper. He is calm and oriented.</p>",options:[
["“Alcohol plus this drug can slow your breathing; no alcohol while you take it.”",1,"Alcohol is a listed contraindication; combined CNS depression (Ch 54 S16, Ch 58 S11)."],
["“One beer is fine if you take the dose 2 hours later.”",0,"Spacing does not prevent additive depression; alcohol is avoided."],
["“Light beer is safe; only liquor interacts.”",0,"Any alcohol adds to CNS depression."],
["“Skip that day's dose if you plan to drink.”",0,"Skipping doses risks withdrawal and does not make alcohol safe."]]},
{kind:'pick',prompt:"Which history in his chart makes you question the prescription before he leaves?",scene:"<p>Chart review before discharge.</p>",options:[
["Obstructive sleep apnea; refuses CPAP",1,"Sleep apnea and severe COPD are contraindications: respiratory depression risk (Ch 54 S16)."],
["Seasonal allergies treated with nasal saline",0,"Not a contraindication."],
["Treated hypertension, BP 128/80 mm Hg",0,"Controlled BP is not on the contraindication list."],
["Remote appendectomy",0,"Unrelated to benzodiazepine safety."]]}],
check:[
{fmt:'mc',fx:"Tramadol (opioid) on the home list with chlordiazepoxide: question it",stem:"<p>A nurse reviews new prescriptions for Ms. Kowalczyk, 55, who takes chlordiazepoxide.</p><p>Which prescription should the nurse question?</p>",
o:[["Tramadol 50 mg every 6 hours for back pain",1,"Correct: an opioid with a benzodiazepine carries the boxed warning for respiratory depression (Ch 58 S11; tramadol class Std)."],
["Acetaminophen 650 mg every 6 hours",0,"Incorrect: not a CNS depressant."],
["Thiamine 100 mg daily",0,"Incorrect: routine supplement after alcohol use (Std)."],
["Lisinopril 10 mg daily",0,"Incorrect: not on the avoid list."]],
st:"Benzo + opioid = boxed respiratory-depression warning.",src:"Ch 58 S11; Ch 54 S14"},
{fmt:'mc',fx:"Teaching check: reading cold-medicine labels for alcohol and sedatives",stem:"<p>Mr. Abara, 61, is going home on chlordiazepoxide.</p><p>Which statement shows he understands the teaching?</p>",
o:[["“I'll check cough and cold labels for alcohol or sleep aids.”",1,"Correct: hidden alcohol and sedating ingredients add CNS depression (Ch 54 S16)."],
["“A glass of wine at dinner is fine if I eat first.”",0,"Incorrect: alcohol is contraindicated."],
["“I can take my wife's sleeping pill if I can't sleep.”",0,"Incorrect: another depressant, and not his prescription."],
["“If I feel too sleepy, I'll drink coffee and keep going.”",0,"Incorrect: caffeine does not reverse oversedation; he should report it."]],
st:"Teaching = no alcohol, no other depressants.",src:"Ch 54 S16; Ch 58 S11"}]},

/* ---------- b21 #21 Chlordiazepoxide for EtOH withdrawal ---------- */
{id:'sim-b21',tp:'b21',title:'Chlordiazepoxide in alcohol withdrawal',region:'brain',
intro:"Mr. Lindqvist, 52, was admitted for a fracture. His last drink was 20 hours ago. Chlordiazepoxide is ordered for alcohol withdrawal (Ch 58 S11, Ch 54 S15).",
steps:[
{kind:'sort',prompt:"Which problems is chlordiazepoxide given to control, and which need another plan?",buckets:['Chlordiazepoxide targets this','Needs a different treatment'],items:[
["Hand tremor and sweating",0,"Withdrawal tremor is a target (master guide Ch 58 S11)."],
["Agitation and pacing",0,"Sedation controls withdrawal agitation (S11)."],
["Risk of withdrawal seizures",0,"Its anticonvulsant effect is part of why it is used (S11)."],
["Visual hallucinations heading toward DTs",0,"Prevents delirium tremens (Ch 54 S15, Ch 58 S11)."],
["Thiamine deficiency",1,"Treated with thiamine <b class=std>Std</b>, not a benzodiazepine."],
["Long-term cravings after discharge",1,"Relapse prevention uses other drugs and counseling (Ch 58 treatment goals); chlordiazepoxide is for acute withdrawal."]]},
{kind:'order',prompt:"Put the nurse's actions for a scheduled dose in order.",items:[
["Assess withdrawal signs: tremor, agitation, VS","Assessment tells you whether withdrawal is active."],
["Check sedation level and RR before giving","Hold if the client is oversedated: sedation is the main side effect."],
["Give chlordiazepoxide as ordered","Medication follows a safe assessment."],
["Reassess tremor, agitation and sedation after the dose","Evaluates the intended effect and side effects."]]},
{kind:'pick',prompt:"Day 2: he is lethargic but arousable, oriented, RR 14/min, no tremor. Interpretation?",scene:"<p>He slept most of the night.</p>",options:[
["The drug is working; lethargy is an expected side effect to keep monitoring",1,"Sedation and lethargy are listed side effects; withdrawal signs are controlled (master guide Ch 58 S11)."],
["He is entering delirium tremens",0,"DTs bring agitation, hallucinations and autonomic signs, not calm orientation."],
["He needs an extra dose to deepen sleep",0,"The goal is control of withdrawal, not deep sedation."],
["The drug failed and alcohol should be given",0,"Withdrawal is controlled; alcohol is never the treatment."]]}],
check:[
{fmt:'mc',fx:"Why chlordiazepoxide is tapered over days in withdrawal",stem:"<p>Ms. Ferreira, 47, asks why her chlordiazepoxide dose gets smaller each day during alcohol withdrawal.</p><p>Which response is best?</p>",
o:[["“Stepping down avoids a new withdrawal from the medicine itself.”",1,"Correct: benzodiazepines are tapered and not stopped abruptly (Ch 54 S14)."],
["“The dose drops because your liver is healing.”",0,"Incorrect: the taper is about withdrawal, not liver repair."],
["“Smaller doses build your tolerance to alcohol.”",0,"Incorrect: no such goal."],
["“It is lowered because it stops working after day 1.”",0,"Incorrect: it keeps working; the taper prevents rebound."]],
st:"Benzos: taper, never stop abruptly.",src:"Ch 54 S14; Ch 58 S11"},
{fmt:'mc',fx:"Chlordiazepoxide chosen for a client with prior withdrawal seizures: anticonvulsant effect",stem:"<p>Mr. Yazzie, 44, had a seizure during his last alcohol withdrawal.</p><p>Which property of chlordiazepoxide makes it a good choice for him now?</p>",
o:[["It has an anticonvulsant effect along with sedation",1,"Correct: sedation plus anticonvulsant effect (master guide Ch 58 S11)."],
["It blocks the taste of alcohol",0,"Incorrect: no such effect."],
["It makes alcohol cause vomiting",0,"Incorrect: that is disulfiram (Ch 58 S12)."],
["It repairs nerve damage from drinking",0,"Incorrect: thiamine and nutrition address that (Std)."]],
st:"Withdrawal benzo = calm + seizure protection.",src:"Ch 58 S11"}]},

/* ---------- b22 #22 Disulfiram: side effects & why ---------- */
{id:'sim-b22',tp:'b22',title:'Disulfiram: the reaction and its cause',region:'meds',
intro:"Ms. Albright, 39, takes disulfiram daily. She arrives at urgent care 20 minutes after using an alcohol-based hand sanitizer repeatedly during a long shift and eating a dessert made with rum (Ch 58 S12).",
steps:[
{kind:'vitals',prompt:"Her monitor. What best explains these findings?",mon:{who:'Ms. Albright, 39',dx:'Disulfiram; alcohol exposure',hr:112,bp:'108/66',spo2:97,rr:22,t:'37.1 °C (98.8 °F)',alarm:['hr']},options:[
["Acetaldehyde buildup from the alcohol she was exposed to",1,"Disulfiram blocks acetaldehyde breakdown, so even small alcohol exposures cause the reaction (S12)."],
["An allergy to the rum cake",0,"Allergy would bring hives or wheeze; the timing with alcohol fits a disulfiram reaction."],
["Alcohol withdrawal",0,"She was exposed to alcohol, not withdrawing from it."],
["Disulfiram toxicity unrelated to alcohol",0,"The reaction is triggered by alcohol (S12)."]]},
{kind:'sort',prompt:"Sort her possible findings by urgency.",buckets:['Expected reaction: treat and monitor','Severe: emergency'],items:[
["Sweating",0,"Listed reaction sign (S12)."],
["Nausea and vomiting",0,"Listed reaction sign (S12)."],
["Blurred vision",0,"Listed reaction sign (S12)."],
["New irregular pulse with chest pain",1,"Dysrhythmia and chest pain can progress to MI or death (S12)."],
["Generalized seizure",1,"Seizure is a listed severe effect (S12)."],
["BP 70/40 mm Hg and unresponsive",1,"CV collapse (S12)."]]},
{kind:'pick',prompt:"Which discharge teaching addresses the cause of today's reaction?",scene:"<p>She recovers after supportive care.</p>",options:[
["Use alcohol-free sanitizer and skip foods cooked with alcohol",1,"Avoid all alcohol sources: topical products, sanitizer, foods (S12 teaching)."],
["Take the disulfiram at night instead of the morning",0,"Timing does not change the reaction; the enzyme stays blocked 1–2 weeks."],
["Take an antacid with each dose",0,"Does not prevent the reaction."],
["Double the next dose to build tolerance",0,"Unsafe; no tolerance to the reaction develops."]]}],
check:[
{fmt:'mc',fx:"Vanilla extract (alcohol-containing) in a smoothie triggers a disulfiram reaction",stem:"<p>Mr. Tanaka, 50, takes disulfiram. He reports flushing, nausea and sweating 20 minutes after a homemade smoothie.</p><p>Which ingredient most likely caused it?</p>",
o:[["Two teaspoons of vanilla extract",1,"Correct: extracts contain alcohol; even small amounts trigger the reaction (S12; alcohol content Std)."],
["Frozen bananas",0,"Incorrect: no alcohol."],
["Plain Greek yogurt",0,"Incorrect: no alcohol."],
["Almond milk",0,"Incorrect: no alcohol."]],
st:"Reaction = alcohol from any source, even hidden.",src:"Ch 58 S12; Std"},
{fmt:'mc',fx:"Why disulfiram is avoided in coronary artery disease: reaction can cause MI and dysrhythmia",stem:"<p>A provider considers disulfiram for Ms. Petrov, 63, who has coronary artery disease and wants to stop drinking.</p><p>Why should the nurse raise a concern?</p>",
o:[["A reaction could trigger chest pain, dysrhythmia or MI",1,"Correct: severe reactions include MI, dysrhythmias and CV collapse; avoid in cardiac disease (S12)."],
["Disulfiram raises LDL cholesterol",0,"Incorrect: not a listed effect."],
["Disulfiram blocks nitroglycerin",0,"Incorrect: not on the slide."],
["It causes bradycardia with every dose",0,"Incorrect: effects come from the alcohol reaction."]],
st:"Severe reaction is cardiac: avoid in heart disease.",src:"Ch 58 S12"}]},

/* ---------- b23 #23 Disulfiram: MOA ---------- */
{id:'sim-b23',tp:'b23',title:'Disulfiram: trace the enzyme block',region:'meds',
intro:"Mr. Brennan, 45, starts disulfiram tomorrow and asks, “How does a pill make drinking impossible?” Build the explanation (Ch 58 S12).",
steps:[
{kind:'order',prompt:"Put the steps of alcohol metabolism on disulfiram in order.",items:[
["Alcohol is absorbed into the blood","Starting point."],
["The liver turns alcohol into acetaldehyde","First metabolic step <b class=std>Std</b>."],
["Disulfiram blocks aldehyde dehydrogenase, so acetaldehyde is not oxidized","Disulfiram mechanism (S12)."],
["Acetaldehyde rises to 5 to 10 times normal","Accumulation (S12)."],
["Flushing, sweating, nausea and vomiting begin","The reaction, starting within 15–30 minutes (S12)."]]},
{kind:'sort',prompt:"Which statements describe disulfiram's mechanism, and which describe other drugs for substance use?",buckets:['Disulfiram','Another drug'],items:[
["Inhibits aldehyde dehydrogenase",0,"Disulfiram MOA (S12)."],
["Works through an aversive reaction, not by reducing cravings",0,"Disulfiram does not reduce cravings (S12)."],
["Effect can last 1 to 2 weeks after the last dose",0,"Stored in fat; enzyme block persists (S12)."],
["Blocks opioid receptors and reduces alcohol cravings",1,"Naltrexone (Ch 58 S13–14)."],
["Enhances GABA to calm acute withdrawal",1,"Chlordiazepoxide (Ch 58 S11, Ch 54 S16)."]]},
{kind:'pick',prompt:"He asks, “Will it stop me from wanting a drink?” Best response?",scene:"<p>He is motivated and has signed consent.</p>",options:[
["“No. Drinking makes you very sick, so counseling helps with cravings.”",1,"Disulfiram does not reduce cravings; it deters through aversion (S12)."],
["“Yes, it blocks the craving signal in your brain.”",0,"That describes naltrexone, not disulfiram."],
["“Yes, after 2 weeks the craving is gone.”",0,"No craving effect at any point."],
["“It helps your liver clear alcohol faster.”",0,"Opposite: it blocks a clearance step."]]}],
check:[
{fmt:'mc',fx:"Small sip still causes reaction because the enzyme block does not depend on amount",stem:"<p>Ms. Duarte, 42, on disulfiram, says, “I only had a sip of champagne at a wedding and got so sick. Why?”</p><p>Which explanation is accurate?</p>",
o:[["“The enzyme that clears acetaldehyde is blocked, so a sip builds it up.”",1,"Correct: aldehyde dehydrogenase inhibition (S12)."],
["“Champagne contains a chemical that disulfiram reacts with.”",0,"Incorrect: the trigger is alcohol itself."],
["“Disulfiram makes you allergic to alcohol.”",0,"Incorrect: it is a metabolic block, not an allergy."],
["“Disulfiram speeds alcohol into your bloodstream.”",0,"Incorrect: absorption is unchanged."]],
st:"MOA: ALDH blocked → acetaldehyde accumulates.",src:"Ch 58 S12"},
{fmt:'mc',fx:"Lab finding that reflects disulfiram MOA after alcohol: acetaldehyde high, ethanol not lowered",stem:"<p>A nurse reviews a teaching handout about disulfiram for Mr. Novak, 57.</p><p>Which statement about what happens in the blood after he drinks is correct?</p>",
o:[["Acetaldehyde rises to 5 to 10 times normal",1,"Correct: acetaldehyde accumulates (S12)."],
["Blood alcohol is cleared twice as fast",0,"Incorrect: the drug does not speed alcohol clearance."],
["Acetaldehyde is broken down before it can act",0,"Incorrect: that breakdown is the step blocked."],
["Alcohol is changed directly into water",0,"Incorrect: no such pathway."]],
st:"Trace the pathway: alcohol → acetaldehyde → (blocked).",src:"Ch 58 S12"}]},

/* ---------- b24 #24 Meds for opiate withdrawal / dependence ---------- */
{id:'sim-b24',tp:'b24',title:'Opioid use disorder: match the medicine',region:'meds',
intro:"An outpatient addiction clinic is planning care for several clients with opioid use disorder. Match each plan to the right drug (Ch 58 S13–14).",
steps:[
{kind:'sort',prompt:"Sort each feature by drug.",buckets:['Methadone','Buprenorphine','Naltrexone'],items:[
["Full agonist given as one observed daily dose at a clinic",0,"Methadone (S13)."],
["Critics say it substitutes one opioid for another",0,"A listed criticism of methadone (S13)."],
["Agonist/antagonist placed under the tongue",1,"Buprenorphine is sublingual; do not swallow (S14)."],
["Fatal when combined with other CNS depressants",1,"Listed buprenorphine warning (S14)."],
["Pure antagonist that also lowers alcohol cravings",2,"Naltrexone (S13–14)."],
["Boxed warning for liver cell injury: check LFTs",2,"Naltrexone (S13–14)."]]},
{kind:'pick',prompt:"Mr. Whitfield, 31, lives 2 hours from the nearest clinic and works days. Which plan fits him best?",scene:"<p>He wants an opioid-based maintenance drug he can take at home.</p>",options:[
["Sublingual buprenorphine prescribed for home use",1,"Buprenorphine can be prescribed for home use <b class=std>Std</b>; methadone requires a daily clinic dose (S13–14)."],
["Methadone taken home as a monthly supply",0,"Methadone maintenance is a single daily dose at a clinic (S13)."],
["Naloxone daily as maintenance",0,"Naloxone is an overdose antidote, not maintenance."],
["Disulfiram daily",0,"Disulfiram is for alcohol use disorder."]]},
{kind:'pick',prompt:"Ms. Pham, 27, wants naltrexone. Her last heroin use was this morning. Best action?",scene:"<p>She is anxious to start today.</p>",options:[
["Report the recent use; naltrexone now would cause withdrawal",1,"A pure antagonist displaces opioids and precipitates withdrawal; it starts after an opioid-free period <b class=std>Std</b>."],
["Give it now; it eases withdrawal",0,"It does not ease withdrawal; it can trigger it."],
["Give it with a methadone dose",0,"An antagonist would block methadone."],
["Give it and check LFTs in a month",0,"Timing is the immediate problem; LFTs are a baseline check (S13–14)."]]}],
check:[
{fmt:'mc',fx:"Naltrexone chosen for a client with both alcohol and opioid use disorder",stem:"<p>Mr. Castellanos, 40, has opioid use disorder and drinks heavily. He has been opioid-free for 2 weeks and has normal liver tests.</p><p>Which drug addresses both problems?</p>",
o:[["Naltrexone",1,"Correct: pure opioid antagonist that also reduces alcohol cravings (S13–14)."],
["Methadone",0,"Incorrect: treats opioid use disorder only."],
["Disulfiram",0,"Incorrect: alcohol aversion only."],
["Clonidine",0,"Incorrect: eases autonomic withdrawal symptoms only (Std)."]],
st:"Naltrexone = opioid + alcohol cravings.",src:"Ch 58 S13–14"},
{fmt:'mc',fx:"Clonidine eases autonomic opioid-withdrawal symptoms but not cravings",stem:"<p>Ms. Greer, 35, is withdrawing from opioids. Clonidine is ordered. She asks what it will help.</p><p>Which response is accurate?</p>",
o:[["“Sweating, runny nose and a racing heart.”",1,"Correct: clonidine treats autonomic withdrawal symptoms (master guide Ch 58 S13–14, Std)."],
["“It blocks the high if you use again.”",0,"Incorrect: that is naltrexone or methadone."],
["“It replaces the opioid so you never crave it.”",0,"Incorrect: clonidine is not an opioid."],
["“It reverses an overdose.”",0,"Incorrect: that is naloxone."]],
st:"Clonidine = symptom relief, not replacement.",src:"Ch 58 S13–14; Std"}]},

/* ---------- b25 #25 Methadone: cardiac risks ---------- */
{id:'sim-b25',tp:'b25',title:'Methadone: guard the QT interval',region:'meds',
intro:"Mr. Hollis, 46, takes methadone 90 mg daily from a clinic. He is admitted with pneumonia and vomiting (Ch 58 S13).",
steps:[
{kind:'sort',prompt:"Which admission factors add to his QT risk?",buckets:['Adds QT risk','Does not add QT risk'],items:[
["Potassium 3.0 mEq/L (3.5 to 5.0 mEq/L) from vomiting",0,"Low K adds to QT prolongation <b class=std>Std</b>."],
["Magnesium 1.4 mg/dL (1.7 to 2.2 mg/dL)",0,"Low Mg adds to QT risk <b class=std>Std</b>."],
["New order: azithromycin IV",0,"Another QT-prolonging drug <b class=std>Std</b>; avoid stacking QT drugs (S13)."],
["New order: ondansetron IV for nausea",0,"Ondansetron prolongs QT <b class=std>Std</b>."],
["Acetaminophen for fever",1,"No QT effect."],
["Normal saline at 100 mL/hr",1,"No QT effect."]]},
{kind:'vitals',prompt:"He becomes dizzy on the way to the bathroom. Telemetry shows this. Priority?",mon:{who:'Mr. Hollis, 46',dx:'Methadone maintenance; QTc 540 ms',hr:48,bp:'92/58',spo2:95,rr:18,t:'37.8 °C (100.0 °F)',alarm:['hr','bp']},options:[
["Return him to bed, get a 12-lead ECG, notify the provider",1,"Prolonged QT with dizziness can precede torsades and sudden death (S13); act now."],
["Give the next methadone dose to prevent withdrawal",0,"Giving more methadone before evaluation adds QT risk."],
["Encourage oral fluids and reassess in 4 hours",0,"Too slow for a dangerous rhythm risk."],
["Document orthostatic dizziness as expected",0,"Dizziness with QTc 540 ms is not expected."]]},
{kind:'pick',prompt:"Which prescription should the nurse clarify first?",scene:"<p>Orders list after the event.</p>",options:[
["Ondansetron 4 mg IV every 6 hours PRN",1,"A second QT-prolonging drug with methadone; ask for a non-QT antiemetic <b class=std>Std</b> (S13)."],
["Potassium chloride 20 mEq IV",0,"Replacing K lowers QT risk."],
["Magnesium sulfate 2 g IV",0,"Replacing Mg lowers QT risk."],
["Continuous telemetry",0,"Appropriate monitoring."]]}],
check:[
{fmt:'mc',fx:"Fainting at the methadone clinic: first action is rhythm check/ECG",stem:"<p>Ms. Orr, 52, faints briefly in the methadone clinic waiting room and wakes in seconds.</p><p>Which action should the nurse take first?</p>",
o:[["Check her pulse and rhythm, and get an ECG",1,"Correct: syncope on methadone suggests a QT-related dysrhythmia (S13)."],
["Give her daily dose so she can go home",0,"Incorrect: a cardiac cause must be ruled out first."],
["Offer juice for low blood sugar",0,"Incorrect: the cardiac risk comes first."],
["Ask her to sit and wait to be seen",0,"Incorrect: delays evaluation of a possible dysrhythmia."]],
st:"Methadone + syncope = think QT/torsades.",src:"Ch 58 S13"},
{fmt:'mc',fx:"Methadone counseling: tell other prescribers because of QT drug interactions",stem:"<p>Mr. Achebe, 38, takes methadone and has a dental infection.</p><p>Which statement shows he understands his cardiac risk?</p>",
o:[["“I'll tell my dentist I take methadone before any new prescription.”",1,"Correct: other QT-prolonging drugs add to methadone's risk (S13; antibiotic QT effect Std)."],
["“I can skip methadone while I take an antibiotic.”",0,"Incorrect: stopping risks withdrawal; the issue is interaction."],
["“Heart rhythm problems happen only at the start.”",0,"Incorrect: the risk persists and rises with dose."],
["“A fast heartbeat is normal on methadone.”",0,"Incorrect: palpitations should be reported."]],
st:"Methadone: avoid other QT drugs.",src:"Ch 58 S13; Std"}]},
/*BATCH2*/
];
S51.forEach(m=>m.check.forEach((q,i)=>{q.id=m.id+'-c'+(i+1);q.tp=m.tp}));
SIM.push(...S51);
}
