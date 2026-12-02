import pathlib
p=pathlib.Path('build/qb_ch21a.js');s=p.read_text()
R=[('["The previously heard wheezes are now inaudible and her work of breathing is increasing",','["Wheezes heard earlier are now absent and her work of breathing is rising",'),
('["She is coughing up dark, sooty sputum",','["She is now coughing up dark, sooty sputum",'),
('["Her voice remains hoarse",','["Her voice remains hoarse when she answers questions",'),
('["She has partial-thickness burns to the chin",','["She has partial-thickness burns across her chin and neck",')]
for a,b in R:
    assert a in s,a;s=s.replace(a,b,1)
p.write_text(s)
p=pathlib.Path('build/qb_ch21b.js');s=p.read_text()
R=[('["\\"Once the blisters crust, I can stop the medicine.\\"",','["\\"Once the blisters crust over, I can stop taking the medicine.\\"",'),
('["\\"Shingles can\'t come back once I\'ve had it.\\"",','["\\"Shingles can\'t come back once I\'ve had it this one time.\\"",'),
('["\\"Nerve pain afterward means the treatment failed.\\"",','["\\"Any nerve pain afterward means the treatment has failed.\\"",'),
('["High-calorie diet with 3 meals plus 2–3 snacks; discuss PEG if intake stays low",','["High-calorie diet, 3 meals + 2–3 snacks; PEG if intake stays low",'),
('["Low-protein diet to protect his kidneys",','["Low-protein diet to protect his kidneys from overload",'),
('["Clear liquids until his wounds close",','["Clear liquids only until all of his wounds have closed",'),
('["Three large meals with no snacks",','["Three large meals a day with no snacks in between",'),
('["Dry, pink skin without blisters",','["Dry, pink skin without blisters that is tender to touch",'),
('["Leathery white skin she can\'t feel",','["Leathery, white skin that she cannot feel at all",'),
('["Black skin with exposed tendon",','["Black, charred skin with tendon exposed in the wound",')]
for a,b in R:
    assert a in s,a;s=s.replace(a,b,1)
p.write_text(s);print('ok')
