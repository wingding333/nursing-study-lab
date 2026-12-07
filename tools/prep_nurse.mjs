// Asset pipeline: Sketchfab "Nurse Woman1" rigged glb + three Mixamo FBX clips -> assets/nurse.glb
// Usage: needs node_modules next to this file (symlink tools/node_modules -> a dir with @gltf-transform/{core,extensions,functions}, three@0.170, fflate, sharp; gitignored):
//   node tools/prep_nurse.mjs <in_dir> assets/nurse.glb
// Inputs (untrusted data files; parsed only, never executed): nurse glb + Running/Running_Slide/Running_Forward_Flip FBX.
import {NodeIO, Document} from '@gltf-transform/core';
import {ALL_EXTENSIONS, KHRMaterialsPBRSpecularGlossiness} from '@gltf-transform/extensions';
import {metalRough, prune, dedup, weld, getBounds} from '@gltf-transform/functions';
import sharp from 'sharp';
import * as THREE from 'three';
import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js';
import fs from 'fs';
import path from 'path';

const IN = process.argv[2] || '/home/claude/assets/in', OUT = process.argv[3] || 'nurse.glb';
const FILES = {glb: '10ad9fc1-nurse_surgical_rigged.glb', run: 'd8abc781-Running.fbx', slide: '403deca2-Running_Slide.fbx', jump: 'dae0eac2-Running_Forward_Flip.fbx'};
const DROP_MESH = (process.env.DROP || 'Masks002_Mask_0').split(',').filter(Boolean);   // surgical mask hides the face in a game that shows it
const FPS = 30;
globalThis.self = globalThis;

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const doc = await io.read(path.join(IN, FILES.glb));
const root = doc.getRoot();

/* ---------- 1. materials: spec-gloss -> metal-rough, stable names ---------- */
await doc.transform(metalRough());
const MAT_NAMES = {Body: 'Body', Bottom: 'Bottom', Glove: 'Glove', Hair: 'Hair', Mask: 'Mask', Shoes: 'Shoes', material: 'Hat', material_7: 'Top'};
for (const m of root.listMaterials()) { if (MAT_NAMES[m.getName()]) m.setName(MAT_NAMES[m.getName()]); }
for (const n of root.listNodes()) { if (n.getMesh() && DROP_MESH.includes(n.getMesh().getName())) { n.getMesh().listPrimitives().forEach(p => p.dispose()); n.getMesh().dispose(); n.setMesh(null); n.setSkin(null); } }
// meshes drawn through the shared Body material: Body, Eyelashes, Eyes (one atlas)
const matCfg = {Body: {mode: 'MASK'}, Hair: {mode: 'MASK'}, Glove: {mode: 'OPAQUE'}};
for (const m of root.listMaterials()) {
  const c = matCfg[m.getName()]; m.setAlphaMode(c ? c.mode : 'OPAQUE'); if (c && c.mode === 'MASK') m.setAlphaCutoff(0.5);
  m.setDoubleSided(m.getName() === 'Hair');
  m.setMetallicFactor(0); m.setRoughnessFactor(m.getName() === 'Shoes' ? 0.55 : m.getName() === 'Hair' ? 0.6 : 0.78);
  m.setMetallicRoughnessTexture(null); m.setNormalTexture(null); m.setOcclusionTexture(null); m.setEmissiveTexture(null);
  m.setBaseColorFactor([1, 1, 1, 1]);
  for (const e of ['KHR_materials_specular', 'KHR_materials_ior']) m.setExtension(e, null);   // left behind by metalRough; constants below replace them
}

for (const e of root.listExtensionsUsed()) if (/specular|ior/i.test(e.extensionName)) e.dispose();   // metalRough leaves these (and their textures) behind

// clothes sit slightly inside the body skin in places (thighs, back): inflate them along normals so skin does not poke through
const INFLATE = {Tops002_Top_0: 0.018, Bottoms002_Bottom_0: 0.013, Gloves002_Glove_0: 0.003, Shoes002_Shoes_0: 0.003, Hats002_Hat_0: 0.004};
for (const n of root.listNodes()) { const me = n.getMesh(); if (!me || !INFLATE[me.getName()]) continue; for (const p of me.listPrimitives()) { const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'); const a = [], b = [];
  for (let i = 0; i < P.getCount(); i++) { P.getElement(i, a); N.getElement(i, b); P.setElement(i, a.map((x, k) => x + b[k] * INFLATE[me.getName()])); } } }

/* ---------- 2. textures: downscale + WebP ---------- */
const MAXPX = {Body: 1024, Top: 1024, Bottom: 512, Hair: 1024, Hat: 512, Mask: 512, Shoes: 512, Glove: 512};
const GRAY = new Set(['Top', 'Bottom', 'Hat']);   // luminance-only so runtime scrub colour multiplies cleanly
for (const m of root.listMaterials()) {
  const t = m.getBaseColorTexture(); if (!t) continue;
  const px = MAXPX[m.getName()] || 512;
  let img = sharp(Buffer.from(t.getImage())).resize(px, px, {fit: 'inside', withoutEnlargement: true});
  if (GRAY.has(m.getName())) {
    const {data, info} = await img.ensureAlpha().raw().toBuffer({resolveWithObject: true});
    let sum = 0; for (let i = 0; i < data.length; i += 4) sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    const mean = sum / (data.length / 4), k = 215 / Math.max(1, mean);   // mean luminance -> ~0.84, so multiply tint stays near the chosen colour
    for (let i = 0; i < data.length; i += 4) { const l = Math.min(255, 100 + 0.62 * (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) * k); data[i] = data[i + 1] = data[i + 2] = l; }
    img = sharp(data, {raw: {width: info.width, height: info.height, channels: 4}});
  }
  const buf = await img.webp({quality: 80, alphaQuality: 90}).toBuffer();
  t.setImage(new Uint8Array(buf)).setMimeType('image/webp');
}
await doc.transform(prune(), dedup(), weld({tolerance: 1e-5}));
for (const t of root.listTextures()) if (t.getMimeType() !== 'image/webp') { /* leftover unused */ }
await doc.transform(prune());

/* ---------- 3. skeleton + animation baking ---------- */
const skin = root.listSkins()[0];
const nodes = root.listNodes();
// three mirror of the glTF hierarchy (rest local TRS) to get world-space rest rotations
const tn = new Map();
for (const n of nodes) { const o = new THREE.Object3D(); o.name = n.getName(); o.position.fromArray(n.getTranslation()); o.quaternion.fromArray(n.getRotation()); o.scale.fromArray(n.getScale()); tn.set(n, o); }
for (const n of nodes) { const p = n.getParentNode(); if (p && tn.has(p)) tn.get(p).add(tn.get(n)); }
const sceneRoots = root.getDefaultScene().listChildren(); const tRoot = new THREE.Group(); sceneRoots.forEach(n => tRoot.add(tn.get(n))); tRoot.updateMatrixWorld(true);

const base = nm => { if (/_\d{2,3}_\d$/.test(nm)) return null; const m = nm.match(/^(.+?)_(\d{2,3})$/); return m ? m[1] : (/^(_rootJoint|Object_|Sketchfab|RootNode|Nurse|8fa|HeadTop|.*_End$)/.test(nm) ? null : nm); };
const BASE2NODE = new Map();   // mixamo base name -> {node, obj}
for (const n of nodes) { const b = base(n.getName()); if (!b) continue; const key = b === 'Biped' ? 'Hips' : b; if (!BASE2NODE.has(key)) BASE2NODE.set(key, n); }
const hipsNode = BASE2NODE.get('Hips'); if (!hipsNode) throw new Error('no hips');

// bind-pose bounds of the skinned vertices in scene-world space (getBounds ignores skinning and mesh-node scale quirks)
const jointW = skin.listJoints().map(j => tn.get(j).matrixWorld);
const IBM = skin.getInverseBindMatrices().getArray();
const bounds = {min: [1e9, 1e9, 1e9], max: [-1e9, -1e9, -1e9]};
{ const M = new THREE.Matrix4(), A = new THREE.Matrix4(), v = new THREE.Vector3(), o = new THREE.Vector3();
  const skinM = jointW.map((w, i) => new THREE.Matrix4().multiplyMatrices(w, new THREE.Matrix4().fromArray(IBM, i * 16)));
  for (const n of nodes) { const me = n.getMesh(); if (!me) continue; for (const p of me.listPrimitives()) { const P = p.getAttribute('POSITION'), J = p.getAttribute('JOINTS_0'), W = p.getAttribute('WEIGHTS_0'); const jj = [], ww = [];
    for (let i = 0; i < P.getCount(); i++) { P.getElement(i, jj); const pos = jj.slice(); J.getElement(i, jj); const ji = jj.slice(); W.getElement(i, ww); o.set(0, 0, 0); v.fromArray(pos);
      for (let k = 0; k < 4; k++) if (ww[k] > 0) o.addScaledVector(v.clone().applyMatrix4(skinM[ji[k]]), ww[k]);
      for (let a = 0; a < 3; a++) { bounds.min[a] = Math.min(bounds.min[a], o.getComponent(a)); bounds.max[a] = Math.max(bounds.max[a], o.getComponent(a)); } } } } }
console.log('bind bounds', bounds.min.map(x => +x.toFixed(3)), bounds.max.map(x => +x.toFixed(3)));
const nurseH = bounds.max[1] - bounds.min[1];
const WQ = o => o.getWorldQuaternion(new THREE.Quaternion());
const restW = new Map(), restPos = new Map();
for (const [k, n] of BASE2NODE) { restW.set(k, WQ(tn.get(n))); }
const hipsWorld0 = tn.get(hipsNode).getWorldPosition(new THREE.Vector3());
const floorY = bounds.min[1];
const nurseHipsH = hipsWorld0.y - floorY;
console.log('nurse height', nurseH.toFixed(3), 'hips height above floor', nurseHipsH.toFixed(3), 'dropped meshes', DROP_MESH);

function loadFBX(p) { const b = fs.readFileSync(p); return new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength), ''); }
const buffer = root.listBuffers()[0];
const OPTS = {run: {loop: true, flat: false}, jump: {loop: false, rootY: 0.0}, slide: {loop: false, rootY: 1.0}};

function bake(name, file) {
  const g = loadFBX(path.join(IN, file)); const clip = g.animations.find(a => a.tracks.length);
  g.updateMatrixWorld(true);
  const smesh = []; g.traverse(o => { if (o.isSkinnedMesh) smesh.push(o); });
  const sk = smesh[0].skeleton;
  const sBone = new Map(); for (const b of sk.bones) { const k = b.name.replace(/^mixamorig:?/, ''); sBone.set(k, b); }
  const sRestW = new Map(); sk.bones.forEach((b, i) => { const m = sk.boneInverses[i].clone().invert(); sRestW.set(b.name.replace(/^mixamorig:?/, ''), new THREE.Quaternion().setFromRotationMatrix(m)); });
  const sHips = sBone.get('Hips'); const mixHipsH = (() => { const m = sk.boneInverses[sk.bones.indexOf(sHips)].clone().invert(); return new THREE.Vector3().setFromMatrixPosition(m).y; })();
  const m0 = sk.boneInverses[sk.bones.indexOf(sHips)].clone().invert(); const sHipsP0 = new THREE.Vector3().setFromMatrixPosition(m0);
  const ratio = nurseHipsH / mixHipsH;
  const mixer = new THREE.AnimationMixer(g); const act = mixer.clipAction(clip); act.play();
  let nFrames = Math.round(clip.duration * FPS) + 1; const times = [];
  const keys = [...BASE2NODE.keys()].filter(k => sBone.has(k));
  const outQ = new Map(keys.map(k => [k, []])); const outP = [];
  const tmpQ = new THREE.Quaternion(), tmpV = new THREE.Vector3();
  // parents resolved along the nurse hierarchy
  const parentKey = k => { let p = BASE2NODE.get(k).getParentNode(); while (p) { for (const [kk, nn] of BASE2NODE) if (nn === p) return kk; p = p.getParentNode(); } return null; };
  const order = keys.slice().sort((a, b) => depth(a) - depth(b)); function depth(k) { let d = 0, p = BASE2NODE.get(k).getParentNode(); while (p) { d++; p = p.getParentNode(); } return d; }
  const parentWorldRest = new THREE.Quaternion(), hipsParentW = new THREE.Matrix4();
  const hp = tn.get(hipsNode).parent; hp.updateWorldMatrix(true, false); hipsParentW.copy(hp.matrixWorld);
  const hipsParentInv = hipsParentW.clone().invert();
  let sy0 = null;
  for (let f = 0; f < nFrames; f++) {
    const t = Math.min(clip.duration, f / FPS); times.push(t); mixer.setTime(t); g.updateMatrixWorld(true);
    const wTarget = new Map();
    for (const k of order) {
      const sw = new THREE.Quaternion().setFromRotationMatrix(sBone.get(k).matrixWorld);   // animated source world rotation (matrixWorld is rotation+uniform scale)
      const delta = sw.clone().multiply(sRestW.get(k).clone().invert());
      const tw = delta.multiply(restW.get(k));
      wTarget.set(k, tw);
      const pk = parentKey(k); const pw = pk && wTarget.has(pk) ? wTarget.get(pk) : WQ(tn.get(BASE2NODE.get(k)).parent);
      outQ.get(k).push(pw.clone().invert().multiply(tw).normalize());
    }
    // hips translation (world, scaled), root motion removed in x/z unless asked
    const sp = new THREE.Vector3().setFromMatrixPosition(sHips.matrixWorld);
    const dy = (sp.y - sHipsP0.y) * ratio, dx = (sp.x - sHipsP0.x) * ratio;
    const wp = hipsWorld0.clone(); wp.y += dy * (name === 'jump' ? OPTS.jump.rootY : 1); wp.x += dx * 0.6;
    outP.push(wp.applyMatrix4(hipsParentInv).toArray());
  }
  // loop: drop duplicate last frame
  if (name === 'run') { const first = outQ.get('Hips')[0], last = outQ.get('Hips')[nFrames - 1]; if (Math.abs(first.dot(last)) > 0.999) { times.pop(); for (const a of outQ.values()) a.pop(); outP.pop(); nFrames--; } }
  const anim = doc.createAnimation(name);
  const tAcc = doc.createAccessor().setType('SCALAR').setArray(new Float32Array(times)).setBuffer(buffer);
  const mkSampler = (acc, interp = 'LINEAR') => doc.createAnimationSampler().setInput(tAcc).setOutput(acc).setInterpolation(interp);
  for (const k of keys) {
    const arr = new Float32Array(nFrames * 4); // enforce hemisphere continuity
    let prev = null; outQ.get(k).forEach((q, i) => { const qq = q.clone(); if (prev && prev.dot(qq) < 0) { qq.x *= -1; qq.y *= -1; qq.z *= -1; qq.w *= -1; } prev = qq; qq.toArray(arr, i * 4); });
    const acc = doc.createAccessor().setType('VEC4').setArray(arr).setBuffer(buffer);
    anim.addSampler(mkSampler(acc)); anim.addChannel(doc.createAnimationChannel().setTargetNode(BASE2NODE.get(k)).setTargetPath('rotation').setSampler(anim.listSamplers().at(-1)));
  }
  const pacc = doc.createAccessor().setType('VEC3').setArray(new Float32Array(outP.flat())).setBuffer(buffer);
  anim.addSampler(mkSampler(pacc)); anim.addChannel(doc.createAnimationChannel().setTargetNode(hipsNode).setTargetPath('translation').setSampler(anim.listSamplers().at(-1)));
  console.log(name, 'frames', nFrames, 'dur', times.at(-1).toFixed(3), 'bones', keys.length, 'ratio', ratio.toFixed(5));
}
bake('run', FILES.run); bake('jump', FILES.jump); bake('slide', FILES.slide);

await doc.transform(prune({keepLeaves: true}));
await io.write(OUT, doc);
console.log('wrote', OUT, fs.statSync(OUT).size, 'bytes');
