# When the Listener beats the guard to the sheets

Dec 24, 2026, 3:29:24 AM MT. Lead 1123. Rough Phase 5. [R658](../REQUESTS.md#L1309) on night 1180.

MEASURED in emulated WebXR: The Storage entry fade no longer dims the Listener stand-in after it catches the guard. The catch still starts at 143.5 s. The two builds match again at +13, and both eyes go black at +85. The guard never reaches cover on this attempt. At contact the Listener is outside both eyes. The fix neither turns the guard nor makes the creature visible through a wall.

## Pictures

Each row is a complete live pair of 640 × 640 eyes from one managed T4. Left eye on the left. Read down. The two labels name the old game and the tested change. No exposure adjustment, crop, outline or diagnostic redraw appears in a row.

- [1324, one tenth of a second after contact](../../deliver/Horror%20VR%20Game%20-%201324%20-%20Listener%20stand-in%20a%20tenth%20of%20a%20second%20into%20the%20Storage%20catch%20in%20emulated%20VR%20-%201280x1400.jpg): compare the first and second rows. Part of the body is visible. The head is still out of frame.
- [1325, two and three tenths after contact](../../deliver/Horror%20VR%20Game%20-%201325%20-%20Listener%20stand-in%20lunging%20through%20the%20Storage%20sheets%20in%20emulated%20VR%20-%201280x2100.jpg): the first two rows compare +12. The third is +18. At that point the old fade has already ended in both builds.
- [1326, the patrol through the opening](../../deliver/Horror%20VR%20Game%20-%201326%20-%20Watching%20the%20Listener%20stand-in%20leave%20Storage%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg): a different outcome. The guard made it inside. The head and body cross the opening, part of the body remains, then the Listener has passed behind the Workshop wall.

MEASURED by inspection: in 1324 the sheets and hands brighten, but the only part of the stand-in I can pick out is a pink sliver at the bottom by the left glove. In 1325 the pink blocks surround a small arc of the head at 0.20 s. The change there is subtle. At 0.30 s the featureless, pale head fills most of the lower view in both eyes. The face is not finished. The fade fix improves contrast, not how soon the creature enters the view.

In 1326 the dark figure passes low across the opening toward the light on the left. The remaining piece in the doorway on the middle row is hard to pick out. The last view is empty. The exit words remain legible, but the grip below them still reads as a plain grey bar. These are rough play views, not a final creature or lighting review.

MEASURED: checked the eight source pairs and captions against the lossless recording. Examined the three whole JPGs before sending. Verified the RGB of the three delivered copies independently of their file metadata. [Preview 06](lead-991-night.md#preview-06) is an existing, silent, different night. It is not a film of this change.

## How the catch starts

The [previous visit](lead-1122-refuge.md#two-steps-at-a-sneak) gets out of the Lobby cloakroom, repairs the burst pipe at 125.25 s and leaves the Storage wheel under pursuit. The wardrobe is boarded up. H4, the group of sheeted figures, is open. The [repeat](../../FLOWS.md#see-the-listener-during-an-interrupted-storage-entry) starts from the title every time. No saved game, direct change of the guard or the Listener, inserted use or catch, forced look, skipped repair or retiming.

MEASURED: walking from step 8324 made the Listener hunt again at 8325. A second grip at 8579 started entry at 8581. The last sampled entering frame before the catch was 8606. The guard moved 0.552593 m into the sheets and was still entering when caught at 8611. The last rules reading before that frame put the Listener 0.679478 m away. The night stays at 143.5 s while the lunge plays.

The old view was still fading up from entering the hiding place. In a successful entry this masks the turn toward the opening. The catch stops the guard in mid-entry and no such turn follows. At impact, five of the fade's eighteen steps had elapsed since the last sample. The remaining 13/18 was dimming the catch, including the first part the guard could actually see.

The [VR change](../../src/xr/index.js) keeps a second history of every cut except entering H4. It can shorten the visible fade only if the game already says caught, the catcher is the Listener and the guard is still entering H4. A simultaneous lift, seat change, other cut, body darkness or final blackout still applies. The separate H21 cloakroom correction remains in place. There is no general change to room light, controls, movement, catch timing or the AI.

## What reached each eye

MEASURED: these are counts of pixels in the submitted image whose absolute change in the sum of red, green and blue exceeded 9 when only the Listener was omitted. Body means the whole figure, including the head. Head counts use the intersection with the projected head mask. A pair is left / right. These are not two counts to add, and are not a measure of human recognition. The two fade columns include any final black. The first column counts simulation steps after contact at 60 per second, not headset frames.

| Age | Fade before | Fade now | Body before | Body now | Head before | Head now |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 0.722222 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 1 | 0.666667 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 2 | 0.611111 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 3 | 0.555556 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 4 | 0.5 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 5 | 0.444444 | 0 | 744 / 494 | 785 / 533 | 0 / 0 | 0 / 0 |
| 6 | 0.388889 | 0 | 2,301 / 1,777 | 2,322 / 1,789 | 0 / 0 | 0 / 0 |
| 7 | 0.333333 | 0 | 5,304 / 6,164 | 5,322 / 6,190 | 0 / 0 | 0 / 0 |
| 8 | 0.277778 | 0 | 15,271 / 15,147 | 15,421 / 15,313 | 0 / 0 | 0 / 0 |
| 9 | 0.222222 | 0 | 25,816 / 24,931 | 25,850 / 24,952 | 0 / 0 | 0 / 0 |
| 10 | 0.166667 | 0 | 39,120 / 37,520 | 39,253 / 37,622 | 0 / 0 | 0 / 0 |
| 11 | 0.111111 | 0 | 49,368 / 47,597 | 49,442 / 47,687 | 317 / 318 | 319 / 318 |
| 12 | 0.055556 | 0 | 58,187 / 54,839 | 58,262 / 54,911 | 4,967 / 4,965 | 4,968 / 4,966 |
| 13 | 0 | 0 | 68,280 / 64,307 | 68,280 / 64,307 | 16,324 / 16,361 | 16,324 / 16,361 |
| 18 | 0 | 0 | 174,382 / 172,087 | 174,382 / 172,087 | 163,360 / 163,523 | 163,360 / 163,523 |
| 22 | 0 | 0 | 336,789 / 330,719 | 336,789 / 330,719 | 270,422 / 268,950 | 270,422 / 268,950 |
| 42 | 0 | 0 | 345,284 / 344,366 | 345,284 / 344,366 | 260,191 / 259,396 | 260,191 / 259,396 |
| 84 | 0 | 0 | 327,412 / 332,518 | 327,412 / 332,518 | 253,020 / 253,089 | 253,020 / 253,089 |
| 85 | 1 | 1 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

MEASURED: the first sampled age with a strong body signal in both eyes was +5 before and +5 now. For the head it was +11 before and +11 now. At +6 the head projection is empty. At +12 the head count and the total head contrast both rise. The two installs have identical poses, lenses, hands and actor transforms. Removing the entry fade in a test redraw recovers the same underlying images in both installs.

The [second count](../../tools/lib/shroud-guards.mjs) decoded and reconstructed the buffers independently. This table sums the absolute changes in the RGB sum, including changes below the threshold. A gain here does not require a new pixel to cross the threshold.

| Age | Eye | Whole before | Whole now | Head before | Head now |
| ---: | --- | ---: | ---: | ---: | ---: |
| 6 | Left | 253,930 | 415,077 | 0 | 0 |
| 6 | Right | 292,112 | 477,451 | 0 | 0 |
| 12 | Left | 16,502,646 | 17,462,910 | 1,119,860 | 1,184,750 |
| 12 | Right | 15,450,744 | 16,349,277 | 1,024,602 | 1,083,915 |

## Where the patrol goes

MEASURED: on the other walk the guard kept sneaking through 8325. The first grip at 8564 missed. A 15 cm step right with the grip still closed did not start hiding. Opening the hand at 8579 and squeezing at 8580 worked. Entry began at 8581, the guard was hidden by 8656 and the Listener returned to patrol at 8745. Withholding the second grip also left the guard alive through 9436, but outside. The grip demonstrates a usable hiding spot, not a guarantee that the guard had to hide.

The [layer tests](../../tools/lib/shroud-pixels.mjs) omit one set of objects at a time, then toggle the Listener against that identical background. These are any changed pixels, not just strong ones. The first count is the player view. The rest are test redraws only.

| Step | Eye | Live | No hiding mask | No scenery | Neither | No loose objects | No structure |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 9166 | Left | 4,602 | 4,603 | 4,859 | 4,859 | 4,602 | 4,859 |
| 9166 | Right | 4,656 | 4,656 | 4,835 | 4,835 | 4,656 | 4,835 |
| 9256 | Left | 853 | 853 | 3,202 | 3,202 | 853 | 3,202 |
| 9256 | Right | 915 | 915 | 3,198 | 3,198 | 915 | 3,198 |
| 9436 | Left | 0 | 0 | 1,117 | 1,117 | 0 | 1,117 |
| 9436 | Right | 0 | 0 | 1,109 | 1,109 | 0 | 1,109 |

At 9166 both head and body registered. At 9256 there were 713 / 777 strong body pixels and no strong head pixels. At 9436, taking away the hiding mask or loose items alone still gave zero changed pixels. Removing the room structure brought the signal back. The Listener had reached the Workshop.

MEASURED: [checked all nine parts](../../tools/lib/shroud-sight.mjs), not just the point where the game places the creature. The enclosure has 72 corners. For each eye every line to these corners crosses the two wall surfaces and centre plane between floor and ceiling before the opening at D7. The opening starts at z = 4.3 m. At the nearest approach to it, the rays still clear its edge by 0.836965 m on the left and 0.781940 m on the right. Both GPU builds and the software control agree to six decimals. This is real occlusion. Do not make a hole in the hiding mask or brighten the room for this view.

## Leaving cover

MEASURED in [controller and rules replays](../../tools/lib/shroud-exit.mjs) only. Each path starts from the title and repeats the first 404 inputs, 9,436 body steps and 630 rules callbacks. The table counts new actions and distances only after that point. The automatic exit movement is separate from free stick travel. The final time is the night clock, not the duration of a video.

| Input | Use step | State changes | Exit m | Free m | Last step | Seconds | Last state |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| open | None | None | 0 | 0 | 10320 | 171.75 | hidden |
| soft | 9467 | 9481 exiting, 9526 free | 1.25 | 3 | 10320 | 171.75 | free |
| walk | 9467 | 9481 exiting, 9526 free | 1.25 | 3 | 10230 | 170.25 | free |
| sprint | 9467 | 9481 exiting, 9526 free | 1.25 | 3 | 9631 | 160.5 | caught by listener |
| wait | 17913 | 17926 exiting, 17971 free | 1.25 | 3 | 18766 | 312.75 | free |

MEASURED: the open glove never requested an exit. The left grip at 9467 led to one request. The guard slid 1.25 m over 45 equal steps before moving 3 m on the stick. Sneaking and walking both cleared the aisle and the following ten seconds without a catch. The sprint reached the same place, but the Listener began hunting at 159 s and caught the guard at 160.5 s, after the stick was released. The rules recorded the catch at 9630. The body stopped at 9631.

MEASURED: on the long wait the Statue woke at 270 s. The [Security office recorder](../../data/map.json) failed at 280.5 s, step 16830, with the burst pipe already fixed. The tablet was up from the samples at 17761 through 17821 while the guard was still hidden. A fresh grip at 17913 started a separate exit. The guard was free at 17971 and still alive at 312.75 s, with the cameras not yet repaired.

UNKNOWN: actual headset comfort, performance and recognition. These controller checks alone do not show a rendered tablet, prove a further repair or establish a win.

## What stayed the same

MEASURED: one fresh title visit per row per build, [inputs](../../tools/lib/shroud-live.mjs) from the previous two saved programs. Each packet count is for one build. Only the thirteen H4 catch ages 0 through 12 changed the live picture. Every image channel matched at the other 54 poses. Across the two builds, 134 recorded stereo poses in total. The separate software checks cover the early walk and the successful hiding attempt. No software pixels have been substituted for GPU pixels.

| Visit | Seed | Packets per build | Changed pairs | Identical pairs |
| --- | ---: | ---: | ---: | ---: |
| probe | 666 | 71 | 0 | 1 |
| early | 1180 | 397 | 13 | 12 |
| sprint | 1180 | 371 | 0 | 6 |
| hide | 1180 | 404 | 0 | 15 |
| palm | 1180 | 404 | 0 | 4 |
| flight | 1180 | 104 | 0 | 8 |
| again | 1180 | 105 | 0 | 8 |

- The sprint still ends outside at 8086. The hiding prompt costs 9 / 8 body pixels at 8066, no head pixels. At 8081, 2,201 / 1,211 prompt pixels lie outside the eye rectangles. Both are separate open items. Do not move the text on the strength of this catch alone.
- The empty rail on 666, both cloakroom catches on 1180, the lift on the retry, ordinary entry, the open hand and the last black frame were controls. Pre-start glove differences, if any, are logged separately from play: [].
- [Cut checks](../../tools/lib/shroud-cuts.mjs): 413 histories, 6,191 samples, 2,427 changes to the unfinished fade only. Isolated tests include all 23 hiding places, other catchers, turn options and overlapping safety cuts. The tests run code extracted from each pinned client, not a substitute implementation. They are not additional visits.
- The [two builds](../../tools/lib/shroud-build.mjs) had 133 identical files out of 135. Only the built script and its reference in the entry page changed. The reference gate, 18 board checks, 339 hand checks, five Film comparisons in normal order, reverse order and on a fresh page, smoke test and separate desktop client passed. These are not a full QA gauntlet, film render or hosted-site check.

## Cloud check

MEASURED: one managed T4. App ap-RtWJKa6yknMTdmXmSgCVvs, call fc-01MAKRHZNNE6YA0SEJPAR09JX9. WebGL2 in Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The [runner](../../tools/cloud/glance_probe.py) checked the graphics readback and one stereo probe before continuing. The launcher timed out waiting for final log output, not the job result. [Retrieved](../../tools/cloud/glance_result.py) the original call without a second submission. Fourteen passes, no recorded graphics errors or context loss. Stopped the app. Keep volume horror-vr-shroud-505, receipt /a5f56aa1f0fb20e343b3d86032b6e30066597c2d/receipt.json and its listed files.

MEASURED: 3,712 packets, 87,282 body steps, 5,830 rules callbacks, 46 camera updates, 842 frame records including 437 copies, 0 differences between the submitted frame and a repeat draw. Independently recounted the live images, 68 grip eyes, 28 pre-fade eyes per build and 72 layer comparisons. Rejected 13 deliberately altered records or eye substitutions. Matched 53 poses and 307 channels with shared marks in the earlier T4 recordings.

| Item | Commit, tree or SHA-256 |
| --- | --- |
| Prior records | f1c5552325e6e4689a349c44f2304ebe7064d743 |
| Baseline game | 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0 |
| Baseline package | cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f |
| VR owner | e1dfe1510de6c41df4c29c8248495703a9002b83 |
| Merge | a5f56aa1f0fb20e343b3d86032b6e30066597c2d |
| Tree | 8998d8e8038fbd06a305131f90f4f64f07ac3608 |
| Package | 74e9403dfa3b848a85218a515a010d35aedbc9c62c90ebfb4c4ebe9106f2e89c |
| Owner bundle | b123c44566a1fdbf1f690b8dcb8a3edb6a72958b9d0446d52c9972e1678e020b |
| Owner diff | d6e4c9039020c65ddc001153466ecf756a95819be51708383a2864d4d03b8d66 |
| Board and controls | 76949ce52ce96dd93c62d51f136d36aa9914f136acc7a7a0fb555145082a00e8 |
| Cut histories | 9713311f6fdf0b616dd8fdaa360d88795fb5d52df2f67a13f9610a7e0ed5387a |
| Software checks | 264f6a5f78863437ad9c8ffd71b56264ca2bd52ad14acded64bc65a8259f71b4 |
| Software comparisons | 3e4118f7f97d8ea540ab862e43b7e6f0a1313b916d6967c37c2f13b26128e301 |
| Stage | 2426d2f5b8a3349a34848ec86e7eb76b48302a291a9bb924f2bbc9063387bfc7 |
| Input programs | 87c6617009fe66486925d59ad5231b30357042d2a73faf2c68385af63e827b03 |
| WebGL readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Cloud receipt | bf8146335bc692d657b8da76de482a664b60309065ecc0424e1c90d34e767b4d |
| Visit statistics | 5ec7c258235a8c1fbc6fb774ae970d74e9afe35c84ff1fe23b774b8598c46f60 |
| Build comparisons | 7abcc7bdab3dc3fc58dba84e05e8b183f064897de79c2270d127a1c6c8d20a1a |
| Pixel checks | 2a4e671e19aa4e95b0ce51e68468ff957b48444bc7415d04d1d6aec71bbab096 |
| Independent count | 925be37f4324e53dd9750a00b36dc1dcabd2408edae8c8979cdb667eab4c4c04 |
| Rejection checks | d7f16045a5bb0b3372e28d8b192f49cbdc7ed18486fc3dd9f64bf59ea0fa6048 |
| Wall intersections | c5dc3744d8af7d07918d12128e0da30d22c5d51f411b8a5dc4d59f0f0ef43bba |
| Controller extensions | 3d768fbdbb6a0a67c48bda00a21fdb8aad415602e162363080cd3fb6d06a147d |
| JPG record | 4b6fbe01bf532407d7d7672a10cb0d4fb871e97b3f034ecb255edb75d0a792bd |

## Earlier recordings

MEASURED: two historical cloakroom comparisons are black-only controls, not matched poses. The earlier R653 visits sampled +84 before the blackout. The current captures sampled +82 instead. At +85 the eye matrices still agree, but the Listener's rig and projected head mask differ from the archive. The check pins both sets of matrices and masks to their own exact signatures and requires all four image channels to be fully black. These two samples are excluded from the historical pose and channel totals. The cause of the hidden pose difference is UNKNOWN. The same-schedule comparison between the two new clients still requires identical poses, including at +85.

MEASURED: 419 returned files, 204 distinct byte streams, 79,297,652 logical bytes. Matched 104 distinct image streams against existing files before linking. The additional block allocation for unique outputs in the retrieval check was 23,998,464 bytes, excluding the receipt and directory entries. Treat all linked files as immutable. Read older tools at their matching records revision.

MEASURED: the earlier offline checkouts shared 124 sets of files at 372 paths. Each path was checked against its own Git object and content before linking. Scratch catalogue out/work/closed505.json SHA-256 45097fefe84d3a873292d608636d3ceddf86ec577a4fd6aadeaedd51fbbef6ba. In a guarded slot with enough disk, use node out/work/closed505.mjs split followed by the catalogue hash, then separate with the same hash, before writing to those copies. Keep the [previous storage holds](lead-1122-refuge.md#keep-the-earlier-runs). No release of evidence, deployment, publishing change, sound call or new quality round.

## Next playable step

R659: continue night 1180 from the title through the Storage sheets and the Security office camera failure (J11 at 280.5 s). Use the same first 404 controller samples through 9436, not a saved state. On a managed GPU render the wait, the tablet at 17761 and 17821, the fresh left grip at 17913, the exit fade and the first free steps. Check the clock, location, missing feeds, both eyes, hearing and pursuit. Keep the open hand and the earlier walk and sprint controls, including the Listener catch at 160.5 s. Try to reach the recorder by stick, hold Restart with a tracked finger and verify the feeds return if fixed. Save failures as well as any success. No set time, body, camera or actor position, teleport, injected job or retuned hunt. A rules replay is not a rendered view, a repair or a dawn win.
