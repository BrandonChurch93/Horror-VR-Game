# Lead 1054 · Dec 22, 2026 · The sprint to the trolley and the quiet way out

MEASURED: after [repairing the climate alarm](lead-1053-scaffold.md#the-workshop-repair), the guard tried the same route at two speeds. The Listener heard the sprint and caught the guard before the left hand reached the trolley. On the quiet approach, the guard slipped past the patrol with 0.062 m to spare on the closest footstep, took the trolley grip and read the next alert from cover.

These are two separate visits from the title in an emulated Quest 3. They do not show a complete night, a physical headset test or a change to the game. The second repair is still to do.

## What the player sees

- [1078, the sprint](../../deliver/Horror%20VR%20Game%20-%201078%20-%20Listener%20stand-in%20closing%20in%20on%20the%20sprint%20to%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg). In both eyes the Listener comes from the left as the green trolley frame fills the right edge. The second row is the first recorded hide prompt on the way back. The third is 18 movement steps into the lunge. The stand-in's bright, blank head fills the centre.
- [1079, the Workshop door](../../deliver/Horror%20VR%20Game%20-%201079%20-%20Sneaking%20past%20the%20Listener%20stand-in%20at%20the%20Workshop%20doorway%20in%20emulated%20VR%20-%201280x2100.jpg). At half stick the guard watches the patrol cross the flashlight beam, then steps into the corridor. In the first row the light-switch instruction runs across the figure. It is gone in the next two views.
- [1080, the grip](../../deliver/Horror%20VR%20Game%20-%201080%20-%20Missing%20the%20trolley%20grip%20and%20squeezing%20again%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The left glove closes beside the pale bar. Sliding that fist onto the grip does nothing. In the last row the new squeeze registers once and the bar turns green. The glove itself is very dark.
- [1081, the next alert](../../deliver/Horror%20VR%20Game%20-%201081%20-%20View%20from%20under%20the%20trolley%20and%20the%20Armour%20hall%20motion%20sensor%20alert%20in%20emulated%20VR%20-%201280x2100.jpg). The patrol is low on the left through the gap under the sheet. The tablet shows the Lobby feed with nothing broken and then “Broken: Motion sensor (Armour hall)”. The exit words stay below the tablet. The room name on the alert is small, and it is not the room on Camera 1.

Each row uses the original pair of 640 × 640 eye views, at original size, before any diagnostic redraw. Captions are outside the eyes. No exposure change, substituted frame or detached camera. The hands and creature are unfinished. UNKNOWN: comfort, recognition, reach, reaction time and real Quest performance.

## One path, two outcomes

MEASURED: Night 1, seed 19. The [two controller tapes](../../tools/lib/trolley-xr-route.mjs) reproduced the original 383 packets and 900 rules callbacks through step 13488 at 224.75 seconds. J3 was fixed at 222.75. The tablet was down and the right flashlight on. The spray booth H5 was shut on this night. The trolley H9 and cupboard H10 were available. No save load, clock change, teleport, enemy placement or correction from observed state.

The first 395 controller packets and 908 rules callbacks matched, including the stationary turn away from the wall through step 13608. Then one guard ran at full tilt and the other sneaked at half tilt. Both went round the table, missed the paint tins and crossed the same Workshop doorway D3. The patrol states still matched at 11 further rules updates before the first audible running step. All times here are seconds from midnight on the quarter-second rules clock unless a specific movement step is given. There are 60 movement steps per second.

| Visit | Speed m/s | D3 step | Moving steps | Travel m | Return focus in replay | First recorded return prompt | Last moving position x, z |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| rush | 4.000 | 13806 | 268 | 17.867 | 13924 | 13935 | 32.733, 11.400 |
| quiet | 1.000 | 14400 | 1096 | 18.267 | 14689 | 14725 | 32.333, 11.400 |

The [movement replay](../../tools/lib/trolley-xr-play.mjs) compared each of the 268 running steps with every fourth sneaking step. It ignored pauses for turning and compared the same distance along the floor, not the same time. Maximum difference: 1.7731316001435088e-12 m, heading difference 0 radians. A second check integrated the stick axes and angles directly from the recorded inputs. Maximum separation between those two paths: 3.557151798805476e-14 m. The sprint stopped 0.400 m short of the quiet route's stopping point.

The guard already passed H9 on the way to the Workshop, with focus from steps 11765 to 11862. The table counts only the return. On the sprint the movement replay selected the open trolley at step 13924, 12 steps before contact. The first recorded view with the prompt was step 13935, one step before contact. The recording does not show every intermediate step. Neither a focus nor a prompt proves that a hand reached the grip.

No grip had closed when the Listener caught the moving guard at step 13936, 232.25 s. After the Listener moved, the path distance was 0.582 m and the direct distance 0.582 m. The catch interrupted a controller packet. The first saved view of the lunge is already six steps in, not the instant of contact. The screen was black at catch steps 85 and 120, then back at the title at 180 and 240. The report read “Night 1: The Listener caught you at 1:56 AM, with 1 of 3 faults fixed.”

## What the Listener heard

MEASURED: the [replay check](../../tools/lib/trolley-xr-check.mjs) rebuilt the Listener's location on its map edge from the previous observation. At each moving rules update it checked the distance along the walkable path to the guard's new position before the Listener moved. Contact is checked after that move. Neither the straight line nor the drawing position determines hearing.

| Visit | Moving updates | First s | Last s | Hearing limit m | Closest sound s | Path then m | Direct then m | Heard updates |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 19 | 227 | 232.25 | 20 | 232.25 | 1.832 | 1.812 | 8 |
| quiet | 75 | 227 | 246.25 | 2.5 | 240.25 | 2.562 | 2.387 | 0 |

The running step at 229.50 s was 20.619 m away. At 229.75 s it was 19.239 m away, inside the 20 m limit. The hunt started on that update. On the quiet crossing the closest footstep at 240.25 s was 2.562 m away by path, 2.387 m directly. It cleared the 2.5 m hearing limit by 0.062 m. No new hunt on this route. No new knock, throw, switch or lure on either approach.

The game calls for music when the Listener is within 16 m by path, even when it has not detected the player. The table covers only the continuation after the Workshop. It gives the first and last positive updates of each stretch. Both visits had sound output off. Checked the requests for footsteps, breath, music, the sting and hunt, scream, hit, the Lamplighter waking and the new fault. UNKNOWN: how these sound to a player.

| Visit | Listener music s | Sting and hunt s | Scream s | Hit delay s |
| --- | --- | ---: | ---: | ---: |
| rush | 230–232.25 | 229.75 | 232.25 | 0.4 |
| quiet | 233.25–258, 262.5–281.5, 286.25–286.25 | none | none | none |

## Taking the edge

MEASURED: the player turned toward the trolley, clicked the right stick to crouch and looked down. The edge was at x = 32.3, y = 0.8, z = 10.95 m. This hiding place takes a [fresh closing grip](../../src/xr/way.js#L207) within 140 mm. It does not need a pull. The count below is for H9 only, not the earlier scaffold entry and exit.

| Sample | Step | Distance mm | Grip | Near | Held | Uses | Whole prompt board L / R |
| --- | ---: | ---: | --- | --- | --- | ---: | --- |
| short-h9 | 14849 | 160.000 | open | false | false | 0 | yes / yes |
| miss | 14850 | 160.000 | closed | false | false | 0 | yes / yes |
| closed | 14858 | 0.000 | closed | true | false | 0 | yes / yes |
| release-sheet | 14860 | 0.000 | open | true | false | 0 | yes / yes |
| grip-sheet | 14861 | 0.000 | closed | true | true | 1 | yes / yes |
| holding-sheet | 14863 | 0.000 | closed | true | true | 1 | yes / yes |
| open-hand | 14864 | 0.000 | open | true | false | 1 | yes / yes |
| before-in | 14865 | 0.000 | open | true | false | 1 | yes / yes |

Closing 160 mm away failed. Moving the closed glove onto the grip did not send a request. Releasing and squeezing again registered one use on step 14861. Holding it did not repeat it. The next rules update accepted the request at 247.75 s. The body moved toward the hiding point over 72 movement steps, then stayed there until the rules confirmed hiding on step 14941 at 249 s. The view was fully black at all three saved entry steps, 14866, 14901 and 14940. The body moving smoothly does not mean the player saw it move.

On the quiet approach the H9 instruction panel extended beyond both eyes on 2 samples, steps 14784 and 14814. Its bounds were inside both eyes again at the grip. These are panel bounds, not a count of clipped letters. The entry blackout and readability still need a player check.

## From under the trolley

MEASURED: the flashlight was **still on** at step 14941 when the rules confirmed hiding at 249 s. The replay switched it off on the next movement input. At the next saved view, step 14955, the light was off but the rules still held the old value. They received the change at 249.25 s. The view faced 96.772° with an exit grip at 31.970, 0.700, 10.740 m. The path from the Listener's previous node to the sound of getting in was 9.010 m.

The closest straight-line approach to the hiding node came at 274.25 s, the top row of 1081: 2.941 m direct, 3.564 m by path. The shortest path was one update later at 274.5 s: 3.114 m by path, 2.966 m direct. Both are rules measurements after the Listener moved, not distances to its image.

The Lamplighter woke at 270 s. On the 8 rules updates with the tablet up, the nearest it came before moving was 15.945 m from the trolley's hiding node, outside the 14 m tablet range. This does not test what would happen inside that range. Neither creature caught the guard.

The player pressed the tablet button at step 17041 and lowered it at 17162. Camera 1 still covered the Lobby. The motion sensor in the Armour hall broke at 285.25 s. The table gives the second line of text and the largest absolute projected corner coordinate in each eye. The tablet was still rising on the first sample. It fit both eyes on the next three, with both corner values under 1.

| Step | Rules s | Tablet clock | Second line | Feed draw count | Corners L, R |
| --- | ---: | --- | --- | ---: | --- |
| 17041 | 284 | 2:22 AM | Nothing broken right now. | 2 | 1.918, 1.918 |
| 17101 | 285 | 2:22 AM | Nothing broken right now. | 2 | 0.538, 0.745 |
| 17116 | 285.25 | 2:22 AM | Broken: Motion sensor (Armour hall) | 3 | 0.538, 0.745 |
| 17161 | 286 | 2:23 AM | Broken: Motion sensor (Armour hall) | 5 | 0.538, 0.745 |

At step 17192, 286.50 s, the guard was alive under the trolley with the tablet lowered. The clock read 2:23 AM. J3 stayed fixed, J6 was outstanding and one more fault was still to come. The Listener and Lamplighter were on patrol. The Statue had not woken.

## Both eyes

MEASURED: the rules and the [interpolated drawing](../../src/game/session.js#L161) do not necessarily put the creature at the same point. Checked 441 rig positions across the three creatures against the separate replay. This table follows the Listener only. The last column traces a line from the eye midpoint to the drawn base in plan view, positive beyond a jamb, negative through the doorway. A dash means the segment does not cross that wall. This is not a test of the head or an assertion that an entire figure is visible.

| Visit | Step | Rules s | Door | Eyes x, z | Rules x, z | Drawn x, z | Difference m | Past jamb m |
| --- | ---: | ---: | --- | --- | --- | --- | ---: | ---: |
| rush | 13906 | 231.75 | D11 | 34.800, 11.400 | 30.255, 12.993 | 29.637, 14.077 | 1.248 | 1.014 |
| rush | 13921 | 232 | D11 | 33.800, 11.400 | 31.212, 12.274 | 30.255, 12.993 | 1.198 | – |
| rush | 13935 | 232 | D11 | 32.867, 11.400 | 31.212, 12.274 | 31.149, 12.322 | 0.080 | – |
| quiet | 14352 | 239 | D3 | 36.000, 9.183 | 35.768, 12.050 | 35.648, 12.050 | 0.120 | -0.600 |
| quiet | 14371 | 239.5 | D3 | 36.000, 9.500 | 36.668, 12.050 | 36.218, 12.050 | 0.450 | -0.657 |
| quiet | 14386 | 239.75 | D3 | 36.000, 9.750 | 37.118, 12.050 | 36.668, 12.050 | 0.450 | -0.627 |
| quiet | 14401 | 240 | D3 | 36.000, 10.000 | 37.568, 12.050 | 37.118, 12.050 | 0.450 | – |
| quiet | 16456 | 274.25 | D3 | 32.300, 10.550 | 29.770, 13.030 | 29.521, 12.656 | 0.450 | – |

At step 13906 the rules had the Listener inside the Service corridor. Its drawn base was still on the Great Hall side, 1.248 m from the rules position. The line to that base missed D11 by 1.014 m. The head projected into both views but removing the Listener changed no pixels. On step 13921 the drawn base was on the corridor side and the head changed pixels in both eyes.

For each comparison the [pixel reader](../../tools/lib/van-xr-pixels.mjs) used the original view, a second draw with only the Listener meshes omitted and a third with them restored. Restored RGB must match exactly. [Head changes](../../tools/lib/stall-xr-pixels.mjs) count differences inside the projected head. Strong changes exceed three levels in the mean of RGB. In the [whole-view grid](../../tools/lib/xr-booth-meter.mjs), a 4 × 4 square counts if its mean luma changes by more than 12. At least 12 such squares with a mean difference of at least 16 pass that grid.

For a possible warning, require a strong change in the head area and a grid pass in each eye before contact, never during the lunge. Sprint: step 13921 (232 s), step 13935 (232 s). Quiet: step 14352 (239 s), step 14371 (239.5 s), step 14386 (239.75 s), step 14401 (240 s), step 16321 (272 s), step 16381 (273 s), step 16456 (274.25 s). The two sprint samples were 15 steps and one step before contact. These samples do not establish a continuous warning, recognition by a person or enough time to react. The [earlier sprint from the scaffold](lead-1053-scaffold.md#both-eyes) remains a separate open failure.

Camera refreshes excluded from the figure comparison: none. Each pair in the table is left / right. The last column describes the grid alone, not recognition.

| Visit | Sample | Rules s | Catch step | Listener | Projected head px | Changed there | Strong there | Squares | Mean change | Grid |
| --- | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- |
| rush | step-13608 | 226.75 | – | patrol | 12 / 13 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | step-13794 | 229.75 | – | hunt | 62 / 60 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | step-13887 | 231.25 | – | hunt | 176 / 177 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | step-13906 | 231.75 | – | hunt | 348 / 351 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | step-13921 | 232 | – | hunt | 776 / 784 | 776 / 784 | 760 / 774 | 174 / 166 | 41.5 / 44.6 | yes / yes |
| rush | step-13935 | 232 | – | hunt | 5951 / 6014 | 5937 / 5997 | 5871 / 5953 | 914 / 905 | 41.8 / 42.2 | yes / yes |
| rush | interrupted | 232.25 | 6 | hunt | 8740 / 8789 | 8729 / 8768 | 8676 / 8720 | 1694 / 1672 | 61.2 / 61.2 | yes / yes |
| rush | end-18 | 232.25 | 18 | hunt | 67285 / 67425 | 66992 / 67298 | 66184 / 65257 | 7334 / 6963 | 114.7 / 116.2 | yes / yes |
| rush | end-36 | 232.25 | 36 | hunt | 257801 / 257937 | 252999 / 253466 | 252904 / 253321 | 19827 / 21124 | 161.2 / 154.8 | yes / yes |
| rush | end-72 | 232.25 | 72 | hunt | 266529 / 266616 | 260542 / 261331 | 255995 / 256183 | 20443 / 20973 | 161.9 / 160.6 | yes / yes |
| rush | end-84 | 232.25 | 84 | hunt | 261799 / 261785 | 256488 / 255955 | 256062 / 255894 | 20443 / 20800 | 151.6 / 148.7 | yes / yes |
| quiet | step-14352 | 239 | – | patrol | 1011 / 1013 | 1006 / 1005 | 789 / 775 | 478 / 468 | 50.3 / 49.9 | yes / yes |
| quiet | step-14371 | 239.5 | – | patrol | 1310 / 1313 | 1300 / 1275 | 1157 / 979 | 573 / 543 | 40.5 / 40.8 | yes / yes |
| quiet | step-14386 | 239.75 | – | patrol | 1645 / 1661 | 1640 / 1660 | 1597 / 1619 | 689 / 684 | 32 / 31.5 | yes / yes |
| quiet | step-14401 | 240 | – | patrol | 2124 / 2147 | 2122 / 2144 | 2058 / 2089 | 674 / 673 | 25.4 / 24.7 | yes / yes |
| quiet | step-14544 | 242.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14764 | 246 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14850 | 247.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14858 | 247.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14861 | 247.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14866 | 247.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14901 | 248.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14940 | 248.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14941 | 249 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-14955 | 249 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-16321 | 272 | – | patrol | 207 / 207 | 207 / 207 | 198 / 196 | 32 / 31 | 19.3 / 19.6 | yes / yes |
| quiet | step-16381 | 273 | – | patrol | 427 / 431 | 427 / 431 | 404 / 409 | 30 / 30 | 30.3 / 29.7 | yes / yes |
| quiet | step-16456 | 274.25 | – | patrol | 1689 / 1705 | 1685 / 1703 | 1593 / 1622 | 149 / 149 | 24.2 / 24.8 | yes / yes |
| quiet | step-17101 | 285 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-17116 | 285.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-17161 | 286 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-17192 | 286.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

## Reproduction record

MEASURED: [commands and controller sequence](../../FLOWS.md#from-the-workshop-to-the-trolley). The [recorder](../../tools/lib/trolley-xr-live.mjs) ran the compiled game. The checker rebuilt the package and compared controls, hand poses, movement, patrols, rule callbacks, grip, alert, report, sound requests, eye views and image readings. A second reader decoded the original lossless frames and differences without importing the game or replay. It checked the grip, survival, alarm, matched stick travel and both eyes again.

| Visit | Packets incl. tail | Tail | Movement steps | Rule callbacks | Stereo samples | Picture draws | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 421 | 8 | 13936 | 930 | 15 | 37 | 26 |
| quiet | 501 | 0 | 17192 | 1147 | 21 | 63 | 33 |

Across 2 visits: 922 packets, 31,128 movement steps, 2,077 callbacks, 36 stereo samples, 100 picture draws and 32 paired comparisons. The recorder omitted 758 repeated main-canvas draws at packets 3–381, not the input, offscreen work, simulation or saved samples. All 242 local responses accounted for, without page errors or failed or blocked requests. Rejected 59 altered copies in memory. The original visits were not edited or re-recorded.

Maximum replay differences: 1.7053025658242404e-13 m on position or range, 1.4210854715202004e-14° in body angles, 2.220446049250313e-16 in beam components, 4.440892098500626e-16 on the prior exit axis, 4.440892098500626e-15 m on reconstructed post-move distances. Eye rotation 0.000006924807659011726°, midpoint 0 m, eye separation 1.0132851363531259e-9 m. Maximum difference integrating the travel from input alone: 1.468405802340054e-12 m.

- Game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, tree f9e332d4102893298fee460a1eabf8be7ea01058, previous records fdf6355a4158d12b2e82d73c13dfbb55be282420. Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Package 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2, script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce.
- Original Workshop visit 10df96c6b560c6bd93743aa85402a2de338f1676d092673decd940e3e7035e32, its controller tape 0044c444edd7b5e5c3bdf89f1812cfaf508428673ac7217e37c027cc8ad1727e. Shared departure poses 618ad80114b83e4a9cdca7ea3d545f1764f49dcae5741cf6c235398ce6be13e2, callbacks 323395880282dc5d30177158d0095530738f50205ba86155bc94474cf49eefec, patrol 84b090ff0ff66c080fc73704be79a70a5fab801932d392c394cee77959756ec3. Rig observations fe8223e44511f1d7dfee22fbb3aac5948e9d7dd7e51715cf3ae7f281c1140860 and 833061d756822923c89e3ff238f1c3118dea12fe115257bad206a6fdfcd2c374.
- Matched replay 7c92370899dea5428bc3b81214eb8a3c1c489eccc1be57ab218dcb8e308fc42a, independent check ed368b2ebbb30a893871571bba1b621675e9162071c49d11d837b67e787a32c5, [JPG assembly](../../tools/lib/trolley-xr-stills.mjs) 6ecbde6e2099376ecf52b4157548e05e50c598d8504659b77a63ca8d16c5f7c3, evidence 82d39eb41346970db773f35dd12216cf5146ed13f24a20505c9fb5fe9a269b1d.
- rush: 6fd1e18266e15bf7b373ea3af11f790aa7df3cec6baf2d27555dd36aa28a9b20 (visit), aa8835827c7a33b0f0bcdb7140009ea551f35f0059fa34c2b7885475e4b16cf1 (observations), a95a3cb57c2c08f44f3f9ff0d3233eb1edd0d34ac609921e21913cdc56fbfc03 (controller tape), ba157fd30690d4c7b385d368009073df907295f823f87c3f890ccc82cc6b91c8 (recorder), 5a56d17c9f75ea05ca7fe37213e95bdef7d21ebdebdeffd8e51c5f0650d41a1f (replay movement).
- quiet: 47702a089346f3c74a9eaba9d0d0ab24fcfb9c42dda995eb3cf7588210ab3173 (visit), 3e9febcf46c007879afa44695c100f764c2a9c74007c8b6b24be42c4c49cd83b (observations), 7aa6f7bf671f340fb1abd3173dca4e38dd413abab8e09b46f907f9dc6f3a3b83 (controller tape), 86e62b2f0ff9f4ca01d2249b5baab15017c049f53c0df4ccc586c05a1c84a498 (recorder), f4f10bdb0da8bbf7814b26a2ff89bb31f5e16d3f04a2950f32d4ce38a052d87e (replay movement).
- Exceptions kept: 436handPlan (1), 436copies (1), 436matchedTrolley (1). An initial plan reused a label. A storage survey expected a push URL in a checkout outside the intended trial set. Corrected the label before recording and limited the survey to the relevant trials. The first comparison mistook the inbound trolley focus for the return. The corrected check requires the earlier pass and a separate focus after the repair. It rejects a replay with the inbound focus only. Both recordings are unchanged.

## Next playable step

R579. Use all 501 controller packets of the quiet visit from the title through step 17192. Start with the actual H9 exit grip. Try a missed squeeze, open and take it again, check the transition back into the Service corridor, then travel by stick toward the [Armour hall motion sensor](../../data/map.json#L3059). Make the wall keypad presses with the tracked finger if the guard gets there. Verify the tablet, flashlight and both patrols and preserve a catch or failed exit as carefully as a success. Do not reset the night, force a hiding place, jump the clock, move a creature or change its rules. Outcome UNKNOWN.
