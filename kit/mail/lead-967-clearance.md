# Keeping the Lamplighter in front of a crouching guard

Dec 19, 2026 · Lead 967 · Rough Phase 5 · [R475](../REQUESTS.md#L923) and [R476](../REQUESTS.md#L926) · [Replay instructions](../../FLOWS.md#crouching-as-the-lamplighter-catches-the-guard)

MEASURED: the camera used to cut through the Lamplighter at the start of a reachable catch. The correction keeps the head on the drawable side of the lens at every sampled catch pose on both flat settings and in both eyes of the emulator. It does **not** keep the head in sight on the last part of the approach. The body moves abruptly away from the guard as the catch begins.

The approved [M47-A](../../references/approved/creatures/M47-A.png) carries the head well ahead of the shoulders. In [C5](../../references/approved/catches/C5.png) the close light, eyes and open mouth are all readable. A clear lens is necessary for that picture, not sufficient. Nothing here accepts the temporary shape, approves another reference or establishes comfort in a headset.

## The same late crouch

MEASURED on [81e0e7a](https://github.com/BrandonChurch93/Horror-VR-Game/commit/81e0e7a7dfbbbfe2423a55802de8e199b9561948) and [5568c0b](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5568c0b692f4104e4556a1ac4d800694263bf40c): start seed 7 from the title in the Security office. Follow [the standing walk](lead-966-jaw.md#the-ordinary-loss) to the Loading dock. Change only the last 16 body inputs. Run towards the creature for eight starting at input 3375, let go for four at 3383, then crouch for four at 3387. In the emulated headset run with the left stick, let go, then click the right stick to crouch. The flat test feeds the movement interface. Neither test places the guard or forces a catch.

All six visits ended at 56.5 seconds with 3,391 body reads, 227 rules batches and the same report: “Night 1: The Lamplighter caught you at 12:28 AM, with 0 of 3 faults fixed.” The game reports 0.63 m from the catch origin. The flat view is 1.228867 m high at the start of the catch. The two emulated eyes are at 1.361667 m and still lowering. The headset pose follows the previous body offset. Forcing both tests to the same height would hide a real difference.

Within each pair the controller or movement record, camera, projection, near plane, player motion, outcome, cue requests and blackout timing match. Flat frames use a half-step offset and the emulator samples at integer steps. Only the samples at 0, 1, 2 and 3 changed pose. In both longer recordings the full frames at 27 and at black matched exactly after decoding to RGB. Black was sampled at 84 on flat screens and 85 in stereo. The title returned at 180. The shorter flat Quest record contains one lossless picture at 2; it cannot prove a colour match at 27.

## What the lens removed

MEASURED: the [intersection check](../../tools/lib/creature-camera.mjs) projects each submitted actor through the recorded lens with the real 50 mm drawing limit and with the limit relaxed in the CPU test only. A lost sample has a closer surface **in front of the viewer** that the real plane cuts away. The test checks actual mesh transforms, a ray through the named point and all missing positions. It counts the head in front of other parts of the same creature, not behind scenery. Screen colours are a separate measurement.

| View at offset 2 | Old samples cut away | Now cut away | Head in front, before → now |
| --- | ---: | ---: | ---: |
| Flat Quest graphics, 1280 × 720 | 24,202 | 0 | 5,226 → 124,999 |
| Desktop, 1280 × 720 | 24,202 | 0 | 5,226 → 124,999 |
| Emulated left, 640 × 640 | 35,681 | 0 | 0 → 134,948 |
| Emulated right, 640 × 640 | 17,235 | 0 | 0 → 106,402 |

On both flat settings the old hole covered exactly the same positions, from (307, 0) to (894, 64) inclusive in extent. Removing the head exposed the upper neck at 13,417 of them and no part of the creature at 10,785. At (452, 16) triangle 114/113/131 on the head at 32.807 mm gave way to upper-neck triangle 20/22/21 at 209.201 mm. Now the front ray falls on head triangle 46/45/63 at 94.673 mm with either limit.

Of the same 24,202 positions now, 19,503 show the head in the actor test and 4,699 have no actor there. The surface has moved; the fix is **not** a claim that 24,202 pixels of head returned. Zero of the old positions still fail and there are no new losses elsewhere. In the actual game pictures 19,556 of those positions changed colour on flat Quest graphics and 24,202 on desktop. The old loss mask SHA-256 is `8fa75d1b20a95b110ed8b22a64762cca788e77a7489d9ed7b03b49a872aa61b2`.

The old stereo loss at 2 was upper neck, not head. In the original left / right eyes at 0, 1, 2 and 3 the lost counts were 102,161 / 65,224; 91,534 / 57,297; 35,681 / 17,235; and 59,592 / 305,473. All are now zero. The smallest sampled head depths during the catch are 52.600 mm flat and 77.737 mm in stereo. The actor test finds head surface at all six flat Quest, ten desktop and ten per-eye catch checks. Never combine the two eyes or compare raw areas across different viewport sizes.

## The missing approach

MEASURED, R476: before the catch, the same failure survives in both builds. At −8 the desktop has 4,263 head samples in front at 320 × 180. The emulated eyes have 45,513 left and 25,954 right at 640 × 640 per eye. At −4 there are none: 191 of 221 head vertices on desktop and 162 per emulated eye lie behind the near plane. At −1 all 221 are behind it. The head is not submitted. Its absence produces **zero** near losses. It is wrong to count that as a clear, visible approach.

| Last approach sample −1 to first catch sample 0 | Desktop | Emulated headset |
| --- | ---: | ---: |
| Eye midpoint motion, both builds | 76.289 mm | 86.111 mm |
| Old body origin motion | 36.311 mm | 73.422 mm |
| New body origin motion | 384.771 mm | 387.031 mm |
| Old head centre motion | 283.217 mm | 293.039 mm |
| New head centre motion | 381.196 mm | 375.874 mm |
| Extra horizontal distance from eyes at 0, new minus old | 416.144 mm | 453.665 mm |

The last row compares two builds at **one** instant. It is not the step from −1 to 0. The corrected desktop origin goes from 0.674184 m to 1.058324 m away in plan, then reaches 1.066205 m at 3. The emulated origin goes from 0.696562 m to 1.082104 m, then 1.074747 m at 3. The body does not hold perfectly still. These are poses, not a watched clip or a measure of discomfort.

Next, sample every approach step and the transition in the same run. Keep the head in view as the guard closes the distance rather than moving the player, lowering the draw limit, hiding the creature or cutting early. Compare against short standing approaches and ordinary losses. Preserve the night, stick motion, jaw, cue and cut. A change to the approach will require a new comparison: the [R475 pair](../../tools/lib/lamp-clear-check.mjs) deliberately locks the approach of these two builds.

## Four heights and short starts

MEASURED: Night 196 changed [the stand-in](../../src/creatures/standins.js) only. On the Lamplighter's first six catch steps it checks the retreat of the solid parts against the existing 0.11 m clearance from the eye midpoint. It tries the remaining travel in 24 intervals, refines the boundary 12 times, then uses the earliest safe retreat after the last unsafe interval it found. This is a finite sampling method, not a proof for arbitrary poses. The stalk, lip and mouth keep their own joint checks. No change to the player, rules, camera, near plane or duration.

The original four-height test failed at the 1.20 m eye: minimum forward depths of 10 mm for the head, 35 for the neck and 46 for the body. The corrected sweep passed at 1.20, 1.62, 1.70 and 1.95 m, including half steps. The Lamplighter's smallest distance was 101 mm and smallest reported forward depth was 62 mm. These are different measures. The minimum head depth in this synthetic sweep was 67 mm, not the 52.600 mm of the actual flat catch. The original and corrected standing-only sweeps both passed. The 17 Statue and Listener rows matched in each pair.

| Synthetic standing start | Changed of 20 starts | Changed of 3,380 samples | Largest extra retreat |
| --- | ---: | ---: | ---: |
| 0.40 m | 4 | 28 | 557.243 mm |
| 0.70 m | 4 | 24 | 257.246 mm |
| 1.00 m | 0 | 0 | 0 |
| 1.50 m | 0 | 0 | 0 |

Only the origin moved along the approach line in those changed standing cases. No other local joint, visibility or later pose changed. This does not establish how often the short cases occur in play. Night's additional synthetic 0.30 m start and 1.00 m eye still flag both Statue legs and the lamp stalk. The submitted reports give forward depths of 38, 38 and 45 mm respectively after the change. Reachability of those cases is UNKNOWN. Do not widen the claim to all angles, physical Quest hardware or comfort.

## Replay records

MEASURED on Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2 for stereo. The saved [game builds](../../tools/lib/comfort-release.mjs) each contain 130 files. The 128 companion files, including 124 public inputs, are identical. Night 196 is a direct child of [records 289](https://github.com/BrandonChurch93/Horror-VR-Game/commit/6ea36e5741ac62bea3298398e72c484876149102). It changes no other game file. The paired report is `0ec219fe1444938403a20a0c8a139071b039550f2f6323f745c68bdafb2ced7e`. These are the six saved visit SHA-256 values, before → after:

- Flat Quest graphics: `01c4fd45d6090c2c25c632cf45a5c41982d88914f45f8a0740ed72a1289342ac` → `d092c43790884fbe0dc488be1d138d1fe4388275f387306866f8a4bf70fd1a4f`.
- Desktop: `34862ea85c0d816fd54906a9d6d263e180784d58bcbacc7e468b40a720ea9d38` → `4d57ddbca657dc24e8c6b4ae5e074644cd6e75b5e5504e79202da35fd0330156`.
- Emulated headset: `b81bf343a821e8fd0f0da4f3c443590fe9c05c0dbe5157adb67057090b85a4c8` → `651d365392bf0639d926a2ef2f0066deb615c1d62a508351897d9994e3575f53`.

The original cross-setting reader stopped on the clock fraction 0.49999999999535155 versus 0.49999999999535255. The schedules request different draws. Only **between** those two schedules, the reader allows 1e-13 in the clock fraction and 1e-14 in pose numbers. Same-player comparisons and both missing-position masks remain exact. The original height comparison also stopped: the smallest scale of the Lamplighter's stalk in the low-eye sweep increased from 0.032 to 0.141. The [revised control](../../tools/lib/lamp-clear-control.mjs) checks those values explicitly and requires the rest of the scale table to match. Neither stop is an additional game failure.

## The standing control

MEASURED: [the ordinary loss](lead-966-jaw.md#the-ordinary-loss) does not need this extra space. In the flat Quest and desktop visits, all 22 recorded frames per player match the previous build. In stereo all 23 recorded frames match in both eyes. The comparison includes the guard, the camera matrices, the Lamplighter, the jaw, the cue requests, the blackout and return to title. Six saved screens per player matched exactly after decoding to RGB, 18 pairs in all. These are samples, not every draw. The [standing check](../../tools/lib/lamp-clear-control.mjs) produced `98271ea4658217b50e5cc5006a864b86317af2cee0f3b299fdb337503c5da5d5`.

At offset 27, removing the scale of the lunge gives a gap of 42.431 mm on the flat views and 42.141 mm in emulation. The head, interior and lip form a continuous opening along 422 columns in each flat view and 280 left / 273 right in emulation. They stay visible together at all 11 sampled holds on each flat setting and 12 per emulated eye. That does not fix [the initial missing lip](lead-966-jaw.md#where-the-mouth-disappears). Nor does this control cover the short standing starts in the table.

Nine separate model replays, three losses per creature, match the prior build. They still give only one distinct motion per creature. All 14 interruptions restore the jaw. At 12 of those interruptions the old neck rotations persist for 60 further steps in both builds. This is [R474](lead-966-jaw.md#after-an-interruption), not evidence of a visible change on a second playable night. The model result is `f015148b3cab529ae5ea73f031b3bb9c86b880059169229a19b3ebfc8cba2487`.

## Release checks

MEASURED: the browser client entered the Security office at 12:04 AM, step 40, with the flashlight on and tablet down. The live walk covered 3.97 m. Live, autopilot and capture reported no browser errors. All six smoke checks matched the old game. In the rules stress test, all ten nights ended when twelve faults were requested two seconds apart. The separate 4,500-night test reproduced the three Round 15 win rates: 4.7% careless, 54.7% average and 71.2% careful.

Film frames 0, 45, 123, 240 and 359 matched in order, in reverse, after a fresh load and against the preceding game. These five frames check repeatability, not the look of the trailer. No final render, public deployment or new GPU test. The replay records requests for a scream and a hit. It does not demonstrate either sound. Physical Quest behaviour, comfort and audibility are UNKNOWN.

## Attached comparisons

- [794 · Desktop, same crouch](../../deliver/Horror%20VR%20Game%20-%20794%20-%20Last-second%20crouch%20before%20and%20after%20the%20Lamplighter%20fix%20on%20desktop%20-%201280x1600.jpg). At offset 2 the dark angular seam across the pale neck is gone. The lower view shows the bright underside of the temporary head, not a readable face. The top of the head is outside the frame.
- [795 · Both emulated eyes](../../deliver/Horror%20VR%20Game%20-%20795%20-%20Crouching%20with%20the%20right%20stick%20and%20the%20Lamplighter%20catch%20in%20both%20emulated%20eyes%20-%201280x2100.jpg). The upper pair shows a dark gap above a cut-off neck. The middle pair shows the pale head, the rectangular mouth and a yellow bulb hanging below it. “Same inputs and head position” refers to the guard, not the creature. The last pair is offset 27. The squared lip and sharp patches under it are unchanged.
- [796 · The missing surface](../../deliver/Horror%20VR%20Game%20-%20796%20-%20Where%20the%20camera%20cut%20through%20the%20Lamplighter%20on%20flat%20Quest%20graphics%20-%201280x1892.jpg). Only the second strip carries the red test overlay. It marks the old 24,202 positions before enlargement. The first three strips show the same 640 × 144 area at twice its original size. The lower frame is the unmarked flat Quest-graphics view, not a headset capture.

MEASURED: rebuilt the [three sheets](../../tools/lib/lamp-clear-plates.mjs) from the saved visits and checked the source screens, masks and crops independently. Sheet record SHA-256: `1c750aff563c3323c47944c4fbd2de98b032334b4fb4631f8e7c3ec89b7e24c1`. Inspected every sheet at native size in four adjoining strips and at 390 pixels wide. The three sent copies have the same decoded RGB values as the archived originals, not the same file hashes.
