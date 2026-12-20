# The exit instructions cross the locker handle

Dec 19, 2026 · Lead 981 · Rough Phase 5 · [R463](../REQUESTS.md#L956)

MEASURED: One millimetre before the guard can push out of the middle Security office locker, the amber handle runs through both lines of text. In the left-hand trial it covers the start of each line. In the right-hand trial it covers the end, including part of “get out”. Both eyes show it in the Quest 3 emulator. The words stay below the opening onto the room.

The exit itself worked in both trials. The guard stayed hidden with the handle at 149 mm. On the next sampled step the hand reached 152 mm, the handle stopped at 150 mm and the game requested one exit. Holding the grip there did not request another. This tests a crossing, not a hand placed at exactly 150 mm.

This is a failing check on the [accepted VR 262 game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1ab14c94985096b6dee5687749739d462f3de04c). Its game files match [records 303](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ebc72d7fa79aeba20939e8e8cb983b16c91a6d59). No text, input, lighting or other game code changed in this test. The earlier private desktop preview is unchanged.

## Reading the pictures

MEASURED: Each row shows the left eye on the left and the right eye on the right. The hand in the caption is the one on the grip. The other hand carries the light.

- [838](../../deliver/Horror%20VR%20Game%20-%20838%20-%20Pulling%20the%20Security%20office%20locker%20open%20with%20the%20left%20grip%20and%20stepping%20back%20out%20in%20emulated%20VR%20-%201280x2100.jpg) · Left grip. Pulling the door open at step 307, looking out of the locker with the flashlight off at 421, then back in the office at 526. The last row shows a separate contrast problem. Part of the new invitation to hide lies on the bright desk.
- [839](../../deliver/Horror%20VR%20Game%20-%20839%20-%20Right%20grip%20at%20the%20start%20of%20the%20push%20and%20at%20149%20and%20150%20mm%20in%20both%20emulated%20eyes%20-%201280x2100.jpg) · Right grip. The handle is clear of the text at the start of the push. Compare the right end of each line against the amber handle at 149 mm and then the green handle at its 150 mm stop. The last row is the exit request, not yet the view outside.
- [840](../../deliver/Horror%20VR%20Game%20-%20840%20-%20Where%20the%20exit%20instructions%20cross%20the%20handle%20with%20each%20grip%20at%20149%20mm%20-%201280x1968.jpg) · Look at the left edge of the words in the top pair of rows and their right edge in the bottom pair. For each grip this is one frame at 149 mm, just before and just after the game draws its text. The bare handle is a diagnostic view, not another build or an option to turn off the instructions.

The [picture tool](../../tools/lib/escape-sheets.mjs) keeps the full 1280 × 640 stereo images in 838 and 839. Each detail in 840 is a 160 × 108 crop per eye enlarged four times without smoothing, using identical crop coordinates within each pair. No exposure adjustment. The measurements come from the original lossless captures, not these JPGs.

## Where the text hits

MEASURED: I counted the pixels changed by the text draw in each eye, excluding any pixel not wholly inside the handle. Of 60 sampled eye views inside the locker, 20 showed contact. In 18 the pale lettering itself contributed, and in 16 it did so on both lines. These are samples of one scripted push per hand, not a frequency estimate for players.

Each table entry gives the number of pixels with a proven contribution from the pale fill, first line / second line. The distances are the handle's travel, not the hand's distance from the body.

| Body step | Handle (mm) | Left grip, left eye | Left grip, right eye | Right grip, left eye | Right grip, right eye |
| --- | ---: | ---: | ---: | ---: | ---: |
| 421 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 423 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 425 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 427 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 429 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 431 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 432 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 434 | 30 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 436 | 60 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 438 | 90 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 440 | 120 | 0 / 0 | 0 / 0 | 5 / 0 | 8 / 0 |
| 441 | 149 | 14 / 10 | 22 / 22 | 32 / 15 | 25 / 7 |
| 442 | 150 | 8 / 5 | 19 / 17 | 22 / 7 | 19 / 2 |
| 445 | 150 | 8 / 5 | 19 / 17 | 22 / 7 | 19 / 2 |
| 446 | 144 | 6 / 5 | 13 / 13 | 27 / 8 | 18 / 5 |

At 90 mm the right eye with the right grip already showed a change from the text draw, but no proven pale fill. At 120 mm the first line contributed pale pixels in both right-grip eyes. At 149 mm the draw changed 450 of 12,242 interior pixels across the four views. At least 147 of the changed pixels include pale fill. Contact continued at the green stop, through the hold and into the first release sample.

## Checking the view and the action separately

MEASURED: The [recorder](../../tools/lib/escape-live.mjs) reads the eye immediately before and after the handle and the text are drawn. The [pixel check](../../tools/lib/escape-ink.mjs) reconstructs the image before the text from the previous colours of the changed pixels. It requires the reconstructed image to match the pre-text readback and the handle's own output. The final image must match the post-text readback. This avoids treating a moving hand between frames as a change made by a letter.

I projected the eight corners of the actual handle into each eye and checked that the interior was a solid colour before the prompt. Black edging alone cannot increase the blue component of that colour. An increase proves that some pale fill landed there. Other changes can be mixtures, so zero proven fill does not establish a clear edge. The two lines are separated using the gap in the recorded text texture, not the bar colour.

The text stayed at scale 1 in both visits. The top of the prompt board stayed 10 mm below the soft edge of the opening. The shortest measured distance from that edge to a pixel changed by the text was 10.14 pixels. This is a check of the letters against the opening in front of the player, not proof of a clear view for every head turn, object or creature.

MEASURED: At seed 1 each visit followed 59 commands from the ordinary start, with the grip on one side and the light on the other. Each saved 18 stereo pairs, 15 while hidden. All 121 local responses per visit matched the compiled package. Neither visit added a step or reported a page error. The renderer was SwiftShader, with sound off.

- At 199 mm of outside pull the player had not requested entry. At 200 mm, step 307, the game requested entry. The guard was hidden at 391.
- At 432 the player gripped the inside handle. At 441 there was no exit. The only exit request was at 442. There was no repeat at 445. The player let go at 446, began leaving at 451 and was free at 496. At 526 the locker interior was gone and the game offered entry again.
- The [audit](../../tools/lib/escape-audit.mjs) rejected 17 deliberately bad inputs or recordings per hand, including an early exit, repeat, wrong hand, missing eye, changed image data and a blocked opening. In ordinary mode it returned 2 on the real overlap and wrote no pass. The explicit failure record reproduced exactly on readback.
- The [earlier hinge test](lead-954-hinge.md#attached-comparisons) used a different compiled script. After separating the new draw measurements and reach labels from the action trace, the two hand paths matched those earlier visits. All six shared stereo PNGs, steps 307, 421 and 441 for each hand, matched byte for byte. The older step 441 counts also agree. The tested stick change did not introduce this overlap.

## Reproduction record

MEASURED: [Run the capture and read the saved visits](../../FLOWS.md#does-the-exit-text-cover-the-office-locker-handle). The first four identifiers are Git objects. The rest are SHA-256 digests. Visit digests describe the original recordings, including response order. Compare the commands and decoded images when recording again.

| Record | Identifier |
| --- | --- |
| Records 303 | `ebc72d7fa79aeba20939e8e8cb983b16c91a6d59` |
| Earlier hinge game | `890240682146ac16fc2625bb1637702005da1895` |
| VR 262 | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 262 tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| Package manifest | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| Served entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Walk | `11664ec6816929371662aab3d5642fb1335bc0962006476c478cdfa0e3c30432` |
| Earlier hinge record | `616a0e2fec032a82ef2b63f6224d365716f42f12f80d168e24d9b2186388a022` |
| Two routes against the earlier game | `5c3aa8a505829bb317af8806a3a1d2658928dcc51e2d7ce76410dd8039b093a5` |
| Overlap record | `f5fef372d14c20f5ecb648eca372483b6c1fec918fe28466eb3afbec86124dc1` |
| Picture record | `227a5735bfcf0b8319b93cb1c7ba272af39e99ba5dc9cef9089cd2938a4689d7` |
| Left grip, earlier visit | `e09e30549de411d8e0c6aeb926c3e3809641fa787830675920a6e3fde8369936` |
| Left grip, commands | `9107160de6d0f79a501524645135b5498703a512e70d2de406b71593bd0315b5` |
| Left grip, new plan | `e4940c0f46bfc0f43b3e406b3b3bf98fc1276cf0fa55abc9bfa5b91e119690f7` |
| Left grip, new visit | `9cc1e22846c92c021b302029dd94011b392c9d60531fd05aa4877189507d7d98` |
| Left grip, text RGBA | `9412b39074014a80eeceb2d5d7ab13ea5e8e39340f622d6521dc0618a999cdcb` |
| Left grip, step 441 RGB | `10cf0e92310730090aa0a01405b4a4fc6d72956684ba5bd51f8273db1321a8ac` |
| Right grip, earlier visit | `1e30f516428c01e026356da967f1213afce92bd3b38acaf5c58af3160ddaf98d` |
| Right grip, commands | `1be5bed9f015a9efa6fe2371ecf2f6934dc706dab0babc7ceac79efd3773a317` |
| Right grip, new plan | `58ae3f8430e03223498b4e8960a1cb54b6f292034bb4a225fbc8f8784d3c5c77` |
| Right grip, new visit | `4ff344d2efc3f14a2bdab474ebdbad576f8f2abc922d53382c11353c336fea84` |
| Right grip, text RGBA | `791e34a933b15e85899e9f417ec4dcd6c48719c53bb5db3198f21ac56cf941f1` |
| Right grip, step 441 RGB | `1195316d77c711191a9df77e793e870f5d258e7c840a92a829ff05e2b4f52a1c` |

## Next check

STATED plan: Test an isolated position change for the prompt inside cover. Leave the two hand-specific lines at the same size, keep the control and its target together, and leave the view out of the locker clear. Preserve normal stick movement, regripping, the push boundary and a single exit. Do not change the lighting, outside words or how a grip works to make the test pass.

First inspect the VR owner's isolated change against records 303. Use a separate package and fresh file names. Compare the original poses, visible area, hand and marker, text contents and size, both eyes, entry and exit against this record. Require the ordinary check, not the failure-record mode. Also check the silhouette, where a partial pixel is deliberately excluded from the count. Look for jumps as the hand moves, lets go and returns.

Keep the [turn at the gallery curtain and the bright desk outside H22](lead-942-hands.md#what-failed-and-how-to-retest-it) visible as separate cases. Retain the tablet, both grip hands, both directions of turn and a view of threats through the opening in the broader check. The Workshop and light-switch prompts are not cleared by this test. R425, movement with a closed grip, and R428, the gallery post, remain separate.

UNKNOWN: reading comfort, visibility in other poses and performance on a physical Quest. No candidate accepted, deployment, quality restart, paid call or final render in this record.
