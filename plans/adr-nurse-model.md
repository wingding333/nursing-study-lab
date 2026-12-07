# ADR: rigged nurse model in the 3D Code Run (v39-model)

Status: implemented on branch v39-model, not published.

## Decision
Replace the procedural (box/lathe) runner at quality levels 0-2 with a real rigged character, loaded at runtime from a sibling file `./nurse.glb`.
`tools/prep_nurse.mjs` bakes the supplied Sketchfab model ("Nurse Woman1") and three supplied Mixamo FBX clips into ONE glb with glTF animations named `run`, `jump`, `slide`.
Level 3+, any load/parse failure, a missing file, `file://`, a 20 s timeout, or fewer than the three named clips keep the procedural runner unchanged.

## What the pipeline does
- Spec-gloss -> metal-rough (`metalRough`), constants for roughness/metalness, normal/MR/occlusion maps dropped, left-over specular/ior extensions disposed.
- Textures downscaled to 1024 (body, top, hair) / 512 (rest), WebP (keeps alpha for hair and lashes). Top, bottom and cap textures converted to luminance so the game's scrub colour multiplies cleanly.
- Surgical mask removed (hides the face). Cap kept (the hair mesh is cards meant to sit under it; without the cap it is patchy). Clothes inflated 3-13 mm along normals because skin pokes through thighs/back otherwise.
- Animation retarget: world-space delta (`animatedWorldRot * inverse(sourceRestWorldRot) * targetRestWorldRot`), per bone, converted to local rotations down the nurse hierarchy. Both skeletons are T-pose facing +z so no per-bone axis fixing is needed. Hips translation scaled by nurse/Mixamo hip height, forward root motion removed (runs in place), x sway kept at 60%. `jump` drops hips height (the game already lifts the player), `slide` keeps it. 30 fps resampling, duplicate loop frame dropped. Quantization/meshopt not used (skinned meshes + extra decoder).
- Result: assets/nurse.glb ~2.0 MB (originals were 22.6 MB).

## Runtime
Clips are scrubbed from game state instead of free-running (run phase from `R.step`, jump from vertical velocity, slide from its countdown) so animation cannot drift from the game; AnimationMixer weights give 0.12 s crossfades. Hit = root recoil tilt + red emissive flash. Menu/reduced motion = frozen run frame. Lean, skins (scrub colour tints Top/Bottom/Cap), skin tone (relative tint on Body), hair tint, accessories (re-parented to Head/Spine2 bones), blob shadow and fresnel rim are kept. Outline shell is skipped on the model.

## Alternatives rejected
- Runtime FBX loading of 3 files: FBXLoader is large, three network requests, 22 MB originals, retargeting at runtime each load.
- Draco/meshopt: needs decoder fetches from the CDN; mesh is only ~1 MB after weld.
- Billboard sprite / pre-rendered frames: no lean/lighting/skin options, large frame sets.
- Keeping the procedural runner only: does not meet the request.

## Trade-offs / risks
- Extra ~2 MB fetch (during the menu, never blocks gameplay). The model is not inlined into index.html (would add ~2.7 MB base64 to a page that already hits the read-gate); delivery requires publishing `assets/nurse.glb` as a sibling file (`publish_files` entry `as: nurse.glb`). Without it the artifact silently uses the procedural runner.
- Hair style choice (ponytail/bun/crop) has no effect on the model (hair is under the cap); only tint applies. Shoes keep their own texture.
- Licence/provenance: the Sketchfab model's licence is unknown to this repo, and Mixamo animations are free to use in projects but their terms restrict redistributing the raw animation files as a standalone asset; the baked glb is a derivative, committed to a private repo. Verify before any public release.
- Skinned mesh cost: 66 joints, ~21k verts; one extra shadow pass draw at levels 0-1. Perf comparison is relative only (software GL here).
