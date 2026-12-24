# The halberds fall as the guard runs past

Dec 23, 5:42:36 PM MT. R644, job 491. MEASURED in the game with emulated Quest 3 controls. The Armour hall rack now tips over in 0.7 s instead of snapping flat. The 40 cm pass still starts the hunt with one clang. A 201 mm pull opens the tent. At 199 mm it stays shut. Step back 20 cm then and the Listener catches the guard at 50.25 s.

The [night owner's change](../../src/game/things.js) affects what the guard sees, not what the Listener hears. At the first knock the three halberds and their wooden stand tip as one piece. The turn starts slowly, accelerates and reaches the old flat pose after 42 body intervals. A player who keeps running sees very little of this. [Looking back under the flashlight](#pictures) shows the difference without changing the chase to stage a better view.

## The run to cover

MEASURED: the [seed 27 path](../../tools/lib/rack-route.mjs) starts from the title. Use the sticks to run past N15 and take the campaign tent flap with the left glove. Try a short pull, release, then take it again. The columns change just one stick axis for six steps starting at step 3001. Within either approach only one held hand sample changes between the two final pull distances. The input check compares the common history up to each change. No player placement, patrol edit, forced hide or catch.

| Pass and second pull | Stay still | Give the backward input at 50 s |
| --- | --- | --- |
| 40 cm, 199 mm | Outside as the Listener searches | Step 20 cm back and get caught at 50.25 s |
| 40 cm, 201 mm | Hidden during the search | Remain hidden |
| 50 cm, 199 mm | Outside, no hunt | Step back, no catch |
| 50 cm, 201 mm | Hidden, no hunt | Remain hidden |

MEASURED: the close runs cross the 45 cm trigger. They give one N15 clang at 41 s. The Listener hunts, starts searching at 46 s and returns to patrol at 56 s if the guard is still alive. The wider passes have no clang. The deeper pull crosses the 200 mm threshold and the rules record cover at 44.5 s. The seven uncaught runs end at the 69.5 s rules check, not at dawn. The catch stops body updates at 3016 and the eyes continue through the lunge. Before and after: 32,251 body steps and 2,155 rule calls per version across these eight paths. [Inputs and results](../../tools/lib/topple-proof.mjs) 922de6c64c4f7b46ee00eaed952c72b5c73e58197c5024c66890fa1b389f8577.

MEASURED: the [previous close-pass fault](lead-1108-pass.md#where-to-look) remains. On the noisy 199 mm pull with no backstep, visible mesh triangles crossed the vertical line from the guard's feet to eye height on 55 of 121 observed steps in each version. With the 201 mm pull the count was zero in that window. This is a geometry test, not the number of frames in which the creature can be seen. The rejected detour is not in this game. No claim that the search animation, floor contact or sight lines have been fixed.

## Clearance

MEASURED: the [animation check](../../tools/lib/topple-arc.mjs) used the original room and rack, position (10.7, 0, 24.3) m, yaw 273 degrees. From steps 2461 to 2503 the rack turns a quarter turn. Its origin rises by 16 cm times the sine of the angle. The supporting edge slides 16 cm along the floor rather than staying pinned. This is a drawn response to a rule event, not a new physical obstacle.

The [sweep](../../tools/lib/topple-sweep.mjs) tested 337 distinct poses at eight subdivisions per step. It used 564 rack triangles, 40 floor triangles and 8,226 other triangles in the hall. At least four unique support points touched the floor within tolerance at each sample. The maximum absolute floor-height error was 1.468942e-8 m. Non-floor bounds include the arc between samples and a storage allowance. The eight separately placed objects include the shield and gauntlet; their bound allows rotation about the recorded origins, not a throw.

MEASURED: the four points on the sliding edge stay over one floor triangle (index 37). Each follows a straight segment in plan as the cosine of the angle changes from one to zero. All eight endpoints sit at least 37.20 cm inside the triangle after allowing for rounding. Since the triangle is convex, the whole strip stays inside. The same check failed when that triangle alone was removed from a copy of the test geometry.

| Lower bound on separation, rounded down | Centimetres |
| --- | ---: |
| Built room, excluding floor | 23.39 |
| Gauntlet at rest | 385.85 |
| Guard envelope | 18.22 |
| Left glove | 1.99 |
| Right glove | 2.44 |
| Flashlight | 1.40 |

MEASURED: the guard and hand rows take the minimum across 5 distinct hardware motion records and the independent software catch. Each covers 76 consecutive body poses from 2430 through 2505. The guard bound joins the foot and head positions, expanded by the configured 4 cm. Each glove uses 1,362 posed vertices and 2,160 triangles. The flashlight uses 1,008 vertices and 504 triangles. The check encloses the straight path of each recorded vertex between samples, refines close boxes by indexed face and subtracts an allowance of approximately 1.2173 mm for rack curvature, storage and pose reuse. UNKNOWN: arbitrary real controller movements between readings or other routes. Separate props ada8a46e8d7820e782716f3c41de8b6a75720b21e80855c7733aaa96eab82724. Hardware hand records ec96da609af26cb88e4a654eec232ce44dba4c3cfc9565c9f0c9f29e3fdea6cb.

MEASURED: a return to the fallen rack gave the two expected clanging events, at 41 and 60.5 s, with no second fall. An earlier return ended in a catch at 47.25 s in both versions. A fresh session starts upright. The 50 cm miss leaves the rack upright. The standing and flat matrices match the old ones. Both 3,510-step shield controls match, including the 289 samples of each. The shield still uses its original timing.

## Cloud check

MEASURED: one managed T4. App ap-3ChqXboJCosoqHInp52l2h, call fc-01MAJQ7X6JK8R46N6PEZR9BEQZ. Volume horror-vr-topple-491, receipt /03fa13168ff738a2bad1ede7984aa93237279b02/receipt.json, SHA-256 f45bdb58eeeaa1cd2b463403c8780a3d8f0b3c7f3c442d75637b0aeb1823fa0b. Host Tesla T4. Chromium 140.0.7339.16. WebGL2 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The [job](../../tools/cloud/topple_probe.py) checked hardware drawing and readback, then one live stereo view at step 2442 before proceeding. No public endpoint. The [reader](../../tools/cloud/topple_result.py) waited on the original call. Stop confirmed. The volume retains the committed files.

The [verification](../../tools/lib/topple-cloud.mjs) covered 23 visits: one probe, eight gameplay pairs, two looks at the settled positions and a separate retreat pair. All 91 returned files checked against the 286-entry catalog. The full set of eyes stays on the volume. Site b09b0aab078771f497eadba67fe2e228cac36980ab23cecd9ea745bb79b7d819, test programs 1f0a0c6708fb1415c63cde6e42a518a937a619fbd1d30146b6b668fe43aecbbc, pair record 5fec48130d7950e356edc8d8927f3c13ea64bc30d74dc2f050e659ecdb5b5c29. Within each pair the controls, game steps, sound events, grip, pursuit and ending matched. The two room versions differed only in the rack pose during its fall and the resulting draws.

MEASURED: of 131 matched stereo samples, 16 changed, 16 in both eyes. The other 115 matched exactly. All 99 samples outside the fall, including misses, matched. Compare eye hashes for every sample; 30 paired samples also had both full images returned and decoded locally. At step 2480 on the retreat, 18,188 / 19,533 pixels differed in the left / right eye. A pixel difference need not be recognisable to a player.

The separate local software catch measured 2 changed and 17 identical stereo samples. The two renderers received identical controls and rule events. On their 3,016 common body steps, 5,935 numeric values on 3,016 steps differed in the narrow set of permitted rotation fields, with maximum absolute difference 3.55271e-15. All other body values matched. Do not compare pixel hashes across renderers or interpret a T4 result as physical Quest performance.

## Pictures

MEASURED: each row is the complete left and right view, 640 × 640 per eye. Captions are outside the game view. No brightening, crop, replacement art or compositing into the game. [Picture recipe](../../tools/lib/topple-stills.mjs). Checked JPEG record dcb402d6d84086c5a3a935b78a31c341f5b0fbd962d8420afe0e73e3b31f879b.

- [1275, before and after](../../deliver/Horror%20VR%20Game%20-%201275%20-%20Halberd%20rack%20on%20the%20same%20step%20before%20and%20during%20the%20fall%20in%20emulated%20VR%20-%201280x1400.jpg). Step 2480 on the backward inspection. The old rack is already down. The new one is still tipping.
- [1276, the fall](../../deliver/Horror%20VR%20Game%20-%201276%20-%20Halberds%20tipping%20through%20the%20flashlight%20beam%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 2472, 2488 and 2503 of that inspection. The player backs away and turns on the light at 2468. This is not the run used to prove the escape.
- [1277, the way to cover](../../deliver/Horror%20VR%20Game%20-%201277%20-%20Running%20past%20the%20rack%20and%20pulling%20the%20campaign%20tent%20open%20in%20emulated%20VR%20-%201280x2100.jpg). The shared approach at 2442, the deeper pull at 2592, then cover at 2821. These are game samples on the sprint, not a continuous recording of the flashlight inspection.

The attached [earlier Preview 06](lead-991-night.md#preview-06) is silent and contains flashes from 13 to 14.5 s. It shows a previous playable night, not the new fall. No new film, audio generation, final render or publication.

## Build and verification

MEASURED: [replay instructions](../../FLOWS.md#replay-the-falling-halberds). Installed comparison 3d66138f95b3646e369e3e799d1b26885cccee81, package 42a6bdefa1c013350dcd1375a74e1acba20d83bf8d6a1ab96e2384450d7c25d7. Previous branch tip 9289281e410e6225d294e62151e76ffd839f4cd0. Night owner 3694c21aab93e361a7e6bd296b700650ef6b0fdf, bundle 653321090554cd79106b3830c7c5ac65158a0690c97db291e1b4cf253dbf640b. The two-parent game 03fa13168ff738a2bad1ede7984aa93237279b02 has tree c1db5956c4add7dedc8e6751a3974126e1428b37. Only src/game/things.js changed, to 683d90c2264c887832c7d76afb2ed2df5386dd46. Rack GLB 1f1fc073fa02620ec9faf1ff6d57ed2f10f9082afd5184efa1e95ac2bad68cf7. Package 81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c. Of 135 files per version, 133 match exactly. Only the script and its HTML entry differ.

MEASURED: 18 headset board lines, 339 hand checks, five deterministic film views, the desktop smoke test and a client opening the office all passed. Client picture 1267bf714ce6bebb9e2d451e350059e13efbb91fbc210f50684ed5ba3a009e33. The 1,500-night balance results were 4.7% / 54.7% / 71.2% for the three scripted players, unchanged. All 600 frozen comparisons matched on the verified grid. Not human win rates. Complete comparison 6303e93c4d0bea25b4b8e752d868dd9901460fff4ff06e19a1e8cf602463b8d3. Hall record de97941b961700023a0952175bf329e7ae8b9794d745aa04d9d7c7750ffa33d1. Software comparison cdb51dd3df5bd769790146b739982894f273a66975e6b3f021a91acff63311aa.

## Next playable step

R645: check whether a visible threat, the red fault light and the repair controls remain readable together. Start with the interrupted Storage valve and tablet replay from R640. For seed 666 keep the ten-second wait at 7737 as a shelving control. At the shorter wait try a voluntary rightward glance near step 7752, or release the rim and turn if needed. Find a playable approach with a visible enemy during the repair itself. No forced camera or actor edit. Match the same wrist turn and glance with and without the tablet, then swap hands. Check the cloakroom warning separately. Use both unaltered eyes. Distinguish an enemy outside the view or behind a shelf from one hidden by text or the tablet. No layout change without a measured failing pose. Keep R506 open and R643 separate. No fourth detour.

MEASURED on the [earlier walks](lead-1044-valve.md#visibility-in-both-eyes), not the new game: at seed 666 the guard looked down at the valve with the tablet lowered. At all 24 repair samples on each walk, the Listener's root was behind the guard. After the 7.5 s wait it was 128–160 degrees to the right, rounded to whole degrees. After the 10 s wait it was 107–119 degrees to the right. At step 7737 on the latter walk it was 109 degrees right, not in front of the lettering. These are horizontal bearings, not a visibility test. A head turn might reveal an intervening wall or prop instead of the Listener.

MEASURED: the [sight grid](../../src/sim/night.js#L385) puts the Storage shelf rack_n1 on the line to the Listener at both halfway samples (7587 and 7737). Of the 48 samples only 7752, at the end of the shorter wait's repair, had a clear grid line. The bearing there was 160 degrees right. A player must be free to let go to look back. That would test an interrupted repair, not one with the glove still on the wheel. UNKNOWN: visibility in the rendered eyes during the turn.

To reproduce that timing, use the [valve inputs](../../tools/lib/tree-xr-valve-live.mjs) for short and ten on d9d7629dde5a469fff0023dd55ec667279d313fd. Keep records with the active wheel prompt from take-rim inclusive to end-turn exclusive. The head's horizontal yaw was zero. The signed yaw to the Listener is atan2 of minus the relative x and minus the relative z. Apply the static clearLine sampling to these two positions and check the first occupied cell centre against the [furniture rectangles](../../data/map.json). This ignores height, moving props and the tablet. Record of these checks: 137da28d87a901f35604b701efaf3970ae7f5a691b0d8d8d5dc1a615c21092cb. Do not use the earlier catch or the later search as evidence of a visible enemy during repair.

Use the [Storage repair record](lead-1105-pulse.md#the-red-light) as the control. Leave the [signed-out Quest check](lead-1035-window.md#quest-playtest) to the main chat. No public update, fourth detour, paid audio, quality restart or full render.
