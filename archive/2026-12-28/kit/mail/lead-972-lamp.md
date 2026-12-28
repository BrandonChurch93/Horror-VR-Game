# The Lamplighter takes its last head turn into the next night

Dec 19, 2026 · Lead 972 · Rough Phase 5 · [R474](../REQUESTS.md#L936) · [Replay instructions](../../FLOWS.md#the-lamplighter-after-a-restart)

## What the guard sees

MEASURED on the [playable version](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5937b417e4769abcd874ab5172afaf8dadc2c922): after a loss, the Lamplighter comes around the van with its bulb hanging to the side. That changes both the silhouette and where its light falls in the Loading dock. The skull moves much less than the bulb. The jaw is in the same position relative to the skull.

These three pictures are from the **original** game. In the pairs, the left side is a second night after a loss and the right is a fresh page starting on the same seed. Neither side is a proposed fix.

- [808 · Waking beside the van](../../deliver/Horror%20VR%20Game%20-%20808%20-%20Lamplighter%20waking%20beside%20the%20van%20after%20a%20restart%20and%20in%20a%20fresh%20game%20-%201280x2076.jpg). The top frame shows the light on the floor one second after waking. The pairs show the wake and a second later, each at four times size. At wake there is no complete amber disk in view.
- [809 · The same chase in the dark](../../deliver/Horror%20VR%20Game%20-%20809%20-%20Lamplighter%20head%20and%20bulb%20during%20the%20same%20chase%20with%20the%20flashlight%20off%20-%201280x2076.jpg). Follow the stalk from the face down to the bulb. The bottom pair is 16 body steps before the catch. The enlargement doubles distances. The measured displacement of 34.350093 pixels is in the original view, not in the enlargement.
- [810 · Flashlight and impact](../../deliver/Horror%20VR%20Game%20-%20810%20-%20Flashlight%20back%20on%20and%20the%20second%20Lamplighter%20catch%20at%20the%20Loading%20dock%20-%201280x1600.jpg). The bulb is partly out of frame as the flashlight returns. The bottom frame shows full reach. The blunt head and rectangular mouth are stand-ins. This is not a finished creature or film shot.

The [sheet builder](../../tools/lib/lamp-restart-pictures.mjs) recreated all three JPGs byte for byte. A separate reader compared the 12 panels to the original lossless images, including their exact positions, enlargements, light states and steps. Checked the complete pictures, four full-width sections of each and their 390-pixel layouts. Rechecked the decoded RGB after sharing. The files in the repo are the original exports, not re-encoded attachment copies.

## Two losses and one fresh start

MEASURED: the guard walked 55.2 m from the Security office to the Loading dock. Seed 11 ended in a Lamplighter loss at 56.5 seconds. Contact was at +27, black at +84 and the title at +180. The report said 12:28 AM. A new Enter press at step 3,573 started Night 2 on seed 12. A separate page on seed 12 remained on the title for the first 3,573 steps, then took the identical walk. The two seed 12 plays had the same inputs and the same two flashlight-off intervals. No reload of the first page, held key, forced wake, teleport or change to the rules.

Each walk covers 3,391 body inputs and 227 rule updates. The two pages matched on 401 scheduled display updates in addition to the two initial pictures. Full-size samples are 1280 × 720. The intermediate views are smaller. This is Chromium 159.0.8154.6 with SwiftShader on flat Quest graphics, not a headset or a performance test. Sound output was off. The [visit reader](../../tools/lib/lamp-restart-read.mjs) checks the cue requests, not what a person hears.

The original game retained two turns from the last visible pose: −0.061761 radians about Z on the middle neck link and +0.241489 radians about Y on the last one. At +83, +84 and +179 the values agree. The game announces the title before the reset. The old turns still appear on the drawn title and at the next press. They persist in all seven hidden samples, nine patrol samples and 90 chase samples. All 87 sampled catch poses agree again. The new lunge writes both turns. It is too late to correct the approach.

## What moved

MEASURED: 16 steps before the loss, the projected skull centre was 1.186807 pixels away from its fresh location. The bulb moved 75.997383 mm, shifting the projection by 34.350093 pixels and the light direction by 3.470863 degrees. The light target and intensity matched. A separate whole-screen colour count, without a model mask, found 2,210 amber pixels on the restart and 2,121 on the fresh page. Their horizontal ranges were 498–555 and 464–522 respectively. The projected centre is not the centre of a partly obscured disk.

The comparison counts even small colour changes. At one second after waking, 134,554 of the 135,785 changed pixels lie outside both projected creature silhouettes. That count is not a measure of visibility to a person. With the flashlight on, differences in the beam pattern and dust across pages are expected. Both use the seed from page load. Compare lit pictures across releases on the same opening seed, not as a test of the restart in isolation.

The [individual-joint check](../../tools/lib/lamp-reset-release.mjs) replays the original local transforms under the saved camera. At step 3,375, resetting only the middle turn left the bulb 45.237402 pixels out. Resetting only the last left 9.921319. Resetting both aligned it at all 99 submitted approach samples. This reconstruction is not a substitute for running the new game.

## Isolated change

MEASURED: Night 202 adds two assignments to the stand-in reset in `src/creatures/standins.js`. It changes neither the guard nor the lens, mouth, light, walk or lunge. Its sole parent is [records 294](https://github.com/BrandonChurch93/Horror-VR-Game/commit/e1db57be943109a29bb7d0a9dcb4b63ab73f2580). The lead checked the bundle and one-file diff, then reconstructed the model from the three saved poses at +83, +84 and +179. All 27 local transforms matched the clean control at 106 samples after either one or two resets. The unchanged model reproduced the old mismatch. This initial check was on the CPU.

The isolated production game was compiled separately. All 128 companion files match the current release. Only the generated script and HTML differ. The [pins](../../tools/lib/comfort-release.mjs) keep the two packages distinct.

## What the correction changes on screen

MEASURED: the original failed seven of the nine [restart conditions](../../tools/lib/lamp-restart-check.mjs). It passed the catch itself and the empty view before the Lamplighter woke. The isolated version passed all nine. Both turns were neutral at the first drawn title, before the new press, at the wake and through the chase. The two runs agreed at all 193 sampled poses, including the 87 catch samples. The positions of the head, jaw and bulb, as well as the lamp direction, matched the fresh control on all 99 visible approach samples.

Each row compares the entire restarted view with the fresh view from that same version. The guard's flashlight is off. The Lamplighter lights the dock from step 3,001 onward.

| Body step | What is happening | Different pixels, original | Different pixels, trial | Original bulb shift, pixels |
| ---: | --- | ---: | ---: | ---: |
| 3,000 | Before waking | 0 | 0 | Hidden |
| 3,001 | Waking at the van | 65,295 | 0 | 2.928084 |
| 3,061 | One second later | 135,785 | 0 | 6.090154 |
| 3,346 | Closing in | 123,009 | 0 | 13.432586 |
| 3,361 | 30 steps before loss | 51,780 | 0 | 20.273058 |
| 3,375 | 16 steps before loss | 16,893 | 0 | 34.350093 |

In the [comparison across versions](../../tools/lib/lamp-reset-release.mjs), the fresh-page pictures matched on all 14 screens. On the page with two nights, only the nine pictures of the second approach changed. Those nine include four with the flashlight on. The four first-night pictures, the empty dock before waking, and the four pictures from the second catch through black matched exactly. All four visits served 119 local responses apiece. The same steps, controls, reports and cuts held throughout. No browser or request errors were recorded.

The dark pictures also matched the fresh control from the other version. This matters because even two equally wrong images can match each other. The [original case](../../tools/lib/lamp-restart-route.mjs) must keep failing its strict test or the comparison no longer proves the fix.

## Reproduction record

| Input or result | Git ID or SHA-256 |
| --- | --- |
| Current playable game | `5937b417e4769abcd874ab5172afaf8dadc2c922` |
| Current restart visit | `72cb072d21d93d437e984927967014861a6213bc01b909f7c9272c4d1151d30c` |
| Current fresh visit | `b5964899c64f0ce8a6a9683ee86f1ae3e0b7029f759c26149ffa8884b2a412c7` |
| Current paired replay | `24e1cbbe6dae026f27321f1422d9c15d1663fb9234940b883a3887ba3182fab6` |
| Pictures 808–810 record | `555763ce75b18b12e18dc3ea377e14aac57e71c662f251a40d2cba8808b326de` |
| Joint substitutions | `c4cdfc61b83b31a9ec330fac1f7a14d800cb20662bc70a9e176c070bdfb91ddc` |
| Night 202 bundle | `d60dfd1796a25179b77dd111374b0151b3a96aff40076c1ba9e6048c9c39e44f` |
| Model replay | `095b04d18b0e36e9527270bf04dda59ac628830778f202d96fc2ba1dc16fa90e` |
| Isolated commit | `0cf0e573647b6b3b2fb67d141708b6f7a016b5af` |
| Isolated tree | `703b3d5dfea170b218a4f70c751a8f2d21b143ca` |
| Production manifest | `ce282e7051338a0036165b38f8371af15a2b173c443376d676ac9d29c35b727a` |
| Isolated restart visit | `c4a21cbe9a11d39375287b8868f8c61d2f970c7a356f5caa0584fe24e2a5429c` |
| Isolated fresh visit | `8544f1454c55c9e9205792704a227bef54197ed2ebd09685d77a0e5f5bf30dfb` |
| Isolated paired replay | `54b79c1252006ec64677b240b63c1e43db91f5b77fb21678680e1fb16c1f89b7` |
| Four-visit comparison | `bbefe98af55409673ff29b2e09c90d56890f02a63e069b43113c73752ec84837` |
| Nine catch motions and 14 interruptions | `858fa4d4af36a11cf1b4a26dfb203b9d8eb4a29d45c891c214ae03910cf1f0b7` |
| Balance with paths computed on demand | `db5d7f88f0e2edb308f8f1d46b0868982aef2ae35456ea908920b0197a938f2c` |
| Combined eye clearance comparisons | `5fd6646736cc8135fa000a3ebb9b70bed562c2c6ecc93ff35d28c87f50ed39e6` |
| Statue restart visit on the isolated version | `dbf644f4bdb742fc960e2ab988c318227cc201a94a4bf0d1e6507e6f3a24e94c` |
| Statue fresh visit on the isolated version | `064ba78174d393b520318603834768040012fd2c882881c2ebd258f2cb449327` |
| Statue paired replay | `af9b7097e5d3a942a5a06bb491cbeaa670844f853ac7d93051ca6a00fa6a2ccc` |
| Statue comparison, both visits and reaches | `21f2b92accc1a5488488206ec3180e0667be71f1bb374ef2f78f40828b873ace` |
| Security office client image | `723c165e0090fda59596ab3e63f86359e98b5167bc3523afeb12b32fc5bc163c` |
| Film order and fresh-page check | `e2a374c62e68965ee1e426899a3ce9d40c1b8760ac913931d7bf80e764980000` |

## Checks on the other catches

MEASURED: the [model comparison](../../tools/lib/statue-reset-control.mjs) replayed 84 catch steps for each of nine seeds. The Statue used 5, 8 and 9, the Lamplighter 7, 11 and 12, the Listener 4, 6 and 10. The trial changed none of these movements. Each creature still has only one distinct catch movement, not the three wanted for the finished game.

Of 14 interruptions, 12 left a neck turn in the old model for all 60 steps after the reset. The two trials interrupted before the first turn were already neutral. The new model left zero stale turns and kept the same jaw. The original pair of games still reproduces the 12 failures. This is a check on the test itself.

MEASURED: the two [eye clearance sweeps](../../tools/eyeclear.mjs) match the previous game byte for byte. Each covers 28 parts. The first uses eye heights of 1.20, 1.62, 1.70 and 1.95 m, the second only 1.62 and 1.70 m. Both use four starting distances, five warm-up lengths and half-step samples. The closest parts in the first sweep were the Statue head at 89 mm, the Lamplighter stalk at 101 mm and the Listener mouth at 108 mm. Passing the 50 mm limit tells us nothing about whether a head is visible during the approach.

MEASURED: [balance](../../tools/balance.mjs) ran 1,500 seeds for each of three player styles with no optional route cache. The complete outcome counts matched. Wins were 4.7% for careless play, 54.7% for average and 71.2% for careful. These are simulated results, not a measure of how often a person wins.

MEASURED: I repeated the [Statue restart](../../tools/lib/statue-restart-live.mjs) on the isolated game. The first page lost on seed 5, then played seed 6. The second page started clean on seed 6. Each seed 6 route had 17,851 inputs and 1,191 rule updates and ended at 2:28 AM. Both pages followed the same 481 scheduled display changes as the accepted game. All five checks passed. No joint carried over. The 13 images from the two-night page and 10 from the clean page matched their Night 201 counterparts byte for byte. The unlit view at nine seconds still matches across all four visits.

The [hand check](../../tools/lib/statue-reset-release.mjs) compared all 84 visible steps of the first Statue catch and the start, contact and last visible step of the second. Both hands advanced 0.243742 m relative to the shoulders by contact. The nearest measured sleeve or hand point stayed 0.286271 m beyond the camera's near plane. Both hands were visible in all 35 full-reach samples of the first catch. The two reach histories matched the accepted game exactly.

## Startup and camera checks

MEASURED: the general browser game client entered the Security office on seed 1. The local test wrapper added the client's two callbacks to the entry page. The game script still matched the compiled package and all 119 local requests succeeded. The recorded state at 12:05 AM shows the guard standing still with the flashlight on and tablet down. I checked the entire 1280 × 720 image: the beam frames the doorway and a lit sculpture is visible through it. This confirms startup, not a pixel comparison at a fixed game step.

MEASURED: the [Film check](../../tools/determinism.mjs) sampled the Sculpture court sweep at 960 × 540. At frames 0, 45, 123, 240 and 359, forward order, reverse order and a fresh page produced identical hashes. All five also matched Night 201. The 24 local Film textures matched the earlier set and were removed from the test distribution afterward. The 130 game files were checked again. This is a repeatability test, not a new trailer, a final render or an assessment of motion by eye.

## Decision

Keep Night 201 in the playable game. Night 202 is worth testing further: it corrects the second approach without moving the player, changing when the Lamplighter wakes or changing the lunge. The four Loading dock visits alone cannot show whether the usual standing and crouching catches still look the same on desktop and in each eye. The change is not merged or deployed. The pictures in this report show why the fix matters, not a new public version.

## Next check

1. Verify the records push and the two saved production packages again. Keep the trial separate. Match the bundle, commit, parent, tree, source line and served files to the [record](#reproduction-record). Require the old strict failure, the new strict pass and the four-visit result. Do not recreate a visit over an existing one.
2. Run the production browser smoke test, then the [standing and crouching controls](../../FLOWS.md#the-lamplighter-after-a-restart) on Night 202. Start with the ordinary seed 7 walk, on flat Quest graphics, desktop and emulated stereo. Compare all 18 saved pictures, including the mouth opening. Repeat the sprint, stop and crouch on the same three settings. Compare both eyes separately. Check the return to title, not just the moment of contact.
3. Require the corrected jaw and crouch clearance to hold. R476 is different: the head still leaves the frame just before the catch. Preserve the observations at −4 and −1 rather than silently dropping them or claiming this reset fixes them. No fourth jaw or approach trial. Merge only the verified Night change if the controls and project gate pass. Otherwise keep the working build and record the first difference.

STATED by Night: the Listener may keep a neck turn after a loss. UNKNOWN in the game. Check it separately with a real restart and a clean control on the same second seed. Do not include a Listener edit in the Lamplighter change. Physical Quest performance, comfort and the final creature appearance remain UNKNOWN.
