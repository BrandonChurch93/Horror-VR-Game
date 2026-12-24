# R646: why sliding the Storage instruction failed

Dec 23, 7:10:08 PM MT. Job 493, lead 1111. MEASURED in a Quest 3 emulator on a managed T4. Rejected VR 551. Moving the first line kept the Storage instruction in both eyes on 79 of 79 sampled grips instead of 59, but it crossed the wheel in the right eye in three views. The countdown and Listener catch were unchanged. The playable game has not changed. The original clipping is still open.

## What changed

At the burst pipe, keep turning the wheel and look over your right shoulder. In the [old view](lead-1110-glance.md#two-problems-at-the-valve) the first letters of “Turn the wheel valve” fell off the left edge. Moving the whole instruction earlier had made the countdown narrower in projection. VR 551 leaves the board, the lettering size and the line with the seconds where they were.

In the [isolated trial](../../tools/lib/valve-ink.fixture.patch), the game checked both ends of the first line against both eyes. It moved that line inward on its texture without moving the board or steering the player. This applied only to the two-line J4 prompt. The trial used a 0.97 inner screen limit, steps of eight texture pixels, a maximum shift of 96 and a 16-pixel texture margin. When no movement was needed, or the two demands conflicted, the original position won. The patch is a test fixture, not installed game code.

## Pictures

- [1281: flashlight on, tablet raised](../../deliver/Horror%20VR%20Game%20-%201281%20-%20Storage%20valve%20instruction%20in%20the%20game%20and%20the%20rejected%20VR%20trial%20-%201280x1400.jpg). The left glove holds the valve and the timer says 3.3 s. At step 7137, the first bright point projects to x = -0.732 / -23.42 pixels on the current build and 35.12 / 13.376 in the trial, left / right eye. Width 640 pixels per eye.
- [1282: other glove, no tablet](../../deliver/Horror%20VR%20Game%20-%201282%20-%20Where%20the%20instruction%20crosses%20the%20wheel%20in%20the%20rejected%20VR%20trial%20-%201280x2100.jpg). At 7203, with the flashlight off and 2.0 s displayed, x = -2.819 / -14.259 on the current build and 17.162 / 6.266 in the trial. Each 320-pixel eye is doubled without smoothing. The separate bottom row enlarges a 40 × 40 right-eye crop 16 times. Beside it, blue marks the rim and orange marks its 21 changed pixels.
- [1283: the Listener closes in](../../deliver/Horror%20VR%20Game%20-%201283%20-%20Tablet%20covering%20the%20red%20light%20and%20the%20Listener%20closing%20in%20during%20the%20VR%20trial%20-%201280x2100.jpg). At 7212 the tablet covers the red signal. At 7242 the light is visible on the left and the Listener is coming from the right. At 7272 the timer shows 1.0 s. The player has not let go. Width 640 pixels per eye.

[These sheets](../../tools/lib/valve-ink-stills.mjs) use seven complete live stereo draws, with no exposure adjustment. The only crop and diagnostic map are in the separate inset. Captions are outside the images. Checked source readbacks, crop coordinates, captions, decoded JPEG rows and sent pixels. Picture record b893768b2c9037b36580b357d20ab546f06944b53833ad4d5731737d5ad8b343.

## Checking the result

MEASURED: same seed 666, same input programs, 13 visits, 3,435 input packets, 76,356 body steps, 5,094 rules callbacks, 229 camera updates and 138 sampled stereo poses. No skipped turn, forced camera or relocated actor. Every input, player and actor record, board transform, camera history, grip, release and catch matched. Of 1,024 live and diagnostic draws, 924 matched and 100 changed. All 432 draws without the lettering matched. Live view changes: 20 of 138; 118 identical. Only 0 of the changed live samples were not already clipped. The swapped control at 7203 was already clear and did not change.

The [paired comparison](../../tools/lib/valve-ink-evidence.mjs) reads the original and trial lettering textures, including the outlines. For each change, shifting the original top row by its measured offset had to reproduce every channel. The lower row and its projected countdown had to match. Observed offsets in texture pixels: 88, 96. In the original, 17,535 bright texture samples fell outside the eyes, spread over 20 pairs. The trial lost none. Texture samples are not screen pixels.

Of 50,077 changed display pixels, the only newly affected control was the rim. No new change on the timer, Listener, red light, camera picture, repair strip or buttons. Fourteen altered copies failed at their specific assertions. Separate checks caught a changed countdown, distorted glyph, edge cut and corrupted high-resolution measurement. The false catch first tripped the grip count. Both checks remain, with the specific one first.

### Where the letter crosses the wheel

At 7203 the last letter crosses the right-eye rim on three paths: left grip, left grip with the tablet sequence, and right grip. Each has the same 21 changed live pixels at x = 115–117 and y = 152–159. Comparing the wheel-removal redraws as well gives 26 differences per path, not 26 additional live pixels. Nine pixels dropped below the strong contrast threshold in each view: 760 to 751 twice, 708 to 699 once. No rim pixel lost all contribution. Neither the left eye nor the swapped control had this new overlap.

The normal acceptance check exited 1 at “new obstruction”. A second check exited 1 at “protected left 7203”; left names the grip path, not the affected eye. The six flags are two measurements of the same three overlaps. The [independent replay](../../tools/lib/valve-ink-rim.mjs) reproduced the failed comparison from the raw draws, including the exact locations. A successful replay of a failure is not an acceptance.

MEASURED geometry only: project each original letter sample in that right eye at every integer offset from 0 to 96. The bright fill alone would fit without touching the rim at 66–77. Including the outline, the first shift that clears the edge is 74, but the last that clears the wheel is 70. None meets both conditions in this projection. The sweep does not simulate filtering or a different head angle. Do not tune another sideways offset from the fill alone.

At step 7242, the beam view still has 1,721 / 1,698 strong changed pixels around the Listener's head, 6,288 / 4,488 on the rim, and 717 / 1,233 red pixels in the warning area. The enemy, wheel, red light and uncut words register together in 14 held samples. These are selected poses, not a visibility or player-success rate. The timer at 7290 reads 0.8 s. The last rule callback at 121.5 s credits 5.5 of 6 s and records the Listener catch at 7291, J4 still open. The rounded display is not a count of work remaining at impact.

### When only the seconds change

MEASURED: for each of the four grip and tablet combinations, the head and board stayed still across 59 controller records from 6990 to 7164. The wheel kept turning. There were 13 countdown readings, but only four saved views per combination. Those show 4.5, 4.5, 3.3 and 2.8 s. On those samples the first line retained identical pixels in its texture and identical projected bounds as the timer changed. In 4 of four combinations the set of screen pixels affected by that line also stayed identical in both eyes. The clock textures matched the original. Each of four deliberately displaced copies of one eye failed the check. This does not measure the motion between captures or comfort on a headset.

## Still open

At 7167 the prompt still changes 106 / 164 pixels of the tablet's repair strip. At 7212 the tablet itself blocks all 517 / 899 red pixels in the beam view. In the lower-resolution other-hand tablet control, the words still remove 18 / 21 red pixels. The trial does not fix those pre-existing overlaps. A separate 7.5 s wait loses the grip before the tablet covers the Listener. Do not count that as a view of the active repair. R506 stays open.

The empty rail in the Lobby still refuses hiding. When the tablet starts down, “Cloakroom rail: rail empty.” changes 626 / 826 pixels of the Camera 1 picture area at 535. At 536 the warning still changes 404 / 481 picture pixels and also crosses buttons 1–6 in the left eye and 1–7 in the right, changing 76 / 143 pixels in the button row. No overlap with these faces or the strip from 537 through 550. The tablet disappears at 551. The notice remains through 590 and expires at 591. An independent ray check of both eyes at each of the 16 lowering steps matched the projected face counts on each game. These are areas of the tablet, not a claim that every affected numeral is unreadable.

UNKNOWN: real headset legibility, comfort and whether the player sees the Listener quickly enough.

## Cloud check

MEASURED: one managed T4. App ap-1lHrAsAHfHvl9HWLlZkOd9, call fc-01MAJW7B37G2F9YGAMNJGK1Q8G. Chromium 140.0.7339.16, ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The representative WebGL2 readback and first game view at 440 passed before the rest. The [probe](../../tools/cloud/glance_probe.py) committed the entries in horror-vr-ink-493, receipt /d50d30af26ea7ed35e692013ba307c39addd4607/receipt.json, SHA-256 af5816f076cb2b806c061b49e1d0f33eb596a2a1b5335779622d0680388f7ac2. The [result reader](../../tools/cloud/glance_result.py) recovered 659 entries from the original function call and verified them. The app was stopped. No second submission. Stage 5b514da1d68e9c343a21c9b8c02d4cae040baf84ec59e2aa899dc4c9d987219b, identical test programs 50330132639d94719577b486dbb32e57a1f043104151c45ba0cf366e9259e9c6, prior receipt bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708. View table b52afe2d043020970e79acca0b95e7eff2215ca01abedefe0911979d5a149fbb, trace bb526869e6f4b92d14fb14ea74354611de3734d85af161d8e298398aa2a18ba8, evidence 5ff827e251c24ee544b11f1fe6a796883a00174a21f6ff419ff0c52b38d99239, complete comparison 79e49194378fd3af55b20b8b2790753f13237507a136a8b1b7ed82f2f000c0fb. See [replay](../../FLOWS.md#read-the-valve-instruction-while-looking-back).

## Installed game

Installed game 03fa13168ff738a2bad1ede7984aa93237279b02, package 81730239e43f58dcb8c8e73d3d8b999eaf743883b6986a7cea4f3284f3f9f83c. Records base 294dc77c50960d633548d06da34b3a87813a8273. The rejected local comparison is d50d30af26ea7ed35e692013ba307c39addd4607, tree e2dc9b257f94708bdb4930cac84a472cf07e0556, manifest d574dec8866c691a71fd41192285a21277f7672da2a56ee0a280c3a3b5c96c13. VR 551 owner e2a48a192afae51bbb327e403c6a4d2760485795, diff 64621f1b272f9a269f2857c045396ec62c41857f0718cd18f890020913ada11b, bundle 54dbae3ee4fe6bb84f7933a17dd2250592a915e11950af0a4a1552584e295e37. Only three XR source files differed in that isolated tree. Of 135 packaged files all 133 outside the entry script and HTML matched byte for byte.

MEASURED: 18 VR board checks, 339 hand checks, five Film samples forward, backward and on fresh pages, smoke and client tests passed on the isolated game. The separate software replay 04e12edae40ff63bfbe5c982c5dd9e0eaa5a9e94cde1815526cf17689422a4c9 checks the input path, not cloud RGB or Quest speed. None overrides the failed visibility check. The lead kept the original game, without installing or pushing either trial commit. No site update.

## Next playable step

R647: keep the empty cloakroom rail warning clear of Camera 1, its strip and all nine buttons as the tablet lowers. Replay H21 from the title with and without the tablet. Compare 534–551 step by step, then 565 and 590–591 in both eyes. At 536 check the picture and buttons 1–6 left, 1–7 right. Keep the refusal at 441, the warning while looking away, its original expiry and the blocked hiding place. Try a steady position through expiry so the warning cannot jump at 551. Reject hiding, delaying, shrinking or clipping the text, any new obstruction or a change to the Storage grip or catch. Keep R506 open. Do not install VR 551.

MEASURED geometry only, not a fix: in the saved level view at 535, the bottom of the full warning board is at y = 225.67 in a 320-pixel eye. The highest part of the tablet is at 166.81. Simply clearing the tablet by 59 pixels would put the board over the centre of the view. Projecting the existing [breaker height](../../src/xr/numbers.js) instead puts the entire board at y = 118.33–148.33. It clears the tablet by at least 18.47 pixels across the 32 eye views from 535 to 550 and the horizontal centreline by 11.67. Ending the adjustment at 551 could drop the board 77.33 pixels while the notice is still active.

Try one steady position from the notice's return to its expiry. Preserve the no-tablet control. Test turns, head pitch, the centre of view and the next notice before keeping it. [Why the warning returns](../../src/game/screens.js): leftOut follows the logical tablet flag. The visible model keeps lowering after that flag clears. The current [tablet placement](../../src/xr/index.js) only serves an active repair, not a refusal. Do not change the timer in [the body](../../src/game/body.js) to resolve a drawing problem.
