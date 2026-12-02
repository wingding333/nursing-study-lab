import pathlib
p=pathlib.Path('qb_ch50b.js');s=p.read_text()
R=[('["A 47-year-old who drinks 8 to 10 beers daily",','["A 47-year-old who drinks 8 to 10 beers daily and has an enlarged liver",'),
('["A 39-year-old with chronic hepatitis C",','["A 39-year-old with chronic hepatitis C from past injection drug use",'),
('["A 60-year-old marathon runner with a BMI of 21",','["A 60-year-old marathon runner with a BMI of 21 and normal lipids",'),
('["Acute graft rejection",0,','["Acute graft rejection from an immune response",0,'),
('["Acute kidney injury",0,"AKI','["Acute kidney injury from cyclosporine",0,"AKI'),
('["Hypothermia",0,"The listed','["Hypothermia after prolonged surgery",0,"The listed'),
('["The enlarged spleen is destroying her clotting factors",','["The enlarged spleen is destroying clotting factors faster than they are made",'),
('["Excess ammonia is inhibiting her clotting cascade",','["Excess ammonia is inhibiting the enzymes of her clotting cascade",'),
('["Low albumin is preventing clots from forming",','["Low albumin is preventing fibrin clots from forming at injury sites",'),
('["Prepare her for a paracentesis",','["Prepare her for a bedside paracentesis",'),
('["Measure her abdominal girth",','["Measure and record her abdominal girth",'),
('["Administer the scheduled furosemide",','["Give her scheduled dose of IV furosemide",'),
('["Small, frequent high-carbohydrate, high-calorie meals built around foods he likes",','["Small, frequent high-carbohydrate, high-calorie meals he enjoys",'),
('["Clear liquids only until his liver enzymes normalize",','["Clear liquids only until his liver enzyme levels return to normal",'),
('["A low-calorie diet to rest the liver",','["A low-calorie, low-fat diet to rest and protect the liver",'),
('["Wait until hallucinations appear before treating",','["Withhold medication until hallucinations or seizures appear",'),
('["Give glucose first, then thiamine",','["Give IV dextrose first, followed by IV thiamine",')]
for a,b in R:
    assert a in s,a;s=s.replace(a,b,1)
p.write_text(s);print('ok')
