# Lead 1051 · Dec 21, 2026 · A jar held through loss of VR tracking

MEASURED: R575 removes the jump when a controller stops reporting its position. In the Loading dock the jar used to move almost half a metre before the player had gone anywhere. Looking aside then moved it another 228 mm. The jar now stays where the grip last put it relative to the headset’s floor reference, follows stick movement and drops from that point if the grip opens there. This is a Phase 5 change in the game, not a correction applied to pictures.

## What the player sees

- [1067, holding on](../../deliver/Horror%20VR%20Game%20-%201067%20-%20Holding%20the%20jar%20when%20the%20left%20controller%20loses%20tracking%20in%20emulated%20VR%20-%201280x2100.jpg). The upper row shows the tracked hold. The other two rows are the very next step of the same action, first on R574 and then on R575. The hand is no longer tracked. The missing hand is not redrawn to cover a mistake.
- [1068, opening the grip](../../deliver/Horror%20VR%20Game%20-%201068%20-%20A%20still%20drop%20before%20and%20after%20the%20grip%20fix%20and%20the%20break%20on%20the%20floor%20in%20emulated%20VR%20-%201280x2100.jpg). The first two rows show the same instant on two builds, four movement steps after opening. The last row is the corrected break on the floor. The shift at release was smaller than the jump in 1067 but changed where the noise came from.
- [1069, the hand comes back elsewhere](../../deliver/Horror%20VR%20Game%20-%201069%20-%20The%20jar%20when%20the%20hand%20moves%20out%20of%20sight%20and%20returns%20open%20in%20emulated%20VR%20-%201280x2100.jpg). In this separate test the controller moves and opens while unseen. It returns 545.985 mm from the last known position. The game takes the new reading. It does not slide the jar over, throw it or keep it at the old position.

MEASURED: the player takes N3. The prompt calls it a crate of empty bottles; the rough model is one jar. Each row shows two emulated eyes. Game regions are displayed at twice the recorded dimensions, without added light. The words outside the game regions are labels. All nine rows were viewed at full size. The attached Preview 06 is the earlier silent desktop run to dawn, not the new controller test. It contains flashing lights at 13–14.5 seconds.

## One position for the picture and the game

The [drawing-only trial](lead-1050-throw.md#why-drawing-alone-failed) had made the picture look steady while the simulation moved the jar. The [swing correction](lead-1050-throw.md#opening-a-still-hand) had stopped the false throw but left a change of origin. The control here is the game with only the swing correction. Neither the older false throw nor the rejected drawing change is in that control.

The [VR reader](../../src/xr/input.js) remembers the last real grip only for the current possession. A missing reading can supply the foot of that object and nothing else. The [body](../../src/game/body.js) accepts it only for the already held object, on the named step, without a competing tracked position and with a finite three-coordinate point. It cannot ask for a reach, take, release, button, vibration or velocity. A real grip takes precedence. Resetting, switching hands, skipping the source or taking another object must not inherit a position.

The [drawing code](../../src/xr/hands.js) uses that grip in the rig for this picture. The body uses the rig at its own movement step. On the measured turn the stick had turned the simulation 18 degrees while the picture was showing 16.5. That left 14.371 mm between the two world positions at this instant. Each matched its own independently reconstructed location. A requirement that both pictures use the latest simulation position would put a jump back into the picture.

| Observable in the two visits | R574 control | R575 |
| --- | ---: | ---: |
| Closed hand, first lost position, mm of jump | 478.879 | 0 |
| Turn the head without moving the grip, mm | 228.229 | 0 |
| Return at the same grip, mm of correction | 478.879 | 0 |
| Open on missing grip, mm from last hold to release | 52.265 | 0 |
| Speed on a still release, m/s | 0 | 0 |
| Fall by gravity in the first step, mm | 2.725 | 2.725 |
| Horizontal travel after that release, mm | 0 | 0 |
| Floor contact / shatter event, movement steps | 1120 / 1125 | 1120 / 1125 |
| Return open at a different grip, mm of correction | 101.880 | 545.985 |

MEASURED: in the still drop, the old launch point was (10.14, 1.08, 8.30) m and the new one (10.090358, 1.064142, 8.296020) m. Both release at step 1093. R575 logs one N3 shatter at (10.09, 8.30) m. In the separate moved-hand case, both builds release at 1173 from (9.943173, 1.144142, 8.515617) m, touch the floor at 1201 and signal the break at 1215. The larger correction is deliberate. The final position was already correct; the old object had moved towards it before any grip was visible. UNKNOWN: movement between real readings. No claim of continuous tracking. Sound was off. A logged cue is not a listening test.

## What stayed the same

MEASURED: 79 paired histories, 92,439 movement steps per version. Same input, hands, player actions and body-control signatures. The updated side carried the last known point on 731 steps. In the 144 closed-grip observations the drawn and simulated jar matched their respective poses. On 21 turning samples their different times accounted for 14.371–22.244 mm. The 24 deliberate throws after a closed hold retained their complete drop records. The 24 same-place releases stopped shifting. The 18 other-place returns used the new grip, not the old estimate. The two-pickup Workshop control went from 490.479 mm off the new hold to 0.

MEASURED: 32 separate input cases and 20 release routes on each version, including either hand. Timing and speeds were unchanged. Six launches moved, three per hand. The gap on release moved the start 52.265 mm; a grip opened just before the gap moved it 63.350 mm; a previously measured swing moved it 92.168 mm and kept 4.8 m/s. The checks also covered two refused pickups and 27 invalid messages. [Four undisturbed Loading dock routes](../../tools/lib/dock-throw-replay.mjs) matched the originals.

### The old position check

MEASURED: the unmodified [XR check](../../tools/xranchor.mjs) at the parent explicitly requested eye height less 0.45 m when tracking stopped. It gave 17 passes, no failures and nine notes before the fix. On the new game it gave 16 passes, one failure and nine notes. That failure is preserved, not counted as a pass. The [independent comparison](../../tools/lib/carry-shared-contract.mjs) predicted the full changed record, including the failure text. It rejected eight altered reports.

For the N16 test the grip is at 1.20 m and the test object is 0.30 m tall. The lost position moved from (11.209619, 1.17, 28.656066) to (10.75, 0.90, 28.55) m. The new test checks all three coordinates at each missing step, not just the height on the last step. Forty cases, 200 missing steps. Twenty closed returns kept the object; twenty open returns dropped it once from the new point with no sideways movement. No lost-step throw or grip, no extra vibration. The updated test passed all 17 checks with nine notes on an isolated copy and again in the working tree. With the explicit legacy option the old failure and its raw JSON came back byte for byte. All other results match.

- Old test and explicit legacy run, SHA-256 of uncompressed JSON: 247539087a79ffa4e9f2ecab0b01f5fcfffd5b41609b7732e12c64edf5db4691.
- New test, isolated and installed, same basis: e61f537bd327ad90fc6b68572e0378275cf296f47c1711c6b1502d44bfad5963. Test file Git object: c8aa93cbc494173caee3d4fba52b45e0b98bdacb.
- Body check: 24 checks and 1,773 standalone places. Session tests: 18 passes from 324 runs. Edge tests: 81 passes from 2,274 runs. All matched except for the tested commit labels. Prompt board 18/18. The first four repair reports matched in isolation. After the fast-forward the lead reproduced those four and seven more checks against the integrated game.

## Matched views

MEASURED: the same seed 1 title start and right-hand flashlight in each compiled browser visit. The two hold visits each have 146 packets, 1,226 movement steps, 82 rules updates and ten stereo samples. Each drop has 132 packets, 1,155 steps, 77 rules updates and eight stereo samples. Reused the matching R574 drop from job 432. Three new recordings, four visits compared. Each had 121 replies for 120 resources. No failed or blocked requests or page errors. The readers rejected 23 altered records on each old visit and 25 on each new visit. The paired check rejected another 20.

Changed RGB pixels per 320 × 320 eye, comparing the original lossless frames before making the status pictures. A zero means identical pixels. This is not a visibility or comfort score.

| Route | Moment | Step | Left | Right |
| --- | --- | ---: | ---: | ---: |
| Hold | raised | 1092 | 0 | 0 |
| Hold | miss | 1093 | 8,223 | 8,414 |
| Hold | glance | 1097 | 7,799 | 8,113 |
| Hold | turn | 1119 | 8,063 | 8,243 |
| Hold | back | 1121 | 0 | 0 |
| Hold | gone | 1134 | 8,205 | 8,400 |
| Hold | grip | 1149 | 2,519 | 2,362 |
| Hold | away | 1164 | 0 | 0 |
| Hold | lost | 1168 | 7,195 | 7,447 |
| Hold | open | 1173 | 0 | 0 |
| Drop | held | 1092 | 0 | 0 |
| Drop | open | 1093 | 2,325 | 2,238 |
| Drop | four | 1097 | 2,439 | 2,287 |
| Drop | ten | 1103 | 2,492 | 2,393 |
| Drop | eighteen | 1111 | 1,685 | 1,635 |
| Drop | down | 1121 | 1,041 | 1,047 |
| Drop | floor | 1131 | 1,041 | 1,047 |
| Drop | end | 1155 | 1,041 | 1,047 |

MEASURED: the ordinary game client started a night in the Security office at 1280 × 720, 119 replies. Smoke passed. Five Film samples matched in reverse and on a fresh page and matched the nine earlier comparison sets apart from the commit. The game, browser and Film comparison stayed on the original renderer. No rendering failure or final render. UNKNOWN: a physical Quest, comfort, controller noise and response time. No public deployment or change to the signed-out access result.

## Reproduction record

See [the replay steps](../../FLOWS.md#replaying-the-shared-grip-check). MEASURED: control 4e69c095ac7ce2bc8989786e81263ad2d3f5a7af, parent b10c4a61680d8b322c72a2170cdbfa401cfa7231, game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, game tree f9e332d4102893298fee460a1eabf8be7ea01058. The game commit changes only the three files above. The QA update is separate. Records 374 hold the checkers and pictures, not the raw local movie or controller logs.

| Local recording | Version | Compressed visit SHA-256 | Reader report SHA-256 |
| --- | --- | --- | --- |
| hold433a | R574 | 0c81ef494da96792f8d4d49c0dbb0f61dce0a15734bef8f746d96615d6a05eb5 | ebc3612ca52aa45838c5eefabb3d6655c58ba3f106fcbab5e832300d21ba56c7 |
| hold433b | R575 | 9ad943edb506f7abe3ca7652d8097f1426cbd477a5f4a4b2350c6d7112f8f85f | 9259694c94be5661be69b3a78b24f3264b892517d11837c9847ce511ffc758eb |
| spill432b | R574 | a6efb218c2874c8b1aa3dfdd2a7b851d64b72813171b470f53c94fec5aaaf20c | 93c83bff754748fe8ed4ab474441d9c5e7bd537d984e855591f7f0910b316c5c |
| spill433b | R575 | 669543fd1d3d63286e9575176fe01a772e2bfbe6ecde3ffc92c1e542b056de95 | 57917226f67a2a4aa8d96d009aaad07b40cadf65c5e280f2c85ffbb8b7b1545a |

- Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Game script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce. Package manifest 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2.
- Original patches: Night 5e211a788d132640af423cdccdf31e095456a9c74ebdc44b6e1a10a5f9fb9041, VR 5b9a7335d4108ba3ee87b4f9711f7803a0f47afd44d0f4224cadc0ce3bc1bb7e, test a5e31f81b8855fedd549db17f349025147788f840693a22621f68526bce1e550. Isolation keys 55132249100606adc6925110501eb3c0c2c206ec31f648553868bba7332c59f0. Raw game acceptance 311a95c5328546512c27ed6cd918d38f6045f5472fe06a81b508aee2f35b56ff.
- Movement histories 5b831ed64d70f2df96bd482a7c21ab7c32d48e9d797b0a4304fbb3eb864a3467. Shared pair 0fc6b2f953a2eb9855c7101c2fb505ef63a1e39e848f27622c7713f466a70926. Legacy comparison 9966a739f4e81ca1d6859e54736e6209b0e4b544a4f6feaf07ec598253c6c0be. Pictures c6ad5f473b0d94d73d4dd1fa0715a7af35ccce993290533c7aba93200028869d. Evidence list 68d0523abc792590f224aecc0fb90144304e5b482468e96320dbea8fa4e6a536.
- Film samples, frame and SHA-256: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.
- Exceptions retained: 433gridJoined (1), 433anchorJoined (1), 433pairShared (1), 433rows (1), 433mergeRim (1), 433anchorSetup (1). On the first matrix the test expected a turn from a disconnected right stick. The report comparison added an empty field that the original had omitted. The picture reader expected a tracked foot on a frame without tracking. These reader faults were corrected against the same evidence. The original anchor test failure is explained above. The first archive check after merging followed a directory link to the live body instead of an older copy. No second merge. Verified the existing fast-forward, both original blobs and all 12 body and 68 hand archive names. The isolated test setup first stopped on two broken relative paths. The lead corrected both before running that copy, then separated the working test from its 47 archived names before installation.

## Next playable step

R576. Revisit the [Sculpture court bucket](lead-935-noise.md#the-four-paired-walks) with stick movement and both eyes. Seed 19, N18. The earlier flat test recorded a clatter at 129.50 s and a catch at 131.25 s. Seek the same approach through ordinary inputs, then compare a quiet crossing, a noisy crossing and a sprint to available cover. Show the Listener coming around the plinth and whether a real grip can take the player into hiding. Preserve a catch as well as an escape if the game gives both. Report any timing difference; do not move the player, the creature or the clock to get the shot.

Keep the [earlier distance failure](lead-935-noise.md#what-the-rules-established) open: 2.85 m of path from the last navigation point failed the 2 m limit. The interpolated position at 1.220 m was a different measurement. Keep [R456](lead-951-release.md) separate. No change to hearing, cover, movement, the renderer or the quality clock to produce a pass.
