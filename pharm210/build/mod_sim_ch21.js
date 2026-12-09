/* Sim Lab module data: Eye, Ear & Skin (Ch 59-61), topics b5-b18. Engine: mod_sim.js (SIM.push auto-adds checks to XQ).
   Every step and check targets that topic's blueprint focus (TOPICS.md). fx = tested fact. Sources: src/ch59-61_slides.txt,
   src/master_guide.txt; anything else marked Std. Angles chosen to differ from QB/SW/PM/TR/MK/NGN/XR items on the same topics. */
{
const S21=[
/* ---------- #5 Topical hydrocortisone: correct use ---------- */
{id:'sim-b5',tp:'b5',title:'Hydrocortisone cream: coach the routine',region:'skin',
intro:'Ms. Okonkwo-Lind, 34, has red, scaly seborrheic dermatitis patches on both forearms. The provider prescribed hydrocortisone 1% cream twice daily. You coach correct use at the dermatology clinic (Ch 61 S11, S13).',
steps:[
{kind:'sort',prompt:'She describes her plan. Sort each part.',buckets:['Correct use','Needs correction'],items:[
['A thin layer on the red, scaly patches only',0,'Apply only to affected areas (Ch 61 S13).'],
['Spreading it 5 cm onto normal skin around each patch “to stop it spreading”',1,'Healthy skin gains nothing and adds absorption: avoid healthy skin (S13).'],
['Wrapping both forearms in plastic wrap overnight “to seal it in”',1,'Occlusion raises absorption and the risk of Cushing syndrome (S13).'],
['Using her sister’s leftover clobetasol because it is “stronger”',1,'Start with the lowest potency (S13); clobetasol is a very high-potency steroid (Std).'],
['Calling the provider if the patches are not better by about 4 weeks',0,'Usual rule is 4 weeks or less (S13).'],
['Washing her hands after each application',0,'Keeps steroid off the face and eyes (Std).']]},
{kind:'order',prompt:'Put her application routine in order.',items:[
['Perform hand hygiene',"Clean hands first (Std)."],
['Gently clean the patch and pat it dry',"Clean, dry skin; no rubbing that irritates the lesion (Std)."],
['Apply a thin film to the patch only',"Affected area only (S13); dose depends on area and method (S11)."],
['Rub it in gently until it disappears',"A thin layer is enough (Std)."],
['Wash hands and leave the area uncovered unless prescribed',"No occlusion unless ordered (S13)."]]},
{kind:'pick',prompt:'Day 26: the patches are 80% better. She wants to keep using the cream daily “for months so it never comes back.” Best response?',scene:'<p>Forearm skin: faint pink, no scale. No new patches.</p>',options:[
['Topical steroids are usually used 4 weeks or less; let’s ask the provider about a plan or a break',1,'Usual rule is 4 weeks or less; longer courses may use a vacation off the drug (S13).'],
['That is fine, because 1% hydrocortisone is low potency and safe long term',0,'Low potency still follows the shortest-duration rule (S13).'],
['Apply it to all of your forearm skin from now on to prevent new patches',0,'Never apply to healthy skin (S13).'],
['Stop it today and never use a steroid cream again',0,'Overstates the risk; the provider sets the plan, and a break can be used if longer therapy is needed (S13).']]}],
check:[
{fmt:'mc',fx:'Larger treated area raises total topical steroid dose: no extra amount or frequency',stem:`<p>Mr. Delacroix-Hayes, 58, has itchy psoriasis plaques covering both legs and much of his back. He is prescribed hydrocortisone 1% cream.</p><p>Which statement shows he understands correct use?</p>`,
o:[["“My patches cover a lot of skin, so I will use only the prescribed amount.”",1,"Your response is correct: dose depends on drug strength, area and method (Ch 61 S11); a large area already means more absorbed drug."],
["“I will put extra on the biggest plaques so they clear faster.”",0,"Your response is incorrect: thicker layers add absorption without faster clearing (Std)."],
["“I will cover my legs with plastic wrap at night to help it soak in.”",0,"Your response is incorrect: occlusion raises absorption and Cushing risk (S13)."],
["“I will rub it on the clear skin between plaques to prevent new ones.”",0,"Your response is incorrect: apply only to affected areas; avoid healthy skin (S13)."]],
st:"Big area = big dose already. Thin, prescribed amount, affected skin only.",src:"Ch 61 S11, S13"},
{fmt:'mx',fx:'Home hydrocortisone: prescribed frequency only, healthy facial skin excluded, site reaction reported',stem:`<p>Ms. Halvorsen-Tate, 41, uses hydrocortisone 1% cream twice daily for contact dermatitis on her wrist. She describes her week at a follow-up visit.</p><p>For each action, specify whether it is correct use or needs more teaching.</p>`,
cols:['Correct use','Needs more teaching'],rowHead:'Client action',rows:[
["Applies a thin film twice daily as prescribed",0,"Matches the prescription; lowest potency, affected area (S13)."],
["Adds a third and fourth application on days the itch is worse",1,"More applications than prescribed raise absorption, not speed of healing (Std)."],
["Applies it to the wrist rash but not the normal skin of her palm",0,"Affected areas only (S13)."],
["Rubs the leftover cream on her face to prevent a rash there",1,"Healthy skin must be avoided (S13); facial skin is thin and absorbs more (Std)."],
["Calls the clinic about new burning and redness where she applies it",0,"Hypersensitivity at the site is a listed adverse reaction; reporting it is correct (S13)."]],
st:"Prescribed amount, prescribed times, affected skin only; report site reactions.",src:"Ch 61 S13"}]},

/* ---------- #6 Doxycycline: how to take to reduce GI upset ---------- */
{id:'sim-b6',tp:'b6',title:'Doxycycline: rebuild the dosing routine',region:'skin',
intro:'Mr. Bekele, 20, started doxycycline 100 mg orally twice daily for inflammatory acne. After two days he reports epigastric burning and nausea after each dose. You rebuild his routine (Ch 61 S14).',
steps:[
{kind:'pick',prompt:'Which change best reduces his GI upset?',scene:'<p>His current routine: 0700 dose on an empty stomach before his run; 2300 dose with a sip of water, then straight to bed.</p>',options:[
['Move the doses to breakfast and dinner, each with a full glass of water',1,'Food lessens doxycycline GI distress, and a full glass of water with no bedtime dose prevents esophageal irritation (S14; Std).'],
['Take both doses together at bedtime so he sleeps through the nausea',0,'Lying down after a dose causes esophagitis, and doubling up was not prescribed (Std).'],
['Take each dose with a glass of milk to coat the stomach',0,'Calcium binds doxycycline and lowers absorption (Std).'],
['Take a calcium antacid with each dose',0,'Antacids bind doxycycline; separate by about 2 hours (Std).']]},
{kind:'sort',prompt:'Sort what he can have with the dose and what must be kept about 2 hours apart.',buckets:['OK with the dose','Keep about 2 h apart'],items:[
['A full 8-oz (240 mL) glass of water',0,'Washes the capsule into the stomach (Std).'],
['Toast with jam',0,'Non-dairy food reduces GI distress (Std).'],
['Rice and chicken dinner',0,'Non-dairy meal (Std).'],
['Yogurt',1,'Dairy calcium binds the drug (Std).'],
['Iron supplement',1,'Iron binds the drug (Std).'],
['Magnesium antacid',1,'Magnesium binds the drug (Std).']]},
{kind:'order',prompt:'Order his new evening dose routine.',items:[
['Sit upright at the table for dinner',"Upright position from the start (Std)."],
['Swallow the capsule with a full glass of water during the meal',"Food + water reduce GI upset and esophageal contact (S14; Std)."],
['Stay sitting or standing for at least 30 minutes',"Prevents reflux of the capsule into the esophagus (Std)."],
['Lie down for sleep hours later',"No dose right before bed (Std)."]]}],
check:[
{fmt:'mc',fx:'Night-shift worker: take doxycycline with a meal at least 30 min before lying down, not at sleep time',stem:`<p>Ms. Ferreira-Nunes, 23, takes doxycycline twice daily for rosacea. She works nights and sleeps from 0800 to 1500. She has nausea after doses.</p><p>Which plan for her first daily dose should the nurse recommend?</p>`,
o:[["With her meal at 0630, then stay up at least 30 minutes",1,"Your response is correct: a meal reduces GI distress (S14; Std), and staying upright prevents esophagitis (Std)."],
["Right as she lies down at 0800 so the nausea passes during sleep",0,"Your response is incorrect: lying down after a dose lets the capsule irritate the esophagus (Std)."],
["At 0800 with a glass of milk to settle her stomach",0,"Your response is incorrect: dairy binds doxycycline, and 0800 is her bedtime (Std)."],
["On waking at 1500, before she eats anything",0,"Your response is incorrect: an empty stomach worsens epigastric pain (S14; Std)."]],
st:"Doxycycline: with food, full glass of water, upright 30 min. Bedtime = the person’s sleep time, whatever the clock says.",src:"Ch 61 S14; Std"},
{fmt:'sata',fx:'Teen athlete taking doxycycline in the car: GI routine SATA (water, non-dairy food, upright, not before bed)',stem:`<p>Kai Nakamura, 17, takes doxycycline for acne. He swallows it in the car on the way to practice, usually with a sports drink and nothing to eat. He reports epigastric pain.</p><p>Which instructions should the nurse include to reduce his GI upset? <b>Select all that apply.</b></p>`,
o:[["Take it with a full glass of water",1,"Correct: reduces esophageal and gastric irritation (Std)."],
["Take it with a non-dairy snack or meal",1,"Correct: food lessens GI distress, a listed effect (S14; Std)."],
["Stay sitting or standing at least 30 minutes after the dose",1,"Correct: prevents esophagitis (Std)."],
["Avoid taking it right before lying down for the night",1,"Correct: bedtime doses with lying down cause esophageal injury (Std)."],
["Take it with a protein shake made with milk",0,"Incorrect: milk calcium binds doxycycline (Std)."],
["Chew an antacid tablet with each dose",0,"Incorrect: antacids bind doxycycline; separate by about 2 hours (Std)."],
["Swallow it with just enough liquid to get it down",0,"Incorrect: too little fluid leaves the capsule in the esophagus (Std)."]],
st:"Water, non-dairy food, upright, not at bedtime.",src:"Ch 61 S14; Std"}]},

/* ---------- #7 Doxycycline: side effects ---------- */
{id:'sim-b7',tp:'b7',title:'Doxycycline triage line',region:'skin',
intro:'Ms. Lindqvist-Obi, 26, is in week 3 of doxycycline for acne. She calls the clinic triage line with several concerns (Ch 61 S14).',
steps:[
{kind:'sort',prompt:'Sort each concern she reports.',buckets:['Expected: teach and continue','Report today'],items:[
['Mild epigastric discomfort after doses',0,'Epigastric pain and GI distress are listed side effects (S14); manage with food and water.'],
['Burns faster than usual on her forearms in the sun',0,'Photosensitivity is a listed side effect (S14): sunscreen and clothing.'],
['Thick white vaginal discharge with itching',1,'Yeast superinfection needs treatment (Std).'],
['Severe headache with blurred vision',1,'Possible intracranial hypertension (Std).'],
['A positive home pregnancy test',1,'Tetracyclines affect fetal teeth and bone: stop and notify (Std).'],
['Pain behind the breastbone when swallowing',1,'Esophagitis (Std).']]},
{kind:'pick',prompt:'She is going on a beach vacation next week. Best teaching?',scene:'<p>She plans to be outdoors most afternoons.</p>',options:[
['Broad-spectrum sunscreen, a hat, long sleeves, and shade at midday',1,'Photosensitivity is a slide-listed effect; protection prevents burns (S14; Std).'],
['Stop the doxycycline during the trip, then restart',0,'Interrupting therapy is not the fix; sun protection is.'],
['A tanning bed beforehand will build a protective base tan',0,'UV from tanning beds triggers the same reaction (Std).'],
['Photosensitivity only happens in the first week, so she is safe now',0,'It lasts as long as she takes the drug (Std).']]},
{kind:'pick',prompt:'She asks whether her 6-year-old son can use her leftover doxycycline for a skin infection.',scene:'<p>Her son has a few red bumps on his leg.</p>',options:[
['No: under age 8 it can permanently stain developing teeth',1,'Doxycycline discolors developing teeth (Std).'],
['Yes, at half her dose',0,'Never share prescriptions; tooth staining risk under 8 (Std).'],
['Yes, if he takes it with milk',0,'Milk binds the drug and does not change the tooth risk (Std).'],
['Only if he has no allergies',0,'Allergy history is not the main barrier here (Std).']]}],
check:[
{fmt:'mx',fx:'Older adult on doxycycline for rosacea: expected effects vs findings needing follow-up',stem:`<p>Mr. Achterberg, 66, has taken doxycycline for rosacea for 10 days. He reports several symptoms at a clinic visit.</p><p>For each finding, specify whether it is an expected effect to manage or needs provider follow-up.</p>`,
cols:['Expected: manage','Needs follow-up'],rowHead:'Finding',rows:[
["Burning in the upper abdomen after doses",0,"Epigastric pain is a listed side effect (S14)."],
["Reddened neck after mowing the lawn",0,"Photosensitivity is listed (S14); teach protection."],
["White patches on the tongue that do not wipe off",1,"Oral candidiasis = superinfection (Ch 61 S15)."],
["Six watery stools a day with cramping and fever",1,"Possible C. difficile superinfection (Std)."],
["Mild nausea that eases when he takes it with lunch",0,"GI distress managed with food (S14)."]],
st:"GI distress and sun sensitivity are expected; superinfection signs are not.",src:"Ch 61 S14–15; Std"},
{fmt:'mc',fx:'Outdoor worker on doxycycline: photosensitivity is the job-related teaching priority',stem:`<p>Mr. Ruiz-Calder, 44, is a landscaper starting doxycycline for rosacea.</p><p>Which side effect should the nurse emphasize most in relation to his job?</p>`,
o:[["Photosensitivity",1,"Your response is correct: listed doxycycline effect (S14); he is in the sun all day, so sunscreen, hat and long sleeves matter most."],
["Tooth discoloration",0,"Your response is incorrect: risk is in children under 8 (Std)."],
["Tendon rupture",0,"Your response is incorrect: a fluoroquinolone boxed warning (Ch 60 S8)."],
["Hearing loss",0,"Your response is incorrect: not a doxycycline effect."]],
st:"Doxycycline slide trio: epigastric pain, GI distress, photosensitivity.",src:"Ch 61 S14"}]},

/* ---------- #8 Acyclovir use with HSV ---------- */
{id:'sim-b8',tp:'b8',title:'Acyclovir: cold sore action plan',region:'skin',
intro:'Mr. Iwasaki, 31, has recurrent cold sores (HSV-1) on his lip. He was prescribed oral acyclovir to start with his next outbreak (Ch 61 S6, S15).',
steps:[
{kind:'sort',prompt:'What can acyclovir do for him?',buckets:['Acyclovir can do this','Acyclovir cannot do this'],items:[
['Shorten this outbreak',0,'Reduces length of symptoms (S15).'],
['Make the sores less severe',0,'Reduces severity (S15).'],
['Come as an oral or topical form',0,'Applied topically or given orally (S15).'],
['Remove the virus from his body',1,'Not curative: HSV-1 is chronic (S15).'],
['Guarantee no future outbreaks',1,'HSV recurs; the drug treats episodes (S15).'],
['Clear a yeast rash in a skin fold',1,'Candida is treated with an antifungal such as nystatin (S15).']]},
{kind:'order',prompt:'Order his plan for the next outbreak.',items:[
['Notices tingling or burning at the lip border',"Prodrome signals the start (Std)."],
['Starts acyclovir right away as prescribed',"Earliest start gives the most benefit (Std)."],
['Avoids kissing and sharing cups until the sore heals',"Lesions spread HSV (Std)."],
['Finishes the prescribed course even after the sore crusts',"Complete the course (Std)."]]},
{kind:'pick',prompt:'He asks, “Is this the same herpes as genital herpes?” Best answer?',scene:'<p>He looks worried and lowers his voice.</p>',options:[
['HSV-1 usually affects the face and neck, HSV-2 the genitals; acyclovir treats both',1,'HSV-1 face/neck, HSV-2 genitalia (S6); acyclovir is used for both (S15).'],
['Yes, they are the same virus, so you also have genital herpes',0,'Type 1 vs type 2 differ by usual site (S6).'],
['Acyclovir only works on genital herpes',0,'It treats HSV-1 and HSV-2 (S15).'],
['Cold sores are bacterial, so this is different',0,'Cold sores are viral (S6).']]}],
check:[
{fmt:'hl',fx:'Highlight acyclovir misconceptions in a client portal message (cure, late start, stopping early)',stem:`<p>The nurse reads a patient-portal message from Ms. Oyelaran-Diaz, 27, who has genital HSV-2 and a new acyclovir prescription.</p><p><b>Click to highlight the statements that show she misunderstands acyclovir.</b></p>`,
p:["“I picked up the pills today. ",["I will take them only once the blisters are fully out",1,"Misunderstanding: starting at the first tingle gives the most benefit (Std)."],". ",["I know this should make outbreaks shorter and less painful",0,"Correct: reduces length and severity (S15)."],". ",["After this course the virus will be gone for good",1,"Misunderstanding: not curative; HSV-2 is chronic (S15)."],". ",["I will stop the pills as soon as the sores stop hurting",1,"Misunderstanding: finish the prescribed course (Std)."],". ",["I will drink plenty of water while taking them",0,"Correct: hydration protects the kidneys with oral acyclovir (Std)."],".”"],
st:"Acyclovir: start early, finish the course, shortens and eases outbreaks, does not cure.",src:"Ch 61 S15; Std"},
{fmt:'mc',fx:'Answering “why treat if it is not curable?”: acyclovir shortens and eases each HSV outbreak',stem:`<p>Mr. Delgado-Pryce, 52, has his first HSV-1 outbreak on his chin. He asks, “Why take acyclovir if it can’t cure herpes?”</p><p>Which response by the nurse is best?</p>`,
o:[["“It makes this outbreak shorter and less severe.”",1,"Your response is correct: acyclovir reduces length and severity of symptoms; HSV is chronic (Ch 61 S15)."],
["“It prevents you from ever passing the virus to anyone.”",0,"Your response is incorrect: it does not remove the virus or end transmission (S15; Std)."],
["“It will cure you if you take every dose.”",0,"Your response is incorrect: not curative (S15)."],
["“It treats the bacteria that infect the sores.”",0,"Your response is incorrect: acyclovir is an antiviral (S15)."]],
st:"Purpose = shorter, milder outbreaks. Not a cure.",src:"Ch 61 S15"}]},

/* ---------- #9 Isotretinoin: side effects & teaching ---------- */
{id:'sim-b9',tp:'b9',title:'Isotretinoin start-of-therapy visit',region:'skin',
intro:'Ms. Brannigan, 19, has severe nodular acne that did not respond to topical agents or doxycycline. She is starting isotretinoin today (Ch 61 S17).',
steps:[
{kind:'pick',prompt:'You have 5 minutes before she leaves. Which teaching comes first?',scene:'<p>She is sexually active and uses condoms “most of the time.”</p>',options:[
['Two forms of birth control because of the risk of birth defects',1,'Patient teaching most important: birth defects → 2 forms of birth control (S17).'],
['Use lip balm for dry lips',0,'Dryness is common but not the priority (S17).'],
['Wear sunscreen outdoors',0,'Sun sensitivity matters, but birth defects come first (S17).'],
['Acne may flare in the first weeks',0,'Not the safety priority (Std).']]},
{kind:'sort',prompt:'Sort what she may notice on isotretinoin.',buckets:['Common: manage','Report promptly'],items:[
['Very dry, cracked lips',0,'Listed common effect (S17).'],
['Dry, gritty eyes',0,'Listed common effect (S17); artificial tears (Std).'],
['Sunburns more easily',0,'Sun sensitivity is listed (S17).'],
['Yellow eyes and dark urine',1,'Liver injury: liver function is monitored (S17).'],
['Feeling hopeless and withdrawn',1,'Depression or suicidal ideation (S17).'],
['A missed period',1,'Possible pregnancy: birth defect risk (S17).']]},
{kind:'pick',prompt:'She shows you her “hair, skin and nails” gummy. The label lists vitamin A 3,000 mcg. What do you say?',scene:'<p>She takes 2 gummies daily.</p>',options:[
['Stop the gummy: no other vitamin A supplements with isotretinoin',1,'Isotretinoin is a vitamin A derivative; additive toxicity (S17).'],
['Keep taking it: it helps the dry skin',0,'Vitamin A supplements are not allowed (S17).'],
['Take it at a different time of day',0,'Spacing does not remove additive vitamin A (S17).'],
['Cut back to one gummy',0,'Still extra vitamin A (S17).']]}],
check:[
{fmt:'mc',fx:'Male on isotretinoin: depression/SI teaching applies; the two-contraception rule is for clients who can become pregnant',stem:`<p>Mr. Oduya, 18, starts isotretinoin for severe acne.</p><p>Which teaching should the nurse include for him?</p>`,
o:[["Report sadness or thoughts of self-harm right away",1,"Your response is correct: advise on possible depression or suicidal ideation (Ch 61 S17) for every client."],
["Use two forms of birth control during therapy",0,"Your response is incorrect: that rule protects a pregnancy in a client who can become pregnant (S17)."],
["Add a vitamin A supplement to boost results",0,"Your response is incorrect: no other vitamin A supplements (S17)."],
["Stop the drug if his lips become dry",0,"Your response is incorrect: dry lips are an expected effect (S17)."]],
st:"Mood/SI and liver monitoring apply to everyone on isotretinoin.",src:"Ch 61 S17"},
{fmt:'cloze',fx:'Isotretinoin dry eyes in a contact lens wearer: artificial tears, glasses if lenses become uncomfortable',stem:`<p>Ms. Teodoro, 22, wears contact lenses daily and starts isotretinoin.</p>`,
s:'Isotretinoin commonly causes {0}, so the nurse teaches her to {1}.',
b:[[["very dry eyes",1,"Dry lips, skin and eyes are listed common effects (S17)."],["excess tearing",0,"The drug reduces oil and moisture."],["pupil dilation",0,"That is an anticholinergic eye effect (Ch 59 S5)."]],
[["use artificial tears and switch to glasses if lenses feel uncomfortable",1,"Std: lubricate and protect the dry cornea."],["stop isotretinoin if her eyes feel dry",0,"Dryness is expected, not a reason to stop (S17)."],["wear lenses overnight to keep the eyes moist",0,"Overnight wear raises corneal injury risk (Std)."]]],
st:"Dry lips, skin and eyes are expected; manage them.",src:"Ch 61 S17; Std"}]},

/* ---------- #10 Ciprofloxacin: side effects & what to do ---------- */
{id:'sim-b10',tp:'b10',title:'Ciprofloxacin on the ENT unit',region:'ear',
intro:'Mr. Abernathy, 72, has type 2 diabetes and takes prednisone for COPD. He is admitted with necrotizing otitis externa (Pseudomonas) and receives ciprofloxacin IV (Ch 60 S3, S8).',
steps:[
{kind:'sort',prompt:'Sort each finding during his ciprofloxacin course.',buckets:['Expected: teach and continue','Hold and notify now'],items:[
['Nausea after the dose',0,'GI effects (N/V, cramping) are listed (S8).'],
['Mild abdominal cramping',0,'Listed GI effect (S8).'],
['Sunburn after 15 minutes outdoors',0,'Photosensitivity is listed (S8): protect skin.'],
['Pain and swelling at the back of the heel',1,'Boxed warning: tendinitis or tendon rupture (S8).'],
['Burning and numbness in both feet',1,'Boxed warning: peripheral neuropathy (S8).'],
['New hallucinations at night',1,'Boxed warning CNS effects: psychosis, seizures, SI (S8).']]},
{kind:'vitals',prompt:'Day 3: he says his heart is “fluttering” and he feels lightheaded. What do you do first?',mon:{who:'Mr. Abernathy, 72',dx:'Necrotizing otitis externa on IV ciprofloxacin',hr:116,bp:'102/60',spo2:95,rr:20,t:'37.2 °C (99.0 °F)',alarm:['hr']},options:[
['Obtain a 12-lead ECG, hold the next dose, and notify the provider',1,'Ciprofloxacin carries a boxed warning for QT prolongation (S8).'],
['Reassure him that palpitations are expected with antibiotics',0,'Palpitations with a QT-prolonging drug need evaluation (S8).'],
['Give the next dose early to clear the infection faster',0,'Increases drug exposure.'],
['Encourage him to walk to the bathroom to see if it passes',0,'Lightheaded = fall risk; assess the rhythm first.']]},
{kind:'pick',prompt:'He goes home on oral ciprofloxacin and prednisone. Which tendon instruction is most important?',scene:'<p>He walks 2 miles daily.</p>',options:[
['At the first heel or ankle pain, stop exercising, rest the leg and call the provider',1,'Boxed warning: tendon rupture; age over 60 and steroids raise the risk (S8; Std).'],
['Stretch the calf hard each morning to prevent tendon pain',0,'Exercise does not prevent drug-related tendinopathy (Std).'],
['Double the prednisone if his tendons ache',0,'Steroids increase tendon risk (Std).'],
['Tendon pain is expected and will pass',0,'Tendon pain is a boxed-warning red flag (S8).']]}],
check:[
{fmt:'mc',fx:'New-onset seizure during ciprofloxacin therapy = CNS boxed-warning effect: protect, hold next dose, report',stem:`<p>Mr. Ibekwe, 69, has no seizure history. On day 2 of IV ciprofloxacin for necrotizing otitis externa, he has a 60-second tonic-clonic seizure. He is now drowsy, side-lying, with SpO₂ 95%.</p><p>How should the nurse interpret and act on this event?</p>`,
o:[["A CNS boxed-warning effect: hold the next dose and report",1,"Your response is correct: ciprofloxacin carries a boxed warning for CNS effects, including seizures (Ch 60 S8)."],
["Spread of the ear infection: give the next dose early",0,"Your response is incorrect: a new seizure on this drug must be treated as a drug effect first (S8)."],
["Low blood sugar from fasting: give juice now",0,"Your response is incorrect: he is drowsy (aspiration risk); check glucose, but the drug link must be reported (S8)."],
["An expected effect: document it and continue",0,"Your response is incorrect: seizures are not an expected effect (S8)."]],
st:"Cipro boxed warnings: tendons, nerves, CNS, myasthenia gravis, QT.",src:"Ch 60 S8"},
{fmt:'mx',fx:'Outpatient ciprofloxacin triage: teach-and-continue vs hold-and-notify for five reports',stem:`<p>Ms. Quintero-Bell, 64, calls on day 4 of oral ciprofloxacin for an ear infection with several symptoms.</p><p>For each report, specify the nurse’s action.</p>`,
cols:['Teach and continue','Hold and notify'],rowHead:'Report',rows:[
["Mild nausea after the morning dose",0,"Listed GI effect (S8)."],
["Her arms sunburned faster than usual",0,"Photosensitivity (S8): sunscreen and clothing."],
["Swelling over the Achilles tendon",1,"Boxed warning: tendinitis or rupture (S8)."],
["New nightmares and feeling that people are watching her",1,"Boxed warning CNS effects: psychosis (S8)."],
["Drooping eyelids and trouble chewing (history of myasthenia gravis)",1,"Boxed warning: exacerbation of myasthenia gravis (S8)."]],
st:"GI and sun = teach. Tendon, nerve, mind, muscle weakness, heart rhythm = hold and call.",src:"Ch 60 S8"}]},

/* ---------- #11 Neomycin–polymyxin B–hydrocortisone: why used ---------- */
{id:'sim-b11',tp:'b11',title:'Otic combination drops: why each part',region:'ear',
intro:'Mr. Fairbanks-Oyo, 24, is a competitive swimmer with a red, itchy, tender ear canal and purulent drainage. Culture grows Pseudomonas aeruginosa. Neomycin–polymyxin B–hydrocortisone otic drops are prescribed (Ch 60 S2–3, S5–6).',
steps:[
{kind:'sort',prompt:'Which part of the drop does each job?',buckets:['Antibiotic part (neomycin + polymyxin B)','Steroid part (hydrocortisone)'],items:[
['Kills Pseudomonas, Proteus and Staph aureus',0,'The two anti-infectives treat the bacteria (S6).'],
['Neomycin is an aminoglycoside',0,'Listed component (S6).'],
['Polymyxin B is a miscellaneous anti-infective',0,'Listed component (S6).'],
['Reduces canal swelling',1,'Steroid reduces inflammation (S6; Std).'],
['Eases the itching',1,'Anti-inflammatory effect (Std).'],
['Lessens pain caused by inflammation',1,'Anti-inflammatory effect (Std).']]},
{kind:'pick',prompt:'He asks why he cannot just take a pill. Best answer?',scene:'<p>He dislikes putting drops in his ear.</p>',options:[
['Drops deliver a high drug concentration right to the infected canal',1,'Topical agents are the most common, effective way to reach infected tissue in otitis externa (S5).'],
['Pills do not work on Pseudomonas',0,'Some oral drugs do; the point is concentration at the site (S5).'],
['Drops have no side effects at all',0,'Burning and stinging occur (S6).'],
['Pills are only for children',0,'Not a reason (S5).']]},
{kind:'pick',prompt:'Which other client is also a good candidate for this drop?',scene:'<p>Four ear clients in urgent care.</p>',options:[
['A hearing-aid user with an itchy, red canal; culture: Staph aureus',1,'Acute otitis externa from Staph aureus fits the indication (S6).'],
['A swimmer whose canal has fluffy white-black debris (fungal)',0,'Fungal infection is a contraindication (S6).'],
['A 2-year-old with a bulging eardrum after a cold',0,'Otitis media: oral amoxicillin (S5).'],
['A 79-year-old with skull pain and infection that failed antibiotics',0,'Necrotizing otitis externa: IV ciprofloxacin (S3, S8).']]}],
check:[
{fmt:'mc',fx:'Why hydrocortisone is in the otic combination: it reduces inflammation, swelling, itching and pain',stem:`<p>A nursing student asks why neomycin–polymyxin B–hydrocortisone otic drops contain a steroid when the problem is a bacterial infection of the outer ear.</p><p>Which explanation should the nurse give?</p>`,
o:[["It reduces canal inflammation, swelling and itching",1,"Your response is correct: the steroid component controls inflammation while the two antibiotics kill bacteria (Ch 60 S6; Std)."],
["It kills the Pseudomonas that resists neomycin",0,"Your response is incorrect: hydrocortisone is not an anti-infective (S6)."],
["It prevents a fungal infection from starting",0,"Your response is incorrect: steroids do not treat fungi; fungal infection is a contraindication (S6)."],
["It dries the moisture in the ear canal",0,"Your response is incorrect: drying is done by teaching, not by the steroid (S11)."]],
st:"Two antibiotics kill bacteria; the steroid calms inflammation.",src:"Ch 60 S6; Std"},
{fmt:'mx',fx:'Indication matrix for neomycin–polymyxin B–hydrocortisone across five ear conditions',stem:`<p>A nurse in an ENT clinic reviews five clients.</p><p>For each condition, specify whether neomycin–polymyxin B–hydrocortisone otic drops are indicated.</p>`,
cols:['Indicated','Not indicated'],rowHead:'Condition',rows:[
["Acute swimmer’s ear, culture Pseudomonas aeruginosa",0,"Listed indication (S6)."],
["Outer ear infection with Proteus after scratching the canal",0,"Proteus is a listed organism (S6)."],
["Outer ear infection with fungal debris",1,"Fungal infection is a contraindication (S6)."],
["Acute otitis media in a toddler with an intact eardrum",1,"Oral amoxicillin is the drug of choice (S5)."],
["Necrotizing otitis externa spreading toward the skull",1,"IV ciprofloxacin until stable, then PO (S8)."]],
st:"Combo drops = acute bacterial otitis EXTERNA (Pseudomonas, Proteus, Staph). Not fungal, not middle ear, not necrotizing.",src:"Ch 60 S5–6, S8"}]},

/* ---------- #12 Amoxicillin: side effects ---------- */
{id:'sim-b12',tp:'b12',title:'Amoxicillin: first dose to day 5',region:'ear',
intro:'Ms. Haddad brings her daughter Lina, 4 (16 kg), to pediatric urgent care with acute otitis media. Oral amoxicillin is prescribed. You give the first dose in clinic and follow up by phone (Ch 60 S5, S9).',
steps:[
{kind:'sort',prompt:'Sort each possible finding on amoxicillin.',buckets:['Listed effect: manage and monitor','Superinfection: report','Hypersensitivity: stop now'],items:[
['Nausea after doses',0,'N/V/D are listed (S9).'],
['Red, sore, smooth tongue',0,'Glossitis is listed (S9).'],
['Small painful mouth sores',0,'Stomatitis is listed (S9).'],
['White patches on the tongue that do not wipe off',1,'Thrush: superinfection (S9; Ch 61 S15).'],
['Bright red diaper-area rash with satellite spots',1,'Candidal superinfection (S9; Std).'],
['Hives with wheezing',2,'Amoxicillin is a common medication for hypersensitivity (S9).'],
['Swelling of the lips and tongue',2,'Angioedema: hypersensitivity (S9; Std).']]},
{kind:'vitals',prompt:'20 minutes after the first dose, Lina has hives on her trunk and a hoarse cry. What do you do first?',mon:{who:'Lina Haddad, 4',dx:'Acute otitis media, first amoxicillin dose',hr:152,bp:'80/48',spo2:91,rr:38,t:'37.9 °C (100.2 °F)',alarm:['spo2','hr','rr']},options:[
['Call for help and give IM epinephrine per protocol',1,'Hypersensitivity with airway signs and low BP = anaphylaxis (S9; Std).'],
['Give oral diphenhydramine and recheck in 30 minutes',0,'Too slow for airway involvement (Std).'],
['Give the next amoxicillin dose with food',0,'Never re-expose during a reaction (Std).'],
['Document the rash as an expected effect',0,'Rash with hoarseness and low SpO₂ is not expected (S9).']]},
{kind:'pick',prompt:'Another child, Omar, 6, is on day 5 of amoxicillin. His father reports a red, sore tongue and mouth sores. He eats less. Best response?',scene:'<p>No fever, no white patches, drinking well.</p>',options:[
['These are listed amoxicillin effects: soft, cool foods, gentle mouth care, and call if white patches or poor drinking',1,'Glossitis and stomatitis are listed (S9); watch for superinfection (S9).'],
['Stop the amoxicillin today',0,'Not a reason to stop without the provider; finish the course (Ch 60 S11).'],
['Use an alcohol mouthwash to clean the sores',0,'Alcohol irritates stomatitis (Std).'],
['These mean he is allergic to penicillin',0,'Glossitis/stomatitis are adverse effects, not hypersensitivity (S9).']]}],
check:[
{fmt:'mc',fx:'Sore throat and glossitis are slide-listed amoxicillin effects; inspect the mouth for superinfection',stem:`<p>Ms. Varga, 52, is on day 4 of oral amoxicillin for otitis media. She reports a sore throat and a burning, red tongue. She has no rash or breathing difficulty.</p><p>Which action should the nurse take next?</p>`,
o:[["Inspect her mouth for white patches",1,"Your response is correct: sore throat and glossitis are listed effects, and superinfection (thrush) must be ruled out (Ch 60 S9)."],
["Tell her to stop the drug for a penicillin allergy",0,"Your response is incorrect: no hives, swelling or wheezing; these are adverse effects, not hypersensitivity (S9)."],
["Give an antacid with each dose",0,"Your response is incorrect: does not address mouth findings."],
["Teach her to gargle with hot salt water",0,"Your response is incorrect: heat worsens glossitis (Std)."]],
st:"Amoxicillin list: rash, glossitis, stomatitis, gastritis, sore throat, N/V/D, superinfection.",src:"Ch 60 S9"},
{fmt:'sata',fx:'Pick slide-listed amoxicillin adverse effects out of other antibiotics’ effects (SATA)',stem:`<p>A pediatric clinic nurse writes a one-page handout for parents whose children go home with amoxicillin suspension for middle-ear infections.</p><p>Which effects belong on the handout? <b>Select all that apply.</b></p>`,
o:[["Rash",1,"Correct: listed (S9)."],
["Stomatitis",1,"Correct: listed (S9)."],
["Gastritis",1,"Correct: listed (S9)."],
["Nausea, vomiting and diarrhea",1,"Correct: listed (S9)."],
["Achilles tendon pain",0,"Incorrect: ciprofloxacin boxed warning (S8)."],
["Permanent tooth staining in young children",0,"Incorrect: tetracyclines such as doxycycline (Std)."],
["Burning and stinging in the ear canal",0,"Incorrect: otic neomycin–polymyxin B–hydrocortisone (S6)."]],
st:"Amoxicillin: GI + mouth + rash + superinfection + hypersensitivity.",src:"Ch 60 S6, S8–9"}]},

/* ---------- #13 Otitis media vs otitis externa: treatment ---------- */
{id:'sim-b13',tp:'b13',title:'Two ears, two plans',region:'ear',
intro:'Mr. Kaplan, 38, has an itchy, tender ear canal after daily earbud use at the gym. His son Eli, 5, came with him: ear pain after a week of congestion, and his eardrum bulges (Ch 60 S2–5, S10–11).',
steps:[
{kind:'sort',prompt:'Which ear problem does each statement fit?',buckets:['Otitis externa (father)','Otitis media (Eli)'],items:[
['Topical antibiotic drops are first-line',0,'Topical agents are the most common, effective treatment (S5).'],
['Oral amoxicillin is the drug of choice',1,'S5.'],
['A cephalosporin if penicillin-allergic',1,'S5.'],
['Oral anti-infective added if infection spreads to the pinna',0,'S5.'],
['Follows congestion and a eustachian tube problem',1,'S4.'],
['Moisture in the canal from earbuds or swimming',0,'S2.']]},
{kind:'pick',prompt:'Eli’s chart: hives with penicillin last year. Which prescription do you expect?',scene:'<p>Allergy band: penicillin (hives).</p>',options:[
['An oral cephalosporin',1,'Penicillin-allergic clients with otitis media may take cephalosporins (S5).'],
['Oral amoxicillin at a lower dose',0,'Amoxicillin is a penicillin (S9).'],
['Neomycin–polymyxin B–hydrocortisone ear drops',0,'For otitis externa (S6).'],
['IV ciprofloxacin',0,'For necrotizing otitis externa (S8).']]},
{kind:'pick',prompt:'For Eli’s fever and pain, which adjuvant do you question?',scene:'<p>Temp 38.8 °C (101.8 °F).</p>',options:[
['Aspirin',1,'Aspirin is a listed adjuvant (S10) but is avoided in children (Reye syndrome, Std).'],
['Acetaminophen',0,'Appropriate adjuvant (S10).'],
['Ibuprofen',0,'Appropriate adjuvant (S10).'],
['Finishing the full antibiotic course',0,'Correct teaching (S11).']]}],
check:[
{fmt:'mx',fx:'Family case: oral amoxicillin for the child’s otitis media, topical otic drops and drying for the parent’s otitis externa',stem:`<p>A nurse reviews the plan for Ms. Alvarez-Ng, 36, who has otitis externa, and her daughter Rosa, 3, who has otitis media. Neither is allergic to penicillin.</p><p>For each item, specify who it is for.</p>`,
cols:['Ms. Alvarez-Ng (externa)','Rosa (media)','Neither'],rowHead:'Plan item',rows:[
["Oral amoxicillin suspension",1,"Drug of choice for otitis media (S5)."],
["Neomycin–polymyxin B–hydrocortisone ear drops",0,"Topical therapy for bacterial otitis externa (S5–6)."],
["Dry the ear carefully after swimming or bathing",0,"Prevention of otitis externa (S11)."],
["IV ciprofloxacin until stable",2,"Only for necrotizing otitis externa (S8)."],
["Chewable aspirin for fever",2,"Avoid aspirin in children (Std); the adult is not febrile."]],
st:"Externa = topical + keep dry. Media = oral amoxicillin.",src:"Ch 60 S5–6, S8, S11; Std"},
{fmt:'mc',fx:'Why the routes differ: middle ear is behind the eardrum (oral amoxicillin); outer canal is reachable (topical drops)',stem:`<p>Ms. Sorensen, 33, has otitis externa and was given ear drops. Her son has otitis media and was given an oral antibiotic. She asks why her son cannot use her drops.</p><p>Which response is best?</p>`,
o:[["“His infection is behind the eardrum, where ear drops cannot reach.”",1,"Your response is correct: otitis media is a middle-ear infection treated with oral amoxicillin; topical drops act on the outer canal (Ch 60 S4–5)."],
["“Ear drops are only safe for adults.”",0,"Your response is incorrect: age is not the reason."],
["“His infection is caused by a fungus.”",0,"Your response is incorrect: otitis media is bacterial in this case (S4)."],
["“Drops work only on Pseudomonas, which children never get.”",0,"Your response is incorrect: not accurate (S6, S9)."]],
st:"Outer canal = topical. Middle ear = oral amoxicillin.",src:"Ch 60 S4–5"}]},

/* ---------- #14 Atropine eye drops: proper administration ---------- */
{id:'sim-b14',tp:'b14',title:'Atropine drops at the eye clinic',region:'eye',
intro:'Ms. Nwachukwu, 46, has uveitis of the right eye. She is prescribed atropine 1% ophthalmic drops plus dexamethasone ophthalmic drops, both due at 0900. The right eye is red and inflamed (Ch 59 S5, S11–12).',
steps:[
{kind:'order',prompt:'Put the atropine instillation in order.',items:[
['Check the label says ophthalmic and confirm the right eye',"Right drug, right route, right site (Std)."],
['Perform hand hygiene',"Std."],
['Tilt her head back and have her look up',"Std."],
['Pull the lower lid down to form a pouch',"Std."],
['Instill the drop into the pouch without touching the tip to the eye',"Prevents contamination (Std)."],
['Press over the lacrimal sac at the inner corner for 1–2 minutes',"Nasolacrimal occlusion reduces systemic absorption (S5, S12)."]]},
{kind:'pick',prompt:'Atropine is in. When do you instill the dexamethasone?',scene:'<p>Clock: 0901.</p>',options:[
['After waiting 5–10 minutes',1,'Multiple drop types need 5- to 10-minute intervals (S12).'],
['Right away so both are on time',0,'The second drop washes out the first (S12).'],
['Mix both into one drop',0,'Never mix ophthalmic drugs (Std).'],
['At 1300, 4 hours later',0,'Unnecessary delay (S12).']]},
{kind:'pick',prompt:'Why does her red, inflamed eye make the lacrimal pressure step more important today?',scene:'<p>Conjunctiva: injected (hyperemic).</p>',options:[
['Absorption increases with hyperemia and inflammation',1,'S12: more absorption = more systemic anticholinergic risk.'],
['Inflamed eyes absorb less drug',0,'Opposite (S12).'],
['Pressure lowers her intraocular pressure',0,'Occlusion limits systemic absorption, not IOP (S5).'],
['Pressure dilates the pupil faster',0,'Not the purpose (S5).']]}],
check:[
{fmt:'mc',fx:'Nasolacrimal occlusion location: inner corner (lacrimal sac), not the outer corner of the eye',stem:`<p>In the ophthalmology clinic, a charge nurse supervises a nursing student giving atropine 1% to Mr. Lindgren, 67, before his refraction exam.</p><p>Which student action must the charge nurse correct?</p>`,
o:[["Presses on the outer corner of the eye for 1 minute",1,"Your response is correct: pressure goes over the lacrimal sac at the inner corner to block drainage into the nasolacrimal duct (Ch 59 S5, S12)."],
["Asks him to look up before instilling",0,"Your response is incorrect: looking up protects the cornea (Std)."],
["Drops the medication into the lower conjunctival pouch",0,"Your response is incorrect: correct site (Std)."],
["Holds the dropper tip above the eye without touching",0,"Your response is incorrect: prevents contamination (Std)."]],
st:"Occlusion = inner corner, 1–2 minutes.",src:"Ch 59 S5, S12"},
{fmt:'num',fx:'Three ophthalmic drug types at minimum 5-minute spacing: the third drop goes in 10 minutes after the first',stem:`<p>Mr. Esposito, 59, has three different eye drops due at the same time: atropine, dexamethasone and ciprofloxacin.</p><p>Using the shortest interval the slides allow between drop types, how many minutes after the first drop can the third drop be instilled?</p>`,
ans:10,tol:0,unit:'minutes',hint:'Two gaps between three drops.',steps:'<ol><li>Minimum interval between different drop types: 5 minutes (Ch 59 S12).</li><li>Drop 1 at 0 min → drop 2 at 5 min → drop 3 at 10 min.</li></ol>',
st:"Different drops: 5–10 minutes apart.",src:"Ch 59 S12"}]},

/* ---------- #15 Bimatoprost: MOA ---------- */
{id:'sim-b15',tp:'b15',title:'Bimatoprost: follow the fluid',region:'eye',
intro:'Mr. Afolabi, 61, has open-angle glaucoma. IOP is 27 mm Hg in both eyes (normal below 21 mm Hg). Bimatoprost is prescribed. You explain how it works (Ch 59 S3–4, S6).',
steps:[
{kind:'sort',prompt:'Sort each action.',buckets:['Bimatoprost does this','Another eye drug does this'],items:[
['Increases outflow of aqueous humor',0,'S6.'],
['Lowers intraocular pressure',0,'Ocular hypotensive effect (S6).'],
['Lengthens the eyelash growth phase',0,'S6.'],
['Blocks beta receptors to make less aqueous humor',1,'Timolol (S7).'],
['Constricts the pupil (miosis)',1,'Pilocarpine (S9).'],
['Dilates the pupil (mydriasis)',1,'Atropine (S5).']]},
{kind:'order',prompt:'Follow the chain from drop to protected vision.',items:[
['Prostaglandin analog drop is instilled',"Bimatoprost class (S6)."],
['Outflow of aqueous humor increases',"MOA (S6)."],
['Intraocular pressure falls toward below 21 mm Hg',"S4, S6."],
['Less pressure on the optic nerve',"Glaucoma = optic nerve damage from raised IOP (S4)."],
['Visual field loss is slowed',"S4."]]},
{kind:'pick',prompt:'He has limited health literacy. Which explanation is accurate and plain?',scene:'<p>He asks, “How does this drop work?”</p>',options:[
['It helps the fluid inside your eye drain out, so the pressure goes down',1,'Increased aqueous outflow lowers IOP (S6).'],
['It makes your eye produce less fluid',0,'Production ↓ is timolol or brimonidine (S7–8).'],
['It shrinks your pupil to open the drain',0,'Miosis is pilocarpine (S9).'],
['It calms swelling inside the eye',0,'Anti-inflammatory = dexamethasone (S11).']]}],
check:[
{fmt:'mc',fx:'Why bimatoprost is added to timolol: a different mechanism (outflow) on top of reduced production',stem:`<p>Ms. Dobrev, 70, still has an IOP of 25 mm Hg after 3 months of timolol. The ophthalmologist adds bimatoprost at bedtime. She asks what the second bottle will do that the first one does not.</p><p>Which reply is accurate?</p>`,
o:[["It increases drainage of aqueous humor",1,"Your response is correct: bimatoprost increases aqueous outflow (Ch 59 S6), adding to timolol’s reduced production (S7)."],
["It blocks beta receptors in the eye",0,"Your response is incorrect: that is timolol (S7)."],
["It constricts the pupil to open the angle",0,"Your response is incorrect: that is pilocarpine (S9)."],
["It stops the eye from making vitreous",0,"Your response is incorrect: glaucoma drugs act on aqueous humor, not vitreous (S3)."]],
st:"Bimatoprost = prostaglandin analog → ↑ aqueous outflow → ↓ IOP.",src:"Ch 59 S3, S6–7, S9"},
{fmt:'hl',fx:'Highlight the inaccurate mechanism statements in a student care plan for bimatoprost',stem:`<p>A nurse reviews a student’s care plan for Mr. Saito, 66, who uses bimatoprost for ocular hypertension.</p><p><b>Click to highlight the statements about how the drug works that are inaccurate.</b></p>`,
p:["Drug: bimatoprost. Class: ",["prostaglandin analog",0,"Correct class (S6)."],". Action: ",["decreases production of aqueous humor",1,"Inaccurate: it increases aqueous outflow (S6); decreased production is timolol (S7)."],"; ",["increases outflow of aqueous humor",0,"Correct (S6)."],"; ",["constricts the pupil to lower pressure",1,"Inaccurate: miosis is pilocarpine (S9)."],". Expected result: ",["intraocular pressure falls",0,"Correct ocular hypotensive effect (S6)."],"."],
st:"Bimatoprost moves fluid OUT; it does not change production or pupil size.",src:"Ch 59 S6–7, S9"}]},

/* ---------- #16 Timolol eye drops: contraindicated in whom ---------- */
{id:'sim-b16',tp:'b16',title:'Timolol: screen before the first drop',region:'eye',
intro:'You staff a glaucoma clinic. Timolol maleate 0.5% drops are prescribed for several clients with open-angle glaucoma. Systemic effects are most common in clients with respiratory or cardiac disease (Ch 59 S7).',
steps:[
{kind:'sort',prompt:'Sort each client before the first timolol drop.',buckets:['OK to give','Question the prescription'],items:[
['Open-angle glaucoma, no other history',0,'Indication without contraindication (S7).'],
['Ocular hypertension and seasonal allergies',0,'No cardiac or respiratory disease (S7).'],
['Asthma using an albuterol inhaler',1,'Respiratory disease: beta-blockade causes bronchospasm (S7; Std).'],
['Resting apical pulse 46/min',1,'Cardiac: bradycardia worsens (S7; Std).'],
['Second-degree heart block',1,'Cardiac conduction disease (S7; Std).'],
['Heart failure with ankle edema and crackles',1,'Cardiac disease (S7; Std).']]},
{kind:'pick',prompt:'Which admission question best screens for timolol contraindications?',scene:'<p>New client, no records yet.</p>',options:[
['“Do you have asthma, COPD, a slow heartbeat or any heart problem?”',1,'Systemic effects are most common in respiratory or cardiac disease (S7).'],
['“Are you allergic to sulfa?”',0,'Not the timolol screen.'],
['“Have you taken an MAOI in the last 14 days?”',0,'That screens for brimonidine (S8).'],
['“Do you wear contact lenses?”',0,'Practical, but not a contraindication screen.']]},
{kind:'vitals',prompt:'Mr. Kessler, 64, did not mention his COPD. 20 minutes after his first timolol drop he is wheezing. What do you do first?',mon:{who:'Mr. Kessler, 64',dx:'Open-angle glaucoma; first timolol dose',hr:52,bp:'106/64',spo2:88,rr:28,t:'36.8 °C (98.2 °F)',alarm:['spo2','rr','hr']},options:[
['Sit him upright, apply oxygen per protocol, and notify the provider',1,'Systemic beta-blockade from eye drops: bronchospasm in respiratory disease (S7).'],
['Instill the second eye now to finish the dose',0,'More beta-blocker worsens bronchospasm.'],
['Have him lie flat to raise his heart rate',0,'Flat worsens breathing.'],
['Reassure him that burning and stinging are expected',0,'Burning/stinging is local; wheezing is systemic (S7).']]}],
check:[
{fmt:'mc',fx:'Home inhaler (ipratropium) reveals chronic bronchitis: question timolol eye drops',stem:`<p>During medication reconciliation, a nurse reads the home lists of four adults who are each starting timolol 0.5% eye drops.</p><p>Whose home list should make the nurse contact the prescriber?</p>`,
o:[["A client using an ipratropium inhaler for chronic bronchitis",1,"Your response is correct: respiratory disease is the group in which systemic timolol effects (bronchospasm) are most common (Ch 59 S7)."],
["A client taking atorvastatin for high cholesterol",0,"Your response is incorrect: not a cardiac or respiratory contraindication."],
["A client taking levothyroxine for hypothyroidism",0,"Your response is incorrect: not a listed concern."],
["A client using loratadine for seasonal allergies",0,"Your response is incorrect: not a lung or heart disease."]],
st:"Timolol: question in lung disease (asthma, COPD) and heart disease (bradycardia, block, HF).",src:"Ch 59 S7"},
{fmt:'sata',fx:'Glaucoma clinic screening SATA: bradycardia, wheeze, heart block, HF signs → withhold timolol',stem:`<p>Pre-dose screening data were gathered on several clinic clients today. Each is due for a first instillation of timolol.</p><p>Which data warrant holding that instillation and calling the ophthalmologist? <b>Select all that apply.</b></p>`,
o:[["Apical pulse 48/min",1,"Correct: cardiac; beta-blockade slows the rate further (S7; Std)."],
["Expiratory wheezes",1,"Correct: respiratory disease; bronchospasm risk (S7)."],
["History of second-degree heart block",1,"Correct: cardiac conduction disease (S7; Std)."],
["Bilateral crackles with 2+ ankle edema",1,"Correct: heart failure signs (S7; Std)."],
["Blood pressure 128/78 mm Hg",0,"Incorrect: normal."],
["IOP 26 mm Hg (normal below 21 mm Hg)",0,"Incorrect: this is the reason for the drug (S4, S7)."],
["Mild seasonal allergic rhinitis",0,"Incorrect: not lung or heart disease."]],
st:"Heart and lungs decide timolol safety.",src:"Ch 59 S4, S7"}]},

/* ---------- #17 Bacterial conjunctivitis: treatment ---------- */
{id:'sim-b17',tp:'b17',title:'Red eye clinic: pick the right drop',region:'eye',
intro:'Ms. Pellegrini, 29, has had a red right eye for 2 days with thick yellow-green discharge; her lids were stuck together this morning. Bacterial conjunctivitis is diagnosed (Ch 59 S4, S10–11).',
steps:[
{kind:'sort',prompt:'Which drop fits each eye problem?',buckets:['Ciprofloxacin ophthalmic','Dexamethasone ophthalmic','A glaucoma drug'],items:[
['Thick yellow-green discharge, lids stuck shut',0,'Bacterial conjunctivitis: fluoroquinolone (S10).'],
['Corneal ulcer in a contact lens wearer',0,'Corneal ulcers: ciprofloxacin (S10).'],
['Itchy, watery eyes in allergy season',1,'Allergic conjunctivitis: corticosteroid (S11).'],
['Iritis',1,'Dexamethasone for iritis (S11).'],
['IOP 29 mm Hg with visual field changes',2,'Glaucoma (S4, S6–9).']]},
{kind:'pick',prompt:'Which prescription do you expect for Ms. Pellegrini?',scene:'<p>Purulent discharge, no eye pain, normal vision.</p>',options:[
['Ciprofloxacin ophthalmic drops',1,'Fluoroquinolone: most commonly prescribed for bacterial conjunctivitis (S10).'],
['Dexamethasone ophthalmic drops alone',0,'Reduces inflammation but does not kill bacteria (S11).'],
['Atropine ophthalmic drops',0,'Mydriatic for uveitis and refraction (S5).'],
['Timolol drops',0,'Glaucoma drug (S7).']]},
{kind:'pick',prompt:'She asks if her roommate, whose eye is now red too, can use her drops.',scene:'<p>They share a bathroom.</p>',options:[
['No: the roommate needs her own evaluation; do not share drops or towels',1,'Shared bottles spread infection; treatment is per diagnosis (Std).'],
['Yes, one drop in each eye',0,'Sharing contaminates the bottle (Std).'],
['Yes, if she rinses the tip first',0,'Still contaminated; not her prescription (Std).'],
['Only if the roommate has no allergies',0,'Diagnosis is needed first (Std).']]}],
check:[
{fmt:'mc',fx:'Improvement then new worsening discharge on day 5 of ciprofloxacin drops = possible superinfection',stem:`<p>Jaden Brooks, 16, has used ciprofloxacin eye drops for bacterial conjunctivitis. By day 3 the discharge had cleared. On day 5 the eye is red again with new, thick white discharge.</p><p>What should the nurse suspect?</p>`,
o:[["A superinfection",1,"Your response is correct: superinfections are a listed adverse reaction of ophthalmic ciprofloxacin (Ch 59 S10)."],
["Normal healing",0,"Your response is incorrect: new discharge after clearing is not expected."],
["Increased intraocular pressure",0,"Your response is incorrect: a dexamethasone effect (S11)."],
["Tendon inflammation",0,"Your response is incorrect: risk rises with other fluoroquinolones; it does not cause eye discharge (S10)."]],
st:"Better, then worse with new discharge = superinfection.",src:"Ch 59 S10"},
{fmt:'cloze',fx:'Ciprofloxacin ophthalmic indications: bacterial conjunctivitis and corneal ulcers',stem:`<p>A nurse is preparing a teaching card about ophthalmic antibacterial drugs.</p>`,
s:'For bacterial conjunctivitis the most commonly prescribed drop is a {0}, which is also used for {1}.',
b:[[["fluoroquinolone such as ciprofloxacin",1,"S10."],["corticosteroid such as dexamethasone",0,"For allergic conjunctivitis and iritis (S11)."],["prostaglandin analog",0,"Glaucoma (S6)."]],
[["corneal ulcers",1,"S10."],["open-angle glaucoma",0,"Glaucoma drugs (S6–9)."],["measuring refractive errors",0,"Atropine (S5)."]]],
st:"Ophthalmic cipro: bacterial conjunctivitis + corneal ulcers.",src:"Ch 59 S10–11"}]},

/* ---------- #18 Atropine eye drops: side effects & teaching ---------- */
{id:'sim-b18',tp:'b18',title:'Atropine drops: after the dilation',region:'eye',
intro:'Teo Marchetti, 5, received atropine 1% eye drops for a cycloplegic refraction exam. His father asks what to expect at home (Ch 59 S2, S5).',
steps:[
{kind:'sort',prompt:'Sort what his father might see.',buckets:['Expected: teach','Report now'],items:[
['Stinging right after the drop',0,'Listed; diminishes over time (S5).'],
['Squinting in bright light',0,'Photophobia from mydriasis (S2, S5).'],
['Blurred vision up close',0,'Cycloplegia; diminishes over time (S5).'],
['Hot, flushed, dry skin with fever',1,'Systemic anticholinergic absorption (S5; Std).'],
['Racing heart and confusion',1,'Systemic anticholinergic toxicity (Std).'],
['Sudden severe eye pain with nausea',1,'Possible angle-closure attack from dilation (Std).']]},
{kind:'vitals',prompt:'40 minutes later Teo is flushed, restless and warm. What do you do?',mon:{who:'Teo Marchetti, 5',dx:'Atropine eye drops for refraction',hr:146,bp:'104/66',spo2:98,rr:26,t:'38.6 °C (101.5 °F)',alarm:['hr']},options:[
['Hold further drops, notify the provider, and cool him',1,'Systemic anticholinergic effects; nasolacrimal occlusion is meant to prevent this (S5; Std).'],
['Give another drop to finish the dilation',0,'Adds anticholinergic load.'],
['Tell his father this is expected photophobia',0,'Photophobia is light sensitivity, not fever and tachycardia (S5).'],
['Give diphenhydramine for the flushing',0,'Diphenhydramine is also anticholinergic (Std).']]},
{kind:'pick',prompt:'Which home instruction fits atropine’s expected effects?',scene:'<p>Sunny afternoon outside.</p>',options:[
['Sunglasses or a hat outside; blurring and stinging lessen over time',1,'Photophobia → sunglasses; effects diminish over time (S5).'],
['Rinse his eyes with water to stop the dilation',0,'Rinsing does not reverse it (Std).'],
['Add an extra drop tonight if his vision is still blurry',0,'More drug = more effect and toxicity risk.'],
['Keep him in a dark room until the pupils return to normal',0,'Unnecessary; sunglasses are enough (S5).']]}],
check:[
{fmt:'mc',fx:'Teen playing outdoor soccer the day after atropine drops: sunglasses for photophobia',stem:`<p>Dana Whitfield, 15, uses atropine eye drops for uveitis. She has an outdoor soccer game tomorrow afternoon.</p><p>Which instruction should the nurse give?</p>`,
o:[["Wear sunglasses during the game",1,"Your response is correct: atropine causes photophobia; sunglasses are the slide teaching (Ch 59 S5)."],
["Skip tomorrow’s dose so her pupil is normal",0,"Your response is incorrect: stopping therapy is not the fix."],
["Put a cold compress on the eye to shrink the pupil",0,"Your response is incorrect: does not reverse mydriasis."],
["Wear an eye patch over both eyes",0,"Your response is incorrect: unsafe and unnecessary."]],
st:"Atropine: stinging, photophobia (sunglasses), blurred vision; all diminish.",src:"Ch 59 S5"},
{fmt:'mx',fx:'Atropine discharge teach-back matrix: sunglasses, occlusion, temporary stinging vs driving and extra drops',stem:`<p>Mr. Harlan, 54, had atropine drops instilled for uveitis and goes home with a bottle. Before leaving, he repeats back what he learned.</p><p>Classify each thing he says.</p>`,
cols:['Understands','Needs more teaching'],rowHead:'Client statement',rows:[
["“I will wear sunglasses outside.”",0,"Photophobia (S5)."],
["“I will press the inner corner of my eye after each drop.”",0,"Nasolacrimal occlusion 1–2 minutes (S5)."],
["“The stinging should get better over time.”",0,"Effects diminish over time (S5)."],
["“I can drive myself home right after the appointment.”",1,"Blurred vision: no driving until it clears (Std)."],
["“If my vision stays blurry I can use an extra drop.”",1,"Blur is an expected effect; extra drops add toxicity."]],
st:"Atropine teaching: sunglasses, occlusion, no driving while blurred, effects fade.",src:"Ch 59 S5; Std"}]}
];
SIM.push(...S21);
}
