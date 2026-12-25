# R676: turning to the upright sarcophagus

Dec 24, 5:35:43 PM MT. MEASURED on the [game build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) in software VR: The first letters of the left-grip instruction now stay in both eyes through the tested turn. The Statue still caught the sprint at 5:03 AM. The flashlight escape still reached 6 AM with three repairs and four hides. The failed sprint and successful escape still start at the title, not at the lid. This is a test of the rough game, not a physical Quest or final-art result.

## Where the words went

On the way into the fourth hiding place the guard turns toward the lid with the light still on the Statue. The game draws “Left grip on the edge, pulled open:” and “hide in here (Upright sarcophagus)” on the same two lines. The [earlier check](lead-1140-effigy.md#the-turn-to-the-lid) found three views in which the rectangular board extended past an eye. Only one actually lost letters. Eye order here and throughout is left / right.

| Game step | Previous board outside | Light texels outside before | Light texels outside now | Leftmost fill now, px |
| ---: | --- | ---: | ---: | ---: |
| 37781 | Both | 0 / 0 | 0 / 0 | 182.5 / 165.3 |
| 37801 | Right | 0 / 0 | 0 / 0 | 122.6 / 104.0 |
| 37806 | Both | 1,661 / 2,630 | 0 / 0 | 234.8 / 218.5 |

The 1,024 × 256 source texture contains 8,183 light samples on the first line and 8,404 on the second. A sample is the centre of one texture pixel for which red, green, blue and alpha are each at least 128. These counts do not mean that the same number of pixels disappeared from the 640 × 640 eye. The [independent reader](../../tools/lib/casket-guards.mjs) solves each eye matrix separately, without the game transform routine. It checked 72 projections and 1,194,264 individual fill samples across both versions.

## What changed in play

- [Entry placement](../../src/xr/numbers.js): reuse the 22-degree turn limit and the existing check for a turn combined with walking. Previously the general limit was 35 degrees. The board resets before the line can run off the edge. The old resets were at 37786, 37811. The new ones were at 37776, 37791, 37806, 37821.
- [Tablet clearance](../../src/xr/index.js): the current open sarcophagus entry line can use the same spacing as a repair line while the tablet is drawn. It does not ask the player to lower the tablet or suppress the instruction. The blocked spot and the push to leave it keep their old logic.
- No change to the words, font, board dimensions, gaze, stick path, hand, hinge, light, exposure, enemies, timers or night rules. The [scope test](../../tools/lib/casket-safety.mjs) exercised 503 dispatch cases and 900 placement cases. Only four placement cases changed: both directions at 22.01 degrees, and both directions at 20 degrees with 0.39 m of travel, all at the open upright sarcophagus.

The [paired replay](../../tools/lib/casket-check.mjs) checked 34 instruction positions and 18 full stereo samples of the turn and pull. 26 positions changed, including 15 of those stereo samples. Both runs used the same headset poses and controller packets. The letter texture, both eye matrices and the redraws with the words removed matched. The change was confined to the entry instruction.

For each eye, subtract the no-words redraw from the moving picture to locate the drawn instruction, including the dark stroke. Separately subtract one more layer at a time from the no-words image to locate the visible hands, edge and Statue. The new text covered 0 / 0 / 0 of their pixels respectively. The minimum visible bright lettering in the new samples was 545 eye pixels. This checks geometric fit and visible overlap at these poses, not reading comfort in a headset.

### Tablet raised separately

The escape itself keeps the tablet down. The [geometry check](../../tools/lib/casket-tablet.mjs) placed the same tracked tablet at one-quarter, one-half, three-quarters and full lift at each of the 18 captured poses. Both eyes must fit the print and the rays through its fill must clear the tablet. Lowering it must restore the undocked board. The test never changed the winning run.

| Placement | Clearance disabled | Clearance enabled |
| --- | ---: | ---: |
| Original | 17 / 72 failed | 5 / 72 failed |
| New turn limits | 14 / 72 failed | 0 / 72 failed |

The two crossed cases are deliberate controls. The projection is not a recorded tablet-up escape. UNKNOWN: comfort and legibility during a physical tablet lift.

## Two unchanged endings

The [controller programs](../../tools/lib/casket-live.mjs) preserve the inputs and rule callbacks from [R675](lead-1140-effigy.md#two-ways-across-antiquities). Extra observations add diagnostic draws, never a player command. All three repairs are already complete when the guard chooses between the two approaches.

| Night 1, seed 12 | Sprint | Flashlight and sneak |
| --- | --- | --- |
| Controller packets | 1,261 | 1,560 |
| Stereo samples in the new run | 20 | 50 |
| Last night step | 36406 | 43186 |
| Result | Statue catch at 5:03 AM | Dawn at 6:00 AM |
| Repairs / hides | 3 / 3 | 3 / 4 |
| Fresh trigger | Night 2, seed 13 | Night 2, seed 13 |

On the quiet route the left glove closes at 37852. At 37876 the hand has travelled 199 mm, the mechanism 198.545997 mm. At 37877 the hand reaches 201 mm, the mechanism stops at 200 mm, and the cumulative use count rises once from six to seven. At 37879 it is still seven. The glove releases at 37880, entry starts at 37891 and the flashlight goes out at 37951. The guard is hidden at 37966. The search begins at 38115 and the Statue returns to patrol at 38835.

On the sprint the Statue catches the player at 606.75 seconds. At dawn the other attempt reaches 719.75 seconds on the night counter. The chain, result screens, title reports, fresh trigger press and the office after release are covered by the [same ending checks](../../tools/lib/effigy-eyes.mjs). The two reports are:

- “Night 1: The Statue caught you at 5:03 AM, with 3 of 3 faults fixed.”
- “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

## What is still hard to see

MEASURED: at 38085 both eyes missed the contrast requirement. At 38116 only the right passed. At 38146 both passed, but neither showed a strong signal in the projected head area. The same frames occurred before and after this change. These tests compare a moving view to a diagnostic view without the actor. They do not establish that a person can tell what is outside. This weakness is separate from the missing lettering.

| Step | Statue | Changed cells | Mean difference | Contrast passed | Strong head pixels |
| ---: | --- | ---: | ---: | --- | ---: |
| 38085 | goto | 0 / 1 | 0 / 12.2 | no / no | 0 / 0 |
| 38116 | search | 27 / 32 | 14.4 / 16.2 | no / yes | 0 / 0 |
| 38146 | search | 459 / 380 | 20.1 / 21 | yes / yes | 0 / 0 |
| 38836 | patrol | 25 / 24 | 27.6 / 27.7 | yes / yes | 669 / 682 |

The [map description](../../data/map.json#L2671) calls for a view through the eye slits of a painted face. The [current room model](../../pipeline/blender/rooms/antiq.py#L142) still uses a plain face with a grip point, not a finished lid. The [VR opening](../../src/xr/hide.js#L53) is a separate dark shell around the player. The hand travel above measures the interaction, not the swing of a finished model. Before changing the light, check the shell and the solid room separately at the same head position. A dark silhouette, a hidden head and a head outside the field of view call for different fixes.

## How to repeat the check

The [commands](../../FLOWS.md#recheck-the-sarcophagus-turn) use the saved R675 software baseline in out/work/effigy522-cpu, its site in effigy522-stage, the two casket523 records and pixels523.json. Keep the original and new Git objects. The pinned prior game is 33f1b91360ae041a4860302f910ad46532788985. The R676 records parent is 6149c6334d1beb9e92abe02942ce1ad4657f1200, the XR owner commit e6421828aba923561600c932da64c9692e850085, the integration tree caf5312b6174dadf82afb086424a3076275508dd and its package manifest c28dba8c94f86073a1a7b701c56f6ca1c5fc77c7279c81072c7c1ea9ebd09c01. Two game files changed. The other 133 package files and the normalized entry HTML matched. The QA scripts and pictures are not served.

- MEASURED: Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Both recordings ran at 640 × 640 per emulated eye. No speed claim. Controller programs 8c32feee5f01b19540efc881c06ef77141919920233c520e2c14603864922592. Old capture 906c5d6686edae02ffd481f3e66cd57feec3d42a5c602cbc67abf60eebb71586, new capture 1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5. [Paired image check](../../tools/lib/casket-eyes.mjs) 187b073a868722026cbddaf71c95ffffa53bdcb8448d31d7aeb4575a894a6d7f. Independent check b064694cadb9119923b9d18b0e0955bd49e38bbc11bdde612f7b2578e86ed138.
- The record contains 531 layer entries including restores and duplicates, not that many unique exposures. Shared files are looked up by SHA-256 only after the capture. Each live and restored frame must agree. The controls also reject a changed pixel counter and a false shift of the board. The original 57 ending samples remain part of the check.
- MEASURED: isolated project gate, browser smoke check and five determinism comparisons passed. Forward, reverse and fresh-page frame digests matched the previous control. This was not a movie render. The packaged client test started a live night in the Security office with the flashlight on. 124 local requests passed. No deployment.
- The first control write saved the complete input log and all 50 views before a strict object comparison rejected a negative zero that JSON stores as zero. Compared the serialized values, verified all 68 locally stored files against their digests and reopened the other 63 references. No repeated recording. The first tablet probe also had a duplicate local name. The anchor inspector initially used the interpolated eye instead of the current body and compared angles differing by a full revolution. After correcting the inspector, it matched all observed anchor positions and sampled world matrices in both versions.
- The earlier [managed GPU refusal](lead-1138-spill.md#software-capture) was reported once. No retry, alternate GPU provider or personal render. UNKNOWN: hardware performance, current signed-out Quest access and the private preview revision.

## Pictures

The upper row of each pair is the original game. The lower row uses the new placement at the same step. The fourth sheet shows two adjacent steps of the pull, then a later look from cover. No increase in exposure or crop.

- [1384, tipping the board past both margins](../../deliver/Horror%20VR%20Game%20-%201384%20-%20Turning%20to%20the%20sarcophagus%20before%20and%20during%20the%20VR%20test%20-%201280x1400.jpg): 37781. No letter fill was lost.
- [1385, the right margin](../../deliver/Horror%20VR%20Game%20-%201385%20-%20Left%20edge%20of%20the%20sarcophagus%20instruction%20before%20and%20during%20the%20VR%20test%20-%201280x1400.jpg): 37801. The right eye lost the margin only.
- [1386, cut-off letters and the corrected view](../../deliver/Horror%20VR%20Game%20-%201386%20-%20Clipped%20words%20at%20the%20sarcophagus%20before%20and%20during%20the%20VR%20test%20-%201280x1400.jpg): 37806. Compare the left end of both lines.
- [1387, pulling and hiding](../../deliver/Horror%20VR%20Game%20-%201387%20-%20Left%20hand%20pulling%20199%20and%20201%20mm%20and%20the%20view%20from%20the%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg): 37876, 37877 and 38146. The flashlight is off in the last view.

## Next playable step

R677: make the approaching Statue easier to see through the upright sarcophagus without revealing it through solid stone. Reuse the Night 1 escape, including the left pull, flashlight off, first clear view at 38085, search at 38116 and 38146, and patrol at 38836. Compare the actual per-eye opening with the projected head and exposed body. Separate real obstruction from contrast with matched diagnostic redraws. If the opening is at fault, test one local shape change that still reads as cover from outside. If lighting is at fault, test a local, physically plausible edge light instead. No x-ray effect, global lift, forced gaze, change to the hunt, speed or player route. Keep the entry text, grip and both endings as controls. Use the current managed GPU instructions for changed views, without repeating the prior refused submission.
