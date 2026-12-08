/* Sim Lab module data — Ch 21 Skin, Hair, Nails & Burns (b28–b46). Engine: mod_sim.js (SIM[] auto-pushes checks to XQ).
   Every step/check targets the topic's blueprint focus; fx = tested fact. Burn math uses numbers not used in any other pool. */
{
const S21=[
/* ---------- #28 Pressure injury staging: S&S ---------- */
{id:'sim-b28',tp:'b28',title:'Pressure injury staging rounds',region:'skin',
intro:'You are rounding with the wound nurse on a long-term care unit. Stage what you see (Ch 21 S20–24, 27).',
steps:[
{kind:'sort',prompt:'Stage each wound.',buckets:['Stage 1','Stage 2','Stage 3','Stage 4','Unstageable','Deep-tissue injury'],items:[
['Intact skin, red area over the sacrum that stays red when pressed',0,'Non-blanchable erythema of intact skin (S20).'],
['Shallow open area, pink moist bed, no slough, dermis exposed',1,'Partial thickness with exposed dermis (S21).'],
['Crater with yellow fat visible, rolled edges, no bone',2,'Adipose visible = Stage 3 (S22).'],
['Tendon visible at the base of a heel wound',3,'Exposed tendon/fascia/muscle/bone = Stage 4 (S23).'],
['Base completely covered by black eschar',4,'Base obscured = unstageable (S24).'],
['Intact heel skin, persistent maroon discoloration',5,'Deep red/maroon/purple = suspected DTI (S24).']]},
{kind:'pick',prompt:'Mr. Oyelowo-Banks, 82, has dark skin. Which finding is a Stage 1 cue for him?',scene:'<p>Sacral skin is intact. The nurse compares it with the surrounding skin.</p>',options:[
['An intact area whose color differs from the surrounding skin',1,'Dark skin: Stage 1 shows as color different from surrounding tissue (S20).'],
['An intact area that is bright red and blanches',0,'Blanching redness is not a pressure injury.'],
['A shiny, shallow open area without slough',0,'Shiny partial-thickness loss in dark skin = Stage 2 (S21).'],
['An intact purple area with a blood-filled blister',0,'Purple/maroon = suspected DTI (S20, 24).']]},
{kind:'sort',prompt:'Wound bed vocabulary: match each finding.',buckets:['Granulation','Eschar','Undermining','Cellulitis'],items:[
['Beefy red, moist, slightly spongy tissue',0,'Healthy granulation (S27).'],
['Dry, leathery black-brown tissue',1,'Eschar = necrotic collagen (S27).'],
['Skin at the margin separated from the tissue beneath',2,'Undermining (S27).'],
['Warm, red skin extending 3 cm beyond the wound edge',3,'Inflammation beyond the injury (S27).']]}],
check:[
{fmt:'mc',stem:`<p>The nurse assesses a pressure injury on the right greater trochanter of Mr. Fenwick-Lowe, 77. The wound is full thickness with tunneling at 2 o'clock, and the probe touches a hard, smooth surface at the base.</p><p>How should the nurse document the stage?</p>`,
o:[["Stage 3, because tunneling is present",0,"Your response is incorrect: tunneling and undermining occur in both Stage 3 and Stage 4 (S22–23); depth decides."],
["Stage 4, because bone is palpable at the base",1,"Your response is correct: exposed or palpable bone makes Mr. Fenwick-Lowe's wound Stage 4 (S23)."],
["Unstageable, because the full depth cannot be seen",0,"Your response is incorrect: unstageable means the base is obscured by slough or eschar (S24); his base was reached."],
["Deep-tissue injury, because the damage is below the skin",0,"Your response is incorrect: DTI is intact or blistered skin with maroon or purple color (S24)."]],
st:"Palpable bone/tendon/fascia = Stage 4; tunneling alone doesn't decide.",src:"Ch 21 S22–24",fx:'palpable bone = Stage 4 despite tunneling'},
{fmt:'mx',stem:`<p>A nurse is teaching assistive personnel which skin findings to report for possible pressure injury.</p><p>For each finding, specify whether it fits a Stage 1 or a Stage 2 pressure injury.</p>`,
cols:['Stage 1','Stage 2'],rowHead:'Finding',rows:[
["Intact red area over the coccyx that stays red after pressure is relieved",0,"Non-blanchable erythema of intact skin (S20)."],
["Shallow crater with a pink, moist base and no slough",1,"Partial-thickness loss with exposed dermis (S21, 181)."],
["Intact clear blister over the heel from pressure",1,"Stage 2 may look like a blister (S181)."],
["Area on the hip that looks like a scrape where the skin is open",1,"Abrasion-like partial-thickness loss (S181)."],
["Intact patch on dark skin that is darker than the surrounding skin",0,"Stage 1 in dark skin = color different from surrounding tissue (S20)."]],
st:"Intact = Stage 1; open or blistered partial thickness = Stage 2.",src:"Ch 21 S20–21, 181",fx:'Stage 1 vs Stage 2 by skin integrity'}]},

/* ---------- #29 Preventing skin breakdown ---------- */
{id:'sim-b29',tp:'b29',title:'Skin breakdown prevention bundle',region:'skin',
intro:'Mrs. Castellanos-Reid, 86, was admitted today after a hip fracture. Braden 10. Build her prevention plan (Ch 21 S9–12).',
steps:[
{kind:'pick',prompt:'What does her Braden score of 10 mean?',scene:'<p>Assessed 6 hours after admission.</p>',options:[
['Extremely high risk',1,'11 or less = extremely high risk; lower score = higher risk (S12).'],
['Low risk',0,'Lower Braden = higher risk (S12).'],
['Moderate risk; reassess in a week',0,'≤11 is extremely high risk.'],
['The score is invalid after surgery',0,'Not stated.']]},
{kind:'sort',prompt:'Sort each action.',buckets:['Prevents breakdown','Causes harm — correct it'],items:[
['30° side-lying tilt',0,'Not 90° (S10).'],
['Float heels off the bed',0,'S10.'],
['HOB no higher than 30°',0,'Reduces shear (S10).'],
['Pat skin dry after cleaning with warm water and mild soap',0,'S11.'],
['Massage reddened sacral skin to restore circulation',1,'Do NOT massage reddened areas (S11).'],
['Donut cushion under the sacrum',1,'Donuts damage capillary beds (S10).'],
['Drag her up in bed by the sheet',1,'Friction tears fragile epithelium (S4).']]},
{kind:'sort',prompt:'Nutrition and hydration orders.',buckets:['Fits the bundle','Does not'],items:[
['RDN consult',0,'S9.'],['Fluids 2,000–3,000 mL/day unless contraindicated',0,'S9.'],['Protein and calorie support',0,'S9.'],['Monitor serum sodium and osmolality',0,'S9.'],['Limit fluids to 1,000 mL/day to reduce incontinence',1,'Dehydration harms skin; moisture is managed with care, not fluid restriction.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Haugland, 79, sits in a wheelchair most of the day after a stroke. He can bear weight with help.</p><p>Which instruction should the nurse give assistive personnel to prevent a pressure injury?</p>`,
o:[["Help him stand and march in place 5 steps every hour",1,"Your response is correct: chair-bound clients stand and march in place 5 steps per hour (S10), relieving pressure on Mr. Haugland's ischial areas."],
["Return him to bed only when his skin looks red",0,"Your response is incorrect: waiting for redness means injury has begun."],
["Place a foam donut ring on the wheelchair seat",0,"Your response is incorrect: donut devices damage capillary beds (S10); a tilt-in-space chair with an air-cell cushion is recommended."],
["Rub lotion briskly over his sacrum after he transfers",0,"Your response is incorrect: reddened areas are not massaged (S11)."]],
st:"Chair clients: shift weight hourly (5 steps/hr).",src:"Ch 21 S10–11",fx:'chair client: stand and march 5 steps/hour'},
{fmt:'mc',stem:`<p>A nurse is caring for Ms. Delacroix-Hunt, 74, who has urinary incontinence and a Braden score of 12.</p><p>Which skin-care action is appropriate?</p>`,
o:[["Wash with deodorant soap and rub dry with a towel",0,"Your response is incorrect: use warm water and mild soap, don't scrub, pat dry (S11)."],
["Apply a dimethicone or zinc oxide barrier after cleaning",1,"Your response is correct: moisturizers/barriers such as dimethicone or zinc oxide protect Ms. Delacroix-Hunt's skin from moisture (S11)."],
["Leave a plastic-backed pad under her to keep linens dry",0,"Your response is incorrect: no skin on plastic (S11)."],
["Check her brief for wetness every 4 hours",0,"Your response is incorrect: inspect under incontinence products at least every 2 hours (S11)."]],
st:"Moisture: clean promptly, pat dry, barrier, check q2h.",src:"Ch 21 S11",fx:'moisture barrier for incontinence (dimethicone/zinc)'}]},

/* ---------- #30 Non-healing wound: plan of care ---------- */
{id:'sim-b30',tp:'b30',title:'Why won\'t it heal? Build the plan',region:'skin',
intro:'Mr. Ravensworth, 68, has a sacral wound unchanged for 8 weeks. Find the barriers and pick the treatment (Ch 21 S29–43, 101–103).',
steps:[
{kind:'sort',prompt:'Sort each cause of impaired healing.',buckets:['Impaired blood supply','Local proliferation problem','Systemic factor'],items:[
['Arteriosclerosis',0,'S101.'],['Venous insufficiency',0,'S101.'],['Necrotic tissue in the bed',1,'S102.'],['Maceration from incontinence',1,'S102.'],['High-dose corticosteroids',2,'S103.'],['Uremia',2,'S103.']]},
{kind:'pick',prompt:'Which labs best evaluate his capacity to heal?',scene:'<p>He eats about 40% of meals.</p>',options:[
['Prealbumin, albumin, total protein',1,'S29.'],['Routine wound culture',0,'Not routine; open wounds are colonized (S29).'],['Amylase and lipase',0,'Pancreatic labs.'],['PT/INR',0,'Not the healing-capacity labs.']]},
{kind:'sort',prompt:'Match each client to the adjuvant or debridement choice.',buckets:['Avoid electrical stimulation','NPWT (wound vac)','HBOT','Enzymatic debridement'],items:[
['Client with a pacemaker',0,'E-stim is avoided with a pacemaker (S38).'],
['Deep wound needing more granulation and less edema',1,'NPWT ↑blood flow, ↓edema, ↑granulation (S40).'],
['Diabetic ulcer with necrotizing infection',2,'HBOT (S41).'],
['Frail client with HF, eschar, too ill for surgery',3,'Professor\'s ARS (S189–190).']]}],
check:[
{fmt:'mc',stem:`<p>Ms. Kirchner, 71, has a non-healing pressure injury. The wound nurse plans to start negative-pressure wound therapy.</p><p>Which statement by the nurse about the dressing is accurate?</p>`,
o:[["“The foam is cut to fit the wound and sealed under an adhesive film.”",1,"Your response is correct: NPWT foam is cut to fit and placed under adhesive; suction then shrinks the foam (S40)."],
["“The foam is packed tightly so it overlaps onto your healthy skin.”",0,"Your response is incorrect: foam is cut to fit the wound, not the surrounding skin (S40)."],
["“The suction stays off at night so the wound can rest.”",0,"Your response is incorrect: suction is continuous or intermittent as prescribed (S40)."],
["“The foam should stay the same size when the suction starts.”",0,"Your response is incorrect: the foam shrinks up to 80% under suction (S40)."]],
st:"NPWT: cut to fit, seal, foam collapses.",src:"Ch 21 S40",fx:'NPWT foam fit and collapse'},
{fmt:'mc',stem:`<p>A wound team is choosing debridement for Mr. Ojukwu, 64, whose wound bed is now mostly red granulation with a thin strip of slough. He reports uncontrolled pain at dressing changes.</p><p>Which method should the nurse expect the team to avoid?</p>`,
o:[["Autolytic debridement under a moisture-retentive dressing",0,"Your response is incorrect: autolytic uses the body's own fluids and is gentle (S34, 39)."],
["Mechanical debridement with wet-to-dry gauze",1,"Your response is correct: mechanical debridement is avoided when there is more granulation than devitalized tissue and with uncontrolled pain (S35); both apply to Mr. Ojukwu."],
["Wet-to-damp dressings to protect granulation",0,"Your response is incorrect: wet-to-damp causes less trauma than wet-to-dry (S39)."],
["Hydrosurgical debridement for precision",0,"Your response is incorrect: no avoid criteria are listed for hydrosurgical (S35)."]],
st:"Wet-to-dry pulls off healthy granulation and hurts.",src:"Ch 21 S34–35, 39",fx:'avoid mechanical debridement with mostly granulation + pain'}]},

/* ---------- #31 Slow healing: signs of improvement & treatment ---------- */
{id:'sim-b31',tp:'b31',title:'Is it healing? Weekly wound check',region:'skin',
intro:'Ms. Albescu, 59, has a leg wound healing by second intention. Compare this week with last week (Ch 21 S27–28, 44, 46–51).',
steps:[
{kind:'sort',prompt:'Improving or report?',buckets:['Sign of improvement','Report to provider'],items:[
['Granulation changing from pale pink to beefy red',0,'S27, 51.'],['New pink epithelium creeping in from the edges',0,'Epithelialization (S51).'],['Length decreased from 4.2 to 3.1 cm',0,'Reduced size (S51).'],['Sudden increase in depth',1,'S44.'],['Exudate changed from amber to green with a fruity odor',1,'Change in color/odor (S44); Pseudomonas (S28).'],['Granulation turned dusky and friable',1,'Change in color/texture of granulation (S44).']]},
{kind:'order',prompt:'Order the weekly measurement routine.',items:[
['Remove the dressing and cleanse per order','Visualize the bed first.'],['Measure length and width (paper tape or tracing)','S46–50.'],['Measure depth with a cotton-tipped applicator','S47–50.'],['Compare with the first measurement and document','S47–50.']]},
{kind:'sort',prompt:'Match each exudate to its meaning.',buckets:['Normal early','Staphylococcus','Pseudomonas','Proteus'],items:[
['Blood-tinged amber, first 48 hr',0,'Serosanguineous (S28).'],['Creamy yellow pus',1,'S28.'],['Greenish-blue, fruity odor',2,'S28.'],['Beige, fishy odor',3,'S28.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Lindahl-Moss, 66, has a sacral wound healing by second intention. Last week it measured 5.0 × 3.8 × 1.2 cm.</p><p>Which finding this week indicates improvement?</p>`,
o:[["5.0 × 3.8 × 1.6 cm with moist red granulation",0,"Your response is incorrect: depth increased from 1.2 to 1.6 cm, a deterioration to report (S44)."],
["4.1 × 3.0 × 0.8 cm with new epithelium at the margins",1,"Your response is correct: every dimension decreased and epithelialization is occurring (S51)."],
["5.0 × 3.8 × 1.2 cm with less odor than last week",0,"Your response is incorrect: unchanged size is not improvement, even with less odor."],
["4.6 × 3.5 × 1.2 cm with new beige, fishy-smelling drainage",0,"Your response is incorrect: a new fishy exudate suggests Proteus (S28) and is reported (S44)."]],
st:"Smaller in every dimension + epithelium = healing.",src:"Ch 21 S28, 44, 51",fx:'measurement trend + epithelialization = improvement'},
{fmt:'mc',stem:`<p>A nurse is caring for Ms. Teague, 52, on post-operative day 2 after an abdominal incision closed by primary intention.</p><p>Which finding should the nurse report?</p>`,
o:[["Edges approximated with a thin pink line",0,"Your response is incorrect: approximation is expected with primary intention (S95)."],
["Redness extending 2.5 cm on each side of the incision",1,"Your response is correct: erythema more than 1 cm on each side is a monitored sign of infection (S46–47), so Ms. Teague's 2.5 cm needs reporting."],
["Mild tenderness when she coughs",0,"Your response is incorrect: expected incisional discomfort."],
["Scant serosanguineous drainage on the dressing",0,"Your response is incorrect: normal for the first 48 hours (S28)."]],
st:"Incision check: erythema > 1 cm each side = report.",src:"Ch 21 S28, 46–47",fx:'incision erythema >1 cm each side'}]},

/* ---------- #32 Inhalation injury: symptoms ---------- */
{id:'sim-b32',tp:'b32',title:'Inhalation injury: listen and look',region:'lungs',
intro:'Mr. Okafor-Price, 41, escaped a basement fire 30 minutes ago. His only visible burn is on one hand. Screen his airway (Ch 21 S120, 132, 140, 145).',
steps:[
{kind:'sort',prompt:'Which findings suggest inhalation injury?',buckets:['Suggests inhalation injury','Does not'],items:[
['Soot in the nares and mouth',0,'S132.'],['Hoarse voice',0,'S145.'],['Drooling and difficulty swallowing',0,'S145.'],['Stridor',0,'S145.'],['Singed nasal hairs',0,'<b class=std>Std</b>.'],['Pain in the burned hand',1,'Expected with the burn, not an airway cue.'],['Burn on the dorsum of the hand',1,'Not an airway cue.']]},
{kind:'vitals',prompt:'45 minutes later: wheezes heard earlier are now gone. He is agitated. Action?',mon:{who:'Mr. Okafor-Price, 41',dx:'Suspected inhalation injury',hr:128,bp:'142/88',spo2:89,rr:32,t:'37.0 °C (98.6 °F)',alarm:['spo2','rr','hr']},options:[
['Call for immediate intubation: disappearing wheezes mean obstruction',1,'Air can\'t pass → wheezing disappears = obstruction → immediate intubation (S145).'],
['Document improvement in his breath sounds',0,'Silent chest here is not improvement.'],
['Give a nebulized bronchodilator and recheck',0,'Obstruction from edema needs an airway.'],
['Lay him flat to rest',0,'Upright positioning (S145).']]},
{kind:'pick',prompt:'Where does airway edema most often form?',scene:'<p>His wife asks why his breathing is getting worse even though the fire is out.</p>',options:[
['Trachea and mainstem bronchi',1,'S145.'],['Alveoli only',0,'Lung tissue injury is a separate process (S120).'],['The nasal sinuses',0,'Not stated.'],['The diaphragm',0,'Not airway.']]}],
check:[
{fmt:'mc',stem:`<p>Ms. Brightman, 29, was in a kitchen fire in a closed apartment. She has a small burn on her forearm. Her voice was normal on arrival 1 hour ago.</p><p>Which new finding indicates possible inhalation injury?</p>`,
o:[["Pain rated 7/10 at the forearm burn",0,"Your response is incorrect: pain is expected with her partial-thickness burn and is not an airway cue."],
["Her voice is now hoarse and she coughs often",1,"Your response is correct: new hoarseness and cough are listed cues of inhalation injury (S132, 145) in Ms. Brightman's indoor fire."],
["HR 104/min while she is anxious",0,"Your response is incorrect: tachycardia with anxiety and pain is nonspecific."],
["Redness around the forearm dressing edges",0,"Your response is incorrect: a skin finding, not a respiratory cue."]],
st:"Indoor fire + new voice change = airway.",src:"Ch 21 S120, 132, 145",fx:'new hoarseness/cough after indoor fire'},
{fmt:'mc',stem:`<p>Mr. Halvorsen-Ruiz, 44, has full-thickness circumferential burns of the chest after a gasoline flash fire. SpO₂ is falling and his breaths are shallow. His airway is clear.</p><p>Which cause of respiratory failure does the nurse suspect?</p>`,
o:[["Upper airway edema from smoke",0,"Your response is incorrect: his airway is clear; edema would cause stridor or hoarseness (S145)."],
["Chest burns restricting chest wall movement",1,"Your response is correct: chest burns that restrict movement are a listed cause of respiratory failure (S120); circumferential eschar limits Mr. Halvorsen-Ruiz's expansion."],
["Carbon monoxide binding to hemoglobin",0,"Your response is incorrect: CO impairs O₂ delivery but SpO₂ reads falsely normal <b class=std>Std</b>; it does not cause shallow breaths."],
["Pulmonary capillary leak from fluid overload",0,"Your response is incorrect: possible later in resuscitation (S120), but restricted movement fits a circumferential chest burn."]],
st:"Circumferential chest burn → can't expand → escharotomy concern.",src:"Ch 21 S120",fx:'chest burn restricting movement causes respiratory failure'}]},

/* ---------- #33 Burn priorities ---------- */
{id:'sim-b33',tp:'b33',title:'Burn priorities by phase',region:'skin',
intro:'Three clients, three phases. Set the priorities (Ch 21 S143–144, 149–151, 191–192).',
steps:[
{kind:'order',prompt:'Order the emergent-phase priorities.',items:[
['Secure the airway','S144.'],['Support circulation and perfusion','S144.'],['Maintain body temperature','S144.'],['Keep the client comfortable with analgesics','S144.'],['Provide emotional support','S144.']]},
{kind:'sort',prompt:'Which phase is each client in?',buckets:['Emergent','Acute','Rehabilitative'],items:[
['Hour 6: fluids running, capillary leak ongoing',0,'Injury → fluid shift resolution (S143).'],['Hour 60: diuresis has begun; wounds being debrided',1,'Acute begins 36–48 hr after injury (S150).'],['Month 4: wounds closed; fitting for pressure garments',2,'Wound closure → highest function (S151).'],['Day 10: grafting planned, nutrition focus',1,'Acute until wound closure (S150).']]},
{kind:'sort',prompt:'The professor\'s SATA: which are priorities?',buckets:['Priority','Important, not a priority'],items:[
['ABCs',0,'S191–192.'],['Fluid resuscitation',0,'S191–192.'],['Prevent infection',0,'S191–192.'],['Increase calories',0,'S191–192.'],['Early mobilization',1,'Not a priority on the SATA (S192).'],['Promote self-ADLs',1,'Not a priority (S192).']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Thackeray, 57, is 3 weeks into the acute phase after a 30% TBSA burn. His wounds are almost closed. He asks when he will start “getting his life back.”</p><p>Which focus begins in the next phase?</p>`,
o:[["Fluid resuscitation and perfusion",0,"Your response is incorrect: emergent-phase focus (S144)."],
["Daily wound care and nutrition",0,"Your response is incorrect: acute-phase focus (S150)."],
["Preventing contractures and resuming work and family roles",1,"Your response is correct: the rehabilitative phase runs from wound closure to highest function and includes contracture prevention and role resumption (S151)."],
["Securing the airway and maintaining body temperature",0,"Your response is incorrect: emergent-phase priorities (S144)."]],
st:"Wound closed → rehabilitative.",src:"Ch 21 S144, 150–151",fx:'rehabilitative phase focus after wound closure'},
{fmt:'mc',stem:`<p>A nurse is caring for Ms. Quintana-Lee, 33, at hour 30 after a 40% TBSA burn.</p><p>Which finding indicates she is transitioning from the emergent to the acute phase?</p>`,
o:[["Edema is increasing and urine output is 30 mL/hr",0,"Your response is incorrect: ongoing leak with low output is still emergent."],
["Her capillary leak has resolved and diuresis is beginning",1,"Your response is correct: the acute phase begins about 36–48 hours after injury, when fluid shift resolves (S143, 150)."],
["Her wounds have closed and she is walking the hallway",0,"Your response is incorrect: wound closure starts the rehabilitative phase (S151)."],
["She requires increasing IV fluid to maintain urine output",0,"Your response is incorrect: rising fluid need suggests sepsis (S146), not phase transition."]],
st:"Emergent ends when the fluid shift resolves.",src:"Ch 21 S143, 150",fx:'emergent→acute transition cue'}]},

/* ---------- #34 Risk factors for burns ---------- */
{id:'sim-b34',tp:'b34',title:'Home safety visit: burn risk hunt',region:'skin',
intro:'You are a home health nurse visiting Mr. Abernathy-Shaw, 74, who lives alone, smokes and takes a sleep aid. Find the burn risks (Ch 21 S141–142, 152–153).',
steps:[
{kind:'sort',prompt:'Which findings are burn risk factors?',buckets:['Burn risk','Not a burn risk'],items:[
['Smokes in bed after taking his sleep aid',0,'Never smoke in bed or when taking sleep-inducing drugs (S142).'],['Water heater set at 140°F (60°C)',0,'Keep below 120°F (49°C) (S142).'],['Smoke detector battery removed',0,'No working detector ↑injuries and deaths (S153).'],['Space heater beside the recliner',0,'Use with extreme caution (S142).'],['Lighter fluid used to restart the grill',0,'Never add accelerants to a flame (S142).'],['Non-slip mat in the shower',1,'Fall prevention, not burns.'],['Grab bars by the toilet',1,'Fall prevention.']]},
{kind:'pick',prompt:'Which finding does the nurse address first?',scene:'<p>All of the above are present.</p>',options:[
['Smoking in bed while sedated',1,'Highest immediate fire risk (S142).'],['Space heater location',0,'Important, but smoking while sedated is the most immediate.'],['Water heater temperature',0,'Scald risk, but less immediate.'],['Smoke detector checked every 6 months',0,'Fix the battery, but the ignition source comes first.']]},
{kind:'sort',prompt:'Occupational and behavioral risks: match the type.',buckets:['Chemical','Electrical','Contact','Radiation'],items:[
['Pool-chemical technician',0,'S128.'],['Lineworker repairing power lines',1,'S130.'],['Roofer handling hot tar',2,'S129.'],['Radiation therapy technologist',3,'S133.']]}],
check:[
{fmt:'mc',stem:`<p>Four adults complete a home-safety survey at a community event.</p><p>Whose answer signals the highest likelihood of a flame burn?</p>`,
o:[["Ms. Okonkwo-Hale, 35, who keeps matches in a locked cabinet",0,"Your response is incorrect: storing matches away from children reduces risk (S142)."],
["Mr. Delgado-Price, 28, whose urine drug screen is positive for illicit drugs",1,"Your response is correct: a positive illicit drug screen is linked to more flame burns and larger burn size (S153)."],
["Mr. Hu, 50, who tests his smoke detectors every 6 months",0,"Your response is incorrect: checking detectors every 6 months is protective (S142)."],
["Ms. Varga-Stone, 62, whose water heater is set at 118°F (47.8°C)",0,"Your response is incorrect: below 120°F (49°C) is the safe setting (S142)."]],
st:"Unsafe behaviors = risk; protective habits are distractors.",src:"Ch 21 S142, 153",fx:'illicit drug use → more and larger flame burns'},
{fmt:'mc',stem:`<p>A nurse is counseling clients about seasonal burn risk.</p><p>Which statement about fireworks is accurate?</p>`,
o:[["Burns are the most common fireworks injury seen in emergency departments",1,"Your response is correct: burns account for 37% of fireworks ED visits (S153)."],
["Eye injuries are more common from fireworks than burns",0,"Your response is incorrect: burns are the most common fireworks injury (S153)."],
["Fireworks injuries occur mainly in adults over 65",0,"Your response is incorrect: not stated; unsafe behavior, not age, is the risk theme."],
["Sparklers are safe for children because they burn at low heat",0,"Your response is incorrect: not supported; children with fire sources are a listed risk (S142)."]],
st:"Fireworks → burns are #1.",src:"Ch 21 S142, 153",fx:'fireworks: burns most common injury'}]},

/* ---------- #35 Skin inflammation: recognizing conditions ---------- */
{id:'sim-b35',tp:'b35',title:'Dermatology clinic: name that rash',region:'skin',
intro:'Four clients, four itchy rashes. Use look and distribution to identify each (Ch 21 S52–62).',
steps:[
{kind:'sort',prompt:'Identify each condition.',buckets:['Contact dermatitis','Atopic dermatitis','Drug eruption','Urticaria'],items:[
['Rash with a sharp, rectangular border under a new watch band',0,'Geometric margins where the allergen touched (S59).'],['Lichenified, scaly patches in both antecubital fossae; Dennie-Morgan lines',1,'S60.'],['Bright red confluent macules that started on the trunk 5 days after a new antibiotic',2,'S61.'],['White-red raised wheals that appeared after a bee sting and move around',3,'Edematous papules/plaques from histamine release (S56).']]},
{kind:'sort',prompt:'Match the allergen site to the contact source.',buckets:['Hair products','Shoes/rubber','Mouthwash/toothpaste','Airborne (paint, ragweed)'],items:[
['Scalp',0,'S59.'],['Dorsum of the feet',1,'S59.'],['Perioral',2,'S59.'],['Generalized',3,'S59.']]},
{kind:'pick',prompt:'Which finding is the hallmark of chronic adult atopic dermatitis?',scene:'<p>Mr. Nkemelu, 30, has had itchy skin since childhood.</p>',options:[
['Lichenification with scaling and excoriation',1,'Adult hallmark (S60).'],['Linear streaks of vesicles',0,'Poison ivy (S59).'],['Silvery plaques on elbows',0,'Psoriasis <b class=std>Std</b>.'],['Grouped vesicles on a red base',0,'Herpes simplex (S81).']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Ferreira, 46, has a bright red, confluent macular rash that began on his chest and back and is now spreading to his thighs. He started allopurinol 8 days ago. He is afebrile.</p><p>Which condition should the nurse suspect?</p>`,
o:[["Atopic dermatitis",0,"Your response is incorrect: atopic dermatitis shows lichenification in flexures (S60), not new truncal macules."],
["Contact dermatitis",0,"Your response is incorrect: contact dermatitis has geometric borders where an allergen touched (S59)."],
["Drug eruption",1,"Your response is correct: bright red confluent macules starting on the trunk and moving distally after a new drug fit a drug eruption; fever is rare (S61)."],
["Urticaria",0,"Your response is incorrect: hives are raised edematous wheals (S56), not flat confluent macules."]],
st:"Trunk first, then distal, after a new drug = drug eruption.",src:"Ch 21 S56, 59–61",fx:'drug eruption pattern: trunk → distal'},
{fmt:'mc',stem:`<p>A nurse examines Ms. Adebayo-Ross, 23, who has a rash only around her mouth. It began after she switched to a new whitening toothpaste.</p><p>Which description should the nurse expect?</p>`,
o:[["A localized eruption with well-defined margins in the perioral area",1,"Your response is correct: contact dermatitis is localized with well-defined margins; mouthwash or toothpaste causes a perioral pattern (S59)."],
["Lichenified plaques with Dennie-Morgan lines under both eyes",0,"Your response is incorrect: atopic dermatitis features (S60)."],
["Grouped vesicles on a red base that recur at the lip border",0,"Your response is incorrect: herpes simplex type 1 (S81)."],
["Bright red macules spreading from the trunk to the legs",0,"Your response is incorrect: drug eruption (S61)."]],
st:"Contact dermatitis maps the contact site.",src:"Ch 21 S59–61, 81",fx:'toothpaste contact dermatitis → perioral, sharp borders'}]},

/* ---------- #36 Chronic wound: plan of care ---------- */
{id:'sim-b36',tp:'b36',title:'Chronic wound: care plan to discharge',region:'skin',
intro:'Mr. Castellano-Wright, 73, has a chronic venous leg wound and will go home in 2 days (Ch 21 S25–26, 30–33, 44, 51).',
steps:[
{kind:'sort',prompt:'Best practice or not?',buckets:['Best practice','Not best practice'],items:[
['Comprehensive ongoing assessment including pain',0,'S32.'],['Standardized measurement',0,'S32.'],['Nonpharmacologic pain relief first-line',0,'S32.'],['Cleanse skin around the wound gently with normal saline',0,'S32.'],['Select dressings with the certified wound care nurse',0,'S33.'],['Scrub the surrounding skin with povidone-iodine daily',1,'Gentle NS cleansing; antimicrobials only for infection (S32).'],['Choose the dressing the client likes best, regardless of assessment',1,'Based on assessment, goals and ability (S33).']]},
{kind:'pick',prompt:'The wound now has exposed bone that feels soft. Next step?',scene:'<p>Healing has stalled for 4 weeks.</p>',options:[
['Evaluate for osteomyelitis and report',1,'S33.'],['Apply a thicker foam dressing',0,'Does not address possible bone infection.'],['Increase dressing changes to twice daily',0,'Same.'],['Document as expected',0,'Soft bone is not expected.']]},
{kind:'sort',prompt:'Discharge plan: match each need.',buckets:['Social services/case worker','Home care nurse','Client/caregiver teach-back'],items:[
['Cannot afford dressing supplies',0,'S26.'],['Caregiver cannot safely do the dressing change',1,'S26.'],['Going home without home care',2,'Client or caregiver demonstrates the dressing change (S51).']]}],
check:[
{fmt:'mc',stem:`<p>A nurse is caring for Ms. Brannigan, 81, who has peripheral arterial disease and a chronic lower-leg wound. Before the dressing change she rates her pain 5/10.</p><p>Which action best follows the chronic-wound best-practice list?</p>`,
o:[["Give an IV opioid and start the dressing change immediately",0,"Your response is incorrect: nonpharmacologic pain management is first-line (S32)."],
["Distraction and gentle handling first, then medicate if needed",1,"Your response is correct: comprehensive assessment includes pain, and nonpharmacologic pain management is first-line (S32) for Ms. Brannigan."],
["Postpone the dressing change until her pain is rated 0/10",0,"Your response is incorrect: wound care continues with pain addressed."],
["Document pain only if she asks for medication",0,"Your response is incorrect: pain is part of ongoing assessment (S32)."]],
st:"Chronic wound pain: assess it, nonpharmacologic first.",src:"Ch 21 S32",fx:'nonpharmacologic pain relief first-line'},
{fmt:'mc',stem:`<p>The nurse reviews the chronic wound of Mr. Iwasaki, 69. The necrotic tissue has increased and exudate has doubled since yesterday.</p><p>Which action should the nurse take?</p>`,
o:[["Continue the current dressing and recheck next week",0,"Your response is incorrect: wounds with tissue loss are checked at least every 24 hours (S50), and changes are reported."],
["Report the necrotic tissue and exudate change to the provider",1,"Your response is correct: the nurse assesses necrotic tissue and exudate amount and reports to the provider (S32)."],
["Apply a heavier absorbent pad and document",0,"Your response is incorrect: absorbs drainage but leaves the change unreported."],
["Obtain a swab culture without a prescription",0,"Your response is incorrect: cultures aren't routine; a tissue biopsy is ordered if infection/biofilm is suspected (S29, 33)."]],
st:"Necrosis or exudate change → report.",src:"Ch 21 S29, 32–33, 50",fx:'report necrotic tissue/exudate changes'}]},

/* ---------- #37 Inhalation burns: CO, cyanide & smoke ---------- */
{id:'sim-b37',tp:'b37',title:'CO, cyanide and smoke: the hidden poisons',region:'lungs',
intro:'Two fire victims arrive together. One breathed CO; one breathed burning foam (Ch 21 S135–140, 145).',
steps:[
{kind:'sort',prompt:'Match each COHb level to its severity.',buckets:['Mild (11–20%)','Moderate (21–40%)','Severe (41–60%)','Fatal (61–80%)'],items:[
['Headache, ↓visual acuity, slight breathlessness',0,'S137.'],['Tinnitus, vertigo, confusion, ↓BP, ST depression',1,'S137.'],['Coma and convulsions',2,'S138.'],['Death',3,'S138.']]},
{kind:'vitals',prompt:'Ms. Barlow-Kent: COHb 26%. SpO₂ looks normal. Action?',mon:{who:'Ms. Barlow-Kent, 48',dx:'House fire, CO exposure',hr:118,bp:'98/60',spo2:99,rr:24,t:'36.9 °C (98.4 °F)',alarm:['hr']},options:[
['100% O₂ by non-rebreather; SpO₂ is falsely normal',1,'COHb reads as oxyhemoglobin on pulse oximetry <b class=std>Std</b>; give 100% O₂.'],['SpO₂ 99%: room air is fine',0,'Pulse ox is unreliable in CO poisoning.'],['2 L nasal cannula',0,'Too little O₂.'],['Observe only; level is mild',0,'26% = moderate (S137).']]},
{kind:'pick',prompt:'Mr. Sandoval-Reyes was in a fire with a burning wool rug and polyurethane couch. HR fell from 124 to 50, RR from 30 to 8. Suspect?',scene:'<p>COHb is only 9%.</p>',options:[
['Cyanide poisoning',1,'Wool/silk/polyurethane; tachycardia → bradycardia, tachypnea → bradypnea (S139).'],['Mild CO poisoning',0,'COHb 9% does not explain this.'],['Upper airway edema',0,'Would cause stridor, not bradycardia.'],['Hypovolemic shock',0,'Shock causes tachycardia.']]},
{kind:'pick',prompt:'Smoke inhalation is suspected and he is still alert. Airway plan?',scene:'<p>SpO₂ 95%.</p>',options:[
['Upright, O₂, prepare for early intubation',1,'Many are intubated when injury is first suspected; waiting for hypoxia may make it impossible (S145).'],['Wait for SpO₂ below 90% before intubating',0,'Waiting can make intubation impossible (S145).'],['Flat with legs raised',0,'Upright (S145).'],['Encourage oral fluids',0,'Not airway management.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Ostrowski-Lane, 55, was found in a smoke-filled hallway. His COHb is 46%. He is unresponsive.</p><p>Which additional finding should the nurse anticipate at this level?</p>`,
o:[["Mild headache with slightly reduced visual acuity",0,"Your response is incorrect: 11–20% = mild (S137)."],
["Tinnitus, vertigo and irritability",0,"Your response is incorrect: 21–40% = moderate (S137)."],
["Convulsions and cardiopulmonary instability",1,"Your response is correct: 41–60% is severe, with coma, convulsions and cardiopulmonary instability (S138); Mr. Ostrowski-Lane is at 46%."],
["No findings until the level exceeds 80%",0,"Your response is incorrect: findings begin in the mild range (S137)."]],
st:"41–60% = coma, seizures, instability.",src:"Ch 21 S137–138",fx:'COHb 41–60% findings'},
{fmt:'mc',stem:`<p>A nurse is explaining to a family why their father's skin looked “cherry red” after a house fire.</p><p>Which explanation is accurate?</p>`,
o:[["CO takes oxygen's place on hemoglobin, forming carboxyhemoglobin",1,"Your response is correct: COHb gives the cherry-red color and impairs O₂ unloading at the tissues (S135–136)."],
["Heat from the fire dilated every blood vessel in his skin",0,"Your response is incorrect: the color comes from COHb, not heat."],
["Cyanide in the smoke turned his blood bright red permanently",0,"Your response is incorrect: cyanide mimics CO symptoms (S139); cherry red is the CO description on the slide."],
["His blood oxygen level is high, so the bright color is reassuring",0,"Your response is incorrect: tissue oxygen delivery is impaired (S136)."]],
st:"Cherry red = COHb.",src:"Ch 21 S135–136",fx:'cherry-red color mechanism (COHb)'}]},

/* ---------- #38 Fluid resuscitation (Parkland) ---------- */
{id:'sim-b38',tp:'b38',title:'Parkland at the bedside',region:'iv',
intro:'Ms. Whitcombe weighs 72 kg and has a 45% TBSA partial- and full-thickness burn. She was burned at 1400 and arrives at 1600 with no fluid given (Ch 21 S118, 147).',
steps:[
{kind:'calc',prompt:'What is her 24-hour Parkland total (mL)?',ans:12960,tol:0,unit:'mL',steps:'<ol><li>4 mL × 72 kg × 45 = 12,960 mL over 24 hr (S147).</li></ol>'},
{kind:'calc',prompt:'Half is due in the first 8 hours after the burn, and she has 6 hours left. What rate (mL/hr) runs until 2200?',ans:1080,tol:0,unit:'mL/hr',steps:'<ol><li>First half = 12,960 ÷ 2 = 6,480 mL.</li><li>The 8 hr counts from the burn (1400) → ends 2200; 6 hr remain.</li><li>6,480 ÷ 6 = 1,080 mL/hr.</li></ol>'},
{kind:'calc',prompt:'What rate (mL/hr) runs for the next 16 hours?',ans:405,tol:0,unit:'mL/hr',steps:'<ol><li>Second half = 6,480 mL.</li><li>6,480 ÷ 16 = 405 mL/hr.</li></ol>'},
{kind:'sort',prompt:'Match each finding to when it is expected.',buckets:['Early (capillary leak)','48–72 hr (remobilization)'],items:[
['Hemoconcentration with ↑viscosity',0,'S118.'],['Edema forming in unburned tissue',0,'Third spacing (S118).'],['Diuresis with weight returning toward baseline',1,'S118.'],['Hyponatremia',1,'Develops in this phase (S118).']]}],
check:[
{fmt:'num',stem:`<p>The flight nurse hands off Mr. Vollmer-Tate (209 lb). His injury happened 15 minutes ago; 24% of his body surface has partial- and full-thickness involvement.</p><p>What hourly rate does the nurse program on the pump to deliver the first Parkland half on time?</p>`,
ans:570,tol:0,unit:'mL/hr',hint:'lb ÷ 2.2 = kg; 4 × kg × %TBSA; half in the first 8 hr.',steps:'<ol><li>209 ÷ 2.2 = 95 kg.</li><li>4 × 95 × 24 = 9,120 mL/24 hr.</li><li>Half = 4,560 mL in the first 8 hr after the burn.</li><li>He arrived within 15 min, so the full 8 hr remain: 4,560 ÷ 8 = 570 mL/hr.</li></ol>',
st:"Convert lb first; count hours from the burn.",src:"Ch 21 S147",fx:'Parkland first-8-hr rate from pounds'},
{fmt:'mc',stem:`<p>Ms. Dunmore, 39, is 56 hours after a 48% TBSA burn. Her urine output has risen to 140 mL/hr and her weight is falling toward baseline.</p><p>Which laboratory change should the nurse anticipate during this phase?</p>`,
o:[["Sodium 129 mEq/L (136 to 145 mEq/L)",1,"Your response is correct: hyponatremia develops during fluid remobilization at 48–72 hours (S118), the phase Ms. Dunmore is in."],
["Hematocrit 58% (female 37% to 47%)",0,"Your response is incorrect: hemoconcentration is an early capillary-leak finding (S118)."],
["Potassium 5.8 mEq/L (3.5 to 5.0 mEq/L)",0,"Your response is incorrect: high K⁺ from cell lysis is early <b class=std>Std</b>."],
["Specific gravity 1.035 (1.005 to 1.030)",0,"Your response is incorrect: concentrated urine fits the early low-output phase (S124–125), not diuresis."]],
st:"Diuresis phase → dilutional hyponatremia.",src:"Ch 21 S118",fx:'hyponatremia during remobilization'}]},

/* ---------- #39 Rule of nines (math) ---------- */
{id:'sim-b39',tp:'b39',title:'Rule of Nines: map the burn',region:'skin',
intro:'Mr. Delacroix-Bain was burned in a garage fire. Map his burns on the adult chart: head 9, chest 9, abdomen 9, upper back 9, lower back 9, each arm 9, each leg anterior 9 / posterior 9, perineum 1 (Ch 21 S107).',
steps:[
{kind:'sort',prompt:'Count or drop each area?',buckets:['Count in %TBSA','Do not count'],items:[
['Entire head — partial thickness',0,'Partial thickness counts (S107).'],['Entire left arm — full thickness',0,'Counts.'],['Anterior right leg — deep partial',0,'Counts.'],['Upper back — superficial partial with blisters',0,'Partial thickness counts.'],['Perineum — partial thickness',0,'Counts (1%).'],['Abdomen — red, dry, no blisters (superficial)',1,'Superficial (1st-degree) burns are not counted <b class=std>Std</b>.']]},
{kind:'calc',prompt:'Calculate his %TBSA.',ans:37,tol:0,unit:'%',steps:'<ol><li>Head 9 + left arm 9 + anterior right leg 9 + upper back 9 + perineum 1 = 37%.</li><li>Abdomen is superficial → excluded.</li></ol>'},
{kind:'calc',prompt:'He weighs 64 kg. What is his 24-hour Parkland total (mL)?',ans:9472,tol:0,unit:'mL',steps:'<ol><li>4 × 64 × 37 = 9,472 mL.</li></ol>'}],
check:[
{fmt:'num',stem:`<p>Ms. Prendergast's burn map: blistered injury covering her whole right arm, her whole left leg front and back, and her lower back; a dry, pink sunburn over her chest.</p><p>What percentage does the nurse record?</p>`,
ans:36,tol:0,unit:'%',hint:'Each leg = 18 (anterior 9 + posterior 9). Superficial burns are not counted.',steps:'<ol><li>Right arm 9.</li><li>Left leg front 9 + back 9 = 18.</li><li>Lower back 9.</li><li>Chest (superficial) = 0.</li><li>9 + 18 + 9 = 36%.</li></ol>',
st:"Whole leg = 18; drop superficial areas.",src:"Ch 21 S107",fx:'Rule of Nines with whole leg + superficial exclusion'},
{fmt:'mc',stem:`<p>A burn nurse estimates a small, scattered burn on Mr. Kaminski's forearm and hand.</p><p>Which method fits an irregular area too small for the Rule of Nines?</p>`,
o:[["The client's own palm equals about 1% of TBSA",1,"Your response is correct: the rule of palms estimates scattered or small areas (S107)."],
["Each fingertip counts as 1% of TBSA",0,"Your response is incorrect: not a listed method."],
["The whole forearm counts as 9%",0,"Your response is incorrect: an entire arm is 9%; a forearm patch is far less."],
["Only burns larger than 9% can be estimated",0,"Your response is incorrect: the rule of palms covers small areas."]],
st:"Palm ≈ 1%.",src:"Ch 21 S107",fx:'rule of palms'}]},

/* ---------- #40 Blistery rash: which type? ---------- */
{id:'sim-b40',tp:'b40',title:'Blistery rash: which one is it?',region:'skin',
intro:'Urgent care has four clients with blisters. Identify each and the key action (Ch 21 S59, 81, 83, 171–174).',
steps:[
{kind:'sort',prompt:'Identify each blistering rash.',buckets:['Herpes simplex','Herpes zoster','Contact (poison ivy)','SJS/TEN'],items:[
['Grouped vesicles on a red base at the same lip spot as last spring',0,'Recurs in the same area (S81).'],['Band of vesicles on the left chest only, burning pain for 3 days before',1,'Unilateral dermatome; pain precedes eruption (S83).'],['Linear streaks of vesicles on the forearm after yard work',2,'S59.'],['Spreading blisters with skin sloughing, mouth sores, “my eyes burn,” new carbamazepine',3,'S171–174.']]},
{kind:'pick',prompt:'The SJS/TEN client: first action?',scene:'<p>Detachment covers about 35% BSA.</p>',options:[
['Stop the suspected drug and prepare for burn-unit/ICU care',1,'Stop the drug; TEN (>30%) → ICU/burn unit (S172–174).'],['Apply calamine and send home',0,'Life-threatening.'],['Start acyclovir',0,'Antiviral for herpes (S83).'],['Give the next carbamazepine dose',0,'Continue = worsen.']]},
{kind:'sort',prompt:'Classify by % body surface detachment.',buckets:['SJS (<10%)','Overlap (10–30%)','TEN (>30%)'],items:[
['6%',0,'NCLEX standard.'],['18%',1,'NCLEX standard.'],['42%',2,'NCLEX standard.']]}],
check:[
{fmt:'mc',stem:`<p>Ms. Ferrante-Cole, 34, has a cluster of painful vesicles on a red base at the corner of her mouth. She says, “It shows up in this exact spot whenever I'm stressed or sunburned.”</p><p>Which condition should the nurse suspect?</p>`,
o:[["Herpes zoster",0,"Your response is incorrect: zoster follows a unilateral dermatome and does not keep recurring at one lip spot (S83)."],
["Herpes simplex type 1",1,"Your response is correct: grouped vesicles on an erythematous base that recur in the same area, reactivated by UV light and stress, fit herpes simplex; type 1 affects the face (S81)."],
["Contact dermatitis",0,"Your response is incorrect: contact dermatitis follows an allergen's contact pattern (S59)."],
["Drug eruption",0,"Your response is incorrect: drug eruptions start on the trunk (S61)."]],
st:"Same spot, recurrent, triggered by sun/stress = HSV.",src:"Ch 21 S59, 61, 81, 83",fx:'HSV recurs in the same location with triggers'},
{fmt:'mc',stem:`<p>Mr. Okoro, 72, has a painful band of vesicles along one side of his lower back that appeared 5 days ago.</p><p>Which statement about antiviral therapy is accurate?</p>`,
o:[["Antivirals are most helpful when started within 72 hours of the eruption",1,"Your response is correct: acyclovir, valacyclovir and famciclovir work best within 72 hours (S83); Mr. Okoro is past that window."],
["Antivirals must be started within 7 days to have any effect",0,"Your response is incorrect: the slide window is 72 hours (S83)."],
["Antivirals are not used for zoster, only for herpes simplex",0,"Your response is incorrect: they are the zoster treatment (S83)."],
["Antivirals cure the infection and prevent all future pain",0,"Your response is incorrect: postherpetic neuralgia is common in older adults (S83)."]],
st:"Zoster antivirals: within 72 hr.",src:"Ch 21 S83",fx:'zoster antiviral 72-hr window'}]},

/* ---------- #41 Psoriasis: signs & symptoms ---------- */
{id:'sim-b41',tp:'b41',title:'Psoriasis: spot the plaques',region:'skin',
intro:'Ms. Haldane, 36, has a rash that comes and goes. Recognize psoriasis signs and its triggers (Ch 21 S63–66).',
steps:[
{kind:'sort',prompt:'Which findings fit plaque psoriasis?',buckets:['Fits psoriasis','Fits another condition'],items:[
['Well-demarcated red, raised plaques with silvery-white scales',0,'<b class=std>Std</b>; scaled lesions over dermal inflammation (S63).'],['Lesions on the elbows, knees and scalp',0,'<b class=std>Std</b>.'],['Flares after a strep throat infection',0,'Infection is a trigger (S63).'],['Flares during a stressful job change',0,'Stress (S63).'],['Grouped vesicles on a red base',1,'HSV (S81).'],['Annular patches with central clearing',1,'Tinea (S88).']]},
{kind:'pick',prompt:'Which history item is most relevant?',scene:'<p>The nurse takes her history (S65).</p>',options:[
['Her father had the same scaly plaques',1,'Family history: genetic (S65).'],['She recently traveled abroad',0,'Not a listed factor.'],['She drinks two cups of coffee daily',0,'Not listed.'],['She had chickenpox as a child',0,'Zoster history, not psoriasis.']]},
{kind:'sort',prompt:'Match the type.',buckets:['Plaque','Nail','Erythrodermic'],items:[
['Most common type',0,'S66.'],['Pitting and changes of the nails',1,'S66 type list.'],['Widespread redness over most of the body',2,'S66 type list <b class=std>Std</b>.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Okafor-Dean, 41, has had psoriasis in remission for 2 years. He now has new plaques.</p><p>Which recent event is most likely a trigger?</p>`,
o:[["He changed to a fragrance-free shampoo",0,"Your response is incorrect: not a listed trigger."],
["He had a deep scrape on his knee 3 weeks ago",1,"Your response is correct: skin injury is a listed psoriasis trigger (S63); plaques can appear at the injured site."],
["He started walking 30 minutes a day",0,"Your response is incorrect: not a trigger."],
["He began eating more leafy greens",0,"Your response is incorrect: not a listed trigger."]],
st:"Triggers: environment, stress, skin injury, meds, infection.",src:"Ch 21 S63",fx:'skin injury as psoriasis trigger'},
{fmt:'mc',stem:`<p>A student asks what causes the thick plaques of psoriasis.</p><p>Which explanation is accurate?</p>`,
o:[["Immune cells drive rapid epidermal growth over inflamed dermis",1,"Your response is correct: T cells, dendritic cells and cytokines drive a hyperproliferative epidermis with underlying dermal inflammation (S63)."],
["A fungal infection spreads outward and leaves central clearing",0,"Your response is incorrect: that describes tinea (S88)."],
["An allergen touches the skin and creates sharp geometric borders",0,"Your response is incorrect: contact dermatitis (S59)."],
["A dormant virus reactivates along a single sensory dermatome",0,"Your response is incorrect: herpes zoster (S83)."]],
st:"Psoriasis = autoimmune hyperproliferation.",src:"Ch 21 S63",fx:'psoriasis pathophysiology → plaques'}]},

/* ---------- #42 Burn classifications ---------- */
{id:'sim-b42',tp:'b42',title:'Burn depth sorter',region:'skin',
intro:'The burn unit admits five areas from three clients. Classify each by depth (Ch 21 S109–116).',
steps:[
{kind:'sort',prompt:'Classify each burn.',buckets:['Superficial','Superficial partial','Deep partial','Full thickness','Fourth degree'],items:[
['Dry, pink, painful, no blisters',0,'S111.'],['Moist, red, blanching, blistered, very painful',1,'S111.'],['Less moist, less blanching, soft dry eschar',2,'S114.'],['White, leathery, painless, hard inelastic eschar',3,'S114.'],['Black, with tendon and bone exposed',4,'S116.']]},
{kind:'sort',prompt:'Healing course.',buckets:['Heals without graft','Requires grafting','Grafting does not work'],items:[
['Superficial (about 1 week)',0,'S111.'],['Superficial partial (about 2 weeks)',0,'S111.'],['Full thickness',1,'S114.'],['Fourth degree',2,'S116.']]},
{kind:'pick',prompt:'What three things determine how deep a burn goes?',scene:'<p>A family asks why two similar spills caused different depths.</p>',options:[
['Agent, temperature and exposure time',1,'S109.'],['Age, sex and skin color',0,'Not the slide factors.'],['Location, size and pain level',0,'Not the slide factors.'],['Time of day, clothing and weather',0,'Not listed.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Halloway, 38, has a burn on his thigh from a motorcycle exhaust pipe. The area is yellow-brown, dry and leathery, and he cannot feel a pinprick in it.</p><p>How should the nurse classify this burn?</p>`,
o:[["Superficial partial thickness",0,"Your response is incorrect: superficial partial burns are moist, red, blistered and very painful (S111)."],
["Deep partial thickness",0,"Your response is incorrect: deep partial burns have some pain and soft, dry eschar (S114)."],
["Full thickness",1,"Your response is correct: any color (including yellow or brown), hard leathery eschar and no sensation fit full thickness (S114)."],
["Fourth degree",0,"Your response is incorrect: fourth-degree burns involve muscle, tendon or bone and look black (S116)."]],
st:"No sensation + leathery = full thickness; any color.",src:"Ch 21 S111, 114, 116",fx:'full thickness can be yellow/brown and insensate'},
{fmt:'mc',stem:`<p>Two clients each have a 20% TBSA burn. Mr. Dalby's is superficial partial thickness; Mr. Kessler's is full thickness.</p><p>Which statement about their fluid loss is accurate?</p>`,
o:[["Mr. Kessler loses more fluid by evaporation because loss rises with depth",1,"Your response is correct: evaporative loss is proportional to both %TBSA and depth (S106); same size, deeper burn = more loss."],
["Both lose the same amount because only %TBSA determines fluid loss",0,"Your response is incorrect: depth also matters (S106)."],
["Mr. Dalby loses more because his blisters leak fluid continuously",0,"Your response is incorrect: blisters are present, but the deeper burn loses more barrier function (S106)."],
["Neither loses fluid until eschar separates from the wound bed",0,"Your response is incorrect: barrier loss causes fluid loss immediately (S106)."]],
st:"Fluid loss ∝ %TBSA × depth.",src:"Ch 21 S106",fx:'evaporative loss proportional to depth and TBSA'}]},

/* ---------- #43 Priority interventions: burns ---------- */
{id:'sim-b43',tp:'b43',title:'Burn admission: priority interventions',region:'skin',
intro:'Mr. Vasquez-Hall, 34, arrives with 32% TBSA flame burns to the chest and arms. Act in priority order (Ch 21 S144–148, 154–157).',
steps:[
{kind:'order',prompt:'Order the slide\'s priority problems for analysis.',items:[
['Impaired gas exchange','Listed first (S156).'],['Life-threatening fluid/electrolyte complications','S156.'],['Compromised tissue integrity','S156.'],['Potential for infection','S156.'],['Pain','S156.']]},
{kind:'vitals',prompt:'Hour 2. Which action comes first?',mon:{who:'Mr. Vasquez-Hall, 34',dx:'32% TBSA flame burn',hr:126,bp:'96/58',spo2:94,rr:24,t:'35.9 °C (96.6 °F)',alarm:['hr','bp','t']},options:[
['Airway is patent; run Parkland fluids and track hourly urine output',1,'Circulation/perfusion after airway (S144); hourly urine output <b class=std>Std</b>.'],['Warm the room before starting fluids',0,'Temperature matters but follows circulation (S144).'],['Give IM morphine for pain',0,'IV, not IM: poor absorption <b class=std>Std</b>.'],['Order a high-calorie tray',0,'Nutrition comes later.']]},
{kind:'sort',prompt:'Day 7: which findings suggest sepsis?',buckets:['Sepsis cue','Not a sepsis cue'],items:[
['Increasing fluid needs to keep urine output at goal',0,'S146.'],['Glucose 268 mg/dL (74 to 106 mg/dL)',0,'Hyperglycemia (S146).'],['Platelets 72,000/mm³ (150,000 to 400,000/mm³)',0,'Thrombocytopenia (S146).'],['WBC 3,100/mm³ (5,000 to 10,000/mm³)',0,'WBC change above OR below normal (S146).'],['Pain 4/10 after premedication',1,'Expected pain control.'],['Weight down 1 kg this week',1,'Nutrition concern, not a sepsis cue.']]},
{kind:'pick',prompt:'Nutrition plan?',scene:'<p>He eats 50% of trays.</p>',options:[
['High-calorie, 3 meals plus 2–3 snacks; PEG if intake stays low',1,'S148.'],['Three meals only, to avoid overeating',0,'Snacks are added (S148).'],['Clear liquids until wounds close',0,'Hypermetabolism needs calories.'],['Low-protein diet to protect kidneys',0,'Protein is needed.']]}],
check:[
{fmt:'mc',stem:`<p>Ms. Lindgren-Oduya, 45, is admitted with 25% TBSA burns from a kitchen grease fire. The nurse completes the admission history.</p><p>Which question is a priority to ask?</p>`,
o:[["“When was your last tetanus shot?”",1,"Your response is correct: immunizations are part of the burn admission history (S154–155); tetanus status is checked for burn wounds <b class=std>Std</b>."],
["“What is your favorite meal so we can order it?”",0,"Your response is incorrect: nutrition matters later; it is not part of the initial history focus."],
["“Have you ever had a skin graft before?”",0,"Your response is incorrect: not a listed history item."],
["“Who will help you with dressings at home?”",0,"Your response is incorrect: discharge planning is later (S158–160)."]],
st:"Burn history: allergies, meds, immunizations, circumstances.",src:"Ch 21 S154–155",fx:'immunization (tetanus) in burn admission history'},
{fmt:'mc',stem:`<p>Mr. Sorensen, 51, is on day 9 after a 38% TBSA burn. His WBC dropped from 11,200 to 3,400/mm³ (5,000 to 10,000/mm³). He has new diarrhea and abdominal distention.</p><p>How should the nurse interpret these findings?</p>`,
o:[["Expected adverse effects of his burn wound dressings",0,"Your response is incorrect: dressings do not cause these changes."],
["Possible sepsis; a low WBC counts as a change just like a high one",1,"Your response is correct: WBC change above OR below normal and GI dysfunction are listed sepsis cues in burns (S146)."],
["A sign his infection risk is decreasing because WBC is falling",0,"Your response is incorrect: a falling WBC below normal is a warning, not improvement (S146)."],
["Normal hypermetabolism of the acute phase",0,"Your response is incorrect: hypermetabolism raises calorie needs (S122); it doesn't drop WBC."]],
st:"Burn sepsis: WBC high OR low + GI dysfunction.",src:"Ch 21 S146",fx:'leukopenia + GI dysfunction = burn sepsis cue'}]},

/* ---------- #44 Assessment of burns: partial thickness ---------- */
{id:'sim-b44',tp:'b44',title:'Partial-thickness assessment: superficial vs deep',region:'skin',
intro:'Ms. Romano-Fitch, 31, has a hot-oil burn on her forearm. Compare two zones of the wound (Ch 21 S99, 111–115).',
steps:[
{kind:'sort',prompt:'Assign each feature.',buckets:['Superficial partial','Deep partial'],items:[
['Moist, red, blanches quickly',0,'S111.'],['Blisters present',0,'S111.'],['Very painful',0,'S111.'],['Mild to moderate edema',0,'S111.'],['Less moist, less blanching',1,'S114.'],['Blisters rare',1,'S114.'],['Soft, dry eschar',1,'S114.'],['Moderate edema',1,'S114.']]},
{kind:'pick',prompt:'Which healing course fits the deep partial zone?',scene:'<p>She asks how long the darker, drier center will take.</p>',options:[
['2–6 weeks with scarring; may need a graft',1,'S114.'],['About 1 week; the skin peels',0,'Superficial (S111).'],['About 2 weeks by re-epithelialization',0,'Superficial partial (S111).'],['It will never heal without amputation',0,'Not stated.']]},
{kind:'pick',prompt:'Why does the blistered zone hurt more than the deeper zone?',scene:'<p>"The outer part is killing me but the middle just aches."</p>',options:[
['Nerve endings are exposed in the superficial zone and partly destroyed deeper',1,'S106; pain much (superficial partial) vs some (deep partial) (S111, 114).'],['The deeper zone is healing faster',0,'Not the reason.'],['Blisters contain irritating acid',0,'Not stated.'],['The deeper zone is infected',0,'Not supported.']]}],
check:[
{fmt:'mc',stem:`<p>Mr. Achebe-Lund, 27, has a scald on his forearm. The nurse presses on a red, moist, blistered area.</p><p>Which finding confirms superficial partial-thickness depth?</p>`,
o:[["The area stays white after pressure and is not painful",0,"Your response is incorrect: no blanch-refill and no pain suggest full thickness (S114)."],
["It blanches, refills quickly and is severely painful",1,"Your response is correct: superficial partial burns are moist, red, blanching, blistered and very painful (S111)."],
["The area is dry with a soft brown eschar",0,"Your response is incorrect: soft, dry eschar is deep partial (S114)."],
["The area is dry and pink with no blisters at all",0,"Your response is incorrect: superficial (1st-degree) (S111)."]],
st:"Blanching + blisters + severe pain = superficial partial.",src:"Ch 21 S111, 114",fx:'blanch test confirms superficial partial'},
{fmt:'mx',stem:`<p>A nurse documents two burns on Ms. Iverson-Clark, 44.</p><p>For each finding, specify the depth it describes.</p>`,
cols:['Superficial partial','Deep partial'],rowHead:'Finding',rows:[
["Edema described as mild",0,"Mild–moderate edema (S111)."],
["Eschar present, soft and dry",1,"S114."],
["Expected to heal by re-epithelialization from skin adnexa",0,"S111."],
["Expected to heal with scar deposition and contraction",1,"S114."]],
st:"Eschar and scarring = deep partial.",src:"Ch 21 S111, 114",fx:'edema/eschar/healing mechanism by partial depth'}]},

/* ---------- #45 >50% TBSA ---------- */
{id:'sim-b45',tp:'b45',title:'Major burn (>50% TBSA): every system',region:'skin',
intro:'Mr. Brandt-Okeke, 95 kg, has a 56% TBSA burn. Manage the whole body (Ch 21 S118–126, 144–148).',
steps:[
{kind:'calc',prompt:'What rate (mL/hr) runs during hours 9–24 after the burn?',ans:665,tol:0,unit:'mL/hr',steps:'<ol><li>4 × 95 × 56 = 21,280 mL.</li><li>Second half = 10,640 mL.</li><li>10,640 ÷ 16 = 665 mL/hr.</li></ol>'},
{kind:'sort',prompt:'Match each change to the system.',buckets:['GI','Metabolic','Immune','Cardiac'],items:[
['↓Gastric mucus, ↑H⁺ → ulcers',0,'S121.'],['Hypermetabolism → ↑O₂ and calorie needs',1,'S122.'],['Barrier lost; immune function suppressed',2,'S123.'],['↓Cardiac output that lags fluid replacement',3,'S119.']]},
{kind:'vitals',prompt:'Hour 3: left forearm is circumferentially burned. Fingers are cool, radial pulse weak. Action?',mon:{who:'Mr. Brandt-Okeke, 41',dx:'56% TBSA burn, hour 3',hr:132,bp:'94/56',spo2:95,rr:26,t:'36.1 °C (97.0 °F)',alarm:['hr','bp']},options:[
['Report for possible escharotomy; check distal pulses hourly',1,'Circumferential burns → check distal pulses (escharotomy) <b class=std>Std</b>.'],['Elevate the arm on pillows and recheck tomorrow',0,'Compromised perfusion needs report now.'],['Wrap the arm tighter to reduce edema',0,'Worsens compression.'],['Expected; document',0,'Weak pulses are not expected.']]},
{kind:'sort',prompt:'Which prescriptions fit his bundle?',buckets:['Anticipate','Question'],items:[
['Pantoprazole IV',0,'Over 30% TBSA → H2/PPI (S121).'],['Early enteral feeding',0,'S121.'],['Warmed IV fluids and a warm room',0,'Prevent hypothermia <b class=std>Std</b>.'],['Foley for hourly urine output',0,'<b class=std>Std</b>.'],['IM morphine q4h',1,'IV, not IM <b class=std>Std</b>.'],['NPO for 7 days',1,'Early enteral feeding (S121).']]}],
check:[
{fmt:'mc',stem:`<p>The daughter of Mr. Engebretsen, 47, who has a 62% TBSA burn, asks why he is not receiving antibiotics “just in case” when his skin barrier is gone.</p><p>Which response is accurate?</p>`,
o:[["“Antibiotics can further suppress his already weakened immune response.”",1,"Your response is correct: with major burns the barrier is lost and immune functions are suppressed; antibiotics further reduce immunity (S123), so they are used for infection, not routinely."],
["“His immune system is stronger than normal after a burn, so he doesn't need them.”",0,"Your response is incorrect: immune functions are suppressed (S123)."],
["“Burn wounds are sterile for the first month, so infection is unlikely.”",0,"Your response is incorrect: infection prevention is a priority (S191–192)."],
["“Antibiotics are avoided only because they would raise his urine output.”",0,"Your response is incorrect: not the reason; immunity is."]],
st:"Major burn: immunity ↓, antibiotics ↓ it further.",src:"Ch 21 S123",fx:'antibiotics further reduce immunity in major burns'},
{fmt:'mc',stem:`<p>Ms. Ferraro-Byrne, 53, is going home after recovering from a 54% TBSA burn. Her husband asks who will coordinate her care.</p><p>Which response is accurate?</p>`,
o:[["“An experienced home burn nurse will arrange equipment, physical therapy and rehab.”",1,"Your response is correct: the slide states an experienced home burn nurse arranges equipment, PT and rehab during the long recovery (S158–160)."],
["“She won't need follow-up because her wounds are closed.”",0,"Your response is incorrect: recovery is long, and rehabilitation can take years (S151, 158)."],
["“You'll handle everything; services aren't offered after discharge.”",0,"Your response is incorrect: home burn nursing is part of the plan (S158–160)."],
["“Only her surgeon will see her, once a year.”",0,"Your response is incorrect: care is multidisciplinary."]],
st:"Major burn discharge = home burn nurse + PT + rehab.",src:"Ch 21 S158–160",fx:'home burn nurse coordinates discharge care'}]},

/* ---------- #46 Melanoma identification ---------- */
{id:'sim-b46',tp:'b46',title:'Melanoma: spot the dangerous lesion',region:'skin',
intro:'Skin-check day at the clinic. Identify which lesions are suspicious for melanoma (Ch 21 S161–168).',
steps:[
{kind:'sort',prompt:'Suspicious for melanoma?',buckets:['Suspicious','Less concerning'],items:[
['Irregular, pigmented plaque with red, white and blue tones',0,'Variegated colors (S163–164).'],['Mole that has doubled in size over 2 months',0,'Sudden change in size (S163).'],['Mole that itches and bleeds',0,'S163.'],['Border that is notched and blurred',0,'B = border irregular (S168).'],['Symmetric, uniformly tan 4 mm mole unchanged for years',1,'Stable and symmetric.'],['Rough, scaly patch on the forehead of a farmer',1,'Actinic keratosis (premalignant) (S161).']]},
{kind:'sort',prompt:'ABCDE: match each letter.',buckets:['A','B','C','D','E'],items:[
['Asymmetry',0,'S168.'],['Border irregularity',1,'S168.'],['Color variation',2,'S168.'],['Diameter over 6 mm',3,'S168.'],['Evolving',4,'S168.']]},
{kind:'pick',prompt:'Mr. Mensah, 54, has dark skin. Where is melanoma most likely?',scene:'<p>He asks where to check.</p>',options:[
['Soles and palms',1,'Dark-skinned people: soles and palms (S164).'],['Upper back only',0,'Common in lighter skin (S164).'],['Scalp only',0,'Not listed.'],['Earlobes',0,'Not listed.']]}],
check:[
{fmt:'mc',stem:`<p>A nurse inspects a lesion on the lower leg of Ms. Calloway, 49. It is 9 mm, has one smooth half and one notched half, and is brown with a blue-black area. She says it was “a small freckle last summer.”</p><p>How many ABCDE criteria does this lesion meet?</p>`,
o:[["Two",0,"Your response is incorrect: more than two criteria are present."],
["Three",0,"Your response is incorrect: count again: asymmetry, border, color, diameter and evolving all apply."],
["Four",0,"Your response is incorrect: diameter over 6 mm and evolving both apply too."],
["Five",1,"Your response is correct: asymmetric halves (A), notched border (B), brown and blue-black (C), 9 mm (D) and change from a small freckle (E) (S168)."]],
st:"Check each letter against the data.",src:"Ch 21 S163–164, 168",fx:'apply all five ABCDE criteria to one lesion'},
{fmt:'mc',stem:`<p>A nurse is reviewing four skin lesions documented at a clinic.</p><p>Which lesion is most suspicious for melanoma?</p>`,
o:[["A pearly papule on the nose that has grown slowly for years",0,"Your response is incorrect: suggests basal cell carcinoma <b class=std>Std</b>, which rarely metastasizes (S162)."],
["A rough, scaly, sun-damaged patch on the scalp",0,"Your response is incorrect: actinic keratosis, a premalignant lesion (S161)."],
["A pigmented upper-back plaque that now itches and bleeds",1,"Your response is correct: itching or bleeding in a pigmented lesion, commonly on the upper back, is suspicious for melanoma (S163–164)."],
["A uniform tan mole that has looked exactly the same for 10 years",0,"Your response is incorrect: stable and uniform lesions are not suspicious."]],
st:"Pigmented + changing (itch/bleed/size) = melanoma until proven otherwise.",src:"Ch 21 S161–164",fx:'pigmented lesion that itches/bleeds on upper back'}]}
];
SIM.push(...S21);
}
