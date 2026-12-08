/* Slot '50' — Neuro: Ch 52 Headache/Migraine + Ch 53 Seizures & Skeletal Muscle.
   Blueprint #1–4 and #38–41, then the rest of both decks. S = slide number. Std = standard nursing knowledge (not on slides). */
G.push(
{id:'b1',ch:'50',bp:1,title:'#1 Cluster & tension headache: risk factors',region:'brain',slides:'Ch 52: 2, 5',
kc:'Cluster = severe one-sided pain behind the eye, same time daily for weeks; stress can trigger it. Tension = most common headache, mild and intermittent; stress triggers it.',
body:`
<h4>On the slides <span class=s>S2</span></h4>
<table class=t><tr><th></th><th>Cluster</th><th>Tension-type</th></tr>
<tr><td>Pain</td><td><b>Severe, unilateral</b>, orbitotemporal (behind the eye)</td><td><b>Mild</b>, intermittent, often indistinct</td></tr>
<tr><td>Pattern</td><td>Every day at the <b>same time for several weeks</b></td><td>Most common type in the general population</td></tr>
<tr><td>Trigger</td><td><b>Stress</b></td><td><b>Stress</b></td></tr></table>
<h4>Added risk factors <b class=std>Std</b></h4>
<ul>
<li><b>Cluster:</b> male, age 20–50, smoking, family history, alcohol during a cluster period, nitroglycerin, disrupted sleep.</li>
<li><b>Tension:</b> fatigue, poor sleep, skipped meals, eyestrain, poor posture, neck and shoulder strain, jaw clenching, anxiety or depression.</li>
</ul>
<h4>Cluster picture in a case <span class=s>S5</span></h4>
<p>Man wakes nightly with stabbing pain behind one eye, <b>paces and cannot lie still</b>; same-side red eye, tearing, nasal congestion, mild ptosis.</p>
`},

{id:'b2',ch:'50',bp:2,title:'#2 Why 100% O2 helps cluster headache',region:'brain',slides:'Ch 52: 3, 5',
kc:'High-concentration oxygen causes cerebral vasoconstriction, which aborts the cluster attack. Give by non-rebreather at 12–15 L/min; subcutaneous sumatriptan if oxygen is not enough.',
body:`
<h4>Mechanism <span class=s>S3</span></h4>
<p><b>100% FiO2 → cerebral vasoconstriction</b> → relief. The dilated cranial vessels narrow.</p>
<h4>How it is given <span class=s>S5</span></h4>
<ul>
<li><b>100% oxygen, 12–15 L/min, non-rebreather mask</b>, started at attack onset.</li>
<li><b>Subcutaneous sumatriptan 6 mg</b> available if oxygen is not enough.</li>
<li>Client sits upright, about 15 minutes <b class=std>Std</b>.</li>
</ul>
<h4>Safety <b class=std>Std</b></h4>
<ul><li>No smoking or open flame near oxygen.</li><li>Use caution with COPD and CO2 retention.</li><li>Nasal cannula does not deliver 100%.</li></ul>
`},

{id:'b3',ch:'50',bp:3,title:'#3 Sumatriptan: contraindications',region:'brain',slides:'Ch 52: 10–11',
kc:'No sumatriptan with coronary artery disease or severe hepatic impairment (anything where vasoconstriction is dangerous). Do not combine with other serotonin-raising drugs.',
body:`
<h4>Why the contraindications exist <span class=s>S10</span></h4>
<p>Binds <b>5-HT1D serotonin receptors → constricts cranial blood vessels</b>. It also relieves nausea, vomiting, photophobia and phonophobia. Constriction is the hazard in vascular disease.</p>
<h4>Contraindicated</h4>
<ul>
<li><b>Coronary artery disease</b> <span class=s>S10</span></li>
<li><b>Severe hepatic impairment</b> <span class=s>S10</span></li>
<li>Angina, prior MI, stroke or TIA, peripheral vascular disease, uncontrolled hypertension <b class=std>Std</b></li>
<li>Hemiplegic or basilar migraine <b class=std>Std</b></li>
<li>MAOI within 14 days; ergotamine or another triptan within 24 hours <b class=std>Std</b></li>
</ul>
<h4>Monitor <span class=s>S11</span></h4>
<ul><li><b>Blood pressure</b> (hypertension); chest pain, shock, dizziness, vertigo.</li>
<li>Take at <b>onset</b> of migraine symptoms.</li>
<li><b>Serotonin syndrome</b>: do not combine with other drugs that raise serotonin.</li></ul>
<h4>Adverse effects <span class=s>S10</span></h4>
<p>Dizziness, vertigo, headache, anxiety, malaise, myalgia, fatigue; blood pressure changes, chest pain, cardiogenic shock.</p>
<div class=flag>Sumatriptan–naproxen combination carries boxed warnings for <b>MI/stroke</b> and <b>GI bleeding, ulcer, perforation</b> <span class=s>S11</span>.</div>
`},

{id:'b4',ch:'50',bp:4,title:'#4 Naproxen: risk factors',region:'brain',slides:'Ch 52: 6',
kc:'Boxed warning: cardiovascular events and GI bleeding. Avoid with aspirin/NSAID allergy, renal disease, pregnancy, lactation. Caution: asthma, CV disease, HTN, GI bleed or peptic ulcer.',
body:`
<h4>Use <span class=s>S6</span></h4><p>NSAID prototype (naproxen / naproxen sodium) for acute migraine and headache pain.</p>
<h4>Risk sorting <span class=s>S6</span></h4>
<table class=t><tr><th>Level</th><th>Client factor</th></tr>
<tr><td><b>Do not give</b></td><td>Allergy to aspirin or another NSAID; pregnancy; lactation; history of <b>renal disease</b> (avoid)</td></tr>
<tr><td><b>Use cautiously</b></td><td>Asthma, CV dysfunction, hypertension, GI bleeding, peptic ulcer</td></tr></table>
<h4>Adverse effects <span class=s>S6</span></h4>
<ul><li><b>Most severe:</b> bronchospasm, anaphylaxis, GI bleeding.</li><li>Also nausea, dyspepsia, GI upset.</li></ul>
<h4>Raises the risk further <b class=std>Std</b></h4>
<ul><li>Older age, alcohol use, corticosteroids, anticoagulants (bleeding).</li><li>Dehydration, ACE inhibitor plus diuretic (kidney injury).</li><li>Take with food. Report black stools or coffee-ground emesis.</li></ul>
`},

{id:'b38',ch:'50',bp:38,title:'#38 Phenytoin: teaching',region:'brain',slides:'Ch 53: 19–20, 23',
kc:'Never stop suddenly. Dental checkups (gingival hyperplasia). Medical alert bracelet. Reliable contraception (birth defects). Drug levels: low = seizures; high = nystagmus, lethargy, coma.',
body:`
<h4>Drug <span class=s>S19</span></h4>
<p>Hydantoin; oldest and most widely used antiepileptic, often first choice in adults. <b>Stabilizes the neuron membrane by delaying sodium influx</b>. For tonic–clonic, psychomotor and non-epileptic seizures.</p>
<h4>Teaching <span class=s>S20</span></h4>
<ul>
<li><b>Do not stop suddenly</b> (risk of status epilepticus <span class=s>S10</span>).</li>
<li><b>Medical alert bracelet</b> stating seizure disorder.</li>
<li><b>Regular dental checkups</b>; gingival hyperplasia is common, especially in children. Soft toothbrush and flossing <b class=std>Std</b>.</li>
<li>Use contraception if able to become pregnant: known to cause <b>birth defects</b>. Phenytoin lowers hormonal contraceptive effect, so add a barrier method <b class=std>Std</b>.</li>
<li>Long-term use → <b>osteoporosis</b> (affects vitamin D metabolism).</li>
<li>Have <b>blood levels</b> drawn.</li>
</ul>
<h4>Levels</h4>
<table class=t><tr><th>Level</th><th>Result</th></tr>
<tr><td>Low <span class=s>S20</span></td><td>Seizures</td></tr>
<tr><td><b>10–20 mcg/mL</b> <b class=std>Std</b></td><td>Therapeutic</td></tr>
<tr><td>High <span class=s>S20</span></td><td><b>Nystagmus</b>, lethargy, coma, death</td></tr></table>
<h4>Adverse effects <span class=s>S20</span></h4>
<p>Ataxia, drowsiness, lethargy, nausea, vomiting. Uncommon: allergy, hepatitis, nephritis, bone marrow depression, confusion.</p>
<h4>Also <b class=std>Std</b></h4>
<ul><li>New rash → call at once (Stevens-Johnson syndrome).</li><li>Avoid alcohol. Hirsutism can occur.</li><li>IV: normal saline only, no faster than 50 mg/min in adults, monitor ECG and BP.</li><li>Tube feedings reduce oral absorption; hold per policy.</li></ul>
`},

{id:'b39',ch:'50',bp:39,title:'#39 Valproate: severe risk',region:'brain',slides:'Ch 53: 21–22',
kc:'Most life-threatening: pancreatitis and hepatic failure. Boxed warnings also cover teratogenicity (neural tube defects; 2 forms of birth control). Watch bleeding and bruising.',
body:`
<h4>Drug <span class=s>S21</span></h4>
<p>Valproate (Depakote). Thought to <b>increase GABA</b> effects. For simple and complex absence seizures and Lennox–Gastaut syndrome, alone or combined.</p>
<h4>Severe risks <span class=s>S22</span></h4>
<table class=t><tr><th>Risk</th><th>What to do</th></tr>
<tr><td><b>Pancreatitis</b></td><td><b>Stop</b> valproate at any sign and get care: abdominal pain, nausea, vomiting, anorexia <b class=std>Std</b></td></tr>
<tr><td><b>Hepatic failure</b></td><td>LFTs; report jaundice, dark urine <b class=std>Std</b></td></tr>
<tr><td><b>Teratogen</b></td><td>No use without <b>2 forms of birth control</b>; major malformations, especially <b>neural tube defects</b></td></tr>
<tr><td><b>Bleeding</b></td><td>Check for bleeding/bruising; platelet count, bleeding and clotting times</td></tr></table>
<h4>Levels <span class=s>S22</span></h4>
<ul><li>High → pancreatitis, liver failure, lethargy. Low → seizures.</li><li>Therapeutic <b>50–100 mcg/mL</b> <b class=std>Std</b>.</li></ul>
<h4>Contraindications <span class=s>S22</span></h4><p>Significant hepatic impairment; hypersensitivity.</p>
<h4>Other adverse effects <span class=s>S22</span></h4><p>Nausea, vomiting, indigestion, diarrhea, cramps; sedation, tremor, emotional upset, weakness, suicidal ideation, brain atrophy.</p>
`},

{id:'b40',ch:'50',bp:40,title:'#40 Baclofen: side effects',region:'muscle',slides:'Ch 53: 26–27',
kc:'Drowsiness, dizziness, weakness, fatigue, confusion, headache, insomnia, hypotension, urinary frequency; blood sugar can rise (may need an oral hypoglycemic).',
body:`
<h4>Drug <span class=s>S27</span></h4>
<p>GABA derivative. Appears to <b>reduce impulse transmission from spinal cord to skeletal muscle</b>. Mainly for <b>spasticity of multiple sclerosis</b>.</p>
<h4>Side effects <span class=s>S27</span></h4>
<ul><li>CNS: <b>transient drowsiness</b>, dizziness, weakness, fatigue, confusion, headache, insomnia.</li>
<li>CV/GU: <b>hypotension</b>, urinary frequency.</li>
<li>Metabolic: <b>elevated blood sugar</b>; an oral hypoglycemic may be needed.</li></ul>
<h4>Contraindications <span class=s>S27</span></h4><p>Hypersensitivity; muscle spasm from <b>rheumatic disorders</b>. Class cautions: poor kidney or liver function, respiratory depression, clients who must stay alert <span class=s>S26</span>.</p>
<h4>Safety <b class=std>Std</b></h4>
<ul><li><b>Do not stop abruptly</b>: fever, confusion, hallucinations, rebound spasticity, seizures.</li><li>No alcohol or other CNS depressants. No driving until effects are known. Rise slowly.</li></ul>
`},

{id:'b41',ch:'50',bp:41,title:'#41 Gabapentin: guidance',region:'brain',slides:'Ch 53: 17–18',
kc:'Do not stop abruptly. Take with food to lessen GI upset. Watch for dizziness, somnolence, ataxia and suicidal ideation.',
body:`
<h4>Uses <span class=s>S17</span></h4>
<ul><li>FDA-approved: <b>adjunct for partial seizures</b>; <b>postherpetic neuralgia</b>.</li>
<li>Off-label: alcohol withdrawal, refractory cough, generalized anxiety, fibromyalgia, hiccups, neuropathic pain, restless legs.</li>
<li>Action: inhibits postsynaptic responses and blocks post-tetanic potentiation, keeping synaptic transmission in check.</li></ul>
<h4>Guidance <span class=s>S18</span></h4>
<ul><li><b>Do not stop abruptly.</b></li><li><b>Take with food</b> to lessen GI upset.</li></ul>
<h4>Adverse effects <span class=s>S18</span></h4><p>Dizziness, somnolence, insomnia, ataxia; pruritus, dry mouth, dyspepsia, nausea, vomiting, <b>suicidal ideation</b>.</p>
<h4>Also <b class=std>Std</b></h4>
<ul><li>Antacids lower absorption: take gabapentin at least 2 hours after.</li><li>Reduce dose in kidney impairment.</li><li>With opioids or alcohol → respiratory depression.</li><li>Peripheral edema and weight gain can occur.</li></ul>
`},

{id:'x50a',ch:'50',bp:0,title:'Also on Ch 52: headache types & other drugs',region:'brain',slides:'Ch 52: 2–15',
kc:'Abortive = at first sign. Preventive = more than 8 headache days a month or debilitating. Medication overuse headache = acute drugs 10–15 or more days a month for 3 months.',
body:`
<h4>Other headache types <span class=s>S2</span></h4>
<ul><li><b>Migraine:</b> severe, disabling, episodic or chronic; aura possible; vertigo, nausea, vomiting, photophobia; menstruation can trigger.</li>
<li><b>Medication overuse:</b> acute drugs <b>10–15+ days a month for 3 months</b>.</li></ul>
<h4>Choosing therapy <span class=s>S3–4</span></h4>
<ul><li>Tension: rest, relaxation, stress reduction; acetaminophen, aspirin, NSAIDs.</li>
<li>Migraine choice depends on severity, nausea/vomiting, setting, client factors.</li></ul>
<h4>Acetaminophen + aspirin + caffeine <span class=s>S7</span></h4>
<ul><li>Analgesic + prostaglandin inhibitor + vessel narrowing.</li>
<li>Acetaminophen: chest pain, hepatic impairment. Aspirin: dyspepsia, occult blood loss, <b>tinnitus</b>. Caffeine: insomnia, tremor, tachycardia.</li>
<li>No other OTC acetaminophen/aspirin; take with meals; no excess caffeine.</li></ul>
<h4>Ergotamine <span class=s>S8–9</span></h4>
<ul><li>Ergot alkaloid; prevents or aborts migraine, cluster, vascular headache.</li>
<li>Adverse: absent pulse, cyanosis, vasospasm, chest pain, HTN, bradycardia, numbness, weakness, N/V, fibrosis (valvular, pulmonary, peritoneal).</li>
<li>Contraindicated: PVD, CAD, HTN, hepatic/renal disease, pregnancy, lactation.</li></ul>
<div class=flag>Boxed: ergotamine + strong <b>CYP3A4 inhibitors</b> (azole antifungals, some macrolides) → vasospasm, cerebral or limb ischemia <span class=s>S9</span>.</div>
<h4>Estradiol <span class=s>S12</span></h4>
<ul><li>Menstrual migraine (2 days before menses through day 3): blunts the estrogen drop.</li>
<li>Risk: <b>thromboembolism</b>. Report calf or chest pain. No: incomplete bone growth, estrogen-sensitive cancer, clot disorders, pregnancy.</li></ul>
<h4>Ubrogepant <span class=s>S13</span></h4>
<ul><li>CGRP receptor antagonist (gepant) for episodic migraine, with or without aura.</li>
<li>Drowsiness, nausea, dry mouth. No strong CYP3A4 inhibitors or grapefruit. High-fat meal delays absorption 2 hr.</li></ul>
<h4>Prevention <span class=s>S14</span></h4>
<table class=t><tr><th>Drug</th><th>Point</th></tr>
<tr><td>Valproate</td><td>Antiseizure drug also used for prevention</td></tr>
<tr><td>Propranolol</td><td>Not for asthma/COPD, bradycardia, heart block <b class=std>Std</b></td></tr>
<tr><td>Amitriptyline, imipramine</td><td>Migraine and tension; sedating, take at night</td></tr>
<tr><td>Magnesium, riboflavin</td><td>Moderate efficacy</td></tr></table>
<h4>Adjuvants <span class=s>S15</span></h4>
<p>Antiemetics: <b>metoclopramide, prochlorperazine, chlorpromazine</b>. Opioids are controversial.</p>
`},

{id:'x50b',ch:'50',bp:0,title:'Also on Ch 53: seizures, other drugs, muscle relaxants',region:'brain',slides:'Ch 53: 2–16, 23–27',
kc:'Status epilepticus = tonic–clonic over 5 minutes or repeated without regaining consciousness. Antiseizure drugs control but do not cure. Abrupt stop is a leading cause of status.',
body:`
<h4>Terms <span class=s>S2–3</span></h4>
<ul><li><b>Seizure:</b> brief abnormal electrical activity. <b>Epilepsy:</b> recurrent; diagnosed by signs plus EEG; adult onset suggests a secondary cause.</li>
<li><b>Spasm:</b> sudden painful contraction after trauma. <b>Spasticity:</b> increased tone, stiff movement.</li></ul>
<h4>Seizure types <span class=s>S4–7</span></h4>
<table class=t><tr><th>Type</th><th>Picture</th></tr>
<tr><td>Simple partial</td><td>One brain area; consciousness intact</td></tr>
<tr><td>Complex partial</td><td>Decreased consciousness; automatisms (chewing, swallowing)</td></tr>
<tr><td>Tonic–clonic</td><td>Stiffening and jerking, 1–2 min; aura possible</td></tr>
<tr><td>Absence</td><td>Seconds of altered consciousness</td></tr>
<tr><td>Myoclonic</td><td>Contraction of a muscle or group</td></tr>
<tr><td>Akinetic</td><td>"Drop" seizure, sudden loss of tone, about 15 s</td></tr></table>
<h4>Status epilepticus <span class=s>S8–10</span></h4>
<ul><li>Over 5 min, or repeated without regaining consciousness. Hypotension, hypoxia, dysrhythmias; brain damage, death.</li>
<li>Causes: stopping antiseizure drugs, trauma, tumor, infection, alcohol withdrawal, overdose.</li></ul>
<h4>Phenobarbital (barbiturate) <span class=s>S12–13, 16</span></h4>
<ul><li>CNS depressant for tonic–clonic and partial seizures; parenteral for acute seizures.</li>
<li>Sedation, cognitive impairment, confusion, nightmares, <b>Stevens-Johnson syndrome</b>. A spreading rash needs care now.</li>
<li>Boxed: dependence, withdrawal, respiratory depression, SI. No: liver failure, pregnancy, respiratory depression.</li></ul>
<h4>Diazepam (benzodiazepine) <span class=s>S14–15</span></h4>
<ul><li>Severe recurrent seizures, <b>status epilepticus</b>, muscle relaxation.</li>
<li>Confusion, depression, paradoxical excitement (first 2 weeks), CV collapse.</li>
<li>Boxed: misuse, withdrawal, respiratory arrest with opioids. No: narrow-angle glaucoma, shock, coma, acute alcohol intoxication, pregnancy. Taper.</li></ul>
<h4>Monitoring and failure <span class=s>S11, 23–24</span></h4>
<ul><li>Periodic serum levels, compared with dose, seizure control, adverse effects.</li>
<li>Failure: nonadherence, low dose, wrong drug or diagnosis, early withdrawal, alcohol or drug use.</li></ul>
<h4>Skeletal muscle relaxants <span class=s>S25–26</span></h4>
<ul><li>Spasm/spasticity from spinal cord injury, MS, ALS, acute injury; general CNS depression.</li>
<li>Goal: relief <b>without losing self-care ability</b>.</li>
<li>No/caution: kidney or liver impairment, respiratory depression, need to stay alert.</li></ul>
`}
);
