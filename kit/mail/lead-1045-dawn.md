# Facing the Statue after the last repair

Dec 21, 6:43:50 PM MT. Job 427, lead 1045, R564–565. Rough Phase 5. MEASURED in Quest 3 emulation: the guard got through the night twice, with one hide, all three repairs and no bumps. The third run used the same route and fixed the same recorder. The flashlight stayed on but the wrist stayed sideways during a right turn. The Statue caught the guard at 5:13 AM.

This is a check of the existing game, not a release. It extends the [Storage escape](lead-1044-valve.md#back-to-the-valve) through the last two repairs and back to the title. The emulator does not tell us how the controller feels in a real hand.

## What the player sees

All rows come from the first, unmodified draw at the named instant. Left eye on the left. No crop, brightening or removal of a creature in the pictures. The labels sit above the two eyes.

- [1046: the alarm, Enter and the outage](../../deliver/Horror%20VR%20Game%20-%201046%20-%20Motion%20sensor%20alert%2C%20the%20final%20keypad%20press%20and%20the%20camera%20outage%20in%20emulated%20VR%20-%201280x2100.jpg). The tablet says the motion sensor in Armour hall has failed. The left hand is on Enter with half a second left. The next fault takes Camera 1 offline.
- [1047: the Statue by the front doors](../../deliver/Horror%20VR%20Game%20-%201047%20-%20Statue%20stand-in%20by%20the%20Lobby%20doors%20before%20and%20after%20the%20flashlight%20comes%20on%20in%20emulated%20VR%20-%201280x2100.jpg). Look just right of the doors in the top row. The outline is hard to pick out. The light comes on seven movement steps later. The guard moves past while keeping the beam on the Statue.
- [1048: turning to the recorder](../../deliver/Horror%20VR%20Game%20-%201048%20-%20Recorder%20instruction%20at%20the%20edge%2C%20left%20hand%20on%20Restart%20and%20the%20restored%20Lobby%20camera%20in%20emulated%20VR%20-%201280x2100.jpg). The last letters run out of the picture on the right. The instruction is back in view at the button. After the repair the Lobby returns to the tablet.
- [1049: caught or safe](../../deliver/Horror%20VR%20Game%20-%201049%20-%20Statue%20catch%20with%20a%20fixed%20wrist%20and%20the%20turn%20that%20reaches%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg). The top row is 36 movement steps into the catch, not the instant of collision. The middle row is the same room in the other run, facing the Statue. The bottom row shows the chain on the floor at dawn.

## Three repairs from the title

MEASURED. A fresh visit for each run, seed 666. The inputs were fixed before starting. The visits made no use of a saved game, a move to a chosen room, forced repairs or a shortened clock. The first 282 input readings and 620 rules callbacks of the original route match the [earlier fully drawn trip](lead-1044-valve.md#reproduction-record). The ordinary valve image at reading 249, movement step 7,917, also matches.

| Fault | Broke at (s) | Action | Work counts | Fixed at (s) |
| --- | ---: | --- | ---: | ---: |
| Burst pipe in Storage | 26 | Hide in the hollow tree, leave with a fresh grip, go back and turn the valve | 24 | 131.75 |
| Motion sensor in Armour hall | 294.5 | Press 1, 5, 9, then Enter with the left hand | 16 | 324.5 |
| Cameras in the Security office | 533.25 | Keep the right flashlight aimed back at the Statue while holding Restart with the left hand | 32 | 625 |

The tree reached the hidden state at 43.5 s. The exit began at 62.75 s and movement was free at 63.5 s. The guard reached Armour hall through the Loading dock and Service corridor. These are the actual sensor key parts. No trigger or grip press was needed for the fingertip contacts. A depth of 5 mm did not push the keys. The last column measures the part's motion, not how far the finger travelled.

| Key | Finger relative to resting face (mm) | Accepted counts (s) | Key travel (mm) |
| --- | --- | --- | ---: |
| 1 | -22 / 5 / 10 | 320, 320.25, 320.5, 320.75 | 1.633333 |
| 5 | -22 / 5 / 10 | 321.25, 321.5, 321.75, 322 | 1.633333 |
| 9 | -22 / 5 / 10 | 322.5, 322.75, 323, 323.25 | 1.633333 |
| enter | -22 / 5 / 10 | 323.75, 324, 324.25, 324.5 | 1.333333 |

The guard went back to Storage before the last fault. On the way out, half stick took the guard past the [stacked chairs](lead-1044-valve.md#chairs-in-the-service-corridor) without a knock. The game requested the Listener warning at 591.5 s. The recorded slowdown followed at 592.5 s. This is an event check, not evidence a person heard it. Sound was off.

The first rules reading with the Statue in the beam was at 609.25 s. At the recorder, the left fingertip at 5 mm at 617 s earned no work. An 8 mm hold earned 32 consecutive quarter-second counts from 617.25 to 625 s. The signal went green and the camera outage ended. The thumbsticks and controller buttons stayed released during those counts.

## Camera 1 came back

MEASURED on the live tablet. The sensor showed at 297 s and cleared by the 327 s sample. With the recorder down, the feed draw count stayed at five through three readings and the tablet showed “No picture. The camera server is down.” On the first lift after repair, at 625.75 s, the count advanced to six. The tablet was still outside the frame in part. At 626.25 s it was entirely inside both eyes and said “Nothing broken right now.”

The ordinary image at 626.25 s matched two forced camera updates and the corresponding image on each of the two other runs, which had no forced updates. RGB SHA-256: 21f53f8c308212b2fade50d8e7c9b5d16b8b08789160acca05e866ff417d7c6b. Counts of seven and eight in the first recording belong to the test redraws only.

## A turn that keeps the beam on target

MEASURED. The first 1,006 readings and 2,507 rules callbacks agreed across the three visits through lowering the tablet. Reading numbers are zero-based. Comparison excludes capture bookkeeping, compares time relative to the start and accounts for the two extra camera redraws separately. The two turn runs also had identical images of the cut-off words, the restored feed and the lowered tablet.

- **No turn (press).** Keep looking at the recorder, wrist 80° to the side. The beam held the Statue for 443 game updates from 609.25 through 719.75 s. The guard won. This is the control, not a recommendation to hold that pose.
- **Turn and straighten the wrist (center).** Use the right stick for an 80° turn over 55 movement steps while bringing the wrist back to neutral. The beam stayed on the Statue. The ending, events and repair report matched the first win. The turn did not move the guard's feet.
- **Turn without straightening the wrist (fixed).** The stick input was the same, but the wrist remained 80° to the side. At 626.75 s the beam was still within the 25° half-angle. At 627 s it missed. The Statue caught the guard before the planned turn could finish. The loss was not a switch-off or an unrepaired job.

The readings use the direction supplied to the rules and the Statue's position **before** it moved. Comparing the beam to the position after the lunge would reverse cause and effect. The checker also measures the flashlight drawn in the hand against the interpolated body pose.

| Turn | Time (s) | Body (°) | Wrist (°) | Beam (°) | Miss angle (°) | Held | Before (m) | After (m) |
| --- | ---: | ---: | ---: | ---: | ---: | --- | ---: | ---: |
| center | 626.75 | -51 | -61.250001 | -112.25 | 1.988305 | yes | 1.948686 | 1.948686 |
| center | 627 | -73.5 | -38.749999 | -112.249998 | 1.988307 | yes | 1.948686 | 1.948686 |
| center | 627.25 | -96 | -16.249999 | -112.25 | 1.988305 | yes | 1.948686 | 1.948686 |
| center | 627.5 | -110 | 0 | -110 | 4.238305 | yes | 1.948686 | 1.948686 |
| center | 719.75 | -110 | 0 | -110 | 4.238305 | yes | 1.948686 | 1.948686 |
| fixed | 626.75 | -51 | -80.000003 | -131.000004 | 16.761699 | yes | 1.948686 | 1.948686 |
| fixed | 627 | -73.5 | -80.000003 | -153.500004 | 39.261699 | no | 1.948686 | 1.1258 |

The winning visits reached the last game update at 719.75 s, movement step 43,186. They show the chain drop, the dawn message, fade and return to the title. In the losing visit the first sampled black frame was at catch step 85, with the title back at 180. The two night reports read:

- “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”
- “Night 1: The Statue caught you at 5:13 AM, with 3 of 3 faults fixed.”

## The recorder instruction clips

MEASURED. One of the 257 prompt readings on the press route put part of the board outside both eyes. The same thing occurred on both turn visits. At reading 953, 616 s, the board still faced −82.5° while the guard faced −52.5°. That 30° difference is below the 35° [turn threshold](../../src/xr/words.js#L137). At reading 954, after a further turn, the board moved and the whole line was back in view.

| Reading | Look (°) | Board (°) | Right extent, left / right | Rightmost bright letter pixel, left / right | Rows touching right eye edge |
| ---: | ---: | ---: | --- | --- | ---: |
| 952 | -60 | -82.5 | 0.96 / 0.927 | 587 / 566 | 0 |
| 953 | -52.5 | -82.5 | 1.095 / 1.058 | 638 / 639 | 10 |
| 954 | -45 | -45 | 0.686 / 0.66 | 421 / 404 | 0 |

An extent beyond 1 is outside the view. The board includes empty margins, so the [checker](../../tools/lib/tree-xr-dawn-check.mjs) also measures the bright lettering against the dark wall in the three saved views. Both eyes are 640 pixels across, indexed 0–639. Ten rows of lettering hit column 639 on the right. The board's text-layout flag said the words fit on the board; it did not check if the board fit in the eyes.

## Visibility in both eyes

MEASURED. Each row compares an ordinary stereo draw with a second draw made at the same pose without the Statue stand-in and then restores the first image exactly. A change can include a shadow. The [existing contrast test](../../tools/lib/xr-booth-meter.mjs#L85) counts 4 × 4 cells with a change in mean brightness over 12. It needs at least 12 cells with a mean difference of at least 16, independently in each eye. The threshold was not lowered.

| Route | Sample | Rules time (s) | Catch step | Light switch | Held by rules | Cells L / R | Mean L / R | Clears L / R |
| --- | --- | ---: | ---: | --- | --- | --- | --- | --- |
| press | approach | 609 | – | off | no | 8 / 7 | 26.3 / 28.4 | no / no |
| press | beam-on | 609 | – | on | no | 401 / 372 | 75.5 / 74.9 | yes / yes |
| press | closing-in | 610.5 | – | on | yes | 825 / 779 | 79.1 / 78.2 | yes / yes |
| press | crossing | 611.75 | – | on | yes | 1452 / 1316 | 85 / 82.3 | yes / yes |
| press | turning | 612.75 | – | on | yes | 1940 / 1554 | 103.6 / 99.7 | yes / yes |
| press | stop-at-third | 614.75 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| press | face-recorder | 616.25 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| press | restart-16 | 621 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| center | edge | 616 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| center | looking-right | 626.75 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| center | last-safe | 626.75 | – | on | yes | 857 / 1225 | 59.9 / 70.6 | yes / yes |
| center | stopped | 627 | – | on | yes | 2078 / 2341 | 58.6 / 57.9 | yes / yes |
| center | at-target | 627.25 | – | on | yes | 1711 / 1604 | 49.8 / 49.8 | yes / yes |
| center | straight | 628.25 | – | on | yes | 1691 / 1641 | 52.8 / 51.5 | yes / yes |
| center | last-second | 719.25 | – | on | yes | 1691 / 1641 | 52.8 / 51.5 | yes / yes |
| fixed | looking-right | 626.75 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| fixed | last-safe | 626.75 | – | on | yes | 0 / 0 | 0 / 0 | no / no |
| fixed | caught | 627 | 0 | on | no | 700 / 653 | 50.7 / 57.8 | yes / yes |
| fixed | lunge | 627 | 6 | on | no | 272 / 491 | 43.8 / 41 | yes / yes |
| fixed | impact | 627 | 18 | on | no | 0 / 25 | 0 / 16.3 | no / yes |

The dark Lobby approach fails in both eyes. Seven movement steps later the beam is visible and the test passes, but the next rules reading has not yet happened. These two pictures are not a same-pose lighting trial. The count also falls to zero when the guard faces the recorder instead of the Statue. Do not treat the off-screen rows as proof that the actor vanished. The last safe sample of the fixed-wrist turn and the left eye at impact need their own checks; a successful game ending is not a visibility pass.

A separate map check at the office corner found a clear line from the guard and two blocked sight-map samples along the line from the displayed flashlight to the Statue at the restored tablet. That two-dimensional check does not establish a visible shadow or a light leak. Do not change how the game holds the Statue without a matching picture test.

## Reproduction record

MEASURED. See the [commands and capture limits](../../FLOWS.md#three-repairs-and-the-last-flashlight-turn). Game d9d7629dde5a469fff0023dd55ec667279d313fd, tree 450e5adc7669e662aced7388a6092aabd4035a42, unchanged from [the cloth repair](lead-1043-fold.md#cloth-and-wood). Previous records d5c918695b5c8922630b8134e1e4a7ff77c33042. Chromium 159.0.8154.6, original SwiftShader renderer, IWER 2.9.2, Quest 3 emulation. The 130-file build has manifest 7869fd81bc06822c41b35ee0486d3b6d5cd57a50e50b47ea1afb1a134598b238, JavaScript be7854c6ce44b34001f8e10ea0bf53ccc2eab18a2b101b08673dc4534ac3a41b. Requests checked against the compiled files. No browser errors, blocked or failed requests.

| Route | Inputs used | Closing inputs | Rules callbacks | Stereo samples | Draws including diagnostics | Requests | Distinct files | Ending |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| press | 1,100 | 10 | 2,880 | 42 | 60 | 121 | 120 | dawn |
| center | 1,110 | 10 | 2,880 | 16 | 30 | 121 | 120 | dawn |
| fixed | 1,012 | 9 | 2,509 | 14 | 24 | 121 | 120 | caught |

All game inputs, offscreen passes and rules events were kept. Canvas colour draws were suppressed on unsaved packets, not on the sampled images. The first run issued 5,036 offscreen draws during the counted input packets. This is neither continuous footage nor a hardware speed or comfort test. No failed render. Six corrupted copies in the centre check and five in the fixed check were rejected, including altered steering, beam direction, drawn aim, light state, feed, grip and blackout data.

The first turn check had assumed the last pre-dawn sample was the same on two different schedules. It is step 43,171 (719.5 s) before a 30-step final packet without the turn and 43,166 (719.25 s) before a 35-step packet with it. Both reach the same dawn. Corrected the checker to use each packet width, not a tolerance or a game change. Reused the original visits. The first and last checks of the no-turn route returned the same digest.

SHA-256 of the local evidence, not additional files to install:

- Earlier fully drawn valve visit: 807a62ae2834cbb229c154272882e62e1a4440e42d8fe7c1723a5cdbd14ee794. Shared valve RGB: 9f9cb201892a49908c3b6cfd38e8e3ce06ff0a18d571ea43600a4f64bf3b8b18.
- Common player readings: 41aa3b446c850ebd8319739842213fd5ec5d3e94cf38660f4550d781ffc88e63. Common rules callbacks: 34b70c7dec50460dde9bef718811cf25808301c842cc8f73fc14ace31a574930.
- press: 56923c118b06a9645d2b16ec76cf9f5393f691b6b23954a1ae6d47baa800cf8c (visit), 50434d472c39fdefefab9ab077e0f58d1b40f98caca2e023119018751637da72 (observations), 20394590a1eb91bd827c25b977504a51740a7f5d580a6f78e4b5c74b361f8e1a (full input list).
- center: 6ac10bb0018c2d4f3828c626eee2726a7533ef9f1300c74edd0bc03d098f5b8e (visit), e78be00b150f102357a03d494f5c53b10eeb27a53c87ee525938c67eaefc09f7 (observations), f05aac80412d8f641bb8d942d69aa02f5887f4797b427183be22cf9ed5d0d209 (full input list).
- fixed: 21a788f693a8126ee3e972f1eb5cc503943645362e0b207293cebc2c0488679d (visit), d19a1f87112915216610662b2fcaba283364708b51985b7152edc37c939682a2 (observations), 3b602f948fe62fc8a1265dc4c52b752b8e26cb43312cd6e862958fe6c7e5836f (full input list).
- Controller comparison: ea298fc10ef1bcac11eacbb9299b6d7aebf04f8379a4419b6621397c9e81be29. Complete first visit check: 592d9db45a32b0998175c743fa07503b9633e539937de390667245966f32565d. Turn comparison: 9892eb267b070b86aa1c2188cedd41d9a74b5f69da1a9cf425c37ff04f3bb1ca. Picture record: b13bf5ffb3bb0706b972ac9966166f3a2882ea38cfeb8c671058b0b33e3369d4.

## Next playable step

First fix the cut-off recorder instruction on the approach. Start with the three saved readings, verify the text and margins in each eye, then check that a hand, the tablet or a creature is not covered. Keep the hiding prompts and large boards unchanged. Preserve these baseline checks for the original game.

Check the Statue against the same empty Lobby patch with the switch off, then the light on, at a fixed pose. Keep the window light and the working darkness level. Do not brighten the whole museum, change the Statue rules or hide an in-view creature. The physical Quest, signed-out access and final creature art are still unverified here.
