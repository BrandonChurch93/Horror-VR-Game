# Turning away from the Lamplighter without a cut

Dec 20, 2026 · Lead 990 · Rough Phase 5 · [R480](../REQUESTS.md#L973)

MEASURED: The guard kept the Lamplighter in sight on the first running step, rounded the case and reached the campaign tent. The Lamplighter searched for another 8.5 seconds after the guard got in. The guard survived to 6 AM with the breaker, tap and motion sensor fixed.

The [last escape](lead-989-escape.md#preview-04) had two turns that looked like cuts. This time the same half turn took 0.60 seconds. The largest horizontal turn in one movement step fell from 90.0002° to 7.5630°. Only the recorded keyboard and mouse inputs changed. This is scripted desktop play, not a change to anyone's controls or a headset comfort test.

## What changed at the corner

The [catch](lead-988-beam.md#seeing-the-pursuit), [first escape](lead-989-escape.md#when-the-guard-got-away) and new run agree on 183 input groups, 228 events after Enter, 34,560 body steps and 2,305 rules readings through 576 seconds. The two escapes also have 25 matching display samples up to the turn. The new run starts at the title. Neither saved run supplies the game with a pose, a camera or an outcome.

The [input script](../../tools/lib/last-beam-arc.mjs) keeps the same flashlight, sprint and E timings. It changes which direction keys are held while turning. The player starts by backing away, sidesteps, moves forward and corrects around the corner. The mouse travels the same distance in each direction as before.

| Gesture | Mouse travel in pixels | Movement steps | Duration |
| --- | ---: | ---: | ---: |
| Turn away | 1,428 right | 36 | 0.60 s |
| Line up with the aisle | 476 left | 27 | 0.45 s |
| Look down at the entrance | 25 left, 219 down | 15 | 0.25 s |

MEASURED: The [input check](../../tools/lib/last-beam-arc-check.mjs) accounted for the change of heading and pitch on all 78 mouse movements. It found no change on the intervening free steps without mouse input. Of 265 groups in the night, 72 arrived between rule updates. The [observer](../../tools/lib/last-beam-page.mjs) sends those events after the previous movement. At a rule boundary it waits for the game to sample the previous pose first. The game turns the guard to face out during entry. That turn is separate from the mouse movements.

The biggest gap between the two escape paths before entry was 0.121527 m, at step 34,612. The guard ran 9.953 m in 150 steps, walked 0.500 m in 15, stopped for 15, then moved 2.701 m into the tent. Entry had 72 moving steps out of 75. The largest horizontal step in the sequence was 0.0667 m, rounded. No teleport.

## What each side could see

MEASURED: On the first running step the Lamplighter was 2.882 m away at the rules reading. The player still saw its head and bulb with the flashlight off. The three earlier 32 × 32 bulb samples had 265, 256 and 308 amber pixels. The new sample on step 34,561 had 314. On the 13 later free-movement samples in the stills check the creature lay outside the field of view. Turning away did not stop the Lamplighter seeing the guard.

| Game time | What the game recorded |
| --- | --- |
| 576.00 s | The Lamplighter still sees the guard. Sprint and the first small turn follow this reading. |
| 577.25 s | The earlier loss entered the catch here. The guard is still running and still seen, now 3.852 m away in a straight line. |
| 577.50 s | The Lamplighter loses sight and heads for the last known position. |
| 578.75 s | Search begins. The guard stops and presses E with the campaign tent already offered. |
| 579.00 s | The game receives a single request to enter H12. |
| 580.25 s | Hidden. The prompt reads “E: get out”. |
| 588.00 s | Closest reading while hidden and hunted: 2.341 m in a straight line and 6.38 m by the walking route. No sight of the guard. |
| 588.75 s | The hunt ends. The nearby warning continues through 595.50 s. |
| 719.75 s | Dawn. The chain drops and the title reports a win with all three faults fixed. |

The [proximity flag](../../src/sim/night.js#L321) on the hide event counts a nearby awake creature. It did not cause the player to hide. The [escape check](../../tools/lib/last-beam-escape.mjs) verifies the offer, actual input, entry and search separately. The warning is an event reading, not a listening test.

## Preview 05

MEASURED: The new turn keeps the Lamplighter in the picture as the guard takes off. Its amber bulb crosses the left edge by frame 30. It is back in view down the aisle when the guard looks out of the tent. The clip ends while the search is still on. The end of the hunt is in the later still, not the movie.

| Preview frame, starting at zero | What is visible or recorded |
| ---: | --- |
| 0–22 | Same source RGB as Preview 04. The guard is facing the Lamplighter with the flashlight off. |
| 23 | First changed frame. The turn starts with the head and bulb still visible. |
| 29 | Last free-movement frame with the head and bulb in view. The 7 × 7 sample at (40, 374) has 49 amber pixels. |
| 30 | The creature is outside the picture. Two draw calls remain, but no vertices are in view and the projection excludes the whole figure. |
| 60 | The previous catch would start here. The guard continues on foot instead. |
| 85–95 | “Click: pick up a gauntlet (Table of helmets)”. No pickup. |
| 96–112 | “E: hide in here (Campaign tent)”. E goes down on frame 105, nine frames after the offer. |
| 113–149 | The words clear. The game moves the guard inside and turns the view back toward the hall. |
| 150–179 | “E: get out”. The guard is hidden and the Lamplighter is searching. |

The [comparison](../../tools/lib/last-beam-split.mjs) checked all 113 free-movement camera samples against the separate playthrough. At 30 fps the 78 mouse movements change 40 displayed frames, compared with five previously. The largest horizontal turn between displayed frames fell from 90.0002° to 15.0000° (frame 31); the largest vertical turn fell from 27.6051° to 5.4202° (frame 109). These are not per-step figures. Frames 149–179 match the earlier escape again, pixel for pixel before encoding. Nothing was interpolated or cut out of this six-second run.

- [Picture 863](../../deliver/Horror%20VR%20Game%20-%20863%20-%20Turning%20away%20from%20the%20Lamplighter%20on%20the%20first%20running%20steps%20-%201280x1600.jpg) shows the first running step and the case a quarter second later.
- [Picture 864](../../deliver/Horror%20VR%20Game%20-%20864%20-%20Gauntlet%20and%20campaign%20tent%20prompts%20on%20the%20same%20approach%20-%201280x1600.jpg) shows the pickup offer and the subsequent hide prompt before E. The green outline is a temporary marker, not a finished tent.
- [Picture 865](../../deliver/Horror%20VR%20Game%20-%20865%20-%20The%20Lamplighter%20searching%20and%20giving%20up%20seen%20from%20inside%20the%20tent%20-%201280x1600.jpg) looks through the same opening when the guard first hides and 8.5 seconds later. The amber pool has shifted toward the doorway on the left.

MEASURED: [Decoded](../../tools/lib/last-beam-decode.mjs) 180 distinct frames of silent 960 × 540 H.264 at 30 fps, BT.709. All presentation times matched. Maximum mean absolute difference between 64 × 36 decoded and source thumbnails was 1.474 on a 0–255 scale, rounded. I inspected every frame in six grids and frames 0, 22, 23, 27, 29, 30, 31, 40, 47, 54, 60, 84, 85, 95, 96, 104, 105, 109, 112, 113, 127, 149, 150 and 179 at full size. This was a frame check, not a real-time viewing or performance test.

All three [picture pairs](../../tools/lib/last-beam-sheets.mjs) use the complete, unbrightened desktop images. I inspected the full sheets, four full-width strips each and the 390 px layouts. The sheet labels hold up better on a phone than the small in-game prompts. The block limbs, plain cases and dark tent face remain rough. No new art score.

MEASURED: The original movie is 3,291,887 bytes. The 3,304,742-byte sharing copy contains a 12,855-byte provenance box and four shifted offsets. The compressed media, timing and all decoded frames matched the original. The three shared JPGs matched the reviewed RGB pixels.

## Reproduction record

MEASURED: [Replay and read-back commands](../../FLOWS.md#can-the-guard-round-the-corner-in-one-continuous-turn). Both new visits used seed 32, desktop graphics, Chromium 159.0.8154.6 and SwiftShader to match the saved controls. Each started with Enter on the compiled title, used keyboard and mouse under pointer lock and checked 127 responses. No scripted player brain, position setter, camera override or game edit. The stills visit saved 115 observations and 22 pictures. The independent movie visit continued past the six-second export through dawn and the title report.

The two visits used different display schedules, 172 and 306 draws after the starting clock. Both have 43,186 movements, 2,880 rules readings, 322 events after Enter and the same final clock step, 43,594. Movement, inputs, detections, story, final state and night history agree. [Negative tests](../../tools/lib/last-beam-escape-test.mjs) refused 41 changes made one at a time in memory, including an early sprint, a jump, a changed camera, a missing bulb, a late prompt and a false win. The unmodified records passed before and after. Previews 03 and 04 were read back, not captured again.

| Git record | Identifier |
| --- | --- |
| Playable source | `2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d` |
| Playable tree | `de2d0d124f377889e7bf4cbf436533475ab5aa27` |
| Accepted merge | `d14515d831d5c7d7eef09f3d071590391dbff706` |
| Parent records | `5188a6126a6fb5a6126114e6315b60cdd9b12c95` |

| SHA-256 | Identifier |
| --- | --- |
| Distribution | `f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986` |
| Compiled script | `e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77` |
| Saved catch | `f8371274f5a7296e95629f66db07cbb0ce77bf3579a4381af29855d81134a03a` |
| Saved sprint | `639a6db2867d12e70af3a89615583d262480d6196b0c7f38e30c7ae92b0516b8` |
| Forecast log | `836dd9c23c7442cba6748a2b5eb1d048774086f7881807add4f70778fc667c49` |
| Shared input prefix | `754d40168b79b3eb5fb59ed7daa17477bc4edb8bb9902fedbfec93ad5243f12a` |
| Continuous-turn inputs | `bbd70c7231bff139850c8486629e951eaf49a1e1bb1099eda9dde25579817093` |
| Page | `9a0157696f30062bec0a6204d3ef62ba1db5ce3611aceaf1b4ed63f107a8f095` |
| Views | `1f2645e09f6191cc5b1c41d7ef5c1e330b51c51f1018f4de034d1d4b2ddb2cec` |
| Movement trace | `fbb66cc039d71542a0b5cc79350ed4b6cd96954bca9c77371d8f9dd13edc6320` |
| Turn and escape report | `7d20b6727ef57c13f2aa4303ffa0a031a6697cc9f2836aca585d6aa102368729` |
| Negative checks log | `3ebdf779612040349ed393a448e45bf45e5682b2ed448d3edcba02cba6f67dfe` |
| Preview 04 frame record | `1149063824e189959763f9d760a2d035de7466f159b83ba271be8a210181da03` |
| Preview 05 frame record | `c5d9de2edb8f1182cfb8a9ac7a5517d813532c1124415718d1e919afc8e7c9d9` |
| Decode report | `ac9457316c084487db869ae154100bdf5823b8fa5ea5198fd04d6af47aca67f7` |
| Frame comparison log | `28aedb1ae70157eafc20ef29eff1d77b988696d0ea0a7ac4aa477ce0138162a6` |
| Picture record | `a75134a95417d348b083404ad1e1113528a91e9b2af87b85eba117edd97e7f88` |
| Original Preview 05 | `c7c296eb096a8da2eedd031f56d3349490c1411b2ca80f5c4fdad19e55e87b50` |
| Shared Preview 05 | `6cbe110358d532d8b4d71ed2ec57fa9dda68937f0edecbe764c0720f37d0d60a` |
| Attachment checks log | `63b416ee3391f3fd4cf6f9030762cf037dee9b89ed925d3c346565b9881fc7ef` |
| Night index | `191c147a7339bfbc510b8864b22f44f7753025fc24a64225d14f21d36fee3b1a` |
| Pending frame list | `be3c0ce4624b135d34a65a05cd4bb081a3b4132aca529a5d27620962f764d1e0` |

## Next check

[R481](../REQUESTS.md#L975) is the short desktop capture of the night, not the Phase 7 trailer. The [source index](../../tools/lib/last-beam-night.mjs) maps 13 windows to the two measured visits. It is a plan for 780 frames at 30 fps (26 seconds), not a finished movie. Only the 180 escape frames already exist as motion footage for this edit. Record the other 600. Do not rerender the chase.

| Planned output frames | Event to check in the actual pictures |
| ---: | --- |
| 0–74 | Midnight in the office and the breaker alert on the tablet |
| 75–119 | The amphora is knocked over and the Listener hunt starts |
| 120–209 | Breaker repaired, then cover between the boilers |
| 210–344 | Tap alert, repair and cover in the middle stall |
| 345–434 | Motion sensor alert, Lamplighter hunt and final repair |
| 435–614 | Reuse all of Preview 05, including its first frame |
| 615–674 | Tablet with all three repairs clear |
| 675–779 | The chain drops at dawn |

Start at the title, run the same controls through the gaps and capture only the pending clock readings. Keep the original clip, media timing and colour tags. Check that the game still reaches the same title report after the selected frames. Inspect output 90 in particular: the recorded body turns 46.639° between samples there. The four tablet windows have the tablet raised on 38, 38, 38 and 53 scheduled poses. Whether the text and actions read in the actual new frames is UNKNOWN. Do not infer visibility from the input trace or hide problems with invented camera movement.
