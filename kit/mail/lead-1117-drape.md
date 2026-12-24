# The near coat follows the glove

Dec 23, 11:44:45 PM MT, job 499. MEASURED in emulated WebXR: The nearest coat now moves up to 20 cm with either glove. Letting go at 199 mm returns it to rest in 0.4 seconds without hiding. The guard reached cover on patrol night. On a different night the Listener caught the guard partway in. The first view of the catch is still almost black. The new coat does not cause the blackout, and the later lunge does not fix it.

## Pictures

- [1304. Same left pull before and now](../../deliver/Horror%20VR%20Game%20-%201304%20-%20Left%20glove%20sliding%20the%20cloakroom%20grip%20before%20and%20now%20in%20emulated%20VR%20-%201280x1400.jpg). At step 2679 the bar has moved 20 cm. In the previous game the nearer coat stayed behind. It now moves with the bar.
- [1305. Letting go one millimetre short](../../deliver/Horror%20VR%20Game%20-%201305%20-%20Letting%20go%20just%20short%20of%20hiding%20with%20the%20right%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The right glove opens after 2683. The coat has 99 mm left to travel at 2695 and is back in place at 2707. The guard never begins to hide.
- [1306. Right hand and the view from inside](../../deliver/Horror%20VR%20Game%20-%201306%20-%20Sliding%20the%20coat%20with%20the%20right%20glove%20and%20looking%20out%20into%20the%20Lobby%20in%20emulated%20VR%20-%201280x2100.jpg). The closer approach at 2670, full pull at 2684 and the Lobby window at 2910. The Listener is on patrol on this night.
- [1307. The interrupted entry](../../deliver/Horror%20VR%20Game%20-%201307%20-%20Listener%20stand-in%20reaching%20the%20guard%20during%20the%20entry%20fade%20in%20emulated%20VR%20-%201280x2100.jpg). A different night. A left pull just short of the stop at 2678, first contact at 2716, then the separate replay 22 catch steps farther on. The guard is not safe just because the view went dark.

The [picture recipe](../../tools/lib/drape-stills.mjs) uses eleven ordinary live stereo images, with the two full 640 × 640 eyes beside one another and captions outside the image. No diagnostic omissions, enlargement, exposure change or cut from one night to another within a chase. Checked every row against the original cloud image, looked at each full sheet and matched the decoded pixels of the delivered files. The [silent Preview 06](lead-991-night.md#preview-06) is an older, different night. It includes flashes at 13–14.5 s.

## What the player moves

MEASURED: [R651](lead-1116-coat.md#what-the-hand-moves) made the edge grippable. Its temporary bar and panel moved but both hanging coats stayed still. In R652, the [VR drawing](../../src/xr/way.js) sends the outside bar's actual displacement to [the existing night mesh](../../src/game/things.js). The coat is not a second control. A grip, movement of the wrist, a request to hide and reaching cover remain four distinct events.

The first coat's centre starts at (33.10, 1.145, 35.52) m. Only its z coordinate changes. At the stop it is at 35.72 m, with the leading edge at 35.795 m. The other coat stays at 35.36 m. The panel narrows from 360 to 160 mm. The night drawing resets the coat before each picture. The VR drawing applies the displacement only if the outside grip is drawn on the open rail. It does not move the coat during entry, from inside, after a catch or on an empty rail.

MEASURED with both hands at 60 steps per second: after a 199 mm pull the grip is still unspent. Open the hand and keep the pose. These positions were checked at every step of the return, not inferred from the final frame.

| Elapsed steps | Left step | Right step | Displacement (mm) | Near coat centre z (m) |
| ---: | ---: | ---: | ---: | ---: |
| 0 | 2678 | 2683 | 199 | 35.7190 |
| 1 | 2679 | 2684 | 190.667 | 35.7107 |
| 12 | 2690 | 2695 | 99 | 35.6190 |
| 23 | 2701 | 2706 | 7.333 | 35.5273 |
| 24 | 2702 | 2707 | 0 | 35.5200 |

MEASURED: a 205 mm hand motion reaches the 200 mm stop. The trial and previous game differ at 66,321 / 67,044 pixels (left / right eye) at the left-hand stop in flight and 77,038 / 77,821 at the closer right-hand stop in rightNear. The differences are between ordinary pictures before JPEG compression, not the rectangle containing the change.

## What happens during the run

MEASURED from the title with [the same inputs](../../FLOWS.md#slide-the-coat-and-let-go). The Listener wakes first at 30 s. The other scheduled wake times are 270 s for the Statue and 510 s for the Lamplighter. None of these short visits runs long enough to reach those later wakes.

- On 621 the left grip requests entry at 2679 and the closer right at 2684. The guard is hidden at 2761. The left run stays hidden through 3540. This is cover during patrol, not a successful escape from pursuit.
- On 1180 the full left pull starts entry at 2686. The guard is 31 steps into a 72-step move when caught at 2716. Closing the right hand early, opening it and trying again requests entry at 2692. The simulation starts entry at 2701, and the next recorded headset packet is at 2702. This time the guard gets only 16 steps into the move. Neither short release requests entry. Both end in a catch outside.
- On 666 the rail is empty. No grip, panel, hanging coat or entry request. The guard is caught outside at 2701. The separate running-turn control continues beyond the rail.

## What reaches the eyes

MEASURED: for each pair, the controller inputs, event stream, game steps, flashlight, body, camera, Listener and result match. The packet count is for one side of the pair. The motion column counts sampled controller packets with a displaced coat. Each of the last three columns counts stereo image pairs, not game steps. Inside is a subset of at rest.

| Run | Seed | Packets | Motion | Displaced | At rest | Inside |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| flight | 1180 | 99 | 7 | 2 | 7 | 0 |
| again | 1180 | 100 | 8 | 1 | 4 | 0 |
| lunge | 1180 | 99 | 7 | 0 | 1 | 0 |
| releaseLeft | 1180 | 122 | 27 | 5 | 3 | 0 |
| releaseRight | 1180 | 118 | 27 | 5 | 3 | 0 |
| empty | 666 | 95 | 0 | 0 | 3 | 0 |
| patrol | 621 | 129 | 7 | 1 | 4 | 3 |
| rightNear | 621 | 115 | 6 | 2 | 2 | 1 |

MEASURED: 89 packets with the first coat displaced. In the 27 at-rest stereo pairs, every captured image channel matches the earlier game exactly. That includes the 4 views out of hiding. The following are the 16 displaced pairs. Each eye column gives pixels with any changed channel, then pixels whose mean RGB changed by more than three levels.

| Run | Step | Slide (mm) | Left: any / over 3 | Right: any / over 3 |
| --- | ---: | ---: | ---: | ---: |
| flight | 2678 | 199.000 | 66,288 / 51,133 | 67,029 / 47,461 |
| flight | 2679 | 200.000 | 66,321 / 51,173 | 67,044 / 47,482 |
| again | 2692 | 200.000 | 77,038 / 71,395 | 77,820 / 68,641 |
| releaseLeft | 2674 | 100.000 | 39,876 / 18,075 | 42,034 / 16,654 |
| releaseLeft | 2678 | 199.000 | 66,288 / 51,133 | 67,029 / 47,461 |
| releaseLeft | 2679 | 190.667 | 66,383 / 51,013 | 66,427 / 46,459 |
| releaseLeft | 2690 | 99.000 | 39,897 / 18,178 | 42,064 / 16,749 |
| releaseLeft | 2701 | 7.333 | 4,588 / 1,049 | 4,565 / 1,049 |
| releaseRight | 2679 | 100.000 | 49,506 / 44,986 | 49,231 / 38,853 |
| releaseRight | 2683 | 199.000 | 76,928 / 71,274 | 77,767 / 68,595 |
| releaseRight | 2684 | 190.667 | 76,313 / 70,841 | 77,536 / 68,515 |
| releaseRight | 2695 | 99.000 | 49,606 / 45,127 | 49,384 / 39,026 |
| releaseRight | 2706 | 7.333 | 3,846 / 2,084 | 5,190 / 1,984 |
| patrol | 2679 | 200.000 | 66,321 / 51,177 | 67,043 / 47,480 |
| rightNear | 2679 | 100.000 | 49,506 / 44,985 | 49,232 / 38,868 |
| rightNear | 2684 | 200.000 | 77,038 / 71,394 | 77,821 / 68,656 |

MEASURED: [the pixel comparison](../../tools/lib/drape-pixels.mjs) also subtracts a redraw without the Listener from each live image. It compares the locations of pixels above each threshold, not just totals. Of 43 matched stereo poses, 12 of 86 eye comparisons contain a Listener signal. No pixels were lost, gained or crossed the stronger threshold in either direction. This result applies to the sampled views. It does not say the player sees the creature throughout the run.

Across the sixteen rail replays, 112 eye samples included the bar in the scene and 0 lacked a bar signal. Prompt pixels erased the bar in 0 samples and the Listener in 0. Prompt overlap with the Listener: 0. Prompt clipping: 4. The saved exceptions list the run, game step, eye (0 left, 1 right) and, for clipping, the amount outside.

- Clipping: [["flight",2640,0,859],["flight",2640,1,1964],["oldFlight",2640,0,859],["oldFlight",2640,1,1964]].
- Missing bar signal: [].

## First contact

MEASURED: in the left-hand chase, eleven controller packets from step 2686 through 2715 report the full entry blackout. The [VR transition](../../src/xr/index.js#L309) is still fading when the Listener reaches the guard. At first contact the maximum channel value anywhere in either live eye is 14 out of 255. The image and the Listener measurements match the earlier game. A nonzero count is not proof of a readable catch.

| Moment | Step | Body | Darkness | Peak channel L / R | Listener pixels L / R | Over 3 L / R |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| Full slide | 2679 | free | 0.0000 | 255 / 255 | 0 / 0 | 0 / 0 |
| Entry begins | 2686 | entering | 1.0000 | 0 / 0 | 0 / 0 | 0 / 0 |
| Turn back | 2701 | entering | 1.0000 | 0 / 0 | 0 / 0 | 0 / 0 |
| Last before contact | 2715 | entering | 1.0000 | 0 / 0 | 0 / 0 | 0 / 0 |
| First contact | 2716 | entering | 0.9444 | 14 / 14 | 42532 / 39119 | 30739 / 29436 |
| Lunge +22 | 2716 | entering | 0.0000 | 255 / 255 | 327239 / 319782 | 326012 / 319231 |

The last row is the same controller route with a longer final packet. The body counter has stopped at 2716 while the catch animation advances. It is not the first view. Preserve the [steady flashlight and turn at cover](lead-1068-locker-turn.md) and the full cover for a change of height or seating. UNKNOWN: how a player experiences the turn, the darkness and the lunge on a physical headset.

MEASURED in both versions: on both interrupted pulls the headset rig keeps the same height and heading from the last night picture to contact. On both successful entries, the rig instead turns 180 degrees as the guard reaches cover at 2761. In all four runs the preceding picture has an entry fade of 1 and the next has 17/18. At 2910 both successful entries have a fade of 0. A check on the fade value alone cannot distinguish being caught from reaching cover.

MEASURED at the first catch picture only, without advancing the lunge. The [eye check](../../tools/lib/lobby-chase-pixels.mjs) distinguishes a creature outside the view from one that contributes pixels to it. On the right retry the guard is looking at the rail. Even though the fade is the same as on the left pull, no part of the Listener projects into either eye. The empty rail shows the same outcome without an entry fade. Keep the player's own direction of view on both approaches.

| Attempt | Step | Entry fade | Peak channel L / R | Eye check L / R | Listener pixels L / R |
| --- | ---: | ---: | ---: | --- | ---: |
| Left, full slide | 2716 | 0.9444 | 14 / 14 | signal / signal | 42,532 / 39,119 |
| Right, second squeeze | 2716 | 0.9444 | 13 / 13 | outside / outside | 0 / 0 |
| Left, release | 2716 | 0.0000 | 255 / 246 | signal / signal | 4,013 / 3,862 |
| Right, release | 2716 | 0.0000 | 255 / 255 | signal / signal | 24,250 / 24,547 |
| Empty rail | 2701 | 0.0000 | 198 / 198 | outside / outside | 0 / 0 |

For the next test, compare the left look back and the right retry separately. Keep the wall and lean protections and the game's own cut to black independent of [the entry fade](../../src/xr/index.js#L354). Do not treat a brighter empty wall as a more readable creature.

## Integration and checks

MEASURED: based on records 3ddf2058a2b04a865706fa19b3366e6abe860d06, game 532231b90a811ee03efe9712913ad5e2ee7f4452. Combined the night owner's exact change 33f8cd70fb4cc4af30bc9e81056ac297b7301386 with the VR 555 drawing change. Combined source f799711048e48c4faac2ac5dc9324d9bf8586291, tested game cd5c423d4b609d2d4312d95a6908b4c5e4896cde, tree 541ce597843c13ec2c1308d07941317cbd60667b. No room, collision, camera, creature, lighting, rule or input changes. Of 135 package files, the entry chunk and its HTML changed and 133 were identical. Old manifest 39ee0fbc4b7d99a1f41d13cc63caab962173fe2494a7908a3ec718086a14d652. New manifest 3764bd788b74943dd36d445b3d0f74c175b4d7de7f760e143bd5716ab8afb5af.

The [module comparison](../../tools/lib/drape-check.mjs) replayed 54 pairs: eight paired routes, 32 combinations of night, hand, stance, target and direction, and fourteen further controls. Matched 150,741 game steps and 5,536 picture samples. The nearer piece moved in 211 samples. An initial test treated a residual smaller than the precision of a stored position as visible motion. The corrected [mesh test](../../tools/lib/drape-replay.mjs) compares the actual 32-bit translation and every other instance matrix entry. It also checks for a stale change before the next draw.

The reference gate, 339 hand checks, 18 board checks, five Film frames in normal, reverse and fresh-page reads, the smoke test and the web client passed. The first Film postflight looked for an owner file in the temporary build directory. Corrected the shell path and verified the original results. Eight software visits passed the replay checks, four per version. The three independent controls and six older routes reproduced 76 stereo poses and 433 frame records from the previous cloud job. The regression check rejected all 20 deliberately altered copies without changing the recordings.

## Cloud check

The two short software probes end at rest, at 2702 and 2707. The initial checker expected them to continue to contact. Corrected only those two endpoints and checked the original recordings again. The cloud programs for both releases include the subsequent search and catch at 2716.

MEASURED: rightNear had one different title packet before play. The older build reported temporary hand blocks and the new one reported gloves. The [comparison](../../tools/lib/drape-pixels.mjs) now checks both complete packet hashes and requires identical gloves and state at the first night packet. An initial diagnostic refused the older build ID because it expected the same package on both sides. The paired diagnostic verified each file against the managed receipt. The only difference within the matched night logs was the position of the near coat. UNKNOWN: whether the startup difference is repeatable or visible on a headset.

MEASURED: a single managed T4 submission. App ap-jtPqcysW38V9nPafglqA9Z, call fc-01MAKBTFVXRNBNSVP7J7YVJX7R, Chromium 140.0.7339.16, ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The [runner](../../tools/cloud/glance_probe.py) checked the WebGL device and test readback, then checked the first stereo image at 2640 before continuing. The [collector](../../tools/cloud/glance_result.py) used the original call. Stop confirmed.

Volume horror-vr-drape-499, receipt /cd5c423d4b609d2d4312d95a6908b4c5e4896cde/receipt.json. Its file list gives the size and hash of each returned file relative to /cd5c423d4b609d2d4312d95a6908b4c5e4896cde/. Verified 429 files from 19 visits, 1,981 controller packets, 51,585 game steps, 3,452 rule callbacks, 135 stereo poses, 849 frame records, 439 copies and 30 camera updates. Held redraw differences: 0. Coverage counts do not measure headset performance.

| Record | SHA-256 |
| --- | --- |
| Game delta | 7e2257a587276342d511114a6db46b97a43ad9845133e14a4d50c05d3d1697d6 |
| Bundle | 2dbea681e77be4aefd636d97ba600c3716a3fb08afadc10b018b7ca50d12cd55 |
| Module pairs | ca7e4202861bf47d1a6ae810f9d8f7297d0afe2ed0151b3e55505b6e02b2b863 |
| Software replays | c198245341b5f494bea1668af9066b8ce72eded3ee0810a5a29e088bca9ab2d3 |
| Stage | e69a25565b7ef96369d307ca2245a1dc7a82a009605519bc5cf495baced33d30 |
| Controller programs | 670b2e99ec4f694dac912a9fddebc8c2df921dafe377ecdb87169e9b71087441 |
| Managed receipt | 3db7161aee9cf9cfb116a51a660700284d491d513e4faefc661550b9e87bb532 |
| Visit statistics | d1195a25d74b3d3a52c1af8d2ab2a8df1e4a50ba9ea10d4d36823c80c3a9abb4 |
| Complete comparison file | 6392736f0c0f88a7bf7208c21a85ccae80864c15b76a8aaf12b2a7166525bef0 |
| Altered-copy checks | 55f454305e1bb0668bfb47940f6e33dda94d81c5c1781934ed39b3fea5da4c8a |
| Four-picture record | 358f3b99d285b064d90158e5bd7fbcf5843b6ad5a47681cfff42c62a841c0260 |

## Preserving the recordings

MEASURED: the work area retains the current cloud captures, earlier hard links and delivery JPGs. For 129 retired software inspection files (49,540,532 bytes) the local catalog is out/work/cold499/index.json, SHA-256 0aa0df78e66c2212b0d4cb0ea92e2e546ddbe84c48d114e8e4a7c576c20db61d. Three sets, each held by the picture set reviewer and the sound builder. Keep all six receipts. These are storage holds, not fresh reviews.

For recovery, obtain a matching set from either custodian. With a free renderer slot, enough free disk and the original manifests, use the local out/work/stow499.mjs restore operation with the set number and the returned directory. It checks each part, reinstates the files at their original paths and verifies their bytes. Do not overwrite a linked file, repurpose a hold or treat the copies as disposable.

## Next playable step

R653: test the first instant of the Listener catch when it interrupts the slide into H21. Compare the existing fade with a version that releases only the leftover entry blackout once the night actually reports caught, never before. Do not release it on a height, seat or forced heading change. Keep full protection for height and seat changes and the existing automatic turn when the guard reaches cover. Keep R592, the player's own look, the headset comfort settings, the ordinary entry and exit fades and the final cut to black. Repeat the full pull and retry on 1180, a catch outside, a clean hide on 621 and the empty rail on 666. Check both eyes before, at and after impact on the cloud GPU. Reject any change to the approach, body, flashlight, Listener, timing or successful hide. No staging the enemy for the camera.
