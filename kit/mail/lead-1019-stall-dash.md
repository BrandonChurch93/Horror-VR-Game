# A sprint to cover, with and without the flashlight

Dec 21, 2026, 12:32:12 AM MT. Lead 1019, job 401, status 311. Rough Phase 5, [R503](../REQUESTS.md#L1042).

MEASURED: the guard made it into the middle stall at 381.75 s in both runs. With the light off during the turn, the Statue went past. Switching it on for half a second held the Statue still but gave away the guard. It followed after the light went out, saw the guard get in and caught them inside at 382 s. The sweep was the only change in the controller inputs. This is one patrol on one night, not a rule that every use of the flashlight loses.

MEASURED: [picture 959](#what-the-pictures-show) shows the problem. The light reveals the guard to the Statue more effectively than it reveals the Statue to the guard. Even before any text appears, the figure fails the [two-eye contrast check](#what-the-guard-could-see). Keep that failure open. These are emulated Quest 3 views of the stand-in, not a claim about human recognition.

## The run to the stall

MEASURED: both runs began on the title screen in the [R501 game](lead-1017-wrists.md#the-game-change). The first 551 controller inputs are the same as the [previous tap visit](lead-1018-tap-cover.md#what-the-tap-did). Seed 32. The guard fixed the Plant room breaker, hid between the boilers, reached the tap in the Restrooms and crouched. The tap broke at 288.25 s. At 45° the left hand let go, took it again with no extra work awarded and turned it the rest of the way. The last wrist input was −82.5°. The handle reached −90°. The tap cleared at 376.25 s on the eighth quarter-second count.

MEASURED: light off, stand, back up 1.45 m, move left 40 cm at a walk, then one metre at a run. The player stopped travelling before turning on the stick. The running steps requested sound at 377.25 and 377.5 s. The second request is a rules update, not another metre of movement. The two running sound requests agreed between plays. The scripts asked for no sound playback.

| Compiled run | Packets played | Later displays | Last body step | Rules read | Pairs saved | Pairs restored | Last game state |
| --- | --- | --- | --- | --- | --- | --- | --- |
| No sweep | 654 | 0 | 23,376 | 1,559 | 19 | 19 | Hidden at 389.5 s |
| Sweep | 610 | 9 | 22,921 | 1,529 | 26 | 22 | Title after catch |

MEASURED: The [earlier walk with the same regrip](lead-1018-tap-cover.md#from-repair-to-cover) reached cover at 382 s. The Statue saw entry at 7.823042 m and caught the guard at 384 s. Comparing both compiled recordings, the controller inputs and the two eye readouts matched for the first 581 displays. The first 1,509 rules records agreed on every field the two recordings have in common. A 42-step walk became a 12-step walk and a 15-step run, saving 15 body steps. The Statue followed the same patrol through 381.75 s. The sprint finished entry just before the Statue moved inside the 8 m limit.

Compared with the earlier walk without a regrip, the unlit sprint recovered the same guard position, facing, inputs, actor records and prompt at all 71 matching samples from the start of the turn through the last look out of the stall. All 14 shared full stereo images matched pixel for pixel.

MEASURED: the guard's movement, view direction, grip, prompt, door movement and fade agreed through entry. The first 586 displays had matching eye readouts, and the first 1,513 rules updates matched in full. Of the 1,528 rules inputs through entry, only the flashlight flag at 378.25 and 378.5 s differed. In the controller stream, the changes are the two right trigger presses at zero-based packets 586 and 588, separated by a release.

The middle stall prompt first showed on body step 22,724. The left hand took the handle. At 199 mm there was no request. At 200 mm the door pull requested entry on step 22,827. The next rules boundary accepted it on step 22,831. The player moved into the stall over 75 body steps and became hidden at step 22,906. This path did not teleport the player or change the patrol to make an ending.

## What the Statue knew

MEASURED: the light can reveal the guard even while it freezes the Statue. The [beam](../../src/sim/night.js#L195) uses the hand direction, an unobstructed ray, a 14 m range and a 25° half angle. Here the hand stayed level, within the height of the Statue. The [Statue's view](../../src/sim/night.js#L238) uses its own sight line and the distance to the guard. Its range changes from 8 m to 30 m when the guard is lit. The test reconstructs both from the positions before the Statue moves, not the positions when the picture is drawn.

| Run | Rule time (s) | Guard distance (m) | Angle from beam (°) | Beam hit | Statue sight limit (m) | Guard seen | Advance (m) | State |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| No sweep | 378 | 12.77003 | 41.480546 | No | 8 | No | 0.3 | patrol |
| No sweep | 378.25 | 12.470221 | 18.931974 | No | 8 | No | 0.3 | patrol |
| No sweep | 378.5 | 12.170421 | 3.618992 | No | 8 | No | 0.3 | patrol |
| No sweep | 378.75 | 11.870632 | 26.172532 | No | 8 | No | 0.3 | patrol |
| Sweep | 378 | 12.77003 | 41.480546 | No | 8 | No | 0.3 | patrol |
| Sweep | 378.25 | 12.470221 | 18.931974 | Yes | 30 | Yes | 0 | chase |
| Sweep | 378.5 | 12.470221 | 3.568026 | Yes | 30 | Yes | 0 | chase |
| Sweep | 378.75 | 12.470221 | 26.068026 | No | 8 | No | 0.799999 | goto |

MEASURED: on the two lit decisions the Statue saw the guard, started hunting at 378.25 s and advanced zero metres. With the beam off at 378.75 s it moved toward the last known position. At 380.25 s it saw the guard again. The game checks [who sees entry](../../src/sim/night.js#L328) when the guard is fully inside. Both times the flashlight was already off, the sight line was clear and the limit was 8 m. The distance for this particular check is between the pre-update Statue node and the hiding node, not between the displayed faces.

| Run | Entry (s) | Statue node | Stall node | Distance (m) | Limit (m) | Entry seen | Outcome in the browser |
| --- | --- | --- | --- | --- | --- | --- | --- |
| No sweep | 381.75 | 7428 | 7638 | 8.321658 | 8 | No | Hidden through 389.5 s |
| Sweep | 381.75 | 7534 | 7638 | 3.701352 | 8 | Yes | Caught at 382 s |

The unlit turn left the Statue on patrol. The first saved view after the fade cleared was at 382.25 s. The guard was still hidden in the last sample at 389.5 s. In the other run the game reported that the Statue saw entry. It caught the guard one rules count later, before a comparable clear view. The first recorded lunge was already 15 body steps into the catch. The cut was visible at catch step 85. The title returned at 180. The catch stopped the body clock.

## What the guard could see

MEASURED: On each run the Statue changed pixels in both eyes in 5 of 8 turn samples. Its head registered in both eyes in 4. None of the 8 samples on either run passed the two-eye contrast check. The best single-eye counts on the fixed grid were 1 without the sweep and 10 with it. Shifting the grid to each of its 16 origins as a sensitivity check reached at most 2 and 13 cells, respectively. No score was replaced by a shifted result.

MEASURED: the strongest lit warning was at 378.25 s, 118 body steps before the pull. The mean differences passed but the counts were only 7 cells on the left and 10 on the right. Counting complete 4 × 4 cells at every offset from 0 to 3 pixels in each direction, the left eye cleared at (1, 1), (1, 2) and (1, 3), the right at (0, 2) and (0, 3). No single offset cleared both eyes. Retain that normal view and its same-instant omission as a regression case. Check the unlit view at the same step too. The original fixed grid remains the test.

| Run | Time (s) | Body step | Steps to pull | Any RGB change, L / R (px) | Strong head pixels, L / R | Contrast cells, L / R | Mean difference, L / R | Both pass |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| No sweep | 377.5 | 22,664 | 163 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| No sweep | 377.75 | 22,679 | 148 | 381 / 417 | 14 / 16 | 1 / 1 | 16.8 / 15.5 | No |
| No sweep | 378 | 22,694 | 133 | 280 / 282 | 7 / 9 | 0 / 0 | 0 / 0 | No |
| No sweep | 378.25 | 22,709 | 118 | 227 / 242 | 5 / 6 | 0 / 0 | 0 / 0 | No |
| No sweep | 378.5 | 22,724 | 103 | 324 / 327 | 10 / 9 | 0 / 0 | 0 / 0 | No |
| No sweep | 378.75 | 22,739 | 88 | 160 / 104 | 3 / 0 | 0 / 0 | 0 / 0 | No |
| No sweep | 379 | 22,754 | 73 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| No sweep | 379.25 | 22,769 | 58 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| Sweep | 377.5 | 22,664 | 163 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| Sweep | 377.75 | 22,679 | 148 | 381 / 417 | 14 / 16 | 1 / 1 | 16.8 / 15.5 | No |
| Sweep | 378 | 22,694 | 133 | 280 / 282 | 7 / 9 | 0 / 0 | 0 / 0 | No |
| Sweep | 378.25 | 22,709 | 118 | 281 / 274 | 13 / 12 | 7 / 10 | 17.7 / 19.6 | No |
| Sweep | 378.5 | 22,724 | 103 | 366 / 350 | 12 / 13 | 0 / 0 | 0 / 0 | No |
| Sweep | 378.75 | 22,739 | 88 | 168 / 107 | 2 / 0 | 0 / 0 | 0 / 0 | No |
| Sweep | 379 | 22,754 | 73 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |
| Sweep | 379.25 | 22,769 | 58 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | No |

Left and right are separate, unbrightened 320 × 320 views. Each row compares the original view with the same instant redrawn without the Statue, never one route with the other. The omission is a diagnostic only. At all 41 applicable samples the moving frame matched the ordinary held view, and restoring the meshes returned the original image and both eye readouts. No gameplay advanced with the meshes omitted. Black cut and title samples have no omission. A separate decoder rebuilt the changed pixels and rescored each eye from lossless RGB.

MEASURED: the [existing contrast check](../../tools/lib/xr-booth-meter.mjs#L85) counts 4 × 4 cells whose mean brightness changes by more than 12. An eye needs 12 such cells with a mean change of at least 16. Both eyes must pass in the same sample. Head counts use the projected head area and the separate strong-pixel test. The numbers are not a human recognition score. Of the 4 turn samples with both a prompt and changed pixels in both eyes, 0 had changed pixels inside the projected instruction bounds. This is a test of those frames only. Passing samples across the whole recording: no sweep, 388.75 s, 389.5 s; sweep, catch step 15, catch step 18, catch step 33, catch step 54, catch step 72, catch step 84.

### What the flashlight changed

MEASURED: the first view with the beam on came before the stall instruction. The turn was still in progress. In both runs each of these images was drawn 13 body steps after the rules read the guard’s aim. This is the spacing of the test inputs, not headset latency. The last rules time labels the image.

| Run | Time (s) | Decision step | Picture step | Steps to pull | Prompt | Changed columns L / R | Largest cell change L / R | Both pass |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| No sweep | 378.25 | 22,696 | 22,709 | 118 | No | 155–162 / 154–161 | 8.79 / 8.49 | No |
| Sweep | 378.25 | 22,696 | 22,709 | 118 | No | 153–162 / 153–161 | 21.38 / 25.2 | No |
| No sweep | 378.5 | 22,711 | 22,724 | 103 | Yes | 87–96 / 86–95 | 9.66 / 10.57 | No |
| Sweep | 378.5 | 22,711 | 22,724 | 103 | Yes | 85–96 / 85–95 | 9.89 / 11.36 | No |

Columns run from 0 to 319 in each eye. The bounds enclose all pixels affected by omitting the Statue, not just its face. The largest cell change includes cells below the contrast threshold. The light can make the room much brighter without giving the guard a clear warning.

MEASURED: at the end of each displayed packet the drawn lamp pointed from the hand, not the centre of the body. Its reach was 40 m, its inner half angle 22.345354° and its outer half angle 29.793805°. This is a separate check of the displayed axis at lamp height. It is not the earlier rules decision or a test of which surfaces the beam reaches.

| Time (s) | Lamp to figure (m) | Off axis (°) | Beam zone | Changed L / R | Brighter L / R | Unaffected by figure L / R | Bright overlap L / R | Distinct L / R |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 378.25 | 12.233219 | 1.750453 | core | 18,372 / 18,541 | 18,370 / 18,539 | 18,168 / 18,319 | 130 / 132 | 122 / 125 |
| 378.5 | 12.349524 | 24.571971 | edge | 14,394 / 13,812 | 14,383 / 13,797 | 14,291 / 13,704 | 23 / 23 | 15 / 16 |

MEASURED: 98.8% to 99.28% of the changed pixels in these four eye comparisons kept exactly the same values with the Statue omitted from both runs. A brighter doorway by itself does not establish a better view of the creature.

Here a change is a difference greater than 9 in the sum of the three color channels. Bright overlap means the pixel became brighter and removing the Statue changed that pixel above the same threshold in both runs. Distinct counts the subset where the increase itself differed by more than 9 from the increase without the figure. The Statue moves in one run and freezes in the other. These counts are not a map of the mesh or a direct measure of light hitting it.

## What the pictures show

- [958](../../deliver/Horror%20VR%20Game%20-%20958%20-%20Sprinting%20from%20the%20tap%20and%20pulling%20the%20middle%20stall%20door%20in%20emulated%20VR%20-%201280x2100.jpg): the tap after the regrip, the sprint and the left-hand pull before entry. 1280 × 2100.
- [959](../../deliver/Horror%20VR%20Game%20-%20959%20-%20The%20Statue%20stand-in%20on%20the%20same%20turn%20with%20the%20flashlight%20off%20and%20on%20in%20emulated%20VR%20-%201280x2100.jpg): the same direction with the light off and on, then turning toward the stall with it still on. 1280 × 2100.
- [960](../../deliver/Horror%20VR%20Game%20-%20960%20-%20Hiding%20unseen%20and%20getting%20caught%20by%20the%20Statue%20stand-in%20after%20the%20flashlight%20sweep%20in%20emulated%20VR%20-%201280x2100.jpg): unseen inside the stall, then two views of the catch from the separate run with the sweep. 1280 × 2100.

MEASURED by inspection: In 958 the green signal stands out more than the tap. The partly open door is a plain slab and the grip text is small. In 959 the beam brings out the door frame and small highlights on the figure, but the body still resembles a narrow post. As the turn continues the words cross the lit frame, not the figure. At phone size the distant shape is hard to pick out. In 960 the long limbs pass across the left side of the opening. In the last catch image a large, featureless pale head fills most of each eye. This is a stand-in, not the approved creature.

Each band is a complete gameplay stereo pair enlarged twice with labels outside the image. The independent reconstruction matches all nine. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop edit, 26 s at 960 × 540 and 30 fps. Flashing light at 13–14.5 s. It is not footage of these VR runs.

## Next playable check

STATED goal: continuous stick movement and a visible enemy. Keep the missed warning samples open. The measurement does not justify brightening a screenshot, changing patrols or shortening a repair. The next rough task is [R504](../REQUESTS.md#L1044), the feedback on the last repair count. In [R499](lead-1015-key.md#the-last-quarter-second), the model could already be at the end of its turn with a quarter second left to earn. Check the actual Antiquities key in the compiled game. Compare releasing early with completing the job. Record the hand, drawn angle, prompt, signal, earned work and completion event. Compare a still retake with finishing the turn. Do not mix this with the separate late-display result or undo R410.

UNKNOWN: human recognition in motion, comfort, tracking and speed on a physical Quest, the current hosted revision and finish date. Keep R448, R495, the jar at 131, QA 14, QA 16 and QA 17 open. Provisional darkness 3. No quality round, approval, new public page, paid audio, game freeze or final render.

## Verification and recovery

MEASURED: [commands](../../FLOWS.md#a-sprint-and-a-flashlight-sweep). Same 130-file package, Chromium 159.0.8154.6, IWER 2.9.2 and SwiftShader in both visits. No failed or blocked requests, external asset fetches or page errors. 45 saved stereo views. The [two independent plays without rendering](../../tools/lib/stall-dash-replay.mjs) also started at the title and reached the real outcomes. The browser records and replays agreed on actions, movement, rule events, actor states and sound requests over the recorded intervals. Only analogue input values and position allow residuals below 0.00001.

| Replay | Packets matched | Rules matched | Input records identical | Max drift (m) | Repairs | Replay end |
| --- | --- | --- | --- | --- | --- | --- |
| No sweep | 654 | 1,559 | 1,340 | 0 | 3 | Dawn, 719.75 s |
| Sweep | 610 | 1,529 | 1,310 | 0 | 2 | Caught, 382 s |

Dawn belongs to the replay, not to the shorter browser recording. A renderer kept fixed for this comparison is not a measurement of GPU or headset performance. No change to the game, dependencies, config, references or quality clock allocation.

Keep the earlier [R502 evidence](lead-1018-tap-cover.md#verification-and-recovery), all visit and picture records, the six unrelated untracked JSON files and the full task log. Verify `out/work/ready401.qa` from the root. It excludes its own receipt and later work. Then check `jobs401.log`, the seal, tick, records, commit and push receipts, and `rec342.base`, `rec342.paths`, `rec342.tree` and `rec342.pushed`. Verified 70 receipts through 401markStatus, including 1 retained nonzero exit.

MEASURED: verified recovery of 24 detached JPEG inspection copies (5,653,398 bytes) from their committed bases and `prints401.json.gz`. Five scratch PNG streams (4,014,571 bytes) recovered exactly using the catalogue in `cache401`. The first 15 sets of immutable WebP encodings had 20 duplicates. Another seven pairs of identical WebPs were verified between the closed walk and sprint (share401b.json 05bf969fd21a341c01f600a1b3823ca9ed1c74e30b319fc15923b7dc90f67470). Do not edit through any link. The native Git pack held all 37 objects checked in `packdocs401.json`; verified the content and both hash sets after reclaiming redundant loose copies. No changes to refs. Keep the local tools, bases, metadata and payloads.

Use one lead slot with the reserve. To verify the detached copies run `node out/work/prints401.mjs check 7744bde72a863d405d040ec084a280083ba0937d5a25e91f4329628af4443cbc`. For one missing copy only, substitute `restore` and append the exact path from `list[].p` in the decompressed catalogue as the third argument. For the PNGs use `node out/work/cache401.mjs check 298fc1d1f4712c37a3288e822c07d593080e8852171d194fd582840a73f3445f`; for a single restoration substitute `restore` and append the exact catalogue ID. The first shared set is checked with `node out/work/share401.mjs check 9d3b07b96ef7f5979a50945e881c58514496df267ed620bdbd2d04c4868f9e2a`. For the second set use `node out/work/share401b.mjs check 05bf969fd21a341c01f600a1b3823ca9ed1c74e30b319fc15923b7dc90f67470`. Both sharing tools take `split` in place of `check` to restore independent copies after verifying the space and hashes.

| Local visit | Encoded visit | Pre-encoding observations |
| --- | --- | --- |
| dash401-sprint | `30120b7769828aa8e0908bef45fde95fee8c4d2c15668f156333927e711357c7` | `56d92ee860a97167d333ec6e908f2689802a443384435ae006fd0b548f20546f` |
| dash401-beam | `d3db0d6ef27de380e02c0e626245cb550c0ef1256d8bf70ffd4713565c934703` | `786cf815a99bb0d1b04de6f457561532a2d30c85629e1fc25df004a96453858a` |

| Item | Identifier |
| --- | --- |
| Previous records | `33691d6b13c47d6b5c33f9f8e8bb41366931a072` |
| Previous records tree | `450aa1fdaf8951da87f965095484bb3a8c4264bd` |
| Game | `7a089a16c0e757d29a39eb2f8df902109ee341c2` |
| Game tree | `0bc1631a963eab7b72b0033f3c5aec4b1aa43ccb` |
| VR input | `2e40cef0da7cde91e563dbc47ecaec2d97a5a763` |
| Package | `3c754cf641f01f39f820662708889a363dd4b06b80409726c59ea8774bbac95c` |
| Script | `10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Shared asset checks | `f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02` |
| No sweep: Program | `dee156b4a4770ffdd29f3a4030221a4b3df0f5ba9c54f2063425c2a21d76b753` |
| No sweep: Planned commands | `b149f53f9766eaef3fd0052b9e562b3c7b8ba37e544e5d7c8b447985e4b984df` |
| No sweep: Planned body inputs | `8ac8b124042540823415286e4d06f3e927ce87310a0d125155e049e597cc3a5a` |
| No sweep: Sent | `b149f53f9766eaef3fd0052b9e562b3c7b8ba37e544e5d7c8b447985e4b984df` |
| No sweep: Rule inputs | `ec38a925915bbc9a10aeafe5857d732f9983b037f9fcca03131f424e6528c8c7` |
| No sweep: Decisions | `e06ed660665a52971cb07ae3ab560e7f2b71d0591a9add2013cdc417a9adc873` |
| No sweep: Frames | `dcc4935b8455da5acc4addfb5e8bd0760a847c5d3d57f0a66a5d4675837b0356` |
| No sweep: Replay path | `480fa03565a69f537d9efaf7cf448477cc03d195ab3728cec8bc826f3f29a6c8` |
| Sweep: Program | `3e10a3b092e85838d47e4b77740f06dd848c0b79cc7e23cdcd3e4a1188f51399` |
| Sweep: Planned commands | `aa13848a0f3678185776c812c45020307178aa6da4ab819b61994b2f95b62be7` |
| Sweep: Planned body inputs | `8684165e29df98688a8b664f69f7a2befb3a4709c24339d863865ae39bfb69cc` |
| Sweep: Sent | `23f2219f2c2933a1614d601c73f93591fcce0643f22c2db3d4e6f695797d5f9a` |
| Sweep: Rule inputs | `61e66dd8a2a120baf644681d6d0d0592087ba79c96ee153f8068b9553f4726aa` |
| Sweep: Decisions | `423ea2bcbf1f55cd60a5beb4820feb16e3e5962ba2d0b99292eb9b91c67c625e` |
| Sweep: Frames | `63cf4b6949238ef75392cbe233a504fafc40ce824f545111e3d84664b05f683b` |
| Sweep: Replay path | `15c1e0343c0b2789ff0ec0ba852a4b34235bdae8201bc3f590de3a977c034825` |
| 401prior | `a0d30485971f0373575b468c869351f7a12f4db9353a730f52020e79520b7202` |
| 401printsCheck | `930ea0923186bc6e6e99b2d1fdd1da2a2c52d919af988dd2c40f2dbd10f8551d` |
| 401packCheck | `032abdf07f64fc368fe6c469c2b24d158cdb47b30200c99bbdae284c203b8740` |
| 401shareCheck | `14f6b68a31f02bd8909866e45db90ec803101f41183e15ca4d53bc095b48d0e0` |
| 401linksCheck | `97bec78cdab6d77d22f88d3a3cf7275d36a4d879fc88768260a95bb600009d56` |
| 401recordsCheck | `ab5cee26355572ec93a0d45113c5596364ab8d80e503ef50821f18cf5817cd32` |
| 401previewProof | `b9aa3494f3fb112151f092237ecbb23f786b80e435a71f595f22472a339e5aea` |
| 401plans | `f1f7838b38744dcadfa83878fde14ae0a1dfd621fb13cabd898387983d65c189` |
| 401programs | `ecdb8cd6a0edc727c63672141dcc848ad2ca70452baa2cc2bd398be6c36b7776` |
| 401firstPlay | `53fdf73c60189ef7842efb29864d0313e81a56f400f3b7268904b9442480014b` |
| 401sightLine | `7eba5b7cbed3d14bc57fe3dd436d3b0973d6ad2237ebdacc0b96ac5fd8a37127` |
| 401xrSprint | `b597ac210bf254dfc6bc097c21e9d2653860dc1e58c933e1125489bf0647b065` |
| 401xrBeam | `c157ffc8fd81ac96c50f3c133fd275ef6012cfd33fc5f897233b03b657dd0d6f` |
| 401sprintRead | `b14255b9783b2d5d60005a69640847ed73d5fa595b102f68a7c9641fd8162e8f` |
| 401beamRead | `75a368acaf74247ab47866c337462d4b5ad5820e2f6b79558fa5d622129f0230` |
| 401eyesSprint | `81329def35fb1757fe5487c240f8c6e97f343d1d2fcf4e72a46708097937686d` |
| 401eyesBeam | `df5954d0765152b331b43ceb9c32cd3e8925c48425954ef469e3e979a39d2afe` |
| 401meterRepeat | `eacfca609af6275322b88b8f90d98e4ada3a482312f0e9a7fdf24c81d65b29a7` |
| 401meterBytes | `0ceecaca412f7c6e7b861e5419c89b9285c537bab6ecf1ef13ccce76ac43dea8` |
| 401regripWalk | `9a69ec2329d1cc42daee5e3e0a11122fa734ca889e5cbef8e38f59dff0084e78` |
| 401aligned | `0abbc736eb79c3193781025eb1e86977b21e4c687c5192b005f66808353c1299` |
| 401paired | `5ede784f5f2a7ed95cd7578c80be38fb8a20f66c44a38a7a2fc0b6e67dbcd96e` |
| 401optics | `51b7d18432d7b7493665e4c9667b5344fb3b04a1a3c12a0a26a76953ad9ac1c7` |
| 401sameOrigin | `59fd90155d4640fbd38be3c4c19f88dd3c987d699a62139855ff23d7077a1f6f` |
| 401sheets | `942742d835fa32db77237b15b8c8a36a4f7da92dec897abb2b81f8ebbda9f6bb` |
| 401rebuild | `5f58f796daa80a768a42359a599d25066492621a48a7f32129455b5096134bb1` |
| 401copyChecked | `b849c76871a2085115a4f04d1a7a01c307660b308c9d3b6af3c356cb24f2c9e7` |
| 401sent | `1ff98ca14aa65260667daec6e80b7fc3eca7300e4349b7df051dc55dddee854f` |
| 401delivered | `2d7b57ac0a98c61be42af8094a3c170465c8e826224364021ea20b177c2083e6` |
| cover400-turn/visit.json.gz | `226a4ba2dd8239f044cb12a09f2e495d39a67a78909a6fbbdac941fea0cc6a03` |
| cover400-retake/visit.json.gz | `ab5cb9222eb4f419b9b7d771799172e12122dfb2034e4a0c0ba4531966535413` |
| packdocs401.json | `43fa33b0f121236eaf4322d86cbfc1eee8888cf75eb80e36042f94f09b03b310` |
| share401.json | `9d3b07b96ef7f5979a50945e881c58514496df267ed620bdbd2d04c4868f9e2a` |
| share401b.json | `05bf969fd21a341c01f600a1b3823ca9ed1c74e30b319fc15923b7dc90f67470` |
| prints401.json.gz | `7744bde72a863d405d040ec084a280083ba0937d5a25e91f4329628af4443cbc` |
| cache401/catalog.json | `298fc1d1f4712c37a3288e822c07d593080e8852171d194fd582840a73f3445f` |
| Picture 958 | `919ba814419ee76a0046b179f416241cb4236233fdf06d6e8f078cb96bdc96bb` |
| Picture 958 RGB | `f10259db5d88ff3cf83dda02fec96a5bc667d206c586755a5ee897c9af93473c` |
| Sent 958 | `9b0f0dd6fab3779467162b9998d3c4e633af5d14c5694c2b88fcdb8fae1365ef` |
| Picture 959 | `dbb054274ac3ac196eab91876475897b5156837dfa7f80faeeace29f12cb148f` |
| Picture 959 RGB | `a4f96388cd9686702de8f4647d133e9827763b08b2278882460fe38fb0581c1c` |
| Sent 959 | `c4d4d9eb3cf46b643b36e0c45e64535f560f1efd074cdd4a4fed670bd5d61e02` |
| Picture 960 | `a6891aad7e10251c6d2c0cf94c746118e8206fe3e328f154ba426c6e72c88649` |
| Picture 960 RGB | `fdb8b70d388aebf00400984e923d356366ed5aa15427b05f35d799019217383d` |
| Sent 960 | `11d90c1db5eadd8c5f6056819f7405e96c88a2e6b3dd475842f4510462ef7b7a` |
| Preceding list | `4b811327d0d675ac14db7fea98ec2c719b890a7c6b6dfccc21da6dee73f771ec` |
| Picture record | `d4a92d3db5a97b1e45651ebf23c170ca3cb60ddb50bb7e84607d0d5f71656cf3` |
| Preview record | `aa0939a90198d709cd1e162364c80ad6d2cf6b245dd4f530a6b30c12cd63c078` |
| Verification list | `6be24e8a47bf854c883330d1a5cef4608928a79f2cbd69d4ea25043b9513521f` |
