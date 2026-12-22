# Watching the Statue through wood and cloth

Dec 22, 2026 · 4:48:10 PM MT · Lead 1076 · Job 458 · [R600](../REQUESTS.md#L1200) · Rough game, not a quality round

MEASURED in the compiled game: at 180 s the Statue stand-in was 2.669 m from the crate hiding spot. Neither eye had a qualifying block of contrast. Leaning down and forward moved the obstruction from one board to another. At 182 s the same lean gave a much stronger head signal. Neither scaffold patrol passed the two-eye contrast test at any sampled instant. No game file, light, opacity, patrol or player position was changed to get these results.

## What the player sees

Each picture shows three samples, earliest first within a visit. Left eye on the left, right eye on the right. The labels sit outside the 640 × 640 eyes. No brightening, enlargements, missing actors or geometry trials in these JPGs.

- [1154 · Crate grip](../../deliver/Horror%20VR%20Game%20-%201154%20-%20Taking%20the%20Sculpture%20court%20crate%20grip%20and%20pulling%20it%20open%20in%20emulated%20VR%20-%201280x2100.jpg). The walk ends near the crate. The left glove grips the edge and pulls until the game accepts the entry request. This is before the player is hidden.
- [1155 · Crate patrol](../../deliver/Horror%20VR%20Game%20-%201155%20-%20Statue%20stand-in%20through%20the%20crate%20at%20rest%20and%20leaning%20forward%20in%20emulated%20VR%20-%201280x2100.jpg). First two rows: the same pass at 180 s, standing and leaning. Last row: still leaning, two seconds later.
- [1156 · Scaffold entry](../../deliver/Horror%20VR%20Game%20-%201156%20-%20Sliding%20the%20scaffold%20sheet%20with%20the%20left%20glove%20and%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). The approach, the left hand sliding the sheet and the first saved view through the tear after the entry.
- [1157 · Scaffold patrols](../../deliver/Horror%20VR%20Game%20-%201157%20-%20Statue%20stand-in%20from%20the%20scaffold%20on%20two%20nights%20in%20emulated%20VR%20-%201280x2100.jpg). The first two rows are from seed 24 at 57 and 63.5 s. The last is a different night, seed 21 at 125 s. This is not one continuous passage.

MEASURED: the picture reader reconstructed the twelve rows from separate lossless player frames and checked the JPEGs and attached copies by decoded RGB. Record be4381f1a0c09b785fc220b8f01b76ac088b541854067edfa498d28e6d14b564. The attached silent [Preview 06](lead-991-night.md#preview-06) is the earlier desktop night with three repairs, not a recording of this test. It includes flashing light at 13–14.5 s.

## The walks and the two grips

All four visits began at the title in the same local package. After starting in the Security office, the player switched off the right-hand flashlight at body step 2 and never raised the tablet. The controller commands use the sticks and tracked hands. No teleport, scripted actor placement, set-position call or steering from the running simulation.

| Hiding place | First left grip | Short by 1 mm | One use at 201 mm | Entering | Hidden |
| --- | ---: | ---: | ---: | ---: | ---: |
| H14 · crate | 285 | 295 | 296 | 301 | 376 |
| H13 · scaffold | 860 | 870 | 871 | 886 | 961 |

These are body steps, not picture numbers. The grip is measured along the pull direction. The game caps the display at 200 mm. The scaffold visits have the same first 60 packets through body step 1136, including the controller, rig, head, interaction and game state checked by the reader. From 16 s to the end of each visit the guard stayed hidden and the Statue had no recorded knowledge of this spot. The cameras were not moved to make the pictures.

For the second crate visit the headset and both hands went 190 mm down and 185 mm forward over one second, starting after the 174 s sample. All 747 rules callbacks matched the standing visit except for the exact height of the unlit flashlight at 49 callbacks. The player's path, the Statue, the events and the hiding position were the same. Neither pose had the darkening applied when a head leaves the hiding space.

| Visit | Seed | Packets | Body steps | Rule updates | Stereo samples | Patrol samples | Both eyes meet contrast at (s) | Both have head signal at (s) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| crate | 29 | 219 | 11205 | 747 | 18 | 12 | 179, 181, 182, 183 | 181, 182, 183 |
| lean | 29 | 224 | 11205 | 747 | 12 | 12 | 179, 181, 182, 183, 184 | 181, 182, 183, 184 |
| cross | 24 | 109 | 3975 | 265 | 17 | 11 | none | none |
| stay | 21 | 177 | 8115 | 541 | 13 | 13 | none | 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135 |

## What the measurements mean

At each saved instant the reader draws the game, omits the Statue stand-in without advancing time, then restores it. The restored RGB must match the first drawing exactly. The [contrast reader](../../tools/lib/xr-booth-meter.mjs) compares the first two drawings in each eye. It counts 4 × 4 pixel blocks whose mean luminance changes by more than 12. An eye needs at least 12 such blocks with mean change at least 16. Both eyes must pass at the same instant. These are the existing tests, not new thresholds selected for these views.

The head column is a different measurement. It counts pixels inside the projected head where the absolute difference between the two RGB channel sums exceeds 9. It does not certify which surface changed, and one such pixel does not mean a player can recognize a face. Zero qualifying blocks does not mean identical pictures. At 180 s the standing view had 8,854 and 8,807 changed pixels by the channel-sum test across the full eyes, but none in the projected head. All 16 alignments of the contrast grid failed in each eye at 179.75 and 180 s in both poses.

MEASURED at the nearest sampled point in each recording. Distances are horizontal from the hiding spot to the Statue's rules position, not from an eye to its rendered skin. Counts are left / right. Times are the game's rules clock.

| Visit | Seconds | Metres | Blocks | Mean change | Head pixels | Both pass |
| --- | ---: | ---: | --- | --- | --- | --- |
| crate | 180 | 2.669 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 180 | 2.669 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 63.5 | 3.678 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| stay | 125 | 4.950 | 13 / 0 | 23 / 0 | 234 / 75 | no |

## Why the view fails

The [sightline reader](../../tools/lib/passage-rays.mjs) takes each recorded eye and projected head mask separately. It tests the hiding aperture in its actual location, including its soft edge and the translated head. It then checks nearby fixed boards, cloth and steel below a conservative lower bound on this walking head. A hit there is in front of the head. A miss only means that those particular faces did not stop the ray. A prop elsewhere, another surface, dark shading or the soft edge can still prevent a useful picture. The bound does not apply to a lunge or a different rig.

MEASURED: the standing head projection at 180 s had 1,318 / 1,313 positions inside the clear or feathered parts of the opening. Board 10 blocked all of them. From the lower pose board 9 blocked 1,781 / 1,767. At 182 s the standing head signal was 78 / 86 pixels and the leaning signal was 646 / 638. That is an improvement on departure, not at the closest sample.

On the first scaffold night at 57 s, cloth intercepted 266 of 274 projected positions on the left and all 273 on the right. At 58 and 59 s it intercepted all of them. From the 60 s sample on, neither forward eye had a projected head to test, including at 63.5 s. The nearest point on the floor was not the best viewpoint. A tracked turn is a different test from cutting the cloth.

On seed 21, 0 of 13 samples met the contrast test in both eyes and 11 had a strong change inside both projected head regions. At 125 s, the first sample at 4.950 m, the two eyes had 13 / 0 qualifying blocks and 234 / 75 strong head pixels. The same minimum distance occurred at 10 sampled instants.

On that second night the left eye passed at every whole second sampled from 125 through 135 s. The right eye never passed. At 125 s cloth intercepted 191 of 499 projected head positions on the left. Cloth and steel intercepted 421 of 508 on the right. Eleven left-eye positions counted as both a local obstruction and a strong colour change. The colour test can pick up changes on another surface, so these are not eleven confirmed views of the head. Check the two eyes separately when turning toward the tear.

| Visit | Seconds | Head projection | Inside opening including soft edge | Local obstruction | No local hit inside |
| --- | ---: | --- | --- | --- | --- |
| crate | 179.75 | 1591 / 1583 | 1289 / 1282 | north10 1289 / north10 1282 | 0 / 0 |
| crate | 180 | 1498 / 1492 | 1318 / 1313 | north10 1318 / north10 1313 | 0 / 0 |
| crate | 182 | 825 / 825 | 825 / 825 | north10 411, north9 199 / north10 413, north9 195 | 215 / 217 |
| lean | 179.75 | 1902 / 1889 | 1902 / 1889 | north9 1902 / north9 1889 | 0 / 0 |
| lean | 180 | 1781 / 1767 | 1781 / 1767 | north9 1781 / north9 1767 | 0 / 0 |
| lean | 182 | 936 / 939 | 936 / 939 | — / — | 936 / 939 |
| cross | 57 | 274 / 273 | 274 / 273 | cloth 266 / cloth 273 | 8 / 0 |
| cross | 58 | 399 / 398 | 399 / 398 | cloth 399 / cloth 398 | 0 / 0 |
| cross | 63.5 | 0 / 0 | 0 / 0 | — / — | 0 / 0 |
| stay | 125 | 499 / 508 | 499 / 508 | cloth 191 / steel 8, cloth 413 | 308 / 87 |

## Two changes to a copy

MEASURED against the same recorded projections, not new pictures. [Omitting board 10](../../tools/lib/board10-skip.mjs) made 16 triangles degenerate by changing 32 bytes of the copy. That helped the standing paths only. [The thin slat](../../tools/lib/board9-slat.mjs) additionally raised and narrowed board 9 and its outside rail, moving 52 corners and changing 156 more bytes. The 48 mm board lies between 1.742 and 1.790 m. The 34 mm rail is between 1.749 and 1.783 m. Both recipes reject other input files. The original room stayed byte-identical.

The table counts projected positions that did not meet those local faces. Each cell separates the clear opening from the feathered edge. No credit is given for a line through the opaque part. The first and second trials are alternatives, not installed changes.

| Pose | Time | Installed L / R | Omit board 10 L / R | Thin slat L / R |
| --- | ---: | --- | --- | --- |
| Standing | 179.75 s | 0+0 / 0+0 | 191+1098 / 191+1091 | 191+1098 / 191+1091 |
| Standing | 180 s | 0+0 / 0+0 | 268+1050 / 264+1049 | 268+1050 / 264+1049 |
| Leaning | 179.75 s | 0+0 / 0+0 | 0+0 / 0+0 | 1902+0 / 1889+0 |
| Leaning | 180 s | 0+0 / 0+0 | 0+0 / 0+0 | 1781+0 / 1767+0 |

No sampled eye lost a count in either part of the opening with the slat relative to the installed crate. That is not proof of the same rays at every other moment. For example at 182 s standing, the single-board trial left 626 / 630 clear positions, the slat 249 / 250, and the installed room 215 / 217. A wider opening is not automatically the better hiding place.

UNKNOWN: the actual contrast and appearance with the slat. Its wood mapping is compressed and the baked lighting and shadows still describe the old boards. The wider opening, crossrail alignment, view from outside and other objects need checking. No rebake, collision change, lighting change, publishing, quality score or hardware claim.

## All patrol samples

Each row is a single simultaneous pair in the unchanged game. It is not a continuous visibility interval. Check the images with the [replay instructions](../../FLOWS.md#replay-the-court-patrols).

| Visit | Seconds | Metres | Blocks | Mean change | Head pixels | Both pass |
| --- | ---: | ---: | --- | --- | --- | --- |
| crate | 174 | 7.815 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| crate | 177 | 4.379 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| crate | 178 | 3.566 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| crate | 179 | 2.984 | 29 / 30 | 33.3 / 33.1 | 0 / 0 | yes |
| crate | 179.75 | 2.725 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| crate | 180 | 2.669 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| crate | 181 | 3.077 | 191 / 208 | 21.6 / 21.3 | 18 / 18 | yes |
| crate | 182 | 3.833 | 198 / 203 | 27.1 / 26.7 | 78 / 86 | yes |
| crate | 183 | 4.524 | 128 / 115 | 25.3 / 26.3 | 165 / 185 | yes |
| crate | 184 | 5.598 | 0 / 18 | 0 / 22.4 | 0 / 37 | no |
| crate | 186.25 | 7.816 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| crate | 186.5 | 8.065 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 174 | 7.815 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 177 | 4.379 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 178 | 3.566 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 179 | 2.984 | 47 / 57 | 17.7 / 19.5 | 0 / 0 | yes |
| lean | 179.75 | 2.725 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 180 | 2.669 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 181 | 3.077 | 209 / 215 | 18.9 / 18.8 | 128 / 128 | yes |
| lean | 182 | 3.833 | 136 / 149 | 20.4 / 19.7 | 646 / 638 | yes |
| lean | 183 | 4.524 | 53 / 107 | 21.6 / 27.5 | 617 / 629 | yes |
| lean | 184 | 5.598 | 56 / 34 | 22 / 22.7 | 458 / 376 | yes |
| lean | 186.25 | 7.816 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| lean | 186.5 | 8.065 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 57 | 6.620 | 3 / 0 | 22.5 / 0 | 3 / 0 | no |
| cross | 58 | 6.427 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 59 | 6.265 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 60 | 5.471 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 61 | 4.820 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 62 | 4.116 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 63 | 3.755 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 63.5 | 3.678 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 64 | 3.959 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 65 | 4.515 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| cross | 66 | 4.865 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| stay | 123 | 6.606 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| stay | 124 | 5.691 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| stay | 125 | 4.950 | 13 / 0 | 23 / 0 | 234 / 75 | no |
| stay | 126 | 4.950 | 34 / 1 | 23.9 / 12 | 231 / 121 | no |
| stay | 127 | 4.950 | 34 / 1 | 23.6 / 12.2 | 214 / 142 | no |
| stay | 128 | 4.950 | 33 / 2 | 23.5 / 18.3 | 188 / 167 | no |
| stay | 129 | 4.950 | 32 / 2 | 23.5 / 24.1 | 155 / 191 | no |
| stay | 130 | 4.950 | 32 / 3 | 23.5 / 21.9 | 136 / 204 | no |
| stay | 131 | 4.950 | 32 / 5 | 23.5 / 18.1 | 134 / 207 | no |
| stay | 132 | 4.950 | 32 / 3 | 23.6 / 17.4 | 150 / 186 | no |
| stay | 133 | 4.950 | 34 / 1 | 23.5 / 18.3 | 196 / 142 | no |
| stay | 134 | 4.950 | 34 / 0 | 24.1 / 0 | 236 / 93 | no |
| stay | 135 | 5.550 | 25 / 0 | 24.9 / 0 | 157 / 114 | no |

## Reproduction record

- MEASURED: game 5f2dfc410eb895698785cab0af681222b18d7a36, tree 785846fe7d07575a5c4e857e0f3fdd9358be4b86, records parent dcd4eb1fbd30e132e21767726e6f6f1246140c50. Local package manifest 040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20, script 3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212. Chromium 159.0.8154.6 with ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), IWER 2.9.2. This is software emulation, not Quest hardware timing.
- Four visits, 729 controller packets, 34,500 body steps, 2,300 rules callbacks, 492 local requests, 60 stereo samples and 48 patrol samples. No page errors, failed or blocked requests, stop or interruption. During whole seconds of idle waiting only canvas draws could be omitted. All rules and all sampled drawings were retained.
- [Recording](../../tools/lib/passage-live.mjs) and [replay](../../tools/lib/passage-check.mjs). The replay rejects a wrong trigger, an altered drawing flag, use a step early and a changed actor position. It also rejects a 1 mm unexplained flashlight-height change in the lean comparison. Replay digest 9f573ea8dd4fcbbb61e69e0ebddd2136f45cc2d873e9e71ff7d4056f8c1bcc94. Sightline digest bdc9ff3796181753efb0ba53c407e96addba10a4dfda6e49c4297227587b9470.
- Original room c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837. First copy 2720399c61b3ae97fe6c96ce6fdab2464ff9d14b3ee6ab8d52fc2988162167aa. Second copy 55bcfe6bc341b2dbabb6f3859715bc76a1fdc6a7d9e68d68c88029f9129bb56c. [Grid and first comparison](../../tools/lib/passage-window.mjs) 25fcf5686d744a2999c429d9fc0cdc2d7f223601ec1c9d92d683656c9f8fc24b. [Three-way comparison](../../tools/lib/passage-slat.mjs) 5f92e950702d3d185d8480f8653e370d99b2bd1c2fe18fe5ac55f1e2460ede0d. Neither temporary copy entered the package.
- [Picture recipe](../../tools/lib/passage-stills.mjs). Whole-picture and row checks use original unscaled frames. Separate general game client: the 1280 × 720 state and picture 1a056ef6ab451b6678459777e0bc744aaa456d264f9cacaf207f730850ae9251 ended in the Sculpture court at x 13.672, z 37.873 after moving from the office. This does not test timing, networking or the VR gestures.

| Visit | Controller SHA-256 | Compressed recording SHA-256 |
| --- | --- | --- |
| crate | 7fef0dd0c4f589c35247c0f63a7adf4af57f9840b19407fa3bd0f1132b4e1659 | ebe4cd7b36d4edc0934d8512528c020b42261145f354c5b58af7f251ca427b68 |
| lean | eedf8406fda9da5b298519d3dd666c83358345f902e58d1ed81b25efd2eebadc | cd5ee982c0218f7d71e2ffbfa6c73517fa888ee30064c7eab336735536fabbcd |
| cross | 666dff87b86b4b5f12629aae56450d1ebe447a62674f0abbb2d75ea449ef5f8c | 923d72c9ea9a4e90d741d4a0f73f1b31474bd5c50242db69874f10a92fc2179e |
| stay | 02e7fd2a21c7bf3c76209745f8a234188226eed46805fc99b5f2266ba848f75f | c16e45fc5a4172c16aecb285277390aa316d455212299ca566a05eb6c760c993 |

The old offline crate rehearsal turned the rig during entry. The live game turns once hidden. The new reference follows the game. Preserving the old option reproduces the earlier digest. Five unlit beam directions changed in that reference, not in the player. Comparing the hinge angle as a computed angle handles a difference below a trillionth of a degree. Controls, targets, events and thresholds are still exact. A rules callback on a packet boundary reads the completed packet, not the one about to start.

## Next playable step

[R601](../REQUESTS.md#L1201). Replay the same two seed 29 visits with the thin slat in an isolated, memory-only copy of the Sculpture court. Check the actual drawings in both eyes at 179.75 and 180 s, the approach and the departure, the grip, the view back from outside and the shadow on the floor. Keep the same controls, patrol, hiding rules, flashlight, tablet, camera, exposure and darkness level 3. Do not change the installed room or start a bake on the strength of a ray test. For H13 check a tracked turn toward the first patrol before proposing a change to the cloth.
