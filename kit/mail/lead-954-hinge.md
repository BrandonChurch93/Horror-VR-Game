# Catch the handle as the locker swings shut

Dec 19, 2026, Mountain Time. Lead 954, job 336, rough Phase 5. R462 on [the earlier hand routes](lead-942-hands.md) and [how to repeat the comparison](../../FLOWS.md#catching-a-moving-locker-handle-lead-954).

## What the guard can do

MEASURED in the controller replay: when the guard lets go of a partly open door, the next squeeze can catch its moving handle. On the original game the guard could miss a reachable bar, then see it turn amber as the hand came closer without actually holding it. The hand moved back to the 80 mm position. The door went on closing under its own power and was still 165 mm open on that step.

The [hinge change](../../src/xr/way.js) gives the bar, the end of the door and the grip test the same moving point. It does not move the hand. It keeps the 140 mm reach for a new grip and the 300 mm limit for keeping it. Distance travelled is still measured out from the resting door, not around the arc. The 200 mm outside pull and the 150 mm inside push are unchanged.

## Twelve doors, both hands

MEASURED: the saved routes from seeds 1, 2, 3 and 12 reproduced 72 deliberate outside pulls, 36 per hand. The hinged places were H1, H3, H6, H8, H10, H11, H14, H17, H18, H20, H22 and H23. For each pull the checks reconstruct the fixed hinge, the free edge and the centre of the bar from the transforms. These numbers measure the distance between the grip target and the centre of the visible bar. They do not measure fingertip contact.

| Outward travel, mm | Old separation, mm | New separation, mm |
| ---: | ---: | ---: |
| 0 | 0 | 0 |
| 40 | 2.23 | 0 |
| 80 | 9.00 | 0 |
| 120 | 20.59 | 0 |
| 160 | 37.51 | 0 |
| 199 | 60.00 | 0 |
| 200 | 60.67 | 0 |

MEASURED: 1,628 mesh samples per build. The 1,076 outside that hinge comparison, including inside grips, matched the original records. The same 184 ordinary routes gave 128 entries and 128 exits, 56 refusals including ten missing covers, 36 slides and 20 squeeze-only entries. The slides and squeeze-only cases are part of 128, not extra entries. The 38 additional walks with the grip fixed **still made the guard hide**. R425 remains open. This is movement with the grip already on the edge, not walking past a locker with empty hands.

## A second squeeze while the door is moving

MEASURED: pull out, reverse, pull to 190 mm and release for one body step. Close the grip 120 mm from the moving bar on the hinge side. The previous target is 169.20 mm from the hand, beyond the unchanged 140 mm limit. The correct target is in range. All 24 hand-and-door combinations missed before. All 24 took the bar after the change. Moving back to 80 mm brought the door with the hand. Neither the miss nor the catch requested entry.

The boundary test uses 139 and 141 mm for new grips and 299 and 301 mm for holds, on both sides of the bar. These are deliberately chosen differences, not a prediction of how often people will miss.

| MEASURED, 192 choices | Wrongly refused | Wrongly allowed |
| --- | ---: | ---: |
| Before, new grip | 24 | 24 |
| Before, hold | 24 | 24 |
| After, new grip | 0 | 0 |
| After, hold | 0 | 0 |

MEASURED: the first version of the test checked the following closed-hand pose only after misses. Both games had 2,112 readings but the streams differed. The paired test supplied that pose after both successes and misses. Now both games had 2,208 readings with the same input digest `a5a07948d15d603e90e00411dfbf575caf7d870d008f2011fb071553a0e133dc`. The action and transition digest stayed `39d24ba7ed0cbc25722923dcf722c75ccaf93181d8aecaaef9e865ede6716edb`. The test followed every step back to rest after reversing. No wider radius or special handling of the last millimetre was needed.

## At the office locker, in both eyes

MEASURED on seed 1, H22, in the compiled game. Each visit started at the office desk and used the sticks to reach the locker. The [stereo test](../../tools/lib/hinge-live.mjs) used IWER 2.9.2, Quest graphics, sound off, the gloves on and the flashlight in the other hand. It made the same trip with each hand on each build. Every visit had 59 commands, 526 body steps and 121 successful requests. The hash of the actual controller and body poses matched between builds for each hand, independently of the command hash.

| Body step | What the guard did | What the game did |
| ---: | --- | --- |
| 270–271 | Released the partly open door | Travel fell from 190 to 181.67 mm on both versions. |
| 272 | Squeezed again beside the moving handle | Old: missed, door continued to 173.33 mm. New: held at 181.67 mm. No entry. |
| 273 | Drew the hand back | Old: near but not holding, 165 mm. New: still holding, 80.00001 mm. |
| 297–307 | Let go, took the closed door and pulled again | Closed by 297. No entry request at 199 mm. One request at the 200 mm limit on 307. |
| 316–421 | Entered and looked back out | Entering on 316, hidden on 391. The flashlight was off in the settled view on 421. |
| 441–442 | Pushed out from inside | Still hidden at 149 mm. One exit request at the 150 mm limit on 442. |
| 451–526 | Left the locker | Exiting on 451, free on 496. The final check at 526 is not the time of release. |

The decisive comparison is the next step after the squeeze. Both bars can look amber then. Only one follows the hand. The apparent 0.00001 mm beyond 80 is the controller reading rounded to five decimal places, not a gap. The [paired reader](../../tools/lib/hinge-match.mjs) compares the unrounded travel against the measured hand projected onto the outward axis. It also rejected 11 altered copies of the evidence, including a changed return distance, a wider reach and a changed eye projection.

MEASURED: the [eye reader](../../tools/lib/hinge-audit.mjs) checked 17 handle positions and 34 eye projections per visit. It reads the bar, panel ends and each eye's actual draw matrices. At the outside limit the previous target projected 32.56205 pixels away from the rendered centre in each 640 × 640 eye. Both new readings were zero. The short and crossing steps are distinct: the controller deliberately went 2 mm past each limit on the crossing step. These are projections of the target, not a second visible bar, a measurement of the glove mesh or a hardware test.

## Build identity and checks

- Old game `2fd4c79078e0a83704704945744f1a975fceef2e`, manifest `c8cb5050807598090880ac610b2d20ddeb652ee9a0d340925bf3663643a33279`. The strict replay and moving-grip tests returned 2 for the expected defects.
- VR 249 `890240682146ac16fc2625bb1637702005da1895`, tree `00751cbfd8ded8e65c847c9b16be6b6cb67ebd38`, direct child of records `a72cd1fde4ad8a716b78d3969a6e3069333075d8`. Manifest `d1d1b7068a0b79ccc1b8537cfabaf21de5c7ff1ba221d0a7cb0e89656aadca1c`. Only `src/xr/way.js` changed. Of 130 distribution files only the entry page and game script differed.
- The first new replay stopped on −180° versus +180° from the sign of zero in the angle computation. The reader now accepts those two exact representations of a half turn. It still requires both endpoints, the angle at every other turn, the bar scale and the independent circle test. The replay rejects an altered bar, target and panel rotation. No change to the game for this reader correction.
- The first new left-eye audit found a difference in the final digit of the mean colour difference. The game divides by pixel count, then by channel count. The reader now uses those two divisions in that order. All original PNGs and RGB hashes stayed untouched. With the same reader both old visits still failed specifically on the missed grip, both new visits passed, and every visit rejected 12 altered controls.
- MEASURED: the saved stick stream was `4ca344564d1852705d076fcfafcc2c8334e90fab12579ba91f78cc2f93204059`. The paired report was `616a0e2fec032a82ef2b63f6224d365716f42f12f80d168e24d9b2186388a022`, reproduced on readback.
- The separate flat browser client started at the title with two test callbacks in the page, not in the game script. All 119 replies matched. Its 1280 × 720 picture at body step 45 shows the flashlight on and a lit cast through the office doorway. The game reports 12:05 AM, no cover and no active repair. This is not a second XR run.
- MEASURED: the 960 × 540 Sculpture court sweep matched the 8ecbec4 control on SwiftShader. Frames 0, 45, 123, 240 and 359 each matched in normal order, reverse order and a fresh page. This is a sample check, not a watched preview, a frame-rate measurement or a final render.
- MEASURED: live desktop play reached the title, began the night and walked 3.97 m. The smoke test also passed scripted play, Film capture, four distinct stand-in arrangements and asking for all 12 faults two seconds apart on seeds 1–10. The 24 temporary Film texture links were removed after each test and the distribution rechecked. None were added to the game.
- MEASURED: 1,500 simulated nights for each play style, starting at seed 0, with paths computed on demand. The win rates were 4.7% careless, 54.7% average and 71.2% careful, unchanged from Round 15. These simulations test the night rules, not how easy a controller is to use.

## Attached comparisons

- [753 · The second squeeze](../../deliver/Horror%20VR%20Game%20-%20753%20-%20Catching%20the%20swinging%20office%20locker%20handle%20with%20the%20left%20grip%20before%20and%20now%20-%201280x2058.jpg). The top two rows are the left hand at step 272, seen in both eyes. The bar stays grey on the old build and turns amber on the new one. The bottom crops show the left eye at step 273, old on the left and corrected on the right. The panel angle changes even though both bars are now amber. The dark glove is beside the bar, not wrapped neatly around it.
- [754 · In and out of the locker](../../deliver/Horror%20VR%20Game%20-%20754%20-%20Pulling%20the%20locker%20open%20and%20starting%20to%20push%20out%20with%20the%20right%20hand%20in%20emulated%20VR%20-%201280x2100.jpg). The right hand requests entry on 307. At 421 the office is visible through the opening with the flashlight off. At 441 the bar is amber and the guard is still hidden, one millimetre short of the exit limit. The ends of the two instruction lines overlap the bar in both eyes. The left-hand visit has the same problem at the starts of the lines. R463 remains open. The last row is evidence of the overlap, not a corrected layout.

MEASURED: the [sheet builder](../../tools/lib/hinge-plates.mjs) put the labels outside the captured views. Both JPGs reproduced byte for byte. Sheet record SHA-256 `491d376da9c6e10d0333a4dd565924b25b404d3a94ab4dab0175ed5041bd8689`. The seven placements also matched the source pixels and recorded steps independently. Inspection covered both full images at native scale and at 390 px. The copies shared in chat decoded to the same RGB pixels as the originals.

## What remains open

MEASURED: a fixed hand already on the edge still let stick movement trigger hiding on 24 hinge and 14 slide paths. Do not present the moving target fix as an R425 fix. The curtain obstruction (R428) and [quick trigger miss](lead-953-outage.md#one-quick-pull-that-did-not-register) (R469) are separate. The latter is next. UNKNOWN: physical headset timing, fingertip contact, controller feel and comfort. The earlier hosted desktop build did not change.
