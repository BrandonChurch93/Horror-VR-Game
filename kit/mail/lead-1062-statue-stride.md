# The Statue on the last running step

MEASURED · Dec 22, 6:32:05 AM MT · Lead 1062 · R586 · faadefd76f702defd7490e94d78a4597e0e08298

When the guard runs out of the sentry box, the Statue gets so close that its head used to disappear behind its coat and the top edge of the view. In this replay the player can now see the upper part of its head on the last running step, with the flashlight still off. The change is in the pursuer's posture, not in the guard's eyes or the room lighting.

The guard still gets caught. Waiting 36 seconds longer inside the box still gives the guard time to cross the Sculpture court and restart the recorder. The first flash belongs to the catch and does not count as advance warning. These are two emulated Quest 3 runs with the temporary model. They do not establish how long a real player has to react.

## What the player sees

- [1107 · One step before contact](../../deliver/Horror%20VR%20Game%20-%201107%20-%20Statue%20stand-in%20on%20the%20final%20running%20step%20before%20and%20now%20in%20emulated%20VR%20-%201280x2100.jpg). Compare the top two pairs at the same time with the light off. The bottom pair shows the start of the catch. The light is now on.
- [1108 · Running in the dark](../../deliver/Horror%20VR%20Game%20-%201108%20-%20Running%20toward%20the%20Statue%20stand-in%20in%20the%20dark%20in%20the%20Armour%20hall%20in%20emulated%20VR%20-%201280x2100.jpg). The same approach at steps 32701, 32716 and 32726. The earlier warnings are still there.
- [1109 · After the loss](../../deliver/Horror%20VR%20Game%20-%201109%20-%20Statue%20stand-in%20in%20the%20first%20flash%2C%20the%20dark%20and%20at%20full%20reach%20in%20emulated%20VR%20-%201280x2100.jpg). The first flash, a dark interval, then full reach. These are steps +3, +12 and +50 of the catch, not steps the guard can use to escape.

MEASURED: three 1280 × 2100 JPGs, each with three pairs of unscaled 640 × 640 eyes. The 60 px caption strips sit outside the views. No added light, cropping, interpolation or omission layers. The [picture writer](../../tools/lib/statue-stride-stills.mjs) used ordinary game draws. All three were inspected at full size. A separate check reconstructed each row and matched the shared copies. Record 71e1e1aa705109bf30ee3fd705f759b74ff7b04385d955f8e9489323c1bfcf9c.

[Preview 06](lead-991-night.md#preview-06) is the earlier silent 26-second desktop night. It has flashing lights at 13–14.5 s. It is not footage of this change.

## The change in pursuit

The [game](../../src/game/game.js) supplies the guard's body position and eye height to the [Statue rig](../../src/creatures/standins.js) only when the guard is free. The drawing code measures the angle up to the head using the figure's current position and joints. It does not use the previous rules update's range, the player's gaze direction or a room-scale headset lean.

During an unlit chase or hunt, if the guard is in front and that angle exceeds 1.13 radians, the figure straightens from its forward lean. It pivots back at the hips only as far as needed, up to a 0.45 radian back lean. These are limits of this temporary pose, not new game rules. The feet keep their path. The sleeves turn the other way at the shoulders so the long arms keep pointing down. This does not pin the fingertips in space.

The pose is recalculated, not added to the last one. The existing light hold still stops movement. Patrol, search, hiding interactions, the [VR catch alignment](lead-1061-statue-return.md#following-the-lunge), collision and catch timing are not retuned. The change is shared by the playing views. The measured pursuit pictures here are stereo, not a matching desktop encounter.

## Before contact

MEASURED: between steps 32726 and 32730, the guard looked up from 27° to 32° without a horizontal turn. The displayed gap along the room's Z axis fell from about 0.91 to 0.44 m. The reported rules range was still 1.52 m. At 32726 the two versions gave the same picture. Four steps later, the old head projection reached rows 0–44 of both eyes. The widest remaining row was the top edge. The new projection fits within rows 63–170. The picture of the room with the Statue removed is identical before and after.

At 32730 there were 8 / 7 qualifying contrast squares in the old left / right eye. None lay entirely inside the projected head. With the new posture there are 111 / 109 across the eyes, including 87 / 86 entirely inside the projected head. Sliding the grid through every alignment gives 104–112 / 105–112 across the eyes and 84–90 / 85–90 wholly inside. Both eyes clear the existing check at all 16 alignments, previously none. The light is still off. This step is one 60 Hz movement update before contact. It does not add time to the chase.

The [independent check](../../tools/lib/statue-stride-contrast.mjs) compares normal, omitted and restored RGB images at a fixed pose. It checks the restored picture against the first. A cell qualifies when the absolute change in average weighted brightness over its 4 × 4 pixels exceeds 12. The existing [signal test](../../tools/lib/statue-return-pixels.mjs) requires at least 12 such cells across the eye, an average difference of at least 16 over them and a pixel inside the head projection with an absolute change above 9 in the sum of RGB channels. The additional count of cells entirely inside the projection is not a new bar.

The [flashlight check](../../tools/lib/statue-stride-check.mjs) measures the line from the flashlight to its aim point, separately from the guard's gaze. On both running samples the wrist stays at the same angle and the unlit flashlight points 7° down. The head tilts up. At contact the head is 33° up and the game switches the beam on at a 73.19° elevation. The player never pulls the trigger during these three samples. That flash cannot have helped the guard before the catch.

## Head and coat

The projected oval is a geometric bound. A ray inside it can still meet the coat first. The [surface test](../../tools/lib/statue-stride-sweep.mjs) reconstructs the old and new poses at 32726 and 32730. Each ray is checked against the saved eye mask. The test then finds the first front-facing triangle of the skinned figure inside the outline. It compares brightness in the actual images separately, on four-pixel squares whose sixteen rays all hit the head first. No room or lighting is synthesized by this test.

MEASURED: 436 triangles on the figure, 352 of them on the head. “Head” and “Coat” count first hits. “Other” includes gaps between the analytic outline and the mesh. “Rows” and “Cells” use only first hits on the head. “Strong” counts complete cells on the head that also clear the brightness cutoff in the saved pictures. These are sample counts, not estimates of human recognition.

| Step | Version | Eye | Outline | Head | Coat | Other | Rows | Cells | Strong |
| ---: | --- | --- | ---: | ---: | ---: | ---: | --- | ---: | ---: |
| 32726 | before | left | 7,420 | 6,490 | 795 | 135 | 47–151 | 372 | 112 |
| 32726 | before | right | 7,322 | 6,357 | 831 | 134 | 47–150 | 363 | 114 |
| 32726 | now | left | 7,420 | 6,490 | 795 | 135 | 47–151 | 372 | 112 |
| 32726 | now | right | 7,322 | 6,357 | 831 | 134 | 47–150 | 363 | 114 |
| 32730 | before | left | 3,007 | 0 | 3,007 | 0 | none | 0 | 0 |
| 32730 | before | right | 2,960 | 0 | 2,960 | 0 | none | 0 | 0 |
| 32730 | now | left | 6,779 | 3,231 | 3,445 | 103 | 64–126 | 174 | 81 |
| 32730 | now | right | 6,672 | 3,083 | 3,489 | 100 | 64–125 | 168 | 82 |

The upper head is now visible on the last step. A full projection is not a fully exposed face. The coat still hides part of it. Comparison fb058823c9eab3ea51a9c8b9dbb8998000073e9bc9ee8132ae39eaaefac79f9d.

## From running to reaching

MEASURED: the [joint check](../../tools/lib/statue-stride-sweep.mjs) replays both versions on the same controller route. It finds differences during the immediate pursuit at body updates 32727, 32728, 32729, 32730, 32731. The delayed escape has no changed pose. A difference at a body update is not a new recorded camera sample.

At the final running step, the torso turns 16.79° relative to the old posture and ends at 5.33°. The head centre moves 392.1 mm relative to the old one. The shoulders shift 301.7 / 302.6 mm and the fingertips shift 301.7 / 302.6 mm. The arm direction changes 0.0989 / 0.0916° in world space. The closest hand box is 1552.8 mm from the modelled eyes. These are the creature's hands, not the player's gloves.

The angle column measures the change in the pursuit pose before the game checks for the lunge. At step 32731 that pose is replaced before drawing. The other columns use the opening pose of the existing lunge for that row. The two head columns compare travel between successive updates in mm. The next column gives the two new fingertip movements. The last column is the minimum distance from a hand box to the modelled eyes, not a ray count.

| Step | Phase | Change in torso angle (°) | Old head | New head | New fingertips | Nearest hand |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 32724 | free | 0 | – | – | – | 1774.4 |
| 32725 | free | 0 | 56.4 | 56.4 | 57.1 / 45.2 | 1662.5 |
| 32726 | free | 0 | 55.9 | 55.9 | 70.1 / 38.6 | 1562.5 |
| 32727 | free | 2.39 | 54.9 | 10.5 | 54.3 / 58.2 | 1516.2 |
| 32728 | free | 7.49 | 53.7 | 67.1 | 65.7 / 111.9 | 1528.5 |
| 32729 | free | 12.27 | 52.6 | 60.5 | 84.4 / 116.0 | 1541.6 |
| 32730 | free | 16.79 | 51.6 | 56.0 | 99.3 / 116.5 | 1552.8 |
| 32731 | catch | 20.37 | 159.8 | 241.2 | 2036.6 / 1690.5 | 434.0 |

Across the handoff into the catch the head travels 159.8 / 241.2 mm, before / now. Fingertip travel changes from 1769.7 / 1421.9 to 2036.6 / 1690.5 mm. The catch itself starts with identical poses and images, but the jump into that pose is larger for the head and both hands. That transition and the cut-off top of the head at contact remain open. Comfort on a physical headset is UNKNOWN.

In 1,224 separate synthetic rig cases, 609 changed posture and 615 stayed fixed. The largest change in fingertip direction was 0.583° and the largest shift in fingertip position was 0.659 m. Arm length was unchanged. The lit pose held for 60 updates. Five returns to ordinary movement and four resets matched. All 244 lunge poses and 2,448 comparisons of the other two creatures matched exactly. This is a range of test inputs, not a claim that every pose occurs in a normal night.

## Both eyes

MEASURED: both eyes cleared the warning check at steps 32701, 32713, 32716 and 32726 in both games, and at 32730 only in the new one. Of the 15 running and catch samples from 32726 through +84, the only changed normal view is 32730. Contact at 32731 and all subsequent sampled frames agree with the previous game. Values below are left / right. Rows are inclusive from zero, head pixels describe projection and “inside” counts qualifying squares fully inside it. “Eye” and “mean” use all qualifying squares in that eye.

| Version | Step | Beam | Rows | Head pixels | Inside | Eye | Mean | Test |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| before | 32730 | off | 0–44 / 0–44 | 3,007 / 2,960 | 0 / 0 | 8 / 7 | 43.5 / 47.8 | low contrast / low contrast |
| now | 32726 | off | 46–165 / 46–165 | 7,420 / 7,322 | 119 / 120 | 141 / 139 | 26.7 / 25.7 | signal / signal |
| now | 32730 | off | 63–170 / 63–170 | 6,779 / 6,672 | 87 / 86 | 111 / 109 | 30.8 / 28.8 | signal / signal |
| now | contact | on | 0–108 / 0–108 | 9,106 / 8,958 | 498 / 493 | 10,518 / 11,758 | 46.7 / 48.5 | signal / signal |
| now | +3 | on | 0–100 / 0–100 | 8,309 / 8,198 | 458 / 460 | 12,168 / 13,561 | 49.7 / 50.6 | signal / signal |
| now | +6 | on | 0–111 / 0–111 | 8,756 / 8,687 | 487 / 490 | 13,692 / 14,771 | 50.5 / 50.4 | signal / signal |
| now | +12 | off | 0–121 / 0–121 | 9,763 / 9,758 | 16 / 19 | 309 / 400 | 25.6 / 24.5 | signal / signal |
| now | +15 | on | 0–137 / 0–137 | 12,743 / 12,740 | 711 / 706 | 15,720 / 15,584 | 44.7 / 43.8 | signal / signal |
| now | +18 | off | 0–142 / 0–142 | 13,402 / 13,395 | 28 / 30 | 274 / 411 | 24.1 / 23.9 | signal / signal |
| now | +24 | on | 0–241 / 0–241 | 32,132 / 32,122 | 1,805 / 1,849 | 12,793 / 12,555 | 39.6 / 36.5 | signal / signal |
| now | +32 | on | 0–407 / 0–407 | 98,458 / 98,282 | 5,991 / 5,980 | 10,265 / 9,598 | 83.3 / 85.1 | signal / signal |
| now | +36 | off | 0–445 / 0–445 | 123,185 / 123,357 | 474 / 471 | 553 / 615 | 13.9 / 14.1 | low contrast / low contrast |
| now | +42 | on | 0–609 / 0–609 | 261,432 / 261,510 | 15,881 / 15,889 | 17,806 / 18,004 | 169.3 / 168.0 | signal / signal |
| now | +50 | on | 0–630 / 0–630 | 338,399 / 333,221 | 20,733 / 20,342 | 24,022 / 23,719 | 186.1 / 186.4 | signal / signal |
| now | +72 | on | 0–630 / 0–630 | 338,399 / 333,221 | 20,733 / 20,342 | 24,022 / 23,719 | 186.1 / 186.4 | signal / signal |
| now | +84 | on | 0–630 / 0–630 | 338,399 / 333,221 | 20,733 / 20,342 | 24,022 / 23,719 | 186.1 / 186.4 | signal / signal |

The sampled catch offsets that clear the paired test are +0, +3, +6, +12, +15, +18, +24, +32, +42, +50, +72, +84. Below the test: +36. The head touches an edge at +0, +3, +6, +12, +15, +18, +24, +32, +36, +42, +50, +72, +84. At +36, mean differences of 13.9 / 14.1 still fall short. These are simulation steps, not headset frame rates. The new running pose does not fix the clipped or dim parts of the catch.

The closest sampled part is 90.78 mm from the left eye at end-50. Neither eye is inside the stand-in. The near plane does not cut a sampled part on 4,320 rays in 15 immediate groups or 8,352 rays in 29 delayed groups. Touching the top of the image is a different failure from the camera cutting through a surface.

## The two runs

MEASURED: [the same controller inputs](lead-1060-sentry-exit.md#the-same-two-departures) start at the title on Night 1, seed 19. No teleport, loaded checkpoint, placed patrol or forced outcome. Workshop and Armour hall repairs finish at 222.75 and 343.5 seconds. The recorder fails at 532.25. Both runs use the left grip on the inner handle and the right glove for the flashlight. The 149 mm hold keeps the guard hidden and 151 mm sends one request. All times are simulation seconds.

- Rush: start leaving at 543, free at 543.75. Sprint 6 m in 90 moving steps. The Statue hunts at 544.5 and catches the guard at 545.5. Scream requested on contact, hit scheduled 0.82 s later. First sampled full reach +50. Black at +85 and +120. One report at +180 and +240: “Night 1: The Statue caught you at 4:32 AM, with 2 of 3 faults fixed.”
- Wait: start leaving at 579, free at 579.75. After 713 moving steps the guard reaches the recorder. The button turns green at 602.5, with all three jobs fixed. Camera 4 and Camera 5 work. Stop at 606.25. This is not a dawn check. All 29 sampled views matched the earlier escape.
- The [Camera 5 refresh](lead-1057-return.md#what-changed-on-camera-5) at 36327 changed 763 / 705 pixels between samples without a projected head. The omitted and restored images agree. Do not count this as a sighting.
- Four additional [input replays](../../tools/lib/return-xr-trace.mjs), not browser visits: turning on the light at the first moving step delays the Statue catch to 546. Waiting only 24 seconds leads to a Listener catch at 579.75. A 5 mm press leaves the recorder broken. Staying there after the full repair ends in a Statue catch at 679.25. A long wait is not a guarantee of safety.

### Why the trigger alone was not enough

MEASURED in the separate trigger-only input replay: with the light on and the same fixed wrist, the Statue stays in place for seven rules updates from 544.25 through 545.75 s. The guard keeps running. At the last successful update the Statue is 20.62° off the beam axis. At 546 s it is 29.72° off that axis, outside the 25° half-angle. The light is still on. The Statue moves and the guard loses at that same update, half a second later than on the unlit run.

The [simulation](../../src/sim/night.js) checks the light before the Statue moves. The [replay](../../tools/lib/statue-stride-check.mjs) therefore compares the guard's current position with the Statue's preceding position. At the miss their horizontal separation before the creature steps is 1.60 m. The test uses the guard's horizontal coordinates and the wrist's direction and height, just as the rules do. It does not measure brightness at the rendered lamp or assume that turning the head steers the beam.

## Reproduction record

Follow the [replay guide](../../FLOWS.md#last-running-step-before-the-statue-catch). The [recorder](../../tools/lib/statue-stride-live.mjs) reused only exact earlier image bytes. Stored and reused numbers refer to lossless files, not views. The workspace has the original recordings. A fresh clone alone cannot read them.

| Route | Live packets | Tail | Rule updates | Pairs | Draws | Stored | Reused | Faults rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 949 | 16 | 2,183 | 32 | 88 | 2 | 57 | 32 |
| wait | 1,069 | 0 | 2,426 | 29 | 87 | 0 | 32 | 14 |

MEASURED: 2,018 live packets, 2,034 including the held loss sequence, 4,609 rules updates, 69,119 body steps, 61 stereo samples and 175 draws. The [comparison](../../tools/lib/statue-stride-check.mjs) rejected 46 deliberately damaged copies. The two visits made 242 requests in total, with no failures, blocked requests or page errors in the saved records. Audio events and timing matched. Playback was not checked.

- Game faadefd76f702defd7490e94d78a4597e0e08298, tree 1cc49ae25b6097446038d932c7a670598897c3b9, parent 46c10f4851a0d41ed5fc1477f08db8019ca05b5a. Earlier game 56f06c8e38633a698564ca41e527f3b6e8b6d6dc. Only src/creatures/standins.js and src/game/game.js changed. Isolated and installed reports match. Package of 130 files, manifest cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730, script 44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- 18/18 board checks. The existing rigid alignment check covered 32,508 cases. Five Film frames matched in reverse order and on a fresh page, and against ten previous records. Browser smoke passed. The desktop game opened the office: night office 12:05 AM 119 replies 1280 720. Frame record 9af454723612cd70c73f0aa33ebe55c60bf1ac6d61ba7ea2c11268fab71c0f23, client picture c8922f7b738cf521d22586f28119cbf738bc9f3e9219206297740530222e913d.
- rush: visit f10c4bdd57524855bc4ff1426a764e6a71df2f2e2507737e7ebf05aa943ce2ac. Observations be666b13fa9c10edabcfbd017893f378ea63e1370c90a533f9b53a6b456f2981. Earlier visit 729610e73c771cd9da679b286d2813e7fa0a8215d99ed7436b8b4b7b8c73a281. Live controls e46a7650f96591de7203cbf9fc59ca7e06c9af99e564e3b1a43dce54d3b5bb8c. Rule updates 57d097582caa7aa87778ccfc053fb7efa1beeff074746db2764ef66285160e3f. Sound and game events bd823ca51d378d0c0042ceb7e98e9ab9c8dbd02a0cfb4e6ce7f6c168b7599caa.
- wait: visit d334018d9a0e05e939ff9eb67b9f05043ef4f22125eb5a0496d9c3ca7e04e245. Observations 54334f4b8e185d1d96e463acec19fcc8a1184d45ac6b3abf9be1d51214ac74af. Earlier visit 8f0e4ad5ac03724566bd0eece6e94d1ecf06fc2fdd468155c8d62a1117219f1f. Live controls 1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a. Rule updates f83d668b026cb3ad212c27b71784ccda03104c598b3f391fe04df5f313b02765. Sound and game events f583eea69bce5ab16dcc3a6e15e53199b92d880b9ed877119675cc77bc60f687.
- Matched visits 42d111c42f9bf5289a530c83f9a6da6e5935617eb6c0c33ce9d497a8f470337c. Original count eb09266f083ac6f86967e0095fba900ccae05b11b33398aebc2032e950e68b56. Independent count a0f1003865ba9ddf727c1fb3763743021d9b6724f2e67969c3618cdcdffe0fda. Joint cases 96c55f3646bd4d359dc64ca6a848418f3660038a61b1e4e9660afc218458a7f0. Joint routes bd979f39d8d15b4b8238c907aadcd2183a1fcf18c0c03a271c969ebd507a8857. Acceptance 047c2a7e383b4b8fe117ac04fc1afa855165c3fe925aed8fe580c8609747aa07. Evidence seal 46997ed0f96969503d710ac6d1686ff575564d7444ba52cdbdcd2c02b593eddd.
- Reversible storage: 1,652 retired templates, 1,036 inactive scripts, 377 drafts, six detached JPG copies, 109 sets in two frozen checkouts and four retired staging copies verified. Keep originals, bases, catalogs and restore tools. Records 0a9b4860b928e8e48500ce91235c5382e4e40ba2b01c9173632dd764a500b282, 76b60a79c87087ccac556b7bc18596c377ce2924decddbff17119a0700ec6bfa, 954bfa53e0ee7a6ceeae390b72e1b31497824b15ff6b410505ee68d7359d02ed, b0dbd5e1ab8df6c189b7161f79a51d8817fdc953619316b20154dc2cb29fb153, fabcbe9efe66b11f46f62f35e34df5a977c9946e901a3e6332b92b0fb6fccbf7, 0d849799c7b6e0409c1d584824bf603295a487378a346bd697ffac00f4874132.
- Timed jobs through status 54. Minimum sampled free 2,108,324 KiB. Nonzero exits 444readyStride (1). No repeat of an intact visit.

## Next playable step

R587: on the immediate departure, can the guard hold the Statue in the flashlight long enough to run past it? Pulling the trigger while leaving the wrist down buys only half a second in the input replay. Try a deliberate wrist turn with the same stick route, then a turn away. Check that light actually reaches the Statue, that its feet and posture hold while lit, and which creature, if any, catches the guard. Compare the early loss and delayed escape. Use the existing controls, not a forced light, moved camera, scripted enemy or altered hunt. Run the inputs first and record only distinct playable outcomes.
