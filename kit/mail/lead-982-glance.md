# The locker instructions clear the handle but jump during a glance

Dec 19–20, 2026 · Lead 982 · Rough Phase 5 · [R463](../REQUESTS.md#L958)

MEASURED: With the player facing forward, the handle crossed the words or their outline in 20 of 60 eye views in [the current game](lead-981-escape.md). In the VR 263 trial that fell to zero. The player could still push out with either hand. But when the player held the handle still and turned their head one degree, the words jumped to the other side of it. One degree on the way back made them jump again.

Decision: keep VR 262 in the playable build. The trial makes the player find the instructions again in the middle of a push. The head turn moved the text by 259.7–268.2 pixels in a 640-pixel-wide eye image. The player, controller and handle stayed in place. This is a change to the text on the wall, not a jump in the player's position.

## Reading the pictures

MEASURED: The guard is hidden in the middle locker of the Security office. The amber handle has travelled 149 mm, just short of the exit. The named hand is on the grip. Its opposite carries the flashlight, switched off.

- [841](../../deliver/Horror%20VR%20Game%20-%20841%20-%20Office%20locker%20at%20149%20mm%20with%20either%20grip%20before%20and%20during%20the%20VR%20text%20trial%20-%201280x1920.jpg) · Facing forward. Left grip, then right grip. Each pair of rows shows the current game first and the trial second. Both eyes are shown. Look at the start of the two lines with the left grip and the end with the right grip.
- [842](../../deliver/Horror%20VR%20Game%20-%20842%20-%20Left%20grip%20at%2014%20and%2015%20degrees%20in%20the%20current%20game%20and%20VR%20trial%20-%201280x1920.jpg) · Turning toward the left hand. In the top two rows the current text stays by the handle. Compare the bottom two rows: the trial moves the whole instruction across the handle as the head turns from 14° to 15° left. Left eye only.
- [843](../../deliver/Horror%20VR%20Game%20-%20843%20-%20Right%20grip%20turning%20back%20from%2011%20to%2010%20degrees%20in%20the%20current%20game%20and%20VR%20trial%20-%201280x1920.jpg) · Turning back with the right hand still gripping. The upper pair shows the current game. In the lower pair the trial switches sides in the opposite direction between 11° and 10° right. Right eye only.

The [picture recipe](../../tools/lib/escape-glance-sheets.mjs) crops the same 210-pixel-high strip from each 1280 × 640 recording. For 841 it keeps the centre 320 pixels of each eye. For the turns it keeps all 640 pixels across one eye. Each detail is doubled without smoothing or a brightness change. The measurements use the original lossless images and the two cameras, not the enlarged JPGs.

## Straight push

MEASURED: At seed 1 the trial followed the two [previous walks](lead-981-escape.md#checking-the-view-and-the-action-separately). Each took 59 commands through body step 526. The [comparison](../../tools/lib/escape-pair.mjs) matched the inputs, body and grip responses, two lines of text, hand labels and text texture. The trial moved the text 70.75 mm away from the active hand along the wall. It did not change the height, scale, target or handle position. This offset was constant from the first view inside through the start of release.

- The guard requested entry at 200 mm, not 199 mm. The guard was hidden at step 391.
- At step 441 the hand and handle were at 149 mm. At 442 the hand reached 152 mm, the handle stopped at 150 mm and the game requested one exit. The request did not repeat at 445. The player was free at 496. We did not try a hand at exactly 150 mm.
- The [ordinary audit](../../tools/lib/escape-audit.mjs) counted no overlap in the 15 stereo samples inside per grip. Each sample before the text draw matched the current game pixel for pixel. All six stereo images outside the locker also matched, including the invitation to hide against the bright desk. That contrast problem remains.
- The trial cleared the projected outline, not just the interior. The smallest separation measured along a separating axis was 5.36 pixels for the whole text rectangle and 30.23 pixels for all pixel squares changed by the letters or outlines. These are lower bounds. The nearest pixel changed by the text was 11.14 pixels below the soft edge of the opening.

## Head turn with the grip held

MEASURED: The [head replay](../../tools/lib/escape-look.mjs) branches from the straight route at step 441. The following step numbers refer to the turn, not the push. Each hand repeated that route on both builds. The controller stayed at the same coordinates with the grip closed, the sticks centred and the guard hidden. The head tilted 20° down throughout. The two emulated eye positions were 63 mm apart.

The [turn check](../../tools/lib/escape-sweep.mjs) measured the centre of the instruction on the wall and in each eye. A one-degree step moving the centre by more than the full width of the instruction, 375 mm on this wall, fails the continuity check. A smaller change alone does not prove comfort. The largest one-degree movement along the wall in the control was 9.49 mm.

| Grip | Direction | Angle toward grip | Body steps | Shift on wall (mm) | Left eye (px) | Right eye (px) |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Left | Toward | 14° to 15° | 450 to 451 | 541.53 | 266.32 | 259.66 |
| Left | Return | 11° to 10° | 459 to 460 | 540.99 | 268.25 | 263.26 |
| Right | Toward | 14° to 15° | 450 to 451 | 541.53 | 259.66 | 266.32 |
| Right | Return | 11° to 10° | 459 to 460 | 540.99 | 263.26 | 268.25 |

In the trial, the board stayed at least 5.20 pixels clear of the handle outline and 47.18 pixels inside the image edge at the sampled poses. Its top stayed 10 mm below the soft edge of the opening. The trial chooses between two places on the wall. It uses the previous side to avoid switching back at the same angle. This separates the two switch points, but it does not remove the jump.

MEASURED: Each of the four turn visits used 74 commands. We checked both camera projections at 23 poses per visit and saved 11 stereo images, including both ends of every jump. Of 44 matched single-eye comparisons, 40 changed and 4 matched exactly. All 169,340 changed pixel locations, counted across the comparisons, were inside the old or new text rectangles. No difference was found outside them. The test rejected a deliberately changed pixel outside both rectangles.

Each of the six new headset visits checked 121 local replies against its compiled package, with no extra steps, failed requests or page errors. The renderer was SwiftShader with IWER, sound off. A separate flat browser client entered the Security office with the flashlight on using the trial script and observation callbacks. This was a startup check only.

The ordinary turn test returned 2 and did not write a pass. The explicit failure record reproduced on readback. This is a layout rejection, not a release test of all the controls. UNKNOWN: physical Quest comfort and speed, legibility in other poses, and what a player can see of a moving threat through the opening.

## Reproduction record

MEASURED: [Read the saved visits or record a missing comparison](../../FLOWS.md#does-the-locker-prompt-stay-put-when-the-player-turns). The first six identifiers are Git objects. The remaining identifiers are SHA-256 digests. The trial is kept in a separate workspace bundle and is not a revision on the build branch. Visit digests include local response order. Compare inputs, actions, matrices and decoded photographs on a fresh recording.

| Record | Identifier |
| --- | --- |
| Records 304 | `6b6c8b51254a806ecb7f6154dfaa5c794887cf13` |
| VR 262 game | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 262 tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| VR 263 isolated game | `46313b6356efb7ab8d3129eceba9d547960ea42b` |
| VR 263 tree | `fbba97b901868aa76e10d22512e98c5a2c72deb5` |
| VR 263 parent | `ebc72d7fa79aeba20939e8e8cb983b16c91a6d59` |
| VR 262 package | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| VR 263 package | `55fcdf2a3bf14357f043ebc6f76ed1cfe5d953c9b822654b6faea1c9314443ac` |
| VR 262 entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| VR 263 entry script | `552ca1a3340214889015c123d0a7d5f5203745d1874e8d8040c36d2bffebe1ff` |
| VR 263 source bundle | `fec2f96889d871358a29ddf8b14aab1f2ade4f5aa957d17b12b57f52f29964b6` |
| VR 263 diff | `e7ead7b3bf74bf274a96763933a1cf5c5d7557f4dedd22021172f2b90d416a8d` |
| Walk | `11664ec6816929371662aab3d5642fb1335bc0962006476c478cdfa0e3c30432` |
| Original overlap | `f5fef372d14c20f5ecb648eca372483b6c1fec918fe28466eb3afbec86124dc1` |
| Straight push in the trial | `a9fe2241840ac9b7bc14c86db4553f30c036400058e8c30019ccce028029ef7c` |
| Push comparison | `b8c23d86710094794d6504f18ef009b9ca4d91f0d84fd803679a8b72fc6fcca8` |
| Head turn failure | `0bc7b84370a58d87f62aa3536ceb3a6b1a58f43ccd598d602c99b58a6cc79736` |
| Picture record | `b224c929d954d22a307b34a0a0d343aa464059e585d83bfdfd9a880c36484fd7` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Client startup picture | `f942401f70b90752eab7909c94239a4ff5691bd506c3abccd2851fea0ca83a4f` |
| Left grip, control push | `9cc1e22846c92c021b302029dd94011b392c9d60531fd05aa4877189507d7d98` |
| Left grip, control turn | `feada2c41ae8f382365daafd86f2c76a011c403b3c35ee509c41d248e51b756b` |
| Left grip, trial push | `fe94f20025e370588082212f6d7e3d4cbeaa5aacc833d2e1aea8e212977b0843` |
| Left grip, trial turn | `348d2b52f5811f01eb36afbbb09871ee08545ca92c06b1d274b43647bf5151cb` |
| Left grip, push inputs | `9107160de6d0f79a501524645135b5498703a512e70d2de406b71593bd0315b5` |
| Left grip, text pixels | `9412b39074014a80eeceb2d5d7ab13ea5e8e39340f622d6521dc0618a999cdcb` |
| Left grip, turn plan | `06036d520baed518d85651af858e3fec73b79dc7f8a4fc749d2f2cd14ea85479` |
| Left grip, turn commands and response | `82e497d0f287b1ee029557c16dc26e8bf25d6197d5b4c4a10872dd7dffb3f195` |
| Right grip, control push | `4ff344d2efc3f14a2bdab474ebdbad576f8f2abc922d53382c11353c336fea84` |
| Right grip, control turn | `0c0b1299a951e35f0028bdcca045c66dd8055344ead8941dca0dc14b14da2e59` |
| Right grip, trial push | `1bafd285652480391e81aa88442d61126bfbd101fc8d8a17f19daa873c25bfe3` |
| Right grip, trial turn | `01e2bfc982ee514eb7138f5d302420634ccd334845e96777a548085323bd1e00` |
| Right grip, push inputs | `1be5bed9f015a9efa6fe2371ecf2f6934dc706dab0babc7ceac79efd3773a317` |
| Right grip, text pixels | `791e34a933b15e85899e9f417ec4dcd6c48719c53bb5db3198f21ac56cf941f1` |
| Right grip, turn plan | `37f8c4f8dc7e1ccc38ecdb68df72c60c39c79c41d66ef679c5e2d97127fda17b` |
| Right grip, turn commands and response | `773a8dcedcf7f038f099e3070d1837fcf786aaa8da96804bf3c58fe1eb115872` |

## Next check

STATED plan: Try one isolated placement that stays on the same side through a small glance in either direction. Keep both lines at the same size and out of the opening. Test the full forward push, held turn, return and release. Do not trade the jump for clipped letters at a wider angle, a hidden instruction, a moving target or a change to head or stick motion.

Keep the [turned gallery curtain and the bright desk outside the locker](lead-942-hands.md#what-failed-and-how-to-retest-it) separate. Before accepting any revision, include turns away from the grip, the tablet, the view of a threat, regripping, the other controls and the release checks. Check the display on both sides of a change, not just its end. If the constraints conflict, report the remaining failure and advance other rough work. Do not merge a compromise silently.

The VR 263 source remains isolated. No change to running, hiding, lighting, creature visibility, the deployed preview or the playable branch's game files. No quality round, charge, public release or final render.
