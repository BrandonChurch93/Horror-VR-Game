# Can the guard turn off the tap from closer and still escape?

Dec 20, 2026 · 11:27:21 AM MT · Lead 999 · [R489](../REQUESTS.md#L992) · Rough Phase 5

MEASURED in the compiled game in Quest 3 emulation: yes, on this scripted night. The left glove stayed within **0.842702 m of the head** at the tap. The guard stood up on the same step as in the [earlier loss](lead-996-watch.md), moved the left stick to full tilt sooner and got inside the stall a quarter second earlier. The Statue passed without seeing the guard enter. The game returned to the title with this report:

> Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.

This tests a different way to use the existing controls. The game, patrol, repair time, illumination and sight range did not change. Real arm comfort and whether a player would notice the opening are UNKNOWN.

## What the pictures show

| Picture | What to look for | Body steps |
| --- | --- | --- |
| [897 · Backing away](../../deliver/Horror%20VR%20Game%20-%20897%20-%20Backing%20away%20from%20the%20repaired%20tap%20in%20both%20emulated%20eyes%20-%201280x2100.jpg) | The first full tilt, the end of the 1.45 m retreat and the step across to the stall line. | 22571, 22607, 22649 |
| [898 · Turning](../../deliver/Horror%20VR%20Game%20-%20898%20-%20Turning%20past%20the%20Statue%20on%20the%20way%20to%20the%20stall%20in%20emulated%20VR%20-%201280x2100.jpg) | The same turn at three angles, with the flashlight off. Compare the doorway through both eyes. | 22694, 22709, 22739 |
| [899 · Taking the door](../../deliver/Horror%20VR%20Game%20-%20899%20-%20Taking%20the%20stall%20door%20and%20pulling%20it%20open%20in%20emulated%20VR%20-%201280x2100.jpg) | Before the grip, at 80 mm and with the handle at 200 mm. The last pair is the request, not cover. | 22802, 22814, 22827 |
| [900 · The two outcomes](../../deliver/Horror%20VR%20Game%20-%20900%20-%20The%20slower%20catch%20and%20the%20new%20view%20from%20inside%20the%20stall%20in%20emulated%20VR%20-%201280x2100.jpg) | Slower control caught at 384 s. Faster guard still inside at 384.25 s and looking out at 389.5 s. | 23041 (control), 23056, 23376 |

MEASURED: twelve complete pairs of 320 × 320 views enlarged 2× without cropping, changing exposure or drawing anything inside the game view. The first row in 900 is the earlier, slower control. The others come from this visit. All four 1280 × 2100 JPGs were inspected at full size and at 390 px wide. The delivered copies were decoded and compared with the originals.

STATED, from looking at the delivered pictures: the green light over the repaired tap is the easiest thing to follow in 897. The light from the left picks out the end of the basin. In 898 the Statue is a thin, dark shape under a pale speck in the doorway. It is easy to mistake for a post, especially on the phone copy. The last view cuts it at the left edge. The stall prompt appears at an angle on the rightward turn.

In 899 the grey panel swings out and the grip changes from grey to yellow to green. The glove almost disappears against the wall, and the in-game instructions are much smaller than the captions. In 900 the catch still looks like a featureless oval over a dark block. On the faster route, the opening shows the sinks, then the Statue's arm and legs cross the light on the left. Its head is above the opening. The silhouette is clearer here than on the turn. Keep the doorway contrast and the unfinished creature on the open list. This is a check of an escape, not approval of the look.

The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26-second desktop edit. It is not this headset test. Flashing lights at 13–14.5 seconds.

## The same click and a shorter reach

MEASURED: seed 32, bot off, no state loaded. Start by trigger at the title. Use the sticks to cross the museum, lift the breaker and hide between the boilers. Then crouch 0.25 m closer to the basin. The measured head-to-grip distances on the held samples run from 0.781935 to 0.842702 m. The [standing control](lead-998-tent.md) reached 1.330108 m. These are virtual distances, not measured arm lengths.

The two crouched visits agree through 577 controller samples and 1505 rule observations. The picture count is not the physics clock. Holding a step for pictures cannot advance it. The J12 work inputs in all three runs occur at the same rule times: 374.25, 374.5, 374.75, 375, 375.25, 375.5, 375.75, 376 s. The work is complete at 376 s. Hand released: 22562 · 376 s. Flashlight off: 22563 · 376 s. Right stick clicked to stand: 22564 · 376 s. The next left-stick sample is where the two crouched routes diverge.

## Why seven steps buy a quarter second

MEASURED: 60 body steps per second, 15 to a rule read. At half tilt the guard sneaks at 1 m/s, at full tilt walks at 2 m/s. In both crouched runs the guard backs up 1.45 m, moves sideways along the same line, turns with the right stick, approaches the stall and makes the same pull. The faster retreat uses one sneak step then 43 walking steps instead of 15 and 36. No sprint or teleport.

| Event | Faster | Slower |
| --- | --- | --- |
| First request, body step | 22827 | 22834 |
| Neutral steps before acceptance | 3 | 11 |
| Accepted, body step | 22831 | 22846 |
| Inside, body step | 22906 | 22921 |
| Inside, game seconds | 381.75 | 382 |
| Statue distance at the sight test | 8.321658 m | 7.823042 m |
| Outcome at 384 s | Hidden | Caught inside |

The seven saved movement steps alone are less than a quarter second. The request also reaches an earlier rule read. Eight fewer neutral steps account for the rest. The door edge moves to 199 mm without a request. On the next step the glove reaches 202 mm along the pull direction, the handle stops at its 200 mm limit and the game receives one request. The glove then opens. The request is not yet cover.

MEASURED: the first accepted step is 22831 · 380.5 s. Entry still takes 1.25 s. The guard moves continuously along the z axis at x = 36.5 m. The view is covered during the transition. The clear sample from inside is 22936 · 382.25 s.

| Step | Time (s) | Position z (m) | Cut |
| --- | --- | --- | --- |
| 22831 | 380.5 | 37.965972 | 1 |
| 22846 | 380.75 | 38.205556 | 1 |
| 22861 | 381 | 38.445139 | 1 |
| 22876 | 381.25 | 38.684722 | 1 |
| 22891 | 381.5 | 38.924306 | 1 |
| 22906 | 381.75 | 39.1 | 0.16666666666666663 |

## What the Statue knows

MEASURED: the [night rules](../../src/sim/night.js#L319) test entry before moving the creature that tick. The stall is node 7638. The Statue has a clear line in both runs but sees only 8 m in the dark. On the earlier entry it tests from node 7428, then advances to 7427. That second node is the one the later entry tests from. Using the position after movement for the sight test would incorrectly report that both entries were seen.

The faster guard stays hidden for all 32 sampled rule ticks from entry through 23376 · 389.5 s. The Statue is on patrol and does not know the stall, including at the exact earlier catch time. The game logs `forced: true` when an awake creature is within 20 m. That flag describes the danger, not an instruction to enter. The input, grip motion, request, acceptance, moving body and hidden state are checked separately.

MEASURED from the sound event list, not from speakers: both paths are dry after the tap is fixed. The walking and sneaking hearing settings are 9 and 2.5 m. The actual cues between repair and cover are:

- Faster: 376.25 (walk), 376.5 (walk), 376.75 (walk), 377 (walk), 377.25 (walk), 377.5 (walk), 379.75 (sneak), 380 (sneak).
- Slower: 376.25 (sneak), 376.5 (walk), 376.75 (walk), 377 (walk), 377.25 (walk), 377.5 (walk), 377.75 (walk), 379.75 (sneak), 380 (sneak), 380.25 (sneak).

## How much time is there?

MEASURED with [the controller replay](../../tools/lib/early-xr-replay.mjs): hold the distance fixed and replace two half-speed steps with one full-speed step at a time. Each row starts again at the title. These are eight input replays, not eight browser recordings. The browser recorded the first and last crouched routes and the separate standing control.

| Half stick | Full stick | Pull signal | Wait steps | Accepted | Hidden (s) | Statue (m) | Result |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 43 | 22827 | 3 | 22831 | 381.75 | 8.321658 | Dawn |
| 3 | 42 | 22828 | 2 | 22831 | 381.75 | 8.321658 | Dawn |
| 5 | 41 | 22829 | 1 | 22831 | 381.75 | 8.321658 | Dawn |
| 7 | 40 | 22830 | 0 | 22831 | 381.75 | 8.321658 | Dawn |
| 9 | 39 | 22831 | 14 | 22846 | 382 | 7.823042 | Caught |
| 11 | 38 | 22832 | 13 | 22846 | 382 | 7.823042 | Caught |
| 13 | 37 | 22833 | 12 | 22846 | 382 | 7.823042 | Caught |
| 15 | 36 | 22834 | 11 | 22846 | 382 | 7.823042 | Caught |

The last successful signal was step 22830. Step 22831 missed that read. This boundary is specific to this route and seed, not a universal allowance for a human player.

## What reaches each eye

At each of 29 held positions the browser drew the scene, the same scene with the Statue omitted, then the full scene again. MEASURED: 87 checked buffers, matching restorations. Both eyes changed in 7 pairs. In 4 pairs both had a change greater than three mean RGB levels inside the projected head. That area can also contain a nearer hand. Fully black pairs during the transition: `pull-accepted`, `enter-stall-1`, `enter-stall-3`.

The existing [contrast check](../../tools/lib/watch-xr-check.mjs#L205) counts 4 × 4 cells whose mean luma changes by more than 12. It requires at least 12 such cells averaging 16 or more in each eye. It passed on 2 paired views: `watch-23326`, `watch-23376`. A change below this check is not proof that the model is absent. Passing does not prove that a person recognized it.

| Held shot | Time (s) | Pixels changed L / R | Strong at head L / R | Cells L / R | Mean L / R | Both over check |
| --- | --- | --- | --- | --- | --- | --- |
| `turn-22.5` | 377.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| `turn-45` | 377.75 | 381 / 417 | 14 / 16 | 1 / 1 | 16.8 / 15.5 | No |
| `turn-67.5` | 378 | 280 / 282 | 7 / 9 | 0 / 0 | 0 / 0 | No |
| `turn-90` | 378.25 | 227 / 242 | 5 / 6 | 0 / 0 | 0 / 0 | No |
| `turn-112.5` | 378.5 | 324 / 327 | 10 / 9 | 0 / 0 | 0 / 0 | No |
| `turn-135` | 378.75 | 160 / 104 | 3 / 0 | 0 / 0 | 0 / 0 | No |
| `turn-157.5` | 379 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| `turn-180` | 379.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| `sheltered` | 382.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| `waiting` | 383.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| `past-catch` | 384.25 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| `watch-23326` | 388.75 | 6702 / 6556 | 0 / 0 | 97 / 115 | 20.3 / 21.4 | Yes |
| `watch-23376` | 389.5 | 11155 / 10606 | 0 / 0 | 268 / 275 | 37.1 / 38.2 | Yes |

## Following the whole night

MEASURED: from the first hidden sample, all 1353 rule observations matched the standing win. Of the fields compared across 558 captured samples, only two retained differences from the tap repair. Both were checked separately as described in the reproduction record. The guard checked the tablet, pushed out by hand, crossed the Lobby and Sculpture court, pressed 1, 5, 9 and Enter in the Armour hall and cleared the sensor at 618.75 s. After the same 30-second wait, the guard ran to the campaign tent, slid the flap aside, entered at 658 s and survived until the chain dropped. No saved position, free repair or forced patrol. The ending and title report match the [earlier dawn](lead-998-tent.md).

| Route | Body steps | Rule reads | Input batches | Last event |
| --- | --- | --- | --- | --- |
| Standing | 43186 | 2880 | 1149 | dawn |
| Crouched, faster retreat | 43186 | 2880 | 1153 | dawn |
| Crouched, slower retreat | 23041 | 1537 | 609 | caught |

## Reproduction record

Follow [the run instructions](../../FLOWS.md#does-a-closer-tap-repair-leave-time-to-hide). MEASURED: Chromium 159.0.8154.6, IWER 2.9.2, Quest 3 profile, SwiftShader. The browser verified the game script, 121 local responses and 120 distinct paths. It captured 1163 input samples including the ending. No failed or blocked requests or page errors. It did not measure GPU speed or physical hardware.

MEASURED: nine identical replay result lines from the browser comparison and a separate file tree with the required game assets and input files but no visits or test outputs. The checks rejected 63 altered records in memory, restored the values and reconstructed the same report. Five invalid timing choices were also rejected.

MEASURED: the first attempt to reuse the input reader failed before the original comparison. The command reached a registration flag before initialization. Moved the declaration ahead of that call, reran the original tests and checked the shorter interval separately. For the turn, the rig is one interpolation step behind the body.

The first end comparison rejected the new run. Across 558 samples, only the following two fields differed among the checked values. The standing eye was 1.62 m and the eye that rose from crouching settled at 1.6199999999999997 m. The inactive tap kept the last hand distance at release (1.0457626690295661e-8 m crouched, 9.459414734367282e-8 m standing). A follow-up probe asked for a stand-up event on the already standing route and stopped. The corrected probe used events shared by both routes. Each eye height matched its own pre-entry reading exactly and each tap value matched its own release reading through the title. The test now checks those values against those earlier samples, not each other. The rest of the compared fields and all rule records still require an exact match. No production inputs or gameplay rules were edited.

The first combined verification stopped at the Git parent check. The wrapper had replaced the expected base revision with an array of recording paths. Renamed the array, retained the failed log and repeated the check against the original revision and unmodified recordings.

| Item | Identifier |
| --- | --- |
| Records 321 | `64bb8f6b5263bd310ad76c28998facef2334add9` |
| Records 320 | `1cc523589f0f26e70792bb57e8060d2d8ef82e20` |
| Records 319 | `ec8dff16e4fc0094209364ed5521aa593a094967` |
| Records 318 | `3e3c66dc7aecf0d55440ddd268e8bb8ddac037de` |
| Records 317 | `fbc3a287d4423286fb434e0cd9110bfb3509a847` |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Build merge | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest (130 files) | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Installed game checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| R486 loss | `3d7d1affb66bfed273fa784109364ab0ab419cce8e15b4245765b03c31ca69b8` |
| R488 win | `014f877529115cc3ab8f792fc8552006db9905224071ab666d3b572c9be2a1a6` |
| R488 report | `7322e7b7680c36cba33b824ed6da6e8016afbaf3c856cfa32d035516b04193ca` |
| Recorder | `d207b02cf66f87a9d9be45f3d3911c3f742826029146d5146b776c0e5d312a04` |
| Visit | `fa6d779b333fa7bc082b64a8f930fc28b68aff0589cd8d6ebc8be29bc1a2a712` |
| Observations | `ed6fcfe853d576a2b6be109cf291b6d6658f7880cd47ed9b2db9996f94adbbd0` |
| Controller samples | `a6d43e85f233e2897cdcd48073c8b039447a06d1d20c59d5e3ebb5d3e5cc19ab` |
| Rule observations | `b791ab0e06b13c1977cad37e3a1b944dac5313d019d804ace971976f03783c3e` |
| Body poses | `d3eb12963e888aee3a569d56ff77a18171f53db97c0ce065ac8b5c393a541394` |
| Creature decisions | `11c0649ec9ea6282fa33a976a50f0a801bcf32fce3e38873f2706a9810ac3d1d` |
| Paired eyes | `2f6033ad6cddcfc26558b5afe64a27f0586d818d3bebdc3a7ff1e05e66ca66af` |
| Portable inputs | `391095cd69ec1acf23ac714a9af8d6e55f3714cb9d368761e287c152491447ce` |
| Input base | `ba0fdd3029c04fee9867d918bdcb4cf646ab059944d78c16dbe738192ab79dfc` |
| Portable replay | `57f17843f11e2f78935b1b257ad94b0c79b88c4ec43622d1b8a208a1fa9fe645` |
| Shared stepper | `a3dd319dbde9f4cad6be888576f5663f900a4b4accacf7bcef492f8ba70aaf8e` |
| Comparison log | `5c02f1424cb941b44dc5e0278247fbc07f5007ca7181cced103c4b72b2d4aa59` |
| Isolated log | `d07f4a6f7e61e44437a79ae9e7c7d619f2aa80a037168d9719d3154224b37fb7` |
| Nine matching rows | `3ca80016d636c71dbb088e90398afce986399cf9c020b1e1c1b96dcf0aa351a6` |
| Visit report | `48082b10d2684c3a0eab1d6f34f51d9cb6cbbfea72ee6bebc1d0355fc564f659` |
| Negative cases | `a8e7a1a5c8a839cd536b2f8daa4ee9d82b94180d856a98b27421855960d36859` |
| Negative test log | `c071004f33bba31df1d6eeb70bbb1c0850f2c14d731a0dac5524ad24961a8af7` |
| Picture record | `1143587dc48e22162c696c493d7b41beac8056ae34a9936b017064ecf4ece5c3` |
| Post-share check | `5a7784a66bb3c26da7d9a0f587ca175a028a8d4030bf1447bcc85fd443bef2b1` |
| Final local checks | `79fda0752fbcff5e0e253ffa425e777440b5b3a47c7bcbbc5c4ac10ef19ce09c` |

## Next check

[R490](../REQUESTS.md#L993): return to the [open N3 throw](lead-922-statue-light.md#the-first-vr-route-ended-with-one-failed-throw). Start from the actual grab on the current build. Compare the controller centre, the held object's foot, the first free position and the collision step. Reconstruct the landing independently from both candidate origins using the same direction, speed cap, gravity and fixed steps. Check both eyes. Preserve the earlier failed hand-height prediction, the original test, the 15 cm limit and the still-hand negative control.

MEASURED in the checked source: [the controller](../../src/xr/input.js#L427) records both `from` and `foot`. The [height calculation](../../src/xr/hands.js#L222) subtracts the prop's height, subject to a floor. The [body](../../src/game/body.js#L226) checks the anchor and prefers it when valid. The [original prediction](../../tools/xrtest.mjs#L1010) uses `from` instead. The [existing limit](../../tools/xrtest.mjs#L1033) is a strict miss of less than 0.15 m. The [other throws](lead-944-throws.md#release-break-and-pickup-are-different-checks) provide controls, not a replacement for this test.

STATED plan: compare release against a continuing hold at the same controller position, not the previous frame of a moving hand. If there is a jump, isolate the motion defect first. Check actual floor contact rather than treating unchanged horizontal coordinates as a landing. Do not shorten the throw, change collision rules, accept a different object or mark QA 18 passed from an isolated throw.

UNKNOWN: unaided keyboard play, physical Quest comfort, performance and real player recognition. The VR throw check is still open. No game freeze, quality restart or public deployment.
