# The case light stays in view when the glove hides the key

Horror VR Game · R732 · Dec 26, 8:38:29 AM MT · Rough hand actions

MEASURED: The glove hid the case key in both eyes at the end of the turn. Opening the grip in place did not reveal it. Pulling back did. The separate light turned green in the saved left-hand views. In the installed game’s geometry, neither hand covered that light. The [playtest instructions](../../FLOWS.md#checking-the-case-lock-with-either-hand) now separate opening the grip, moving the hand and moving the head. No change to the lock, glove, lighting, camera or grip rules.

## Pictures

Read each row left eye, then right eye. The first two sheets use the [saved left-hand repair](lead-1186-turnkey.md#the-case) at its original brightness. The third uses geometry from the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96), not a new recording.

- [1570: Red to green at the lock](../../deliver/Horror%20VR%20Game%20-%201570%20-%20Red%20to%20green%20at%20the%20case%20lock%20in%20saved%20emulated%20VR%20-%201280x2100.jpg). Watch the small rectangle to the left of the glove. It goes green while the key is still hidden. In the bottom row the dark key shows against the larger green plate.
- [1571: The key at five times the original size](../../deliver/Horror%20VR%20Game%20-%201571%20-%20The%20key%20before%20the%20grip%2C%20mid-turn%20and%20after%20release%20in%20saved%20emulated%20VR%20at%205x%20-%201280x2100.jpg). Before the grip, at 36° and after the hand pulls back. Each eye follows its own crop. Enlarging a pixel does not add detail.
- [1572: Which surface is in front](../../deliver/Horror%20VR%20Game%20-%201572%20-%20What%20blocks%20the%20key%20with%20each%20hand%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Each square represents one ray through the projected key. Gold marks the part of the glove controlled mainly by the thumb, blue the rest of the glove, gray the signal plate and green the exposed key. These are diagnostic colours.

## What covered the key

MEASURED: On the last red step the wrist had finished turning but the key was still at 88.8°. On the next step the key reached 90°, the glove opened at the same position and the light changed. In the saved images, removing the key made no difference to either eye at either step. Removing the words did not uncover it.

The first numeric column counts changed pixels in the original left-grip image when the key was removed. The others count unobstructed rays through pixel centres in the model. A partly covered pixel can change even when the centre is blocked. Counts are left eye / right eye. A dash means there was no saved image, not that nothing was visible.

| Step and action | Changed pixels, left grip | Clear, left grip | Clear, right grip | Clear with working glove omitted |
| --- | ---: | ---: | ---: | ---: |
| 37,860: Closing the door | 129 / 131 | 118 / 112 | 118 / 112 | 118 / 112 |
| 37,875: Between grips | 78 / 78 | 68 / 60 | 54 / 35 | 118 / 112 |
| 37,876: First grip on the key | 78 / 78 | 68 / 60 | 12 / 12 | 118 / 112 |
| 37,921: Key at 36° | 8 / 1 | 2 / 1 | 2 / 1 | 88 / 87 |
| 37,965: Last red, 88.8° | 0 / 0 | 0 / 0 | 0 / 0 | 117 / 115 |
| 37,966: Grip released, 90° | 0 / 0 | 0 / 0 | 0 / 0 | 117 / 114 |
| 37,969: First pull-back sample | — | 117 / 114 | 117 / 114 | 117 / 114 |
| 37,972: Pulling back | — | 117 / 114 | 117 / 114 | 117 / 114 |
| 37,975: Pulling back | — | 117 / 114 | 117 / 114 | 117 / 114 |
| 37,978: Pulling back | — | 117 / 114 | 117 / 114 | 117 / 114 |
| 37,981: Pulling back | — | 117 / 114 | 117 / 114 | 117 / 114 |
| 37,996: Hand back, view raised | 122 / 122 | 110 / 110 | 110 / 110 | 110 / 110 |

MEASURED: At 37,965 the left glove was the nearest surface at all 185 key centres in each eye. At 37,966 it was first at all 186 in each eye. Of those 186, the thumb had the strongest skinning weight at 93 on the left and 67 on the right. The rest of the glove, not just the thumb, mattered.

With the right grip, the glove was first at 185 / 184 centres just before release and 185 / 186 at release. The signal plate in the lock accounted for the single remaining centre in the right eye, then the left. The separate indicator farther to the left is a different object. Neither grip left a clear ray to the key at either step.

## What brought it back

MEASURED: The [depth test](../../tools/lib/keyhole-depth.mjs) held the case, key, other glove and flashlight at release. Substituting only the later hand pose exposed 117 / 114 centres. Substituting only the later eye positions and directions exposed 0 / 0. Changing both gave 110 / 110, as in the later geometry. The five withdrawal samples with the original view all exposed 117 / 114 on both grip paths. At the first of them, step 37,969, the hand was 137.14846 mm from its release position. This is a sample, not a minimum distance a player must move.

The saved front of the small indicator had 387 / 400 red pixels at 37,965 and the same counts in green at 37,966. No prompt ink fell on that face. The [two-hand replay](../../tools/lib/keyhole-replay.mjs) tested the entire solid lens, including the sides, with the key put back. All 497 / 522 centres were clear at 37,921, 37,965, 37,966 and 37,969, and all 501 / 529 at 37,996. These larger counts are not extra coloured pixels.

UNKNOWN: how quickly a person notices that light while looking at the key, or how well the key reads during motion in a physical headset. Keep the existing instruction to turn until green. For a shot that must show the turned key, keep the hand withdrawal in the shot rather than cutting on release. The hand motion and the colour change can be checked independently.

## Evidence and limits

MEASURED: The saved images came from the R721 software browser run at 856034ec4579f9cd9f31c101ff161e378db49e87. Each eye was 640 × 640. The [two controller programs](lead-1196-crosshand.md#what-changed-hands) chose the grip before the title. Both simulated nights fixed the PA, phone and case, then ended with the Statue at 5:25 AM. The rules and player paths matched. The second grip is a test of the installed VR meshes through the saved optics, not right-hand gameplay footage.

The reconstruction used the moving door, key, room, plate, lamp, both skinned gloves and flashlight. The glass does not write depth. The first check incorrectly treated the door as fully shut before the key grip. The recorded door angle was −8.89° at 37,860 and −0.56° at 37,875, rounded. It reached zero at 37,876. The corrected test checks the actual angle at each step.

Projected triangles and independent rays in world space agreed on the first surface at the tested centres. The reconstruction and the game submission matched on all 24 left-grip masks, including the dominant joint at each glove hit. Across seven saved stereo pairs, removing the key changed 825 pixels. Of these, 709 had a clear centre ray and 115 more had a clear ray elsewhere in the pixel on an 8 × 8 grid. No clear centre was missing from the changed pixels.

UNKNOWN: one left-eye pixel at (359, 246) at step 37,921 changed even though none of 4,096 finer rays reached the key first. These probes do not assert the browser's actual sample locations. This discrepancy is at 36°, not on either of the two fully covered steps.

## Repeat the check

Use Node 20.20.2, project dependencies and prepared game data from this checkout. Keep the [original case archive](lead-1186-turnkey.md#repeat-the-check) and its [earlier inputs](lead-1179-amber.md#repeat-the-check) in their original order. Run one command at a time from the project root with the project disk and job monitors. No camera, lighting or game change is needed.

```sh
export AMBER=out/work/amber561
node tools/lib/keyhole-depth.mjs out/work/turnkey568
node tools/lib/keyhole-replay.mjs out/work/turnkey568
node tools/lib/keyhole-stills.mjs labels
node tools/lib/keyhole-stills.mjs delivered out/work/turnkey568 out/work/plates489
```

The last command uses the saved picture index and compares all three committed JPGs byte for byte. To rebuild the sheets separately, give the [picture tool](../../tools/lib/keyhole-stills.mjs) a fresh directory directly inside `out/work`. Use `write` once, then `read` with that directory instead of `delivered`. The depth diagram is generated separately from the archived image crops.

MEASURED SHA-256:

| Check | Digest |
| --- | --- |
| Saved case visit | `2aa606e3e7e7715ab5694d013ee68be17b482f844956f379fd9f2a9ec28bfe2a` |
| Recomputed saved image measurements | `a505d7c9edae0b1abb29772d516c4c6a1a13345b44d797ad6bd9a06ad393c23e` |
| Depth, hand and eye substitutions | `ac475d097035fcab19d7f3a320d0f5a6ad6cecd73b8d043637b7365db1d1adba` |
| Common left-grip masks | `18e45e39733b25fadf9d02f573fcd84363668eabbb25faad48dcc39527365408` |
| Installed game and both hands | `ce92b551b01ef5a971a12ebe922c13ba56c25c0388e73e8b44b41713b58523eb` |
| Independent indicator test | `e2ca29acdd4c9f751bed4b66664fb7c97b2f4c786029f6292d0a6e364583fceb` |
| Picture input record | `95eef8053567829a3faee0da98313fb061bcebb7dc714e1c8ba9e632d7439df4` |
| Three sheets and nine rows | `942cd683719a73510083a20ee5b4eb2c30bc3cb2d3da71681f937c2cba1f4f79` |

## The next run

MEASURED: At the start of the last installed replay, disk space was 2,110,384 KiB, below the 2,125,824 KiB XR threshold even before output space. The [wider lid](lead-1195-stow.md#three-lid-paths) still needs its side-by-side browser check. The [Staff locker catch](lead-1185-catchplate.md#the-catch) and the [van sill](lead-1182-davit.md#what-hid-the-bulb) are separate cases.

R733: check free space before recording. If the XR threshold and output allowance are met, compare the installed lid and the separate wider slide with both fixed grips in the same browser. Keep the free view, lower words, three endings, VR exit and Night 2. Check both eyes with and without the Listener at the first ear, head, foreleg, last light and black. No new lid path or installation from geometry alone. If space is still short, keep recording open. Use the saved Staff locker short pull to identify what hides the Lamplighter bulb in each eye at catch step 82. Compare contact, step 22 and black at 85. Do not steer the view or add light.
