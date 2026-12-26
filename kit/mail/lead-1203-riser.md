# Letting the Listener pass at the Service corridor cupboard

Horror VR Game · R738 · Dec 26, 11:59:08 AM MT · rough night, movement and hand controls

MEASURED: After a sprint from the Workshop, the guard stood still and let the Listener pass. One left-stick input moved the guard 16.7 mm in a matched run and drew a catch at 270 s. On the escape, the guard pulled the cupboard open, hid, pushed out and went 3 m east. The Armour hall alarm was still active. This is an alternate route through the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). No new hide, rule, light, model or catch was installed.

## Pictures

MEASURED: The pairs use the game's left and right eye transforms. Blue marks the head, yellow the ears, red the jaw and green the grip. These are depth diagrams of the stand-in, not lit game frames. They omit glass, text, shading and the fade. Only the striped row highlights a surface that the guard could not see.

- [1589, stop or take one more step](../../deliver/Horror%20VR%20Game%20-%201589%20-%20Holding%20still%20or%20moving%2016.7%20mm%20during%20the%20Listener%20search%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The first two rows show the same night time, 270 seconds, on separate runs. The third row shows the lunge 0.30 seconds after contact.
- [1590, the close pass](../../deliver/Horror%20VR%20Game%20-%201590%20-%20The%20Listener%20passing%20the%20guard%20by%20the%20Service%20corridor%20cupboard%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). At 270.25 the right eye has a sliver of the head. A quarter second later both eyes lose it behind plaster and the body. At 270.75 both eyes have it back. The body stays in view.
- [1591, caught on the way in](../../deliver/Horror%20VR%20Game%20-%201591%20-%20Where%20the%20metal%20hides%20the%20Listener%20during%20a%20cupboard%20catch%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Another run. At +17 only the edge of the jaw clears the cupboard. The stripes locate the head behind the metal at that same instant. At +19 the head projects through the metal.
- [1592, the escape](../../deliver/Horror%20VR%20Game%20-%201592%20-%20Pulling%20the%20cupboard%20open%20and%20escaping%20down%20the%20corridor%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). Left grip after a miss, the push back out and the view three metres east of the cupboard. The hand moved 201 and 151 mm on the successful attempts. The game limited the handle travel to 200 and 150 mm.

Each picture has three 1,280 × 700 rows. Each row has a 60-pixel heading and two 640 × 640 views. I inspected the four JPGs at full size. The twelve rows rebuilt from the controller inputs, the four original JPGs matched byte for byte and the four shared copies decoded to the same RGB values. The existing [Preview 06](lead-991-night.md#preview-06) is a different, silent 26-second edit with flashing lights from 13 to 14.5 seconds.

## Ten approaches

MEASURED: Each test starts at the title with seed 19. The guard hides under the scaffold, leaves it and [fixes the Workshop climate controls](lead-1053-scaffold.md#the-workshop-repair) at 222.75 seconds. Instead of going to the [trolley](lead-1054-trolley.md#one-path-two-outcomes), the guard turns east for H10. Every stick, head and hand sample is set before the game starts. There is no saved night, forced chase, actor repositioning or jump to cover.

| Run | Change after the repair | What the game did, seconds from midnight |
| --- | --- | --- |
| quiet | Take the east lane at a sneak | Listener heard the guard at 247.50 and caught up at 247.75. |
| sprint | Same turn, then run | Heard at 242.50, caught at 243.00. |
| rush | Start running back at the job | Heard at 229.75, caught at 235.50. This is not the matched sprint. |
| wait | Wait 20 seconds at the junction and sneak | No footstep heard. Hidden at 279.00, out at 289.00. |
| chase | Same wait, sprint and release just short | Caught at 267.75 before a second grip. |
| clean | Same sprint, finish the first pull instead | Entry accepted at step 16,044. Caught while entering at 267.75. |
| brake | Run past the crates, centre the stick and creep up | The last approach brought the Listener back at 269.25. Caught at 269.75. |
| hold | Stop before that approach and look west | The Listener searched, passed and gave up. Hidden at 277.25, out at 289.00. |
| twitch | Change one axis on one step of hold | Caught at 270.00 while looking west. |
| release | Same path as wait, but leave the hand open after the miss | No H10 entry or exit. Still outside when the test ended. |

Six pairs had identical controller samples, body states and night events through the last common step. The pairs are quiet/sprint through 14,544, wait/chase through 15,744, chase/clean through 16,043, brake/hold through 16,143, wait/release through 16,650 and hold/twitch through 16,188. The rush is separate. All seven catches kept the Workshop repair, cut to black at +85 and returned to the title. A fresh trigger started the next night with seed 20. Calling the VR exit twice left keyboard and mouse in control without changing the night state.

## One step

MEASURED: On hold and twitch, the guard waited 20 seconds, ran 9.733 m east, centred the stick for a step to cancel the run, then crept 3.2 m and turned. Both runs looked west before the hand went to the cupboard. The last running sound the Listener heard was at 265.00. At 267.25 the path before its move was 3.458 m, outside the 2.5 m hearing radius for a sneak. Checking the range after its move instead would put the sound inside the radius at 2.260 m. The game correctly checked hearing first.

At step 16,189 only the forward axis of the left stick changed, from zero to −0.5 for one step at 60 Hz. The rest of the planned inputs were identical. The movement was 16.667 mm. This is a test input, not a physical controller drift measurement or a general danger threshold.

- Still: no footstep at 270.00. Closest search sample at 270.25, 1.517 m direct and 1.533 m by the path. The guard stayed outside the cupboard during the pass.
- Moving: the step registered at 270.00 within hearing range, 1.895 m by the path. After the Listener moved, the gap was 0.781 m direct and 0.808 m by the path. The game recorded a catch. Both pictures in the comparison use the 270.00 night callback, not an identical body step: the moving run stopped at 16,201 and the still packet finished at 16,203.

## The grip and the alarm

MEASURED: On hold, releasing at 199 mm did not request entry. The door returned to rest. A fresh grip pulled to 201 mm at step 16,555 and the game started the entry at 276.00 seconds. At 277.25 the guard was hidden and the Listener returned to patrol. The cupboard sound came from 3.52 m away, beyond its 2.5 m range. On wait the same sequence worked later. The open-hand control traced the same motion without requesting entry.

The guard looked 30 degrees left, straight, 30 degrees right and straight again. The grille stayed fixed. The projected opening covered 134,357 / 148,374 samples on the left turn, 194,560 / 194,560 straight and 148,374 / 134,357 on the right turn. These counts are left / right, not a brightness test.

At 285.25 the Armour hall motion sensor broke. With Camera 1 of 9 (Lobby) selected, the tablet first showed no jobs, then listed the broken sensor in the Armour hall. Camera 1 is the selected feed, not the location of the repair. A 149 mm push failed. A fresh 151 mm push requested exit at step 17,281. The guard started leaving at 288.25, was free at 289.00 and reached (51.95, 11.65) at step 17,576, night time 292.75. The quiet and sprint escapes matched in both eyes at five sampled moments: looking ahead, at each push, just outside and at the end. Neither reached dawn.

## What hid the head

MEASURED: On the still run, head samples at 270.25, 270.50 and 270.75 were 0 / 184, 0 / 0 and 1,099 / 1,094. At the middle sample the wall covered 621 / 1,432 and the body covered 115 / 94. Other parts of the stand-in accounted for 22,169 / 21,917 visible samples. This is a partial obstruction, not a missing creature.

The separate clean catch was a different problem. The test checked every step from contact to +24. At +17, the first step with zero fade in this catch, the jaw covered 1,025 / 1,021 samples but the cupboard metal covered all 52,366 / 52,468 projected head samples. At +18 the head showed 1,334 / 1,299 samples, at +19 it showed 52,912 / 52,946. Leave that intersection open. Do not make the creature visible through solid objects, force the player's view or change the timing of the catch.

Two early checks stopped on incorrect assumptions about the grille. The recorded aim is at eye height, not at the centre of the asymmetric opening. The public XR reading reports its angle in degrees, not radians. The corrected check transforms the four corners of the actual opening, tests the overlay grip separately and verifies the surface counts with independent triangle rays. All 65 paired poses from the first successful check matched in the expanded set of 84. Across those 84 pairs the check used 755 independent rays. UNKNOWN: how legible the stand-in, grille and gloved hand are under game lighting on hardware.

## Repeat the check

Use the project root and installed game inputs. Run one job at a time with the free-space guard and an unused output directory. The first script runs the direct movement and night checks and compares them with the game's installed XR loop. The second repeats the XR run. The depth and picture commands use the original corridor mesh and the same controls. No browser, WebGL context, timed render or audio generation is involved.

```sh
node tools/lib/riser-check.mjs
node tools/lib/riser-room.mjs
node tools/lib/riser-depth.mjs
node tools/lib/riser-stills.mjs labels
node tools/lib/riser-stills.mjs write out/work/riser-check
node tools/lib/riser-stills.mjs read out/work/riser-check
```

MEASURED: Node 20.20.2. The XR loop and the direct run agreed on 160,825 body steps and 10,729 night callbacks across ten starts, with one callback per 15 steps starting at zero. The hearing and contact calculation checked 1,729 callbacks from 225 seconds onward. The fixture uses two eyes 63 mm apart and real game rules, but no headset or browser.

- Service corridor SHA-256: dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Matched controls and results: 05c8431264a6d8665d4b1c28b86b1ed135163ef7f94f403d6f85e7b395b19860.
- Depth runs: hold 5defd4733912d1b776813a31098d3adb4dab9cf7d8b384510f96d661467e7013, twitch eb879da018fbf7ff317f85a88823d8c29ef12ca628c86e403109c6e207951678, clean 277e03fa5267d084a3fbe371a75a386b55fa8dab8340005b90b57fa3f6354f96, wait 7481fd5935570f6095bb9c76b20bead49d5f2ca9143cec2b5e74d62b9befe2c5.
- Cross-check of movement, depth and pictures: 3b12c78981778eaafe4d3de2bb7196adfe0affb98388bac73f4b06ecb83c9f3c. Picture evidence: 47506e8eecff33bb2d1c8453a644e3ba4997bea13761323fcd6adafbcc73e49b. Picture index: 88a88285e30e0a235971024923a8b2833a6c3a56260a94c816c1fa33ee6771be.

## The next run

MEASURED: the final rebuild of the four diagrams began with 2,106,364 KiB free. The minimum for XR is 2,125,824 KiB before output. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) remains open. The game files were unchanged and no new site was published.

R739: check free space first. Above the XR threshold plus output space, record the installed and wider sarcophagus lids on both fixed grips in the same browser. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise keep that recording open and extend the successful H10 exit to the Armour hall motion sensor J6. Replay from the title with normal patrols. Compare a sprint and a quiet approach from the identical exit, try the keypad by hand and check the tablet or record the first catch. No fourth Staff variant or installation from depth alone.
