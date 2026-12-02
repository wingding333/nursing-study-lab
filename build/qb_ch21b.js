/* Quiz bank Ch 21, part B (#37–#46). */
QB.push(
/* ---------- #37 Inhalation burns: CO, cyanide ---------- */
{id:'qb21-28',tp:'b37',fmt:'mc',fx:'CO poisoning: SpO2 falsely normal; give 100% O2 by non-rebreather',
stem:`<p>Mr. Lindgren, 63, was found in a closed garage after a small fire. He is confused and reports a pounding headache. Skin is flushed cherry red. SpO₂ reads 99% on room air.</p><p>Which action should the nurse take?</p>`,
o:[["Apply 100% oxygen by non-rebreather mask",1,"<b class=std>Std</b> CO binds hemoglobin and pulse oximetry can't tell COHb from oxyhemoglobin, so 99% is falsely reassuring. High-flow O₂ speeds CO elimination."],
["Document SpO₂ 99%: oxygenation adequate",0,"SpO₂ is unreliable in CO poisoning."],
["Apply 2 L/min by nasal cannula for comfort",0,"Low-flow O₂ is inadequate."],
["Give acetaminophen for the headache",0,"The headache is a CO symptom; treat the cause."]],
st:"CO + normal pulse ox = don't trust the number.",src:"Ch 21 S135–137 (Std)"},

{id:'qb21-29',tp:'b37',fmt:'mx',fx:'COHb severity cut-offs: under 20 mild, 20-40 moderate, 40-60 severe, over 60 fatal',
stem:`<p>A nurse is reviewing carboxyhemoglobin (COHb) levels for four fire victims.</p><p>For each level, specify the severity.</p>`,
cols:['Mild','Moderate','Severe','Fatal'],rowHead:'COHb',
rows:[["15%",0,"11–20% = mild: headache, ↓cerebral function, ↓visual acuity, slight breathlessness."],["32%",1,"21–40% = moderate: confusion, tinnitus, vertigo, ↓BP, irregular HR, ST depression."],["52%",2,"41–60% = severe: coma, convulsions, cardiopulmonary instability."],["70%",3,"61–80% = fatal."]],
st:"Remember 20-40-60-80 as the upper cut-offs.",src:"Ch 21 S136–138"},

{id:'qb21-30',tp:'b37',fmt:'mc',fx:'Burning synthetics/wool/silk with fast-then-slow HR and RR = cyanide poisoning',
stem:`<p>Ms. Petit, 47, was in a house fire where a polyurethane foam couch burned. On arrival she was tachycardic and tachypneic; now HR has fallen to 48/min and RR to 8/min. She is confused and flushed.</p><p>Which poisoning should the nurse suspect?</p>`,
o:[["Cyanide",1,"Burning polyurethane, wool or silk releases cyanide; tachypnea and tachycardia followed by bradypnea and bradycardia are the slide's pattern."],
["Carbon monoxide only",0,"CO shares headache and confusion, but the fast-then-slow pattern after burning foam points to cyanide."],
["Hypoglycemia",0,"Doesn't explain the inhalation history or pattern."],
["Hypovolemic burn shock",0,"Shock causes tachycardia, not progressive bradycardia with bradypnea."]],
st:"Material clue (foam, wool, silk) + fast-then-slow vitals = cyanide.",src:"Ch 21 S139"},

/* ---------- #38 Fluid resuscitation ---------- */
{id:'qb21-31',tp:'b38',fmt:'num',fx:'Parkland 24-h total = 4 mL x kg x %TBSA (partial + full thickness)',
stem:`<p>Mr. Esposito weighs 88 kg and has partial- and full-thickness burns over 40% TBSA.</p><p>Using the Parkland formula, how many mL of fluid should he receive in the <b>first 24 hours</b>?</p>`,
ans:14080,tol:0,unit:'mL',hint:'Enter a whole number.',
steps:`<ol><li>Parkland: 4 mL × kg × %TBSA</li><li>4 × 88 = 352</li><li>352 × 40 = <b>14,080 mL</b> over 24 hours</li><li>Half (7,040 mL) in the first 8 hours post-burn; 7,040 mL over the next 16 hours</li></ol>`,
st:"Write the formula before you plug in numbers.",src:"Ch 21 S147"},

{id:'qb21-32',tp:'b38',fmt:'num',fx:'Parkland: convert lb to kg, then half the 24-h total over the first 8 h',
stem:`<p>Ms. Ward weighs 165 lb and has a 36% TBSA burn. She arrives within 30 minutes of the injury.</p><p>Using the Parkland formula, at what rate (mL/hr) should fluid infuse during the <b>first 8 hours</b>?</p>`,
ans:675,tol:0,unit:'mL/hr',hint:'Round to the nearest whole number.',
steps:`<ol><li>165 lb ÷ 2.2 = 75 kg</li><li>4 × 75 × 36 = 10,800 mL/24 hr</li><li>First half = 5,400 mL over 8 hours</li><li>5,400 ÷ 8 = <b>675 mL/hr</b></li></ol>`,
st:"Convert pounds first; then total, halve, divide by hours.",src:"Ch 21 S147"},

{id:'qb21-33',tp:'b38',fmt:'mx',fx:'Burn fluid shifts: first 24 h leak (edema, high Hct); 48-72 h remobilization (diuresis, low Na)',
stem:`<p>A nurse is tracking fluid shifts in Mr. Abara, 36, who has a 45% TBSA burn.</p><p>For each finding, specify when it is most expected.</p>`,
cols:['First 24 hours (capillary leak)','48–72 hours (fluid remobilization)'],rowHead:'Finding',
rows:[["Rising hematocrit from hemoconcentration",0,"Plasma leaks into the interstitium, so blood concentrates."],["Large increase in urine output (diuresis)",1,"Edema fluid returns to the vessels and kidney flow rises."],["Generalized edema forming",0,"Third spacing during capillary leak."],["Serum sodium 129 mEq/L (136 to 145 mEq/L)",1,"Hyponatremia develops during remobilization."],["Tachycardia with low cardiac output",0,"Hypovolemia from the initial fluid shift."]],
st:"Leak first (edema, ↑Hct, low CO), then return (diuresis, ↓Na).",src:"Ch 21 S118–119"},

/* ---------- #39 Rule of 9s ---------- */
{id:'qb21-34',tp:'b39',fmt:'num',fx:'Rule of nines: count partial and full thickness only; superficial burns are excluded',
stem:`<p>Using the adult Rule of Nines chart (head 9, chest 9, abdomen 9, upper back 9, lower back 9, each arm 9, each leg anterior 9 and posterior 9, perineum 1), calculate the %TBSA for Mr. Kofi:</p><ul><li>Partial-thickness burns to the entire chest and abdomen</li><li>Full-thickness burns to the entire right arm</li><li>Partial-thickness burn to the front of the right leg</li><li>Superficial (first-degree) sunburn of the face</li></ul>`,
ans:36,tol:0,unit:'% TBSA',hint:'Enter a whole number.',
steps:`<ol><li>Chest 9 + abdomen 9 = 18</li><li>Entire right arm = 9</li><li>Anterior right leg = 9</li><li>Face sunburn is superficial → <b>not counted</b></li><li>18 + 9 + 9 = <b>36%</b></li></ol>`,
st:"Cross out superficial burns before adding.",src:"Ch 21 S107–108"},

{id:'qb21-35',tp:'b39',fmt:'num',fx:'Parkland: first half due 8 h from burn time, so divide by hours remaining after arrival',
stem:`<p>Ms. Barros weighs 176 lb and has a 30% TBSA burn that occurred at <b>0700</b>. She arrives at the burn center at <b>1000</b> and received no IV fluid before arrival.</p><p>At what rate (mL/hr) must fluid infuse to complete the first half of her Parkland volume on time?</p>`,
ans:960,tol:0,unit:'mL/hr',hint:'Round to the nearest whole number.',
steps:`<ol><li>176 lb ÷ 2.2 = 80 kg</li><li>4 × 80 × 30 = 9,600 mL/24 hr</li><li>First half = 4,800 mL, due within 8 hours <b>of the burn</b>: by 1500</li><li>Time left: 1000 → 1500 = 5 hours</li><li>4,800 ÷ 5 = <b>960 mL/hr</b></li></ol>`,
st:"The 8-hour clock starts at the time of the burn, not arrival.",src:"Ch 21 S147 (Std timing)"},

{id:'qb21-36',tp:'b39',fmt:'num',fx:'Parkland second half infuses over the next 16 h (hours 9-24)',
stem:`<p>Mr. Tran weighs 60 kg and has burns to the entire head, both entire arms and the entire anterior trunk (chest and abdomen), all partial thickness.</p><p>What rate (mL/hr) should the nurse expect during hours 9 through 24 after the burn?</p>`,
ans:337.5,tol:0.05,unit:'mL/hr',hint:'Round to the nearest tenth.',
steps:`<ol><li>%TBSA: head 9 + arms 18 + chest 9 + abdomen 9 = 45%</li><li>4 × 60 × 45 = 10,800 mL/24 hr</li><li>Second half = 5,400 mL over 16 hours</li><li>5,400 ÷ 16 = <b>337.5 mL/hr</b></li></ol>`,
st:"Second half runs over 16 hours, not 8.",src:"Ch 21 S107, S147"},

/* ---------- #40 Blistery rash ---------- */
{id:'qb21-37',tp:'b40',fmt:'mx',fx:'Blisters: dermatomal band = zoster, lip cluster = HSV, linear streaks = contact, febrile sheet = SJS/TEN',
stem:`<p>A nurse in an urgent care clinic sees four clients with blistering rashes.</p><p>For each presentation, specify the most likely cause.</p>`,
cols:['Herpes simplex','Herpes zoster','Contact dermatitis','SJS/TEN'],rowHead:'Presentation',
rows:[["Burning pain on the left chest for 2 days, now a band of vesicles stopping at the midline",1,"Pain precedes a unilateral dermatomal eruption: zoster."],["Grouped vesicles on a red base at the lip corner, same place as last winter",0,"Grouped vesicles on an erythematous base recurring in the same spot: simplex."],["Linear streaks of vesicles on both forearms after clearing brush",2,"Plant allergy classically shows linear streaks: contact dermatitis."],["Fever, then widespread blistering with peeling skin and burning eyes 10 days after starting allopurinol",3,"Drug-triggered blistering with mucosal and eye involvement: SJS/TEN."]],
st:"Pattern (band, cluster, streak, sheet) + history identify the blister.",src:"Ch 21 S59, S81, S83, S171–174"},

{id:'qb21-38',tp:'b40',fmt:'mc',fx:'Blistering rash with mucosal/eye pain on lamotrigine = SJS/TEN: stop drug, notify provider',
stem:`<p>Ms. Albrecht, 34, started lamotrigine 2 weeks ago. She now has a spreading blistering rash, painful mouth sores, and says, "My eyes feel like they're burning."</p><p>Which action should the nurse take <b>first</b>?</p>`,
o:[["Hold the lamotrigine and notify the provider immediately",1,"Lamotrigine is a listed SJS/TEN trigger. The first nursing action is to STOP the suspected drug."],
["Apply a cool compress and recheck in 4 hours",0,"Delaying lets the reaction progress."],
["Give diphenhydramine and continue the lamotrigine",0,"Continuing the culprit drug is dangerous."],
["Swab a lesion for herpes simplex culture",0,"The drug history makes SJS/TEN the priority concern."]],
st:"Drug-triggered blistering: stop the drug before anything else.",src:"Ch 21 S173–174"},

{id:'qb21-39',tp:'b40',fmt:'mc',fx:'Zoster antivirals work best started within 72 h of rash onset',
stem:`<p>Mr. Feld, 71, was diagnosed with herpes zoster today; the rash erupted yesterday. He was prescribed valacyclovir.</p><p>Which statement indicates he understands the teaching?</p>`,
o:[["\"The medicine works best when it's started within 3 days of the rash.\"",1,"Antivirals are most helpful in the first 72 hours after eruption."],
["\"Once the blisters crust over, I can stop taking the medicine.\"",0,"He completes the prescribed course."],
["\"Shingles can't come back once I've had it this one time.\"",0,"Recurrence is possible; vaccination is recommended over age 50."],
["\"Any nerve pain afterward means the treatment has failed.\"",0,"Postherpetic neuralgia is a common complication in older adults, not treatment failure."]],
st:"Zoster antivirals = early, within 72 hours.",src:"Ch 21 S83"},

/* ---------- #41 Psoriasis ---------- */
{id:'qb21-40',tp:'b41',fmt:'mc',fx:'Psoriasis is not contagious; ungloved touch communicates acceptance',
stem:`<p>A nurse is meeting Ms. Varga, 42, who has extensive plaque psoriasis on her hands and forearms, for the first time.</p><p>Which action best communicates acceptance?</p>`,
o:[["Shaking her hand without gloves during the introduction",1,"Therapeutic touch: shake hands or pat the shoulder without gloves during social interactions. Touch communicates acceptance more than any other gesture."],
["Putting on gloves before the handshake to protect her skin",0,"Gloves during social contact signal fear of contagion; psoriasis isn't infectious."],
["Avoiding physical contact so she isn't embarrassed",0,"Withholding touch reinforces stigma."],
["Commenting that the plaques don't look that bad",0,"Minimizing isn't therapeutic."]],
st:"Psoriasis = autoimmune, not contagious; touch matters.",src:"Ch 21 S68"},

{id:'qb21-41',tp:'b41',fmt:'sata',fx:'Psoriasis flare triggers: stress, skin trauma (Koebner), strep infection, medications; genetics predisposes',
stem:`<p>Mr. Lindholm, 38, has psoriasis. The nurse is completing his history.</p><p>Which factors should the nurse explore as possible flare triggers? <b>Select all that apply.</b></p>`,
o:[["Recent emotional stress",1,"Stress is a listed trigger."],["A recent cut or scrape on his elbow",1,"Skin injury is a listed trigger."],["A recent strep throat infection",1,"Infection is a listed trigger."],["A new medication",1,"Medications are listed triggers."],["Family history of psoriasis",1,"Ask about family history (genetic component)."],["Shaking hands with someone who has psoriasis",0,"Psoriasis isn't contagious."]],
st:"Triggers: environment, stress, skin injury, medications, infection, plus genetics.",src:"Ch 21 S63, S65"},

{id:'qb21-42',tp:'b41',fmt:'mc',fx:'Topical retinoids are teratogenic: reliable contraception required',
stem:`<p>Ms. Ochieng, 26, is prescribed a topical retinoid for psoriasis.</p><p>Which teaching point is most important?</p>`,
o:[["Use reliable contraception because the drug can harm a fetus",1,"Topical retinoids are teratogenic."],
["Apply it before UVB sessions to boost the effect",0,"Not on the slides; photosensitivity is a concern."],
["It cures psoriasis after one course",0,"Psoriasis is chronic with exacerbations and remissions."],
["Rub it into open plaques until they bleed",0,"Aggressive application damages skin."]],
st:"Teratogen = pregnancy teaching first.",src:"Ch 21 S67"},

/* ---------- #42 Burn classifications ---------- */
{id:'qb21-43',tp:'b42',fmt:'mx',fx:'Superficial dry, painful; SPT moist, blistered; DPT drier, less blanching; full white, leathery, painless',
stem:`<p>A burn nurse is assessing five burned areas.</p><p>For each description, specify the depth.</p>`,
cols:['Superficial','Superficial partial','Deep partial','Full thickness','Fourth degree'],rowHead:'Description',
rows:[["Dry, pink, painful, no blisters",0,"Superficial: dry pink-red, painful, no blisters."],["Moist, red, blanching, blistered and extremely painful",1,"Superficial partial: moist, red, blanching, blistering, much pain."],["Less moist, less blanching, rare blisters, soft dry eschar, some pain",2,"Deep partial thickness."],["White, leathery, painless with hard inelastic eschar",3,"Full thickness: any color, no pain, hard eschar."],["Black, with exposed tendon and bone",4,"Fourth degree: into muscle, tendon, bone."]],
st:"Pain and blisters peak at superficial partial and disappear at full thickness.",src:"Ch 21 S111, S114, S116"},

{id:'qb21-44',tp:'b42',fmt:'mc',fx:'Painless white leathery center of a burn = full thickness, nerve endings destroyed',
stem:`<p>Ms. Duval, 50, has a scald burn on her thigh. The outer area is red, moist and blistered and she says it is excruciating. The center is white and leathery, and she does not feel the nurse touch it.</p><p>How should the nurse interpret the center?</p>`,
o:[["A full-thickness area where nerve endings are destroyed",1,"Full-thickness burns are painless because nerves are destroyed; a painful partial-thickness rim often surrounds them."],
["A superficial burn that is healing",0,"Superficial burns are pink, dry and painful."],
["A deep partial burn that will heal in 1 week",0,"Deep partial takes 2–6 weeks and still has some pain."],
["Expected numbness from the scald cooling",0,"Loss of sensation signals depth, not cooling."]],
st:"Painless in a painful burn = deepest area.",src:"Ch 21 S111, S114"},

{id:'qb21-45',tp:'b42',fmt:'cloze',fx:'Superficial partial heals in about 2 weeks by regrowth; full thickness needs grafting',
stem:`<p>A nurse is explaining burn healing to the family of Mr. Kerr, 58.</p>`,
s:'A superficial partial-thickness burn usually heals in about {0}, while a full-thickness burn {1}.',
b:[[["2 weeks",1,"About 2 weeks (figure: 10–21 days) by re-epithelialization."],["2 days",0,"Too short."],["6 months",0,"Far too long for superficial partial thickness."]],
[["requires grafting",1,"The entire dermis is destroyed, so it can't regenerate; grafting is required."],["heals within 1 week by peeling",0,"That describes superficial burns."],["heals on its own from hair follicles",0,"Adnexa are destroyed in full-thickness burns."]]],
st:"Depth predicts healing route: regrowth versus graft.",src:"Ch 21 S105, S110–111, S114"},

/* ---------- #43 Priority interventions: burns ---------- */
{id:'qb21-46',tp:'b43',fmt:'sata',fx:'Burn sepsis cues: rising fluid needs, ileus, hyperglycemia, thrombocytopenia, high or low WBC, acidosis',
stem:`<p>Mr. Ansah, 44, is on day 6 after a 35% TBSA burn.</p><p>Which findings should the nurse recognize as possible signs of infection or sepsis? <b>Select all that apply.</b></p>`,
o:[["Increasing IV fluid needs to keep urine output at goal",1,"Listed sepsis cue."],["New paralytic ileus",1,"GI dysfunction is listed."],["Glucose 236 mg/dL in a client without diabetes",1,"Hyperglycemia is listed."],["Platelets 88,000/mm³",1,"Thrombocytopenia is listed."],["WBC 3,200/mm³",1,"A WBC change above <b>or below</b> normal is listed."],["Metabolic acidosis on ABG",1,"Listed."],["Steady urine output with stable vital signs",0,"Stability doesn't suggest sepsis."]],
st:"Burn sepsis cues are systemic: fluids, GI, glucose, platelets, WBC either way, acidosis.",src:"Ch 21 S146"},

{id:'qb21-47',tp:'b43',fmt:'mc',fx:'Burn over 30% TBSA on a ventilator: stress-ulcer prophylaxis (PPI) plus early enteral feeding',
stem:`<p>Ms. Choi, 39, has a 42% TBSA burn and is mechanically ventilated. The nurse reviews new prescriptions.</p><p>Which prescription addresses a burn-specific GI risk?</p>`,
o:[["Pantoprazole IV daily with early enteral feeding",1,"Ulcers are a risk with ventilation and over 30% TBSA; they're prevented with H2 blockers, PPIs and early enteral feeding."],
["Delay all feeding for 7 days to rest the gut",0,"Early enteral feeding is protective."],
["Low-calorie diet to limit metabolic demand",0,"Hypermetabolism requires high calories."],
["Daily stool softener only",0,"Doesn't address stress ulcers."]],
st:"Burn over 30% TBSA = stress ulcer prophylaxis + early enteral feeds.",src:"Ch 21 S121, S148"},

{id:'qb21-48',tp:'b43',fmt:'mc',fx:'Burn hypermetabolism: high-calorie meals plus snacks; PEG feeding if intake stays inadequate',
stem:`<p>Mr. Batista, 29, is in the acute phase after a 30% TBSA burn. He has lost 4 kg and eats about 40% of his meals.</p><p>Which plan best meets his nutritional needs?</p>`,
o:[["High-calorie diet, 3 meals + 2–3 snacks; PEG if intake stays low",1,"High calorie, may need PEG, 3 meals with 2–3 snacks. Hypermetabolism raises calorie and O₂ needs."],
["Low-protein diet to protect his kidneys from overload",0,"Burn clients need high protein and calories."],
["Clear liquids only until all of his wounds have closed",0,"Inadequate for hypermetabolism."],
["Three large meals a day with no snacks in between",0,"Snacks are needed to reach calorie goals."]],
st:"Burns = hypermetabolic; feed aggressively.",src:"Ch 21 S122, S148"},

/* ---------- #44 Assessment: partial thickness ---------- */
{id:'qb21-49',tp:'b44',fmt:'mx',fx:'Superficial partial: blisters, very painful, heals ~2 wk; deep partial: drier, soft dry eschar, may need graft',
stem:`<p>A nurse is comparing two partial-thickness burns.</p><p>For each feature, specify which depth it describes.</p>`,
cols:['Superficial partial thickness','Deep partial thickness'],rowHead:'Feature',
rows:[["Blisters present",0,"Superficial partial: yes; deep partial: rare."],["Soft, dry eschar",1,"Deep partial has soft, dry eschar; superficial partial has none."],["Very painful",0,"Superficial partial = much pain."],["Less moist, less blanching",1,"Deep partial."],["Heals in about 2 weeks",0,"Superficial partial."],["May need grafting; heals in 2–6 weeks",1,"Deep partial."]],
st:"Superficial partial = wet, blistered, very painful. Deep partial = drier, eschar, less pain.",src:"Ch 21 S111, S114"},

{id:'qb21-50',tp:'b44',fmt:'mc',fx:'Superficial partial-thickness burn: moist, red, blanching, blistered, very painful',
stem:`<p>Ms. Ruiz, 24, spilled boiling water on her forearm 1 hour ago.</p><p>Which finding is consistent with a superficial partial-thickness burn?</p>`,
o:[["Moist, red, blanching skin with blisters; very painful",1,"Superficial partial-thickness: moist, red, blanching, blistering, much pain."],
["Dry, pink skin without blisters that is tender to touch",0,"Superficial (first-degree)."],
["Leathery, white skin that she cannot feel at all",0,"Full thickness."],
["Black, charred skin with tendon exposed in the wound",0,"Fourth degree."]],
st:"Blisters + pain = superficial partial.",src:"Ch 21 S111"},

{id:'qb21-51',tp:'b44',fmt:'mc',fx:'Deep partial-thickness burn heals in 2-6 weeks and may need a graft',
stem:`<p>Mr. Osei, 46, has a deep partial-thickness burn on his hand. He asks how long it will take to heal.</p><p>Which response is accurate?</p>`,
o:[["\"Usually 2 to 6 weeks, and sometimes a skin graft is needed.\"",1,"Deep partial: 2–6 weeks; scar, contraction, limited re-epithelialization; may need grafting."],
["\"About 1 week; the top layer will peel.\"",0,"Superficial burns."],
["\"It will need a graft because it can't heal on its own.\"",0,"That's full thickness."],
["\"Several months, and grafts won't work.\"",0,"That's fourth degree."]],
st:"Depth → healing time → graft need.",src:"Ch 21 S114"},

/* ---------- #45 Burns over 50% TBSA ---------- */
{id:'qb21-52',tp:'b45',fmt:'bow',fx:'At 48-72 h remobilization, continued resuscitation-rate fluids cause overload: reassess rate, raise HOB',
stem:`<p>Mr. Lindberg, 52, is 60 hours after a 55% TBSA burn. Urine output has risen from 45 mL/hr to 220 mL/hr. New crackles are heard in both bases; JVD is present; RR 28/min, SpO₂ 91%. Sodium 128 mEq/L (136 to 145 mEq/L). IV fluids are still running at the resuscitation rate.</p><p><b>Complete the diagram.</b></p>`,
c:[["Fluid overload during fluid remobilization",1,"At 48–72 hours, edema fluid returns to the vessels, causing diuresis and hyponatremia. Continuing resuscitation-rate fluids now risks overload (crackles, JVD)."],["Burn shock from capillary leak",0,"Capillary leak causes hypovolemia and low urine output in the first 24 hours."],["Acute kidney injury",0,"His urine output is high, not low."],["Smoke inhalation injury",0,"No inhalation history; the timing fits fluid shifts."]],
a:[["Notify the provider to reassess the IV rate",1,"<b class=std>Std</b> Fluids are titrated down as remobilization occurs."],["Raise the head of the bed",1,"Upright positioning eases breathing with pulmonary congestion."],["Increase the IV rate to keep up with urine output",0,"This worsens overload."],["Restrict all sodium intake",0,"His sodium is already low."],["Insert a second large-bore IV",0,"More access isn't the issue."]],
m:[["Lung sounds and SpO₂",1,"These track pulmonary congestion."],["Serum sodium",1,"Hyponatremia develops in this phase."],["Wound culture results",0,"Not related to the acute problem."],["Hematocrit for hemoconcentration",0,"Hemoconcentration belongs to the first 24 hours."],["Pain score",0,"Important, but not the parameter for this condition."]],
st:"Time stamp the burn: 48–72 hours means fluid coming back.",src:"Ch 21 S118"},

{id:'qb21-53',tp:'b45',fmt:'sata',fx:'Early burn compensation is sympathetic: tachycardia, cool pale skin, slow gut, high glucose, low dense urine',
stem:`<p>Ms. Patel, 40, is 18 hours after a 60% TBSA burn.</p><p>Which findings are expected compensatory responses in the first 2 to 3 days? <b>Select all that apply.</b></p>`,
o:[["Increased heart rate",1,"Sympathetic stress response."],["Pale, cool extremities with slow capillary refill",1,"Vasoconstriction."],["Decreased bowel sounds",1,"Slowed GI motility."],["Elevated blood glucose",1,"Glycogen release from the liver."],["Decreased urine output with high specific gravity",1,"Fluid conservation."],["Bradycardia",0,"Compensation raises heart rate."],["Warm, flushed extremities",0,"Compensation vasoconstricts the skin."]],
st:"Compensation = sympathetic: fast heart, cool skin, slow gut, high glucose, low urine.",src:"Ch 21 S124–125"},

{id:'qb21-54',tp:'b45',fmt:'mc',fx:'Burn over 30% TBSA plus mechanical ventilation raises stress (Curling) ulcer risk',
stem:`<p>Mr. Jansen, 64, has a 52% TBSA burn and lost consciousness in the fire. He is intubated.</p><p>Which condition is he at increased risk for because his burn is over 30% TBSA and he is ventilated?</p>`,
o:[["Gastric ulcers",1,"Decreased GI blood flow and mucus with increased acid → ulcers, especially with ventilation, multiorgan problems and burns over 30%."],
["Hypoglycemia",0,"Stress raises glucose."],
["Bradycardia",0,"Heart rate increases."],
["Hypernatremia in the remobilization phase",0,"Hyponatremia develops then."]],
st:"Large burn + ventilator = stress-ulcer risk.",src:"Ch 21 S121"},

/* ---------- #46 Melanoma ---------- */
{id:'qb21-55',tp:'b46',fmt:'hl',fx:'Melanoma signs: irregular shape/border, multiple colors, change in size, itching or bleeding',
stem:`<p>A nurse is doing a skin check on Mr. Lowell, 57, who worked outdoors for 30 years.</p><p><b>Click to highlight the findings that suggest melanoma.</b></p>`,
p:["Upper back: a mole that is",["irregular in shape",1,"Irregularly shaped pigmented lesions are suspicious (A and B)."],", with",["red, white and blue areas",1,"Variegated colors are a hallmark."],". Client says it has",["grown noticeably in the past month",1,"Sudden change in size."],"and",["sometimes itches and bleeds",1,"Itching or bleeding is suspicious."],". Forearm:",["rough, scaly patch",0,"More consistent with actinic keratosis."],". Cheek:",["round, uniformly tan freckle unchanged for years",0,"Uniform and stable."],"."],
st:"Melanoma: irregular, multicolored, changing, itching or bleeding.",src:"Ch 21 S162–163, S168"},

{id:'qb21-56',tp:'b46',fmt:'mc',fx:'In dark skin, melanoma often appears on palms, soles, under nails and mucous membranes',
stem:`<p>A nurse is teaching skin self-examination to Ms. Adeyemi, 50, who has dark skin.</p><p>Where should the nurse emphasize checking for melanoma?</p>`,
o:[["Soles of the feet and palms of the hands",1,"In dark-skinned people, melanoma commonly appears on the soles and palms."],
["Only sun-exposed areas such as the face",0,"Melanoma can occur anywhere."],
["Scalp only",0,"Too limited."],
["Areas with tattoos",0,"Not a listed site."]],
st:"Know the skin-tone-specific sites.",src:"Ch 21 S163, S165"},

{id:'qb21-57',tp:'b46',fmt:'sata',fx:'Skin cancer prevention: avoid midday sun and tanning beds, cover up, monthly self-exam, report changing moles',
stem:`<p>A nurse is teaching skin cancer prevention at a farmers' market.</p><p>Which instructions should the nurse include? <b>Select all that apply.</b></p>`,
o:[["Avoid sun exposure during midday",1,"Listed."],["Avoid all tanning beds",1,"Listed."],["Wear a hat, opaque clothing and sunglasses",1,"Listed."],["Examine your skin monthly and keep a body map",1,"Listed."],["Report a mole that darkens, grows or bleeds",1,"Listed."],["Sunscreen is only needed at the beach",0,"Sunscreen appropriate to skin type is used with any sun exposure."],["A base tan from a tanning bed protects against burns",0,"Tanning beds are avoided."]],
st:"Prevention: avoid, cover, screen, report.",src:"Ch 21 S166–167"}
);
