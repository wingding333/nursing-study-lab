/* Quiz bank slot 21 (Eye, Ear & Skin), part A: blueprint #5–#11 (b5–b11). Pharm Ch 60–61. */
QB.push(
/* ---------- #5 Topical hydrocortisone: correct use ---------- */
{id:'qb21-01',tp:'b5',fmt:'mx',fx:'Judge home hydrocortisone use: lowest strength first and reporting non-response are right; broken skin, borrowed high-potency steroid and indefinite daily use need correction',
stem:`<p>A home health nurse reviews how Mr. Okafor, 41, is managing contact dermatitis on his hands with topical steroids.</p><p>For each practice, specify whether it is appropriate or needs correction.</p>`,
cols:['Appropriate','Needs correction'],rowHead:'Practice',
rows:[["Started with hydrocortisone 1% before asking about anything stronger",0,"Start with the lowest potency (S13)."],
["Also rubs it into a scraped, weeping knuckle",1,"<b class=std>Std</b> Broken skin absorbs more steroid; open or infected areas need the provider first."],
["Used his wife's leftover clobetasol (high potency) on a bad day",1,"High-potency steroids carry the Cushing risk (S13); potency is stepped up only on prescription."],
["Plans to call the provider if no better at the end of the course",0,"<b class=std>Std</b> Non-response is a reason to reassess."],
["Says he will keep using it every day “for good” to prevent flares",1,"Use is short-term, usually 4 weeks or less (S13)."]],
st:"Low, short, intact skin, his own prescription.",src:"Ch 61 S13 (Std)"},

{id:'qb21-02',tp:'b5',fmt:'cloze',fx:'Systemic steroid excess (Cushing syndrome) from topical steroids is most likely with high potency + occlusive dressing + long-term use',
stem:`<p>Ms. Lindqvist, 58, has had psoriasis plaques on her elbows for years. She says she has been covering a prescription-strength steroid ointment with plastic wrap every night for 3 months “to make it work faster.” She now has a rounder face and new purple striae on her abdomen.</p>`,
s:'The nurse recognizes possible {0}, which is most likely because she combined {1}.',
b:[[["Cushing syndrome",1,"High-potency topical steroids can cause steroid excess, which is Cushing syndrome (S13). Moon face and striae fit."],["adrenal crisis",0,"<b class=std>Std</b> Crisis follows abrupt withdrawal of steroids, not ongoing excess use."],["contact dermatitis",0,"A local allergy would not round her face."],["Stevens-Johnson syndrome",0,"SJS is blistering and sloughing (S4), not steroid excess."]],
[["a high-potency steroid, an occlusive dressing and long-term use",1,"The slide names all three: high potency, occlusive dressing and long-term use raise the Cushing risk (S13)."],["an ointment base instead of a cream base",0,"The base alone is not the slide's risk factor."],["application to plaques instead of healthy skin",0,"Applying to the affected area only is the correct practice (S13)."],["evening dosing instead of morning dosing",0,"Timing is not a listed risk factor."]]],
st:"Occlusion + potency + time = systemic steroid.",src:"Ch 61 S13"},

/* ---------- #6 Doxycycline: how to take to reduce GI upset ---------- */
{id:'qb21-03',tp:'b6',fmt:'mc',fx:'Doxycycline GI upset: it may be taken with a (non-dairy) meal; food only slightly lowers absorption',
stem:`<p>Ms. Castellanos, 24, started doxycycline 100 mg twice daily for acne 3 days ago. She takes it on an empty stomach and says, “My stomach burns for an hour after every dose.”</p><p>Which instruction should the nurse give?</p>`,
o:[["“You can take it with a meal, such as toast and eggs.”",1,"Epigastric pain and GI distress are listed effects (S14). <b class=std>Std</b> Food only slightly reduces doxycycline absorption, so taking it with a non-dairy meal is an accepted way to reduce upset."],
["“Take it with a glass of milk to coat your stomach.”",0,"<b class=std>Std</b> Calcium in milk binds doxycycline and blocks absorption."],
["“Skip the evening dose until the burning stops.”",0,"Skipping doses undertreats the acne and is not a GI strategy."],
["“Take an antacid with each dose.”",0,"<b class=std>Std</b> Aluminum, magnesium and calcium in antacids bind the drug."]],
st:"Doxy: food is OK; dairy and antacids are not.",src:"Ch 61 S14 (Std)"},

{id:'qb21-04',tp:'b6',fmt:'hl',fx:'Doxycycline routine errors: a sip of water, an antacid taken with it, lying down right after',
stem:`<p>Mr. Brennan, 19, takes doxycycline for rosacea and reports heartburn and pain when he swallows. He describes his routine. <b>Click to highlight the habits the nurse should correct.</b></p>`,
p:["“I take my capsule ",["with a small sip of water",1,"<b class=std>Std</b> A full glass of water carries the capsule past the esophagus; a sip lets it lodge and burn (pill esophagitis)."],", ",["along with a chewable antacid for my stomach",1,"<b class=std>Std</b> Antacid metals bind doxycycline; separate by about 2 hours."],", ",["after I eat breakfast",0,"Taking it with food is acceptable and lessens GI upset <b class=std>Std</b>."],", and the second one ",["right before I lie down for bed",1,"<b class=std>Std</b> Lying down within 30 minutes lets the drug sit in the esophagus; stay upright."],". I ",["take both doses every day",0,"Consistent dosing is correct."],".”"],
st:"Water, upright, apart from metals.",src:"Ch 61 S14 (Std)"},

/* ---------- #7 Doxycycline: side effects ---------- */
{id:'qb21-05',tp:'b7',fmt:'mx',fx:'Doxycycline effects: GI distress and photosensitivity are expected (teach); thrush, severe watery diarrhea with fever need provider follow-up',
stem:`<p>A nurse reviews notes from five clients taking doxycycline.</p><p>For each finding, specify the appropriate nurse response.</p>`,
cols:['Expected: reinforce teaching','Report to the provider'],rowHead:'Finding',
rows:[["Mild epigastric discomfort after the morning dose",0,"Epigastric pain and GI distress are listed side effects (S14); review how to take it."],
["Sunburn after 20 minutes outdoors",0,"Photosensitivity is a listed side effect (S14); teach sunscreen and covering clothes."],
["White patches on the tongue that do not wipe off",1,"<b class=std>Std</b> Oral candidiasis is a superinfection; it needs an antifungal."],
["Eight watery stools a day with a temperature of 38.4°C (101.1°F)",1,"<b class=std>Std</b> Suggests <i>C. difficile</i> superinfection."],
["Thick, white vaginal discharge with itching",1,"<b class=std>Std</b> Vaginal yeast superinfection needs treatment."]],
st:"Stomach and sun = teach; new infection = report.",src:"Ch 61 S14 (Std)"},

{id:'qb21-06',tp:'b7',fmt:'mc',fx:'Doxycycline in children under 8: permanent tooth discoloration (Std)',
stem:`<p>A provider in an urgent care clinic considers doxycycline for Mateo, 6, who has an infected insect bite. His mother asks if there are any concerns for a child his age.</p><p>Which response is accurate?</p>`,
o:[["“It can permanently stain teeth that are still forming.”",1,"<b class=std>Std</b> Tetracyclines bind calcium in developing teeth and bone; they are avoided under age 8 except for specific infections."],
["“It can cause hearing loss in young children.”",0,"Ototoxicity is an aminoglycoside effect (neomycin), not doxycycline."],
["“It commonly causes tendon rupture in children.”",0,"Tendon rupture is a fluoroquinolone boxed warning (Ch 60 S8)."],
["“It causes very dry lips and eyes.”",0,"That is isotretinoin (S17)."]],
st:"Tetracycline + growing teeth = stain.",src:"Std"},

/* ---------- #8 Acyclovir use with HSV ---------- */
{id:'qb21-07',tp:'b8',fmt:'mc',fx:'Acyclovir works best started at the prodrome (tingling/burning) of a recurrence',
stem:`<p>Ms. Duarte, 33, has recurrent cold sores and a prescription for oral acyclovir to keep at home.</p><p>When should the nurse teach her to start it?</p>`,
o:[["At the first tingling or burning on her lip",1,"<b class=std>Std</b> Antivirals block viral replication, so starting early gives the most reduction in length and severity (S15)."],
["Once a blister has fully formed",0,"Replication is already well under way; benefit is smaller."],
["Only after the sore has crusted",0,"Crusting is healing; the drug adds little then."],
["Every day for life to cure the infection",0,"HSV is chronic and acyclovir is not curative (S15)."]],
st:"Antivirals: earlier is better.",src:"Ch 61 S15 (Std)"},

{id:'qb21-08',tp:'b8',fmt:'mx',fx:'Acyclovir statement check: shortens/eases outbreaks, oral or topical, HSV-1 face vs HSV-2 genital; not antibacterial, not for prevention-free sex',
stem:`<p>A nurse is reviewing a teaching sheet on acyclovir for herpes simplex.</p><p>For each statement, specify whether it is accurate or inaccurate.</p>`,
cols:['Accurate','Inaccurate'],rowHead:'Statement',
rows:[["It reduces how long symptoms last and how severe they are",0,"The slide's teaching point (S15)."],
["It can be applied topically or taken by mouth",0,"Both routes are on the slide (S15)."],
["HSV type 1 usually affects the face and neck",0,"Type 1 face and neck; type 2 genitalia (S6)."],
["It works by killing the bacteria in the sore",1,"It is an antiviral; herpes is a virus (S6, S15)."],
["Sex is safe during an outbreak once the first dose is taken",1,"<b class=std>Std</b> Lesions shed virus; avoid contact until healed."]],
st:"Antiviral, two routes, shortens and eases.",src:"Ch 61 S6, S15 (Std)"},

/* ---------- #9 Isotretinoin: side effects & teaching ---------- */
{id:'qb21-09',tp:'b9',fmt:'sata',fx:'Isotretinoin teaching: 2 contraception methods, lip balm/artificial tears, sunscreen, report mood change, keep liver tests; no blood donation',
stem:`<p>Ms. Petrakis, 20, is starting isotretinoin for severe nodular acne that did not respond to other treatment.</p><p>Which statements by the nurse are appropriate? <b>Select all that apply.</b></p>`,
o:[["“You need to use two forms of birth control.”",1,"Birth defects are the major risk; two forms are required (S17)."],
["“Lip balm and lubricating eye drops help with dryness.”",1,"Very dry lips, skin and eyes are common (S17); <b class=std>Std</b> symptom care."],
["“Use sunscreen and protective clothing outdoors.”",1,"Sun sensitivity is listed (S17)."],
["“Tell us right away if you feel down or think of hurting yourself.”",1,"Depression and suicidal ideation are a teaching point (S17)."],
["“You'll need blood tests to check your liver.”",1,"Liver function is monitored (S17)."],
["“Donating blood during treatment is fine.”",0,"<b class=std>Std</b> Donated blood could reach a pregnant recipient; no donation during therapy and for 1 month after."],
["“You can stop your birth control once the acne clears.”",0,"<b class=std>Std</b> Contraception continues through therapy and 1 month after the last dose."]],
st:"Pregnancy, dryness, sun, mood, liver.",src:"Ch 61 S17 (Std)"},

{id:'qb21-10',tp:'b9',fmt:'hl',fx:'Isotretinoin follow-up cues: hopelessness/withdrawal, RUQ pain with dark urine, missed period; dry lips expected',
stem:`<p>A clinic nurse reads a portal message from Ms. Whitfield, 17, in month 2 of isotretinoin. <b>Click to highlight the findings that require follow-up.</b></p>`,
p:["“My ",["lips are cracked and dry",0,"Very dry lips are a common expected effect (S17); lip balm helps."],". I ",["stopped going to practice and keep thinking, what's the point",1,"Possible depression or suicidal ideation (S17): same-day follow-up and safety screen."],". I've had ",["pain under my right ribs and my urine is dark",1,"Possible liver injury; liver function is monitored on this drug (S17)."],". Also ",["my period is a week late",1,"Pregnancy on isotretinoin carries a high risk of birth defects (S17); pregnancy test now."],", and ",["I burn fast at the beach now",0,"Sun sensitivity is expected (S17); reinforce sunscreen."],".”"],
st:"Mood, liver, pregnancy outrank dryness and sun.",src:"Ch 61 S17"},

/* ---------- #10 Ciprofloxacin: side effects & what to do ---------- */
{id:'qb21-11',tp:'b10',fmt:'mx',fx:'Ciprofloxacin: GI upset and photosensitivity → teach and continue; neuropathy, palpitations/fainting (QT), new ptosis in MG, hallucinations → hold and notify',
stem:`<p>A nurse is following up with six clients taking ciprofloxacin.</p><p>For each report, specify the action the nurse should take.</p>`,
cols:['Continue the drug; teach','Hold the next dose; notify the provider'],rowHead:'Report',
rows:[["Mild nausea and abdominal cramping",0,"GI effects (nausea, vomiting, cramping) are expected (Ch 60 S8); <b class=std>Std</b> take with fluids."],
["Burns easily in the sun",0,"Photosensitivity (Ch 60 S8): sunscreen and covering clothes."],
["Burning and tingling in both feet",1,"Peripheral neuropathy is a boxed warning (Ch 60 S8); <b class=std>Std</b> stop and report."],
["Palpitations and a fainting episode",1,"QT prolongation (Ch 60 S8) can cause dysrhythmia; <b class=std>Std</b> ECG."],
["Has myasthenia gravis and new drooping eyelids",1,"Ciprofloxacin can exacerbate myasthenia gravis (Ch 60 S8), threatening breathing."],
["Hearing voices since starting the drug",1,"CNS effects such as psychosis are boxed (Ch 60 S8)."]],
st:"Gut and sun: teach. Nerves, heart, muscles, mind: hold and call.",src:"Ch 60 S8 (Std)"},

{id:'qb21-12',tp:'b10',fmt:'cloze',fx:'Ciprofloxacin + QT-prolonging drug (amiodarone) → baseline ECG and report palpitations/syncope',
stem:`<p>Mr. Haddad, 71, takes amiodarone for atrial fibrillation. He is being admitted for necrotizing otitis externa and IV ciprofloxacin is prescribed.</p>`,
s:'The nurse should be alert for {0} and plans to {1} before the first dose.',
b:[[["QT prolongation",1,"Ciprofloxacin carries a QT prolongation warning (Ch 60 S8); <b class=std>Std</b> amiodarone also prolongs QT, so the risks add."],["hyperkalemia",0,"Not a ciprofloxacin effect."],["ototoxicity",0,"Ototoxicity is linked to aminoglycosides such as neomycin."],["orthostatic hypertension",0,"Not a listed effect."]],
[["obtain a baseline ECG",1,"<b class=std>Std</b> A baseline QTc lets the team detect lengthening."],["check a peak and trough level",0,"<b class=std>Std</b> Levels are drawn for aminoglycosides and vancomycin, not ciprofloxacin."],["hold his amiodarone indefinitely",0,"The nurse does not stop a prescribed antiarrhythmic; the provider decides."],["give the dose with an antacid",0,"<b class=std>Std</b> Antacids block ciprofloxacin absorption (oral route)."]]],
st:"Two QT drugs together: get the ECG.",src:"Ch 60 S8 (Std)"},

/* ---------- #11 Neomycin–polymyxin B–hydrocortisone: why used ---------- */
{id:'qb21-13',tp:'b11',fmt:'cloze',fx:'Each component of the otic combination: neomycin (aminoglycoside) + polymyxin B kill bacteria; hydrocortisone reduces inflammation',
stem:`<p>Mr. Albright, 36, a lifeguard, has otitis externa. He asks why his ear drops contain three drugs.</p>`,
s:'The nurse explains that {0} treat the bacterial infection, and {1} reduces swelling, itching and pain in the canal.',
b:[[["neomycin and polymyxin B",1,"Neomycin is an aminoglycoside and polymyxin B a miscellaneous anti-infective (S6)."],["polymyxin B and hydrocortisone",0,"Hydrocortisone is the steroid, not an antibiotic (S6)."],["neomycin and hydrocortisone",0,"Only neomycin of this pair is antibacterial."],["all three drugs equally",0,"Only two are anti-infectives."]],
[["hydrocortisone",1,"The steroid component (S6) <b class=std>Std</b> calms inflammation."],["polymyxin B",0,"Anti-infective, not anti-inflammatory."],["neomycin",0,"Aminoglycoside antibiotic."],["the drop's oil base",0,"Not an active drug."]]],
st:"Two kill, one calms.",src:"Ch 60 S6 (Std)"},

{id:'qb21-14',tp:'b11',fmt:'mc',fx:'Appropriate client for neomycin–polymyxin B–hydrocortisone: bacterial external ear infection (Pseudomonas, Proteus, S. aureus)',
stem:`<p>A nurse in an ENT clinic reviews four clients.</p><p>For which client is neomycin–polymyxin B–hydrocortisone otic suspension most appropriate?</p>`,
o:[["Ms. Roy, 28, swimmer; itchy red canal; <i>Pseudomonas</i>",1,"External ear infection with <i>Pseudomonas</i>, <i>Proteus</i> or <i>Staph aureus</i> is the indication (S6)."],
["Liam, 3, bulging red eardrum after a cold",0,"Otitis media: oral amoxicillin is the drug of choice (S5)."],
["Mr. Ito, 64, vertigo from labyrinthitis",0,"Inner-ear inflammation is not treated with this drop."],
["Ms. Kaye, 45, conjunctivitis with yellow eye discharge",0,"This is an otic product; the eye infection needs an ophthalmic antibiotic (Ch 59 S10)."]],
st:"Otic combo = outer canal, bacteria.",src:"Ch 60 S5–6"}
);
