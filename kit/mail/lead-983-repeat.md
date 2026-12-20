# The locker tells the player how to get out twice

MEASURED in the Quest 3 emulator: the new layout keeps the words off the handle without the [sudden change of sides](lead-982-glance.md). It does this by putting a second copy on the other side of the handle. Hold the door just short of opening it and both eyes see letters from both copies, with either hand. Look slightly toward the grip and lean forward, and the screen cuts letters from both copies in the same eye.

Decision: keep VR 264 out of the game. Leave the [current overlap](lead-981-escape.md) open rather than replace it with two competing instructions. This is a test of one position inside the middle locker in the Security office, not an assessment of all hiding spots. The playable files remain those of VR 262.

## Reading the pictures

Each row is a strip across one complete eye image, enlarged twice without smoothing. The top captions sit outside the image. A missing word at a side is missing at the edge of the original eye image. The last sheet also includes the bottom edge. The crops include every pixel changed by the instructions in that eye.

- [844](../../deliver/Horror%20VR%20Game%20-%20844%20-%20Office%20locker%20with%20one%20exit%20instruction%20in%20the%20game%20and%20two%20in%20the%20VR%20trial%20-%201280x1920.jpg) compares the current game and the isolated trial at 149 mm. The first pair uses the left grip and left eye. The second uses the right grip and right eye.
- [845](../../deliver/Horror%20VR%20Game%20-%20845%20-%20Left%20grip%20held%20in%20the%20locker%20at%2014%20and%2015%20degrees%20then%20turning%20back%20and%20farther%20left%20-%201280x1920.jpg) keeps the left grip still. The first two pictures are one degree apart. The guard looks back to 10°, then farther left to 35°. The view looks down 20° throughout.
- [846](../../deliver/Horror%20VR%20Game%20-%20846%20-%20Leaning%20up%20to%20100%20mm%20toward%20the%20locker%20door%20while%20looking%2010%20degrees%20right%20-%201280x1920.jpg) keeps the right grip still. The view is level, turned 10° right. The head moves from the starting position to 60, 80 and 100 mm closer to the door. Watch the right edge and the bottom line together.

MEASURED: [picture recipe](../../tools/lib/escape-dual-sheets.mjs). The original eye buffers are 640 by 640. Each row uses the original 640 by 210 pixels. No added game lettering, brightness change, mask or substituted room. The three 1280 by 1920 JPGs use quality 88. The image checks rebuilt the rows from the original pixels before JPEG compression.

## Copies on the same wall

MEASURED: both grips, 149 mm held, looking straight toward the door and down 20°. Each number in the last two columns counts pixels from a separate text draw that became bluer than both their previous value and the handle colour. The pale text does this; the dark outline alone does not. A nonzero count is evidence of visible fill, not of a complete sentence.

| Grip | Eye | Whole copies | Main, pixels | Repeat, pixels |
| --- | --- | ---: | ---: | ---: |
| Left | Left | 2 | 1,427 | 1,395 |
| Left | Right | 1 | 1,407 | 1,155 |
| Right | Left | 1 | 1,490 | 1,214 |
| Right | Right | 2 | 1,491 | 1,477 |

The two planes share the same two-line texture. For each scan line, the [reader](../../tools/lib/escape-lettering.mjs) projects the outermost nontransparent texels, including their full extent. Whole means all the letters and outlines fit in one eye. A definite cut requires a filled source texel entirely more than two output pixels past one edge. Borderline cases can fail the fit test without meeting that stronger test. A changed pixel in a draw counts as visible even if it is only the outline.

| Sample | Eyes | Two draws visible | Two whole | One whole | None whole | All copies definitely cut | Same whole copy in both eyes, poses |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Current, all | 300 | 0 | 0 | 292 | 8 | 0 | 146 / 150 |
| Trial, all | 300 | 290 | 160 | 123 | 17 | 16 | 139 / 150 |
| Trial, straight push | 60 | 60 | 28 | 32 | 0 | 0 | 30 / 30 |
| Trial, slow turn | 92 | 92 | 82 | 10 | 0 | 0 | 46 / 46 |
| Trial, photographs | 48 | 48 | 25 | 17 | 6 | 6 | 21 / 24 |

These groups overlap. A pose counts in the last column if one or more of the same copies fit in both eyes. The full records include all observed draws. Only the saved photographs can establish pale fill by reversing the pixel changes. All 48 saved trial eye views showed letter fill from both copies. In 6 of them the view cut through filled letters in both copies, not just through their outlines.

## Lean toward the door

MEASURED: level head, 10° toward the grip. Four eye views per row come from one left-hand and one right-hand visit, two eyes each. The last column counts visits with a complete copy in common between eyes, not individual eyes.

| Forward, mm | Step | Pale fill from both | Two whole | One whole | None whole | Both definitely cut | Common, out of 2 |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 474 | 4 | 4 | 0 | 0 | 0 | 2 |
| 60 | 482 | 4 | 2 | 2 | 0 | 0 | 2 |
| 80 | 488 | 4 | 1 | 1 | 2 | 2 | 1 |
| 100 | 494 | 4 | 0 | 0 | 4 | 4 | 0 |

At 100 mm forward the table gives the furthest observed filled texel past an edge on each copy. These are distances outside a 640-pixel eye, not the number of pixels missing. No letter was reconstructed to produce the photographs.

| Grip | Eye | Main | Repeat |
| --- | --- | ---: | ---: |
| Left | Left | 14.58 px bottom | 18.87 px left |
| Left | Right | 14.58 px bottom | 58.69 px left |
| Right | Left | 19.90 px bottom | 63.37 px right |
| Right | Right | 19.90 px bottom | 23.67 px right |

The separate geometry study supplied with the trial had already flagged duplicate text and possible cuts on forward leans. Its assumed writing width is not a measurement of what was actually drawn. The values here come from the two compiled packages on the same software renderer.

## What stayed the same

MEASURED: four continuous visits on seed 1, two builds by two grip hands. Each visit used 119 commands through step 586, recorded 75 stereo poses and saved 12 stereo photographs. The [recorder](../../tools/lib/escape-dual.mjs) used the original walk from the desk and continued through the exit. The controller and handle stayed put while the head turned and moved forward. The 60 extra body steps left the rule timing aligned with the earlier push.

- The grip and handle reached 149 mm at 441. The guard remained hidden through 501. The next 3 mm of hand travel brought the handle to the 150 mm stop and requested one exit at 502. The grip opened at 506. The game entered the exit motion at 511 and returned control at 556 in all four visits.
- Over the 18 adjacent one-degree changes per hand in the slower turn, the largest lateral move of either instruction was 0.16 mm on the wall. The largest centre movement in either eye was 7.07 pixels. These checks do not cover the corner of the locker.
- Across the trial poses, the smallest separating gap between the handle and a projected board was 5.20 pixels. The nearest changed pixel square in the saved trial views cleared the handle by at least 28.97 pixels and the soft edge of the opening by at least 7.91 pixels, rounded to two places. Both boards stayed 10 mm below the opening on the wall.
- The [comparison](../../tools/lib/escape-dual-check.mjs) checks the live camera matrices and each draw, then undoes the lettering in reverse draw order. All 48 matched eye images were identical before the lettering. The already checked overlap and turn recordings bind the control. No picture from the rejected moving layout serves as the current game.
- The two packages each have 130 files. The entry script and HTML differ, with 128 companions unchanged. Each visit fetched 121 successful local responses and recorded no extra step or browser error. The separate flat test started the night in the office with the flashlight on. It used the trial script with two test hooks added to the page, not a headset.
- Sixteen altered inputs, records or image checks per visit were rejected. The ordinary run returned 2 and did not write a pass. The explicit failure record was written and checked again. This is not a release, smoke or determinism pass.

UNKNOWN: how the letters read on a physical Quest, the player's comfort, headset speed and what happens outside the tested poses. The trial addressed text placement only. It did not test hiding during a chase.

## Reproduction record

MEASURED: [Read the saved visits or record a missing comparison](../../FLOWS.md#can-either-eye-read-the-locker-instruction-when-the-player-leans). The first six identifiers are Git objects. The remaining identifiers are SHA-256 digests. The trial is kept in a separate workspace bundle and is not a revision on the build branch. Visit digests include local response order. The paired route digests omit drawing records; the eye image comparison is separate. Compare independent recordings by commands, actions, matrices and decoded photographs, not by response order.

| Record | Identifier |
| --- | --- |
| Records 305 | `2030fd8fe04b995e45913d521420b199b4b39e4e` |
| VR 262 game | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 262 tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| VR 264 isolated game | `c2e7deb38f4fc4608679d3f32b2d353a3ca5a257` |
| VR 264 tree | `e2d86a202ed6ab6c6e97859b465bbd749bba13a1` |
| VR 264 parent | `6b6c8b51254a806ecb7f6154dfaa5c794887cf13` |
| VR 262 package | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| VR 264 package | `40ed1d0d45c88bdf1f79ac24ad07e34162952034cc82c27de0064b449d0489b4` |
| VR 262 entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| VR 264 entry script | `9c92f8ef6948dbeec7a41e95f777a346f926948c629f41965cdfa186698dc371` |
| VR 264 bundle | `c05cae5920b188d2fd2527c5117f0fc787844678e50d0c617cd0db007e2b0fff` |
| VR 264 diff | `aeeaa540c6f94d4c72f1537247f888bf3fafd866fdbca158b056e8ecd50393b7` |
| Walk | `11664ec6816929371662aab3d5642fb1335bc0962006476c478cdfa0e3c30432` |
| Original overlap | `f5fef372d14c20f5ecb648eca372483b6c1fec918fe28466eb3afbec86124dc1` |
| Previous turn check | `0bc7b84370a58d87f62aa3536ceb3a6b1a58f43ccd598d602c99b58a6cc79736` |
| Repeated instruction failure | `92ffa4fd6cc53a874c62f75eb1fae7c64992f7d5e96bb1a48174519c084178c3` |
| Picture record | `87d015397d3d4d9886d1554095aa91081cb350e0e1785ede11c3494ff4d3f3ae` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Client startup picture | `0bc761569e553e2dcff7ac6585d243a03f1a1f5dd6c36ac40931ecd358e21ef2` |
| Left grip, control visit | `7c94bf2438fb47b6da7877d7aa153b6d9f9bdbac7eb5c282bf8d4061356014f7` |
| Left grip, trial visit | `c505a470c2c26cc8c3781b337ef7beeab4771cbb0b14ba561c2b9ee9b6443bcc` |
| Left grip, plan | `79e3007f649bda2a3711e89a20671ea09f1995b2f82d69f6460494bb4686c419` |
| Left grip, controls and actions | `8c60033287d7bbef272b317a878f8c2e6e3b6f373eeb9f509032b1ffef39ba5c` |
| Left grip, lettering | `9412b39074014a80eeceb2d5d7ab13ea5e8e39340f622d6521dc0618a999cdcb` |
| Right grip, control visit | `e4c4bfd43d7395f7e14ca836e807525d28a50b71b3989ca625d0c6d9368f1078` |
| Right grip, trial visit | `2e15c4e3bd872fd2a0d97ca75e1f45a1d0093832106fe724fac15e297875a700` |
| Right grip, plan | `8370b67b95085d9e244fa2554aa0db68658a7ded465c528bfc7b1cb4a3d85b1f` |
| Right grip, controls and actions | `0b2135cb54b5c17081f8707fac8e83feba83c5d27c0ddfc090cad2f9937cca0d` |
| Right grip, lettering | `791e34a933b15e85899e9f417ec4dcd6c48719c53bb5db3198f21ac56cf941f1` |

## Next check

STATED plan: stop this locker layout trial. Preserve the single instruction in the game, including its known overlap, until a placement passes without duplicated words, clipping, a sudden switch of sides, smaller type, a blocked opening or an input change. No decision from Brandon is required to reject the trial. A failure of these two layouts is not proof that all alternatives fail.

Move to the separate [gallery turn](lead-942-hands.md#check-the-state-change-not-just-the-colour). Read the saved right-grip H19 visits on seed 3 and compare against the accepted compiled game. Distinguish a green bar across letters from an exit caused by turning the stick with the grip held. Verify both cameras and the actual draw order. Keep the input yaw and the displayed yaw on their own steps.

MEASURED in the earlier records only: the two photographs are not a matched pair. In `out/work/eyes324-a/curtain-turn`, the saved `out-cross` is the exit request at step 729. In `curtain-picture`, the saved `out-short-by-mm` is at 726. The deliberate pull requests exit at 727, with no photograph of that step in this visit. Both stored image pairs, including `out-settle`, match their recorded hashes. These files are from 8ecbec4, not VR 262.

For the next check compare the last short step, the request and the return to free movement in each route. On the old turn that means 728, 729 and 781. On the deliberate pull it means 726, 727 and 781. Match by action rather than assuming these step numbers on a new revision. Do not present the old short pull as a photograph of a successful exit.

Retain [the stop on product trials for the curtain](lead-889-hem-stop.md). No new curtain code, altered grip distance, teleport, disabled stick or merged trial. The desk after leaving H22, the tablet, switches, Workshop text, and the sight of a moving threat still need their own checks. Nothing here changes the lighting or certifies legibility, speed or comfort on a physical headset.
