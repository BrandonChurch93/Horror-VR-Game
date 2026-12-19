# The last steps before the Lamplighter catches the guard

Dec 19, 2026 · Lead 968 · Rough Phase 5 · [R476](../REQUESTS.md#L926) · [Replay instructions](../../FLOWS.md#the-lamplighters-last-steps)

## What disappeared

MEASURED: the [previous correction](lead-967-clearance.md#what-the-lens-removed) kept the camera from slicing through the head during a low catch. It missed a different problem. Just before the catch the head passed **behind the guard's eyes**, even though the creature's body was still ahead. A test for clipped pixels alone reported zero losses when the entire head was behind the viewer.

The [approved close-up](../../references/approved/creatures/M47-B.png) and [catch](../../references/approved/catches/C5.png) show a hanging amber bulb, pale eyes and long open mouth. Those are the targets, not these block shapes. A piece of the head in the picture does not mean the guard can recognise a face. Physical Quest visibility, motion comfort and sound are UNKNOWN.

MEASURED on [5568c0b](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5568c0b692f4104e4556a1ac4d800694263bf40c): follow the seed 7 walk from the Security office to the Loading dock. Change only the [last 16 inputs](../../tools/lib/lamp-clear-plan.mjs): run from input 3375, release at 3383, crouch at 3387. The flat visits supply movement through the game's input interface. In emulation the left stick supplies the run and the right stick click initiates the crouch. No forced loss or camera move. Offset 0 is the start of the catch after 3,391 body reads, **not** the impact at +27.

| Original view | No front head samples | Head vertices behind the 50 mm plane at −1 | Body movement from −1 to 0 | Head movement | Eye movement |
| --- | --- | ---: | ---: | ---: | ---: |
| Desktop and flat Quest graphics | −6 through −1 | 221 of 221 | 384.771 mm | 381.196 mm | 76.289 mm |
| Emulated left | −5 through −1 | 221 of 221 | 387.031 mm | 375.874 mm | 86.111 mm |
| Emulated right | −6 through −1 | 221 of 221 | 387.031 mm | 375.874 mm | 86.111 mm |

The [reader](../../tools/lib/lamp-approach-check.mjs) checks each eye separately and uses the midpoint for stereo eye movement. The body column follows the creature's origin, not the player. For each step from −16 through +12, and again at +27, it separates actual draw calls, vertices behind the plane, head samples not covered by another creature part and missing front surfaces. These are projections of the recorded meshes at pixel centres, not a count of lit pixels or a rating of the scare. Native and smaller views have different numbers of samples.

MEASURED: seven saved screens common to the denser recording and the earlier one matched exactly. The denser recording includes six screens per visit: −16, −1, 0, +2, +27 and the first black sample. The other flat samples use a smaller buffer. Neither the pictures nor the model checks are a watched movie.

MEASURED: on each original flat view at −1, the head, jaw, mouth interior, stalk and bulb each occupied zero front samples. The other parts of the stand-in still covered 360,211 positions. At 0 the head covered 114,716, but neither the jaw nor the open mouth was in front anywhere in the frame. In emulation the mouth was already in view at 0. At +27 the open mouth covered 147,378 positions on each flat setting and 63,014 left / 61,131 right in emulation. These are independent screens, not a single combined count.

## Why the first trial stayed out

MEASURED: Night 198, trial A, `647ee76b2bf5556a2556d577b4cb136ea7f764b2`, was tested from its own source, not put in the game. On the reconstructed 320 × 180 flat path the head had 2,415 front samples at −1, then **none at 0, +1 or +2**. A smaller body jump had moved the gap rather than closed it. The first trial did not get a browser render.

The ordinary [surface sweep](../../tools/eyeclear.mjs) starts with the lunge. The game places the actor first. The [additional check](../../tools/lib/lamp-approach-starts.mjs) places it before each lunge and draws twice without advancing time. It clips front triangles to the space between the eye and the drawing plane in a level 55° half-view. This is deliberately a conservative synthetic view, not the recorded lens.

MEASURED: four eye heights, four distances, five walk starts, two weave settings, 13 half-step poses and three eye positions gave 6,240 checks per build. The original had no flags. Trial A flagged 34 positions involving the bulb or its stalk. Neither build drifted on redraw. As a separate cross-check, the original surface sampler restricted to the Lamplighter with placement added found the stalk at **41 mm** forward depth (1.20 m eye, 0.70 m start, 911 warm-up steps, flat, 32 mm right). The minimum reported for the original stalk was 62 mm. Depth and distance from the eye are different measurements.

## What changed in the second trial

Night 199, trial B, `85627279ca6e18f70961e8fbc9c7e8755fa37c83`, is a separate child of [d599d1a](https://github.com/BrandonChurch93/Horror-VR-Game/commit/d599d1ac20d29f90b4df5171cb8bef23ba7c2d3c), not a fix layered on A. The game passes the existing view position to the creature placement routine. It does not point the camera at the Lamplighter or slow the player down.

MEASURED in the two-file diff: when the head or neck would reach too close to the guard along the floor, the first neck joint folds back. The next joint lowers the head towards the guard's eye height. The stand-in brings the bulb and stalk with it and eases back into its catch pose over the first six steps. It only moves the body farther out if the bent neck needs room to unfold. It uses the existing 0.11 m clearance and the earlier jaw, not a new mesh, a brighter lamp, a new camera plane or a different loss rule. A limit along the floor isn't a guarantee about every tilted view.

### Independent controls

- MEASURED: the original and B returned the same four-height file, and the same independent standing file. Both include the 17 non-Lamplighter parts. A second sweep placing the actor before the lunge returned a minimum forward depth of 62 mm for the stalk on B, against 41 mm on A. That figure describes the synthetic sweep, not the lowest depth on a playthrough.
- MEASURED: B had **0 flags in 6,240** placed checks and no differences on immediate redraw. The closest measured surface in that test was the bulb, 109.156 mm from one eye at the 1.20 m height. This is a distance, not a measurement along the direction of view.
- MEASURED: in the [short standing tests](../../tools/lib/lamp-approach-starts.mjs), 16 of 20 starts changed at each of 0.40, 0.70 and 1.00 m. None changed at 1.50 m. The shorter cases already differed just before the lunge. Differences in the lunge lasted through +5.5, not +6. The 20 include different walk warm-ups, heights and weave settings, not 20 independent playthroughs. Some abrupt standing motions remain. At 0.70 m the largest body step between half-steps went from 78.154 to 94.104 mm.
- MEASURED: the nine [model controls](../../tools/lib/lamp-clear-control.mjs) still match. They give three losses per creature, only one distinct motion per creature. Fourteen interrupted catches reset the jaw correctly. Twelve still carried a neck turn, as before. A second night played through the title is a separate open check, R474.
- MEASURED: the isolated build compiled, the 128 other output files matched and the three styles in the 4,500-night simulation matched their saved results. The simulator used on-demand paths. Its inputs were checked against B. It does not draw the creature.

### How the measurements were checked

The first projection reader wrongly required a pixel with overlapping parts on a sparse grid in every frame. It now looks for one in the entire mask and cross-checks the first such pixel with an independent ray if it exists. An empty mask cannot pass the separate head test. A second failure on the corner ray at (0, 0) came from projecting vertices very close to the eye. In the relaxed CPU pass the [reader](../../tools/lib/creature-camera.mjs) now clips to the four sides before perspective division. The sample spacing, depth tolerance and game camera did not change.

MEASURED: the saved original comparison still reads with the same digest. The two dense reads of the baseline agree. The screen comparison distinguishes a missing device field from a null device on the flat visit only. A first whole-step scratch probe failed to parse before producing results. The corrected probe kept the model runs separate from recorded views. These test failures and the rejected A are retained, not counted as successful attempts.

## What happens if the guard runs farther

MEASURED: the [route check](../../tools/lib/lamp-approach-routes.mjs) changes only the last sprint and crouch. Each of the 13 combinations still ended with the Lamplighter. The player path and input sequence for each combination matched its counterpart. The game rules ran through the office and the dock each time. These are projections of the model at 320 × 180, not another set of browser captures.

| Flat projection, 377 poses per row | Poses with no exposed head | Poses with a head vertex behind the plane | Poses with a front sample cut |
| --- | ---: | ---: | ---: |
| Original, halfway between steps | 78 | 101 | 0 |
| Trial B, halfway between steps | 0 | 6 | 0 |
| Original, whole steps | 74 | 101 | 0 |
| Trial B, whole steps | 0 | 3 | 0 |

MEASURED: the original lost the head on 11 of the 13 paths at both timings. B kept at least 433 front head samples at the half steps and 469 at the whole steps. Only the three 11-step runs still put any head vertex behind the drawing plane. That happened at −2 and −1 for the half steps, and at −1 for the whole steps, whether the guard stayed up or crouched for four or five steps. The ordinary eight-step run had none.

Zero cut samples alone did not detect the original failure. The [triangle check](../../tools/lib/lamp-approach-starts.mjs) measures the distance to the nearest surface of any of the twelve parts. It tests whether the eye is inside a part and clips each front face against the space **in view** between the eye and the drawing plane. A side or overhead point can be less than 50 mm ahead without being that close to the eye or in the picture. Conversely a triangle can pass through that space even if all three corners are outside it.

MEASURED: testing all twelve parts on all 377 poses at each timing found no enclosing surface, contact within 50 mm or front triangle cutting the picture, on either build. B's closest surface was 101.575 mm away at half steps and 110.023 mm at whole steps. On the longest sprint with four crouch steps a point of the head was 8.894 mm **behind** the eye at a half step. It did not cut the picture. These are flat reconstructions, not measurements on the physical headset.

## What passed in front of the lens

MEASURED: in the original and B, the triangle check found no part enclosing the eye, no part nearer than 50 mm and no front triangle in the gap inside the field of view. There were 30 recorded samples per view on each build. The original passed this particular test even when the head was completely behind the guard. It failed the separate requirement that the head be visible.

| Trial B, recorded eye | Closest surface to eye | Least head depth | Least bulb or stalk depth |
| --- | ---: | ---: | ---: |
| Desktop and flat Quest graphics | Jaw at +27, 125.425 mm | 104.905 mm | 40.923 mm |
| Emulated left | Jaw at +27, 124.955 mm | 105.600 mm | 55.479 mm |
| Emulated right | Jaw at +27, 120.635 mm | 105.600 mm | 55.479 mm |

The last column is measured **along** the viewing direction, not from the eye to the nearest point. On both flat players the lamp assembly came less than 50 mm ahead at 0, +1 and +2: 43.468, 40.923 and 46.670 mm. The part that close was outside the picture. Neither emulated eye had that condition. This is not a clearance guarantee for other lens shapes, head tilts or room-scale movement.

## The same sprint and crouch

MEASURED: trial B kept part of the head in view at all 30 samples on desktop, on flat Quest graphics and in each emulated eye. At −1 the exposed head went from zero to 149,285 samples on each flat setting, 55,490 in the emulated left eye and 37,184 on the right. Every tested head was submitted once. The 221 head vertices stayed ahead of the near plane at these samples. No old or new surface positions were lost at the near plane.

| Trial B | Body step into 0 | Head step into 0 | Largest body step through +6 | Largest head step through +6 |
| --- | ---: | ---: | ---: | ---: |
| Desktop and flat Quest graphics | 35.505 mm | 85.105 mm | 173.856 mm at +3 | 115.271 mm at −2 |
| Emulated headset | 72.915 mm | 77.763 mm | 200.859 mm at +3 | 116.563 mm at −1 |

MEASURED: the body no longer jumps **away** on the step into the catch. Its distance along the floor to the guard decreased 31.079 mm on flat players and 67.573 mm in emulation. It still retreats later. The largest single increase through +6 was 173.856 mm flat and 176.805 mm in emulation, both at +3. The table gives 3D movement, not just the increase in separation. This is less abrupt by those measures, not proof that the movement looks natural.

The changed poses covered −8 to +5 flat and −7 to +5 in emulation. The input, guard path, lens, light levels and loss matched. The Lamplighter caught the guard at 56.5 seconds. The recorded scream and hit requests remained at 0.04 and 0.4 seconds after the catch started. The pictures at −16 and +27 and the black screen matched in decoded RGB on all players. First black sample: +84 flat and +85 in emulation. Title at +180. This silent test does not establish audible sound.

### The mouth still goes out of frame

MEASURED: **the head result is not a face result**. On the flat players at −1, B revealed 4,994 mouth-interior samples and 3,738 lower-jaw samples. The left emulated eye had only 60 and 661 respectively, the right none of either. At 0 and +2 the jaw and mouth interior had no front samples in any of the four views. The flat players already had that problem. In stereo this is a regression: the original mouth interior showed 5,839 left / 6,727 right at 0 and 5,839 left / 8,064 right at +2. At +27 the head, mouth, jaw, bulb and stalk counts matched the originals in their respective views.

Do not treat the green [pair check](../../tools/lib/lamp-approach-check.mjs) as sign-off on the scare. It checks head presence, clipping and motion, not facial readability. Check the first readable opening in each eye and the motion around +3 separately from the [ordinary standing hold](lead-966-jaw.md#what-the-guard-can-see). Keep the head visible without changing the eye, field of view, lighting or loss. This is still a stand-in.

## The six local recordings

MEASURED: each [game package](../../tools/lib/comfort-release.mjs) contains 130 files. The original game was `5568c0b692f4104e4556a1ac4d800694263bf40c`, manifest SHA-256 `90eaa70260b25accf38452624a3f414a97b2d04f71d76d86f364d49d2841cabd`. Trial B was `85627279ca6e18f70961e8fbc9c7e8755fa37c83`, manifest SHA-256 `13702f15dc4d0e09e7eb1562ce6d195365051a753e17243b70478d15bc597acd`. The local compressed visit files have these SHA-256 values:

| Visit | Original | Trial B |
| --- | --- | --- |
| Flat Quest graphics | `c9ee63eda03f18d3b57272e840228989eb2d8a017f3f4851c064aa253d7990a5` | `06f06a3945a80f8524ad468c68fdd7b3c4b840b2e5bab227a902fa97ee5577b6` |
| Desktop | `c67e0feaa396d60d3c9b0139b67abeaf6f34430887c41fd843ee2ce1c114fc47` | `e97f39a2584562790656ba471b60d4d0ca4e97476ed8f7d4847a9ebac06a084a` |
| Emulated headset | `e1a16299e1493e82548295415947d87d4272805dcf0bad9220c2a97425e41837` | `293a73716b576d1faf85c79c7910b01d5ace86ccfa2bba441b5ef6f39394a552` |

MEASURED: the independent second read matched the paired file, SHA-256 `403a7ad044295a96b5f0bfb0d47a46994f86b0068a6cfbb8ca00190d2e334760`. The separate lens reports were `6f2e7abf6bb2c3a979d00b76191f56feedaa4b0a612f8cef4eea84e5391633f0` and `9cdf4ced9175948662c5d9cc591d3225604f8557661f0504e6b53f1e809c787e`. The corresponding feature counts were `783aa0c77060ce30e533e148adac888b6a867025793ba799f0597e387dba6c27` and `16a19dccffc732d9c9ac9c84bc55ca2c1865a13f4c4f5b64fd92e033d14ea062`.

## Attached comparisons

The [comparison tool](../../tools/lib/lamp-approach-plates.mjs) uses actual game frames at the same recorded inputs. The labels sit outside the picture. These show the original and the isolated trial, not an update to the playable game.

- [797](../../deliver/Horror%20VR%20Game%20-%20797%20-%20Last%20step%20before%20the%20Lamplighter%20catch%20on%20desktop%20before%20and%20in%20the%20trial%20-%201280x1600.jpg) · Desktop, final crouching step. The original shows dark blocks in front of the guard. In the lower picture a round blue head now comes in from the left. The edge cuts through its outline. This does not read as a face.
- [798](../../deliver/Horror%20VR%20Game%20-%20798%20-%20Crouching%20before%20the%20Lamplighter%20catch%20and%20the%20next%20step%20in%20both%20emulated%20eyes%20-%201280x2100.jpg) · Both emulated eyes, same step before and in B, then B at the start of the catch. The guard gets a close view of the bright side of the head, not the open mouth.
- [799](../../deliver/Horror%20VR%20Game%20-%20799%20-%20Running%20toward%20the%20Lamplighter%20and%20the%20first%20catch%20poses%20on%20flat%20Quest%20graphics%20-%201280x2048.jpg) · Flat Quest graphics. The yellow bulb marks the approach during the sprint. Compare the last crouch and the first catch pose across the rows. The last pair shows B two steps in and the rectangular mouth at impact. The unchanged impact cannot tell us what the guard sees in between.

MEASURED: both passes produced the same picture record, SHA-256 `b1e7b0f40890f19520c1b3c6fc561f502d38d8c3e12b7d206af143e745d4c2f8`. An independent check initially disagreed on the first smaller panel. Resizing directly from WebP used a different reduction. Resizing the fully decoded RGB, disabling the fast reduction and resizing from lossless PNG agreed for all six reduced panels. Only the local checker changed. All three JPGs were inspected in full at native width and at phone size. The copies after attachment have the same decoded RGB as the archived JPGs.

MEASURED: the separate browser game client also entered the Security office on B, seed 1 on flat Quest graphics, with the flashlight on and the game clock at 12:06 AM. All 119 local replies matched the tested files, including the HTML wrapper for the two test callbacks. The 1280 × 720 view shows the lit doorway, a cast on its plinth and a green outline to the left. This was a start check, not the standing catch, a physical headset test or a public release.

## Keep the trial separate

Keep [5568c0b](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5568c0b692f4104e4556a1ac4d800694263bf40c) playable. Do not take A or B on these results. Next run the ordinary standing walk on all three players, check Film determinism and smoke, and track the first readable opening and the backward motion at +3. Compare both eyes separately. Keep the camera, player movement, cue timing and loss unchanged. No new jaw or brightness change is part of this test.
