# ADR: rigged nurse model in the 3D Code Run (v39-model)

Status: implemented and checked in headless Chromium (software GL) on branch v39-model, not published. Not tried on real
hardware or inside the claude.ai artifact sandbox.

## Decision
At quality levels 0-2 the hallway runner is a rigged character loaded at runtime from a sibling file `./nurse.glb`.
Model: "Blue Scrubs Nurse with Stethoscope" by restore50, CC BY 4.0 (credit: ATTRIBUTION.md and the Code Run setup panel).
It replaces the earlier surgical-nurse model (commit 5502cef), which the owner rejected as looking broken.
Level 3+, any load/parse/build failure, textures that fail to decode, a missing file, `file://`, a 90 s timeout, or fewer
than the three named clips keep the procedural runner.

## Pipeline (`tools/prep_blue_nurse.py`, needs `pip install bpy numpy scipy pillow`)
The source is a static scan (no skeleton, crossed walking pose, right hand holding the stethoscope).
- Blender: join, weld, decimate to 36k triangles, keep the colour texture.
- 13-bone skeleton placed by hand in the scan pose. Weights: nearest bone, with limbs that touch separated by distance along
  the surface and by texture colour; glued triangles cut and the openings capped; weights smoothed.
- The right arm and stethoscope follow the chest bone (freeing them would tear the scan).
- `run` is retargeted from `tools/nurse_run_motion.json` (extracted from the Mixamo run in the earlier glb); `jump` (plain
  running jump) and `slide` (a low duck) are posed in the script. The earlier flip, side slide and a feet-first slide all read
  as a crumpled or lying body from the chase camera.

## Runtime
Clips are scrubbed from game state (run phase from `R.step`, jump from vertical velocity, slide from its countdown); mixer
weights give 0.12 s crossfades. Hit = recoil tilt + red shift. The default scrub choice keeps the scan's own light blue;
other choices recolour scrubs by hue in the shader. Skin tone and build apply; glasses and pin attach to bones.

## Alternatives rejected
- Blender heat-map auto weights: pinning the stethoscope arm and separating touching limbs needed explicit control.
- Runtime FBX loading, Draco/meshopt decoders, billboard sprites: size, extra fetches, or loss of lighting/options.

## Trade-offs / risks
- About 2.2 MB extra fetch; publishing needs `nurse.glb` as a sibling file (`publish_files` entry `as: nurse.glb`).
- Close up: a small flat patch under the left arm, faint marks on the left hip where the hand rested, ragged shoe edges.
- Hair style and hair colour choices have no effect on the model; the stethoscope choice adds nothing (already worn).
- Mixamo animation data is free to use in projects, but its terms restrict redistributing raw animation files; the motion
  JSON and glb are derivatives in a private repo. Check before any public release.

## Delivery format (12/7, publish)
- Decision: ship the model as `nurse.b64.txt` (base64 of assets/nurse.glb) beside index.html; decode in the loader.
- Why: artifact hosting refused the `.glb` extension.
- Alternatives: upload as an artifact asset (separate upload step and asset URL in the page); inline base64 in index.html (page grows to about 5.5 MB and every load pays for it).
- Trade-off: file is about 33% larger (2.8 MB) and is decoded on the main thread once.
