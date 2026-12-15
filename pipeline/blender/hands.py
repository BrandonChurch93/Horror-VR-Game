# The two hands of the VR player (request R303 c): a pair of white cotton gloves, as a museum's staff wear to handle
# the pieces, each one mesh of one surface with a skeleton, so that the fingers close.
# Worn, not clean (the lead's mail 302, Dec 14): the old pair of a night guard, greyed, stained at the fingertips.
# The grey is the surface's own tint (data/materials.json, props, glove); the wear is two amounts at each point of
# the mesh (COLOR_0 in the file: how stained, how grimy), which src/world/hands.js turns into colour: see WEAR and
# `worn` below.
#   blender -t 1 --background --factory-startup --python pipeline/blender/hands.py
# writes public/hands/left.glb, public/hands/right.glb and the record data/hands.json (src/world/hands.js reads it).
# Nothing here is random: the same run gives the same bytes.
#
# The frame is the frame of the stand-in hands (src/xr/hands.js): the hand held as for a handshake. The fingers
# point along -z, y is up (the first finger on top, the thumb above it), x is to the right; the palm's middle is at
# the origin and the left hand's palm faces +x, the right hand's -x. The right hand is the left one mirrored in x.
# Sizes are an adult's hand in a thin glove; the knuckles, the fingers' heights and lengths are the stand-in's own,
# so the new hand reaches as far as the old one.
#
# The skeleton: `hand` and, for each of thumb, index, middle, ring and little, three bones `<finger>1` to `<finger>3`
# from the knuckle outward. Each lies along its finger. A finger closes by turning each of its bones about the line
# (its direction) x (the palm's facing); src/world/hands.js does that, by the angles of BEND below. The thumb's first
# bone turns the same way (it comes in front of the palm); its other two turn about -x, down across the fingers.
# Budget (STATED in the Play settings builder's note of Dec 14, 2:37 PM MT): one mesh and one surface a hand, at
# most 5,000 triangles, no shadow cast.
import bpy, bmesh, hashlib, json, math, os, sys
from mathutils import Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
OUT = os.path.join(ROOT, 'public', 'hands')
RECORD = os.path.join(ROOT, 'data', 'hands.json')
SURFACE = 'glove'            # data/materials.json, props
TILE = 0.05                  # metres of glove to one repeat of the cloth
BUDGET = 5000
# radians each bone of a finger turns when the finger is fully closed (a fist): knuckle, middle joint, end joint
BEND = {'finger': [1.45, 1.65, 1.10], 'thumb': [0.55, 0.80, 0.90]}
# a hand at rest is not flat: this much of BEND is there when nothing is pulled
REST = 0.12
# The wear. Each point of the mesh carries two amounts (COLOR_0 in the file: red and green, 0 none to 1 full):
# red, how stained the cloth is there, what the fingertips have picked up: full at the tip on the pad's side, gone
# by `reach` metres back from the tip, less on the finger's back (`back`); green, how grimy: the palm's own face
# and the hem of the cuff the most, and `all` of it everywhere (no part of an old glove is clean). src/world/hands.js turns the amounts into colour with the rooms' own grime picture
# (public/tex/grime), so a stain has a ragged edge and the cloth is uneven: `stain` and `grime` are what the cloth
# is multiplied by where the amount is full, `blotch` is how much darker the darkest patch of the cloth is than the
# lightest, `specks` how dark a speck is. `use`: how much of the stain each finger has (the first finger and the
# thumb do the most), and each hand: the right one holds the flashlight and does the work.
WEAR = {'stain': [0.15, 0.13, 0.11], 'reach': 0.040, 'back': 0.30, 'grime': [0.42, 0.39, 0.35], 'all': 0.45, 'blotch': 0.50, 'specks': 0.6,
        'use': {'thumb': 1.0, 'index': 1.0, 'middle': 0.9, 'ring': 0.75, 'little': 0.65}, 'hand': {'left': 0.85, 'right': 1.0}}

X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
KNUCKLE_Z = -0.045
# name, height of the knuckle, length, half width
FINGERS = [('index', 0.032, 0.070, 0.0094), ('middle', 0.011, 0.078, 0.0097), ('ring', -0.011, 0.072, 0.0090), ('little', -0.032, 0.058, 0.0080)]
THUMB = {'at': Vector((0.006, 0.026, 0.030)), 'dir': Vector((0.30, 0.38, -0.87)).normalized(), 'len': [0.044, 0.034, 0.029], 'r': [0.0150, 0.0112, 0.0100]}


class Shape:
    """Rings of points joined into tubes; each point carries its share of the bones (the left hand, in the frame above)."""
    def __init__(self):
        self.v, self.w, self.f, self.uv = [], [], [], []

    def ring(self, c, a, b, ra, rb, n, p=2.0, w=None):
        first = len(self.v)
        for k in range(n):
            t = 2 * math.pi * k / n
            cs, sn = math.cos(t), math.sin(t)
            u = math.copysign(abs(cs) ** (2 / p), cs)
            v = math.copysign(abs(sn) ** (2 / p), sn)
            self.v.append(c + a * (ra * u) + b * (rb * v))
            self.w.append(dict(w))
        return first

    def band(self, i, j, n, v0, v1, girth):
        for k in range(n):
            k1 = (k + 1) % n
            self.f.append([i + k, i + k1, j + k1, j + k])
            u0, u1 = k / n * girth / TILE, (k + 1) / n * girth / TILE
            self.uv.append([(u0, v0 / TILE), (u1, v0 / TILE), (u1, v1 / TILE), (u0, v1 / TILE)])

    def cap(self, i, n, at, w, v0, girth):
        tip = len(self.v)
        self.v.append(at)
        self.w.append(dict(w))
        for k in range(n):
            k1 = (k + 1) % n
            self.f.append([i + k, i + k1, tip])
            u0, u1 = k / n * girth / TILE, (k + 1) / n * girth / TILE
            self.uv.append([(u0, v0 / TILE), (u1, v0 / TILE), ((u0 + u1) / 2, (v0 + 0.004) / TILE)])

    def tube(self, stations, n, p=2.0, close=(True, True)):
        """stations: (centre, a, b, ra, rb, weights, distance along). Joined in order, a fan at each closed end."""
        rings = [self.ring(c, a, b, ra, rb, n, p, w) for c, a, b, ra, rb, w, s in stations]
        girth = 2 * math.pi * max((s[3] + s[4]) / 2 for s in stations)
        for q in range(len(rings) - 1):
            self.band(rings[q], rings[q + 1], n, stations[q][6], stations[q + 1][6], girth)
        if close[0]:
            self.cap(rings[0], n, stations[0][0], stations[0][5], stations[0][6], girth)
        if close[1]:
            self.cap(rings[-1], n, stations[-1][0], stations[-1][5], stations[-1][6], girth)


def digit(S, name, at, d, a, b, lens, radii, flat, n, root):
    """One finger: three bones' worth of tube from `at` along `d`; a across (its width), b through (its thickness).
    radii: the half width at the root joint, the middle joint, the end joint and before the tip."""
    b1, b2, b3 = (f'{name}{i}' for i in (1, 2, 3))
    l1, l2, l3 = lens
    L = l1 + l2 + l3
    r0, r1, r2, r3 = radii
    e = 0.55 * r1
    st = [
        (-root,        r0 * 1.00, {'hand': 1.0}),
        (0.0,          r0 * 1.06, {'hand': 0.5, b1: 0.5}),
        (e,            r0 * 1.00, {'hand': 0.15, b1: 0.85}),
        (l1 * 0.5,     (r0 + r1) / 2 * 0.97, {b1: 1.0}),
        (l1 - e,       r1 * 1.00, {b1: 0.85, b2: 0.15}),
        (l1,           r1 * 1.07, {b1: 0.5, b2: 0.5}),
        (l1 + e,       r1 * 1.00, {b1: 0.15, b2: 0.85}),
        (l1 + l2 * 0.5, (r1 + r2) / 2 * 0.96, {b2: 1.0}),
        (l1 + l2 - e,  r2 * 1.00, {b2: 0.85, b3: 0.15}),
        (l1 + l2,      r2 * 1.05, {b2: 0.5, b3: 0.5}),
        (l1 + l2 + e,  r2 * 0.99, {b2: 0.15, b3: 0.85}),
        (L - 1.25 * r3, r3 * 1.00, {b3: 1.0}),
        (L - 0.60 * r3, r3 * 0.86, {b3: 1.0}),
        (L - 0.18 * r3, r3 * 0.52, {b3: 1.0}),
    ]
    S.tube([(at + d * s, a, b, r, r * flat, w, s) for s, r, w in st], n)
    # the rounded tip: the last fan's point stands out to the finger's full length
    S.v[-1] = at + d * L
    return {'bones': [(b1, at, at + d * l1), (b2, at + d * l1, at + d * (l1 + l2)), (b3, at + d * (l1 + l2), at + d * L)]}


def left_hand():
    S = Shape()
    lines = []
    bones = [('hand', None, Vector((0, 0, 0.055)), Vector((0, 0, 0.0)))]
    # the palm: wrist end to knuckle end; across is y, through is x
    palm = [(0.054, 0.0300, 0.0128, -0.002), (0.040, 0.0365, 0.0148, -0.001), (0.015, 0.0418, 0.0152, 0.0), (-0.015, 0.0432, 0.0146, 0.0),
            (-0.038, 0.0432, 0.0128, 0.0), (-0.048, 0.0410, 0.0100, 0.0)]
    S.tube([(Vector((0, cy, z)), Y, X, hw, ht, {'hand': 1.0}, 0.054 - z) for z, hw, ht, cy in palm], 20, 3.4)
    # the cuff of the glove, with a rolled hem; closed at its end (there is no arm in it)
    cuff = [(0.044, 0.0300, 0.0205), (0.062, 0.0305, 0.0208), (0.100, 0.0335, 0.0232), (0.106, 0.0350, 0.0247), (0.112, 0.0350, 0.0247), (0.116, 0.0330, 0.0228)]
    S.tube([(Vector((0, -0.002, z)), Y, X, hw, ht, {'hand': 1.0}, z) for z, hw, ht in cuff], 20, 2.4)
    for name, y, length, r in FINGERS:
        lens = [length * 0.44, length * 0.30, length * 0.26]
        made = digit(S, name, Vector((0, y, KNUCKLE_Z)), -Z, Y, X, lens, [r, r * 0.93, r * 0.86, r * 0.80], 0.92, 12, 0.012)
        bones += [(n, 'hand' if n.endswith('1') else n[:-1] + str(int(n[-1]) - 1), h, t) for n, h, t in made['bones']]
        lines.append((name, made['bones'][0][1], made['bones'][2][2], r))
    d = THUMB['dir']
    a = d.cross(X).normalized()
    b = a.cross(d).normalized()
    r = THUMB['r']
    made = digit(S, 'thumb', THUMB['at'], d, a, b, THUMB['len'], [r[0], r[1], r[2], r[2] * 0.92], 0.90, 12, 0.014)
    bones += [(n, 'hand' if n.endswith('1') else n[:-1] + str(int(n[-1]) - 1), h, t) for n, h, t in made['bones']]
    lines.append(('thumb', made['bones'][0][1], made['bones'][2][2], r[0]))
    return S, bones, lines


def worn(S, lines, name):
    """The two amounts at each point of the left hand's shape, for the hand `name` (the right one is its mirror,
    with less or more of it). lines: for each finger its name, the root and the tip of its middle line, its half width."""
    much = WEAR['hand'][name]
    step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(min(1.0, max(0.0, (x - a) / (b - a))))
    out = []
    for p in S.v:
        stain, finger = 0.0, False
        for fname, root, tip, r in lines:
            d = (tip - root).normalized()
            along = (p - root).dot(d)
            off = (p - root) - d * along
            if along < 0 or off.length > r * 1.6:
                continue                                    # not a point of this finger
            finger = True
            back = (tip - root).length - along              # metres from the tip
            pad = min(1.0, max(0.0, 0.5 + 0.5 * off.x / r)) # 1 on the palm's side of the finger, 0 on its back
            stain = max(stain, WEAR['use'][fname] * much * (1.0 - step(0.3 * WEAR['reach'], WEAR['reach'], back)) * (WEAR['back'] + (1 - WEAR['back']) * pad))
        grime = 0.0
        if not finger and -0.050 < p.z < 0.056:             # the palm's own face
            grime = much * 0.85 * step(0.004, 0.012, p.x)
        if p.z > 0.094:                                     # the hem of the cuff
            grime = max(grime, 0.9 * step(0.094, 0.106, p.z))
        grime = max(grime, much * WEAR['all'])              # the least there is anywhere
        out.append((round(min(1.0, stain), 4), round(grime, 4), 0.0))
    return out


def to_blender(p):          # the frame above (y up, -z forward) to Blender's (z up, +y forward); the export turns it back
    return Vector((p.x, -p.z, p.y))


def build(side):
    """side: +1 the left hand, -1 the right (mirrored in x)."""
    name = 'left' if side > 0 else 'right'
    S, bones, lines = left_hand()
    colours = worn(S, lines, name)
    flip = (lambda p: Vector((p.x * side, p.y, p.z)))
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bm = bmesh.new()
    uv = bm.loops.layers.uv.new('UVMap')
    col = bm.loops.layers.float_color.new('Color')
    vs = [bm.verts.new(to_blender(flip(p))) for p in S.v]
    for f, uvs in zip(S.f, S.uv):
        face = bm.faces.new([vs[i] for i in f])
        face.smooth = True
        for loop, t, i in zip(face.loops, uvs, f):
            loop[uv].uv = t
            loop[col] = (*colours[i], 1.0)
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    tris = sum(len(f.verts) - 2 for f in bm.faces)
    me = bpy.data.meshes.new(f'hand_{name}')
    bm.to_mesh(me)
    bm.free()
    me.color_attributes.active_color = me.color_attributes['Color']
    me.color_attributes.render_color_index = me.color_attributes.find('Color')
    mat = bpy.data.materials.new(f'hand__{SURFACE}')
    me.materials.append(mat)
    ob = bpy.data.objects.new(f'hand_{name}', me)
    bpy.context.scene.collection.objects.link(ob)
    for bone in bones:
        ob.vertex_groups.new(name=bone[0])
    for i, w in enumerate(S.w):
        for k, x in w.items():
            ob.vertex_groups[k].add([i], x, 'REPLACE')
    arm = bpy.data.armatures.new(f'bones_{name}')
    rig = bpy.data.objects.new(f'bones_{name}', arm)
    bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    for bname, parent, head, tail in bones:
        eb = arm.edit_bones.new(bname)
        eb.head, eb.tail = to_blender(flip(head)), to_blender(flip(tail))
        eb.roll = 0.0
        if parent:
            eb.parent = arm.edit_bones[parent]
            eb.use_connect = False
    bpy.ops.object.mode_set(mode='OBJECT')
    ob.parent = rig
    ob.modifiers.new('Armature', 'ARMATURE').object = rig
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, f'{name}.glb')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=False, export_texcoords=True, export_normals=True,
                              export_materials='EXPORT', export_skins=True, export_animations=False, export_vertex_color='ACTIVE',
                              export_all_vertex_colors=False, export_active_vertex_color_when_no_material=True)
    every = [flip(p) for p in S.v]
    box = [[round(min(p[i] for p in every), 4) for i in range(3)], [round(max(p[i] for p in every), 4) for i in range(3)]]
    return {'file': f'hands/{name}.glb', 'bytes': os.path.getsize(path), 'sha256': hashlib.sha256(open(path, 'rb').read()).hexdigest(),
            'triangles': tris, 'points': len(S.v), 'box': box}


facts = {s: build(1 if s == 'left' else -1) for s in ('left', 'right')}
for s, f in facts.items():
    if f['triangles'] > BUDGET:
        sys.exit(f'the {s} hand has {f["triangles"]} triangles, over the budget of {BUDGET}')
record = {
    'note': 'The two hands of the VR player (request R303 c). Made by pipeline/blender/hands.py; do not edit by hand. src/world/hands.js reads it.',
    'recipe': 'blender -t 1 --background --factory-startup --python pipeline/blender/hands.py',
    'frame': 'as the stand-in of src/xr/hands.js: fingers along -z, y up, the palm\'s middle at the origin; the left palm faces +x, the right -x',
    'surface': SURFACE, 'tile': TILE, 'budget': BUDGET,
    'bones': ['hand'] + [f'{n}{i}' for n in ('thumb', 'index', 'middle', 'ring', 'little') for i in (1, 2, 3)],
    'bend': BEND, 'rest': REST, 'wear': WEAR,
    'left': facts['left'], 'right': facts['right'],
}
with open(RECORD, 'w') as fh:
    json.dump(record, fh, indent=1)
    fh.write('\n')
print('HANDS', json.dumps({s: {k: f[k] for k in ('bytes', 'triangles', 'points', 'sha256')} for s, f in facts.items()}))
