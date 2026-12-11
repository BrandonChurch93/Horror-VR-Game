# Blender self-test for this workspace: make a mesh, bake light into a texture with Cycles on the processor, export glTF.
# Run: blender --background --factory-startup --python pipeline/blender/selftest.py -- <out folder>
import bpy, sys, os, time
out = sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else '/tmp'
os.makedirs(out, exist_ok=True)
t0 = time.time()
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 16
bpy.ops.mesh.primitive_plane_add(size=6)
floor = bpy.context.active_object; floor.name = 'floor'
bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0.5))
plinth = bpy.context.active_object; plinth.name = 'plinth'
bpy.ops.object.light_add(type='SPOT', location=(2.5, -2.5, 3))
lamp = bpy.context.active_object; lamp.data.energy = 800; lamp.rotation_euler = (0.9, 0, 0.78)
img = bpy.data.images.new('bake', 256, 256)
for ob in (floor, plinth):
    bpy.context.view_layer.objects.active = ob
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(); bpy.ops.object.mode_set(mode='OBJECT')
    mat = bpy.data.materials.new(ob.name); mat.use_nodes = True; ob.data.materials.append(mat)
    node = mat.node_tree.nodes.new('ShaderNodeTexImage'); node.image = img; mat.node_tree.nodes.active = node
bpy.context.view_layer.objects.active = floor
bpy.ops.object.select_all(action='DESELECT'); floor.select_set(True)
tb = time.time()
bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'}, margin=4)
bake_s = time.time() - tb
img.filepath_raw = os.path.join(out, 'selftest-bake.png'); img.file_format = 'PNG'; img.save()
px = list(img.pixels)
lum = sum(px[0::4]) / (len(px) / 4)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(filepath=os.path.join(out, 'selftest.glb'), export_format='GLB')
print('SELFTEST blender', bpy.app.version_string, 'bake_seconds', round(bake_s, 2), 'mean_red', round(lum, 4), 'glb_bytes', os.path.getsize(os.path.join(out, 'selftest.glb')), 'total_seconds', round(time.time() - t0, 2))
