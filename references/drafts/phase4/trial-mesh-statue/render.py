"""Plain pictures of the raw trial mesh, for the sheet. Nothing is changed in the mesh.

    blender -b --python references/drafts/phase4/trial-mesh-statue/render.py -- <mesh.obj> <out folder> [--front-deg N] [--up X|Y|Z] [--clay]

The mesh is read as it came (no merging, no smoothing, no cleaning) and only turned as a whole and set on a plain
ground. Its own vertex colours are shown; with --clay it is shown in one plain grey instead, to read the shape.
One lamp from the camera's upper left and a weak even light, the same for every view. Four views: front, side
(the figure's left side, turned to face the picture's left as the kept side view does), back, three-quarter front.
"""
import bpy, sys, math, os
from mathutils import Vector, Matrix

a = sys.argv[sys.argv.index('--') + 1:]
src, out = a[0], a[1]
opt = {a[i][2:]: (a[i + 1] if i + 1 < len(a) and not a[i + 1].startswith('--') else True) for i in range(2, len(a)) if a[i].startswith('--')}
front_deg = float(opt.get('front-deg', 0)); up = str(opt.get('up', 'Z')).upper(); clay = bool(opt.get('clay', False))
W, H = int(opt.get('w', 900)), int(opt.get('h', 1200))

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.wm.obj_import(filepath=src, forward_axis='Y', up_axis='Z')   # axes kept as the file has them
ob = bpy.context.selected_objects[0]; me = ob.data
print('MESH vertices', len(me.vertices), 'triangles', sum(len(p.vertices) - 2 for p in me.polygons), 'colour layers', [c.name for c in me.color_attributes])
# turn the whole thing so that its up is Z and its front looks along -Y
if up == 'Y': ob.matrix_world = Matrix.Rotation(math.radians(90), 4, 'X') @ ob.matrix_world
if up == 'X': ob.matrix_world = Matrix.Rotation(math.radians(-90), 4, 'Y') @ ob.matrix_world
ob.matrix_world = Matrix.Rotation(math.radians(front_deg), 4, 'Z') @ ob.matrix_world
bpy.context.view_layer.update()
pts = [ob.matrix_world @ v.co for v in me.vertices]
lo = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts))); hi = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
print('BOX', [round(hi[i] - lo[i], 4) for i in range(3)])
ob.matrix_world = Matrix.Translation(Vector((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z))) @ ob.matrix_world
tall = hi.z - lo.z; wide = max(hi.x - lo.x, hi.y - lo.y)

mat = bpy.data.materials.new('raw'); mat.use_nodes = True
bsdf = mat.node_tree.nodes['Principled BSDF']; bsdf.inputs['Roughness'].default_value = 0.8
if clay or not me.color_attributes: bsdf.inputs['Base Color'].default_value = (0.55, 0.55, 0.55, 1)
else:
    n = mat.node_tree.nodes.new('ShaderNodeVertexColor'); n.layer_name = me.color_attributes[0].name
    mat.node_tree.links.new(n.outputs['Color'], bsdf.inputs['Base Color'])
me.materials.clear(); me.materials.append(mat)

bpy.ops.mesh.primitive_plane_add(size=tall * 40, location=(0, 0, 0))
g = bpy.context.object; gm = bpy.data.materials.new('ground'); gm.use_nodes = True
gm.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.33, 0.33, 0.33, 1); gm.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 1
g.data.materials.append(gm)

sc = bpy.context.scene
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.33, 0.33, 0.33, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.6
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(tall * 1.08, wide * 1.08 * H / W) ; cam.data.clip_end = tall * 100
sun = bpy.data.objects.new('lamp', bpy.data.lights.new('lamp', 'SUN')); sc.collection.objects.link(sun)
sun.data.energy = 3.0; sun.data.angle = math.radians(8)
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = int(opt.get('samples', 32)); sc.cycles.use_denoising = True
sc.render.resolution_x, sc.render.resolution_y = W, H; sc.render.image_settings.file_format = 'PNG'
sc.view_settings.view_transform = 'Standard'

def look(o, frm, to):
    o.location = frm; o.rotation_euler = (Vector(to) - Vector(frm)).to_track_quat('-Z', 'Y').to_euler()

# camera angle about Z: 0 = in front (camera at -Y looking +Y). The side view shows the figure's left side.
for name, deg in (('front', 0), ('side', 90), ('back', 180), ('three-quarter', 35)):
    r = math.radians(deg); d = tall * 6
    eye = Vector((math.sin(r) * d, -math.cos(r) * d, tall / 2))
    look(cam, eye, (0, 0, tall / 2))
    lr = r - math.radians(40)                                  # the lamp: 40 degrees to the camera's left, 50 degrees up
    look(sun, Vector((math.sin(lr) * d, -math.cos(lr) * d, tall / 2 + d * 1.2)), (0, 0, tall / 2))
    sc.render.filepath = os.path.join(out, f"{'clay' if clay else 'raw'}-{name}.png")
    bpy.ops.render.render(write_still=True)
    print('WROTE', sc.render.filepath)
