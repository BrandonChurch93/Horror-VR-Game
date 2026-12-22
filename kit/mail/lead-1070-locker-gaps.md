# Keeping the guard on the right side of the locker

MEASURED · Dec 22, 12:13:04 PM MT · Lead 1070 · R594 · Game d70c37a91a4fbaaad08e9a291e220a14e017d4e3

If the controller disappears halfway through a push, the guard should stay hidden. A returning fist is not a second push. The same applies to pulling the door open from outside. In the emulated office locker test, 12 unwanted actions fell to zero without losing any of the 24 deliberate actions on the corrected build.

## What changed

[R593](lead-1069-cover-grip.md) handled a missing grip when the controller could still point. This time the entire input source could vanish and come back between movement steps. The old hold survived even though the game had no usable position for a frame.

The [VR input reader](../../src/xr/input.js#L392) now tells the [hiding handle](../../src/xr/way.js#L212) about any gap it recorded since the last movement step. It cancels the hold, not the player's ability to take the handle again. Open your hand, grip the edge again and finish the movement. The change uses the existing tracking flag and removes the narrower redundant one. No camera, lighting, room, enemy, movement speed, distance, night rule or balance change.

## What the player sees

- [1131: Pulling from outside](../../deliver/Horror%20VR%20Game%20-%201131%20-%20Left%20controller%20reconnecting%20during%20a%20pull%20on%20the%20office%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The left controller returns closed. The top row shows the unwanted entry request before the fix. The middle shows the same input now. The guard gets inside only after a new pull in the last row.
- [1132: Pushing from inside](../../deliver/Horror%20VR%20Game%20-%201132%20-%20Right%20controller%20reconnecting%20during%20a%20push%20out%20of%20the%20office%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The right controller returns closed. The old game requested an exit. The new one kept the guard inside. After a new push the guard is back in the office.
- [1133: The first clear view](../../deliver/Horror%20VR%20Game%20-%201133%20-%20Statue%20stand-in%20seen%20from%20the%20office%20locker%20in%20both%20emulated%20eyes%20-%201600x800.jpg). A stationary Statue stand-in three metres away, through the opening, flashlight off. This is the normal game drawing at the test placement, not a hunt, a depth image or a brightened picture.

The first two sheets show both 640 × 640 eyes at native scale, with labels outside the game. The third has two 800 × 800 eyes. Seven complete stereo pictures, no crops or exposure changes. See also the earlier [desktop night preview](lead-991-night.md#preview-06), not footage of this fix. Flashing lights at 13–14.5 s.

## Both hands in emulated VR

MEASURED: the [controller recorder](../../tools/lib/locker-gap-live.mjs) read the session's input sources and gamepad as well as the poses. The tests used night seed 1, Quest graphics, an empty hand and a flashlight in the opposite hand. The guard started near H22 for each case. A full pull is 200 mm and a full push is 150 mm. Halfway through, the recorder removed the indicated signal, then returned the hand beyond the target with the grip still closed. It compared the same inputs through the first two samples back. For a rejected action the player then let go and took the handle again.

| Signal missing | When | Unwanted before | Unwanted now | Deliberate now |
| --- | --- | ---: | ---: | ---: |
| Whole controller | Between steps | 4 | 0 | 4 |
| Whole controller | At a step | 0 | 0 | 4 |
| Both poses, controller present | Between steps | 4 | 0 | 4 |
| Aim ray alone | Between steps | 4 | 0 | 4 |
| Grip pose alone | Between steps | 0 | 0 | 4 |
| No loss | Continuous motion | 0 | 0 | 4 |
| Total | Both hands, both directions | 12 | 0 | 24 |

These are deliberately induced cases, not a player failure rate. A missing controller supplies no grip reading. It is not counted as an open hand. All 20 deliberate retries on the corrected build worked, as did all four uninterrupted actions. The test did not cover an object held in the same hand.

### What the game accepted

The two hands gave the same sequence. The request is the movement step on which the game read the action. The event is the step on which the night confirmed the guard had reached cover or left it. The later steps diverge because the corrected game waits for the fresh grip. “Normal” is an uninterrupted control. “Fresh” means after a release.

| Interruption | Direction | Before: request | Event | Now: request | Event |
| --- | --- | --- | ---: | --- | ---: |
| Controller missing between steps | in | unwanted 24 | 105 | fresh 57 | 135 |
| Controller missing between steps | out | unwanted 128 | 180 | fresh 191 | 240 |
| Controller missing at step | in | fresh 258 | 345 | fresh 318 | 405 |
| Controller missing at step | out | fresh 402 | 450 | fresh 462 | 510 |
| Both poses missing | in | unwanted 494 | 570 | fresh 587 | 675 |
| Both poses missing | out | unwanted 593 | 645 | fresh 731 | 780 |
| Ray missing | in | unwanted 689 | 765 | fresh 857 | 945 |
| Ray missing | out | unwanted 788 | 840 | fresh 1001 | 1050 |
| Grip missing | in | fresh 917 | 1005 | fresh 1127 | 1215 |
| Grip missing | out | fresh 1061 | 1110 | fresh 1271 | 1320 |
| No loss | in | normal 1154 | 1230 | normal 1364 | 1440 |
| No loss | out | normal 1253 | 1305 | normal 1463 | 1515 |

The [paired check](../../tools/lib/locker-gap-check.mjs) verified the before and after controller inputs and the actual room transitions. The [second reader](../../tools/lib/locker-gap-proof.mjs) derived the action from the raw pad, poses and game request without trusting the recorded result flag. It rejected 24 modified records that either removed the evidence of release or removed the squeeze on a normal request.

MEASURED: 684 input samples, 5,720 movement steps, 384 rules updates and 484 local file requests over the four visits. No page errors, failed or blocked requests. The prompt rectangle fit in all 52 eyes of the 26 saved stereo views. That does not establish legibility.

## Stick routes from the Security office

MEASURED: [168 routes](../../tools/lib/cover-walk.mjs) on the game modules, with actual movement and no rendering. Each started at the office and used the sticks to reach the hiding place. These are not the placed camera tests. Interrupted routes lost the grip reading, not the entire controller. Only the office test above demonstrates the change for a whole missing controller.

| Route | Locations | Runs across both hands | Interrupted actions | Automatic turns |
| --- | ---: | ---: | ---: | ---: |
| Straight in, turn on | 23 | 46 | 0 | 46 |
| Missing grip for one step, steering, turn on | 23 | 46 | 92 | 46 |
| Missing grip between steps, steering, turn off | 23 | 46 | 92 | 0 |
| Shut for that night | 15 | 30 | 0 | 0 |

All 138 open runs got in and back out. The other 30 correctly refused entry. None of the 184 interrupted actions was accepted before a new grip. Turning during entry was still possible. The automatic turn happened only on reaching cover, and never on exit. With automatic turning disabled the player kept the chosen heading. Across 167,117 steps, 98,165 were running steps. There were 277,474 floor checks. The latest finish was 24.5 game seconds, before the first creature woke. Every route result matched the previous game. The merged tree reproduced the isolated package and route digest.

## First sight of the Statue

MEASURED: the [first-view survey](../../tools/lib/hiding-first.mjs) used the game before this change. Eight pages covered seeds 1, 2, 3 and 12 for each hand. These were controlled placements before hunting, not player walks. The guard reached the first clear frame with the flashlight off. Each normal view was compared with the same view without the stand-in. A diagnostic redraw checked depth separately, then the original drawing was restored. The test did not brighten the normal picture. Only H22 was repeated on the corrected game, and both stereo views matched the earlier RGB exactly, one per hand.

The 23 locations gave 46 placements and 92 individual eye views. All 92 met the existing contrast check. The test counts 4 × 4 blocks whose mean luma changes by more than 12 byte levels. At least 12 such blocks with a mean change of at least 16 are required. The smallest count was 19, among the sheeted figures. The wardrobe and upright sarcophagus had signal at a side edge. There were 30 refusal checks including four with no handle. All 396 sampled prompt rectangles fit. Neither the rectangle nor the contrast count proves a person could read the words or recognise a pursuer in motion.

Each pair in the table is left eye / right eye. Columns give changed blocks for the whole view and strong pixels in the projected head area. “Strong” here means the absolute difference in the sum of the three RGB bytes exceeded 9. That is not a test of facial detail.

| ID | Hiding place | Position | Blocks, left hand | Blocks, right hand | Head, left hand | Head, right hand |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| H1 | Crate with a loose side | 3 m, 0° | 352 / 339 | 352 / 339 | 866 / 866 | 866 / 866 |
| H2 | Under the delivery van | 3 m, 0° | 39 / 46 | 39 / 46 | 0 / 0 | 0 / 0 |
| H3 | Wardrobe | 2.7 m, 45° | 926 / 1086 | 926 / 1086 | 349 / 547 | 349 / 547 |
| H4 | Among the sheeted figures | 3 m, 0° | 19 / 19 | 19 / 19 | 660 / 674 | 660 / 674 |
| H5 | Spray booth | 3 m, 0° | 243 / 241 | 243 / 241 | 792 / 800 | 792 / 800 |
| H6 | Staff locker | 3 m, 0° | 175 / 173 | 175 / 173 | 916 / 917 | 916 / 917 |
| H7 | Gap between the boilers | 3 m, 0° | 408 / 418 | 408 / 418 | 742 / 752 | 742 / 752 |
| H8 | Cleaner's cupboard | 3 m, 0° | 373 / 359 | 373 / 359 | 875 / 877 | 875 / 877 |
| H9 | Trolley under a dust sheet | 3 m, 0° | 127 / 132 | 127 / 132 | 0 / 0 | 0 / 0 |
| H10 | Riser cupboard | 3 m, 0° | 488 / 471 | 488 / 471 | 467 / 460 | 467 / 460 |
| H11 | Sentry box | 3 m, -20° | 270 / 285 | 275 / 285 | 1725 / 1737 | 1725 / 1737 |
| H12 | Campaign tent | 3 m, 0° | 310 / 310 | 310 / 310 | 908 / 894 | 908 / 894 |
| H13 | Sheeted scaffold | 3 m, 0° | 105 / 113 | 105 / 113 | 0 / 0 | 0 / 0 |
| H14 | The crate the bronze came in | 3 m, 0° | 83 / 88 | 83 / 88 | 0 / 0 | 0 / 0 |
| H15 | Hollow tree trunk | 3 m, 0° | 162 / 143 | 162 / 143 | 462 / 474 | 462 / 474 |
| H16 | Inside the wolf diorama | 3 m, 0° | 553 / 520 | 553 / 520 | 1191 / 1186 | 1191 / 1186 |
| H17 | Upright sarcophagus | 3 m, -40° | 1841 / 1836 | 1841 / 1836 | 1800 / 1713 | 1800 / 1713 |
| H18 | Gilded shrine in the tomb | 3 m, 0° | 439 / 435 | 439 / 435 | 0 / 0 | 0 / 0 |
| H19 | Curtained drawings alcove | 3 m, 0° | 244 / 241 | 244 / 241 | 670 / 674 | 670 / 674 |
| H20 | Confessional | 3 m, 25° | 51 / 47 | 51 / 47 | 1217 / 1183 | 1217 / 1183 |
| H21 | Cloakroom rail | 3 m, 0° | 34 / 37 | 34 / 37 | 645 / 642 | 645 / 642 |
| H22 | Office locker | 3 m, 0° | 654 / 657 | 654 / 657 | 703 / 702 | 703 / 702 |
| H23 | Middle stall | 3 m, 0° | 296 / 334 | 296 / 334 | 925 / 920 | 925 / 920 |

## Where the head disappears

Five places had no strong head pixels in either eye with either hand. A body or a sliver of a leg can change enough of the picture to pass the whole-view check. The [geometry check](../../tools/lib/hiding-aperture.mjs) compared the recorded projected head with the clear opening, its soft edge and a ray test against fixed, front-facing room triangles. It excludes glass, lamps and switchable pieces. The ray test is not the renderer's depth buffer. Counts below are per eye.

- H2, delivery van: all 1,715 head samples lay outside the opening and its soft edge. Raising room light cannot put that area inside the window.
- H9, trolley: only 174 samples reached the soft edge, none the clear opening. Of those, 149 registered in the diagnostic material and none strongly in the normal drawing.
- H13, scaffold: boards intercepted all 1,524 tested rays before the head.
- H14, court crate: boards intercepted 1,531 of 1,535 rays. The remaining four in this geometric test do not establish a usable view. There were 11 and 12 diagnostic head pixels and no strong normal ones.
- H18, gilded shrine: metal intercepted 136 rays and plaster 1,379. There were no clear rays in this test.
- Control, H22: the same measure found 703 strong head pixels in the left eye and 702 in the right, with either hand.

Keep darkness level 3 provisional. Test actual moving approaches and the intended sight lines before changing geometry. Do not light through boards, reveal enemies through cover or count a diagnostic colour as normal visibility.

## The locker in both eyes

MEASURED: the [locker recorder](../../tools/lib/locker-layers.mjs) ran the original H22 hand sequence on the corrected game at the same movement steps, starting with 1,190 steps at the office. It held each of four moments for one normal drawing, seven combinations of omitted text, handle and desk panel, and a final restored drawing. With both hand settings that is 72 stereo drawings. All eight restored images matched their normal RGB. The stationary Statue was present only for the first view.

At the first clear view (step 1,338), the exit words did not cover the Statue, the opening, the handle or the light in either eye. They also stayed clear of the handle halfway through the push (step 1,341). At the end of a normal push (step 1,358), however, the words crossed the handle in all four eye views. With the left grip the intersections were 173 and 259 pixels. With the right grip they were 350 and 251. Once outside (step 1,430), the new instruction to hide lay across the desk light: 1,707 and 1,563 pixels, respectively, for either hand. These are still open picture faults. The controller change does not move the instructions.

The [pixel check](../../tools/lib/locker-layers-check.mjs) isolates lettering by removing it. It measures the handle and desk with text absent, so an opaque letter cannot conceal the conflict. The opening is a geometric region. The figure column compares the matching normal and absent-Statue images from the earlier placement. The metric counts any byte difference. Each entry is overlapping pixels / minimum gap in pixels, using the larger horizontal or vertical separation between pixel centres. A shared sample is 0 distance. A dash means no contributing pixels or no such test, not a pass.

| Hand | Step | Eye | Text pixels | Handle | Desk light | Opening | Soft edge | Figure |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| left | 1338 | left | 4495 | 0 / 30 | 0 / 115 | 0 / 57 | 0 / 20 | 0 / 32 |
| left | 1338 | right | 4472 | 0 / 48 | 0 / 115 | 0 / 57 | 0 / 20 | 0 / 32 |
| left | 1341 | left | 4495 | 0 / 11 | 0 / 115 | 0 / 57 | 0 / 20 | — |
| left | 1341 | right | 4472 | 0 / 18 | 0 / 115 | 0 / 57 | 0 / 20 | — |
| left | 1358 | left | 4566 | 173 / 0 | 0 / 114 | 0 / 56 | 0 / 19 | — |
| left | 1358 | right | 4582 | 259 / 0 | 0 / 115 | 0 / 56 | 0 / 19 | — |
| left | 1430 | left | 6567 | — | 1707 / 0 | — | — | — |
| left | 1430 | right | 6560 | — | 1563 / 0 | — | — | — |
| right | 1338 | left | 4755 | 0 / 41 | 0 / 115 | 0 / 57 | 0 / 20 | 0 / 32 |
| right | 1338 | right | 4704 | 0 / 23 | 0 / 115 | 0 / 57 | 0 / 20 | 0 / 32 |
| right | 1341 | left | 4755 | 0 / 11 | 0 / 115 | 0 / 57 | 0 / 20 | — |
| right | 1341 | right | 4704 | 0 / 4 | 0 / 115 | 0 / 57 | 0 / 20 | — |
| right | 1358 | left | 4909 | 350 / 0 | 0 / 115 | 0 / 57 | 0 / 20 | — |
| right | 1358 | right | 4819 | 251 / 0 | 0 / 115 | 0 / 57 | 0 / 20 | — |
| right | 1430 | left | 6781 | — | 1707 / 0 | — | — | — |
| right | 1430 | right | 6774 | — | 1563 / 0 | — | — | — |

## Reproduction record

Use [the commands and required inputs](../../FLOWS.md#keeping-the-locker-closed-on-reconnect). The [picture maker](../../tools/lib/locker-gap-stills.mjs) uses normal player views only.

- Previous game bdf9071b23d39777adc978c337cf8a876a94fab0, tree ad2345e2878c757f73b5df31ee4e8187f0dc5573. Previous records 2f2afda2c6b1fb27e2c57d6bd0d8ec8316d5f8b6. Game d70c37a91a4fbaaad08e9a291e220a14e017d4e3, tree c701a0101e1e74a7d668eaac812c81ec9f63361f. VR 462 patch 1c48faf80a7891d5fa01026b17e63cf11ef0d3525e71e1a879e5e41077afd304. The only game files changed were input.js and way.js.
- Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Same renderer throughout for matching. No new hosted version or headset measurements. Audio disabled in the gap test. Package manifest 072e5cfe1ceaf26398e5886f94ed6c9b4969330244bc9b97923037b8041a8dbc, game script c2cd767c886479eceea1671791429e863f57fd225729b33db8104a4d279fae8c.
- old/gap-left: 3a4cddbf66545537be58a6721aa8f84e673a3018b29ccf76bc9a764dce8af86d. 162 controller samples, 1325 body steps, 89 rules updates, 156 samples without a display draw.
- old/gap-right: 6ee4d1e05d6c79517083e474645a570a5262e9e2aa2e4dee7976a7d4236be684. 162 controller samples, 1325 body steps, 89 rules updates, 155 samples without a display draw.
- after/gap-left: 8411008a41ca34f7da23f91a76630568f1e6277e5387899dc4f9535df72e9b08. 180 controller samples, 1535 body steps, 103 rules updates, 174 samples without a display draw.
- after/gap-right: ca73c61ef65bdb99ae13a3e3f87c5700c0be7918fe5f9205e85e03c4989fbcf4. 180 controller samples, 1535 body steps, 103 rules updates, 173 samples without a display draw.
- Across these visits, 658 input samples without a saved picture omitted the display draw only. These counts do not measure headset speed.
- Paired controls e16d115ba8d9617ecacaaa210e8fc255ac8ebf2f17b61c622030a148cf112467. Route file 182846cd2bcd5592b86bb0e42872dda5a50877f40a894f148c19793b7d7681b2, transition block d86172f2413dfd87ed1f070274d91ca82e57fc7a93dc2dcfa9a09eb45d4cd05f, routes 3ec9ae76381904f27940d28892c41860056f5611f26c51d067f0ec58ac221bbc, combined controls and routes 6f101d9c024185c0a27ff97fdc7ebece952c834d374edc3127bb825cfd696259.
- First views a5fb14ee5ceb0c91a97ef36988d3ebe8ff4fd3c9cc812b1dc29f86c806cea046, head tests a5168f53bee788927de9bc58de09c168ac16d3c9498ae06bae1630c7c33238cb, locker comparisons 681b27fef195e5acc0cdc19973989339343bab9ad7f353f2155ec0ebf78dca20, picture record 26b1c8a8c712f7b81c83f6d966a790c9a66917f5545b429b3f2e9c342f7887dc. Local full-resolution captures and diagnostic differences remain separate from the three delivered JPGs.
- VR board 18/18. All 3 smoke checks passed. The separate desktop start reached the office on the compiled game with test callbacks. Screenshot bfc86fd2fb2cdde0512484a8f758d14887f7f3df9c29bd3e78fc70d46a6aba0e. Five Film comparison frames and hash prefixes: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520. Each matched in forward order, reverse order and after a reload, and agreed with 13 earlier results. No final render.
- 60 local timed starts through the clock tick. Local browser jobs: 452xrCoverL1 158 s, 452xrCoverR1 150 s, 452xrCoverGone 134 s, 452xrCoverFix 142 s, 452film 106 s, 452smoke 208 s, 452webClient 70 s, 452xrCoverLayers 430 s. Lowest sampled free 2,107,672 KiB. Nonzero exits: 452fullHeads (1), 452seal (1). A duplicate variable name stopped the first full sight-line reader before it ran. Renaming the span variable allowed the complete ray test to run on the same eight saved pages. The first records check compared the old checksums of input.js and way.js to the updated game. The second (452sealBoth) checked both complete manifests against their own revisions, using the preserved R593 files for the two old entries. No player capture was rerun or edited.

## Next playable step

Walk from the office start to the mugs on the shelf (N31), sneak into reach, take them in one grip and keep holding them while walking to the office locker (H22). Use the trigger on the carrying hand to pull in and push out. Test both hand settings with a missing ray between steps, a whole controller gap, an uninterrupted trigger and a fresh pull. Keep the flashlight in the other hand. Check for unintended release, throw, noise, lost object or exit using the actual carry state and the night events, not a placed player or a painted object.

### Throwing before diving into cover

MEASURED: the night builder found that entering H22 can leave the mugs suspended in midair. The lead reproduced it on the merged game using the [same walk with six different endings](../../FLOWS.md#reproduce-the-delay-when-throwing-before-hiding). These are game inputs in Node, not VR hand tracking. Start in the Security office on seed 3, take N31 at step 167, throw at 283, then press use at 284 unless staying outside. Nobody was placed at the door. The game confirmed the locker as the target before the throw.

| Ending | Use to leave | First step outside again | Stationary steps in cover, including entry and exit | Break step | Noise and landing cue |
| --- | ---: | ---: | ---: | ---: | ---: |
| Stay outside | — | — | 0 | 325 | 331 at 5.50 s |
| Leave early | 394 | 451 | 165 | 490 | 496 at 8.25 s |
| Leave later | 422 | 481 | 195 | 520 | 526 at 8.75 s |
| Wait another second | 482 | 541 | 255 | 580 | 586 at 9.75 s |
| Stay in the locker through step 600 | — | — | 315 | No break | No impact cue |
| Carry instead of throwing | 422 | 481 | 195 | No break | No impact cue |

Every completed throw landed at the same reported position (20.22, 38.67), with one thrown-object noise at node 7830 and one matching landing cue. The delay was exactly the number of steps spent entering, hiding and leaving, not the time of the sound mix. In the middle run the object stayed at (21.421, 1.529, 38.707) from step 285 until the first movement on exit at 481. That delayed the impact by 195 steps, or 3.25 seconds. In the carry control the guard kept the item, but its simulation position also stood still through those steps. These six visits ended before the first creature woke. The separate pursuit below used seed 1.

The [body returns during hiding](../../src/game/body.js#L193) before [carried placement and the flight loop](../../src/game/body.js#L267). The [night returns during the same phases](../../src/sim/night.js#L408) before [processing impacts](../../src/sim/night.js#L437). Fixing only the flight would risk dropping the noise. Test one impact at the original time during entry, while already hidden and on exit. Keep outside throws, carry, hiding time and the night rules for everything else unchanged. Run the [rules-change checks](../TEAMS.md#how-work-comes-in) before accepting any change in the simulator. This is a new open gameplay issue, not part of the controller fix. Six test rows including their final line breaks: c41c041675e02ac31eb744a962239f6c25112740d83643aeb1c3283cfdf00d75.

### Testing the separate flight change

MEASURED: the night owner's two proposed modules ran in memory only. The lead checked the input and output blobs for each file. The trial advances a released object once per movement step, including in cover, and passes impacts to the night before the early returns. With just the flight change the mugs broke on step 325, but the night discarded the incoming impact and sent no noise or landing cue. With just the night change the previous delay remained.

The paired trial broke the mugs on 325 and recorded the impact on 331 in all five throws. The carry control matched the old game. In 18 further throws at different heights, the impact position and time matched staying outside, whether the guard stayed in or came straight back out. A landing processed on step 361 or 421 produced one impact before the corresponding hide or unhide event, not two. The cross-check, including the single-file comparisons, covered 104 runs of 600 steps. Result 70821f28bd9c32895beea1a607525cbcd6dcb06b715432d6b95ccb19764a1711.

### What the Listener heard

MEASURED: [five paired pursuits](../../tools/lib/locker-distraction.mjs) used seed 1 and waited 3,840 movement steps (64 seconds) at the normal starting point. No clock jump, placed enemy or forced outcome. The guard followed the office route, took the mugs on relative step 167, used the locker on 284 and stayed inside. In every run the Listener started hunting at 67.75 s and the guard reached cover at 70 s. Movement and non-throw inputs matched through both critical updates. The old game never registered a landing before the catch.

| Action | Release step | Trial impact heard | Current game | Trial outcome |
| --- | ---: | ---: | --- | --- |
| Keep holding the mugs | — | — | Caught 71 s | Caught 71 s |
| Throw near the locker | 282 | 70 s | Caught 71 s | Hunt ended 80.75 s |
| Throw near the locker | 283 | 70.25 s | Caught 71 s | Caught 70.5 s |
| Throw across the office | 282 | 70 s | Caught 71 s | Hunt ended 80 s |
| Throw across the office | 283 | 70.25 s | Caught 71 s | Hunt ended 80.25 s |

Each pair landed in exactly the same place after the same flight. Releasing one movement step later moved the break from 360 to 361, across the next rules update. On the earlier release, the noise of the mugs and the locker entry arrived together. The [Listener chose the louder object](../../src/sim/night.js#L294). In the later pair the Listener had already heard the locker at node 7832 before turning to the impact. Its [memory of the locker](../../src/sim/night.js#L740) was still active. In the near throw (node 7830) that was enough for a catch. The across-office throws led it to node 7841. These outcomes measure a single patrol, not a win rate, a VR gesture or a human hearing test.

The reusable test runs 60 timing checks and five pursuits per revision. It reproduced the original six records and both five-pursuit results. Timing digests 3a2179ffd9eed7d8936f45377799f51f001de4b8be597482de669024c715320f and 7982ff29eb49b191b26d188614a17a310179725470558954e8ae4c3e93e717d5. Pursuit digests 164381a34024edd0b8d2072479f3c7721a856c301df2cbe2f681f916cfcea0f2 and 4f7e10a564aa69f761bdb79bc3a08fd277d25cc02044713bf59f05badbe38eea. Proposed body blob 08f8e4d1aa1e949ea8e50cad3add318816834f37, night blob 6d4d78d42d096b0ad12c915de1e18b2926ad6c34. Neither is in this game revision. Before integration require the project gate, both balance runs, 200 ghost inputs, browser rules, deterministic frames with two samples and smoke tests on the candidate.

UNKNOWN: physical Quest tracking, comfort, speed, audibility and readability during a moving chase. No new phase gate, review, quality score or freeze.
