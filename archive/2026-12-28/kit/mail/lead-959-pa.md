# Lead 959 · The PA warning on the Sculpture court cupboard

Dec 19, 2026, Mountain Time. Rough Phase 5, [R454](../REQUESTS.md#L829). This is a repair signal, not a working cupboard. [Repeat the walk](../../FLOWS.md#finding-the-pa-fault-on-the-oak-cupboard-lead-959) before judging another version.

## A prompt without a light

MEASURED on the [original game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/34e79529af0da260b5b82ff4fbd41d862267cb56): the guard ran 117.9 m from the office on seed 54. The PA failed at 29.00 seconds, body step 1741, without a forced fault. The route went by J4 and finished facing J9 at (0.95, 36.85) m. The flashlight was on and the eye height was 1.62 m. The player could read “Open the amp cupboard and pull the plug” and the two-second timer. The solid oak hid the signal.

At 44.50, 44.75 and 45.00 seconds the game requested bright red, dim red and bright red again. At the first sample, the oak blocked 7,562 of 7,562 rays on each flat setting. It blocked 14,095 of 14,095 in the left eye and 14,046 of 14,046 in the right eye with either working glove. In flat Quest graphics and each emulated eye the three lossless pictures were identical. On desktop, 224,898 pixels changed between the first two frames, but none proved a blink. The grain changes with time.

On flat Quest graphics 13,448 pixels changed between arrival and the completed repair. All were in the horizontal strip containing the prompt. None of the other 189,440 changed. This reproduces [the earlier finding](lead-934-repairs.md#what-a-guard-sees) on the newer game. A rules change or a disappearing instruction is not a visible repair on the box.

## A mark that rests on the wood

MEASURED: Play 287, `2adadf393dde83daa604604ae7c12bb6dd8f4571`, tree `aa310828871b3c1ba496dce495b2c41761a6fb85`, is a direct child of [records 281](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9aee664a1d5ebeb166e528f171d46d1d1451bd55). Two paths changed: [the room record](../../data/rooms.json) and [its recipe](../../pipeline/blender/room.py). There is no new lamp, shader, trigger, grip, movable prop or cut in the room. The game uses its existing flat fault indicator instead of a generic warning inside the cupboard.

The back of the mark rests at (0.421, 1.83, 36.742) m facing positive X, on the upper part of the recessed board. Its size is 120 by 50 by 12 mm. The recipe functions gave the same location as the room record. The fold check and room ownership tests passed. Leaving the court unloaded keeps J9 waiting. The court GLB remained 1,950,924 bytes, SHA-256 `c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837`. UNKNOWN: a full Blender rebuild, not run here.

The [wood check](../../tools/lib/pa-wood.mjs) reads the actual indexed mesh from the compiled package, not a manually supplied plane. It keeps all 326 oak triangles meeting the test volume and compares them with the live scene. Both the eye and the eight corners of the mark must stay in that volume. The test checks 45 positions on the back face including the corners. The board is part of the fixed door. **Move the warning to a new support before taking that door out of the room mesh.** Do not leave a mark floating in the opening or draw over solid wood.

## What changed at the same pixels

MEASURED: I replayed the same route in each production game and compared the full RGB frames before making the JPEGs. The focus, flashlight, rule history, controller travel, guard position and camera matrices had to match for each pair. A ray to the new mark had to clear the real oak. Each counted pixel had to be red at 44.50 seconds, dimmer but still redder than green or blue at 44.75, and bright red again at 45.00. It also had to differ from the original at each of those times. A changing patch elsewhere did not count.

| View | Old rays blocked by oak | New rays clear of oak | Pixels blinking together | Strong green after repair |
| --- | ---: | ---: | ---: | ---: |
| Quest graphics, flat | 7,562 | 1,586 | 1,560 | 1,560 |
| Desktop, flat | 7,562 | 1,586 | 1,583 | 1,583 |
| Left glove, left eye | 14,095 | 2,991 | 2,947 | 2,947 |
| Left glove, right eye | 14,046 | 2,944 | 2,908 | 2,908 |
| Right glove, left eye | 14,095 | 2,991 | 2,947 | 2,947 |
| Right glove, right eye | 14,046 | 2,944 | 2,908 | 2,908 |

In each row the blinking pixels formed one connected patch. Each flat frame was 640 × 360. Each eye was 640 × 640. The two sides of the headset came from the actual emulated frame, not copies of a single picture. The old and new marks have different shapes, so the ray counts are not like-for-like areas. The old blink count was zero in all six views.

On the keyboard, the player held E from the ready picture and finished at 47.00 seconds. Green was still visible at 48.00. On Quest graphics the number of changed pixels outside the prompt strip went from zero to 1,637. At 48.50 the tablet showed Camera 1 and “Nothing broken right now.” Lowering it brought back the unobstructed view at 49.00. With either working glove the rule cleared at 48.25 seconds. The mark was green then and still green at 49.25 after release.

## A squeeze is not a pull

MEASURED: the left and right [emulated hand runs](../../tools/lib/pa-page.mjs) used three body steps per controller picture, 62 updates per visit, with the flashlight in the other hand. All 27 stationary observations had the same grip position. With either hand the first squeeze at step 2723 wrongly earned 0.25 seconds, visible at 2732. Retakes at 2756 and 2786 added zero. This happened on both versions. The [reader](../../tools/lib/pa-check.mjs) preserves that failure as evidence about these two revisions only.

The player then moved the controller along the door and plug paths. The controls reported a leaf and a slide. Neither was the real cupboard: the game had no moving door, amplifier face or plug at J9 and no real J9 grip. The oak stayed fixed. The light going green proves a rules result, not a functioning hinge.

STATED by the VR owner in 253a, not a lead browser measurement: with the stand-in door already swung open, the original Node replay could finish the job by closing an unmoving grip at 75, 85, 90, 95, 100, 110 or 119 mm along the plug path. The owner reports the same failure with either hand at three, four and five body steps per picture. Keep the first door squeeze separate from the straight plug pull. Neither controller correction is part of this game change.

Next test: reproduce the unmoving plug on this game and test measured travel from grip closure rather than distance from the socket. Include a late grip, a sideways reach, repeated partial pulls, a second night and a genuine pull with either hand. Keep normal reach, the two-second requirement, the existing keyboard path and the separate door defect visible. A finished amplifier still needs its own geometry, material and motion checks.

## The cost of the fixed cupboard

MEASURED: [the separate graphics test](../../tools/lib/pa-cost.mjs) ran the two pinned production packages on Chromium 159.0.8154.6 with SwiftShader. It used two cold-start laps of two frames at 320 × 180, followed by the four court viewpoints and the direction of the actual approach to J9. The same five views were drawn again after enabling the full named set of 25 loose items. These are scene flags, not a claim that the guard saw 25 objects in the court.

The regular scene enabled 23 of those items. The two additional ones were the fallen cart and chairs. The complete set includes the original 24 and the Storage wheel, with no J9 prop. The inventory accounted for all 79 night placements before selecting the 25. The same number of calls and triangles was recorded at each station in both games, with and without the overrides.

| View | Quest flat calls | Shadow calls | Quest two-eye calls, calculated | Quest triangles, calculated | Desktop calls | Desktop triangles |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Arch | 68 | 19 | 117 | 474,921 | 82 | 832,546 |
| North-west | 92 | 25 | 159 | 507,389 | 106 | 851,132 |
| South-east | 94 | 18 | 170 | 478,937 | 108 | 830,172 |
| West | 108 | 27 | 189 | 530,585 | 122 | 866,522 |
| J9 approach | 20 | 4 | 36 | 54,058 | 34 | 40,922 |

The two-eye estimate counts each flat view twice and each shared shadow pass once. The two-frame probe reported 104 Quest and 74 desktop calls. The largest calculated Quest count at the five stations was 189, below the stop at 195. This is not a 60-frame warmed route or a hardware measurement. The live emulated J9 visits separately drew 54 calls before repair and 52 at completion. Calling the fixed-pose probe a real headset test would conflate those two measurements.

The whole sorted list of shader names and cache keys, with duplicates, matched before and after in both runs per setting. Quest had 53 entries, desktop 57, including nine depth entries in each. None added or missing. The keys hashed to `882e6fd521f6c2f30f2a1c20195c2b09f51b818ad268949745be25000a8d74d7` and `14606539dd2984f710850167408fd12e04eb61b3e1780b4fd3120590e5d95e44` respectively. The [older open-door constraints](lead-888-cupboard-pair.md) still apply. The held door, face and plug were not loaded or approved by this test. Their current cost is UNKNOWN.

## Reproducibility and rejected evidence

MEASURED: the two 130-file builds had 128 identical companion files, including all 124 tracked public assets. The new script hashed to `353b7de4fb2df672e207b69ff7db33050a395b58d5676bda9050d6fd330724bf`. The new package inventory hashed to `47db3621615294c6ffc333b33c06680d6504eb3438eab71bd531bdcbe81f88aa`. No packaged asset or film texture was changed to make the warning visible.

Eight completed visits gave 76 sampled draws, 112 viewports, 1,580 rules updates and 978 local requests. The [comparison](../../tools/lib/pa-audit.mjs) rejected 30 deliberately invalid cases: a floating light, missing geometry and a shifted player for each of four view modes, then a frozen bright frame, old pixels and blocked rays in each of six views. Recomputing the report from the saved sessions returned the same SHA-256, `67f5fe2f54072aa3a86004f9e6f5964a8514b0e9ce7364d87521c5fef3bb375c`.

The first hand reader asked for a seventh field in a six-field record. The corrected reader checks all six including the change of grip. No original visit was replayed for that correction. The first new flat Quest save attempted to chain image differences; its incomplete directory is not evidence. The successful repeat stores a full local red base for that setting, as do the stereo visits. Only the grainy desktop run uses the matching original frames as bases. Every included lossless frame was decoded and verified.

## A separate plug trial, not in this build

STATED by VR 253: a straight-pull experiment at `a5fb9b834e09a21c9c999e00e08ca9fd3dd96540`, with checks through `9614c96c8314f683778e174b0d93be932e6a94fb`, uses records 281, not the game with the visible warning. The two final Node logs report 6 of 31 passing before the change and 31 of 31 after, across 198 runs each. The earlier lane log covered 192 runs. Do not add those counts together. The lane gate failed on branch and disk, with a branch failure still reported after freeing space. These are not lead checks, browser measurements or approval to merge.

The passing count excludes an important case. In the submitted trace, a fast 120 mm pull and release leaves 1.25 seconds of work. A second, motionless grip at the endpoint finishes the job. The trace also gives one quarter second for 1 mm of motion and completes a 120 mm pull at 91 mm. A stationary first grip on the **door** still pays separately. Keep earned time across a pause, but do not award unused travel on a new stationary grip. Test this explicitly rather than accepting the pass total. The arm, reach and two-second repair time are not tuning controls for this defect.

## Checks outside the cupboard

MEASURED: [balance](../../tools/balance.mjs) ran 1,500 simulated nights per player, with paths computed on demand. All inputs matched the tested revision. The three player records matched Round 15 exactly: careless 4.7%, average 54.7% and careful 71.2% wins. The result file has SHA-256 `6d8a972552a93039808f514ffd8527303591f5a7658daf92ea3bd7cddd20cac7`. These 4,500 nights check the rules, not the controller.

MEASURED: [Film frames](../../tools/determinism.mjs) 0, 45, 123, 240 and 359 matched in forward order, reverse order and on a fresh page. All five also matched 34e7952. The test used 24 local Film textures, removed from the test package afterwards. The result file has SHA-256 `0dba28504062d1443b1abbb91a0dc240bb766ec2cbafdc286a13b2e37ce14d85`. This is a repeatability check, not new trailer footage.

MEASURED: the [smoke check](../../tools/smoke.mjs) entered the night and walked 3.97 m. Autopilot and Film frame 10 reported no browser errors. Four creature configurations produced four different pictures. The accelerated twelve-fault test ended on all ten seeds without an exception. This is not ten wins. A separate standard browser client started the night in the Security office with the flashlight on. All 119 requests returned the expected bytes. I checked the 1280 × 720 capture: the light falls on the doorway, with a cast on a pedestal in the court beyond. Its SHA-256 is `114d09a215f219b7ffd462de97cbc0e547b580f06d8188b8e9715c7bc502b289`.

## Attached comparisons

MEASURED: the [sheet maker](../../tools/lib/pa-plates.mjs) used 14 complete frame placements. Rebuilding the three sheets gave the same bytes and the same record SHA-256, `5dce54b424ab8cb4991c27f9ed1b186e7bda715f8653b4759238d4606f5f1196`. I inspected all three at full width and at 390 pixels, then checked the decoded attachment pixels against the inspected images. No exposure lift.

- [767 · Before and after on the two flat settings](../../deliver/Horror%20VR%20Game%20-%20767%20-%20PA%20warning%20on%20the%20oak%20cupboard%20before%20and%20after%2C%20then%20the%20clear%20tablet%20-%201280x1760.jpg). Look just above the brass hardware. The old view has the instruction but no warning. The lower rows show the blink and green light. The green mark remains visible above Camera 1. The tablet copy is tiny at phone width.
- [768 · Left grip in both emulated eyes](../../deliver/Horror%20VR%20Game%20-%20768%20-%20PA%20warning%20before%20and%20after%2C%20then%20a%20still%20left%20grip%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). At 44.50 seconds the new red mark is above the yellow handle. In the last pair the substitute leaf covers part of the mark. The prompt crosses the handle and reads 1.8 seconds remaining after the stationary squeeze. The lamp is a flat rectangle, not a finished fixture.
- [769 · Right grip in both emulated eyes](../../deliver/Horror%20VR%20Game%20-%20769%20-%20Right%20glove%20at%20the%20stand-in%20plug%20and%20the%20green%20signal%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). During the pull the mark is dim red, the glove is hard to see and the yellow piece shows beside the dark hand. The bottom pair shows green after release. The open shape is still a stand-in in front of the shut oak.

UNKNOWN: recognition, grip comfort and speed on a physical Quest. The private desktop preview was not updated. The next rough task is the [plug pull](../REQUESTS.md#L896), not a quality round.
