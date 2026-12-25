# A quarter second at the locker

Dec 25, 3:22:33 PM MT, lead 1171. MEASURED in Quest 3 emulation, not on a physical headset. A quarter second in the office locker changed the ending. Both runs covered 11 m to the chained front doors. On the early run the Listener caught the guard there at 5:59 AM. On the later one the chain fell at six. Both reports counted all three repairs. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f) did not change.

## Pictures

- [1479: push, sprint and chain](../../deliver/Horror%20VR%20Game%20-%201479%20-%20Leaving%20the%20office%20locker%20and%20sprinting%20to%20the%20chained%20doors%20in%20emulated%20VR%20-%201280x2100.jpg). The first view is from inside the office locker. The second is on the run. The third is in front of the doors, before the ending.
- [1480: looking back on the early run](../../deliver/Horror%20VR%20Game%20-%201480%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20and%20the%20catch%20at%20the%20doors%20in%20emulated%20VR%20-%201280x2100.jpg). The last free view is in the middle. The lower pair is 0.70 seconds into the Listener stand-in's lunge.
- [1481: the later run](../../deliver/Horror%20VR%20Game%20-%201481%20-%20Leaving%20a%20quarter%20second%20later%20and%20reaching%20dawn%20at%20the%20doors%20in%20emulated%20VR%20-%201280x2100.jpg). The top shows the last view back into the Lobby before dawn. The middle is 1.50 seconds into dawn. The bottom shows the report at the title. Do not use the dawn camera to judge the running distance.

Read down each sheet. Each row is a live pair of 640 × 640 eyes with the label outside both views. No contrast lift, crop, replacement pixels or camera move for the picture. The night labels are seconds of simulated play. The game advances its night clock four times a second.

## The last sprint

Use the [guide](../../FLOWS.md#racing-the-listener-to-the-front-doors) to try it. Neither recording starts from a saved state. On Night 1, seed 9, the guard fixed the Armour hall sensor, answered the Staff room phone and latched the Paintings window. Both runs followed the [same route to the office](lead-1167-homeward.md#the-locker-pull). At 39,452 the left hand finished the pull. The flashlight went off at 39,528. The guard was hidden at 39,541. Neither experimental locker turn nor door was installed.

The [controller program](../../tools/lib/breakaway-route.mjs) is fixed before launch. It does not watch the patrol or read a result to decide when to move. The first 1,284 packets through 39,811 match the stay-hidden control. After that, remove 15 still steps from the longer wait and all 3345 expanded inputs through the earlier ending agree. The second run continues another 15 still steps after that comparison. The extra wait was **0.25 seconds**, not a change of route, speed or flashlight.

The second grip is a push, not another pull. The open hand reaches down, closes, moves through 40, 80, 120 and 149 mm and then attempts 151 mm. The game caps the travel at 150 mm and makes one exit request. In separate [body and rules controls](../../tools/lib/breakaway-steps.mjs) an open glove and a 149 mm push both left the guard in the locker through dawn. These controls are not extra headset recordings.

| Run | Push accepted | Free | D21 crossing | At chain | Last in play | Ending | XR packets | Stereo samples |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Early | 42,809 | 42,856 | 42,947 | 43,021 | 43,155 | 43,156 | 1449 | 42 |
| Later | 42,824 | 42,871 | 42,962 | 43,036 | 43,185 | 43,186 | 1448 | 41 |

Steps are simulation steps at 60 per second, not headset frames. The first exit began at 42,811 (713.50 s); the later one at 42,826 (713.75 s). After 45 exit steps, a new left-stick click started each sprint. The guard ran 18 steps north, 132 east through D21 and 15 south: 165 steps at 4 m/s, 11 m in 2.75 seconds. At the doorway the body cleared the jamb by 0.66 m. There was no teleport.

Replaying without the glances and their stick compensation changed horizontal position by at most 5.2998400660174314e-8 m. The stop is on a navigation cell boundary. With glances the unrounded second coordinate is just above 38.5 m (cell 7849); without them it is just below (7734). The check resolves each position independently with `guardAt`. That changes the recorded catch cell on the loss, not the outcome. Every other result field matched for each departure.

The feet stop at (30, 38.5) in the Lobby. At that instant the interpolated view still shows the previous stride, with the rig at 38.433333 m on the second axis. One step later the rig is at 38.5 m. The [replay check](../../tools/lib/breakaway-check.mjs) checks the two-eye midpoint against the recorded head, as well as feet and rig. The end of the later night shows the chain locked before the dawn cut. The restart restores the chain after both results.

- Early report: “Night 1: The Listener caught you at 5:59 AM, with 3 of 3 faults fixed.”
- Later report: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

A fresh trigger pull at the title started Night 2 in the Security office, seed 10. The check follows the release through step 15 on both visits.

## Why the hunt started

The Listener can hear a run within 20 m along its route. The [independent distance check](../../tools/lib/listener-geometry.mjs) measures from its position **before** it advances to the guard's current feet. Contact is checked **after** it moves. Across 41 rule calls, maximum difference from the saved post-move ranges was 3.552713678800501e-15 m.

The game sends the fastest pace since the last rule call, not just the pace at that call. The sprint straddles 12 calls: 14 running steps, ten groups of 15, then one. The last footstep registers after the guard stops. On the last four running calls the floor is moonlit. Neither the flashlight nor the tablet came on during the sprint.

| Running steps | Moonlit | Early step | Range (m) | Heard | Later step | Range (m) | Heard |
| ---: | --- | ---: | ---: | --- | ---: | ---: | --- |
| 14 | no | 42,870 | 22.148781 | no | 42,885 | 22.598781 | no |
| 15 | no | 42,885 | 21.779122 | no | 42,900 | 22.229122 | no |
| 15 | no | 42,900 | 21.303984 | no | 42,915 | 21.753984 | no |
| 15 | no | 42,915 | 20.713419 | no | 42,930 | 21.163419 | no |
| 15 | no | 42,930 | 20.187388 | no | 42,945 | 20.637388 | no |
| 15 | no | 42,945 | 19.987806 | yes | 42,960 | 20.437806 | no |
| 15 | no | 42,960 | 17.7212 | yes | 42,975 | 20.2088 | no |
| 15 | no | 42,975 | 16.2812 | yes | 42,990 | 20.4617 | no |
| 15 | yes | 42,990 | 15.163367 | yes | 43,005 | 20.933367 | no |
| 15 | yes | 43,005 | 13.602781 | yes | 43,020 | 21.101681 | no |
| 15 | yes | 43,020 | 13.087454 | yes | 43,035 | 22.285654 | no |
| 1 | yes | 43,035 | 12.0208 | yes | 43,050 | 22.921 | no |

The sixth running cue was 19.987806 m away on the early departure and 20.437806 m away on the later one. The early run triggered the hunt at 42,945 and the awareness event at 42,960. Seven running cues reached the Listener, the last at 43,035. At contact on 43,155 it was 0.618055 m away directly and 0.8868 m along its path. It still remembered the guard two seconds after the last cue. The guard was stationary. The catch appeared on the next body step.

On the later run even the closest running cue, 20.2088 m at 42,975, was out of range. None started a hunt. These are game events, not a judgment about how the audio sounds. This is one pair on one patrol, not a general escape rule.

## The view back into the Lobby

The [eye reader](../../tools/lib/breakaway-eyes.mjs) checks five shared samples through the locker and 16 matched viewpoints after leaving. The latter are a quarter second apart. Of those pairs 10 have identical live pixels. An equal camera is not a guarantee of an equal scene.

| Run | Free samples | Changed in both | Passed in both | Catch samples with comparison | Changed in both | Passed in both |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Early | 16 | 6 | 6 | 9 | 9 | 9 |
| Later | 17 | 2 | 0 | 0 | 0 | 0 |

On the early run, the Listener first passed the contrast check in both eyes at step 43,096. It also passed at the first catch sample. No free-play sample from the later run passed in both eyes. In the seven later samples looking back from the doors, the Listener was on patrol. The horizontal distance to its drawn position ranged from 22.53 to 24.47 m. Whether the player had a clear line of sight is UNKNOWN. In 1480 the approaching figure has a plain body and large ears. The lunge fills both eyes with a featureless pale head and a blocky red mouth. This is not finished creature art.

For each comparison, hold the pose, remove only the Listener, then restore the original pixels. The [separate recount](../../tools/lib/breakaway-guard.mjs) reads each eye by row. Changed pixels are any RGB difference. Strong pixels in the head projection have a difference greater than nine in the sum of their channels. A 4 × 4 block counts if its average luminance changes by more than 12. An eye passes the automated check with at least 12 such blocks and mean difference at least 16. None of these counts alone proves that a person recognises a creature.

The table shows both eyes, left / right. It includes free-play samples with a difference and those from the stop onward, plus the lunge where a comparison exists. Catch ages are steps from contact.

| Run | Step or catch age | Changed pixels | Strong in head projection | Blocks | Mean difference | Pass |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Early | 43,021 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Early | 43,064 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Early | 43,096 | 1084 / 1074 | 222 / 220 | 28 / 30 | 33.8 / 32.2 | yes / yes |
| Early | 43,110 | 1727 / 1702 | 364 / 367 | 59 / 61 | 32.9 / 32.2 | yes / yes |
| Early | 43,125 | 2589 / 2542 | 631 / 626 | 118 / 118 | 34.2 / 34 | yes / yes |
| Early | 43,140 | 5520 / 5553 | 1297 / 1301 | 259 / 260 | 35 / 34.9 | yes / yes |
| Early | 43,149 | 10586 / 10749 | 2525 / 2520 | 527 / 541 | 34.6 / 33.9 | yes / yes |
| Early | 43,155 | 19108 / 19416 | 4696 / 4714 | 960 / 986 | 35.3 / 34.4 | yes / yes |
| Early | catch +0 | 24495 / 22867 | 6480 / 6456 | 1524 / 1404 | 85.4 / 87.9 | yes / yes |
| Early | catch +1 | 24820 / 23239 | 6683 / 6670 | 1550 / 1444 | 83.3 / 84.7 | yes / yes |
| Early | catch +6 | 26849 / 25384 | 7963 / 7951 | 1680 / 1577 | 76.4 / 77.4 | yes / yes |
| Early | catch +12 | 43587 / 41113 | 17313 / 17342 | 2571 / 2452 | 85.9 / 87.2 | yes / yes |
| Early | catch +22 | 297628 / 293812 | 218332 / 218048 | 18629 / 18431 | 148.8 / 151.4 | yes / yes |
| Early | catch +27 | 335186 / 341760 | 271559 / 272520 | 20967 / 21396 | 163 / 158.8 | yes / yes |
| Early | catch +42 | 355529 / 347987 | 270529 / 270023 | 22211 / 21768 | 162.4 / 166 | yes / yes |
| Early | catch +72 | 348981 / 355767 | 266213 / 265361 | 21799 / 22240 | 162.1 / 160.1 | yes / yes |
| Early | catch +84 | 344387 / 345623 | 270840 / 270351 | 21536 / 21614 | 158.3 / 158.4 | yes / yes |
| Later | 43,036 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,079 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,111 | 33 / 45 | 0 / 0 | 1 / 2 | 15.8 / 15.3 | no / no |
| Later | 43,125 | 15 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,140 | 0 / 6 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,155 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,164 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,170 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| Later | 43,185 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

## The chain at dawn

In picture 1481 the dark panel sits over the chain in both eyes. At 60 steps into dawn there is no closing panel and the first link is at 1.15 m. At 90 steps the words are up and the link is still falling, at 1.036352 m. It reaches 0.643495 m at 120 steps and 0.05 m at 180. These positions come from the chain transforms, not from how much of the chain the player could make out.

The [game](../../src/game/game.js) sets the message time. The [VR text board](../../src/xr/words.js) sets the position. Check the board against the chain in the same pose before changing the layout. Do not move the camera, change the game clock or hide the chain to make room.

## Repeat the check

Use the [R701 game package](../../tools/lib/unveil-build.mjs), the [earlier route and its dependencies](lead-1167-homeward.md#repeat-the-check), and the [recorder](../../tools/lib/breakaway-run.mjs). The commands read saved visits. To record from scratch in a clean working area with unused destinations, replace the two recorder reads with separate runs, early first, then use write instead of read for the pictures. Keep the original recordings. Run one command at a time.

```sh
export GAME_ROOT=out/work/trial548 DIORAMA=out/work/diorama532
node tools/lib/breakaway-run.mjs pins
node tools/lib/breakaway-steps.mjs
node tools/lib/breakaway-run.mjs read rush
node tools/lib/breakaway-run.mjs read beat
node tools/lib/breakaway-check.mjs
node tools/lib/breakaway-eyes.mjs
node tools/lib/breakaway-guard.mjs
node tools/lib/breakaway-stills.mjs read out/work/proof463
```

MEASURED: Chromium with WebGL2 and SwiftShader, matching the software control. The desktop check reached the office at 12:05 AM with 124 replies. The two VR visits produced 83 stereo samples and 289 saved layers including controls, not continuous video. Recounted 166 live eyes and 124 actor comparisons. All 46 deliberately altered copies failed verification, including a missing final footstep and an early camera stop. The originals stayed intact. The [picture writer](../../tools/lib/breakaway-stills.mjs) reproduced all nine live rows.

The old preview check did not find the expected pair. Neither old preview was changed. Two initial checks assumed an unlit floor and looked for the guard’s activity in the public report. Read the moonlight map and the underlying rule event instead. The fixed-gaze comparison now resolves each stop separately at the cell boundary. Two candidate pictures at 43,170 and 43,185 repeated the same view. Keep only the last. At dawn +90 the panel is already visible, not absent. The picture check now requires the words and a partly lowered chain. These were corrections to the tests, not the game.

| Evidence | SHA-256 |
| --- | --- |
| Installed package | c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa |
| Common input prefix | f3dbd51648dd14a716cda0bd9c9716f3d9483281612f09f58a9df2eaecfc082a |
| Common pictures through hiding | d67dedca8da82090536ba0feba04a1d218cfb746c80c75b8a4f9b78f80176073 |
| Early visit | d3539e06cdb180a2f4a3af60e6468bbe2ef8fcadd6759ec00255df47c31242fc |
| Early archive | fe10bddbc184bb0dddca7da46970ae7045ce2837a29b9f75a38e3719a8d2704d |
| Later visit | 7aa1595a116c16ff4aa46433509b6b589323e63953900f8e9de5c1c5b1b6d65c |
| Later archive | a878614427264bca93155677a84fc4ee3b6669a5662f7187121468ea1b913ea1 |
| Movement controls | aabe47ebdfdade2944118d8b863b0bad3cb44f355604a518fecc60af0fd74fb5 |
| Chase check | 045384d3b4604ea9bbf4f6fe6fa67a91bb8c1f435c01312ccf353769c8addc2c |
| Early hearing | c27891764e8c139efb3f58528883d7d1e48ace832bd17e831518a290edd3363b |
| Later hearing | bde3f86403445e55195f40e618869f79a3c11e6f47a508db1cac0f93936c633b |
| Locked chain | c847c7c752422c67db948381e3bce6e144857f124105eb888f164536aea33701 |
| Stereo check | c14866cab6b5b22c5afa256f022edbee20d4c8b9154b92ebb1e8eb64af43995a |
| Recount and challenges | 44e2c08c0616718ebeb318ee49059aee1394969dadc3657d1a721ef8a0df2948 |
| Picture record | 25db78253475620d8b4a17525d16c5c3e1481cdf5f6c9cd6fe12b5ef0ddd100b |

## The next run

R707: Make the falling chain and the 6 AM message readable together in VR. Reuse the later exit from the title. Compare both eyes with and without just the closing panel at the same instant, then try a separate placement for that panel only. Check the whole drop, a natural head turn, the chained ending with a fault left, the early Listener catch and a fresh Night 2. Keep the words, timing, title, desktop view, rules and player control unchanged. Install only if the chain clears the board and the text still fits both eyes.

UNKNOWN: readability in a physical headset, comfort, Quest speed, signed-out access and the revision served online. This is a play check, not an independent visual review, a quality round or a trailer render.
