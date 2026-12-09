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
["The naloxone dose was too old to work at all",0,"Incorrect: partial opioid response occurred; the remaining depression has another cause."],
["He has slipped into opioid withdrawal from the reversal",0,"Incorrect: withdrawal causes agitation and a fast RR, not drowsiness."],
["Naloxone has a sedating effect of its own at this dose",0,"Incorrect: naloxone does not sedate."]],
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
{fmt:'mc',fx:"Tramadol (opioid) on the home list with chlordiazepoxide: question it",stem:"<p>Ms. Kowalczyk, 55, finished alcohol detox last week and continues a chlordiazepoxide taper. Her family provider sends four new orders after she strains her back lifting boxes.</p><p>Which order needs clarification before the nurse gives it?</p>",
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
["It changes how alcohol tastes so he drinks less",0,"Incorrect: no such effect."],
["It makes any alcohol he drinks cause vomiting",0,"Incorrect: that is disulfiram (Ch 58 S12)."],
["It repairs nerve damage caused by heavy drinking",0,"Incorrect: thiamine and nutrition address that (Std)."]],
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
["Disulfiram raises LDL cholesterol and clogs arteries",0,"Incorrect: not a listed effect."],
["Disulfiram blocks the effect of her nitroglycerin",0,"Incorrect: not on the slide."],
["It slows her heart rate after every single dose",0,"Incorrect: effects come from the alcohol reaction."]],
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
{fmt:'mc',fx:"Fainting at the methadone clinic: first action is rhythm check/ECG",stem:"<p>While waiting for her observed dose, Ms. Orr, 52, slumps in her chair for a few seconds, then wakes and says her heart was “fluttering.” She has been on methadone 3 years.</p><p>What is the nurse's first step?</p>",
o:[["Check her pulse and rhythm, and get an ECG",1,"Correct: syncope on methadone suggests a QT-related dysrhythmia (S13)."],
["Give her daily dose so she can go home",0,"Incorrect: a cardiac cause must be ruled out first."],
["Offer juice for low blood sugar",0,"Incorrect: the cardiac risk comes first."],
["Ask her to sit and wait to be seen",0,"Incorrect: delays evaluation of a possible dysrhythmia."]],
st:"Methadone + syncope = think QT/torsades.",src:"Ch 58 S13"},
{fmt:'mc',fx:"Methadone counseling: tell other prescribers because of QT drug interactions",stem:"<p>Mr. Achebe, 38, takes methadone and has a dental infection.</p><p>Which statement shows he understands his cardiac risk?</p>",
o:[["“My dentist needs to know I take methadone before prescribing.”",1,"Correct: other QT-prolonging drugs add to methadone's risk (S13; antibiotic QT effect Std)."],
["“I can skip my methadone while I take the antibiotic.”",0,"Incorrect: stopping risks withdrawal; the issue is interaction."],
["“Heart rhythm problems only happen in the first week.”",0,"Incorrect: the risk persists and rises with dose."],
["“A fast or pounding heartbeat is normal on methadone.”",0,"Incorrect: palpitations should be reported."]],
st:"Methadone: avoid other QT drugs.",src:"Ch 58 S13; Std"}]},
/* ---------- b26 #26 Dextroamphetamine: monitoring, teaching, side effects ---------- */
{id:'sim-b26',tp:'b26',title:'Dextroamphetamine for narcolepsy',region:'brain',
intro:"Ms. Brandt, 34, a delivery driver with narcolepsy, started dextroamphetamine 3 weeks ago. She comes to the clinic for her first follow-up (Ch 57 S8–9).",
steps:[
{kind:'sort',prompt:"Sort what she reports.",buckets:['Expected: teach and keep monitoring','Report to the provider today'],items:[
["Less hungry at lunch",0,"Appetite suppression is an expected effect (S8)."],
["Feels more alert on afternoon shifts",0,"Increased alertness is the therapeutic effect for narcolepsy (S8)."],
["Mild jitteriness after coffee",0,"Anxiety is a listed side effect; limit caffeine <b class=std>Std</b>."],
["Heart “skipping beats” while driving",1,"Dysrhythmia is the adverse effect the slide question names (S9); black box: sudden CV death (S8)."],
["Pressure-like chest pain climbing stairs",1,"Possible cardiac event; CV disorders are a contraindication (S8)."],
["Home BP readings of 168/102 mm Hg",1,"HTN is a listed adverse effect needing provider review (S8)."]]},
{kind:'vitals',prompt:"Her clinic vitals. Which finding needs action before her refill?",mon:{who:'Ms. Brandt, 34',dx:'Narcolepsy on dextroamphetamine',hr:124,bp:'164/100',spo2:99,rr:18,t:'36.8 °C (98.2 °F)',alarm:['hr','bp']},options:[
["HR 124/min and BP 164/100 mm Hg: hold the refill and notify the provider",1,"Tachycardia and HTN are listed adverse effects; ECG and BP guide therapy (S8)."],
["SpO₂ 99%: recheck on room air",0,"Normal; not related to the drug."],
["Temp 36.8 °C (98.2 °F): stimulant fever",0,"Normal temperature."],
["RR 18/min: early respiratory depression",0,"Normal RR; stimulants do not depress breathing (S9)."]]},
{kind:'pick',prompt:"Which teaching fits her drug and job?",scene:"<p>Her provider adjusts the dose.</p>",options:[
["Take it early in the day and report palpitations or chest pain",1,"Morning dosing limits insomnia <b class=std>Std</b>; cardiac symptoms are the key red flag (S8–9)."],
["Take an extra dose on long nights to stay awake",0,"Misuse potential is a black box; never self-adjust (S8)."],
["Expect sedation for the first month",0,"Stimulants increase alertness; sedation is not expected (S9)."],
["Stop it on weekends without telling the provider",0,"Changes should go through the provider."]]}],
check:[
{fmt:'mc',fx:"Pre-start screen for dextroamphetamine: history of illicit drug use is a contraindication",stem:"<p>A nurse completes intake for Mr. Lowe, 26, before his first dextroamphetamine prescription for ADHD.</p><p>Which finding should the nurse report before he starts?</p>",
o:[["Past methamphetamine use",1,"Correct: history of illicit drug use is a contraindication (S8)."],
["BP 118/76 mm Hg",0,"Incorrect: normal baseline BP."],
["Takes a daily multivitamin",0,"Incorrect: no interaction."],
["Works night shifts twice a month",0,"Incorrect: affects timing teaching, not safety to start."]],
st:"Screen for CV disease, agitation, pregnancy, illicit drug history.",src:"Ch 57 S8"},
{fmt:'mc',fx:"Dextroamphetamine adverse effect cluster: tachycardia, HTN, anxiety, N/V/D, anorexia",stem:"<p>Ms. Ito, 41, takes dextroamphetamine.</p><p>Which group of findings matches the listed adverse effects?</p>",
o:[["Tachycardia, anxiety and diarrhea",1,"Correct: tachycardia, anxiety and N/V/D are listed (S8)."],
["Bradycardia, sedation and weight gain",0,"Incorrect: opposite of stimulant effects."],
["Respiratory depression and constipation",0,"Incorrect: opioid-type effects (S9 distractor)."],
["Increased appetite and drowsiness",0,"Incorrect: it suppresses appetite and increases alertness."]],
st:"Stimulant = fast, high, anxious, not hungry.",src:"Ch 57 S8–9"}]},

/* ---------- b27 #27 Methylphenidate: what to monitor ---------- */
{id:'sim-b27',tp:'b27',title:'Methylphenidate: school nurse check',region:'brain',
intro:"Kai, 10, takes extended-release methylphenidate for ADHD. The school nurse sees him monthly. Decide what to monitor and what to report (Ch 57 S10).",
steps:[
{kind:'sort',prompt:"Sort today's findings.",buckets:['Routine: document and keep monitoring','Report to the prescriber'],items:[
["Weight 31 kg, same as last month",0,"Stable weight; weight loss is the listed concern (S10)."],
["HR 96/min, BP 104/66 mm Hg",0,"Within child norms <b class=std>Std</b>; keep checking HR/BP (S10)."],
["Better focus reported by his teacher",0,"Therapeutic effect."],
["Patchy hair loss on the crown",1,"Alopecia is a listed adverse effect (S10)."],
["Red, peeling skin over his trunk",1,"Exfoliative dermatitis is a listed adverse effect (S10)."],
["Pale, tired, short of breath at recess",1,"Possible anemia: a listed adverse effect; CBC needed (S10)."]]},
{kind:'pick',prompt:"His mother asks which blood test he will need. Best answer?",scene:"<p>The prescriber ordered routine labs.</p>",options:[
["A complete blood count",1,"Leukopenia and anemia are listed adverse effects (S10); monitor CBC (Std)."],
["A serum drug level",0,"No therapeutic drug level is used for methylphenidate."],
["A thyroid panel only",0,"Hyperthyroidism is a contraindication, not the routine monitor (S10)."],
["A lipid panel",0,"Not linked to the listed adverse effects."]]},
{kind:'pick',prompt:"Which sleep finding should the nurse follow up?",scene:"<p>Mother's sleep log for the last 2 weeks.</p>",options:[
["Falls asleep after midnight most school nights",1,"Insomnia is a listed adverse effect (S10); the timing or dose may need review."],
["Sleeps 9 hours on weekends",0,"Normal for age."],
["Takes a 20-minute nap after school once a week",0,"Not a concern."],
["Wakes once to use the bathroom",0,"Not related to the drug."]]}],
check:[
{fmt:'mc',fx:"Anemia on methylphenidate: Hgb 9.6 with fatigue needs follow-up",stem:"<p>Lena, 12, takes methylphenidate. Her hemoglobin is 9.6 g/dL (11.5 to 15.5 g/dL), and she reports tiredness.</p><p>How should the nurse interpret this?</p>",
o:[["A possible drug adverse effect to report",1,"Correct: anemia is listed for methylphenidate (S10)."],
["An expected result of better focus",0,"Incorrect: low hemoglobin is not a therapeutic effect."],
["Normal for her age",0,"Incorrect: below the reference range."],
["A sign she is not taking the drug",0,"Incorrect: missed doses do not lower hemoglobin."]],
st:"Methylphenidate: CBC for leukopenia/anemia.",src:"Ch 57 S10"},
{fmt:'mc',fx:"Methylphenidate monitoring that includes skin: exfoliative dermatitis",stem:"<p>A nurse reviews the monitoring plan for Mr. Barros, 22, who takes methylphenidate.</p><p>Which skin finding should prompt a report?</p>",
o:[["Widespread red, scaling and peeling skin",1,"Correct: exfoliative dermatitis is a listed adverse effect (S10)."],
["A small healed scar on the knee",0,"Incorrect: unrelated."],
["Mild dry skin on the elbows in winter",0,"Incorrect: common and unrelated."],
["Freckles on the nose",0,"Incorrect: unrelated."]],
st:"Monitor HR/BP, weight, sleep, CBC, skin, hair.",src:"Ch 57 S10"}]},

/* ---------- b28 #28 Methylphenidate: diversion ---------- */
{id:'sim-b28',tp:'b28',title:'Methylphenidate: stop the diversion',region:'meds',
intro:"Jordan, 19, a college freshman, takes methylphenidate for ADHD. Finals week starts Monday. Methylphenidate is Schedule II and a street drug (Ch 57 S10, Ch 58 S4).",
steps:[
{kind:'sort',prompt:"Sort these behaviors.",buckets:['Diversion or misuse','Safe handling'],items:[
["Selling a few tablets to a roommate for exam cramming",0,"Diversion = drug given or sold to others (master guide Ch 58 S4)."],
["Giving one tablet to a friend who “also has ADHD”",0,"Sharing is diversion even without payment."],
["Crushing tablets to snort before a party",0,"Misuse; also unsafe with extended-release forms <b class=std>Std</b>."],
["Keeping the bottle in a locked drawer",1,"Locked storage prevents theft <b class=std>Std</b>."],
["Counting tablets each week",1,"Counts reveal missing doses <b class=std>Std</b>."],
["Taking only the prescribed dose",1,"Correct use."]]},
{kind:'pick',prompt:"His roommate offers $10 a pill. Which response shows Jordan understands diversion?",scene:"<p>Text message in Jordan's group chat.</p>",options:[
["“No. It's a controlled drug prescribed only to me.”",1,"Schedule II stimulant with dependence risk; sharing or selling is diversion (S10)."],
["“Only one, and only during finals.”",0,"Any sharing is diversion."],
["“Only if you have a prescription for something else.”",0,"Another prescription does not make sharing legal or safe."],
["“Sure, it's not addictive.”",0,"Black box: risk of dependence (S10)."]]},
{kind:'pick',prompt:"His ADHD is now managed with a different drug. What should he do with the leftover tablets?",scene:"<p>He has 22 tablets left.</p>",options:[
["Take them to a drug take-back site",1,"Proper disposal removes them from circulation <b class=std>Std</b>."],
["Give them to his younger brother with ADHD",0,"Diversion."],
["Keep them for future exams",0,"Unprescribed use and diversion risk."],
["Sell them back to the roommate",0,"Diversion."]]}],
check:[
{fmt:'mc',fx:"Parent taking child's methylphenidate to stay awake at work = diversion",stem:"<p>The parent of Sam, 9, says, “Sam's pills run out early because I take one on long night shifts.”</p><p>How should the nurse interpret this?</p>",
o:[["Diversion of Sam's controlled drug",1,"Correct: using another person's controlled stimulant is diversion (S10; Ch 58 S4)."],
["Acceptable because the parent is an adult",0,"Incorrect: the drug is prescribed only to Sam."],
["A sign that Sam's dose is set too high",0,"Incorrect: the problem is missing tablets."],
["Expected with extended-release tablets",0,"Incorrect: unrelated."]],
st:"Anyone other than the client using it = diversion.",src:"Ch 57 S10; Ch 58 S4"},
{fmt:'mc',fx:"Methylphenidate abuse potential: Schedule II and dependence black box",stem:"<p>Ms. Ng, 45, asks why her son's methylphenidate pharmacy rules are so strict.</p><p>Which explanation is accurate?</p>",
o:[["“It is Schedule II and can cause dependence.”",1,"Correct: Schedule II, black box for dependence (S10)."],
["“It is strict because it expires quickly.”",0,"Incorrect: not the reason for control."],
["“It is a new drug still being tested.”",0,"Incorrect: not the reason."],
["“The rules apply to all children's medicines.”",0,"Incorrect: controls apply to scheduled drugs."]],
st:"Schedule II = high misuse risk.",src:"Ch 57 S10"}]},

/* ---------- b29 #29 Haloperidol: use ---------- */
{id:'sim-b29',tp:'b29',title:'Haloperidol: who is it for?',region:'brain',
intro:"A behavioral health unit is reviewing new haloperidol orders. Decide which uses fit the drug (Ch 56 S8, S14).",
steps:[
{kind:'sort',prompt:"Sort each client.",buckets:['Fits haloperidol use','Question this use'],items:[
["Mr. Dube, 23, hearing voices that command him to hurt others",0,"Acute psychosis with positive symptoms (S8, S14)."],
["Owen, 14, with Tourette syndrome and frequent vocal tics",0,"Tourette syndrome is a listed use (S8)."],
["Ms. Larkin, 41, with chronic schizophrenia needing maintenance",0,"Chronic schizophrenia is a listed use (S8)."],
["Mrs. Alvarez, 86, with dementia and evening agitation",1,"Not approved for dementia-related psychosis; black box for higher death rate (S8–10)."],
["Mr. Foss, 30, with insomnia only",1,"Haloperidol is not a sleep drug."]]},
{kind:'pick',prompt:"Mr. Dube receives haloperidol IM. Which outcome shows it is working as intended?",scene:"<p>48 hours after admission.</p>",options:[
["He says the voices are quieter and he no longer believes staff are poisoning him",1,"Haloperidol works better on positive symptoms: hallucinations, delusions (S8)."],
["He shows more interest in hobbies and hygiene",0,"Negative symptoms respond less to first-generation drugs (S8)."],
["He sleeps 14 hours a day",0,"Oversedation is not the therapeutic goal."],
["His appetite doubles",0,"Not a therapeutic outcome."]]},
{kind:'order',prompt:"Put his treatment course in order.",items:[
["IM haloperidol in the hospital for acute psychosis","Acute phase (S14)."],
["Symptoms controlled within 48 to 72 hours","Expected timeline (S14)."],
["Switch to oral haloperidol","After control (S14)."],
["Maintenance once daily at bedtime","Maintenance plan (S14)."]]}],
check:[
{fmt:'mc',fx:"Mostly negative symptoms respond less to haloperidol than positive symptoms",stem:"<p>Ms. Larkin, 41, has schizophrenia with flat affect, poor hygiene and little motivation. She has no hallucinations.</p><p>Why might haloperidol help her less?</p>",
o:[["It mainly targets positive symptoms",1,"Correct: first-generation, better for positive symptoms (S8)."],
["It is approved only for Tourette syndrome tics",0,"Incorrect: also acute psychosis and chronic schizophrenia."],
["It cannot be given by mouth after the acute phase",0,"Incorrect: oral after acute control (S14)."],
["It only works in adults older than 65 years",0,"Incorrect: older adults with dementia are a black box group."]],
st:"Haloperidol = positive symptoms.",src:"Ch 56 S8"},
{fmt:'mc',fx:"Haloperidol MOA behind its use: blocks postsynaptic dopamine receptors",stem:"<p>A student asks why haloperidol calms hallucinations in Mr. Ochoa, 28.</p><p>Which explanation is accurate?</p>",
o:[["It blocks dopamine receptors",1,"Correct: positive symptoms are tied to excess dopamine; haloperidol blocks postsynaptic dopamine receptors (S2–8)."],
["It raises brain serotonin levels",0,"Incorrect: SSRI mechanism."],
["It enhances the effect of GABA",0,"Incorrect: benzodiazepine mechanism."],
["It blocks the enzyme aldehyde dehydrogenase",0,"Incorrect: disulfiram mechanism."]],
st:"Too much dopamine → block it.",src:"Ch 56 S2–8"}]},

/* ---------- b30 #30 Haloperidol: side effects ---------- */
{id:'sim-b30',tp:'b30',title:'Haloperidol: spot the movement effects',region:'brain',
intro:"Mr. Kerr, 37, has taken haloperidol for 6 weeks. His sister visits and notices he moves differently. Name each effect (Ch 56 S8–10).",
steps:[
{kind:'sort',prompt:"Match each finding to the effect.",buckets:['Parkinsonism','Akathisia','Dystonia','Tardive dyskinesia'],items:[
["Shuffling gait and a mask-like face",0,"Parkinsonism (S9–10)."],
["Drooling and a pill-rolling tremor",0,"Parkinsonism (S9–10)."],
["Cannot sit still; paces the hall",1,"Akathisia: motor restlessness (S9–10)."],
["Neck twisted to one side with eyes pulled upward",2,"Dystonia: twisting movements of neck, face, eyes (S9–10)."],
["Lip smacking and tongue thrusting",3,"Tardive dyskinesia (S9–10)."]]},
{kind:'pick',prompt:"Which finding is the most urgent?",scene:"<p>Later that week.</p>",options:[
["Temp 40 °C (104 °F), rigid muscles and confusion",1,"Neuroleptic malignant syndrome: fever, rigidity, respiratory failure, AKI (S9–10)."],
["Mild tremor of the right hand",0,"Parkinsonism; report, but not life-threatening."],
["Restless leg movements in bed",0,"Akathisia; report, less urgent."],
["Dry mouth",0,"Common, not urgent."]]},
{kind:'pick',prompt:"His cousin is pregnant and took haloperidol through the third trimester. Her newborn is jittery and stiff. Interpretation?",scene:"<p>Newborn, 1 day old.</p>",options:[
["EPS or withdrawal in the newborn from third-trimester exposure",1,"Listed risk: newborn EPS/withdrawal after 3rd-trimester exposure (S9–10)."],
["Normal newborn reflexes",0,"Persistent stiffness and jitteriness need evaluation."],
["Low blood sugar only",0,"Possible in newborns, but the exposure history points to the drug."],
["An allergic reaction to formula",0,"Unrelated pattern."]]}],
check:[
{fmt:'mc',fx:"Parkinsonism from haloperidol: shuffling gait, mask face, drooling",stem:"<p>Ms. Ruddock, 58, takes haloperidol. Her daughter says she walks with small, shuffling steps and has a blank facial expression.</p><p>Which side effect does this describe?</p>",
o:[["Parkinsonism",1,"Correct: rigidity, tremor, shuffling gait, mask face (S9–10)."],
["Akathisia",0,"Incorrect: restlessness, not slowness."],
["Tardive dyskinesia",0,"Incorrect: lip smacking, tongue movements."],
["Neuroleptic malignant syndrome",0,"Incorrect: fever and severe rigidity with confusion."]],
st:"Slow, stiff, shuffling = parkinsonism.",src:"Ch 56 S9–10"},
{fmt:'mc',fx:"Haloperidol black box: higher death rate in older adults with dementia-related psychosis",stem:"<p>A nurse reviews a haloperidol order for Mr. Pike, 88, who has Alzheimer disease and new paranoid ideas.</p><p>Which concern should the nurse raise?</p>",
o:[["Higher death rate in this group",1,"Correct: black box warning (S8–10)."],
["Risk of acute liver failure within weeks",0,"Incorrect: not on the haloperidol list."],
["Risk of severe hypoglycemia at night",0,"Incorrect: not listed."],
["Risk of patchy hair loss on the scalp",0,"Incorrect: alopecia is a methylphenidate effect."]],
st:"Older adult + dementia + antipsychotic = boxed warning.",src:"Ch 56 S8–10"}]},

/* ---------- b31 #31 Clozapine: side effects ---------- */
{id:'sim-b31',tp:'b31',title:'Clozapine: the hidden dangers',region:'brain',
intro:"Mr. Abernathy, 29, has treatment-resistant schizophrenia and started clozapine 2 months ago. His negative symptoms are improving (Ch 56 S11).",
steps:[
{kind:'sort',prompt:"Sort his chart findings.",buckets:['Benefit of clozapine','Adverse effect to address'],items:[
["Fewer movement side effects than on haloperidol",0,"Second-generation: lower EPS and TD risk (S11)."],
["More interest in friends and self-care",0,"Better for negative symptoms (S11)."],
["No bowel movement for 5 days, abdomen distended",1,"Severe constipation is a listed effect (S11); risk of obstruction <b class=std>Std</b>."],
["Weight up 7 kg (15 lb) in 2 months",1,"Weight gain: black box (S11)."],
["Fasting glucose 168 mg/dL (70 to 99 mg/dL)",1,"Hyperglycemia: black box (S11)."],
["Brief jerking episode witnessed by staff",1,"Seizures: black box (S11)."]]},
{kind:'vitals',prompt:"He reports chest pain and feels short of breath. His monitor shows this. Interpretation?",mon:{who:'Mr. Abernathy, 29',dx:'Schizophrenia on clozapine',hr:128,bp:'102/64',spo2:93,rr:24,t:'38.2 °C (100.8 °F)',alarm:['hr','spo2','t']},options:[
["Possible myocarditis: get an ECG and notify the provider now",1,"Myocarditis, MI and ECG changes are listed clozapine effects (S11)."],
["Anxiety from improving insight",0,"Do not attribute chest pain with tachycardia and fever to anxiety."],
["Expected tachycardia that fades in weeks",0,"Chest pain with fever and low SpO₂ is not expected."],
["Constipation pain referred to the chest",0,"Constipation does not explain these vitals."]]},
{kind:'pick',prompt:"He has a sore throat and fever 2 weeks later. Which lab result should the nurse check first?",scene:"<p>He feels achy and tired.</p>",options:[
["ANC / WBC",1,"Fatal agranulocytosis is a black box; regular ANC monitoring (S11; Std)."],
["Serum lithium level",0,"Not relevant."],
["Lipid panel",0,"Not urgent for fever and sore throat."],
["TSH",0,"Not linked to this presentation."]]}],
check:[
{fmt:'mc',fx:"Clozapine constipation: no BM for days with distension is a priority to report",stem:"<p>Ms. Jovanovic, 33, takes clozapine. She has had no bowel movement for 4 days and now has abdominal distension and vomiting.</p><p>What should the nurse do first?</p>",
o:[["Report it to the provider now",1,"Correct: severe constipation is a listed clozapine effect and can lead to obstruction (S11; Std)."],
["Encourage more fiber and recheck next week",0,"Incorrect: vomiting and distension need prompt evaluation."],
["Give the next clozapine dose with water",0,"Incorrect: ignores a dangerous effect."],
["Expect it to resolve as she adjusts",0,"Incorrect: not a benign effect."]],
st:"Clozapine: constipation can be dangerous.",src:"Ch 56 S11; Std"},
{fmt:'mc',fx:"Clozapine hyperglycemia: thirst, polyuria and weight gain",stem:"<p>Mr. Faulkner, 31, takes clozapine. He reports constant thirst and urinating often, and he has gained weight.</p><p>Which side effect should the nurse suspect?</p>",
o:[["Hyperglycemia",1,"Correct: hyperglycemia and weight gain are black box warnings (S11)."],
["Agranulocytosis",0,"Incorrect: presents with fever and sore throat."],
["Myocarditis",0,"Incorrect: chest pain and tachycardia."],
["Tardive dyskinesia",0,"Incorrect: movement disorder; low risk with clozapine."]],
st:"Thirst + polyuria + weight gain = glucose.",src:"Ch 56 S11"}]},
/* ---------- b32 #32 Fluoxetine: how to take & who needs extra care ---------- */
{id:'sim-b32',tp:'b32',title:'Fluoxetine: dose it right, guard the at-risk',region:'brain',
intro:"A clinic nurse reviews four clients newly prescribed fluoxetine for depression, bulimia or PMDD (Ch 55 S12).",
steps:[
{kind:'sort',prompt:"Sort each client.",buckets:['Do not start: contraindicated','Start with extra care','Routine start'],items:[
["Mr. Cho, 50, took phenelzine until yesterday",0,"Cannot take with MAOIs: serotonin syndrome risk (S12)."],
["Tess, 17, with depression",1,"Black box: increased suicidal ideation in children and young adults (S12)."],
["Ms. Ruiz, 58, with type 1 diabetes on insulin",1,"Hypoglycemia in people with diabetes (S12)."],
["Mr. Lund, 66, on daily aspirin and naproxen",1,"GI bleeding risk (S12)."],
["Ms. Kim, 35, with PMDD and no other conditions",2,"PMDD is a listed use; no extra risk factors (S12)."]]},
{kind:'pick',prompt:"Ms. Kim takes fluoxetine at bedtime and now lies awake for hours. Best advice?",scene:"<p>Week 1 of therapy.</p>",options:[
["Take it in the morning instead",1,"Insomnia is worse with fluoxetine; morning dosing (S12; timing Std)."],
["Add a glass of wine at bedtime",0,"Alcohol is not a sleep fix and adds CNS depression."],
["Stop it for a week, then restart",0,"Stopping risks discontinuation symptoms."],
["Double the dose so it works faster",0,"Effect takes 2–4 weeks regardless of dose."]]},
{kind:'vitals',prompt:"Mr. Cho took fluoxetine anyway, the day after his last phenelzine dose. Interpretation?",mon:{who:'Mr. Cho, 50',dx:'Fluoxetine after MAOI',hr:126,bp:'178/104',spo2:96,rr:24,t:'39.6 °C (103.3 °F)',alarm:['t','hr','bp']},options:[
["Serotonin syndrome: high fever, hypertension and agitation",1,"Serotonin syndrome from an SSRI with an MAOI (S12)."],
["Expected first-week side effects",0,"High fever and HTN are not expected."],
["Neuroleptic malignant syndrome",0,"NMS follows antipsychotics, not SSRI + MAOI."],
["Hypoglycemia",0,"Would cause sweating and confusion, not fever and HTN."]]}],
check:[
{fmt:'mc',fx:"Fluoxetine in a client also on NSAIDs and aspirin: monitor for GI bleeding",stem:"<p>Mr. Lund, 66, starts fluoxetine. He takes daily aspirin and naproxen for arthritis.</p><p>Which finding should the nurse teach him to report?</p>",
o:[["Black, tarry stools",1,"Correct: GI bleeding risk with SSRIs, raised further by NSAIDs and aspirin (S12)."],
["Mild nausea the first week",0,"Incorrect: GI upset is a common early effect."],
["Feeling better after 3 weeks",0,"Incorrect: expected onset 2–4 weeks."],
["Mild sweating",0,"Incorrect: not the priority."]],
st:"SSRI + NSAID → watch for bleeding.",src:"Ch 55 S12"},
{fmt:'mc',fx:"Fluoxetine for bulimia: listed use; expect 2–4 weeks",stem:"<p>Ms. Vance, 20, starts fluoxetine for bulimia nervosa. After 5 days she says, “It isn't doing anything.”</p><p>Which response is best?</p>",
o:[["“It takes 2 to 4 weeks; keep taking it.”",1,"Correct: SSRIs take 2–4 weeks (S12)."],
["“Fluoxetine isn't used for bulimia.”",0,"Incorrect: bulimia is a listed use (S12)."],
["“Stop it today, since it isn't helping you.”",0,"Incorrect: stopping needs a taper; it is too early to judge."],
["“Take two pills to speed it up.”",0,"Incorrect: dose changes go through the provider."]],
st:"SSRI onset 2–4 weeks.",src:"Ch 55 S12"}]},

/* ---------- b33 #33 Venlafaxine: MOA ---------- */
{id:'sim-b33',tp:'b33',title:'Venlafaxine: inside the synapse',region:'brain',
intro:"Ms. Delacroix, 44, starts venlafaxine for depression and anxiety. Build the mechanism step by step (Ch 55 S13).",
steps:[
{kind:'order',prompt:"Put the synapse events in order.",items:[
["The nerve releases serotonin and norepinephrine into the synapse","Normal release."],
["Normally, both are taken back up into the nerve ending","Reuptake ends their action."],
["Venlafaxine blocks reuptake of both","SNRI mechanism (S13)."],
["Serotonin and norepinephrine stay in the synapse longer","Higher levels in the brain (S13)."],
["Mood and anxiety improve over weeks","Therapeutic effect (S13)."]]},
{kind:'sort',prompt:"Which statements match venlafaxine's mechanism?",buckets:['Venlafaxine','A different antidepressant'],items:[
["Prevents reuptake of serotonin and norepinephrine",0,"SNRI (S13)."],
["Raised norepinephrine can raise BP and HR",0,"HTN and tachycardia are listed effects that follow its NE action (S13)."],
["Blocks reuptake of serotonin only",1,"SSRI, such as fluoxetine (S12)."],
["Irreversibly binds MAO",1,"Phenelzine, an MAOI (S14)."],
["Inhibits dopamine, norepinephrine and serotonin; used for smoking cessation",1,"Bupropion (S15)."]]},
{kind:'pick',prompt:"She asks, “Does this replace chemicals I'm missing?” Best answer?",scene:"<p>First clinic visit.</p>",options:[
["“It keeps serotonin and norepinephrine you already make active longer.”",1,"Reuptake inhibition, not replacement (S13)."],
["“Yes, it contains serotonin.”",0,"It contains no neurotransmitter."],
["“It makes your nerves release extra chemicals.”",0,"That is closer to amphetamine action (Ch 57 S8)."],
["“It blocks the enzyme that breaks them down.”",0,"That is MAOI action (S14)."]]}],
check:[
{fmt:'mc',fx:"Why venlafaxine needs BP checks: its norepinephrine effect",stem:"<p>Mr. Haddad, 55, takes venlafaxine. His BP rose from 124/78 to 148/94 mm Hg.</p><p>Which part of the drug's mechanism explains this?</p>",
o:[["Blocked reuptake of norepinephrine",1,"Correct: more NE in circulation raises BP and HR (S13)."],
["Blocked reuptake of serotonin only",0,"Incorrect: serotonin alone does not explain the BP rise; that is the SSRI mechanism."],
["Inhibition of MAO",0,"Incorrect: phenelzine (S14)."],
["Blocked dopamine receptors",0,"Incorrect: haloperidol."]],
st:"SNRI: the N (norepinephrine) raises BP.",src:"Ch 55 S13"},
{fmt:'mc',fx:"Venlafaxine vs fluoxetine: the added transmitter is norepinephrine",stem:"<p>A student compares venlafaxine with fluoxetine for Ms. Arnaud, 39.</p><p>Which statement is accurate?</p>",
o:[["Venlafaxine also blocks norepinephrine reuptake",1,"Correct: SNRI vs SSRI (S12–13)."],
["Venlafaxine works only on dopamine",0,"Incorrect."],
["Fluoxetine blocks more transmitters than venlafaxine",0,"Incorrect: the reverse."],
["Both are MAO inhibitors",0,"Incorrect: phenelzine is the MAOI (S14)."]],
st:"SSRI = S; SNRI = S + N.",src:"Ch 55 S12–13"}]},

/* ---------- b34 #34 Phenelzine: diet ---------- */
{id:'sim-b34',tp:'b34',title:'Phenelzine: plan the party plate',region:'brain',
intro:"Mr. Galloway, 60, takes phenelzine. He is going to a neighborhood cookout and asks what he can eat (Ch 55 S14).",
steps:[
{kind:'sort',prompt:"Sort the cookout foods.",buckets:['Avoid: tyramine','OK to eat'],items:[
["Hot dog with sauerkraut",0,"Sauerkraut is fermented: high tyramine (S14; master guide)."],
["Draft (tap) beer",0,"Tap beer is high in tyramine (master guide; Std)."],
["Smoked salmon dip",0,"Smoked/cured meats and fish are high tyramine (master guide; Std)."],
["Grilled fresh chicken breast",1,"Fresh meat is low tyramine <b class=std>Std</b>."],
["Corn on the cob",1,"Fresh vegetable: low tyramine <b class=std>Std</b>."],
["Fresh fruit salad",1,"Fresh fruit (not overripe) is safe <b class=std>Std</b>."]]},
{kind:'pick',prompt:"Which condiment should he skip?",scene:"<p>The condiment table.</p>",options:[
["Soy sauce marinade",1,"Soy sauce is a tyramine food (master guide; Std)."],
["Ketchup",0,"Not a high-tyramine food."],
["Fresh salsa",0,"Fresh vegetables."],
["Mustard",0,"Not high tyramine."]]},
{kind:'vitals',prompt:"He ate a pepperoni pizza at the cookout. He now has a pounding headache. His readings:",mon:{who:'Mr. Galloway, 60',dx:'Phenelzine; tyramine meal',hr:112,bp:'212/118',spo2:97,rr:20,t:'37.2 °C (99.0 °F)',alarm:['bp','hr']},options:[
["Hypertensive crisis from tyramine: emergency care now",1,"MAOI + tyramine foods → hypertensive crisis (S14)."],
["Orthostatic hypotension",0,"BP is very high, not low."],
["Expected headache from the heat",0,"BP 212/118 mm Hg is an emergency."],
["Serotonin syndrome from pizza",0,"Food tyramine causes hypertensive crisis."]]}],
check:[
{fmt:'mc',fx:"Phenelzine snack choice: fresh cottage cheese and apple (safe) vs aged/fermented",stem:"<p>Ms. Ellery, 52, packs a lunch box for her shift at the library. She started phenelzine last month and attended a nutrition class.</p><p>Which packed item tells the nurse the teaching worked?</p>",
o:[["Fresh apple slices with cottage cheese",1,"Correct: fresh fruit and fresh (unaged) cheese are low tyramine (Std)."],
["Aged cheddar with crackers",0,"Incorrect: aged cheese is high tyramine (master guide)."],
["Kimchi with rice",0,"Incorrect: fermented food (master guide)."],
["Salami slices",0,"Incorrect: cured meat (master guide)."]],
st:"Fresh = safe; aged, cured, fermented = avoid.",src:"Ch 55 S14; Std"},
{fmt:'mc',fx:"Phenelzine diet: red wine is a tyramine drink",stem:"<p>Mr. Quist, 67, takes phenelzine and plans an anniversary dinner.</p><p>Which drink should the nurse tell him to avoid?</p>",
o:[["Red wine",1,"Correct: red wine is a tyramine beverage (master guide; Std)."],
["Sparkling water with lime",0,"Incorrect: no tyramine."],
["Fresh orange juice",0,"Incorrect: fresh fruit juice is low tyramine."],
["Decaf tea",0,"Incorrect: not a tyramine source."]],
st:"Wine and tap beer: tyramine.",src:"Ch 55 S14; Std"}]},

/* ---------- b35 #35 Bupropion: adverse effects ---------- */
{id:'sim-b35',tp:'b35',title:'Bupropion: catch the red flags',region:'brain',
intro:"Ms. Haverford, 48, starts bupropion for seasonal affective disorder. Her primary care provider also prescribed it for smoking cessation under a different brand name (Ch 55 S15).",
steps:[
{kind:'pick',prompt:"Her pharmacy profile lists bupropion XL (for SAD) and bupropion SR (for smoking). What is the concern?",scene:"<p>Medication reconciliation.</p>",options:[
["Duplicate bupropion raises the seizure risk",1,"Seizures are the major adverse effect and rise with dose (S15; duplicate brands Std)."],
["The two will cancel each other out",0,"They are the same drug, so effects add."],
["No concern; two indications need two drugs",0,"One drug treats both; doubling is unsafe."],
["Only a cost concern",0,"Seizure risk is the safety issue."]]},
{kind:'sort',prompt:"Sort her possible effects in week 1.",buckets:['Expected early effect: report, may need a sedative','Emergency: stop and get help'],items:[
["Restlessness",0,"Listed; a sedative may be added at first (S15)."],
["Feeling anxious and keyed up",0,"Listed: anxiety, excitement (S15)."],
["Agitation in the evenings",0,"Listed (S15)."],
["A seizure at home",1,"Seizures are the serious adverse effect (S15)."],
["New hostility and suicidal thoughts while quitting smoking",1,"Black box: neuropsychiatric reactions when used for smoking (S15)."]]},
{kind:'pick',prompt:"She misses a morning dose. Which plan is safest?",scene:"<p>She remembers at 1800.</p>",options:[
["Skip it and take the next dose at the usual time",1,"Extra or doubled doses raise seizure risk <b class=std>Std</b> (S15)."],
["Take two tablets tomorrow morning",0,"Doubling raises seizure risk."],
["Take it now and the next on schedule",0,"Doses too close together raise blood levels."],
["Stop the drug for the week",0,"Unnecessary; report missed doses only."]]}],
check:[
{fmt:'mc',fx:"Bupropion for smoking: family-reported mood/behavior change = boxed neuropsychiatric reaction",stem:"<p>The spouse of Mr. Ingram, 54, calls. Since he started bupropion to quit smoking, he has become hostile and talks about not wanting to live.</p><p>What should the nurse advise?</p>",
o:[["Stop the drug and get him evaluated today",1,"Correct: black box for neuropsychiatric reactions with smoking use (S15)."],
["These are expected nicotine withdrawal symptoms",0,"Incorrect: suicidal talk is never expected."],
["Increase the dose to control cravings",0,"Incorrect: unsafe."],
["Wait 2 weeks for the drug to take effect",0,"Incorrect: delays an urgent safety concern."]],
st:"Smoking + bupropion + mood change = boxed warning.",src:"Ch 55 S15"},
{fmt:'mc',fx:"Bupropion adverse effect group: seizures and CNS stimulation (not sedation)",stem:"<p>A nurse teaches Ms. Moreau, 37, about bupropion.</p><p>Which adverse effects should the nurse include?</p>",
o:[["Seizures, agitation and restlessness",1,"Correct: listed adverse effects (S15)."],
["Sedation and weight gain",0,"Incorrect: mirtazapine effects (S15)."],
["Orthostatic hypotension and tyramine crisis",0,"Incorrect: MAOI effects (S14)."],
["Agranulocytosis and dry mouth",0,"Incorrect: mirtazapine (S15)."]],
st:"Bupropion = activating, seizure risk.",src:"Ch 55 S15"}]},

/* ---------- b36 #36 Acute EtOH use & benzodiazepines ---------- */
{id:'sim-b36',tp:'b36',title:'Alcohol on board: hold the benzo',region:'brain',
intro:"Two clients arrive in the ED on Friday night. Both have diazepam orders. Decide who may receive it (Ch 54 S14–16; Ch 58 S11).",
steps:[
{kind:'sort',prompt:"Sort the two clients' findings.",buckets:['Acute intoxication: no benzo','Withdrawal: benzo appropriate'],items:[
["Mr. Vogel: blood alcohol 0.22%, slurred speech, smells of alcohol",0,"Benzodiazepines are contraindicated in acute alcohol use (Ch 54 S16)."],
["Mr. Vogel: sleepy, RR 12/min",0,"Additive CNS and respiratory depression with alcohol (S14, S16)."],
["Ms. Ostrander: last drink 30 hours ago, blood alcohol 0.00%",1,"Withdrawal, not intoxication: a benzo prevents DTs (S15)."],
["Ms. Ostrander: tremor, sweating and anxiety",1,"Withdrawal signs treated with a benzo (S15)."]]},
{kind:'vitals',prompt:"Mr. Vogel received diazepam by mistake. His monitor 30 minutes later:",mon:{who:'Mr. Vogel, 42',dx:'Alcohol intoxication + diazepam',hr:58,bp:'94/56',spo2:85,rr:7,t:'36.4 °C (97.5 °F)',alarm:['rr','spo2']},options:[
["Open the airway, support breathing and call for help; flumazenil may be ordered",1,"Combined depression; flumazenil reverses the benzodiazepine (Ch 54 S16)."],
["Give naloxone first",0,"Naloxone reverses opioids, not benzodiazepines or alcohol."],
["Let him sleep it off and recheck in 2 hours",0,"RR 7 and SpO₂ 85% need action now."],
["Give coffee to keep him awake",0,"Not an intervention for respiratory depression."]]},
{kind:'pick',prompt:"Mr. Vogel is scheduled for surgery tomorrow with preoperative midazolam <b class=std>Std</b>. He arrives at preop with alcohol on his breath. Best action?",scene:"<p>Preop holding area.</p>",options:[
["Hold the benzodiazepine and notify the surgical team",1,"Preop sedation is a benzo use (S15), but acute alcohol is a contraindication (S16)."],
["Give half the dose",0,"Any dose adds to alcohol's depression."],
["Give it with an opioid to balance the effect",0,"Opioid + benzo is a black box combination (S14)."],
["Give it because surgery requires sedation",0,"Safety overrides the schedule."]]}],
check:[
{fmt:'mc',fx:"Prescription to question: PRN lorazepam for agitation in a client with blood alcohol 0.19%",stem:"<p>Ms. Hartigan, 31, is agitated in the ED. Blood alcohol is 0.19%.</p><p>Which prescription should the nurse question?</p>",
o:[["Lorazepam 2 mg IM now for agitation",1,"Correct: benzodiazepines are contraindicated with acute alcohol intoxication (Ch 54 S16; lorazepam class Std)."],
["Normal saline 1 L IV",0,"Incorrect: supportive."],
["Thiamine 100 mg IV",0,"Incorrect: routine (Std)."],
["Pulse oximetry",0,"Incorrect: appropriate monitoring."]],
st:"Intoxicated = no benzo.",src:"Ch 54 S16"},
{fmt:'mc',fx:"Benzo overdose rarely fatal alone but dangerous with alcohol",stem:"<p>Mr. Sorensen, 47, took 10 of his diazepam tablets with a pint of vodka.</p><p>Why is this more dangerous than diazepam alone?</p>",
o:[["Alcohol adds to the CNS and breathing depression",1,"Correct: diazepam is rarely fatal unless combined with alcohol or opioids (Ch 54 S14)."],
["Alcohol makes diazepam toxic to the liver",0,"Incorrect: not the main danger."],
["Alcohol stops diazepam from working",0,"Incorrect: effects add."],
["Vodka causes a disulfiram-like reaction",0,"Incorrect: only with disulfiram."]],
st:"Benzo + alcohol = additive depression.",src:"Ch 54 S14, S16"}]},

/* ---------- b37 #37 Zolpidem: risk with extended use ---------- */
{id:'sim-b37',tp:'b37',title:'Zolpidem: when short term becomes long term',region:'brain',
intro:"Mrs. Whitcomb, 63, has taken zolpidem nightly for 4 months after her husband's death. She visits the clinic (Ch 54 S18–21).",
steps:[
{kind:'sort',prompt:"Sort her concerns.",buckets:['Linked to extended zolpidem use','Not related'],items:[
["Needs the pill every night to fall asleep at all",0,"Dependence: approved for short-term use only (S20)."],
["Shaky and anxious when she skipped it for 2 nights",0,"Withdrawal if stopped abruptly after a week or more (S20)."],
["Cannot remember phone calls she made at night",0,"Anterograde amnesia (S20)."],
["Feels hopeless since her loss",0,"Screen for depression: higher risk of intentional overdose (S20)."],
["Seasonal allergies",1,"Unrelated."]]},
{kind:'pick',prompt:"She wants a sleep aid she can safely take long term. Which option fits?",scene:"<p>The provider asks the nurse for input.</p>",options:[
["Eszopiclone or ramelteon, which can be used long term",1,"Eszopiclone is approved long term; ramelteon can be used long term and is not controlled (S18–19)."],
["Zaleplon",0,"7–10 days only (S19)."],
["More zolpidem at a higher dose",0,"Raises dependence risk; short-term only (S20)."],
["Chlordiazepoxide",0,"Not a sleep aid; benzodiazepine with dependence risk."]]},
{kind:'order',prompt:"Put the plan for stopping zolpidem in order.",items:[
["Screen for depression and suicide risk","Overdose risk (S20)."],
["Taper the dose gradually as prescribed","Avoid withdrawal after more than a week of use (S20)."],
["Expect rebound insomnia for 1 to 2 nights","Listed effect after stopping (S20)."],
["Follow up on sleep and mood","Reassess."]]}],
check:[
{fmt:'mc',fx:"Withdrawal after ≥1 week of zolpidem stopped abruptly: tremor, anxiety",stem:"<p>Mr. Lacey, 45, took zolpidem nightly for 3 weeks, then stopped suddenly. He now reports tremor and anxiety.</p><p>How should the nurse interpret this?</p>",
o:[["Withdrawal after stopping it abruptly",1,"Correct: withdrawal occurs when stopped abruptly after a week or more (S20)."],
["An allergic reaction",0,"Incorrect: no allergy signs."],
["Expected rebound insomnia only",0,"Incorrect: rebound insomnia is sleeplessness, not tremor."],
["Unrelated to the drug",0,"Incorrect: timing fits withdrawal."]],
st:"Zolpidem > 1 week → taper.",src:"Ch 54 S20"},
{fmt:'mc',fx:"Zolpidem extended use: anterograde amnesia for nighttime events",stem:"<p>Ms. Prentice, 58, has taken zolpidem for months. Her daughter says she orders things online at night and has no memory of it in the morning.</p><p>Which effect does this describe?</p>",
o:[["Anterograde amnesia",1,"Correct: a listed adverse effect (S20)."],
["Rebound insomnia",0,"Incorrect: trouble sleeping after stopping."],
["Daytime drowsiness",0,"Incorrect: next-day sleepiness."],
["Narcolepsy",0,"Incorrect: a sleep disorder, not a drug effect."]],
st:"No memory of night events = amnesia.",src:"Ch 54 S20"}]},
];
S51.forEach(m=>m.check.forEach((q,i)=>{q.id=m.id+'-c'+(i+1);q.tp=m.tp}));
SIM.push(...S51);
}
