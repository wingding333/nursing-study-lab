#!/usr/bin/env python3
"""Static scan "Blue Scrubs Nurse with Stethoscope" (restore50, CC BY 4.0; see ATTRIBUTION.md) -> rigged, animated assets/nurse.glb.
Usage (needs a venv with `pip install bpy numpy scipy`):  venv/bin/python -I tools/prep_blue_nurse.py SOURCE.glb assets/nurse.glb
The source is untrusted data: it is only parsed. Steps: join + weld + decimate to 36k triangles and keep the colour texture
(Blender); build a 13-bone skeleton in the scan's own walking pose; weight by nearest bone then smooth along the surface; bake
clips run (retargeted from tools/nurse_run_motion.json), jump and slide (posed here). The right arm holds the stethoscope and
is fused to the chest bone: freeing it would tear the scan.
Alternative rejected: Blender heat-map auto weights (would not let the stethoscope arm be pinned as simply)."""
import json, struct, sys, os, tempfile
import numpy as np
from scipy.spatial.transform import Rotation as R, Slerp
SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))

# ---------- 1. Blender: clean + decimate ----------
def decimate(tmp):
    import bpy, bmesh
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.abspath(SRC))
    ms = [o for o in bpy.data.objects if o.type == 'MESH']
    for o in bpy.data.objects: o.select_set(o in ms)
    bpy.context.view_layer.objects.active = ms[0]
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM'); bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for x in list(bpy.data.objects):
        if x != o: bpy.data.objects.remove(x)
    me = o.data
    while len(me.uv_layers) > 1: me.uv_layers.remove(me.uv_layers[-1])
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bm.to_mesh(me); bm.free()
    mod = o.modifiers.new('d', 'DECIMATE'); mod.ratio = 36000 / sum(len(p.vertices) - 2 for p in me.polygons)
    bpy.ops.object.modifier_apply(modifier='d')
    mat = o.data.materials[0]; nt = mat.node_tree
    bsdf = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED')
    img = next(l.from_node for l in nt.links if l.to_node == bsdf and l.to_socket.name == 'Base Color').image
    for n in list(nt.nodes):
        if n != bsdf and n.type != 'OUTPUT_MATERIAL': nt.nodes.remove(n)
    t = nt.nodes.new('ShaderNodeTexImage'); t.image = img; nt.links.new(t.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Emission Strength'].default_value = 0
    for i in list(bpy.data.images):
        if i != img: bpy.data.images.remove(i)
    bpy.ops.export_scene.gltf(filepath=tmp, export_format='GLB', export_image_format='WEBP', export_image_quality=82)

def read_glb(path):
    d = open(path, 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20+n]); b = d[28+n:]
    def acc(i):
        a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0)
        nc = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; dt = {5126: '<f4', 5123: '<u2', 5125: '<u4'}[a['componentType']]
        assert not v.get('byteStride') or v['byteStride'] == nc * np.dtype(dt).itemsize
        return np.frombuffer(b, dt, a['count'] * nc, o).reshape(a['count'], nc)
    P, N, U, I = [], [], [], []; base = 0
    for m in j['meshes']:
        for p in m['primitives']:
            P.append(acc(p['attributes']['POSITION'])); N.append(acc(p['attributes']['NORMAL'])); U.append(acc(p['attributes']['TEXCOORD_0']))
            I.append(acc(p['indices']).astype(np.uint32).ravel() + base); base += len(P[-1])
    v = j['bufferViews'][j['images'][0]['bufferView']]; img = b[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']]
    assert all(not any(k in x for k in ('matrix', 'rotation', 'scale', 'translation')) for x in j['nodes'])
    return np.concatenate(P).astype(float), np.concatenate(N), np.concatenate(U), np.concatenate(I), img

with tempfile.TemporaryDirectory() as td:
    tmp = os.path.join(td, 'dec.glb'); decimate(tmp); P, N, UV, IDX, IMG = read_glb(tmp)

# ---------- 2. skeleton in the scan pose (coordinates: y up, faces +z, origin at mid-height) ----------
A = lambda *v: np.array(v, float)
J = {'hips': A(.005, -.07, .01), 'spine': A(.01, .05, .015), 'chest': A(.01, .27, .02), 'neck': A(0, .61, .035), 'head': A(0, .69, .05),
     'lUpArm': A(.19, .52, -.02), 'lFore': A(.245, .20, -.055), 'lThigh': A(.085, -.10, 0), 'lShin': A(.150, -.44, .025), 'lFoot': A(.012, -.81, -.145),
     'rThigh': A(-.08, -.10, .01), 'rShin': A(-.062, -.45, .02), 'rFoot': A(-.02, -.82, 0)}
TIP = {'lFore': A(.265, -.12, .0), 'lFoot': A(.04, -.93, -.07), 'rFoot': A(.07, -.91, .12)}
BONES = list(J); BI = {b: i for i, b in enumerate(BONES)}
PARENT = {'hips': None, 'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck', 'lUpArm': 'chest', 'lFore': 'lUpArm',
          'lThigh': 'hips', 'lShin': 'lThigh', 'lFoot': 'lShin', 'rThigh': 'hips', 'rShin': 'rThigh', 'rFoot': 'rShin'}
CHILD = {'lUpArm': J['lFore'], 'lFore': TIP['lFore'], 'lThigh': J['lShin'], 'lShin': J['lFoot'], 'lFoot': TIP['lFoot'],
         'rThigh': J['rShin'], 'rShin': J['rFoot'], 'rFoot': TIP['rFoot']}

# ---------- 3. weights ----------
key, inv = np.unique(np.round(P, 5), axis=0, return_inverse=True); inv = inv.ravel(); V = key   # welded vertex graph
tri = inv[IDX.reshape(-1, 3)]
def seg(a, b):
    ab = b - a; t = np.clip((V - a) @ ab / (ab @ ab), 0, 1); return np.linalg.norm(V - a - t[:, None] * ab, axis=1)
SEG = [('hips', [(A(0, -.14, .01), J['spine'])], .15), ('spine', [(J['spine'], J['chest'])], .15), ('chest', [(J['chest'], A(0, .52, .02))], .16),
       ('head', [(A(0, .70, .04), A(0, .90, .04))], .12), ('lUpArm', [(J['lUpArm'], J['lFore'])], .062), ('lFore', [(J['lFore'], TIP['lFore'])], .052),
       ('lThigh', [(J['lThigh'], J['lShin'])], .090), ('lShin', [(J['lShin'], J['lFoot'])], .070), ('lFoot', [(J['lFoot'], TIP['lFoot'])], .075),
       ('rThigh', [(J['rThigh'], J['rShin'])], .090), ('rShin', [(J['rShin'], J['rFoot'])], .070), ('rFoot', [(J['rFoot'], TIP['rFoot'])], .075),
       # the stethoscope arm: its own label so smoothing treats it as one piece, then merged into the chest bone
       ('rArm', [(A(-.19, .52, -.02), A(-.265, .23, -.045)), (A(-.265, .23, -.045), A(-.05, .34, .20)), (A(-.05, .33, .22), A(-.01, .38, .23))], .062)]
S = np.stack([np.min([seg(a, b) for a, b in segs], axis=0) / r for _, segs, r in SEG], 1)
x, y, z = V.T; L = [s[0] for s in SEG]
def ban(names, mask):
    for nm in names: S[mask, L.index(nm)] = 1e9
LEGS = ['lThigh', 'lShin', 'lFoot', 'rThigh', 'rShin', 'rFoot']
ban(LEGS, y > -.09); ban(['chest', 'spine', 'head', 'rArm'], y < -.06); ban(['hips'], y < -.22)
ban(['lUpArm', 'lFore'], x < .165); ban(['rArm'], (x > -.14) & (z < .13)); ban(['rArm'], x > .045)
ban(['head'], y < .60); ban(['lFore'], y > .27); ban(['lUpArm'], y < .12)
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
def graph(t):
    e = np.concatenate([t[:, [0, 1]], t[:, [1, 2]], t[:, [2, 0]]]); e = np.concatenate([e, e[:, ::-1]])
    g = coo_matrix((np.linalg.norm(V[e[:, 0]] - V[e[:, 1]], axis=1) + 1e-6, (e[:, 0], e[:, 1])), shape=(len(V), len(V))).tocsr()
    return e, g
e, G = graph(tri)
# The scan's legs touch (crossed walking pose) and the left hand touches the hip. Decide which part each surface point belongs
# to by distance ALONG the surface from places where the parts are clearly apart, not by straight-line distance.
def contest(seed_a, seed_b):
    da = dijkstra(G, indices=np.flatnonzero(seed_a), min_only=True); db = dijkstra(G, indices=np.flatnonzero(seed_b), min_only=True)
    return da, db
band = (y > -.50) & (y < -.40)
dl, dr = contest(band & (x > .045), band & (x <= .045))
leg = y < -.22
left = np.where(np.isfinite(dl) | np.isfinite(dr), dl < dr, x > .02)
left = np.where(y < -.84, z < -.058, left)                                    # the two shoes touch at floor level
ban(['lThigh', 'lShin', 'lFoot'], leg & ~left); ban(['rThigh', 'rShin', 'rFoot'], leg & left)
# the left arm below the sleeve is bare: tell it from the scrubs it touches by texture colour
from PIL import Image
import io
tex = np.asarray(Image.open(io.BytesIO(IMG)).convert('RGB'), float)
col = np.zeros((len(V), 3)); cnt = np.zeros(len(V))
px = tex[(np.mod(UV[:, 1], 1) * (tex.shape[0] - 1)).astype(int), (np.mod(UV[:, 0], 1) * (tex.shape[1] - 1)).astype(int)]
np.add.at(col, inv, px); np.add.at(cnt, inv, 1); col /= cnt[:, None]
skinc = (col[:, 0] > col[:, 2] + 15) & (col[:, 0] > col[:, 1])
adj = (G > 0).astype(float); degA = np.maximum(1, np.asarray(adj.sum(1)).ravel())
sk = skinc.astype(float)
for _ in range(3): sk = .5 * sk + .5 * (adj @ sk) / degA
region = (y < .27) & (y > -.2) & (x > .16)
armish = region & (sk > .5)
ban([n for n in L if n != 'lFore' and n != 'lUpArm'], armish); ban(['lFore', 'lUpArm'], (y < .27) & ~armish)
lab = np.argmin(S, 1)
lab[(y > .665)] = L.index('head'); lab[(y > .575) & (z < -.015) & (np.abs(x) < .15)] = L.index('head')   # long hair at the back
# cut the triangles that glue different limbs together, so they can move apart
grp = np.array([{'lThigh': 1, 'lShin': 1, 'lFoot': 1, 'rThigh': 2, 'rShin': 2, 'rFoot': 2, 'lUpArm': 3, 'lFore': 3}.get(n, 0) for n in L])[lab]
# absorb stray patches (a few vertices of one limb labelled as another) before cutting
FIRST = {0: 'hips', 1: 'lShin', 2: 'rShin', 3: 'lFore'}
for _ in range(3):
    same = grp[e[:, 0]] == grp[e[:, 1]]
    _, cc = connected_components(coo_matrix((np.ones(same.sum()), (e[same, 0], e[same, 1])), shape=(len(V), len(V))), directed=False)
    size = np.bincount(cc)
    for c in np.flatnonzero(size < 150):
        m = cc == c; out = m[e[:, 0]] & ~m[e[:, 1]]
        if not out.any(): continue
        g = np.bincount(grp[e[out, 1]], minlength=4).argmax(); idx = np.flatnonzero(m)
        cand = [k for k, n in enumerate(L) if {'lThigh': 1, 'lShin': 1, 'lFoot': 1, 'rThigh': 2, 'rShin': 2, 'rFoot': 2, 'lUpArm': 3, 'lFore': 3}.get(n, 0) == g]
        for i in idx:
            best = min(cand, key=lambda k: min(np.linalg.norm(V[i] - (a + np.clip((V[i] - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1) * (b - a))) for a, b in SEG[k][1]))
            lab[i] = best; grp[i] = g
tg = grp[tri]
has = lambda g: (tg == g).any(1)
glued = (has(1) & has(2) & (V[tri][:, :, 1].max(1) < -.2)) | (has(3) & (has(1) | has(2))) | (has(3) & has(0) & (V[tri][:, :, 1].max(1) < .36))
removed = np.unique(tri[glued]); keep = ~glued; IDX = IDX.reshape(-1, 3)[keep].ravel(); tri = tri[keep]; e, G = graph(tri)
print('cut glued triangles', int(glued.sum()))
W = np.zeros((len(V), len(L))); W[np.arange(len(V)), lab] = 1
G.data[:] = 1
deg = np.maximum(1, np.asarray(G.sum(1)).ravel())
for _ in range(14): W = .5 * W + .5 * (G @ W) / deg[:, None]
W13 = np.zeros((len(V), len(BONES)))
for k, nm in enumerate(L): W13[:, BI['chest' if nm == 'rArm' else nm]] += W[:, k]
top = np.argsort(-W13, 1)[:, :4]; tw = np.take_along_axis(W13, top, 1); tw[tw < .01] = 0; tw /= tw.sum(1, keepdims=True)
JOINTS = top[inv].astype(np.uint16); WEIGHTS = tw[inv].astype(np.float32)
# cap the openings left by the cut (otherwise you can see through the hip and the side of the top when the arm swings away)
from collections import defaultdict
he = set()
for t in tri:
    for a, b in ((t[0], t[1]), (t[1], t[2]), (t[2], t[0])): he.add((a, b))
nxt = defaultdict(list)
for a, b in he:
    if (b, a) not in he: nxt[a].append(b)
cut_v = set(removed.tolist()); loops = []
while nxt:
    start = next(iter(nxt)); path = [start]; seen = {start: 0}
    while True:
        a = path[-1]
        if not nxt.get(a): nxt.pop(a, None); break
        b = nxt[a].pop()
        if not nxt[a]: del nxt[a]
        if b in seen:
            loops.append(path[seen[b]:]); del path[seen[b]+1:]
            for k in list(seen):
                if seen[k] > seen[b]: del seen[k]
            if len(path) == 1: break
            continue
        seen[b] = len(path); path.append(b)
first = np.zeros(len(V), int); first[inv[::-1]] = np.arange(len(inv))[::-1]
nP, nN, nU, nJ, nW, nI = [], [], [], [], [], []; base = len(P); filled = 0
blue_v = np.flatnonzero((col[:, 2] > col[:, 0] + 40) & (V[:, 1] > -.3) & (V[:, 1] < .4))
# a loop that runs from the arm onto the body is split per limb, so a cap never stretches between two parts
parts = [[i for i in lp if grp[i] == g] for lp in loops for g in sorted({grp[i] for i in lp})]
for lp in parts:
    lp = np.array(lp)
    if len(lp) < 3 or not cut_v.intersection(lp.tolist()) or V[lp, 1].max() > .5: continue
    if V[lp, 1].mean() < -.8: continue                           # shoes: a flat cap reads as a white tab
    want = skinc[lp] if grp[lp[0]] == 3 and V[lp, 1].mean() < .25 else ~skinc[lp] & (col[lp, 2] > col[lp, 0] + 20)
    pool = lp[want] if want.any() else (lp if grp[lp[0]] == 3 and V[lp, 1].mean() < .25 else blue_v)
    lum = col[pool].sum(1); uv = UV[first[pool[np.argsort(lum)[int(len(pool) * .7)]]]]
    c = V[lp].mean(0); nm = N[first[lp]].mean(0) + (c - A(.005, c[1], .01)) * 8; nm = nm / (np.linalg.norm(nm) or 1)
    wsum = W13[lp].mean(0); t4 = np.argsort(-wsum)[:4]; w4 = wsum[t4] / wsum[t4].sum()
    for i in lp:
        nP.append(V[i]); nN.append(nm); nU.append(uv); nJ.append(JOINTS[first[i]]); nW.append(WEIGHTS[first[i]])
    nP.append(c); nN.append(nm); nU.append(uv); nJ.append(t4.astype(np.uint16)); nW.append(w4.astype(np.float32))
    k = len(lp)
    for q in range(k): nI += [base + (q + 1) % k, base + q, base + k]
    base += k + 1; filled += 1
if nP:
    P = np.concatenate([P, nP]); N = np.concatenate([N, nN]).astype(np.float32); UV = np.concatenate([UV, nU]).astype(np.float32)
    JOINTS = np.concatenate([JOINTS, nJ]); WEIGHTS = np.concatenate([WEIGHTS, nW]); IDX = np.concatenate([IDX, np.array(nI, IDX.dtype)])
print('capped openings', filled)

# the hand rested against the hip, and the underarm is only seen once the arm swings: give skin-tinted scrub triangles there a
# flat scrub texel (their own vertices, so the atlas is not touched; repainting the fragmented atlas smeared onto the face)
ctr = V[tri].mean(1)
pinkish = col[:, 0] > col[:, 2] - 18
sel = (ctr[:, 0] > .07) & (ctr[:, 1] > -.34) & (ctr[:, 1] < .40) & (grp[tri] != 3).all(1) & pinkish[tri].any(1) & ((ctr[:, 2] < .07) | (ctr[:, 1] < 0))   # not the stethoscope
good = np.flatnonzero((x > .08) & (y > -.34) & (y < .1) & (grp == 1) & (col[:, 2] > col[:, 0] + 40))
good = good[np.argsort(col[good].sum(1))[len(good) // 2]]
kt = len(tri); fi = np.flatnonzero(sel); old = IDX[:kt * 3].reshape(-1, 3)[fi].ravel()
IDX = IDX.copy(); IDX.reshape(-1, 3)[fi] = (len(P) + np.arange(len(old))).reshape(-1, 3)
P = np.concatenate([P, P[old]]); N = np.concatenate([N, N[old]]); UV = np.concatenate([UV, np.tile(UV[first[good]], (len(old), 1))]).astype(np.float32)
JOINTS = np.concatenate([JOINTS, JOINTS[old]]); WEIGHTS = np.concatenate([WEIGHTS, WEIGHTS[old]])
print('repainted triangles', len(fi))

print('verts', len(P), 'tris', len(IDX) // 3)

# ---------- 4. clips ----------
I3 = R.identity()
def unit(v): v = np.asarray(v, float); return v / np.linalg.norm(v)
def swing(a, b):
    a, b = unit(a), unit(b); c = np.cross(a, b); s = np.linalg.norm(c); d = a @ b
    return I3 if s < 1e-8 else R.from_rotvec(c / s * np.arctan2(s, d))
BINDDIR = {b: unit(CHILD[b] - J[b]) for b in CHILD}
def damp(q, k): return Slerp([0, 1], R.concatenate([I3, q]))(k)

def fk(world, hips_pos):
    pos = {}; M = {}
    for b in BONES:
        p = PARENT[b]
        pos[b] = hips_pos if p is None else pos[p] + world[p].apply(J[b] - J[p])
        M[b] = (world[b], pos[b])
    return pos, M

def skin(world, pos):
    out = np.zeros_like(V)
    for i, b in enumerate(BONES):
        w = W13[:, i:i+1]
        if w.max() > 0: out += w * (world[b].apply(V - J[b]) + pos[b])
    return out / W13.sum(1, keepdims=True)

FLOOR = P[:, 1].min()
LEG = J['hips'][1] - FLOOR - .09
MO = json.load(open(os.path.join(HERE, 'nurse_run_motion.json')))
TORSO = {'hips': .6, 'spine': .55, 'chest': .55, 'neck': .35, 'head': .2}   # damped: long hair, hem and the pinned arm stay calm

def run_frame(f):
    w = {}
    for b in BONES:
        d = R.from_quat(MO['delta'][b][f])
        w[b] = damp(d, TORSO[b]) if b in TORSO else d * swing(BINDDIR[b], MO['restDir'][b])
    h = J['hips'] + np.array(MO['hips'][f]) * LEG * A(.5, 1, 0)
    return w, h

def pose(torso, head, dirs):
    """torso/head: forward pitch in degrees (positive leans toward +z); dirs: limb bone -> direction in model space."""
    w = {'hips': R.from_euler('x', torso * .7, degrees=True), 'spine': R.from_euler('x', torso * .9, degrees=True),
         'chest': R.from_euler('x', torso, degrees=True), 'neck': R.from_euler('x', (torso + head) / 2, degrees=True), 'head': R.from_euler('x', head, degrees=True)}
    for b in CHILD: w[b] = swing(BINDDIR[b], dirs[b])
    return w

def D(lt, ls, lf, rt, rs, rf, la, lfa):
    return dict(lThigh=lt, lShin=ls, lFoot=lf, rThigh=rt, rShin=rs, rFoot=rf, lUpArm=la, lFore=lfa)

# plain running jump: right knee drives up, left leg trails, left arm pumps; the game itself lifts the player
JUMP = [(0.0, pose(12, 4, D((.05, -.9, -.35), (0, -.8, -.6), (0, -.9, .3), (-.03, -.55, .8), (0, -1, 0), (0, -.45, .9), (.3, -.55, .75), (0, .3, 1))), 0),
        (0.45, pose(14, 2, D((.06, -.7, -.7), (0, -.15, -1), (0, -.9, -.35), (-.03, -.15, 1), (0, -1, .1), (0, -.5, .85), (.55, -.15, .8), (0, .75, .65))), 0),
        (1.0, pose(6, 0, D((.05, -.97, -.2), (0, -.9, -.4), (0, -.6, .75), (-.03, -.85, .5), (0, -1, -.05), (0, -.5, .85), (.35, -.9, .2), (.05, -.6, .8))), 0)]
# slide = a low duck-walk skid (a feet-first slide read as a body lying down from the chase camera); top ~.8 so it clears the bar
LOW = pose(80, -12, D((.5, .12, .86), (.05, -.45, -.9), (0, -.5, .85), (-.55, .08, .83), (-.05, -.45, -.9), (0, -.5, .85), (.85, -.15, -.5), (.6, -.1, -.8)))
MID = pose(30, -4, D((.2, -.65, .75), (0, -.9, -.4), (0, -.5, .85), (-.15, -.8, .6), (0, -.9, -.4), (0, -.5, .85), (.6, -.8, -.1), (.3, -.7, .4)))

def sample(keys, t):
    for (t0, a, _), (t1, b, _) in zip(keys, keys[1:]):
        if t0 <= t <= t1:
            u = (t - t0) / (t1 - t0)
            return {k: Slerp([0, 1], R.concatenate([a[k], b[k]]))(u) for k in a}
    return keys[-1][1]

def grounded(w, h):
    pos, _ = fk(w, h); return h + A(0, FLOOR - skin(w, pos)[:, 1].min(), 0)

clips = {}
frames = [run_frame(f) for f in range(len(MO['times']))]
low = min(skin(w, fk(w, h)[0])[:, 1].min() for w, h in frames)
clips['run'] = (MO['times'], [(w, h + A(0, FLOOR - low, 0)) for w, h in frames])
T = np.linspace(0, 1, 21)
hj = grounded(JUMP[0][1], J['hips'])
clips['jump'] = (list(T * 1.0), [(sample(JUMP, t), hj) for t in T])
SK = [(0, MID, 0), (.14, LOW, 0), (.80, LOW, 0), (1, MID, 0)]
clips['slide'] = (list(T * 1.0), [(w, grounded(w, J['hips'])) for w in (sample(SK, t) for t in T)])
for n, (tm, fr) in clips.items():
    hs = [skin(w, fk(w, h)[0]) for w, h in fr[::4]]
    print(n, 'frames', len(fr), 'low %.3f..%.3f' % (min(s[:, 1].min() - FLOOR for s in hs), max(s[:, 1].min() - FLOOR for s in hs)), 'top %.2f' % max(s[:, 1].max() - FLOOR for s in hs))

# ---------- 5. write glb: feet at y=0 in the bind pose ----------
shift = A(0, -FLOOR, 0)
bin_ = bytearray(); views = []; accs = []
def view(b, target=None):
    while len(bin_) % 4: bin_.append(0)
    v = {'buffer': 0, 'byteOffset': len(bin_), 'byteLength': len(b)}
    if target: v['target'] = target
    bin_.extend(b); views.append(v); return len(views) - 1
def add(arr, typ, ct, target=None, mm=False):
    a = {'bufferView': view(arr.tobytes(), target), 'componentType': ct, 'count': len(arr), 'type': typ}
    if mm: a['min'] = np.atleast_1d(arr.min(0)).tolist(); a['max'] = np.atleast_1d(arr.max(0)).tolist()
    accs.append(a); return len(accs) - 1
attrs = {'POSITION': add((P + shift).astype(np.float32), 'VEC3', 5126, 34962, True), 'NORMAL': add(N.astype(np.float32), 'VEC3', 5126, 34962),
         'TEXCOORD_0': add(UV.astype(np.float32), 'VEC2', 5126, 34962), 'JOINTS_0': add(JOINTS, 'VEC4', 5123, 34962), 'WEIGHTS_0': add(WEIGHTS, 'VEC4', 5126, 34962)}
ind = add(IDX.astype(np.uint16 if len(P) < 65535 else np.uint32), 'SCALAR', 5123 if len(P) < 65535 else 5125, 34963)
ibm = np.zeros((len(BONES), 16), np.float32)
for i, b in enumerate(BONES):
    m = np.eye(4); m[:3, 3] = -(J[b] + shift); ibm[i] = m.T.ravel()
ib = add(ibm, 'MAT4', 5126)
nodes = [{'name': b, 'translation': (J[b] - J[PARENT[b]] if PARENT[b] else J[b] + shift).tolist()} for b in BONES]
for b in BONES:
    if PARENT[b]: nodes[BI[PARENT[b]]].setdefault('children', []).append(BI[b])
nodes.append({'name': 'NurseMesh', 'mesh': 0, 'skin': 0})
anims = []
for name, (tm, fr) in clips.items():
    tin = add(np.array(tm, np.float32).reshape(-1, 1), 'SCALAR', 5126, mm=True); sm = []; ch = []
    def track(node, path, data, typ):
        sm.append({'input': tin, 'output': add(data.astype(np.float32), typ, 5126), 'interpolation': 'LINEAR'}); ch.append({'sampler': len(sm) - 1, 'target': {'node': node, 'path': path}})
    for b in BONES:
        q = np.array([((w[PARENT[b]].inv() * w[b]) if PARENT[b] else w[b]).as_quat() for w, _ in fr])
        for k in range(1, len(q)):
            if q[k] @ q[k-1] < 0: q[k] *= -1
        track(BI[b], 'rotation', q, 'VEC4')
    track(BI['hips'], 'translation', np.array([h + shift for _, h in fr]), 'VEC3')
    anims.append({'name': name, 'samplers': sm, 'channels': ch})
img = view(IMG)
gj = {'asset': {'version': '2.0', 'generator': 'tools/prep_blue_nurse.py', 'extras': {'title': 'Blue Scrubs Nurse with Stethoscope', 'author': 'restore50 (https://sketchfab.com/restore50)',
      'source': 'https://skfb.ly/pJpPO', 'license': 'CC-BY-4.0 (https://creativecommons.org/licenses/by/4.0/)', 'modified': 'decimated, textures reduced, skeleton and animations added'}},
      'extensionsUsed': ['EXT_texture_webp'], 'extensionsRequired': ['EXT_texture_webp'], 'scene': 0, 'scenes': [{'nodes': [0, len(BONES)]}], 'nodes': nodes,
      'meshes': [{'primitives': [{'attributes': attrs, 'indices': ind, 'material': 0}]}], 'skins': [{'joints': list(range(len(BONES))), 'inverseBindMatrices': ib, 'skeleton': 0}],
      'materials': [{'name': 'Scrubs', 'doubleSided': True, 'pbrMetallicRoughness': {'baseColorTexture': {'index': 0}, 'metallicFactor': 0, 'roughnessFactor': .82}}],
      'textures': [{'extensions': {'EXT_texture_webp': {'source': 0}}}], 'images': [{'bufferView': img, 'mimeType': 'image/webp'}],
      'animations': anims, 'accessors': accs, 'bufferViews': views}
while len(bin_) % 4: bin_.append(0)
gj['buffers'] = [{'byteLength': len(bin_)}]
js = json.dumps(gj, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
open(OUT, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(bin_)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(bin_), b'BIN\0') + bin_)
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
