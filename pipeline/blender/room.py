# Builds one finished room from data/map.json and exports it for the game.
#
#   blender --background --factory-startup --python pipeline/blender/room.py -- --room sculpture
#
# Working space is the game's: x across the building, y up, z = the map's y. Lengths are metres.
# A finished room owns its floor, its ceiling, the inner face of each of its walls and its half of every door
# reveal. The grey-box keeps the other half until the neighbour is finished too.
#
# State, Dec 11: shell only (floor, wall faces with openings and reveals, ceiling with skylight wells, skirting,
# dado rail, cornice), first UV set in metres. Still to come: door surrounds, glazing bars and glass, smooth
# shading on curved mouldings, scanned materials, the second UV set, the light bake, furniture.
import bpy, hashlib, json, math, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = {'room': 'sculpture', 'out': os.path.join(ROOT, 'public', 'rooms')}
for i in range(0, len(argv) - 1, 2):
    opt[argv[i].lstrip('-')] = argv[i + 1]

for ob in list(bpy.data.objects):   # the start-up scene's cube, lamp and camera
    bpy.data.objects.remove(ob, do_unlink=True)

M = json.load(open(os.path.join(ROOT, 'data', 'map.json')))
RID = opt['room']
ROOM = next(r for r in M['rooms'] if r['id'] == RID)
T = M['wall']            # half the thickness of a wall
CEIL = ROOM['ceil']
WELL = 0.9               # depth of a skylight well above the ceiling


def inside(x, z):
    return any(x0 < x < x1 and z0 < z < z1 for x0, z0, x1, z1 in ROOM['rects'])


def runs():
    """Every straight stretch of this room's boundary: o ('h' runs along x, 'v' along z), at, lo, hi,
    side (+1 when the room lies on the larger side of the line), and how each end turns ('in' or 'out')."""
    xs, zs = set(), set()
    for x0, z0, x1, z1 in ROOM['rects']:
        xs.update((x0, x1)); zs.update((z0, z1))
    X, Z = sorted(xs), sorted(zs)
    out = []
    e = 0.01
    for o, lines, cuts in (('h', Z, X), ('v', X, Z)):
        for at in lines:
            cur = None
            for i in range(len(cuts) - 1):
                m = (cuts[i] + cuts[i + 1]) / 2
                a = inside(m, at - e) if o == 'h' else inside(at - e, m)
                b = inside(m, at + e) if o == 'h' else inside(at + e, m)
                if a == b:
                    cur = None
                    continue
                side = 1 if b else -1
                if cur and cur['side'] == side and cur['hi'] == cuts[i]:
                    cur['hi'] = cuts[i + 1]
                else:
                    cur = {'o': o, 'at': at, 'lo': cuts[i], 'hi': cuts[i + 1], 'side': side}
                    out.append(cur)
    for r in out:
        for end, s in (('lo', r['lo'] - e), ('hi', r['hi'] + e)):
            p = (s, r['at'] + r['side'] * e) if r['o'] == 'h' else (r['at'] + r['side'] * e, s)
            r[end + '_turn'] = 'out' if inside(*p) else 'in'
    return out


class Shell:
    """Collects quads by material. Every quad has its own four corners, so a hard edge stays hard."""

    def __init__(self):
        self.parts = {}

    def quad(self, mat, pts, uvs, want):
        a, b, c = pts[0], pts[1], pts[3]
        u = (b[0] - a[0], b[1] - a[1], b[2] - a[2]); v = (c[0] - a[0], c[1] - a[1], c[2] - a[2])
        n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
        if n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0:
            pts, uvs = pts[::-1], uvs[::-1]
        p = self.parts.setdefault(mat, {'v': [], 'uv': [], 'f': []})
        k = len(p['v'])
        p['v'] += pts; p['uv'] += uvs; p['f'].append((k, k + 1, k + 2, k + 3))


    def box(self, mat, x0, y0, z0, x1, y1, z1, skip=''):
        """An axis-aligned block. skip: letters of faces to leave out, from 'x', 'X', 'y', 'Y', 'z', 'Z' (capital = the far side)."""
        dx, dy, dz = x1 - x0, y1 - y0, z1 - z0
        faces = {
            'x': ([(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], [(0, 0), (dz, 0), (dz, dy), (0, dy)], (-1, 0, 0)),
            'X': ([(x1, y0, z0), (x1, y0, z1), (x1, y1, z1), (x1, y1, z0)], [(0, 0), (dz, 0), (dz, dy), (0, dy)], (1, 0, 0)),
            'y': ([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], [(0, 0), (dx, 0), (dx, dz), (0, dz)], (0, -1, 0)),
            'Y': ([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], [(0, 0), (dx, 0), (dx, dz), (0, dz)], (0, 1, 0)),
            'z': ([(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0)], [(0, 0), (dx, 0), (dx, dy), (0, dy)], (0, 0, -1)),
            'Z': ([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 0), (dx, 0), (dx, dy), (0, dy)], (0, 0, 1)),
        }
        for k, (pts, uvs, want) in faces.items():
            if k not in skip:
                self.quad(mat, pts, uvs, want)


S = Shell()


def P(r, s, d, h):
    """A point on run r: s along it, d out from the wall face into the room, h up."""
    w = r['at'] + r['side'] * (T + d)
    return (s, h, w) if r['o'] == 'h' else (w, h, s)


def N(r, d=1.0, h=0.0, s=0.0):
    """A direction on run r: d into the room, h up, s along."""
    return (s, h, r['side'] * d) if r['o'] == 'h' else (r['side'] * d, h, s)


def ends(r, d=0.0):
    """Where a strip that stands d out from the wall face starts and stops, mitred into the corners."""
    lo = r['lo'] + (T + d if r['lo_turn'] == 'in' else -(T + d))
    hi = r['hi'] - (T + d if r['hi_turn'] == 'in' else -(T + d))
    return lo, hi


def openings(r):
    ops = []
    for d in M['doors']:
        if d['wall'] != r['o'] or abs((d['y'] if r['o'] == 'h' else d['x']) - r['at']) > 1e-6:
            continue
        c = d['x'] if r['o'] == 'h' else d['y']
        if r['lo'] < c < r['hi']:
            ops.append({'a': c - d['w'] / 2, 'b': c + d['w'] / 2, 'head': M['arch_h'] if d['kind'] == 'arch' else M['door_h'], 'd': d})
    return sorted(ops, key=lambda o: o['a'])


def wall_face(r, mat='wall'):
    lo, hi = ends(r)
    cur = lo
    def piece(s0, s1, h0, h1):
        if s1 - s0 < 1e-6 or h1 - h0 < 1e-6:
            return
        S.quad(mat, [P(r, s0, 0, h0), P(r, s1, 0, h0), P(r, s1, 0, h1), P(r, s0, 0, h1)], [(s0, h0), (s1, h0), (s1, h1), (s0, h1)], N(r))
    for o in openings(r):
        piece(cur, o['a'], 0, CEIL)
        piece(o['a'], o['b'], o['head'], CEIL)
        # this room's half of the reveal: two jambs and the soffit, from the wall face back to the middle of the wall
        for s, sign in ((o['a'], 1), (o['b'], -1)):
            S.quad('reveal', [P(r, s, -T, 0), P(r, s, 0, 0), P(r, s, 0, o['head']), P(r, s, -T, o['head'])], [(0, 0), (T, 0), (T, o['head']), (0, o['head'])], N(r, 0, 0, sign))
        S.quad('reveal', [P(r, o['a'], -T, o['head']), P(r, o['b'], -T, o['head']), P(r, o['b'], 0, o['head']), P(r, o['a'], 0, o['head'])], [(o['a'], 0), (o['b'], 0), (o['b'], T), (o['a'], T)], N(r, 0, -1))
        cur = o['b']
    piece(cur, hi, 0, CEIL)


def strip(r, mat, profile, s0=None, s1=None, cap0=False, cap1=False):
    """Runs a moulding along run r. profile: (out, height) points from the bottom up, the room on the +out side.
    Ends left as None are mitred into the room's corners; given ends are cut square (and closed when capped)."""
    run = 0.0
    for (d0, h0), (d1, h1) in zip(profile, profile[1:]):
        a0, b0 = (s0, s0) if s0 is not None else (ends(r, d0)[0], ends(r, d1)[0])
        a1, b1 = (s1, s1) if s1 is not None else (ends(r, d0)[1], ends(r, d1)[1])
        ln = math.hypot(d1 - d0, h1 - h0)
        want = N(r, h1 - h0, -(d1 - d0))
        if ln < 1e-9 or a1 - a0 < 1e-6:
            continue
        S.quad(mat, [P(r, a0, d0, h0), P(r, a1, d0, h0), P(r, b1, d1, h1), P(r, b0, d1, h1)], [(a0, run), (a1, run), (b1, run + ln), (b0, run + ln)], want)
        run += ln
    for s, on, sign in ((s0, cap0, -1), (s1, cap1, 1)):
        if s is None or not on:
            continue
        # close the cut end with a fan of quads back to the wall face
        for (d0, h0), (d1, h1) in zip(profile, profile[1:]):
            if abs(h1 - h0) < 1e-9:
                continue
            S.quad(mat, [P(r, s, 0, h0), P(r, s, d0, h0), P(r, s, d1, h1), P(r, s, 0, h1)], [(0, h0), (d0, h0), (d1, h1), (0, h1)], N(r, 0, 0, sign))


def skirting():
    return [(0.06, 0.0), (0.06, 0.26), (0.045, 0.30), (0.02, 0.32), (0.0, 0.34)]


def dado():
    return [(0.0, 0.98), (0.03, 1.0), (0.045, 1.03), (0.045, 1.07), (0.02, 1.09), (0.0, 1.11)]


def cornice(top):
    p = [(0.0, top - 0.58), (0.03, top - 0.55), (0.03, top - 0.48), (0.06, top - 0.45)]
    for k in range(1, 9):   # the cove
        a = math.radians(90 * k / 8)
        p.append((0.30 - 0.24 * math.cos(a), top - 0.45 + 0.31 * math.sin(a)))
    return p + [(0.30, top - 0.12), (0.34, top - 0.10), (0.34, top - 0.05), (0.40, top - 0.03), (0.40, top)]


SURROUND = 0.28   # width kept clear beside an opening for its surround

for r in runs():
    wall_face(r)
    strip(r, 'trim', cornice(CEIL))
    cuts = [(o['a'] - SURROUND, o['b'] + SURROUND) for o in openings(r)]
    for prof in (skirting(), dado()):
        if not cuts:
            strip(r, 'trim', prof)
            continue
        strip(r, 'trim', prof, None, cuts[0][0], False, True)
        for (a0, b0), (a1, b1) in zip(cuts, cuts[1:]):
            strip(r, 'trim', prof, b0, a1, True, True)
        strip(r, 'trim', prof, cuts[-1][1], None, True, False)

# floor and ceiling, the ceiling split around the skylights
holes = [m for m in M['moon'] if m['room'] == RID and (m['name'] == 'Skylight' or 'roof' in m['name'])]
for x0, z0, x1, z1 in ROOM['rects']:
    S.quad('floor', [(x0, 0, z0), (x1, 0, z0), (x1, 0, z1), (x0, 0, z1)], [(x0, z0), (x1, z0), (x1, z1), (x0, z1)], (0, 1, 0))
    xs = sorted({x0, x1, *[v for h in holes for v in (h['x0'], h['x1']) if x0 < v < x1]})
    zs = sorted({z0, z1, *[v for h in holes for v in (h['y0'], h['y1']) if z0 < v < z1]})
    for i in range(len(xs) - 1):
        for j in range(len(zs) - 1):
            cx, cz = (xs[i] + xs[i + 1]) / 2, (zs[j] + zs[j + 1]) / 2
            if any(h['x0'] < cx < h['x1'] and h['y0'] < cz < h['y1'] for h in holes):
                continue
            S.quad('ceiling', [(xs[i], CEIL, zs[j]), (xs[i + 1], CEIL, zs[j]), (xs[i + 1], CEIL, zs[j + 1]), (xs[i], CEIL, zs[j + 1])],
                   [(xs[i], zs[j]), (xs[i + 1], zs[j]), (xs[i + 1], zs[j + 1]), (xs[i], zs[j + 1])], (0, -1, 0))
for h in holes:
    a, b, c, d = h['x0'], h['x1'], h['y0'], h['y1']
    top = CEIL + WELL
    for p0, p1, want in (((a, c), (b, c), (0, 0, 1)), ((b, c), (b, d), (-1, 0, 0)), ((b, d), (a, d), (0, 0, -1)), ((a, d), (a, c), (1, 0, 0))):
        ln = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
        S.quad('well', [(p0[0], CEIL, p0[1]), (p1[0], CEIL, p1[1]), (p1[0], top, p1[1]), (p0[0], top, p0[1])], [(0, 0), (ln, 0), (ln, WELL), (0, WELL)], want)

# the glazing at the top of each well: an iron frame, heavier bars across the short way, lighter bars between.
# The bars are real, so the moon throws their grid on the floor.
PANE = 0.58
for h in holes:
    a, b, c, d = h['x0'], h['x1'], h['y0'], h['y1']
    top = CEIL + WELL
    S.box('iron', a, top - 0.14, c, b, top, c + 0.09, 'Yz')
    S.box('iron', a, top - 0.14, d - 0.09, b, top, d, 'YZ')
    S.box('iron', a, top - 0.14, c + 0.09, a + 0.09, top, d - 0.09, 'YxzZ')
    S.box('iron', b - 0.09, top - 0.14, c + 0.09, b, top, d - 0.09, 'YXzZ')
    long_x = (b - a) >= (d - c)
    u0, u1, v0, v1 = (a, b, c, d) if long_x else (c, d, a, b)     # u runs the long way
    nu, nv = max(2, round((u1 - u0) / PANE)), max(2, round((v1 - v0) / PANE))
    for k in range(1, nu):          # bars across the short way; every third one is a heavy rib
        u = u0 + (u1 - u0) * k / nu
        w, t = (0.045, 0.16) if k % 3 == 0 else (0.02, 0.07)
        if long_x:
            S.box('iron', u - w, top - t, c + 0.09, u + w, top, d - 0.09, 'YzZ')
        else:
            S.box('iron', a + 0.09, top - t, u - w, b - 0.09, top, u + w, 'YxX')
    for k in range(1, nv):          # light bars the long way
        v = v0 + (v1 - v0) * k / nv
        if long_x:
            S.box('iron', a + 0.09, top - 0.06, v - 0.018, b - 0.09, top, v + 0.018, 'YxX')
        else:
            S.box('iron', v - 0.018, top - 0.06, c + 0.09, v + 0.018, top, d - 0.09, 'YzZ')
    S.quad('glass', [(a, top - 0.02, c), (b, top - 0.02, c), (b, top - 0.02, d), (a, top - 0.02, d)], [(a, c), (b, c), (b, d), (a, d)], (0, -1, 0))

# the night sky seen through the glass: one plain sheet above the room, wide enough for the flattest view up a well.
# It casts no shadow in the game and ends the air above the roof.
if holes:
    x0 = min(r[0] for r in ROOM['rects']) - 14; z0 = min(r[1] for r in ROOM['rects']) - 14
    x1 = max(r[2] for r in ROOM['rects']) + 14; z1 = max(r[3] for r in ROOM['rects']) + 14
    y = CEIL + WELL + 2.5
    S.quad('sky', [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [(0, 0), (1, 0), (1, 1), (0, 1)], (0, -1, 0))

# into Blender (x, y up, z) -> (x, -z, y), one object per material
COLOUR = {'floor': (0.30, 0.28, 0.25, 1), 'wall': (0.62, 0.58, 0.50, 1), 'trim': (0.70, 0.67, 0.60, 1), 'ceiling': (0.66, 0.63, 0.57, 1), 'reveal': (0.55, 0.52, 0.46, 1), 'well': (0.60, 0.58, 0.54, 1), 'iron': (0.05, 0.05, 0.05, 1), 'glass': (0.6, 0.7, 0.8, 1), 'sky': (0.05, 0.07, 0.12, 1)}
report = {'room': RID, 'parts': {}}
for name, p in sorted(S.parts.items()):
    me = bpy.data.meshes.new(f'{RID}_{name}')
    me.from_pydata([(x, -z, y) for x, y, z in p['v']], [], p['f'])
    uv = me.uv_layers.new(name='UVMap')
    flat = []
    for lp in me.loops:
        flat += p['uv'][lp.vertex_index]
    uv.data.foreach_set('uv', flat)
    me.validate(); me.update()
    mat = bpy.data.materials.new(f'{RID}_{name}')
    mat.use_nodes = True
    mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = COLOUR.get(name, (0.5, 0.5, 0.5, 1))
    me.materials.append(mat)
    ob = bpy.data.objects.new(f'{RID}_{name}', me)
    bpy.context.scene.collection.objects.link(ob)
    report['parts'][name] = {'quads': len(p['f']), 'corners': len(p['v'])}

os.makedirs(opt['out'], exist_ok=True)
path = os.path.join(opt['out'], f'{RID}.glb')
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True, export_texcoords=True, export_normals=True, export_materials='EXPORT')
report['file'] = os.path.relpath(path, ROOT)
report['bytes'] = os.path.getsize(path)
report['sha256'] = hashlib.sha256(open(path, 'rb').read()).hexdigest()
# the game reads data/rooms.json to know which rooms are finished and where their files are
if os.path.abspath(opt['out']) == os.path.join(ROOT, 'public', 'rooms'):
    index_path = os.path.join(ROOT, 'data', 'rooms.json')
    index = json.load(open(index_path)) if os.path.exists(index_path) else {}
    index[RID] = {'file': f'rooms/{RID}.glb', 'bytes': report['bytes'], 'sha256': report['sha256'], 'parts': sorted(S.parts)}
    json.dump(index, open(index_path, 'w'), indent=1, sort_keys=True)
report['runs'] = [{k: r[k] for k in ('o', 'at', 'lo', 'hi', 'side', 'lo_turn', 'hi_turn')} for r in runs()]
print('ROOM ' + json.dumps(report))

# --preview out.png: a quick look at the shapes under one plain lamp (a check of the build, never a look)
if opt.get('preview'):
    from mathutils import Vector
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = int(opt.get('samples', 24))
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = int(opt.get('w', 960)), int(opt.get('h', 540))
    sc.render.image_settings.file_format = 'PNG'
    sc.view_settings.view_transform = 'Standard'
    eye = [float(v) for v in opt.get('eye', '17.6,1.65,37.3').split(',')]
    aim = [float(v) for v in opt.get('aim', '6,2.6,33').split(',')]
    cam = bpy.data.cameras.new('cam')
    cam.lens_unit = 'FOV'
    cam.angle = math.radians(float(opt.get('fov', 80)))
    co = bpy.data.objects.new('cam', cam)
    co.location = (eye[0], -eye[2], eye[1])
    co.rotation_euler = (Vector((aim[0] - eye[0], -(aim[2] - eye[2]), aim[1] - eye[1]))).to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(co)
    sc.camera = co
    x0, z0, x1, z1 = ROOM['rects'][0]
    for i, (fx, fz, watts) in enumerate(((0.5, 0.5, 900), (0.85, 0.8, 500))):
        lamp = bpy.data.lights.new(f'lamp{i}', 'POINT')
        lamp.energy = watts
        lamp.shadow_soft_size = 0.3
        lo = bpy.data.objects.new(f'lamp{i}', lamp)
        lo.location = (x0 + (x1 - x0) * fx, -(z0 + (z1 - z0) * fz), CEIL * 0.55)
        sc.collection.objects.link(lo)
    sc.world = bpy.data.worlds.new('w')
    sc.world.use_nodes = True
    sc.world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.25, 0.35, 0.6, 1)
    sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.6
    for ob in bpy.data.objects:
        if ob.name.endswith('_glass') or ob.name.endswith('_sky'):
            ob.hide_render = True
    sc.render.filepath = os.path.abspath(opt['preview'])
    bpy.ops.render.render(write_still=True)
    print('PREVIEW ' + sc.render.filepath)
