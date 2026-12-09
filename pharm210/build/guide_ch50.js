/* Slot '50' — Neuro: Ch 52 Headache/Migraine + Ch 53 Seizures & Skeletal Muscle.
   Blueprint #1–4 and #38–41, then the rest of both decks. Every line of src/ch52_slides.txt and src/ch53_slides.txt is covered here.
   Cites read "Ch 52 S6". Std = standard nursing knowledge (not on slides). class=flag "Slide vs standard" = slide wording differs from standard pharmacology; slide version kept. */
G.push(
{id:'b1',ch:'50',bp:1,title:'#1 Cluster & tension headache: risk factors',region:'brain',slides:'Ch 52: 2, 3, 5',
kc:'Cluster = severe one-sided pain behind the eye, same time every day for several weeks; stress can trigger it. Tension = most common headache, mild, intermittent, indistinct; stress triggers it.',
body:`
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
