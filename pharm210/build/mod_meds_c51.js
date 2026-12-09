/* Medication drills — slot '51' = Psych & Substance: Ch 54 sleep/anxiety, Ch 55 mood, Ch 56 psychosis, Ch 57 ADHD, Ch 58 substance use.
   Ch 56/58 slide numbers via src/master_guide.txt. Std = standard nursing knowledge. Pool angle: bedside administration, hold/give, order checks. */
MEDS.push(
/* ===================== BENZODIAZEPINES & HYPNOTICS ===================== */
{id:'benz',ch:'51',name:'Benzodiazepines & sleep drugs',drugs:'Diazepam (benzo prototype) · flumazenil (reversal) · zolpidem · eszopiclone · zaleplon · ramelteon · suvorexant (Belsomra)',src:'Ch 54 S12–21',
card:{act:'<b>Benzodiazepines:</b> enhance inhibitory GABA → relieve anxiety, promote sleep <span class=s>S16</span>; Schedule IV <span class=s>S14</span>. Uses: anxiety, sleep, seizures, pre-op, alcohol withdrawal <span class=s>S15</span>. <b>Zolpidem:</b> nonbenzo hypnotic, short-term only <span class=s>S20</span>. <b>Ramelteon:</b> melatonin agonist, not controlled <span class=s>S19</span>. <b>Suvorexant:</b> blocks orexin <span class=s>S21</span>.',
 nurse:['<b>Acute EtOH + benzos (blueprint #36):</b> contraindicated in acute alcohol intoxication: additive CNS/respiratory depression <span class=s>S16</span>','Black box: benzo + opioid → respiratory arrest <span class=s>S14</span>','Baseline liver enzymes <span class=s>S17</span>; older adults metabolize slowly <span class=s>S16</span>','<b>Zolpidem with extended use (#37):</b> approved short-term only; dependence, withdrawal if stopped abruptly after a week or more, rebound insomnia 1–2 nights; intentional overdose risk → screen depression <span class=s>S20</span>','Overdose reversal: flumazenil <span class=s>S16</span>'],
 hold:['RR below 12, stupor, labored breathing → hold; flumazenil per order <span class=s>S16</span>','Client intoxicated with alcohol → hold benzo/hypnotic <span class=s>S16</span>','Concurrent opioid with sedation → hold, clarify <span class=s>S14</span>','Zolpidem: complex sleep behaviors, hallucinations, SI → report <span class=s>S20</span>'],
 ae:['Benzo: drowsiness, memory problems, confusion, disinhibition, depression <span class=s>S16</span>','Zolpidem: daytime drowsiness, dizziness, nausea, anterograde amnesia, hallucinations <span class=s>S20</span>','Eszopiclone: aggression, amnesia <span class=s>S18</span>; ramelteon: low testosterone <span class=s>S19</span>; suvorexant: sleep paralysis, SI <span class=s>S21</span>'],
 teach:['No alcohol or other depressants <span class=s>S16, S19</span>','Do not stop abruptly; taper <span class=s>S14</span>','Zolpidem: take only right before bed with 7–8 h available <b class=std>Std</b>; short-term use <span class=s>S20</span>','Avoid high-fat meals with eszopiclone/ramelteon <span class=s>S18–19</span>']},
basics:[
MD.mc('benz-b1','b36','Benzo contraindicated in acute EtOH intoxication','Mr. Abbott, 44, arrives intoxicated (BAL 0.24%) and anxious. A PRN lorazepam order exists. Action?',[
 ['Hold it; notify the provider',1,'Acute EtOH use is a contraindication; additive CNS depression (S16).'],
 ['Give it now to calm him',0,'Could cause respiratory arrest.'],
 ['Give half of the ordered dose',0,'Still unsafe.'],
 ['Give with coffee',0,'Does not reverse.']],
 'Intoxication ≠ withdrawal.','Ch 54 S16'),
MD.mc('benz-b2','b37','Zolpidem: short-term only; dependence with extended use','Ms. Bloom, 52, has taken zolpidem nightly for 8 months. Main risk?',[
 ['Dependence and withdrawal',1,'S20.'],
 ['Tardive dyskinesia',0,'Antipsychotic.'],
 ['Hypertensive crisis with cheese',0,'MAOI.'],
 ['Gingival hyperplasia',0,'Phenytoin.']],
 'Short-term drug used long-term.','Ch 54 S20'),
MD.mc('benz-b3','b36','Benzo overdose reversal: flumazenil','Which drug reverses benzodiazepine overdose?',[
 ['Flumazenil',1,'S16.'],
 ['Naloxone',0,'Opioid.'],
 ['Atropine',0,'Anticholinergic.'],
 ['Disulfiram',0,'Alcohol deterrent.']],
 'Match antidote.','Ch 54 S16'),
MD.mc('benz-b4','b37','Zolpidem: rebound insomnia 1–2 nights after stopping','Mr. Cruz stopped zolpidem and slept poorly for 2 nights. Interpretation?',[
 ['Expected rebound insomnia',1,'S20.'],
 ['Overdose',0,'No.'],
 ['Serotonin syndrome',0,'No.'],
 ['Need to double dose',0,'No.']],
 'Know discontinuation effects.','Ch 54 S20'),
MD.mc('benz-b5','b36','Benzo baseline: liver enzymes','Which baseline lab before a benzodiazepine?',[
 ['Liver enzymes',1,'S17.'],
 ['Lipid profile',0,'No.'],
 ['Thyroid panel',0,'No.'],
 ['Glucose',0,'No.']],
 'Hepatic metabolism.','Ch 54 S16–17')],
hard:[
MD.sata('benz-h1','b37','Zolpidem extended use risks','Which risks rise with long-term zolpidem use?',[
 ['Dependence',1,'Controlled (S20).'],
 ['Withdrawal if stopped abruptly',1,'S20.'],
 ['Rebound insomnia',1,'S20.'],
 ['Intentional overdose in depression',1,'S20.'],
 ['Anterograde amnesia',1,'S20.'],
 ['Agranulocytosis',0,'Clozapine.'],
 ['Gingival hyperplasia',0,'Phenytoin.']],
 'S20 list.','Ch 54 S20'),
MD.mx('benz-h2','b36','CNS depressant combinations','Specify the risk.',
 ['Respiratory depression risk','No added CNS risk'],[
 ['Diazepam + alcohol',0,'S16.'],
 ['Diazepam + oxycodone',0,'S14.'],
 ['Zolpidem + wine',0,'S20.'],
 ['Diazepam + acetaminophen',1,'Not a depressant.'],
 ['Lorazepam + gabapentin',0,'Std.']],
 'Stack = danger.','Ch 54 S14, S16','Combination'),
MD.mc('benz-h3','b36','Chlordiazepoxide for withdrawal vs benzo in intoxication','Which client should receive a benzodiazepine?',[
 ['Client in alcohol withdrawal, tremors',1,'Withdrawal (S15).'],
 ['Client who is actively intoxicated',0,'Contraindicated (S16).'],
 ['Client with sleep apnea',0,'Contraindicated (S16).'],
 ['Client on opioid with RR 10',0,'Black box (S14).']],
 'Withdrawal vs intoxication.','Ch 54 S15–16'),
MD.cz('benz-h4','b37','Zolpidem: short-term; withdrawal after a week+','Complete:',
 'Zolpidem is approved for {0}; stopping abruptly after {1} can cause withdrawal.',[
 [['short-term use',1,'S20.'],['lifelong use',0,'No.'],['daytime anxiety',0,'No.']],
 [['a week or more',1,'S20.'],['one dose',0,'No.'],['one year only',0,'No.']]],
 'S20 wording.','Ch 54 S20'),
MD.mc('benz-h5','b37','Zolpidem: screen depression','Before renewing zolpidem, priority assessment?',[
 ['Screen for depression',1,'S20.'],
 ['Check ANC and WBC',0,'Clozapine.'],
 ['Check tyramine intake',0,'MAOI.'],
 ['Check lithium level',0,'Lithium.']],
 'Intentional overdose risk.','Ch 54 S20')],
hg:[
MD.hg('benz-g1','b36','Hold lorazepam: intoxicated',{who:'Mr. Doyle, 39 · ED, anxious',med:'Lorazepam 1 mg IV PRN',data:[['BAL','0.21%','H'],['RR','12/min'],['LOC','Slurred speech']],note:''},0,[
 'Acute EtOH (S16).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Intoxicated = hold.','Ch 54 S16'),
MD.hg('benz-g2','b37','Give zolpidem short-term night 2',{who:'Ms. Ewing, 48 · post-op insomnia',med:'Zolpidem 5 mg PO at bedtime',data:[['Night','2 of 7'],['RR','16/min'],['Alcohol','None']],note:''},1,[
 'No reason.',
 'Short-term use (S20).',
 'Nothing.',
 'Fine.'],'Short-term = give.','Ch 54 S20'),
MD.hg('benz-g3','b36','Hold diazepam: RR 8 + opioid',{who:'Mr. Fox, 66 · anxiety',med:'Diazepam 5 mg PO',data:[['RR','8/min','L'],['SpO₂','87%','L'],['Also','Hydromorphone 1 h ago']],note:''},0,[
 'Black box (S14).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Respiratory depression = hold.','Ch 54 S14'),
MD.hg('benz-g4','b37','Clarify zolpidem with SI',{who:'Ms. Grant, 55 · insomnia',med:'Zolpidem 10 mg PO nightly (renewal)',data:[['Mood','"Wish I wouldn\'t wake up"','H'],['Use','9 months'],['RR','16/min']],note:''},3,[
 'Needs plan.',
 'Overdose risk (S20).',
 'Not enough.',
 'Clarify; safety.'],'SI + hypnotic = clarify.','Ch 54 S20'),
MD.hg('benz-g5','b36','Give + monitor older adult benzo',{who:'Mr. Hill, 80 · anxiety',med:'Lorazepam 0.5 mg PO',data:[['RR','16/min'],['LFTs','Normal'],['Fall risk','High','H']],note:''},2,[
 'No contraindication.',
 'Older adults metabolize slowly (S16).',
 'Give; fall precautions.',
 'Fine.'],'Older adult = give and monitor.','Ch 54 S16')]},

/* ===================== SSRIs, SNRIs & TCAs ===================== */
{id:'ssri',ch:'51',name:'SSRIs, SNRIs & TCAs',drugs:'Fluoxetine (SSRI) · venlafaxine (SNRI) · imipramine, amitriptyline (TCA)',src:'Ch 55 S8, S11–13, S19',
card:{act:'<b>Fluoxetine:</b> blocks serotonin reuptake <span class=s>S12</span>; first choice for depression, anxiety, OCD, bulimia, PMDD. <b>Venlafaxine (#33 MOA):</b> blocks reuptake of <b>serotonin and norepinephrine</b> <span class=s>S13</span>. <b>Imipramine:</b> blocks NE and serotonin reuptake; second-line; enuresis <span class=s>S11</span>.',
 nurse:['<b>Fluoxetine how to take (#32):</b> <b class=std>Std</b> once daily in the morning (insomnia worse with fluoxetine <span class=s>S12</span>); 2–4 weeks to work <span class=s>S8</span>; taper over 6–8 weeks <span class=s>S19</span>','<b>Extra care:</b> children and young adults (black box SI) <span class=s>S12</span>; diabetes (hypoglycemia) <span class=s>S12</span>; GI bleed risk <span class=s>S12</span>; on MAOI (never combine) <span class=s>S12</span>','Venlafaxine: 14 days off MAOI <span class=s>S13</span>; monitor BP <span class=s>S13</span>','TCA: most toxic in overdose; dysrhythmias <span class=s>S11</span>'],
 hold:['Fever, agitation, HTN, tremor → serotonin syndrome; hold <span class=s>S12</span>','MAOI within 14 days → clarify <span class=s>S13</span>','New SI → safety, report <span class=s>S12</span>','Venlafaxine BP rising → report <span class=s>S13</span>'],
 ae:['Fluoxetine: GI upset, sexual dysfunction, insomnia, anxiety, GI bleed, hypoglycemia in DM <span class=s>S12</span>','Venlafaxine: dizziness, HTN, tachycardia, sweating, insomnia, weight loss <span class=s>S13</span>','TCA: sedation, orthostasis, dysrhythmias, anticholinergic <span class=s>S11</span>','Discontinuation syndrome: flu-like <span class=s>S8, S19</span>'],
 teach:['Take in the morning <b class=std>Std</b>','Effect takes 2–4 weeks <span class=s>S8</span>','Do not stop abruptly <span class=s>S19</span>','DM: check glucose more <span class=s>S12</span>','Report worsening mood <span class=s>S12</span>']},
basics:[
MD.mc('ssri-b1','b32','Fluoxetine: take in morning (insomnia)','When should Ms. Ito, 30, take fluoxetine?',[
 ['In the morning',1,'Insomnia is worse with fluoxetine (S12; Std).'],
 ['At bedtime',0,'Worsens insomnia.'],
 ['Only when sad',0,'Daily.'],
 ['With alcohol',0,'No.']],
 'Activating drug = morning.','Ch 55 S12; Std'),
MD.mc('ssri-b2','b33','Venlafaxine MOA: blocks 5-HT + NE reuptake','Venlafaxine works by:',[
 ['Blocking serotonin and NE reuptake',1,'S13.'],
 ['Blocking serotonin reuptake only',0,'Fluoxetine.'],
 ['Inhibiting MAO',0,'Phenelzine.'],
 ['Blocking dopamine receptors',0,'Haloperidol.']],
 'SNRI = S + N.','Ch 55 S13'),
MD.mc('ssri-b3','b32','Fluoxetine extra care: young adults (SI)','Which client needs closest SI monitoring on fluoxetine?',[
 ['A 19-year-old starting therapy',1,'Black box (S12).'],
 ['A 60-year-old stable for years',0,'Lower.'],
 ['A 45-year-old with PMDD',0,'Lower.'],
 ['A 70-year-old with OCD',0,'Lower.']],
 'Young = black box.','Ch 55 S12'),
MD.mc('ssri-b4','b32','Fluoxetine: 2–4 weeks onset','Mr. Jones, day 5 on fluoxetine, says it is not working. Reply?',[
 ['"It takes 2 to 4 weeks to improve mood."',1,'S8.'],
 ['"Double the dose."',0,'No.'],
 ['"Stop it."',0,'No.'],
 ['"Add an MAOI."',0,'Dangerous.']],
 'Onset time.','Ch 55 S8'),
MD.mc('ssri-b5','b32','Fluoxetine extra care: daily NSAID user (GI bleeding)','Mr. Ruiz, 72, takes naproxen daily for arthritis and starts fluoxetine. Which finding should he report?',[
 ['Black, tarry stools',1,'SSRI + NSAID raises GI bleeding risk (S12).'],
 ['Mild nausea in week 1',0,'Expected GI upset.'],
 ['Trouble falling asleep',0,'Known effect; take in AM.'],
 ['Mild dry mouth',0,'Minor; sip water.']],
 'Bleeding risk.','Ch 55 S12')],
hard:[
MD.sata('ssri-h1','b32','Fluoxetine: who needs extra care','Which clients need extra care with fluoxetine?',[
 ['Adolescent with depression',1,'Black box (S12).'],
 ['Client with diabetes on insulin',1,'Hypoglycemia (S12).'],
 ['Client with GI bleeding history',1,'GI bleed (S12).'],
 ['Client who took phenelzine last week',1,'MAOI (S12).'],
 ['Client on sumatriptan',1,'Serotonin (Ch 52 S11).'],
 ['Healthy 40-year-old with PMDD',0,'Indication.'],
 ['Client with bulimia nervosa',0,'Indication.']],
 'Populations + interactions.','Ch 55 S12'),
MD.mx('ssri-h2','b33','Antidepressant MOA matrix','Match MOA.',
 ['Serotonin reuptake only','Serotonin + NE reuptake','Irreversible MAO inhibition'],[
 ['Fluoxetine',0,'S12.'],
 ['Venlafaxine',1,'S13.'],
 ['Imipramine',1,'NE + serotonin (S11).'],
 ['Phenelzine',2,'S14.']],
 'MOA by class.','Ch 55 S11–14','Drug'),
MD.mc('ssri-h3','b32','Serotonin syndrome signs','Which findings suggest serotonin syndrome?',[
 ['Fever, agitation, hypertension, tremor',1,'S12.'],
 ['Bradycardia, hypothermia',0,'No.'],
 ['Rigidity with low BP only',0,'NMS-like.'],
 ['Dry mouth only',0,'Anticholinergic.']],
 'Know the cluster.','Ch 55 S12'),
MD.cz('ssri-h4','b33','Venlafaxine: increases 5-HT and NE; BP rise','Complete:',
 'Venlafaxine increases {0}, so the nurse monitors {1}.',[
 [['serotonin and norepinephrine',1,'S13.'],['dopamine only',0,'No.'],['GABA',0,'No.']],
 [['blood pressure',1,'HTN (S13).'],['platelets',0,'No.'],['ANC',0,'No.']]],
 'NE → BP.','Ch 55 S13'),
MD.mc('ssri-h5','b32','Fluoxetine: taper 6–8 weeks','Ms. Lowe wants to stop fluoxetine. Teaching?',[
 ['Taper gradually with the provider',1,'S19.'],
 ['Stop today',0,'Discontinuation syndrome.'],
 ['Switch to an MAOI tomorrow',0,'Dangerous.'],
 ['Skip every other day',0,'Not a taper plan.']],
 'Taper.','Ch 55 S19')],
hg:[
MD.hg('ssri-g1','b32','Give fluoxetine AM',{who:'Mr. Moss, 35 · depression',med:'Fluoxetine 20 mg PO 0800',data:[['Mood','Low, no SI'],['Glucose','92 mg/dL'],['Meds','None other']],note:''},1,[
 'No reason.',
 'Fine (S12).',
 'Nothing.',
 'Fine.'],'Morning dose = give.','Ch 55 S12'),
MD.hg('ssri-g2','b32','Hold fluoxetine: serotonin syndrome',{who:'Ms. Nunez, 41 · depression + migraine',med:'Fluoxetine 20 mg PO',data:[['Temp','39.2 °C (102.6 °F)','H'],['BP','170/100 mm Hg','H'],['Tremor','Yes','H']],note:'Sumatriptan taken twice today.'},0,[
 'Serotonin syndrome (S12).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Serotonin syndrome = hold.','Ch 55 S12'),
MD.hg('ssri-g3','b33','Clarify venlafaxine 7 days after MAOI',{who:'Mr. Ortiz, 50 · depression',med:'Venlafaxine 75 mg PO',data:[['Last phenelzine','7 days ago','H'],['BP','128/80 mm Hg'],['Mood','Low']],note:''},3,[
 'Needs treatment.',
 'Needs 14 days (S13).',
 'Unsafe.',
 'Clarify.'],'Washout = clarify.','Ch 55 S13'),
MD.hg('ssri-g4','b33','Hold venlafaxine: BP 182/104',{who:'Ms. Park, 46 · anxiety',med:'Venlafaxine 150 mg PO',data:[['BP','182/104 mm Hg','H'],['HR','112/min','H'],['Headache','Yes']],note:''},0,[
 'HTN (S13).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'High BP = hold.','Ch 55 S13'),
MD.hg('ssri-g5','b32','Give + monitor fluoxetine age 20',{who:'Jordan, 20 · depression, week 1',med:'Fluoxetine 10 mg PO',data:[['SI','Denies'],['Sleep','Poor'],['Age','20']],note:''},2,[
 'No reason to hold.',
 'Black box (S12).',
 'Give; SI checks.',
 'Fine.'],'Young adult = give and monitor.','Ch 55 S12')]},

/* ===================== MAOIs, ATYPICALS & LITHIUM ===================== */
{id:'maoi',ch:'51',name:'MAOIs, atypical antidepressants & lithium',drugs:'Phenelzine (MAOI) · bupropion · mirtazapine · trazodone · lithium carbonate',src:'Ch 55 S14–16',
card:{act:'<b>Phenelzine:</b> irreversibly binds MAO → more epinephrine, NE, serotonin, dopamine; third-line <span class=s>S14</span>. <b>Bupropion:</b> inhibits dopamine, NE, serotonin (reuptake); depression, SAD, smoking cessation <span class=s>S15</span>. <b>Mirtazapine</b> <span class=s>S15</span>. <b>Trazodone:</b> sleep <span class=s>S15</span>. <b>Lithium:</b> bipolar mania <span class=s>S16</span>.',
 nurse:['<b>Phenelzine diet (#34):</b> avoid tyramine: aged cheese, cured/smoked/fermented meats, soy, sauerkraut, draft beer, red wine <b class=std>Std</b> → hypertensive crisis <span class=s>S14</span>','No elective surgery; many drug interactions <span class=s>S14</span>','<b>Bupropion AE (#35):</b> seizures, agitation, anxiety, restlessness <span class=s>S15</span>; <b class=std>Std</b> avoid in seizure or eating disorders','Lithium below 1.5 mEq/L (therapeutic 0.6–1.2 <b class=std>Std</b>); thyroid checks <span class=s>S16</span>'],
 hold:['MAOI: severe occipital headache, BP spike → hold, report <span class=s>S14</span>','Bupropion: seizure → hold <span class=s>S15</span>','Lithium level above 1.5 → hold <span class=s>S16</span>','Mirtazapine: fever, sore throat → check ANC <span class=s>S15</span>'],
 ae:['Phenelzine: hypertensive crisis, drowsiness, orthostasis, sexual dysfunction <span class=s>S14</span>','Bupropion: seizures, agitation, anxiety <span class=s>S15</span>','Mirtazapine: weight gain, drowsiness, agranulocytosis <span class=s>S15</span>','Lithium: tremor, polyuria, metallic taste <span class=s>S16</span>'],
 teach:['Phenelzine: tyramine-free diet; no OTC cold drugs <b class=std>Std</b>','Bupropion: report seizures; no extra doses <b class=std>Std</b>','Lithium: keep fluids and salt steady <b class=std>Std</b>']},
basics:[
MD.mc('maoi-b1','b34','Phenelzine diet: avoid aged cheese','Which food does the nurse teach Ms. Quill on phenelzine to avoid?',[
 ['Aged cheddar cheese',1,'Tyramine → hypertensive crisis (S14; Std).'],
 ['Fresh chicken',0,'Safe.'],
 ['Cottage cheese',0,'Fresh, low tyramine (Std).'],
 ['Fresh apples',0,'Safe.']],
 'Aged/fermented = tyramine.','Ch 55 S14; Std'),
MD.mc('maoi-b2','b35','Bupropion AE: seizures','Main adverse effect of bupropion?',[
 ['Seizures',1,'S15.'],
 ['Weight gain',0,'Mirtazapine.'],
 ['Hypoglycemia',0,'Fluoxetine.'],
 ['Gingival hyperplasia',0,'Phenytoin.']],
 'Bupropion = seizures.','Ch 55 S15'),
MD.mc('maoi-b3','b34','Phenelzine diet: avoid cured meats (salami)','Which lunch is safe on phenelzine?',[
 ['Fresh turkey sandwich',1,'Low tyramine (Std).'],
 ['Salami and aged provolone',0,'Tyramine.'],
 ['Soy sauce stir fry',0,'Tyramine.'],
 ['Sauerkraut hot dog',0,'Tyramine.']],
 'Pick the fresh food.','Ch 55 S14; Std'),
MD.mc('maoi-b4','b35','Bupropion: agitation/restlessness early','Mr. Ross, day 3 on bupropion, is restless. Interpretation?',[
 ['Known effect; a sedative may be added',1,'S15.'],
 ['Serotonin syndrome',0,'No.'],
 ['Hypertensive crisis',0,'MAOI.'],
 ['Toxicity requiring dialysis',0,'No.']],
 'Expected early effect.','Ch 55 S15'),
MD.mc('maoi-b5','b34','MAOI + tyramine = hypertensive crisis','What happens if tyramine is eaten on phenelzine?',[
 ['Hypertensive crisis',1,'S14.'],
 ['Hypotension',0,'Opposite.'],
 ['Hypoglycemia',0,'No.'],
 ['Bradycardia only',0,'No.']],
 'Why the diet matters.','Ch 55 S14')],
hard:[
MD.sata('maoi-h1','b34','Phenelzine foods to avoid','Which foods should Mr. Stein avoid on phenelzine?',[
 ['Aged cheese',1,'Std.'],['Draft beer',1,'Std.'],['Soy sauce',1,'Std.'],['Smoked fish',1,'Std.'],['Sauerkraut',1,'Std.'],['Fresh milk',0,'Low tyramine.'],['Fresh beef',0,'Low.']],
 'Aged, fermented, cured.','Ch 55 S14; Std'),
MD.mx('maoi-h2','b35','Atypical antidepressant effects','Specify drug.',
 ['Bupropion','Mirtazapine','Trazodone'],[
 ['Seizures',0,'S15.'],
 ['Weight gain',1,'S15.'],
 ['Used mainly for sleep',2,'S15.'],
 ['Smoking cessation',0,'S15.'],
 ['Agranulocytosis',1,'S15.']],
 'Know each.','Ch 55 S15','Effect'),
MD.mc('maoi-h3','b35','Bupropion: question in seizure disorder','Which order should be questioned?',[
 ['Bupropion for a client with epilepsy',1,'Seizures (S15; Std).'],
 ['Bupropion for smoking cessation',0,'Indication.'],
 ['Bupropion added to an SSRI',0,'Allowed (S15).'],
 ['Bupropion for SAD',0,'Indication.']],
 'Seizure-lowering drug + epilepsy.','Ch 55 S15; Std'),
MD.cz('maoi-h4','b34','Phenelzine: irreversible MAO; tyramine diet','Complete:',
 'Phenelzine binds MAO {0}, so foods with {1} must be avoided.',[
 [['irreversibly',1,'S14.'],['briefly',0,'No.'],['not at all',0,'No.']],
 [['tyramine',1,'S14.'],['vitamin K',0,'Warfarin.'],['potassium',0,'No.']]],
 'MOA → diet.','Ch 55 S14'),
MD.mc('maoi-h5','b34','Phenelzine diet teaching needing correction','Which statement needs more teaching?',[
 ['"Pepperoni pizza is fine for me."',1,'Tyramine (Std).'],
 ['"I will eat fresh meats."',0,'Correct.'],
 ['"I will avoid draft beer."',0,'Correct.'],
 ['"I will check labels for soy."',0,'Correct.']],
 'Find the unsafe choice.','Ch 55 S14; Std')],
hg:[
MD.hg('maoi-g1','b34','Hold phenelzine: hypertensive crisis',{who:'Ms. Tull, 52 · depression',med:'Phenelzine 15 mg PO',data:[['BP','210/118 mm Hg','H'],['Headache','Occipital, severe','H'],['Ate','Aged cheese','H']],note:''},0,[
 'Hypertensive crisis (S14).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Crisis = hold.','Ch 55 S14'),
MD.hg('maoi-g2','b35','Hold bupropion: seizure',{who:'Mr. Ure, 29 · smoking cessation',med:'Bupropion SR 150 mg PO',data:[['Event','Seizure 1 h ago','H'],['BP','130/84 mm Hg'],['Mood','Stable']],note:''},0,[
 'Seizures (S15).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Seizure = hold.','Ch 55 S15'),
MD.hg('maoi-g3','b34','Clarify phenelzine pre-elective surgery',{who:'Ms. Vos, 60 · elective knee surgery tomorrow',med:'Phenelzine 15 mg PO',data:[['Surgery','Elective, tomorrow','H'],['BP','128/78 mm Hg'],['Mood','Stable']],note:''},3,[
 'Needs plan.',
 'No elective surgery (S14).',
 'Not enough.',
 'Clarify.'],'MAOI + surgery = clarify.','Ch 55 S14'),
MD.hg('maoi-g4','b35','Give + monitor bupropion restless',{who:'Mr. Wolf, 33 · depression',med:'Bupropion XL 150 mg PO',data:[['Restless','Mild','H'],['Seizure hx','None'],['BP','124/80 mm Hg']],note:''},2,[
 'Expected.',
 'Needs follow-up.',
 'Give; monitor (S15).',
 'Fine.'],'Expected = give and monitor.','Ch 55 S15'),
MD.hg('maoi-g5','b34','Hold lithium: level 1.8',{who:'Ms. Xu, 38 · bipolar',med:'Lithium 300 mg PO',data:[['Lithium','1.8 mEq/L (0.6 to 1.2)','H'],['Tremor','Coarse','H'],['Diarrhea','Yes']],note:''},0,[
 'Above 1.5 (S16).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Toxic level = hold.','Ch 55 S16; Std')]},

/* ===================== ANTIPSYCHOTICS ===================== */
{id:'apsy',ch:'51',name:'Antipsychotics',drugs:'Haloperidol, chlorpromazine (first generation) · clozapine (second generation)',src:'Ch 56 S8–15 (master guide)',
card:{act:'<b>Haloperidol:</b> typical; blocks postsynaptic dopamine receptors <span class=s>S8</span>. <b>Use (#29):</b> acute psychosis, chronic schizophrenia, Tourette syndrome; better for positive symptoms; not for dementia psychosis <span class=s>S8</span>. <b>Clozapine:</b> atypical; lower EPS/TD; schizophrenia; negative symptoms <span class=s>S5, S11</span>.',
 nurse:['Acute: IM + hospital; controlled 48–72 h then PO; maintenance once daily at bedtime <span class=s>S14</span>','<b>Haloperidol AE (#30):</b> EPS (TD, dystonia, akathisia, parkinsonism), NMS, QT prolongation <span class=s>S10</span> <b class=std>Std</b>','<b>Clozapine AE (#31):</b> agranulocytosis, seizures, myocarditis, MI, ECG changes, severe constipation, hyperglycemia, weight gain <span class=s>S11</span>','Clozapine: ANC monitoring <b class=std>Std</b>'],
 hold:['NMS: fever, rigidity, confusion → hold, report <span class=s>S10</span>','Clozapine: ANC low or fever/sore throat → hold <span class=s>S11</span> <b class=std>Std</b>','Clozapine: chest pain, tachycardia → myocarditis <span class=s>S11</span>','Acute dystonia → report; anticholinergic per order <b class=std>Std</b>'],
 ae:['Haloperidol: TD, dystonia, akathisia, parkinsonism, NMS <span class=s>S10</span>; death in elderly dementia <span class=s>S8</span>; newborn EPS <span class=s>S9</span>','Clozapine: agranulocytosis, seizures, myocarditis, constipation, weight gain, hyperglycemia <span class=s>S11</span>'],
 teach:['Take daily; relapse high if stopped <span class=s>S15</span>','Report fever, sore throat (clozapine) <b class=std>Std</b>','Fiber and fluids (clozapine) <span class=s>S11</span>','Report movements of lips/tongue <span class=s>S10</span>']},
basics:[
MD.mc('apsy-b1','b29','Haloperidol use: acute psychosis, Tourette','Which condition is haloperidol used for?',[
 ['Tourette syndrome',1,'S8.'],
 ['Dementia-related psychosis',0,'Not approved (S8).'],
 ['Depression',0,'No.'],
 ['ADHD',0,'No.']],
 'Know approved uses.','Ch 56 S8'),
MD.mc('apsy-b2','b30','Haloperidol AE: tardive dyskinesia','Lip smacking and tongue protrusion on haloperidol are:',[
 ['Tardive dyskinesia',1,'S10.'],
 ['Akathisia',0,'Restlessness.'],
 ['Dystonia',0,'Twisting.'],
 ['NMS',0,'Fever, rigidity.']],
 'Name the EPS.','Ch 56 S10'),
MD.mc('apsy-b3','b31','Clozapine AE: agranulocytosis','Which clozapine adverse effect is fatal?',[
 ['Agranulocytosis',1,'S11.'],
 ['Gingival hyperplasia',0,'No.'],
 ['Hypotension only',0,'No.'],
 ['Photophobia',0,'No.']],
 'Clozapine = blood.','Ch 56 S11'),
MD.mc('apsy-b4','b31','Clozapine AE: severe constipation','Which teaching addresses clozapine?',[
 ['Report no bowel movement in several days',1,'S11.'],
 ['Avoid cheese',0,'MAOI.'],
 ['Use sunscreen',0,'Doxy.'],
 ['Take with milk',0,'No.']],
 'GI risk.','Ch 56 S11'),
MD.mc('apsy-b5','b29','Haloperidol: positive symptoms','Haloperidol is more effective for:',[
 ['Hallucinations and delusions',1,'Positive symptoms (S8).'],
 ['Anhedonia',0,'Negative.'],
 ['Avolition',0,'Negative.'],
 ['Blunted affect',0,'Negative.']],
 'Typical = positive.','Ch 56 S6, S8')],
hard:[
MD.sata('apsy-h1','b31','Clozapine side effects','Which are clozapine adverse effects?',[
 ['Seizures',1,'S11.'],['Myocarditis',1,'S11.'],['Hyperglycemia',1,'S11.'],['Weight gain',1,'S11.'],['Severe constipation',1,'S11.'],['Gingival hyperplasia',0,'Phenytoin.'],['Hypertensive crisis',0,'MAOI.']],
 'S11 list.','Ch 56 S11'),
MD.mx('apsy-h2','b30','Haloperidol EPS identification','Name the effect.',
 ['Akathisia','Dystonia','Parkinsonism','NMS'],[
 ['Cannot sit still, paces',0,'S10.'],
 ['Neck twisted, eyes rolled up',1,'S10.'],
 ['Shuffling gait, drooling',2,'S10.'],
 ['Temp 40 °C (104 °F), rigid, confused',3,'S10.']],
 'Match picture to name.','Ch 56 S10','Finding'),
MD.mc('apsy-h3','b29','Haloperidol: not for dementia psychosis (black box)','Which order should be questioned?',[
 ['Haloperidol for dementia psychosis, age 84',1,'Black box (S8).'],
 ['Haloperidol IM for acute psychosis',0,'S14.'],
 ['Haloperidol for Tourette',0,'S8.'],
 ['Haloperidol at bedtime maintenance',0,'S14.']],
 'Black box population.','Ch 56 S8'),
MD.cz('apsy-h4','b29','Haloperidol acute: IM, 48–72 h then PO','Complete:',
 'Acute psychosis may need {0}; symptoms are controlled in {1}.',[
 [['IM haloperidol and hospitalization',1,'S14.'],['outpatient only',0,'No.'],['oral only',0,'No.']],
 [['48 to 72 hours',1,'S14.'],['2 weeks',0,'No.'],['1 hour',0,'No.']]],
 'Timeline.','Ch 56 S14'),
MD.mc('apsy-h5','b30','NMS priority','Mr. Yates on haloperidol: temp 40.1 °C (104.2 °F), rigid, confused. Priority?',[
 ['Hold it; notify the provider',1,'NMS (S10).'],
 ['Give PRN haloperidol',0,'Worsens.'],
 ['Apply a cooling blanket only',0,'Incomplete.'],
 ['Recheck in 4 hours',0,'Delay.']],
 'NMS = emergency.','Ch 56 S10')],
hg:[
MD.hg('apsy-g1','b31','Hold clozapine: low ANC',{who:'Ms. Zorn, 30 · schizophrenia',med:'Clozapine 200 mg PO',data:[['ANC','900/mm³ (1,500 to 8,000)','L'],['Temp','38.5 °C (101.3 °F)','H'],['Throat','Sore','H']],note:''},0,[
 'Agranulocytosis (S11; Std).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Low ANC = hold.','Ch 56 S11; Std'),
MD.hg('apsy-g2','b30','Hold haloperidol: NMS',{who:'Mr. Ames, 27 · psychosis',med:'Haloperidol 5 mg PO',data:[['Temp','40 °C (104 °F)','H'],['Muscles','Rigid','H'],['CK','High','H']],note:''},0,[
 'NMS (S10).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'NMS = hold.','Ch 56 S10'),
MD.hg('apsy-g3','b29','Give haloperidol bedtime maintenance',{who:'Ms. Bell, 40 · schizophrenia',med:'Haloperidol 5 mg PO at bedtime',data:[['Movements','None abnormal'],['QTc','430 ms'],['Temp','36.8 °C (98.2 °F)']],note:''},1,[
 'No reason.',
 'Maintenance (S14).',
 'Nothing.',
 'Fine.'],'Normal = give.','Ch 56 S14'),
MD.hg('apsy-g4','b31','Give + monitor clozapine: constipation 2 days',{who:'Mr. Cole, 35 · schizophrenia',med:'Clozapine 300 mg PO',data:[['BM','2 days ago'],['ANC','2,400/mm³'],['Abdomen','Soft']],note:''},2,[
 'No hold criteria.',
 'Constipation risk (S11).',
 'Give; bowel regimen.',
 'Fine.'],'Watch bowels.','Ch 56 S11'),
MD.hg('apsy-g5','b29','Clarify haloperidol for dementia agitation',{who:'Ms. Dunn, 88 · dementia',med:'Haloperidol 2 mg PO BID',data:[['Dx','Dementia-related psychosis','H'],['QTc','450 ms'],['Falls','2 this week']],note:''},3,[
 'Needs plan.',
 'Black box (S8).',
 'Not enough.',
 'Clarify.'],'Black box population = clarify.','Ch 56 S8')]},

/* ===================== ADHD STIMULANTS ===================== */
{id:'stim',ch:'51',name:'ADHD & narcolepsy drugs',drugs:'Dextroamphetamine · methylphenidate · atomoxetine · guanfacine · sodium oxybate',src:'Ch 57 S7–11; Ch 58 S4',
card:{act:'<b>Dextroamphetamine:</b> releases NE; increases NE, dopamine, serotonin <span class=s>S8</span>. <b>Methylphenidate:</b> blocks NE and dopamine reuptake <span class=s>S10</span>. Both Schedule II; ADHD, narcolepsy. <b>Atomoxetine:</b> not controlled, second-line <span class=s>S11</span>. <b>Guanfacine:</b> lowers BP/HR <span class=s>S11</span>.',
 nurse:['<b>Dextroamphetamine (#26):</b> ECG and BP before starting; tachycardia, dysrhythmias, HTN, anorexia <span class=s>S8</span>','<b>Methylphenidate monitor (#27):</b> BP/HR, weight, growth, CBC (leukopenia, anemia), sleep, skin <span class=s>S10</span> <b class=std>Std</b>','<b>Diversion (#28):</b> Schedule II; lock up, count, never share/sell <b class=std>Std</b>','Contraindicated: CV disease, drug misuse history, hyperthyroidism (MPH) <span class=s>S8, S10</span>'],
 hold:['HR above 120, chest pain, dysrhythmia → hold <span class=s>S8</span>','BP elevated → report <span class=s>S8</span>','Priapism → emergency <span class=s>S10</span>'],
 ae:['Tachycardia, HTN, dysrhythmias, anxiety, insomnia, anorexia, weight loss <span class=s>S8, S10</span>','MPH: alopecia, exfoliative dermatitis, leukopenia, anemia, priapism <span class=s>S10</span>','Black box: misuse → sudden CV death <span class=s>S8</span>'],
 teach:['Take in the morning <b class=std>Std</b>','Lock up; do not share <b class=std>Std</b>','Track weight/height <b class=std>Std</b>']},
basics:[
MD.mc('stim-b1','b26','Dextroamphetamine: ECG + BP baseline','Before starting dextroamphetamine, what does the nurse obtain?',[
 ['ECG and blood pressure',1,'S8.'],
 ['Liver biopsy',0,'No.'],
 ['Lithium level',0,'No.'],
 ['Audiogram',0,'No.']],
 'CV baseline.','Ch 57 S8'),
MD.mc('stim-b2','b26','Dextroamphetamine AE: dysrhythmias','Which finding is an adverse effect of dextroamphetamine?',[
 ['Cardiac dysrhythmias',1,'S9.'],
 ['Increased appetite',0,'Anorexia.'],
 ['Respiratory depression',0,'No.'],
 ['Sedation',0,'No.']],
 'Stimulant = heart.','Ch 57 S9'),
MD.mc('stim-b3','b27','Methylphenidate monitor: growth/weight','For Eli, 9, on methylphenidate, what is tracked each visit?',[
 ['Height and weight',1,'Weight loss (S10); growth (Std).'],
 ['Hearing',0,'No.'],
 ['Vision only',0,'No.'],
 ['Lithium level',0,'No.']],
 'Appetite suppression.','Ch 57 S10; Std'),
MD.mc('stim-b4','b28','Methylphenidate diversion: lock up meds','Which statement shows understanding of diversion prevention?',[
 ['"I keep it locked and count the pills."',1,'Std.'],
 ['"I share it with his brother."',0,'Diversion.'],
 ['"I keep it in his backpack."',0,'Risk.'],
 ['"I sell extras."',0,'Illegal.']],
 'Schedule II safety.','Std; Ch 57 S10'),
MD.mc('stim-b5','b27','Methylphenidate monitor: CBC','Which lab is monitored on methylphenidate?',[
 ['CBC',1,'Leukopenia, anemia (S10).'],
 ['Lipase',0,'Valproate.'],
 ['TSH only',0,'No.'],
 ['ANC for clozapine',0,'No.']],
 'Blood effects.','Ch 57 S10')],
hard:[
MD.sata('stim-h1','b27','Methylphenidate monitoring','What does the nurse monitor?',[
 ['BP and HR',1,'S10.'],['Weight',1,'S10.'],['CBC',1,'S10.'],['Sleep',1,'Insomnia (S10).'],['Skin',1,'Dermatitis (S10).'],['Lithium level',0,'No.'],['Tyramine intake',0,'No.']],
 'S10 list.','Ch 57 S10'),
MD.mx('stim-h2','b26','Stimulant vs non-stimulant','Specify drug.',
 ['Dextroamphetamine','Methylphenidate','Atomoxetine'],[
 ['Releases NE',0,'S8.'],
 ['Blocks NE/DA reuptake; priapism',1,'S10.'],
 ['Not controlled, 2nd line',2,'S11.'],
 ['Black box: SI in youth',2,'S11.'],
 ['Black box: misuse → CV death',0,'S8.']],
 'Know the differences.','Ch 57 S8–11','Feature'),
MD.mc('stim-h3','b28','Diversion signs: early refills, lost Rx','Which finding suggests diversion?',[
 ['Repeated early refills',1,'Std.'],
 ['Better grades this term',0,'Expected.'],
 ['Weight loss of 1 kg',0,'AE.'],
 ['Insomnia most nights',0,'AE.']],
 'Behavioral red flag.','Std; Ch 58 S4'),
MD.cz('stim-h4','b26','Dextroamphetamine teaching: AM, CV symptoms','Complete:',
 'Take dextroamphetamine {0} and report {1}.',[
 [['in the morning',1,'Std.'],['at bedtime',0,'Insomnia.'],['with alcohol',0,'No.']],
 [['palpitations or chest pain',1,'S8.'],['increased appetite',0,'No.'],['drowsiness',0,'No.']]],
 'Timing + red flag.','Ch 57 S8; Std'),
MD.mc('stim-h5','b26','Dextroamphetamine contraindicated: CV disease, drug misuse','Which client should not receive dextroamphetamine?',[
 ['Client with uncontrolled hypertension',1,'S8.'],
 ['Child with ADHD',0,'Indication.'],
 ['Adult with narcolepsy',0,'Indication.'],
 ['Client with asthma',0,'Not listed.']],
 'CV contraindication.','Ch 57 S8')],
hg:[
MD.hg('stim-g1','b26','Hold dextroamphetamine: HR 130',{who:'Sam, 12 · ADHD',med:'Dextroamphetamine 10 mg PO',data:[['HR','130/min','H'],['BP','140/90 mm Hg','H'],['Chest','Palpitations','H']],note:''},0,[
 'CV effects (S8).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'CV = hold.','Ch 57 S8'),
MD.hg('stim-g2','b27','Give methylphenidate AM',{who:'Ava, 10 · ADHD',med:'Methylphenidate 10 mg PO 0700',data:[['HR','88/min'],['BP','104/66 mm Hg'],['Weight','Stable']],note:''},1,[
 'No reason.',
 'Normal (S10).',
 'Nothing.',
 'Fine.'],'Normal = give.','Ch 57 S10'),
MD.hg('stim-g3','b27','Give + monitor methylphenidate weight loss',{who:'Leo, 8 · ADHD',med:'Methylphenidate 10 mg PO',data:[['Weight','−1.5 kg in 2 months','H'],['HR','92/min'],['BP','106/68 mm Hg']],note:''},2,[
 'Not a hold.',
 'Weight loss (S10).',
 'Give; nutrition plan.',
 'Fine.'],'Expected AE = monitor.','Ch 57 S10'),
MD.hg('stim-g4','b28','Clarify methylphenidate early refill',{who:'Mr. Mays, 24 · ADHD',med:'Methylphenidate 20 mg PO (refill requested day 18 of 30)',data:[['Refill','Early, 3rd time','H'],['HR','90/min'],['BP','122/78 mm Hg']],note:''},3,[
 'Needs plan.',
 'Possible diversion (Std).',
 'Not enough.',
 'Clarify with provider.'],'Diversion signs = clarify.','Std'),
MD.hg('stim-g5','b27','Hold methylphenidate: WBC low',{who:'Nia, 11 · ADHD',med:'Methylphenidate 18 mg PO',data:[['WBC','2,800/mm³ (5,000 to 10,000)','L'],['Temp','38.3 °C (100.9 °F)','H'],['Throat','Sore']],note:''},0,[
 'Leukopenia (S10).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Low WBC = hold.','Ch 57 S10')]},

/* ===================== ALCOHOL USE DISORDER ===================== */
{id:'etoh',ch:'51',name:'Alcohol use disorder drugs',drugs:'Chlordiazepoxide (benzo) · disulfiram · naltrexone',src:'Ch 58 S11–12 (master guide); Ch 54 S16',
card:{act:'<b>Chlordiazepoxide (#21):</b> benzo prototype for acute EtOH withdrawal: tremors, agitation, delirium tremens; sedation + anticonvulsant <span class=s>S11</span>. <b>Disulfiram MOA (#23):</b> inhibits aldehyde dehydrogenase → acetaldehyde builds 5–10× <span class=s>S12</span>. Does not reduce craving.',
 nurse:['<b>Not with chlordiazepoxide (#20):</b> opioids (black box), alcohol, other CNS depressants <span class=s>S11</span>; Ch 54 S16','<b>Disulfiram side effects (#22):</b> with alcohol: sweating, N/V, blurred vision, confusion, chest pain, dysrhythmias, CV collapse <span class=s>S12</span>','Black box: not within 12 h of alcohol; never without consent; avoid in cardiac disease <span class=s>S12</span>','Disulfiram lasts 1–2 weeks <span class=s>S12</span>'],
 hold:['Disulfiram: alcohol in last 12 h → hold <span class=s>S12</span>','Chlordiazepoxide: RR low, oversedation → hold <span class=s>Ch 54 S16</span>'],
 ae:['Chlordiazepoxide: sedation, lethargy, disorientation <span class=s>S11</span>','Disulfiram–alcohol reaction as above <span class=s>S12</span>'],
 teach:['Disulfiram: avoid hidden alcohol: mouthwash, cold medicine, sanitizer, perfume <span class=s>S12</span>','No alcohol/opioids with chlordiazepoxide <span class=s>S11</span>']},
basics:[
MD.mc('etoh-b1','b23','Disulfiram MOA: inhibits aldehyde dehydrogenase','How does disulfiram work?',[
 ['Blocks aldehyde dehydrogenase',1,'S12.'],
 ['Reduces cravings',0,'Does not (S12).'],
 ['Blocks opioid receptors',0,'Naltrexone.'],
 ['Enhances GABA',0,'Benzo.']],
 'Know the enzyme.','Ch 58 S12'),
MD.mc('etoh-b2','b20','Chlordiazepoxide: no opioids','Which drug must not be combined with chlordiazepoxide?',[
 ['Oxycodone',1,'Black box (S11).'],
 ['Thiamine',0,'Safe.'],
 ['Folic acid',0,'Safe.'],
 ['Multivitamin',0,'Safe.']],
 'Benzo + opioid.','Ch 58 S11'),
MD.mc('etoh-b3','b21','Chlordiazepoxide for withdrawal: tremors, DTs','Why is chlordiazepoxide given 24 h after last drink?',[
 ['Prevent DTs and seizures',1,'S11.'],
 ['Cause aversion to alcohol',0,'Disulfiram.'],
 ['Block opioid euphoria',0,'Naltrexone.'],
 ['Reverse intoxication',0,'No.']],
 'Withdrawal tx.','Ch 58 S11'),
MD.mc('etoh-b4','b22','Disulfiram reaction: why — acetaldehyde','Why does alcohol on disulfiram cause flushing and vomiting?',[
 ['Acetaldehyde accumulates',1,'S12.'],
 ['Allergy',0,'No.'],
 ['Hypoglycemia',0,'No.'],
 ['Serotonin syndrome',0,'No.']],
 'Why = acetaldehyde.','Ch 58 S12'),
MD.mc('etoh-b5','b22','Disulfiram: avoid hidden alcohol (mouthwash)','Which product should be avoided on disulfiram?',[
 ['Alcohol-based mouthwash',1,'S12.'],
 ['Fluoride toothpaste',0,'Safe.'],
 ['Plain water',0,'Safe.'],
 ['Fresh fruit',0,'Safe.']],
 'Hidden alcohol.','Ch 58 S12')],
hard:[
MD.sata('etoh-h1','b22','Disulfiram–alcohol reaction signs','Which findings indicate a disulfiram–alcohol reaction?',[
 ['Sweating',1,'S12.'],['Nausea and vomiting',1,'S12.'],['Blurred vision',1,'S12.'],['Chest pain',1,'S12.'],['Dysrhythmias',1,'S12.'],['Bradypnea from opioid',0,'No.'],['Gingival hyperplasia',0,'No.']],
 'S12 list.','Ch 58 S12'),
MD.mx('etoh-h2','b20','Chlordiazepoxide combos','Specify safety.',
 ['Avoid','Safe'],[
 ['Alcohol',0,'S11.'],
 ['Morphine',0,'S11.'],
 ['Thiamine',1,'Std.'],
 ['Zolpidem',0,'Depressant.'],
 ['Folic acid',1,'Std.']],
 'CNS depressants.','Ch 58 S11','Item'),
MD.mc('etoh-h3','b23','Disulfiram: 12 h rule, consent','Which order should be questioned?',[
 ['Disulfiram to client who drank 4 hours ago',1,'Not within 12 h (S12).'],
 ['Disulfiram after informed consent, sober 3 days',0,'OK.'],
 ['Thiamine before glucose',0,'Std.'],
 ['Chlordiazepoxide for withdrawal',0,'S11.']],
 'Black box timing.','Ch 58 S12'),
MD.cz('etoh-h4','b21','Chlordiazepoxide: sedation + anticonvulsant','Complete:',
 'Chlordiazepoxide prevents DTs through {0} and {1} effects.',[
 [['sedative',1,'S11.'],['stimulant',0,'No.'],['aversive',0,'No.']],
 [['anticonvulsant',1,'S11.'],['antiemetic',0,'No.'],['antibiotic',0,'No.']]],
 'Two effects.','Ch 58 S11'),
MD.mc('etoh-h5','b23','Disulfiram does not reduce cravings','Which statement needs more teaching?',[
 ['"Disulfiram will take away my urge to drink."',1,'Does not reduce cravings (S12).'],
 ['"I will avoid mouthwash with alcohol."',0,'Correct.'],
 ['"It lasts up to 2 weeks."',0,'Correct.'],
 ['"I agreed to take it."',0,'Consent.']],
 'Misconception.','Ch 58 S12')],
hg:[
MD.hg('etoh-g1','b21','Give chlordiazepoxide: withdrawal',{who:'Mr. Ochoa, 50 · EtOH withdrawal',med:'Chlordiazepoxide 50 mg PO',data:[['CIWA','18','H'],['Tremor','Yes','H'],['RR','18/min']],note:''},2,[
 'Indicated.',
 'Needs reassessment.',
 'Give; reassess CIWA (S11).',
 'Fine.'],'Withdrawal = give and monitor.','Ch 58 S11'),
MD.hg('etoh-g2','b23','Hold disulfiram: drank 6 h ago',{who:'Ms. Pike, 44 · AUD',med:'Disulfiram 250 mg PO',data:[['Last drink','6 h ago','H'],['BAL','0.04%','H'],['HR','88/min']],note:''},0,[
 '12 h rule (S12).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Recent alcohol = hold.','Ch 58 S12'),
MD.hg('etoh-g3','b20','Hold chlordiazepoxide: RR 9 + opioid',{who:'Mr. Quan, 58 · withdrawal',med:'Chlordiazepoxide 25 mg PO',data:[['RR','9/min','L'],['Also','Oxycodone 2 h ago','H'],['LOC','Drowsy']],note:''},0,[
 'Black box (S11).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Opioid combo = hold.','Ch 58 S11'),
MD.hg('etoh-g4','b23','Clarify disulfiram: cardiac disease',{who:'Mr. Ray, 62 · AUD, HF',med:'Disulfiram 250 mg PO',data:[['EF','30%','L'],['Last drink','5 days'],['Consent','Yes']],note:''},3,[
 'Needs plan.',
 'Avoid in cardiac disease (S12).',
 'Not enough.',
 'Clarify.'],'Cardiac = clarify.','Ch 58 S12'),
MD.hg('etoh-g5','b22','Give disulfiram sober, consented',{who:'Ms. Shaw, 39 · AUD',med:'Disulfiram 250 mg PO',data:[['Last drink','4 days'],['Consent','Signed'],['ECG','Normal']],note:''},1,[
 'No reason.',
 'Criteria met (S12).',
 'Nothing.',
 'Fine.'],'Criteria met = give.','Ch 58 S12')]},

/* ===================== OPIOID OVERDOSE & DEPENDENCE ===================== */
{id:'opi',ch:'51',name:'Opioid overdose & dependence drugs',drugs:'Naloxone · methadone · buprenorphine · buprenorphine/naloxone · naltrexone · clonidine',src:'Ch 58 S3, S13–15 (master guide)',
card:{act:'<b>Naloxone (#19):</b> opioid antagonist; reverses sedation and respiratory depression <span class=s>S3, S15</span>. <b>Methadone:</b> full agonist; reduces cravings <span class=s>S13</span>. <b>Buprenorphine:</b> agonist/antagonist, SL <span class=s>S14</span>. <b>Naltrexone:</b> pure antagonist <span class=s>S14</span>. <b>Clonidine:</b> autonomic withdrawal symptoms <b class=std>Std</b>.',
 nurse:['<b>Naloxone intended effect:</b> RR and LOC return <span class=s>S15</span>; short-acting → repeat doses <b class=std>Std</b>; may cause withdrawal','<b>Meds for withdrawal/dependence (#24):</b> methadone, buprenorphine, bup/naloxone, naltrexone, clonidine <span class=s>S13–14</span>','<b>Methadone cardiac (#25):</b> QT prolongation, torsades <span class=s>S13</span>; ECG; K/Mg <b class=std>Std</b>','Naltrexone: LFTs <span class=s>S14</span>'],
 hold:['Methadone: QTc above 500 or syncope → hold <span class=s>S13</span> <b class=std>Std</b>','Buprenorphine with CNS depressants → hold <span class=s>S14</span>','Naltrexone: high LFTs → hold <span class=s>S14</span>'],
 ae:['Methadone: QT prolongation, respiratory depression <span class=s>S13</span>','Buprenorphine: respiratory depression <span class=s>S14</span>','Naltrexone: hepatocellular injury <span class=s>S14</span>','Naloxone: withdrawal <b class=std>Std</b>'],
 teach:['Bup: dissolve under tongue <span class=s>S14</span>','Methadone: report palpitations, fainting <span class=s>S13</span>','Carry naloxone <b class=std>Std</b>']},
basics:[
MD.mc('opi-b1','b19','Naloxone intended effect: RR improves','After naloxone, which finding shows the intended effect?',[
 ['RR rises from 6 to 14/min',1,'S15.'],
 ['Pupils constrict',0,'Opioid effect.'],
 ['Pain relief',0,'Reverses analgesia.'],
 ['Sleep',0,'No.']],
 'Reversal = breathing.','Ch 58 S3, S15'),
MD.mc('opi-b2','b25','Methadone cardiac: QT prolongation','Methadone cardiac risk?',[
 ['QT prolongation',1,'S13.'],
 ['Bradycardia only',0,'No.'],
 ['HTN crisis',0,'MAOI.'],
 ['Myocarditis',0,'Clozapine.']],
 'Methadone = QT.','Ch 58 S13'),
MD.mc('opi-b3','b24','Buprenorphine: sublingual','How is buprenorphine taken?',[
 ['Dissolved under the tongue',1,'S14.'],
 ['Swallowed whole',0,'No.'],
 ['IM only',0,'No.'],
 ['Chewed',0,'No.']],
 'Route.','Ch 58 S14'),
MD.mc('opi-b4','b24','Clonidine: autonomic withdrawal symptoms','Which drug treats sweating and tachycardia in opioid withdrawal?',[
 ['Clonidine',1,'Std.'],
 ['Naloxone',0,'Causes withdrawal.'],
 ['Disulfiram',0,'Alcohol.'],
 ['Haloperidol',0,'No.']],
 'Symptom relief.','Std; Ch 58 S13–14'),
MD.mc('opi-b5','b19','Naloxone short-acting → repeat','Why monitor after naloxone?',[
 ['Naloxone wears off before many opioids',1,'Std.'],
 ['It causes respiratory depression',0,'No.'],
 ['It causes HTN crisis',0,'No.'],
 ['It is long-acting',0,'No.']],
 'Duration mismatch.','Std; Ch 58 S15')],
hard:[
MD.sata('opi-h1','b24','Meds for opioid dependence/withdrawal','Which drugs treat opioid dependence or withdrawal?',[
 ['Methadone',1,'S13.'],['Buprenorphine',1,'S14.'],['Bup/naloxone',1,'S14.'],['Naltrexone',1,'S14.'],['Clonidine',1,'Std.'],['Disulfiram',0,'Alcohol.'],['Flumazenil',0,'Benzo.']],
 'Know the list.','Ch 58 S13–14'),
MD.mx('opi-h2','b24','Opioid dependence drug types','Specify type.',
 ['Full agonist','Agonist/antagonist','Pure antagonist'],[
 ['Methadone',0,'S13.'],
 ['Buprenorphine',1,'S14.'],
 ['Naltrexone',2,'S14.'],
 ['Naloxone',2,'S15.']],
 'Receptor action.','Ch 58 S13–15','Drug'),
MD.mc('opi-h3','b25','Methadone + low K → QT risk','Which finding increases methadone cardiac risk?',[
 ['Potassium 3.0 mEq/L (3.5 to 5.0)',1,'Std; QT.'],
 ['Sodium 140',0,'Normal.'],
 ['Glucose 90',0,'Normal.'],
 ['Hgb 14',0,'Normal.']],
 'Electrolytes + QT.','Ch 58 S13; Std'),
MD.cz('opi-h4','b19','Naloxone: reverses respiratory depression; may cause withdrawal','Complete:',
 'Naloxone reverses {0} but may cause {1}.',[
 [['respiratory depression',1,'S15.'],['alcohol intoxication',0,'No.'],['benzo overdose',0,'Flumazenil.']],
 [['withdrawal',1,'Std.'],['QT prolongation',0,'Methadone.'],['hypertensive crisis',0,'MAOI.']]],
 'Effect + consequence.','Ch 58 S15; Std'),
MD.mc('opi-h5','b24','Bup/naloxone may precipitate withdrawal if actively using','Why wait to start buprenorphine/naloxone?',[
 ['It can precipitate withdrawal',1,'S14.'],
 ['It is slow to absorb',0,'No.'],
 ['It causes hypertension',0,'No.'],
 ['It needs LFTs first',0,'Naltrexone.']],
 'Timing.','Ch 58 S14')],
hg:[
MD.hg('opi-g1','b19','Give naloxone: RR 6',{who:'Mr. Tran, 30 · found unresponsive',med:'Naloxone 0.4 mg IV',data:[['RR','6/min','L'],['Pupils','Pinpoint','H'],['SpO₂','82%','L']],note:''},2,[
 'Needs reversal.',
 'Needs monitoring.',
 'Give; monitor for re-sedation (S15; Std).',
 'Fine.'],'OD = give and monitor.','Ch 58 S15'),
MD.hg('opi-g2','b25','Hold methadone: QTc 520',{who:'Ms. Uhl, 42 · OUD',med:'Methadone 80 mg PO',data:[['QTc','520 ms','H'],['K⁺','3.1 mEq/L (3.5 to 5.0)','L'],['Syncope','Yesterday','H']],note:''},0,[
 'QT risk (S13).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Long QT = hold.','Ch 58 S13'),
MD.hg('opi-g3','b24','Hold naltrexone: LFTs high',{who:'Mr. Vick, 37 · OUD',med:'Naltrexone 50 mg PO',data:[['ALT','260 units/L (7 to 56)','H'],['Jaundice','Mild','H'],['Last opioid','14 days']],note:''},0,[
 'Hepatocellular injury (S14).',
 'Unsafe.',
 'Hold.',
 'Hold.'],'Liver = hold.','Ch 58 S14'),
MD.hg('opi-g4','b24','Clarify bup/naloxone: used heroin 2 h ago',{who:'Ms. West, 28 · OUD',med:'Buprenorphine/naloxone 8/2 mg SL',data:[['Last use','2 h ago','H'],['COWS','2'],['RR','14/min']],note:''},3,[
 'Needs plan.',
 'Precipitated withdrawal (S14).',
 'Not enough.',
 'Clarify timing.'],'Active use = clarify.','Ch 58 S14'),
MD.hg('opi-g5','b25','Give methadone: QTc normal',{who:'Mr. Yu, 45 · OUD',med:'Methadone 60 mg PO',data:[['QTc','420 ms'],['K⁺','4.2 mEq/L'],['RR','16/min']],note:''},1,[
 'No reason.',
 'Normal (S13).',
 'Nothing.',
 'Fine.'],'Normal = give.','Ch 58 S13')]}
);
MEDS.filter(c=>c.ch==='51').forEach(c=>XQ.push(...c.basics,...c.hard,...c.hg));
