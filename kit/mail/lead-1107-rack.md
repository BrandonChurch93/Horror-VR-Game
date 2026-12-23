# The halberds and the step that gives the guard away

Dec 23, 4:13:37 PM MT. R642, job 489. MEASURED in the live game with two emulated eyes: Three halberds on a low wooden stand replace the pail in the Armour hall. A run 40 cm from the stand knocks it down. At 50 cm it stays upright. Miss the tent flap, stand still and the Listener searches past you. Take one step back in that same spot and it catches you. Inside the tent that stick movement does not move the guard. These are three outcomes of the same start, not a scripted scare.

## The run

MEASURED: start from the title in the Security office on seed 27. Move with the sticks. Sprint through the Armour hall at 4 m/s and try the campaign tent (H12) with the left glove. No pose, creature, hearing or hiding override. [Original controller check](lead-1106-fall.md#one-step-outside-the-tent) and [browser replay](../../FLOWS.md#replay-the-halberd-rack-and-tent-escape).

| Pass | Final pull | Still at 50 s | Backward stick at 50 s |
| --- | --- | --- | --- |
| 40 cm, clang | 199 mm | Outside, search passes | Caught outside at 50.25 s |
| 40 cm, clang | 201 mm | Hidden, search passes | Hidden, search passes |
| 50 cm, no clang | 199 mm | Outside, patrol | Outside, patrol |
| 50 cm, no clang | 201 mm | Hidden, patrol | Hidden, patrol |

The seven uncaught paths end at the 69.5 s rules check, not at dawn. The same controls produced the same outcomes with the pail in place. The eight gameplay paths covered 32,251 body steps and 2,155 rules callbacks per version. The two extra looks back use the same inputs through step 2490, stop, turn and switch the flashlight on. Neither tries the tent. No route was picked to fit the new model.

- At 41 s the 40 cm path enters the 45 cm trigger. N15 sends one clang event and one impact at node 4710. The Listener starts hunting, searches from 46 s, and resumes patrol at 56 s if the run continues. At 50 cm no N15 event or hunt occurs. Sound generation was off. The event is measured, not the sound heard on a headset.
- The guard takes the flap, slides it 180 mm, releases and grips again. A 199 mm slide is short. Change just the left hand by another 2 mm on a single step, 2592 on the close path and 2591 on the wider one. The game caps the slide at 200 mm and accepts it once. The guard starts entering on step 2596. The rules record hiding at 44.5 s and the body shows hidden at step 2671.
- Change only one left stick axis on steps 3001–3006. The guard moves back 20 cm outside and stays put in cover. On the noisy path outside, the Listener hears the step. The catch is recorded at 50.25 s on callback 3015, body count 3016. The lunge is on a separate clock. Compare these outcomes, not just the distance to the creature.

## What changed

MEASURED: [Play 338 C](lead-1106-fall.md#checking-the-next-rack) replaces one generic clang prop. The [Blender recipe](../../pipeline/blender/loose.py), [prop list](../../data/props.json) and [rack](../../public/props/rack.glb) are the only three game files in this merge. Three halberds sit in a low wooden stand. N15 stays at 10.7, 0, 24.3. The rack faces 273 degrees. Same trigger, sound event, map, hands, tent, adjacent props and game code. The separate [N17 shield](lead-1106-fall.md#what-changed) still tips over time. N15 still changes pose in one step, from standing at 2460 to lying down at 2461. No in-between fall is claimed.

MEASURED: [the room and player bounds](../../tools/lib/rack-sweep.mjs) use 564 rack triangles, 40 floor triangles and 8,226 other hall triangles. Twelve distinct points rest on the floor upright, sixteen down. Each point lies over a floor triangle. The conservative gaps to other hall surfaces are at least 434.50 and 236.57 mm respectively, rounded to hundredths.

| Path | Rack | Steps checked | Body margin (mm) | Left glove (mm) | Right glove (mm) | Flashlight (mm) |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| 40 cm | Up | 2430–2460 | 183.47 | 111.47 | 25.71 | 15.30 |
| 40 cm | Down | 2460–2490 | 348.99 | 847.15 | 889.50 | 856.66 |
| 50 cm | Up | 2430–2490 | 283.47 | 66.80 | 107.10 | 74.91 |

The body column subtracts the game radius from the distance to faces below eye height. The other three columns give lower bounds, not exact contact distances. Each uses a box around all recorded poses for that segment against each rack face's box. The intervals both include the change point. These straight paths do not certify free hand movement or other approaches.

## The Listener outside the tent

MEASURED: on the still, 199 mm path after the clang, the [rules](../../src/sim/night.js#L747) require a recent player sound in addition to proximity. At 50.75 s the last one heard was at 42.5 s. That is outside the 2.5 s window. The nearest distance on the rules clock is 60.09 mm outside, 2050.00 mm in cover. This does not tell us where the drawn body is.

MEASURED: the Listener came closest horizontally at step 3062, when the origin of its drawing was 50.69 mm from the stationary guard. Between steps 2970 and 3090 the creature crossed the guard's foot-to-eye line in 55 of 121 sampled poses outside, compared with 0 of 121 inside. This happened with the pail and the halberds alike. The outside intervals were 2973–2980, 2988–2993, 3012–3015, 3027–3030, 3047–3048, 3051–3081. The highest crossing was 645.07 mm above the floor. Even the highest vertex anywhere on the creature stayed at least 608.05 mm below head height, with the smallest gap at step 2972. Height trace 149afbf660493ecd3a03097ba7c116da838564a1b372a484dc6e9fff2f344591.

The game drew 8 of those outside poses to the canvas. Only 2 of those draws coincided with line crossings: 3061, 3076. It drew 2 of the hidden poses. Do not count all 121 observations as pictures.

This measurement tests the line at the guard's feet up to eye level against visible, non-instanced triangles. It ignores degenerate horizontal projections. A line crossing is not proof of an eye intersection. An absent crossing is not a full-body clearance test. Some intermediate poses were inspected without a canvas draw. [Pose and input checks](../../tools/lib/rack-proof.mjs). Outside trace 99cc705802d40fda54140aa332fe96be571c68ef8529346daf6fdfefd96adafa. Inside trace 2ab16a3c5c38bfbd6dee4570f3dae6379b35450d5eb05c2031ab47e05921298f.

## Pictures

MEASURED: each row is a full, unbrightened 640 × 640 view per eye. Left and right shown side by side. [Picture recipe](../../tools/lib/rack-stills.mjs), record 65861035acca049e4d1132b3db3dce2663967639841019f97c202ac467923f50.

- [1268 · Same turn and beam](../../deliver/Horror%20VR%20Game%20-%201268%20-%20Old%20pail%20and%20new%20rack%20of%20halberds%20under%20the%20flashlight%20in%20emulated%20VR%20-%201280x1400.jpg). The old pail and the rack standing after the wider pass.
- [1269 · Looking back after the clang](../../deliver/Horror%20VR%20Game%20-%201269%20-%20Sprinting%20past%20the%20halberds%20and%20looking%20back%20after%20the%20clang%20in%20emulated%20VR%20-%201280x2100.jpg). Sprint, then a separate look back with the flashlight off and on.
- [1270 · Pulling the flap](../../deliver/Horror%20VR%20Game%20-%201270%20-%20Left%20glove%20at%20the%20campaign%20tent%20and%20the%20view%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). The first short slide, a successful second slide and the view from cover.
- [1271 · Stepping back](../../deliver/Horror%20VR%20Game%20-%201271%20-%20One%20backward%20step%20outside%20the%20tent%20and%20the%20Listener%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). The missed-entry path outside. Last step, then the lunge at 0.2 and 0.6 s.

MEASURED by inspection: the three shafts and their long shadow are clear in the beam. On the sprint they merge into the dark display. Looking back, the stand is visible on the floor when lit but the display hides part of it. In the tent test the grip indicator changes from yellow to green. The dark glove appears offset from it. On the separate catch, the ears enter low in both eyes by 0.2 s. At 0.6 s a plain pale head and red tongue fill the view. These are rough shapes, not final creature art.

On the still path facing the tent, neither eye shows a recognisable Listener at steps 3046, 3061 or 3076. The flap and the entry instruction fill the view. At 3046 from inside after the longer pull, the ears show at the lower edge of the opening. UNKNOWN: precisely how much of the outside pass is below the field of view, hidden by the tent or lost in the dark. The still route and the lunge in 1271 are separate tests.

## Cloud run

MEASURED: one managed T4 at a time. Browser WebGL2 renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). Chromium 140.0.7339.16. Volume horror-vr-rack-489. Site 0c33034dce30bc985e13f2e31d1bca1c9207e2a8f37c16eff0721a6eb5ffc9c2. Controller programs fd0300346425326f052f174d736374975fb10c10cb760bd4e61fabd9bb7bb4aa. Neither launch client's timeout on final log streaming describes a game result.

1. Application ap-bBHgtbks4R5YLQeoRh2gBc, call fc-01MAJJ1Y57QQHSKT4T33TYJRJ8. The platform interrupted the run during trial-miss201. Its automatic restart found the existing output directory and failed. The last complete checkpoint `/3d66138f95b3646e369e3e799d1b26885cccee81/receipt.json`, SHA-256 6f5e75bb99cd4150a0971ce931fa27d62bac6f6c3354516a29f88d65725d0c8c, ends with base-miss201. Stopped that app. A local preflight then stopped before submission because the rolling log only retained ten of the fourteen successes. The stored receipt, rather than the last lines of the log, determines progress.
2. Application ap-Ow0BO1cC7ZEvEuJLKy4QGw, call fc-01MAJJGTZ418AQK0ZTPJ9YG2HH. Verified all 179 entries of the fourteen completed visits, repeated the hardware and game readback gates, and ran only the seven missing visits. The new root holds the remaining visits and `/3d66138f95b3646e369e3e799d1b26885cccee81-remaining/receipt.json`, SHA-256 fb7bd6f16199618ed0f183f8d4ae5b680b0b55cc47f4b434094f15b8b000d001, which embeds the exact first receipt. Resolve an entry under the first root if listed there and the second otherwise. Confirmed stop. No completed gameplay run was repeated.

The [probe](../../tools/cloud/rack_probe.py) checked WebGL2 readback and the game's two views at step 2442 on each allocation. Both probe images matched the corresponding replay. The volume lists 210 distinct entries across the ten pairs and original gate, including lossless images and logs by visit. Retrieved 67 selected entries, checked their bytes against the receipt and decoded the returned pictures. No page errors or lost contexts in the verified visits. No personal machine or public service. This is not a headset benchmark.

MEASURED: across 94 matched stereo samples, 44 differed in one or both eyes and 50 were identical. In the standing flashlight comparison at 2571, 20,633 / 19,907 pixels changed, left / right. The [pair check](../../tools/lib/rack-pair.mjs) separately verifies each model, all observed body and rules steps, player controls, creature poses and outcomes. No tolerance between the T4 runs. Pair digest 5af37bb3c1e76410d67e2257954ba67b69a6efc779f87d22dc6964db24846a01. Combined proof 60c723bbf0874e5e9aa7960e7d67a979d1d7ea91e0d743596506a136fd8930a2. Room check ea53cd178fa3b006bc65e25ab3cf606a9473f1df9bae216fff3846a1ee395556.

The software control covers the one catch, not a second set of eight tests. Controller rows and rules events match exactly. Comparing Chromium versions gave 5,935 small numeric differences in 6 rotation-derived fields on 3,016 steps, maximum 3.5527e-15. Only the fields and bound in the [replay instructions](../../FLOWS.md#replay-the-halberd-rack-and-tent-escape) are allowed. No cross-renderer pixel comparison. Trace d98ab0646e80eaa3710c693964852f7798707d03dab91b5ea21433818c27b307. Software recording 7e5a579b52102ecfa93642e97d5c18aa55796797009b04a09afa63d43f630f6c, proof 92d6879d99ef7d377943afeedb36b1e4541c1ea76e2752303628e3f51163db26. Hardware catch body 629c55c6f6a7f0b99f23ac81179b293e2ef5c76f7cbe06e5ddda7146ecc4e975, event record aefb7e6542fad3812b6eccb79bf4458b8da17f5a25f40d410907d69c319aa64f.

## Build and verification

MEASURED: old game f55724f95555513ba1c508f62981f6d17125ea05, package f5a6c10fad762ae137ead6e0f4a331b3941d98238092e23ba7e413b3bd7726c1. Its records commit 01d39f4eb4536a2ded7e613c17d0303b1a00c602 changed no application input. Museum owner 2578f12bc45cfa52a79ac0c83606a4c0434fc1ea. Merge 3d66138f95b3646e369e3e799d1b26885cccee81, tree 50e7a001030572d284e2b90086412e8048530ffe. Model 1f1fc073fa02620ec9faf1ff6d57ed2f10f9082afd5184efa1e95ac2bad68cf7, 42,772 bytes. Isolated and installed packages match: 135 files, manifest 42a6bdefa1c013350dcd1375a74e1acba20d83bf8d6a1ab96e2384450d7c25d7, client 57fe0c94d9d70d1e44eb784e85bdf5a7eb58448e0a0ec163bd91a869008b70fc. Of the previous 134 files, 132 are unchanged. The HTML and script changed and one GLB was added.

The hand check passed 339/339, board 18/18. All five Film samples matched in three orders. Smoke passed. The compiled client reached the office with 124 responses, capture f5d5fe3083dfdcbd4be7edfd636abd0e54bc6942376d34066f15842f7d185fe1. Simulated wins 4.7% / 54.7% / 71.2% on 1,500 nights per style. All 600 frozen results matched. No night-rule or tuning change. The first rotation check compared the spellings 273 and 273.0 instead of values. The first software verifier advanced the rules counter after the terminal callback. Checked numeric rotation and reread the original saved visit with the corrected test. The first pull comparison expected two rounded controller origins to differ by exactly 2 mm. Recomputed each expected origin separately at Float32 precision and required exact matches. No game patch or new capture for any of those checks.

## Next playable step

R643: keep the Listener visible on the close pass without moving the player or forcing a catch. Start with seed 27 after the 199 mm pull. Compare level, downward and turned views on the same still path. Separate a creature below the view from one blocked by the tent or passing through the guard. Try a continuous, local correction to the drawn path only if it clears the guard, tent and hall. Recheck both eyes on the managed GPU. Keep every stick and grip input, hearing rule, chase, search, catch at 50.25 s and successful 201 mm entry intact. Reject a jump, a new obstruction or a changed outcome. Keep R506 open for the red light, rail warning and the threat in the repair view.

UNKNOWN: feel of the grip or step, comfort on the turn, real headset performance, and how quickly a player can identify the threat. The creatures are still stand-ins. No change to the [signed-out test](lead-1035-window.md#quest-playtest), the earlier desktop preview or [R506](lead-1105-pulse.md#the-red-light).
