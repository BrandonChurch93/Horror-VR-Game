# The repair timer and the camera buttons

Dec 23, 1:59:03 PM MT. Lead 1104, R639, Phase 5 rough play. MEASURED in a Quest 3 emulator, not on a headset. The trial moved the breaker instruction clear of all nine camera buttons. The Storage wheel instruction still crossed the feed with either grip, and some letters got narrower at the case key. The trial stays out of the playable game.

## What the guard sees

[1256, the same Camera 2 view at 1.6×](../../deliver/Horror%20VR%20Game%20-%201256%20-%20Plant%20room%20repair%20countdown%20and%20the%20nine%20camera%20buttons%20before%20and%20during%20the%20VR%20trial%20-%201280x1400.jpg) shows the trouble. At the Plant room breaker the guard can let go halfway and check the museum. The game keeps the time, but the instruction sits on the row used to switch cameras. In the trial the words are on their own line over the tablet. Neither the camera nor the glove was moved.

[1257, halfway and all the way](../../deliver/Horror%20VR%20Game%20-%201257%20-%20Holding%20the%20breaker%20halfway%20and%20completing%20the%20full%20lift%20in%20emulated%20VR%20-%201280x2100.jpg) shows why the countdown cannot simply be hidden. On the early release, 1.5 of 3 seconds has been done. After the full lift the breaker is fixed and the tablet lists only the motion sensor. [1258, switching and lowering](../../deliver/Horror%20VR%20Game%20-%201258%20-%20Changing%20cameras%20and%20lowering%20the%20tablet%20with%20the%20breaker%20still%20open%20in%20the%20VR%20trial%20-%201280x2100.jpg) shows the Lobby, the Great Hall one step later, then the descent. [1259, the key and wheel](../../deliver/Horror%20VR%20Game%20-%201259%20-%20Case%20key%20and%20both%20Storage%20wheel%20grips%20on%20the%20cloud%20GPU%20in%20emulated%20VR%20-%201280x2100.jpg) shows the controls that stop this change going into the game.

The first picture uses a fixed 400 × 400 crop in each eye. The second is the full software comparison view, unbrightened. The third shows full T4 eye pairs. The last uses 2× nearest-neighbour views of the smaller T4 control runs. Captions sit outside the eye images. Picture record 9cde3a3cb2ce5d58bbffa2586419132995e0be95ae91f4b2ae1698d75b632364.

## Results

MEASURED: [the original approach](lead-1097-breaker-lift.md#when-the-guard-lets-go) is a walk by stick on seed 425. The guard lets go after step 22182 or keeps the grip through the lift. The two builds receive the same control packets for each version. Each breaker visit runs 22,597 simulation steps in 696 input packets, not 696 steps. It records 156 stereo poses and 23 feed renders. At step 22448 the guard raises the tablet with X. At 22509 a one-step press of Y changes Camera 1 to 2. At 22567 Camera 2 shows the Great Hall. Both the motion sensor and breaker are listed after the release. “Lift the lever with your left hand (1.5 s)” appears once. The full lift has no remaining breaker instruction. All 13 sampled RGB hashes in the completed-repair comparison matched. Nine of those pairs per build are also stored as lossless images.

X turns off the requested view at 22568. The screen is still drawn at each of the next 16 sampled steps including 22568, through 22583. The reader follows the actual draw, not the flag. 22584 is the first step without the screen. The two routes continue to 22597. The release retains its 1.5 seconds throughout the check. The full lift retains all 3, with the fault fixed at 371.25 seconds on the night clock.

Measured on the managed GPU. Each pair of counts is left eye / right eye. A pose is counted only when the tablet and the repair were both drawn. “Bounds” means the projected action or timer rectangle crosses the camera row. “Ink” means at least one pixel centre on a button maps to a letter texture sample with alpha of at least 128 out of 255. The last column compares the hashes of all sampled RGB pairs, including those not retained as image files.

| Visit | Poses per eye | Bounds before | Bounds C | Ink before | Ink C | Changed pairs |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Breaker, released | 136 | 110 / 110 | 0 / 0 | 109 / 109 | 0 / 0 | 8 of 13 |
| Breaker, finished | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 of 13 |
| Case key | 47 | 2 / 2 | 0 / 0 | 2 / 2 | 0 / 0 | 48 of 98 |
| Wheel, left grip | 17 | 7 / 7 | 7 / 7 | 5 / 4 | 5 / 4 | 0 of 27 |
| Wheel, right grip | 17 | 9 / 9 | 9 / 9 | 6 / 9 | 6 / 9 | 0 of 27 |

At step 22567 the following counts are in camera order, 1 to 9. The first two columns count opaque-enough letter samples on the buttons. The last column counts observed RGB differences inside those cells between the two saved stereo images. The camera picture and job list had no RGB change at this step. Counts within a button are not counts within the strokes of its numeral.

| Eye | Ink before | Ink C | RGB changes |
| --- | --- | --- | --- |
| Left | 0, 0, 51, 253, 262, 201, 171, 176, 0 | 0, 0, 0, 0, 0, 0, 0, 0, 0 | 0, 0, 67, 315, 329, 269, 252, 237, 5 |
| Right | 0, 0, 0, 0, 128, 214, 249, 157, 154 | 0, 0, 0, 0, 0, 0, 0, 0, 0 | 0, 0, 0, 0, 153, 284, 297, 246, 219 |

The texture, canvas font and line breaks are unchanged. That does not guarantee the same apparent size. These are minimum ratios to the original projection across all compared steps and eyes. Width and height are measured at both opposed edges of each separate word group and timer, not across the blank space between them. Below 1 means that at least one projected extent became shorter.

| Visit | Whole board width | Ink width | Ink height |
| --- | ---: | ---: | ---: |
| Breaker, released | 1.07686 | 0.99094 | 1.03555 |
| Case key | 0.93794 | 0.90562 | 1.03686 |
| Wheel, left grip | 1.00000 | 1.00000 | 1.00000 |
| Wheel, right grip | 1.00000 | 1.00000 | 1.00000 |

MEASURED: the T4 recorded 110 original contacts with the action in each eye but 109 with the timer, which reached the buttons one step later, at 22459. The software renderer recorded 110 of each, starting at 22458. The two renderers were tested separately. The software control had ink on the row in 110 left and 109 right views before the change, none after. The T4 also shows why measuring only the width of the board is insufficient: the whole breaker board got wider but one edge of the timer shortened to 0.99094 of its earlier length.

The Antiquities run has its own recorded approach. The Storage controls use two staged hand positions, not an invented walk from the office. At 7204 the key has 0.3 s left. At 242 the valve has 5.5 s left. Both runs for each Storage grip produced identical inspection images across the builds. Completing the key and wheel still registered at 122 and 9.5 simulation seconds respectively. No turn, release, fault or camera rule was changed.

## Why the trial stayed separate

MEASURED: the key instruction in C also moved on step 7220, the first sampled view with the tablet gone. Both its transform and its RGB result changed. Treat that as a failed control, not as a benefit of a clearer camera. The Storage visits retained the original camera overlap. With the left grip the projected bounds still crossed the camera picture in nine views per eye. With the right grip they did so in eight.

STATED by the tablet owner: consult the screen itself after the body update. It can still be moving while the button state says down. The row of nine controls and the picture must keep their own space. The lettering on the smaller job list is not a substitute for the full prompt.

MEASURED: in the first two geometry checks the words could reach the lever near the end of lowering. The action line crossed the lever bounds on steps 22573–22583 in each eye. Those checks used stored transforms, not two additional live builds. VR 544 (C) uses the tablet’s raised position in its holder, so the words need not fall through the lever. It also checks that the whole board fits both eyes. A wheel pose can be too high or far to one side for that rule. The result reverts to the original words over the controls. This is not a third local change to the Plant room prompt height.

No general threat-visibility result follows. The observer checks submitted mesh bounds in each eye for the two hands, lever, key, wheel and three creature stand-ins. It does not put an enemy into a frame where none was drawn. UNKNOWN: human recognition at speed, headset fit and readable type on a real Quest. Keep [R506](lead-1027-reversal.md#the-tablet-on-the-way-down) open.

## Revised placement on the saved poses

MEASURED, geometry only. VR 547 (D) matches all three owner blobs and the source trees on c55ea83bac7cdfbef2c983af1eb8de5950e0c82c, root e4e3fab83f586376018d34ad7ade83f05634f885. The same reconstruction applied to C reproduced the recorded board matrices within 0.0000001 on all five controls. D found an alternative position straight ahead for all 17 active poses with each Storage grip. This does not prove that every button or hand remains clear. The shortest left-eye edge was 0.90749 of the original on the key at 7217 and 0.99408 on the breaker timer at 22480. No build or headset result for D. These measurements concern projected line edges, not the canvas font size.

## Builds

MEASURED: installed game aaa0d36ef818790cbf2021077a472ed272863aca, package 46305a1ff498e4e3decb76602331bee981351aa0ea7235066789d4c5677ac46e. Records parent c55ea83bac7cdfbef2c983af1eb8de5950e0c82c. The isolated VR 544 delivery b450d149f53fa139916fb3fce8ea7b23026c76f5, local comparison 6730e4f5391620a6a6c88f2a55a5642c295dc6db, tree 2e41566d6ca80492337f13dda25de05bf855998a, bundle eff1b09df6dabb64be1dc15019482ffbcf7e81b97a32730a48fa95038b6834f4, package f127f2c731d0eec1a1df1b400adf2338cc8e0984187e882ffb38d8af1ff54223, script 5445d00fd788aed13bad3563f39dcdff8ceed43bf56a80f34e574833a6ec1dd9. The delivery touches only src/xr/index.js, numbers.js and words.js. The [reconstruction](../../tools/lib/repair-line-fixture.mjs) matched both original commits. Neither is a parent of the records commit. No change to the live game, desktop preview or publication settings.

The isolated build passed its gate, 18 headset board checks and 339 hand checks. Of 134 served files, 132 static files matched. The two other files were the compiled script and index. Instructions, font, ink, requested camera changes, feeds, other draw fields, controller events, the observed night state and final result were checked across the two versions within each renderer. A separate software comparison rechecked the release. No release claim: the rejected build did not go through installation, Film, desktop smoke or balance certification.

The T4 submitted the two named glove records in the reverse order in 156 released-breaker, 98 key and 27 left-grip pairs. Each complete record matched its own hand, including its eye and bounds. The two counters that start before the Storage recording had fixed differences of −63 / −1 and −3 / +1 on the two visits. The comparison requires those differences to stay constant. It never shifts a night step, a player action or a fault.

See [the exact replay](../../FLOWS.md#replay-the-repair-line-on-the-moving-tablet). Motion summary ca0c09bb86e54569cd08547348287e8e5e4dfd9777df33a94eaa2591c8c2833b. Ink and button check 91a5fbf9d6aa4f090fd8be463342aa3d42b1275faef657a312259acc026b1fc1.

## Cloud run

MEASURED: one managed Tesla T4. Application ap-nsBdTV8QDAcjLkvmLBlYuX, call fc-01MAJAJ5AZKRF3C6FB28ABZN25. Volume horror-vr-line-486, root /6730e4f5391620a6a6c88f2a55a5642c295dc6db/, receipt /6730e4f5391620a6a6c88f2a55a5642c295dc6db/receipt.json, SHA-256 4805e97e68624e4a47ffbfe8c2e9eed736a79f1a4171dc6b2adf549614d3e3ab. The receipt lists every payload path relative to that root, byte count and checksum. Folders base-left, trial-left, base-right, trial-right, base-key, trial-key, base-release, trial-release, base-full and trial-full each contain visit.json.gz, letter textures keyed by hash and saved step images. Input manifest 5e888701a3c4c8b8addaa200496cdda33ab49d6de9b7d3074e508f9cf605a4df. Input programs 6941a2c287dd0996ee22775c5a34d02cb9c76bf77472f7ea7c2b580a010358ed.

Chromium 140.0.7339.16, WebGL2 renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The first Storage visit completed with both eyes checked before the remaining visits. Ten visits, 4,224 packets, 928 observed stereo poses, 86 saved pairs and 142 camera draws. Checked all 132 payloads against the receipt and the two pinned packages. No reported graphics error or lost context. The launch stream finished before the work did. Recovered by the original call ID and confirmed stop. Do not submit it again. This is not a headset speed test or a film render.

## Next playable step

R640: use the VR owner’s off-centre placement only if it preserves the projected size of every line and restores the previous instruction after lowering. D alone fails the saved key and breaker checks. Give the owner those two counterexamples before any live run. Check a correction first on the saved poses, then on the same five routes in both eyes. Protect the nine buttons, camera image, list, grip, hands and any visible threat. No per-job tuning, missing words or smaller text. If it still fails, keep R506 open and move on to the shield fall at N17, which currently jumps between two poses.
