# The Statue through the upright sarcophagus

Dec 24, 6:28:39 PM MT · R677 · job 524 · lead 1142 · status 434

MEASURED in emulated VR: With the flashlight off, the first glimpse failed in both eyes even without the lining. Light on the pedestal raised contrast from 9/12 to 12/12 passing eye views without changing the Statue’s interior pixels. It also darkened one unrelated right-eye pixel, so it stays out of the game. The [game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7c6116b3181d178fda2435cb50d3d78728e5c088) is unchanged. The comparisons mark temporary draws separately from play.

## What the lid hides

MEASURED in emulated VR, Night 1, seed 12. After the last repair the guard hides with the flashlight off. The Statue enters at the right, crosses close to the opening, then moves off. At the first sampled approach (38085), both eyes fail the usual contrast check. The suit already occupies the clear part of the opening. Even taking the lining out leaves only 1 / 8 qualifying squares in the two eyes. That first failure cannot be explained by the lid alone.

At 38116, 38131 and 38146 the opaque lining covers every sampled point of the visible head mesh. The suit passes the grid in five of those six eye views. In other words a passing body silhouette does not mean a player can see a face. At 38131 even the no-lining test has no strong head pixels. At 38836 the head is fully within the clear band and the Statue has returned to patrol.

| Step | Head samples under black lining, left / right | Strong head pixels in play | Extra strong body pixels with slots | Strong head pixels with no lining |
| ---: | ---: | ---: | ---: | ---: |
| 38085 | 70 / 294 | 0 / 0 | 0 / 0 | 234 / 618 |
| 38116 | 1,836 / 1,760 | 0 / 0 | 1,916 / 655 | 113 / 133 |
| 38131 | 12 / 37 | 0 / 0 | 1,135 / 18 | 0 / 0 |
| 38146 | 1,142 / 1,210 | 0 / 0 | 1,480 / 3,299 | 52 / 43 |
| 38191 | 937 / 944 | 100 / 111 | 0 / 0 | 1,442 / 1,505 |
| 38836 | 0 / 0 | 664 / 676 | 0 / 0 | 898 / 889 |

MEASURED: the [two narrow slots](../../tools/lib/brow-live.mjs) above the opening added 8,503 strong body pixels across the twelve eye samples without losing any. No eye gained a strong head pixel or improved its contrast grid. Reject the slots. They were a diagnostic change to the inside lining only. The room still has no matching carved exterior. Do not remove the lining in play.

The [ray test](../../tools/lib/brow-rays.mjs) projects the deformed mesh, keeps the nearest front surface at each pixel centre and tests the actual triangles and vertex opacity of the lining. It also checks the original smooth head envelope, which can include pixels outside the nearest head surface. This explains why [R676](lead-1141-casket.md#what-is-still-hard-to-see) counted 669 / 682 strong pixels inside that envelope on patrol, while this table counts 664 / 676 on the head mesh. The underlying images match. No opaque room face blocked those samples in the [6,536-triangle room test](../../tools/lib/sarcophagus-occlusion.mjs). Display glass is not an opaque face.

The first geometry check rejected triangle 0. Two original margin columns are flat at this room boundary. The reader now proves that exactly 20 triangles collapse there, rejects inverted faces and checks the panel area and sampled coverage. The original mesh is unchanged.

## Light on the pedestal

MEASURED: the [fixed light over a display case](../../tools/lib/brow-light.mjs) made the approach clear on the grid. Even at 9 cd, the first view changed from 0 / 1 qualifying squares to 101 / 97, with a mean difference of 23.5 / 23.6. All three settings passed in every sampled eye at all 16 grid offsets. But at 9, 35 and 70 cd the beam directly brightened 15,869, 52,847 and 83,287 interior samples of a moving Statue. Reject that light. Stopping the Statue in the new beam would change play. Leaving it moving under the light would break [rule 13](../09-QA-GAUNTLET.md).

The [pedestal test](../../tools/lib/brow-plinth.mjs) puts a fixed wash on the curved side of the stone drum beneath the colossal head. It approximates a shielded strip under the lip. This is a surface-lighting experiment, not a new lamp in the game. Low, middle and high are shader scales 0.025, 0.065 and 0.135, not candela. It uses the original lid, depth, fog, exposure, pose and camera. There is no actor-dependent mask.

MEASURED: even the low setting gave 25 / 37 qualifying squares at 38085 and 295 / 297 at 38116. It improved the outline by putting a brighter surface behind the suit. It did not uncover the head in the closest views.

Reject this redraw: all three settings changed another surface. The same right-eye pixel (198, 304, zero based) darkened from RGB (21, 23, 33) to (14, 17, 29) in all six empty comparisons. With the Statue present the change repeated in five; at 38146 the figure covered the pixel. At all six poses, rays through the centre and four corners hit plaster 8.4574–8.4722 m from the pedestal axis in plan, well outside its 1.3 m radius. The cause is UNKNOWN. The repeated mark is a rejection, not an extra allowance. The normal check still requires zero such pixels.

Each cell below is the number of qualifying squares at their mean difference, left / right. Last column: strong pixels on the original head. The standard [4 × 4 grid](../../tools/lib/xr-booth-meter.mjs) counts squares whose mean luminance changes by more than 12 when the figure is removed. The eye passes at 12 squares or more and a reported mean difference of at least 16. Offsets are a sensitivity check, not a way to choose a favourable result. The separate strong-pixel check uses an absolute difference greater than 9 in the sum of RGB channels.

| Step | State | Game | Low | Middle | High | Original head |
| ---: | --- | --- | --- | --- | --- | ---: |
| 38085 | goto | 0 at 0 / 1 at 12.2 | 25 at 17.2 / 37 at 18.2 | 40 at 26.1 / 60 at 27.2 | 65 at 35.6 / 91 at 37.9 | 0 / 0 |
| 38116 | search | 27 at 14.4 / 32 at 16.2 | 295 at 17.1 / 297 at 17.3 | 370 at 28.6 / 375 at 28.5 | 421 at 42.9 / 426 at 42.7 | 0 / 0 |
| 38131 | search | 374 at 18.1 / 414 at 18.6 | 374 at 18.1 / 414 at 18.6 | 374 at 18.1 / 414 at 18.6 | 374 at 18.1 / 414 at 18.6 | 0 / 0 |
| 38146 | search | 459 at 20.1 / 380 at 21 | 459 at 20.1 / 380 at 21 | 459 at 20.1 / 380 at 21 | 459 at 20.1 / 380 at 21 | 0 / 0 |
| 38191 | search | 771 at 32.3 / 847 at 33.9 | 771 at 32.3 / 847 at 33.9 | 771 at 32.3 / 847 at 33.9 | 771 at 32.3 / 847 at 33.9 | 100 / 111 |
| 38836 | patrol | 25 at 27.6 / 24 at 27.7 | 83 at 21.1 / 90 at 20.8 | 125 at 27.4 / 134 at 27.7 | 144 at 39.2 / 157 at 39.4 | 664 / 676 |

MEASURED: baseline 9 of 12, with 8 of 12 passing all grid offsets. Pedestal low / middle / high: 12 / 12 / 12 of 12 on the original grid; 12 / 12 / 12 of 12 across all offsets. Of 345,573 sampled interior pixels, 0 / 0 / 0 changed in RGB. In 15,816 / 16,635 / 17,067 cases the background got brighter behind a pixel whose figure colour was unchanged. The [paired light meter](../../tools/lib/brow-meter.mjs) found no strong increase on the figure interior, no new clipping and no strong signal through opaque lining. Its separate rejection record requires the failed footprint check and the exact outlying RGB changes in both controls. These are software measurements on six poses, not a claim of perception or real headset performance.

## The playable route

MEASURED: the [input check](../../tools/lib/brow-check.mjs) uses the same 1,560 packets on each of three fresh escape replays. All 76 original layers at 25 shared exposures matched the corrected R676 escape. Two extra positions, 38131 and 38191, brought each visit to 27 stereo samples. The lighting replays each retained all 110 layers of the first visit and added 36 matched light and empty views. At each stopped comparison the restored RGB matches the original. No manual movement of the camera, guard or enemy between variants.

The left grip still requested no entry at 199 mm, then one entry at 201 mm. The winning guard repaired the breaker, recorder and case, hid four times and reached dawn at 719.75 s. A new trigger started Night 2, seed 13. The saved R676 sprint was reopened and checked against simulation on this same game, not recaptured. The Statue caught it at 606.75 s, 5:03 AM, with three repairs and three hides. The fresh trigger also started Night 2. [Play the route](../../FLOWS.md#looking-through-the-upright-sarcophagus-in-vr).

## Replay records

MEASURED: game 7c6116b3181d178fda2435cb50d3d78728e5c088, tree caf5312b6174dadf82afb086424a3076275508dd. Package c28dba8c94f86073a1a7b701c56f6ca1c5fc77c7279c81072c7c1ea9ebd09c01. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), two 640 × 640 eyes. These are software controls on the same renderer, not a GPU or hardware test. The [prior managed request](lead-1138-spill.md#software-capture) was refused. No repeat submission, Runpod or personal rendering.

- Input digest: d396b16685a84e578b277d2e96104432a670ebadcab229d97668e05aa47f1fcb. Programs in run order: 1967d65737c2626900c809c2aac57aa910f0b8b0addd84ef9707ae85ac53a170, 5311a120ff71e9f3bfc98801559102bbdf686fd969d025113b08e85a909177cd, 5cbf925744dbdd9af72dfea7aa03584c7c0686f9c527fc7239afc267b62892e1. Opaque room file: 167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6.
- The lid run is out/work/brow524, record.json 6083e629bc5f71d02e650ad8759fea4f88004e006b8ca42e62b0290a6f2fde5f. Geometry and original pixels: pixels524.json a62797ea858713e7729b46936d82a67b963ed3ca74483aefd37098fbd8adfac4.
- The display run is out/work/brow524-light, record.json e53889f82e3337c7989c6dd6029c4939f65129fa249d8d0b368fca3a625cd5e0. Display measurements: display524.json 061107c280be2edea91a2d8fa5a8b2f81ffec26ade1fd88ff3dfef896d4ca7cc.
- The drum run is out/work/brow524-plinth, record.json 613bf8fce183b7e5ddd355aebe7d9a6eb61c59c53e38eb89d1df5b498c18ec8d. Drum measurements: stone524.json f48793eb810bd446cd900b1e65e49906c4299bb02da0a74baeec5266cfa00d88.

The [first reader](../../tools/lib/brow-run.mjs) can use the original R676 and R675 files where both manifests name the same bytes. The [lighting reader](../../tools/lib/brow-lamp-run.mjs) checks each reused layer against this first visit. Preserve the previous [package and recordings](lead-1141-casket.md#how-to-repeat-the-check). Raw visits are local test inputs, not included in Git. Follow the [read-only checks](../../FLOWS.md#repeat-the-sight-test) with those files. For a new recording, use separate empty output directories in a clean workspace with that package, one renderer at a time. Run the lid capture first, check it and write its measurement before either lighting capture. Never overwrite the failure.

## Pictures

MEASURED: [the status sheets](../../tools/lib/brow-stills.mjs) show both complete eyes, left then right, with the labels above the image. They are not brightened. The measurements come from lossless RGB, not the JPGs. All twelve rows checked against the saved originals and deltas. Record 91a8f9b6018c9e3ea869f7859f026a45196d071cca3c74118c17e6204785176f.

- [1388 · first approach](../../deliver/Horror%20VR%20Game%20-%201388%20-%20First%20glimpse%20of%20the%20Statue%20at%20the%20right%20edge%20and%20two%20lighting%20tests%20in%20emulated%20VR%20-%201280x2100.jpg). Game, 9 cd case test, then high pedestal test at 38085.
- [1389 · first search](../../deliver/Horror%20VR%20Game%20-%201389%20-%20Statue%20crossing%20the%20case%20with%20two%20pedestal%20light%20levels%20in%20emulated%20VR%20-%201280x2100.jpg). Game, low and high pedestal tests at 38116.
- [1390 · looking through the lid](../../deliver/Horror%20VR%20Game%20-%201390%20-%20Sarcophagus%20opening%20with%20two%20extra%20slots%20and%20with%20the%20lining%20removed%20in%20emulated%20VR%20-%201280x2100.jpg). Game, two slots, then no lining at 38146.
- [1391 · moving past the opening](../../deliver/Horror%20VR%20Game%20-%201391%20-%20Statue%20stand-in%20searching%20outside%20the%20sarcophagus%20and%20returning%20to%20patrol%20in%20emulated%20VR%20-%201280x2100.jpg). Three unmodified views at 38131, 38191 and 38836.

## Next playable step

R678: keep the original sarcophagus and move to the Antiquities case. At the end of the key turn the instruction covered 436 left-eye and 461 right-eye door pixels on both routes (R674, 35535 and 36135). Reproduce both, including the earlier 36091 pose. Test a case-only instruction position that clears the door, key, glove and tablet while keeping the text inside both eyes. Keep the door swing, release and fresh grip, quarter turn, timer, green signal and both endings. Compare matched views with each part removed before accepting a change. Leave the separate visibility failure open for the room pass, with no fourth lighting or lid experiment. See the [earlier case measurements](lead-1139-hasp.md) and [the cabinet check](../../tools/lib/portico-eyes.mjs).
