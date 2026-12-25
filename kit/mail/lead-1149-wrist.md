# The Statue’s hands at the first flash

Dec 24, 11:18:06 PM MT. R684, job 531, lead 1149. MEASURED in software Quest 3 emulation: Keeping the Statue’s running arm swing reduced the jump at contact, but the body hid a different hand from each eye at the first flash. Neither test went into the game. The replay now checks each hand in each eye, including the steps between recorded pictures.

## The first flash

[Sprint past the case](../../FLOWS.md#following-the-hands-through-the-first-flash) in Antiquities after the third repair. Keep the flashlight off and the headset level. At contact the game flashes the light. Two long, pale blocks appear below the coat. In the test, only the dark coat and legs are easy to pick out in the same place. The player's flashlight hand at the bottom right is not one of the Statue's hands.

MEASURED: the larger hand jump at contact went from 1.914461 m to 0.433532 m. The other went from 1.174500 m to 0.368744 m. The change did not simply postpone the jump. On the following tick the two ends moved 0.067152 and 0.054559 m. The biggest later steps were 0.159153 and 0.145412 m, both at tick 36. The arms reached the same final pose at tick 50.

MEASURED: [the installed rig](../../src/creatures/standins.js#L249) keeps the pose when folded under the tomb roof, but the upright catch starts with [both wrists hanging down](../../src/creatures/standins.js#L486). The [test](../../tools/lib/wrist-source.mjs) copied the two sleeve rotations on the body step that triggered the catch. It changed neither the facing of the attack nor the player's view. The body can still turn under the moving arms. Keeping the rotations is not the same as keeping the hands in place.

MEASURED: four versions, all with the same input. A is the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4ca9dac5f450dde3999952107202d1bb26536179). B keeps the running swing. S is the retained [shoulder turn](lead-1148-sidestep.md#the-last-running-step) alone. C adds the swing to that turn. Compare A with B and S with C. S and C change the approach. From contact onward, the two versions that keep the swing produce identical poses and matching recorded pictures.

Travel in metres per step, using the [actual joints](../../tools/lib/wrist-motion.mjs). The two numbers on a hand are the wrist and the middle of the far end of the hand block, not a controller reading. 0 and 1 identify the two hands on the rig. Flash means travel from the last stride to contact. Peak excludes contact and includes the next tick.

| Version | Flash wrist 0 | Flash end 0 | Flash wrist 1 | Flash end 1 | Flash head | Next end 0 | Next end 1 | Peak end 0 | Peak end 1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| A | 1.275102 | 1.914461 | 0.736044 | 1.174500 | 0.208479 | 0.030283 | 0.032196 | 0.117261 | 0.117528 |
| B | 0.273402 | 0.433532 | 0.229548 | 0.368744 | 0.208479 | 0.067152 | 0.054559 | 0.159153 | 0.145412 |
| S | 1.275616 | 1.878273 | 0.729536 | 1.126912 | 0.109225 | 0.030283 | 0.032196 | 0.117261 | 0.117528 |
| C | 0.248702 | 0.393114 | 0.192848 | 0.311755 | 0.109225 | 0.067152 | 0.054559 | 0.159153 | 0.145412 |

## What blocked the hands

MEASURED: at contact, hand 0 in the game changed 4,497 left and 4,524 right pixels. In the arm test that fell to 0 and 9. Hand 1 went from 3,499 and 3,535 to 69 and 0. At the next step the torso hid hand 0 from both eyes. At tick 12 it hid both from the right eye. This is not a problem that a brighter light on the hands would solve.

MEASURED: the [hand check](../../tools/lib/wrist-palms.mjs) separates a hand outside the picture, one behind another part of the Statue and one that makes no difference to the picture. Each entry here is a left / right count in the original 640 × 640 eyes. A pixel counts when the hand was the front surface of the Statue and the pixel changed when only the Statue was removed. Counted on the recorded RGB, not the JPEG. Tick −1 is the last stride, 0 is contact. One tick is 1/60 s of game time, not a measured headset frame rate.

| Tick | A hand 0 | B hand 0 | A hand 1 | B hand 1 |
| ---: | ---: | ---: | ---: | ---: |
| -1 | 0 / 0 | 0 / 0 | 842 / 837 | 842 / 837 |
| 0 | 4,497 / 4,524 | 0 / 9 | 3,499 / 3,535 | 69 / 0 |
| 1 | 4,659 / 4,900 | 0 / 0 | 3,848 / 3,888 | 155 / 21 |
| 6 | 4,192 / 4,474 | 0 / 0 | 3,935 / 4,014 | 141 / 20 |
| 12 | 4,539 / 4,449 | 0 / 0 | 4,445 / 4,532 | 61 / 0 |
| 22 | 5,211 / 3,367 | 0 / 107 | 5,345 / 5,215 | 802 / 495 |
| 27 | 4,694 / 3,016 | 0 / 152 | 6,355 / 6,230 | 998 / 684 |
| 42 | 16,415 / 19,939 | 8,120 / 14,976 | 26,276 / 23,650 | 19,045 / 18,728 |
| 72 | 6,142 / 31,684 | 6,142 / 31,684 | 41,566 / 16,405 | 41,566 / 16,405 |
| 84 | 6,142 / 31,684 | 6,142 / 31,684 | 41,566 / 16,405 | 41,566 / 16,405 |

MEASURED: in both tests, hand 0 had no exposed surface in the left eye on ticks 0–30, and none in the right eye on ticks 1–18 or 30. Hand 1 disappeared on the right on ticks 0 and 12–13. These ranges are inclusive. They count a loss only where the corresponding hand was exposed in the control. The intervals come from the posed triangles on every game tick. The table above gives the actual colour samples at the recorded times only.

MEASURED: an independent Three.js ray through each projected hand pixel confirmed the first surface on 12,087 rays across three B pictures. On the first flash the torso blocked all 790 samples of hand 0 in the left eye. In the right eye the torso blocked 969 and a leg blocked 274 of hand 1. The hands were inside the picture. The last column counts where the hand itself was first. These counts agree with both the triangle masks and the recorded differences.

| Tick | Eye | Hand | Projected | Torso first | Leg first | Hand first |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| 0 | L | 0 | 790 | 790 | 0 | 0 |
| 0 | L | 1 | 1237 | 959 | 209 | 69 |
| 0 | R | 0 | 777 | 768 | 0 | 9 |
| 0 | R | 1 | 1243 | 969 | 274 | 0 |
| 1 | L | 0 | 830 | 830 | 0 | 0 |
| 1 | L | 1 | 1281 | 985 | 141 | 155 |
| 1 | R | 0 | 808 | 808 | 0 | 0 |
| 1 | R | 1 | 1287 | 1019 | 247 | 21 |
| 12 | L | 0 | 648 | 648 | 0 | 0 |
| 12 | L | 1 | 1261 | 1200 | 0 | 61 |
| 12 | R | 0 | 638 | 638 | 0 | 0 |
| 12 | R | 1 | 1287 | 1287 | 0 | 0 |

## Head and centre of view

MEASURED: the arm change did not cost a head sample, bring a new arm across the four centre pixels or introduce near clipping. The small strip of head at the first flash still changed 860 / 833 pixels. At tick 42 the colour of 101 / 89 head pixels differed between A and B, but none became identical to the empty view. Some pixels changed outside the projected arms as well. The comparison does not assume that the arms were the only surfaces whose colour changed.

MEASURED: the [screen check](../../tools/lib/wrist-sight.mjs) used both lenses at 86 poses, −1 through 84. The first two count columns use the same removal test as the hands. The next counts differences between the two complete pictures, not between a picture and the empty room. The last two count the four centre pixels covered by an arm or hand. Counts are left / right. A pass here was not a pass for the hands.

| Tick | Catch light | A head | B head | A vs B | A centre | B centre |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| -1 | off | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 0 | on | 860 / 833 | 860 / 833 | 23,779 / 24,021 | 0 / 0 | 0 / 0 |
| 1 | on | 368 / 342 | 368 / 342 | 25,663 / 24,563 | 0 / 0 | 0 / 0 |
| 6 | on | 2,103 / 2,081 | 2,103 / 2,081 | 23,547 / 22,582 | 4 / 0 | 0 / 0 |
| 12 | off | 4,244 / 4,248 | 4,244 / 4,248 | 19,874 / 20,039 | 0 / 0 | 0 / 0 |
| 22 | off | 12,339 / 12,349 | 12,339 / 12,349 | 25,486 / 23,552 | 0 / 0 | 0 / 0 |
| 27 | off | 19,755 / 19,759 | 19,755 / 19,759 | 25,090 / 23,274 | 0 / 0 | 0 / 0 |
| 42 | on | 207,325 / 208,133 | 207,325 / 208,133 | 69,637 / 77,768 | 0 / 0 | 0 / 0 |
| 72 | on | 326,945 / 332,802 | 326,945 / 332,802 | 0 / 0 | 0 / 0 | 0 / 0 |
| 84 | on | 326,945 / 332,802 | 326,945 / 332,802 | 0 / 0 | 0 / 0 | 0 / 0 |

## What stayed the same

- MEASURED: three fresh software visits on seed 12 and one retained visit, S. A matched both previous installed recordings. Each had 1,261 controller packets, 20 stereo pictures and 59 layers. The [test compiler](../../tools/lib/sidestep-build.mjs) changed the script and its name in the page. The other 133 files matched byte for byte.
- MEASURED: each arm comparison kept 38 of 59 layers unchanged. The moving, held and restored draws changed only at ticks 0, 1, 6, 12, 22, 27 and 42. All 13 views without the Statue matched. After restoring the Statue, each view matched its own moving picture. The camera, controls, chase and clock matched. The rig changed on ticks 0–49, not on the last running step or after full reach.
- MEASURED: all four records show a Statue catch at step 36406, 5:03 AM after three repairs and three hides. The [saved alternate ending](../../tools/lib/clearance-ends.mjs) held the Statue in the beam, hid in the upright sarcophagus and won at 6 AM after three repairs and four hides. Both outcomes returned through the title to Night 2, seed 13, step 15. The escape was checked from its recording, not played again in B or C.
- MEASURED: in both tests the lit figure stayed still for 60 steps, then moved when the beam left it. No stale running pose survived a reset. The Armour hall rush and delayed route kept their hip angles across 32,731 and 36,388 steps respectively. The [low roof check](../../tools/lib/stoop-motion.mjs) covered 77,280 walking poses, 2,628 turning poses and 14,940 catch poses per test. These are rig checks, not more browser visits.
- MEASURED: the [replay check](../../tools/lib/wrist-check.mjs) rejected deliberate changes to the head outline, right lens, timing, room, restored picture, input and full reach. The head and motion guards caught 22 synthetic failures. The hand guards caught 16, including a one-tick loss between recorded pictures. These are test cases, not errors seen during play.
- MEASURED: the first recorder launch stopped at its job-name check before starting a browser. The normal xrGlance name passed that same check. No recording was reused for the failed launch. The separate standard browser client started B in the Security office at 12:05 AM, 124 replies, 1280 × 720. That checks startup only.

## Pictures

- [1414: Last stride and the Statue stand-in at the first flash in the game and arm test in emulated VR](../../deliver/Horror%20VR%20Game%20-%201414%20-%20Last%20stride%20and%20the%20Statue%20stand-in%20at%20the%20first%20flash%20in%20the%20game%20and%20arm%20test%20in%20emulated%20VR%20-%201280x2100.jpg).
- [1415: Both hands one tick into the Statue catch in the game and arm test in emulated VR](../../deliver/Horror%20VR%20Game%20-%201415%20-%20Both%20hands%20one%20tick%20into%20the%20Statue%20catch%20in%20the%20game%20and%20arm%20test%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1416: Statue stand-in through the flicker and at full reach in the arm test in emulated VR](../../deliver/Horror%20VR%20Game%20-%201416%20-%20Statue%20stand-in%20through%20the%20flicker%20and%20at%20full%20reach%20in%20the%20arm%20test%20in%20emulated%20VR%20-%201280x2100.jpg).

MEASURED: 1414 shows the final stride, then the same first flash in A and B. 1415 compares the next tick. In 1416 the coat almost disappears into the dark at tick 22. The hands emerge on either side of a blank bright head at tick 42. The last row is tick 72, already at the common full reach. These are block hands and a featureless stand-in, not the final Statue.

MEASURED: inspected each full JPEG and all eight full-size rows with their captions. Both eyes are shown whole, without added light or crops. The caption bands are outside the views. The [recipe](../../tools/lib/wrist-stills.mjs) uses the moving frames. The attachment copies decoded to the same pixels as the delivery JPEGs. These stills do not establish how a person reads the motion at speed.

## Repeat the check

Use the [R682 prerequisites](lead-1147-dusk.md#repeat-the-check) and the two original [R683 recordings](lead-1148-sidestep.md#repeat-the-check), not the extra stride samples. Keep the pinned runtime, software browser and driver. The local recordings and monitored job logs in out/work are not distributed with the game. Check the disk reserve first. Use one monitored job at a time. The recorder requires the live lock of an xrGlance job. Run A, B and C only for missing visits, in that order. The recorder refuses an existing output directory.

```sh
node tools/lib/wrist-source.mjs
node tools/lib/wrist-run.mjs A
node tools/lib/wrist-check.mjs control
node tools/lib/wrist-run.mjs B
node tools/lib/wrist-run.mjs C
for t in A B S C; do node tools/lib/wrist-check.mjs "$t" || break; done
node tools/lib/wrist-check.mjs compare
node tools/lib/wrist-check.mjs challenge
node tools/lib/wrist-motion.mjs motion
node tools/lib/wrist-motion.mjs B
node tools/lib/wrist-motion.mjs C
node tools/lib/clearance-ends.mjs check
```

Keep the complete output of wrist-sight in a new job log. Give that log to wrist-palms. The example uses the retained log. Read the two clear values in the Hands result: both must be false for this rejected version. A successful measurement is not permission to install it. Use write instead of read for the final command only if the picture folder does not yet exist.

```sh
node tools/lib/wrist-sight.mjs
node tools/lib/wrist-palms.mjs challenge
node tools/lib/wrist-palms.mjs out/work/checks531-sight.out
node tools/lib/wrist-stills.mjs read
```

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). SHA-256 except Git IDs. The two control digests cover the measurements without the external B or C label.

- Base 4ca9dac5f450dde3999952107202d1bb26536179, tree 9d1df4b9f7939dcd2d9ae6357dbb0a197896ab2c, package 8cb555bb78b4c7f83a86c679ea26bd05a1766c15e327e4bb91d3bdb2b7c3a783. B source 140b802181153e771f552b7e58773a713e30186adc1f9e4719a91ab722305ae2, package 4980e406ce37f7f96d5cfa8375a86e3de754d6cd5acb262fd911be19a13c3b03. C source 223bf5ac7922a9582f93691caa61f2d76c645a4c4d594b1957bd39fe89a932ad, package 828fa57987bbc17fcdd5aafd709a96b5502863658b9376ede47720d7ce8412b8.
- Prior stereo store 1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5, sprint 97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba. Inputs 4bad8422065e21e4b1f0832058648b6e6c92a5addf3c34be7ab799bd8f1983cf, observer ec5ff1fe5f3d08f5225f7453bb692a564776b72ffd9b3db5ca755d0c83a9fb37, body 64649f9cbcae1032466f515674394b26c37b890a4c2aa474c3eec4773f759bf3, rules e648ee449ed322d85a37d88ac4eb86e75231ea69dc2a0ad229f638454e0a8eaf.
- A: raw record 81e94741a2b2e91b678d87a216ae77c307b566b8f7c14919726597214d708b5c, compressed 5ff83f11a7d15ce473ed2cb64d0f9c8a3e85b334e0272104410e2bdc0184e13d.
- B: raw record 8902c2e4e63ec62b8e3a476cc078ea90c64a81fea1389b5f49583b8a252f73ec, compressed 402d997ced3eacd1c8e10d6e5408a140b040618a373dbf41abdd6b8a695660fa.
- S: raw record 6ceca2d0e97d8f29822711c7928f53655cb27adfb7d0825ab82e0bfff5358050, compressed 097337bd3ddf3f902e18d16869ebe355309f10c1f6f776b8d1215b2fe2bbaee5.
- C: raw record 407cdc6d9ec8f699163ff39eb82481d4099e2c5dea0a43cbc37e996d1b18de95, compressed 4099460cd5a9583c6862ecbf8d139aee528eccb2ed9a4943af23708a45663808.
- Four-way comparison 553fabdb3d461e00310dca217dac2881c457fcea598895df4b56a8fcf96980f8. Motion 79a1b9b0ac646e0ab1ed807725c68e0174fe218b1a21d4b193b93353c27a89cc. Head and motion checks 67a94b662f2dbd792abf1c43eaf52bb3e0d60849d5b6e9c561859e416587440e. Stereo 2ddd12ebbf8b456c0d7e1b03700433ca45d39eed447363c12419eafabcfcbe55. Hand checks 88fa41c6aa378d2d9ea4f17a91bbb5029a9f9c08c6ac0545a84ab3cc85619e29, rays 7618817f0752378566c34cbab48a1defdca40314abcc67dc86699369629906f1, decisions f6a955283f67e6dadf4aed686d10f838b23ed94c4ddd2ae0134bcace494b1e84.
- B controls d709047fca1e062f10c02f74be0bf26007bf56cc03f8b8abfc722dba4a22a85f. C controls 5db2799105496fd2f23428082306075df25e72360bf2d1b9d3719e67ca9912f2. Saved endings 948e840a8a9b597206ef5da15442db0cd6896aa5cf263c1a7ea4517dfb1e848e. Client picture 2351c43139d1665e3abd17596292e5eca4ca4a2fe6f9501d03cea312ca5437d5. Picture index b80a6cfb66e9decfeb162e9b2c9940af520ed09903e14b05cd5d314957aaddd1.
- The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop cut, not this test. Flashes at 13–14.5 s. Original da4ae6184ea2f91d56a8cadbdd9867dc195c1d27b1446d9e70f9ac87bb35b96e, attachment 4ec3dafe1eea9f36615337b536f0edc6e09ecb388edd0273d89d7961e2f1ae98. The H.264 payload and packet timing match.

## Next playable step

Keep the upright transition open. The [early bend](lead-1147-dusk.md#two-running-poses), the [shoulder turn](lead-1148-sidestep.md#the-last-running-step) and the arm change have used the three attempts. Do not run a fourth variation on this placeholder. Retain the separate hand test for the eventual creature rig.

R685: Try “Hold still” in the Great Hall. Start at the office and use the sticks to reach the keeper door of the wolf diorama, H16. Grip the pull and get inside during an ordinary hunt. Compare staying still with moving while the Statue passes the glass. Test stick input and headset motion separately. Check what the game actually detects, what each eye can see and whether the guard can get back out. Keep the catches as well as the escapes. Do not move the Statue, force the camera or change the hunt for the shot.

The [hiding spot](../../data/map.json#L2641) describes staying still. The [trailer moment](../../data/map.json#L3777) describes the Statue looking down the row. The [keeper grip test](../../tools/lib/xr-session-grip-live.mjs#L43) locates the pull. UNKNOWN: whether a real hunt produces that pass, whether moving inside changes discovery, physical Quest comfort, the version served privately and signed-out Quest access. This is rough game work, not a quality score or a film take.
