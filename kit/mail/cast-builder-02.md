# Cast builder, message 2

Received by the lead on Dec 11, 2026 at 12:49 PM MT, high priority, with `casts-01.bundle` (18,867 bytes; kept in `out/work/bundles/`, not committed, not merged: it holds one unfinished commit, ca508cd, for the quality rounds), its log and two pictures (sent to Brandon as pictures 65 and 66). It answers the lead's stop order of 12:45 PM MT (Brandon's new order of work: the whole game first, quality after; `kit/addenda/01-whole-game-first.md`). The lead stopped the quality clock at 12:52 PM, on the court finisher's word, the later of the two.

The message, word for word:

```text
STOPPED: quality work
Cast builder, Dec 11, 12:49 PM MT. Quality work on the casts is stopped; nothing new was started after your message. I am waiting for the VR brief.

COMMITS (casts-01.bundle, 18,867 bytes, `origin/build..team/casts`, verified "is okay")
- Finished and checked: none. Do not merge anything from this bundle into build.
- WIP: `ca508cd` "WIP, not for build: plaster casts rebuilt from the full scan (John the Baptist only, unfinished)". Sources and scripts only: `pipeline/blender/statue.py` (rewritten), new `pipeline/casts/paint.py`, new `pipeline/casts/unwrap.py`, new `src/world/casts.js`, `src/world/props.js`, `data/materials.json` (`cast.own` only). No built file, 0 bytes of built files added.
- `a35518f` is the merge of origin/build (04689bc) into team/casts.

CHECKS (run on a35518f, MEASURED)
- `npm run smoke`: last line `SMOKE PASS`.
- `npm run determinism -- --samples 2`: last line `DETERMINISM PASS`.
- What they do and do not show: with the WIP commit the game loads the OLD casts exactly as before, because no entry in `data/statues.json` lists maps. The new cast material is not exercised by these checks. It drew without errors in three stills of `close` on my machine (errors: [] in each), and that is all.

F11, THE BLACK HOLES IN JOHN THE BAPTIST: cause found (MEASURED)
- Not holes in the mesh: the full scan is closed (1,999,948 triangles, 0 open edges, one piece) and so is the old built model (80,000 triangles, 0 open edges, 1 face turned).
- Not wear colours gone to black: the darkest vertex colour is 0.20, 0.15, 0.10.
- They are the flashlight's own shadows on the cast: the hand's shadow on the chest and throat, the staff stub's shadow on the robe hem. Three stills of `close`: vertex colours off, holes remain; cast not receiving shadow, holes gone; cast not casting shadow, holes gone.
- Why black: nothing at all lights the inside of the flashlight's shadow at that range. Why jagged: `src/main.js` sets `torch.shadow.normalBias = 0.02`, a 2 cm offset along each vertex normal, on a model with 8 mm triangles and 1.5 cm fingers.
- Tried, in the WIP: the cast scales that offset to 0.15 (3 mm) for itself, and takes back 12 % of the flashlight's unshadowed light as soft light where it faces the lamp ("bounce", a STATED model of white plaster lighting itself, not measured physics; it does not depend on `look.bake.level`). Result in the still: the hand's shadow is one clean line. Not checked: shadow acne at grazing angles or from far away. Not ready for the check.
- REQUEST: the owner of `src/main.js` should look at `torch.shadow.normalBias = 0.02`. It will break the flashlight's shadow on any finely modelled thing (the creatures, hands), not only the casts. Lower it or scale it by distance.

OTHER FINDINGS (MEASURED unless marked)
- The scan is not soft. Seen whole in Cycles, John's beard, eyelids, fingers and hair shirt are crisply carved. The melted look (F2) and the soft face (M22) came from the old build: 80,000 smooth triangles with no relief map and wear at vertex size. No other figure needs proposing for that pedestal.
- M21 (thin dark outline): still there with vertex colours off and shadows off. It is the smooth-surface fall-off at the silhouette with the lamp beside the eye. three r187 has a rough-diffuse term built in (`MeshPhysicalMaterial.diffuseRoughness`); at 1.0 the outline is gone in the still.
- New pipeline, John only, 247 s on 4 cores: thin to 80,000 (40 s), unwrap with xatlas (1,282 pieces, 47.4 % of a 2048 sheet, about 1.05 mm a pixel; Blender's Smart UV gave 6,002 pieces and 19.7 %), Cycles bakes from the full scan (object-space normal 3 s; occlusion at 0.5 m and at 2.5 cm about 80 s each). Then paint.py, 45 s.
- Built John, kept on my machine only (`out/work/built_john/`), rebuilt by `blender --background --factory-startup --python pipeline/blender/statue.py -- --ids john_baptist`: model 2,262,332 bytes (was 3,922,668); 2k maps 1,266,848 / 2,600,239 / 1,608,387 (albedo, normal, orm); 1k maps 390,697 / 863,825 / 503,321. All under the brief's sizes.
- All eight scans fetched from Commons and matching their records; no wait was imposed.
- A full still takes 48 s here (4 cores).

STATE OF THE PICTURE (two attached, both looked at in full)
- `close` before above work in progress, and the upper body side by side. Face, beard, hair and hair shirt now read as carved; no outline; no jagged holes.
- Not right yet: the grime in the creases is too dark and too even (it reads a little like ink lines); 4.1 % of the cast's pixels are at 250 or more (0.3 % before); the legs are still plain; seam lines and chips not judged at full size. `dark`, `match` and `wide` were not drawn with the new cast (a `dark` before exists).

WHAT I WOULD DO NEXT (for the quality rounds; all in the attached log too)
1. F2/M22: soften and break up the crease grime in paint.py, judge at 480 px, full size and brightened four times, then the legs and base.
2. F7, F10, M17: each rebuilt cast carries an occlusion map (orm red) that the room's soft light already reads through `aoMap`; draw `dark` and `match` to see what it gives. UNKNOWN until drawn.
3. Judge the four surface numbers in `cast.own` (chalk 1.0, cavity 0.35, bounce 0.12, shadowBias 0.15).
4. Rebuild the other seven with the same command, gabriel first, about 5 minutes each. One recipe and one set of numbers for all answers reviewer A's minors 41 and 46 (STATED, not shown).
5. Then drop the old lines of the `cast` surface and the old branch in props.js.
6. M19 and M29: not looked at.
7. Play settings: the 1k maps are already written; a light model needs its own unwrap and its own bakes from the scan (the same scripts with fewer triangles), picked in props.js by setting. Not built.

Attached: casts-01.bundle, my log, two pictures.
```

Its log, `out/work/LOG.md` in its clone, as attached (`cast-builder-LOG.md`), word for word:

```text
# Cast builder log (team/casts)

Re-read after any context cut: kit/teams/quality-rules.md, kit/teams/cast-builder.md, this file.
Blender: /home/user/workspace/tools/blender-4.5.3-linux-x64/blender
Still (close): npm run still -- --take spot --eye 8.2,1.6,35.9 --aim 6.4,2.0,37.6 --fov 42 --torch 1 --frame 0 --tier film --w 1600 --h 900 --samples 16 --out <file>
Still (dark): --eye 18.5,1.6,35.0 --aim 9.6,0.9,35.4 --fov 60 --torch 0
Still (match): --eye 18.7,1.6,30.7 --aim 11.64,1.08,37.76 --fov 64 --torch 1 ; wide: --take court-wide --frame 200
Never edit src/data/config/public while a still draws from dev server.

## Dec 11
- 12:16 PM MT start. Set-up done ~12:35. Full still 48 s (MEASURED). before/close.png drawn at origin/build.
- John scan: watertight, 0 boundary edges, 1 component, 1,999,948 tris (MEASURED, trimesh). So F11 holes are not in the scan.
- 12:20 PM set-up message sent to /root (low). Real time checked with `TZ=America/Boise date`.
- F11 CAUSE FOUND (MEASURED, 12:25-12:40): built john_baptist.glb is closed (0 boundary edges, winding consistent, 1 face of 80,000 turned against its normals), darkest vertex colour 0.20,0.15,0.10 (not black). Stills of `close`: vertex colours off -> holes still there; cast not receiving shadow -> holes gone; cast not casting shadow -> holes gone. So the holes are the FLASHLIGHT'S OWN SHADOW (hand on chest, staff stub on robe), black because nothing fills it, jagged because main.js sets torch.shadow.normalBias = 0.02 (2 cm along each vertex normal, per vertex) on a mesh with ~8 mm triangles and 1.5 cm fingers. Pictures: out/work/before/f11_vcol_vs_novcol.png, f11_shadow_test.png.
- M21 (pen-line outline): still there with vertex colours off AND with shadows off -> it is the Lambert fall-off at the silhouette with the lamp beside the eye (N.L -> 0 at every edge). Chalky/dusty plaster does not darken at the limb like that -> a rough-diffuse (Oren-Nayar-like) term in the cast's own shader.
- Research (old plaster casts): mesh of fine raised seam lines from the piece mould with sharp crossings; heavy dust on upper faces, ingrained grey dirt; brown-yellow aged shellac in places, eroded with paler bare plaster showing; chips at edges/extremities showing white plaster; tide lines from water; rust stains from iron armatures, cracks; handling marks low down. Sources: carc.ox.ac.uk How casts are made; Payne, Conservation of Plaster Casts (UCL); V&A David pages; NPS Conserve O Gram 8/2.
- PLAN: new pipeline. Blender (statue.py): import, scale, decimate -> low; UV unwrap; Cycles bakes hi->low: object-space normal (glTF axes), AO wide, AO tight, position, hi-vertex curvature (emit). Then system python paint step (numpy/scipy): albedo (grime in folds, dust on up faces, stains, chips white, seam mesh, dark foot, handling), normal + seams/chips, pack R=AO G=rough B=cavity. Runtime src/world/casts.js: own material per cast: map, ObjectSpaceNormalMap, aoMap, rough-diffuse, grain, shadow normal-bias fix scaled by distance, short-range self-shadow fill (interreflection of white plaster).

## Dec 11, 12:29-12:50 PM MT: the new pipeline, John the Baptist only (all MEASURED unless marked)
- Full scan seen in Cycles (out/work/scans/john_hi.png): crisp. Beard, eyelids, fingers, hair-shirt locks are all in the scan. The softness of the old cast came from the old build (80,000 smooth triangles, no relief map), not from the scan. No other figure needs proposing for this pedestal.
- New statue.py: scan in 3 s, thinned to 80,000 in 40 s, xatlas unwrap 13 s (1,282 pieces; 47.4 % of the 2048 sheet covered = 1,989,983 pixels, about 1.05 mm a pixel), bakes: place 1 s, turning 1 + 7 s, normal 3 s, occlusion 0.5 m and 2.5 cm about 80 s each at 96 samples. 247 s in all on 4 cores. Blender's own Smart UV Project gave 6,002 pieces and 19.7 % of the sheet: not used.
- Built John (kept in out/work/built_john/, NOT committed): john_baptist.glb 2,262,332 bytes (was 3,922,668); 2k maps albedo 1,266,848, normal 2,600,239, orm 1,608,387; 1k maps 390,697 / 863,825 / 503,321.
- paint.py: 45 s. Second pass numbers: mean albedo 0.369, 0.356, 0.330 (linear).
- Stills of `close`: after/close_a.png (first pass, 6 samples), after/close_b.png (second pass, 16 samples, 37.7 s drawing).
  - first pass: the cast clipped (9.2 % of its pixels at 250 or more; median 200 against 172 before), cream, chips were round white spots on the legs (the 2 cm turning measure counted the round of a leg as an edge).
  - second pass: greyer plaster, chips cut into flakes and kept to real edges, grime stronger in fine creases: 4.1 % at 250 or more, median 187. Face, beard, hair and the hair shirt now read as carved. The grime in the creases is now too dark and too even (reads a little like ink lines). Not finished.
- In both passes: the thin dark outline (M21) is gone (three's diffuseRoughness 1); the flashlight's shadow of the hand on the chest is one clean line, not jagged holes (shadow offset scaled to 0.15 for the cast = 3 mm).
- 12:46 PM MT: the lead stopped quality work on Brandon's word (build the whole game first, quality rounds after). WIP commit ca508cd (sources and scripts only), merged origin/build (a35518f), casts-01.bundle sent with a STOPPED message. Next job: build team, VR on Quest 3; wait for the brief.

## What I would do next (for the quality rounds)
1. paint.py: lighten and break up the crease grime (GRIME colour and the 0.88 strength; let the fine-crease term fade on lit, open faces), check the seam lines and chips at full size on the legs and base, look at the albedo sheet itself.
2. Look at `dark`, `match`, `wide` with the new John (not yet drawn after). The occlusion map (orm red) is in place for the room's soft light: F7, F10, M17.
3. Judge chalk 1.0 against 0.5 (form shading against the outline), bounce 0.12, cavity 0.35, shadowBias 0.15 (watch for shadow acne at grazing angles and from far away).
4. Rebuild the other seven: `blender --background --factory-startup --python pipeline/blender/statue.py -- --ids <id>` (about 5 minutes each), gabriel first. All share one recipe and one set of numbers, which answers reviewer A's minors 41 and 46.
5. Then remove the old lines of the `cast` surface in data/materials.json and the old branch in props.js.
6. M19 (slabs askew), M29 (two casts merging): not looked at.
7. Play settings: same maps at 1k (already written), a model of about 8,000 to 12,000 triangles with the same UVs is NOT possible by plain thinning (the unwrap is per model); either unwrap the light model on its own and bake its own maps from the scan with the same scripts (--tris, another file name), or thin with UV seams kept. Loader: props.js already picks maps by `res`; a `light` file in the index entry picked when the setting is not film.

```
