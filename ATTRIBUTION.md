# Attribution

## 3D nurse model (`assets/nurse.glb`, shipped as `nurse.glb`)

- Title: "Blue Scrubs Nurse with Stethoscope"
- Author: restore50 (https://sketchfab.com/restore50)
- Source: https://skfb.ly/pJpPO
  (https://sketchfab.com/3d-models/blue-scrubs-nurse-with-stethoscope-bc4c43f82ef54714821e96765217593e)
- License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)

Modifications (`tools/prep_blue_nurse.py`):

- Meshes joined and decimated from 253,529 to about 36,000 triangles.
- Triangles gluing touching limbs together removed, openings capped, some skin-tinted patches on the scrubs flattened to scrub colour.
- Only the colour texture kept (normal, metallic-roughness and emissive maps dropped), converted to WebP.
- Skeleton and skin weights added; animations `run` (retargeted from the Mixamo "Running" clip), `jump` and `slide` (authored in the script).

In the game the model is also scaled, may be recoloured (scrubs, skin tone) and may get glasses or a pin.

The same credit appears in the Code Run setup panel (`runCredit()` in `build/run.js`).
