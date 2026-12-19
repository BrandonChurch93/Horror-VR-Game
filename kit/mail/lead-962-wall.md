# A fixed wall light for the Sculpture court PA

Dec 19, 2026, Mountain Time. Rough Phase 5. R454, following [the first visible warning](lead-959-pa.md), [the plug](lead-960-plug.md) and [the swing](lead-961-arc.md). [Repeat the wall comparison](../../FLOWS.md#moving-the-pa-warning-off-the-door-lead-962).

## What holds the light

MEASURED: on [the previous game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8bb7a60db2aa5762587d13f4ef7d20d01c2a577d), the red light sat on the recessed board of the door. It looked mounted because that door never moved. The emulated hand opened a smaller temporary door in front of it. Removing the real board would leave the light hanging in the air.

The [room reader](../../tools/lib/pa-wood.mjs) compared the loaded oak to the indexed room file. It separated the 238 triangles of the door frame and panel from the 88 triangles of the top, sides and floor in the inspection volume. It kept connected boards together: the bottom plank shares a plane with the back of the door. A test using just the depth of each face would count some fixed wood as moving.

I cast rays from the room towards a nine-by-five grid on the back of the light, including all four corners. On the old board there was oak behind 45 of 45 points. With the door boards excluded, none of the points had backing at the light. This is a calculation on the mesh, not a change to the game.

The [new room line](../../data/rooms.json) places J9's light on the west wall on the lock side of the cupboard, facing into the room. Its position changes from (0.421, 1.83, 36.742) to (0.15, 1.315, 36.37) metres. Its 120 × 50 × 12 mm box fits on the plain band of plaster, with 10 mm above it before the upper moulding. The support is part of the room, not the cupboard. The [recipe](../../pipeline/blender/room.py) requires the trim and checks the lamp against it, the end of the top board and the map point.

The room file used by both packages is identical, SHA-256 `c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837`. The two triangles of `sculpture_wall` span the mount at x = 0.15 m. The new lamp's nearest face to the player is at x = 0.162 m. The entire box is clear of the closed door's oak along x by 248 mm and of the fixed sides along z by 170 mm, rounded to millimetres. These are separations along axes, not hand clearances.

STATED by Play 289: the fixed wood has no suitable outward-facing flat of this size. A higher location was proposed at (0.15, 1.47, 36.255) m. It is 0.645 m along the wall from the map point. The limit in [the ownership check](../../tools/ownthings.mjs) is 0.6 m. Keep that check. The new position is 0.53 m along the wall from the point. Do not widen the check for the sake of a more convenient crop.

## Which game changed

MEASURED: Play 289 supplied one direct child of [records 284](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b9e22f817209f544785628fe7f08097e1d67b439). The bundle was 2,992 bytes, SHA-256 `fb079111bea499db71e49e55a714edef5362f9ce9fc5c631b52935e581f6f4e4`. Game `41001a61fbd406ff32f126883db3976af1794fba`, tree `b0b446cebd39023f9c5c8218fa85887f3978411d`. The only changed paths are the room list and the Blender recipe. The only changed numbers in the room list are the three coordinates above. No change to the plate, plug, hand targets, grip distances, hold time, darkness or collision rules.

STATED in Play 289b: the owner's gate failed on free disk and the name of the work branch. It did not run a browser test or a new Blender bake. MEASURED here on an isolated build checkout: the recipe emitted the exact new line, the ownership check had no refusals, and the gate passed with 23 approved pictures and 4,831 tracked paths. This checks the recipe and supplied room, not a new bake.

The [pinned distributions](../../tools/lib/comfort-release.mjs) have 130 files each. All 128 companions matched byte for byte, including 124 tracked public assets. The differing files are the HTML and the main script. New script SHA-256 `97b4a10614adb8efeae51f22b8c8910860dde8481f1ca98caef0c33160faaeb9`. Inventory SHA-256 `95ed068c391a7bd8030ddbfc138c16353568f3b526dcaa7e81f981885e19cb0d`.

## Cost with the cupboard shut

MEASURED: [the probe](../../tools/lib/pa-cost.mjs) ran the same five views with the usual scene and with the previous 24 named loose objects plus the Storage wheel. The ordinary pass showed 23 of those parts, the second showed all 25. Neither has a moving J9 object in the room inventory. The complete program keys, including depth passes, matched: 53 for Quest graphics and 57 for desktop. No new or missing key, no change in calls, shadows or triangle totals between games.

| View | Quest flat calls | Shadow calls | Calculated Quest calls | Desktop calls |
| --- | ---: | ---: | ---: | ---: |
| Court arch | 68 | 19 | 117 | 82 |
| North-west | 92 | 25 | 159 | 106 |
| South-east | 94 | 18 | 170 | 108 |
| West | 108 | 27 | 189 | 122 |
| Facing the cupboard at J9 | 20 | 4 | 36 | 34 |

For the two-eye estimate the shadow pass counts once, the rest twice. The west view stays below the stop at 195 calls. These are cold, short probes, not a speed measurement, a test of the real door open or permission to spend the difference. The actual hand visits have separate counters.

## How the guard got there

MEASURED: [the walk](../../tools/lib/pa-live.mjs) starts in the office on seed 54. At 44.50, 44.75 and 45.00 s the guard faces J9 with the flashlight on. The PA is broken and the repair has not started. The test takes pictures on each side of the blink before touching the handle. It does not add a fault to a stopped game.

I first checked the new test against the [previous door test](lead-961-arc.md) on the same game, `8bb7a60db2aa5762587d13f4ef7d20d01c2a577d`. All ten flat Quest pictures and six shared stereo pictures per working hand matched the old RGB and game states. The keyboard visit made 197 rule calls. Each hand visit made 220, including 37 grip samples. This control is separate from comparing the two games.

With the new position, holding E from 45.00 to 47.00 s completed J9. At 48.00 s the key was up and the mark green. The pictures at 48.50 and 49.00 s show the tablet raised and lowered respectively. The view through a raised tablet is not a test of the colour on the wall.

With either emulated hand the controller missed the handle, then took it. The test includes holding still, swinging, reversing and taking the handle again. At 50.50 s the guard had earned half a second. At 52.75 s the temporary door was open and the guard had earned one second. At 53.25 s the plug had moved and the guard had earned 1.50 s. The rules recorded the repair at 53.75 s, with two seconds earned. The first saved green frame is at 54.25 s, not the instant of repair. Both grips were released at 54.75 s. The flashlight was in the opposite hand. No part of this walk proves that a physical hand clears the cupboard.

## Checks outside the repair

MEASURED: the simulation ran without the distance cache. Across 4,500 nights the careless, average and careful players won 4.7%, 54.7% and 71.2%, respectively, unchanged from Round 15 at the reported precision. The inputs matched the candidate. SHA-256 of the balance report: `f593fdd14e656c6adeb79bb03991d0d13866e395174ba00925faac58060e6d4f`.

Five 960 × 540 Film test frames of the court sweep (0, 45, 123, 240 and 359) matched in order, in reverse and on a fresh page. Their five reported digests also matched the previous game. The test used SwiftShader. Report SHA-256: `de3fda6eb0140dc802ed73fc964f916608633c89d58f1f5b5be18b51c2d50d63`. This is a repeatability check, not a new film preview or a hardware measurement.

The first smoke run passed live start and movement, autopilot and the film capture. It stopped while loading the first stand-in comparison: `page.goto: Timeout 30000ms exceeded.` The log remains in the workspace, SHA-256 `7e2fdf5b5e9ee8c6c3f4d2f468b16e505f0e1c7e78b5ac771e29c43f296d5e5c`. The cause is UNKNOWN. I repeated the entire suite in a fresh browser with the same code, same game and same timeout. All six comparison lines matched the previous game, including four distinct frame hashes and ten completed stress nights with twelve faults requested two seconds apart. Retry log SHA-256: `316127995ab49a1a1cbc9b216dcfae581b1e145c6db95dcd0702e61c13093e28`. The 24 local Film texture links were removed; the original 130 files matched the release again.

The standard browser game client also opened the Security office in the compiled game, with 119 verified replies. I checked the 1280 × 720 screenshot against the saved state: 12:05 AM on the game clock, in the office with the flashlight on. Image SHA-256: `c8922f7b738cf521d22586f28119cbf738bc9f3e9219206297740530222e913d`.

## What the player sees

MEASURED: the new light had plaster immediately behind all 45 test points, both with the door in place and when excluding its boards. Independently, [the static volume check](../../tools/lib/pa-sweep.mjs) examined 22,564 triangles across 17 meshes in the court. Only the plaster at the back reached the test volume. Nothing intruded in front of the mounting surface. This does not check a moving hand or a future cupboard.

The table counts pixels in the original game frames, not the JPGs. The first two columns compare each light's bright and dim frames before the repair. The third counts strong green pixels at the new position after the repair. Each eye gave the same counts with either glove doing the job.

| View | Blink on door | Blink on wall | Green on wall |
| --- | ---: | ---: | ---: |
| Desktop, 640 × 360 | 1,583 | 622 | 622 |
| Quest graphics, 640 × 360 | 1,560 | 618 | 618 |
| Emulated left eye | 2,947 | 1,143 | 1,143 |
| Emulated right eye | 2,908 | 1,130 | 1,130 |
| Quest graphics, 1280 × 720 | Not recorded | 2,471 | 2,471 |

The wall light is smaller on screen. No blink remained at the old location. The new location had no blink in the old game. Both parts of the blink and the change to green register in each eye. The thin red rectangle in the dim frame is not a missing light. The glove, the instruction and the yellow handle still compete for space. The green handle on the temporary door is a different object from the wall light.

MEASURED: at 46.00 s, while E was held, the two-line instruction at 640 × 360 covered the centres of 428 of 624 projected light pixels on both flat settings. Of the 196 outside the instruction, 194 were strongly red on desktop and 192 on Quest graphics. The earlier single-line prompt covered none. With the same input history at a native 1280 × 720, the held instruction took one line and covered none of 2,490 projected pixels. Of those, 2,471 were strongly red. This is a separate visit, not a scaled copy. No browser text rectangle was used to judge VR.

The [audit](../../tools/lib/pa-audit.mjs) compared nine saved visits in seven views: 86 draws, 122 viewports, 1,865 game rule calls and 1,097 local requests. It rejected 38 deliberately bad comparisons, including a displaced guard, wrong wall, frozen blink, old pixels and a light behind oak. Two independent reads agreed on the report, SHA-256 `eb2f0bd73ebd514516649dd10720c4837a046ea4a52166020d101b3adbf5b164`. The old and new hand visits each use the temporary door. No moving oak or physical headset is shown.

## Why the full oak door must wait

MEASURED by calculation only: I turned the 238 oak triangles about the vertical hinge line at x = 0.432 m, z = 37.1985 m. I kept the other 88 cupboard triangles still. At zero degrees the lamp projections had to reproduce the closed views from the game. I tested the ray through each projected pixel centre in five-degree steps from shut to 90°. At the recorded stand these are the worst samples:

| Camera | Fewest clear rays to the lamp | Angles at that minimum |
| --- | ---: | --- |
| Flat, either setting | 0 of 624 | 25° through 45° |
| Left eye | 0 of 1,166 | 20° through 55° |
| Right eye | 152 of 1,154 | 35° |

The eye distances use the continuous turn, not just those samples. The largest horizontal radius of any door vertex bounds every point on its triangles. An outer edge at eye height attains that bound when it turns towards the eye. I verified the nearest point on the triangles at that angle. The minimum distance from the wood to the left eye point is 13.103 mm at 60.742°, to the right 44.911 mm at 55.753°, and to the flat camera 28.415 mm at 58.184°. The [calculation](../../tools/lib/pa-sweep.mjs) gave the same distances for both working hands. Plan digest: `c849b68c3e307a77ff2bb32d7353e02dec31ed62674e9e8d8d4dfbe0879ca1d5`.

These are camera points, not the player's face, headset shell or controllers. A nonzero gap to a point is not a comfort pass. This proposal has not been built or rendered. It excludes the knob, hand and other fittings from the moving wood. Do not use a light drawn through the oak to disguise the obstruction.

## Attached comparisons

- [776](../../deliver/Horror%20VR%20Game%20-%20776%20-%20PA%20warning%20on%20the%20door%20and%20on%20the%20wall%2C%20with%20E%20held%20at%20two%20screen%20sizes%20-%201280x2088.jpg): the warning before and after on both flat settings, then the held instruction at two sizes. Look just below and to the right of the lock.
- [777](../../deliver/Horror%20VR%20Game%20-%20777%20-%20Left%20glove%20swinging%20the%20PA%20door%20before%20and%20after%20the%20warning%20moved%20in%20emulated%20VR%20-%201280x2100.jpg): both emulated eyes during the same left-handed swing in the two builds, then the dim warning with the temporary door open. The fixed wood behind the temporary door is still visible.
- [778](../../deliver/Horror%20VR%20Game%20-%20778%20-%20Right%20glove%20at%20the%20PA%20plug%20and%20the%20green%20signal%20after%20repair%20in%20emulated%20VR%20-%201280x2100.jpg): the old green position, the right hand pulling the temporary plug and the new green position after release. The first and last pictures show the same moment in different builds.

MEASURED: the [sheet tool](../../tools/lib/pa-plates.mjs) and its repeat agreed on all 13 placements and the sheet record, SHA-256 `c9398353cbeedb23ed5c7bba9213eb8d986d9d1781d416ae4ee1b9b48299c4cb`. I looked at all rows at native width and at phone size, then verified each rejoined image. The copies shared in chat decode to exactly the same RGB as the originals. No new preview film.

## What remains open

R454 and QA 7 stay open. Keep the wall mount in [the game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/41001a61fbd406ff32f126883db3976af1794fba). Before making the oak move, find a door path that clears the recorded view and grip without moving the guard or changing reach, input or timing. Test the amplifier face, plug, glove clearance and short-window prompt separately. Repeat the sightlines, paid motion and full drawing-cost checks on the actual moving geometry. UNKNOWN: physical headset clearance, comfort, performance, and how noticeable the smaller light is while being chased.
