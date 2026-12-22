# Racing the Listener to the office locker

MEASURED · Dec 22, 9:19:15 AM MT · Lead 1066 · R590 · Game faadefd76f702defd7490e94d78a4597e0e08298

The guard fixed all three faults, checked two cameras and sprinted for the middle locker. The left hand reached the handle. The Listener caught the guard one movement step before the planned squeeze. In a separate replay the guard squeezed and pulled while running. The game accepted the pull, but the Listener caught the guard as entry began. Starting entry is not the same as reaching cover.

Only the sprint with the late squeeze was recorded in an emulated Quest 3. The other choices are controller replays through the game rules. One reached dawn by staying outside the locker. None of these tests changed the game or placed a creature.

## What the player sees

These are nine views from the normal game draws. Each row keeps the left and right 640 × 640 eyes at the original scale, with captions outside the game. The first six rows end before contact. The last three are the catch, not a warning the guard could use.

- [1119: The turn across the office](../../deliver/Horror%20VR%20Game%20-%201119%20-%20Turning%20toward%20the%20office%20locker%20as%20the%20Listener%20starts%20hunting%20in%20emulated%20VR%20-%201280x2100.jpg). The flashlight stays on the doorway while the guard runs toward the green frame. The prompt appears before the left hand can grab the handle.
- [1120: The left hand at the locker](../../deliver/Horror%20VR%20Game%20-%201120%20-%20The%20office%20locker%20prompt%20and%20left%20glove%20just%20before%20the%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). The handle turns amber, the glove comes in and the hand reaches its target. The player has not squeezed yet.
- [1121: The Listener after contact](../../deliver/Horror%20VR%20Game%20-%201121%20-%20The%20Listener%20stand-in%20coming%20into%20view%20after%20contact%20in%20emulated%20VR%20-%201280x2100.jpg). The stand-in comes up from the floor, fills both views, then its head crosses the frame edge. The round head and block ears are temporary.

## The common approach

MEASURED: the [fixed route](../../tools/lib/locker-dash-route.mjs) starts at the title with seed 19. The [comparison with the recorder run](lead-1065-restart.md#cameras-back) matches 1,314 packets and 2,280 rules updates. This includes the restored Camera 4 at step 34062, Camera 5 at 34123 and the look up from the desk at 34196. Controller states, poses, actors and the two-eye RGB at that last point match. No save or copied world state is used.

At step 34197 the guard clicks the left stick once. The left stick steers relative to the head while the right stick turns the rig 81°. The [footstep check](../../tools/lib/locker-dash-trace.mjs) reconstructs 4.8 m in 72 moving steps, with no blocked step or teleport. The right hand keeps the beam on the Statue through all six rules updates of the pursuit. The Statue holds the same pose in 77 samples, including the look up and the last free movement. The catch has a separate light.

## What blocked the head

MEASURED: at the shared view at 34196, the surface in front of the Statue's head is the Security office plaster above doorway D20. The [scene test](../../tools/lib/locker-dash-door.mjs) uses the actual eye matrices, nine room meshes with 1,062 relevant triangles and the posed head. It checks the smooth head projection separately from the deformed mesh. All the head rays below hit that plaster first. No pixel in either projected head changed when the Statue was removed. Other pixels did change.

| Eye | Projection rays blocked | Mesh rays blocked | Head vertices blocked | Mesh rays at doorway, height m | Strong changes elsewhere |
| --- | ---: | ---: | ---: | ---: | ---: |
| Left | 188 | 184 | 221 | 2.434–2.756 | 1569 |
| Right | 187 | 183 | 221 | 2.433–2.756 | 1436 |

The opening is 2.1 m tall. The flashlight centre line crosses the doorway plane at 2.496 m. It meets plaster at 5.334 m from the lamp, ahead of the head intersection at 6.591 m. Plaster also blocks the paths from the lamp to all 221 sampled head vertices. Of the other sampled vertices inside the cone, 66 have a path clear of the tested shadow-casting room surfaces. That is not a measurement of their brightness.

The game reported a held Statue. That result alone cannot establish that its face was visible, that it was lit by the centre of the beam, or that the whole creature was hidden. This is an obstruction in one view, not evidence of a general lighting failure. No wall, light or exposure was changed.

## The chase

MEASURED: at 570 s the Listener switches from patrol to hunt. The rules register running noise in all six updates, including the last one. The final body poses already show the guard standing still. The rules input describes the interval, not just its last pose. The [pursuit check](../../tools/lib/locker-dash-trace.mjs) rebuilds distances from the map, before and after the Listener moves. Hearing uses walkable distance before movement. Contact also tests direct distance after movement.

| Game seconds | Route before, m | Route after, m | Direct after, m | Contact |
| ---: | ---: | ---: | ---: | --- |
| 570 | 3.707 | 2.527 | 2.527 | no |
| 570.25 | 3.726 | 2.445 | 2.007 | no |
| 570.5 | 2.993 | 1.743 | 1.579 | no |
| 570.75 | 2.567 | 1.314 | 1.291 | no |
| 571 | 2.373 | 1.171 | 1.046 | no |
| 571.25 | 1.580 | 0.347 | 0.347 | yes |

The hunt and sting requests occur 1.25 game seconds before contact. The warning music includes the Listener from 560.5 through 571 s in the inspected interval. The scream request comes on contact, with the hit scheduled 0.4 s later. Audio output was off for the recording. UNKNOWN: playback, audibility and whether a person could use these warnings to react.

## The grip window

MEASURED: the locker instruction begins at 34250. The grip target is available to the controller at 34251. Focus is computed after movement while the grip reads the preceding focus. The target alone is not enough: the hand must be within 140 mm. At the first in-range sample, only nine 60 Hz steps remain before contact. The prompt fits in both eyes at the checked poses. This does not establish comfort or legibility through a physical headset.

| Step | Left hand to target, mm | In reach | Steps to catch | Seconds to catch |
| ---: | ---: | --- | ---: | ---: |
| 34251 | 1072.19 | no | 25 | 0.417 |
| 34266 | 176.14 | no | 10 | 0.167 |
| 34267 | 124.69 | yes | 9 | 0.150 |
| 34268 | 81.70 | yes | 8 | 0.133 |
| 34275 | 0.00 | yes | 1 | 0.017 |

At 34276 the game ends before the planned squeeze at 34277. It records no new hide request. The report reads “Night 1: The Listener caught you at 4:45 AM, with 3 of 3 faults fixed.” The hand reaching the handle in picture 1120 is not proof that the door opened.

### Squeezing on the run

MEASURED in four [additional controller replays](../../tools/lib/locker-dash-choice.mjs), not four recordings. These reuse the sprint, the right wrist, the head poses and the original packet boundaries. Only left grip timing and the left hand's path along the existing hinge arc change. In the first three rows, advancing the squeeze by one step changes just one button value. All four end at 571.25 s with three repairs, caught by the Listener.

| Close step | Requested depth, mm | Held | Use step | Caught while | Final direct distance, m |
| ---: | ---: | --- | ---: | --- | ---: |
| 34266 | 201 | no | none | travel | 0.347 |
| 34267 | 201 | yes | 34275 | getting in | 0.261 |
| 34268 | 201 | yes | 34275 | getting in | 0.261 |
| 34267 | 199 | yes | none | travel | 0.347 |

Closing while out of range did not latch when the hand arrived. Closing at either of the next two steps and pulling far enough gave exactly one use at 34275. The game began the 1.2 s entry on the same rules update that caught the guard. The shorter pull registered a grip but no use. These are bounded input tests, not measurements of human reaction time.

## Both eyes

MEASURED: the Listener was behind the player at all nine sampled pursuit views, 120.5° to 179.5° from straight ahead in absolute horizontal angle. There was no projected head or strong change from the Listener in either eye, including the instant of contact. That is different from the Statue's head projecting onto a wall. The Listener first registered in both eyes at the sample 0.10 s after contact. This test requires a strong pixel change in the head and a pass on the existing whole-figure contrast check. To count as whole, the head also has to clear the frame edges.

| Catch step | Seconds | Head projection L / R, px | Strong changes L / R, px | Edge L / R | Whole in both |
| ---: | ---: | ---: | ---: | --- | --- |
| 0 | +0.000 | 0 / 0 | 0 / 0 | no / no | no |
| 6 | +0.100 | 10,497 / 10,504 | 10,376 / 10,386 | no / no | yes |
| 18 | +0.300 | 82,759 / 82,847 | 81,976 / 82,332 | no / no | yes |
| 36 | +0.600 | 287,781 / 286,375 | 282,171 / 281,379 | yes / yes | no |
| 50 | +0.833 | 264,336 / 264,053 | 252,409 / 253,158 | yes / yes | no |
| 72 | +1.200 | 278,461 / 275,379 | 270,570 / 268,180 | yes / yes | no |

The [image check](../../tools/lib/locker-dash-pixels.mjs) compares the unmodified draw to one with only the subject removed and then requires the restored draw to recover the original RGB. The black frame at step 85 of the catch and title at step 240 are ordinary samples, not subject tests. The head already crosses the frame edge in both eyes at step 36. The strong contrast of a clipped stand-in is not a visibility pass for the final creature.

## Staying out or going in

MEASURED in the game replays only. The dash is the control for the browser recording. Changes of pace also give the patrols different amounts of time to move. For a narrower comparison, use the last two rows, which differ only in the requested left-hand pull and its return. All times are game seconds. Entry is the start of the move. Hidden is the first rules update inside.

| Route | Pace | Use step | Entry | Hidden | Outcome | End |
| --- | --- | ---: | ---: | ---: | --- | ---: |
| dash | run | none | none | none | listener / travel | 571.25 |
| walk | walk | 34359 | 572.75 | none | listener / getting in | 572.75 |
| sneak | sneak | 34503 | 575.25 | none | statue / getting in | 575.75 |
| short | sneak | 34503 | 575.25 | none | statue / getting in | 575.75 |
| dark | run | none | none | none | statue / travel | 570.75 |
| under | sneak | none | none | none | statue / idle | 576 |
| over | sneak | 34506 | 575.25 | none | statue / getting in | 575.75 |
| brace | sneak | 34506 | 575.25 | 576.5 | statue / hidden | 577 |
| wait | sneak | none | none | none | dawn | 719.75 |
| take | sneak | 34506 | 575.25 | none | statue / getting in | 575.75 |

- With the sprint unchanged except for a single trigger press to extinguish the flashlight, the Statue catches the guard before the locker prompt. Walking with the light on gives the Listener time to catch the guard as entry starts.
- The two initial sneak attempts were not a valid test of the final pull. The hand was already 6.354 mm into the pull at the first squeeze because the slower route stopped at a different mark. Both used the door at 34503, before the planned difference at 34506. The five later routes use the measured slow stop to plan the controller poses. The player's feet still travel there by stick input.
- In under and over, the right wrist turns away after the pull. One guard is caught outside, the other while entering. In brace, a rapid wrist correction keeps the Statue held longer. The Statue records seeing the guard enter as hiding completes at 576.5 s and catches the guard inside at 577 s. This is a diagnostic motion, not a suggested human gesture.

### The matched pair

MEASURED: in wait and take, the right controller keeps its local orientation through the decision. Both grips begin at 34493. The body, rules and hand observations match through 34505. The last pull requests 199 or 201 mm against a 200 mm threshold. The hinge arc gives a 2.405 mm difference in controller position. Eleven packets differ in left position only, including the return path. The check compares even the planned input after the loss, without playing past that loss.

- **Wait:** no entry. The flashlight heading stays at 59° and the Statue is held on 600 consecutive rules checks from 570 s. The guard stays outside until the dawn result at 719.75 s.
- **Take:** entry starts at 575.25 s. The [normal turn to face out](../../src/xr/index.js#L313) also rotates the beam in world space. The next rules check reads −116° instead of 59°, with the switch still on. The Statue is no longer held and catches the guard during entry at 575.75 s.

This difference of 144 game seconds applies to these inputs on one night. It is not a general survival strategy, a change of rule, a second VR recording or evidence that the player saw the turn. The entry transition itself covers the view. UNKNOWN: the exact overlap of the dark frames, hand, beam and catch in this pair.

## Reproduction record

Use the [play and replay guide](../../FLOWS.md#racing-the-listener-to-the-office-locker). The [observer](../../tools/lib/locker-dash-live.mjs) records the compiled game. The [audit](../../tools/lib/locker-dash-check.mjs) compares the saved visit with fresh game inputs and the prior recording. The [picture writer](../../tools/lib/locker-dash-stills.mjs) does not use the diagnostic omissions.

- MEASURED: one browser visit, 1,391 packets through contact and 9 after, 1,400 total. 34,276 body steps and 2,286 rules updates. No page errors, failed requests or blocked requests across 121 requests. There were 18 sampled stereo views and 50 distinct readbacks. The test skips display draws for 1,310 earlier packets while still advancing the game. This is not continuous footage or a headset speed test.
- MEASURED: 14 controller replays from the title, including the sprint control. An independent pixel count matched 16 subject comparisons from the lossless RGB. The audit rejected 45 altered results, including a second use pulse, credit for cover at entry, changed right trigger, a lunge mislabelled as a warning, and a changed restored image.
- Game faadefd76f702defd7490e94d78a4597e0e08298, tree 1cc49ae25b6097446038d932c7a670598897c3b9. Prior records daaedd606ac716aebb781d925ea85e6989e6f786. Manifest cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730, script 44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). No game, settings, asset or deployment change.
- Combined check c69b504a3bab36a0b4daf2facb6ad2ec17ad07334b98600772077e80c2b3a39b. Independent image check 7f3a105eafd5d41c3333da503d0dada6b3dc0c9dbe30560bdccbb670aa28568f. Picture record 5b374e5dd43ba93fd498ba3dacad7434573a95fdbb370f51a19b6b4ae47794ff. Evidence seal 1e152f36b394c2298e216c643d63257fbac7450ff35ed5b211343ef4ccd64646.
- Timed starts through status 44. Browser job 448xrLockerDash 572 s. Lowest sampled free 2,104,008 KiB. Nonzero receipts: 448backupPlan (1), 448captureMap (1). The inventory and mesh corrections are recorded in the build ledger.

| Item | SHA-256 |
| --- | --- |
| Previous visit | 169e7af84e3097da96471c56c05ed5526ba8c76ffd59c69c498353f6cab6637f |
| Original sprint inputs | 96708fb162963c5955c5df202720f216c76f80d35d2141becb37146228d94a60 |
| Common controller inputs | 81c4f4d07758ae50ab748e0d0fce186f437887bdc6fea375d803625a5f07228a |
| Common states | fa3fbe1934803fc06b247d7b528b8c05db0dd4c44eb01e4b3fc6c5af08894173 |
| Common rules | 000f05117a7af3444ed721bdd7bb122e85da01400da95dc27677bb9f3568a7b7 |
| Common office RGB | 1ed5f6dd3746cf00cadb2b39b5efa32a70473fc55f5bc078cebb846cb54bb081 |
| Recorded sprint | efba99a989dd72f61de3eb5e585510ad0a5f73f716e375ae596707047f66a01a |
| Observed controls and states | 7a22293c5e672ddf7c7704e2633b1a3ff5ac731529893282834707099a2a0be1 |
| Door and scene | 43a6128565c912306867b85d3ea0f4c661ffbecde9b13718fc3a2ce81b4850c0 |
| Rebuilt Statue | 481280c71e11370cecb3b3dd41b0d91b7f4d0258771ba39f3974a9deab065d20 |
| Held pose | 7b5244ebb6d41b3115aa30593d95f73db5dc0aa3d8431dc8a6af6ff7791bb7f7 |
| Guard path | 8c6e841b3ba71bd0e8e9dcc1b47c6a5eee10dc082360a101cdb8f964e00ed3c2 |
| Recorded controller input | 0d34ac644ad5e7378b0c5f8feffdb0564d835363a9e652c40e1d5f8cc17ad03e |
| Rules callbacks | f883b30ab52e0a67ccab566fc7ebb6ab1789982770d55cf883e7695f6774411f |
| Game movement | 746a4dcfefa5d1e7aaf56bac7c28f62bb7080b57674b53fa61855a2c18f4e04d |
| Actors | 2534e9b38784647a1c22fafb6d7d3bfc17f5abdf876ef6c19139fc6d202294d1 |
| Image comparisons | 3d033e8b3fa9b5265e3a5090922efd2a41a48c2539d820ff24fc47427f11f887 |
| Matched slow approach through the step before the last pull | fbb73bd4aca573e3bc7e4d492926323b80929e02e13c9a5bea8095d7e6c0c7bc |
| Below threshold through the entry check | 29b94c3a9709fb0963b46ff0a5453307a65aba2da1bb686bd59d133d95abd332 |
| Above threshold through the entry check | 2b727cfa0c86e84ff7771f3887625e168105fb0b3de15345f786d0566b302bd3 |

## Next playable step

R591: Run the matched slow approaches from the title in emulated VR. Hold the same right wrist orientation. With the left hand request 199 mm (wait) or 201 mm (take) on the same arc. Check the hand, turn, beam and view of the Statue before, during and after entry, through the catch and black or dawn and the report. Preserve both outcomes. Browser results UNKNOWN. Do not substitute the [previous locker win](lead-1058-vigil.md#one-night-three-endings). That night included a longer wait in the sentry box.
