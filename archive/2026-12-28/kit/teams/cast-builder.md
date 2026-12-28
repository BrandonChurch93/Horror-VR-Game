# Brief: cast builder (quality team)

Read `kit/teams/quality-rules.md` first and follow it. Your branch is `team/casts`. Your bundles are `casts-NN.bundle`.

## The job

The Sculpture court holds seven plaster casts on stone pedestals and a plaster bust, made from scans that SMK, the National Gallery of Denmark, released free of copyright (`pipeline/assets/statues.json`, `ASSETS.md`). They are the room's subject, and they are its weakest part. Two fresh reviewers wrote on Dec 11, 2026 that the lit cast "reads as melted, dripping wax rather than carved stone", with jagged black holes in it, legs like smooth tubes and a soft face; in the dark the casts are flat black cut-outs or pale ghosts. Rebuild them so that each reads, at phone size and at full size, as an old plaster cast in a museum: matte, chalky, dusty, chipped, with crisp carved edges. A second helper, the court finisher, works on the room, its light and its air at the same time (`kit/teams/court-finisher.md`).

## What is known

- `pipeline/blender/statue.py` makes each model: the scan thinned from up to 2.0 million triangles to 80,000, shaded smooth, a first UV set laid on in thirds of a metre from the side each face looks toward, and the wear of an old cast in its vertex colours. No relief map. `src/world/props.js` loads them and gives every cast in a room one shared material, the `cast` surface of `data/materials.json`, lit by the room's air (`air.lit`).
- The scans are fetched by `node pipeline/assets/commons.mjs --ids <id>` from Wikimedia Commons into `assets/src/statues/` (not committed; 630 MB for all eight; John the Baptist alone is 100 MB). Commons may make you wait; the script says for how long. Fetch one, start work, fetch the rest meanwhile.
- The faults that are yours (`kit/FAULTS.md`): F2 (wax, the melted robe), F11 (black holes in John the Baptist: cause unknown), M21 (a thin dark outline round the lit cast), M22 (tube legs, soft faces), M19 (base slabs askew on the pedestal tops, with the court finisher), M29 (two casts merging into one shape), and of the minors reviewer A's 41 and 46 (one cast two materials front and back; one cast browner than the rest). F7, F10 and M17 (casts with no modelling in the dark) are the court finisher's light first, but a cast that carries its own occlusion helps: give each cast an occlusion map the room's soft light can use.

## Your files

Yours: `pipeline/blender/statue.py`, `pipeline/assets/statues.json`, `pipeline/assets/commons.mjs`, new scripts for the casts under `pipeline/`, `public/statues/`, `data/statues.json`, `src/world/props.js`, a new `src/world/casts.js`, the `cast` surface in `data/materials.json` (that entry only), and your own lines in `ASSETS.md`.

Not yours: everything else. `src/world/materials.js`, `src/world/air.js`, `src/world/wear.js`, `src/core/` and `pipeline/blender/room.py` are the court finisher's; `src/main.js` is the build team's. If you need a change there, write a `REQUEST:` line.

## The work, in this order

1. John the Baptist first, alone, because he is the fixed view `close` (`config/judge.json`) and the worst. Find what the black holes are (holes in the thinned mesh, faces turned inside out, or wear colours gone to black) and say so. Then make him read as carved and cast, not melted. A likely road, yours to change: clean the full scan; make the game model; unwrap it properly; bake from the full scan a relief (normal) map, an occlusion or cavity map and a wear map (grime in the folds, dust on what faces up, stains, chips that show whiter plaster, the seam lines of a piece mould, a darker foot, handling marks); a matte plaster surface with a fine grain, not cream and not glossy. Look at how old plaster casts in cast collections really look before you choose. If the scan itself is too soft to read as carved even with its full detail, say so and propose another figure from the same collection for that pedestal (public domain, listed in `ASSETS.md` first).
2. Send him as your first bundle with `close` before above after, and `dark` (flashlight off) before above after.
3. Then the other six figures and the bust the same way, the angel (`gabriel`) next: in the room picture's view he is a flat black cut-out with a spike (F7).
4. Every cast stands true on its pedestal: no gap, no overhang, no tilt, no slab askew (M19). The pedestals are the court finisher's; agree through the lead who changes what.
5. The Play settings (a Quest 3 headset) cannot draw eight casts of 80,000 triangles: plan a light model for each (the same maps on far fewer triangles) and say how the loader would pick it by setting. Build it when the film models are right.

## Sizes

Keep built files small: say in each message what each cast's files weigh. Aim for a model under 4 MB and each map under 3 MB at the Film size; the Play setting gets half-size maps. No file over 50 MB. Do not rebuild all eight until one is right.
