/* Slot '51' — Psych & Substance: Ch 54–58. Blueprint #19–37, then the rest of the decks.
   S = slide number. Ch 58 slides were not provided: its numbers come from the master study guide.
   Std = standard nursing knowledge (not on slides). */
G.push(
{id:'b19',ch:'51',bp:19,title:'#19 Naloxone: intended effect',region:'brain',slides:'Ch 58: 3, 15',
kc:'Opioid antidote. Intended effect: reverse opioid respiratory depression (the usual cause of opioid death). Short-acting, so monitor and repeat.',
body:`
<h4>Effect <span class=s>Ch 58 S3, 15</span></h4>
<ul><li><b>Antidote for opioids</b>.</li><li>Opioid deaths are mostly from <b>respiratory depression</b>; reversing it is the goal.</li><li>Suspected opioid overdose in the ED → naloxone.</li></ul>
<h4>Nursing <b class=std>Std</b></h4>
<ul><li>Success = <b>respiratory rate and arousal improve</b>.</li><li>Support the airway first or at the same time.</li><li>Wears off before many opioids: <b>sedation can return</b>; repeat every 2–3 min as needed and keep monitoring.</li><li>Sudden withdrawal (agitation, vomiting, sweating, tachycardia, pain returns).</li><li>Does not reverse benzodiazepines (that is <b>flumazenil</b> <span class=s>Ch 54 S16</span>) or alcohol.</li><li>Community kit: call 911 even if the person wakes.</li></ul>
`},

{id:'b20',ch:'51',bp:20,title:'#20 Chlordiazepoxide: what not to take with it',region:'brain',slides:'Ch 58: 11 · Ch 54: 14–16',
kc:'No alcohol, no opioids (boxed warning: respiratory depression), no other CNS depressants.',
body:`
<h4>Do not combine</h4>
<table class=t><tr><th>With</th><th>Why</th></tr>
<tr><td><b>Opioids</b> <span class=s>Ch 54 S14</span></td><td>Boxed warning: respiratory arrest</td></tr>
<tr><td><b>Alcohol</b> <span class=s>Ch 54 S16</span></td><td>Additive CNS depression</td></tr>
<tr><td>Other CNS depressants <span class=s>Ch 54 S16</span></td><td>Sleep drugs, sedating antihistamines, muscle relaxants <b class=std>Std</b></td></tr></table>
<h4>Conditions to avoid <span class=s>Ch 54 S16 · Ch 53 S15</span></h4>
<ul><li>Severe COPD, sleep apnea, severe hepatic disease.</li><li>Acute alcohol intoxication, shock, coma, narrow-angle glaucoma, pregnancy.</li></ul>
<h4>If opioids are needed <span class=s>Ch 54 S16</span></h4><p>Start the analgesic dose low and raise gradually. Overdose reversal: <b>flumazenil</b>.</p>
`},

{id:'b21',ch:'51',bp:21,title:'#21 Chlordiazepoxide for EtOH withdrawal',region:'brain',slides:'Ch 58: 11 · Ch 54: 15',
kc:'Benzodiazepine for acute alcohol WITHDRAWAL: calms tremor and agitation, prevents seizures and delirium tremens. Not for intoxication.',
body:`
<h4>Why <span class=s>Ch 58 S11</span></h4>
<ul><li>Prototype for acute alcohol withdrawal.</li><li>Helps <b>tremors, agitation, delirium tremens</b>.</li><li>Sedative <b>plus anticonvulsant</b> effect.</li><li>Prevents agitation and DTs <span class=s>Ch 54 S15</span>.</li></ul>
<h4>Side effects <span class=s>Ch 58 S11</span></h4><p>Sedation, depression, lethargy, disorientation, delirium.</p>
<h4>Nursing <b class=std>Std</b></h4>
<ul><li>Score withdrawal (CIWA-Ar) and dose to it.</li><li>Check sedation and respiratory rate before each dose.</li><li>Seizure precautions; give <b>thiamine</b> before glucose.</li><li>Taper. Severe liver disease: a shorter-acting benzodiazepine (lorazepam) is preferred.</li></ul>
`},

{id:'b22',ch:'51',bp:22,title:'#22 Disulfiram: side effects & why',region:'brain',slides:'Ch 58: 12',
kc:'With any alcohol: flushing, sweating, N/V, blurred vision, confusion, chest pain, dysrhythmias, collapse, death. Why: acetaldehyde builds up. Avoid hidden alcohol.',
body:`
<h4>Reaction with alcohol <span class=s>S12</span></h4>
<ul><li>Sweating, nausea, vomiting, blurred vision, confusion.</li><li>Seizure, <b>chest pain, dysrhythmias</b>, CV collapse, heart failure, MI, death.</li></ul>
<h4>Why <span class=s>S12</span></h4>
<p>Alcohol cannot be fully broken down → <b>acetaldehyde accumulates 5–10×</b> normal. Starts within 15–30 min of drinking; the drug effect lasts 1–2 weeks (stored in fat).</p>
<h4>Boxed warning <span class=s>S12</span></h4>
<ul><li>Not within <b>12 hours</b> of alcohol.</li><li><b>Never without the client's knowledge and consent</b>.</li><li>Avoid in cardiac disease.</li></ul>
<h4>Hidden alcohol <span class=s>S12</span></h4>
<p>Mouthwash, cold medicines, topical products, perfume, hand sanitizer. Also vinegars, sauces, vanilla extract <b class=std>Std</b>.</p>
<h4>Without alcohol <b class=std>Std</b></h4><p>Drowsiness, headache, metallic taste, rash; hepatotoxicity (check LFTs).</p>
`},

{id:'b23',ch:'51',bp:23,title:'#23 Disulfiram: MOA',region:'brain',slides:'Ch 58: 12',
kc:'Inhibits aldehyde dehydrogenase, so acetaldehyde accumulates when alcohol is taken. It does NOT reduce cravings.',
body:`
<h4>Mechanism <span class=s>S12</span></h4>
<ol><li>Alcohol → acetaldehyde (normal first step).</li><li><b>Disulfiram inhibits aldehyde dehydrogenase</b>.</li><li>Acetaldehyde cannot be cleared → <b>unpleasant, dangerous reaction</b>.</li></ol>
<h4>Not its mechanism</h4>
<ul><li>Does <b>not</b> reduce cravings <span class=s>S12</span> (naltrexone does <span class=s>S13</span>).</li><li>Does not treat withdrawal (chlordiazepoxide does <span class=s>S11</span>).</li></ul>
`},

{id:'b24',ch:'51',bp:24,title:'#24 Meds for opiate withdrawal / dependence',region:'brain',slides:'Ch 58: 13–14',
kc:'Methadone (full agonist, daily at clinic), buprenorphine (agonist/antagonist, sublingual), buprenorphine/naloxone, naltrexone (pure antagonist; liver injury). Clonidine for autonomic symptoms.',
body:`
<table class=t><tr><th>Drug</th><th>Type</th><th>Key points</th></tr>
<tr><td><b>Methadone</b> <span class=s>S13</span></td><td>Full opioid agonist</td><td>↓ cravings, blocks euphoria; one daily dose at a clinic; <b>QT prolongation</b> (#25); critics: trades one drug for another</td></tr>
<tr><td><b>Naltrexone</b> <span class=s>S13</span></td><td>Pure antagonist</td><td>Also ↓ alcohol cravings; boxed: liver cell injury → LFTs</td></tr>
<tr><td><b>Buprenorphine</b> <span class=s>S14</span></td><td>Agonist/antagonist</td><td><b>Sublingual</b>, do not swallow; respiratory depression; fatal with CNS depressants</td></tr>
<tr><td><b>Buprenorphine/naloxone</b> <span class=s>S14</span></td><td>Combination</td><td>Can <b>precipitate withdrawal</b> in someone still using</td></tr>
<tr><td>Clonidine <b class=std>Std</b></td><td>Alpha2 agonist</td><td>Sweating, tachycardia, agitation; check BP</td></tr></table>
<h4>Timing <b class=std>Std</b></h4>
<ul><li>Naltrexone: opioid-free 7–10 days first.</li><li>Buprenorphine: start after withdrawal has begun.</li></ul>
`},

{id:'b25',ch:'51',bp:25,title:'#25 Methadone: cardiac risks',region:'brain',slides:'Ch 58: 13',
kc:'Life-threatening QT prolongation and dangerous rhythm changes. Baseline ECG; report fainting or palpitations.',
body:`
<h4>Cardiac risk <span class=s>S13</span></h4>
<ul><li><b>Life-threatening QT prolongation</b> and dangerous heart rhythm changes.</li></ul>
<h4>Nursing <b class=std>Std</b></h4>
<ul><li>Baseline and follow-up <b>ECG</b>.</li><li>Keep <b>potassium</b> (3.5–5.0 mEq/L) and <b>magnesium</b> (1.3–2.1 mEq/L) normal.</li><li>Avoid other QT drugs: haloperidol, ciprofloxacin, macrolides, some antiemetics and antiarrhythmics.</li><li>Report <b>palpitations, dizziness, fainting</b> (torsades).</li></ul>
<h4>Other warnings <span class=s>S13</span></h4>
<p>Respiratory depression, addiction and overdose, accidental exposure, interactions, newborn withdrawal.</p>
`},

{id:'b26',ch:'51',bp:26,title:'#26 Dextroamphetamine: monitoring, teaching, side effects',region:'brain',slides:'Ch 57: 7–9',
kc:'Get ECG and BP before starting. Watch for tachycardia, dysrhythmias, HTN, anorexia. Schedule II: misuse can cause sudden cardiac death.',
body:`
<h4>Drug <span class=s>S8</span></h4>
<p>Amphetamine prototype (ProCentra), <b>Schedule II</b>: high misuse and dependence potential; sold and misused as a street drug. Acts in the CNS to release norepinephrine; ↑ NE, dopamine, serotonin → ↑ alertness, mood up, appetite down, better physical performance. In ADHD the calming effect is <b>paradoxical</b> (not well understood). Uses: ADHD and narcolepsy.</p>
<h4>Stimulant class <span class=s>S7</span></h4>
<ul><li>Facilitate initiation and transmission of nerve impulses that excite other cells. Amphetamines, amphetamine-related drugs, xanthines.</li><li>ADHD: better academic performance, behavior, relationships. Narcolepsy: better daily activities.</li><li>Misuse, abuse and overdose can occur.</li></ul>
<h4>Side effects <span class=s>S8–9</span></h4>
<ul><li><b>Tachycardia, dysrhythmias, hypertension</b>.</li><li>Anxiety, nausea, vomiting, diarrhea, anorexia.</li></ul>
<h4>Monitoring</h4>
<ul><li><b>ECG and BP before starting</b> <span class=s>S8</span>; then BP, HR.</li><li>Children: <b>height and weight</b>; sleep, appetite <b class=std>Std</b>.</li></ul>
<h4>Contraindications <span class=s>S8</span></h4>
<p>CV disorders (angina, dysrhythmias, hypertension), severe agitation or anxiety, pregnancy, history of illicit drug use.</p>
<h4>Teaching <b class=std>Std</b></h4>
<ul><li>Take in the morning; last dose at least 6 hr before bed.</li><li>Eat breakfast first; offer nutritious snacks.</li><li>Limit caffeine. Lock up and never share. Report chest pain or fainting.</li></ul>
<div class=flag><b>Boxed:</b> high misuse potential; misuse can cause sudden death from CV events <span class=s>S8</span>.</div>
<h4>Slide quiz <span class=s>S9</span></h4><p>Adverse effect of dextroamphetamine = <b>cardiac dysrhythmias</b> (not increased appetite, respiratory depression or sedation).</p>
`},

{id:'b27',ch:'51',bp:27,title:'#27 Methylphenidate: what to monitor',region:'brain',slides:'Ch 57: 10',
kc:'Monitor heart rate, rhythm and BP; weight (and growth in children); sleep; CBC (leukopenia, anemia). Priapism is possible.',
body:`
<h4>Monitor</h4>
<table class=t><tr><th>Check</th><th>For <span class=s>S10</span></th></tr>
<tr><td>HR, BP, rhythm</td><td>Tachycardia, dysrhythmias, hypertension</td></tr>
<tr><td>Weight; height in children <b class=std>Std</b></td><td>Weight loss, appetite suppression</td></tr>
<tr><td>CBC</td><td>Leukopenia, anemia</td></tr>
<tr><td>Sleep and mood</td><td>Insomnia, anxiety, hyperactivity</td></tr>
<tr><td>Skin and hair</td><td>Exfoliative dermatitis, alopecia</td></tr>
<tr><td>Erection over 4 hr</td><td><b>Priapism</b>: emergency <b class=std>Std</b></td></tr></table>
<h4>Drug <span class=s>S10</span></h4>
<ul><li>Prototype amphetamine-related drug: resembles amphetamines, same effects. Schedule II; abuse and dependence risk.</li><li><b>Blocks reuptake of norepinephrine and dopamine</b> → suppresses appetite, ↑ alertness, elevates mood. Efficacy in ADHD is paradoxical, not well understood.</li><li>ADHD, narcolepsy; immediate and extended release.</li><li>Contraindicated: CV conditions, history of drug misuse, hyperthyroidism.</li><li>Boxed: dependence.</li><li>Do not crush extended release <b class=std>Std</b>.</li></ul>
`},

{id:'b28',ch:'51',bp:28,title:'#28 Methylphenidate: diversion',region:'brain',slides:'Ch 57: 10 · Ch 58: 4',
kc:'Schedule II with abuse risk. Diversion = giving or selling it to someone it was not prescribed for. Lock it up, count tablets, never share.',
body:`
<h4>Why it is diverted</h4>
<ul><li><b>Schedule II</b> stimulant with abuse and dependence risk <span class=s>Ch 57 S10</span>.</li><li>Listed among misused stimulants <span class=s>Ch 58 S4</span>.</li></ul>
<h4>Prevent <b class=std>Std</b></h4>
<ul><li>Lock the supply; adult controls doses for children; <b>count tablets</b>.</li><li>Never share, sell or trade (illegal).</li><li>School doses kept and given by the nurse.</li><li>One prescriber, one pharmacy; new prescription for each fill.</li></ul>
<h4>Red flags <b class=std>Std</b></h4>
<p>Early refill requests, "lost" prescriptions, missing tablets, dose escalation, symptoms uncontrolled despite refills, peers asking for pills.</p>
`},

{id:'b29',ch:'51',bp:29,title:'#29 Haloperidol: use',region:'brain',slides:'Ch 56: 5–8, 14',
kc:'First-generation antipsychotic: acute psychosis, chronic schizophrenia, Tourette syndrome. Best on positive symptoms. NOT approved for dementia-related psychosis.',
body:`
<h4>Uses <span class=s>S8</span></h4>
<ul><li><b>Acute psychosis</b></li><li><b>Chronic schizophrenia</b></li><li><b>Tourette syndrome</b></li></ul>
<h4>What it targets <span class=s>S5–8</span></h4>
<ul><li>First-generation (typical) prototypes: <b>chlorpromazine and haloperidol</b> <span class=s>S8</span>.</li><li>Action not fully understood; blocks postsynaptic dopamine receptors in the brain.</li><li>More effective for <b>positive</b> symptoms (hallucinations, delusions, disorganized speech) than negative ones.</li></ul>
<h4>Not for <span class=s>S8–9</span></h4><p><b>Dementia-related psychosis</b> (boxed: higher death risk).</p>
<h4>Giving it <span class=s>S14</span></h4>
<ul><li>Acute episode may need <b>IM</b> and hospitalization.</li><li>Control usually in <b>48–72 hr</b>, then oral.</li><li>Dose individualized to condition and response.</li><li>Maintenance: once daily at bedtime preferred; needs close supervision and contact.</li></ul>
`},

{id:'b30',ch:'51',bp:30,title:'#30 Haloperidol: side effects',region:'brain',slides:'Ch 56: 8–10',
kc:'EPS (tardive dyskinesia, dystonia, akathisia, parkinsonism), neuroleptic malignant syndrome (fever + rigidity), QT prolongation. Boxed: death in older adults with dementia.',
body:`
<h4>EPS and NMS <span class=s>S10</span></h4>
<table class=t><tr><th>Effect</th><th>Looks like</th><th>Action <b class=std>Std</b></th></tr>
<tr><td><b>Dystonia</b></td><td>Twisting, repetitive movements of neck, face, eyes, tongue</td><td>Airway; IM/IV diphenhydramine or benztropine</td></tr>
<tr><td><b>Akathisia</b></td><td>Restless, cannot be still</td><td>Do not mistake for agitation; report</td></tr>
<tr><td><b>Parkinsonism</b></td><td>Rigidity, tremor, shuffling, mask face, drooling</td><td>Benztropine; fall precautions</td></tr>
<tr><td><b>Tardive dyskinesia</b></td><td>Lip smacking, tongue protrusion, grimaces</td><td>Screen (AIMS); report early; may be permanent</td></tr>
<tr><td><b>NMS</b></td><td>Fever, rigidity, respiratory failure, kidney injury, confusion</td><td>Stop drug; emergency; cool, hydrate</td></tr></table>
<h4>Cardiac <span class=s>S9</span></h4><p>Abnormal T waves, <b>QT prolongation</b>, torsades, tachycardia, sudden death.</p>
<h4>Warnings <span class=s>S8–9</span></h4>
<ul><li>Boxed: ↑ death in older adults with dementia-related psychosis (cardiovascular, infection).</li><li>Third-trimester exposure: newborn EPS and withdrawal.</li></ul>
`},

{id:'b31',ch:'51',bp:31,title:'#31 Clozapine: side effects',region:'brain',slides:'Ch 56: 5, 11',
kc:'Fatal agranulocytosis (watch ANC, report fever/sore throat), seizures, hyperglycemia and weight gain, myocarditis, severe constipation. Lower EPS risk.',
body:`
<h4>Boxed <span class=s>S11</span></h4>
<ul><li><b>Fatal agranulocytosis</b></li><li><b>Seizures</b></li><li><b>Hyperglycemia and weight gain</b></li><li>Higher death risk with dementia</li></ul>
<h4>Other <span class=s>S11</span></h4>
<ul><li>ECG changes, <b>myocarditis</b>, MI.</li><li><b>Severe constipation</b>.</li></ul>
<h4>Monitor <b class=std>Std</b></h4>
<ul><li><b>ANC</b>: baseline (at least 1500/mm³), weekly for 6 months, then less often. Fever, sore throat → call now.</li><li>Glucose, A1C, lipids, weight.</li><li>Chest pain, tachycardia, dyspnea → myocarditis.</li><li>Bowel pattern; fluids and fiber. Also drooling, sedation, orthostasis.</li></ul>
<h4>Class <span class=s>S5, 11</span></h4>
<p>Second-generation (atypical) prototype; newer nonphenothiazine. <b>Lower risk of EPS and tardive dyskinesia</b>; atypicals work better on negative symptoms. Action not clearly understood, thought to block dopamine receptors. Use: schizophrenia.</p>
<div class=flag>Slide 11 gives dopamine blockade only. <b class=std>Std</b> Clozapine also strongly blocks serotonin (5-HT2A) receptors, which is part of why EPS risk is low.</div>
`},

{id:'b32',ch:'51',bp:32,title:'#32 Fluoxetine: how to take & who needs extra care',region:'brain',slides:'Ch 55: 8, 12, 19',
kc:'Daily, in the morning; 2–4 weeks to work; do not stop suddenly. Extra care: children and young adults (suicidal ideation), diabetes (hypoglycemia), bleeding risk. Never with an MAOI.',
body:`
<h4>How to take</h4>
<ul><li>Every day; improvement takes <b>2–4 weeks</b> <span class=s>S8</span>.</li><li>Insomnia is <b>worse with fluoxetine</b> <span class=s>S12</span> → take in the <b>morning</b> <b class=std>Std</b>; with food if GI upset <b class=std>Std</b>.</li><li>Oral; absorbed from the small bowel; extensively liver-metabolized → interacts with other liver-metabolized drugs <span class=s>S8</span>.</li><li>Do not stop suddenly; <b>taper over 6–8 weeks</b> <span class=s>S19</span>.</li></ul>
<h4>Extra care <span class=s>S12</span></h4>
<table class=t><tr><th>Who</th><th>Watch</th></tr>
<tr><td><b>Children and young adults</b></td><td>Boxed: suicidal ideation</td></tr>
<tr><td><b>Diabetes</b></td><td>Hypoglycemia</td></tr>
<tr><td>Bleeding risk (NSAIDs, anticoagulants <b class=std>Std</b>)</td><td>GI bleeding</td></tr>
<tr><td>On an <b>MAOI</b></td><td>Contraindicated: serotonin syndrome. Wait 5 weeks after fluoxetine before an MAOI <b class=std>Std</b></td></tr></table>
<h4>Side effects <span class=s>S12</span></h4><p>GI upset, sexual dysfunction, anxiety, nervousness, insomnia.</p>
<h4>Serotonin syndrome <span class=s>S12</span></h4><p>High fever, hypertension, agitation, delirium, seizures. Stop and get emergency care.</p>
<h4>Drug <span class=s>S12</span></h4><p>SSRI prototype: blocks reabsorption (reuptake) of serotonin in the brain. <b>First choice</b> for depression (fewer serious adverse reactions than TCAs); also anxiety, OCD, bulimia nervosa, PMDD. Serotonin syndrome usually comes from combining serotonin drugs (for example SSRI + MAOI).</p>
`},

{id:'b33',ch:'51',bp:33,title:'#33 Venlafaxine: MOA',region:'brain',slides:'Ch 55: 9, 13',
kc:'SNRI: blocks reuptake of serotonin AND norepinephrine, raising both in the brain.',
body:`
<h4>Mechanism <span class=s>S13</span></h4><p>SNRI prototype. <b>Prevents reuptake of serotonin and norepinephrine</b> → higher levels of both in the brain; both play an important part in mood.</p>
<ul><li>Similar therapeutic effects to SSRIs; adverse effects may be greater <span class=s>S13</span>.</li><li>Use: standard first-line for depression and anxiety disorders <span class=s>S13</span>.</li><li>All antidepressants: normalize abnormal neurotransmission; the antidepressant effect is attributed to <b>changes in receptors</b> rather than in neurotransmitter amounts <span class=s>S9</span>.</li></ul>
<h4>Contrast <span class=s>S11–15</span></h4>
<table class=t><tr><th>Drug</th><th>Mechanism</th></tr>
<tr><td>Fluoxetine (SSRI)</td><td>Blocks serotonin reuptake only</td></tr>
<tr><td><b>Venlafaxine (SNRI)</b></td><td>Blocks serotonin + norepinephrine reuptake</td></tr>
<tr><td>Imipramine (TCA)</td><td>Blocks NE + serotonin reuptake, plus anticholinergic effects</td></tr>
<tr><td>Phenelzine (MAOI)</td><td>Irreversibly blocks the enzyme MAO</td></tr></table>
<h4>Because of the norepinephrine <span class=s>S13</span></h4><p>Hypertension, tachycardia, sweating, insomnia: check BP.</p>
<ul><li>Also dizziness, anxiety, anorexia, weight loss, N/V, sexual dysfunction, rash. Same boxed SI warning.</li><li>MAOI: 14 days apart (serotonin syndrome).</li></ul>
`},

{id:'b34',ch:'51',bp:34,title:'#34 Phenelzine: diet',region:'brain',slides:'Ch 55: 14',
kc:'Avoid tyramine (hypertensive crisis): aged cheese, cured/smoked meats, fermented foods, soy sauce, sauerkraut, tap beer, red wine, fava beans.',
body:`
<h4>Rule <span class=s>S14</span></h4><p>MAOI + <b>tyramine</b> → <b>hypertensive crisis</b>.</p>
<h4>Foods <b class=std>Std</b></h4>
<table class=t><tr><th>Avoid</th><th>Generally safe</th></tr>
<tr><td>Aged cheese (cheddar, blue, parmesan, swiss)</td><td>Cottage cheese, cream cheese</td></tr>
<tr><td>Salami, pepperoni, cured or smoked meat or fish</td><td>Fresh meat, poultry, fish</td></tr>
<tr><td>Soy sauce, miso, sauerkraut, kimchi, yeast extract</td><td>Fresh vegetables</td></tr>
<tr><td>Fava beans, overripe or fermented fruit</td><td>Fresh fruit</td></tr>
<tr><td>Tap/draft beer, red wine</td><td>Water, juice</td></tr></table>
<h4>Warning signs <b class=std>Std</b></h4>
<p>Sudden severe headache, stiff neck, palpitations, sweating, vomiting → emergency. Keep the diet for 2 weeks after stopping.</p>
<h4>Drug <span class=s>S14</span></h4>
<ul><li>MAOI prototype; third-line, rarely used.</li><li>Binds MAO irreversibly → ↑ epinephrine, norepinephrine, serotonin and dopamine in the CNS.</li><li>Dysrhythmias, drowsiness, dizziness, sexual dysfunction, orthostatic hypotension.</li><li>No elective surgery (hemodynamic instability); many drug-drug interactions.</li></ul>
<div class=flag>Slide 14 lists "Dysthymias"; read as <b>dysrhythmias</b> (dysthymia is a mood disorder). The slide asks "foods that contain tyramine, including?": the food list above is <b class=std>Std</b>.</div>
`},

{id:'b35',ch:'51',bp:35,title:'#35 Bupropion: adverse effects',region:'brain',slides:'Ch 55: 15',
kc:'Seizures, agitation, anxiety, excitement, restlessness. Boxed neuropsychiatric reactions when used for smoking cessation.',
body:`
<h4>Adverse effects <span class=s>S15</span></h4>
<ul><li><b>Seizures</b></li><li>Agitation, anxiety, excitement, restlessness (a sedative may be needed at first)</li><li>Boxed: neuropsychiatric reactions when given for smoking cessation</li></ul>
<h4>Seizure risk is higher with <b class=std>Std</b></h4>
<p>Seizure disorder, bulimia or anorexia, abrupt alcohol or benzodiazepine withdrawal, head injury, high doses. These are contraindications or cautions. Also insomnia, dry mouth, weight loss.</p>
<h4>Uses <span class=s>S15</span></h4><p>Depression, seasonal affective disorder, smoking cessation; can be added to an SSRI.</p>
<div class=flag>Slide 15 says it "inhibits dopamine, norepinephrine, and serotonin" and "neurophysiological reactions". <b class=std>Std</b> It mainly blocks norepinephrine and dopamine reuptake; the warning is about neuropsychiatric reactions.</div>
`},

{id:'b36',ch:'51',bp:36,title:'#36 Acute EtOH use & benzodiazepines',region:'brain',slides:'Ch 54: 14–16 · Ch 53: 15',
kc:'Contraindicated in acute alcohol intoxication: additive CNS and respiratory depression. Benzos treat WITHDRAWAL, not intoxication.',
body:`
<h4>Intoxicated = hold <span class=s>Ch 53 S15</span></h4>
<ul><li><b>Acute alcohol intoxication is a contraindication</b>.</li><li>Alcohol + benzodiazepine → additive CNS depression; overdose can be fatal <span class=s>Ch 54 S14</span>.</li></ul>
<table class=t><tr><th>State</th><th>Benzodiazepine?</th></tr>
<tr><td>Drunk now</td><td><b>No</b></td></tr>
<tr><td>Withdrawing (tremor, agitation, high HR/BP)</td><td><b>Yes</b> <span class=s>Ch 54 S15</span></td></tr></table>
<h4>Why it is dangerous</h4>
<ul><li>Diazepam alone has a wide safety margin; <b>rarely fatal unless combined with opioids or alcohol</b> <span class=s>Ch 54 S14</span>.</li><li>Contraindications: <b>ETOH use</b>, other depressants, severe COPD, sleep apnea, severe hepatic disease <span class=s>Ch 54 S16</span>.</li><li>CNS-depression effects: drowsiness, memory problems, confusion, disinhibition, depression, restlessness, irritability <span class=s>Ch 54 S16</span>.</li><li>Boxed: misuse, abuse, addiction, life-threatening withdrawal; with opioids → respiratory arrest <span class=s>Ch 53 S15 · Ch 54 S14</span>.</li></ul>
<h4>Overdose <span class=s>Ch 54 S16</span></h4><p>Labored breathing, weakness, stupor, coma → airway first, then <b>flumazenil</b>. Flumazenil can cause seizures in dependent clients <b class=std>Std</b>.</p>
`},

{id:'b37',ch:'51',bp:37,title:'#37 Zolpidem: risk with extended use',region:'brain',slides:'Ch 54: 20',
kc:'Short-term only. Longer use brings dependence: rebound insomnia 1–2 nights after stopping, and withdrawal if stopped abruptly after a week or more.',
body:`
<h4>Extended use <span class=s>S20</span></h4>
<ul><li>Nonbenzodiazepine: effects similar to benzodiazepines but structurally different; helps clients <b>fall asleep</b>.</li><li><b>Approved for short-term use only</b>; controlled substance.</li><li><b>Rebound insomnia</b> 1–2 nights after stopping.</li><li><b>Withdrawal symptoms</b> if stopped abruptly after a week or more.</li></ul>
<h4>Other risks <span class=s>S20</span></h4>
<ul><li>Daytime drowsiness, dizziness, nausea, <b>anterograde amnesia</b>, hallucinations.</li><li>Intentional overdose: <b>screen for depression</b>.</li></ul>
<h4>Teaching <b class=std>Std</b></h4>
<ul><li>Take at bedtime only with 7–8 hr to sleep; not with or just after a heavy meal.</li><li>No alcohol. Report sleep-walking or sleep-driving and stop.</li></ul>
`},

{id:'x51a',ch:'51',bp:0,title:'Also on Ch 54: anxiety, insomnia, other sleep drugs',region:'brain',slides:'Ch 54: 2–21',
kc:'SSRIs and other antidepressants are first-line for chronic anxiety; benzodiazepines are short-term. Baseline lab before a benzodiazepine: liver enzymes. Suvorexant: not with narcolepsy.',
body:`
<h4>Terms <span class=s>S2</span></h4><p>Anxiolytic (anti-anxiety), sedative (relaxes, eases agitation), hypnotic (produces sleep): all CNS depressants with similar effects; effect depends largely on dose. Anxiety and insomnia often coexist and overlap.</p>
<h4>Anxiety <span class=s>S3–7</span></h4>
<ul><li>Common; felt as nervousness, tension, worry when a situation threatens physical, emotional, social or economic well-being.</li><li>Everyday triggers: home, work, school, social activities, chronic illness. Episodic: acute illness, death, divorce, losing or starting a job, taking a test.</li><li><b>Situational anxiety</b>: normal; can motivate problem-solving and coping. <b>Anxiety disorder</b>: severe, prolonged, impairs ADLs. PTSD shares manifestations, drug therapy and nursing care.</li><li>Pathophysiology unknown: excess excitatory <b>norepinephrine</b>, deficient inhibitory <b>GABA</b>, HPA axis and corticotropin-releasing factor, serotonin system.</li><li>Motor tension: muscle tension, restlessness, trembling, fatigue. Autonomic overactivity: dyspnea, palpitations, tachycardia, sweating, dry mouth, dizziness, nausea, diarrhea. Vigilance (fearful, keyed up), poor concentration, irritability, insomnia.</li></ul>
<h4>Sleep and insomnia <span class=s>S8–11</span></h4>
<ul><li>Sleep: recurrent periods of less mental and physical activity, relatively unresponsive to stimuli; allows rest, energy, alertness on waking. Occasional sleeplessness is normal and not harmful.</li><li><b>Insomnia</b>: prolonged difficulty falling or staying asleep long enough to feel rested; most common sleep disorder; <b>chronic over 1 month</b>.</li><li>Chronic insomnia: <b>57% of older adults</b> (US); poor sleepers have almost 2× mortality from stroke, cancer, heart disease.</li><li>Causes: medical (chronic pain, fibromyalgia), neurologic (movement disorders, headaches), psychiatric and substance use, environment, stress, medications.</li><li>Stage I drowsiness → stages III–IV deep sleep: non-REM, nondreaming, physically restorative (↑ tissue repair, muscle protein synthesis, growth hormone; ↓ temperature, metabolic rate, glucose use, catabolic hormones).</li><li>Fatigue, low energy, irritability, poor work performance and concentration. Clients overfocus on not sleeping: the harder they try, the more agitated and awake they get.</li></ul>
<div class=flag>Slide 10 uses the older stage I–IV scheme. <b class=std>Std</b> Current staging merges stages III and IV into one deep stage (N3).</div>
<h4>Drug groups <span class=s>S12–13</span></h4>
<ul><li>Sleep: benzodiazepines, nonbenzodiazepine hypnotics, dual orexin receptor antagonists, OTC aids (antihistamines alone or with pain relievers), herbal supplements.</li><li>Anxiety: benzodiazepines for <b>short-term</b> acute anxiety in stressful situations; <b>not recommended in children</b>. Chronic anxiety: <b>SSRIs, TCAs, newer antidepressants are first-line</b>.</li></ul>
<h4>Diazepam (benzodiazepine prototype) <span class=s>S14–17</span></h4>
<ul><li>Enhances the inhibitory effect of <b>GABA</b> → relieves anxiety, tension, nervousness; promotes sleep.</li><li>Wide margin of safety; rarely fatal unless combined with opioids or alcohol. <b>Schedule IV</b>; physiologic dependence; withdrawal if stopped abruptly → taper. Boxed: with opioids → respiratory arrest.</li><li>Uses: anxiety (long-term use raises tolerance, dependence, withdrawal; does not treat comorbid depression), hypnotic, anticonvulsant (acute), pre-op sedation, prevention of agitation and DTs in alcohol withdrawal, anxiety with depression, acute psychosis or mania. Often given with antidepressants, antipsychotics, mood stabilizers.</li><li>With opioid analgesics: start the analgesic dose low and raise gradually.</li><li>Older adults metabolize it more slowly.</li><li>Adverse: drowsiness, memory problems, confusion, disinhibition, depression, restlessness, irritability. Overdose (labored breathing, weakness, stupor, coma) → <b>flumazenil</b>.</li><li>Contraindicated: severe COPD, sleep apnea, ETOH use, severe hepatic disease, other depressants.</li><li>Slide quiz: baseline lab before a benzodiazepine = <b>liver enzymes</b> <span class=s>S17</span>.</li></ul>
<h4>Nonbenzodiazepine hypnotics <span class=s>S18</span></h4><p>Only when insomnia causes significant distress and resists nondrug measures. Goal: relieve sleeplessness without dropping awareness, responsiveness or alertness below safe levels. No single prototype.</p>
<table class=t><tr><th>Drug</th><th>Points <span class=s>S18–21</span></th></tr>
<tr><td>Eszopiclone</td><td>Approved <b>long-term</b>; falls asleep faster and ↑ total sleep time, does not reduce night awakenings; rapid onset → take right before bed; acts on GABA receptors; high-fat meal delays onset; aggression, depression, anterograde amnesia; controlled</td></tr>
<tr><td>Ramelteon</td><td>Melatonin agonist; for trouble falling asleep; rapid; <b>not controlled</b>; avoid high-fat meals; headache, fatigue, dizziness, nausea, ↓ testosterone; caution with depression or impaired breathing; no alcohol; long-term OK</td></tr>
<tr><td>Zaleplon</td><td><b>7–10 days only</b>; helps get to sleep, may not ↑ total sleep or ↓ awakenings; enhances GABA; controlled (abuse); depression, dizziness, poor coordination, memory impairment; caution with breathing problems; no other depressants</td></tr>
<tr><td>Zolpidem</td><td>Short-term only; see #37</td></tr>
<tr><td>Suvorexant (Belsomra)</td><td>Dual orexin receptor antagonist: blocks wake-promoting orexin A and B (suppresses wake drive); to <b>maintain</b> sleep; abnormal dreams, drowsiness, headache, sleep paralysis, depression, SI; <b>contraindicated in narcolepsy</b></td></tr></table>
`},

{id:'x51b',ch:'51',bp:0,title:'Also on Ch 55: mood disorders, TCAs, lithium, others',region:'brain',slides:'Ch 55: 2–19',
kc:'Antidepressants take 2–4 weeks and are tapered over 6–8 weeks. TCAs are the most toxic in overdose. Lithium level stays below 1.5 mEq/L.',
body:`
<h4>Disorders <span class=s>S2–6</span></h4>
<ul><li>Depression: most common mental illness; adults, also children and adolescents. Women 2× men. Not normal aging, though common in older adults. Persistent depressive disorder = chronic low-grade depression.</li><li>Causes: immune system, monoamine neurotransmitter dysfunction, neuroendocrine, genetic and environmental factors.</li><li>Worsening or suicidality signs: anxiety, agitation, panic attacks, insomnia, irritability, hostility, impulsivity, akathisia, hypomania, mania.</li><li>Bipolar: alternating depression and mania. I: major depression + mania. II: major depression + hypomania (more common in females). Cyclothymia: hypomania and depression below full criteria.</li><li>Bipolar cause: abnormal neurotransmitter or receptor function; altered neuron growth and survival in mood and memory areas. Mood swings, manic and depressive episodes.</li></ul>
<h4>All antidepressants <span class=s>S7–10, 17–19</span></h4>
<ul><li>Older: TCAs, MAOIs. Newer: SSRIs, SNRIs.</li><li>Equally effective, differ in adverse effects. <b>2–4 weeks</b> to work. Oral; small-bowel absorption; extensive liver metabolism → many interactions.</li><li>Use when depressive symptoms last <b>2+ weeks</b>, impair relationships or work, and occur independently of life events; also anxiety disorders, enuresis, neuropathic pain.</li><li>Choose by age, medical conditions, past response, adverse effects, cost, family history of use.</li><li>Toxicity: some are highly toxic and lethal in overdose. Treat: detect early, stop the drug, start treatment specific to the overdose.</li><li><b>Discontinuation syndrome</b> with sudden stop: flu-like (insomnia, nausea, imbalance, sensory disturbances, hyperarousal); dizziness, GI upset, lethargy or anxiety, dysphoria, sleep problems, headache for days to weeks; severe: aggression, hypomania, mood disturbance, suicidal tendencies. <b>Taper over 6–8 weeks</b>.</li></ul>
<h4>Imipramine (TCA) <span class=s>S11</span></h4>
<ul><li>Oldest; now <b>second-line</b>. Blocks reuptake of norepinephrine and serotonin.</li><li>Depression; enuresis (may help by blocking acetylcholine receptors).</li><li>Sedation, orthostatic hypotension, dysrhythmias, anticholinergic effects. Boxed: SI in clients 24 and younger.</li><li>Overdose 1–4 hr after: CNS depression, hypotension and other CV effects; death from cardiac or respiratory failure. <b>Most toxic in overdose</b>.</li><li>Abrupt stop: <b>cholinergic rebound</b> (hypersalivation, diarrhea, urinary urgency, cramping, sweating).</li></ul>
<h4>Mirtazapine, trazodone <span class=s>S15</span></h4>
<ul><li>Mirtazapine: ↑ norepinephrine and serotonin activity; ↓ agitation, anxiety, insomnia, headaches, depression. Drowsiness, ↑ appetite and weight, dizziness, dry mouth. No other CNS depressants or MAOIs. <b>Agranulocytosis and severe neutropenia</b>: monitor.</li><li>Trazodone: used more for sedation and sleep than depression.</li></ul>
<div class=flag>Slide 15 says mirtazapine "increases norepinephrine and serotonin receptors". <b class=std>Std</b> It blocks presynaptic alpha2 receptors, which increases release of norepinephrine and serotonin.</div>
<h4>Lithium carbonate <span class=s>S16</span></h4>
<ul><li>Naturally occurring metallic salt. Affects synthesis, release and reuptake of several neurotransmitters; exact MOA unknown.</li><li>Mainly treats and prevents <b>manic episodes</b> of bipolar disorder.</li><li>Metallic taste, hand tremor, nausea, polyuria, polydipsia, diarrhea, muscle weakness, fatigue, edema, weight gain. Check thyroid more often.</li><li>Levels several times weekly at first, then every 3 months once stable; keep <b>below 1.5 mEq/L</b> (slide reads "meg/L").</li><li>Therapeutic dose for one client may be toxic for another; therapeutic only slightly below toxic; absorption and excretion vary widely.</li><li>Therapeutic 0.6–1.2 mEq/L; keep salt and fluid intake steady; no NSAIDs <b class=std>Std</b>.</li></ul>
`},

{id:'x51c',ch:'51',bp:0,title:'Also on Ch 56: psychosis, schizophrenia, goals',region:'brain',slides:'Ch 56: 2–8, 12–15',
kc:'Positive symptoms = added (hallucinations, delusions). Negative = lost (pleasure, affect, motivation). Treat at least 1 year after a first episode.',
body:`
<h4>Psychosis <span class=s>S2–4</span></h4>
<ul><li>Acute or chronic severe disorder: disorganized thought, hallucinations, delusions, blunted or inappropriate emotion; bizarre behavior, agitation, aggression, hostility, combativeness, social withdrawal; decline from prior work and social function.</li><li><b>Hallucination</b>: perceives people or objects not present. Seen in delirium (sudden confusion over hours to days), dementias, schizophrenia, other psychoses.</li><li><b>Delusion</b>: false belief that persists without reason or evidence; indicates severe mental illness; common in schizophrenia, also delirium and dementia.</li></ul>
<h4>Schizophrenia <span class=s>S5–7</span></h4>
<ul><li>Group of related disorders; sexes equally affected; starts adolescence or early adulthood, earlier in males. Cause unknown; genetics strongly suspected. Dopamine, serotonin and glutamate systems involved. Onset gradual or sudden.</li><li>Antipsychotics work better on positive symptoms; <b>atypicals work better on negative</b>.</li></ul>
<table class=t><tr><th>Positive (dopamine overactivity) <span class=s>S6</span></th><th>Negative (dopamine underactivity) <span class=s>S7</span></th></tr>
<tr><td>Hallucinations, delusions, confused thoughts and disorganized speech, trouble concentrating, movement disorders</td><td>Anhedonia, trouble with speech, blunted affect, withdrawal, avolition, poor grooming and hygiene</td></tr></table>
<ul><li>Chlorpromazine: first-generation co-prototype with haloperidol; primary use schizophrenia <span class=s>S8</span>.</li></ul>
<h4>Goals <span class=s>S12–13</span></h4>
<ul><li>Relieve symptoms with minimal or tolerable adverse effects.</li><li>Acute, week 1: fewer symptoms, normal sleep and eating. Next: self-care and socialization.</li><li>Long term: coping with the environment, optimal self-care and ADLs, preventing acute episodes and hospitalizations.</li></ul>
<h4>Duration <span class=s>S14–15</span></h4>
<ul><li>Given for years: relapse is high when stopped, most often by the client.</li><li>At least <b>1 year</b> after the first episode; at least <b>5 years or life</b> after multiple episodes.</li><li>Low-dose continuous maintenance prevents recurrence.</li></ul>
`},

{id:'x51d',ch:'51',bp:0,title:'Also on Ch 57: ADHD, narcolepsy, other drugs',region:'brain',slides:'Ch 57: 2–7, 11',
kc:'ADHD symptoms must appear in 2 or more settings. Atomoxetine is not controlled (boxed suicidal ideation). Guanfacine lowers BP and HR.',
body:`
<h4>ADHD <span class=s>S2–4</span></h4>
<ul><li>One of the most common childhood mental disorders; diagnosed ages <b>3–8</b>; continues in <b>20–30%</b>; adult diagnosis has greatly increased.</li><li>Inattention, impulsiveness, overactivity in <b>2+ settings</b> (school, home, worship, recreation).</li><li>Hyperactivity: fidgeting, squirming, running or climbing when inappropriate, disruptive play. Inattention: messy work, careless mistakes, daydreaming. Worse when sustained attention is needed.</li><li>Can lead to low self-esteem and strained peer relations. Early diagnosis and treatment essential.</li><li>Best outcome: behavior management + drugs. Goals: control symptoms, facilitate learning, social development and peer relationships; treatment individualized.</li></ul>
<h4>Narcolepsy <span class=s>S5–6</span></h4>
<ul><li>Chronic daytime sleepiness and sleep attacks at inappropriate times (for example at work).</li><li><b>Cataplexy</b>: sudden loss of muscle tone, can be triggered by emotion. <b>Hypnagogic hallucinations</b>: vivid, often frightening dreamlike experiences while dozing, falling asleep or waking. <b>Sleep paralysis</b>: temporary inability to move or talk on waking.</li><li>Males and females equally; not insomnia.</li><li>Treatment individualized: prevent sleep deprivation, regular sleep and wake times, avoid shift work, short naps.</li></ul>
<table class=t><tr><th>Drug</th><th>Points <span class=s>S11</span></th></tr>
<tr><td>Atomoxetine (Strattera)</td><td>Selective NE reuptake inhibitor; second-line for ADHD; low misuse and dependence risk, <b>not controlled</b>; boxed SI in children/young adults</td></tr>
<tr><td>Guanfacine</td><td>Antihypertensive used for ADHD; thought to affect delay-related firing in the prefrontal cortex (behavioral inhibition); lowers BP and HR → bradycardia, hypotension</td></tr>
<tr><td>Sodium oxybate</td><td>Sodium salt of GABA; cataplexy and excessive daytime sleepiness in narcolepsy; only when other means fail; boxed CNS depression, abuse and misuse</td></tr></table>
`},

{id:'x51e',ch:'51',bp:0,title:'Also on Ch 58: substance use basics',region:'brain',slides:'Ch 58: 2–10',
kc:'Tolerance = more drug for the same effect. Physical dependence = withdrawal when stopped. Antidotes: opioids → naloxone, benzodiazepines → flumazenil.',
body:`
<ul><li><b>Substance use disorder:</b> maladaptive use causing impairment, dependence, organ damage.</li></ul>
<table class=t><tr><th>Group</th><th>Examples</th></tr>
<tr><td>Depressants</td><td>Alcohol, benzodiazepines, sedative-hypnotics, opioids</td></tr>
<tr><td>Stimulants</td><td>Cocaine, methamphetamine, methylphenidate, nicotine</td></tr>
<tr><td>Mind-altering</td><td>Marijuana, MDMA</td></tr></table>
<ul><li><b>Tolerance:</b> dose rises for pleasure and to avoid withdrawal.</li><li><b>Psychological dependence:</b> craving. <b>Physical:</b> withdrawal.</li><li>Dopaminergic: alcohol, amphetamines, cocaine, nicotine, opiates. Noradrenergic: amphetamines, cocaine.</li><li>Risk: drug, amount, route, genetics, environment, peers.</li><li>Prevention: less availability and demand, careful prescribing, education.</li><li>Goals: detox, abstinence, relapse prevention; therapy and support groups.</li></ul>
`}
);
