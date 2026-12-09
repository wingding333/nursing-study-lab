/* Slot '51' — Psych & Substance: Ch 54–58. Blueprint #19–37, then the rest of the decks.
   S = slide number. Ch 58 slides were not provided: its numbers come from the master study guide.
   Std = standard nursing knowledge (not on slides). */
G.push(
{id:'b19',ch:'51',bp:19,title:'#19 Naloxone: intended effect',region:'brain',slides:'Ch 58: 3, 15',
kc:'Opioid antidote. Intended effect: reverse opioid respiratory depression (the usual cause of opioid death). Short-acting, so monitor and repeat.',
body:`
<h4>Learn it <span class=s>Ch 58 S3, 15</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> Opioids (morphine, fentanyl, heroin) sit on <b>mu opioid receptors</b>. Some of those receptors are in the brainstem center that sets your breathing rate. Too much opioid turns that center down: breaths get slow and shallow, oxygen falls, and the person can stop breathing. That is why opioid overdoses kill <span class=s>S15</span>.</p>
<p><b class=hook>How naloxone fixes it.</b> Think of the receptor as a parking spot. Naloxone is a bigger car that grabs the spot more tightly than the opioid, shoves the opioid out, and then just sits there <b>without turning anything on</b> (a pure antagonist) <b class=std>Std</b>. Breathing control comes back within minutes. That is the intended effect: <b>breathing and alertness return</b>.</p>
<p><b class=hook>Why everything else follows.</b></p>
<ul><li><b>It only works on opioids.</b> Benzodiazepines and alcohol use a different receptor (GABA), so naloxone does nothing for them. Benzodiazepine antidote = flumazenil.</li>
<li><b>It wears off first.</b> Naloxone lasts about 30–90 min; many opioids last longer <b class=std>Std</b>. When naloxone leaves the spot, the opioid that is still in the blood parks again → sleepy and slow breathing again. So: keep monitoring, repeat doses.</li>
<li><b>Opioid-dependent person = instant withdrawal.</b> All receptors emptied at once → sweating, vomiting, agitation, fast heart rate. A post-op client also loses pain control. That is a side effect, not the goal.</li></ul>
<p><b class=hook>How the exam asks it.</b> A client on a morphine PCA after surgery has a respiratory rate of 6/min and is hard to arouse. The nurse gives naloxone. <i>Which finding shows the drug had its intended effect?</i></p>
<p><i>Reasoning:</i> the goal is reversal of respiratory depression, so pick <b>respiratory rate up to 14/min and the client opens eyes to voice</b>. "Pain is relieved" is backwards (pain usually returns). "Pupils dilate" or "client becomes agitated" are withdrawal signs, not the target.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Naloxone treats pain" or "treats withdrawal." It can <b>cause</b> withdrawal and pain.</li><li>"One dose and the client is safe." It is short-acting; sedation can come back.</li><li>Naloxone for a benzodiazepine or alcohol overdose. Wrong receptor.</li></ul></div>
<h4>Recall detail</h4>
<h4>Effect <span class=s>Ch 58 S3, 15</span></h4>
<ul><li><b>Antidote for opioids</b>.</li><li>Opioid deaths are mostly from <b>respiratory depression</b>; reversing it is the goal.</li><li>Suspected opioid overdose in the ED → naloxone.</li></ul>
<h4>Nursing <b class=std>Std</b></h4>
<ul><li>Success = <b>respiratory rate and arousal improve</b>.</li><li>Support the airway first or at the same time.</li><li>Wears off before many opioids: <b>sedation can return</b>; repeat every 2–3 min as needed and keep monitoring.</li><li>Sudden withdrawal (agitation, vomiting, sweating, tachycardia, pain returns).</li><li>Does not reverse benzodiazepines (that is <b>flumazenil</b> <span class=s>Ch 54 S16</span>) or alcohol.</li><li>Community kit: call 911 even if the person wakes.</li></ul>
`},

{id:'b20',ch:'51',bp:20,title:'#20 Chlordiazepoxide: what not to take with it',region:'brain',slides:'Ch 58: 11 · Ch 54: 14–16',
kc:'No alcohol, no opioids (boxed warning: respiratory depression), no other CNS depressants.',
body:`
<h4>Learn it <span class=s>Ch 54 S14–16</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> The brain has a gas pedal (excitatory signals like glutamate and norepinephrine) and a brake (<b>GABA</b>, the main calming signal). Anxiety and alcohol withdrawal are both "too much gas, not enough brake."</p>
<p><b class=hook>How the drug works.</b> Chlordiazepoxide is a benzodiazepine. It does not make GABA itself; it makes every GABA signal <b>press the brake harder</b> <span class=s>Ch 54 S16</span>. Alone, that has a wide safety margin.</p>
<p><b class=hook>Why the "do not combine" list exists.</b> Alcohol, opioids, sleep drugs, sedating antihistamines and muscle relaxants are all <b>more feet on the same brake</b> (CNS depressants). Stack them and the brainstem slows breathing → respiratory arrest. Benzodiazepines are rarely fatal alone; deaths happen <b>in combination with opioids or alcohol</b> <span class=s>Ch 54 S14</span>.</p>
<ul><li><b>Opioids</b> = boxed warning. If an opioid is truly needed, start low and go slow <span class=s>S16</span>.</li>
<li><b>Hidden depressants</b>: OTC sleep aids and allergy pills (diphenhydramine) <b class=std>Std</b>.</li>
<li><b>Conditions that already weaken breathing</b> (severe COPD, sleep apnea) or clearance (severe liver disease) are the same danger from a different direction <span class=s>S16</span>. Chlordiazepoxide is long-acting with active metabolites the liver must clear <b class=std>Std</b>.</li></ul>
<p><b class=hook>How the exam asks it.</b> A client is discharged on chlordiazepoxide. <i>Which statement shows a need for more teaching?</i> Options sound like: "I will not drink beer while on this," "I'll tell my dentist before any pain medicine," "I take an over-the-counter sleep aid with diphenhydramine at night," "I will not drive until I know how it affects me."</p>
<p><i>Reasoning:</i> ask "which one adds another depressant?" The diphenhydramine sleep aid stacks sedation, so that statement needs correcting. The others are correct teaching.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"One glass of wine is fine." Any alcohol adds CNS depression.</li><li>Thinking only prescription drugs count. OTC antihistamine sleep aids are depressants too.</li><li>Naloxone for a benzodiazepine overdose. The reversal agent is <b>flumazenil</b>.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 58 S11 · Ch 54 S15</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> Alcohol presses the brain's brake (GABA) and eases off the gas (glutamate). In heavy daily drinking the brain fights back: it <b>weakens its own brake and builds a stronger gas pedal</b> so it can function while drunk <b class=std>Std</b>. Take the alcohol away suddenly and that rebuilt brain is all gas: tremor, anxiety, sweating, fast pulse, high BP, then <b>seizures</b> and <b>delirium tremens</b> (confusion, hallucinations, autonomic storm).</p>
<p><b class=hook>How the drug fixes it.</b> Chlordiazepoxide pushes on the same GABA brake that alcohol used to push. It <b>stands in for the alcohol</b>, so the brain is not suddenly brake-less. Then the dose is <b>tapered</b> over days, letting the brain rebuild its normal brake slowly. Sedative + anticonvulsant = calms tremor and agitation and <b>prevents seizures and DTs</b> <span class=s>S11</span>.</p>
<p><b class=hook>Why everything else follows.</b></p>
<ul><li><b>For withdrawal, not intoxication.</b> Given to a client who is still drunk, it stacks on the alcohol → respiratory depression.</li>
<li><b>Sedation is the main adverse effect</b> (lethargy, disorientation) <span class=s>S11</span>, so check level of consciousness and respiratory rate before each dose; hold if oversedated.</li>
<li><b>Dose to symptoms</b> with a withdrawal scale (CIWA-Ar), then taper. Stopping it abruptly recreates the same withdrawal <b class=std>Std</b>.</li>
<li>Seizure precautions; <b>thiamine</b> for alcohol-related deficiency <b class=std>Std</b>.</li></ul>
<p><b class=hook>How the exam asks it.</b> A client admitted 30 hr after the last drink has tremors, sweating, HR 118/min and BP 166/98 mm Hg. Chlordiazepoxide is prescribed. <i>Which explanation of the purpose is correct?</i></p>
<p><i>Reasoning:</i> match the drug to the job. "Calms the withdrawal and <b>prevents seizures</b>" = chlordiazepoxide. "Reduces cravings" = naltrexone. "Makes you sick if you drink" = disulfiram. "Treats the intoxication" = wrong timing.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Giving it to reverse or treat acute intoxication.</li><li>"It keeps you from drinking long-term." It is a short-term detox drug.</li><li>Stopping all at once when symptoms settle. It is tapered.</li></ul></div>
<h4>Recall detail</h4>
<h4>Why <span class=s>Ch 58 S11</span></h4>
<ul><li>Prototype for acute alcohol withdrawal.</li><li>Helps <b>tremors, agitation, delirium tremens</b>.</li><li>Sedative <b>plus anticonvulsant</b> effect.</li><li>Prevents agitation and DTs <span class=s>Ch 54 S15</span>.</li></ul>
<h4>Side effects <span class=s>Ch 58 S11</span></h4><p>Sedation, depression, lethargy, disorientation, delirium.</p>
<h4>Nursing <b class=std>Std</b></h4>
<ul><li>Score withdrawal (CIWA-Ar) and dose to it.</li><li>Check sedation and respiratory rate before each dose.</li><li>Seizure precautions; give <b>thiamine</b> before glucose.</li><li>Taper. Severe liver disease: a shorter-acting benzodiazepine (lorazepam) is preferred.</li></ul>
`},

{id:'b22',ch:'51',bp:22,title:'#22 Disulfiram: side effects & why',region:'brain',slides:'Ch 58: 12',
kc:'With any alcohol: flushing, sweating, N/V, blurred vision, confusion, chest pain, dysrhythmias, collapse, death. Why: acetaldehyde builds up. Avoid hidden alcohol.',
body:`
<h4>Learn it <span class=s>Ch 58 S12</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> The liver breaks alcohol down in two steps: alcohol → <b>acetaldehyde</b> (a toxic chemical; it causes the flushing and nausea of a bad hangover) → acetate (harmless). Normally step 2 is fast, so acetaldehyde never builds up.</p>
<p><b class=hook>What disulfiram does to it.</b> It blocks step 2. Picture a two-lane highway where the second toll booth is closed: cars (acetaldehyde) pile up. One drink → acetaldehyde climbs <b>5–10 times</b> normal within 15–30 min <span class=s>S12</span>.</p>
<p><b class=hook>Why each side effect happens.</b></p>
<ul><li>Acetaldehyde widens blood vessels → <b>flushing, throbbing headache, sweating</b>, and a BP drop that makes the heart race <b class=std>Std</b>.</li>
<li>It irritates the gut and brain → <b>nausea, vomiting, blurred vision, confusion</b> <span class=s>S12</span>.</li>
<li>A big reaction strains the heart → <b>chest pain, dysrhythmias, collapse, MI, death</b> <span class=s>S12</span>. That is why it is avoided in cardiac disease.</li>
<li><b>Any</b> ethanol triggers it, even through skin or mouth: mouthwash, cough syrup, hand sanitizer, perfume <span class=s>S12</span>.</li>
<li>The block lasts <b>1–2 weeks</b> after the last dose <span class=s>S12</span>, so the no-alcohol rule continues after stopping.</li>
<li>Because the drug punishes drinking, it is given <b>only with the client's knowledge and consent</b>, never within 12 hr of drinking <span class=s>S12</span>.</li></ul>
<p><b class=hook>How the exam asks it.</b> A client taking disulfiram calls 20 min after using mouthwash: face is red, head is pounding, and they are vomiting. <i>What is the best explanation?</i></p>
<p><i>Reasoning:</i> the timing (minutes) and symptoms (flushing, headache, vomiting) fit the <b>alcohol-disulfiram reaction from alcohol in the mouthwash</b>. Not an allergy, not an overdose, not withdrawal.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Only beer, wine and liquor count." Hidden alcohol in products counts.</li><li>"I can drink the day after my last dose." The effect lasts 1–2 weeks.</li><li>Calling the reaction an allergic reaction. It is a toxic chemical buildup.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 58 S12–13</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> In alcohol use disorder the hard part after detox is <b>staying sober</b>. Medicines for this stage work in different ways, and the exam checks that you can tell them apart.</p>
<p><b class=hook>How disulfiram works (one sentence).</b> It <b>inhibits aldehyde dehydrogenase</b>, the enzyme that clears acetaldehyde, so drinking makes the client very sick <span class=s>S12</span>. It is a <b>deterrent</b>: the client avoids alcohol because they know the reaction is coming.</p>
<p><b class=hook>Why that mechanism matters for care.</b></p>
<ul><li><b>Without alcohol it does nothing useful.</b> It does not touch cravings or brain reward <span class=s>S12</span>. So it works only for a motivated client who takes it every day.</li>
<li>That is why <b>consent</b> is a boxed rule: giving it secretly would turn a drink into a poisoning <span class=s>S12</span>.</li>
<li>It is not a withdrawal drug. Withdrawal needs a GABA drug (chlordiazepoxide).</li></ul>
<table class=t><tr><th>Drug</th><th>Mechanism in plain words</th></tr>
<tr><td><b>Disulfiram</b></td><td>Blocks an enzyme → toxic buildup if you drink (punishment)</td></tr>
<tr><td>Naltrexone <span class=s>S13</span></td><td>Blocks opioid receptors → drinking feels less rewarding → <b>fewer cravings</b></td></tr>
<tr><td>Chlordiazepoxide <span class=s>S11</span></td><td>Boosts GABA → replaces alcohol during withdrawal</td></tr></table>
<p><b class=hook>How the exam asks it.</b> <i>Which statement by the nurse correctly describes how disulfiram works?</i></p>
<p><i>Reasoning:</i> look for "enzyme" and "acetaldehyde." The right answer reads like "It blocks the enzyme that breaks down a toxic product of alcohol, so drinking causes a severe reaction." "It lowers your urge to drink" describes naltrexone; "It blocks alcohol from being absorbed" is false.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Disulfiram reduces cravings." That is naltrexone.</li><li>Naming the wrong enzyme step: it is <b>aldehyde</b> dehydrogenase (step 2), so <b>acetaldehyde</b> builds up, not alcohol.</li><li>"It stops alcohol from being absorbed." Alcohol is absorbed normally.</li></ul></div>
<h4>Recall detail</h4>
<h4>Mechanism <span class=s>S12</span></h4>
<ol><li>Alcohol → acetaldehyde (normal first step).</li><li><b>Disulfiram inhibits aldehyde dehydrogenase</b>.</li><li>Acetaldehyde cannot be cleared → <b>unpleasant, dangerous reaction</b>.</li></ol>
<h4>Not its mechanism</h4>
<ul><li>Does <b>not</b> reduce cravings <span class=s>S12</span> (naltrexone does <span class=s>S13</span>).</li><li>Does not treat withdrawal (chlordiazepoxide does <span class=s>S11</span>).</li></ul>
`},

{id:'b24',ch:'51',bp:24,title:'#24 Meds for opiate withdrawal / dependence',region:'brain',slides:'Ch 58: 13–14',
kc:'Methadone (full agonist, daily at clinic), buprenorphine (agonist/antagonist, sublingual), buprenorphine/naloxone, naltrexone (pure antagonist; liver injury). Clonidine for autonomic symptoms.',
body:`
<h4>Learn it <span class=s>Ch 58 S13–14</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> With repeated opioid use the body adapts to having its mu receptors switched on all the time. Remove the opioid and everything the opioid was suppressing <b>rebounds</b>: the opposite of an opioid high <b class=std>Std</b>. Opioids constrict pupils, constipate and calm; withdrawal brings <b>dilated pupils, diarrhea and cramps, runny nose and tears, yawning, gooseflesh, sweating, fast pulse, anxiety</b> and intense craving. It is miserable and drives relapse, but is rarely deadly on its own <b class=std>Std</b>.</p>
<p><b class=hook>How the drugs fix it: a dimmer switch.</b> Each drug sets the receptor to a different level.</p>
<ul><li><b>Methadone = switch fully ON, but slow and steady</b> <span class=s>S13</span>. A long-acting full agonist taken once a day keeps receptors steadily occupied: no withdrawal, fewer cravings, and other opioids add little euphoria.</li>
<li><b>Buprenorphine = switch partly ON, with a ceiling</b> <span class=s>S14</span>. It grips the receptor tightly but only turns it on part way. Grip + partial = it can <b>kick off</b> a full opioid already there and drop the client into withdrawal. So start it only after withdrawal has begun <b class=std>Std</b>. Sublingual: swallowed, the liver destroys most of it <b class=std>Std</b>.</li>
<li><b>Buprenorphine/naloxone</b>: the naloxone is mostly inactive under the tongue but blocks the high if the tablet is injected (misuse deterrent) <b class=std>Std</b>. Can precipitate withdrawal in someone still using <span class=s>S14</span>.</li>
<li><b>Naltrexone = switch locked OFF</b> <span class=s>S13</span>. Pure antagonist: opioids no longer give a high. Given to someone with opioids still on board, it empties every receptor at once → sudden severe withdrawal. So the client must be <b>opioid-free 7–10 days</b> first <b class=std>Std</b>. Boxed: liver injury → LFTs.</li>
<li><b>Clonidine = not an opioid at all</b> <b class=std>Std</b>. Withdrawal includes a noradrenaline surge; clonidine (alpha2 agonist) turns that down → less sweating, tachycardia, agitation. It lowers BP and does not fix cravings.</li></ul>
<p><b class=hook>How the exam asks it.</b> A client with opioid use disorder asks to start naltrexone today. Last heroin use was last night. <i>What should the nurse do?</i></p>
<p><i>Reasoning:</i> an antagonist given with opioid still on the receptors = precipitated withdrawal. The nurse <b>holds and reports</b>: the client needs 7–10 opioid-free days first. If the question offers buprenorphine for a client already in mild withdrawal, that is the safe timing.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Swallowing buprenorphine. It goes under the tongue until dissolved.</li><li>"Clonidine stops cravings." It only treats autonomic symptoms; watch BP.</li><li>"Methadone gets you high." Steady daily dosing prevents highs and withdrawal; its big danger is QT prolongation (#25).</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 58 S13</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> Every heartbeat is an electrical "fire, then recharge" cycle. On the ECG, the <b>QT interval</b> is the time the ventricles take to fire and recharge. The recharge depends on <b>potassium</b> flowing out of the heart cells <b class=std>Std</b>.</p>
<p><b class=hook>What methadone does.</b> Methadone partly blocks those potassium channels <b class=std>Std</b>. Recharge slows → <b>QT gets longer</b> <span class=s>S13</span>. Think of a phone that recharges slowly: the longer it sits half-charged, the more likely a stray spark sets off an early beat. That early beat can trigger <b>torsades de pointes</b>, a twisting ventricular rhythm that can turn into V-fib and sudden death.</p>
<p><b class=hook>Why the nursing actions follow.</b></p>
<ul><li><b>ECG at baseline and on follow-up</b>: you can only see the QT on an ECG <b class=std>Std</b>.</li>
<li><b>Keep potassium and magnesium normal</b>: low K or Mg slows the recharge even more <b class=std>Std</b>. Diuretics, vomiting and diarrhea are danger situations.</li>
<li><b>No stacking</b> with other QT drugs (haloperidol, ondansetron, ciprofloxacin, azithromycin) <b class=std>Std</b>.</li>
<li><b>Palpitations, dizziness or fainting</b> = possible torsades → report now <b class=std>Std</b>.</li></ul>
<p><b class=hook>How the exam asks it.</b> A client on methadone maintenance is reviewed. <i>Which finding requires immediate follow-up?</i> Options: constipation, sweating, drowsiness for 1 hr after the dose, or <b>a fainting episode yesterday with a potassium of 3.1 mEq/L (3.5 to 5.0 mEq/L)</b>.</p>
<p><i>Reasoning:</i> constipation, sweating and mild drowsiness are expected opioid effects. Fainting + low potassium points to a QT dysrhythmia, the life-threatening cardiac risk.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Its cardiac risk is bradycardia/hypotension." The slide risk is <b>QT prolongation</b> and dangerous rhythm changes.</li><li>Treating syncope as "just a little dizzy from the dose."</li><li>Ignoring the electrolyte line in the stem. Low K or Mg is the clue.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 57 S7–9</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> In ADHD the brain's focus-and-braking network (the front of the brain) gets weak <b>norepinephrine and dopamine</b> signals <b class=std>Std</b>. Result: hard to filter distractions, hard to stop an impulse, hard to stay on task.</p>
<p><b class=hook>How the drug fixes it.</b> Dextroamphetamine <b>pushes extra norepinephrine (and dopamine, serotonin) out of the nerve endings</b> <span class=s>S8</span>. A stronger signal lets the focus network do its job → better attention and behavior. In ADHD this calms the person, which is called <b>paradoxical</b> and is not fully understood <span class=s>S8</span>.</p>
<p><b class=hook>Why the side effects, monitoring and rules follow.</b> Norepinephrine is also the body's "fight or flight" chemical, and the drug raises it everywhere, not just in the brain.</p>
<ul><li>Heart and vessels → <b>tachycardia, dysrhythmias, hypertension</b> <span class=s>S8–9</span>. So: <b>ECG and BP before starting</b>, then BP and HR; contraindicated with angina, dysrhythmias or HTN <span class=s>S8</span>.</li>
<li>Appetite center turned down → <b>anorexia, weight loss</b> → eat breakfast first; track weight and height in children <b class=std>Std</b>.</li>
<li>Brain kept alert → <b>insomnia, anxiety</b> → morning dosing, last dose ≥ 6 hr before bed <b class=std>Std</b>.</li>
<li>Dopamine reward → <b>misuse</b>: Schedule II; misuse can cause <b>sudden cardiac death</b> (boxed) <span class=s>S8</span>. Not for clients with a history of illicit drug use.</li></ul>
<p><b class=hook>How the exam asks it.</b> A 15-year-old is prescribed dextroamphetamine for ADHD. <i>Which finding should the nurse report to the provider before the first dose?</i> Options: mild test anxiety, a BMI at the 50th percentile, an <b>irregular rhythm on the baseline ECG</b>, or a sister with ADHD.</p>
<p><i>Reasoning:</i> the drug raises heart rate and causes dysrhythmias, so an existing rhythm problem is a contraindication and the highest risk.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Increased appetite" or "sedation/respiratory depression" as side effects. It is the opposite (slide quiz answer: <b>cardiac dysrhythmias</b>).</li><li>Bedtime dosing. Give in the morning.</li><li>Skipping the baseline ECG because the client is young.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 57 S10</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> Same as #26: in ADHD the focus network runs on signals (norepinephrine, dopamine) that are too weak <b class=std>Std</b>.</p>
<p><b class=hook>How the drug fixes it.</b> After a nerve fires, it normally vacuums its norepinephrine and dopamine back up. Methylphenidate <b>blocks that vacuum (reuptake)</b> <span class=s>S10</span>, so the signal stays in the gap longer and works harder. Dextroamphetamine pushes more out; methylphenidate keeps what is there from being cleared. Same end result, same side effects <span class=s>S10</span>.</p>
<p><b class=hook>Why each monitoring item is on the list.</b></p>
<ul><li>More norepinephrine in the body → <b>HR, rhythm, BP</b> (tachycardia, dysrhythmias, hypertension). Contraindicated with CV conditions and hyperthyroidism (already a fast, revved-up heart) <span class=s>S10</span>.</li>
<li>Appetite suppressed → <b>weight</b>, and <b>height/growth on a chart</b> in children <b class=std>Std</b>.</li>
<li>Brain kept alert → <b>sleep</b>, anxiety, mood <span class=s>S10</span>.</li>
<li>Not explained by the mechanism, just memorize: <b>CBC</b> (leukopenia, anemia), skin (exfoliative dermatitis), hair loss <span class=s>S10</span>, and <b>priapism</b> over 4 hr = emergency <b class=std>Std</b>.</li>
<li>Dopamine reward → dependence (boxed) → watch use pattern (#28) <span class=s>S10</span>.</li></ul>
<p><b class=hook>How the exam asks it.</b> A school nurse sees an 8-year-old who has taken methylphenidate for 6 months. <i>Which data are most important to trend at each visit?</i></p>
<p><i>Reasoning:</i> go back to the mechanism: stimulant → <b>BP and HR</b>; appetite down → <b>weight and height</b>. "Respiratory rate for depression," "serum drug level" and "blood glucose" do not follow from how it works.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Respiratory depression or sedation monitoring. It is a stimulant.</li><li>"Check a therapeutic blood level." Dose is adjusted by symptoms, not a level <b class=std>Std</b>.</li><li>Crushing or chewing an extended-release tablet.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 57 S10 · Ch 58 S4</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> <b>Diversion</b> means a prescribed drug ends up with someone it was not prescribed for: sold, traded, shared, or taken by a family member <b class=std>Std</b>. It is a different problem from the client misusing their own dose.</p>
<p><b class=hook>Why methylphenidate gets diverted (from the mechanism).</b> By blocking dopamine reuptake <span class=s>S10</span>, it also raises dopamine in the brain's <b>reward circuit</b>. At prescribed oral doses in ADHD that effect is small; at high doses, or crushed and snorted, it gives a high, more energy, less need for sleep and less appetite <b class=std>Std</b>. That is why students and people trying to lose weight want it, why it sits on the list of misused stimulants <span class=s>Ch 58 S4</span>, and why it is <b>Schedule II</b> <span class=s>S10</span>.</p>
<p><b class=hook>Why the prevention steps follow.</b></p>
<ul><li>Valuable + in demand → <b>lock it up</b>, an adult gives a child's doses, <b>count tablets</b> <b class=std>Std</b>.</li>
<li>Schedule II → <b>no refills</b>; a new prescription each fill; one prescriber, one pharmacy <b class=std>Std</b>.</li>
<li>Crushing an extended-release form dumps the whole dose at once → keep it whole <b class=std>Std</b>.</li>
<li>At school the nurse keeps and gives doses <b class=std>Std</b>.</li></ul>
<p><b class=hook>How the exam asks it.</b> A nurse teaches the parent of a 14-year-old starting methylphenidate. <i>Which statement shows the parent understands how to prevent diversion?</i></p>
<p><i>Reasoning:</i> pick the action that keeps pills from leaving the child's own use: <b>"I'll keep the bottle locked and count the tablets each week."</b> "He can keep his bottle in his backpack," "His older brother has ADHD too, so they can share if one runs out" and "I'll ask for extra refills so we never run out" all open a path to diversion.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Confusing diversion with overdose or tolerance. Diversion = the drug goes to someone else.</li><li>"Sharing is fine if the other person also has ADHD." Still illegal and unsafe.</li><li>Ignoring early refill requests or "lost" prescriptions. They are red flags.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 56 S5–9, 14–15</span></h4>
<div class="card learn">
<p><b class=hook>1 · The problem in the brain.</b> In schizophrenia, dopamine signaling in the thinking and emotion circuits runs too hot <span class=s>S6</span>. When dopamine fires too much, the brain tags random sounds and thoughts as "important" → voices, false beliefs, jumbled speech. Those are the <b>positive</b> symptoms (things <i>added</i>). The <b>negative</b> symptoms (things <i>lost</i>: pleasure, motivation, expression) come from too <i>little</i> dopamine activity <span class=s>S7</span>.</p>
<p><b class=hook>2 · How haloperidol fixes it.</b> Dopamine is still released, but haloperidol sits on the <b>postsynaptic dopamine receptor</b> like a cap on a hose, so the signal cannot land <span class=s>S8</span>. Volume down → hallucinations and delusions fade. It blocks; it does not add dopamine, so it does little for flat affect or withdrawal (atypicals do better there) <span class=s>S5, S8</span>. Tourette tics are also dopamine-driven movements, so the same block calms them <b class=std>Std</b>.</p>
<p><b class=hook>3 · Why the rules follow.</b></p>
<ul><li>Agitated, acute client → IM and hospital first; control in <b>48–72 hr</b>, then switch to oral <span class=s>S14</span>.</li><li>It blocks dopamine <i>everywhere</i>, not only where it is overactive → movement side effects (see #30).</li><li>Older adults with dementia: more deaths (heart, infection) → <b>not approved for dementia-related psychosis</b>, boxed warning <span class=s>S8–9</span>.</li><li>Symptoms return when the cap comes off → relapse is high if stopped, usually by the client → adherence teaching <span class=s>S15</span>.</li></ul>
<p><b class=hook>4 · How the exam asks it.</b> <i>"Which client is an appropriate candidate for haloperidol?"</i> Choices: a 79-year-old with Alzheimer disease who is suspicious at night; a 14-year-old with Tourette syndrome whose tics disrupt school; a client with major depression; a client sleeping poorly after a job loss.<br><b>Reasoning:</b> match the drug to its listed uses (acute psychosis, chronic schizophrenia, Tourette). The teen with Tourette fits. The older adult with dementia is the classic trap (boxed warning). Depression and situational insomnia are not psychosis.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Antipsychotic = good sedative for an agitated client with dementia." Boxed warning: higher death risk.</li><li>Expecting haloperidol to fix withdrawal and lack of motivation. It works best on positive symptoms.</li><li>"Calm after 3 days, so the drug can stop." Schizophrenia needs at least 1 year after a first episode.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Dopamine has more than one job. Besides thinking, it keeps movement smooth in the motor pathway, where it is balanced against <b>acetylcholine</b> like a tug-of-war. The hypothalamus also uses dopamine to set body temperature <b class=std>Std</b>.</p>
<p><b class=hook>2 ·What haloperidol does there.</b> It is a strong, tight dopamine blocker <span class=s>S8</span>, and it cannot choose where it works. Block dopamine in the motor pathway → acetylcholine wins the tug-of-war → stiff, shaky, twisting movements = <b>extrapyramidal effects (EPS)</b> <span class=s>S9–10</span>. The fix tips the balance back: an <b>anticholinergic</b> such as benztropine or diphenhydramine <b class=std>Std</b>.</p>
<p><b class=hook>3 ·Why each effect looks the way it does</b> (rough timeline <b class=std>Std</b>)</p>
<ul><li><b>Dystonia</b> (hours to days): sudden muscle spasm of neck, eyes, tongue. If the throat spasms → <b>airway</b> emergency; give the anticholinergic.</li><li><b>Akathisia</b> (days to weeks): the body cannot sit still. Easy to mistake for worsening psychosis; more haloperidol makes it worse.</li><li><b>Parkinsonism</b> (weeks): looks like Parkinson disease because Parkinson disease <i>is</i> low dopamine in that pathway. Fall risk.</li><li><b>Tardive dyskinesia</b> (months to years): receptors blocked for a long time become oversensitive → involuntary lip smacking, tongue thrusting. Can be <b>permanent</b>, and anticholinergics do not fix it → screen regularly (AIMS) and report early.</li><li><b>NMS</b> (any time, often early): dopamine block in the temperature center + rigid muscles → high fever, rigidity, confusion; breaking-down muscle injures the kidneys; breathing can fail <span class=s>S10</span>. Stop the drug, cool, hydrate, call the provider <b class=std>Std</b>.</li><li><b>QT prolongation</b>: it also slows the heart's electrical reset → long QT → torsades, sudden death <span class=s>S9</span>. Check ECG and potassium/magnesium, especially with IV use <b class=std>Std</b>.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>"Four clients take haloperidol. Which finding needs follow-up first?"</i> (a) pacing the hall, says he feels "jumpy inside"; (b) lip smacking in a client on it for 6 years; (c) temperature 39.6 °C (103.3 °F), stiff arms, newly confused; (d) dry mouth.<br><b>Reasoning:</b> all are drug effects; rank by threat to life. Fever + rigidity + confusion = NMS (c). Akathisia and tardive dyskinesia need reporting but are not immediately lethal; dry mouth is expected.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Fever on an antipsychotic = "probably an infection." Fever + rigidity = think NMS first.</li><li>Benztropine for tardive dyskinesia. Anticholinergics treat dystonia and parkinsonism, not TD.</li><li>Calling akathisia "anxiety" and asking for a PRN dose of haloperidol.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Typical antipsychotics block dopamine hard everywhere → movement problems, and they do little for the <b>negative</b> symptoms (no pleasure, no motivation) <span class=s>S5, S8</span>. Some clients do not respond to them at all <b class=std>Std</b>.</p>
<p><b class=hook>2 ·How clozapine is different.</b> It is thought to block dopamine receptors <span class=s>S11</span>, but it holds them loosely and also blocks serotonin (5-HT2A) receptors <b class=std>Std</b>. Enough dopamine still gets through in the movement pathway → <b>low risk of EPS and tardive dyskinesia</b> <span class=s>S11</span>, and better results on negative symptoms <span class=s>S5</span>. The catch: it is a "dirty" drug that also blocks histamine, acetylcholine and alpha receptors <b class=std>Std</b>. Most of its side effects come from that, plus a bone marrow reaction.</p>
<p><b class=hook>3 ·Why the side effects follow</b> (mechanism notes <b class=std>Std</b>; effects <span class=s>S11</span>)</p>
<ul><li><b>Agranulocytosis</b>: an unpredictable reaction wipes out neutrophils → no defense → infections kill. So: baseline ANC, then on schedule; <b>fever or sore throat = hold and check ANC</b>.</li><li><b>Seizures</b>: clozapine lowers the seizure threshold, more at higher doses → raise doses slowly, seizure precautions.</li><li><b>Weight gain, hyperglycemia</b>: histamine and serotonin blockade drive appetite and insulin resistance → weight, glucose, A1C, lipids.</li><li><b>Severe constipation</b>: acetylcholine blockade slows the gut → can progress to bowel obstruction → track bowel movements, fluids, fiber, stool softener.</li><li><b>Myocarditis</b>, ECG changes, MI: watch chest pain, resting tachycardia, fever, dyspnea, mostly in the first 2 months.</li><li>Also sedation, dizziness on standing, and drooling.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>A client on clozapine for 5 weeks says, "I haven't had a bowel movement in 4 days and my belly feels swollen." Best nurse response?</i><br><b>Reasoning:</b> on most drugs, constipation earns fiber teaching. On clozapine, constipation is a <b>listed serious adverse effect</b> <span class=s>S11</span>; distention after 4 days suggests slowed or blocked bowel. Assess (bowel sounds, pain, vomiting) and report to the provider now; teaching alone is not enough.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Low EPS risk = a safe drug." Clozapine carries four boxed warnings.</li><li>Treating a sore throat as a minor cold. Check the ANC first.</li><li>A normal ANC rules out every serious problem. Chest pain and tachycardia still point to myocarditis.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Depression is linked to faulty signaling by monoamine neurotransmitters, serotonin among them <span class=s>S2–6</span>. Less serotonin message reaching the next neuron → low mood, worry, poor sleep and appetite.</p>
<p><b class=hook>2 ·How fluoxetine fixes it.</b> After a neuron releases serotonin, a pump vacuums it back up (reuptake). Fluoxetine <b>plugs that vacuum</b> <span class=s>S12</span>, so serotonin stays in the gap longer. Serotonin rises within days, but mood takes <b>2–4 weeks</b> <span class=s>S8</span> because the receptors must slowly adjust; that change, not the amount, is what lifts mood <span class=s>S9</span>.</p>
<p><b class=hook>3 ·Why "how to take" and "who needs extra care" follow</b></p>
<ul><li>It is activating → insomnia <span class=s>S12</span> → take in the <b>morning</b>; with food if the stomach is upset <b class=std>Std</b>.</li><li>Takes weeks to work → keep taking it daily even before you feel better. Stop suddenly → discontinuation syndrome → <b>taper over 6–8 weeks</b> <span class=s>S19</span>.</li><li>It and its active metabolite stay in the body for weeks <b class=std>Std</b> → wait <b>5 weeks</b> after stopping before an MAOI; together they flood the synapse with serotonin → serotonin syndrome <span class=s>S12</span>.</li><li><b>Children and young adults</b>: boxed suicidal ideation <span class=s>S12</span>. Energy and drive often return before mood lifts, so a still-depressed client now has the energy to act <b class=std>Std</b> → watch closely in the first weeks and after dose changes.</li><li><b>Diabetes</b>: can cause hypoglycemia <span class=s>S12</span> → check glucose more often.</li><li><b>Bleeding risk</b>: platelets use serotonin to clump and take it in through the same pump the drug blocks <b class=std>Std</b> → GI bleeding, worse with NSAIDs or anticoagulants.</li><li>Liver-metabolized → interacts with other liver-metabolized drugs <span class=s>S8</span>.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>Which statement by a client starting fluoxetine shows understanding?</i> "I'll take it at bedtime so it helps me sleep." / "<b>I'll take it in the morning and keep taking it for a few weeks before judging it.</b>" / "I can stop once my mood is better." / "I'll add St. John's wort to make it work faster."<br><b>Reasoning:</b> morning (activating) + patience (2–4 weeks) is correct. Stopping abruptly causes discontinuation syndrome; St. John's wort adds serotonin <b class=std>Std</b>.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Bedtime dosing because "antidepressants are calming." Fluoxetine keeps people awake.</li><li>"More energy in week 2 = lower suicide risk." Risk can rise as energy returns.</li><li>The 14-day MAOI gap. After fluoxetine it is 5 weeks because the drug lingers.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Two messengers matter in depression and anxiety: <b>serotonin</b> (mood, worry) and <b>norepinephrine</b> (energy, alertness, focus). Both play an important part in mood <span class=s>S13</span>. When their signals are weak, mood and drive drop together.</p>
<p><b class=hook>2 ·How venlafaxine fixes it.</b> An SSRI plugs one vacuum (the serotonin reuptake pump). Venlafaxine plugs <b>two</b>: serotonin and norepinephrine <span class=s>S13</span>. More of both stays in the gap. It does not make more neurotransmitter and does not touch the enzyme that breaks it down. At low doses the serotonin effect dominates; the norepinephrine effect grows as the dose rises <b class=std>Std</b>.</p>
<p><b class=hook>3 ·Why the adverse effects follow from the mechanism</b></p>
<ul><li>Norepinephrine is the sympathetic nervous system's chemical → <b>↑ BP, ↑ HR, sweating, insomnia</b> <span class=s>S13</span> → baseline and regular BP checks.</li><li>Serotonin side → same as SSRIs: nausea, sexual dysfunction, boxed suicidal ideation <span class=s>S13</span>.</li><li>With an MAOI, serotonin and norepinephrine pile up → serotonin syndrome → keep <b>14 days</b> apart.</li><li>Short half-life <b class=std>Std</b> → missed doses quickly cause discontinuation symptoms → taper over 6–8 weeks <span class=s>S19</span>.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>A client switched from fluoxetine asks, "What does this new pill do differently?" Best answer?</i> "It blocks the enzyme that breaks down mood chemicals." / "<b>It keeps serotonin and norepinephrine from being reabsorbed, so more of both stays active.</b>" / "It mainly increases dopamine." / "It replaces the serotonin your brain is missing."<br><b>Reasoning:</b> SNRI = reuptake block of two transmitters. Enzyme block = MAOI (phenelzine). Dopamine + NE = bupropion. No antidepressant "replaces" serotonin.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Mixing up reuptake blockers and MAO enzyme blockers.</li><li>Forgetting the norepinephrine half: high BP on venlafaxine is a drug effect, not "anxiety."</li><li>"SNRI" read as serotonin plus <i>dopamine</i>. The N is norepinephrine.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> In depression, norepinephrine, serotonin and dopamine signals are low. <b>MAO</b> (monoamine oxidase) is the cleanup enzyme that destroys these chemicals inside nerve endings. MAO in the gut wall and liver also destroys <b>tyramine</b>, an amine found in many foods <b class=std>Std</b>.</p>
<p><b class=hook>2 ·How phenelzine fixes it.</b> It binds MAO <b>irreversibly</b> <span class=s>S14</span>: the cleanup crew is gone for good. Epinephrine, norepinephrine, serotonin and dopamine build up → mood improves. Because the enzyme is destroyed, the body has to build new MAO, which takes about <b>2 weeks</b> → the diet continues 2 weeks after the last dose <b class=std>Std</b>.</p>
<p><b class=hook>3 ·Why the diet (the whole point of #34)</b></p>
<ul><li>Tyramine forms when protein breaks down by <b>aging, fermenting, curing, smoking or spoiling</b> <b class=std>Std</b>.</li><li>Normally gut MAO destroys dietary tyramine. On phenelzine it passes into the blood, pushes stored <b>norepinephrine</b> out of nerve endings → blood vessels clamp down → <b>hypertensive crisis</b> <span class=s>S14</span>: sudden severe (often back-of-head) headache, stiff neck, palpitations, sweating, vomiting → emergency (stroke risk) <b class=std>Std</b>.</li><li>Memory rule: <b>fresh = OK; aged, fermented, cured, overripe or leftover = avoid</b>.</li><li>Same logic for drugs that release norepinephrine: decongestants, stimulants <b class=std>Std</b>. Serotonin drugs → serotonin syndrome.</li><li>The everyday side effect is the opposite: <b>orthostatic hypotension</b> <span class=s>S14</span>. Dizzy on standing ≠ crisis.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>A client on phenelzine is cleaning out her fridge. Which item can she keep?</i> Aged gouda / chicken leftovers from 5 days ago / kimchi / <b>cream cheese</b>.<br><b>Reasoning:</b> apply "fresh vs aged." Cream cheese is unaged; gouda is aged; kimchi is fermented; old leftovers build tyramine as protein breaks down <b class=std>Std</b>.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"All cheese is off-limits." Fresh cheeses (cottage, cream cheese) are generally safe.</li><li>Stopping the diet the day the drug stops. Continue it 2 weeks.</li><li>Calling a sudden pounding headache a "side effect to sleep off." It is a crisis cue: check BP, get emergency care.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Depression lowers norepinephrine and dopamine signaling (energy, drive, reward). In nicotine addiction, smoking drives the brain's dopamine reward signal, so quitting brings craving <b class=std>Std</b>.</p>
<p><b class=hook>2 ·How bupropion fixes it.</b> It mainly blocks reuptake of <b>norepinephrine and dopamine</b>, with little serotonin effect <b class=std>Std</b> (the slide's wording is in the flag below). More dopamine and norepinephrine → better drive and mood, and less nicotine craving. Almost no serotonin effect explains why it usually causes <b>no sexual dysfunction and no weight gain</b> (often weight loss), and why it can be added to an SSRI <span class=s>S15</span>.</p>
<p><b class=hook>3 ·Why the adverse effects follow</b></p>
<ul><li>It is a stimulating drug → <b>agitation, anxiety, excitement, restlessness</b>, insomnia <span class=s>S15</span> → give earlier in the day <b class=std>Std</b>; a sedative may be needed at first.</li><li>It <b>lowers the seizure threshold</b>, more at higher doses <b class=std>Std</b> → <b>seizures</b> <span class=s>S15</span>. Anything that already lowers the threshold adds risk: seizure disorder, bulimia or anorexia (electrolyte shifts), abrupt alcohol or benzodiazepine withdrawal, head injury <b class=std>Std</b>. Never double a missed dose; do not crush extended-release tablets <b class=std>Std</b>.</li><li>Changing brain chemistry during smoking cessation → boxed <b>neuropsychiatric reactions</b> (hostility, depression, suicidal thoughts) → stop and report <span class=s>S15</span>.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>A client takes Wellbutrin XL for depression. A new prescription for Zyban is written to help him quit smoking. Nurse's action?</i><br><b>Reasoning:</b> Wellbutrin and Zyban are both <b>bupropion</b> <b class=std>Std</b>. Taking both doubles the dose → seizure risk. Contact the provider before giving it.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Expecting SSRI-type sexual dysfunction or weight gain. Bupropion usually causes neither.</li><li>Two brand names = two drugs. Same drug, double dose.</li><li>Early restlessness explained as "worse depression" and ignored. It is a known effect; report it.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> <b>GABA</b> is the brain's brake. Benzodiazepines enhance GABA's braking effect <span class=s>Ch 54 S14</span>. Alcohol presses the same brake <b class=std>Std</b>. One alone has a wide safety margin; together they add up <span class=s>Ch 54 S14</span>.</p>
<p><b class=hook>2 ·Drunk now: why the benzo is dangerous.</b> A client with alcohol on board already has the brake half-pressed. Add a benzodiazepine → brakes slammed → the brainstem breathing center slows → stupor, coma, respiratory arrest. So <b>acute alcohol intoxication is a contraindication</b> <span class=s>Ch 53 S15 · Ch 54 S16</span>.</p>
<p><b class=hook>3 ·Withdrawing: why the same drug saves lives.</b> Months of drinking make the brain adapt: weaker brakes (GABA) and a stronger gas pedal (glutamate) <b class=std>Std</b>. Stop drinking → gas pedal with no brakes → tremor, sweating, high HR and BP, agitation, seizures, DTs. A benzodiazepine stands in for alcohol at the brake <b class=std>Std</b> → prevents agitation and DTs <span class=s>Ch 54 S15</span>, then it is tapered.</p>
<ul><li>Nursing rule: <b>timing decides</b>. Before any benzo dose, check when the last drink was, level of consciousness, RR and SpO₂ <b class=std>Std</b>.</li><li>Overdose → airway first, then <b>flumazenil</b> <span class=s>Ch 54 S16</span>; in a dependent client flumazenil removes the brake at once → seizures <b class=std>Std</b>.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>A client arrives in the ED: blood alcohol 0.29%, slurred speech, RR 10/min. A prescription reads lorazepam 2 mg IV for agitation. Action?</i><br><b>Reasoning:</b> this client is intoxicated, not withdrawing, and already breathing slowly. Hold and question the prescription. The same client 36 hours later with tremor, HR 118/min, sweating and no alcohol in his system is the one who gets the benzodiazepine.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>The reflex "alcohol → give a benzo." Withdrawal, yes; intoxication, no.</li><li>A sleepy client with RR 10 counted as "resting comfortably."</li><li>Flumazenil as a harmless quick reversal in a long-term benzo or alcohol user (seizures).</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> In insomnia the brain will not switch off arousal at night, so falling asleep takes a long time <span class=s>S10–11</span>.</p>
<p><b class=hook>2 ·How zolpidem fixes it.</b> It is not a benzodiazepine by structure, but it has similar effects <span class=s>S20</span>: it boosts the GABA brake at the same receptor complex, mainly at the sleep-related site <b class=std>Std</b>. Brake on → the client <b>falls asleep</b> quickly <span class=s>S20</span>.</p>
<p><b class=hook>3 ·Why extended use is the risk (the point of #37)</b></p>
<ul><li>Press the same brake every night and the brain adapts: it turns down its own braking and turns up arousal (<b>tolerance and dependence</b>) <b class=std>Std</b>. That is why it is <b>approved for short-term use only</b> and is a controlled substance <span class=s>S20</span>.</li><li>Take the drug away → the adapted brain overshoots → <b>rebound insomnia</b> 1–2 nights; after a week or more of use, <b>withdrawal</b> if stopped abruptly <span class=s>S20</span> → taper with the provider <b class=std>Std</b>.</li><li>Brain partly asleep while the body acts → <b>anterograde amnesia</b> <span class=s>S20</span> and complex sleep behaviors (sleep-walking, sleep-driving) <b class=std>Std</b>. Take only right before bed with 7–8 hr available; no alcohol <b class=std>Std</b>.</li><li>Intentional overdose risk → <b>screen for depression</b> <span class=s>S20</span>.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>A client who has taken zolpidem nightly for 4 months says, "I skipped it last night and didn't sleep at all. That proves my insomnia is getting worse, so I need a higher dose." Best response?</i><br><b>Reasoning:</b> a sleepless night right after stopping is <b>rebound insomnia</b> from dependence, not worse disease. Explain this, discourage self-increasing the dose, and refer to the provider for a taper plan plus nondrug sleep measures.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Nonbenzodiazepine = no dependence." It acts on the same brake system.</li><li>Reading rebound insomnia as proof the client needs more drug.</li><li>Stopping abruptly after weeks of nightly use.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 54 S6, 12–21</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> Anxiety looks like a brain with too much <b>gas</b> (norepinephrine, the alarm chemical) and not enough <b>brake</b> (GABA, the calming chemical) <span class=s>S6</span>. Insomnia is often the same overactive brain at bedtime, or a broken sleep-wake signal.</p>
<p><b class=hook>How each drug group works (one picture each).</b></p>
<ul><li><b>Benzodiazepines (diazepam)</b> make GABA's brake <b>stronger</b> <span class=s>S16</span>. They only amplify GABA that is already there, which is why they are fairly safe alone and dangerous with alcohol or opioids (more feet on the brake).</li>
<li><b>Z-drugs (zolpidem, zaleplon, eszopiclone)</b> press the same GABA brake, aimed mostly at sleep <span class=s>S18–21</span>. Same stacking danger; controlled substances.</li>
<li><b>Ramelteon</b> copies <b>melatonin</b>, the body's "it's night" timing signal <span class=s>S19</span>. It is a clock signal, not a brake, so it is <b>not controlled</b> and helps people fall asleep.</li>
<li><b>Suvorexant</b> blocks <b>orexin</b>, the chemical that keeps you awake <span class=s>S21</span>. Narcolepsy is already a lack of orexin <b class=std>Std</b>, so blocking it there is <b>contraindicated</b>.</li>
<li><b>SSRIs and other antidepressants</b> retune serotonin over weeks: <b>first-line for chronic anxiety</b> because they do not cause the tolerance and dependence of benzodiazepines <span class=s>S13</span>.</li></ul>
<p><b class=hook>Why the rules follow.</b> Brain adapts to a benzodiazepine → tolerance, dependence → <b>short-term only and taper</b> <span class=s>S13–16</span>. Liver clears benzodiazepines (older adults more slowly) → <b>baseline liver enzymes</b> <span class=s>S16–17</span>.</p>
<p><b class=hook>How the exam asks it.</b> A client with generalized anxiety for 2 years asks why the provider chose sertraline and not diazepam. <i>Best response?</i></p>
<p><i>Reasoning:</i> chronic anxiety → antidepressants first-line; benzodiazepines are for short-term, acute anxiety because long-term use brings tolerance and dependence. Answer: "Sertraline is preferred for long-term anxiety; diazepam is meant for short-term use."</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Ramelteon is a controlled substance. It is not.</li><li>Suvorexant for a client with narcolepsy. Contraindicated.</li><li>Benzodiazepines for long-term or childhood anxiety. Short-term only; not recommended in children.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it <span class=s>Ch 55 S3–19</span></h4>
<div class="card learn">
<p><b class=hook>The problem.</b> Depression is linked to weak signaling by the <b>monoamines</b>: serotonin and norepinephrine (also dopamine) <span class=s>S3</span>. Bipolar disorder swings between depression and mania from abnormal neurotransmitter and receptor function <span class=s>S6</span>.</p>
<p><b class=hook>How antidepressants fix it.</b> They all <b>leave more monoamine in the gap between neurons</b>, by different routes:</p>
<ul><li><b>Block the vacuum (reuptake)</b>: TCAs (NE + serotonin), SSRIs (serotonin), SNRIs (both) <span class=s>S7, 11–13</span>.</li>
<li><b>Block the shredder</b> (monoamine oxidase, the enzyme that breaks them down): MAOIs <b class=std>Std</b>.</li></ul>
<p>The chemical rises in days, but mood improves only after the receptors adapt, so they take <b>2–4 weeks</b> <span class=s>S8</span>.</p>
<p><b class=hook>Why TCAs are the dangerous ones.</b> Imipramine also blocks acetylcholine, histamine and alpha receptors and heart sodium channels <b class=std>Std</b> → anticholinergic effects, sedation, orthostatic hypotension, <b>dysrhythmias</b> <span class=s>S11</span>. An overdose hits all of those at once → <b>most toxic in overdose</b>. Stopped suddenly, the acetylcholine system rebounds → <b>cholinergic rebound</b> (drooling, diarrhea, urgency, sweating) <span class=s>S11</span>.</p>
<p><b class=hook>Why lithium needs levels.</b> The kidneys handle lithium like <b>sodium</b>. Low salt, sweating, vomiting or dehydration → kidneys hold on to sodium and lithium with it → level climbs <b class=std>Std</b>. Therapeutic sits just below toxic <span class=s>S16</span>, so keep salt and fluids steady and keep the level <b>below 1.5 mEq/L</b>.</p>
<p><b class=hook>How the exam asks it.</b> A client on lithium with a stable level of 1.0 mEq/L has had 2 days of vomiting and diarrhea; today's level is 1.8 mEq/L. <i>What explains the change?</i></p>
<p><i>Reasoning:</i> fluid and sodium loss → kidneys reabsorb sodium and lithium → toxic level. Hold the dose and report; it is not a dosing error or a new drug interaction by default.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"The antidepressant isn't working after 1 week, so stop it." Expect 2–4 weeks; taper over 6–8 weeks if stopping.</li><li>A low-salt diet for a client on lithium. Salt intake stays steady.</li><li>Treating TCAs as safe in overdose. They are the most lethal group.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Psychosis means losing touch with reality: <b>hallucinations</b> (perceiving what is not there) and <b>delusions</b> (fixed false beliefs) <span class=s>S2–4</span>. In schizophrenia, dopamine, serotonin and glutamate systems are involved <span class=s>S5</span>. The simplest model: dopamine <b>too high</b> in one circuit → positive symptoms; dopamine <b>too low</b> in another → negative symptoms <span class=s>S6–7</span>.</p>
<p><b class=hook>2 ·The dopamine map</b> (explains every antipsychotic question) <b class=std>Std</b></p>
<table class=t><tr><th>Pathway</th><th>Normal job</th><th>Block it →</th></tr>
<tr><td>Mesolimbic</td><td>Reward, salience</td><td>Fewer hallucinations, delusions (the goal)</td></tr>
<tr><td>Mesocortical</td><td>Motivation, emotion</td><td>Negative symptoms can worsen</td></tr>
<tr><td>Nigrostriatal</td><td>Smooth movement</td><td>EPS, tardive dyskinesia</td></tr>
<tr><td>Tuberoinfundibular</td><td>Holds down prolactin</td><td>High prolactin: breast changes, missed periods</td></tr></table>
<p>First-generation drugs block hard in all four. Atypicals spare movement more and help negative symptoms more <span class=s>S5, S11</span>.</p>
<p><b class=hook>3 ·Why the goals and duration look the way they do.</b> Week 1: calm the brain enough to <b>sleep and eat normally</b> and reduce symptoms <span class=s>S12</span>. Then self-care and socialization; long term, coping, ADLs and preventing hospital stays <span class=s>S12–13</span>. The drugs control the disease; they do not cure it. Stop them and the overactive circuit returns → relapse, most often because the client stops <span class=s>S15</span> → at least <b>1 year</b> after a first episode, <b>5 years to life</b> after several <span class=s>S15</span>.</p>
<p><b class=hook>4 ·How the exam asks it.</b> <i>Day 5 of antipsychotic therapy for acute psychosis. Which finding best shows the first-week goal is being met?</i> Attends group therapy daily / <b>slept 7 hours and ate most of each meal</b> / reports no voices at all / asks about returning to work.<br><b>Reasoning:</b> week-1 goals are fewer symptoms plus normal sleep and eating <span class=s>S12</span>. Groups and work are later goals; total absence of voices this early is unlikely and not the stated goal.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Mixing up hallucination (sensory) and delusion (belief).</li><li>Calling negative symptoms "laziness" or plain depression. They are part of the illness.</li><li>"Feeling well = time to stop." Relapse is common after stopping.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> In ADHD the brain's "manager" area, the prefrontal cortex, gets too little dopamine and norepinephrine signal <b class=std>Std</b>. It cannot filter distractions or hold back impulses → inattention, impulsiveness, overactivity in <b>2+ settings</b> <span class=s>S2–3</span>. In <b>narcolepsy</b> the wake-promoting orexin system fails <b class=std>Std</b>, so sleep breaks into the day: sleep attacks, cataplexy, sleep paralysis, hypnagogic hallucinations <span class=s>S5–6</span>.</p>
<p><b class=hook>2 ·How the drugs fix it</b></p>
<ul><li><b>Stimulants</b> raise dopamine and norepinephrine → the manager area works better → focus improves. Not a paradox; the same dopamine rush makes them controlled and misusable <b class=std>Std</b>.</li><li><b>Atomoxetine</b> blocks norepinephrine reuptake only <span class=s>S11</span> → no dopamine reward rush → low misuse, <b>not controlled</b>; boxed suicidal ideation in children and young adults <span class=s>S11</span>.</li><li><b>Guanfacine</b> is an antihypertensive <span class=s>S11</span>: it turns down sympathetic outflow (alpha-2 agonist) <b class=std>Std</b> → calmer behavioral control, and also <b>lower BP and HR</b> → bradycardia, hypotension <span class=s>S11</span>. Stopping abruptly → rebound hypertension → taper <b class=std>Std</b>.</li><li><b>Sodium oxybate</b> is GABA-related <span class=s>S11</span>: a CNS depressant for cataplexy and daytime sleepiness → boxed CNS depression, abuse and misuse; no alcohol or other depressants <b class=std>Std</b>.</li></ul>
<p><b class=hook>3 ·Why the nursing actions follow.</b> Stimulant-type effects → check HR, BP, appetite, growth, sleep. Guanfacine → check for low HR and BP and dizziness. Atomoxetine → mood and suicidal thoughts. Narcolepsy and the orexin system also explain Ch 54: suvorexant <i>blocks</i> orexin → contraindicated in narcolepsy <span class=s>Ch 54 S21</span>.</p>
<p><b class=hook>4 ·How the exam asks it.</b> <i>Parents of a 10-year-old with ADHD want a medication that is not a controlled substance because an older sibling misused stimulants. Which drug fits, and what teaching goes with it?</i><br><b>Reasoning:</b> atomoxetine (not controlled, NE only). Teach them to watch for mood change and suicidal thoughts (boxed warning).</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>"Atomoxetine is a stimulant and controlled." Neither.</li><li>Stopping guanfacine suddenly (rebound BP spike).</li><li>Calling cataplexy a seizure. It is a sudden loss of muscle tone, often triggered by emotion, with the client awake.</li></ul></div>
<h4>Recall detail</h4>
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
<h4>Learn it</h4>
<div class="card learn">
<p><b class=hook>1 ·The problem.</b> Many misused drugs (alcohol, amphetamines, cocaine, nicotine, opiates) act on <b>dopamine</b> systems <span class=s>S2–10</span>, the brain's "that felt good, do it again" signal. Repeated floods teach the brain to want the drug (psychological dependence = craving) <span class=s>S2–10</span>.</p>
<p><b class=hook>2 ·Adaptation: tolerance and physical dependence.</b> The brain fights back against any drug it sees every day by turning down its own response <b class=std>Std</b>. Result: <b>tolerance</b>, needing more for the same effect <span class=s>S2–10</span>. Remove the drug and the counter-adjustment is left unopposed → <b>withdrawal</b> (physical dependence) <span class=s>S2–10</span>.</p>
<p><b class=hook>3 ·Why withdrawal looks like the drug's opposite</b> <b class=std>Std</b></p>
<ul><li><b>Depressants</b> (alcohol, benzodiazepines): brain revved up to compensate → stopping = tremor, high HR and BP, seizures. <b>Can be fatal</b> → taper or treat with a benzodiazepine.</li><li><b>Opioids</b>: miserable and flu-like (yawning, runny nose, cramps, diarrhea, aches) but rarely fatal in itself.</li><li><b>Stimulants</b>: the crash: exhaustion, hunger, deep depression, suicide risk.</li><li><b>Antidotes</b> compete for the receptor: naloxone (opioids), flumazenil (benzodiazepines) <span class=s>S2–10</span>. Many opioids last longer than naloxone → keep watching for re-sedation and repeat doses.</li></ul>
<p><b class=hook>4 ·How the exam asks it.</b> <i>Three clients stopped their substance yesterday: heavy daily alcohol use, daily heroin use, weekend cocaine use. Whose withdrawal poses the greatest threat to life?</i><br><b>Reasoning:</b> depressant withdrawal (alcohol) can cause seizures and DTs, so that client is seen first. Opioid withdrawal is distressing but rarely lethal; the cocaine crash brings depression to screen for.</p>
</div>
<div class=trap><b>Don't fall for</b><ul><li>Physical dependence = addiction. Dependence can follow proper prescribed use; addiction includes craving and compulsive use.</li><li>One naloxone dose and the client is safe. It can wear off before the opioid does.</li><li>Treating opioid withdrawal as the most dangerous withdrawal.</li></ul></div>
<h4>Recall detail</h4>
<ul><li><b>Substance use disorder:</b> maladaptive use causing impairment, dependence, organ damage.</li></ul>
<table class=t><tr><th>Group</th><th>Examples</th></tr>
<tr><td>Depressants</td><td>Alcohol, benzodiazepines, sedative-hypnotics, opioids</td></tr>
<tr><td>Stimulants</td><td>Cocaine, methamphetamine, methylphenidate, nicotine</td></tr>
<tr><td>Mind-altering</td><td>Marijuana, MDMA</td></tr></table>
<ul><li><b>Tolerance:</b> dose rises for pleasure and to avoid withdrawal.</li><li><b>Psychological dependence:</b> craving. <b>Physical:</b> withdrawal.</li><li>Dopaminergic: alcohol, amphetamines, cocaine, nicotine, opiates. Noradrenergic: amphetamines, cocaine.</li><li>Risk: drug, amount, route, genetics, environment, peers.</li><li>Prevention: less availability and demand, careful prescribing, education.</li><li>Goals: detox, abstinence, relapse prevention; therapy and support groups.</li></ul>
`}
);
