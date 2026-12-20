# The Listener no longer carries the last catch into a new night

Dec 19, 2026 · Lead 974 · Rough Phase 5 · [R474](../REQUESTS.md#L941) · [Repeat the check](../../FLOWS.md#the-listener-after-a-restart)

## Decision

MEASURED: accepted the [Listener neck reset](https://github.com/BrandonChurch93/Horror-VR-Game/commit/3b4ddd09974a56fe6f590745e1f89177a4043994). After a loss, the last shake of the head used to tilt both ears through the next patrol and chase. The second night now matches a fresh start on the same seed in all nine flashlight-off pictures. At the last step before the lunge, the difference fell from 15,675 pixels to zero. The player still has the same time to run.

The [reset](../../src/creatures/standins.js#L414) clears only the Listener's neck rotation around Z. Its ordinary walk sets the other two angles. Changing the ears themselves would mask the wrong problem. The camera, head path during the catch, jaw, ear motion, lighting, rules, controls and other two resets are unchanged.

The merge has [records 296](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b2752fd8556c13ae30f2332f02f0686bff089c45) as first parent and [Night 203](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5400bff508825e806e128087062881f463700d89) as second parent. Night 203 is a direct child of records 296. The merge tree `07340cd7206740cbf1334209f83360150491316d` is identical to the isolated trial. Only one line of the creature file changed against the first parent. The project checks passed before and during the merge. No deployment or quality round.

## Reading the pictures

- [813 · On patrol in Storage](../../deliver/Horror%20VR%20Game%20-%20813%20-%20Listener%20on%20patrol%20in%20Storage%20before%20and%20after%20the%20second%20night%20reset%20-%201280x1964.jpg). The flashlight picks out the crate and jar. Look at the right edge for the Listener, low beside the shelves. The full view is the corrected second night at step 3,270. The two rows of matching crops show the earlier patrol at 3,061 with the beam off, then 3,270 with it on. Compare the lower edge of the nearer ear where it meets the pale head.
- [814 · The last steps and the catch](../../deliver/Horror%20VR%20Game%20-%20814%20-%20Listener%20at%20the%20catch%20and%20the%20last%20two%20chase%20views%20before%20and%20after%20the%20reset%20-%201280x2084.jpg). The full view is the first step of the catch, 3,331, not the later impact. The top of each pink ear is still visible. Both pairs underneath come from before that view, with the flashlight off: 3,316 enlarged four times, then 3,330 enlarged twice. Compare the two ear tips against the shoulders. The change is small at phone size.

Both columns show a second night after a real loss. Left is before the fix, right is after it. The fresh games are controls, not columns. The rectangular ears, blank oval face and block limbs are temporary. These are browser checks, not finished creatures or trailer frames.

MEASURED: the [picture recipe](../../tools/lib/listener-reset-pictures.mjs) rebuilt both JPGs exactly. An independent check decoded all 66 saved browser pictures, reconstructed the ten panels from their original coordinates and compared their pixel hashes. The labels sit outside the picture area. I inspected both full JPGs, four full-width sections per page and both 390-pixel-wide copies. Sharing changed the compressed bytes but the decoded RGB matched each original.

## The two nights

MEASURED: the [ordinary wake order](../../tools/lib/listener-restart-route.mjs) starts with the Listener on seeds 3 and 4. The other two creatures trade places in that order. On each build, a scripted player walked from the Security office to Storage on 3, lost, waited through black and the title, then pressed Enter again. The game started 4. A fresh page on 4 waited at the title for the same display updates before starting. Both key presses on the two-night page had a release. Neither was an auto-repeat.

The 59.9 m route took 3,331 body inputs and 223 rules updates. The guard sprinted on inputs 3,282 through 3,317. The Listener heard the guard at map node 822 at 55 s, then 824 at 55.25 s. The loss came at 55.5 s, the picture went black 84 body steps later and the title returned at +180. The two-night page said “Night 2: The Listener caught you at 12:27 AM, with 0 of 3 faults fixed.” The fresh page correctly called that same loss Night 1. The test checked cue requests, not audible sound.

Each of four browser visits received 119 successful local responses with no page errors. The 360 scheduled display updates matched in time and resolution, including 19 at full width. On each build the restart page saved 19 lossless pictures, the clean page 14. The five extra pictures show the first night. These are sampled views of normal game logic at the flat Quest graphics setting, not a real headset recording or a frame-rate test.

## What changed

MEASURED: the original game passed 2 of 9 restart conditions. The last pose of the first catch left the neck rolled −3.538644°. The game still held that angle at the title and at the second press. It persisted through 7 dormant, 30 patrol and 30 hunt samples. The local hinges of both ears and the jaw agreed with a clean start. The parent neck alone differed. The next catch wrote its own angle, so checking only the lunge would have missed the defect.

After the reset all 9 conditions passed. The original and corrected games matched across 87 sampled catch poses. All 14 saved pictures of a clean start and all five of the first walk and loss were unchanged. Of the 19 saved two-night pictures, only eight changed: all on the second night, all before the loss.

The following are **full 1280 × 720 browser images with the flashlight off**. Each count is the number of pixels with at least one RGB channel different from a clean start on the same seed. Ear offsets are distances between projected centres in the original release, in pixels. Both corrected offsets were zero wherever drawn. Before waking and at the first wake sample the camera drew no head. Those two empty views are controls, not sightings.

| Body step | Ear 0 offset | Ear 1 offset | Different pixels before | After |
| ---: | ---: | ---: | ---: | ---: |
| 3000 | Not drawn | Not drawn | 0 | 0 |
| 3001 | Not drawn | Not drawn | 0 | 0 |
| 3061 | 6.202893 | 2.378997 | 13678 | 0 |
| 3282 | 5.229996 | 2.099057 | 13103 | 0 |
| 3300 | 2.632173 | 1.206293 | 3589 | 0 |
| 3301 | 2.827165 | 1.365419 | 4120 | 0 |
| 3316 | 3.908846 | 3.006804 | 4247 | 0 |
| 3323 | 4.641301 | 4.790935 | 7465 | 0 |
| 3330 | 6.706146 | 6.144865 | 15675 | 0 |

At 3,330 the skull centre moved only 1.207418 pixels, but one ear was 20.604582 mm out of place. The original image differed at 1,521 points along that ear's changing mask and 1,418 along the other. The full-frame count also includes 179 changed pixels outside both projected bodies. It is not a count of ear pixels. The corrected image matched both clean controls byte for byte after decoding.

The [reader](../../tools/lib/listener-restart-read.mjs) separately verified the flashlight texture, dust positions and motion against the page seed. At step 3,270, even after correction, 123,631 pixels differed from the clean page with the beam on, 123,571 outside the two projected bodies. Comparing the two actual second nights instead holds those effects fixed. That comparison changed 12,376 pixels at 3,270 and none at 3,331, when the lunge takes over.

## Other checks

MEASURED: a model replay after steps +83, +84 and +179 reproduced the fault after both one and two resets. All six corrected sequences matched a fresh rig. The [motion controls](../../tools/lib/listener-reset-control.mjs) kept all 84 visible steps on each of nine catch paths and all 14 Lamplighter jaw interruptions. In a separate set of 24 interruptions, 6 of 8 Listener runs carried a turn before and none after. The Statue and Lamplighter carried none in either build. Each creature still has one distinct lunge in those three paths, not three finished catch variants.

The four-height and standing-only clearance sweeps matched the earlier build byte for byte, with 28 checked parts each. Nearest Listener surface in both sweeps: 0.108 m from the eye. Clearance from the eye is not proof that the ears are visible. The [Lamplighter's disappearing head before a crouching catch](lead-973-controls.md#standing-and-crouching) remains a separate failure. No fourth approach or jaw trial.

MEASURED: across 4,500 simulated nights, win rates were 4.7% for careless play, 54.7% for average and 71.2% for careful. All three matched the earlier rates. The independent game client reached the Security office at 12:05 AM, 1280 × 720, with 119 successful local replies. The live desktop smoke test moved the guard 3.97 m. Autopilot and Film capture loaded without page errors, the four stand-in configurations produced different pictures and all ten fault stress runs ended without throwing.

MEASURED: the Sculpture court at 960 × 540 matched the previous Film test at frames 0, 45, 123, 240 and 359. Each frame also matched in forward, reverse and mixed fresh-page order. The browser comparisons used Chromium 159.0.8154.6 with SwiftShader. These are repeatability checks, not a new preview, a hardware test or a full render. UNKNOWN: physical Quest performance and comfort.

## Reproduction record

MEASURED: [repeat the comparison](../../FLOWS.md#the-listener-after-a-restart) using the two original packages. Their compiled entry and index differ. The other 128 served files agree. The visit identifiers are SHA-256 values of these compressed archives. Use the recorded controls, poses, camera and decoded pixels to judge independent recordings, not new archive hashes.

| Record | Identifier |
| --- | --- |
| Night 202 | `0cf0e573647b6b3b2fb67d141708b6f7a016b5af` |
| Night 202 served manifest | `ce282e7051338a0036165b38f8371af15a2b173c443376d676ac9d29c35b727a` |
| Night 203 | `5400bff508825e806e128087062881f463700d89` |
| Night 203 served manifest | `e4f53e092845ad3c97a300c7955742d1742a51c118dbc573e7782e4eda857e5a` |
| Restart, before | `8fe4015caea98b412a403ca5ffac35c5ac5c240a6245a15d01cc16866154f785` |
| Restart, corrected | `5ea60d14b65042b5a37bf6efe8987fb7f65c30df74959595d7f38cce2d6bff96` |
| Fresh 4, before | `a6f8a7a71c314cc1e935a51ea6c4cf3b9539e84cbe48f7a9ace78b124ce281b1` |
| Fresh 4, corrected | `b7ec10c955df7dc08a128c24a90e312396278e64c6bf88fe59eb3cb3c9208c29` |
| Original replay | `eb9e580854715fab3e153636c612fa77997511faa39c048b4e21010bbb45e80b` |
| Corrected replay | `fce1d2d5cb38226996868873739e2c9c0edc1b61a8e21bd548aa03356447d876` |
| First walk and loss, corrected | `51f52af6198c3fb5c6932b12c8873a0002ebf111c45729720effd0e3343204b8` |
| Clean seed 4 observations, corrected | `e8e0b9e68b7ce8fb7d30a1f791697e25704385b67f7add2470aa406e9c0236fa` |
| Display schedule | `0406cdaa60ec87dff3e8e5df611ebc38d8fdb8ad67d71bbe23131071bfdec305` |
| Seed 3 inputs | `bf184b7dafa7041ba50f59587d8aef85bc412eb2de1e41165d3498b4318c9d53` |
| Seed 4 inputs | `b0a7620b847844224dd2c50fbccc956a7d6b9ed958992145f6f7b141ba81f8ee` |
| Four-visit comparison | `c65c3389d2f20b14020c77a75f491f24199c38378a6f17fbf5378801764f3c83` |
| Picture record | `e1ec72245921b76e8e91d550af3bfcfa84a8ef6ed3de85c3638eefb4e46d2b00` |

The first replay reader rejected signed zero in positions after JSON storage. It now compares those positions in the same serialized form. The original visits were reused. The original strict check then failed for the intended reason, `Listener restart differs from clean night`. The corrected build passed without a change to the threshold.

## Next check

MEASURED: in the corrected seed 4 camera, the projected surfaces of the two ears were nearest at 5,432 and 3,387 pixel centres on the first catch step. At +27 both were zero. The head had 516,162 first hits and the jaw 73,632. Both ears still had zero at +83, the last step before black. These are model projections using the recorded camera. They are not counts of visible RGB differences. [The earlier occlusion test](lead-940-creatures.md#what-the-guard-can-see) found the head in front of the ears.

[R447](../REQUESTS.md#L942) remains open. Check the unmodified Night 203 package against [L7-A](../../references/approved/creatures/L7-A.png) through L7-D and [C7](../../references/approved/catches/C7.png) through C9. Replay the ordinary sprint from the office to Storage. Determine when each ear first disappears and whether it is hidden by the head, clipped, outside the frame or not submitted. Check the flat desktop and Quest settings and both emulated eyes separately. Compare actual frames with the projections. A visible tip alone does not establish a legible silhouette.

Keep the face close, the ears moving, the jaw opening and the eyes clear of the model. Preserve the camera, timing, light level, sound requests, black cut, report, next start and the other two creatures. Do not solve this by changing the lens, weakening the sprint or moving the player. The three distinct catches per creature and finished models are still owed. This is not a fourth Lamplighter approach or jaw trial.
