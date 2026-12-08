/* Chapter 21 — Skin, Hair, Nails & Burns. Blueprint #28–46. Slide refs = Ch 21 deck. */
G.push(
{id:'b28',ch:'21',bp:28,title:'Pressure injury staging: signs & symptoms',region:'skin',slides:'3, 17, 19–25, 27, 175–183',
kc:'Stage 1 = intact, non-blanchable erythema. Stage 2 = partial thickness, exposed dermis, pink/red moist bed, no slough. Stage 3 = full thickness, FAT visible. Stage 4 = fascia/muscle/tendon/ligament/cartilage/BONE. Unstageable = base obscured. DTI = deep purple/maroon.',
body:`
<p>Pressure injury = skin and soft tissue <b>compressed between a bony prominence and an external surface</b>; can occur on any surface (aka pressure ulcer, decubitus, bedsore) <span class=s>S3</span>.</p>
<table class=t><tr><th>Stage</th><th>Findings (slides)</th></tr>
<tr><td><b>1</b> <span class=s>S20</span></td><td><b>Nonblanchable erythema of intact skin</b>. Color changes are <b>not purple or maroon</b>. Light skin: reddish. Dark skin: color <b>differs from surrounding tissue</b>.</td></tr>
<tr><td><b>2</b> <span class=s>S21</span></td><td><b>Partial-thickness</b> skin loss with <b>exposed dermis</b>. Light skin: viable, pink or red, moist bed. Dark skin: red or pink without slough, or shiny. May look like an abrasion, blister or shallow crater <span class=s>S181</span>.</td></tr>
<tr><td><b>3</b> <span class=s>S22</span></td><td><b>Full-thickness</b> loss; <b>adipose (fat) visible</b>; granulation and <b>rolled edges</b> often; slough and/or eschar may be present; <b>undermining and tunneling</b> possible; subcutaneous tissue damaged/necrotic.</td></tr>
<tr><td><b>4</b> <span class=s>S23</span></td><td>Full-thickness loss with <b>exposed or palpable fascia, muscle, tendon, ligament, cartilage or bone</b>; slough/eschar; rolled edges, undermining, tunneling.</td></tr>
<tr><td><b>Unstageable</b> <span class=s>S24</span></td><td>Full thickness, base obscured by slough/eschar (depth can't be seen) <b class=std>Std definition</b></td></tr>
<tr><td><b>Suspected deep-tissue injury</b> <span class=s>S24</span></td><td>Persistent deep red, maroon or purple discoloration or blood-filled blister <b class=std>Std definition</b></td></tr></table>
<h4>Wound characteristics <span class=s>S27</span></h4>
<ul><li><b>Cellulitis</b>: inflammation beyond the injury. <b>Eschar</b>: black/gray/brown necrotic collagen, dry and leathery (early) or exudate-filled and yellow/tan.</li>
<li><b>Granulation</b>: pale pink (early) to <b>beefy red</b>; healthy = moist and slightly spongy. <b>Undermining</b>: separation of skin at wound margins from underlying granulation.</li></ul>
<h4>Document & measure <span class=s>S25</span></h4><p>Location, size, color, extent, cell types in base and margin, exudate, surrounding tissue, foreign bodies. <b>Length × width × depth</b> in mm or cm.</p>
<h4>Inspect <span class=s>S17, 19</span></h4><p>Entire body including <b>back of the head</b>; bony prominences (heels, sacrum, elbows, knees, trochanters, iliac spines), moist areas, under devices (braces, splints, casts, masks, straps, collars, catheter tubing). <b>Do not delegate this assessment to AP.</b></p>
<div class=card><b>Professor's case <span class=s>S175–183</span>:</b> 88-year-old, end-stage COPD on O₂, can't ambulate, incontinent of bowel and bladder. Sacral redness = <b>Stage 1</b> (high Fowler's + moisture). Two days later, an abrasion where skin is not intact = <b>Stage 2</b>. Next intervention = <b>transparent film dressing</b> (protects partial-thickness lesions); not dry gauze, surgical debridement, or IV antibiotics.</div>
`},

{id:'b29',ch:'21',bp:29,title:'Preventing skin breakdown',region:'skin',slides:'4–18',
kc:'Braden within 24 hr of admission; lower score = higher risk; ≤11 = extremely high risk. HOB ≤30°, 30° tilt, turn at least q2h, float heels, NO donuts, NO massaging red areas, clean after soiling and pat dry, 2000–3000 mL fluid/day, RDN consult.',
body:`
<h4>Mechanisms & risks <span class=s>S4–7</span></h4>
<ul><li><b>Friction</b>: surfaces rub and tear fragile epithelium (client dragged across linen).</li>
<li><b>Shear</b>: skin stays stationary while deeper tissue (fat, muscle) shifts → ↓blood supply → hypoxia → ischemia → necrosis.</li>
<li>Risk factors: <b>lack of mobility, undernourishment, aging skin, moisture</b> (urinary/fecal incontinence). <b>MASD</b> incl. incontinence-associated dermatitis → keeping skin <b>dry</b> is critical.</li>
<li>Slide asks the first sign of MASD → <b class=std>Std</b> erythema/inflammation of skin with intact surface (often with burning or itching).</li>
<li>Medical device-related injuries 0.6% prevalence; <b>ears (O₂ tubing)</b> and <b>feet</b> most affected.</li></ul>
<h4>Braden scale <span class=s>S12</span></h4><p>Within <b>24 hr of admission</b>. <b>Lower score = higher risk</b>; <b>11 or less = extremely high risk</b>. Low-score interventions <b class=std>Std</b>: q2h turns, pressure-redistributing surface, heel offloading, moisture management, nutrition consult.</p>
<h4>Best practice: 1. Determine risk <span class=s>S9</span></h4>
<ul><li>Assess entire skin <b>daily</b> with a reliable scale (e.g., optimized Norton) · proven <b>skin care bundle</b> · <b>RDN consult</b> · fluids <b>2000–3000 mL/day</b> · protein and calories · monitor weight, turgor, urine output, renal function, serum Na, osmolality · document and communicate.</li></ul>
<h4>2. Reduce pressure <span class=s>S10</span></h4>
<ul><li><b>HOB not above 30°</b> (shear) · side-lying at a <b>30° tilt</b> (not 90°) · chair clients <b>stand and march in place 5 steps/hour</b> · offloading devices/foam dressings; <b>float heels</b>; pad cheeks, ears, nose when prone · air-fluidized beds/powered overlays (microclimate) · tilt-in-space wheelchair + air-cell cushion · <b>NO donut pillows</b> (damage capillary beds) · <b>turn at least q2h</b> · prone: multilayer foam over nipples, polyurethane foam at thorax and pelvis.</li></ul>
<h4>3. Improve pressure tolerance <span class=s>S11</span></h4>
<ul><li>Pillows/wedges between bony surfaces · clean <b>as soon as soiled</b> · moisturize (dimethicone, zinc oxide, lanolin, petrolatum) · change incontinence products · inspect under them <b>at least q2h</b> · warm water + mild soap, don't scrub, <b>pat dry</b> · <b>do NOT massage reddened areas</b> · perineal care q2h with barrier wipes · no skin on plastic · keep skin-to-skin areas dry.</li></ul>
<h4>Team & history <span class=s>S8, 13–16, 18</span></h4>
<ul><li>Nurse + <b>certified wound care specialist</b> + <b>RDN</b>; AP assist with prevention under supervision.</li>
<li>Risk cues: perfusion (edema, ↓cap refill), cognition (↓LOC, disorientation), nutrition (↓muscle mass, lackluster nails, sparse hair, <b>weight loss over 5%</b>, poor intake, dysphagia).</li>
<li>Contributing: bed rest/immobility, incontinence, DM/PVD, undernutrition, ↓sensory perception/cognition.</li>
<li>Skin bundle example: polyurethane foam at percutaneous tracheostomy site.</li></ul>
`},

{id:'b30',ch:'21',bp:30,title:'Non-healing wound: plan of care',region:'skin',slides:'29, 31–43, 101–103',
kc:'Find and fix the cause (pressure, moisture, perfusion, nutrition, infection, diabetes), debride necrotic tissue, choose dressings with the wound nurse, and add adjuvants (NPWT, e-stim, HBOT, growth factors, ultrasound) or surgery.',
body:`
<h4>Causes of impaired healing <span class=s>S101–103</span></h4>
<table class=t><tr><th>Impaired blood supply</th><th>Impaired proliferation: local</th><th>Systemic</th></tr>
<tr><td>Arteriosclerosis, crush injuries, diabetes, irradiated tissue, lymphedema, primary closure under tension, thrombosis, vasculitis, venous insufficiency, pharmacologic vasoconstriction</td><td>Foreign body, necrotic tissue, repeated injury/irritation, desiccation or maceration, infection, wound movement (across a joint)</td><td>Leukemia, high-dose corticosteroids or aspirin, aging, chronic stress, cirrhosis, coagulation disorders, cytotoxic drugs, prolonged hypothermia, nutrition deficiencies, oxygenation impairment, uremia</td></tr></table>
<h4>Labs & diagnostics <span class=s>S29</span></h4><p><b>Prealbumin, albumin, total protein</b>. <b>Wound cultures not routine</b> (open injuries are colonized); labs if <b>osteomyelitis</b> suspected. Arterial flow studies, <b>duplex ultrasound</b>, nutrition blood tests.</p>
<h4>Plan components <span class=s>S31</span></h4><p>Certified wound care specialist · dressings and debridement · PT · drug therapy · nutrition therapy · adjuvant therapies · surgical management.</p>
<h4>Debridement / dressing types <span class=s>S34–36, 39</span></h4>
<table class=t><tr><th>Type</th><th>How</th><th>Use</th><th>Avoid</th></tr>
<tr><td>Autolytic</td><td>Body's own fluids, moist environment</td><td>Fewer procedures</td><td>Need faster healing; large necrosis or infection</td></tr>
<tr><td>Biologic</td><td>Sterile maggots</td><td>Necrotic tissue</td><td>Client/provider hesitancy</td></tr>
<tr><td>Enzymatic</td><td>Topical agent loosens collagen</td><td>Fewer procedures</td><td>Uncontrolled pain</td></tr>
<tr><td>Hydrosurgical</td><td>Water jet</td><td>Speed and precision</td><td>None listed</td></tr>
<tr><td>Mechanical</td><td>Irrigation, pulsed lavage, wet-to-dry</td><td>Acute/chronic, necrotic</td><td>More granulation than devitalized tissue; uncontrolled pain; intact eschar without infection</td></tr>
<tr><td>Surgical (sharp)</td><td>Scalpel/curette</td><td>Devitalized tissue + infection</td><td>Intact eschar without infection; high bleeding/anesthesia risk</td></tr></table>
<p>Techniques: <b>wet-to-damp</b> (less trauma than wet-to-dry) · <b>continuous wet gauze</b> (softens eschar) · <b>moisture-retentive</b> (autolysis) <span class=s>S39</span>. Professor's ARS Q3: frail older adult with heart failure, eschar on a 4×5 cm coccyx wound → <b>dressings with topical enzyme</b> (too ill for surgery) <span class=s>S189–190</span>.</p>
<h4>Adjuvant therapies <span class=s>S37–42</span></h4>
<ul><li><b>Electrical stimulation</b>: low-voltage current ↑vessel growth and granulation; usually twice daily by PT/wound specialist; tingling. <b>Not with a pacemaker, a wound over the heart, or skin cancer</b> in/near the wound.</li>
<li><b>NPWT (wound vac)</b>: ↑blood flow, ↓edema, ↑granulation; foam cut to fit under adhesive; suction continuous or intermittent (foam shrinks up to 80%); change dressing/tubing every <b>48–120 hr</b>.</li>
<li><b>HBOT</b>: 100% O₂ under pressure in a chamber, ~2 hr/session; for burns, necrotizing infection, brown recluse bites, osteomyelitis, diabetic ulcers; ↑WBC bacterial killing, ↓swelling.</li>
<li><b>Topical growth factors</b>, <b>skin substitutes</b> (mixed evidence). <b>Ultrasound-assisted therapy</b>: 40-kHz sound waves cleanse/debride (limited evidence).</li></ul>
<h4>Surgery <span class=s>S43</span></h4><p>Sharp debridement, skin grafts, <b>muscle flaps</b> for wounds that won't close by re-epithelialization and contraction.</p>
`},

{id:'b31',ch:'21',bp:31,title:'Slow healing: signs of improvement & treatment',region:'skin',slides:'27, 44, 49–51, 94–100',
kc:'Improving = beefy red, moist granulation, epithelialization from edges, contraction, smaller measurements, less exudate, no odor. Report: sudden ↑size/depth, color/texture change in granulation, change in quantity/color/odor of exudate.',
body:`
<h4>Healing intentions <span class=s>S95</span></h4><ul><li><b>First</b>: edges approximated. <b>Second</b>: gradual filling of dead space with connective tissue. <b>Third</b>: delayed closure, high infection risk, scar.</li></ul>
<h4>Phases <span class=s>S96–98</span></h4>
<table class=t><tr><th>Phase</th><th>Timing</th><th>Events</th></tr>
<tr><td>Inflammatory</td><td>Injury to <b>3–5 days</b></td><td>Vasoconstriction + clot → after 10 min vasodilation, ↑capillary permeability, plasma leak; WBCs/macrophages migrate; local edema, pain, erythema, warmth (expected)</td></tr>
<tr><td>Proliferative</td><td>About <b>day 4</b>, lasts <b>2–4 weeks</b></td><td>Fibrin scaffold; fibroblasts secrete collagen; capillary buds → <b>granulation</b>; wound contracts; epithelium grows over</td></tr>
<tr><td>Maturation</td><td>From <b>~3 weeks</b> up to a year or longer</td><td>Collagen reorganized for tensile strength; scar thinner and paler; mature scar firm and inelastic</td></tr></table>
<p><b>Partial-thickness</b> wounds (epidermis + upper dermis) heal by <b>re-epithelialization in 5–7 days</b>; <b>full-thickness</b> wounds fill with granulation and contract <span class=s>S99–100</span>.</p>
<h4>Signs of improvement <span class=s>S27, 51</span></h4><p>Granulation pale pink → beefy red, moist, slightly spongy · epithelialization · contraction · reduced size · restored barrier · no infection.</p>
<h4>Report <span class=s>S44</span></h4><ul><li><b>Sudden deterioration</b> with ↑size or depth · <b>change in color or texture of granulation</b> · <b>change in quantity, color or odor of exudate</b>.</li></ul>
<h4>Exudate <span class=s>S28</span></h4>
<table class=t><tr><th>Exudate</th><th>Meaning</th></tr>
<tr><td>Serosanguineous (blood-tinged amber)</td><td>Normal first <b>48 hr</b>; a <b>sudden increase precedes dehiscence</b> in primary-intention wounds</td></tr>
<tr><td>Creamy yellow pus</td><td>Staphylococcus</td></tr><tr><td>Greenish-blue, "fruity" odor, stains dressings</td><td>Pseudomonas</td></tr>
<tr><td>Beige, "fishy" odor</td><td>Proteus</td></tr><tr><td>Brownish, "fecal" odor</td><td>Aerobic coliform + Bacteroides (after intestinal surgery)</td></tr></table>
<h4>Monitoring schedule <span class=s>S46–50</span></h4>
<ul><li>Surgical incisions: check q24h for tenderness, swelling, <b>erythema over 1 cm each side</b>, heat, purulent drainage, <b>fluctuance</b>, approximation, necrotic edges; monitor for <b>dehiscence</b>.</li>
<li>Wounds with tissue loss: <b>measure weekly</b> (paper tape or plastic tracing; depth with cotton-tipped applicator; compare to first); base and margins <b>at least q24h</b>; temperature daily → if elevated, check WBC and blood culture.</li></ul>
<div class=card><b>Professor's ARS Q2 <span class=s>S187–188</span>:</b> strong odor when the dressing is removed → <b>clean the wound and reassess</b> first. Wound fluid often interacts with the dressing; cultures aren't usually obtained.</div>
`},

{id:'b32',ch:'21',bp:32,title:'Inhalation injury: symptoms',region:'lungs',slides:'120, 132, 140, 145',
kc:'Soot in mouth/nose/throat, hoarseness, cough, wheezes, stridor, drooling, difficulty swallowing, changed breathing pattern. Wheezes that DISAPPEAR = obstruction → immediate intubation.',
body:`
<ul><li>Caused by <b>intensely hot air, steam, toxic fumes, smoke</b>; most likely when the burn occurs <b>indoors</b> <span class=s>S120</span>.</li>
<li>Respiratory failure from airway edema during fluid resuscitation, pulmonary capillary leak, <b>chest burns that restrict movement</b>, and <b>CO poisoning</b> <span class=s>S120</span>.</li>
<li>Fire burns: even with a "minor" burn, assess <b>mouth, throat, nose for soot</b>; listen for <b>coughing, SOB, hoarseness</b> <span class=s>S132</span>. Orofacial burns → edema impairs breathing.</li>
<li>Cues <span class=s>S145</span>: <b>change in respiratory pattern, drooling, difficulty swallowing</b>; listen for <b>hoarseness, cough, wheezes, stridor</b>. Edema most common in <b>trachea and mainstem bronchi</b>.</li>
<li>Severe injury → rapid obstruction; air can't pass → <b>wheezing disappears</b> = obstruction → <b>immediate intubation</b>.</li>
<li>Smoke inhalation from combustion by-products (plastics, home furnishings) → thorough respiratory assessment <span class=s>S140</span>.</li></ul>
<p><b class=std>Std</b> Singed nasal hairs/eyebrows, facial burns, carbonaceous sputum, confined-space history.</p>
`},

{id:'b33',ch:'21',bp:33,title:'Burn priorities',region:'skin',slides:'143–144, 149–151, 191–192',
kc:'Emergent phase: (1) secure the airway (2) support circulation/perfusion (3) maintain body temperature (4) comfort with analgesics (5) emotional support. Professor\'s SATA: ABCs, fluid resuscitation, prevent infection, increase calories (not mobilization or self-ADLs).',
body:`
<h4>Emergent-phase priorities <span class=s>S144</span></h4><ol><li><b>Securing the airway</b></li><li><b>Supporting circulation and perfusion</b></li><li><b>Maintaining body temperature</b></li><li>Keeping the client <b>comfortable with analgesics</b></li><li><b>Emotional support</b></li></ol>
<div class=card><b>Professor's SATA <span class=s>S191–192</span>:</b> priorities = <b>1. ABCs, 2. fluid resuscitation, 3. prevent infection, 4. increase calories</b>. <b>Mobilization</b> and <b>promoting self-ADLs</b> are important but <b>not priorities</b>.</div>
<h4>Phases <span class=s>S143, 149–151</span></h4>
<table class=t><tr><th>Phase</th><th>Timing</th><th>Focus</th></tr>
<tr><td><b>Emergent (resuscitation)</b></td><td>Injury → fluid shift resolution</td><td>Airway, fluids, perfusion, temperature, pain, emotional support</td></tr>
<tr><td><b>Acute (healing)</b></td><td>Begins <b>36–48 hr</b> after injury (fluid shift resolves) until <b>wound closure</b></td><td>Cardiovascular and respiratory assessment, nutrition, wound care, pain, psychosocial</td></tr>
<tr><td><b>Rehabilitative (restorative)</b></td><td>Wound closure → highest function; <b>may take years or a lifetime</b></td><td>Psychosocial adjustment, prevent scars/contractures, resume work/family/social roles</td></tr></table>
<p>Alternate names: early resuscitative, wound management, rehabilitative/reconstruction.</p>
`},

{id:'b34',ch:'21',bp:34,title:'Risk factors for burns',region:'skin',slides:'127–134, 141–142, 152–153',
kc:'Unsafe behaviors: smoking in bed or while drinking/sedated, adding accelerants to flames, no working smoke/CO detectors, space heaters, hot water over 120°F (49°C), illicit drug use (larger flame burns), fireworks, children with matches; occupational chemical/electrical/radiation exposure.',
body:`
<h4>Incidence <span class=s>S141</span></h4><ul><li>A leading cause of <b>unintentional death and injury</b> worldwide. "Always think UNSAFE BEHAVIORS."</li><li><b>Men</b>: more outdoor/workplace burns; <b>women</b>: more home burns while cooking or doing household work.</li></ul>
<h4>Risky behavior <span class=s>S153</span></h4><ul><li>Positive <b>illicit drug</b> screen → more flame burns and larger burn size.</li><li><b>Fireworks</b>: burns are the most common fireworks injury (37% of ED visits, 2024, CPSC).</li><li><b>No working smoke detector</b> ↑injuries and deaths.</li></ul>
<h4>Causes (etiology) <span class=s>S127–134</span></h4>
<table class=t><tr><th>Type</th><th>Key facts</th></tr>
<tr><td>Chemical</td><td>Home, industry, assault. Severity = duration, concentration, amount exposed, action. <b>Acids</b> (bathroom cleaners, rust removers, pool chemicals, drain cleaners) and <b>alkalis</b> (oven cleaners, fertilizers, drain/industrial cleaners) <b>liquefy</b> skin and proteins → deeper injury; some cause systemic organ damage</td></tr>
<tr><td>Contact</td><td>Hot metal or tar → often <b>full thickness</b>; tar/asphalt over 400°F (204.4°C) → deep injury in seconds</td></tr>
<tr><td>Electrical</td><td>Longer contact = more damage; electricity converts to heat along its path; <b>"iceberg effect"</b> (small surface wound, major internal injury); entry and exit wounds</td></tr>
<tr><td>Fire/flash/flame</td><td>Smoke inhalation; check for soot</td></tr>
<tr><td>Radiation</td><td>Prolonged sun, x-rays, radiation therapy; nuclear industry</td></tr>
<tr><td>Scald</td><td>Steam, hot liquids, grease; <b>common in older adults</b>; spills burn chest/arms, immersion burns legs; grease burns deep</td></tr></table>
<h4>Prevention teaching <span class=s>S142, 152</span></h4>
<ul><li>Check water temperature; water heater <b>below 120°F (49°C)</b>. Sunscreen, protective clothing.</li>
<li><b>Never add flammable substances</b> (gasoline, kerosene, alcohol, lighter fluid, charcoal starter) to an open flame.</li>
<li><b>Never smoke in bed</b> or when drinking or taking sleep-inducing drugs.</li>
<li>Smoke and CO detectors, checked <b>every 6 months</b>. Space heaters with extreme caution. Matches/lighters away from children.</li>
<li>Leave a burning building immediately; planned escape route with alternatives and a <b>meeting place</b>.</li></ul>
<p><b class=std>Std</b> Electrical burns: cardiac monitoring (dysrhythmias), myoglobinuria → AKI, compartment syndrome. Chemical: remove clothing and flush with large amounts of water.</p>
`},

{id:'b35',ch:'21',bp:35,title:'Skin inflammation: recognizing skin conditions',region:'skin',slides:'52–62, 185–186',
kc:'Contact dermatitis = sharp geometric borders where the allergen touched (poison ivy = linear vesicle streaks; nickel = earlobes). Atopic = lichenification, extremely itchy, Dennie-Morgan lines, flexures. Eczema = vesicles → weeping plaques → lichenification. Drug eruption = bright red macules starting on the trunk.',
body:`
<h4>Pruritus <span class=s>S52–55</span></h4>
<ul><li>Stimulation of itch-specific nerve fibers. Address dry skin, keep <b>nails short</b> and filed, <b>mittens/gloves at night</b>, antihistamine if prescribed.</li>
<li>Dry-skin teaching: full bath/shower <b>every other day in tepid water</b> (face, axillae, perineum daily); superfatted, nonalkaline soap (Eucerin pH5, Dove); <b>colloidal oatmeal</b> baths; oil after bathing (<b>fall risk</b>); <b>pat dry</b>; avoid deodorant soap, perfumes, alcohol lotions, tight clothing, rubbing alcohol/astringents; fluids <b>3000 mL/day</b> unless contraindicated; avoid caffeine and alcohol; humidifier; cool sleeping environment.</li></ul>
<h4>Urticaria (hives) <span class=s>S52, 56, 185–186</span></h4>
<ul><li>White or red <b>edematous papules/plaques</b> from allergen exposure (histamine release).</li>
<li><b>Remove the trigger</b> + antihistamines (diphenhydramine: newer safety warnings; sedation/falls).</li>
<li>Professor's ARS Q1: hiker with hives → <b>avoid outdoor activity</b>; avoid overexertion, alcohol, and warm environments (hot showers, hot tubs) because vasodilation worsens hives; no tea bags.</li></ul>
<h4>General inflammatory disorders <span class=s>S57–62</span></h4>
<table class=t><tr><th>Disorder</th><th>Look</th><th>Distribution</th></tr>
<tr><td><b>Nonspecific eczematous dermatitis</b></td><td>Vesicles → <b>weeping papules/plaques</b>; <b>lichenification</b> when chronic; oozing, crusting, fissuring, excoriation, scaling; itching</td><td>Anywhere; localized often <b>hands or feet</b></td></tr>
<tr><td><b>Contact dermatitis</b></td><td>Localized eruption with <b>well-defined geometric margins</b>; poison ivy/oak = <b>linear streaks of vesicles</b>; acute, chronic with repeated exposure</td><td>Cosmetics → head/neck · hair products → scalp · shoes/rubber → dorsum of feet · <b>nickel → earlobes</b> · mouthwash/toothpaste → perioral · airborne (paint, ragweed) → generalized</td></tr>
<tr><td><b>Atopic dermatitis</b></td><td>Adult hallmark = <b>lichenification</b> with scaling, excoriation; <b>extremely itchy</b>; dry face, perioral pallor, <b>Dennie-Morgan lines</b>; linear palm markings</td><td>Face, neck, upper chest, <b>antecubital and popliteal fossae</b></td></tr>
<tr><td><b>Drug eruption</b></td><td><b>Bright red macules/papules</b>, confluent; blisters in extreme cases; moderately itchy; fever rare; dehydration/hypothermia if extensive; <b>clears only after the drug is stopped</b></td><td>Generalized; <b>starts on the trunk</b>, moves distally (legs last)</td></tr></table>
<p><b>Treatment</b> <span class=s>S62</span>: identify and avoid the cause · steroids · antihistamines · cool moist compresses, lukewarm colloidal oatmeal baths (soothe, ↓inflammation, debride crusts).</p>
`},

{id:'b36',ch:'21',bp:36,title:'Chronic wound: plan of care',region:'skin',slides:'25–26, 30–33, 44–51',
kc:'Comprehensive ongoing assessment incl. pain; standardized measurement; nonpharmacologic pain relief first; clean around the wound with NS; leave stable dry heel eschar alone unless infection; watch for biofilm and osteomyelitis; RDN; reposition; caregiver demonstrates the dressing change before discharge.',
body:`
<h4>Priority problems <span class=s>S30</span></h4><p>Compromised tissue integrity (vascular insufficiency, trauma) · potential for infection (insufficient wound management).</p>
<h4>Best practice: wound management <span class=s>S32–33</span></h4>
<ul><li>Comprehensive ongoing assessment, <b>including pain</b>. <b>Standardized measurement</b>.</li>
<li><b>Nonpharmacologic pain management first-line.</b></li>
<li><b>Antimicrobial cleansers</b> for actual or anticipated infection; <b>cleanse skin around the injury gently with normal saline</b>.</li>
<li>Assess necrotic tissue and exudate amount → report to provider.</li>
<li><b>Avoid disturbing stable, hard, dry eschar on heels and limbs</b> unless infection is anticipated.</li>
<li>Evaluate for infection and/or <b>biofilm</b> → tissue biopsy order if needed.</li>
<li>Evaluate for <b>osteomyelitis</b> if bone is exposed or feels soft, or healing fails.</li>
<li>Optimize nutrition (RDN). Select dressings <b>with the certified wound care nurse</b> based on assessment, goals, and client/caregiver ability. Reposition frequently.</li></ul>
<h4>Psychosocial & referral <span class=s>S26</span></h4><p>Body image. <b>Social services/case worker</b> for financial barriers. <b>Home care nurse</b> if client or caregiver can't safely carry out the plan.</p>
<h4>Prevent infection <span class=s>S44</span></h4><p>Monitor and report signs of infection; clean, safe environment.</p>
<h4>Evaluation & discharge <span class=s>S51</span></h4><p>Healing by second intention (granulation, epithelialization, contraction, ↓size), barrier restored, no local/systemic infection. Going home <b>without home care</b> → client or caregiver <b>demonstrates the dressing change</b>.</p>
`},

{id:'b37',ch:'21',bp:37,title:'Inhalation burns: CO, cyanide & smoke',region:'lungs',slides:'120, 135–140, 145',
kc:'CO binds hemoglobin in place of O₂ (COHb) → "cherry red." 11–20% mild, 21–40% moderate, 41–60% severe, 61–80% fatal. Cyanide (wool, silk, polyurethane) mimics CO. Intubate when injury is suspected; don\'t wait for hypoxia; upright + O₂.',
body:`
<h4>Carbon monoxide <span class=s>S135–138</span></h4>
<ul><li>Colorless, odorless, tasteless; one of the leading causes of fire deaths. Binds hemoglobin in place of O₂ → <b>carboxyhemoglobin (COHb)</b> → impaired O₂ unloading at tissues. "<b>Cherry red</b>" color.</li></ul>
<table class=t><tr><th>COHb</th><th>Findings</th></tr>
<tr><td><b>11–20%</b> mild</td><td>Headache, ↓cerebral function, ↓visual acuity, slight breathlessness</td></tr>
<tr><td><b>21–40%</b> moderate</td><td>Headache, tinnitus, nausea, drowsiness, vertigo, altered mental state, confusion, stupor, irritability, ↓BP, ↑and irregular HR, <b>depressed ST segment</b> and dysrhythmias, pale/ash gray to reddish-purple skin</td></tr>
<tr><td><b>41–60%</b> severe</td><td>Coma, convulsions, cardiopulmonary instability</td></tr>
<tr><td><b>61–80%</b> fatal</td><td>Death</td></tr></table>
<p><b class=std>Std</b> Normal COHb under 5% (nonsmoker). SpO₂ reads falsely normal → obtain a COHb level; give <b>100% O₂ by non-rebreather</b>; hyperbaric O₂ if severe.</p>
<h4>Cyanide <span class=s>S139</span></h4><p>Inhaled fumes from burning <b>wool, silk, polyurethane</b>. Like CO: headache, confusion, flushing, <b>tachypnea → bradypnea</b>, <b>tachycardia → bradycardia</b>. <b class=std>Std</b> antidote hydroxocobalamin.</p>
<h4>Airway management <span class=s>S145</span></h4>
<ul><li>Many clients are <b>intubated when inhalation injury is first suspected</b>; waiting for hypoxia may make intubation impossible.</li>
<li>Place <b>upright</b>, apply <b>oxygen</b>, report signs immediately.</li>
<li>Acute phase: <b>pneumonia</b> → respiratory failure → mechanical ventilation.</li>
<li>Upper airway injury (edema obstructs trachea) vs lung tissue injury (toxic irritants damage alveoli/capillaries) <span class=s>S120</span>.</li></ul>
`},

{id:'b38',ch:'21',bp:38,title:'Fluid resuscitation (Parkland)',region:'iv',slides:'118–119, 147',
kc:'Parkland: 4 mL × kg × %TBSA = 24-hr total. HALF in the first 8 hr FROM THE TIME OF THE BURN (not from arrival; subtract any prehospital fluid). Other HALF over the next 16 hr. Fluid is lactated Ringer\'s. Titrate to urine output ≥0.5 mL/kg/hr (adult) or 1 mL/kg/hr (child/<30 kg). Capillary leak ~24 hr; 48–72 hr remobilization → diuresis + hyponatremia.',
body:`
<div class=bmk-hero>
 <div class=bmk-formula><span class=bmk-fl-lab>Parkland formula</span><b>4 mL × kg × %TBSA = 24-hr total LR</b>
  <span class=bmk-fl-sub>Half in the first <u>8 hours from the TIME OF THE BURN</u> · other half over the next 16 hours</span></div>
 <div class=bmk-targets><span><em>0.5</em><small>mL/kg/hr<br>urine · adult</small></span><span><em>1</em><small>mL/kg/hr<br>urine · child / &lt;30 kg</small></span></div>
</div>

<h4>Step-by-step worked calculation <span class=s>S147</span></h4>
<div class="card bmk-steps">
 <div class=bmk-case><b>Case:</b> adult, <b>154 lb</b>, burned at <b>1300</b>, arrives in the ED at <b>1500</b>, <b>50% TBSA</b> partial- and full-thickness burn. <b>No</b> prehospital fluid.</div>
 <ol class=bmk-ol>
  <li><b>Convert weight to kg.</b><br><span class=bmk-math>154 lb ÷ 2.2 = <b>70 kg</b></span></li>
  <li><b>Plug into Parkland (24-hr total).</b><br><span class=bmk-math>4 mL × 70 kg × 50 (%TBSA) = <b>14,000 mL</b> over 24 hr</span></li>
  <li><b>Split in half.</b><br><span class=bmk-math>14,000 ÷ 2 = <b>7,000 mL</b> for the <u>first 8 hr from the burn</u>, and <b>7,000 mL</b> for the next 16 hr.</span></li>
  <li><b>Clock the first window from the TIME OF THE BURN, not from arrival.</b><br><span class=bmk-math>Burn 1300 → arrival 1500 → <b>2 hr already gone</b>. Only <b>6 hr</b> are left to deliver that first 7,000 mL.</span></li>
  <li><b>Current rate (first window).</b><br><span class=bmk-math>7,000 mL ÷ <b>6 hr</b> = <b>~1,167 mL/hr</b> right now.</span></li>
  <li><b>Next-16-hr rate.</b><br><span class=bmk-math>7,000 ÷ 16 = <b>~438 mL/hr</b> after the first window closes.</span></li>
 </ol>
 <div class=bmk-trap><b>Timing trap.</b> Dividing 7,000 ÷ 8 gives 875 mL/hr — too slow when the burn was 2 hr ago. That delivers the first half <b>late</b>, and the client stays hypovolemic.</div>
</div>

<h4>Prehospital-fluid example (SUBTRACT what EMS already gave) <span class=s>S147</span> <b class=std>Std</b></h4>
<div class="card bmk-steps">
 <div class=bmk-case><b>Case:</b> adult <b>80 kg</b>, <b>40% TBSA</b>, burned at <b>1000</b>, arrives at <b>1200</b>. <b>EMS infused 1,000 mL LR</b> en route.</div>
 <ol class=bmk-ol>
  <li>24-hr total: <span class=bmk-math>4 × 80 × 40 = <b>12,800 mL</b></span></li>
  <li>First-8-hr half: <span class=bmk-math>12,800 ÷ 2 = <b>6,400 mL</b> owed in the first 8 hr</span></li>
  <li><b>Subtract prehospital fluid</b>: <span class=bmk-math>6,400 − 1,000 = <b>5,400 mL</b> still due in the first window</span></li>
  <li>Hours left in that window: <span class=bmk-math>8 − 2 = <b>6 hr</b></span></li>
  <li>Rate now: <span class=bmk-math>5,400 ÷ 6 = <b>900 mL/hr</b> LR</span></li>
  <li>Next-16-hr rate: <span class=bmk-math>6,400 ÷ 16 = <b>400 mL/hr</b></span></li>
 </ol>
 <div class=bmk-note><b>Why subtract?</b> Parkland counts fluid from the burn, not from arrival. Forgetting the 1,000 mL EMS already gave overshoots volume and risks overload in the remobilization phase.</div>
</div>

<h4>Urine output: the primary resuscitation-adequacy marker <span class=s>S147</span></h4>
<div class="card bmk-uo">
 <table class=t><tr><th>Client</th><th>Target urine output</th><th>Reason</th></tr>
  <tr><td><b>Adult</b></td><td><b>0.5 mL/kg/hr</b> (adult ≈ 30–50 mL/hr)</td><td>Enough to perfuse kidneys without overloading</td></tr>
  <tr><td><b>Child or weight &lt;30 kg</b></td><td><b>1 mL/kg/hr</b></td><td>Smaller clients need a higher mL/kg flow</td></tr>
 </table>
 <p><b class=std>Std</b> Titrate the LR rate up when urine output falls below target and down when it rises above. Track HR, BP, LOC with it, but urine output is the number that drives the next titration.</p>
</div>

<h4>What to count in the %TBSA <span class=s>S106</span></h4>
<div class=bmk-callout><b>Count only partial-thickness and deeper burns.</b> Superficial (first-degree / sunburn) burns are <b>NOT</b> included in the Parkland %TBSA. They peel and heal on their own and do not drive the massive fluid shift.</div>

<h4>Fluid, access, phase physiology <span class=s>S118–119</span></h4>
<ul><li>Fluid is <b>lactated Ringer's (LR)</b> <b class=std>Std</b>. Large-bore IV or central line; Foley for <b>hourly</b> urine output.</li>
 <li>Hours 0–24 (<b>capillary leak</b>): plasma → interstitium → third spacing, hemoconcentration, hypovolemia; K⁺ ↑ from cell lysis.</li>
 <li>Hours 48–72 (<b>remobilization</b>): fluid shifts back intravascular → diuresis, <b>hyponatremia</b>; watch for <b>fluid overload</b> (crackles, JVD).</li>
 <li>↑HR and ↓cardiac output from the fluid shift; proper fluids + O₂ prevent complications.</li></ul>
`},

{id:'b39',ch:'21',bp:39,title:'Rule of nines (math)',region:'skin',slides:'106–108',
kc:'Adult: head 9, each arm 9, anterior trunk 18 (chest 9 + abdomen 9), posterior trunk 18 (upper back 9 + lower back 9), each leg 18 (anterior 9 + posterior 9), genitalia/perineum 1. Peds: head bigger (18), legs smaller (13.5 each). Palmar method ≈ 1%. Count only partial- and full-thickness burns.',
body:`
<div class=bmk-hero>
 <div class=bmk-formula><span class=bmk-fl-lab>Rule of nines</span><b>Quick %TBSA at the scene & in the ED</b>
  <span class=bmk-fl-sub>Body divided into areas that are multiples of 9%. Front vs back vs whole matters. Palmar method ≈ 1% TBSA.</span></div>
 <div class=bmk-targets><span><em>1%</em><small>client's<br>palm ≈ TBSA</small></span><span><em>4.5%</em><small>half an arm<br>or head</small></span></div>
</div>

<h4>Visual breakdown — ADULT (anterior view) <span class=s>S107</span></h4>
<div class="card bmk-nines">
 <svg viewBox="0 0 220 300" class=bmk-body aria-label="Rule of nines adult diagram" role=img>
  <defs><style>.zone{fill:var(--surface2);stroke:var(--line-strong);stroke-width:1.2}.zl{font:600 10px var(--body);fill:var(--ink);text-anchor:middle}.zp{font:700 12px var(--body);fill:var(--c21);text-anchor:middle}</style></defs>
  <circle class=zone cx=110 cy=30 r=22 /><text class=zl x=110 y=29>Head</text><text class=zp x=110 y=42>9%</text>
  <rect class=zone x=78 y=56 width=64 height=42 rx=5 /><text class=zl x=110 y=73>Chest</text><text class=zp x=110 y=86>9%</text>
  <rect class=zone x=78 y=100 width=64 height=42 rx=5 /><text class=zl x=110 y=117>Abdomen</text><text class=zp x=110 y=130>9%</text>
  <rect class=zone x=44 y=58 width=30 height=84 rx=5 /><text class=zl x=59 y=97>R arm</text><text class=zp x=59 y=110>9%</text>
  <rect class=zone x=146 y=58 width=30 height=84 rx=5 /><text class=zl x=161 y=97>L arm</text><text class=zp x=161 y=110>9%</text>
  <rect class=zone x=78 y=146 width=30 height=118 rx=5 /><text class=zl x=93 y=200>R leg</text><text class=zp x=93 y=213>18%</text>
  <rect class=zone x=112 y=146 width=30 height=118 rx=5 /><text class=zl x=127 y=200>L leg</text><text class=zp x=127 y=213>18%</text>
  <rect class=zone x=102 y=143 width=16 height=10 rx=2 style="fill:var(--c21-bg)"/><text class=zp x=110 y=151>1%</text>
 </svg>
 <table class=t>
  <tr><th>Region</th><th>Whole</th><th>Front only</th><th>Back only</th></tr>
  <tr><td>Head & neck</td><td><b>9%</b></td><td>4.5%</td><td>4.5%</td></tr>
  <tr><td>Each arm</td><td><b>9%</b></td><td>4.5%</td><td>4.5%</td></tr>
  <tr><td>Anterior trunk (chest 9 + abdomen 9)</td><td><b>18%</b></td><td colspan=2>Chest 9 · Abdomen 9</td></tr>
  <tr><td>Posterior trunk (upper back 9 + lower back 9)</td><td><b>18%</b></td><td colspan=2>Upper 9 · Lower 9</td></tr>
  <tr><td>Each leg</td><td><b>18%</b></td><td>9%</td><td>9%</td></tr>
  <tr><td>Genitalia / perineum</td><td><b>1%</b></td><td colspan=2>&nbsp;</td></tr>
 </table>
 <div class=bmk-note><b>Palmar method</b> <b class=std>Std</b>: the client's own palm (palm + fingers) ≈ <b>1% TBSA</b>. Useful for scattered or small burns.</div>
</div>

<h4>Peds differences — head bigger, legs smaller <b class=std>Std</b></h4>
<div class="card bmk-peds">
 <p>Infants and young children have a proportionally larger head and shorter legs, so the adult rule overestimates leg burns and underestimates head burns. Use the modified chart (Lund-Browder-derived):</p>
 <table class=t>
  <tr><th>Region</th><th>Adult</th><th>Infant (&lt;1 yr)</th><th>Shift</th></tr>
  <tr><td>Head & neck</td><td>9%</td><td><b>18%</b></td><td class=ok>+9 (head is bigger)</td></tr>
  <tr><td>Each leg</td><td>18%</td><td><b>13.5%</b></td><td class=warn>−4.5 per leg (legs are smaller)</td></tr>
  <tr><td>Each arm, anterior & posterior trunk, perineum</td><td>9 · 9 · 18 · 18 · 1</td><td>9 · 9 · 18 · 18 · 1</td><td>same</td></tr>
 </table>
 <p class=bmk-note>Rough rule: <b>subtract ~1% from each leg for every year of age over 1</b>, add it to the head, until the child matches the adult chart around age 10.</p>
</div>

<h4>What to COUNT (and what to DROP) <span class=s>S106</span></h4>
<div class=bmk-callout><b>Count only partial-thickness and deeper burns</b> (superficial partial, deep partial, full-thickness, 4th-degree). <b>Do NOT count superficial / first-degree / sunburn</b> — they peel and heal and do not drive the massive fluid shift that Parkland is designed for.</div>

<h4>Method — put it all together</h4>
<ol class=bmk-ol>
 <li><b>List</b> each burned area (whole, front only, or back only).</li>
 <li><b>Drop</b> any superficial / sunburn areas.</li>
 <li><b>Add</b> the rest = <b>%TBSA</b>.</li>
 <li><b>Weight</b>: lb ÷ 2.2 = kg.</li>
 <li><b>Parkland</b>: 4 mL × kg × %TBSA = 24-hr total LR.</li>
 <li><b>Split</b>: ÷ 2 for the first 8 hr (then ÷ hours REMAINING from the burn for mL/hr) · other half ÷ 16 for the next 16 hr.</li>
 <li><b>Titrate</b> to urine output (0.5 mL/kg/hr adult · 1 mL/kg/hr child or &lt;30 kg).</li>
</ol>

<div class=trap><b>Timing trap.</b> A client burned at <b>1300</b> who arrives at <b>1500</b> has only <b>6 hr</b> left in the first 8-hr window — divide that first half by <b>6</b>, not by 8.</div>

<h4>Want to practice interactively?</h4>
<p>Open the <a href="#burnsim" class=bmk-link>🔥 Burn Simulator</a> to tap a body diagram, auto-sum %TBSA, enter weight + time of burn + prehospital fluid, and see the Parkland math laid out step by step. Also in the <a href="#drill-burnmath" class=bmk-link>scored Burn Math drill</a>.</p>
`},

{id:'b40',ch:'21',bp:40,title:'Blistery rash: which type?',region:'skin',slides:'58–61, 70–93, 111, 171–174',
kc:'Herpes simplex = grouped vesicles on a red base, recurs in the same place. Zoster = unilateral dermatomal band, pain BEFORE eruption, antivirals within 72 hr. Poison ivy = linear vesicle streaks. SJS/TEN = drug-triggered blistering/sloughing → STOP the drug.',
body:`
<table class=t><tr><th>Rash</th><th>Look</th><th>Key action</th></tr>
<tr><td><b>Herpes simplex</b> <span class=s>S81</span></td><td><b>Grouped vesicles on an erythematous base</b> → pustules, rupture, weep, crust; last 2–6 wk; older lesions punched-out erosions; itching, stinging, pain. Type 1 face, type 2 genitalia; <b>recurs in the same area</b></td><td>Very transmissible (avoid contact); topical/oral antivirals; reactivated by UV light, skin irritation, fever, fatigue, menses, stress</td></tr>
<tr><td><b>Herpes zoster</b> <span class=s>S83</span></td><td>Like simplex but grouped lesions <b>unilateral along a dermatome</b> (trunk; face/trigeminal/eye); <b>deep pain and paresthesia precede eruption</b>; postherpetic neuralgia common in older adults</td><td><b>Acyclovir, valacyclovir, famciclovir</b> most helpful <b>within 72 hr</b>; vaccine 2-dose series over age 50 (<b>Shingrix</b>, ↑Guillain-Barré risk); complications Bell palsy, eye infection; compresses, calamine, baking soda</td></tr>
<tr><td><b>Contact dermatitis (poison ivy/oak)</b> <span class=s>S59</span></td><td><b>Linear streaks of vesicles</b> or papules; geometric borders</td><td>Avoid cause; steroids, antihistamines, cool compresses</td></tr>
<tr><td><b>Eczema</b> <span class=s>S58</span></td><td>Vesicles → weeping papules/plaques; crusting</td><td>Same</td></tr>
<tr><td><b>Drug eruption</b> <span class=s>S61</span></td><td>Bright red macules/papules; <b>blisters in extreme cases</b>; trunk first</td><td>Stop the drug</td></tr>
<tr><td><b>SJS / TEN</b> <span class=s>S171–174</span></td><td>Life-threatening, usually <b>drug-triggered</b> blistering/sloughing; "I feel like I'm burning inside/my eyes"</td><td><b>STOP the drug</b>; supportive burn-type care</td></tr>
<tr><td><b>Superficial partial-thickness burn</b> <span class=s>S111</span></td><td>Moist, red, blanching, <b>blisters</b>, very painful</td><td>Burn care</td></tr></table>
<h4>SJS/TEN detail <span class=s>S171–174</span></h4>
<ul><li>Classified by % body surface <b class=std>NCLEX standard</b>: <b>SJS under 10%</b> · <b>SJS/TEN overlap 10–30%</b> · <b>TEN over 30%</b> epidermal detachment.</li>
<li>Drugs: <b>anticonvulsants</b> (lamotrigine, carbamazepine, phenytoin, phenobarbital) · <b>allopurinol</b> · <b>sulfonamides</b> (TMP-SMX, sulfasalazine) · antibiotics (doxycycline, amoxicillin/ampicillin, ciprofloxacin, levofloxacin, rifampin; slide also lists oxcarbazepine here) · <b>nevirapine</b> · NSAIDs (oxicam type). Professor: "book does not state this but… risk with <b>vancomycin and linezolid</b>."</li>
<li>Care: <b>stop the suspected drug</b>; respiratory management, skin care, nutrition, fluid/electrolytes, temperature, pain, ocular inflammation, infection prevention. TEN → ICU/<b>burn unit</b> with sterile handling and <b>reverse isolation</b>. <b>Assess areas you can't easily see (back, legs).</b></li></ul>
<div class=flag>Slide 172 reads "SJS 10–20% BSA, TEN 30% BSA," and both student guides copied that. This lab uses the NCLEX standard cut-offs above.</div>
<h4>Other skin infections (Box 21.8) <span class=s>S70–88</span></h4>
<table class=t><tr><th>Infection</th><th>Findings</th><th>Nursing</th></tr>
<tr><td>Cutaneous anthrax</td><td>Bacillus anthracis from infected animal; looks like an itchy, <b>painless</b> insect bite; center sinks and necroses; marked edema; <b>eschar</b></td><td>Oral/IV antibiotics; used in bioterrorism. <b>No animal exposure → report to authorities</b></td></tr>
<tr><td>Folliculitis</td><td>Pustules/papules at hair follicles with erythema; poor hygiene, moisture, occlusive clothing; scalp, extremities</td><td>Hygiene; keep folds clean/dry; topical antibiotics</td></tr>
<tr><td>Furuncles/carbuncles</td><td>"Boils," usually <b>Staph aureus</b>; deep, firm, red, painful 1–5 cm nodule; buttocks, thighs, abdomen, posterior neck, axillae</td><td>Warm compresses; I&D if abscess; systemic antibiotics</td></tr>
<tr><td>Cellulitis</td><td>Dermal/subcutaneous infection extending from another wound; Staph, CA-MRSA, group B strep; red, warm, swollen, painful; lower legs, lymphedema areas; can reach lymph/blood</td><td><b>Systemic antibiotics needed</b></td></tr>
<tr><td>MRSA</td><td>Mild folliculitis to extensive furuncles; life-threatening in blood</td><td>Hospitalized → <b>Transmission-Based Precautions</b>; IV <b>vancomycin</b> or <b>daptomycin</b></td></tr>
<tr><td>Tinea</td><td>Annular/serpiginous patches, elevated scaly borders, <b>central clearing</b>; itchy; feet (athlete's foot)</td><td>Keep feet clean/dry; avoid public showers, locker rooms, pools; don't share footwear; topical antifungal</td></tr>
<tr><td>Candidiasis</td><td>Erythematous macular rash with <b>satellite lesions</b>; burning, itching; thrush = creamy white plaques; fissures at mouth corners; skin folds, under wet dressings</td><td>Antifungal (route by site); keep skin clean/dry; reposition to air skin</td></tr></table>
<p><b>MRSA home teaching</b> <span class=s>S79–80</span>: avoid close contact/contact sports until cleared · finish all antibiotics · cover with clean dry bandages, change when drainage seeps · bag soiled bandages · handwashing before/after · <b>shower (not bathe) daily with antibacterial soap</b> · wash uninfected areas first · washcloth once, no sponges/puffs · separate bed · avoid upholstered furniture · don't share items · disinfect surfaces with bleach water mixed daily (<b>1 tablespoon bleach to 1 quart water</b>) · hot-water laundry · family showers daily with antibacterial soap · helper wears gloves, removes inside out.</p>
<p><b>Best prevention</b> for skin infections including MRSA: <b>handwashing and not sharing personal items</b> <span class=s>S89</span>.</p>
<h4>Parasites <span class=s>S91–93</span></h4>
<ul><li><b>Pediculosis</b> (pubic/crab lice): topical sprays, creams.</li><li><b>Scabies</b>: mite infestation; poor hygiene, crowded living (LTC); <b>topical permethrin</b> or oral/topical <b>ivermectin</b>.</li>
<li><b>Bedbugs</b> (Cimex lectularius, C. hemipterus): inspect crevices of box springs; luggage on a rack away from the bed; topical steroids/oral antihistamines; licensed professional to eradicate.</li></ul>
`},

{id:'b41',ch:'21',bp:41,title:'Psoriasis: signs & symptoms',region:'skin',slides:'63–68',
kc:'Chronic autoimmune (T cells, dendritic cells, cytokines) with exacerbations/remissions; hyperproliferative epidermis → scaled plaques over dermal inflammation. Plaque type is most common. Triggers: environment, stress, skin injury, medications, infection. Touch without gloves.',
body:`
<ul><li>Chronic <b>autoimmune</b> disorder, exacerbations and remissions; T lymphocytes, dendritic cells, cytokines; <b>hyperproliferative</b> state forms plaques <span class=s>S63</span>.</li>
<li><b>Scaled lesions with underlying dermal inflammation</b> from abnormal epidermal growth.</li>
<li>Triggers: environmental factors, <b>stress</b>, <b>skin injuries</b>, <b>medications</b>, <b>infections</b>.</li>
<li>History <span class=s>S65</span>: <b>family history</b> (genetic), flares and precipitating factors, past treatments.</li>
<li><b>Six types</b> <span class=s>S66</span>: <b>plaque (most common)</b>, guttate, inverse, pustular, erythrodermic, nail.</li>
<li><b class=std>Std</b> Plaque = well-demarcated red, raised plaques with <b>silvery-white scales</b> on elbows, knees, scalp, lower back.</li></ul>
<h4>Treatment <span class=s>S67</span></h4>
<ul><li><b>Topical</b>: emollients, corticosteroids, <b>tar</b> (suppresses cell division, ↓inflammation), topical retinoids (<b>teratogenic</b>).</li>
<li><b>Systemic</b> (5–10% BSA affected): biologics, <b>methotrexate + folic acid</b>, systemic retinoids.</li>
<li><b>Phototherapy</b>: UVB.</li><li><b>Emotional support</b>: self-esteem suffers.</li></ul>
<h4>Nursing implication <span class=s>S68</span></h4><p>Therapeutic touch: if open to contact, <b>shake hands</b> or pat the shoulder, <b>without gloves</b>, during social interactions. Touch communicates acceptance.</p>
<p><b class=std>Std</b> Methotrexate: hepatotoxic, bone marrow suppression; avoid alcohol and pregnancy.</p>
`},

{id:'b42',ch:'21',bp:42,title:'Burn classifications',region:'skin',slides:'104–117',
kc:'Superficial (1st): dry pink/red, painful, no blisters. Superficial partial (2nd): moist, red, blanching, BLISTERS, very painful. Deep partial: less moist/blanching, rare blisters, soft dry eschar. Full thickness (3rd): any color, NO pain, hard inelastic eschar, needs graft. 4th: muscle/tendon/bone, black.',
body:`
<p>Two systems <span class=s>S109</span>: (1) degree (first–fourth) and (2) thickness (superficial/deep). Tissue loss depends on <b>agent, temperature, and exposure time</b>.</p>
<table class=t><tr><th>Depth</th><th>Damage / look</th><th>Edema</th><th>Blisters</th><th>Pain</th><th>Eschar</th><th>Healing</th></tr>
<tr><td><b>Superficial (1st)</b> <span class=s>S111</span></td><td>Above basal epidermis; <b>dry</b>, pink to red</td><td>No</td><td>No</td><td><b>Yes</b></td><td>No</td><td>~1 wk; injured epidermis peels</td></tr>
<tr><td><b>Superficial partial (2nd)</b> <span class=s>S111</span></td><td>Into dermis; <b>moist, red, blanching, blistering</b></td><td>Mild–moderate</td><td><b>Yes</b></td><td><b>Yes (much)</b></td><td>No</td><td>~2 wk; re-epithelialization from adnexa</td></tr>
<tr><td><b>Deep partial (2nd)</b> <span class=s>S114</span></td><td>Deeper dermis; less moist, less blanching, less painful</td><td>Moderate</td><td>Rare</td><td>Some</td><td>Soft and dry</td><td>2–6 wk; scar, contraction; may need graft</td></tr>
<tr><td><b>Full thickness (3rd)</b> <span class=s>S114</span></td><td>Entire skin into fat; <b>any color</b> (black, red, yellow, brown, white)</td><td><b>Severe</b></td><td>No</td><td><b>No</b></td><td><b>Hard, inelastic</b></td><td>Weeks–months; <b>requires grafting</b></td></tr>
<tr><td><b>Fourth degree</b> <span class=s>S116</span></td><td>Muscle, tendon, bone; <b>black</b></td><td>Severe</td><td>No</td><td>No</td><td>Yes</td><td>Weeks–months if at all; <b>grafting does not work</b></td></tr></table>
<div class=flag>Slide 110's figure gives different healing times from the table: superficial 3–6 days, superficial partial <b>10–21 days</b>, deep partial 2–6 weeks. Table (S111) says ~1 week and ~2 weeks. Both are on her slides; 2–6 weeks for deep partial matches both.</div>
<h4>Why skin can regrow <span class=s>S105</span></h4><p>The epidermis has no vessels but regrows from epidermal cells around <b>sweat/oil glands and hair follicles</b> extending into dermis. Deep palm/sole glands allow healing of deep burns there. <b>Entire dermis burned = no regeneration.</b></p>
<h4>Functional changes <span class=s>S106</span></h4><p>Lost barrier, sensation (nerve endings exposed or destroyed), temperature regulation, fluid/electrolyte balance; massive evaporative loss proportional to TBSA and depth.</p>
`},

{id:'b43',ch:'21',bp:43,title:'Priority interventions: burns',region:'skin',slides:'144–148, 154–157',
kc:'Airway first (upright, O₂, early intubation), then fluids (Parkland, large-bore IV, hourly urine), temperature, pain (IV opioids), infection prevention and sepsis surveillance, nutrition (high calorie, may need PEG; 3 meals + 2–3 snacks).',
body:`
<h4>Analysis: priority problems <span class=s>S156</span></h4><ol><li>Impaired <b>gas exchange</b> (smoke inhalation/sequelae)</li><li>Life-threatening <b>fluid/electrolyte</b> complications</li><li>Compromised <b>tissue integrity</b></li><li>Potential for <b>infection</b></li><li><b>Pain</b></li></ol>
<h4>Planning <span class=s>S157</span></h4><p>Promote gas exchange · prevent life-threatening complications · preserve tissue integrity and prevent infection · manage pain.</p>
<h4>Assessment <span class=s>S154–155</span></h4><p>Full history, <b>allergies, medications, immunizations</b>, circumstances of the injury. Physical: respiratory, cardiovascular, immune, musculoskeletal, metabolic, kidney/urinary, GI, skin; labs; imaging.</p>
<h4>Prevent infection: assess <span class=s>S146</span></h4>
<p>Signs of infection/sepsis in burns: tachycardia, tachypnea, temperature instability, hypotension · <b>increasing fluid requirements</b> to maintain urine output · hemodynamic instability · <b>oliguria</b> · GI dysfunction (diarrhea, vomiting, distention, <b>paralytic ileus</b>) · <b>hyperglycemia</b> · <b>thrombocytopenia</b> · WBC change (above OR below normal) · <b>metabolic acidosis</b> · hypoxemia.</p>
<h4>Nutrition <span class=s>S148</span></h4><p><b>High calorie</b>; may need <b>PEG</b>; 3 meals with 2–3 snacks.</p>
<p><b class=std>Std</b> IV opioids (not IM: poor absorption), premedicate before wound care; tetanus status; prevent hypothermia (warm room, warmed fluids, cover).</p>
`},

{id:'b44',ch:'21',bp:44,title:'Assessment of burns: partial thickness',region:'skin',slides:'99, 111–115',
kc:'Superficial partial: moist, red, blanches, BLISTERS, VERY painful, mild–moderate edema, no eschar, heals ~2 wk. Deep partial: less moist, less blanching, rare blisters, less pain, moderate edema, soft dry eschar, 2–6 wk, may need graft.',
body:`
<table class=t><tr><th></th><th>Superficial partial</th><th>Deep partial</th></tr>
<tr><td>Depth</td><td>Epidermis + into dermis</td><td>Deeper into dermis</td></tr>
<tr><td>Look</td><td><b>Moist, red, blanching</b></td><td><b>Less moist, less blanching</b></td></tr>
<tr><td>Blisters</td><td><b>Yes</b></td><td><b>Rare</b></td></tr>
<tr><td>Pain</td><td><b>Much</b></td><td>Some / less</td></tr>
<tr><td>Edema</td><td>Mild to moderate</td><td>Moderate</td></tr>
<tr><td>Eschar</td><td>No</td><td><b>Yes, soft and dry</b></td></tr>
<tr><td>Healing</td><td>~2 weeks (fig.: 10–21 days); re-epithelialization from skin adnexa</td><td>2–6 weeks; scar deposition, contraction, limited re-epithelialization; <b>may need grafting</b></td></tr></table>
<p>Partial-thickness wounds (epidermis and upper dermis) heal by re-epithelialization <span class=s>S99</span>.</p>
<div class=trap><b>Pain trap:</b> partial thickness hurts; full thickness doesn't (nerves destroyed). A painless, leathery, white area inside a painful burn = full-thickness center.</div>
`},

{id:'b45',ch:'21',bp:45,title:'Burn care of clients with >50% TBSA',region:'skin',slides:'118–126, 144–148, 158–160',
kc:'Every system: massive capillary leak and hypovolemic shock → Parkland (70 kg × 50% = 14,000 mL/24 hr), hemoconcentration, ↓cardiac output, airway edema, GI ulcers (over 30% TBSA → H2/PPI + early enteral feeding), hypermetabolism (high calorie, PEG), immune suppression, body image.',
body:`
<p>The slides cover the system changes; the >50% care bundle combines them <span class=s>S118–126, 147</span>.</p>
<table class=t><tr><th>System</th><th>Change (slides)</th><th>Care</th></tr>
<tr><td>Airway/lungs</td><td>Airway edema during resuscitation, capillary leak, chest burns restricting movement, CO <span class=s>S120</span></td><td>Early intubation, upright, O₂ <span class=s>S145</span></td></tr>
<tr><td>Vascular/fluids</td><td>Third spacing, hemoconcentration; remobilization 48–72 hr; hyponatremia <span class=s>S118</span></td><td>Parkland: 154 lb, 50% → 14,000 mL; 7,000 in first 8 hr <span class=s>S147</span>; <b class=std>Std</b> large-bore IV/central line, Foley for hourly output</td></tr>
<tr><td>Cardiac</td><td>↑HR, ↓cardiac output <span class=s>S119</span></td><td>Fluids + O₂</td></tr>
<tr><td>GI</td><td>↓GI blood flow, ↓gastric mucus, ↑H⁺ → <b>ulcers</b>, esp. ventilated, multiorgan, <b>over 30% TBSA</b> <span class=s>S121</span></td><td><b>H2 blockers, PPIs</b>, mucosal protectants, <b>early enteral feeding</b></td></tr>
<tr><td>Metabolic</td><td><b>Hypermetabolism</b> (catecholamines, ADH, aldosterone, cortisol) → ↑O₂ use and calories <span class=s>S122</span></td><td>High calorie; PEG; 3 meals + 2–3 snacks <span class=s>S148</span></td></tr>
<tr><td>Immune</td><td>Barrier lost; immune functions suppressed; antibiotics further reduce immunity <span class=s>S123</span></td><td>Sepsis surveillance list <span class=s>S146</span></td></tr>
<tr><td>Compensatory</td><td>Inflammation + sympathetic stress response (first 2–3 days) <span class=s>S124–125</span>: ↑HR, rapid RR, ↓GI motility/bowel sounds, distention, N/V, ↑glucose, vasoconstricted pale cool skin, slow cap refill, ↓urine output/↑specific gravity, fluid retention/edema, hemoccult-positive stools, thirst</td><td>Expected early; trend</td></tr>
<tr><td>Body image</td><td>Self-concept changes <span class=s>S126</span></td><td>Emotional support</td></tr></table>
<p><b class=std>Std</b> Prevent hypothermia (warm room and fluids), circumferential burns → check distal pulses (escharotomy), NG for ileus, K⁺ high early, glucose, ABGs/COHb, tetanus.</p>
<h4>Home & evaluation <span class=s>S158–160</span></h4><p>Long recovery; emotional support; experienced home burn nurse arranges equipment, PT, rehab. Outcomes: gas exchange maintained, no fluid/electrolyte complications, tissue preserved, no infection, pain managed.</p>
`},

{id:'b46',ch:'21',bp:46,title:'Melanoma identification',region:'skin',slides:'161–170',
kc:'Irregular, pigmented papule/plaque with variegated red, white and blue tones; sudden change in size, itching or bleeding; upper back and lower legs (soles/palms in dark skin). ABCDE. Highly metastatic via lymphatics.',
body:`
<h4>Skin cancer types <span class=s>S161–162</span></h4>
<table class=t><tr><th>Type</th><th>Facts</th></tr>
<tr><td>Actinic keratoses</td><td>Sun-damaged, <b>premalignant</b> epidermal lesions</td></tr>
<tr><td>Squamous cell carcinoma</td><td>Chronic skin damage; epidermis; can <b>invade locally</b></td></tr>
<tr><td>Basal cell carcinoma</td><td>Genetic + UV; <b>most common skin cancer worldwide</b>; early lesions unnoticed; <b>metastasis rare</b></td></tr>
<tr><td><b>Melanoma</b></td><td>Genetics, UV, chemical carcinogens, precursor lesions; melanin-producing cells</td></tr></table>
<h4>Melanoma <span class=s>S163–164</span></h4>
<ul><li>Suspicious: <b>sudden change in size</b>, reports of <b>itching or bleeding</b>.</li><li><b>Highly metastatic</b>; survival depends on early diagnosis.</li>
<li><b>Irregularly shaped, pigmented papule or plaque</b>; <b>variegated colors (red, white, blue)</b>.</li>
<li>Anywhere, especially at <b>nevi or birthmarks</b>; commonly <b>upper back and lower legs</b>; <b>soles and palms in dark-skinned people</b>.</li>
<li>Horizontal growth phase then vertical; rapid invasion; <b>lymphatic spread</b>.</li></ul>
<h4>ABCDE <span class=s>S168</span></h4><p>Named on the slide; spelled out <b class=std>Std</b>: <b>A</b>symmetry · <b>B</b>order irregular · <b>C</b>olor variation · <b>D</b>iameter over 6 mm · <b>E</b>volving.</p>
<h4>Assessment history <span class=s>S168</span></h4><p>Family history, prior removal of growths, recent changes in moles/birthmarks/warts/scars, demographics, occupational/recreational sun exposure.</p>
<h4>Equity <span class=s>S165</span></h4><p>Not reportable; outdoor workers and tanning beds. Knowledge of skin indications and <b>access to care</b> = two primary SDOH. Nurses learn appearances on <b>all skin colors</b>.</p>
<h4>Prevention teaching <span class=s>S166–167</span></h4>
<ul><li>Avoid <b>midday sun</b>; <b>no tanning beds</b>; sunscreen for skin type; hat, opaque clothing, sunglasses.</li>
<li><b>Monthly</b> self-exam; keep a <b>body map</b>; photos month to month.</li>
<li>Report: color change (darkening, spreading), size change (rapid growth), shape change (irregular border, flat becoming raised), redness/swelling around a lesion, sensation change (itching, tenderness), character change (oozing, crusting, bleeding, scaling).</li></ul>
<h4>Treatment <span class=s>S169–170</span></h4>
<ul><li>Surgical: <b>cryosurgery</b> (liquid nitrogen −200°C), <b>curettage and electrodesiccation</b>, <b>excision</b> (first-line for squamous), <b>Mohs</b> (basal/squamous; melanoma via excision or Mohs; lymph node dissection may be needed), <b>wide excision</b>.</li>
<li>Nonsurgical: topical, targeted therapy, immunotherapy, chemotherapy, radiation (usually palliative).</li></ul>
`}
);
