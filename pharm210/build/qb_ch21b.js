/* Quiz bank slot 21 (Eye, Ear & Skin), part B: blueprint #12–#18 (b12–b18). Pharm Ch 59–60. */
QB.push(
/* ---------- #12 Amoxicillin: side effects ---------- */
{id:'qb21-15',tp:'b12',fmt:'mx',fx:'Attribute adverse effects to the right antibiotic: glossitis/stomatitis and common hypersensitivity rash = amoxicillin vs doxycycline photosensitivity vs ciprofloxacin tendon/QT',
stem:`<p>A nurse on an ENT and dermatology unit cares for clients taking amoxicillin, doxycycline or ciprofloxacin.</p><p>For each adverse effect, specify the antibiotic whose slide lists it.</p>`,
cols:['Amoxicillin','Doxycycline','Ciprofloxacin'],rowHead:'Adverse effect',
rows:[["Glossitis and stomatitis",0,"Listed for amoxicillin (Ch 60 S9)."],
["A common cause of drug hypersensitivity",0,"The amoxicillin slide calls it a common med for hypersensitivity (Ch 60 S9)."],
["Epigastric pain and photosensitivity",1,"Listed for doxycycline (Ch 61 S14)."],
["Tendon rupture (boxed warning)",2,"Ciprofloxacin boxed warning (Ch 60 S8)."],
["QT prolongation",2,"Ciprofloxacin (Ch 60 S8)."],
["Gastritis and sore throat",0,"Listed for amoxicillin (Ch 60 S9)."]],
st:"Amoxicillin = mouth, gut, rash.",src:"Ch 60 S8–9 · Ch 61 S14"},

{id:'qb21-16',tp:'b12',fmt:'mc',fx:'Superinfection on amoxicillin in a child: white patches/diaper candidiasis → report for antifungal',
stem:`<p>Aria, 18 months, is on day 6 of amoxicillin for otitis media. Her father reports white patches inside her cheeks that bleed when wiped and a bright red diaper rash with small red spots at the edges.</p><p>How should the nurse interpret these findings?</p>`,
o:[["A fungal superinfection that needs follow-up",1,"Superinfection is a listed adverse effect (S9). <b class=std>Std</b> Thrush and candidal diaper rash follow loss of normal flora; she likely needs nystatin (Ch 61 S15)."],
["An allergic reaction requiring epinephrine",0,"No hives, wheeze or swelling; these are candida patterns."],
["Expected teething that needs no action",0,"Teething does not cause white plaques."],
["Treatment failure of the ear infection",0,"The findings are in the mouth and diaper area, not the ear."]],
st:"Antibiotic + white patches = yeast took over.",src:"Ch 60 S9 · Ch 61 S15 (Std)"},

/* ---------- #13 Otitis media vs otitis externa: treatment ---------- */
{id:'qb21-17',tp:'b13',fmt:'mc',fx:'Otitis externa extending to the pinna → oral anti-infective added',
stem:`<p>Mr. Novak, 52, has used antibiotic ear drops for otitis externa for 3 days. Today his outer ear (pinna) is red, warm and swollen.</p><p>Which change in therapy should the nurse anticipate?</p>`,
o:[["Add an oral anti-infective",1,"When the infection extends to the pinna, oral anti-infectives are used (S5)."],
["Switch to oral amoxicillin alone",0,"Amoxicillin is the drug of choice for otitis <b>media</b> (S5)."],
["Stop the drops and use only aspirin",0,"Adjuvant analgesics treat pain, not spreading infection (S10)."],
["Irrigate the canal with tap water",0,"<b class=std>Std</b> Adding moisture worsens externa; keep ears dry (S11)."]],
st:"Canal = drops. Beyond the canal = systemic.",src:"Ch 60 S5"},

{id:'qb21-18',tp:'b13',fmt:'cloze',fx:'Necrotizing otitis externa (Pseudomonas, fails antibiotics, purulent) → IV ciprofloxacin until stable, then oral',
stem:`<p>Mr. Galloway, 74, has diabetes. His otitis externa has not improved after 2 weeks of drops. He now has large amounts of purulent drainage and severe pain spreading toward his jaw.</p>`,
s:'The nurse suspects {0} and anticipates {1}.',
b:[[["necrotizing otitis externa",1,"Progressive, possibly fatal infection of the canal and skull by <i>Pseudomonas</i>, with heavy purulent drainage, considered when antibiotics fail (S3)."],["acute otitis media",0,"Media is a middle-ear infection, more common in children (S4)."],["fungal otitis externa",0,"Heavy purulent drainage and spread point to <i>Pseudomonas</i>."],["labyrinthitis",0,"Inner-ear inflammation causes vertigo, not purulent canal drainage."]],
[["IV ciprofloxacin until stable, then oral",1,"Ciprofloxacin is the drug of choice; IV first, then PO (S8)."],["oral amoxicillin for 10 days",0,"Otitis media treatment (S5)."],["a longer course of the same drops",0,"Deep infection needs systemic therapy (S5)."],["an oral cephalosporin",0,"For penicillin-allergic clients with otitis media (S5)."]]],
st:"Failing drops + pus + spread = necrotizing; cipro IV → PO.",src:"Ch 60 S3, S5, S8"},

/* ---------- #14 Atropine eye drops: proper administration ---------- */
{id:'qb21-19',tp:'b14',fmt:'hl',fx:'Eye-drop technique errors: dropper touching lashes, drop onto the cornea, squeezing eyes shut',
stem:`<p>A nurse observes a student giving atropine 1% eye drops to Mr. Faulkner, 66, with uveitis. <b>Click to highlight the steps that need correction.</b></p>`,
p:["The student ",["performs hand hygiene and checks the label",0,"Correct first step <b class=std>Std</b>."],", ",["has him tilt his head back and look up",0,"Correct positioning <b class=std>Std</b>."],", ",["rests the dropper tip on his lower lashes to steady it",1,"<b class=std>Std</b> The tip must touch nothing; contact contaminates the bottle."],", ",["drops the medication directly onto the center of the cornea",1,"<b class=std>Std</b> The drop goes into the lower conjunctival sac; the cornea is sensitive and the drop is blinked out."],", then ",["tells him to squeeze his eyes shut tightly",1,"<b class=std>Std</b> Squeezing pushes the drug out; close gently."],", and ",["presses over the inner corner of the eye",0,"Pressing the lacrimal sac limits systemic absorption (S5)."],"."],
st:"Sac, not cornea. Tip touches nothing. Close gently.",src:"Ch 59 S5 (Std)"},

{id:'qb21-20',tp:'b14',fmt:'mc',fx:'Hyperemia and inflammation increase ophthalmic drug absorption, making punctal occlusion more important',
stem:`<p>Ms. Ibarra, 70, has acute iritis. Her eye is very red and inflamed. She is prescribed atropine 1% eye drops.</p><p>Which statement by the nurse explains why technique matters more for her?</p>`,
o:[["“An inflamed eye absorbs more of the drug into the body.”",1,"Absorption increases with hyperemia and inflammation (S12), so punctal occlusion (S5, S12) is even more important."],
["“Inflammation blocks the drug from reaching the iris.”",0,"Inflammation increases, not blocks, absorption."],
["“Red eyes need double the usual dose.”",0,"The dose is not changed for redness."],
["“Atropine only works when the eye is not inflamed.”",0,"Treating iris and uveal inflammation is atropine's use (S5)."]],
st:"Hot red eye = leaky eye.",src:"Ch 59 S5, S12"},

/* ---------- #15 Bimatoprost: MOA ---------- */
{id:'qb21-21',tp:'b15',fmt:'cloze',fx:'Bimatoprost = prostaglandin analog; lowers IOP by increasing aqueous humor outflow',
stem:`<p>Ms. Sorensen, 67, has open-angle glaucoma. IOP is 26 mm Hg (normal below 21 mm Hg). Bimatoprost is prescribed.</p>`,
s:'Bimatoprost is a {0} that lowers intraocular pressure by {1}.',
b:[[["prostaglandin analog",1,"Prototype of the prostaglandin analogs, the most widely prescribed glaucoma class (S6)."],["beta-adrenergic blocker",0,"That is timolol (S7)."],["alpha2-adrenergic agonist",0,"That is brimonidine (S8)."],["cholinergic drug",0,"That is pilocarpine (S9)."]],
[["increasing outflow of aqueous humor",1,"Its action is to increase aqueous humor outflow, lowering IOP (S6)."],["constricting the pupil",0,"Miosis is pilocarpine's action (S9)."],["blocking acetylcholine to dilate the pupil",0,"That is atropine (S5) and can raise IOP <b class=std>Std</b>."],["shrinking the vitreous body",0,"The vitreous is a gel behind the lens (S3); drugs do not lower IOP this way."]]],
st:"Prostaglandin = pours it out.",src:"Ch 59 S3, S6"},

{id:'qb21-22',tp:'b15',fmt:'mx',fx:'Glaucoma drug MOA matrix: bimatoprost outflow only; timolol and brimonidine less production + more outflow; pilocarpine miosis',
stem:`<p>A nurse is making a study card for glaucoma drugs.</p><p>For each drug, specify how it lowers intraocular pressure.</p>`,
cols:['Increases aqueous outflow','Decreases production and increases outflow','Causes miosis'],rowHead:'Drug',
rows:[["Bimatoprost",0,"Prostaglandin analog: increases outflow of aqueous humor (S6)."],
["Timolol",1,"Beta-blocker: reduces production and increases outflow (S7)."],
["Brimonidine",1,"Alpha2 agonist: reduces production and increases outflow (S8)."],
["Pilocarpine",2,"Cholinergic: stimulates receptors to constrict the pupil (S9)."]],
st:"Bimatoprost is the outflow-only drug on the slides.",src:"Ch 59 S6–9"},

/* ---------- #16 Timolol eye drops: contraindicated in whom ---------- */
{id:'qb21-23',tp:'b16',fmt:'mc',fx:'Med-rec inference: albuterol + inhaled steroid on the home list = asthma → question timolol eye drops',
stem:`<p>Ms. Delgado, 49, is newly diagnosed with ocular hypertension and prescribed timolol 0.5% eye drops. She does not list any diagnoses, but her home medications are an albuterol inhaler, a fluticasone inhaler and a daily multivitamin.</p><p>Which action should the nurse take?</p>`,
o:[["Ask about asthma and clarify the timolol",1,"Her inhalers suggest asthma. Clients with respiratory disease may not be able to take this class because of systemic effects (S7); <b class=std>Std</b> beta-blockade can cause bronchospasm."],
["Give the timolol and teach punctal occlusion",0,"Occlusion reduces absorption but does not make the drug safe in asthma."],
["Hold the albuterol while she uses timolol",0,"The inhaler treats her disease; the eye drop is the problem."],
["Teach her to take the drops before her inhaler",0,"Timing does not remove the risk of bronchospasm."]],
st:"Read the med list for hidden lungs and hearts.",src:"Ch 59 S7 (Std)"},

{id:'qb21-24',tp:'b16',fmt:'bow',fx:'Bowtie: timolol drops in heart failure with bradycardia → systemic beta-blockade; hold drop, notify, safety; monitor HR/rhythm and lung sounds/weight',
stem:`<p>Ms. Corwin, 81, has heart failure and started timolol eye drops for ocular hypertension 1 week ago. She is dizzy when she stands. HR 44/min, BP 94/52 mm Hg, crackles in both lung bases, 3 lb (1.4 kg) weight gain since yesterday.</p><p><b>Complete the diagram</b> by selecting the condition she is most likely experiencing, 2 actions to take, and 2 parameters to monitor.</p>`,
c:[["Bradycardia and worsening heart failure from systemic beta-blockade",1,"Clients with cardiac disease have the most systemic effects from this class (S7). <b class=std>Std</b> Beta-blockade slows the heart and weakens contraction."],["Anticholinergic toxicity from the drops",0,"Atropine-type toxicity causes tachycardia, not 44/min."],["Allergic reaction to the preservative",0,"No hives, itching or swelling."],["Expected burning and stinging",0,"Local effects (S7) do not explain her vital signs."]],
a:[["Hold the timolol and notify the provider",1,"The drop is the likely cause."],["Assist her when she gets up",1,"<b class=std>Std</b> Dizziness with bradycardia and low BP is a fall risk."],["Give the next drop with punctal occlusion",0,"Still exposes her to the drug."],["Encourage 3 L of fluid today",0,"Worsens fluid overload."],["Apply a cold compress to her eyes",0,"Does not treat the cause."]],
m:[["Heart rate and rhythm",1,"Tracks bradycardia and block."],["Lung sounds and daily weight",1,"Track heart failure."],["Pupil size",0,"Not the concern."],["Blood glucose",0,"Not related to her picture."],["Intraocular pressure",0,"Not urgent."]],
st:"Beta-blocker drop + weak heart = slow, wet, dizzy.",src:"Ch 59 S7 (Std)"},

/* ---------- #17 Bacterial conjunctivitis: treatment ---------- */
{id:'qb21-25',tp:'b17',fmt:'mx',fx:'Match eye infection/inflammation to drug: bacterial conjunctivitis and corneal ulcer → ophthalmic ciprofloxacin; allergic conjunctivitis and iritis → dexamethasone',
stem:`<p>A nurse in an eye clinic is reviewing four clients' diagnoses.</p><p>For each diagnosis, specify the drug the nurse should anticipate.</p>`,
cols:['Ciprofloxacin ophthalmic','Dexamethasone ophthalmic'],rowHead:'Diagnosis',
rows:[["Bacterial conjunctivitis with purulent drainage",0,"Fluoroquinolone, the most commonly prescribed, for bacterial conjunctivitis (S10)."],
["Corneal ulcer",0,"Ciprofloxacin is also used for corneal ulcers (S10)."],
["Allergic conjunctivitis with itching in pollen season",1,"Steroid decreases inflammation in allergic conjunctivitis (S11)."],
["Iritis",1,"Dexamethasone for iritis (S11)."]],
st:"Bacteria = cipro; inflammation without infection = steroid.",src:"Ch 59 S10–11"},

{id:'qb21-26',tp:'b17',fmt:'sata',fx:'Teaching with antibiotic drops for bacterial conjunctivitis: full course, hand hygiene, no shared towels, discard eye makeup, no contacts until cleared',
stem:`<p>Ms. Ferreira, 26, wears contact lenses and has bacterial conjunctivitis. She is prescribed ciprofloxacin eye drops.</p><p>Which instructions should the nurse include? <b>Select all that apply.</b></p>`,
o:[["Use the drops for the full prescribed time.",1,"<b class=std>Std</b> Stopping early allows regrowth; take the entire course of anti-infectives."],
["Wash your hands before and after each dose.",1,"<b class=std>Std</b> Prevents spread to the other eye and to others."],
["Do not share towels or pillowcases.",1,"<b class=std>Std</b> Bacterial conjunctivitis spreads by contact."],
["Throw away eye makeup used during the infection.",1,"<b class=std>Std</b> Makeup can reinfect the eye."],
["Leave your contacts out until the provider clears you.",1,"<b class=std>Std</b> Lenses trap bacteria and can lead to corneal ulcers."],
["Stop the drops once the discharge clears.",0,"<b class=std>Std</b> Symptoms clear before the infection does."],
["Rinse the dropper tip under tap water after use.",0,"<b class=std>Std</b> Tap water contaminates the tip; do not touch or rinse it."]],
st:"Finish it, wash hands, share nothing.",src:"Ch 59 S10 (Std)"},

/* ---------- #18 Atropine eye drops: side effects & teaching ---------- */
{id:'qb21-27',tp:'b18',fmt:'sata',fx:'Atropine drop teaching: stinging expected, sunglasses for photophobia, blurred vision lessens, no driving until clear',
stem:`<p>Mr. Achebe, 45, will use atropine 1% eye drops at home for uveitis.</p><p>Which statements by the client indicate understanding? <b>Select all that apply.</b></p>`,
o:[["“The drops may sting when I put them in.”",1,"Stinging is a listed effect (S5)."],
["“I'll wear sunglasses when I go outside.”",1,"Photophobia → sunglasses (S5)."],
["“My blurry vision should get better over time.”",1,"These effects diminish over time (S5)."],
["“I won't drive until my vision is clear.”",1,"<b class=std>Std</b> Blurred vision and loss of focus make driving unsafe."],
["“Bright light bothering me means I should stop the drops.”",0,"Photophobia is expected (S5); manage with sunglasses."],
["“The blurriness means my eye is getting worse.”",0,"Blurring is a drug effect from cycloplegia (S5), not disease progression."]],
st:"Sting, light, blur: expected; protect and wait.",src:"Ch 59 S5 (Std)"},

{id:'qb21-28',tp:'b18',fmt:'cloze',fx:'Link atropine actions to side effects: mydriasis → photophobia; cycloplegia → blurred vision',
stem:`<p>Lucía, 9, is having an eye exam that measures refractive error. Atropine eye drops are instilled. Her mother asks why light bothers her and why she cannot read her book.</p>`,
s:'The nurse explains that atropine causes {0}, which lets in extra light, and {1}, which blurs near vision.',
b:[[["mydriasis (pupil dilation)",1,"Blocking acetylcholine produces mydriasis (S2, S5); a wide pupil admits more light → photophobia."],["miosis (pupil constriction)",0,"Miosis is from cholinergic drugs such as pilocarpine (S9)."],["increased tear production",0,"Not atropine's action."],["corneal swelling",0,"Not a listed effect."]],
[["cycloplegia (paralysis of focusing)",1,"Atropine produces cycloplegia (S5); the eye cannot accommodate for near objects."],["increased aqueous outflow",0,"That is bimatoprost (S6)."],["lower intraocular pressure",0,"Atropine does not lower IOP."],["retinal detachment",0,"Listed for pilocarpine (S9)."]]],
st:"Big pupil = light hurts. Frozen focus = blurry.",src:"Ch 59 S2, S5"}
);
