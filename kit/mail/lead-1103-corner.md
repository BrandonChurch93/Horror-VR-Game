# A low view out of the sentry box

Dec 23, 2026, 1:18:50 PM MT · Lead 1103 · Job 485 · R638 · Rough Phase 5

MEASURED in Quest 3 emulation: The guard can now see the Listener stand-in at the closest drawn pose from the sentry box, standing or leaning. It is still hidden at 47.5 s. The change gives the guard a glimpse of what is outside without telling the creature where to go or turning the player's head. The glove still crosses its head. This is a partial fix, not a visibility pass.

## What opened

In [the original recording](lead-1102-sentry.md#the-right-corner) the right wall blocked the figure, not just the sill. A single low opening now wraps 20 cm along the front and 30 cm around the right side. The opening sits 62–115 cm below the entry eye, with the same dimming as the main window and a 5 cm soft edge. It stays still. No creature state, lighting, camera, input, collision, hearing, catch or timing change. The original window and exit instruction stay in place.

MEASURED on the generated [hiding geometry](../../src/xr/hide.js) and [configuration](../../src/xr/numbers.js): only H11 changed among 23 spots, with the default and the per-kind views tested separately. Its surrounding mesh went from 60 to 100 triangles. The other 22, including the campaign tent, matched. The rear view at step 3211 and the sampled views outside the box matched exactly.

The room file alone is misleading here. The running game uses a front-only material on the exterior wood. At 16 recorded eye positions all 14 nondegenerate face planes pointed away from the viewer inside. The smallest signed distance in magnitude was 0.52972 m across 224 checks. Two degenerate triangles were excluded. These are samples, not a guarantee about all possible head positions.

## What the guard sees

- [1252, upright](../../deliver/Horror%20VR%20Game%20-%201252%20-%20Listener%20stand-in%20at%20the%20sentry%20box%20corner%20before%20and%20during%20the%20VR%20trial%20-%201280x2100.jpg). The same pass at 47.25 s, then a labelled 2× detail of each eye. The cuff hides part of the head. The crop cuts off some text; the full eyes above it are uncut.
- [1253, leaning](../../deliver/Horror%20VR%20Game%20-%201253%20-%20Leaning%20down%20as%20the%20Listener%20stand-in%20passes%20the%20new%20corner%20in%20emulated%20VR%20-%201280x2100.jpg). Looking 10 cm lower and 4 cm to the right at 46.75, 47.25 and 47.5 s. The figure disappears again.
- [1254, cloud comparison](../../deliver/Horror%20VR%20Game%20-%201254%20-%20Sentry%20box%20before%20and%20during%20the%20corner%20trial%20on%20a%20cloud%20GPU%20in%20emulated%20VR%20-%201280x1400.jpg). Same lean and lighting at 47 s on the two T4 recordings. The upper row is the earlier build.
- [1255, right hand](../../deliver/Horror%20VR%20Game%20-%201255%20-%20Right%20glove%20at%20the%20sentry%20box%20and%20five%20metres%20back%20into%20the%20hall%20in%20emulated%20VR%20-%201280x2100.jpg). Looking down and right, pushing 149 mm without leaving, then sneaking five metres out after the longer push.

MEASURED: changed pixels when the Listener alone is removed at the identical pose, in each 640 × 640 eye, left / right. These are counts from lossless software frames, not from the JPGs or the GPU comparison. A change is evidence the figure contributed to the image, not that a person recognized it.

| Night time | Upright before | Upright now | Leaning before | Leaning now |
| --- | ---: | ---: | ---: | ---: |
| 46.5 s | 1,312 / 1,286 | 1,312 / 1,286 | 272 / 269 | 272 / 269 |
| 46.75 s | 755 / 731 | 755 / 731 | 134 / 141 | 134 / 141 |
| 47 s | 0 / 6 | 4,565 / 4,939 | 0 / 1 | 6,026 / 6,810 |
| 47.25 s | 0 / 0 | 6,930 / 7,001 | 0 / 0 | 10,554 / 10,334 |
| 47.5 s | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

The nearest sampled rule position is at 47 s. Step 2821 still shows the preceding pose. The drawing reaches the nearest root at 2836, 47.25 s. Inside the projected head region the count there is now 3,485 / 4,322 upright and 5,364 / 5,801 leaning, the same counts as without the surrounding mask. Removing the exit handle or the prompt did not change the measured contribution. The handle is not the glove.

MEASURED: the two visits each restored all seven diagnostic changes at each of five instants. With the box mask removed, each before and after pair matched byte for byte. At 47.5 s the mask still hides the whole figure: removing the mask reveals 30,660 / 31,572 affected pixels standing and 33,645 / 35,177 leaning. Keep this failure visible in the [regression test](../../tools/lib/corner-verify.mjs).

## Leaving cover

MEASURED: the same two [title-start inputs](lead-1102-sentry.md#two-ways-out) still give two outcomes. On seed 1 the shield fell at 41 s. The Listener hunted, then searched. The upright guard pushed at 2899, came out at 2956 and was caught half a metre later at 2986, 49.75 s. The leaning guard waited ten seconds longer, pushed at 3499 and came out at 3556. The guard made five metres by 3856 and was still alive at 64.5 s. That is not a win or a rule about how long to wait.

The first recording contains 151 input packets and eight additional observations through the catch and title, with 200 night callbacks. The second has 167 packets and 259 callbacks. The player, enemy, inputs, time, events and results matched the old game. The second, unsampled title input on the later departure logged 62 canvas calls before and 60 now. Both values are recorded. No night callback or selected view is exempt from comparison.

MEASURED: the first right-hand test missed the inside grip by 300 mm. It tried the position for the other hand. The saved miss remains a negative control. Mirroring only the reach to the right-hand grip restored the exit on both versions. Pulls of 199 and 201 mm and pushes of 149 and 151 mm straddled the same thresholds with each grip. The prompt outlines fit both eyes wherever checked. The separate desktop route retained all four frames, keys, events and one clang across 234 audio steps, with zero dropped events. Audio quality is UNKNOWN.

MEASURED: the seed 19 Statue route matched all 914 inputs and 2,169 callbacks. Nine sampled stereo images matched exactly. Removing the Statue at steps 32341, 32461, 32491 and 32521 changed pixels in both eyes, with no change to its contribution between games.

## Cloud frame

MEASURED: one new managed Tesla T4 stereo frame. App ap-qtv6YLsQOiUi0ZLYPSjTvG, call fc-01MAJ7SD62CW3RV53JW78N31QZ, volume horror-vr-h11-485. At /aaa0d36ef818790cbf2021077a472ed272863aca/receipt.json SHA-256 4d3c2590d57f1de086ed53ec630354b5a1d4668f9ea0f3bf544c12c03f402fbf; /aaa0d36ef818790cbf2021077a472ed272863aca/h11.png 9b04df2b62eac63ad83ba687d85167090c478e1f7b7c1828bc9875a59c1012d9; decoded RGB e615ec8f34fb6e14e136c13e5e7c15319b883581015c6b3200ecad8fded163ed. The comparison uses the [earlier T4 frame](lead-1102-sentry.md#cloud-frame), not a software redraw.

Chromium 140.0.7339.16 reported NVIDIA T4 via ANGLE Vulkan in WebGL2. Verified the colour test, renderer, input prefix, normal eyes at step 2821, 117 packets, 189 callbacks, two 640 × 640 views, no reported graphics error or context loss. The client timed out waiting for the last log lines. Retrieved the same completed call, verified the files and confirmed stop. No new submission, public endpoint, device speed claim or film render.

## Verification

MEASURED: the VR owner's two files were assembled on 04fa91b42ee33041ba40b14f8e84abad5fe022e5 as 6d2d200a8d11f723b06255964efc01d21fde7810. The tested merge aaa0d36ef818790cbf2021077a472ed272863aca has tree 20335ae137c0fd4fc122221674b92d19d01f2379. Its 134-file package matched before and after installation. Manifest 46305a1ff498e4e3decb76602331bee981351aa0ea7235066789d4c5677ac46e, script 31279128998f10b90d0c13894094ae4931efd60848dd09a16f33c37468cfbdc9. Apart from HTML and the bundled script, all 132 files matched the original game 6a0ad0c927c1725b3c53740dfbc6bdd35db3e224 byte for byte. See the [replay instructions](../../FLOWS.md#replay-the-sentry-box-corner).

| Check | SHA-256 |
| --- | --- |
| Hiding surfaces | a3756fb601e6ffd730ec14e5ad95811ef95edc130c30e64eceb793f98c4a591b |
| Upright pair | 3274ce4930b33935bdb5742d4036390f405dea162b36c160dc97e2d9d0f7c120 |
| Leaning pair | 616aa85e512f813d01a05e28f9148b363d4a312765a94fcaea3cacc1cf602e94 |
| Missed reach | ead742bd5407b80e18299d34ca469e2224309fdf3c463ea8a6705a625060879f |
| Correct right-hand pair | bcb5b21df8c699ac3bf7d0805efb0a577df3a6d2328a011ccff384239484d078 |
| Statue pair | 608d9e854a6338e813b2279f34d1138184345a93fdd5a0cf52ead45d23ae3a60 |
| Combined evidence | 3d6a890e9cba8a5bad4b8e4049beabe28522d545373b0bcad90573b55a98fc5e |
| Four JPGs and source rows | 3f899b671d33d2772c94ffc0aeae6192dc0511dcd624117d43a135ce4b989fe3 |
| Compiled office client | c8922f7b738cf521d22586f28119cbf738bc9f3e9219206297740530222e913d |

MEASURED: verified 23 approved inputs, 18 headset board checks, 339 hand checks and five Film frames forward, reversed and on fresh pages. The browser started from the title and moved 3.97 m with W. Autopilot and capture loaded. The separate fault test scheduled twelve faults two seconds apart on each of ten seeds without an exception. The local office test used the compiled script unchanged and added two test callbacks to the HTML. The three simulated player styles (careless, average, careful) won 4.7% / 54.7% / 71.2% on 1,500 nights each. Across a separate 600 nights, the shipped path search produced the same complete results as the frozen simulator using its checked distance table. No balance change. UNKNOWN: recognition in motion, real Quest optics, comfort, speed and signed-out access.

## Next playable step

[Early release at the breaker](lead-1097-breaker-lift.md#when-the-guard-lets-go) and [lowering the tablet](lead-1027-reversal.md#the-tablet-on-the-way-down) expose the same unresolved conflict. R639: give the active repair its own line on the tablet instead of placing the floating words across the camera. Work with the VR and tablet owners on a reversible test. Start from the real seed 425 stick approach, release the Plant room breaker halfway, lift the tablet, switch cameras and lower it again. Compare against the full repair. Trace the actual screen through the entire lift and return, not just the input flag. At step 22567 check the 1.5 s retained after release. Keep the action, target and countdown visible exactly once without covering any camera number, feed, job, glove, grip or threat. Test the Antiquities key and Storage wheel as controls. No third local J1 height trial, loss of words or smaller type to make the test pass.
