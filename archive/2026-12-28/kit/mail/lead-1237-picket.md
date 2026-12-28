# The sprint to the sentry box

Dec 27, 6:04:03 AM MT, lead 1237, R772. MEASURED: The guard can walk to the sentry box or wait at the keypad and sprint. In two runs the guard pulled the latch at the same instant, but the Listener heard the door only on the earlier start and caught the guard inside. On the escape it disappeared from both eyes at its closest pass. The [new controller replay](../../tools/lib/picket-route.mjs) uses the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). It does not change the patrol, noise rules, movement, hiding place or camera.

## Pictures

MEASURED: each 1,280 × 2,100 JPG shows three moments, with the left and right eyes side by side. Colour marks the nearest opaque surface in each eye. These are geometric checks of stand-ins, not night lighting, headset footage or the final catch animation.

- [1708: the immediate sprint](../../deliver/Horror%20VR%20Game%20-%201708%20-%20Looking%20down%20at%20the%20Listener%20on%20the%20sprint%20from%20the%20Armour%20hall%20keypad%20in%20stereo%20depth%20-%201280x2100.jpg). Look along the right edge. By the middle row the Listener’s head has left both views. The bottom row repeats that step looking down. Part of the head clears the flashlight hand.
- [1709: retrying with the right glove](../../deliver/Horror%20VR%20Game%20-%201709%20-%20Right%20glove%20letting%20go%20and%20pulling%20the%20sentry%20box%20open%20on%20the%20second%20try%20in%20stereo%20depth%20-%201280x2100.jpg). The first pull stops short. The open glove reaches for the door again. The last row shows the grip at the point where the game accepts the second pull.
- [1710: the view from cover](../../deliver/Horror%20VR%20Game%20-%201710%20-%20The%20Listener%20at%20the%20sentry%20box%20with%20a%20still%20head%20and%20a%20forward%20lean%20in%20stereo%20depth%20-%201280x2100.jpg). The pale sliver just above the sill in the first row is an ear. In the middle row the Listener has vanished. Leaning forward on a separate take brings a small blue patch back above the sill, not a face.
- [1711: caught outside](../../deliver/Horror%20VR%20Game%20-%201711%20-%20Camera%203%20going%20dark%20and%20the%20Statue%20closing%20in%20outside%20the%20sentry%20box%20in%20stereo%20depth%20-%201280x2100.jpg). The orange rectangle marks the camera failure card. The Statue approaches from the left after the tablet drops. Its head is above both views on the last step. This is the failed short pull, not the guard in cover.

## Two sprints to the same door

MEASURED: the [inputs](../../tools/lib/picket-input.mjs) replay the first 9,765 rows of [the search at the keypad](lead-1236-sabre.md#why-the-guard-survived) for each hand. From the title on seed 19 the guard hid in the coats, repaired the Workshop dial, hid in the Riser cupboard and reset the motion sensor. The green signal appeared at 21016. Camera 3 showed no fault at 21141. At 21301 the guard stood free by the keypad. H11, the sentry box, was available. H12, the campaign tent, was not.

MEASURED: one right stick turn and three straight segments take the guard around the armour. The two delayed sprints travel the same 10.666667 m in 160 running steps, flashlight off. The difference is where the player waits. The guard spends one more movement step at the keypad and one less at the door in `pad` than in `door`. Both grips reach the latch at 21895 and cross the threshold at 21915. Movement runs at 60 steps per second. The [hearing rule](../../src/sim/night.js#L316) runs every 15 steps.

| MEASURED comparison | Earlier departure: `door` | Later departure: `pad` |
| --- | ---: | ---: |
| Wait at keypad, then at door, in steps | 336 + 4 | 337 + 3 |
| Sound path at 21795, range 20 m | 19.901264 m, heard | 20.157689 m, missed |
| First hunt after the keypad | 21795 | 21810 |
| Entry sound at 21990, range 2.5 m | 1.22 m, heard | 4.70 m, missed |
| At 21990 | Caught inside | Hidden |
| End of search | Guard already caught | 22635 |

MEASURED: the path lengths in the table are taken before the Listener moves. The [catch test](../../src/sim/night.js#L768) uses the updated position. The Listener must have heard this hiding place to catch the guard once inside. It reached the guard’s simulation position at 22035 on `pad`, but the last player sound was a footstep, not this door. Rule positions are not the interpolated positions used to draw the two eyes.

MEASURED: one more step of waiting at the door after the earlier start (`later`) moved the pull to 21916. The Listener still caught the guard at 21990, this time while getting in. Waiting all 340 steps at the keypad (`wait`) let the guard hide. Leaving immediately (`rush`) led to a catch at 21435. Looking down (`glance`) brought part of the head and ears back into both eyes without changing the footfalls, world path or catch. These are specific results on this night, not advice to time a real player’s movements to a single step.

## A second grip

MEASURED: the [grip check](../../tools/lib/picket-route.mjs#L71) measures hand movement along the pull axis separately from the door travel. Walking to the door made it possible to miss, release and try again without another Listener hunt. The same results held when the flashlight and free hand traded places.

| MEASURED recording | Hand input | Accepted at | First hidden view state |
| --- | --- | ---: | ---: |
| `walk` | 201 mm | 21735 | 21811 |
| `retry` | 199 mm, release, then 201 mm | 21816 | 21901 |
| `sneak` | 201 mm | 22055 | 22141 |
| `turn` | 199 mm only | Never | Outside |
| `open` | 201 mm, no squeeze | Never | Outside |

MEASURED: the first 199 mm pull at 21735 left the input count unchanged. The hand opened at 21736, returned at 21796 and squeezed at 21797. The retry moved the hand 201 mm at 21816. The latch travel stopped at 200 mm and the game accepted one entry. The depth check follows the actual interaction glove: the rig mirrors its left-hand model when the player uses the right grip.

## The blind spot

MEASURED: the [stereo check](../../tools/lib/picket-depth.mjs) follows the real view openings, interior handle and both eyes. It samples 22021, 22036, 22050, 22065, 22081 and 22111 in four poses per hand: normal gaze, looking out (`watch`), looking out and lowering the head, looking out and leaning forward. All eight runs matched in player path, actor positions, hearing, grip times, tablet and ending. Swapping hands changed the visible pixel count in four individual eyes, not the result at closest approach.

MEASURED: on `watch` at 22036 the left and right eyes showed only 588 and 679 ear pixels. At 22065 the displayed root positions were 1.208337 m apart on the floor. The stand-in still projected into both eyes, but no part remained visible at rest. This is a sightline failure, not just a dark texture.

| MEASURED at 22065, looking out with the left grip available | Left eye | Right eye |
| --- | ---: | ---: |
| Listener pixels before obstructions | 31,924 | 32,126 |
| Covered by the surrounding mask | 29,500 | 30,446 |
| Covered by the interior grip | 2,424 | 1,680 |
| Remaining at rest | 0 | 0 |
| Remaining on a separate 18 cm downward lean | 0 | 0 |
| Remaining on a separate 18 cm forward lean | 1,302 | 1,740 |

MEASURED: the visible pixels on the forward lean came through the main opening. None belonged to the head or ears at 22065. The earlier [right corner](../../src/xr/numbers.js#L353) was present during the check. [R638](../REQUESTS.md#L1269) concerned a different approach on seed 1. Keep both recordings for a later comparison. Do not solve this by moving the player’s head or steering the Listener away.

## Camera 3 goes dark

MEASURED: the Statue woke at 30600. From cover the tablet opened at 31825, reading “4:25 AM” and “Nothing broken right now.” The minute changed at 31921. J11 failed at 31935. At 31936 the strip read “4:26 AM    Camera 3 of 9: Armour hall” and “Broken: Cameras (Security office)”. The warning replaced the camera image with “No picture.” and “The camera server is down.” All nine camera numbers remained on the tablet with 3 selected. The replay checks the drawing commands, selected tile and state, not the readability of the text in a headset.

MEASURED: after the short pull in `turn`, raising the tablet made the guard visible at 31830. The chase started before the recorder failed. Lowering the tablet at 32006 did not stop the Statue, which caught the guard at 32085. The same turn without raising the tablet (`down`) left the guard free at 32090. Facing the wood (`short` versus `wood`) gave the same split. The twelve successful entries ended in cover at 32090 with two repairs and the camera outage outstanding, not at dawn.

## Repeat the check

Use Node 20.20.2 and the project dependencies. Run these one at a time under the time and free-space checks, with two unused working directories. The [picture recipe](../../tools/lib/picket-plates.mjs) rebuilds all four images from controller inputs. The last command checks the originals in `deliver`.

```sh
node tools/lib/picket-route.mjs both all
node tools/lib/picket-plates.mjs survey
node tools/lib/picket-plates.mjs sight
node tools/lib/picket-plates.mjs labels
node tools/lib/picket-plates.mjs eyes
node tools/lib/picket-plates.mjs write out/work/compare-picket
node tools/lib/picket-plates.mjs read out/work/compare-picket
mkdir out/work/compare-picket-delivered
cp -n out/work/compare-picket/record.json out/work/compare-picket-delivered/
node tools/lib/picket-plates.mjs delivered out/work/compare-picket-delivered
```

MEASURED: 15 inputs per hand, 30 starts at the title, 879,664 movement steps and 348,286 pose samples. The Listener caught four sprints, two entries in progress and two guards already inside. The Statue caught six stationary guards outside. Twelve takes ended hidden and four outside without a catch. Eighteen tablet checks showed the failure. These are selected cases, not survival odds. The 48 paired looks at H11 are separate from the twelve paired picture rows.

| MEASURED record | SHA-256 |
| --- | --- |
| 31 asset entries | `2a60b2a6eae4b25e68b30e092f60dde8550737fbadc9edb00d3d1bdd0d6e12c1` |
| Left hand, 15 | `2e37933ef0d60f852e197e42fc702a226360e979a256d61f9b1b9377e476ba0c` |
| Right hand, 15 | `9aac00b4aa490cdf75ad66aa34e1a74523cd211bd1abdf9425d2c0499de5e451` |
| Both hands, 30 | `03371b521af7601c90e50938710301cc6de111e0cc94646a28b4687c6dc06798` |
| Selected outcomes | `d53de3d62a32bb674c81a935ad51e0bc220f14a6a0c221b1f4fe37c3cf442ee2` |
| Eight sightline replays | `fbc0fb2d839001191ac2400429b2b840097a3df7cfb305cbed6339e793c9e730` |
| Visibility checks | `a81c769b99281323188167099843a63db5210d5fc55a169de079c1be2f603f57` |
| 24 eye views, geometry counts | `3e05daa6d05a1dddbcbaa5c67f6b6d4eadc0f393aa2d49ed1fc2ef6a164b1642` |
| Twelve paired inputs | `99fd328d2c600afa0a4070d5866a9a3900db7f6a9c4ac346e957ea7dd19b4679` |
| Sessions and assets | `06af6a49766e545bcf136b66a26cfd53f6e27034f0a8bbf62959212db51f2e98` |
| Picture record | `02ba9b1afb14a8e86a17dd33318fc4212aba546991bbac6ef6f933af95909ae7` |
| Combined checks | `f54444cba83a9ea67a8affedd3cb66dd35b727d282284025a92a6441afc83c41` |

MEASURED: game revision `5212caaafd7d9f9ffb2fda697c576a204404ab96`, tree `3935a436e984b335961fce5fde3a03bbc0001aee`. The four modules add a playable route check, not a new game build. UNKNOWN: night readability, comfort and speed on Quest, current hosted revision and signed-out access.

## The next run

MEASURED: the final picture comparison began at 2,104,764 KiB free, below the browser and XR reserves. Keep the [installed instruction](lead-1193-sill.md#what-the-player-gets), [three endings](lead-1192-ledge.md#the-three-routes) and [cloud-only instructions](../addenda/03-cloud-only.md).

R773: check approvals, space, old records and branch first. Above 2,125,824 KiB free plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips, with and without the Listener at first ear, head, foreleg, last light and black. Otherwise continue the seed 19 watch recording from the title through the keypad and sentry box to the real recorder failure at 31935. From 32090, test the H11 exit with both grips. Compare an immediate sprint with a quieter or delayed return to the Security office. Use smooth sticks and voluntary looks. Test a short press and a full Restart at J11. Check the green signal and Camera 3 or record exactly where the chase interrupts the return. Retain the earlier cupboard and keypad near passes and the H11 blind spot for a separate sightline check. Do not change hearing, patrols, reach, lighting, player control or the clock.
