# Turning past the Statue with both sticks

MEASURED · Dec 22, 7:56:50 AM MT · Lead 1064 · R588 · Game faadefd76f702defd7490e94d78a4597e0e08298

The guard can run past the Statue while looking at it, without twisting the flashlight behind the body. Turning the light off during the turn ended the run in the Sculpture court. Keeping it on until the arch bought 6.75 game seconds, enough to get through the office door and press Restart. The Statue caught the guard as the recorder counted its first 0.25 seconds of work. Neither run restored the cameras.

## What the player sees

- [1113 · The running turn](../../deliver/Horror%20VR%20Game%20-%201113%20-%20Turning%20past%20the%20Statue%20stand-in%20without%20stopping%20the%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg). The guard looks up while passing the Statue in the Armour hall. The turn is already underway at the top. The bottom pair is step 32783, the first step past its feet.
- [1114 · Same position and view](../../deliver/Horror%20VR%20Game%20-%201114%20-%20Flashlight%20off%20and%20on%20at%20the%20same%20turn%20and%20the%20early%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). The top two pairs show step 32845 in separate visits. The lamp is off in A and still on in B. The lower pair shows the Statue reaching the guard in A. That flash comes from the catch, not the guard turning the lamp on again.
- [1115 · At the office](../../deliver/Horror%20VR%20Game%20-%201115%20-%20Crossing%20the%20office%20doorway%20and%20pressing%20Restart%20before%20the%20Statue%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). In B the guard crosses the threshold, presses Restart with the left index finger and gets caught. The middle pair is the last free step. The bottom pairs of 1114 and 1115 are both 50 steps into the lunge.

MEASURED: the [picture writer](../../tools/lib/turn-run-stills.mjs) used nine ordinary stereo views, not the diagnostic redraws. Both 640 × 640 eyes at original size, 60 px headings outside the pictures, no exposure lift or crop. Each 1280 × 2100 JPG was inspected at full size. All nine rows were checked against the recordings and read back after sharing. Picture record ddcd7695c53b7a184443b7290355763a03ef6a0d4dbc8447399388ae583244a0.

[Preview 06](lead-991-night.md#preview-06) is an earlier silent, 26-second desktop edit of a different night with three repairs and dawn. Flashing lights at 13–14.5 seconds. It is not a film of this test.

## The running turn

MEASURED: both visits started at the title on Night 1, seed 19. The Workshop controls were fixed at 222.75 s and the Armour hall motion sensor at 343.5 s. The cameras went out at 532.25 s. The guard checked the tablet from the sentry box, lowered it and pushed the handle with the left hand. A 149 mm push did not open it. At 151 mm the game received one exit request. Exit started at 543 s and finished at 543.75 s.

The [controller sequence](../../tools/lib/turn-run-route.mjs) was fixed before opening the game. The right trigger switched on the flashlight at step 32642. The left stick maintained the sprint while the right stick turned the body 180° over steps 32726–32845. The [walking check](../../tools/lib/turn-run-trace.mjs) integrated the controls over the walkable floor. The guard ran 8 m in those 120 steps, with at most 26.14 mm of sideways drift. No teleport, moved enemy, forced beam or checkpoint.

The right controller stayed 51.60 cm from the head while the light was on. Its largest horizontal and vertical angles relative to the rig were 31° and 44° during the half turn, 36° and 44° over the run, to the nearest degree. This avoids the [backward wrist](lead-1063-running-light.md#one-sprint-and-two-directions). It does not establish physical tracking or comfort.

Only the timing of the second trigger pull changed. The visits share 1044 packets through 32805, 2188 identical rules updates and 5 identical stereo samples before the change. The guard's position, view and hand light aim match through the last free step of A, 33105. Both pass the Statue's feet at 32783, then cross D15 into the court at 32980. The lateral difference from the feet just before passing is 0.64 m, not a clearance measurement from the hands.

| Run | Switch off | Holds | Last hold | Steps held | Distance run | Loss | Contact step | Report |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| short | 32806 | 11 | 546.75 s | 165 | 29.00 m | 551.75 s | 33106 | 4:35 AM |
| long | 32954 | 20 | 549 s | 300 | 47.53 m | 558.5 s | 33511 | 4:39 AM |

In A the guard has stopped running and is turning for the office when caught. B runs through D20 on step 33324 and stops at the desk. The short and long runs have 435 and 713 moving steps respectively. Nine extra holds give 2.25 seconds of extra stationary time, not a 6.75-second stun. The latter is the difference between the two losses on this path. All times are game times, not headset performance measurements.

## The light and the view

The [light check](../../tools/lib/turn-run-light.mjs) treats a hold, a lit model and a visible head as separate questions. The simulation samples the beam every 15 movement steps. It starts a hold on the following step. During the turn the drawn rig trails the completed rotation by one 1.5° step. Applying that step to the controller ray reproduces the rules direction. The view is neither the rules ray nor the flashlight.

The [browser recorder](../../tools/lib/turn-run-live.mjs) reads the hand light, mesh, root and nine joints. An independent replay checks the stationary pose and rebuilds the posed vertices from the rest positions and joint transforms. The table counts intersections with the drawing cone and head vertices in it. Neither count guarantees that a face is lit or visible. The head angles are the player's view, in degrees.

| Run | Step | Lamp | Statue | Triangles | Head vertices | View yaw | View pitch |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: |
| short | 32783 | on | held | 26 | 0 | 94.50° | 40.62° |
| short | 32845 | off | moving | off | off | 1.50° | 12.00° |
| short | 32953 | off | moving | off | off | 0.00° | 6.00° |
| short | 32980 | off | moving | off | off | 0.00° | 3.23° |
| long | 32783 | on | held | 26 | 0 | 94.50° | 40.62° |
| long | 32845 | on | held | 436 | 221 | 1.50° | 12.00° |
| long | 32953 | on | held | 436 | 221 | 0.00° | 6.00° |
| long | 32980 | off | moving | off | off | 0.00° | 3.23° |

## Both eyes

MEASURED: in both visits the head projected inside the 64 × 64 grid of each eye on all 120 steps of the half turn. That checks placement only. The [eye check](../../tools/lib/turn-run-pixels.mjs) also compared actual 640 × 640 images in each eye at six steps of the turn: 32730, 32760, 32783, 32790, 32805 and 32845. Each passed the contrast test in both eyes with the head clear of the frame edges. There was no full-resolution contrast check between those samples.

The grid can miss a small cut at an edge. A second calculation uses the head's full ellipsoid and the tangent rays from each eye. The narrowest margin across both turns was 87.26 px. Each entry gives the minimum gap in a 640 px lens and the step where it occurred. The calculation also passed checks with a sphere just inside, tangent to and just beyond each edge. These are limits of the stand-in's projected outline, not the bounds of the finished creature.

| Run | Eye | Left | Top | Right | Bottom |
| --- | --- | ---: | ---: | ---: | ---: |
| short | left | 150.27 at 32764 | 137.55 at 32791 | 87.26 at 32803 | 275.76 at 32730 |
| short | right | 137.48 at 32764 | 137.55 at 32791 | 100.82 at 32804 | 275.76 at 32730 |
| long | left | 150.27 at 32764 | 137.55 at 32791 | 87.26 at 32803 | 275.76 at 32730 |
| long | right | 137.48 at 32764 | 137.55 at 32791 | 100.82 at 32804 | 275.76 at 32730 |

For each comparison, hold time still, omit only the Statue, then restore it. The restored RGB and draw counts must match the original. Strong counts pixels inside the head outline where the summed RGB value changed by more than nine. Cells and mean are for the whole eye. A 4 × 4 cell counts if its mean brightness changes by more than 12 weighted levels. Signal needs a strong head pixel, at least 12 cells and mean change of at least 16 across those cells. Outside refers to the head. Left / right counts are never averaged.

| Run | Sample | Strong | Cells | Mean | Result | Head touches edge |
| --- | --- | ---: | ---: | ---: | --- | --- |
| short | step-32730 | 581 / 585 | 609 / 559 | 52.8 / 53.3 | signal / signal | no / no |
| short | step-32760 | 2040 / 2101 | 2745 / 2545 | 44.4 / 42.3 | signal / signal | no / no |
| short | step-32783 | 5049 / 4939 | 4599 / 4336 | 92.4 / 90.5 | signal / signal | no / no |
| short | step-32790 | 5791 / 5673 | 5527 / 5607 | 87.5 / 86.9 | signal / signal | no / no |
| short | step-32805 | 3315 / 3294 | 1691 / 1945 | 40.5 / 40.3 | signal / signal | no / no |
| short | step-32845 | 584 / 542 | 39 / 43 | 38.9 / 35.9 | signal / signal | no / no |
| short | step-32953 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| short | step-32980 | 2669 / 2246 | 450 / 327 | 23.5 / 25.2 | signal / signal | yes / yes |
| short | step-33105 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| short | interrupted | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| short | end-50 | 310404 / 339795 | 22361 / 24072 | 186 / 186.4 | signal / signal | yes / yes |
| long | step-32730 | 581 / 585 | 609 / 559 | 52.8 / 53.3 | signal / signal | no / no |
| long | step-32760 | 2040 / 2101 | 2745 / 2545 | 44.4 / 42.3 | signal / signal | no / no |
| long | step-32783 | 5049 / 4939 | 4599 / 4336 | 92.4 / 90.5 | signal / signal | no / no |
| long | step-32790 | 5791 / 5673 | 5527 / 5607 | 87.5 / 86.9 | signal / signal | no / no |
| long | step-32805 | 3315 / 3294 | 1691 / 1945 | 40.5 / 40.3 | signal / signal | no / no |
| long | step-32845 | 497 / 495 | 247 / 259 | 39.3 / 37 | signal / signal | no / no |
| long | step-32953 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | step-32980 | 208 / 209 | 11 / 12 | 32.4 / 30.9 | low contrast / signal | no / no |
| long | step-33105 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | step-33324 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | step-33475 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | step-33505 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | step-33506 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | step-33510 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | interrupted | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| long | end-50 | 337647 / 335158 | 24561 / 23873 | 109.8 / 109.8 | signal / signal | yes / yes |

An independent read of the lossless images reproduced all 27 comparisons. No sampled part crossed the near plane on 3,168 rays in A or 4,608 in B. Near-plane clearance does not rule out clipping by the edges. In A the head is outside at 32953, cut by the left edge at 32980 and outside again at 33105. The turn is not a continuous visibility pass for the entire chase.

In B the head fits at the court door, step 32980, but only the right eye meets the contrast threshold: 11 qualifying cells on the left and 12 on the right. At the office door, the desk and the press (33324, 33475, 33505, 33506 and 33510) neither eye has any projected head pixels or strong differences when the Statue is omitted. Picture 1115 shows a very dark glove on the ring and a bright, featureless stand-in at the lunge.

## Touching Restart

MEASURED: only B reached the recorder. The [button check](../../tools/lib/turn-run-panel.mjs) compared 19 samples to the replay. It measured the fingertip against the cap's rest plane, not against the moving face. Positive depth means inward. Pressure counts from 6 mm with the tip over the button. Both controllers had neutral buttons and sticks for the four readings here. No trigger substitute.

| Step | Rules time | Depth | Press | Work | Instruction | Gap in px, left / right |
| ---: | ---: | ---: | --- | ---: | --- | ---: |
| 33505 | 558.25 s | -24.979 mm | no | 0 s | Hold the recorder button until the timer ends (8.0 s) | 66.40 / 66.40 |
| 33506 | 558.25 s | 10.021 mm | yes | 0 s | Hold the recorder button until the timer ends (8.0 s) | 66.40 / 66.40 |
| 33510 | 558.25 s | 10.021 mm | yes | 0 s | Hold the recorder button until the timer ends (8.0 s) | 66.40 / 66.40 |
| 33511 | 558.5 s | 10.021 mm | yes | 0.25 s | no prompt | not playing |

On 33506 the left finger pressed. The cap, the model and its hand target agreed. The last free step at 33510 still had zero credited work. The following rules update counted one quarter second and ended play. The light stayed red and the job had no completion time. The tablet did not regain a feed. No third repair was awarded.

On that last update the [standalone replay](../../tools/lib/sentry-xr-play.mjs#L113) still draws the start of the interval. Its cap is at rest. The [game](../../src/game/game.js#L198) stops interpolating work when play ends, so it draws the [current count](../../src/game/session.js#L202). The [slide](../../src/game/things.js#L611) covers 2 mm in 7.75 s. The first 0.25 s therefore moves the cap 0.06452 mm, even though the repair is only 1/32 complete. The two positions were checked separately. A test copy with the cap and grip both left at rest on contact was rejected.

The instruction was wholly inside both lenses at 33505, 33506 and 33510. The smallest vertical gap from the bottom of the instruction to the top of a box enclosing the button ring, including its thickness, was 66.40 px. That does not prove that the glove leaves the button visible, or that a player can read the instruction under pressure.

**Turning the head alone cannot show the Statue's head and the Restart ring together at this spot.** The [sight-line check](../../tools/lib/turn-run-panel.mjs#L32) fixes the player's eye midpoint at each sample and allows any rotation. In this emulator the two eyes look in parallel, each with a square 90° view. Its widest span, from corner to opposite corner, is 109.47°.

Enclose the posed head and the ring, wire included, in separate spheres. Add half the eye spacing to both radii so that either eye can see either target. For each sphere, the widest possible ray from its centre direction has angle arcsin(expanded radius / distance). Subtract both allowances from the angle between the centres. Even this lower bound on separation exceeds the diagonal by 5.05° or more. Values rounded after comparison.

| Step | Centres | Head allowance | Ring allowance | Minimum separation | Diagonal | Excess |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 33505 | 127.29° | 7.92° | 4.84° | 114.53° | 109.47° | 5.05° |
| 33506 | 128.18° | 8.09° | 4.84° | 115.25° | 109.47° | 5.78° |
| 33510 | 131.92° | 8.79° | 4.84° | 118.28° | 109.47° | 8.81° |

This excludes a head turn at these three instants, not a different approach, a lean, a changed enemy position, a glimpse of its body, or a press by feel. A copy with the head moved into line with the ring failed the check. The view on a physical Quest is UNKNOWN.

## Warning and catch

MEASURED: the Statue started hunting and requested the sting at 544.25 s. The warning check starts at 542 s in cover. Each listed span includes both endpoints and only pre-contact updates. Distance is the game's path distance at the last rules update before contact. These are requests from the simulation. Actual sound playback and whether anyone could hear the warning are UNKNOWN.

| Run | Statue music requests, s | Sting | Last warning | Distance | Mode |
| --- | --- | ---: | ---: | ---: | --- |
| short | 542–551.5 | 544.25 s | 551.5 s | 1.82 m | chase |
| long | 542–558.25 | 544.25 s | 558.25 s | 1.16 m | chase |

The last free picture is separate from contact. Projected counts the pixels under the head outline. Changed counts strong differences anywhere in the eye after omitting the Statue, which can include its shadow. A few changed pixels alone do not establish recognition.

| Run | Last free step | Projected left / right | Changed left / right | Activity at catch | Work | Title time |
| --- | ---: | ---: | ---: | --- | ---: | --- |
| short | 33105 | 0 / 0 | 24 / 0 | idle | 0 s | 4:35 AM |
| long | 33510 | 0 / 0 | 0 / 0 | fix | 0.25 s | 4:39 AM |

Both runs requested a scream at contact and a hit after 0.82 s. The lunge at +50 is not advance warning. Black was sampled at +85 and the title report was checked at +180 and +240. Both reports identify the Statue and credit two of three faults. These are two losses, separate from the [completed night](lead-1058-vigil.md#dawn-and-the-title).

## Reproduction record

Use the [replay guide](../../FLOWS.md#turning-past-the-statue-with-both-sticks). The five added observation boundaries do not alter the underlying movement, patrols, events, rules or outcomes. The [paired check](../../tools/lib/turn-run-check.mjs) rejected 61 altered copies, including wrong eye data, hand movement, missing warnings, early repair credit and restored cameras. The second visit can reference matching files from the first only after comparing their contents. Stored and reused count image files, not displayed frames.

| Run | Live packets | Tail | Rules | Body steps | Stereo groups | Draws | Stored | Reused | Rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| short | 1140 | 5 | 2208 | 33106 | 13 | 35 | 22 | 0 | 23 |
| long | 1171 | 5 | 2235 | 33511 | 18 | 50 | 16 | 11 | 38 |

MEASURED: 2,311 live packets, 2,321 including both held tails after contact, 4,443 rules updates, 66,617 body steps, 31 stereo groups and 85 draws including diagnostic views. No page errors, failed or blocked requests across 242 requests. No change to gameplay, assets, settings or deployment.

- Records base f7ab8322dc002b34fbacadf7f57d27d0e71bd2ec. Game faadefd76f702defd7490e94d78a4597e0e08298, tree 1cc49ae25b6097446038d932c7a670598897c3b9. Package of 130 files, manifest cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730, game script 44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- short: visit d179d18152d39324c66c06fe458882f2217b6978a60e2d5e768ad9ccda73b3a3. Observations adfaf50edf8e25fba27533d5e7a7637af6daff62d1a6facdf8a0df6e4d6d247c. Delivered controls 14011bea264c4f7e54f0f12df3171bd33eb02906ef22c2e8ea917558b380d730. Rules e89e38c00ca707f40d1ea5748068d2f66ae9b323898fc1b5d50e17e80eb533ef. Light 7346135e00e7e5464c4acc60213344b69bc5e28aadc57414c55e7053c7a1f3a0. Eyes 5eecd455734144b8a2e81d648450234b72b7630ff74cb29199b041a92da32ea9. Recorder 4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945. Warning bf558c8e037b482fded9d7b9023d2e98c6774165ea3b46e7c46332100a8d2f01.
- long: visit 266688478a3c073e8fe12b9240929576619229a0fcf0668cd9a03e9ca5620c75. Observations 1695bc07abaac3fc93a96b2e36c4f0afac55920043347e4b55545782ebfbb6c3. Delivered controls 0ddb509a258aeef67f7aa5e51c0c094bfb302a2b8b7bca78f742ea8b39661905. Rules 92877649d8ec6da822fbaae60bde8a630876c628139b9088dbf1551c28cef783. Light fd7c50d8b33799980b6061608dd7e85772d37be3b2330682e2f094c530d13de0. Eyes e6d3a39a76c02f91eb48057544b43f6d15df10dcd9721aa8c0f2753eced124b3. Recorder b9297e7d9e4e077ad210920e5b55a8219e1e570c8eb021afe10f58b04842bf08. Warning b3ddc36bca20117d04d9da2f1bf303eb5ae86e6585e4182c4c586be3f4c2ec6d.
- Pair 2750f2b6488936c4d7b86022fe149782e37a05907a589f3766ba20d0e95de92e. Independent RGB bf9e41ff59e01a50e84eb554c4c585db6e0379c4f8c1261d4f04a415f9c96e11. Original replays 7511b359ce82ecfe05188366552a9a0d0141fefc53bf2d88d16b70e4b19879bf. Turn samples 884e563351853aed4179e56d5c1b7ea3127b9fe215ddeedbcb3d46e31581809b. Evidence seal f20fbdaabb7771a076e810695c00353df1fe5b2310399c9e68253e7b98f8b788.
- Timed starts through status 66. Browser jobs 446xrStrafeShort 674 s, 446xrStrafeLong 824 s. Lowest sampled free 2,109,728 KiB. Nonzero exits 446firstEyes (1), 446recordLinks (1), 446checkedPair (1). The first reader mistook offscreen shadow draws for tablet activity. Checking the actual feed counter and restored draws fixed the reader without replaying the browser.
- [Workspace record](../PROGRESS.md#workspace-record): exact recovery of duplicate Git-backed trial files, inactive scratch indexes and 322 unsealed diagnostic exports checked before and after storage changes.

## Next playable step

R589: use the same inputs through D20, with this loss as the control. Start defending before the desk. Test a different approach with the right flashlight forward and the left index finger on Restart. Check what the guard can see as well as the light rule, the button, the timer and the cameras. No automatic aim, forced progress, turned camera or rule change. If the two targets cannot be reached together, record the limit and move on to a playable choice rather than prescribing a backward wrist.
