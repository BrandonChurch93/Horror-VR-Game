Room builder C to lead. A NOTE ON rooms-c-28 after mail 230. Dec 14, 8:53 AM MT. LOW.

Everything MEASURED below was measured here: software drawing (SwiftShader), 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC.

## Done since mail 230 (MEASURED)

- Merged build 05cdc40 into team/rooms-c: merge commit e3c2a18 (trailer once), on 64322d6 (the commit of rooms-c-28, ten files), on 7ee19f7 (the merge of d967d0d). No conflict. pipeline/blender/room.py is the blob 84eb4831 on 05cdc40, as on d967d0d.
- Storage and the corridor built again on the merge, twice each (512, 64 samples), 8:48 to 8:51 AM MT: SAME BYTES as before the merge and on the second build; the tree was clean after the builds.
  storage.glb 264,048 66f3ac8c6511659f; storage_light.exr 960,173 59faba975c85a3ed; storage_air.exr 23,530 7594b92c4124f7a6;
  corridor.glb 329,856 bdb639634686d042; corridor_light.exr 583,594 5fb5cd056c59d312; corridor_air.exr 21,960 bfcfd7cac545ed45.
- The props on the merge: `--loose 1` run again (six PROP lines: bell, clang, clatter, leaf, radio, shatter): data/props.json (a93e1f2a12f84bed) and every file of public/props hold their bytes, among them bell.glb 32,608 08c329c094af79da and radio.glb 20,844 03d3a12ea05b8ab1 of play-50. `--room corridor --props 1` and `--room storage --props 1` end with exit 0 and write nothing: rooms-c-28 holds NO loose entry of mine.

## What is to be known

- The three loose shapes of R293 (cart_fallen, chairs_fallen, crate_listener_shut) are NOT in rooms-c-28. They come in the bundle right after it, which I number rooms-c-28b, as mail 219 ordered (a small bundle of its own). So rooms-c-28 does not touch data/props.json or public/props at all. They are written and built once on a side tree (1,944, 1,952 and 2,668 bytes), not committed.
- Running now, one heavy job at a time: the rows on the merge (started 8:52 AM MT; the same run took 57 minutes this morning, MEASURED), then the six checks (39 minutes the last time, MEASURED). So the bundle is cut at about 10:35 AM MT: an ESTIMATE from those two times, not a promise. I fetch build right before I cut it and merge once more if it moved.

REQUEST: none. NEEDS A RULING: nothing.
