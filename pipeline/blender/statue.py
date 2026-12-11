# The scanned sculptures: the statues on the Sculpture court's pedestals and the plaster bust (noise maker N19).
#
#   blender --background --factory-startup --python pipeline/blender/statue.py -- [--ids venus_milo,niobid] [--index-only 1]
#
# Reads the scans listed in pipeline/assets/statues.json (fetched into assets/src/statues/ by pipeline/assets/commons.mjs;
# plaster casts scanned by SMK, public domain, see ASSETS.md) and makes each into a model the game can stand in a room:
#   - upright as scanned, scaled to its height here, its foot point at the middle of its base
#   - thinned to a number of triangles the film can draw, shaded smooth
#   - a first UV set in thirds of a metre, laid on from the side each face looks toward (the scans have none)
#   - the wear of an old cast in its vertex colours: grime in the folds, dust on what faces up, stains, a darker foot
# Writes public/statues/<id>.glb and lists them in data/statues.json, in the same form as data/props.json, with the
# place each one stands. A statue is a model of its own, lit from the air of its room like a loose prop.
# --index-only 1 writes the index again from the files that exist (for a change of place or turn alone).
import bpy, sys, os, json, math, hashlib, time
import numpy as np
from mathutils import Vector, noise
from mathutils.bvhtree import BVHTree

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = {argv[i][2:]: argv[i + 1] for i in range(0, len(argv) - 1, 2)}
M = json.load(open(os.path.join(ROOT, 'data', 'map.json')))
LIST = {it['id']: it for it in json.load(open(os.path.join(ROOT, 'pipeline', 'assets', 'statues.json')))['items']}
PEDESTAL_TOP = 0.9      # the court's stone pedestals, built by room.py
BUST_TOP = 1.10         # the turned pedestal of noise maker N19, built by room.py (prop_bust_pedestal)

# Where each scan stands. height: the figure's own height in metres, a little under the size of the marble it was
# cast from, so each stands near life size on its 0.9 m pedestal and under the 3.0 m of the Statue.
# on: the pedestal it stands on (data/map.json). faces: the map point it looks toward. front: where the scan's own
# front points in its file, as a turn about the upright from +z (degrees, anticlockwise seen from above).
STAND = {
    'venus_milo':       {'height': 1.74, 'tris': 80000, 'on': 'plinth5', 'faces': (20.0, 34.8), 'front': 0},
    'john_baptist':     {'height': 1.62, 'tris': 80000, 'on': 'plinth2', 'faces': (8.2, 35.2), 'front': 0},
    'niobid':           {'height': 1.50, 'tris': 80000, 'on': 'plinth6', 'faces': (6.0, 36.0), 'front': 0},
    'polyhymnia':       {'height': 1.60, 'tris': 80000, 'on': 'plinth0', 'faces': (10.0, 34.8), 'front': 0},
    'francis':          {'height': 1.62, 'tris': 80000, 'on': 'plinth1', 'faces': (8.2, 35.0), 'front': 0},
    'gabriel':          {'height': 1.70, 'tris': 80000, 'on': 'plinth3', 'faces': (14.6, 35.0), 'front': 0},
    'runner':           {'height': 1.50, 'tris': 80000, 'on': 'plinth4', 'faces': (14.6, 35.0), 'front': 0},
    'bust_man':         {'height': 0.58, 'tris': 50000, 'out': 'plaster_bust', 'piece': 'bust',
                         'at': {'code': 'N19', 'room': 'sculpture', 'x': 18.4, 'z': 34.8, 'y': BUST_TOP}, 'faces': (16.0, 35.4), 'front': 0},
}
FIT = 0.84              # the widest a figure's base may be on a 0.9 m pedestal top
RAYS, REACH = 24, 0.16  # the grime in the folds: rays cast from each point, and how far they look (metres)
GRAIN = 3.0             # the plaster scan is laid on this many times finer than on a wall, so its grain suits a cast seen close


def place_of(sid, st):
    """Where the game stands this model: its foot point on the map, and its turn so the scan's front faces `faces`."""
    if 'at' in st:
        at = dict(st['at'])
    else:
        f = next(q for q in M['furn'] if q.get('id') == st['on'])
        at = {'code': st['on'], 'room': f['room'], 'x': round((f['x0'] + f['x1']) / 2, 3), 'z': round((f['y0'] + f['y1']) / 2, 3), 'y': PEDESTAL_TOP}
    want = math.degrees(math.atan2(st['faces'][0] - at['x'], st['faces'][1] - at['z']))
    at['rot'] = round((want - st['front'] + 180) % 360 - 180, 1)
    return at


def build(sid, st):
    t0 = time.time()
    src = os.path.join(ROOT, 'assets', 'src', 'statues', sid + '.stl')
    out_id = st.get('out', sid)
    piece = st.get('piece', 'figure')
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for me in list(bpy.data.meshes):
        bpy.data.meshes.remove(me)
    bpy.ops.wm.stl_import(filepath=src)
    ob = bpy.context.selected_objects[0]
    bpy.context.view_layer.objects.active = ob
    me = ob.data
    raw = len(me.polygons)
    # scale to the wanted height, the foot point under the middle of the base (the lowest thirtieth of the figure)
    n = len(me.vertices)
    co = np.empty(n * 3, dtype=np.float64); me.vertices.foreach_get('co', co); co = co.reshape(n, 3)
    lo, hi = co.min(0), co.max(0)
    s = st['height'] / (hi[2] - lo[2])
    base = co[co[:, 2] < lo[2] + (hi[2] - lo[2]) / 30]
    if 'on' in st:     # the base must fit the pedestal top; an arm, a wing or flying cloth may reach past it
        s = min(s, FIT / max(base[:, 0].max() - base[:, 0].min(), base[:, 1].max() - base[:, 1].min()))
    cx, cy = (base[:, 0].min() + base[:, 0].max()) / 2, (base[:, 1].min() + base[:, 1].max()) / 2
    co = (co - np.array([cx, cy, lo[2]])) * s
    me.vertices.foreach_set('co', co.reshape(-1)); me.update()
    # thin it
    if raw > st['tris']:
        mod = ob.modifiers.new('thin', 'DECIMATE')
        mod.ratio = st['tris'] / raw
        bpy.ops.object.modifier_apply(modifier=mod.name)
    me = ob.data
    fixed = me.validate()          # a scan can carry a few faces with no area: drop them before anything is counted
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.update()
    n = len(me.vertices)
    co = np.empty(n * 3, dtype=np.float64); me.vertices.foreach_get('co', co); co = co.reshape(n, 3)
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
    # grime in the folds: how much of the half-space over each point is shut in by the figure itself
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
    # one pass of smoothing along the edges takes the speckle of so few rays away
    ne = len(me.edges)
    ev = np.empty(ne * 2, dtype=np.int32); me.edges.foreach_get('vertices', ev); ev = ev.reshape(ne, 2)
    acc = shut.copy(); cnt = np.ones(n)
    np.add.at(acc, ev[:, 0], shut[ev[:, 1]]); np.add.at(acc, ev[:, 1], shut[ev[:, 0]])
    np.add.at(cnt, ev[:, 0], 1); np.add.at(cnt, ev[:, 1], 1)
    shut = acc / cnt
    grime = np.clip((shut - 0.06) / 0.36, 0, 1)
    dust = np.clip((nr[:, 2] - 0.45) / 0.5, 0, 1) ** 1.5
    top = co[:, 2].max()
    foot = np.clip(1 - co[:, 2] / (0.3 * top), 0, 1)
    stain = np.empty(n)
    for i in range(n):
        p = Vector(co[i])
        stain[i] = noise.noise(p * 2.6 + Vector((7.3, 1.9, 4.1))) * 0.65 + noise.noise(p * 9.0 + Vector((2.2, 8.4, 5.7))) * 0.35
    stain = np.clip((stain + 0.10) / 0.45, 0, 1)
    fleck = np.empty(n)
    for i in range(n):
        fleck[i] = noise.noise(Vector(co[i]) * 34.0 + Vector((3.1, 6.6, 9.2)))
    fleck = np.clip(fleck * 1.6 + 0.2, 0, 1)
    one = np.ones((n, 3))
    c = one + (np.array([0.30, 0.245, 0.185]) - one) * (grime * 0.92)[:, None]            # brown grime shut in the folds
    c *= one + (np.array([0.78, 0.69, 0.54]) - one) * (stain * 0.7)[:, None]              # yellowed stains
    c *= one + (np.array([0.78, 0.75, 0.70]) - one) * (fleck * 0.45)[:, None]             # small flecks of dirt, so no patch is clean
    c *= one + (np.array([0.62, 0.60, 0.57]) - one) * (dust * 0.8)[:, None]               # grey dust on what faces up
    c *= one + (np.array([0.72, 0.68, 0.62]) - one) * (foot * 0.5)[:, None]               # a darker, handled foot
    col = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
    col.data.foreach_set('color', np.concatenate([c, np.ones((n, 1))], 1).reshape(-1))
    me.color_attributes.active_color = col
    me.color_attributes.render_color_index = 0
    mat = bpy.data.materials.new(f'{out_id}__{piece}__cast')
    mat.use_nodes = True
    nt = mat.node_tree
    vc = nt.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Color'
    nt.links.new(vc.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
    me.materials.clear(); me.materials.append(mat)
    ob.name = me.name = f'{out_id}__{piece}__cast'
    out_dir = os.path.join(ROOT, 'public', 'statues')
    os.makedirs(out_dir, exist_ok=True)
    path = os.path.join(out_dir, out_id + '.glb')
    kw = dict(filepath=path, export_format='GLB', export_yup=True, export_apply=True, export_texcoords=True, export_normals=True, export_materials='EXPORT')
    try:
        bpy.ops.export_scene.gltf(export_vertex_color='ACTIVE', **kw)
    except TypeError:
        bpy.ops.export_scene.gltf(**kw)
    blo, bhi = co.min(0), co.max(0)
    fact = {'tris': int(sum(t - 2 for t in ptot)), 'raw_tris': raw, 'height': round(float(bhi[2]), 4),
            'box': [[round(float(blo[0]), 4), 0.0, round(float(-bhi[1]), 4)], [round(float(bhi[0]), 4), round(float(bhi[2]), 4), round(float(-blo[1]), 4)]],
            'grime_mean': round(float(grime.mean()), 4), 'colour_mean': [round(float(q), 3) for q in c.mean(0)], 'mended': bool(fixed), 'seconds': round(time.time() - t0, 1)}
    print('STATUE ' + json.dumps(dict(fact, id=out_id, bytes=os.path.getsize(path))))
    return fact


index_path = os.path.join(ROOT, 'data', 'statues.json')
index = json.load(open(index_path)) if os.path.exists(index_path) else {}
want = opt['ids'].split(',') if opt.get('ids') else list(STAND)
for sid in want:
    st = STAND[sid]
    out_id = st.get('out', sid)
    piece = st.get('piece', 'figure')
    path = os.path.join(ROOT, 'public', 'statues', out_id + '.glb')
    if opt.get('index-only'):
        if out_id not in index or not os.path.exists(path):
            continue
        fact = {k: index[out_id][k] for k in ('tris', 'raw_tris', 'height', 'box')}
    else:
        fact = build(sid, st)
        fact = {k: fact[k] for k in ('tris', 'raw_tris', 'height', 'box')}
    it = LIST[sid]
    index[out_id] = dict(fact, file=f'statues/{out_id}.glb', bytes=os.path.getsize(path), sha256=hashlib.sha256(open(path, 'rb').read()).hexdigest(),
                         pieces=[piece], parts=[f'{piece}__cast'], stand_ins=[], place=[place_of(sid, st)],
                         source={'what': it['name'], 'smk': it['smk'], 'page': it['page'], 'licence': 'public domain (scan released by SMK under CC0)'},
                         recipe={'tool': 'Blender ' + bpy.app.version_string,
                                 'command': 'blender --background --factory-startup --python pipeline/blender/statue.py -- --ids ' + sid,
                                 'inputs': ['pipeline/blender/statue.py', 'pipeline/assets/statues.json', f'assets/src/statues/{sid}.stl (sha1 {it["sha1"]})', 'data/map.json']})
json.dump(dict(sorted(index.items())), open(index_path, 'w'), indent=1, ensure_ascii=False)
print('INDEX ' + ' '.join(sorted(index)))
