# R675: the Statue in the aisle and a fourth hiding place

Dec 24, 4:43:03 PM MT. MEASURED in emulated VR on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985): The Statue caught the sprint at 5:03 AM. Holding it in the beam for ten seconds, sneaking past it and pulling the sarcophagus open with the left grip got the guard to 6 AM. Both runs started Night 2 on a fresh trigger pull. This checks a complete route on Night 1, seed 12. It does not change the game. [How to play the crossing](../../FLOWS.md#from-the-repaired-case-to-dawn).

## Two ways across Antiquities

Both visits start at the title, not at the case. The first 1,229 controller packets are identical to [the delayed locker exit](lead-1139-hasp.md#ten-seconds-in-cover) through 36259. The guard has hidden in the confessional, the gap between the boilers and the office locker. The breaker was fixed at 116.75 s, the recorder at 343.5 s and the case at 602.25 s. The tablet is down at 604.25 s. The Statue is still loose.

The guard looks up from the lock and turns right with the smooth stick. The first 1,241 packets match through 36379, including headset and controller poses, movement, rules, alert history and both sampled views on the turn. Input digest 21d4c5cbe9140268bf5e328de930c96f88252c41616ff33d29d2af3073e044cd. The [two plans](../../tools/lib/effigy-live.mjs) diverge on the next step.

| Route | Input at 36380 | Free movement | Night result |
| --- | --- | --- | --- |
| dash | Click the left stick, flashlight off | 27 running steps, 1.8 m | Statue catch at 606.75 s, 5:03 AM |
| veil | Pull the right trigger, keep the sticks still | After the wait, 766 sneaking steps, 12.766667 m | Fourth hide at 632.75 s, dawn at 719.75 s |

The Listener starts hunting on the sprint at 606.5 s. It is the Statue that catches the guard at the next quarter-second update. The night counter reaches 36406 and stops. The catch continues on its own clock. The last pre-black sample at +84 is followed by black in both eyes at +85, +145 and +179. The title arrives at +180. The flashlight in the catch is the game's effect, not another trigger pull.

On the quiet crossing, the right trigger comes up, then the guard holds the beam for another 600 steps, ten seconds. The left stick stays below walking speed. The guard turns while crossing the aisle, keeps the wrist aimed back at the Statue and finishes moving backwards. The Statue remains in chase at the same point on 105 consecutive rule reads from 36390 through 37950. The [movement check](../../tools/lib/effigy-check.mjs) verifies each free step. No teleport, state injection, time skip or change to the enemies. These runs compare two strategies, not the effect of any one input in isolation.

## The turn to the lid

The guard stops at 37760. The next turn brings the upright sarcophagus into reach. On three of 135 logged poses with an instruction after the split, the board runs past the left edge of at least one eye. At those three poses the left grip is open and the game still offers H17. The [independent reader](../../tools/lib/effigy-guards.mjs) checks all 135 against the smaller run, including poses between the saved photographs. Geometry digest 5370d837f2a5f571d2712e2b033d2e614108666683649c8ac3989a8f98304d77.

| Step | Left edge in left eye | Left edge in right eye | Whole board |
| ---: | ---: | ---: | --- |
| 37760 | 40.3% | 38.2% | Both |
| 37781 | 0.0% rounded | −2.9% | Neither |
| 37801 | 0.9% | −2.6% | Left only |
| 37806 | −16.1% | −20.1% | Neither |
| 37811 | 32.5% | 29.9% | Both |
| 37852 and 37877 | 9.2% | 5.8% | Both |

Negative values are outside the viewport, in fractions of the eye width. At 37781 the left value rounds to zero but the unrounded whole-board test fails. These are projected corners, not percentages of missing letters. No saved full-size image lands on those three poses. UNKNOWN: how much of the actual instruction is lost there. Check those views before changing placement.

## Grip and search

At 37852 the left glove closes on the edge. At 37876 the hand has travelled 199 mm, the hinge less, and no request has gone out. One step later the hand reaches 201 mm and the mechanism stops at 200 mm. It sends one request and does not repeat it as the glove holds. The last column is the cumulative request count for the whole night.

| Step | Hand, mm | Mechanism, mm | Requests |
| ---: | ---: | ---: | ---: |
| 37852 | 0 | 0 | 6 |
| 37858 | 50 | 49.545978 | 6 |
| 37864 | 100 | 99.54599 | 6 |
| 37870 | 150 | 149.545972 | 6 |
| 37876 | 199 | 198.545997 | 6 |
| 37877 | 201 | 200 | 7 |
| 37879 | 201 | 200 | 7 |

The hand releases at 37880. The rule accepts the pull at 37890 and entry begins at 37891. The right trigger turns the flashlight off at 37951 during entry. The guard is hidden at 37966, not at the squeeze. The Statue searches at 635.25 s and returns to patrol at 647.25 s. No enemy learns the occupied hiding place through dawn.

## What reached each eye

The [eye reader](../../tools/lib/effigy-eyes.mjs) compares the live view to a diagnostic redraw with only the Statue omitted, then checks that the original returns. Counts are left / right. On the last stride the Statue changed 61,991 / 60,394 pixels. The lunge at +42 changed 308,665 / 307,169. The three views in the beam changed 13,814 / 13,299, 92,022 / 88,287 and 8,148 / 7,826 pixels. The search seen from inside changed 55,118 / 53,850. A search in the game rules does not establish an unobstructed view of a creature.

MEASURED: the Statue passed the contrast test in both eyes from the first forward look at 36379 through the last lit approach at 37760. It also passed from the last stride through all the measured stages of the sprint catch before black. At the lid the guard looks away from the Statue. Samples at a bearing near 88° or during an entry blackout do not measure an exposed face.

From inside, the approach at 38085 missed the contrast requirement in both eyes. At the first sampled search pose, 38116, the Statue was 1.56 m away horizontally. The left eye had 27 cells averaging 14.4, the right 32 averaging 16.2. Only the right passed. [Picture 1382](../../deliver/Horror%20VR%20Game%20-%201382%20-%20Left%20grip%20on%20the%20sarcophagus%20and%20the%20view%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg) keeps that weaker view. Half a second later at 38146 both passed, with 459 / 380 cells averaging 20.1 / 21.0. Neither search sample had any strong pixels within the projected head in either eye. At 38836 the head registered again. UNKNOWN: whether a player can identify the threat through the opening. Keep this separate from the earlier instruction-board problem.

Each key is route : game step : presentation age. Distance is horizontal to the rendered root. Bearing is relative to the headset, positive left. Strong means the absolute difference in summed RGB exceeds nine. Head counts strong pixels inside the projected head. The grid requires at least twelve 4 × 4 cells with a luma change over 12 and a mean change of at least 16 across them. This is a contrast check, not evidence a person recognised the figure. The beam column uses the catch light during a catch and the game flashlight otherwise. A fade of one is fully dark.

| Sample | m | Degrees | Beam | Fade | Changed | Strong | Head | Grid |
| --- | ---: | ---: | --- | ---: | ---: | ---: | ---: | --- |
| dash:36319:0 | 7.42 | -91.96 | off | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| dash:36379:0 | 4.29 | 3.04 | off | 0 | 5,485 / 5,441 | 4,869 / 4,836 | 411 / 413 | yes / yes |
| dash:36394:0 | 2.62 | -0.50 | off | 0 | 15,661 / 15,735 | 14,449 / 14,518 | 1,516 / 1,538 | yes / yes |
| dash:36405:0 | 1.40 | -13.06 | off | 0 | 61,991 / 60,394 | 60,368 / 58,716 | 207 / 205 | yes / yes |
| dash:36406:0 | 1.30 | -13.92 | on | 0 | 77,609 / 77,042 | 70,921 / 70,625 | 1,247 / 1,240 | yes / yes |
| dash:36406:1 | 1.23 | -14.57 | on | 0 | 83,249 / 79,830 | 76,387 / 73,898 | 859 / 854 | yes / yes |
| dash:36406:6 | 1.17 | -7.82 | on | 0 | 77,899 / 75,132 | 71,529 / 68,773 | 2,530 / 2,514 | yes / yes |
| dash:36406:12 | 1.06 | 0.04 | off | 0 | 77,882 / 77,506 | 72,189 / 71,765 | 3,066 / 2,987 | yes / yes |
| dash:36406:22 | 0.89 | 0.05 | off | 0 | 122,989 / 120,989 | 110,314 / 107,397 | 5,856 / 5,979 | yes / yes |
| dash:36406:27 | 0.87 | 0.05 | off | 0 | 135,487 / 133,650 | 117,709 / 114,905 | 9,436 / 9,454 | yes / yes |
| dash:36406:42 | 1.26 | -1.33 | on | 0 | 308,665 / 307,169 | 293,107 / 293,957 | 208,673 / 209,620 | yes / yes |
| dash:36406:72 | 1.42 | -0.78 | on | 0 | 387,608 / 392,229 | 382,698 / 388,209 | 331,948 / 338,765 | yes / yes |
| dash:36406:84 | 1.42 | -0.78 | on | 0 | 387,608 / 392,229 | 382,698 / 388,209 | 331,948 / 338,765 | yes / yes |
| veil:36319:0 | 7.42 | -91.96 | off | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:36379:0 | 4.29 | 3.04 | off | 0 | 5,485 / 5,441 | 4,869 / 4,836 | 411 / 413 | yes / yes |
| veil:36380:0 | 4.24 | 4.60 | on | 0 | 9,436 / 8,904 | 8,142 / 7,596 | 584 / 592 | yes / yes |
| veil:36994:0 | 3.66 | 5.49 | on | 0 | 13,814 / 13,299 | 11,578 / 11,202 | 723 / 731 | yes / yes |
| veil:37080:0 | 2.35 | -5.27 | on | 0 | 27,612 / 26,579 | 23,586 / 23,049 | 1,478 / 1,518 | yes / yes |
| veil:37170:0 | 1.26 | 8.01 | on | 0 | 86,544 / 83,072 | 79,511 / 76,363 | 4,630 / 4,665 | yes / yes |
| veil:37200:0 | 1.19 | 1.44 | on | 0 | 92,022 / 88,287 | 80,782 / 77,302 | 5,438 / 5,295 | yes / yes |
| veil:37230:0 | 1.22 | -5.84 | on | 0 | 85,946 / 81,491 | 73,882 / 70,187 | 5,151 / 5,073 | yes / yes |
| veil:37350:0 | 2.68 | 1.52 | on | 0 | 30,264 / 28,926 | 26,308 / 24,924 | 915 / 907 | yes / yes |
| veil:37500:0 | 5.06 | -10.56 | on | 0 | 8,148 / 7,826 | 7,642 / 7,315 | 344 / 344 | yes / yes |
| veil:37760:0 | 9.33 | -16.55 | on | 0 | 2,315 / 2,196 | 2,073 / 1,968 | 109 / 106 | yes / yes |
| veil:37821:0 | 9.35 | 87.88 | on | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:37852:0 | 9.35 | 87.88 | on | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:37876:0 | 9.35 | 87.88 | on | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:37877:0 | 9.35 | 87.88 | on | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:37891:0 | 9.35 | 87.88 | on | 1 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:37951:0 | 9.80 | 92.06 | off | 1 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:37966:0 | 9.90 | -54.50 | off | 0.722222 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| veil:38085:0 | 3.08 | -44.34 | off | 0 | 15,140 / 18,169 | 11,805 / 14,029 | 0 / 0 | no / no |
| veil:38116:0 | 1.56 | -27.55 | off | 0 | 55,118 / 53,850 | 47,281 / 46,104 | 0 / 0 | no / yes |
| veil:38146:0 | 1.40 | 20.89 | off | 0 | 35,338 / 35,911 | 30,474 / 30,932 | 0 / 0 | yes / yes |
| veil:38836:0 | 4.52 | -38.09 | off | 0 | 9,743 / 9,600 | 7,427 / 7,321 | 669 / 682 | yes / yes |
| veil:43185:0 | 35.07 | 98.94 | off | 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

The prompt comparison removes just the lettering. Bright requires all three live channels at least 128 on a changed pixel. Overlap counts pixels changed by each of the two separate removals. It cannot find a figure completely hidden behind opaque type. Outside counts projected text samples outside the eye, only at the pictured poses.

| Sample | Changed | Bright | Overlap | Outside |
| --- | ---: | ---: | ---: | ---: |
| veil:37760:0 | 2,899 / 2,900 | 567 / 557 | 0 / 0 | 0 / 0 |
| veil:37821:0 | 4,470 / 4,512 | 1,135 / 1,160 | 0 / 0 | 0 / 0 |
| veil:37852:0 | 5,296 / 5,359 | 1,382 / 1,408 | 0 / 0 | 0 / 0 |
| veil:37876:0 | 5,296 / 5,359 | 1,382 / 1,408 | 0 / 0 | 0 / 0 |
| veil:37877:0 | 5,296 / 5,359 | 1,382 / 1,408 | 0 / 0 | 0 / 0 |
| veil:37966:0 | 3,272 / 3,280 | 1,028 / 1,035 | 0 / 0 | 0 / 0 |
| veil:38085:0 | 3,272 / 3,280 | 1,028 / 1,035 | 0 / 0 | 0 / 0 |
| veil:38116:0 | 3,272 / 3,280 | 1,028 / 1,035 | 0 / 0 | 0 / 0 |
| veil:38146:0 | 3,272 / 3,280 | 1,028 / 1,035 | 0 / 0 | 0 / 0 |
| veil:38836:0 | 3,272 / 3,280 | 1,028 / 1,035 | 0 / 0 | 0 / 0 |
| veil:43185:0 | 3,272 / 3,280 | 1,028 / 1,035 | 0 / 0 | 0 / 0 |

## Dawn and the next night

The last free-running night display is 5:59 AM at 43185. At 43186 the game reports 6 AM, three repairs, no outstanding faults and four hides. The rule clock labels the start of its last quarter-second interval, 719.75 s. The doors and the return to title advance on the presentation clock while the night stays fixed. The [door test](../../tools/lib/tent-xr-check.mjs) checks all ten transforms, not just a word on screen. Heights are in metres. The first two zero-age samples are the last night and the transition. The last two use the chain's reset pose at title.

| Chain age, steps | First link height | Lock height |
| ---: | ---: | ---: |
| 0 | 1.15 | 0.85 |
| 0 | 1.15 | 0.85 |
| 60 | 1.15 | 0.85 |
| 90 | 1.036352 | 0.739054 |
| 120 | 0.643495 | 0.395657 |
| 180 | 0.05 | -0.03025 |
| 210 | 0.05 | -0.03025 |
| 240 | 0.05 | -0.03025 |
| 300 | 0.05 | -0.03025 |
| 360 | 0.05 | -0.03025 |
| 389 | 0.05 | -0.03025 |
| 0 | 1.15 | 0.85 |
| 0 | 1.15 | 0.85 |

The records below list presentation age / phase / screen / fade. The dawn title begins with fade 0.944444 at +390 and is clear at +450. It is not a second fully black frame. The failed and successful night reports are checked against the recorded results and the title strings. Bright pixels are measured over each whole eye, not an OCR result.

- dash: 0 / caught /  / 0; 1 / caught /  / 0; 6 / caught /  / 0; 12 / caught /  / 0; 22 / caught /  / 0; 27 / caught /  / 0; 42 / caught /  / 0; 72 / caught /  / 0; 84 / caught /  / 0; 85 / caught /  / 1; 145 / caught /  / 1; 179 / caught /  / 1; 180 / title / title / 0.944444; 240 / title / title / 0.
- veil: 0 / dawn /  / 1; 60 / dawn /  / 0; 90 / dawn / words / 0; 120 / dawn / words / 0; 180 / dawn / words / 0; 210 / dawn / words / 0; 240 / dawn / words / 0.708333; 300 / dawn / words / 0.85; 360 / dawn / words / 0.85; 389 / dawn / words / 0.85; 390 / title / title / 0.944444; 450 / title / title / 0.

- dash +180: “Night 1: The Statue caught you at 5:03 AM, with 3 of 3 faults fixed.” 13,259 / 13,317 bright pixels.
- dash +240: “Night 1: The Statue caught you at 5:03 AM, with 3 of 3 faults fixed.” 14,391 / 14,446 bright pixels.
- veil +390: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.” 12,934 / 12,997 bright pixels.
- veil +450: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.” 15,549 / 15,546 bright pixels.

In both cases the title waits for a new left trigger press. Night 2 starts on that press at step zero, seed 13. Fifteen steps after release, the player is in the Security office, with no current result or fault, and the previous report is retained. The next night has not been played through.

## Software capture

MEASURED: Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Same game tree 05adbe3bb7e1c59ea2122dc3a985e2ff09909e04, package c76d76af5b79322fc1aa34ef33075bc4b546c472a200dcee99268623543c8a62, site record a9aac71ada3feefd33df2002d9f5ee47ad4c3a9af3747b7089b5f321f86d0e53, [controller programs](../../tools/lib/effigy-live.mjs) 972b6e57775b13211990fcf89a6ba97e6aab2a029984df88768909dfebe730f6. Both 144 px controls f95b3d2df130dfed068eb672b4bff1c600ba2034700e1af7b64dcedb9e5ca722 were checked against the ordinary simulation and the split display plan. The full eyes are 640 × 640 each. The probe is a separate short visit. Counts sum recordings, not unique moments or rendered film frames.

| Visit | Packets | End step | Rule calls | Stereo samples | Layers | Exposures | End, seconds |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4,384 | 293 | 1 | 6 | 0 | 73 |
| dash | 1,261 | 36,406 | 2,428 | 20 | 59 | 11 | 606.75 |
| veil | 1,560 | 43,186 | 2,880 | 37 | 117 | 11 | 719.75 |

- MEASURED: 2,915 packets, 83,976 summed night counters, 5,601 rule calls, 58 stereo samples, 182 layers including 86 copies, 22 tablet exposures and 0 moving versus held mismatches. Index 58ef9fd35876dcd776ecc3e453f9e17b94afc1ffe28e160911264a5d26f9babe, 99 files, 24,073,798 logical bytes. Full summaries 4eeeda762b54bf3717bfb710037227906a6e130c5502157d00e14701c009b902, eye record d43c2f71a5e22b2e53ccc4325df5ad68637ecbe67b3d0d83cb59612e907d53bf, findings 2d6fbfc4fca8ac1ec4c48e182c0157be9b81e61ba2443ffdae7527f4926444ea.
- The first capture stopped when the storage monitor read 2,099,124 KiB free. Only the complete probe was kept as a checkpoint. Its log and images were checked before replaying both unfinished visits from the title. No view was copied from a different night or the small controls.
- The independent check 8d7e3955cd78c80e82df318b7a3668384d17f698082aa5478ad968590f5d0d5d reads both input streams, recalculates travel, hinge, board edges, bearing, changed pixels and contrast, and rejects both swapped eyes and an altered count. [Recheck the saved runs](../../FLOWS.md#reproduce-the-two-endings) without rendering them again.
- The [prior managed request](lead-1138-spill.md#software-capture) returned brokered_sandbox_required with an instruction not to start GPU work. No repeat submission, alternate provider or personal render. UNKNOWN: hardware result for R675.

## Pictures

MEASURED: four [1280 × 2100 sheets](../../tools/lib/effigy-stills.mjs), three complete pairs of eyes each. Labels sit outside the game view. The twelve rows were compared with the moving captures and each JPG was viewed in full. Record 32abadfdb631da26036bddb50c80a094f51708236a9b1bb75dbe6eb5ca793fe8.

- [1380](../../deliver/Horror%20VR%20Game%20-%201380%20-%20Sprinting%20past%20the%20case%20and%20the%20Statue%20stand-in%20lunging%20in%20emulated%20VR%20-%201280x2100.jpg): the sprint from the case, the last step and the Statue stand-in lunging.
- [1381](../../deliver/Horror%20VR%20Game%20-%201381%20-%20Holding%20the%20Statue%20stand-in%20in%20the%20beam%20and%20backing%20away%20in%20emulated%20VR%20-%201280x2100.jpg): the hold, the close pass and the view back while moving toward cover.
- [1382](../../deliver/Horror%20VR%20Game%20-%201382%20-%20Left%20grip%20on%20the%20sarcophagus%20and%20the%20view%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg): left grip, full pull and the view from the sarcophagus during the search.
- [1383](../../deliver/Horror%20VR%20Game%20-%201383%20-%20Front%20doors%20at%20dawn%2C%20night%20report%20and%20the%20start%20of%20Night%202%20in%20emulated%20VR%20-%201280x2100.jpg): the chain falling at 6 AM, the report and the opening view of Night 2.

## Next playable step

R676: keep the R675 flashlight escape playable while fixing the sarcophagus entry instruction. Reproduce the turn in both eyes at 37781, 37801 and 37806, then compare a local H17-only placement trial with the installed game. Check the actual letters, not just board corners. Keep the Statue, the left grip and any raised tablet clear. Recheck the 199 to 201 mm pull, release, search, dawn, night report, fresh trigger and the sprint catch without changing the inputs or moving an enemy. Preserve the failed views. Use the current managed GPU instructions for new work without repeating the refused submission.

UNKNOWN: physical Quest performance, signed-out access today, private preview revision, grip comfort, recognition, balance across nights, finished art and sound. No phase gate, quality check, freeze or deployment.
