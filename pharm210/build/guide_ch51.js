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
<tr><td><b>Methadone</b> <span class=s>S13</span></td><td>Full opioid agonist</td><td>↓ cravings, blocks euphoria; one daily dose at a clinic; critics: trades one drug for another</td></tr>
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
<p>Amphetamine, <b>Schedule II</b>. Releases norepinephrine; ↑ NE, dopamine, serotonin → alertness, mood up, appetite down. ADHD and narcolepsy.</p>
<h4>Side effects <span class=s>S8–9</span></h4>
<ul><li><b>Tachycardia, dysrhythmias, hypertension</b>.</li><li>Anxiety, nausea, vomiting, diarrhea, anorexia.</li></ul>
<h4>Monitoring</h4>
<ul><li><b>ECG and BP before starting</b> <span class=s>S8</span>; then BP, HR.</li><li>Children: <b>height and weight</b>; sleep, appetite <b class=std>Std</b>.</li></ul>
<h4>Contraindications <span class=s>S8</span></h4>
<p>CV disorders (angina, dysrhythmias, hypertension), severe agitation or anxiety, pregnancy, history of illicit drug use.</p>
<h4>Teaching <b class=std>Std</b></h4>
<ul><li>Take in the morning; last dose at least 6 hr before bed.</li><li>Eat breakfast first; offer nutritious snacks.</li><li>Limit caffeine. Lock up and never share. Report chest pain or fainting.</li></ul>
<div class=flag><b>Boxed:</b> high misuse potential; misuse can cause sudden death from CV events <span class=s>S8</span>.</div>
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
<ul><li><b>Blocks reuptake of norepinephrine and dopamine</b>. ADHD, narcolepsy; immediate and extended release.</li><li>Contraindicated: CV conditions, history of drug misuse, hyperthyroidism.</li><li>Boxed: dependence.</li><li>Do not crush extended release <b class=std>Std</b>.</li></ul>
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
<ul><li>Blocks postsynaptic dopamine receptors.</li><li>More effective for <b>positive</b> symptoms (hallucinations, delusions, disorganized speech) than negative ones.</li></ul>
<h4>Not for <span class=s>S8–9</span></h4><p><b>Dementia-related psychosis</b> (boxed: higher death risk).</p>
<h4>Giving it <span class=s>S14</span></h4>
<ul><li>Acute episode may need <b>IM</b> and hospitalization.</li><li>Control usually in <b>48–72 hr</b>, then oral.</li><li>Maintenance: once daily at bedtime preferred.</li></ul>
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

{id:'b31',ch:'51',bp:31,title:'#31 Clozapine: side effects',region:'brain',slides:'Ch 56: 11',
kc:'Fatal agranulocytosis (watch ANC, report fever/sore throat), seizures, hyperglycemia and weight gain, myocarditis, severe constipation. Lower EPS risk.',
body:`
<h4>Boxed <span class=s>S11</span></h4>
<ul><li><b>Fatal agranulocytosis</b></li><li><b>Seizures</b></li><li><b>Hyperglycemia and weight gain</b></li><li>Higher death risk with dementia</li></ul>
<h4>Other <span class=s>S11</span></h4>
<ul><li>ECG changes, <b>myocarditis</b>, MI.</li><li><b>Severe constipation</b>.</li></ul>
<h4>Monitor <b class=std>Std</b></h4>
<ul><li><b>ANC</b>: baseline (at least 1500/mm³), weekly for 6 months, then less often. Fever, sore throat → call now.</li><li>Glucose, A1C, lipids, weight.</li><li>Chest pain, tachycardia, dyspnea → myocarditis.</li><li>Bowel pattern; fluids and fiber. Also drooling, sedation, orthostasis.</li></ul>
<h4>Class <span class=s>S5, 11</span></h4>
<p>Second-generation: <b>less EPS and tardive dyskinesia</b>; better for negative symptoms.</p>
`},

{id:'b32',ch:'51',bp:32,title:'#32 Fluoxetine: how to take & who needs extra care',region:'brain',slides:'Ch 55: 8, 12, 19',
kc:'Daily, in the morning; 2–4 weeks to work; do not stop suddenly. Extra care: children and young adults (suicidal ideation), diabetes (hypoglycemia), bleeding risk. Never with an MAOI.',
body:`
<h4>How to take</h4>
<ul><li>Every day; improvement takes <b>2–4 weeks</b> <span class=s>S8</span>.</li><li>In the <b>morning</b> (insomnia) <b class=std>Std</b>; with food if GI upset <b class=std>Std</b>.</li><li>Do not stop suddenly; <b>taper over 6–8 weeks</b> <span class=s>S19</span>.</li></ul>
<h4>Extra care <span class=s>S12</span></h4>
<table class=t><tr><th>Who</th><th>Watch</th></tr>
<tr><td><b>Children and young adults</b></td><td>Boxed: suicidal ideation</td></tr>
<tr><td><b>Diabetes</b></td><td>Hypoglycemia</td></tr>
<tr><td>Bleeding risk (NSAIDs, anticoagulants <b class=std>Std</b>)</td><td>GI bleeding</td></tr>
<tr><td>On an <b>MAOI</b></td><td>Contraindicated: serotonin syndrome. Wait 5 weeks after fluoxetine before an MAOI <b class=std>Std</b></td></tr></table>
<h4>Side effects <span class=s>S12</span></h4><p>GI upset, sexual dysfunction, anxiety, nervousness, insomnia.</p>
<h4>Serotonin syndrome <span class=s>S12</span></h4><p>High fever, hypertension, agitation, delirium, seizures. Stop and get emergency care.</p>
<h4>Uses <span class=s>S12</span></h4><p>First choice for depression; anxiety, OCD, bulimia, PMDD.</p>
`},

{id:'b33',ch:'51',bp:33,title:'#33 Venlafaxine: MOA',region:'brain',slides:'Ch 55: 13',
kc:'SNRI: blocks reuptake of serotonin AND norepinephrine, raising both in the brain.',
body:`
<h4>Mechanism <span class=s>S13</span></h4><p><b>Prevents reuptake of serotonin and norepinephrine</b> → more of both available.</p>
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
<ul><li>Third-line; binds MAO irreversibly.</li><li>Dysrhythmias, drowsiness, dizziness, sexual dysfunction, orthostatic hypotension.</li><li>No elective surgery; many drug interactions.</li></ul>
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
<h4>Overdose <span class=s>Ch 54 S16</span></h4><p>Labored breathing, weakness, stupor, coma → airway first, then <b>flumazenil</b>. Flumazenil can cause seizures in dependent clients <b class=std>Std</b>.</p>
`},

{id:'b37',ch:'51',bp:37,title:'#37 Zolpidem: risk with extended use',region:'brain',slides:'Ch 54: 20',
kc:'Short-term only. Longer use brings dependence: rebound insomnia 1–2 nights after stopping, and withdrawal if stopped abruptly after a week or more.',
body:`
<h4>Extended use <span class=s>S20</span></h4>
<ul><li><b>Approved for short-term use only</b>; controlled substance.</li><li><b>Rebound insomnia</b> 1–2 nights after stopping.</li><li><b>Withdrawal symptoms</b> if stopped abruptly after a week or more.</li></ul>
<h4>Other risks <span class=s>S20</span></h4>
<ul><li>Daytime drowsiness, dizziness, nausea, <b>anterograde amnesia</b>, hallucinations.</li><li>Intentional overdose: <b>screen for depression</b>.</li></ul>
<h4>Teaching <b class=std>Std</b></h4>
<ul><li>Take at bedtime only with 7–8 hr to sleep; not with or just after a heavy meal.</li><li>No alcohol. Report sleep-walking or sleep-driving and stop.</li></ul>
`},

{id:'x51a',ch:'51',bp:0,title:'Also on Ch 54: anxiety, insomnia, other sleep drugs',region:'brain',slides:'Ch 54: 2–21',
kc:'SSRIs and other antidepressants are first-line for chronic anxiety; benzodiazepines are short-term. Baseline lab before a benzodiazepine: liver enzymes. Suvorexant: not with narcolepsy.',
body:`
<h4>Terms <span class=s>S2</span></h4><p>Anxiolytic (anxiety), sedative (calm), hypnotic (sleep): all CNS depressants; effect depends on dose.</p>
<h4>Anxiety <span class=s>S3–7</span></h4>
<ul><li>Situational anxiety is normal and can motivate; a disorder impairs daily function. PTSD overlaps.</li><li>↑ norepinephrine, ↓ GABA; HPA axis, serotonin.</li><li>Muscle tension, restlessness, tremor; dyspnea, palpitations, sweating, GI upset; vigilance, insomnia.</li></ul>
<h4>Insomnia <span class=s>S8–11</span></h4>
<ul><li>Most common sleep disorder; chronic over 1 month; 57% of older adults.</li><li>Stages III–IV are deep, restorative sleep.</li><li>Fatigue, irritability, poor concentration; trying harder worsens it.</li></ul>
<h4>Drug groups <span class=s>S12–13</span></h4><p>Benzodiazepines, nonbenzodiazepine hypnotics, orexin antagonists, OTC antihistamines, herbals. Chronic anxiety: <b>SSRIs, TCAs, newer antidepressants first</b>. Benzodiazepines not for children.</p>
<h4>Diazepam <span class=s>S14–17</span></h4>
<ul><li>Enhances GABA. Wide safety margin alone. Schedule IV; taper.</li><li>Anxiety, sleep, seizures, pre-op, alcohol withdrawal. Does not treat comorbid depression.</li><li>Older adults clear it slowly. Baseline: <b>liver enzymes</b>.</li></ul>
<table class=t><tr><th>Drug</th><th>Points <span class=s>S18–21</span></th></tr>
<tr><td>Eszopiclone</td><td>Long-term OK; right before bed; no high-fat meal; amnesia, behavior change; controlled</td></tr>
<tr><td>Ramelteon</td><td>Melatonin agonist; falling asleep; <b>not controlled</b>; ↓ testosterone; no alcohol or high-fat meal; long-term OK</td></tr>
<tr><td>Zaleplon</td><td>7–10 days only; falling asleep; controlled</td></tr>
<tr><td>Suvorexant (Belsomra)</td><td>Blocks orexin A and B; staying asleep; abnormal dreams, sleep paralysis, SI; <b>no narcolepsy</b></td></tr></table>
`},

{id:'x51b',ch:'51',bp:0,title:'Also on Ch 55: mood disorders, TCAs, lithium, others',region:'brain',slides:'Ch 55: 2–19',
kc:'Antidepressants take 2–4 weeks and are tapered over 6–8 weeks. TCAs are the most toxic in overdose. Lithium level stays below 1.5 mEq/L.',
body:`
<h4>Disorders <span class=s>S2–6</span></h4>
<ul><li>Depression: women 2× men; not normal aging. Persistent depressive disorder = chronic low-grade.</li><li>New agitation, insomnia, impulsivity, hostility or hypomania may signal worsening or suicidality.</li><li>Bipolar I: depression + mania. II: depression + hypomania. Cyclothymia: milder swings.</li></ul>
<h4>All antidepressants <span class=s>S7–10, 17–19</span></h4>
<ul><li>2–4 weeks to work; liver metabolism, many interactions.</li><li>Used after 2+ weeks of impairing symptoms; also anxiety, enuresis, neuropathic pain.</li><li>Discontinuation syndrome: dizziness, GI upset, anxiety, sleep problems, headache; severe: aggression, hypomania, SI. Taper.</li><li>Choose by age, conditions, past response, adverse effects, cost, family history.</li></ul>
<h4>Imipramine (TCA) <span class=s>S11</span></h4>
<ul><li>Second-line; depression, enuresis.</li><li>Sedation, orthostasis, dysrhythmias, anticholinergic effects. Boxed SI (24 and under).</li><li>Overdose in 1–4 hr: death by cardiac or respiratory failure.</li><li>Abrupt stop: cholinergic rebound.</li></ul>
<h4>Mirtazapine, trazodone <span class=s>S15</span></h4>
<ul><li>Mirtazapine: drowsiness, ↑ appetite and weight, dry mouth; <b>agranulocytosis</b>; no CNS depressants or MAOIs.</li><li>Trazodone: mostly for sleep.</li></ul>
<h4>Lithium <span class=s>S16</span></h4>
<ul><li>Treats and prevents mania.</li><li>Metallic taste, hand tremor, nausea, diarrhea, polyuria, thirst, weakness, edema, weight gain; thyroid checks.</li><li>Levels several times weekly at first, then every 3 months; <b>below 1.5 mEq/L</b>; narrow window.</li><li>Therapeutic 0.6–1.2 mEq/L; keep salt and fluid intake steady; no NSAIDs <b class=std>Std</b>.</li></ul>
`},

{id:'x51c',ch:'51',bp:0,title:'Also on Ch 56: psychosis, schizophrenia, goals',region:'brain',slides:'Ch 56: 2–8, 12–15',
kc:'Positive symptoms = added (hallucinations, delusions). Negative = lost (pleasure, affect, motivation). Treat at least 1 year after a first episode.',
body:`
<h4>Psychosis <span class=s>S2–4</span></h4>
<ul><li>Disorganized thought, hallucinations, delusions, blunted affect, bizarre or hostile behavior, decline in function.</li><li><b>Hallucination</b>: perceives what is not there. <b>Delusion</b>: fixed false belief.</li><li>Also seen in delirium and dementia.</li></ul>
<table class=t><tr><th>Positive (↑ dopamine) <span class=s>S6</span></th><th>Negative (↓ dopamine) <span class=s>S7</span></th></tr>
<tr><td>Hallucinations, delusions, disorganized speech, poor concentration, movement problems</td><td>Anhedonia, blunted affect, avolition, withdrawal, little speech, poor hygiene</td></tr></table>
<ul><li>Sexes equally affected; starts adolescence/early adulthood, earlier in males <span class=s>S5</span>.</li><li>Chlorpromazine: first-generation prototype, mainly schizophrenia <span class=s>S8</span>.</li></ul>
<h4>Goals <span class=s>S12–13</span></h4>
<ul><li>Week 1: fewer symptoms, normal sleep and eating. Then self-care, socializing.</li><li>Long term: coping, function, prevent relapse.</li></ul>
<h4>Duration <span class=s>S14–15</span></h4>
<ul><li>At least 1 year after the first episode; 5 years or life after repeats.</li><li>Relapse is high when stopped. Low-dose maintenance prevents it.</li></ul>
`},

{id:'x51d',ch:'51',bp:0,title:'Also on Ch 57: ADHD, narcolepsy, other drugs',region:'brain',slides:'Ch 57: 2–7, 11',
kc:'ADHD symptoms must appear in 2 or more settings. Atomoxetine is not controlled (boxed suicidal ideation). Guanfacine lowers BP and HR.',
body:`
<h4>ADHD <span class=s>S2–4</span></h4>
<ul><li>Diagnosed ages 3–8; 20–30% continue.</li><li>Inattention, impulsivity, overactivity in <b>2+ settings</b>.</li><li>Best outcome: behavior management + drugs. Goals: symptom control, learning, peer relations.</li></ul>
<h4>Narcolepsy <span class=s>S5–6</span></h4>
<ul><li>Daytime sleep attacks, <b>cataplexy</b>, hypnagogic hallucinations, sleep paralysis. Not insomnia.</li><li>Regular sleep schedule, avoid shift work, short naps.</li></ul>
<table class=t><tr><th>Drug</th><th>Points <span class=s>S11</span></th></tr>
<tr><td>Atomoxetine (Strattera)</td><td>Selective NE reuptake inhibitor; second-line; <b>not controlled</b>; boxed SI in children/young adults</td></tr>
<tr><td>Guanfacine</td><td>Antihypertensive; acts on prefrontal cortex; bradycardia, hypotension</td></tr>
<tr><td>Sodium oxybate</td><td>Cataplexy and daytime sleepiness; boxed CNS depression and misuse</td></tr></table>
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
