# The Antiquities key: turn until the case light is green

Dec 21, 2026, 1:34:30 AM MT. Lead 1021, job 403. Rough Phase 5, [R505](../REQUESTS.md#L1048). MEASURED on the [tested merge](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b1be97053a753ba9d32fc46be25fbeccf928e597) in local Quest 3 emulation. This is not a change to the hosted preview, a test on hardware or approval for a release.

## What to do

Use the hand that is not holding the flashlight. Swing the case door shut, let go, grip the key and turn it counterclockwise. If it looks fully turned but the case light is still blinking red, grip it again and turn farther. Squeezing without turning does not finish the job.

MEASURED: while the case door is open the VR instruction is still “Swing the case door shut and turn the key”. After six quarter-second counts of door work it changes to **“Turn the key until the light is green”**. The countdown still shows the time left on the whole job. At completion the words disappear. The [VR guide](../../src/xr/HOW-TO-PLAY-IN-VR.md) and the two [input](../../src/game/input.js) and [body](../../src/game/body.js) files are the entire game change. The new wording depends on credited work, not the angle of a model or a fresh squeeze.

## Same chase and hands

MEASURED: replayed both [R504 visits](lead-1020-case-signal.md#the-last-turn) on the new compiled game. Each began on the title, then in the office. The jar left the hand at 32.75 s. The Listener started hunting at 33.25 s, the case fault appeared at 35.75 s, the guard hid at 39.25 s and the Listener gave up at 46.75 s. The guard left the cupboard at 53.25 s and sneaked to Antiquities. No forced catch, teleport to the case, enemy relocation or change to visibility.

| Grip | First green | Body step | Red / dim / green checks | Stereo changes / identical |
| --- | --- | --- | --- | --- |
| Early release | 122 s | 7,321 | 6 / 4 / 3 | 10 / 3 |
| Full turn | 118.75 s | 7,126 | 3 / 0 / 10 | 3 / 10 |

The only difference between the two controller programs was the left grip at steps 7,112 through 7,125. Both keys reached 90° at 118.75 s. Letting go one count early left 2.75 of 3 seconds credited and “0.3 s” on the board. Taking the key again and holding still for 0.75 s earned nothing. Turning the wrist another 14° completed the repair at 122 s. Holding through the original turn completed it at 118.75 s. In both tests the green lens in both eyes, the single completion event and the single request for a repair sound agreed. Audio output was off.

MEASURED: compared each path with its own previous recording, not with the other grip. Controller data, all 497 rule decisions per visit, work, events, room, camera, light and chase matched. Each visit contained 516 input packets and 7,444 body steps. Recorded hand representations at the first title sample (previous → current): early release: gloves → blocks; full turn: blocks → blocks. Only the two documented load states were allowed. The title images matched, and the gloves had loaded by the second sample in all four visits.

## Where the words changed

MEASURED: the [separate controller replay](../../tools/lib/case-green-replay.mjs) found the change at body step 7,021 on both routes. The first sampled browser display was step 7,023, not 7,021. Each replay observed 7,351 body steps. The hand movements, work and numerical differences relative to the recorded controls matched the earlier independent comparison. This is not a claim of bit-identical tracking between a fixture and the browser.

| Path | New words in replay | First / last changed display steps | Changed / unchanged display samples | First clear step |
| --- | --- | --- | --- | --- |
| Early release | 300 steps | 7,023 / 7,320 | 65 / 451 | 7,321 |
| Full turn | 105 steps | 7,023 / 7,125 | 24 / 492 | 7,126 |

Matched each old and new pair in both eyes. At every saved stereo checkpoint where the wording differed, all changed pixels were within the projected instruction board. The remaining checkpoint images were identical. At the sampled board positions the words fit at their original size. A fit inside the board does not mean the picture behind it is clear.

MEASURED: compared the [input tables](../../tools/lib/case-green-inputs.mjs) at every unfinished quarter second, over all 12 jobs and 10 control variants. 2,040 cases, 12 changed strings: only the six counts for each VR glove after the door. Keyboard, drag, trigger and custom cases matched. Both assignments were checked in the input test; the recorded turns used the left glove and a right-hand flashlight. The test stand points were never used to start the two compiled visits.

STATED by the Night owner: the extra repair test placed a body at the case to check counts. STATED by the VR owner: the guide review was a reading of the checks, not a headset run. Keep the original tests of the first door instruction. The [earlier key reader](../../tools/lib/case-key-read.mjs) and the R504 controls retain their original game and word expectations. Use the [new checks](../../FLOWS.md#when-to-stop-turning-the-antiquities-key-in-vr) for this change.

## Camera 1 is still obstructed

MEASURED: at 120 s in both visits the same tablet pose showed Camera 1, Lobby. In the interrupted case it still listed the open case. In the completed case there was no repair on the list. Both the old and new instructions crossed the camera information. The old and new locked views matched.

| Eye | Fixed strip, x and y | Tablet text pixels | Overlapping before | Overlapping now | After lock |
| --- | --- | --- | --- | --- | --- |
| left | 94–176, 165–168 | 85 | 39 | 37 | 0 |
| right | 66–148, 165–168 | 85 | 28 | 27 | 0 |

The [strip measurement](../../tools/lib/case-finish-signal.mjs) counts positions occupied by cream prompt pixels in the unfinished view and by greenish tablet text in the matched locked view. It uses the same camera line, not the different repair line. The locked control and second look each had zero cream pixels there. UNKNOWN: whether a person could read either line while moving. This is a failed separation check under [R506](../REQUESTS.md#L1049), not a readability score or a correction to the tablet.

### What happens as the tablet goes down

MEASURED: closing the tablet clears its live data before the screen has left the player's view. On both paths, before and after the wording change, the first close was step 7,204 and the second was 7,399. On each of those displays all four screen corners still projected inside each eye. At the next five samples the tablet model was still enabled, with a corner outside each image. The first samples with the model off were 7,230 and 7,444. Those are sampled states, not the exact disappearance times. The [tablet code](../../src/game/tablet.js) eases the screen down while the [headset check](../../src/xr/index.js) projects the corners.

MEASURED: with the repair unfinished, the instruction and “0.3 s” remained through the first close. The only saved stereo views within the two tablet windows were 7,203 and 7,398. The [transition check](../../tools/lib/case-green-read.mjs) uses recorded geometry on the other displays. UNKNOWN: how many letters cross the camera during the lift and return. Do not count a cleared data field as a clear picture.

MEASURED separately: the same tablet component, stepped without a renderer, kept its last camera and repair lines on its texture for all 16 steps of the return. After 31 steps up, the model switched off at 7,220 and 7,415 in this test. It used each controller packet's final clock label and counted drawing calls. It did not produce any extra headset pictures. Use both sides of those boundaries in the next comparison.

## What the pictures show

- [964](../../deliver/Horror%20VR%20Game%20-%20964%20-%20The%20Antiquities%20key%20instruction%20before%20and%20now%20as%20the%20left%20glove%20turns%20it%20in%20emulated%20VR%20-%201280x2100.jpg): identical wrist positions before and after the wording change, then the last count left. 1280 × 2100.
- [965](../../deliver/Horror%20VR%20Game%20-%20965%20-%20The%20red%20signal%20after%20letting%20go%20and%20two%20ways%20to%20finish%20the%20key%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): red after an early release, green after the full turn and green after taking the key again. 1280 × 2100.
- [966](../../deliver/Horror%20VR%20Game%20-%20966%20-%20Camera%201%20under%20the%20old%20and%20new%20repair%20text%20and%20after%20the%20case%20locks%20in%20emulated%20VR%20-%201280x2100.jpg): Camera 1 at 120 s, before and after the wording change, then clear on the finished route. 1280 × 2100.

MEASURED: each row is the entire original moving display, two eyes side by side, doubled by nearest neighbour. Titles sit outside the views. No masks, correction to brightness or generated replacements. In 964 the old and new instructions each wrap over two sloping lines. The red glow washes across the lower door and the glove, making the key itself hard to distinguish. In 965 the light on the left remains visible when the glove covers much of the light by the key. The room outside the beam is very dark. In 966 the camera buttons sit above the picture, but both versions of the large instruction cross the small green writing at its foot. After the repair the writing is unobstructed, though still too small to read reliably in the phone view.

[Preview 06](lead-991-night.md#preview-06) remains the latest finished desktop cut. Silent, 26 seconds, 960 × 540, 30 fps. Flashing light at 13–14.5 s. Same video payload and packet timing, not a new render and not a demonstration of R505.

## Next playable check

Keep the lock feedback. Check [R506](../REQUESTS.md#L1049) while raising, looking at and lowering the real tablet. Compare the unfinished case with the locked case and with one matched view without the instruction, retaining the exact timer and job state. Separate the camera picture, camera numbers, repair list and countdown. Preserve all ordinary prompts when the tablet is down.

Use the actual one-hand Storage wheel with the flashlight in the other hand. Test both assignments. [Picture 627](../../FLOWS.md#reproduce-the-pictures-from-the-corrected-trial) shows the feed at 5.5 s left and after the repair. Those are different moments, not an isolated test of the words. Keep a matched instant for each comparison and check [the cloakroom refusal](lead-896-headset-warning.md#what-changed), including its original expiry.

Do not repeat the [rejected sideways move](lead-911-direct-visibility.md), place words across a creature, read enemy positions to choose a layout, shrink the view, delete instructions or change repair credit to pass. Keep [R499 late displays](lead-1015-key.md#one-late-picture), [R503 warning visibility](lead-1019-stall-dash.md#what-the-guard-could-see), R410, R448, R495, R501 and QA 14, QA 16 and QA 17 open where they were open. Recognition, comfort and performance on a physical Quest remain UNKNOWN.

## Verification and recovery

MEASURED: separate serial Chromium 159.0.8154.6 launches using IWER 2.9.2, a Quest 3 profile, SwiftShader and 320 × 320 per eye. The same 130-file package served both routes. 121 responses per visit; no failed or blocked requests, game errors or mismatches between moving pictures and saved samples. Same renderer as the previous comparison, not a cloud GPU benchmark. Gate and smoke passed. All five Film control frames matched the prior court sweep, including reversed order and a new page. The standard client started in the Security office with the flashlight on.

MEASURED: 71 altered cases rejected on copies only (early: 35; full: 33; pair: 3). These included false green, a changed chase, one stale eye, missing words, a wrong time even when all text fields agreed, and a sound request removed. In addition to the original 65 checks, each grip had three tests at the first close: a stale list, an instantly missing tablet and a right corner incorrectly outside the image. No failure was counted as a passing recording. MEASURED: 403prior exit 1 (b5d2a6c308134e9c2b23e929c8be3cdbbe725aa277c14c6fd4d02ee885f4b084). The old lists point to twelve local copies archived in job 402. Checked the original hashes by reconstruction and every other list entry in place. MEASURED: 403recordsCheck exit 2 (eba383f1179f98ca9963ee473c909b1fbe520200c22417ad58df065500f267c5). A shell quoting error interrupted the replacement check. 403previous passed, including the 77 previous receipts, four previous failures, both owner bundles, the game, build and GitHub.

The two owners branched from 69f450cf7de924c4b02e6fea7e49b4a15c00d0fd. The lead tested the exact three-file merge with the later R504 records as first parent before advancing build. No change to rules, scene data, camera framing or the test thresholds. Keep the originals and [run the comparison](../../FLOWS.md#when-to-stop-turning-the-antiquities-key-in-vr) without repeating an intact recording. Local recordings are not included in a fresh clone.

| Local folder under out/work | Encoded visit | Observations |
| --- | --- | --- |
| `trial403/out/work/green403-early` | `c2b3a62d4c7d54365b3bc77f3348314a329ffca91d983d188c8fc9495ae1cd4b` | `52dcfa494d191eeec8c4b2a37fcf59e28bd481c6306c17be9088c4d5f9934cfa` |
| `trial403/out/work/green403-full` | `80887741216a0cfe30794dac9cea0e4438801e0f287ecbe035e3ecb2bdb08cc6` | `c1a1c6a301048847e51c5b4de36e80662402984ea333a27bfe0b4e4145b022ee` |

Storage: Verified 17 duplicate scratch screenshots across 16 sets before linking identical copies. All names retained, 10,316 KiB recovered. Use `node out/work/photos403.mjs check 447436e8671d032e5676f06c6a6898d4d988c2e876b9e519fe9d5f0c223264d1` in the lead slot, or `split` in place of `check` for a detached historical audit. Keep the [previous detached-copy recovery](lead-1020-case-signal.md#verification-and-recovery) and the original delivery files. Never write through a shared inode. Check accepted403.qa and ready403.qa locally and compare with the identifiers here. The list hashes document evidence available on this machine, not a claim that these local paths exist on GitHub.

| Item | Identifier |
| --- | --- |
| Previous game | `7a089a16c0e757d29a39eb2f8df902109ee341c2` |
| Previous records | `36254ba4d211c23553589b999496140b3421df22` |
| Previous records tree | `91a7495619f4c97208b8075a65566949e3780745` |
| Night submission | `b6fad0d611135fbf919bd44a519ff3181f1271d3` |
| Guide submission | `b7d89daf323940c7c7cfaf6c443af747410e4b86` |
| Shared parent | `69f450cf7de924c4b02e6fea7e49b4a15c00d0fd` |
| Game | `b1be97053a753ba9d32fc46be25fbeccf928e597` |
| Game tree | `cd1297cef965642c455139a42060e31db1d864c0` |
| Manifest | `1c7bbaea0dda45f7d0e2fe73bda310708cf4197eaf3e370af3881bac77e3fa85` |
| Script | `d95652de75e95dc3abe84884b9253b5c0b785d05bbbb221e6cf4ac5ba7a8edd1` |
| Page | `96a8eb709f31bbe70eaf54acf3700729af7395d5eead25fb3b92fa40d15eb390` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Controller table | `da6bdb871ce880ca7259f20b524fb38157d16c2024fa831530621ac7bb535a93` |
| Old to new comparisons | `4ec4ac90ef20bb2ad7fc6d3f974608f960b5edc44c4c4cccff14ca6393d358e0` |
| Chase | `07c0789d35e4f6e0d00531a5584b393afbc9ac9e209931589c1a0a2e6aefd662` |
| Lens checks | `0d2a74af9534385969da611564faf4bfc66dff64f09dc6c784da2cd3978601ea` |
| Route | `da523e83dd349b18ec6ee2df613e44a73f7e214d863b3324fdd0ac6a9170d5ef` |
| Smoke | `c6e628f1d160ca0bd2333c7cf0939d6138a39f4c3a5d544ca7e0800acbd9b897` |
| Standard client | `fc6b7b61158ceeaec98516ee8b34cf000061d6fe7570e5e726e38d8f7b1e82d2` |
| Film report | `7e0f081772d0682d70483b08abadd7312ebffa72dae58a00ee84a86504271aee` |
| Early release: old | `53e91891a3e9b8be38d0888e85dea38f0ce961b2c0d619a29042ee4b0475b52c` |
| Early release: program | `66f4f19c153ff37b8bf175f02f56c68aa9a0e6ad4d66cfd54bbed50b598e6757` |
| Early release: controls | `a4d98fd262c1a0e7313b4e2c4358b9257ccf9f5b07d67e3e2ed998a913181e51` |
| Early release: hands | `3b3526e1c9a78130bf9885ba714c018f643780feff24986902e71876ef4f6d8a` |
| Early release: decisions | `ebc0673bb9ad826b857210a00ab80f2538c415c44ea3b335b4ad3d5889a4b10e` |
| Early release: displays | `44d254ff3282d3b73f735901528b97978e19ece364de1c619211d9b3d11bc360` |
| Early release: images | `638bc4e86d3dd65dfda89e254e571694c9475ab0d8d8594fefa91dc60f336d06` |
| Early release: fixture | `fef1adea6f0179708238c447f8462ac1639295395b63de68bd6a849bc6574a57` |
| Early release: words | `07e6523e286a96d9bed0b325fb6cac829b03c17652cc966a868688483f9c2c53` |
| Full turn: old | `69af20ce37b84f102c32346e6e20cc48f3b4195f48618f0bd76bad92a9879bcc` |
| Full turn: program | `09d8a2a87808365568489a27c38a5f0a3665789e1c20a1f791526bf9c94fa3d7` |
| Full turn: controls | `d70c915ab6f6eb7008f2a4641ab06c468130797875d9bc7275422d9abb5fdc0b` |
| Full turn: hands | `3b3526e1c9a78130bf9885ba714c018f643780feff24986902e71876ef4f6d8a` |
| Full turn: decisions | `7371cb1765008b4aa6a990f1f88803efe32b816bdddd406997f84305b317ecc0` |
| Full turn: displays | `9b2a42994025445e37b462a92508579c75417a5af0e21a6029b7d261fdbd5da7` |
| Full turn: images | `679ca3d67e2db0f76d1222e9843e9a2789136edfbf984bf965497cfae516e4cc` |
| Full turn: fixture | `b1d4e88742c98a6b391b176492a8bbd2ff2fbcdc384448b9cc710b34f243c49b` |
| Full turn: words | `7f12a4cf5bdcd1ffe9c98930b0f39e34b0d3bb3891fe22c07690b46cc52938a1` |
| 403prior | `b5d2a6c308134e9c2b23e929c8be3cdbbe725aa277c14c6fd4d02ee885f4b084` |
| 403recordsCheck | `eba383f1179f98ca9963ee473c909b1fbe520200c22417ad58df065500f267c5` |
| 403previous | `9a74480df6318cf1055e54af81e93d6a312c8e37ee96c27063cab935906030cf` |
| 403inputs | `0edafc28a43928c950eadf1ca994e0b3f88fb616f1daf948ce4e2715fc262ff5` |
| 403earlyCompare | `b83add9a419cfaa4fdafbd6e9017aecacc1bbd2a6150334f146934e5a74e5150` |
| 403paired | `e2e6b4df08e6bde634b2c2d88aa254bb7f3d396bcdb919815888627a9517f30c` |
| 403denied | `9d51864cf4fe5d33b2a32f1f73384a7046e4ee18d4b1a1766736ea0a487df036` |
| 403replayEarly | `a3f20d9480de8ba8c68dd0d78d13411ffd4f7fe62f2f73c6432005e3931103b3` |
| 403replayFull | `f4216f2b114020357e70d08008f01402e1f73723695a00b491b4f8e461975cd6` |
| 403aligned | `7675ac8db33ace4b6ffc031ab3603483a6b3cfeba8117d2b44163995c082cb5a` |
| 403promote | `3820a1483496efa38960c58e75a7507851a622b59b3fe4705a54975e84c6d205` |
| 403sheets | `352d8987a3fa541ec310a8d14accf16638f0f69b865b49074c81ff430b7a4017` |
| 403rebuild | `75fede761406838a6022d7e9e01aa15bbfde936a514ca6b4439cea5109a421ef` |
| 403sent | `c0c690e6b5600d5ec124794084488ea90099033703033d270e14f803ba5befaa` |
| 403delivered | `e0b5c1bdcd214f5ef0b2d4c066bb46c37f12be9678401948db284741c39b8d47` |
| 403sameOrigin | `922a348d55b7ae4b0dd49a004cc8f6bd468171aeb31cea4c682125fba01a53f8` |
| Picture 964 | `23ab418a1d4df480202eebb365286bf584c957ba16c1b450de1bd67723a87597` |
| Picture 964 RGB | `fe18ea7d3ac7cd94e93f34c64464028a94cf509ef42a5efbb4a93b8f46a36443` |
| Sent 964 | `44945442b01fac4c3f36747d3581c4c2c1bd3bfe3fc2eba046fc534cc730de80` |
| Picture 965 | `278b10d2163e8d7a62dffc6054a69aa26f774a444e1dfe5d375ad68bd80803f8` |
| Picture 965 RGB | `3e7a128bace94e82dbc4bcfaf6fcbd04d54b7d1c49a9e0c14c37caf9118fdbcd` |
| Sent 965 | `a0def4f11e4e19316b214f1fc04715f3a35ece69cc2a80b25934cb53cc1f8e66` |
| Picture 966 | `d1c4082aba05a296aa43da30f75f3d04aa3566b2441d2ffdd8cbed985fccb06b` |
| Picture 966 RGB | `4fce7ffd7a453eec3c0237cb7c0f9d85bae0494218420616710e8c67e51d6187` |
| Sent 966 | `e2a694db763817a2445d74f22c377281df51c2a192ae8965fb389c992eaab53f` |
| Picture record | `080c1eb3a3d35d54ca32a20d3724ad22ab04181e7c1d742a5fedd1dee20ecb0b` |
| Preview record | `426fbcb173d67bf6c4e0ab0a07f522c49515811416418cf168fb24dee54dc870` |
| Sent Preview 06 | `075a141a0550a34da412bba7942522412aed248de2ce21023cbc8396df4bd54f` |
| Previous verification list | `11e29018623aed72c87b52b6ea0ee0f80b6376cedff0b45ea85f0f28245209a9` |
| Accepted game list | `dc82e9ad0ed4155097510262a3ed253fc2598a52b6b81a1a7aff17ac3b739e95` |
| Status verification list | `442e35906eaf863b372a22af70d2df981eca67f67f587d3261dba6d97896aea6` |
