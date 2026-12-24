# A quarter second behind the coats

MEASURED in emulated WebXR, Dec 24, 1:03:59 AM MT. On night 1180 the guard can outrun the Listener to the cloakroom, hide while it searches, push out by hand and walk away. Leaving a quarter second earlier puts the first footstep just inside hearing range. The Listener comes back and catches the guard.

This is a new [playable route and test](../../FLOWS.md#escape-the-listener-at-the-cloakroom), not a change to the game. The guard survives to the end of this recording, not to dawn. The Listener is a stand-in. A physical Quest test, human reaction time and recognition remain UNKNOWN.

## Pictures

Each row contains the two complete 640 × 640 eye views from the game in motion. The headings are outside the eyes. No gain, crop, resize, masks or diagnostic pictures in the player views.

| Picture | What to compare | Visit and game step, top to bottom |
| --- | --- | --- |
| [1311 · In the coats](../../deliver/Horror%20VR%20Game%20-%201311%20-%20Hiding%20in%20the%20coats%20and%20losing%20sight%20of%20the%20Listener%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg) | The left glove finishes the slide. The Listener is lost during the search and comes back into view. | sweep 2679, 2835, 3045 |
| [1312 · Back into the Lobby](../../deliver/Horror%20VR%20Game%20-%201312%20-%20Pushing%20out%20of%20the%20cloakroom%20and%20walking%20five%20metres%20in%20emulated%20VR%20-%201280x2100.jpg) | The inside grip, the end of the fade and the stop beside the switch. | escape 3735, 3799, 3949 |
| [1313 · The same look back](../../deliver/Horror%20VR%20Game%20-%201313%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20after%20two%20exits%20a%20quarter%20second%20apart%20in%20emulated%20VR%20-%201280x1400.jpg) | With the same head pose the Listener is charging on the early exit and far away on the later exit. | hurry 3979, escape 3994 |
| [1314 · Two outcomes](../../deliver/Horror%20VR%20Game%20-%201314%20-%20Caught%20on%20the%20early%20exit%20and%20still%20free%20after%20the%20longer%20wait%20in%20emulated%20VR%20-%201280x1400.jpg) | First contact on the early exit. The later exit is shown 11 seconds after stopping, not at the same time. | hurry 4021, escape 4609 |

MEASURED: [the stills script](../../tools/lib/slip-stills.mjs) reads only the live channels. The four JPGs were rebuilt, all ten rows checked against the lossless captures and the shared copies checked by decoded RGB. Picture record SHA-256 80c3da9b4a93b3958e1837df1bc2c47f524ea23666d4b79e175423ea8cd07051. The existing silent [Preview 06](lead-991-night.md#preview-06) follows a different night. It flashes at 13–14.5 seconds.

## From a sprint to a search

MEASURED: in the [original run](lead-1118-impact.md#first-contact) the Listener starts hunting at step 2370 and catches the guard during entry at 2716. This run repeats that failure on the installed game. The original probe and sprint agree on all 30 common frame records across five poses.

The [new route](../../tools/lib/slip-route.mjs) cuts out the last walk north and the noisy reversal. The guard walks across, clicks the stick at 2484 and runs the rest of the approach. The Listener still hears the guard and starts hunting at 2490. Both routes reach the same rail at 2640. The glove takes the coat at 2665 and passes 200 mm of travel at 2679. Entering starts at 2686. This time the guard reaches cover at 2761.

The [controller replay](../../tools/lib/slip-check.mjs) checks the unchanged physical head rotation across the automatic turn. The player is already looking back at 20 degrees. The game adds 70 degrees to face the opening. The fade drops from full to 17/18. The flashlight is off at the next sampled input, 2764. The rules switch to search at 2790. The closest sampled separation of the guard and Listener during that search is 1.215605 m at 2820. The burst pipe starts at 3105 and remains unfixed. The Listener gives up at 3390.

## Two exits

MEASURED: one stationary wait is shorter by 15 game steps, one 0.25 s rules interval. All other input fields agree across the 201 packets up to first contact on the early exit. The two hands, body route and head turn are not adjusted to get a better picture. Both exits require a fresh grip. A 149 mm push is short. A 151 mm push crosses the 150 mm threshold and requests exit once.

| Event | Earlier exit | Later exit |
| --- | ---: | ---: |
| End of wait | 3675 | 3690 |
| Request to leave | 3720 | 3735 |
| Rules release | 3765 | 3780 |
| First free view | 3766 | 3781 |
| First walking sound | 3795 at 63.25 s | 3810 at 63.50 s |
| Straight line before the Listener moves | 8.52269 m | 8.930295 m |
| Hearing distance at the decision | 8.9779 m | 9.4279 m |
| Distance by the same rule after movement | 7.8291 m | 9.8799 m |
| Stop after five metres | 3934 | 3949 |
| End of visit | Caught at 4021 | Free at 4609 |

The first sound is the same walking step at the same place on node 7177. A straight line would put both walks inside the 9 m limit. The [night rules](../../src/sim/night.js#L180) also account for the path between occupied navigation edges. The [hearing check](../../tools/lib/slip-hearing.mjs) reconstructs the distance from both ends of each edge after the guard moves but before the Listener moves. It cross-checks the post-movement sample separately. Neither the post-movement reading nor the rendered model is the decision distance.

Only the earlier step triggers a hunt and its sting event. On the later walk the last heard time stays at 44.25 s. The guard stops at (27.4, 35.85) and remains free for another 11 seconds, including the look back. The software replay and managed GPU inputs give the same hearing record. This result applies to this route and seed, not to all exits. Audio output was off. No sound mix was tested.

### Controls

- MEASURED: push out during the search and the Listener catches the guard at 3181. Repeat the later hand motion with the palm open and the guard remains inside through 4609.
- MEASURED: shorten the initial wait by 150 steps and there is no hunt. That is avoidance, not the escape above. The empty-rail probe stays on seed 666. All other visits start at the title on 1180.
- MEASURED: the separate sweep shares six exact poses and their frame records with the uninterrupted escape. Of twelve paired live views on the two exit routes, eight match through the stop. The four matched views on the look back differ. The comparison uses the same offset from the exit, not the same world time.

## What the guard can see

MEASURED: [pixel comparisons](../../tools/lib/slip-pixels.mjs) use the normal draw first, then a matched held draw with the Listener present or absent. Strong means an absolute difference of more than three levels in mean RGB. The head column counts strong changes within the projected head area, not just the face. A projection can fall behind a solid object. A nonzero signal need not be recognisable.

The distances here are horizontal separations of the drawn models. They differ from the positions sampled by the rules. Counts are left / right, before JPEG conversion.

| Visit | Step | Drawn distance (m) | Projected head samples | Strong pixels | Strong in head area |
| --- | ---: | ---: | ---: | ---: | ---: |
| sweep | 2784 | 2.312 | 2,650 / 2,632 | 462 / 0 | 38 / 0 |
| sweep | 2787 | 2.113 | 3,008 / 2,976 | 1,834 / 630 | 76 / 13 |
| sweep | 2820 | 1.240 | 3,738 / 3,743 | 148 / 305 | 0 / 0 |
| lower | 2820 | 1.240 | 3,892 / 3,897 | 0 / 0 | 0 / 0 |
| sweep | 2835 | 1.212 | 3,075 / 3,079 | 0 / 0 | 0 / 0 |
| sweep | 2880 | 1.856 | 1,227 / 1,222 | 0 / 0 | 0 / 0 |
| sweep | 2940 | 2.655 | 758 / 753 | 77 / 518 | 0 / 249 |
| sweep | 3045 | 2.729 | 812 / 811 | 6,626 / 6,946 | 804 / 805 |
| hurry | 3979 | 2.736 | 2,103 / 2,074 | 8,318 / 8,129 | 2,086 / 2,062 |
| escape | 3994 | 15.484 | 41 / 42 | 237 / 235 | 41 / 42 |
| hurry | 4021 | 0.982 | 16,860 / 16,827 | 61,448 / 58,463 | 16,737 / 16,754 |

At 2784 only the left eye has a signal. At 2820 the standing view has 148 / 305 strong pixels, none within the projected head. Lower the eye from 1.62 m to 1.54 m at the same angle and actor pose and the signal disappears from both eyes. At 2835 there are 3,075 / 3,079 projected head samples, yet removing the Listener changes no pixel in either eye. The same loss occurs at 2880. At 3045 the Listener contributes 6,626 / 6,946 strong pixels.

Across 188 non-probe eye samples, 83 show a change, 82 place the Listener outside the view and 23 show no change despite a possible projection. Of those 23, six are during the full entry fade, two during the partial fade and 15 after the fade in cover. Two of the 83 with a change do not clear the stronger threshold. These are sampled views, not unique incidents or a duration.

Among 140 eye samples with the prompt, none lost Listener or grip pixels to text. The entrance instruction still clips at the left edge at 2640 (2490 on the avoidance run): 859 / 1,964 of 16,088 text samples outside. The same approach accounts for all 16 clipped samples. The 16 grip checks with no signal are all after leaving cover. UNKNOWN: which missing views are due to solid scenery, the hiding mask or another cause. Do not change the light or steering on this evidence.

## Cloud check

MEASURED: one T4 submission, app ap-Ar0C2Ll6jZrlrTPMommWsF, call fc-01MAKGFPXETPND0BFGPKQ447BV. Chromium 140.0.7339.16 reported ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA) inside the game. The [runner](../../tools/cloud/glance_probe.py) checked the graphics readback and the first stereo probe before continuing. The launcher timed out waiting for final logs, not for the result. The [collector](../../tools/cloud/glance_result.py) retrieved the same call. Stop confirmed. No resubmission.

Volume horror-vr-slip-501, receipt `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/receipt.json`. Each entry is relative to `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/`. The 276 returned files total 35,045,098 bytes. After reusing 13 earlier images and identical contents within the run, the collector budgeted 22,700,032 bytes for new file blocks. This is not the logical size of the recording.

Nine visits: 1,504 input packets, 34,114 game steps, 2,280 rule callbacks, 95 stereo poses, 561 frame records, 294 copies and 9 camera updates. Held redraw differences: 0. The [replay checks](../../tools/lib/slip-pixels.mjs) rejected all 28 altered copies, including changes to a grip, the wait, the path, the fade, either eye and the hearing event. Repeating the analysis after delivery produced the same evidence bytes. These counts do not measure physical headset performance.

| Record | Commit or SHA-256 |
| --- | --- |
| Prior records | ac392c895e44b206b9349add34721381d14b6805 |
| Unchanged game | 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0 |
| Site package, 135 files | cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f |
| Stage | a6dd1b499bee78ae63f69065bdec3f4c9b3d60140cbee74abb8f55efc79aef25 |
| Input programs | 629e7fd2130461a00134e13547df4a35228d36b9be041d27f2f15263a42a2d8d |
| Eight route and grip checks | 7c634bd72ec59c462967146018fbae3def1cebd6045ccd5f88c24bd0be5fa295 |
| Four software controls | a464951a456adab6b4c69301d832ff4ff03a14b6f58bd623a71e0780613852d1 |
| First steps in both renderers | 7afbb656055036e2e2f2342ecf6e36e22106cac0a31b3f1dda4bd03b8927cf87 |
| Cloud receipt | f05b5009f8bc8808b6ceff3358606a657e082a67f33e20c66b94a017c01df843 |
| Visit statistics | 5e8cc4839e38f7007264eae5a22611132498395ecf9473fa34551c91a3945d31 |
| Pixel record | 55291ae6ff4b2e66411b6d6ef954595004d515254447075a08c16811a9141455 |
| Rejected copies | 07eea98b03b85605017640c13080e7db02c964e31b18a806060b71eeb2a87f4e |

## Preserving the recordings

MEASURED: six Git objects were checked after packing, with no ref change. The 88 archived paths in 31 groups were checked against 88 prior seals. Preserve the original linked files as read-only. The current game, complete cloud result and status pictures remain available.

The [previous recovery instructions](lead-1118-impact.md#preserving-the-recordings) still apply to job 500. For 501 the catalog `out/work/cold501/index.json`, SHA-256 d95cce65dbfe9afdaec1862014bb176ee0104b39c1f1e64c8efd3d8dea7ebfd7, covers 202 older inspection frames, 59,421,744 bytes in 13 parts. Each of three sets has two independent storage receipts. The picture set reviewer and sound builder are custodians, not fresh art reviewers. For a needed original request its exact set or part, compare size and hash, then run `node out/work/stow501.mjs restore SET DIRECTORY [PART]` in the reserved slot with space for the set. Preserve all six receipts and every earlier hold.

## Next playable step

R655: find what blocks the Listener through the cloakroom opening on 1180. Reproduce the recorded standing and 8 cm lower views at 2820, the one-eye view at 2784, the loss at 2835 and 2880 and the return at 3045. Keep the live draw first. Only then isolate the hide mask and the scenery separately and together, with and without the Listener, at the same pose in both eyes. Restore everything and check the live draw again. Keep the early catch, the escape, the open hand and avoidance controls. Do not move the actor, steer the player, change the lighting or remove real cover to make it visible. Log any unresolved loss and move on with the rough night.
