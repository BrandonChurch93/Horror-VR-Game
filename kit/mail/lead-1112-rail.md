# R647: keeping Camera 1 clear when the warning returns

Dec 23, 7:58:12 PM MT. Job 494, lead 1112. MEASURED in emulated VR. The empty-rail warning now returns above Camera 1 as the tablet lowers. Neither eye lost a camera or button pixel to it in the 16 descent steps checked. The warning still ends at step 591. On a separate turn the ordinary rail prompt still runs past the right edge. That failure predates this change.

## Decision

Installed VR 552 at c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72. The previous playable revision was 03fa13168ff738a2bad1ede7984aa93237279b02. Only [the XR frame](../../src/xr/index.js), [board settings](../../src/xr/numbers.js) and [word placement](../../src/xr/words.js) changed. VR 551, the [rejected Storage instruction](lead-1111-ink.md), is not in this game.

The player tries to hide at an empty rail, opens the tablet, looks away and puts it down again. The [screen rules](../../src/game/screens.js) let the warning return as soon as the player releases the tablet. The physical model is still lowering. The old position put the words across the feed and then across the camera buttons.

When a timed refusal for a shut hiding spot comes back alone while the tablet is still drawn, the board centre is now 0.20 m above the eye instead of 0.38 m below it. A downward nod limits the height so the top stays in view. The game remembers which refusal this is by its existing expiry. It keeps the higher placement while that same notice stands alone, even when the tablet disappears. It does not hide, shorten or delay the notice. A normal prompt or a new expiry does not inherit the lift. The type, board dimensions, distance, free head turn and blocked state are unchanged.

## Pictures

- [1284: Camera 1](../../deliver/Horror%20VR%20Game%20-%201284%20-%20Cloakroom%20warning%20over%20Camera%201%20and%20clear%20of%20it%20in%20emulated%20VR%20-%201280x2100.jpg). Tablet up at 534. On the first lowering step, 535, the previous warning crosses the picture. The same step now shows it above the tablet.
- [1285: nine controls](../../deliver/Horror%20VR%20Game%20-%201285%20-%20All%20nine%20camera%20buttons%20as%20the%20tablet%20drops%20in%20emulated%20VR%20at%204x%20-%201280x1400.jpg). Step 536 before and after. Both fourfold crops include the new warning position. The letters are dim above the controls. Clearing the buttons is not a legibility pass. Picture 1284 shows the preceding step in full.
- [1286: what happens next](../../deliver/Horror%20VR%20Game%20-%201286%20-%20Cloakroom%20warning%20holding%20steady%20and%20then%20expiring%20in%20emulated%20VR%20-%201280x2100.jpg). At 550 the tablet is at the edge. At 551 it is gone and the warning has not dropped. At 591 the original notice has expired.
- [1287: back to the rail](../../deliver/Horror%20VR%20Game%20-%201287%20-%20Looking%20down%20and%20turning%20back%20to%20the%20blocked%20rail%20in%20the%20VR%20software%20test%20-%201280x2100.jpg). Separate software replay. At 543 the player looks down 40 degrees. At 572 the player tries again. At 579 the last letters of the ordinary prompt are visibly cut off.

MEASURED: eight T4 stereo rows, including two old controls, and three separate software rows. Each eye is 320 × 320. Complete views are doubled. The [still maker](../../tools/lib/rail-return-stills.mjs) keeps the exposure and puts all labels outside the frame. The fourfold details use a 160 × 160 crop at x = 110 / 96 and y = 87. Checked all four JPGs and all eleven rows at full size. Record 0f7f559b1b75f4f722eff62106782a034ed167335ef678d4a2a99ebe7c24ad48. The earlier silent Preview 06 is not a recording of this test.

## What was covered

MEASURED: left / right display pixels where the warning changed the live view inside each tablet face. Counts come from the full images, not the enlarged JPGs. A changed pixel on a button is not necessarily a lost numeral.

| Step | Camera 1 before | Button row before | Camera 1 now | Button row now |
| --- | ---: | ---: | ---: | ---: |
| 535 | 626 / 826 | 0 / 0 | 0 / 0 | 0 / 0 |
| 536 | 404 / 481 | 76 / 143 | 0 / 0 | 0 / 0 |
| 537–550, each step | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

The strip stayed clear in both versions. Before the fix, controls 1–6 in the left eye and 1–7 in the right were affected at 536. Now all nine stay clear in both eyes. The [independent check](../../tools/lib/rail-return-evidence.mjs) casts a ray from the eye through every changed pixel centre to the three drawn faces. It agrees with the first measurement on all 32 eye views. Old ray record d500dff19b6f9d09305785c6f967105ddf32b5e23e5b00184cbe303649bb1e0f. New record 8a6388af1d60c917936495d74b303d3560d2c31be45dd6e61dc23a7b6ac77199.

On the level route, the entire warning board projects from y = 118.33 to 148.33 in each 320-pixel eye. Its narrowest vertical gap to the tablet is 18.47 pixels. The lettering does not cross the centreline. All 32 presentation records of the returning warning have one position, including the last visible one at 590. No jump at 551. On the control with the tablet never raised, no record uses the lift. The rail still refuses entry at 441 on both plays.

## The second press

MEASURED separately on SwiftShader. Replay the same 59 input packets on both builds, 49 rules callbacks, 15 sampled poses and 67 draws on each. Six pictures change: 535, 539, 543, 547, 551 and 557. The board follows the downward nod only as far as it needs to. On the deep nod the projected top edge reaches the top of the picture. The board comes back to its own height on levelling out. The remaining nine stereo pictures match exactly, including the failure.

At 563 focus returns to the rail. The ordinary text “Cloakroom rail: rail empty” takes over from the timed warning. A second trigger at 572 still cannot hide the player. A new expiry at 722 replaces 591. At 579 focus is still on H21, the head is at −48 degrees and the board remains at −78 degrees. Its right edge is at x = 360.67 / 348.29 for eyes 320 pixels wide. These are board bounds, not counts of missing glyphs. At 585 the head has turned away and the timed refusal is visible again. It is present at 721 and gone at 722. The old and new images at 579 are byte identical. Paired turn 8eb3760916dc8598bbe7409ce9180a35891bc4dab713b8df619232f50a11741e.

MEASURED geometry only: reconstruct the 579 board from the recorded head, depth and heading. Hold the captured eye matrices fixed and project that board at each integer offset from 0 through 35 degrees in both directions. The least clearance at 22 degrees is 7.76 pixels and at 23 degrees it is 2.44. At 24 degrees the rectangle extends 3.06 pixels out of view. The current ordinary reset waits for more than 35 degrees. This test measures the full rectangle at this one level head pose. It does not measure actual ink, motion comfort or a fix. Projection record 9c3249ebff8d84c401721e09105bab4dc4c92563a74f873e73b11a1750d80192.

MEASURED separately with the recorded T4 lettering at 440: the word “empty” wraps to a second line on both managed builds. Both software returns have a single line at 572 and 579. The [wrap study](../../tools/lib/rail-return-evidence.mjs) projects the same two-line texture through the captured T4 eyes. Of 12,744 fill samples and 43,722 total samples including the outline, none fell outside at the tested offsets through 24 degrees. At 30 degrees in either direction one eye lost only outline samples. At 31 degrees one eye lost fill, and at 35 both did. These are texture samples outside the picture, not screen pixel counts. This is a projection from 440, not a managed return replay at 579. Wrap record 7b6d0245f271ef7bba176ea7cb19f1721f755bfd0ea7c9d2abebf307c4eccd89.

## What did not change

MEASURED: the [matched routes](../../FLOWS.md#lower-the-tablet-at-the-empty-cloakroom-rail) use seed 666 and the same 13 managed programs. The replay checked 3,435 input packets, 76,356 simulation steps, 5,094 rules callbacks, 229 camera updates and 138 stereo poses. Zero recorded drift. Of 1,024 normal and diagnostic draws, 951 matched exactly and 73 differed. Differences were confined to 19 returning-warning poses: 535–551, 565 and 590. All 432 draws with the text removed matched. Across the 38 affected live eye views, all 53,706 changed pixels belonged to the former or new lettering. No new crossing of the tablet housing, feed, repair strip, buttons or centreline on that route.

The Storage controls, ordinary grip, swapped hands, wheel turn, tablet, beam, enemy and catch retain the earlier results. The Listener catches the guard at step 7291 with 5.5 of 6 seconds credited. The pipe is not fixed. The old clipping, tablet over the red light and repair text across the strip are still open under R506. No creature was in pursuit on the early rail test. This is not evidence that a later approach to H21 with a creature present is clear.

MEASURED: 17 altered copies were rejected at the intended assertions, including missing text, camera and button hits, an early tablet disappearance, a dropped board, a changed timer, an accepted hide, a smaller board, a lost grip and a changed catch. Original data stayed intact. Also passed: 26 board transitions, 18 XR camera-board checks, 339 hand checks, five matching Film frames forward, reversed and on fresh pages, desktop smoke and compiled client startup in the Security office. UNKNOWN: physical Quest fit, comfort, reading speed and whether a player notices the threat in time.

## Cloud check

MEASURED: one managed T4, app ap-DOyVG96zmwF4xrZFZbaDWi, call fc-01MAJYQ658V4N3C6X1VX94VY28, volume horror-vr-rail-494. Receipt /c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72/receipt.json, SHA-256 95da19eda4aa2aafe71a799bd551c7076dee8be29cd7845941ac08821bb8f485. The volume keeps the files under /c7c96c94ca1783d2f42baba0d0c10afd3ac7ef72/ with the per-visit paths in the receipt. Checked the WebGL2 renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), Chromium 140.0.7339.16, and both eyes of the probe at step 440 before the other visits. Verified 659 returned entries by size and digest. Stopped the app. No second submission or render on a personal machine.

Package e49e4156668df81a2ee8fa378d6fd98e47e11b598eb27a54e101cdc6a277f247, tree 11bd186eb827388f00e2a3c047c43d0e7a4f0eb6, parent bf096a89565fbe6427f84839df6444dcdc118f23, owner 5a2799ac6e0af23a562eb9593a698d68995aaa3f. Diff d24bbf4e18c33bfc3ad73f2cf71f32caade13baa3db660c9740908d3a60757cf, retained bundle 4e7996df8cc6ea634d5a6f0f7e47781696d56ea129cd04466838176d9c49bd88. Site 7847c957ae919068a0f711bd83ca84595487e8db81b8300d8e09257e9e9b327d, controller programs 50330132639d94719577b486dbb32e57a1f043104151c45ba0cf366e9259e9c6. Original receipt bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708. Comparison 8b20c8a9ebc4859241aaf116d6bcea1c86466cb515f86ad3f1020aec052c4b52, table c08238f3975d32c8e731ea597c151ece06e69a094aed84ffb53aefc011ca16ac, matched trace bb526869e6f4b92d14fb14ea74354611de3734d85af161d8e298398aa2a18ba8. Different renderers were never compared as before and after. No deployment, phase gate, quality restart, freeze or final render.

## Next playable step

R648: keep the ordinary prompt at the blocked H21 rail inside both eyes on the return turn. Start from the installed R647 game. Replay the nod, second trigger at 572 and turn at 579 from the title. Repeat toward both edges with and without a tablet visit. Measure letters as well as the board on a managed T4. Try an earlier reset only for this focused, blocked rail, not a head lock or a global threshold. Reject lost, resized or doubled words, any new obstruction of a hand, camera or visible threat, changes to free head or stick motion, the refusal, either expiry or the Storage repair and catch. Do not reopen VR 551. Keep R506 open.
