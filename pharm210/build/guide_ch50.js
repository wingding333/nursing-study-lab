/* Slot '50' — Neuro: Ch 52 Headache/Migraine + Ch 53 Seizures & Skeletal Muscle.
   Blueprint #1–4 and #38–41, then the rest of both decks. Every line of src/ch52_slides.txt and src/ch53_slides.txt is covered here.
   Cites read "Ch 52 S6". Std = standard nursing knowledge (not on slides). class=flag "Slide vs standard" = slide wording differs from standard pharmacology; slide version kept. */
G.push(
{id:'b1',ch:'50',bp:1,title:'#1 Cluster & tension headache: risk factors',region:'brain',slides:'Ch 52: 2, 3, 5',
kc:'Cluster = severe one-sided pain behind the eye, same time every day for several weeks; stress can trigger it. Tension = most common headache, mild, intermittent, indistinct; stress triggers it.',
body:`
<h4>Learn it <span class=s>Ch 52 S2, S3</span></h4>
<p><b>The problem.</b> Both are "primary" headaches: no tumor or bleed causes them. <b>Tension</b> headache is the everyday one: stress and tight head, neck and jaw muscles produce a mild, dull, band-like ache on both sides <b class=std>Std</b>. <b>Cluster</b> headache is rare and brutal: a nerve-and-blood-vessel storm around one eye that switches on at the same clock time every day for weeks.</p>
<p><b>How to tell them apart.</b> Think <b>"cluster = clock, one eye, can't sit still."</b> The attack lands at the same hour, sits behind one eye, and the same-side eye tears and reddens, the nose runs, the lid droops. The client paces or rocks. Tension = "a tight hat": mild, both sides, the client keeps working through it.</p>
<p><b>Why the risk factors make sense.</b></p>
<ul>
<li><b>Stress</b> triggers both (slide). It tightens muscles (tension) and disrupts the body clock that times cluster attacks <b class=std>Std</b>.</li>
<li>Cluster attacks seem to involve <b>dilated cranial vessels</b>. So anything that dilates vessels can set one off during a cluster period: <b>alcohol</b> and <b>nitroglycerin</b> <b class=std>Std</b>. The same logic explains why oxygen, a vessel constrictor, helps (#2).</li>
<li>Cluster leans <b>male, 20–50, smoker</b> <b class=std>Std</b>. Tension leans toward <b>anxiety, poor sleep, skipped meals, eyestrain, poor posture, jaw clenching</b>: all "muscle stays tight" causes <b class=std>Std</b>.</li>
</ul>
<p><b>What the nurse does with it.</b> Tension: rest, relaxation, stress reduction first, then acetaminophen, aspirin or an NSAID (slide). Cluster: teach the client to avoid alcohol during a cluster period and to start oxygen at onset <b class=std>Std</b>.</p>
<div class=card><b>How the exam asks it</b>
<p>Pattern: a short history, then "which factor places this client at risk for (cluster or tension) headache?" or "which finding supports cluster headache?"</p>
<p>Worked example: a 41-year-old male bartender drinks two beers after his shift; within an hour he has stabbing pain behind his left eye, a watery left eye, and he cannot stop walking around the room. This happened at the same hour every night for 3 weeks. Reasoning: one-sided + behind the eye + same time daily + restless = cluster. The factor to flag is <b>alcohol during a cluster period</b> (a vasodilator). Bilateral pressure, missed meals and eyestrain would point to tension instead.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>Migraine vs cluster:</b> migraine clients lie still in a dark, quiet room; cluster clients pace.</li>
<li><b>"Severe = tension":</b> tension is the <b>most common</b> and <b>mild</b> one; severe and one-sided is cluster.</li>
<li><b>Stress as a distractor:</b> it is a trigger for <b>both</b>, so it cannot be the answer that tells them apart.</li></ul></div>
<h4>On the slides <span class=s>Ch 52 S2</span></h4>
<table class=t><tr><th></th><th>Cluster</th><th>Tension-type</th></tr>
<tr><td>Pain</td><td><b>Severe, unilateral</b>, orbitotemporal area; client reports <b>pain behind the eye</b></td><td><b>Mild</b>, intermittent, often indistinct</td></tr>
<tr><td>Pattern</td><td>Comes in a "cluster": <b>every day at the same time for several weeks</b></td><td><b>Most common</b> headache in the general population</td></tr>
<tr><td>Trigger</td><td>Can be triggered by <b>stress</b></td><td>Can be triggered by <b>stress</b></td></tr>
<tr><td>Treatment <span class=s>Ch 52 S3</span></td><td><b>Subcutaneous sumatriptan</b> + <b>100% FiO2</b></td><td>Nonpharmacologic first: <b>rest, relaxation, stress reduction</b>; plus acetaminophen, aspirin, NSAIDs</td></tr></table>
<h4>Added risk factors <b class=std>Std</b></h4>
<ul>
<li><b>Cluster:</b> male, age 20–50, smoking, family history, alcohol during a cluster period, nitroglycerin, disrupted sleep.</li>
<li><b>Tension:</b> anxiety, fatigue, poor sleep, skipped meals, eyestrain, poor posture, neck and shoulder strain, jaw clenching, depression. Pain is band-like pressure on both sides.</li>
</ul>
<h4>Cluster picture in a case <span class=s>Ch 52 S5</span></h4>
<p>34-year-old man, 5 weeks of attacks nearly every night at about the same time, 45–60 minutes each; stabbing pain behind the right eye; <b>paces and cannot lie still</b>; same-side red eye (conjunctival injection), tearing, nasal congestion, mild ptosis. Normal neuro exam, no cardiovascular disease, BP 118/74 mm Hg.</p>
<p>Contrast <b class=std>Std</b>: migraine clients lie still in a dark, quiet room; cluster clients pace.</p>
`},

{id:'b2',ch:'50',bp:2,title:'#2 Why 100% O2 helps cluster headache',region:'brain',slides:'Ch 52: 3, 5',
kc:'The high oxygen concentration causes cerebral vasoconstriction, which aborts the cluster attack. Give 100% O2 at 12–15 L/min by non-rebreather; subcutaneous sumatriptan 6 mg if oxygen is not enough.',
body:`
<h4>Learn it <span class=s>Ch 52 S3, S5</span></h4>
<p><b>The problem.</b> During a cluster attack the blood vessels around one eye and temple are <b>widened (dilated)</b> and the nerves around them are firing pain signals. Wide, throbbing vessels = pain.</p>
<p><b>How oxygen fixes it.</b> Blood vessels in the brain respond to oxygen levels. Low oxygen tells them to open up to bring more blood; <b>very high oxygen tells them to tighten</b>. Breathing <b>100% oxygen</b> floods the blood with O2, so the cranial vessels <b>constrict</b>, the throbbing stops and the attack breaks, often within about 15 minutes. The slide says it in one line: <b>the high oxygen concentration causes cerebral vasoconstriction</b>.</p>
<p><b>Why each rule follows.</b></p>
<ul>
<li><b>Non-rebreather at 12–15 L/min</b> (slide): you need close to 100%. A nasal cannula mixes in room air, so it cannot get there <b class=std>Std</b>.</li>
<li><b>Start at onset</b>: attacks last 45–60 minutes in the slide case, so the rescue has to work fast. That is also why <b>SC</b> sumatriptan is the backup, not an oral pill <b class=std>Std</b>.</li>
<li><b>Very safe</b>: no drug, so no cardiac or interaction risk. Fire safety still applies (no smoking or flame near O2) <b class=std>Std</b>.</li>
<li><b>Caution in COPD with CO2 retention</b>: high O2 can blunt the drive to breathe in those clients <b class=std>Std</b>.</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "the client asks why oxygen helps his headache" or "which statement shows understanding of oxygen therapy?"</p>
<p>Worked example: a client in a cluster attack says, "Why are you giving me oxygen? My lungs are fine." Best reply: <b>"High-concentration oxygen narrows the swollen blood vessels in your head, which stops the attack."</b> Reasoning: the answer must name <b>vasoconstriction</b>. Distractors like "it raises your oxygen saturation" or "it relaxes your muscles" are true-sounding but not the mechanism; his saturation is already normal.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>"Oxygen dilates vessels to bring more blood":</b> backwards. High O2 <b>constricts</b>.</li>
<li><b>Nasal cannula at 2–4 L/min:</b> wrong device and dose; it is 100% by non-rebreather.</li>
<li><b>Verapamil as the rescue:</b> verapamil is daily <b>prevention</b>, not the attack treatment <b class=std>Std</b>.</li></ul></div>
<h4>Mechanism <span class=s>Ch 52 S3</span></h4>
<p>Cluster headache treatment = <b>subcutaneous sumatriptan and 100% FiO2</b>. <b>The high oxygen concentration causes cerebral vasoconstriction</b> → dilated cranial vessels narrow → relief.</p>
<h4>Slide question: best first-line acute treatment <span class=s>Ch 52 S5</span></h4>
<table class=t><tr><th>Option</th><th>Verdict</th></tr>
<tr><td><b>C. 100% oxygen 12–15 L/min by non-rebreather, SC sumatriptan 6 mg available if O2 not enough</b></td><td><b>Correct</b></td></tr>
<tr><td>A. Oral sumatriptan 100 mg at onset</td><td>Oral route too slow for a 45–60 min attack <b class=std>Std</b></td></tr>
<tr><td>B. Oral ibuprofen 800 mg</td><td>NSAIDs are for tension headache, not cluster <b class=std>Std</b></td></tr>
<tr><td>D. Oral verapamil 80 mg TID "as needed"</td><td>Verapamil is cluster <b>prevention</b>, taken daily, not an acute rescue <b class=std>Std</b></td></tr>
<tr><td>E. IV dihydroergotamine + opioid</td><td>Not first line; opioids are controversial <span class=s>Ch 52 S15</span></td></tr></table>
<h4>How it is given</h4>
<ul>
<li><b>100% oxygen, 12–15 L/min, non-rebreather mask</b>, started at attack onset <span class=s>Ch 52 S5</span>.</li>
<li>Client sits upright, about 15 minutes; no drug side effects, so it is a safe first-line rescue <b class=std>Std</b>.</li>
<li>Sumatriptan is safe for this client because he has <b>no cardiovascular disease</b> and a normal BP <span class=s>Ch 52 S5, S10</span>.</li>
</ul>
<h4>Safety <b class=std>Std</b></h4>
<ul><li>No smoking or open flame near oxygen.</li><li>Use caution with COPD and CO2 retention.</li><li>A nasal cannula does not deliver 100%.</li></ul>
`},

{id:'b3',ch:'50',bp:3,title:'#3 Sumatriptan: contraindications',region:'brain',slides:'Ch 52: 10, 11',
kc:'No sumatriptan with coronary artery disease or severe hepatic impairment (it constricts vessels). Monitor BP and chest pain. Do not combine with other serotonin-raising drugs (serotonin syndrome).',
body:`
<h4>Learn it <span class=s>Ch 52 S10, S11</span></h4>
<p><b>The problem.</b> In a migraine, the nerves around the brain's blood vessels fire and the vessels <b>swell and throb</b>; that causes the pounding pain, nausea and light/sound sensitivity <b class=std>Std</b>.</p>
<p><b>How sumatriptan fixes it.</b> It acts like serotonin at 5-HT1D receptors (slide) and <b>squeezes the swollen cranial vessels back down</b>. Picture a garden hose that ballooned out; sumatriptan clamps it back to normal size. Pain, nausea, photophobia and phonophobia ease.</p>
<p><b>The catch: it does not only squeeze head vessels.</b> It can also narrow <b>coronary arteries</b> and raise <b>blood pressure</b> <b class=std>Std</b>. Every contraindication follows from that:</p>
<ul>
<li><b>Coronary artery disease</b> (slide), angina, prior MI, stroke/TIA, peripheral vascular disease, uncontrolled hypertension <b class=std>Std</b>: these arteries are already narrow. Squeeze them further → ischemia, MI, stroke.</li>
<li><b>Monitor BP and ask about chest pain</b> (slide) after every dose, for the same reason.</li>
<li><b>Severe hepatic impairment</b> (slide): the liver clears it; a failing liver lets the level build up → stronger vessel effects <b class=std>Std</b>.</li>
<li><b>Serotonin syndrome</b> (slide): it is a serotonin agonist. Add an SSRI, SNRI or MAOI and serotonin piles up (agitation, fever, clonus) <b class=std>Std</b>.</li>
<li><b>Not within 24 h of ergotamine or another triptan</b> <b class=std>Std</b>: two vasoconstrictors stack.</li>
<li><b>Take at onset</b> (slide): it aborts an attack in progress; it does not prevent one.</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: a list of clients or history findings, then "which client should not receive sumatriptan?" or "which finding should the nurse report before giving it?"</p>
<p>Worked example: four clients with migraine. One takes levothyroxine, one has seasonal allergies, one had a <b>cardiac stent placed last year</b>, one is 22 and on oral contraceptives. Reasoning: a stent means coronary artery disease. Sumatriptan constricts vessels, including coronaries → the stent client is the one to question. The others have no vessel-narrowing problem.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>"Take daily to prevent migraines":</b> sumatriptan is abortive. Preventives are propranolol, TCAs, valproate (Ch 52 S14).</li>
<li><b>Hypotension as the worry:</b> the BP concern is <b>hypertension</b>.</li>
<li><b>Kidney disease as the slide contraindication:</b> the slide pair is <b>CAD and severe hepatic impairment</b>.</li></ul></div>
<h4>Why the contraindications exist <span class=s>Ch 52 S10</span></h4>
<p>Triptan prototype. Binds <b>5-HT1D serotonin receptors → vascular constriction of cranial blood vessels</b> → relieves migraine pain. Also relieves the <b>nausea, vomiting, photophobia and phonophobia</b> of migraine. Constriction is the hazard in vascular disease.</p>
<div class=flag>Slide vs standard: the slide names only 5-HT1D. Standard: sumatriptan is a <b>5-HT1B/1D agonist</b> (1B = vessel constriction) <b class=std>Std</b>. Answer with the slide's version on the exam.</div>
<h4>Contraindicated</h4>
<ul>
<li><b>Coronary artery disease</b> <span class=s>Ch 52 S10</span></li>
<li><b>Severe hepatic impairment</b> <span class=s>Ch 52 S10</span></li>
<li>Angina (including Prinzmetal), prior MI, stroke or TIA, peripheral vascular disease, uncontrolled hypertension <b class=std>Std</b></li>
<li>Hemiplegic or basilar migraine <b class=std>Std</b></li>
<li>MAOI within 14 days; ergotamine or another triptan within 24 hours; SSRI/SNRI = watch for serotonin syndrome <b class=std>Std</b></li>
</ul>
<h4>When to take and what to monitor <span class=s>Ch 52 S11</span></h4>
<ul><li>Take <b>at the onset of migraine symptoms</b> (abortive, not preventive).</li>
<li>All preparations: monitor <b>blood pressure for hypertension</b>; assess for <b>chest pain, shock, dizziness, vertigo</b>.</li>
<li>Teaching: can cause <b>serotonin syndrome</b>; do not combine with other drugs that raise serotonin.</li></ul>
<h4>Adverse effects <span class=s>Ch 52 S10</span></h4>
<p>Dizziness, vertigo, headache, anxiety, malaise, myalgias, fatigue. CV: changes in blood pressure, chest pain, <b>cardiogenic shock</b>.</p>
<div class=flag>Sumatriptan–naproxen boxed warnings <span class=s>Ch 52 S11</span>: 1. <b>Cardiovascular risk</b> from sumatriptan (MI, stroke). 2. <b>GI</b> irritation, inflammation, ulceration, bleeding, perforation (from naproxen).</div>
`},

{id:'b4',ch:'50',bp:4,title:'#4 Naproxen: risk factors',region:'brain',slides:'Ch 52: 6, 11',
kc:'Boxed warning: cardiovascular events and GI bleeding. Do not give with aspirin/NSAID allergy, pregnancy, lactation; avoid with renal disease. Caution: asthma, CV dysfunction, HTN, GI bleeding, peptic ulcer.',
body:`
<h4>Learn it <span class=s>Ch 52 S6</span></h4>
<p><b>The problem.</b> Headache pain is partly driven by <b>prostaglandins</b>, chemical messengers that inflame and sensitize pain nerves <b class=std>Std</b>.</p>
<p><b>How naproxen fixes it.</b> It blocks the <b>COX enzymes</b> that make prostaglandins → less inflammation → less pain <b class=std>Std</b>. The problem: prostaglandins are not only pain messengers. They also do protective jobs. Block them everywhere and you lose the protection. <b>That one idea explains every risk factor on the slide</b>:</p>
<ul>
<li><b>Stomach</b>: prostaglandins keep the protective mucus layer and blood flow in the stomach lining. Lose them → <b>GI bleeding, ulcer</b> (boxed). So caution with <b>peptic ulcer or prior GI bleed</b>, and risk rises with alcohol, steroids, anticoagulants, older age <b class=std>Std</b>.</li>
<li><b>Kidneys</b>: prostaglandins keep the arteries into the kidney open. Lose them → less kidney blood flow → kidney injury. So <b>avoid with renal disease</b> (slide).</li>
<li><b>Heart and vessels</b>: the balance between clot-promoting and clot-preventing prostaglandins shifts, and the body holds sodium and water → <b>MI, stroke, hypertension</b> (boxed). So caution with <b>CV dysfunction and HTN</b> <b class=std>Std</b>.</li>
<li><b>Lungs</b>: blocking COX pushes the raw material toward <b>leukotrienes</b>, which tighten airways → <b>bronchospasm</b> in sensitive clients. So caution with <b>asthma</b>, and <b>aspirin/NSAID allergy is a contraindication</b> (slide) <b class=std>Std</b>.</li>
<li><b>Pregnancy</b>: prostaglandins keep the fetal ductus arteriosus open; NSAIDs late in pregnancy can close it early <b class=std>Std</b>. Slide: contraindicated in pregnancy and lactation.</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which history finding puts this client at highest risk from naproxen?" or "which client should the nurse question the prescription for?"</p>
<p>Worked example: a 58-year-old wants naproxen for headaches. His history: well-controlled hypothyroidism, cataract surgery, seasonal allergies, and <b>stage 3 chronic kidney disease treated with lisinopril and furosemide</b>. Reasoning: his kidneys depend on prostaglandins to keep blood flowing in; naproxen removes them, and the ACE inhibitor plus diuretic already lower kidney perfusion → high risk of acute kidney injury. Renal disease is the slide's <b>avoid</b> factor; thyroid, cataract and allergy history are unrelated to prostaglandins.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>"Take on an empty stomach for faster relief":</b> take it with food to protect the stomach <b class=std>Std</b>.</li>
<li><b>Mixing up levels:</b> aspirin/NSAID allergy, pregnancy, lactation = <b>contraindicated</b>; renal disease = <b>avoid</b>; asthma, HTN, CV disease, ulcer = <b>caution</b>.</li>
<li><b>Expected vs red flag:</b> mild dyspepsia is expected (slide); <b>black tarry stools or coffee-ground vomit</b> = GI bleed, report now <b class=std>Std</b>.</li></ul></div>
<h4>Use <span class=s>Ch 52 S6</span></h4><p>NSAID prototype (naproxen / naproxen sodium). Reduces pain of an <b>acute migraine/headache</b>.</p>
<div class=flag>Boxed warning <span class=s>Ch 52 S6</span>: naproxen sodium increases risk of <b>cardiovascular events</b> and <b>GI bleeding</b>.</div>
<h4>Risk sorting <span class=s>Ch 52 S6</span></h4>
<table class=t><tr><th>Level</th><th>Client factor</th></tr>
<tr><td><b>Contraindicated</b></td><td>Known allergy to <b>aspirin or another NSAID</b>; <b>pregnancy</b>; <b>lactation</b></td></tr>
<tr><td><b>Avoid</b></td><td>History of <b>renal disease</b></td></tr>
<tr><td><b>Use cautiously</b></td><td><b>Asthma</b>, CV dysfunction, hypertension, GI bleeding, peptic ulcer</td></tr></table>
<h4>Adverse effects <span class=s>Ch 52 S6</span></h4>
<ul><li><b>Most severe:</b> bronchospasm and anaphylaxis.</li><li><b>GI bleeding</b>; nausea, dyspepsia, GI upset.</li></ul>
<h4>Raises the risk further <b class=std>Std</b></h4>
<ul><li>GI bleed/ulcer: older age, prior ulcer, alcohol, corticosteroids, anticoagulants.</li><li>CV thrombotic events: fluid retention, HTN, heart failure.</li><li>Kidney injury: dehydration, CKD, ACE inhibitor plus diuretic.</li><li>Pregnancy: avoid especially in the 3rd trimester.</li></ul>
<h4>Teaching <b class=std>Std</b></h4>
<ul><li>Take with food. Report black stools or coffee-ground emesis.</li><li>Frequent use can cause <b>medication overuse headache</b> (acute drugs 10–15+ days a month for 3 months <span class=s>Ch 52 S2</span>).</li></ul>
`},

{id:'b38',ch:'50',bp:38,title:'#38 Phenytoin: teaching',region:'brain',slides:'Ch 53: 19, 20, 23',
kc:'Never stop suddenly. Regular dental checkups (gingival hyperplasia). Medical alert bracelet. Contraception (birth defects). Drug levels: low = seizure risk; high = nystagmus, lethargy, coma, death.',
body:`
<h4>Learn it <span class=s>Ch 53 S19, S20</span></h4>
<p><b>The problem.</b> A seizure is a burst of <b>too many neurons firing at once</b>, like a crowd all shouting together. Each neuron fires when <b>sodium rushes in</b> through its sodium channels <b class=std>Std</b>.</p>
<p><b>How phenytoin fixes it.</b> It <b>delays sodium influx</b> (slide). Think of it as a slow-closing door on each neuron: after it fires, the door stays shut a little longer, so the neuron cannot fire rapid-fire bursts. The storm cannot spread.</p>
<p><b>Why each teaching point follows.</b></p>
<ul>
<li><b>Never stop suddenly</b>: the brain has adjusted to the brake. Pull it away → rebound firing → seizures, even <b>status epilepticus</b> (Ch 53 S10).</li>
<li><b>Drug levels</b>: the safe window is narrow (<b>10–20 mcg/mL</b> <b class=std>Std</b>). Too little brake → <b>seizures</b>. Too much brake → the <b>cerebellum</b> (balance and eye control) slows first → <b>nystagmus</b>, then ataxia, lethargy, coma (slide). A small dose change can jump the level a lot because the liver's ability to clear it saturates <b class=std>Std</b>.</li>
<li><b>Dental checkups</b>: phenytoin makes gum tissue overgrow (<b>gingival hyperplasia</b>), especially in children (slide). Brushing and flossing limit it <b class=std>Std</b>.</li>
<li><b>Contraception</b>: it causes <b>birth defects</b> (slide). It also revs up liver enzymes that break down hormonal birth control, so the pill fails more easily → add a barrier method <b class=std>Std</b>.</li>
<li><b>Bone health</b>: the same enzyme boost speeds vitamin D breakdown → less calcium absorbed → <b>osteoporosis</b> with long-term use (slide).</li>
<li><b>Medical alert bracelet</b>: if a seizure happens in public, responders know why (slide).</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which statement by the client indicates understanding of discharge teaching?" or "which statement requires further teaching?"</p>
<p>Worked example: a 19-year-old college student on phenytoin says four things. (A) "I'll see my dentist every 6 months." (B) "I'll wear my bracelet to class." (C) "<b>When I've been seizure-free for a while, I can just stop taking it.</b>" (D) "I'll use condoms along with my pill." Reasoning: A, B and D match the mechanism-based teaching. C removes the brake abruptly → rebound seizures → C needs further teaching.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>Nystagmus as "expected, keep going":</b> new nystagmus means the level is <b>too high</b>; check the level.</li>
<li><b>Gingival hyperplasia → "stop the drug":</b> the answer is <b>oral hygiene and dental visits</b>, not stopping.</li>
<li><b>Valproate's level (50–100) vs phenytoin's (10–20):</b> do not swap them.</li></ul></div>
<h4>Drug <span class=s>Ch 53 S19</span></h4>
<ul><li>Hydantoin prototype; <b>oldest and most widely used</b> antiepileptic; often the <b>drug of choice, especially in adults</b>.</li>
<li>Action: <b>stabilizes the neuronal membrane by delaying sodium influx</b> into neurons, preventing excitability from excessive stimulation.</li>
<li>Use: <b>tonic–clonic</b>, psychomotor and non-epileptic seizures.</li></ul>
<h4>Teaching <span class=s>Ch 53 S20</span></h4>
<ul>
<li><b>Do not stop suddenly</b> (abrupt stop can cause status epilepticus <span class=s>Ch 53 S10</span>).</li>
<li><b>Medical alert bracelet</b> stating seizure disorder.</li>
<li><b>Regular dental checkups</b>: gingival hyperplasia is common, especially in children. Soft toothbrush, flossing, oral hygiene <b class=std>Std</b>.</li>
<li>If able to become pregnant and sexually active, <b>use contraception</b>: phenytoin is known to cause <b>birth defects</b>. Phenytoin lowers hormonal contraceptive effect, so add a barrier method <b class=std>Std</b>.</li>
<li>Long-term use → increased risk of <b>osteoporosis</b> (affects vitamin D metabolism).</li>
<li><b>Drug levels must be monitored.</b></li>
</ul>
<h4>Levels <span class=s>Ch 53 S20</span></h4>
<table class=t><tr><th>Level</th><th>Result</th></tr>
<tr><td>Low</td><td><b>Seizure risk</b></td></tr>
<tr><td><b>10–20 mcg/mL</b> <b class=std>Std</b></td><td>Therapeutic</td></tr>
<tr><td>High</td><td><b>Nystagmus</b>, lethargy, coma, death (also ataxia, confusion <b class=std>Std</b>)</td></tr></table>
<h4>Adverse effects <span class=s>Ch 53 S20</span></h4>
<p>Ataxia, drowsiness, lethargy, nausea, vomiting, gingival hyperplasia, osteoporosis. <b>Uncommon:</b> allergy, hepatitis, nephritis, <b>bone marrow depression</b>, mental confusion.</p>
<h4>Monitoring all antiseizure drugs <span class=s>Ch 53 S23</span></h4>
<p>Periodic serum levels, documented against dose, seizure control and adverse effects; used to assess therapeutic failure, malabsorption and nonadherence and to guide dose changes.</p>
<h4>Also <b class=std>Std</b></h4>
<ul><li>New rash → call at once (Stevens-Johnson syndrome).</li><li>Avoid alcohol. Hirsutism can occur.</li><li>IV: normal saline only, slow push no faster than 50 mg/min in adults, monitor ECG and BP.</li><li>Tube feedings reduce oral absorption; hold per policy.</li></ul>
`},

{id:'b39',ch:'50',bp:39,title:'#39 Valproate: severe risk',region:'brain',slides:'Ch 53: 21, 22',
kc:'Most life-threatening: pancreatitis and hepatic failure. Boxed warnings: stop at any sign of pancreatitis; teratogen (neural tube defects, use 2 forms of birth control); bleeding/bruising (check platelets and clotting times).',
body:`
<h4>Learn it <span class=s>Ch 53 S21, S22</span></h4>
<p><b>The problem.</b> Seizures = neurons firing too much. <b>GABA</b> is the brain's main "calm down" signal. Some seizure types, like <b>absence seizures</b>, need a broad brake across the whole brain <b class=std>Std</b>.</p>
<p><b>How valproate fixes it.</b> It is thought to <b>boost GABA's effect</b> (slide), turning up the brain's own volume on "calm down," so electrical activity drops. It is a broad-spectrum drug: absence, Lennox–Gastaut, migraine prevention.</p>
<p><b>Why the severe risks happen.</b> Valproate is processed by the <b>liver</b>, and its byproducts can injure organs <b class=std>Std</b>. Organize the four big risks as "<b>Liver, Pancreas, Baby, Blood</b>":</p>
<ul>
<li><b>Liver failure</b>: the drug can poison liver cells → jaundice, dark urine, rising LFTs. Hence the contraindication in <b>significant hepatic impairment</b> (slide) and LFT monitoring <b class=std>Std</b>. Ammonia can also rise (confusion, lethargy) <b class=std>Std</b>.</li>
<li><b>Pancreatitis</b>: can come on fast and kill. Any <b>severe abdominal pain, nausea, vomiting, anorexia</b> → hold and report; slide says <b>discontinue at any sign</b>.</li>
<li><b>Baby</b>: it interferes with early neural tube closure (week 3–4 of pregnancy, often before the client knows) → <b>neural tube defects</b> like spina bifida. Hence <b>2 forms of birth control</b> (slide).</li>
<li><b>Blood</b>: it lowers <b>platelets</b> and alters bleeding time → bruising, hemorrhage. Hence <b>platelet counts and clotting times</b> (slide).</li>
</ul>
<p><b>Most life-threatening</b> (slide): <b>pancreatitis and hepatic failure</b>.</p>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which finding requires immediate follow-up?" or "which assessment is the priority?" in a client on valproate.</p>
<p>Worked example: a 35-year-old on valproate for 6 weeks reports mild hand tremor, weight gain of 1.5 kg (3.3 lb), drowsiness after the evening dose, and <b>steady upper abdominal pain spreading to her back with repeated vomiting</b>. Reasoning: tremor, weight gain and sedation are known, non-urgent effects. Abdominal pain to the back with vomiting = possible <b>pancreatitis</b>, which the boxed warning says to act on now (hold drug, notify provider, expect serum amylase/lipase <b class=std>Std</b>).</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>Gingival hyperplasia:</b> that is <b>phenytoin</b>, not valproate.</li>
<li><b>Nausea alone = pancreatitis:</b> GI upset is common early. Pancreatitis = <b>severe abdominal pain</b> with vomiting/anorexia.</li>
<li><b>"One reliable birth control method is enough":</b> the slide says <b>two</b>.</li></ul></div>
<h4>Drug <span class=s>Ch 53 S21</span></h4>
<ul><li>Valproate (Depakote, Depakote ER). Exact action not understood; thought to <b>increase GABA effects</b>, decreasing electrical activity.</li>
<li>Use: alone or with other antiseizure drugs for <b>simple and complex absence seizures</b>, and seizures of <b>Lennox–Gastaut syndrome</b> (rare, severe childhood-onset epilepsy: many hard-to-treat seizure types, distinct brain wave patterns, developmental delay).</li>
<li>Also used for migraine prevention <span class=s>Ch 52 S14</span>.</li></ul>
<div class=flag>Slide vs standard: Ch 53 S21 heads valproate as a "histone deacetylase inhibitor". Standard drug class is <b>carboxylic acid derivative</b> (the name used on Ch 52 S14) <b class=std>Std</b>.</div>
<h4>Severe risks <span class=s>Ch 53 S22</span></h4>
<table class=t><tr><th>Risk</th><th>What to do</th></tr>
<tr><td><b>Pancreatitis</b> (most life-threatening)</td><td>Boxed: <b>discontinue</b> valproate at any sign. Signs: abdominal pain, nausea, vomiting, anorexia <b class=std>Std</b></td></tr>
<tr><td><b>Hepatic failure</b> (most life-threatening)</td><td>Contraindicated in significant hepatic impairment. LFTs; report jaundice, dark urine <b class=std>Std</b></td></tr>
<tr><td><b>Teratogen</b></td><td>Boxed: childbearing age → do not take without <b>2 forms of birth control</b>; major congenital malformations, especially <b>neural tube defects</b></td></tr>
<tr><td><b>Bleeding</b></td><td>Boxed (per slide): altered bleeding time, thrombocytopenia, bruising, hemorrhage. Check for bleeding/bruising; get <b>platelet counts, bleeding time, clotting times</b> as ordered</td></tr></table>
<div class=flag>Slide vs standard: the slide lists bleeding as boxed warning #3 and hepatic failure only as an adverse effect. Standard boxed warnings are <b>hepatotoxicity, pancreatitis, teratogenicity</b>; thrombocytopenia is a warning, not boxed <b class=std>Std</b>.</div>
<h4>Levels <span class=s>Ch 53 S22</span></h4>
<ul><li><b>High</b> → pancreatitis, liver failure, lethargy. <b>Low</b> → seizure risk.</li><li>Therapeutic <b>50–100 mcg/mL</b>; also monitor ammonia <b class=std>Std</b>.</li></ul>
<h4>Contraindications <span class=s>Ch 53 S22</span></h4><p>Significant hepatic impairment; hypersensitivity to the drug.</p>
<h4>Other adverse effects <span class=s>Ch 53 S22</span></h4><p>GI: nausea, vomiting, indigestion, diarrhea, abdominal cramps. CNS: sedation, tremor, emotional upset, weakness, <b>suicidal ideation</b>, brain atrophy.</p>
`},

{id:'b40',ch:'50',bp:40,title:'#40 Baclofen: side effects',region:'muscle',slides:'Ch 53: 25, 26, 27',
kc:'Transient drowsiness, dizziness, weakness, fatigue, confusion, headache, insomnia, hypotension, urinary frequency; blood sugar can rise (may need an oral hypoglycemic).',
body:`
<h4>Learn it <span class=s>Ch 53 S25–S27</span></h4>
<p><b>The problem.</b> In <b>multiple sclerosis</b> and spinal cord injury, the brain's "relax" messages down the spinal cord are damaged. Without that brake, spinal reflexes fire unchecked and muscles stay stiff and jerky: <b>spasticity</b> <b class=std>Std</b>.</p>
<p><b>How baclofen fixes it.</b> It is a <b>GABA derivative</b>: it mimics the nervous system's calming signal inside the spinal cord and <b>reduces impulse transmission from the spinal cord to skeletal muscle</b> (slide). The overactive reflex loop quiets down and the muscles loosen.</p>
<p><b>Why the side effects follow.</b> Baclofen does not stay only in the spinal cord. GABA-like calming also reaches the brain and other systems <b class=std>Std</b>:</p>
<ul>
<li><b>Brain slows down</b> → <b>drowsiness</b> (usually transient, slide), dizziness, fatigue, confusion, headache. Teach: no driving until effects are known; no alcohol or other CNS depressants <b class=std>Std</b>.</li>
<li><b>Muscles relax "too well"</b> → <b>weakness</b>. That is why the class goal is relief <b>without impairing self-care</b> (Ch 53 S26).</li>
<li><b>Vessel tone drops</b> → <b>hypotension</b>. Teach: rise slowly <b class=std>Std</b>.</li>
<li><b>Bladder</b> → <b>urinary frequency</b> (slide).</li>
<li><b>Blood sugar can rise</b> (slide) → a diabetic client may need closer glucose checks or an oral hypoglycemic.</li>
<li><b>Never stop abruptly</b>: the spinal cord has adapted to the brake. Remove it → <b>rebound spasticity, hallucinations, high fever, seizures</b> <b class=std>Std</b>.</li>
</ul>
<p><b>Contraindication logic.</b> Baclofen works on <b>spasticity from the nervous system</b>, not on muscle spasm caused by joint disease, so it is not used for <b>rheumatic disorders</b> (slide). Clients who must stay <b>fully alert</b> or have <b>respiratory depression</b> are poor candidates because it is a CNS depressant (S26).</p>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which adverse effect should the nurse teach the client to expect?" or "which finding should be reported?"</p>
<p>Worked example: a 46-year-old with MS starts baclofen. Day 3 she reports sleepiness that is already easing, needing to urinate more often, lightheadedness when she stands fast, and her fingerstick glucose has crept from 110 to 168 mg/dL (fasting normal 70–99 mg/dL) on her type 2 diabetes meter. Reasoning: drowsiness is <b>transient</b> and expected; urinary frequency and orthostatic dizziness are known effects with simple teaching. The <b>rising glucose in a diabetic client</b> is the effect that needs provider follow-up, because her diabetes regimen may need adjusting (slide).</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>Hypertension:</b> baclofen causes <b>hypotension</b>.</li>
<li><b>Low blood sugar:</b> the slide effect is <b>elevated</b> blood sugar.</li>
<li><b>Urinary retention:</b> the slide lists <b>urinary frequency</b>.</li></ul></div>
<h4>Drug <span class=s>Ch 53 S27</span></h4>
<ul><li>GABA derivative skeletal muscle relaxant. <b>Exact mechanism unknown</b>; appears to <b>reduce impulse transmission from the spinal cord to skeletal muscle</b> → fewer spasms.</li>
<li>Use: primarily <b>spasticity of multiple sclerosis</b>.</li></ul>
<h4>Side effects <span class=s>Ch 53 S27</span></h4>
<ul><li>CNS: <b>transient drowsiness</b>, dizziness, weakness, fatigue, confusion, headache, insomnia.</li>
<li>CV/GU: <b>hypotension</b>, <b>urinary frequency</b>.</li>
<li>Metabolic: <b>elevated blood sugar</b>; an oral hypoglycemic may be needed.</li>
<li>Nausea <b class=std>Std</b>.</li></ul>
<h4>Contraindications <span class=s>Ch 53 S27</span></h4><p>Known hypersensitivity; skeletal muscle spasms from <b>rheumatic disorders</b>.</p>
<h4>Class rules for muscle relaxants <span class=s>Ch 53 S25, S26</span></h4>
<ul><li>Decrease spasm or spasticity in SCI, MS, ALS, acute muscle injury/spasm; work by general CNS depression, possibly blocking nerve impulses.</li>
<li>Goal: relieve pain, spasm and spasticity <b>without impairing self-care</b>.</li>
<li>Contraindicated: abnormal kidney or impaired hepatic function, <b>respiratory depression</b>, clients who must be alert for ADLs.</li></ul>
<h4>Safety <b class=std>Std</b></h4>
<ul><li><b>Do not stop abruptly</b>: high fever, altered mental status, hallucinations, rebound spasticity, seizures.</li><li>No alcohol or other CNS depressants. No driving until effects are known. Rise slowly (hypotension). Diabetic clients: check glucose more often.</li></ul>
`},

{id:'b41',ch:'50',bp:41,title:'#41 Gabapentin: guidance',region:'brain',slides:'Ch 53: 17, 18',
kc:'Do not stop abruptly. Take with food to lessen GI upset. Watch for dizziness, somnolence, ataxia and suicidal ideation.',
body:`
<h4>Learn it <span class=s>Ch 53 S17, S18</span></h4>
<p><b>The problem.</b> In partial seizures and in nerve pain (like <b>postherpetic neuralgia</b> after shingles), nerves are <b>overexcitable</b>: they keep sending signals they should not <b class=std>Std</b>.</p>
<p><b>How gabapentin fixes it.</b> The slide says it <b>inhibits postsynaptic responses and blocks post-tetanic potentiation</b>. Plain version: it turns down the volume at the connection between nerves, so a burst of firing cannot "amplify" itself. Fewer runaway signals → fewer seizures and less burning nerve pain. (Standard detail: it binds a calcium-channel subunit and reduces release of excitatory transmitters <b class=std>Std</b>.)</p>
<p><b>Why the guidance follows.</b></p>
<ul>
<li><b>Do not stop abruptly</b> (slide): the nerves have adjusted to the dampening. Pull it suddenly → rebound <b>seizures</b>, anxiety, insomnia. Taper over at least a week <b class=std>Std</b>.</li>
<li><b>Take with food</b> (slide): lessens nausea, vomiting, dyspepsia.</li>
<li><b>Dizziness, somnolence, ataxia</b> (slide): the dampening reaches the brain's balance and alertness centers → fall risk. No driving until effects are known; no alcohol <b class=std>Std</b>.</li>
<li><b>With opioids</b>: two CNS depressants → <b>respiratory depression</b> <b class=std>Std</b>.</li>
<li><b>Suicidal ideation</b> (slide): a class warning for antiseizure drugs. Teach the client and family to report new depression or self-harm thoughts.</li>
<li><b>Kidneys</b>: it leaves the body unchanged in the urine, so kidney impairment → dose reduced <b class=std>Std</b>.</li>
<li><b>Antacids</b> reduce absorption → take gabapentin at least 2 hours after an antacid <b class=std>Std</b>.</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which instruction should the nurse include?" or "which client statement needs correction?"</p>
<p>Worked example: a 70-year-old with postherpetic neuralgia started gabapentin. He says the pills upset his stomach and asks, "Can I just skip it every other day so it bothers me less?" Best response: <b>take it with food, and do not skip or stop it on your own</b>; ask the provider before changing doses. Reasoning: food fixes the GI upset (slide); erratic dosing and abrupt stopping risk withdrawal and seizures. Also check for dizziness and fall risk in an older adult.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>"Take on an empty stomach":</b> slide says <b>with food</b>.</li>
<li><b>Drug-level monitoring like phenytoin:</b> gabapentin does not need routine serum levels <b class=std>Std</b>.</li>
<li><b>"Stop it once the pain is gone":</b> taper with the provider.</li></ul></div>
<h4>Uses <span class=s>Ch 53 S17</span></h4>
<ul><li>GABA structural analog prototype. FDA-approved: <b>adjunct for partial seizures</b>; <b>postherpetic neuralgia</b>.</li>
<li>Off-label: alcohol withdrawal, chronic refractory cough, generalized anxiety disorder, fibromyalgia, hiccups, neuropathic pain, restless leg syndrome.</li>
<li>Action: inhibits postsynaptic responses and blocks post-tetanic potentiation → quiets the receiving neuron and stops the synapse from temporarily strengthening after use, keeping transmission in check.</li></ul>
<h4>Guidance <span class=s>Ch 53 S18</span></h4>
<ul><li><b>Do not stop abruptly</b> (taper).</li><li><b>Take with food</b> to lessen GI upset.</li></ul>
<h4>Adverse effects <span class=s>Ch 53 S18</span></h4><p>Dizziness, somnolence, insomnia, ataxia. Also pruritus, dry mouth, dyspepsia, nausea, vomiting, <b>suicidal ideation</b>.</p>
<h4>Also <b class=std>Std</b></h4>
<ul><li>Antacids lower absorption: take gabapentin at least 2 hours after.</li><li>Reduce dose in kidney impairment.</li><li>Avoid alcohol and CNS depressants; with opioids → respiratory depression.</li><li>Peripheral edema and weight gain can occur. Watch mood changes.</li></ul>
`},

{id:'x50a',ch:'50',bp:0,title:'Also on Ch 52: headache types & other drugs',region:'brain',slides:'Ch 52: 2–4, 7–9, 12–15',
kc:'Abortive = at first sign. Preventive = debilitating or more than 8 headache days a month. Medication overuse headache = acute drugs 10–15+ days a month for 3 months. Ergotamine + strong CYP3A4 inhibitor = ischemia.',
body:`
<h4>Learn it <span class=s>Ch 52 S2, S4, S8–S14</span></h4>
<p><b>The problem.</b> In a <b>migraine</b>, the trigeminal nerve around the brain's blood vessels fires and releases <b>CGRP</b>, a messenger that <b>widens vessels and inflames them</b> <b class=std>Std</b>. Result: throbbing pain, nausea, light and sound sensitivity, sometimes an aura first. Triggers include the <b>estrogen drop before menstruation</b> (slide).</p>
<p><b>Two jobs, two drug groups</b> (S4):</p>
<ul>
<li><b>Abortive</b> = put out a fire already burning. Take at the <b>first sign</b>. Triptans, ergotamine, gepants, NSAIDs, acetaminophen-aspirin-caffeine.</li>
<li><b>Preventive</b> = fireproof the house. Taken regularly when migraines are debilitating or <b>more than 8 headache days a month</b>. Propranolol, TCAs, valproate, magnesium/riboflavin, menstrual estradiol.</li>
</ul>
<p><b>How each drug's risk follows from its mechanism.</b></p>
<ul>
<li><b>Ergotamine</b> clamps vessels everywhere, not just in the head → <b>vasospasm, absent pulses, cyanosis, chest pain</b> (S8). Add a strong <b>CYP3A4 inhibitor</b> (azole antifungal, some macrolides) and the liver cannot clear it → level climbs → <b>limb or brain ischemia</b> (boxed, S9). Same logic: contraindicated in CAD, PVD, HTN.</li>
<li><b>Ubrogepant</b> blocks the <b>CGRP receptor</b> (S13), so the surge of CGRP during an attack cannot widen and inflame vessels. It is cleared by CYP3A4 → <b>avoid grapefruit juice</b> and strong inhibitors. A high-fat meal slows absorption.</li>
<li><b>Estradiol</b> keeps estrogen from dropping before menses, which removes the trigger (S12). Estrogen raises clotting → <b>thromboembolism</b> → teach to report <b>calf or chest pain</b>.</li>
<li><b>Propranolol</b> blocks beta receptors: slows the heart and can tighten airways → not for <b>asthma/COPD, bradycardia, heart block</b> <b class=std>Std</b>.</li>
<li><b>TCAs</b> are sedating → take at night (S14).</li>
<li><b>Medication overuse headache</b>: using acute drugs too often (<b>10–15+ days a month for 3 months</b>, S2) keeps the pain system primed → daily rebound headaches. Fix = limit acute drugs, add a preventive <b class=std>Std</b>.</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which prescription should the nurse question?" or "which client needs preventive therapy?"</p>
<p>Worked example: a client taking ergotamine for migraines is started on <b>ketoconazole</b> for a fungal infection and now has cold, pale, numb fingers. Reasoning: ketoconazole is a strong CYP3A4 inhibitor → ergotamine builds up → vasospasm. Priority: hold ergotamine and notify the provider. The cold fingers are ischemia, not anxiety or a cold room.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>Abortive vs preventive swap:</b> propranolol and TCAs are <b>preventive</b>; triptans and gepants are <b>abortive</b>.</li>
<li><b>Caffeine "relaxes vessels":</b> in the combo product caffeine <b>narrows</b> blood vessels (S7).</li>
<li><b>Grapefruit rule:</b> it belongs to <b>ubrogepant</b> (CYP3A4), not to acetaminophen or naproxen.</li></ul></div>
<h4>Other headache types <span class=s>Ch 52 S2</span></h4>
<ul><li><b>Migraine:</b> severe, disabling neurologic disorder; episodic or chronic; aura possible; vertigo, nausea, vomiting, photophobia; can be triggered by <b>menstruation</b>.</li>
<li><b>Medication overuse:</b> taking acute drugs <b>10–15+ days a month for 3 months</b>.</li></ul>
<div class=flag>Slide vs standard: slide gives one range. Standard (ICHD-3): 15+ days/month for simple analgesics, 10+ days/month for triptans, ergots, opioids, combination analgesics <b class=std>Std</b>.</div>
<h4>Choosing migraine therapy <span class=s>Ch 52 S4</span></h4>
<ul><li>Guided by severity, associated symptoms (nausea, vomiting), setting (outpatient or inpatient), client-specific factors.</li>
<li><b>Abortive:</b> treats an existing migraine; take at the <b>first sign</b>.</li>
<li><b>Preventive:</b> prevents migraines; for debilitating symptoms or high frequency (<b>more than 8 headache days a month</b>); medication taken often throughout the month.</li></ul>
<h4>Acetaminophen + aspirin + caffeine <span class=s>Ch 52 S7</span></h4>
<ul><li>Combination for migraine or tension headache pain. Acetaminophen = analgesic; aspirin = inhibits prostaglandins; caffeine = narrows blood vessels.</li>
<li>Acetaminophen: chest pain, hepatic impairment. Aspirin: dyspepsia, occult blood loss, <b>tinnitus</b>. Caffeine: insomnia, restlessness, tremors, tachycardia and other CV effects.</li>
<li>Teach: no other OTC acetaminophen/aspirin products at the same time; take with meals if possible; avoid excessive caffeine intake.</li></ul>
<h4>Ergotamine tartrate (ergot alkaloid) <span class=s>Ch 52 S8, S9</span></h4>
<ul><li>Preventive or abortive therapy for migraine, cluster or vascular headaches.</li>
<li>Action: stimulates cranial and peripheral vascular smooth muscle and depresses the central vasomotor centers that regulate vessel diameter → stops hyperactive, painful vascular shifts.</li>
<li>Adverse: <b>absence of pulse</b>, bradycardia, valvular fibrosis, <b>cyanosis</b>, hypertension, chest pain, <b>vasospasm</b>; numbness, paresthesia, weakness; vertigo, N/V; pulmonary, genitourinary, GI and peritoneal fibrosis.</li>
<li>Contraindicated: PVD, hepatic/renal disease, CAD, HTN, pregnancy, lactation.</li></ul>
<div class=flag>Boxed: ergotamine + potent <b>CYP3A4 inhibitors</b> (azole antifungals, some macrolide antibiotics) → vasospasm → cerebral or limb ischemia <span class=s>Ch 52 S9</span>.</div>
<h4>Estradiol (estrogen) <span class=s>Ch 52 S12</span></h4>
<ul><li>Menstrual migraine: most common <b>2 days before menses through day 3 of bleeding</b>. Prophylactic dosing minimizes the premenstrual estrogen decline that triggers the migraine.</li>
<li>Adverse: <b>thromboembolic disorders</b>. Teach: report <b>calf or chest pain</b> right away.</li>
<li>Contraindicated: incomplete bone growth, estrogen-sensitive cancers, thromboembolic disorders, pregnancy.</li></ul>
<h4>Ubrogepant (gepant) <span class=s>Ch 52 S13</span></h4>
<ul><li>CGRP receptor antagonist; CGRP normally <b>surges in an acute migraine</b>. Use: episodic migraine with or without aura.</li>
<li>Adverse: drowsiness, nausea, xerostomia (dry mouth).</li>
<li>Contraindicated with strong CYP3A4 inhibitors; <b>avoid grapefruit juice</b>.</li>
<li>Teach: a <b>high-fat meal</b> delays absorption by 2 hours and lowers concentration about 22%, so avoid high-fat foods with it.</li></ul>
<h4>Prevention drugs <span class=s>Ch 52 S14</span></h4>
<table class=t><tr><th>Class / drug</th><th>Point</th></tr>
<tr><td>Carboxylic acid derivative: valproic acid</td><td>Usually a seizure drug; also prevents migraine</td></tr>
<tr><td>Beta blocker: propranolol</td><td>Slide asks who it is NOT appropriate for: asthma/COPD, bradycardia, heart block, decompensated heart failure; masks hypoglycemia in diabetes <b class=std>Std</b></td></tr>
<tr><td>TCAs: imipramine, amitriptyline</td><td>Help migraine and tension headache; <b>sedating, take at night</b></td></tr>
<tr><td>Vitamins: magnesium, riboflavin</td><td>Moderate efficacy for prevention in studies</td></tr></table>
<h4>Adjuvant drugs <span class=s>Ch 52 S15</span></h4>
<ul><li>Antiemetics for nausea and vomiting of migraine, tension-type and cluster headaches: <b>chlorpromazine, metoclopramide, prochlorperazine</b>.</li>
<li>Opioid analgesics: <b>controversial</b>.</li></ul>
`},

{id:'x50b',ch:'50',bp:0,title:'Also on Ch 53: seizures, other drugs, muscle relaxants',region:'brain',slides:'Ch 53: 2–16, 23–26',
kc:'Status epilepticus = tonic–clonic over 5 minutes or repeated without regaining consciousness. Antiseizure drugs control but do not cure. Abruptly stopping them is a cause of status. Phenobarbital + spreading rash = see provider now (SJS).',
body:`
<h4>Learn it <span class=s>Ch 53 S2–S16, S25, S26</span></h4>
<p><b>The problem.</b> A seizure is <b>sudden, hypersynchronous firing</b>: many neurons fire together when they should not (S3). Where it starts and how far it spreads decides the type: <b>partial</b> starts in one area; <b>generalized</b> involves both sides at once (S4–S7). <b>Status epilepticus</b> = tonic–clonic seizures over 5 minutes or back-to-back without waking (S8): the brain runs out of oxygen and fuel → brain damage or death.</p>
<p><b>How the drugs fix it.</b> Every antiseizure drug does one of two things <b class=std>Std</b>:</p>
<ul>
<li><b>Lower the gas</b>: slow excitatory firing (phenytoin delays sodium entry).</li>
<li><b>Press the brake</b>: boost the calming signal GABA or depress the CNS (diazepam, phenobarbital, valproate, gabapentin's dampening).</li>
</ul>
<p>They <b>control</b> seizures; they <b>do not cure</b> the disorder (S11).</p>
<p><b>Why the nursing rules follow.</b></p>
<ul>
<li><b>Never stop abruptly</b>: the brain adapts to the brake. Remove it → rebound firing → <b>status epilepticus</b> (S10). Same reason for "do not skip doses" with diazepam (S15).</li>
<li><b>Status needs the fastest brake</b>: IV <b>diazepam</b> (benzodiazepine, S14) or parenteral phenobarbital (S12).</li>
<li><b>Brake drugs stack</b>: benzodiazepines, barbiturates, opioids and alcohol all depress breathing → <b>respiratory depression/arrest</b> (boxed, S13, S15). That is why diazepam is contraindicated in <b>acute alcohol intoxication</b> (S15).</li>
<li><b>Phenobarbital + a spreading rash</b> = possible <b>Stevens-Johnson syndrome</b>: see the provider immediately (S16).</li>
<li><b>Serum levels</b> show whether the dose is right, absorbed and actually taken (S23). Therapy fails most often from <b>nonadherence</b>, wrong drug for the type, or changes made too fast (S24).</li>
<li><b>Muscle relaxants</b> are general CNS depressants (S25) → goal is relief <b>without impairing self-care</b>; avoid in respiratory depression or clients who must be alert (S26).</li>
</ul>
<div class=card><b>How the exam asks it</b>
<p>Pattern: "which statement requires immediate follow-up?" or "what is the priority action?"</p>
<p>Worked example: a client's tonic–clonic seizure has continued for 6 minutes and he has not woken between jerking episodes. Reasoning: over 5 minutes without regaining consciousness = <b>status epilepticus</b>, an emergency. Priority: airway, oxygen, and an <b>IV benzodiazepine</b> as prescribed. Checking a drug level or documenting first comes later; the level explains the cause but does not stop the seizure.</p></div>
<div class=trap><b>Don't fall for</b>
<ul><li><b>Benzodiazepines as antidepressants:</b> the slide wording says so, but they are <b>anxiolytics</b>, antiseizure drugs and muscle relaxants <b class=std>Std</b> (see flag below).</li>
<li><b>Simple vs complex partial:</b> simple = consciousness <b>intact</b>; complex = consciousness <b>decreased</b>.</li>
<li><b>Sedation vs respiratory depression:</b> tiredness on phenobarbital is expected; slowed breathing is an emergency.</li></ul></div>
<h4>Terms <span class=s>Ch 53 S2, S3</span></h4>
<ul><li><b>Seizure:</b> brief episode of abnormal electrical activity in brain nerve cells; single event or chronic recurrent pattern. Single events occur with fever, hypoglycemia, hyponatremia, head injury, alcohol/drug withdrawal <b class=std>Std</b> (slide asks "when would that be seen?").</li>
<li><b>Epilepsy:</b> usually begins in <b>childhood or adolescence</b>; adult onset usually has a secondary cause such as a <b>brain tumor</b>. Sudden, abnormal, <b>hypersynchronous</b> neuron firing; usually needs <b>long-term therapy</b>; diagnosed by clinical signs plus abnormal <b>EEG</b>.</li>
<li><b>Convulsion:</b> tonic–clonic seizure with spasmodic contractions of involuntary muscles.</li>
<li><b>Muscle spasm:</b> sudden, involuntary, painful contraction with musculoskeletal trauma. <b>Spasticity:</b> increased muscle tone, stiff awkward movements.</li></ul>
<h4>Seizure types <span class=s>Ch 53 S4–S7</span></h4>
<table class=t><tr><th>Type</th><th>Picture</th></tr>
<tr><td>Partial (focal)</td><td>Begins in one brain area; often a localized lesion (birth injury, trauma, stroke, tumor). Simple motor/sensory signs up to complex abnormal movements and bizarre behavior. Movements automatic, repetitive, inappropriate: chewing, swallowing, aversive movements (automatisms)</td></tr>
<tr><td>Simple partial</td><td>Consciousness <b>not impaired</b></td></tr>
<tr><td>Complex partial</td><td>Level of consciousness <b>decreased</b></td></tr>
<tr><td>Generalized</td><td>Bilateral, symmetric, no discernible point of origin; <b>most common</b> type</td></tr>
<tr><td>Tonic–clonic</td><td>Stiffening then jerking, normally 1–2 min; aura can be present</td></tr>
<tr><td>Absence</td><td>Altered consciousness lasting only seconds</td></tr>
<tr><td>Myoclonic</td><td>Contraction of a muscle or muscle group</td></tr>
<tr><td>Akinetic</td><td>Absence of movement; "drop seizure," sudden loss of tone, about 15 s</td></tr></table>
<h4>Status epilepticus <span class=s>Ch 53 S8–S10</span></h4>
<ul><li><b>Life-threatening emergency.</b> Generalized tonic–clonic convulsions lasting several minutes (usually <b>over 5 minutes</b>) or at close intervals <b>without regaining consciousness</b>.</li>
<li>Hypotension, hypoxia, cardiac dysrhythmias; high risk of permanent brain damage and death unless treated promptly.</li>
<li>Causes: <b>abruptly stopping antiseizure drugs</b>, brain trauma or tumor, systemic or CNS infection, alcohol withdrawal, drug overdose.</li>
<li>Treated with IV benzodiazepine (diazepam) <span class=s>Ch 53 S14</span>; parenteral phenobarbital for acute seizures <span class=s>Ch 53 S12</span>.</li></ul>
<h4>Antiseizure drug basics <span class=s>Ch 53 S11</span></h4>
<ul><li>Usually control seizures; <b>do not cure</b> the underlying disorder.</li>
<li>Difficulties: trials of different drugs, monotherapy vs combination, dose titration, poor seizure control during selection and titration, social stigma, adverse effects (often → poor adherence), drug interactions.</li></ul>
<h4>Phenobarbital (barbiturate) <span class=s>Ch 53 S12, S13</span></h4>
<ul><li>Action: depresses the CNS by inhibiting impulse conduction in the <b>ascending reticular activating system</b>, depressing cerebral cortex and cerebellar function.</li>
<li>Use: sedative and antiepileptic for generalized tonic–clonic and partial seizures; <b>parenteral form for acute seizures</b>.</li>
<li>Adverse: CNS depression, cognitive impairment with sedation, somnolence, agitation, confusion, vertigo, nightmares, <b>Stevens-Johnson syndrome</b>.</li>
<li>Boxed: dependence even at standard doses, life-threatening withdrawal, CNS/<b>respiratory depression</b>, increased suicidal ideation.</li>
<li>Contraindicated: liver failure, pregnancy, any state causing respiratory depression.</li></ul>
<h4>Slide question: phenobarbital <span class=s>Ch 53 S16</span></h4>
<table class=t><tr><th>Statement</th><th>Verdict</th></tr>
<tr><td><b>a. "Rash started on my trunk, now on my arms and legs."</b></td><td><b>See provider immediately</b>: spreading rash = possible Stevens-Johnson syndrome</td></tr>
<tr><td>b. "I will rest if I feel tired."</td><td>Appropriate (sedation expected)</td></tr>
<tr><td>c. "I take my medication routinely and do not skip doses."</td><td>Appropriate</td></tr>
<tr><td>d. "I have my blood levels checked if my breathing decreases."</td><td>Wrong idea, but not the urgent finding: decreased breathing needs emergency care, not a level <b class=std>Std</b></td></tr></table>
<h4>Diazepam (benzodiazepine) <span class=s>Ch 53 S14, S15</span></h4>
<ul><li>Action: exact mechanism unknown; thought to act on the <b>limbic system</b>, producing skeletal muscle relaxation.</li>
<li>Seizure use: severe recurrent convulsive seizures and <b>status epilepticus</b>; also skeletal muscle relaxant.</li>
<li>Adverse: depression, disorientation, restlessness, confusion; <b>paradoxical excitement in the first 2 weeks</b>. Most serious CV effect: <b>cardiovascular collapse with bradycardia and hypotension</b>; life-threatening tachycardia possible.</li>
<li>Boxed: misuse, abuse, addiction, life-threatening withdrawal; <b>with opioids → respiratory arrest</b>.</li>
<li>Contraindicated: acute narrow-angle glaucoma, shock, coma, <b>acute alcohol intoxication</b>, pregnancy.</li>
<li>Teach: <b>do not skip doses</b>; <b>do not stop abruptly</b>, slow taper.</li></ul>
<div class=flag>Slide vs standard: Ch 53 S14 says benzodiazepines are "used as antidepressants." Standard: they are <b>anxiolytics (antianxiety)</b>, antiepileptics and muscle relaxants; they are not antidepressants and can cause depression (listed on S15) <b class=std>Std</b>.</div>
<h4>Monitoring and therapy failure <span class=s>Ch 53 S23, S24</span></h4>
<ul><li>Periodic serum drug levels; document them with dose, seizure control and adverse effects. Levels help assess therapeutic failure, malabsorption and nonadherence, guide dose changes, and evaluate drug-related adverse effects.</li>
<li>Failure causes: nonadherence, inadequate dose, incorrect diagnosis or wrong drug for seizure type, <b>too-frequent changes or premature withdrawal</b>, overdose, alcohol or recreational drug use.</li></ul>
<h4>Skeletal muscle relaxants <span class=s>Ch 53 S25, S26</span></h4>
<ul><li>Decrease muscle spasm or spasticity in neurologic and musculoskeletal disorders: SCI, MS, ALS, acute muscle injury/spasm.</li>
<li>Mechanism: general CNS depression; may involve blocking nerve impulses.</li>
<li>Goal: relieve pain, spasm and spasticity <b>without impairing self-care</b>.</li>
<li>Contraindicated: abnormal kidney or impaired hepatic function, respiratory depression, clients who must be alert for ADLs. Baclofen details: see #40 <span class=s>Ch 53 S27</span>.</li></ul>
`}
);
