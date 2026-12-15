# Light copies of the heavy models, for the Play setting that cannot draw the full ones (quest).
#
#   blender --background --factory-startup --python pipeline/blender/lightcopy.py -- [--ids francis,runner] [--share 0.15]
#
# Reads the built models listed in data/statues.json (public/statues/<id>.glb, made by pipeline/blender/statue.py; this
# script never touches them) and writes, for each, the same model with fewer triangles: public/light/statues/<id>.glb,
# and lists them in data/light.json (triangles, bytes, sha256, what it was made from, this recipe).
# The same shape, place, size, names, UV set and vertex colours (the wear of the cast), so the same material draws it:
#   - the file's points are joined where they were split for its UV seams, so thinning cannot open a crack;
#   - Blender's Decimate (collapse) to `share` of the triangles; shaded smooth, as the full model is.
# Nothing random: Decimate is deterministic for a given Blender version, and the files carry no date.
#
# An entry of data/light.json that another recipe made is left alone by a run without --ids (request R316): the entry
# `mammoth` is made by pipeline/blender/skeleton.py, which thins both pieces of the mammoth from the scan, and a run of
# this script over every id of data/statues.json would write it over with a thinned Film piece. Such an entry is one
# whose recipe names no `lightcopy.py`, in its command or among its inputs. The run says so, one line an id:
#   LIGHT mammoth left alone: its entry in data/light.json is made by another recipe (<its command>)
# and writes neither a file nor the entry. Named in --ids, the id is made by this script as asked, and the run says
# that it wrote over an entry of another recipe.
import bpy, sys, os, json, hashlib

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), os.environ.get('LIGHT_ROOT', os.path.join('..', '..'))))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = {argv[i][2:]: argv[i + 1] for i in range(0, len(argv) - 1, 2)}
SHARE = float(opt.get('share', 0.15))
OUT = opt.get('out', os.path.join('public', 'light', 'statues'))
INDEX = opt.get('index', os.path.join('data', 'light.json'))
FULL = json.load(open(os.path.join(ROOT, 'data', 'statues.json')))
ids = opt['ids'].split(',') if 'ids' in opt else sorted(FULL)
os.makedirs(os.path.join(ROOT, OUT), exist_ok=True)
index_path = os.path.join(ROOT, INDEX)
index = json.load(open(index_path)) if os.path.exists(index_path) else {}

ME = 'lightcopy.py'


def other_recipe(entry):
    """The command of the recipe that made this entry of the index, when it is not this script; else None."""
    recipe = (entry or {}).get('recipe')
    if not recipe:
        return None
    words = [str(recipe.get('command', ''))] + [str(i) for i in recipe.get('inputs', [])]
    return None if any(ME in w for w in words) else (str(recipe.get('command', '')) or 'no command given')


for sid in ids:
    other = other_recipe(index.get(sid))
    if other and 'ids' not in opt:
        print('LIGHT', sid, 'left alone: its entry in', INDEX.replace(os.sep, '/'), 'is made by another recipe (' + other + ')')
        continue
    if other:
        print('LIGHT', sid, 'is named in --ids: this run writes over an entry made by another recipe (' + other + ')')
    src = FULL[sid]
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(ROOT, 'public', src['file']), merge_vertices=True)
    objs = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    tris = 0
    for o in objs:
        bpy.context.view_layer.objects.active = o
        o.select_set(True)
        m = o.modifiers.new('thin', 'DECIMATE')
        m.decimate_type = 'COLLAPSE'
        m.ratio = SHARE
        m.use_collapse_triangulate = True
        bpy.ops.object.modifier_apply(modifier=m.name)
        for p in o.data.polygons:
            p.use_smooth = True
        o.data.update()
        tris += sum(len(p.vertices) - 2 for p in o.data.polygons)
    rel = os.path.join(OUT, sid + '.glb')
    bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT, rel), export_format='GLB', use_selection=False, export_yup=True, export_apply=True,
                              export_normals=True, export_texcoords=True, export_materials='EXPORT', export_vertex_color='ACTIVE',
                              export_all_vertex_colors=False, export_animations=False, export_cameras=False, export_lights=False, export_extras=False)
    data = open(os.path.join(ROOT, rel), 'rb').read()
    index[sid] = {
        'file': rel.replace(os.sep, '/').replace('public/', '', 1), 'tris': tris, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest(),
        'from': {'file': src['file'], 'tris': src['tris'], 'sha256': src['sha256']}, 'share': SHARE,
        'recipe': {'tool': 'Blender ' + bpy.app.version_string, 'command': 'blender --background --factory-startup --python pipeline/blender/lightcopy.py -- --ids ' + sid + ' --share ' + str(SHARE),
                   'inputs': ['pipeline/blender/lightcopy.py', 'public/' + src['file']]},
    }
    print('LIGHT', sid, src['tris'], '->', tris, 'triangles,', len(data), 'bytes')

json.dump({k: index[k] for k in sorted(index)}, open(index_path, 'w'), indent=1)
open(index_path, 'a').write('\n')
