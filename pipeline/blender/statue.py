# The scanned sculptures: the plaster casts on the Sculpture court's pedestals and the plaster bust (noise maker N19).
#
#   blender --background --factory-startup --python pipeline/blender/statue.py -- [--ids john_baptist,gabriel] [--index-only 1]
#           [--size 2048] [--paint 0] [--python python3]
#
# Reads the scans listed in pipeline/assets/statues.json (fetched into assets/src/statues/ by pipeline/assets/commons.mjs;
# plaster casts scanned by SMK, public domain, see ASSETS.md) and makes each into a model the game can stand in a room:
#   - upright as scanned, scaled to its height here, its foot point at the middle of its base
#   - the game model: the scan thinned to a number of triangles the film can draw, shaded smooth, unwrapped (one UV set,
#     every part of the surface with its own place on one sheet: pipeline/casts/unwrap.py, xatlas)
#   - baked from the FULL scan onto that sheet (Cycles, on the processor): the relief as an object-space normal map,
#     how shut in each point is at arm's length (occlusion, for the room's soft light) and at a finger's width
#     (the creases), how sharply the surface turns (edges and hollows), and where each point is
#   - then pipeline/casts/paint.py (system Python: numpy, scipy, pillow) paints the old cast from those sheets and
#     writes the three maps the game loads beside the model (see that file)
# Writes public/statues/<id>.glb, its maps, and lists them in data/statues.json, in the same form as data/props.json,
# with the place each one stands. A statue is a model of its own, lit from the air of its room like a loose prop.
# The baked sheets are intermediates: out/work/bake/<id>/ (not committed).
# --index-only 1 writes the index again from the files that exist (for a change of place or turn alone).
# --paint 0 stops after the bakes. --python names the Python that has numpy, scipy, pillow and xatlas (default python3).
import bpy, sys, os, json, math, hashlib, time, subprocess
import numpy as np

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
SIZE = int(opt.get('size', 2048))   # the baked sheet, pixels a side (the film's size; paint.py makes the half size from it)
CAGE, RAY = 0.006, 0.02  # baking from the full scan: how far outside the game model a ray starts, and how far it may look (metres)
REACH_WIDE, REACH_TIGHT = 0.5, 0.025   # occlusion: how far the rays look, for the room's soft light and for the creases (metres)
AO_SAMPLES = 96
PYTHON = opt.get('python', 'python3')   # the Python with numpy, scipy, pillow and xatlas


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


def sheet(name):
    img = bpy.data.images.new(name, SIZE, SIZE, alpha=True, float_buffer=True)
    img.colorspace_settings.name = 'Non-Color'
    img.generated_color = (0, 0, 0, 0)
    return img


def pixels(img):
    a = np.empty(SIZE * SIZE * 4, dtype=np.float32)
    img.pixels.foreach_get(a)
    return a.reshape(SIZE, SIZE, 4)[::-1]      # top row first, as a picture file has it


def emit_material(name, attr=None, lo=None, hi=None):
    """A material that gives off a value to be baked: a vertex attribute, or the point's own place within lo..hi."""
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    nt = mat.node_tree
    for nd in list(nt.nodes):
        nt.nodes.remove(nd)
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    em = nt.nodes.new('ShaderNodeEmission')
    nt.links.new(em.outputs[0], out.inputs[0])
    if attr:
        a = nt.nodes.new('ShaderNodeAttribute'); a.attribute_name = attr
        nt.links.new(a.outputs['Color'], em.inputs['Color'])
    elif lo is not None:
        g = nt.nodes.new('ShaderNodeNewGeometry')
        sub = nt.nodes.new('ShaderNodeVectorMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = tuple(lo)
        div = nt.nodes.new('ShaderNodeVectorMath'); div.operation = 'DIVIDE'; div.inputs[1].default_value = tuple(hi - lo)
        nt.links.new(g.outputs['Position'], sub.inputs[0]); nt.links.new(sub.outputs[0], div.inputs[0])
        nt.links.new(div.outputs[0], em.inputs['Color'])
    return mat


def target(mat, img):
    """Points a material at the sheet a bake writes to."""
    nt = mat.node_tree
    nd = nt.nodes.get('BakeTo') or nt.nodes.new('ShaderNodeTexImage')
    nd.name = 'BakeTo'; nd.image = img
    for q in nt.nodes:
        q.select = False
    nd.select = True; nt.nodes.active = nd


def turning(me, rounds):
    """How sharply the surface turns at each vertex: under 0 on an edge or a point, over 0 in a hollow. It is the mean,
    over a vertex's edges, of how far each neighbour stands above the vertex's own flat, as a slope; then evened out
    along the edges `rounds` times, which sets the size of the edges and hollows it answers to."""
    n = len(me.vertices)
    co = np.empty(n * 3, dtype=np.float32); me.vertices.foreach_get('co', co); co = co.reshape(n, 3)
    nr = np.empty(n * 3, dtype=np.float32); me.vertices.foreach_get('normal', nr); nr = nr.reshape(n, 3)
    ne = len(me.edges)
    ev = np.empty(ne * 2, dtype=np.int32); me.edges.foreach_get('vertices', ev); ev = ev.reshape(ne, 2)
    a, b = ev[:, 0], ev[:, 1]
    d = co[b] - co[a]
    ln = np.maximum(np.linalg.norm(d, axis=1), 1e-9)
    ca = (d * nr[a]).sum(1) / ln
    cb = -(d * nr[b]).sum(1) / ln
    cnt = np.maximum(np.bincount(a, minlength=n) + np.bincount(b, minlength=n), 1)
    c = (np.bincount(a, ca, n) + np.bincount(b, cb, n)) / cnt
    out = []
    done = 0
    for r in rounds:
        for _ in range(r - done):
            c = 0.5 * c + 0.5 * (np.bincount(a, c[b], n) + np.bincount(b, c[a], n)) / cnt
        done = r
        out.append(c.copy())
    return out


def attribute(me, name, r, g):
    n = len(me.vertices)
    col = me.color_attributes.new(name, 'FLOAT_COLOR', 'POINT')
    z = np.zeros(n, dtype=np.float32)
    col.data.foreach_set('color', np.stack([0.5 + r, 0.5 + g, z, z + 1], 1).astype(np.float32).reshape(-1))


def build(sid, st):
    t0 = time.time()
    src = os.path.join(ROOT, 'assets', 'src', 'statues', sid + '.stl')
    out_id = st.get('out', sid)
    piece = st.get('piece', 'figure')
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    for coll in (bpy.data.meshes, bpy.data.materials, bpy.data.images):
        for it in list(coll):
            coll.remove(it)
    bpy.ops.wm.stl_import(filepath=src)
    hi = bpy.context.selected_objects[0]
    bpy.context.view_layer.objects.active = hi
    me = hi.data
    raw = len(me.polygons)
    # scale to the wanted height, the foot point under the middle of the base (the lowest thirtieth of the figure)
    n = len(me.vertices)
    co = np.empty(n * 3, dtype=np.float64); me.vertices.foreach_get('co', co); co = co.reshape(n, 3)
    lo, top = co.min(0), co.max(0)
    s = st['height'] / (top[2] - lo[2])
    base = co[co[:, 2] < lo[2] + (top[2] - lo[2]) / 30]
    if 'on' in st:     # the base must fit the pedestal top; an arm, a wing or flying cloth may reach past it
        s = min(s, FIT / max(base[:, 0].max() - base[:, 0].min(), base[:, 1].max() - base[:, 1].min()))
    cx, cy = (base[:, 0].min() + base[:, 0].max()) / 2, (base[:, 1].min() + base[:, 1].max()) / 2
    co = (co - np.array([cx, cy, lo[2]])) * s
    me.vertices.foreach_set('co', co.reshape(-1)); me.update()
    fixed = me.validate()          # a scan can carry a few faces with no area: drop them before anything is counted
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.update()
    hi.name = 'scan'
    blo, bhi = co.min(0), co.max(0)
    del co
    print(f'CAST {out_id}: scan in, {raw} triangles, {time.time() - t0:.0f} s', flush=True)

    # the game model: a thinned copy
    low = hi.copy(); low.data = hi.data.copy()
    bpy.context.collection.objects.link(low)
    bpy.ops.object.select_all(action='DESELECT')
    low.select_set(True); bpy.context.view_layer.objects.active = low
    if raw > st['tris']:
        mod = low.modifiers.new('thin', 'DECIMATE')
        mod.ratio = st['tris'] / raw
        bpy.ops.object.modifier_apply(modifier=mod.name)
    lme = low.data
    lme.validate()
    lme.polygons.foreach_set('use_smooth', [True] * len(lme.polygons)); lme.update()
    print(f'CAST {out_id}: thinned to {len(lme.polygons)}, {time.time() - t0:.0f} s', flush=True)
    # unwrapped: every part of the surface gets its own place on one sheet (pipeline/casts/unwrap.py, xatlas)
    lme.calc_loop_triangles()
    assert all(len(p.vertices) == 3 for p in lme.polygons), 'the thinned model has a face that is not a triangle'
    nv, nf = len(lme.vertices), len(lme.polygons)
    lco = np.empty(nv * 3, dtype=np.float32); lme.vertices.foreach_get('co', lco)
    lv = np.empty(nf * 3, dtype=np.int32); lme.loops.foreach_get('vertex_index', lv)
    work = os.path.join(ROOT, 'out', 'work', 'bake', out_id)
    os.makedirs(work, exist_ok=True)
    np.savez(os.path.join(work, 'low.npz'), co=lco.reshape(nv, 3), tri=lv.reshape(nf, 3))
    subprocess.run([PYTHON, os.path.join(ROOT, 'pipeline', 'casts', 'unwrap.py'), os.path.join(work, 'low.npz'), os.path.join(work, 'uv.npz'), str(SIZE)], check=True)
    got = np.load(os.path.join(work, 'uv.npz'))
    uvl = lme.uv_layers.new(name='UVMap')
    uvl.data.foreach_set('uv', got['uv'].reshape(-1))
    charts = int(got['charts'])
    print(f'CAST {out_id}: unwrapped into {charts} pieces, {time.time() - t0:.0f} s', flush=True)

    # how sharply the surface turns: fine on the full scan (millimetres), broad on the game model (a centimetre or two)
    fine = turning(me, [2, 10])
    attribute(me, 'Turn', np.clip(fine[0], -0.5, 0.5), np.clip(fine[1], -0.5, 0.5))
    broad = turning(lme, [2, 8])
    attribute(lme, 'Turn', np.clip(broad[0], -0.5, 0.5), np.clip(broad[1], -0.5, 0.5))

    # the pedestal top under the foot shuts light out too
    bpy.ops.mesh.primitive_plane_add(size=1.2, location=(0, 0, -0.0005))
    ground = bpy.context.active_object; ground.name = 'ground'

    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.use_adaptive_sampling = False
    sc.cycles.use_denoising = False
    sc.cycles.seed = 0
    sc.render.threads_mode = 'AUTO'
    if sc.world is None:
        sc.world = bpy.data.worlds.new('World')
    bk = sc.render.bake
    bk.margin = 0; bk.use_clear = True
    bk.cage_extrusion = CAGE; bk.max_ray_distance = RAY
    bk.normal_space = 'OBJECT'; bk.normal_r, bk.normal_g, bk.normal_b = 'POS_X', 'POS_Y', 'POS_Z'

    m_hi = bpy.data.materials.new('scan'); m_hi.use_nodes = True
    m_hi_turn = emit_material('scan_turn', attr='Turn')
    m_low = bpy.data.materials.new(f'{out_id}__{piece}__cast'); m_low.use_nodes = True
    m_low_place = emit_material('low_place', lo=blo - 0.01, hi=bhi + 0.01)
    m_low_turn = emit_material('low_turn', attr='Turn')
    me.materials.clear(); me.materials.append(m_hi)
    lme.materials.clear(); lme.materials.append(m_low)

    out_dir = os.path.join(ROOT, 'out', 'work', 'bake', out_id)
    os.makedirs(out_dir, exist_ok=True)

    def bake(name, kind, from_scan, samples, low_mat=m_low, hi_mat=m_hi, reach=None):
        tb = time.time()
        img = sheet(name)
        lme.materials[0] = low_mat
        me.materials[0] = hi_mat
        target(low_mat, img)
        sc.cycles.samples = samples
        if reach:
            sc.world.light_settings.distance = reach
        bpy.ops.object.select_all(action='DESELECT')
        if from_scan:
            hi.select_set(True)
        low.select_set(True); bpy.context.view_layer.objects.active = low
        bk.use_selected_to_active = from_scan
        bpy.ops.object.bake(type=kind, use_selected_to_active=from_scan, cage_extrusion=CAGE, max_ray_distance=RAY, margin=0, use_clear=True,
                            normal_space='OBJECT', normal_r='POS_X', normal_g='POS_Y', normal_b='POS_Z')
        px = pixels(img)
        bpy.data.images.remove(img)
        print(f'CAST {out_id}: baked {name} in {time.time() - tb:.0f} s', flush=True)
        return px

    # the game model's own sheets: where each point is (and so which pixels are in use), and its broad turning
    hi.hide_render = True
    place = bake('place', 'EMIT', False, 1, low_mat=m_low_place)
    turn_low = bake('turn_low', 'EMIT', False, 1, low_mat=m_low_turn)
    hi.hide_render = False
    # from the full scan
    normal = bake('normal', 'NORMAL', True, 4)
    turn_hi = bake('turn_hi', 'EMIT', True, 1, hi_mat=m_hi_turn)
    ao_wide = bake('ao_wide', 'AO', True, AO_SAMPLES, reach=REACH_WIDE)
    ao_tight = bake('ao_tight', 'AO', True, AO_SAMPLES, reach=REACH_TIGHT)
    lme.materials[0] = m_low
    used = (place[..., :3] > 1e-4).all(2)          # a pixel no face covers stays at nought
    np.savez(os.path.join(out_dir, 'bake.npz'),
             used=used, place=place[..., :3].astype(np.float32), normal=normal[..., :3].astype(np.float16), got=(np.abs(normal[..., :3]).sum(2) > 1e-3),
             turn_low=turn_low[..., :2].astype(np.float16), turn_hi=turn_hi[..., :2].astype(np.float16),
             ao_wide=ao_wide[..., 0].astype(np.float16), ao_tight=ao_tight[..., 0].astype(np.float16),
             lo=(blo - 0.01).astype(np.float32), hi=(bhi + 0.01).astype(np.float32))
    print(f'CAST {out_id}: sheets saved, {int(used.sum())} of {SIZE * SIZE} pixels in use, {time.time() - t0:.0f} s', flush=True)

    # the model file: the game model with its normals and its one UV set, no colours (the maps carry the surface)
    for o in (hi, ground):
        bpy.data.objects.remove(o, do_unlink=True)
    for a in list(lme.color_attributes):
        lme.color_attributes.remove(a)
    nt = m_low.node_tree
    if nt.nodes.get('BakeTo'):
        nt.nodes.remove(nt.nodes['BakeTo'])
    low.name = lme.name = f'{out_id}__{piece}__cast'
    out_models = os.path.join(ROOT, 'public', 'statues')
    os.makedirs(out_models, exist_ok=True)
    path = os.path.join(out_models, out_id + '.glb')
    bpy.ops.object.select_all(action='DESELECT')
    low.select_set(True); bpy.context.view_layer.objects.active = low
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True, export_texcoords=True, export_normals=True,
                              export_materials='EXPORT', export_vertex_color='NONE', use_selection=True)
    npoly = len(lme.polygons)
    ptot = np.empty(npoly, dtype=np.int32); lme.polygons.foreach_get('loop_total', ptot)
    fact = {'tris': int(sum(t - 2 for t in ptot)), 'raw_tris': raw, 'height': round(float(bhi[2]), 4),
            'box': [[round(float(blo[0]), 4), 0.0, round(float(-bhi[1]), 4)], [round(float(bhi[0]), 4), round(float(bhi[2]), 4), round(float(-blo[1]), 4)]],
            'sheet': SIZE, 'sheet_pieces': charts, 'sheet_used': round(float(used.mean()), 4), 'mended': bool(fixed), 'seconds': round(time.time() - t0, 1)}
    print('STATUE ' + json.dumps(dict(fact, id=out_id, bytes=os.path.getsize(path))), flush=True)
    if opt.get('paint', '1') != '0':
        subprocess.run([PYTHON, os.path.join(ROOT, 'pipeline', 'casts', 'paint.py'), '--id', out_id, '--seed', str(list(STAND).index(sid) + 1)], check=True)
    return fact


def maps_of(out_id):
    """The maps paint.py wrote for a cast, as the index lists them."""
    p = os.path.join(ROOT, 'public', 'statues', out_id + '_maps.json')
    return json.load(open(p)) if os.path.exists(p) else None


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
