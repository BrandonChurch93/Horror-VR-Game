# Looking back when the Listener catches the guard

Dec 24, 12:24:08 AM MT, job 500. MEASURED in emulated WebXR: When the guard looks back, the Listener stand-in appears at first contact instead of disappearing into the entry fade. Facing the coats, the guard sees the rail first. The game does not turn the player to show the enemy. The player still has to finish getting into cover. Both of these attempts fail at the same step as before.

## Pictures

- [1308. The same instant of contact, before and now](../../deliver/Horror%20VR%20Game%20-%201308%20-%20First%20contact%20with%20the%20Listener%20stand-in%20before%20and%20after%20the%20cloakroom%20fade%20fix%20in%20emulated%20VR%20-%201280x1400.jpg). The left glove has already let go. The old entry fade leaves both eyes nearly black. Look low in the new view for the Listener. The camera, flashlight and creature are in the same places in both versions.
- [1309. Left slide, turn back and lunge](../../deliver/Horror%20VR%20Game%20-%201309%20-%20The%20Listener%20stand-in%20lunging%20after%20the%20left%20glove%20slides%20the%20coat%20in%20emulated%20VR%20-%201280x2100.jpg). Full slide at 2679. The next two pictures are 0.1 and 1.4 seconds after the catch, not the instant it starts. The following step is black.
- [1310. The right-hand retry](../../deliver/Horror%20VR%20Game%20-%201310%20-%20Looking%20away%20at%20contact%20and%20the%20Listener%20stand-in%20entering%20view%20on%20the%20retry%20in%20emulated%20VR%20-%201280x2100.jpg). Facing the coats at contact and 0.1 seconds later, then the lunge at +22. This is another run on the same night. The player has not turned around.

The [picture recipe](../../tools/lib/impact-stills.mjs) uses eight live stereo views from one cloud run. Each row shows two whole 640 × 640 eyes. Captions sit above them. Nothing omitted, reframed, brightened or substituted from a diagnostic draw. Checked every row by its own recording, night step and catch age. Looked at all three full JPGs and checked their decoded delivery pixels. The attached [silent Preview 06](lead-991-night.md#preview-06) is a different, older night. It contains flashes at 13–14.5 s.

## First contact

MEASURED: [the earlier catch](lead-1117-drape.md#first-contact) began under an almost solid black overlay. The night had already stopped moving the guard toward cover, but the overlay was fading as if the guard had made it inside. This took almost all the light out of the first picture of the lunge.

On the left slide, step 2715 is still fully dark. At 2716 the night reports a catch by the Listener. The head is turned back 20 degrees and angled down 18 degrees. At that instant the highest channel in the left / right image went from 14 / 14 to 255 / 255 out of 255. Removing only the Listener changed the mean RGB by more than three levels in 30,739 / 29,436 pixels before and 42,507 / 39,117 now. This measures what the creature contributes, not just the light on the wall.

On the right-hand retry the player is looking toward the rail at −90 degrees. The same peak reading went from 13 / 13 to 185 / 187. The Listener was outside both eyes at contact and still outside at +6. In both versions the first recorded view with the Listener in both eyes was +12, 0.2 seconds after contact. We did not measure the exact instant it came into view. The game did not take over the player's head or move the creature into the shot.

The table uses the night step 2716 throughout. Age is the number of steps since contact at 60 per second. Cut is the opacity left from the headset transition, not the game's separate final black. Peak is the largest channel value anywhere in each eye. Listener is a pixel count from [the isolation test](../../tools/lib/stall-xr-pixels.mjs#L58), as above. Values are left / right, before JPEG compression.

| View | Age | Old cut | New cut | Old peak | New peak | Old Listener | New Listener |
| --- | ---: | ---: | ---: | --- | --- | --- | --- |
| Look back | 0 | 0.9444 | 0.0000 | 14 / 14 | 255 / 255 | 30,739 / 29,436 | 42,507 / 39,117 |
| Look back | 1 | 0.8889 | 0.0000 | 28 / 28 | 255 / 255 | 36,994 / 33,566 | 39,883 / 36,457 |
| Look back | 4 | 0.7222 | 0.0000 | 71 / 71 | 255 / 255 | 32,459 / 29,259 | 33,020 / 29,810 |
| Look back | 6 | 0.6111 | 0.0000 | 98 / 98 | 252 / 252 | 28,251 / 25,703 | 28,432 / 25,859 |
| Look back | 12 | 0.2778 | 0.0000 | 184 / 184 | 255 / 255 | 40,845 / 37,193 | 41,075 / 37,284 |
| Look back | 16 | 0.0556 | 0.0000 | 241 / 241 | 255 / 255 | 111,642 / 105,315 | 111,720 / 105,342 |
| Look back | 17 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 131,144 / 123,846 | 131,144 / 123,846 |
| Look back | 18 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 149,174 / 143,519 | 149,174 / 143,519 |
| Look back | 22 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 326,012 / 319,231 | 326,012 / 319,231 |
| Look back | 42 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 350,050 / 344,381 | 350,050 / 344,381 |
| Look back | 84 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 333,365 / 335,644 | 333,365 / 335,644 |
| Look back | 85 | 0.0000 | 0.0000 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| Retry | 0 | 0.9444 | 0.2222 | 13 / 13 | 185 / 187 | 0 / 0 | 0 / 0 |
| Retry | 1 | 0.8889 | 0.1667 | 26 / 27 | 200 / 202 | 0 / 0 | 0 / 0 |
| Retry | 4 | 0.7222 | 0.0000 | 67 / 67 | 239 / 242 | 0 / 0 | 0 / 0 |
| Retry | 6 | 0.6111 | 0.0000 | 93 / 94 | 239 / 242 | 0 / 0 | 0 / 0 |
| Retry | 12 | 0.2778 | 0.0000 | 184 / 184 | 255 / 255 | 25,213 / 25,175 | 25,834 / 25,756 |
| Retry | 16 | 0.0556 | 0.0000 | 241 / 241 | 255 / 255 | 93,213 / 99,966 | 93,238 / 100,003 |
| Retry | 17 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 129,175 / 132,908 | 129,175 / 132,908 |
| Retry | 18 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 161,954 / 166,071 | 161,954 / 166,071 |
| Retry | 22 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 330,103 / 328,838 | 330,103 / 328,838 |
| Retry | 42 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 351,176 / 342,160 | 351,176 / 342,160 |
| Retry | 84 | 0.0000 | 0.0000 | 255 / 255 | 255 / 255 | 329,400 / 335,261 | 329,400 / 335,261 |
| Retry | 85 | 0.0000 | 0.0000 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

MEASURED: the paired camera and actor transforms match. Through age 16 the two versions also match with the transition removed on a held diagnostic draw. Each ordinary channel is within one level of the predicted black blend. The recorded views from +17 onward match without removing anything. The projected head area has an actor signal in both eyes at +22 and +84. Both eyes go completely black at +85.

UNKNOWN: how easily a person would recognize this temporary model during the turn, or how this feels in a physical headset. A visible pixel difference is not an art or comfort score.

## What changed

MEASURED: only [the WebXR view](../../src/xr/index.js#L313) changed in the game. The ordinary fade still protects the move into the coats. A second value keeps the darkness that would be present for all other reasons. The view can release the extra darkness only after the night reports a catch with the body still entering H21. No time, speed or difficulty setting changed.

- A recent change of height or seat keeps its own fade, including a change on the very same step. On the left approach that fade has finished. On the right retry it has 4/18 left at contact. Do not round the recorded lift to zero to remove it.
- The [turn on reaching cover](../../src/xr/index.js#L310), the turn switches and the head angle chosen by the player remain independent. There is no turn toward the enemy on an interrupted slide.
- [Lean protection and the final cut](../../src/xr/index.js#L359) still take precedence. Successful entries, exits, other hiding places and catches outside did not need a new rule.

## Two different outcomes

MEASURED: in both software and cloud recordings on 1180, the Listener first hunts when it hears the sprint at step 2370 (39.5 seconds). It is still hunting at 2670, when the guard has stopped at the rail. The game checks the request on the next rule update, at 2685 on the left slide or 2700 on the right retry. At 2715 the Listener changes to search. The next game step is the catch. Keep those events distinct from the headset's visual fade.

MEASURED: on pursuit night 1180, the left slide requests cover at 2679. The first entry step is 2686. The guard has travelled 31 of 72 steps when the Listener reaches the guard. The right-hand approach starts closer. After an early squeeze misses, opening and squeezing again leads to one request at 2692. The simulation starts entry at 2701; the first corresponding headset sample is 2702. Contact comes after 16 of 72 steps. In both runs the night ends at 2716 with the body still entering. The view finishes its last step of interpolation at +1. The game does not move the guard another step.

On patrol night 621, the guard reaches cover at 2761. The rig turns 180 degrees with the ordinary entry protection, the view is clear at 2910 and the guard remains hidden through 3540. This is not an escape on 1180. A short left slide to 199 mm on 1180 returns to rest without using the rail. It ends in a catch outside at 2716. On 666 the rail is empty and the guard is caught outside at 2701.

### What stayed the same

MEASURED: the [paired check](../../tools/lib/impact-check.mjs) used six controller programs on both installations. It checks every submitted pose, including the full encounter and the independent single-draw lunge. The last two columns count complete stereo poses, not eyes or diagnostic variants.

| Route | Seed | Packets per build | Changed | Identical |
| --- | ---: | ---: | ---: | ---: |
| flight | 1180 | 110 | 6 | 12 |
| again | 1180 | 111 | 6 | 12 |
| lunge | 1180 | 99 | 0 | 1 |
| releaseLeft | 1180 | 125 | 0 | 8 |
| empty | 666 | 98 | 0 | 7 |
| patrol | 621 | 129 | 0 | 8 |

Of these pairs, 12 changed, all at catch ages 0, 1, 4, 6, 12 or 16 after interrupted entry. The other 48 match across the full set of live and diagnostic channels. The older recordings shared 74 poses and 415 frame records with this run across the three independent controls and the six previous-version visits. Every shared image channel matched.

The title packets matched on all six routes. The check allows the gloves to finish loading at different times only on the second title packet. Both builds must have both gloves by the first playable packet.

### Still open

MEASURED on the twelve paired visits: 52 eye samples with a grip present in the scene, 0 with no grip signal, 4 with clipped words. Removing the prompt exposed lost grip pixels in 0 samples and lost Listener pixels in 0. Tested text and Listener overlap: 0. These checks are not proof of continuous visibility. They do not close earlier prompt, locker, camera or creature work.

All four clipped samples come from one approach at 2640, before the slide. In both versions the first line of the left-grip instruction runs off the left edge of both eyes. The second line also runs off the left edge of the right eye. Both lines fit at 2679, the first row of 1309. This issue predates the change to the fade.

The pale head and pink ears are rough blocks at the bottom of 1308. In 1309 and 1310 the lunge fills the view with a blank, bright head. The change fixes when the player sees the stand-in, not how frightening it looks.

## Integration and checks

MEASURED: the isolated VR 556 change on 136c0261a3520ed537d8039da0ecdf5a09dd06bd is b931e33c5fbff1d4a275091bcb63caeca2f29bed, the checked two-parent integration is 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0, tree 62890cf48ff63f4ee0f4aadc05340d0dfbbeeaab. Only src/xr/index.js changes relative to the previous records. Prior game cd5c423d4b609d2d4312d95a6908b4c5e4896cde, package 3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af. Current package cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f. All 133 shared files match; only the entry script and HTML differ. No change to the map, game rules, room geometry, light, reach or rendered creature.

- The reference gate verified 23/23. All 339 hand checks and 18 board checks passed. Five Film frame triples matched in normal order, reverse order and a new page. The desktop smoke test and the separate browser client reached the playable game.
- The [cut tests](../../tools/lib/impact-cuts.mjs) ran the fade code from both installations through 381 traces and 5,517 samples, including the other hiding places, turn options, seated changes and final blackout. There were 2,101 differences in the transition value, limited to the allowed interrupted-entry cases. Those counts are unit checks, not rendered poses.
- The software control compared four visits in two pairs, independently of the T4. In each pair the only changed pictures were the three early contact samples. The [regression checks](../../tools/lib/impact-pixels.mjs) rejected all 22 altered records without changing their originals.
- Two checks failed during preparation. An older control field was taken for additional catch steps, making a 59-packet control appear to need 68. The other check expected a generic cut to remain at 1 after the same frame had already reduced it to 17/18. Corrected both expectations before staging. Neither needed a change to the game or a second hardware run.

See [the replay and commands](../../FLOWS.md#look-back-as-the-listener-catches-the-guard). No live update, quality restart, paid audio, film render or physical headset claim.

## Cloud check

MEASURED: one managed T4, app ap-lVbMnGoWge7T36GoQKDZnV, call fc-01MAKE4HYTY478S3SN0C4GF3J5. Chromium 140.0.7339.16, ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The [runner](../../tools/cloud/glance_probe.py) required hardware WebGL, an exact test readback and an ordinary stereo draw at step 2640 before continuing. The submission timed out waiting for the last launcher logs, not the result. The [collector](../../tools/cloud/glance_result.py) used the original call. Stop confirmed for the submitted app.

Volume horror-vr-impact-500, receipt /9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/receipt.json. Each path in the receipt is relative to /9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/. Verified 423 returned files from 15 visits, 1,571 controller packets, 40,333 game steps, 2,700 rule callbacks, 169 stereo poses, 913 frame records, 505 copies and 26 camera updates. Differences on held redraws: 0. This is coverage, not a speed test.

| Record | SHA-256 |
| --- | --- |
| Game delta | 01d3353234c3121ecfd2188ecaa7bfe53c13bd9a928cae3b8c3906bd06bdbba1 |
| Bundle | e3bbe5d42bf3fb8a0ae3f9b7e43def3bbbfeeb6f9e77ca3eb46394450fb3b91d |
| Cut checks | a57fa697946600e23fa744180b1923924cd1f33af9abd1b2e55b4ce4e9f12224 |
| Software checks | 22620cac15982971524db514986ad5bf9046dd077e41aecc74e542e9263127f0 |
| Paired software readings | 9cec2f4e17e4228e45f9d77f65d142547d74b3ba2519c7557043e6bb278120a5 |
| Stage | a00ff8e4dbee68758e0aac7f56596d58f2f6d779d32766cec77712d6187be0e4 |
| Controller programs | 7304be553cb3ea11b44ecc43f66630af22ff3bd5eb3c7ae9c7cb9e228929bdda |
| Managed receipt | 38d223987b65b37d89945efe63fb0ea8d1db1121cae8adca47fd4bbf81ef7d45 |
| Visit statistics | 9e100e2227e9b644b53d89393876eae3fc3970f68dc15ddbc52fb6a39ecf58eb |
| Complete comparison file | 43257fb82802c25272ae288671133b3528d373c1fd1d918c7e02d12e60d08b14 |
| Altered-copy checks | bb739aa0aa031a6d97d85139ab2bc86702b18d42b7322dfa0b758b120132767d |
| Picture record | c109995258c602fc9531f222c32a74a1ebc8268eb5a20010c0d9605db1f659f2 |

## Preserving the recordings

MEASURED: the current package, cloud records, delivery files and earlier hard links are retained. The catalog for 95 older software inspection files (49,349,610 bytes) is out/work/cold500/index.json, SHA-256 9e1e19b5855c78602e7a0deda1b5ee6e7383e56a7547a9a8f8474434aa4eeaac. Each of the three sets is held separately by the picture set reviewer and the sound builder. Keep the original catalog, manifests, recovery script and six receipts. These are storage holds, not fresh reviews.

If an original is needed, request the exact set or part from either custodian and check the size and digest. Use out/work/stow500.mjs restore with the set number and returned directory in a free job slot with sufficient space. It verifies the original paths, contents and timestamps. Never overwrite a shared file or discard a hold.

## Next playable step

R654: play for a real escape on pursuit night 1180. Keep the failed sprint and look back on the same seed. Try leaving earlier or cutting the last noisy strides, using only stick, head, wrist and grip inputs from the title. If the guard can slip behind the coats on this night, follow the Listener through the gap and try to leave by hand. Check both eyes and the outcome on the cloud GPU. A quiet approach with no hunt is avoidance, not an escape from pursuit. Do not move or slow the creature, change detection, force a turn, skip the entry or splice in the patrol from 621. Keep the failure if the chase is unwinnable on the tested routes and continue the rough game.
