# Can the right glove take cover after missing the trolley?

Dec 23, 2:04:48 AM MT, lead 1088, R615. MEASURED: yes, after opening the grip and squeezing again. Staying clenched did not work. With the same walk two seconds later, the Lamplighter spotted the guard getting in and caught them under the sheet. This checks the existing game, not a new hiding mechanic.

## What the player sees

- [1199 · Missing the edge](../../deliver/Horror%20VR%20Game%20-%201199%20-%20Missing%20the%20trolley%20edge%20and%20opening%20the%20right%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The right glove starts too far away, moves into range still closed and opens at the grip.
- [1200 · A fresh squeeze](../../deliver/Horror%20VR%20Game%20-%201200%20-%20Fresh%20right%20grip%20and%20the%20Lamplighter%20stand-in%20passing%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg). The top row is the new squeeze, the middle is the first display from hiding, still fading in, and the bottom is the Lamplighter stand-in walking past at 87.25 s.
- [1201 · The later walk](../../deliver/Horror%20VR%20Game%20-%201201%20-%20Leaving%20two%20seconds%20later%20and%20getting%20caught%20under%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg). The Lamplighter is ahead on the approach. The corridor looks empty once the fade clears, although the guard has already been spotted. The last row is 0.60 s into the lunge, not the moment of contact.

Each row is the original pair of 640 × 640 views from a single display, left eye then right. Only the caption strips and JPEG encoding are new. No brightening, head turn, forced enemy position or replacement image. The photographs are not adjacent frames. The earlier silent desktop [Preview 06](lead-991-night.md#preview-06) is a different run, not this VR test.

## One grip, not two

MEASURED in six title starts on seed 20. The left glove holds the switched-off flashlight. The right reaches from the knee to the edge. Two waits in the office, 3,300 and 3,420 movement steps, then the same stick turns, walk and head poses. No teleport, loaded checkpoint or direct change to the player. The [controller rehearsal](lead-1087-service-turn.md#the-right-glove-at-the-trolley) supplies the expected inputs, not the images.

The game allows 140 mm. In the early retry the right grip closed at step 4,777. At 4,781 the controller was 194.212 mm from the target. At 4,786 it was within reach at 97.106 mm, but the grip was still down. Neither the early squeeze nor the motion requested cover. The retry opened five steps before taking the grip again. The clean take did not squeeze early. The held control did not reopen until the final release and stops there, not at the end of the patrol.

| Visit | Close steps | Open steps | Hide request | First display inside | Last night time (s) | Result |
| --- | --- | --- | --- | --- | ---: | --- |
| early-retry | 4777, 4792 | 4787, 4794 | 4792 | 4878 | 100 | unseen in H9 |
| late-retry | 4897, 4912 | 4907, 4914 | 4912 | 4998 | 83.75 | caught in H9 |
| early-clean | 4792 | 4794 | 4792 | 4878 | 100 | unseen in H9 |
| late-clean | 4912 | 4914 | 4912 | 4998 | 83.75 | caught in H9 |
| early-held | 4777 | 4794 | none | none | 79.75 | free at release |
| late-held | 4897 | 4914 | none | none | 81.75 | free at release |

Movement runs at 60 steps per second. The night updates every 15 movement steps. The request at 4,792 reached the rule at 4,800. Movement into cover began at 4,801. The hidden rule took effect at 4,876, inside a three-step display interval. The player saw the first view from cover at 4,878 (81.25 s), with five sixths of the fade still covering it. The view cleared at 4,895 (81.5 s). The later walk shifted those steps by 120. No extra display was inserted at the hidden rule.

| Wait | Clean displays shared with retry | Identical RGB pairs | Different labels |
| --- | ---: | ---: | --- |
| early | 6 | 6 | none |
| late | 12 | 12 | none |

## What changes when the hand stays closed

The readings compare the retry with the continuously held grip at the same head, wrist and world position. Pairs in the first two data columns mean retry / held. A spent grip has already sent its one request. The pixel columns are left / right eye. The last two columns compare each pair again with the complete hand layer removed. A difference in both images is an overlap, not proof of which object made it. A difference seen only without hands is covered in the player image.

| Wait | Step | Grip down | Spent | Changed in player view | Also changed without hands | Covered |
| --- | ---: | --- | --- | ---: | ---: | ---: |
| early | 4791 | 0 / 1 | 0 / 0 | 479 / 437 | 0 / 0 | 0 / 0 |
| early | 4792 | 1 / 1 | 1 / 0 | 2501 / 2500 | 2501 / 2500 | 539 / 539 |
| early | 4794 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| late | 4911 | 0 / 1 | 0 / 0 | 492 / 446 | 0 / 0 | 0 / 0 |
| late | 4912 | 1 / 1 | 1 / 0 | 2501 / 2500 | 2501 / 2500 | 539 / 539 |
| late | 4914 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

## The Lamplighter at the edge of the view

MEASURED by removing just the Lamplighter meshes from a frozen redraw, not its light, and restoring them. The live readback must match the full redraw. The [contrast check](../../tools/lib/xr-booth-meter.mjs) counts complete 4 × 4 blocks whose mean luminance changes by more than 12. Each eye needs at least 12 such blocks with a mean difference of at least 16. The head column counts strong pixels in the projected head region, not visible facial features. A positive result does not establish recognition or comfort.

| Wait | Step or catch age in steps | Night (s) | Bearing | Contrast blocks L / R | Head region L / R | Both eyes clear the test |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| early | 4718 | 78.5 | -26.0° | 22 / 27 | 59 / 57 | yes |
| early | 4760 | 79.25 | -87.4° | 0 / 0 | 0 / 0 | no |
| early | 4878 | 81.25 | 165.2° | 0 / 0 | 0 / 0 | no |
| early | 4895 | 81.5 | 164.7° | 0 / 0 | 0 / 0 | no |
| early | 5116 | 85.25 | 126.7° | 0 / 0 | 0 / 0 | no |
| early | 5131 | 85.5 | 112.5° | 0 / 0 | 0 / 0 | no |
| early | 5146 | 85.75 | 93.0° | 153 / 154 | 0 / 0 | yes |
| early | 5178 | 86.25 | 49.9° | 694 / 478 | 1929 / 1859 | yes |
| early | 5238 | 87.25 | 21.1° | 560 / 590 | 557 / 554 | yes |
| early | 5298 | 88.25 | 19.3° | 445 / 469 | 435 / 436 | yes |
| early | 6015 | 100 | 168.7° | 0 / 0 | 0 / 0 | no |
| late | 4838 | 80.5 | -25.8° | 46 / 47 | 126 / 128 | yes |
| late | 4880 | 81.25 | -87.1° | 0 / 0 | 0 / 0 | no |
| late | 4998 | 83.25 | 154.1° | 0 / 0 | 0 / 0 | no |
| late | 5015 | 83.5 | 149.2° | 0 / 0 | 0 / 0 | no |
| late | 5025 | 83.5 | 143.8° | 0 / 0 | 0 / 0 | no |
| late | catch +0 | 83.75 | — | 0 / 0 | 0 / 0 | no |
| late | catch +1 | 83.75 | — | 0 / 0 | 0 / 0 | no |
| late | catch +3 | 83.75 | — | 0 / 0 | 0 / 0 | no |
| late | catch +6 | 83.75 | — | 0 / 0 | 0 / 0 | no |
| late | catch +12 | 83.75 | — | 2507 / 2500 | 15841 / 15799 | yes |
| late | catch +18 | 83.75 | — | 6206 / 6309 | 82215 / 82080 | yes |
| late | catch +36 | 83.75 | — | 17605 / 17600 | 279026 / 276579 | yes |
| late | catch +72 | 83.75 | — | 16810 / 16942 | 266839 / 267425 | yes |
| late | catch +84 | 83.75 | — | 17385 / 17347 | 276538 / 275017 | yes |

The table omits the glove-removal samples, black displays and title. Bearings refer to the drawn figure relative to the view, not the simulation point. On the early walk at 85.5 s the drawn base was 112.5° left of forward. Neither eye showed the stand-in. At 85.75 s both eyes picked up the figure at the edge, but not the head. The head registered in the 86.25 s sample. See [the earlier turn test](lead-1079-trolley.md#the-closest-pass) for the difference between a side view and looking straight ahead.

On the later walk the guard was in the blackout when the Lamplighter saw them at 82.75 and 83 s. It knew the hiding place at 83.25 s. At the clear display at 83.5 s the drawn base was 149.2° from forward. The guard was caught at 83.75 s. The sampled images at contact and 1, 3 and 6 steps later had no figure signal. The first sampled view with a head signal in both eyes was 12 steps (0.20 s) into the catch. That does not date the first visible pixel between samples. Step 84 was lit, 85 black and 180 back at the title. The report named the Lamplighter, 12:41 AM and zero repairs. The opening of the lunge remains a visibility concern, not a passed catch.

MEASURED sound requests only. The first Lamplighter warning came at 76.25 s on the early walk and 77.25 s on the late walk. The late sting and hunt started at 82.75 s under full black. The scream and hit were requested at 83.75 s. Playback was off. There was no audio generation, listening test or ElevenLabs call.

## Other glove and lettering

The [R603 recordings](lead-1079-trolley.md#same-approach-different-outcomes) used the opposite glove and an earlier game revision. Compare the shared steps only. The player, tracked head, rule events, actor tracks and sound requests are checked separately from the glove assignments and the reflected flashlight direction. The last three columns count views with a different signed contribution from the figure, a different contrast verdict or a different presence of head signal. Whole-image differences can also include changes to VR instructions between builds.

| Wait | Packets | Rule updates | Shared displays | With figure test | Identical full images | Figure changed | Contrast changed | Head result changed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| early | 150 | 401 | 15 | 15 | 2 | 0 | 0 | 0 |
| late | 147 | 336 | 25 | 20 | 7 | 2 | 0 | 0 |

The edge instruction's rectangle reaches past the top of both eyes. To check letters, compare the same compiled script, text, board, scale and both eye matrices to the [saved right-grip canvas](lead-1087-service-turn.md#when-the-words-move). Across four measurements on each visit the same pose recurred. No fill or nontransparent outline crossed the display. The tightest margins were 10.915 pixels for fill and 8.349 pixels including outline. This is a projection of one saved texture, not 24 independent head angles or a reading test on a Quest.

## The sheet and the hand

MEASURED: the [installed room](../../data/rooms/corridor.json) uses a five-sided block with 20 vertices and 10 triangles for the trolley. Its front ends at z = 10.90 m. Both tracked grips reached [32.3, 0.8, 10.95], within a micrometre of the target, 50 mm in front of the block. A working grip does not mean the visible cloth meets the hand. The earlier [small fold trial](lead-1079-trolley.md#a-fold-at-the-hand) was not installed.

MEASURED in a separate geometry test, not the player pictures: the first R616 room trial replaces those 10 triangles with 402. The other seven meshes retain their vertex data, indices, material assignments and world positions. The two lighting files are unchanged. The leading plane is still 50.000 mm from the target to three decimal places, but the nearest point on the sloped hem is 50.431 mm away. Downward rays from all 40 lowest vertices in the four wheel areas hit the floor 3.806 mm below the wheels, not at their feet. The trial is not installed.

I used six poses per glove on both walks: steps 4,781, 4,786, 4,791–4,794 and those steps plus 120. The earlier left-hand run and this right-hand retry have different finger curls on approach. I reconstructed the [loaded glove](../../tools/lib/rim-poses.mjs) with the game's curl, mirrored it for right-hand use and checked the drawn index fingertip against the recording before the [triangle test](../../tools/lib/repair-grasp-geometry.mjs). All 24 tip positions agreed within a micrometre. The delayed poses were identical to the early ones. These are 8 distinct hand meshes, not 24 independent poses.

| Glove on the fresh squeeze | Installed block | R616 trial |
| --- | ---: | ---: |
| Left, crossing triangle pairs | 120 | 135 |
| Right, crossing triangle pairs | 124 | 147 |
| Left, index tip to first surface along +z | 59.965 mm | 35.226 mm |
| Right, index tip to first surface along +z | 60.311 mm | 30.946 mm |

At 4,786 the trial cleared the approaching left and right gloves by 19.221 and 24.084 mm. At the fresh squeeze, the middle, ring and little fingers crossed both models. The index finger also crossed the trial. Each triangle assigned to a finger had over 90% of the weight on that finger at every vertex. A right index ray met two trial surfaces. The counts depend on tessellation and the distances are along one direction. They do not score the models or estimate how far a real hand would sink in. The practical finding is that the sheet still cuts through both gloves. Correct the shape before testing it in play.

The separate room bundle is based on 0d2c56312540b2b91a78a800d1f09394bc745f3a. Trial GLB SHA-256 5a3955f5484a98ea4bda0a7feb2882e177114eeb7b1b79b1dc7898bc37a40b34, combined room list checked in memory 335e36f757e4b028694b25827806c9be0eceb1055f7b2b771958ad4784259b17, ten-file receipt 66c4ba742b804aef3bf176d61de3dee4d8ca1e09a4c6af73a06821d3bae79bdf. UNKNOWN: how this trial would look in the game. All three pictures here show the installed room.

## Reproduction record

Use [the replay guide](../../FLOWS.md#check-the-right-glove-at-the-trolley-in-both-eyes). Game 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, tree ed35208c33240d432ad8199e8d14306c26e90933, prior records 0d2c56312540b2b91a78a800d1f09394bc745f3a. Compiled assets/index-Bf7Owg16.js, SHA-256 569a1d827654c5c8bd3a527278044574b32b2ee82e6a832d82328b712043e337. HTML f89713459fc9f5e3ca2d2da3c6c7ddc1ad2908698e859c55ead82cc6b94925cb. Package of 132 files b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Every visit saw 123 requests for 122 distinct resources. These are emulated controls and browser readbacks, not measurements on real hardware.

| Visit | Issued inputs | Ending packets | Rule updates | Sound requests | Omitted canvas draws | Displays checked | Readbacks |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| early-retry | 150 | 0 | 401 | 1175 | 54 | 18 | 59 |
| late-retry | 134 | 13 | 336 | 844 | 56 | 28 | 79 |
| early-clean | 150 | 0 | 401 | 1175 | 135 | 6 | 20 |
| late-clean | 134 | 7 | 336 | 844 | 120 | 12 | 28 |
| early-held | 118 | 0 | 320 | 773 | 107 | 3 | 12 |
| late-held | 120 | 0 | 328 | 801 | 109 | 3 | 12 |

MEASURED totals: 826 packets including ending packets, 2,122 rule updates, 70 paired displays and 210 readbacks. No saved live display differed from the full frozen redraw. The main runs omit canvas draws only during the stationary wait. The short comparisons omit more draws but retain all the tested inputs and night updates up to their endpoint. No rate or latency claim follows from these runs.

| Visit | Controller packets SHA-256 | Capture program SHA-256 |
| --- | --- | --- |
| early-retry | 75e870d2453957fcb31746a5d0e8ab1c80d16df6a4b237b22f6ccbde371d9255 | cd7ffc8bc911c2dc4051560694daec8e5d5dfa9770472cca67fae6eef5183209 |
| late-retry | 5f81e1f0d96d8ea1912bd48cb596f23c6d4c53dd96a0e8cce699ec0c0c31da64 | 63f093ea8bf42334ebe364a711015ce89c7995b43e6257f627ef551cd8425878 |
| early-clean | 262cb01b1d0acda07e094a75b5517d205851da89a30fd6d17391e43ea4d99f05 | 51d204f26ede9d0bf3e0aba8257820751594ecf6a2c5933abb59a7327c5cacc5 |
| late-clean | 2da873013e3f9fc56d5c78e588caf7ab9033600c0ae6bbc7557e077b4310dd5a | b8c32421ce4335fffa7ee2f8f3749bce6b2c77b9af5b6e934b30489699219e08 |
| early-held | ad8e1793c6b8c749936286eee49c28f791ff604c339baaac5cc032db3688cdf8 | e7f4a73f21c71a77723405f259cc968201327256c5e6ad8ea8e27d98d24ccd10 |
| late-held | 80d73f8667b387d899ba216aae90a860ddb2f498b74122789af32f3920134a85 | 809ce828ca25903036a3db36fe24b11b0502586bef6c8daf0e2a8affe18f21fe |

| Visit | Compressed visit SHA-256 | Observation SHA-256 |
| --- | --- | --- |
| early-retry | 36350a01f7060ca94efbcf1fc903f452b7a6c35de2fe4b179123ef260545976b | d85175d699bbad6d51cbc8b7178b4dc9b6bdf487887d67170392afb3ece9742d |
| late-retry | 434e34c214e1e12ba9156b3e696a69431676f353283a64d5716e9eaadc8d42e9 | 29af834e5123cc139d260df391f78fa231f544e36447b92201484cfda873bf9d |
| early-clean | a8dacf3b7a312e3277d430727814dbfc7ad2da07740cba87bb84dcb6e8fdc9d3 | 2236e8a644fa96f29acaadbba8099fdb9184696a1bd6ec0d95f582275c80dd68 |
| late-clean | 02aad36a11d48f9b7f3b2fb14b016c930dbb36c39c5215325f019e2a53fbbee3 | 5d6d0c9b66bf25679d860ccd6c2360bd48724a8c365ae9483ab8602fb3158600 |
| early-held | 67a199f29dcadf67d0df0bdd9fc949a607f75457b77a88816a489a7ed583156c | 04d222f7d3ff49e9cfc68dd4c7d2fc2bedddc08cf302d3538fe98076a8dc175d |
| late-held | faa93d477c302cc57310dce67820745de6a95d23977a146347e533761b3c4ce3 | bc5737d2d4e77509b4d7dd767836277bd2619ae51b66df7031684eb54e1cb9ed |

| Wait | Original other-glove visit SHA-256 | Shared readings SHA-256 |
| --- | --- | --- |
| early | 4499dbec9e95ab71eb26b84099dab24cff3fb3ca0cb00d97fb52c0c715e2581d | 47955d29fa1d73a06cd5fc5bb2dc38738a91e0690f07a8de11120c1181a20ce9 |
| late | 13f1ccc0ec9407416e6425e7abd3b644acf7526fd4f25c729eda398ea7441e18 | d4e2e6c392d014e222519a81ecd2cfef79f388a39d72170d383d2f4e5e4ed6b5 |

Checksums: controller replay 7ce8c40b1e56e05aea4849e20e8e1ff73f245419bfcca06f6084ceec1b7c752f, rules 46a1ccd1f3f5b298742196fb1d97133715a539dc4a325618451a809de74af562, eyes e31600b88a0e6adc3163e0b1e72040d17530cb34c38fd7a48928de50f577337e, opposite hand e6cf6e48a00f5ee8de184bcb50211c2d3362351d00e978a9e3f8552597729c1f, lettering 9084c0587178d6447df53ffc5b78478270d34d76a14274b579554485f0906d4b, saved texture cb7286732f8347be3e57d93ebed8d527b95e7fb59a92a385e197b32d87ec5136, picture record b647cf4365f4fb1f1153c2ac788adedb21924f0d62b16dc20dbf86cddbfec4ee. The separate desktop client opened the office on the same compiled script with the flashlight on. Screenshot 61146ae6312aa5c24d81b298a3a10888f34710b4c75a5ee4eabf3b60ca5534b6.

The offline and browser first aim vectors differed by one Number.EPSILON in one component. The comparison checks that difference before matching the rest. A test changes the component by four times that amount and requires rejection. The opposite-hand comparison bounds pitch independently and rejects altered pitch and altered pursuit. Neither comparison writes back to the game or changes a recording.

## Next playable step

[R616](../REQUESTS.md#L1231). Have the room owner revise the isolated R616 trolley before any merge. Seat the wheels on the floor and leave finger room behind a graspable fold instead of a second solid face. Keep H9, its grip at [32.3, 0.8, 10.95] and all other furniture fixed. Test the real glove surfaces on both paths, from approach through release, not just the controller centres. Recheck the room record, the combined room list and the hide/show path. Compare the approach and grip under the flashlight and at level 3 with it off. Only then replay the two waits from the title. Match the missed and fresh squeeze, the first view out, the patrol and the late catch. Reject any change that hides a threat or shifts play. Do not move the camera or change night rules, reach, the hiding shell or lighting to help the model.
