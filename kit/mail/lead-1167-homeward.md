# R702 · From the gallery to the chained doors

Dec 25, 12:42:32 PM MT · Lead 1167 · Rough game · [Play this route](../../FLOWS.md#running-from-paintings-to-the-front-doors)

MEASURED in software Quest 3 emulation on the [unchanged game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). The Statue caught the unlit sprint at 652.25 seconds. With one flashlight press the guard reached the chained Lobby doors at 653.5 seconds, then got caught at 654. Keeping the beam on the Statue and pulling the office locker open with the left hand led to dawn with all three repairs done.

## Three finishes

MEASURED: three starts at the title, Night 1, seed 9. The guard fixed the motion sensor at 111.75 s, the Staff phone at 296.75 s and the Paintings window at 528 s. The guard hid behind the curtain, checked the camera tablet, waited to 640 s to start the exit, slid the grip, sprinted six metres and stopped. At step 38,626 all three visits matched the [previous escape](lead-1166-unveil.md#the-three-exits) at 643.75 s. That includes the first 1,146 controller packets, the body, rules and camera samples and the live image at the stop.

MEASURED: from the stop, turn west, click the left stick, run past the gallery screens, cross the arch and turn past the empty coat rail. The guard looks back over the right shoulder while running. The left stick rotates with that turn to keep the feet on course. The wrist aims independently. No tablet, actor placement or scripted player jump on this leg.

| Route | Running steps | Run after stop | Door crossed at step (body clearance) | Step at destination | Rule steps with Statue held |
| --- | ---: | ---: | --- | --- | --- |
| Unlit | 450 | 30.0 m | D19 at 38,977 (1.46 m) | Caught before stop | None |
| Beam ahead | 531 | 35.4 m | D19 at 38,977 (1.46 m) | 39,217 | 38,745–38,850 |
| Office locker | 666 | 44.4 m | D19 at 38,977 (1.46 m), D21 at 39,263 (0.659999 m) | 39,352 | 38,745–38,850, 39,180–39,315, 39,345–39,525 |

MEASURED: door D19 is the gallery arch. D21 leads into Security. The clearance is the distance left to the nearer jamb after allowing for the body radius. The run distance excludes the earlier six metres, the turn in place and entry into hiding. A hold is a rule sample in which the beam stops the Statue and its position does not advance. An illuminated scene is not a hold.

- Unlit: the Statue began hunting at rule step 39,075. It caught the moving guard in the Lobby before the doors, at x 32, z 35.1.
- Beam ahead: the only change through the first catch was the right trigger at 38,686. The hunt started earlier at 38,700, but the Statue stopped moving in the beam from 38,745 to 38,850. The guard reached the chain at x 30, z 38.5, still turned back toward the Statue. It caught the stationary guard at 39,241. The difference in catch times was 1.75 s. Repeating both routes without the head turn in the night engine gave the same two catch times.
- Office locker: the guard turned the light back toward the Statue and kept running into Security. This changed the aim and the path. It is not another single-trigger comparison. The guard pulled the middle locker open and stayed inside until dawn. The search began at rule step 39,750. The Statue gave up at 40,470. At the last playable step the guard was still at x 21.2, z 39.5 in the locker. The doors that appear at six are the [separate dawn camera](../../src/xr/index.js#L315), not a move by the player.

The night advances in quarter-second calls. Body states record the result on the following fixed step, so a catch at rule step 39,135 appears at 39,136. MEASURED: on all three runs, the guard asked to enter the gallery curtain at 542.5 s and was fully hidden at 543.75 s. The earlier sentry instruction still crossed the edge of the view at step 7,281. No new clipped instruction was recorded on the return from Paintings.

MEASURED: the three title reports read as follows. A fresh press after each report started Night 2, seed 10, in the office.

- Unlit: “Night 1: The Statue caught you at 5:26 AM, with 3 of 3 faults fixed.”
- Beam ahead: “Night 1: The Statue caught you at 5:27 AM, with 3 of 3 faults fixed.”
- Office locker: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

## Looking back

MEASURED: the left and right images below are counted separately, 640 by 640 each. Bearing is the horizontal angle from the tracked head to the drawn stand-in. The gap is the horizontal distance in the drawing, not the navigation distance used for catches. A plus sign marks steps into a catch, at 60 steps per second of game time. This is not a measured frame rate.

| Route | Step + age | Beam as drawn | Bearing | Gap | Statue pixels, L / R | Strong changes in head area, L / R | Contrast check |
| --- | ---: | --- | ---: | ---: | ---: | ---: | --- |
| Unlit | 38,686 | Off | 1.19° | 20.32 m | 133 / 137 | 0 / 0 | Neither |
| Unlit | 39,097 | Off | 167.41° | 4.98 m | 0 / 0 | 0 / 0 | Neither |
| Unlit | 39,135 | Off | -125.24° | 0.53 m | 0 / 0 | 0 / 0 | Neither |
| Unlit | 39,136 | On | -127.18° | 0.44 m | 0 / 0 | 0 / 0 | Neither |
| Unlit | 39,136 +1 | On | -116.57° | 0.38 m | 0 / 0 | 0 / 0 | Neither |
| Unlit | 39,136 +6 | On | -63.43° | 0.38 m | 92,464 / 125,842 | 0 / 0 | Both |
| Unlit | 39,136 +12 | Off | 0.00° | 0.38 m | 331,807 / 331,143 | 0 / 0 | Neither |
| Unlit | 39,136 +22 | Off | -0.56° | 0.73 m | 246,050 / 246,238 | 0 / 0 | Neither |
| Unlit | 39,136 +27 | Off | -0.47° | 0.86 m | 219,913 / 220,005 | 1,007 / 981 | Neither |
| Unlit | 39,136 +42 | On | -1.42° | 1.71 m | 327,175 / 328,804 | 223,678 / 219,450 | Both |
| Beam ahead | 38,686 | On | 1.19° | 20.32 m | 129 / 136 | 0 / 0 | Neither |
| Beam ahead | 38,821 | On | -4.50° | 8.79 m | 1,327 / 1,275 | 0 / 0 | Both |
| Beam ahead | 39,097 | On | -103.90° | 4.32 m | 0 / 0 | 0 / 0 | Neither |
| Beam ahead | 39,135 | On | -9.32° | 3.11 m | 12,922 / 12,970 | 402 / 413 | Both |
| Beam ahead | 39,217 | On | 9.00° | 2.64 m | 16,159 / 16,389 | 1,147 / 1,168 | Both |
| Beam ahead | 39,241 | On | -37.70° | 1.36 m | 87,393 / 93,007 | 2,361 / 2,304 | Both |
| Beam ahead | 39,241 +6 | On | -19.75° | 1.36 m | 76,930 / 73,379 | 4,750 / 4,691 | Both |
| Beam ahead | 39,241 +12 | Off | -0.11° | 1.34 m | 67,428 / 67,852 | 3,328 / 3,323 | Both |
| Beam ahead | 39,241 +22 | Off | 0.08° | 1.23 m | 109,608 / 109,561 | 5,259 / 5,329 | Both |
| Beam ahead | 39,241 +27 | Off | 0.06° | 1.24 m | 123,927 / 123,907 | 7,874 / 8,148 | Both |
| Beam ahead | 39,241 +42 | On | -0.93° | 1.74 m | 306,339 / 303,912 | 198,018 / 198,979 | Both |
| Office locker | 39,135 | On | -9.32° | 3.11 m | 12,922 / 12,970 | 402 / 413 | Both |
| Office locker | 39,165 | On | 16.96° | 3.02 m | 11,370 / 10,457 | 572 / 587 | Both |
| Office locker | 39,195 | On | 4.24° | 3.47 m | 15,206 / 15,612 | 742 / 741 | Both |
| Office locker | 39,270 | On | -92.60° | 7.73 m | 0 / 0 | 0 / 0 | Neither |
| Office locker | 39,352 | On | -161.80° | 11.38 m | 0 / 0 | 0 / 0 | Neither |
| Office locker | 39,452 | On | 108.51° | 11.40 m | 0 / 0 | 0 / 0 | Neither |
| Office locker | 39,721 | Off | -47.32° | 2.45 m | 10,825 / 14,366 | 0 / 0 | Both |
| Office locker | 39,751 | Off | -16.80° | 1.11 m | 43,345 / 41,103 | 0 / 0 | Both |
| Office locker | 39,811 | Off | -65.01° | 1.47 m | 0 / 0 | 0 / 0 | Neither |
| Office locker | 40,471 | Off | -49.59° | 6.90 m | 0 / 0 | 0 / 0 | Neither |

MEASURED: at 39,135 the guard is at the same place looking the same way on all three routes. Without the flashlight the Statue is outside the view. With it the Statue is 3.11 m away and nearly straight ahead in the backward glance. The earlier hold has changed where it is, not just how brightly it is drawn. At the unlit catch the Statue is still behind the viewer, 127.18 degrees from the gaze. It changes neither image at contact or one step later. The first sampled contribution to both eyes comes six steps in. Those pixels are not proof that the face is in view. At the other catch the stand-in is already in both eyes.

MEASURED: the [catch controls the flashlight](../../src/xr/index.js#L423) after play ends. Both catches show the beam at contact and at ages 1 and 6, lose it at 12, 22 and 27 and show it again at 42, 72 and 84. Both are black at ages 85, 145 and 179. The unlit run refers to the player's choice, not the light during the lunge.

MEASURED: the catch from behind has a second visibility problem. When the beam flickers off, the Statue affects both images but fails the contrast check in both eyes at all three sampled steps, 12, 22 and 27. On the run to the doors it passes in both eyes at those same steps. The cause of the difference is UNKNOWN. Keep this separate from the first instant of the unlit catch, when the Statue is outside the view.

For each Statue count, compare the live image with the same pose without the creature and require the unmodified pose to reproduce the original pixels before and after. Strong changes exceed three levels in the RGB mean inside the projected head area. Another part can overlap that area. The [contrast check](../../tools/lib/xr-booth-meter.mjs#L83) needs at least 12 four-by-four squares with brightness changes over 12 and a mean change of at least 16 among those squares. UNKNOWN: what a person can recognize in motion on a physical headset.

## The locker pull

MEASURED: after a 0.4 m sidestep in the doorway the guard reached the locker at 39,352. The left glove followed the swing of the handle, not a straight line. The right controller kept the Statue in the beam from rule step 39,345 to 39,525. The table pairs the controller movement with the actual handle travel and the total number of use requests since the title. Handle and hand pixels count separate redraws, omitting just the handle or both gloves.

| Step | Hand, mm | Handle, mm | Requests | Handle pixels, L / R | Glove pixels, L / R |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 39,443 | 0 | 0 | 8 | 709 / 788 | 3,428 / 3,573 |
| 39,451 | 199 | 198.999398 | 8 | 948 / 1,098 | 4,415 / 4,621 |
| 39,452 | 201 | 200 | 9 | 941 / 1,090 | 4,445 / 4,647 |

MEASURED: a 199 mm pull did not request entry. The next 201 mm sample moved the handle to its 200 mm limit and made one request. The guard let go at 39,453, began entering at 39,466 and switched off the flashlight at 39,528. The guard was hidden at 39,541.

MEASURED in the engine: move only the second trigger press to 39,352, on reaching the locker. At the [entry check](../../src/sim/night.js#L346) the Statue was 2.154066 m from the locker node instead of 11.352972 m on the successful run. The sight limit with the light off was 8 m. With the early switch the game logged “saw you get in” and caught the guard at 39,541, the first hidden step. With the later switch the Statue did not know the hiding place. Movement and the entire pull match through the catch. Only the later switch was recorded in the headset emulator.

## Through the opening

MEASURED: each row compares the actual view with a diagnostic redraw without the inside shell of the locker. For each version a second redraw omits just the Statue. Gained and lost count the individual pixels which changed membership, not the difference of two totals. No diagnostic image is in the pictures.

| Step | Statue pixels as played, L / R | Without lining, L / R | Gained, L / R | Lost, L / R |
| ---: | ---: | ---: | ---: | ---: |
| 39,721 | 10,825 / 14,366 | 11,605 / 17,571 | 780 / 3,205 | 0 / 0 |
| 39,751 | 43,345 / 41,103 | 78,882 / 74,612 | 35,537 / 33,510 | 0 / 1 |
| 39,811 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

MEASURED: the guard could see part of the Statue through the opening at 662 s and at the start of its search at 662.5 s. The body cleared the contrast check in both eyes, but the lining hid the head. At 662.5 s there were no strong changes in the head area in either eye. Taking the lining out of that same view exposed 1,108 such pixels on the left and 1,159 on the right. One second later the Statue contributed no pixels even without the lining. Widening the opening alone would not bring it back at that point.

## Pictures

MEASURED: the [picture recipe](../../tools/lib/homeward-stills.mjs) uses the live player views before each diagnostic redraw. Left eye on the left. The captions are outside the pictures. No brightening, alternate camera or omitted object. Viewed all three JPGs at full size and reconstructed all nine rows from the original recordings.

- [1467](../../deliver/Horror%20VR%20Game%20-%201467%20-%20Statue%20stand-in%20entering%20view%20after%20the%20unlit%20Lobby%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg): the unlit sprint ends with a catch from behind. Contact, 0.10 s into the lunge and the returning beam at 0.70 s.
- [1468](../../deliver/Horror%20VR%20Game%20-%201468%20-%20Looking%20back%20on%20the%20flashlight%20run%20to%20the%20Lobby%20doors%20in%20emulated%20VR%20-%201280x2100.jpg): looking back with the light on, reaching the chained doors and the Statue catch there.
- [1469](../../deliver/Horror%20VR%20Game%20-%201469%20-%20Left%20grip%20on%20the%20office%20locker%2C%20view%20from%20hiding%20and%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg): taking the locker with the left glove, looking out at the start of the search and the cut to the front doors at dawn.

The attached [Preview 06](lead-991-night.md#preview-06) is the previous silent desktop cut, not this route. It runs 26 seconds with flashes at 13–14.5 seconds.

## Repeat the check

Use the [recorded controls](../../tools/lib/homeward-route.mjs) and [browser recorder](../../tools/lib/homeward-live.mjs) with the R701 game and R702 test files. Keep the [previous night](lead-1166-unveil.md#repeat-the-check) and its dependencies. The following commands read the three existing recordings. Use a fresh workspace with unused destinations for a replacement recording. In that workspace only, substitute run for read in the first command that uses the recorder, and write for read in the last command. One renderer at a time.

```sh
export GAME_ROOT=out/work/trial548 DIORAMA=out/work/diorama532
node tools/lib/homeward-run.mjs read
node tools/lib/homeward-check.mjs all
node tools/lib/homeward-eyes.mjs
node tools/lib/homeward-guard.mjs
node tools/lib/homeward-stills.mjs read out/work/proof459
```

MEASURED: the [play check](../../tools/lib/homeward-check.mjs) compared the recordings with the ordinary engine and checked that dividing the controller packets for pictures did not change the steps, rule calls or events. The [eye check](../../tools/lib/homeward-eyes.mjs) compared 9 matching player poses on all visits and 3 more on the two lit visits. The [separate count](../../tools/lib/homeward-guard.mjs) verified 196 live eyes and 140 per-eye Statue comparisons. It rejected 52 altered copies. The 336 recorded layers include checks of the same pose. They are not 336 separate instants.

| Route | Packets | Last night step | Rule calls | Stereo samples | Layers | Poses checked for Statue |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Unlit | 1,200 | 39,136 | 2,610 | 25 | 79 | 18 |
| Beam ahead | 1,208 | 39,241 | 2,617 | 30 | 101 | 23 |
| Office locker | 1,356 | 43,186 | 2,880 | 43 | 156 | 29 |

| Route | Archive bytes | Distinct stereo images | Archive receipt |
| --- | ---: | ---: | --- |
| Unlit | 8,054,442 | 26 | 100e7ce1cfdfe938e9ae36dbc175cfd35f0015fbdc35ee3835a3b08fba91c7a1 |
| Beam ahead | 10,899,652 | 45 | 6d2c042f6f4396a8d822d95193cef200316c912fb797b4b5c088835386016e7d |
| Office locker | 11,956,803 | 65 | 49c6d5c42d1f25ce3416493664d742b27376dfa66ad9d07970a0d56659db9d81 |

MEASURED: installed package c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa. Common live view f7c8eb1fd1227f2b964deb4e134b1a2b2e1933e25935fa6209e073d9024a4be2. Play check 4de7826ae2c43734eff690f83b10f19df222dae5ffb376e1ca4f3dd870e921e2. Eyes 3314557b06867828df717869ab45a6058bad38185f2defa20047b90c385d6aac. Independent check d9a35b972430a2adcb434b855ae124a27655234e455ffa3489f7f4e06f475554. Picture record 844fcd23a1ead3da8402ed5894ff8e2190e069167d753ebdeff2d98f4f2e9a6d. These are reproducibility checks, not a visual score or an independent human review.

## The next run

R703: Turn off the flashlight on reaching the office locker at step 39,352 instead of 39,528. Replay the same left-hand pull from the title and follow the Statue catch through the night report in both eyes. Check whether the entry fade or the locker front hides the first lunge. If a stale fade is responsible, fix just that handoff. Keep the move into cover black, preserve the later win and do not change the hunt, brightness or player controls.

Use the [earlier switch test](../../tools/lib/homeward-check.mjs) as the movement control, not as image evidence. Compare the final entering step, first hidden step, first flash, dark turn and return of the beam. Keep the [previous gallery fix](lead-1166-unveil.md#what-changed) separate from the office entry.
