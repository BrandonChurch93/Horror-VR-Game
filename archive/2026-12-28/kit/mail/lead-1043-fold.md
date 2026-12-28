# Sliding the hollow tree shut and getting back to the pipe

Dec 21, 5:25:12 PM MT. Job 425, lead 1043, R556–559. Rough Phase 5. MEASURED: either hand can save the guard on the [Great Hall retreat](lead-1042-tree.md#the-last-slide). The cloth now folds back into the trunk without moving the spot where the player grabs it. In a separate controller replay the guard escaped, crept back to Storage, shut the valve and stood still while the Listener searched.

## Pictures and versions

All four sheets show both emulated eyes, at game exposure. The new cloth is in the middle and last rows of 1039. The other rows are from the two right-hand control visits. Do not count these as a new headset playthrough or a film render.

- [1038: running backward and looking for the Listener](../../deliver/Horror%20VR%20Game%20-%201038%20-%20Looking%20back%20at%20the%20doorway%20and%20turning%20for%20the%20hollow%20tree%20in%20emulated%20VR%20-%201280x2100.jpg). The doorway at 39.75 and 40.25 s, then the turn for the tree. The figure remains hard to pick out.
- [1039: the floating cloth, the fold and the last slide](../../deliver/Horror%20VR%20Game%20-%201039%20-%20The%20hollow%20tree%20cloth%20before%20and%20after%20the%20fold%20and%20the%20right%20glove%20sliding%20it%20in%20emulated%20VR%20-%201280x2100.jpg). Compare the top edge in the first two rows. The hand and grip have not moved between them.
- [1040: hidden or caught on the way in](../../deliver/Horror%20VR%20Game%20-%201040%20-%20Right-hand%20escape%20and%20the%20Listener%20stand-in%20catching%20the%20guard%20one%20step%20later%20in%20emulated%20VR%20-%201280x2100.jpg). Same clock, then the Listener stand-in 0.3 s into the catch.
- [1041: the search and the way out](../../deliver/Horror%20VR%20Game%20-%201041%20-%20The%20search%20outside%20and%20the%20fresh%20right%20grip%20to%20leave%20the%20tree%20in%20emulated%20VR%20-%201280x2100.jpg). Release, grip again and slide. The last row is back in the Great Hall, flashlight off.

The grey cloth, green guides and stand-in are rough. [Preview 06](lead-991-night.md#preview-06) is the existing silent desktop cut, not this chase. Flashing lights at 13–14.5 s.

## The same chase with either hand

MEASURED in Chromium, Quest 3 emulation with IWER 2.9.2, seed 666. Start at the title, read the burst pipe alert at 26 s, walk through the Lobby and run backward past the pier. The Listener wakes at 30 s. First warning requested at 39 s, awareness at 39.25 s, hunt at 39.5 s. The free hand takes the tree edge. The other carries the flashlight.

At movement step 2,534 the bar has gone 199 mm. Finishing the 200 mm slide at 2,535 puts the player inside at 43.5 s. Finishing one step later means the Listener catches the guard at 43.5 s, still getting in. Only the hand positions on steps 2,526–2,535 differ within each pair. A 60 Hz movement step crossed a 15-step rules boundary on this path. This is not a universal deadline.

On both escapes the Listener gives up at 53.75 s. Sliding while still holding the grip does not take the guard out. Release at 3,746, grip at 3,747. No exit at 149 mm. A 151 mm movement takes the edge to its 150 mm stop. Free again at 63.5 s. At the end of the recording, 64.25 s, the leak is still active.

The [hand comparison](../../tools/lib/tree-xr-pair.mjs) matches player movement, gaze, actions, actors and results. The beam is reflected in the player's local coordinates, not copied. The [device check](../../tools/lib/tree-xr-device.mjs) matched all 476 recorded grip origins and rejected seven altered inputs or observations on each of four visits.

## The first clear view

MEASURED on the approaches with the Listener drawn, omitted for a diagnostic image, then restored. The [Hall ray test](../../tools/lib/tree-xr-surfaces.mjs) found opaque material ahead of all sampled head rays at 39 and 39.75 s. At 40.25 s 74 rays in each eye cleared the wood and plaster on both approaches. The image still failed the contrast test.

| Free hand | Changed RGB pixels, left / right eye | Inside head projection | Contrast cells, left / right |
| --- | ---: | ---: | ---: |
| Left | 468 / 484 | 55 / 50 | 2 / 2 |
| Right | 612 / 623 | 55 / 50 | 5 / 5 |

The first count includes any change. The [contrast test](../../tools/lib/xr-booth-meter.mjs) needs at least 12 changed 4 × 4 squares and a mean difference of at least 16. None of the 16 grid origins passed in either eye. Keep the visibility issue open. A clear line through a doorway is not the same as seeing what is coming.

## Cloth and wood

MEASURED on all four approaches. In 54 active hand samples the glove met the panel and the bar. The nearest recorded glove-to-bark gap was 12.644 mm. The old panel stayed 114.000–114.697 mm clear of the bark. Moving the whole grip back would spend that hand clearance. The [VR change](../../src/xr/way.js#L83) folds just the upper edge toward the wood on H15. No changes to the grab target, travel, rules, lighting, locomotion or Hall bake.

The [moving mesh check](../../tools/lib/tree-xr-reach.mjs) found contact with the trunk at the upper seam in 106 sampled panel poses, 27 and 26 for the two timings with each hand. Neither the other glove nor the flashlight intersected the panel or bar. The [switching check](../../tools/lib/tree-xr-fold.mjs) also checked 44 other states per hand: 22 hiding places, open and shut. These are samples, not a continuous collision guarantee.

MEASURED in a separate right-hand browser visit up to hiding. The [same 92 input records and 175 rules callbacks](../../tools/lib/tree-xr-fold-live.mjs) matched the original. Five of 12 stereo checkpoints changed, all with the tree cloth in view. At the open glove, 9,406 pixels per eye passed the channel-sum difference test. The image change from removing the Listener stayed identical in every channel. This is evidence for the fold, not a fix for the distant figure.

## Return to Storage

MEASURED in Node with the [actual room valve](../../tools/lib/tree-xr-pipe.mjs), not in the headset or the browser. Replay all 137 input packets from the title through step 3,860. Continue only by adding controller input. A sprint up the first Hall route ended in a catch at 73.5 s. Sneaking the same way got the guard to the valve, but the Listener caught up at 121.5 s with 5 of 6 seconds worked.

Night's independent route went around the corners with the flashlight off. Its 36 trials did not touch the wheel. The guard reached the wheel and stayed alive through a quiet wait on 10 of 12 sneaks, 1 of 12 walks and none of 12 runs. Those counts are not success probabilities. The quiet left-hand replay matched the 81 appended packets. The guard faced J4 at 115 s and was still there at 125 s.

MEASURED with [the wheel in use](../../tools/lib/tree-xr-pipe-check.mjs). Hold the grip and turn clockwise, then let go, check the tablet and look back into Storage. Insert a wait outside the tree, after the hands settle and before the first stick movement. Removing only the wait recovers the exact original commands. All times in the table are game seconds. A dash means the player did not arrive or did not finish the repair. A loss is labelled by what the guard was doing when caught.

| Wait outside | Facing J4 | Work earned | Repaired at | Last time | Outcome |
| ---: | ---: | ---: | ---: | ---: | --- |
| 0 | 115 | 5.5 | – | 121.25 | fix |
| 1 | 116 | 5 | – | 121.75 | fix |
| 2 | 117 | 4.5 | – | 122.25 | fix |
| 3 | 118 | 4.75 | – | 123.5 | fix |
| 4 | 119 | 5 | – | 124.75 | fix |
| 5 | 120 | 5.75 | – | 126.5 | fix |
| 7.5 | 122.5 | 6 | 129.25 | 130.5 | idle |
| 10 | 125 | 6 | 131.75 | 154.75 | alive at stop |
| 15 | – | 0 | – | 103 | travel |
| 20 | – | 0 | – | 104.75 | travel |
| 30 | 145 | 6 | 151.75 | 174.75 | alive at stop |
| 40 | 155 | 6 | 161.75 | 184.75 | alive at stop |

Both hands agreed on the outcomes, player movement, events, water and repair counts. Four waits let the guard finish. With 7.5 s outside the guard shut the valve at 129.25 s but was caught 1.25 s later. With 10 s outside the guard shut it at 131.75 s. The Listener searched, gave up at 145.25 s and the guard was alive at the last sample, 154.75 s. Waiting longer is not always safer. At 15 and 20 s the guard did not even reach the wheel.

The other five cases per hand changed the action at the wheel without a departure wait. A quiet visit and an open hand earned nothing. Holding still earned 0.5 s, turning backward 0.25 s. Releasing halfway and taking the wheel again earned 4 s before the catch. None finished. Every completed repair used 24 quarter-second work signals, reached 120 degrees, raised one fixed event and cleared the affected water list. No claim of a win at dawn or of audible output.

## Reproduction record

Use the [matched controller and wheel checks](../../FLOWS.md#from-the-hollow-tree-back-to-the-valve). MEASURED: Chromium 159.0.8154.6, SwiftShader, 640 × 640 per eye, sound disabled. Original game c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651, tree a144035236a794623077fb1ce7fc8e633657109e, manifest a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c, JS 839dad813d227209c4bf22444d33f8735caa108c1c4c2fc5fd95e0520ffef0ae. Each visit made 121 successful requests for 120 distinct files. No blocked or failed requests or reported script errors. The two existing left-hand visits were reused unchanged.

| Visit | Input packets | Catch follow-ups | Rules calls | Stereo checkpoints | Image reads including controls | Compressed visit SHA-256 |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| left | 137 | 0 | 258 | 22 | 66 | 0291efb093aad2784760d6a5661d65a241e4df4bd3d549ea2399b4957e49cf21 |
| later | 92 | 9 | 175 | 16 | 40 | fef529a2f48f332e04f57d3a936b6b4dd94797ddc1bf8d7f94889ec1ed9bf049 |
| right | 137 | 0 | 258 | 22 | 66 | 341ab04acf903bfa8a62dd88e7c7a0278b81f53e42dafe207b8f813a3d5d3ae9 |
| right-later | 92 | 9 | 175 | 16 | 40 | fcf19bea28a5b193e83cefc0e5dc5331816b6913f9f62ae468948ed8268dbcd4 |

VR revision d9d7629dde5a469fff0023dd55ec667279d313fd, tree 450e5adc7669e662aced7388a6092aabd4035a42, parent 47c63ed0442bb280ebc15f5f0b2ccb11970df1df. Compiled manifest 7869fd81bc06822c41b35ee0486d3b6d5cd57a50e50b47ea1afb1a134598b238, JS be7854c6ce44b34001f8e10ea0bf53ccc2eab18a2b101b08673dc4534ac3a41b. Folded visit 5ca69cee791558379e038acdb5dcbfdb8e12d7b41f4437db8aae47f846394876. Device check 82f900a736a6be2fae8ab53e32eb8c6ecf7d1c641c7070f1ac7fe1d360b477a8. Hand comparison 82a7ae33575d97fd40f86ea1248ebdc30509274c2e67371d33e25d75868165da. Original surfaces 4995b3e9053f47e35877c1b24190c8c75ad73870ab830d3782f52d27ca7521a4, sight ebc6c6d405e60c8162b60a39a0369a8b6008c3256d6963b705295f4f10eabdb1, shape d7c8bc0674c4018aa80d867c64d150529d48a03a5bdb5027adf04dc16d22cedf, moving seam 52335b053c4fed0a9fad1ac7b9b0b0fef22ca5760e35b1a8c7439898171198a0, matching browser images 39e7cc6276f400960a3aea7edfb0a38a9f8b0e7ca7d7d137c419311b452a1b42. Picture receipt a94a2b24af15df9a533c8b87c9f1feb63270143ed2a1d2e1947faedbb7b0eddc. Independent route d6ff4bb5838a7a9792d4177b6ff56cbae59287fdc455b163cc134b2ce47e1c8f. Left-hand waits aa06f8b0e91b75a072d9dac07950c445dfd1bf64a5baee856956eb365d764200. Both-hand controls 5fc3a8528cfc7f959e3d266b62075c282b2b611be5ddcc63174a267c2d27e552.

Four preliminary checks stopped. The preview checker had a mistyped reference digest. Two comparisons used a mirrored planning offset instead of the physical controller profile and its Float32 rounding. The first shape test expected a box flag the geometry did not have. The corrected checks verified the unchanged preview bytes, the actual offsets and the box type, vertex count and index count. No rerender or threshold change to pass a test.

The local smoke test passed. The standard browser client entered the office with the flashlight on and matched all 119 replies. Film frames 0, 45, 123, 240 and 359 matched in order, in reverse and on a fresh page, including the prior 419, 422 and 424 controls. The branch gate passed. These tests do not establish physical Quest performance, comfort or signed-out access.

## Next playable step

Take the 10 s wait and the 7.5 s wait through the browser with the same game revision and controller poses. Check the hand on the rim, the last turn, water and tablet state, the Listener's approach, the view as it searches and the catch after the shorter wait. Keep the zero-wait interrupted repair as a control. Use the original renderer for comparisons. Do not repeat the isolated tree recordings, change the Listener to force an escape or treat this route as a guaranteed strategy.
