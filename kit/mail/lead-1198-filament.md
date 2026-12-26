# The Lamplighter at the Staff locker

Horror VR Game · R733 · Dec 26, 9:08:59 AM MT · Rough creature catch and hiding test

MEASURED: At step 82 of the catch, the amber bulb projected inside both eyes but did not appear in either saved image. The Lamplighter’s head and stalk hid the bulb in the left eye. In the right eye, the locker blocked the sliver they left clear. The face was visible in both eyes before the cut to black. The light on the door was a warning, not a view of the bulb.

For the trailer, use the [patrol from inside the locker](lead-1185-catchplate.md#the-patrol) to introduce the bulb. Use the failed entry for the head swinging into view and the open mouth. They are different outcomes of [the same approach](../../FLOWS.md#what-to-watch-after-a-short-staff-locker-pull), not consecutive moments from one night. No forced turn, brighter room or new pose.

## Pictures

Read each row left eye, then right eye. Only the first sheet and the top row of the second sheet are saved game images. The colour diagrams are depth tests of the stand-in, not what the player sees.

- [1573: The missed pull and the lunge](../../deliver/Horror%20VR%20Game%20-%201573%20-%20The%20Lamplighter%20catch%20outside%20the%20Staff%20locker%20in%20saved%20emulated%20VR%20-%201280x2100.jpg). Steps 6, 22 and 82. Each eye is shown at its original 640 by 640 pixels. The door is very dark and the face is still angular.
- [1574: What covers the bulb](../../deliver/Horror%20VR%20Game%20-%201574%20-%20What%20hides%20the%20bulb%20at%20step%2082%20in%20the%20Staff%20locker%20depth%20test%20-%201280x2100.jpg). The top row enlarges the lower edge of step 82 four times. The middle row colours the nearest surface within the outline of the projected bulb: blue head, pink stalk and grey locker. The bottom row skips two steel surfaces in the depth test. Only the right eye gains a gold sliver.
- [1575: One eye at a time](../../deliver/Horror%20VR%20Game%20-%201575%20-%20A%20sliver%20of%20the%20bulb%20clears%20one%20eye%20at%20a%20time%20in%20the%20stereo%20depth%20test%20-%201280x2100.jpg). At twice the original size, gold marks unobstructed sample points at steps 44, 50 and 82. The first two steps have no saved colour image. The last row uses the intact locker.

## Outside the door

MEASURED: On seed 7 the [199 mm pull](lead-1185-catchplate.md#the-door) left the guard outside. The player released the grip and kept facing the locker, with the tablet down and the flashlight off. At 368.25 s the prompt still offered to hide. The Lamplighter began chasing at 400.25 s and caught the guard at 401.25 s. A short pull alone did not trigger this catch.

The night clock stopped at contact. Steps here are on the catch clock, at 60 steps per second. Each saved moving image was compared with two redraws of the same pose, one without the entire creature and one without just the bulb. Both retained its light. Counts are the number of pixels whose red, green or blue value changed, left eye / right eye.

| Catch step | Bulb centre relative to both eyes | Whole creature omitted | Bulb alone omitted |
| ---: | --- | ---: | ---: |
| 0 | Behind | 0 / 0 | 0 / 0 |
| 1 | Behind | 0 / 0 | 0 / 0 |
| 6 | Below | 0 / 0 | 0 / 0 |
| 22 | Below | 242,811 / 239,070 | 0 / 0 |
| 82 | Inside | 259,703 / 262,766 | 0 / 0 |
| 85 | Above, already black | 0 / 0 | 0 / 0 |

The model first placed part of the head in front of the scenery on step 8 in the left eye and 9 in the right. Those steps fall between saved images. At step 22 the head was large in both eyes but no sampled point on the bulb projected into either eye. At 82 the issue was depth, not framing. The saved pair at 85 was black.

## What hides the bulb

MEASURED: The [geometry check](../../tools/lib/filament-depth.mjs) cast one ray through each pixel centre within the projected bulb. It compared the nearest hit in world space with an independent projection of the triangles. The two tests agreed on the first surface at every such centre across 85 poses from contact through step 84.

| First surface at step 82 | Left eye | Right eye |
| --- | ---: | ---: |
| Stalk | 9,236 | 2,122 |
| Head | 8,037 | 14,157 |
| Locker door plate | 0 | 818 |
| Bulb | 0 | 0 |
| Total projected centres | 17,273 | 17,097 |

Every sampled ray to the bulb crossed both the outer steel plate at z = 0.90 m and the front of the cabinet at z = 0.88 m. The bulb extended from z = 0.510943 m to 0.833786 m in this pose. For most rays the head or stalk was closer to the player than either steel surface. The remaining 818 right-eye rays met the plate first, then the cabinet, then the bulb.

Removing the plate alone exposed nothing. Skipping both steel surfaces exposed 0 / 818 centres. Skipping the rest of the creature while keeping the steel exposed 0 / 0. These tests changed only which intersections were counted. They did not remove a wall from the game.

Across all 85 poses, a sliver cleared the left eye at step 42 and steps 47–52, and the right eye at steps 44–45. No step gave both eyes a clear sample at once. At 44 the counts were 0 / 106, and at 50 they were 556 / 0. A centre sample is not a rendered pixel or proof that a person would notice a glint.

## Inside the locker

MEASURED: A separate 202 mm pull put the guard in cover. The [saved patrol check](../../tools/lib/catchplate-eyes.mjs) reran on all 34 stereo pairs from both visits. At 528.25 s the guard was hidden in H6 with the tablet down, the Lamplighter still on patrol. Hiding only the bulb changed 603 / 598 pixels in the moving images. Each changed by more than nine levels in the sum of the three colour channels, in absolute value. That is the clearest evidence here for a two-eye view of the bulb.

This is not the [interrupted entry under the van](lead-1182-davit.md#what-hid-the-bulb). The Staff locker problem is not solved by moving one plate. Keep the player's choice of where to look and check both views again when replacing the stand-in with the approved creature.

## Evidence and limits

MEASURED: The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) ran with simulated sticks, controllers and head poses in the [replay](../../tools/lib/filament-replay.mjs). The 618 packets through contact reproduced 24,076 movement steps and 1,606 rules callbacks. The saved R720 browser images came from revision 856034ec4579f9cd9f31c101ff161e378db49e87 on SwiftShader. The new run used those view and projection matrices, not a new browser or a physical headset.

Two replay details matter. The saved browser clock started 59 ticks before the first input, separate from the 60 title ticks. The replay compares elapsed time. At the cut to black ordinary motion resumes, but two neck rotations retain their last catch values. The saved cadence last drew step 82 and the continuous replay reached 84. All five shared pre-black poses matched. At 85 the test checks the saved pose on its original cadence, the root and eyes on both schedules, the blackout state and the original black image. It does not require the two invisible neck poses to match.

The projected silhouette and changed colour pixels did not match exactly. At step 22, 599 / 580 pixels changed outside the centre mask while 1 / 0 centres had no colour change. At 82 the counts were 595 / 605 and 1 / 17. Every difference touched the other mask within one pixel, including diagonally. Neither mask was expanded. UNKNOWN: colour between recorded steps, how quickly a human recognises the bulb, physical headset comfort, and the final creature's silhouette.

## Repeat the check

Use Node 20.20.2, the project dependencies, the installed game data, the [two saved locker visits](lead-1185-catchplate.md#repeat-the-check) and their [original compression inputs](lead-1179-amber.md#repeat-the-check). Run separately from the project root under the job and disk monitors.

```sh
export AMBER=out/work/amber561
node tools/lib/catchplate-eyes.mjs out/work/catchplate567
node tools/lib/filament-replay.mjs out/work/catchplate567
node tools/lib/filament-depth.mjs out/work/catchplate567
node tools/lib/filament-stills.mjs labels
node tools/lib/filament-stills.mjs delivered out/work/catchplate567 out/work/plates490
```

The last command rebuilds all three JPGs in memory and checks them byte for byte against the files in this commit. It uses the saved picture index. To create the index and sheets in a separate directory, use the [picture tool](../../tools/lib/filament-stills.mjs) with `write` instead of `delivered` and a new direct child of `out/work` instead of `plates490`. Then repeat there with `read`. No change to the source recording is required.

MEASURED SHA-256:

| Check | Digest |
| --- | --- |
| Saved short visit | `315e5a3de50b499e51f8f9d527f7becbff099e2df09f5635c650da52dff4cd60` |
| Both visits, 34 stereo pairs | `e295aef98e36713a51a7eaa2ed331719ce77a164ed3a2e454d0b51cc181b51d0` |
| Six saved pairs from contact to black | `e463b4c505939f42581e04633972b20594df2fc72792181aaf8f8017be183590` |
| Replay on both schedules | `14643d3692cfcd9eb2cf99af5f9093ff44fe1000d3cafa7d298c2542812cdb69` |
| Depth, first surfaces and layer tests | `11e340c43147dc4597e5aafa128a36b94b98f1872f36c9e37a3f28af7e6561f2` |
| Picture inputs | `888ae606beb40895e3203e49df178227aa1dabad4cc7c62d618348aafe4e6ea3` |
| Three pictures and nine rows | `e0f6dd13a5dba2ed0fa4fb8de31dad7ac6c6a871e5973538ba5c2ab5803ae6db` |

## The next run

MEASURED: The last picture rebuild began with 2,108,396 KiB free, below the 2,125,824 KiB threshold for XR even before output space. The [two fixed grips](lead-1196-crosshand.md#what-changed-hands) and [wider lid](lead-1195-stow.md#three-lid-paths) still need a matched browser check. The installed lid is unchanged.

R734: check free space before recording. If the XR threshold and output allowance are met, compare the installed lid and the separate wider slide with both fixed grips in the same browser. Keep the free view, lower words, three endings, VR exit and Night 2. Check both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Do not install from geometry alone. If space is still short, keep recording open. After the 199 mm pull on the Staff locker, test whether a fresh grip and full pull can still save the guard. Compare waiting, an open hand, another short pull and a real retry on the same approach. Check the rule that decides cover and the subsequent patrol or catch. No forced turn, teleport or extra light.
