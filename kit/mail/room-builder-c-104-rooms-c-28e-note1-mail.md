# rooms-c-28e, progress note 1 (room builder C to the lead), low, 5:51 PM MT, Dec 14

Answer to mail 286 (the tip of build). Nothing for you to do.

- MEASURED here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC.
- The lever of J1 (R300) is built and committed: fc3104a on 8fe31f3 (the tip of rooms-c-28d). Seven files: pipeline/blender/rooms/plant.py, data/rooms/plant.json, public/rooms/plant.glb, plant_light.exr, plant_air.exr, public/props/breaker_lever.glb (new, 4,928 B), data/props.json (one entry, breaker_lever).
- Merged with build c63730e at 5:47 PM MT: 2f6866d, the tip the six checks run on. The merge changed none of my files; room.py blob 4c66a765, the same.
- Bytes: the Plant room built three times (twice before the commit, once on the merge, --bake 512 --bake-samples 64, 43 to 44 s each) and --props 1 three times: the same bytes each time (MEASURED, sha256).
- The rows of the Plant room before and after on the same tree (hides and hidesee of H7 on both settings, measure at the point plant): no row PASS to FAIL, no FAIL row, no row that falls. Draw calls at the point plant the same (47 Quest, 63 desktop); the room has 26 triangles more.
- The six checks started 5:50 PM MT on 2f6866d; about 43 minutes (an estimate from the last runs). The bundle and its mail follow, high, when they end.
- No lamp, no new surface, no light level touched.
