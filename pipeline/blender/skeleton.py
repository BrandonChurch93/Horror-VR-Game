# The mounted skeleton for the dais of the Great Hall, from a museum's own scan of a mounted woolly mammoth.
#
#   blender --background --factory-startup --python pipeline/blender/skeleton.py -- [--copies film,play] [--tris-play 12000] [--out out/dir]
#
# Reads the scan listed in pipeline/assets/skeleton.json (fetched into assets/src/statues/mammoth.glb by
# pipeline/assets/smithsonian.mjs; CC0, see ASSETS.md) and refuses a file whose SHA-256 is not the one locked there.
# Makes two copies of it, each a model the game can stand in a room, in the form of the casts of statue.py:
#   - ONE scale factor, the same on all three axes and for both copies, taken from the boxes MEASURED (the scan as it
#     is in the file, and each copy once thinned, since thinning moves the outermost points by a millimetre or two) and
#     the limits of the fit (below); nothing is stretched, bent or moved against anything else
#   - upright as scanned; turned about the upright so the head points to +x (east on the map at turn 0); its foot point
#     under the middle of its box, at the height of its lowest point
#   - the points the file split for its UV seams joined again, so thinning cannot open a crack; then thinned
#     (Blender's Decimate, collapse), shaded smooth
#   - a first UV set in thirds of a metre, laid on from the side each face looks toward, as the casts have it
#   - the tone of old bone and its wear in the vertex colours: grime where the bone is shut in, dust on what faces
#     up, stains, flecks. The two pictures the source file carries (a normal map, an occlusion map) are not taken over.
# The part is named <id>__skeleton__cast: it wears the casts' surface (`cast` in data/materials.json), which takes its
# tone from the vertex colours. A surface of its own would need a line in data/materials.json.
# Writes public/statues/mammoth.glb (Film) and public/statues/mammoth_play.glb (Play) and their record,
# pipeline/assets/skeleton-built.json: the factor, the box of the scan, and for each copy its triangles, bytes, hash,
# box, the fit, and how far it lies from the scan. It writes nothing under data/ and no room file: the place of the
# piece is the Great Hall's (pipeline/blender/rooms/hall.py). With --out the copies go elsewhere and no record is written.
# Nothing random: Decimate is deterministic for a given Blender version, and the files carry no date.
import bpy, bmesh, sys, os, json, math, hashlib, time
import numpy as np
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = {argv[i][2:]: argv[i + 1] for i in range(0, len(argv) - 1, 2)}
IT = next(it for it in json.load(open(os.path.join(ROOT, 'pipeline', 'assets', 'skeleton.json')))['items'] if it['id'] == 'mammoth')
SRC = os.path.join(ROOT, 'assets', 'src', 'statues', 'mammoth.glb')

# The fit, as the Great Hall's builder measured its dais (bundle rooms-c-27; the brief of Dec 14, 2026):
HIGH = 3.1                  # at most this high over the top of the dais
LOW_CUT = 1.40              # everything below this height ...
LOW_BOX = (6.48, 3.48)      # ... inside this length and width (inside the rope posts)
TOP_BOX = (6.8, 3.8)        # everything above it inside this length and width (the dais itself)
# The two copies. Film: in the size class of the casts (statue.py: 80,000 triangles, 2.1 to 3.9 MB a file; this piece
# takes more bytes a triangle than a cast, so 75,000 keep it under the largest cast). Play: the lightest at which no
# rib and no tusk breaks (MEASURED and looked at on Dec 14, 2026; the tries are in the record).
COPIES = {'film': {'tris': 75000, 'file': 'mammoth.glb'},
          'play': {'tris': int(opt.get('tris-play', 12000)), 'file': 'mammoth_play.glb'}}
RAYS, REACH = 24, 0.16      # the grime: rays cast from each point, and how far they look (metres), as for the casts
GRAIN = 3.0                 # the surface is laid on this many times finer than on a wall, as for the casts
BONE = np.array([0.80, 0.70, 0.54])     # the tone of old bone, over the casts' pale surface


def sha256(path):
    return hashlib.sha256(open(path, 'rb').read()).hexdigest()


def read_scan():
    """The scan as one mesh with its seams joined: points (Blender's frame, z up), faces, and the box as it is in the file."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=SRC)
    obs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    assert len(obs) == 1, 'the scan is expected to be one mesh'
    ob = obs[0]
    bpy.context.view_layer.objects.active = ob
    ob.select_set(True)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    me = ob.data
    # what the file carries for its own pictures is not taken over: its UV set, its material, its stored normals
    while me.uv_layers:
        me.uv_layers.remove(me.uv_layers[0])
    for name in [a.name for a in me.attributes if a.name == 'custom_normal' or a.name.startswith('sharp')]:
        me.attributes.remove(me.attributes[name])
    me.materials.clear()
    bm = bmesh.new(); bm.from_mesh(me)
    before = len(bm.verts)
    bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-6)
    bm.to_mesh(me); bm.free(); me.update()
    return ob, before


def points(me):
    n = len(me.vertices)
    co = np.empty(n * 3, dtype=np.float64); me.vertices.foreach_get('co', co)
    return co.reshape(n, 3)


def pieces_and_open_edges(me):
    """How many separate pieces the mesh is, and how many of its edges lie on one face only."""
    n = len(me.vertices)
    parent = list(range(n))
    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]; a = parent[a]
        return a
    ne = len(me.edges)
    ev = np.empty(ne * 2, dtype=np.int32); me.edges.foreach_get('vertices', ev); ev = ev.reshape(ne, 2)
    for a, b in ev:
        ra, rb = find(int(a)), find(int(b))
        if ra != rb:
            parent[ra] = rb
    count = {}
    for p in me.polygons:
        for k in p.edge_keys:
            count[k] = count.get(k, 0) + 1
    return len({find(i) for i in range(n)}), sum(1 for v in count.values() if v == 1)


def fit_of(co):
    """The fit of a finished copy (its own frame: x length, y width, z up, metres)."""
    lo, hi = co.min(0), co.max(0)
    low = co[co[:, 2] < LOW_CUT]; top = co[co[:, 2] >= LOW_CUT]
    half = lambda part, ax: float(np.abs(part[:, ax]).max()) if len(part) else 0.0
    f = {'height': round(float(hi[2]), 4), 'length': round(float(hi[0] - lo[0]), 4), 'width': round(float(hi[1] - lo[1]), 4),
         'below_1.40': [round(2 * half(low, 0), 4), round(2 * half(low, 1), 4)],
         'above_1.40': [round(2 * half(top, 0), 4), round(2 * half(top, 1), 4)]}
    f['ok'] = bool(hi[2] <= HIGH and abs(lo[2]) < 1e-6 and f['below_1.40'][0] <= LOW_BOX[0] and f['below_1.40'][1] <= LOW_BOX[1]
                   and f['above_1.40'][0] <= TOP_BOX[0] and f['above_1.40'][1] <= TOP_BOX[1])
    return f


def thinned(tris):
    """The scan thinned to `tris` triangles, at the size of the scan: the object, the scan's own points, what was mended."""
    ob, split = read_scan()
    me = ob.data
    raw = sum(len(p.vertices) - 2 for p in me.polygons)
    co = points(me)
    if raw > tris:
        mod = ob.modifiers.new('thin', 'DECIMATE')
        mod.decimate_type = 'COLLAPSE'
        mod.ratio = tris / raw
        mod.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier=mod.name)
    fixed = ob.data.validate()
    return ob, co, split, raw, fixed


def the_factor():
    """The scan's box as it is in the file, and the one factor: the largest the fit allows for the scan and for both
    copies once thinned, cut (never rounded up) to four places."""
    ob, split = read_scan()
    me = ob.data
    co = points(me)
    size = co.max(0) - co.min(0)                       # Blender's frame: x across, y along (the head at -y), z up
    scan = {'file_axes': 'the file is in metres with y up: x across (width), y up (HEIGHT), z along (length), the head toward +z',
            'width': round(float(size[0]), 4), 'height': round(float(size[2]), 4), 'length': round(float(size[1]), 4),
            'tris': sum(len(p.vertices) - 2 for p in me.polygons), 'points_in_file': split, 'points_joined': len(co)}
    scan['pieces'], scan['open_edges'] = pieces_and_open_edges(me)
    boxes = [size]
    for kind, spec in COPIES.items():
        t = points(thinned(spec['tris'])[0].data)
        boxes.append(t.max(0) - t.min(0))
        scan['height_thinned_' + kind] = round(float(boxes[-1][2]), 4)
    big = np.max(np.array(boxes), 0)
    limits = {'height': HIGH / big[2], 'length': LOW_BOX[0] / big[1], 'width': LOW_BOX[1] / big[0]}
    return scan, limits, math.floor(min(limits.values()) * 1e4) / 1e4


def build(kind, spec, out_dir, factor):
    t0 = time.time()
    ob, co, split, raw, fixed = thinned(spec['tris'])
    me = ob.data
    lo, hi = co.min(0), co.max(0)
    thin = points(me)
    # how far the thinned copy lies from the scan: from each point of the scan to the nearest place on the copy
    tree = BVHTree.FromPolygons([tuple(p) for p in thin], [tuple(p.vertices) for p in me.polygons])
    far = np.array([tree.find_nearest(Vector(p))[3] for p in co]) * factor
    # the factor, the turn (the head from -y to +x) and the foot point (the middle of the scan's box, its lowest point)
    mid = (lo + hi) / 2
    t = thin - np.array([mid[0], mid[1], lo[2]])
    co = np.stack([-t[:, 1], t[:, 0], t[:, 2]], 1) * factor
    co[:, 2] -= co[:, 2].min()                         # the copy's own lowest point stands on the dais
    me.vertices.foreach_set('co', co.reshape(-1)); me.update()
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.update()
    n = len(me.vertices)
    co = points(me)
    nr = np.empty(n * 3, dtype=np.float64); me.vertices.foreach_get('normal', nr); nr = nr.reshape(n, 3)
    nl = len(me.loops)
    lv = np.empty(nl, dtype=np.int32); me.loops.foreach_get('vertex_index', lv)
    npoly = len(me.polygons)
    pn = np.empty(npoly * 3, dtype=np.float64); me.polygons.foreach_get('normal', pn); pn = pn.reshape(npoly, 3)
    ptot = np.empty(npoly, dtype=np.int32); me.polygons.foreach_get('loop_total', ptot)
    # first UV set, in metres: each face takes the side view it looks toward most
    ln = np.repeat(pn, ptot, axis=0)
    lc = co[lv]
    ax = np.abs(ln).argmax(1)
    u = np.where(ax == 0, lc[:, 1], lc[:, 0])
    v = np.where(ax == 2, lc[:, 1], lc[:, 2])
    uv = me.uv_layers.new(name='UVMap')
    uv.data.foreach_set('uv', (np.stack([u, v], 1) * GRAIN).reshape(-1))
    # grime where the bone is shut in: how much of the half-space over each point is closed by the skeleton itself
    tree = BVHTree.FromPolygons([tuple(p) for p in co], [tuple(p.vertices) for p in me.polygons])
    k = np.arange(RAYS) + 0.5
    r = np.sqrt(k / RAYS); ph = k * 2.399963229728653            # an even spread over the half-space, the same every run
    dx, dy, dz = r * np.cos(ph), r * np.sin(ph), np.sqrt(1 - r * r)
    up = np.where(np.abs(nr[:, 2:3]) < 0.9, np.array([[0.0, 0.0, 1.0]]), np.array([[1.0, 0.0, 0.0]]))
    t1 = np.cross(up, nr); t1 /= np.maximum(np.linalg.norm(t1, axis=1, keepdims=True), 1e-9)
    t2 = np.cross(nr, t1)
    shut = np.zeros(n)
    start = co + nr * 0.0015
    for j in range(RAYS):
        d = t1 * dx[j] + t2 * dy[j] + nr * dz[j]
        for i in range(n):
            hit = tree.ray_cast(start[i], d[i], REACH)
            if hit[0] is not None:
                shut[i] += 1.0 - hit[3] / REACH
    shut /= RAYS
    ne = len(me.edges)
    ev = np.empty(ne * 2, dtype=np.int32); me.edges.foreach_get('vertices', ev); ev = ev.reshape(ne, 2)
    acc = shut.copy(); cnt = np.ones(n)
    np.add.at(acc, ev[:, 0], shut[ev[:, 1]]); np.add.at(acc, ev[:, 1], shut[ev[:, 0]])
    np.add.at(cnt, ev[:, 0], 1); np.add.at(cnt, ev[:, 1], 1)
    shut = acc / cnt
    grime = np.clip((shut - 0.10) / 0.45, 0, 1)
    dust = np.clip((nr[:, 2] - 0.45) / 0.5, 0, 1) ** 1.5
    stain = np.empty(n); fleck = np.empty(n)
    for i in range(n):
        p = Vector(co[i])
        stain[i] = noise.noise(p * 2.6 + Vector((7.3, 1.9, 4.1))) * 0.65 + noise.noise(p * 9.0 + Vector((2.2, 8.4, 5.7))) * 0.35
        fleck[i] = noise.noise(p * 34.0 + Vector((3.1, 6.6, 9.2)))
    stain = np.clip((stain + 0.10) / 0.45, 0, 1)
    fleck = np.clip(fleck * 1.6 + 0.2, 0, 1)
    one = np.ones((n, 3))
    c = np.tile(BONE, (n, 1))
    c *= one + (np.array([0.42, 0.33, 0.24]) - one) * (grime * 0.85)[:, None]             # brown grime where the bone is shut in
    c *= one + (np.array([0.80, 0.70, 0.56]) - one) * (stain * 0.6)[:, None]              # darker, yellowed stains
    c *= one + (np.array([0.80, 0.77, 0.72]) - one) * (fleck * 0.4)[:, None]              # small flecks, so no patch is clean
    c *= one + (np.array([0.78, 0.77, 0.75]) - one) * (dust * 0.6)[:, None]               # grey dust on what faces up
    col = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    col.data.foreach_set('color', np.concatenate([c, np.ones((n, 1))], 1).reshape(-1))
    me.color_attributes.active_color = col
    me.color_attributes.render_color_index = 0
    name = 'mammoth__skeleton__cast'
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Color'
    nt.links.new(vc.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    me.materials.clear(); me.materials.append(mat)
    ob.name = me.name = name
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, spec['file'])
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=False, export_yup=True, export_apply=True,
                              export_normals=True, export_texcoords=True, export_materials='EXPORT', export_vertex_color='ACTIVE',
                              export_all_vertex_colors=False, export_animations=False, export_cameras=False, export_lights=False, export_extras=False)
    blo, bhi = co.min(0), co.max(0)
    pieces, open_edges = pieces_and_open_edges(me)
    fact = {'file': 'statues/' + spec['file'], 'tris': int(sum(q - 2 for q in ptot)), 'points': n, 'bytes': os.path.getsize(path), 'sha256': sha256(path),
            # the game's frame: x east, y up, z south (Blender's -y)
            'box': [[round(float(blo[0]), 4), 0.0, round(float(-bhi[1]), 4)], [round(float(bhi[0]), 4), round(float(bhi[2]), 4), round(float(-blo[1]), 4)]],
            'fit': fit_of(co), 'pieces': pieces, 'open_edges': open_edges,
            'from_scan_mm': {'mean': round(float(far.mean()) * 1000, 2), 'p99': round(float(np.percentile(far, 99)) * 1000, 2), 'max': round(float(far.max()) * 1000, 2)},
            'colour_mean': [round(float(q), 3) for q in c.mean(0)], 'mended': bool(fixed), 'seconds': round(time.time() - t0, 1)}
    print('SKELETON ' + json.dumps(dict(fact, copy=kind, factor=factor)))
    return fact


if not os.path.exists(SRC) or sha256(SRC) != IT['sha256']:
    print('FAIL  assets/src/statues/mammoth.glb is missing or is not the file locked in pipeline/assets/skeleton.json: run node pipeline/assets/smithsonian.mjs')
    sys.exit(1)
out_dir = os.path.join(ROOT, opt['out']) if 'out' in opt else os.path.join(ROOT, 'public', 'statues')
want = opt['copies'].split(',') if 'copies' in opt else list(COPIES)
built = {}
scan, limits, factor = the_factor()
print('FACTOR ' + json.dumps({'factor': factor, 'limits': {k: round(float(v), 5) for k, v in limits.items()}, 'scan': scan}))
for kind in want:
    built[kind] = build(kind, COPIES[kind], out_dir, factor)
if not all(b['fit']['ok'] for b in built.values()):
    print('FAIL  a copy does not fit the dais')
    sys.exit(1)
if 'out' not in opt and want == list(COPIES):
    record = {
        'about': 'The built copies of the mounted skeleton for the dais of the Great Hall, written by pipeline/blender/skeleton.py. All numbers MEASURED by that script. Sizes in metres at the factor. The place of the piece is not here: the Great Hall sets it (pipeline/blender/rooms/hall.py).',
        'id': 'mammoth',
        'scan': dict(scan, file='assets/src/statues/mammoth.glb', sha256=IT['sha256'], bytes=IT['bytes']),
        'factor': factor,
        'factor_limits': {k: round(float(v), 5) for k, v in limits.items()},
        'factor_note': 'One factor on all three axes and for both copies: the smallest of the three limits, each taken from the largest box of the scan and of both copies once thinned, cut to four places. The height of %.1f m over the top of the dais binds.' % HIGH,
        'frame': 'x: length, the head toward +x (east on the map at turn 0). y: up, 0 at the lowest point (the top of the dais). z: width. The foot point is under the middle of the box.',
        'fit_limits': {'height_max': HIGH, 'below': LOW_CUT, 'below_box': list(LOW_BOX), 'above_box': list(TOP_BOX)},
        'part': 'skeleton__cast',
        'copies': {k: {q: v for q, v in b.items() if q != 'seconds'} for k, b in built.items()},
        'source': {'what': IT['name'], 'page': IT['page'], 'licence': 'CC0 (public domain), read at the source ' + IT['read']},
        'recipe': {'tool': 'Blender ' + bpy.app.version_string,
                   'command': 'blender --background --factory-startup --python pipeline/blender/skeleton.py',
                   'inputs': ['pipeline/blender/skeleton.py', 'pipeline/assets/skeleton.json', 'assets/src/statues/mammoth.glb (sha256 %s)' % IT['sha256']]},
    }
    path = os.path.join(ROOT, 'pipeline', 'assets', 'skeleton-built.json')
    json.dump(record, open(path, 'w'), indent=1, ensure_ascii=False)
    open(path, 'a').write('\n')
    print('RECORD pipeline/assets/skeleton-built.json')
print('PASS')
