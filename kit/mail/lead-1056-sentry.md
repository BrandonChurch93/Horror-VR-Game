# Lead 1056 · Dec 22, 2026 · The sentry box and the last alarm

MEASURED: the guard could sprint past the suits of armour, pull the sentry box open with the left glove and watch Camera 3 go dark from inside. The Statue passed the opening without spotting the guard. The last picture on [1089](../../deliver/Horror%20VR%20Game%20-%201089%20-%20Camera%203%20going%20dark%20and%20the%20Statue%20stand-in%20seen%20from%20the%20sentry%20box%20in%20emulated%20VR%20-%201280x2100.jpg) shows the one sampled instant when it stood out in both eyes. At 4:31 AM on the game clock the guard was still inside with two repairs done and the Security office recorder down.

Running straight from [the motion sensor keypad](lead-1055-armour.md#the-wall-keypad) left the guard stuck at the first suit. The screen still gave the guard away even though the cameras were dead. The Statue came up from behind and caught the guard after the turn. In a control with only the two tablet presses removed there was no new hunt or catch by that time.

These are two new local recordings in the Quest 3 emulator and two additional controller-only comparisons. The game is unchanged. The run has not reached dawn. The Statue is still a stand-in. This is not a physical headset test, a lighting decision or a visibility pass.

## What the player sees

- [1086, the failed approach](../../deliver/Horror%20VR%20Game%20-%201086%20-%20Blocked%20by%20the%20armour%20and%20spotted%20while%20checking%20the%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg). The suit fills most of the view, with a strip of floor to its right. The tablet reads “No picture.” At 543.5 s, after lowering it and turning, the Statue is near the far end of the case.
- [1087, the catch](../../deliver/Horror%20VR%20Game%20-%201087%20-%20The%20Statue%20stand-in%20closing%20in%20and%20lunging%20in%20the%20Armour%20hall%20in%20emulated%20VR%20-%201280x2100.jpg). The Statue is beside the case, then close to the left edge as the guard turns. In the bottom row the lunge has already started. At 0.60 s after contact its dark head is hard to distinguish from the ceiling. The right eye fell short on contrast.
- [1088, the pull](../../deliver/Horror%20VR%20Game%20-%201088%20-%20Sprinting%20past%20the%20armour%20and%20pulling%20the%20sentry%20box%20open%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The clear lane is to the right of the suits. The small door swings from the right post. The left glove is on a yellow edge at half travel and on a green edge at full travel. The flat grey panel is still rough.
- [1089, the outage](../../deliver/Horror%20VR%20Game%20-%201089%20-%20Camera%203%20going%20dark%20and%20the%20Statue%20stand-in%20seen%20from%20the%20sentry%20box%20in%20emulated%20VR%20-%201280x2100.jpg). The tablet shows the Armour hall, then the same camera with the server down. Look left of the light in the last row, just above the dark floor. The tall shape is crossing behind the slit. The white bar and exit words are inside the box.

Each row contains the ordinary left and right views, 640 × 640 each. No lighting adjustment, crop, pointer or missing-creature redraw is in these pictures. Captions occupy a separate strip. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop cut, not a recording of these attempts. Flashing lights at 13–14.5 s in that cut.

## Around the armour

MEASURED: each [controller sequence](../../tools/lib/sentry-xr-route.mjs) starts at the title on seed 19, Night 1. The first 664 packets, 1,389 rules callbacks, tracked hands, head poses, body, lights and patrols matched the previous survivor through step 20827 at 347 s. J3 was repaired at 222.75 s, J6 at 343.50 s. The flashlight stayed off. [H11](../../data/map.json#L2489) was available and the [campaign tent](../../data/map.json#L2520) was shut. No checkpoint, teleport, time jump or change to the patrols.

| Route | Evidence | Stick movement | Result | Last rules s |
| --- | --- | --- | --- | ---: |
| wall | Replay and stereo | Straight, 1.800 m before the suit | Tablet up outside, Statue catch | 546 |
| dark | Replay only | Identical feet and turn | Tablet down, alive outside | 546 |
| dash | Replay and stereo | Around all three suits, 10.733 m | Inside at 354 s, saw the outage | 542 |
| quiet | Replay only | Same route at half tilt, no sprint click | Inside at 362.25 s | 542 |

The [movement check](../../tools/lib/sentry-xr-trace.mjs) applied each axis on the walkable grid. The direct route advanced for 27 steps. The [first suit](../../data/map.json#L1183) blocked 98 forward steps in a row, starting at step 20915. Both grips missed. Even the nearest sampled hand position was 6.533 m from the handle, outside the 140 mm capture range. No H11 prompt or hide request occurred. The guard did not try to steer around the suit on this route.

The other route started with a 1.20 m sidestep to the right. The guard cleared the three suits at steps 20946, 20982 and 21018, moved back left, then stopped. The first offer to hide occurred in the movement replay at step 21025. The first recorded packet with the offer ended at 21048. These are not two different doors. Each of the 161 moving sprint positions matched every fourth moving sneak position to within 3.944152260113491e-13 m. The two routes to cover produced identical patrol histories through 542 s.

| Visit | Marker | Movement step | Rules s | Body | Pace | Position x, z m |
| --- | --- | ---: | ---: | --- | --- | --- |
| wall | face-box | 20887 | 348 | free | still | 0.950, 23.350 |
| wall | near-cannon | 20923 | 348.5 | free | still | 0.950, 21.550 |
| wall | between-suits | 20959 | 349.25 | free | still | 0.950, 21.550 |
| wall | sword-case | 20995 | 349.75 | free | still | 0.950, 21.550 |
| wall | aisle-end | 21012 | 350 | free | still | 0.950, 21.550 |
| wall | stop-h11 | 21013 | 350 | free | still | 0.950, 21.550 |
| wall | start-h11 | 21136 | 352.25 | free | still | 0.950, 21.550 |
| wall | end-slide | 21207 | 353.25 | free | still | 0.950, 21.550 |
| wall | inside-h11 | 21211 | 353.5 | free | still | 0.950, 21.550 |
| wall | last-h11 | 32523 | 542 | free | still | 0.950, 21.550 |
| wall | before-wall | 32760 | 545.75 | free | still | 0.950, 21.550 |
| dash | face-box | 20887 | 348 | free | still | 0.950, 23.350 |
| dash | clear-suits | 20905 | 348.25 | free | run | 2.150, 23.350 |
| dash | near-cannon | 20941 | 349 | free | run | 2.150, 20.950 |
| dash | between-suits | 20977 | 349.5 | free | run | 2.150, 18.550 |
| dash | sword-case | 21013 | 350 | free | run | 2.150, 16.150 |
| dash | aisle-end | 21030 | 350.25 | free | run | 2.150, 15.017 |
| dash | at-box | 21048 | 350.75 | free | run | 0.950, 15.017 |
| dash | stop-h11 | 21049 | 350.75 | free | still | 0.950, 15.017 |
| dash | start-h11 | 21166 | 352.75 | entering | still | 0.949, 15.001 |
| dash | end-slide | 21237 | 353.75 | entering | still | 0.900, 13.900 |
| dash | inside-h11 | 21241 | 354 | hidden | still | 0.900, 13.900 |
| dash | last-h11 | 32521 | 542 | hidden | still | 0.900, 13.900 |

## Opening the sentry box

MEASURED: the [door check](../../tools/lib/sentry-xr-check.mjs) followed the actual grip, edge and door centre about a fixed post at (1.26, 1.05, 14.50) m. The door is 360 mm wide. The first 100 mm pull and release let the door close, without entering. On the second grip, holding at 199 mm still did not count. At 201 mm of hand travel the door stopped at 200 mm and sent one use. Holding and letting go sent no second use. The handle followed an arc. Maximum error in the reconstructed edge, centre or radius: 3.3306690738754696e-16 m.

| Sample | Step | Grip | Hand mm | Edge mm | Swing degrees | Held | Spent | New uses |
| --- | ---: | --- | ---: | ---: | ---: | --- | --- | ---: |
| reach | 21076 | open | 0 | 0.000 | 0.000 | no | no | 0 |
| close | 21077 | closed | 0 | 0.000 | 0.000 | yes | no | 0 |
| quarter | 21082 | closed | 50 | 50.000 | 7.984 | yes | no | 0 |
| half | 21087 | closed | 100 | 100.000 | 16.128 | yes | no | 0 |
| loose | 21088 | open | 100 | 91.667 | 14.752 | no | no | 0 |
| fall | 21094 | open | 50 | 41.667 | 6.646 | no | no | 0 |
| rest | 21124 | open | 0 | 0.000 | 0.000 | no | no | 0 |
| again | 21125 | closed | 0 | 0.000 | 0.000 | yes | no | 0 |
| first | 21131 | closed | 50 | 50.000 | 7.984 | yes | no | 0 |
| swing | 21137 | closed | 100 | 100.000 | 16.128 | yes | no | 0 |
| swing-more | 21143 | closed | 150 | 150.000 | 24.624 | yes | no | 0 |
| under | 21147 | closed | 199 | 199.000 | 33.558 | yes | no | 0 |
| hold | 21148 | closed | 199 | 199.000 | 33.558 | yes | no | 0 |
| before | 21153 | closed | 199 | 199.000 | 33.558 | yes | no | 0 |
| pulse | 21154 | closed | 201 | 200.000 | 33.749 | yes | yes | 1 |
| spent | 21156 | closed | 201 | 200.000 | 33.749 | yes | yes | 1 |
| let-go | 21157 | open | 201 | 191.667 | 32.168 | no | no | 1 |
| at-rule | 21165 | open | 0 | 125.000 | 20.318 | no | no | 1 |

The use came at step 21154. The rules took it at 352.75 s, after step 21165. The body began moving in at 21166 with no stick input, reached the inside position over 72 steps and registered hidden at 21241, 354 s. There was one quiet, unforced hide. The view was fully black in the entry sample at 21196. The inside grip was absent on the first hidden step and present at 21260, with the exit offered. Its centre was (1.05, 1.32, 14.25) m and it required a 150 mm push. This recording stops before that push.

## Camera 3 goes dark

MEASURED: the guard opened the tablet from cover, cycled from Lobby to Great Hall to Armour hall and left Camera 3 selected. It was still live at step 31935. At step 31936, 532.25 s, [the recorder fault](../../data/map.json#L3156) produced “No picture.” and “The camera server is down.” The job line still named the Security office. Switching to Camera 4 changed the label, not the fault. No new live image was drawn. The tablet was lowered at step 32028. The room, clock, camera number and outstanding job are separate checks.

The last column gives the farthest tablet corner in normalized screen coordinates in each eye. A value above 1 means the tablet is still partly offscreen on the first step of the lift. It fits at the following saved poses. This is not a test of the small print. Feed count is cumulative, not frames per second.

| Visit | Step | Rules s | Clock | Selection | Camera | Feed count | Server | Corners L, R |
| --- | ---: | ---: | --- | --- | ---: | ---: | --- | --- |
| wall | 32402 | 540 | 4:30 AM | Lobby | 1 | 4 | down | 1.918, 1.918 |
| wall | 32462 | 541 | 4:30 AM | Lobby | 1 | 4 | down | 0.538, 0.745 |
| dash | 31742 | 529 | 4:24 AM | Lobby | 1 | 5 | live | 1.918, 1.918 |
| dash | 31802 | 530 | 4:25 AM | Lobby | 1 | 5 | live | 0.538, 0.745 |
| dash | 31803 | 530 | 4:25 AM | Great Hall | 2 | 7 | live | 0.538, 0.745 |
| dash | 31833 | 530.5 | 4:25 AM | Great Hall | 2 | 7 | live | 0.538, 0.745 |
| dash | 31834 | 530.5 | 4:25 AM | Armour hall | 3 | 8 | live | 0.538, 0.745 |
| dash | 31894 | 531.5 | 4:25 AM | Armour hall | 3 | 8 | live | 0.538, 0.745 |
| dash | 31935 | 532 | 4:26 AM | Armour hall | 3 | 9 | live | 0.538, 0.745 |
| dash | 31936 | 532.25 | 4:26 AM | Armour hall | 3 | 9 | down | 0.538, 0.745 |
| dash | 31966 | 532.75 | 4:26 AM | Armour hall | 3 | 9 | down | 0.538, 0.745 |
| dash | 31967 | 532.75 | 4:26 AM | Sculpture court | 4 | 9 | down | 0.538, 0.745 |
| dash | 32027 | 533.75 | 4:26 AM | Sculpture court | 4 | 9 | down | 0.538, 0.745 |

## The tablet and the hunt

MEASURED: the [patrol check](../../tools/lib/sentry-xr-sight.mjs) separated the path distance used for waking from the direct distance used for sight. At 510 s the guard outside was 16.293 m away by path, inside the 20 m limit for delaying a wake. The Statue waited 80 quarter-second intervals, woke at 530 s and held still through its five-second warning. On the route to cover the distance was 21.910 m and the Statue woke at 510 s. The different wake times came from the same rules.

On the failed approach the guard raised the tablet at step 32402. The next rules sample, 540.25 s, treated the illuminated screen as visible even with no camera picture. The Statue had a clear line at 19.523 m. Its range was 30 m instead of 8 m. It began one hunt. Lowering the tablet at 32463 ended direct sight at 541.25 s, but the Statue kept moving to the last known position. It saw the guard again at 544 s. Contact was at 546 s, 0.658 m after movement. The report read “Night 1: The Statue caught you at 4:33 AM, with 2 of 3 faults fixed.”

The [control](../../tools/lib/sentry-xr-trace.mjs) in the input driver removed only the X presses at steps 32402 and 32463. Feet, facing, tilt and pace matched for all 32761 movement steps. The first 2,161 callbacks and patrol states matched through 540 s. The patrols first differed at 540.25 s. In the control the Statue remained on patrol through 546 s. This isolates the tablet on that route. It does not show that waiting outside stays safe or that speed alone saved the guard inside.

| Visit | Rules s | Statue | Before move m | Sight limit m | Line | Saw guard | After move m |
| --- | ---: | --- | ---: | ---: | --- | --- | ---: |
| wall | 530 | patrol | 15.059 | 8 | no | no | 15.059 |
| wall | 540.25 | chase | 19.523 | 30 | yes | yes | 18.575 |
| wall | 541.25 | goto | 16.238 | 8 | yes | no | 15.439 |
| wall | 544 | chase | 7.699 | 8 | yes | yes | 6.934 |
| wall | 546 | chase | 1.405 | 8 | yes | yes | 0.658 |
| dash | 510 | patrol | 20.909 | 8 | no | no | 20.631 |

The Listener was outside the 20 m running-noise range at all three footstep callbacks on the blocked route and all twelve on the clear route. Closest path distances at those checks: 40.571 m and 35.835 m. On both routes the Lamplighter stayed on patrol while the screen was raised. The music table lists the game requests within 16 m by path. The sting and hunt were requested at 540.25 s outside, the scream at 546 s and a hit with a 0.82 s delay. Both browser recordings had sound output disabled. Timing requests are not heard audio.

| Visit | Creature | Music request intervals after 347 s |
| --- | --- | --- |
| wall | statue | 541.25–546 |
| wall | lamp | 465.75–470.5 |
| wall | listener | 440–445.75 |
| dash | statue | 516.75–516.75, 517.75–519, 519.5–542 |
| dash | lamp | 457.25–467.25, 475.5–479 |
| dash | listener | none |

## Both eyes

MEASURED: the [stereo reader](../../tools/lib/sentry-xr-sight.mjs) checked 1503 displayed actor positions. The table shows saved night views at or after 511 s. The drawn actor can be partway between two rule positions. Range and bearing use the drawn actor and the eyes. Offset is the distance between the displayed position and the current rules position, not a tracking error.

| Visit | Step | Rules s | Eyes x, z | Drawn x, z | Rules x, z | Range m | Bearing relative to view, degrees | Offset m |
| --- | ---: | ---: | --- | --- | --- | ---: | ---: | ---: |
| wall | 32462 | 541 | 0.950, 21.550 | 12.629, 33.863 | 12.025, 33.425 | 16.971 | -136.514 | 0.746 |
| wall | 32613 | 543.5 | 0.950, 21.550 | 7.796, 27.574 | 7.460, 26.967 | 9.119 | 2.158 | 0.693 |
| wall | 32641 | 544 | 0.950, 21.550 | 6.997, 26.315 | 6.532, 25.664 | 7.699 | 6.759 | 0.800 |
| wall | 32701 | 545 | 0.950, 21.550 | 4.631, 24.240 | 3.958, 23.816 | 4.559 | 8.836 | 0.796 |
| wall | 32731 | 545.5 | 0.950, 21.550 | 3.254, 23.452 | 2.603, 22.988 | 2.988 | 48.967 | 0.800 |
| wall | 32760 | 545.75 | 0.950, 21.550 | 1.972, 22.589 | 1.926, 22.560 | 1.457 | 44.521 | 0.053 |
| dash | 30661 | 511 | 0.900, 13.900 | 8.525, 33.352 | 8.488, 33.054 | 20.893 | 21.406 | 0.300 |
| dash | 31021 | 517 | 0.900, 13.900 | 11.056, 26.735 | 11.172, 26.458 | 16.367 | 38.356 | 0.300 |
| dash | 31802 | 530 | 0.900, 13.900 | 13.250, 21.550 | 13.250, 21.550 | 14.527 | 58.225 | 0.000 |
| dash | 31894 | 531.5 | 0.900, 13.900 | 13.250, 21.550 | 13.250, 21.550 | 14.527 | 58.225 | 0.000 |
| dash | 31936 | 532.25 | 0.900, 13.900 | 12.996, 21.709 | 12.741, 21.868 | 14.397 | 57.153 | 0.300 |
| dash | 31966 | 532.75 | 0.900, 13.900 | 12.487, 22.027 | 12.208, 22.136 | 14.153 | 54.954 | 0.299 |
| dash | 32027 | 533.75 | 0.900, 13.900 | 11.342, 22.446 | 11.078, 22.540 | 13.493 | 50.703 | 0.280 |
| dash | 32088 | 534.75 | 0.900, 13.900 | 10.340, 22.950 | 10.080, 22.950 | 13.077 | 46.208 | 0.260 |
| dash | 32221 | 537 | 0.900, 13.900 | 7.680, 22.950 | 7.380, 22.950 | 11.308 | 36.839 | 0.300 |
| dash | 32281 | 538 | 0.900, 13.900 | 6.480, 22.950 | 6.180, 22.950 | 10.632 | 31.657 | 0.300 |
| dash | 32341 | 539 | 0.900, 13.900 | 5.280, 22.950 | 4.980, 22.950 | 10.054 | 25.826 | 0.300 |
| dash | 32401 | 540 | 0.900, 13.900 | 4.080, 22.950 | 3.780, 22.950 | 9.592 | 19.361 | 0.300 |
| dash | 32461 | 541 | 0.900, 13.900 | 2.880, 22.950 | 2.580, 22.950 | 9.264 | 12.341 | 0.300 |
| dash | 32491 | 541.5 | 0.900, 13.900 | 2.280, 22.950 | 1.987, 22.981 | 9.155 | 8.670 | 0.294 |
| dash | 32521 | 542 | 0.900, 13.900 | 1.719, 23.115 | 1.451, 23.250 | 9.252 | 5.079 | 0.300 |

For each comparison, the [pixel check](../../tools/lib/van-xr-pixels.mjs) used the first ordinary frame, a second draw without the selected creature's meshes and a third with them restored. Only unchanged restores count. A strong change in the [projected head](../../tools/lib/stall-xr-pixels.mjs) exceeds three levels in mean RGB. The [contrast grid](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 squares whose mean luma changes by more than 12. At least 12 such squares with a mean difference of at least 16 pass the grid. Both a strong change in the head area and a grid pass are required in each eye.

- Before the catch, the paired samples were steps 32613, 32641, 32701, 32731, 32760. These are 148, 120, 60, 30, 1 movement steps before contact at 32761. The earliest of them is a look back, not the first moment the Statue detected the guard. Whether a player would notice it in time is UNKNOWN.
- After contact, both eyes passed at catch steps 0 and 6. At step 18 only 9 and 6 squares cleared the change threshold. At 36 the mean changes were 16.3 and 15.8, short in the right eye. Both passed at 72 and 84. Black at 85 and 120, title at 180 and 240. No lunge frame counts as advance warning.
- From inside, ten sampled views had a strong change in the projected head area in both eyes, including 7 between 537 and 542 s. Only step 32281 at 538 s also passed both contrast grids: 47 and 48 squares, means 29.3 and 32.2. The Statue remained on patrol. A projection or a few changed pixels are not a reliable sighting.
- [Camera 3](#camera-3-goes-dark) refreshed on the middle draw of step-31894 0 / 79 / 0 offscreen draws, 112 / 111 changed pixels. The region was x 323–328 in the left eye and 258–263 in the right, y 325–348 in both. The masked and restored images matched each other, not the first. There was no projected head. Keep the original first draw for the picture of the live camera. Exclude this comparison alone from contrast scoring.
- No prompt boards fell outside the checked bounds on this continuation. The [scaffold chase](lead-1053-scaffold.md#both-eyes), [Workshop doorway](lead-1054-trolley.md#both-eyes), [trolley exit sprint](lead-1055-armour.md#both-eyes), entry blackout and visibility through the sentry slit remain open. This test does not establish continuous visibility, comfort or legibility on a headset.

Each of the last five columns is left / right. The final column requires both a head change and grid contrast within that eye. A dark or hidden actor can project into the frame without changing the image. The black entry sample at 21196 is included. The two black catch samples and two title samples have no comparison. The time column follows the last rules callback, not the count of displayed pictures.

| Visit | Sample | Rules s | Catch step | Mode | Projected head px | Strong there | Squares | Mean change | Both tests |
| --- | --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| wall | step-20923 | 348.5 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wall | step-21040 | 350.5 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wall | step-32462 | 541 | – | chase | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| wall | step-32613 | 543.5 | – | goto | 103 / 103 | 36 / 34 | 45 / 46 | 28.7 / 30.4 | yes / yes |
| wall | step-32641 | 544 | – | chase | 152 / 154 | 67 / 69 | 64 / 65 | 37.6 / 34.2 | yes / yes |
| wall | step-32701 | 545 | – | chase | 426 / 432 | 250 / 240 | 83 / 66 | 25.6 / 22.6 | yes / yes |
| wall | step-32731 | 545.5 | – | chase | 2327 / 1975 | 1818 / 1505 | 32 / 27 | 27.7 / 30.7 | yes / yes |
| wall | step-32760 | 545.75 | – | chase | 4619 / 4717 | 3234 / 3297 | 113 / 82 | 37.3 / 43.1 | yes / yes |
| wall | interrupted | 546 | 0 | chase | 4372 / 4474 | 4338 / 4433 | 2046 / 1844 | 30.1 / 31.4 | yes / yes |
| wall | end-6 | 546 | 6 | chase | 3531 / 3570 | 3444 / 3477 | 3015 / 3021 | 46.7 / 45.5 | yes / yes |
| wall | end-18 | 546 | 18 | chase | 7159 / 7164 | 3039 / 3088 | 9 / 6 | 20.8 / 21.8 | no / no |
| wall | end-36 | 546 | 36 | chase | 80480 / 80613 | 32421 / 32954 | 69 / 78 | 16.3 / 15.8 | yes / no |
| wall | end-72 | 546 | 72 | chase | 319421 / 312104 | 314524 / 308757 | 23186 / 22834 | 168 / 172.1 | yes / yes |
| wall | end-84 | 546 | 84 | chase | 319421 / 312104 | 314524 / 308757 | 23186 / 22834 | 168 / 172.1 | yes / yes |
| dash | step-20887 | 348 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-20905 | 348.25 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-20941 | 349 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21013 | 350 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21048 | 350.75 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21058 | 350.75 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21077 | 351.25 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21087 | 351.25 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21124 | 352 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21137 | 352.25 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21153 | 352.5 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21154 | 352.5 | – | dormant | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21196 | 353.25 | – | dormant | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-21260 | 354.25 | – | dormant | 20 / 20 | 9 / 10 | 0 / 0 | 0 / 0 | no / no |
| dash | step-30661 | 511 | – | patrol | 24 / 25 | 12 / 12 | 0 / 0 | 0 / 0 | no / no |
| dash | step-31021 | 517 | – | patrol | 72 / 75 | 20 / 21 | 1 / 1 | 14.1 / 13.9 | no / no |
| dash | step-31802 | 530 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-31936 | 532.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-31966 | 532.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-32027 | 533.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-32088 | 534.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash | step-32221 | 537 | – | patrol | 137 / 139 | 81 / 85 | 6 / 5 | 17.9 / 18 | no / no |
| dash | step-32281 | 538 | – | patrol | 134 / 133 | 78 / 81 | 47 / 48 | 29.3 / 32.2 | yes / yes |
| dash | step-32341 | 539 | – | patrol | 129 / 126 | 91 / 89 | 3 / 4 | 17.6 / 15.1 | no / no |
| dash | step-32401 | 540 | – | patrol | 123 / 122 | 84 / 86 | 2 / 2 | 19.9 / 21.7 | no / no |
| dash | step-32461 | 541 | – | patrol | 118 / 119 | 78 / 77 | 2 / 2 | 19.5 / 23.8 | no / no |
| dash | step-32491 | 541.5 | – | patrol | 120 / 119 | 85 / 83 | 2 / 2 | 19 / 20.9 | no / no |
| dash | step-32521 | 542 | – | patrol | 109 / 109 | 69 / 71 | 1 / 2 | 27.2 / 20.5 | no / no |

## Reproduction record

MEASURED: [commands and controls](../../FLOWS.md#from-the-armour-hall-keypad-to-the-sentry-box). The [recorder](../../tools/lib/sentry-xr-live.mjs) ran the compiled game. A separate local reader with no game or replay imports decoded every original WebP and its lossless differences, compared the earlier visit, integrated the sticks, reconstructed the door arc, checked the outage, interpolated the descending Statue and recounted each eye. Both readers identified the same paired sightings and feed exception.

| Visit | Packets incl. tail | Tail | Movement steps | Rule callbacks | Stereo samples | Picture draws | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| wall | 925 | 9 | 32761 | 2185 | 18 | 46 | 27 |
| dash | 914 | 0 | 32521 | 2169 | 29 | 87 | 34 |

Across 2 visits: 1,839 packets, 65,282 movement steps, 4,354 callbacks, 47 stereo samples, 133 picture draws and 42 scored comparisons. Omitted only the main canvas on 1649 packets: indices 3–662 on both previously recorded approaches, plus 175 and 154 unphotographed one-second waits at rest. All inputs, callbacks, offscreen work and saved views remained. All 242 local responses accounted for. No failed or blocked requests or page errors. The checks rejected 61 altered in-memory copies. Neither recording was remade.

Maximum differences: 0 m on position or range, 5.684341886080802e-14° on body or hinge angles, 2.220446049250313e-16 on beam components, 7.105427357601002e-15 m on reconstructed post-move ranges. Eye rotation 0.000006924807679858096°, midpoint 0 m, separation 1.0132851363531259e-9 m. Maximum position error from integrating recorded stick inputs 8.63319581766246e-16 m.

- Diagnostics: the initial comparison found different last bits in the hinge angle at both half pulls (21087 and 21137). The maximum difference was 5.684341886080802e-14°. Reused the existing angular tolerance only for that angle. The door centre, width, grip and handle still match exactly between drivers. The independent circle check also remains. The separate unequal RGB restore was the Camera 3 update described above. No general relaxation of the pixel check.
- Game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, tree f9e332d4102893298fee460a1eabf8be7ea01058, preceding records 9b92688a711c6ac871477ad674388f68010c6e9e. Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Package 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2, script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce.
- [Previous visit](lead-1055-armour.md#reproduction-record) 64ef9612255510baac35142878e5ca56be891fa55dbde9171bffac8125511a78, inputs 8068676b8ff95f4caf437da551f13d8dd4ffc983685bfdc68d5afe75de67f67c, poses 67e0d67c2af6475cb92097e1fa2b4328af74e856864296489ac7cc2c3f6a27e9, callbacks fffb8213a1970102ec1c8dc1e7d44bc60e9b062eeaeacf50f6a9eaaaa307be39, patrols 090e16b0bfd2b6ba9a9346176ea3b32ab232562ba52cc1513c7acfb4ada7f8ee. Direct route foot and view history 3d5591703990bbd978775585e052a3b3e9092b93f597b56cac654e4b1caa3a36. Displayed positions e14313127096f267157e79c9e06d5fbb57ada8f8d442f76f7bc5c3d26cf68436 and 0faa022bd379028a93302324af3237dab0c0ca779c03f675487e3e4f88f6cb35.
- Matched replay d1ecbec4b7691d7c6c0608e2b415749df67b1ac26fc1eecff270372f6a3f8856, separate reader e0389af7b47f690d44913c5bb65156da05782b7c1158ebb728c39afda2dff1c4, [JPG assembly](../../tools/lib/sentry-xr-stills.mjs) 5c65dfa0c82c536dca7af54888af8f815725a0383efd91240a1a4f4c55af4d21, evidence f900a6a3b82f41534d0385a048bcf26b7532a474523c89028c9f9a49769920dd.
- wall: 92e19abdb49afc18cf16216c26df34c659432642c8ca0cc5c76bb52cca3a36df (visit), d3eacc38127d134dfc31a7741bf06e1a0a186c489c846b4a8710e9b87d37d275 (observations), ae15ca6dd8bbd1837ff10a7d5192a42406c51ab402e1f08214b8959c9ef7e5bc (inputs), e3322d3ff5bf6740e9a90278936c0d6eb3ae829d180de73e4588b0c712ccad9c (recorder), e82e738448c9c96a62762dc7a2cf774a4f55b46872cbd45858b7c40b667324a6 (movement), fb3b1b62152f3f5cf8ebf7588b2bbfb914544d4e241654acbf8cd9077b52b12b (actors).
- dash: 5ffaea77abbc636e8bbf670a25ffea2e67f2b602e5f443c0357eea7af3e452b1 (visit), fe9f4d12b12604a378fd138304f461b4fd0033e717298344c1020660bd1e355e (observations), 111450f1cacaf1847b8a64d0dd8048fa78fb945325269be33328a23bd2179313 (inputs), 7a97b933f009b967134eeff273c806cb26b25151804305167899f7630a654a8b (recorder), e533344c08e3da9782456a75ff21f2e2493c452ecf8e9f23442594ea5821b75e (movement), fa81208fe76ac54361da5585fa20b76059291e0f6cc45e79888d2cfb44722fb2 (actors).
- Timed jobs with nonzero exits through the status check: none. The earlier diagnostic recorded the two discrepancies without changing either visit.

## Next playable step

R581. Keep the survivor's 914 packets from the title, inputs 111450f1cacaf1847b8a64d0dd8048fa78fb945325269be33328a23bd2179313. Check step 32521, 2,169 rules callbacks and 542 s. J3 and J6 are repaired, J11 is outstanding, the flashlight and tablet are down and all three creatures are patrolling. Use the inside grip to leave H11 by hand. Use the stick to reach the Security office. Try [the recorder](lead-1046-cue.md#the-recorder-turn) by hand and check that a real camera feed returns if it boots. Keep any missed grip, pursuit, lost view or catch. Do not reset the clock, place actors or force the job. Result UNKNOWN.
