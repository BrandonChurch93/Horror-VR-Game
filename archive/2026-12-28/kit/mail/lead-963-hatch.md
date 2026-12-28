# Fitting the amplifier hatch to the player's hands

Dec 19, 2026, Mountain Time. Rough Phase 5, R454 and QA 7. [Repeat the comparison](../../FLOWS.md#checking-the-pa-hatch-against-both-gloves-lead-963). The preceding changes were [a moving plug](lead-960-plug.md), [a real swing requirement](lead-961-arc.md) and [a permanent wall light](lead-962-wall.md).

## What the player can do

MEASURED: [the game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/41001a61fbd406ff32f126883db3976af1794fba) makes the player swing a temporary door, then pull a plug. The solid cupboard behind them does not move. In the seed 54 visit, each closed glove crossed the fixed oak at the first grip (24 crossing triangle pairs per glove). At the socket I counted 72 pairs on the left and 138 on the right. The plug itself crossed the fixed oak in eight pairs at its starting position. A successful repair timer did not catch any of these defects.

The full oak door is too wide for a simple swing at this stand. In the [previous check](lead-962-wall.md#why-the-full-oak-door-must-wait) the minimum over the continuous swing was 13.103 mm from the left eye point at 60.742°. Rather than push the guard backwards or change reach, Play supplied a small working door set into a fixed front. It uses the same grip, 250 mm from the hinge, at a height of 1.55 m. It turns through 90° before the player pulls the plug 120 mm. The player does not have to take an extra step.

The pictured hatch is **a test, not a game change**. It gets the working glove past the open door on the plug pull, but the upper board still catches either glove when raised and the left hand can pass through the back of the recess. Keep the wall build. Do not adopt this trial or present it as the playable version.

## What was drawn

MEASURED: the game is `41001a61fbd406ff32f126883db3976af1794fba`, tree `b0b446cebd39023f9c5c8218fa85887f3978411d`. Its [records 285](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9794d600247713ef4dcec55b81fe072c65dbf8df) are the parent of the isolated Play 290d submission `ea0d661ddbbee164300c5b1b1ffff0cbb979f6dc`, tree `b1af2981175f99a0217730174b471ba53d1feecd`. The bundle is 13,159 bytes, SHA-256 `10be60aeb92d91e6b7424bf7c2c448ded87ca0cb614e77271059b2c899cc2726`. Its only two files are preserved as a [test piece](../../tools/lib/fixtures/pa-290d/hatch.js) and [prism check](../../tools/lib/fixtures/pa-290d/hatch-check.mjs). The model is byte-identical, SHA-256 `eff99f02277df9078e0985b5486c79b14d9a0629e2af6c89e2004bcc2e8e7505`. The check has three path substitutions for the new location. Original check SHA-256 `b3c3e3111ad3a1525d25853cfaab17657b56361a1f8b4cef7d088684b501d575`.

STATED by Play: the owner's gate failed on local disk space and branch name. MEASURED here: ownership and the isolated gate passed on build with 23 approved references and 4,838 tracked files. Compiling the submission does not put the door in the game. No code imports it. The 128 companion files including 124 public files match the wall build. The script matches after replacing just the seven-character commit stamp, and the HTML after replacing its script path. A passing build alone proves nothing about the new door.

For the pictures the [test harness](../../tools/lib/inset-page.mjs) fits the model to the unchanged game in memory. It uses the room's oak and brass, one solid moving mesh, depth tests and shadows. In VR it hides the old temporary pane and pull, not the plate or the plug. The keyboard has no corresponding physical control models. The harness uses the actual controller travel in VR and the first second of repair progress on the keyboard. It does not drive the repair by the position of the new wood. This does not test input ownership by the final room model.

The [independent reconstruction](../../tools/lib/inset-room.mjs) reads the untouched court file. In the test volume the original oak, brass and dark meshes have 326, 348 and 10 triangles. The fitted stationary ones have 220, 128 and zero. All 88 original fixed oak triangles are still present, none of the 238 from the original door remain. The moving mesh has 132 triangles: 28 on the grip cylinder and 104 on the rest. The grip check identifies the cylinder by radius and confirms it against the index ranges and board heights. It cannot excuse the cap or the wood behind the hand. The reconstruction also checks the uncut room triangles and restoration of the three original geometries.

## Testing surfaces rather than grip centres

MEASURED: the [glove reader](../../tools/lib/inset-skin.mjs) records both hands, after the bones have moved the vertices. [The offline check](../../tools/lib/inset-record.mjs) matches the indices to the served hand files. For each working hand there were 37 observations with 21 distinct world meshes. Adding this reader to the original visit left all nine saved stereo frames and 220 rule calls per hand unchanged. Both grips used the same starting viewpoint, with the flashlight in the opposite hand.

I measured the [actual triangles](../../tools/lib/inset-clearance.mjs) at those stops. I separately checked continuous motion for the same closed pose along the prescribed arc and for a straight pull. Before fitting a translation, the reader checks the shape relative to the grip. Between stops the [interval test](../../tools/lib/inset-arc.mjs) subtracts a bound on motion from the midpoint gap, then splits any interval it cannot certify. A piercing needs a point on both surfaces. A zero gap or exhausted search is not accepted as clear. In calibration the test found obstructions at 3/8 of both a circular and a straight path that five equally spaced samples missed.

- An earlier 144-triangle trial met both hands during plug extraction. It was set aside. The earlier partial picture check is not evidence for 290d.
- For 290d the two emulated eye points have horizontal lower bounds of 170.555 and 191.524 mm to the swept door, rounded to 0.001 mm. These use the maximum horizontal radius over the actual mesh, not the width of the door at the handle. They are not distances to a headset, face or moving head.
- With the grip cylinder counted separately, the ordinary closed-glove swing and plug pull clear the wood in both layouts. The least sampled gaps from glove to door during the pull are 14.963 mm on the left and 11.309 mm on the right. The corresponding conservative lower bounds between samples are 2.265 and 3.809 mm. Sampled gaps are not continuous minima.
- The brass pin crosses the two unbored hinge knuckles. I kept that result and tested the rest of the door against the pin and both collars, and the knuckles against everything except the pin. The remaining frame tests separate. The handle itself intersects the glove surface in 28 left and 24 right observations, including approaches. Do not treat all of these as a proper grasp.
- Each working hand intersects the existing plug and plate in eight observations. The seated plug also overlaps the plate. Those are separate from the wood. Forcing the door back over a fully extracted plug crosses it at 121 quarter-degree samples, from 23.5° through 53.5°. The played repair does not request this return.

## Where the glove catches

MEASURED on 290d: three recorded hand positions intersect the boards. Each failed the separate test of the path leading to it as well. The six entries in `woodScreen.held` therefore describe three collisions, not six different accidents. In each of the four tests the fixed frame and the other, unlisted boards cleared the interpolated path.

| Game step and action | Working hand | Crossing triangle pairs | Glove limit relative to the relevant plane |
| --- | --- | --- | --- |
| 2897, raise the grip by 150 mm with the door shut | Left | 41 at the top of the pull, 31 at the top board | 10.516 mm above the underside |
| Same | Right | 38 at the top of the pull, 61 at the top board | 10.516 mm above the underside |
| 3047, move the hand back to 22.5° while the door stays at 45° | Left | 22 at the back of the recess | 1.878 mm beyond the face |
| Same | Right | None | 25.916 mm short of the face |

The highest glove vertex reached 1,748.516 mm above the floor. The underside of the top board sat at 1,738 mm. In the door's own coordinates the most recessed vertices were at −186.878 mm on the left and −159.084 mm on the right; the face sat at −185 mm. These are extrema including the cuff, not depths of individual piercings. Each nonzero count comes from a separate triangle test with a point common to both surfaces. The [path check](../../tools/lib/inset-envelope.mjs) first verifies the same held glove shape at both ends. It does not claim tracked samples between them.

The [fast check](../../tools/lib/inset-fit.mjs) rejects this model in ordinary use (exit 1). Its expected-failure mode accepts only this pinned test piece and only if it reproduces the faults. Both routes returned fit record `476459baf4a881e1381a5549ae0917547c715f01832e1342e0aa0cffb37325df`. The independent prism check alone passed, which is why the glove test has to come before the next picture run.

## Drawing cost

MEASURED: the [cost check](../../tools/lib/pa-cost.mjs) uses the same browser and software renderer as the previous comparison. I tested the closed door, 22.5°, 45°, 67.5° and fully open from five places, first as loaded and then with all 24 named loose things and the Storage wheel shown. Each setting has 50 rows. Full program keys including shadow passes matched: 53 on Quest graphics, 57 on desktop. The table gives the range of work for each view as original → trial. It was the same at all five tested angles and both item loads.

| View | Quest flat calls | Shadow calls | Calculated two-eye calls | Desktop calls |
| --- | ---: | ---: | ---: | ---: |
| Court arch | 68 → 70 | 19 → 20 | 117 → 120 | 82 → 84 |
| North-west | 92 → 92 | 25 → 25 | 159 → 159 | 106 → 106 |
| South-east | 94 → 96 | 18 → 19 | 170 → 173 | 108 → 110 |
| West | 108 → 108 | 27 → 27 | 189 → 189 | 122 → 122 |
| At the amplifier | 20 → 22 | 4 → 5 | 36 → 39 | 34 → 36 |

The two-eye calculation counts the shadow pass once and the other calls twice. The new panel was submitted in the arch, south-east and amplifier views. It was not submitted in the most expensive west view. The maximum stayed under the 195-call stop. This does not mean a visible moving door is free or that a physical Quest holds frame rate.

## The wall light and the plug

MEASURED in the pictured 290d comparison, seed 54. The [two runs of the same approach](../../tools/lib/inset-audit.mjs) put the guard at the same spot in the Sculpture court, with the same torch, prompts, inputs and rules. Holding E earned two seconds from 45.00 to 47.00 s. With either emulated hand the miss, still grip and upward slide earned no work. The halfway swing reached 0.50 s and the reversal did not undo it or earn any more. After a fresh grip the open door earned 1.00 s. Pulling the plug earned the remaining 1.00 s. The repair registered at 53.75 s; the first saved green stereo frame is at 54.25 s. At 54.75 s the hand had released.

The [lamp test](../../tools/lib/inset-sight.mjs) uses separate depth and colour checks. The cylinder enclosing the whole turn stays clear of the rays from each stationary eye to the wall mark. The minimum lower bound across those two tests was 47.797 mm. The fixed parts were checked at each saved view. The table counts pixels that went bright red, dim red, bright red at the same address at 44.50, 44.75 and 45.00 s, then counts strong green independently after release. The two stereo rows were the same for either working hand.

| Picture | Projected lamp area | Blink | Green |
| --- | ---: | ---: | ---: |
| Quest graphics, 640 × 360 | 624 | 618 | 618 |
| Desktop, 640 × 360 | 624 | 622 | 622 |
| Quest graphics, 1280 × 720 | 2,490 | 2,471 | 2,471 |
| Emulated left eye | 1,166 | 1,143 | 1,143 |
| Emulated right eye | 1,154 | 1,130 | 1,130 |

At 46.00 s, the held-E instruction still covers 428 of 624 lamp samples on both small screens. Outside the text box there are 192 strong red samples on Quest graphics and 194 on desktop. At 1280 × 720 none of the 2,490 projected samples are under the instruction. These are image measurements, not a test of readability in motion.

The plug is a different story. At 52.75 s, just before the player takes it, **neither hand layout leaves any part of the plug clear in the right eye**. Of 1,332 rays to the plug, 862 clear the trial case and door. None of those 862 also clear the gloves. In the current game 210 or 224 rays survive all local blockers at the same moment. The trial improves the early view but makes this part worse.

| Working hand and time | Left eye: game → trial / target | Right eye: game → trial / target |
| --- | ---: | ---: |
| Either, taking the door, 48.00 s | 0 → 461 / 1,205 | 0 → 525 / 1,332 |
| Left, swinging, 50.50 s | 0 → 1,087 / 1,205 | 0 → 525 / 1,332 |
| Right, swinging, 50.50 s | 0 → 252 / 1,205 | 0 → 31 / 1,332 |
| Left, reaching, 52.75 s | 79 → 79 / 1,205 | 210 → 0 / 1,332 |
| Right, reaching, 52.75 s | 85 → 85 / 1,205 | 224 → 0 / 1,332 |
| Left, pulling, 53.25 s | 178 → 178 / 1,568 | 427 → 267 / 1,738 |
| Right, pulling, 53.25 s | 249 → 249 / 1,568 | 521 → 307 / 1,738 |
| Left, released, 54.75 s | 360 → 360 / 2,157 | 744 → 744 / 2,416 |
| Right, released, 54.75 s | 404 → 404 / 2,157 | 784 → 784 / 2,416 |

Each numerator counts rays that reach the plug before either glove, the nearby case and door parts or the socket plate. A ray blocked twice counts only once. These are [local, two-sided geometry tests](../../tools/lib/repair-grasp-geometry.mjs) at pixel centres, not counts of recognisable plug pixels. No depth ties were recorded. They exclude optics, lighting, the rest of the room and the player's ability to recognise an object. Keyboard play has no corresponding plug mesh.

## The second hatch is not pictured

MEASURED: Play 291 raises the top of the door and its opening by 27 mm and deepens the recess by 15 mm. I tested it against the same saved glove surfaces. I did not replay a second night, take new pictures or measure the drawing cost of this revision. It is not in the game.

The [recorded motion check](../../tools/lib/inset-fit.mjs) returned 0 for the wood alone. Neither working glove crossed a board or the fixed case at any of the 37 observations per hand. Both raised gloves now stop 16.484 mm short of the plane under the top board. On reversal the gaps to the back plane are 13.122 mm on the left and 40.916 mm on the right. The four corresponding interpolated paths cleared the wood. The pin, handle, plug, socket plate and forced return remain separate contacts. The fit record before any synthetic test was `8e2b8533ec8a62e80026cc1756a3aceeaf981681581fdd82b57a3743d6b36867`.

The recording labelled `down` moves the glove from the raised position back to the centre. It never goes below the centre. The [opposite-direction check](../../tools/lib/inset-envelope.mjs) first reproduced the upward slide, then moved the same closed mesh 150 mm **below** the parked grip instead. This is a simulated movement, not a controller recording. It failed with exit 1. The lowest glove vertex reached 1,353.658 mm above the floor, 8.342 mm below the top plane of the bottom board. That is a plane difference, not a penetration depth.

| Synthetic slide | Bottom board crossing pairs | Pull foot crossing pairs | Path to endpoint | Fixed frame |
| --- | ---: | ---: | --- | --- |
| Left | 102 | 24 | Crossed | Clear |
| Right | 94 | 24 | Crossed | Clear |

The two runs reproduced the same fit record before the additional movement. UNKNOWN: whether the game retains either grip there, what the moving wrist actually looks like, whether the second hatch still obstructs the plug, or how either version feels on a Quest. Test a true low grip with both hands before ordering another wood change. At the same time, isolate which surface takes the right eye's remaining view of the plug. Do not hide a glove, change reach or draw the plug through the hatch.

## Reproduction records

MEASURED: [the repeated comparison](../../FLOWS.md#checking-the-pa-hatch-against-both-gloves-lead-963) read ten saved visits covering seven views, 96 draws, 132 viewports, 2,062 rule calls and 1,216 requests. All 34 deliberately invalid controls were rejected. The two reads of the 290d comparison matched SHA-256 `1eb2f03a097b08766f2295a0287fe1f7d480f4da0fefe9b78eced509249d367d`. An empty list of recording errors is not a clearance or visibility pass.

The local 291 submission is commit `1afd23fb40b31bf21f90166249c638deda2ed3c0`, tree `ff7ad7025db759e3cba4cff8c14fffa070e7ccb9`, directly on 290d. Its bundle is 3,005 bytes, SHA-256 `d4ccfcae5b2f67033bf462229a86a1d89a54defd05ad4b1f06c12df2c8ebe5c7`. I checked its parent, changes to the model and prism check only, and the unchanged court file. The prism check matched the owner's saved output. It did not test a low grip.

This is the complete model difference for the second offline test. Apply it only to a fresh scratch copy of [the 290d fixture](../../tools/lib/fixtures/pa-290d/hatch.js), never to the game. With the patch command in [the replay instructions](../../FLOWS.md#rebuilding-the-second-test-piece), the result must be SHA-256 `5801ccfde57edb54e25b3ebd7eee71b6d62f231ec04e1bf33a913074b5b9ebcb`. No part of the owner's second prism check is required by the glove reader.

```diff
--- hatch345.js
+++ hatch345-291.js
@@ -10,3 +10,5 @@
-//   - behind it, across the whole leaf, a deep pocket: its floor 0.185 m behind the hand's plane, so that the glove at
-//     the pull (0.12 m back from the middle of the grip) and the hand at the plug, the leaf open, meet no oak;
-//   - an upright pull through the middle of the grip, from the leaf's bottom board to its top board;
+//   - behind it, across the whole leaf, a deep pocket: its floor 0.200 m behind the hand's plane, so that the glove at
+//     the pull (0.12 m back from the middle of the grip), the hand at the plug with the leaf open, and a hand gone back
+//     along its path while the leaf stays half open (lead 963, step 3047: the left glove 0.1869 m behind) meet no oak;
+//   - an upright pull through the middle of the grip, from the leaf's bottom board to its top board; the top board's
+//     underside at 1.765 m, over a glove that has slid 0.15 m up the pull (lead 963, step 2897: its top at 1.7485 m);
@@ -14 +16 @@
-// Nothing of the leaf reaches further than 0.33 m from the line it turns about.
+// Nothing of the leaf reaches further than 0.34 m from the line it turns about.
@@ -30,2 +32,2 @@
-  leaf: { y: [1.35, 1.75], board: 0.012 },          // the leaf's foot and top; its bottom and top boards are this thick
-  opening: { z: [36.712, 37.043], y: [1.347, 1.753] },   // the opening in the fixed face
+  leaf: { y: [1.35, 1.777], board: 0.012 },         // the leaf's foot and top; its bottom and top boards are this thick
+  opening: { z: [36.712, 37.043], y: [1.347, 1.78] },   // the opening in the fixed face
@@ -57 +59 @@
-  const endA = 0.258, endB = 0.274, back = -0.197, floor = -0.185, front = -0.002;     // the floor's mitred end; its back and face; the board's face
+  const endA = 0.258, endB = 0.274, back = -0.212, floor = -0.2, front = -0.002;     // the floor's mitred end; its back and face; the board's face
```

## Attached comparisons

These are the current temporary door and the **first** pictured hatch (290d). They do not show Play 291 or the simulated low grip. The comparison sheet record matched twice, SHA-256 `4b1ead9505dbbf4a7b0256216c3fdd4a7ad87f60ddb1e7fe76a21bd8bdc7534e`. I checked all 13 frame placements against their saved visits, inspected the complete JPGs at full width and at phone size, and checked the decoded pixels after attachment. The hashes here are for the archived originals.

- [779: Keyboard repair, both graphics settings and the larger window](../../deliver/Horror%20VR%20Game%20-%20779%20-%20Game%20and%20trial%20PA%20hatch%20with%20E%20held%20on%20desktop%20and%20Quest%20graphics%20-%201280x2088.jpg). 343893 bytes. SHA-256 `515ff8ac2f1be95440f3f51566f02bf40f819d7067f7d05f21004c07c19cc5bd`.
- [780: Left glove at the half swing and reaching for the plug](../../deliver/Horror%20VR%20Game%20-%20780%20-%20Left%20glove%20swinging%20the%20temporary%20door%20and%20the%20trial%20oak%20hatch%20in%20emulated%20VR%20-%201280x2100.jpg). 216403 bytes. SHA-256 `f812158b521245889d2c04c6470513721064ba1d72f469d0cd4d8e9d9e5bea79`.
- [781: Right glove pulling the plug, then the green signal after release](../../deliver/Horror%20VR%20Game%20-%20781%20-%20Right%20glove%20pulling%20the%20PA%20plug%20in%20the%20game%20and%20the%20trial%20hatch%20in%20emulated%20VR%20-%201280x2100.jpg). 203719 bytes. SHA-256 `fe99aeadaeed12efede9fe80d3ce53e6bbd4bc6e3fa8c74ba0f38260216e9599`.
