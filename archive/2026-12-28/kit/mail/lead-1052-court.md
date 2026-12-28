# Lead 1052 · Dec 21, 2026 · The mop bucket and the run for cover

MEASURED: walking into the mop bucket in the Sculpture court and looking back ended in a catch. Two small stick movements to the same place kept the bucket quiet. Sprinting for the sheeted scaffold after the clatter did not save the guard, even though the grip worked. Starting the same run 1.25 seconds earlier got the guard through the search. This is one first night on seed 19, not a general grace period.

## What the player sees

- [1070, the turn](../../deliver/Horror%20VR%20Game%20-%201070%20-%20The%20mop%20bucket%20and%20the%20same%20turn%20with%20and%20without%20a%20clatter%20in%20emulated%20VR%20-%201280x2100.jpg). The bucket before crossing, then the same view at 130.75 seconds with and without the knock. The last row shows the pale stand-in coming around the plinth. The view, the flashlight and the guard's position match. The player has half a second left in the last row.
- [1071, the catch](../../deliver/Horror%20VR%20Game%20-%201071%20-%20The%20Listener%20stand-in%20closing%20in%20and%20lunging%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). The Listener at 131 seconds, at contact, then 0.60 seconds into the lunge. At the end its head reaches the picture edges. This is the current substitute, not the approved finished creature.
- [1072, running after the knock](../../deliver/Horror%20VR%20Game%20-%201072%20-%20Sprint%20to%20the%20scaffold%20grip%20and%20a%20catch%20during%20entry%20in%20emulated%20VR%20-%201280x2100.jpg). Looking toward the scaffold, drawing its edge with the left hand, then getting caught while entering. The gesture registered. The guard had not yet reached cover. The last row is very dark: the entry fade was still over the catch.
- [1073, leaving sooner](../../deliver/Horror%20VR%20Game%20-%201073%20-%20The%20earlier%20sprint%20and%20the%20view%20from%20inside%20the%20scaffold%20in%20emulated%20VR%20-%201280x2100.jpg). The left grip, the search seen from inside, then the same hiding place at the end of the sample. Look at the narrow gap to the left of the main tear, just above the grey exit handle. Part of the head shows at 137.50 seconds. By the last row the Listener is on patrol and the gap is clear. This is not dawn. The climate alarm still needs attention.

These are the ordinary first views in both emulated eyes, 640 × 640 pixels each. The labels are separate. No diagnostic image, increased exposure, substitute camera or inserted enemy is in the pictures. The game sound was off. References to sound here are to signals and responses recorded by the game, not to an audio mix.

## What made the difference

MEASURED: [controller inputs](../../tools/lib/court-xr-route.mjs) on [the compiled R575 game](../../tools/lib/court-xr-live.mjs), first night, right trigger at the title, left stick through the west door of the Security office. The only awake creature at the crossing was the Listener. The only outstanding job then was J3. The sheeted scaffold H13 was open and the other court hiding place H14 was shut. None was selected by moving an actor, forcing a fault or setting the clock.

| Visit | Crossing in s | Path to bucket in m | Direct to step in m | Knocks | Footsteps | Hunt in s | Last heard in s | Last update in s | Guard |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| clatter | 129.5 | 11.680 | 10.623 | 1 | 20 | 129.5 | 129.5 | 131.25 | idle |
| early | 128.25 | 13.480 | 12.475 | 1 | 29 | 128.5 | 130.5 | 145.5 | alive at stop |
| sneak | 129.5 | 11.680 | 10.623 | 0 | 20 | none | none | 134.25 | alive at stop |
| dash | 129.5 | 11.680 | 10.623 | 1 | 29 | 129.5 | 131.75 | 133 | getting in |

The two turns shared the first 518 rules callbacks. In the two crossing steps, a full tilt and a stop became two half tilts. The latter entered the 450 mm circle at a sneak. Both ended 447 mm from the bucket. The game still reported a walk in that quarter-second window. All 20 step cues matched, including positions. The 9 m footstep was too far away. The 12 m knock at 11.68 m of path gave the guard away. At 129.50 seconds the Listener took the bucket as its target. There was no knock or hunt on the quiet turn through 134.25 seconds.

The paired turns matched in all 18 samples from the knock through the last movement step before contact. One full step and two half steps accumulated a different last bit in the guard's z position. The largest difference across world positions, eye setback and the endpoint of the flashlight was 7.105427357601002e-15 m. The angles and the controller input throughout the turn matched exactly.

The later sprint and the standing catch shared the first 519 callbacks, including the knock and first hunt. Their crossing pictures had the same RGB hash, 8ac02f20f3474e010a6c7ea4095639fe8b24b7a8c4716cb3358340db172b76fb. The earlier sprint removed only 75 stationary movement steps before looking down. The [comparison](../../tools/lib/court-xr-check.mjs) matched 36 packets from the crossing through the slide after accounting for those 75 steps. The guard still knocked the bucket at 128.25 seconds, but this time the Listener was 13.480 m of path away. It heard the first run at 128.50 instead. In both sprints it heard nine running steps. The run radius in this game is 20 m.

## Getting into cover

Both sprints took the same left grip at the same position. A 199 mm pull gave no request. Moving the hand to 201 mm took the cloth to its 200 mm limit and sent one request. The gameplay state changed on the following rules update, not at the controller sample. A successful request is not immunity.

| Sprint | Motion | Movement step | Hand in mm | Cloth in mm | Hand to edge in mm | Requests so far | Prompt corners inside L / R |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| early | hover | 7820 | 0.000 | 0.000 | 0.000 | 0 | yes / yes |
| early | grasp | 7821 | 0.000 | 0.000 | 0.000 | 0 | yes / yes |
| early | half | 7826 | 100.000 | 100.000 | 0.000 | 0 | yes / yes |
| early | short | 7830 | 199.000 | 199.000 | 0.000 | 0 | yes / yes |
| early | slide | 7831 | 201.000 | 200.000 | 1.000 | 1 | yes / yes |
| dash | hover | 7895 | 0.000 | 0.000 | 0.000 | 0 | yes / yes |
| dash | grasp | 7896 | 0.000 | 0.000 | 0.000 | 0 | yes / yes |
| dash | half | 7901 | 100.000 | 100.000 | 0.000 | 0 | yes / yes |
| dash | short | 7905 | 199.000 | 199.000 | 0.000 | 0 | yes / yes |
| dash | slide | 7906 | 201.000 | 200.000 | 1.000 | 1 | yes / yes |

The later slide at step 7906 led to entry at 132 s. The Listener caught the guard at 133 s. The earlier slide at step 7831 led to entry at 130.75 and hiding at 132. The noise of finishing entry had a 2.5 m radius. The Listener was 2.920 m of path away when the game tested it. Its last information remained a run at 130.50, not the hiding spot. It gave up at 142.50. The guard was still hidden at 145.50.

The scheduled picture at 131.75 in the early visit was still the transition, not shelter. Both the body and the hand still reported the flashlight on behind the black transition. At 132 the body was hidden and the drawn beam was off. The rules callback on that tick had already consumed the previous light input. The next callback at 132.25 had the light off.

| Visit | Contact in s | Guard state | Direct to guard in m | Game path to guard in m | Last heard in s | Age in s |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| clatter | 131.25 | idle | 0.777 | 0.840 | 129.5 | 1.75 |
| dash | 133 | getting in | 0.500 | 0.500 | 131.75 | 1.25 |

In the open the game checks both the direct distance and a path limit. During entry it tests the path against touch range. After entry it also matters whether the Listener heard that specific hiding place. The [rules](../../src/sim/night.js) were not softened. The report after the turn read “Night 1: The Listener caught you at 1:05 AM, with 0 of 3 faults fixed.” The report after running read “Night 1: The Listener caught you at 1:06 AM, with 0 of 3 faults fixed.” Both visits reached black at catch step 85 and the title at 180. There was one night report each and no automatic restart through 240.

## Repeating the keyboard comparison

MEASURED: the [flat comparison](../../tools/lib/court-xr-flat.mjs) read the two saved [lead 935 visits](lead-935-noise.md#the-four-paired-walks) rather than rerunning the older game. Each pair matched the Listener's node, mode, last target, time of hearing and player attribution on all 526 callbacks through 131.25 seconds. Seven sampled Listener positions matched in each pair. The maximum difference in guard position from 129.25 through 131.25 was 1.1157905839686269e-8 m. The clatter, hunt and catch times matched. The quiet recording had no night report.

The approaches were not identical. The times of all 20 footfalls matched, but 18 early positions differed by up to 0.211 m. At 4.75 seconds the keyboard reported a run and the stick a sneak at the same point. The Listener was dormant until 30 seconds. Keep that difference in the comparison.

FAILED: the [original distance check](lead-935-noise.md#what-the-rules-established) still requires 2 m or less from the last reached navigation point to the bucket. At the catch the route from node 6291 was 2.85 m. The interpolated figure was 1.220 m from the bucket and 0.777 m directly from the guard. These are three different measurements. Neither shorter number repairs the failed check.

## Both eyes

MEASURED: each live sample has a normal view, the same view with the Listener omitted for comparison and the figure restored. Restoration must reproduce every RGB value. The [image reader](../../tools/lib/van-xr-pixels.mjs) checks the exact lossless files and the two views separately. The [contrast test](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 squares whose mean brightness changes by more than 12. Its threshold is at least 12 such squares and a mean change of at least 16 across them. Head projection is the pixel count inside the geometric projection. Changed head pixels are the subset whose RGB actually changed. A projection alone proves nothing about walls, objects, the dark or recognition.

On the turn after the knock the first saved view that clears both eyes is 130.50 seconds, 0.75 seconds before contact. At 130.75 seconds the left eye has 118 changed squares and the right 121. The last sample before contact has 602 and 615. The [warning test](../../tools/lib/court-xr-check.mjs) requires the contrast grid and a strong change inside the projected head in each eye at all four of those pre-contact samples and at each sampled point of the lunge through step 84. Removing the head signal from just one eye at the first warning fails the test, on either side. These are samples, not a promise that the player will notice the Listener. Counts of full-prompt corner failures in the recorded packets: 0.

FAILED on the later sprint: the first recorded catch picture did not clear the contrast grid in either eye. The [entry blackout](../../src/xr/index.js#L304) was complete at the two preceding samples. The rules caught the guard at 133 s, movement step 7981. The two-step packet ended one step into the catch. Its [veil](../../src/xr/veil.js) was still 8/9 opaque. The left eye had nine changed squares with mean 12.4 and the right 33 with mean 13.5. Both grids first passed in the sample at catch step 6. The first sample without the entry fade was step 18. These later pictures cannot count as a warning before contact. No claim that removing the fade alone would expose the Listener through the sheet.

The quiet view is not an empty room. The Listener was on patrol in the Lobby. At 130.75 s only four squares changed in each eye. At 131.25 s five changed in each. None of the changed pixels in either picture fell inside the projected head. This is not evidence of a recognisable creature.

Visibility from the scaffold remains open. The [headset window](../../src/xr/hide.js) and the [physical sheet](../../pipeline/blender/room.py#L1431) are separate obstructions. For this level, stationary head the [window test](../../tools/lib/court-xr-check.mjs) intersects the saved head rays with the shell half a metre ahead. This uses the pinned emulator's default 90° vertical lens and the actual opening in the recording. The test refuses a turn or lean. These row limits do not apply to a real headset.

- At 132.50 s the entry fade was over. All 6,413 left and 6,500 right head rays fell below the window, past its soft edge. Neither eye cleared the grid. The right projection included 1,784 nonblack pixels in the grey [exit grip](../../src/xr/way.js), but none changed when the Listener was removed. Widening a tear in the cloth alone would not expose that head through the shell.
- At 133.50 s a strip low in the main tear cleared 32 and 31 squares. Of the head rays, 621 left and 614 right passed inside the dim window, 1,813 and 1,804 crossed its soft edge and 302 in each eye fell below it. Not one pixel within either head projection changed. The window alone cannot explain the entire obstruction. The reader rejects a false report of a head at this time.
- At 137.50 s both projections lay wholly within the window. The smaller gap showed 168 changed head pixels out of 1,204 projected in the left eye and 524 of 1,205 in the right. The creature is hard to identify through that slit. At 145.50 the comparison found no difference. Keep the dark sheet and this live test, not a brighter replacement picture. No claim of visibility behind the cloth or outside the recorded views.

| Visit | Sample | Rules s | Catch step | Listener | Projected L / R | Changed head L / R | Squares L / R | Mean L / R | Clears L / R |
| --- | --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| clatter | step-7771 | 129.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| clatter | step-7801 | 130 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| clatter | step-7831 | 130.5 | – | hunt | 521 / 520 | 521 / 520 | 85 / 86 | 29 / 28.9 | yes / yes |
| clatter | step-7846 | 130.75 | – | hunt | 548 / 544 | 548 / 544 | 118 / 121 | 46.6 / 46.2 | yes / yes |
| clatter | step-7861 | 131 | – | hunt | 1085 / 1087 | 1085 / 1087 | 188 / 196 | 41.9 / 41 | yes / yes |
| clatter | step-7875 | 131 | – | hunt | 3339 / 3343 | 3337 / 3341 | 602 / 615 | 41.1 / 40.8 | yes / yes |
| clatter | interrupted | 131.25 | 0 | hunt | 4303 / 4284 | 4299 / 4274 | 1045 / 989 | 71.9 / 74.3 | yes / yes |
| clatter | end-6 | 131.25 | 6 | hunt | 5103 / 5088 | 5096 / 5072 | 1127 / 1091 | 72 / 72.5 | yes / yes |
| clatter | end-18 | 131.25 | 18 | hunt | 55141 / 55227 | 54508 / 54999 | 5540 / 5242 | 117.2 / 124.9 | yes / yes |
| clatter | end-36 | 131.25 | 36 | hunt | 286847 / 290089 | 282468 / 285870 | 21107 / 22391 | 161 / 154.5 | yes / yes |
| clatter | end-72 | 131.25 | 72 | hunt | 278764 / 276669 | 273056 / 271658 | 21297 / 21679 | 150.2 / 147 | yes / yes |
| clatter | end-84 | 131.25 | 84 | hunt | 290307 / 293001 | 285015 / 287417 | 21179 / 21348 | 151.2 / 152.2 | yes / yes |
| early | step-7696 | 128.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7703 | 128.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7804 | 130 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7819 | 130.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7821 | 130.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7830 | 130.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7831 | 130.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7847 | 130.75 | – | hunt | 270 / 272 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7905 | 131.5 | – | hunt | 535 / 536 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7907 | 131.75 | – | hunt | 563 / 566 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7922 | 132 | – | hunt | 946 / 953 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-7952 | 132.5 | – | search | 6413 / 6500 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| early | step-8012 | 133.5 | – | search | 2736 / 2720 | 0 / 0 | 32 / 31 | 40.9 / 40.2 | yes / yes |
| early | step-8252 | 137.5 | – | search | 1204 / 1205 | 168 / 524 | 36 / 41 | 19.8 / 32.2 | yes / yes |
| early | step-8732 | 145.5 | – | patrol | 312 / 310 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sneak | step-55 | 0.75 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sneak | step-7756 | 129.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sneak | step-7771 | 129.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| sneak | step-7846 | 130.75 | – | patrol | 110 / 112 | 0 / 0 | 4 / 4 | 13.6 / 16.7 | no / no |
| sneak | step-7876 | 131.25 | – | patrol | 106 / 106 | 0 / 0 | 5 / 5 | 17.9 / 15.5 | no / no |
| dash | step-7771 | 129.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7778 | 129.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7879 | 131.25 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7894 | 131.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7896 | 131.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7905 | 131.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7906 | 131.75 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7922 | 132 | – | hunt | 550 / 557 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-7980 | 132.75 | – | hunt | 3550 / 3605 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | interrupted | 133 | 1 | search | 3158 / 3196 | 0 / 0 | 9 / 33 | 12.4 / 13.5 | no / no |
| dash | end-6 | 133 | 6 | search | 2150 / 2158 | 0 / 0 | 51 / 37 | 29 / 33.8 | yes / yes |
| dash | end-18 | 133 | 18 | search | 28587 / 28600 | 28435 / 28486 | 3022 / 2892 | 97 / 101.6 | yes / yes |
| dash | end-36 | 133 | 36 | search | 288077 / 288979 | 283654 / 285030 | 20241 / 21258 | 93.8 / 89.1 | yes / yes |
| dash | end-72 | 133 | 72 | search | 278871 / 276378 | 272975 / 271427 | 20630 / 20776 | 88 / 83.2 | yes / yes |
| dash | end-84 | 133 | 84 | search | 291363 / 292036 | 285703 / 286539 | 20544 / 20920 | 94.6 / 89.5 | yes / yes |

## Reproduction record

MEASURED: [how to replay](../../FLOWS.md#replaying-the-sculpture-court-chase). The [separate movement replay](../../tools/lib/court-xr-play.mjs) used the input, rig, hands, cover, movement and night code. It did not supply feedback to the browser. Movement advances at 60 steps per game second and rules at four callbacks per game second. Packets can cover multiple steps. Neither is a headset frame-rate measurement.

| Visit | Packets incl. tail | Tail | Movement steps | Callbacks | Stereo samples | Picture draws | Idle omissions | Rejected changes |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| clatter | 178 | 9 | 7876 | 526 | 16 | 40 | 0 | 11 |
| early | 209 | 0 | 8732 | 583 | 15 | 45 | 122 | 14 |
| sneak | 172 | 0 | 8056 | 538 | 5 | 15 | 123 | 10 |
| dash | 204 | 9 | 7981 | 533 | 19 | 49 | 123 | 12 |

The knock-and-turn visit drew all packets. On the others, only unsaved, motionless, one-second waits before looking down skipped canvas draws. All controller samples, offscreen work and rules continued. No omission at a saved picture. The checker rejected 47 altered copies of the evidence. There were 484 local replies across 4 visits and no blocked requests, failed requests or page errors. Network access was confined to the local game. UNKNOWN: actual headset performance, tracking, comfort, perception and sound.

Largest differences between the independent replay and browser: position or range 1.7053025658242404e-13 m, body angle 1.7763568394002505e-14 degrees, beam component 2.7755575615628914e-16, exit direction component 4.440892098500626e-16. Largest view rotation error 0.000006924807659011726 degrees, midpoint 0 m, eye spacing error 3.8067451413326125e-9 m. The first reader skipped the rounding check at callback zero and compared the two computed components of the outward grip direction as exact numbers. The corrected reader checks computed unit directions to 2 to the power of −49, including the first callback. A change of one trillionth to either the opening bearing or the direction of the exit fails the test. The per-step tolerance on world coordinates is 2 to the power of −37 m. Neither tolerance applies to raw sticks, grip state, travel, steps, events, cue times or targets.

- Game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, tree f9e332d4102893298fee460a1eabf8be7ea01058. Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Package manifest 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2, game script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce.
- Four visits 8996e9214fa089278e8d3661b6c7a34c03902b0dd5acfe37e2e2140ecf03dcbd. Older flat pair d6a6234b077d51bcfd4067124353545d5641cd018302ec4c009df105df4479ae. [Picture assembly](../../tools/lib/court-xr-stills.mjs) 610b3311858cbd1a78565ca3716492a67e7d2330f203873847733593f40ce152. Evidence list 6f3d4483f751fd7f3bfe400444fe830e0c1e546ce98b180315082bb618f17dcb.
- clatter: b00d21d3ba183fa831068399abf5866dd8563329c0a48355824ae405e1c17642 (visit), ccb3a543c5264210a9b15efa13205e4e8542a7cdcb631c2b74e5fb0e0f231fe1 (observations), 4f82a1d5d601cee30b4f5455cfab029ecf6074705cefe22634121e9d669f7ed9 (input), 887cbf7c6a7211e715bd5f9e956fb19060346a9e8251a6d814fa4b2b9fcce28f (replay movement).
- early: 4ae7095b8cf1fbc9ba082a8974182ffee6b6d3a6f31268390f8c0a5d0dadb723 (visit), 49132b551cf62d263bf1d1b53083a8c867cf9953aa959058676e9bce354ca20b (observations), 471abcd2586fd48da5b5290e12fb7ec6adf47c60b33c8a58332f929abab31146 (input), ac95fd1ed3dc0ece734b5a78c68b1d088b11dc2d15145fafacb103de1bdc9f86 (replay movement).
- sneak: 64bd1620920958cdb4c313905914ed232ef9043e2fabafa0db460681ee50b6d9 (visit), 1fa3b00ab2540c17dbf8a16470e1e6ca2bfefb3ac905e33dde5c9356cedcc757 (observations), 4f07df3f72780194f5dd01798ea4f4ef25fc83911fa7a3929b7ca5facd63bcca (input), 6b2686e2441d4c858d0773cafd1c1fb253fa08278b6f5c62779d07f42221102b (replay movement).
- dash: 33e262f13181696f81116ac0a90121dda806dc25a460b7f8d756e24f3fe6102d (visit), a0f9158a420ab9182187ee7c29769f04b263b015cda21bc53a43041d18077c7c (observations), 6c8e57e56ea82ddfd31bc105d328ef720fd70ba3e58fc950cc9b119f1ac8a313 (input), 5a3adaa3f46ddb69e38d5c32b47f3e7009d408748bd77d14dc16eb098b7425d5 (replay movement).
- Exceptions retained: 434planCache (1), 434eyePlan (1), 434cacheProof (1), 434lane (1), 434readFlat (1), 434lookClatter (1), 434lookEarly (1), 434matchedCourt (1), 434driftCourt (1). The first inventory missed the separate 1057 proof folder. The older capture cutoff and then an existing catalogue name stopped the first twin inventories. The initial route asked for a zero-length move. The first flat read assumed a terminal report on the unfinished quiet route. The first hearing reader used the standalone running radius. The first entry reader expected the light to go off before full concealment. Corrected the readers and checked the saved inputs. No game change or replacement recording.

## Next playable step

MEASURED at 145.50 s: the early survivor is still inside H13. The flashlight is off, the tablet is down and the left hand is already open. The game offers “Left grip on the edge, drawn aside: get out”. The [inside edge](../../src/xr/way.js#L143) is 15 cm left, 35 cm forward and 1.32 m above the local floor. It calls for 15 cm of travel to the left. That is the grip centre, not the raw controller origin. The only alert in the game record is the Workshop climate alarm J3, active since 30 s, with no work done. This is not a picture of the alert on the tablet.

R577. Continue the same input history from the [sheeted scaffold](#getting-into-cover). Read the tablet from cover. Take the inside edge with a fresh grip, slide it and walk out with the stick. Compare a quiet route to the Workshop with a sprint. Keep the first catch or blocked route and the first successful path, if any. Carry the same night forward to the reset and wrist turn when possible. No change to enemy hearing, the light, the sheet, the clock or the spawn to obtain a result.
