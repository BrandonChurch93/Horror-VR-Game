# What can the guard see from under the delivery van?

Dec 20, lead 1004. Rough Phase 5. MEASURED: a guard looking right from under the van has a clear line through the Loading dock toward the point where the Listener searched in an earlier game-logic run. The temporary black interior drawn over the room covers that line in both eyes. Raising the flashlight or brightening the dock would not open it.

This is a test of the current geometry. It is not a frame of the Listener searching. The three pictures are separate controls from the running Quest 3 emulation. The right turn is a calculation, not a change to the way the player moves or looks.

## Screens from the current test

- [912 · View under the van](../../deliver/Horror%20VR%20Game%20-%20912%20-%20Under%20the%20delivery%20van%20with%20the%20exit%20grip%20and%20a%20brighter%20look%20down%20the%20lane%20in%20emulated%20VR%20-%201280x1508.jpg). The top pair is the game view. Only the centre detail multiplies the left eye's RGB values by four. The bottom detail shows the grip and the words at the original brightness.
- [913 · Turns in the spray booth](../../deliver/Horror%20VR%20Game%20-%20913%20-%20Looking%20ahead%20then%20left%20and%20behind%20from%20the%20Workshop%20spray%20booth%20in%20emulated%20VR%20-%201280x2100.jpg). The Workshop spray booth seen looking forward, left and back. The rear view is almost black. These are not three places along a route.
- [914 · Loading dock controls](../../deliver/Horror%20VR%20Game%20-%20914%20-%20Light%20switch%2C%20bottle%20pickup%20and%20roller%20door%20alarm%20in%20the%20Loading%20dock%20in%20emulated%20VR%20-%201280x2100.jpg). The switch before a trigger pull, the bottle pickup with a jar standing in for the crate, then the roller door alarm before the hoist button press. A still does not prove the action completed.

MEASURED: seven closed stereo PNGs, 320 × 320 per eye, from the isolated [VR test](lead-1003-booth.md#which-results-belong-to-this-run). The four hiding views, the light switch and the pickup matched their original PNGs from the earlier failed visit. At the roller door 75,751 left and 75,305 right pixels differed. The largest absolute change in any of the three channels was 1 on a 0–255 scale. The two pictures are not identical. None of the old results count toward the new test.

In the level van picture, 2,365 left and 2,428 right pixels with the neutral grip colour fall inside the clear front band. No warm letter pixel coincides with the projected grip in either eye. The projected text rectangle stays outside the opening, including its soft edges, in all four control views. Those are colour and geometry tests, not a measure of whether a person can read the instruction.

## Looking up is not enough

MEASURED: both [original controller lists](lead-1003-booth.md#the-next-chase) retain the last reaching pose during the scheduled wait. The local gaze stays 48° down. Turning the body at entry changes the direction the player faces, not that pitch. Both eyes gave these counts along the centre of the front view, halfway between columns 159 and 160:

| View | Rows through the clear band | At the nose, 2.6 m | At 3 m | At 6 m |
| --- | --- | --- | --- | --- |
| Reach held, 48° down | 96 | 19 | 14 | 0 |
| Level, separate control | 153 | 30 | 28 | 20 |

MEASURED: from a 0.30 m eye, the top of the downward view reaches the floor at 5.724 m. Counts use ray intersections with the static dock, not the number of pixels belonging to an enemy. A separate in-memory copy raises only the local pitch after step 3552, reaching level at 3612. Neither original recording request changes.

In the [earlier game-logic sprint](lead-1002-diversion.md#the-race-to-the-van), hiding began at 59 s. The search ran from 59.5 to 69.5 s at navigation point 1051. That point is 91.909° to the right of the front axis, not down the forward lane. A level quarter turn right puts the point in both eyes. Of nine nearby navigation points checked at 0.30 m, five consecutive points, 1049–1053, are in frame with a clear path through the room and are covered by fully opaque black in the temporary interior. The sixth in frame, 1054, sees the existing band at black opacity 0.25. The point is not a body outline or the location of any particular limb.

## A fixed side opening to test

R494 is a request to the VR owner for one isolated experiment in H2 only. Do not rotate the player's eyes, relocate the search, use a moving cutout, lift the room light or change the other hides. Keep the front view, hand action, words, fading and exit intact. Keep this separate from the R492 test replacement. There is no game change here.

MEASURED: take the space along x = 2.75 to 4.75 m at z = 6.45 m from the floor to the 0.50 m sill. This is a test area centred on the earlier navigation point. At a level right turn, 11,289 left and 11,342 right pixel centres project into it. No candidate from the dock's 4,304 static triangles intersects the bounding volumes for those rays. All samples hit the two opaque triangles 52 and 53 of the current hiding interior. None land on the front opening, its soft edge, the grip or the prompt.

The stationary projection leaves 16.78 mm between its lower edge and the upper edge of the exit text. Keeping the existing 10 mm dark gap leaves 6.78 mm for the soft edge there. It would be wrong to promise floor-to-sill coverage while leaning: at the low eye limit the floor projects below the top of the text. There is room to test a smaller opening without moving the instructions.

MEASURED with the game's actual hiding spot and tracking rig: 27 level right-turn poses, from the middle to 0.20 m of horizontal lean and from 131.43 mm down to 74.29 mm up. The inner rectangle from x 3.027 to 4.484 m and height 0.142 to 0.416 m at z 6.45 m (rounded inward) fits the stationary projection. The existing wall still blocks all 216 corner rays. Four separate moves 1 mm beyond the limits begin fading. A further 64 corner rays check an enclosing box larger than the allowed lean disk, not 64 extra headset poses.

UNKNOWN: the image through an actual opening, visibility of the moving Listener, unaided recognition, headset comfort and speed. Compare original and trial at the same player positions and steps in both eyes. Inspect the edge, exit prompt, exiting hand, leaning, neighbouring hides, outside geometry and the floor. Keep the untouched escape and catch attempts first. Never infer a sighting from a navigation point.

## Test record

MEASURED at 2:16:25 PM MT: the first 43,849 bytes of the active part contained 60 of 73 pass lines, 13 pending, none failed. This is not a verdict on part 1, the complete suite or the earlier jar failure. [Read the closed reports](../../FLOWS.md#read-the-replacement-vr-test) separately and [repeat these controls](../../FLOWS.md#check-the-view-under-the-van).

The independent tests compared 1,536 projections, 64 rotations and 24 text-panel views. They rejected 45 bad inputs without the archives, 90 total with the archive checks. The previous visit remains a failure. The code on the playable branch, provisional darkness level 3 and private desktop preview are unchanged.

| Item | Identifier |
| --- | --- |
| Game on build | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Records 326 | `1594064f27d89ff594438ed7c7235a6ddb646250` |
| VR replacement, not merged | `f6b19445df1dc914428dfc7283d0762784cb2bf7` |
| VR replacement tree | `c0367954fe6f2ae89a9936d928c63b6e8a5799d4` |
| VR replacement test | `d62fa2c8ef2f05690b1ba2a727c85fdf9c3023d0246ad9ae139f12833a85a65a` |
| Owner manifest | `0bfd1e0eaaf2d418ca4ce41afbef225e708869b30c5cea481cffb6b44e64df29` |
| Part 1 prefix, 43,849 bytes | `02533a84ca329366e825b07363cb3332dc4082cf49b887f1f5439dba11a9f39f` |
| Dock geometry | `d4627b971562c6d54c2234c2abe939b7329fbfd87179a691abe9a50a656d8123` |
| hidden | `caac70fc955b14fcef92e83b1012d9115d3bef199456c13c48a0be7bc4fdb79b` |
| hidden-turned | `1134f780d8564c2bfa8d6f491ed8c87d746205e204cdffe155a29d76fa9269d4` |
| hidden-turned-back | `ac7d692afb20a46cac2dbdaeb5b8d8d95b7b525ccf854ee70d32fb0de95c7237` |
| hidden-look-point | `ca1e31bee5d3dbeab0b9d50b4d632cf66f0010eca9a14dc50343cc9589e2ebc3` |
| switch | `bfdd566cc68b5924d220a02a71bb8b2b936e5767db0d7b7cd9330203042ad240` |
| holding | `1ee0e7674c42b0090598dbd00675c95b762f7dd1e706a4a180bd6d49419b4b14` |
| fixing | `254e4eabffa39a5ff208bb57b54bb0eeb2eec4ff7e79b650476ffebe4ec433af` |
| Picture record | `e28c476dd7f86b6eb05e00c3710c9d81a65ec5ea1761c0e494c73ee6dd4b4a46` |
| Post-share picture check | `4d915e5e7e5e9aee99cfa389644944d1a201940ad6e8989c6623e23b4a0441ea` |
| 386nearBar | `ea028e85991a7cf23c9d2ebf966a13644dd7a7a91b3c941d60b21599201aafc9` |
| 386actions | `4a1645325a95230d276696d431f155130719422ed7e635f22c2288044eb4584a` |
| 386headMotion | `ddcebfae2f715c3ba16a9baf387475441a1f6658a17f31ae0f4d18ac9ab24f99` |
| 386leanBase | `1728419fc343c8da3b88a49f7d884b22f8f0cf912ff4dec4d0f1e0f16758e337` |
| 386leanTests | `fb13c16576d3a9768e5276a62ac055ad90e4af46600432407b4387e26af703fa` |
| 386checkpoint | `a8bdf52640a0cf12f7c95def55adda9c46bf2bdfbec323ae0568a5d44b045279` |
| Sprint packets | `0eb1d0c551ef8a0e39ce48f830539fd87b5a3dd120dc8484d53a86d86ed3b80e` |
| Run then walk packets | `b65b6563396397a3f23fb60e448bc54f3757cea6e257c86ff4b14fae7c358b7d` |
| Level control only | `8579163e3f47beb1bc2714169eb2e46839b88ec44d6344f9fe3a109f5abe90d6` |
