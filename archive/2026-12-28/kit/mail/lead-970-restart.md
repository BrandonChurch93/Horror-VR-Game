# The Statue after a second press of Enter

Dec 19, 2026 · Lead 970 · Rough Phase 5 · R474 · [Replay instructions](../../FLOWS.md#the-statue-after-a-restart)

## Two starts in one game

MEASURED on [the playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5568c0b692f4104e4556a1ac4d800694263bf40c): the [Sculpture court route](../../tools/lib/statue-restart-route.mjs) started from the Security office. The Statue caught the guard on seed 5 after 3,376 body inputs, at 56.25 seconds on the night clock. The game showed the catch, cut to black at +84 and returned to its title at +180. The next picture armed the key. At +182 the screen still read “Night 1: The Statue caught you at 12:28 AM, with 0 of 3 faults fixed.”

The browser delivered two separate Enter presses, each with a release and no repeat, at absolute steps 0 and 3,558. No page reload, held key, creature placement or forced loss. The [game](../../src/game/game.js) increments the seed at each start. Night 2 therefore ran on seed 6. Its report read “Night 2: The Statue caught you at 2:28 AM, with 0 of 3 faults fixed.”

The comparison starts a second, clean page on seed 6. It draws the first 150 scheduled displays on the title, then takes its own first Enter at step 3,558. This matches the renderer's time without loading an earlier night into that game. Both visits use the flat view with Quest graphics in Chromium, not a headset. The short gaps around each catch are sampled more closely than the long wait in the court. This is not a real-time video.

## The beam and the freeze

The guard stopped at x 13.9, z 33.9, with eye height 1.62 m. The [recorder](../../tools/lib/statue-restart-page.mjs) reads three separate signals: the visible flashlight, whether its beam covers the Statue, and whether the night rules freeze the Statue. The rule time advances in quarter seconds; body inputs advance at 60 per second.

| Seed 6 input count | Rule time | Observation |
| ---: | ---: | --- |
| 454 | 7.5 s | Beam on the sleeping Statue. |
| 544 | 9 s | Flashlight and dust effect off, room switch off. |
| 1,801 | 30 s | The Listener wakes first. |
| 17,400 | 289.75 s | Last sample before the Statue wakes. |
| 17,401 | 290 s | The Statue moves despite the beam during the wake grace period. |
| 17,701 | 295 s | First actual hold in the light. |
| 17,760 | 295.75 s | Last sample with the flashlight on before release. |
| 17,761–17,775 | 296 s | Light off, rule still holding the Statue at both sampled ends. |
| 17,776 | 296.25 s | First motion after release. |
| 17,836 | 297.25 s | Quarter second before the next catch. |
| 17,851 | 297.5 s | Caught by the Statue. |

The [page seed](../../src/main.js) determines the beam texture and the dust. Matching the night alone does not match those resources. The comparison therefore keeps the flashlight pictures but also checks the unlit screen before any creature wakes and two more with the Statue moving. The [approved Statue](../../references/approved/creatures/S22-A.png) and [the hands at the catch](../../references/approved/catches/C1.png) remain the target. This test concerns the stand-in's pose, not approval of its look.

## What carries over

MEASURED: the head sits slightly higher and farther left on the second night than on a fresh start. That difference is in the screen the game drew, not just in the model. It clears when the Statue first moves. The previous [hand correction](lead-965-reach.md#an-interrupted-catch) holds throughout.

- All eight sampled sleeping poses differed in exactly three local transforms: the neck and both legs. Each matched its own value at +83, +84 and +179 after the first catch. The neck also matched at the title. We did not record the legs on the title.
- The [joint and screen comparison](../../tools/lib/statue-restart-check.mjs) measured 72.077 mm between the head centres in the world and at most 4.935 mm between corresponding leg vertices. The 96 arm and hand vertices showed no displacement. At all 19 sampled poses from the first movement through the next cut, every local transform matched, including during the hold.
- At 9 seconds, with the flashlight off, the head centre moved from (541.886, 254.584) on the fresh page to (538.762, 253.066) on the restart. The distance is **3.473 pixels** in the 1280 × 720 picture. Of 1,420 pixels that differed across the screen, 966 were in the rectangle enclosing the two heads and 454 outside. Of the 262 pixels classified as head in just one of the projected figures, all 262 changed colour. For the legs, 14 of 61 such pixels changed. The projection tests the figure alone. The colour check reads the actual room and figure together.
- At 7.5 seconds, with the flashlight on, the same 262 head-edge pixels changed, but so did 71,967 pixels outside the head rectangle. At 295 seconds, every joint matched while 69,867 pixels still differed. The page-specific beam and dust make a lit full-screen difference a poor test of pose. At 296.25 and 297.25 seconds, in the dark and moving, **both full screens matched exactly**.

The [saved visits](../../tools/lib/statue-restart-read.mjs) passed the input, timing, report, cue schedule, traffic and image checks. Rebuilding the record gave identical bytes. The separate `strict` test exited 1: “the sleeping Statue retained a pose from the previous night”. Sleeping pose and the 9-second unlit image failed. Arms, all subsequent poses and both unlit moving controls passed. This is a restart fault, not a measured jump during a continuous shot. Whether a player notices it without the comparison is UNKNOWN.

## Isolated reset

Night 201 is a candidate, not part of the playable game. MEASURED: the bundle contains a single direct child of [records 292](https://github.com/BrandonChurch93/Horror-VR-Game/commit/de44e1abf4910fc2987a9e185355eee692e5336b), changing only [the stand-in reset](../../src/creatures/standins.js). It returns the Statue's neck and legs to zero rotation immediately after the existing arm reset. No change to either other creature, to the catch or to the night rules.

The lead's CPU check started with the recorded first seed 6 actor and the same part order as the browser. For each of +83, +84 and +179 it restored every recorded local position, rotation and scale from the first catch. It called reset, stepped and placed the sleeping figure, then repeated that reset and placement. Each original result reproduced the faulty second-night pose. Each candidate result matched **all 11 transforms** on the fresh page after both resets. The two versions also agreed before loading the prior pose.

STATED by Night: its own synthetic reset, eye-clearance and build tests passed. The lead's comparison used the real prior transforms, but ran the model without a browser. UNKNOWN until the candidate is compiled and played: the corrected screen, including the area outside the head. Do not substitute the fresh game picture for that test.

## Attached comparisons

- [803 · The catch and the report](../../deliver/Horror%20VR%20Game%20-%20803%20-%20Statue%20catch%20and%20night%20report%20before%20pressing%20Enter%20again%20-%201280x1600.jpg). The blank stand-in face fills most of the first picture. The second shows the 12:28 AM report before another press. The small game text is difficult to read on a phone.
- [804 · Under the skylight](../../deliver/Horror%20VR%20Game%20-%20804%20-%20The%20Statue%20under%20the%20skylight%20after%20a%20catch%20and%20in%20a%20fresh%20game%20-%201280x2076.jpg). The whole second-night view comes first. The left crop follows the previous catch, the right is a fresh game. Both use the same 80 × 72 rectangle enlarged eight times, first unlit, then with the flashlight. Compare the top of the head against the skylight edge. These are two starts of the same release, not before and after a fix.
- [805 · The hold and approach](../../deliver/Horror%20VR%20Game%20-%20805%20-%20Statue%20held%20in%20the%20flashlight%20and%20closing%20in%20after%20it%20goes%20out%20-%201280x1600.jpg). The guard stays put. The empty plinth is on the left of the lit figure at 295 seconds. A quarter second before the catch the head stands out under the skylight but the suit blends into the dark wall.

All three [sheets](../../tools/lib/statue-restart-pictures.mjs) use original game pixels without brightening. Independent checks matched the image sources, coordinates and timing. All four full-width strips of each JPEG were inspected, rejoined and compared with the decoded original. The 390-pixel views were also inspected. The delivered copies have the same decoded RGB as the archives. No footage was watched or final art approved.

## Reproduction record

MEASURED: Chromium 159.0.8154.6 on SwiftShader. The [two visits](../../tools/lib/statue-restart-live.mjs) each made 119 checked requests against a 130-file production package. Both reached 483 displays including two opening displays, with the same 481 subsequent times and sizes. Each seed 6 route took 17,851 body inputs and 1,191 rule updates. The restart visit saved 13 full-size views including the three from seed 5. The fresh visit saved ten. Smaller intermediate frames do not establish full-rate playback.

| Record | Commit or SHA-256 |
| --- | --- |
| Playable game | `5568c0b692f4104e4556a1ac4d800694263bf40c` |
| Production script | `2da479fe337c018255ce39c1a80906f44e1fe4d6009d3a615df1b609612fb8e9` |
| Production manifest | `90eaa70260b25accf38452624a3f414a97b2d04f71d76d86f364d49d2841cabd` |
| Display steps and sizes | `a0ef7d0600dee58aa57bd131f8965aaf3dcc8ad3d15fdf0e48405f43feab6131` |
| Restart visit | `33b9cb35ca0f80fcef27f69fea045b95c38a010d36d55b5221cd8b52b983aa63` |
| Fresh visit | `d1c7eced56b91cc739d842bc4002f3ee2962ff5f1e816b885818fdee72714acc` |
| Common motion and rule trace | `4ed60cf0f7d2632ce415dfb1474eec1c16c91fe9ccb3ae561fa44e9f0eb53ab2` |
| Common light samples | `73f97d1687d9ffec57bed1eaec53e9045bc5a069cf0a532f42c7eb6b2297d417` |
| Comparison record | `a1ec5764392e6977f94a08abc362b7883d57000a7369f7c81a23a5d7cbcd0508` |
| Picture record | `22b6451eb4fec7264e96bba9363c8ab8a68044e8c767091ca466aced49b1b478` |
| Night 201 bundle | `d9ac4dd53019642b8f6bc6af6b58a58f66643b13157a6fdd279caa234257c749` |
| Isolated candidate only | `5937b417e4769abcd874ab5172afaf8dadc2c922` |
| Lead CPU comparison | `ccfa62572444f7f7888147b7cbd510fe7f17250b23b12405e62525ccafd6f925` |

## Next check

Build Night 201 separately and verify the release files before running the [same two visits](../../FLOWS.md#the-statue-after-a-restart) in new folders. Require the fresh start and ordinary first catch to stay unchanged. Require the restart to pass all five strict conditions, not just the head crop. Keep the earlier reach, the Lamplighter jaw and crouching clearance, standing controls, rule balance, Film determinism, smoke and gate checks before a merge. No change to the viewpoint, darkness 3, beam, grace period or timing.

Keep [the Lamplighter's neck](lead-966-jaw.md#after-an-interruption) separate. No fourth [approach trial](lead-969-onset.md#next-check). No deployment, quality round or final render follows from this result.
