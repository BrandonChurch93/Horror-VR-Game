# R703 · The Statue behind the office wall

Dec 25, 1:19:25 PM MT · Lead 1168 · Rough game · [Try the two timings](../../FLOWS.md#switching-off-at-the-office-locker)

MEASURED in software Quest 3 emulation on the [unchanged game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f). With the same run and left-hand pull, switching the flashlight off on arrival let the Statue catch the guard in the office locker at 5:29 AM. Keeping it aimed back for another 2.93 seconds led to dawn with all three repairs done.

The early switch exposed a separate problem with the catch. The guard still faced the back of the locker when the picture returned. The entry fade had ended, but the wall was between the eyes and the Statue. [Picture 1471](../../deliver/Horror%20VR%20Game%20-%201471%20-%20Office%20locker%20at%20the%20same%20instant%20with%20the%20wall%20in%20place%20and%20removed%20for%20a%20VR%20test%20-%201280x1400.jpg) shows the same instant with the wall in place and with it removed for a test. No surface was removed from the game.

## The same pull

MEASURED: both new visits began at the title on Night 1, seed 9. The guard fixed the motion sensor at 111.75 s, the Staff phone at 296.75 s and the Paintings window at 528 s. The route matched the [recorded escape](lead-1167-homeward.md#the-locker-pull) through the first 1,146 controller packets. From the stop in Paintings, the guard ran 44.4 m in 666 steps, crossed D19 and D21, then stopped at the middle Security office locker, H22.

The [input check](../../tools/lib/latched-check.mjs) expanded the controls into individual steps. Only the timing of the right trigger press changed. Steps 39,352 through 39,527 differed in flashlight state, not body position. The left grip took the handle at 39,443. A 199 mm pull at 39,451 fell just short. A 201 mm pull at 39,452 reached the 200 mm limit and sent one request. The rules accepted entry at 39,465 on both visits.

| MEASURED on the same path | Off on arrival | Off during the blackout |
| --- | ---: | ---: |
| Right trigger step | 39,352 | 39,528 |
| Statue to locker node at the sight check | 2.154066 m | 11.352972 m |
| Sight limit with the light off | 8 m | 8 m |
| Clear line to the node | Yes | Yes |
| Statue saw the guard get in | Yes | No |
| Last night step | 39,541 | 43,186 |
| Rule calls | 2,637 | 2,880 |
| Report time | 5:29 AM | 6:00 AM |

MEASURED: on the early visit the [sight rule](../../src/sim/night.js#L346) recorded found, hide and caught at rule step 39,540, 659 s. The previous rendered step still showed entering under full black. Advancing one body step produced the first hidden state and catch age zero together. The finding is about the rule's navigation nodes, not the visual distance from the player's eye. On the [later visit](lead-1167-homeward.md#the-locker-pull), the Statue searched at 39,750 and returned to patrol at 40,470.

- Early report: “Night 1: The Statue caught you at 5:29 AM, with 3 of 3 faults fixed.”
- Later report: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

Both new recordings reached black at +85, stayed black at the +145 and +179 checks, reached the title at +180 and showed the report at +240. A fresh press started Night 2, seed 10, in the office. The plus signs count 60 Hz simulation steps after contact, not measured headset frames per second.

## Where the guard faced

MEASURED: the [normal turn](../../src/xr/index.js#L329) keeps the player's own heading until the first hidden view. It faces the opening before the entry blackout lifts, but only if the outer game phase is still night. The [later control](lead-1167-homeward.md#through-the-opening) made that turn. At step 39,541 the eye centre was at (21.2, 1.62, 39.5) m and the view faced north, yaw 0°. The early visit reached the same spot facing south, yaw −180°. The headset input itself had not turned. The outer phase was already caught, so the usual turn did not run.

The [headset catch](../../src/xr/index.js#L191) moves the creature toward the direction of the player's gaze rather than aiming the headset at the creature. The Statue started 133.141497° off that gaze. Its projected head first entered the two images at +8 / 8, left / right. The horizontal bearing reached zero at +12. By then the lunge was on the far side of the south wall.

## Fade and locker

MEASURED: the [first recording](../../tools/lib/latched-live.mjs) took the live view first. It drew each test twice, with and without the Statue, then restored the live view. The counts are pixels whose RGB changed when the Statue was removed from that same scene. A lighter wall by itself does not count. Each pair is left / right, with 640 × 640 pixels per eye. Fade 1 is black. The four locker tests also removed the fade.

| Step | Catch light | Fade | Game | No fade | No front | No locker steel | No fittings | No lining |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| +0 | on | 0.944444 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +1 | on | 0.888889 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +6 | on | 0.611111 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +12 | off | 0.277778 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +17 | on | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +18 | off | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +22 | off | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +27 | off | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +42 | on | 0 | 109,937 / 109,818 | 109,937 / 109,818 | 109,937 / 109,818 | 109,937 / 109,818 | 109,937 / 109,818 | 109,937 / 109,818 |
| +72 | on | 0 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 |
| +84 | on | 0 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 | 301,529 / 310,746 |

MEASURED: the entry views at 39,466, 39,528 and 39,540 were black in both eyes. The fade reached zero at +17. Removing it sooner did not reveal the Statue. Neither did removing the front, all the locker steel, the grip fittings or the hiding shell at those early samples. This is not the [earlier gallery exit fault](lead-1166-unveil.md#what-changed). No change to blackout timing is justified here.

## The south wall

MEASURED: the [second recording](../../tools/lib/latched-wall.mjs) split idle packets after contact to sample every step through +49. Expanded controls and all 30 shared views matched the first recording. This time the fade stayed as drawn. The diagnostic redraws omitted the steel back, the inner plaster, both plaster planes or both plaster planes plus the steel back. Each column again compares that scene with and without the Statue.

| Step | Game | No steel back | No inner plaster | No plaster on either side | No plaster or steel back |
| ---: | ---: | ---: | ---: | ---: | ---: |
| +6 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +9 | 0 / 0 | 0 / 0 | 0 / 0 | 36,366 / 36,922 | 36,366 / 36,922 |
| +12 | 0 / 0 | 0 / 0 | 0 / 0 | 24,204 / 23,862 | 24,204 / 23,862 |
| +17 | 0 / 0 | 0 / 0 | 0 / 0 | 30,665 / 30,760 | 30,665 / 30,760 |
| +22 | 0 / 0 | 0 / 0 | 0 / 0 | 45,701 / 45,888 | 45,701 / 45,888 |
| +27 | 0 / 0 | 0 / 0 | 0 / 0 | 55,517 / 55,424 | 55,517 / 55,424 |
| +33 | 0 / 0 | 0 / 0 | 0 / 0 | 97,545 / 97,603 | 97,545 / 97,603 |
| +38 | 0 / 0 | 0 / 0 | 68,682 / 68,723 | 152,497 / 152,496 | 152,497 / 152,496 |
| +42 | 109,937 / 109,818 | 109,937 / 109,818 | 166,340 / 166,454 | 224,931 / 224,899 | 224,931 / 224,899 |
| +49 | 354,785 / 366,249 | 354,785 / 366,249 | 367,470 / 377,105 | 382,985 / 392,660 | 382,985 / 392,660 |
| +72 | 301,529 / 310,746 | 301,529 / 310,746 | 363,551 / 374,682 | 381,131 / 392,173 | 381,131 / 392,173 |
| +84 | 301,529 / 310,746 | 301,529 / 310,746 | 363,551 / 374,682 | 381,131 / 392,173 | 381,131 / 392,173 |

MEASURED: at +17, with the catch light on, the Statue changed no pixels in either eye. With only the two plaster planes omitted, it changed 30,665 / 30,760 pixels. Removing just the nearer plaster left the second surface in the way. Removing the steel back did not change the count. At +38 the nearer plaster alone still covered the whole projected head. By then omitting just that surface revealed part of the Statue.

The [geometry check](../../tools/lib/latched-rays.mjs) rebuilt the stand-in's motion from the inputs. It used the recorded lens matrices, the actual office triangles and their material settings. It checked the projected head against both recorded outlines at 55 poses. Each ray starts at its own eye and stops at the near surface of the head shape, not the centre. A ray can cross more than one surface. The steel and inner plaster share the plane at z = 39.85 m, but the steel back faces away. The outer plaster is at z = 40.15 m.

At +17 both plaster planes were in front of all 2,514 / 2,509 projected head rays. The steel intercepted none. The first clear rays came at +39 / 39. At +39 there were 9,062 / 9,072 clear rays, but just 41 / 31 strong pixel changes in the projected head. Rays clear of those surfaces do not guarantee contrast. Nor does a visible front of the head prove that the rest of the creature clears the wall.

## When the Statue becomes visible

MEASURED: the first RGB differences came at +29 / 39. Only one left pixel changed at +29 and again at +37. Neither is a readable head. The first strong changes in the head outline came at +39 / 39. The [block contrast check](../../tools/lib/xr-booth-meter.mjs#L85) first cleared at +40 / 40, two thirds of a second after contact. A strong pixel has an absolute change greater than 9 in the summed RGB channels. The contrast check counts 4 × 4 squares whose mean luminance changed by more than 12. It requires at least 12 squares with a mean change of at least 16 across those squares.

| Step | Catch light | Head rays | Rays clear of tested surfaces | Changed pixels | Strong in head | Contrast clears |
| ---: | --- | ---: | ---: | ---: | ---: | --- |
| +0 | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +6 | on | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +8 | on | 3,024 / 2,141 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +9 | on | 2,649 / 2,679 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +12 | off | 1,803 / 1,804 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +17 | on | 2,514 / 2,509 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +22 | off | 5,736 / 5,735 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +27 | off | 8,973 / 8,968 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +29 | off | 14,590 / 14,585 | 0 / 0 | 1 / 0 | 0 / 0 | no / no |
| +33 | on | 31,073 / 31,093 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +38 | off | 71,639 / 71,588 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| +39 | off | 89,872 / 89,620 | 9,062 / 9,072 | 3,470 / 3,469 | 41 / 31 | no / no |
| +40 | off | 114,061 / 113,907 | 77,961 / 77,993 | 73,283 / 73,276 | 12,385 / 12,095 | yes / yes |
| +42 | on | 133,532 / 133,799 | 114,944 / 115,017 | 109,937 / 109,818 | 85,356 / 86,976 | yes / yes |
| +49 | off | 316,001 / 326,012 | 316,001 / 326,012 | 354,785 / 366,249 | 5,517 / 1,626 | yes / no |
| +72 | on | 309,731 / 320,245 | 309,731 / 320,245 | 301,529 / 310,746 | 284,316 / 293,901 | yes / yes |
| +84 | on | 309,731 / 320,245 | 309,731 / 320,245 | 301,529 / 310,746 | 284,316 / 293,901 | yes / yes |

MEASURED: both eyes cleared at +40 through +44 and at +46. The right eye missed at +45 and +47 through +49. Both cleared at the later samples +55, +60, +65, +72 and +84. At +42, a flash, the live Statue changed 109,937 / 109,818 pixels. UNKNOWN: what a person would recognise during the flicker, at unsampled instants or on a physical Quest. This is a test of the stand-in, not approval of the catch or final creature.

## Pictures

MEASURED: these are the original stereo views at native scale with captions outside the eyes. All eight rows were checked against their recorded frames. The time on the first two rows of 1470 stays at 655.75 s because the rules clock advances in quarter seconds.

- [1470: switching off and taking the left grip](../../deliver/Horror%20VR%20Game%20-%201470%20-%20Switching%20off%20the%20flashlight%20and%20opening%20the%20office%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The right hand aims back toward the doorway, away from the locker. The first two views differ by one movement step.
- [1471: the first view with the fade gone](../../deliver/Horror%20VR%20Game%20-%201471%20-%20Office%20locker%20at%20the%20same%20instant%20with%20the%20wall%20in%20place%20and%20removed%20for%20a%20VR%20test%20-%201280x1400.jpg). The upper row is the game. The lower row is the test without the south plaster at that same instant, not a proposed fix.
- [1472: the lunge and the night report](../../deliver/Horror%20VR%20Game%20-%201472%20-%20Statue%20stand-in%20at%20the%20locker%20and%20the%20night%20report%20in%20emulated%20VR%20-%201280x2100.jpg). Both live eyes at +42 and +72, then the report at +240.

The attached [Preview 06](lead-991-night.md#preview-06) is the previous silent desktop cut. It runs 26 seconds with flashes at 13–14.5 seconds. It does not show this test.

## Repeat the check

Use the [R701 game package](../../tools/lib/unveil-build.mjs), the [R702 locker recording and its dependencies](lead-1167-homeward.md#repeat-the-check) and the R703 test files. From the project root, run one command at a time. The commands here read the existing evidence. For new recordings use a separate workspace with the same inputs and unused destinations. There only, replace read with run in the two recorders and read with write in the stills command. Keep the first recording for the second. A reused image in storage must still match the actual readback.

```sh
export GAME_ROOT=out/work/trial548 DIORAMA=out/work/diorama532
node tools/lib/latched-run.mjs read before
node tools/lib/latched-check.mjs before
node tools/lib/latched-eyes.mjs before
node tools/lib/latched-wall.mjs read
node tools/lib/latched-rays.mjs
node tools/lib/latched-cover.mjs
node tools/lib/latched-guard.mjs
node tools/lib/latched-stills.mjs read out/work/proof460
```

| Visit | Packets | Stereo samples | Layers | Distinct images | Archive bytes | Archive receipt |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Fade | 1,282 | 30 | 241 | 40 | 5,268,622 | a3eacd5e6028c83c450bf29eb0d13887fed0714f41eb7e2a9f108e4c5f1a0fdc |
| Wall | 1,326 | 74 | 383 | 87 | 7,779,923 | c53ff289aa8fa57b741992b5411a0b4a83874bb9ce79f05d442539cbe3862854 |

MEASURED: Chromium, emulated Quest 3, WebGL2 on SwiftShader, matched to the earlier control. The 624 layers include diagnostic redraws at 104 stereo samples, not 624 moments of play. A [separate count](../../tools/lib/latched-guard.mjs) checked 208 live eye images, 180 per-eye Statue comparisons, 226 diagnostic comparisons and 12 grip readings. The checks rejected 51 altered copies. This is not a separate human review.

| Reproducibility record | SHA-256 |
| --- | --- |
| Game package | c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa |
| Early and late controls | 922fb85111644b64698b71c268215d60c29b86cf13476b4ac95c1d3b1e489e8f |
| Fade and locker | 7d8ea4d7a05e473688e54e22e115df4f1d0641522eaf35231d9c0d39c3a02784 |
| Matching views | 5ddfe30b6bd7ac0d889e343c653d6f957f4ab4a115ab27391c5b9c5a762a638b |
| Rebuilt head transforms | 98d97058b04f47e0ed2a7c88adf56cccc3fed85c6c5b33cd50d570fa221ac2e5 |
| Stereo images and wall geometry | 37d944ed39ac58ba0b3aec7ce92389f49fe6a001f0442feb9dd958f6206cd4fd |
| Recount and deliberately damaged copies | 5364d33088464acdd8928116ac7c0c22bcaa308ae51243fee48de89b71e9ef89 |
| Picture record | 90712a5c050522263823e2251c27a09394cdcaf382b4b25c2ed42c7a916aac22 |

## The next run

R704: Test the missing turn on the first hidden step when the Statue catches the guard at that same instant. Use the normal locker exit direction under the existing blackout, not a turn toward the hunter. Keep the head and wrist free during play. Compare both eyes, solid surfaces and head clearance through the lunge. Preserve the later win, disabled turns, other catches and Night 2. Keep the trial out if it reveals the Statue through steel or plaster.

Compare against the [ordinary turn under black](lead-1068-locker-turn.md#what-changed), not a camera aimed at the Statue. Measure the final entering view, the first hidden view and the view after the fade. Keep the real grip, search and rule timings. Test the front as well as the back of the locker. A change that trades the wall for a [creature passing through the steel](lead-1159-wick.md#why-the-trial-stays-out) is not a fix.
