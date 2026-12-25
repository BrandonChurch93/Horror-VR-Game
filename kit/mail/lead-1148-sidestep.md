# The Statue as the guard runs past its shoulder

Dec 24, 10:36:59 PM MT. R683, job 530, lead 1148. MEASURED in software Quest 3 emulation. The shoulder turn brought the bottom of the Statue’s head back into both eyes on the last stride. Only a dim strip appeared, and both hands still jumped at the first flash. The test stays out of the game.

## The last running step

The guard has just shut and locked the case in Antiquities. [Run diagonally toward the upright sarcophagus](../../FLOWS.md#comparing-the-shoulder-turn-in-antiquities) with the flashlight off. The Statue closes from the front. In the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179) the coat covers the last piece of the head before the catch. The body is still visible. The test changes the bend at the hips as the guard crosses the Statue’s shoulder. It does not lift the guard’s view.

MEASURED: at step 36405 the coat blocked all 191 head samples in each eye in the game. In the test it blocked 304 of 1,203 on the left and 302 of 1,194 on the right. The other 899 and 892 changed the picture, all in rows 0–17. A second check cast a ray through each disputed sample and agreed on which surface was in front.

MEASURED: on 896 left and 885 right samples the head replaced the coat. Every one got brighter, from a median Y of 5.01 on the coat to 11.73 on the chin. But the room without the figure measured 11.45 under the exposed head. The typical difference from the room was just 1 in each eye. Even at the boundary with the coat, the median step down in Y was 4.65 / 4.43 across 41 adjacent pairs per eye. The coat is easier to distinguish than the chin.

Left / right in the original 640 × 640 eyes. A tick is 1/60 s of game time, not a headset speed measurement. Each count is a pixel where a head triangle was nearest on the Statue and the RGB value changed when only the Statue was omitted. The [check](../../tools/lib/sidestep-sight.mjs) uses the actual lenses and posed triangles, not the old smooth oval. Y is the median of 0.2126 R + 0.7152 G + 0.0722 B in the recorded 8-bit picture, not a light meter reading. The last column is the median absolute difference on those same pixels with the Statue omitted. A dash means there was no sample.

| Step | Game pixels | Game Y | Test pixels | Test Y | Test vs room |
| --- | ---: | ---: | ---: | ---: | ---: |
| 36400 | 4,112 / 4,106 | 17.8 / 17.8 | 4,112 / 4,106 | 17.8 / 17.8 | 6.43 / 7.07 |
| 36401 | 4,282 / 4,268 | 16.09 / 16.45 | 4,282 / 4,268 | 16.09 / 16.45 | 5.14 / 5.35 |
| 36402 | 3,766 / 3,739 | 14.45 / 14.52 | 3,766 / 3,742 | 14.45 / 14.52 | 3.28 / 3.86 |
| 36403 | 2,796 / 2,775 | 13.02 / 13.02 | 2,851 / 2,836 | 13.02 / 13.02 | 2.07 / 2.14 |
| 36404 | 1,448 / 1,441 | 11.73 / 11.73 | 1,825 / 1,810 | 12.02 / 12.02 | 1 / 1.07 |
| 36405 | 0 / 0 | – / – | 899 / 892 | 11.73 / 11.73 | 1 / 1 |
| First flash | 860 / 833 | 219.83 / 219.9 | 860 / 833 | 219.83 / 219.9 | 104.26 / 104.75 |
| Next pose | 368 / 342 | 215.75 / 216.25 | 368 / 342 | 215.75 / 216.25 | 97.75 / 97.11 |

MEASURED: in the test, 796 / 793 of those head pixels also showed head on the preceding step. From the last step into the flash, 609 / 589 still showed head, versus 0 / 0 in the game. The head centre travelled 0.109225 m into the flash rather than 0.208479 m. The flash itself was identical: 860 / 833 visible head pixels. This is overlap at the same screen coordinates, not a count of points on the model that stood still. The first flash still cuts off the top of the head.

## The hand and the flash

MEASURED: on the last stride the end of the visible hand moved farther in the test, 0.159120 m instead of 0.120772 m. Its visible centre moved 14.09 / 14.22 pixels instead of 8.27 / 8.21. In the right eye the hand covered all four pixels around the centre instead of none. The left eye stayed clear there.

MEASURED: at the flash the visible hand shared no pixels with its previous position in either version. Its centre moved 117.52 / 117.23 pixels in the game and 106.80 / 106.42 in the test. Its end moved 1.174500 m and 1.126912 m respectively. The other hand went from completely hidden behind the figure to 4,497 / 4,524 pixels. Its end moved 1.914461 m in the game and 1.878273 m in the test. The much smaller shift on the next pose matters: the break is at contact, not a persistent drift.

The landmark is the middle of the outer end of the second hand in the rig, not a controller. Metres are its movement since the previous row for that version. The projected end may be outside the image. The next two measures use only the visible part: movement of the centre of its changed pixels and the closest of those pixels to the middle of the eye. These are separate measurements, not the movement of one pixel tracked over time.

| Step | Version | End travel (m) | Hand pixels | Projected end travel (px) | Visible centre travel (px) | Nearest to middle (px) |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 36400 | Game | – | 352 / 228 | – / – | – / – | 49.5 / 49.92 |
| 36400 | Test | – | 352 / 228 | – / – | – / – | 49.5 / 49.92 |
| 36401 | Game | 0.137685 | 410 / 344 | 9.49 / 9.4 | 8.36 / 9.24 | 40.5 / 40.5 |
| 36401 | Test | 0.137685 | 410 / 344 | 9.49 / 9.4 | 8.36 / 9.24 | 40.5 / 40.5 |
| 36402 | Game | 0.141151 | 502 / 491 | 10.18 / 10.08 | 8.3 / 8.15 | 30.5 / 30.5 |
| 36402 | Test | 0.141175 | 502 / 491 | 10.19 / 10.09 | 8.3 / 8.15 | 30.5 / 30.5 |
| 36403 | Game | 0.139402 | 601 / 604 | 10.52 / 10.4 | 8.76 / 8.29 | 20.55 / 20.51 |
| 36403 | Test | 0.144018 | 604 / 608 | 11.42 / 11.31 | 9.59 / 9.11 | 19.56 / 19.51 |
| 36404 | Game | 0.132479 | 716 / 719 | 10.5 / 10.35 | 8.89 / 8.29 | 11.42 / 10.51 |
| 36404 | Test | 0.153002 | 737 / 746 | 14.3 / 14.19 | 11.96 / 11.43 | 7.11 / 5.52 |
| 36405 | Game | 0.120772 | 842 / 837 | 10.11 / 9.92 | 8.27 / 8.21 | 8.63 / 1.58 |
| 36405 | Test | 0.159120 | 886 / 877 | 17.06 / 16.94 | 14.09 / 14.22 | 8.51 / 0.71 |
| First flash | Game | 1.174500 | 3,499 / 3,535 | 151.65 / 151.17 | 117.52 / 117.23 | 33.14 / 27.72 |
| First flash | Test | 1.126912 | 3,499 / 3,535 | 139.49 / 138.96 | 106.8 / 106.42 | 33.14 / 27.72 |
| Next pose | Game | 0.032196 | 3,848 / 3,888 | 10.68 / 10.67 | 8.23 / 7.76 | 37.4 / 32.6 |
| Next pose | Test | 0.032196 | 3,848 / 3,888 | 10.68 / 10.67 | 8.23 / 7.76 | 37.4 / 32.6 |

MEASURED: the nearest surface of the second hand in the test was 2.020637 / 2.019562 m from the eyes on the last stride and 1.316259 / 1.309038 m at the flash. Both hands were in front of the near clipping plane at both times. This is not the camera cutting through a hand.

MEASURED in the installed code: [the catch records a pose](../../src/game/game.js#L93) and [passes it to the lunge](../../src/game/game.js#L219), but [contactPose](../../src/creatures/standins.js#L249) returns null unless the Statue is folded under a low roof. It was upright on this approach. In the absence of a pose the [lunge](../../src/creatures/standins.js#L387) changes the facing and resets the bend. The [reach](../../src/creatures/standins.js#L486) starts both wrists directly below the shoulders rather than in their running swing. UNKNOWN: how much of the jump can be removed by changing the arm handoff alone.

## What stayed the same

- MEASURED: two pairs of fresh software runs on seed 12. A is the installed game. B is the [second pose from R682](lead-1147-dusk.md#two-running-poses), substituted at compile time with a [test build](../../tools/lib/sidestep-build.mjs). The older R682 experiment that hurt the Armour hall rush is not A here. The compiled script and the file name in the page change. The other 133 files match byte for byte. No deployment.
- MEASURED: the original A matched the saved sprint on all 1,261 controller packets and all 59 image layers in 20 stereo views. A and B matched on 56 layers. Only step 36405 differed, in the moving picture, the held picture and the redraw after restoring the pursuer. All 13 views that omitted the pursuer matched. The first flash and the restart matched.
- MEASURED: the [extra observations](../../tools/lib/sidestep-tape.mjs) split packet 1244, ten ticks of the same input, into 5, 1, 1, 1, 1 and 1. Rejoining the packets reproduced the original command list. A missing tick and a changed stick were rejected. No inserted pause, extra simulation step or turn of the player.
- MEASURED: each expanded run supplied 1,266 packets, 25 stereo views and 79 layers. Each repeated all 59 of its original layers exactly. Across versions, 67 of 79 matched. Only the three draws with the Statue present at steps 36402–36405 changed. All 18 empty views matched across versions. All 18 restorations reproduced each version’s own live image.
- MEASURED: the first comparison of the expanded runs stopped at packet 1244. The same stationary grip had different history lengths because of the extra readings. The [input code](../../src/xr/input.js#L172) clears a gap longer than 0.1 s and [looks back 0.06 s](../../src/xr/numbers.js#L123). The ten-tick gap cleared the old history, but the split gap did not. The checker now derives each interval independently from integer sample times. It found 0, 1, 2 ticks versus 4, 4, 4, then 5 in both. It compares the remaining state only after proving that the left grip is open, empty and still, with no throw or velocity. It rejected a false duration and a moving grip. Runs with the same sampling schedule still compare every duration directly. No game code or recording was changed to clear the check.
- MEASURED: [mismatch tests](../../tools/lib/sidestep-check.mjs) on each pair separately rejected a shifted clock, a changed stick, a changed right lens, a different room with the Statue omitted, a bad restoration and a different first flash. Restoring the values restored the matching report. These were deliberate changes in memory, not game failures.
- MEASURED: all four fresh sprints ended in the Statue catch at 5:03 AM after three repairs and three hides. The [saved control](../../tools/lib/clearance-ends.mjs) with the beam and upright sarcophagus reached 6 AM after three repairs and four hides. Both saved endings returned through the title to Night 2, seed 13, step 15. The escape was rechecked from the recording, not rerun in the shoulder build.
- MEASURED: the [pose controls](../../tools/lib/dusk-posture.mjs#L97) found no hip angle change across 32,731 steps of the Armour hall rush or 36,388 of its delayed route. The two different poses each stayed still for 60 lit steps, then agreed after the beam went off and the guard moved clear. These are rig tests, not extra headset recordings.
- MEASURED: a separate start of the trial in the browser client reached the Security office at 12:06 AM, 124 replies, 1280 × 720. The flashlight lit the door frame and the court was visible through it. This checks startup, not the quality of the catch.

## Pictures

- [1411: Statue stand-in on three running steps in the shoulder test in emulated VR](../../deliver/Horror%20VR%20Game%20-%201411%20-%20Statue%20stand-in%20on%20three%20running%20steps%20in%20the%20shoulder%20test%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1412: Last step before the Statue catch in the game and shoulder test in emulated VR](../../deliver/Horror%20VR%20Game%20-%201412%20-%20Last%20step%20before%20the%20Statue%20catch%20in%20the%20game%20and%20shoulder%20test%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1413: Top edge of both eyes at the last step and first flash in emulated VR at 4x](../../deliver/Horror%20VR%20Game%20-%201413%20-%20Top%20edge%20of%20both%20eyes%20at%20the%20last%20step%20and%20first%20flash%20in%20emulated%20VR%20at%204x%20-%201280x2100.jpg).

MEASURED: captions are outside the game picture. Warm bands identify the uninstalled pose. 1411 shows three successive running steps in B. 1412 compares the two complete views one tick before contact. 1413 uses the same 160 × 160 square starting at (320, 0) in each eye, with each pixel repeated four times in each direction. The last row shows the flash, common to the two versions. No brightening.

MEASURED: inspected all three JPEGs at full size, including all eight rows and their captions. The lamp down the aisle is easy to find. The hand blends into the dark coat, and the unlit chin is hard to pick out even in the enlarged view. At the flash the rounded lower edge becomes light against the coat. The [picture recipe](../../tools/lib/sidestep-stills.mjs) works from the recorded eyes. The attached copies decoded to the same pixels as the masters. Motion was inspected as successive stills, not watched at speed.

## Repeat the check

Use the [R682 prerequisites](lead-1147-dusk.md#repeat-the-check), the pinned R681 runtime files, the prior R680 trip and R676 stereo store. The local recordings and monitoring logs in out/work are not distributed in Git. Keep the original browser and software renderer for like-for-like comparisons. Do not mix a hardware capture into this pixel test. Run one job at a time, with the disk reserve checked before each. The four run commands create new directories and refuse to overwrite earlier visits. If the visits exist, skip the run commands and use the checks. The last two commands assume the paired visits; skip write when the picture set exists.

```sh
node tools/lib/sidestep-build.mjs
node tools/lib/sidestep-tape.mjs
node tools/lib/sidestep-run.mjs A
node tools/lib/sidestep-check.mjs control first
node tools/lib/sidestep-run.mjs B
node tools/lib/sidestep-check.mjs check first
node tools/lib/sidestep-check.mjs challenge first
node tools/lib/sidestep-run.mjs strideA
node tools/lib/sidestep-run.mjs strideB
node tools/lib/sidestep-check.mjs check stride
node tools/lib/sidestep-check.mjs challenge stride
node tools/lib/sidestep-sight.mjs
node tools/lib/dusk-posture.mjs cross
node tools/lib/clearance-ends.mjs check
node tools/lib/sidestep-stills.mjs write
node tools/lib/sidestep-stills.mjs read
```

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). The [recorder](../../tools/lib/sidestep-run.mjs) compares each browser readback before sharing identical storage. New pixels are stored losslessly. Readback checks cover both eye digests, reconstructed RGB and the original held and restored copies. Hashes below are SHA-256 except Git IDs.

- Game 4ca9dac5f450dde3999952107202d1bb26536179, tree 9d1df4b9f7939dcd2d9ae6357dbb0a197896ab2c, package 8cb555bb78b4c7f83a86c679ea26bd05a1766c15e327e4bb91d3bdb2b7c3a783. Test source 4ec368e9143d46f25520e1b44536fd53146d21d246331badf90807ec2952a9f3, script 27c623391e5ea062032444095c72ce70480390d17b8a614898a7cb1085940802, package 4a14b32d1aedbf88fa312ba31e1d8b9d73e5a112ca01e2b32355b3e7bdcd7778.
- Previous stereo index 1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5. Original sprint visit 97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba. Body 64649f9cbcae1032466f515674394b26c37b890a4c2aa474c3eec4773f759bf3, rules e648ee449ed322d85a37d88ac4eb86e75231ea69dc2a0ad229f638454e0a8eaf.
- Original inputs 4bad8422065e21e4b1f0832058648b6e6c92a5addf3c34be7ab799bd8f1983cf, observer ec5ff1fe5f3d08f5225f7453bb692a564776b72ffd9b3db5ca755d0c83a9fb37. Extra observations: inputs 6d1a627b0060d165d6839a376a6b2e07b3809543cd0af13a0e5817f4dde3378e, observer d916244f338dfe4902611838a95ca750f52ad4b837671bac3005a80737ae76f6.
- A: raw record ba06338ec6a9b478d71001bfefbb27c9e2f8e7179dac9d198fe8609da417d1d6, compressed 03f45c0ac8b0943b1bd186d909503c361137dadc261b8d06815c0ff9ee39a15c, replay 9e8ef3396a151dbfb739e2653b978d0ca25d18d7f8242a62b9220f6e159ee315.
- B: raw record 6ceca2d0e97d8f29822711c7928f53655cb27adfb7d0825ab82e0bfff5358050, compressed 097337bd3ddf3f902e18d16869ebe355309f10c1f6f776b8d1215b2fe2bbaee5, replay 9e8ef3396a151dbfb739e2653b978d0ca25d18d7f8242a62b9220f6e159ee315.
- strideA: raw record 17604f53ead6adbbec3f1d2ea4e616ef8df0423e921fc7c1f48d3a6d50f955d2, compressed 13e2007af69072bc6b6d02327db692b422e33ad1eb7a8abc1e5d954c9b8b1a91, replay 29256d4a29514c019dd6e1f800fe7bb1990fb39b34b7b0e5fde14f54b42c894d.
- strideB: raw record 36bfe71b9deebf3fc4502da98adb93405e9095853e04bf2aebbbbfd72e796934, compressed 6877a9dcab6554f59f31813e5eb1bf8e8e770bba7d49ce13b7f349184e543f82, replay 29256d4a29514c019dd6e1f800fe7bb1990fb39b34b7b0e5fde14f54b42c894d.
- Original pair a330cfd60f0f992f84eabaabfddf7c8e47ea3a4e4a5afa96b975dfd0854b631c. Expanded pair 6ce431cb590f7942ac9d8218f484937dd133bcf0b49c109dc67011ad92e5d846, matching report 90d4871705bfeed51f4cc9d57e25886644ef262f598444d3490ab1da74ef3a52. Sight 7325f70769b66c629d0ce75949d42ee2af0dedacc17b4b6942ef4a4e21f2a495. Pose controls 8d333825b544fe22b8c458ba3aae05668e92eb765ee7894fa6ae4f60005e09f7. Endings 948e840a8a9b597206ef5da15442db0cd6896aa5cf263c1a7ea4517dfb1e848e. Office screenshot a0da70a4d6ee743c6b73ec40ec2a26accc9f4c6f8fdce0198b3df550c82ecd26.
- Picture index 2fba798c29a08dd2568edcb4f5ae058e12d3f3167b50bcb193242a45bdcb63f5. [Preview 06](lead-991-night.md#preview-06) remains the earlier silent desktop cut, not this sprint. Flashes at 13–14.5 s. Original da4ae6184ea2f91d56a8cadbdd9867dc195c1d27b1446d9e70f9ac87bb35b96e. Attachment ad317d96209f3d0f4326f19341bb57d855ead7ca50090d4d82ce2ef9c1d12d99. The H.264 payload and packet timing match.

## Next playable step

R684: Test carrying the Statue’s last running arm pose into the first flash instead of dropping both wrists to a hanging position. Start with the installed run and compare the shoulder turn separately. Track both hands and the head through the flash, the dark interval and full reach. Reject a new obstruction, a loss of head visibility or a jump moved one tick later. Keep the folded catch under the low roof, the Armour hall rush, flashlight freeze, escape to dawn and Night 2 as controls. Do not change the hunt, the light or the player’s view.

UNKNOWN: recognition and comfort at play speed on a physical Quest, the current private deployment and signed-out headset access. These software comparisons are not a hardware frame rate, a scored quality round or a replacement for the approved Statue and catch references.
