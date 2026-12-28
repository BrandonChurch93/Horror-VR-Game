# R674: the locker, the last key and a Statue behind the guard

MEASURED in emulated VR on Night 1, seed 12: The Listener caught the office sprint at 350 s and the sprint out of cover at 531.75 s. Sneaking cleared the third repair, but the Statue caught the guard a second later. Waiting ten seconds longer in the locker left the guard alive at 604.25 s. An empty repair list means the guard finished the work. It does not mean the guard escaped.

The [play instructions](../../FLOWS.md#from-restart-through-the-locker-to-the-third-repair) describe the route. This run adds a controller replay and checks what reached each eye. The [game itself](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985) has not changed.

## The office locker

Each attempt starts at the title. The first 805 controller packets are identical to [the earlier walk](lead-1138-spill.md#five-attempts) through step 20805, digest 4b558523073de426223413345a72958537995a653b35558ad899450f252c7b89. They include hiding in the Paintings confessional, restoring power at 116.75 s, sliding between the boilers, walking back to Security and restarting the recorder at 343.5 s. All five plays switch to Camera 2 and get a fresh view of the Great Hall. X at 20806 lowers the tablet.

The guard backs away, turns left, crosses the office and turns left again toward H22. On the sprint the Listener begins hunting at 347.25 s. The guard sees the locker prompt but is caught before taking the grip. On the quiet approach the guard reaches the edge without a hunt.

The [left glove](../../tools/lib/hasp-route.mjs) closes at 21345. At 21378 the hand has pulled 199 mm, but the handle has travelled only 198.421 mm along the mechanism. The short attempt stays there, releases and ends outside at 21511. In the matched attempt the hand goes to 201 mm at 21379. The mechanism reaches its 200 mm stop and sends one request. The player lets go at 21382, starts entering at 21391 and is hidden at 21466. A usable handle, a request and actual cover are three different events.

At 522.5 s, rule step 31350, the real third fault opens the case in Antiquities. The door and lock move over 15 steps. At 31412 the guard is still in H22. The VR strip on Camera 2 reads “Broken: Open case (Antiquities)”. The longer description is “Broken: A case stands open, alarm chirping (Antiquities)”. The Great Hall picture is not a view of the case. X at 31413 lowers the tablet.

## Ten seconds in cover

MEASURED: [the paired inputs](../../tools/lib/hasp-live.mjs) match through 31473, a total of 1,022 packets. The later guard holds still in cover for ten extra packets of 60 steps each. The next 189 packets are identical, including the push, both sticks, headset pose, flashlight, reaches, squeeze, wrist turn and tablet. The comparison stops at the earlier death. It does not force enemy behaviour to match.

| Attempt | What changed | Result in night seconds |
| --- | --- | --- |
| flight | Run across the office | Listener catches the guard at the locker at 350 |
| pull | Sneak, stop the pull at 199 mm | Still outside at 358.5, end of test |
| bolt | Complete the pull, leave and sprint for the Lobby | Listener hunts at 529.25 and catches the guard at 531.75 |
| now | Same exit, sneak through Paintings | Statue hunts at 588.25, case fixed at 592.25, catch at 593.25 |
| secure | Ten extra seconds in cover, same sneak | Statue hunts at 601.5, case fixed at 602.25, free at 604.25 |

The immediate push reaches 149 mm at 31528 and holds through 31534 without sending a request. At 31535 a 151 mm push reaches the 150 mm stop and sends one. The rule takes it at 31545, exit begins at 31546 and the guard is free at 31591. The delayed push has the same sequence 600 steps later. The Statue wakes at 530 s. On the early exit the guard is already out. On the later one the guard is still hidden.

The [crossing test](../../tools/lib/hasp-check.mjs) locates each doorway on the guard's continuous path, not by the nearest navigation node. It checks every free step against the configured speed. These are crossing steps for D21 into the Lobby, D19 into Paintings and D17 into Antiquities. Distance sums ordinary free movement after 20805 and excludes the transition into and out of cover.

| Attempt | D21 | D19 | D17 | Metres |
| --- | ---: | ---: | ---: | ---: |
| flight | — | — | — | 5.20 |
| pull | — | — | — | 6.13 |
| bolt | 31826 | — | — | 13.73 |
| now | 32042 | 33494 | 34388 | 62.13 |
| secure | 32642 | 34094 | 34988 | 62.13 |

Three additional controls used the game simulation only. Stopping the push at 149 mm left the guard hidden at 528 s. Walking out led to a Listener catch at 534.25 s. Waiting 30 extra seconds before sneaking gave a repair and a Statue catch on the same rule update at 622.25 s. There is no evidence that longer waits are always safer.

## Closing and locking the case

On the immediate route the left hand holds the door from 35341 to 35430. After a release it takes the key at 35446 and turns through a quarter turn by 35535. On the delayed route these ranges are 35941–36030 and 36046–36135. The guard earns six quarter-second updates on the door and six on the key. At the last held display the game still shows 2.75 seconds of work. The next display shows three seconds, a locked case, green and no instruction.

MEASURED: at 35535 the prompt hides 436 / 461 pixels of the door and none of the key. The [cabinet check](../../tools/lib/portico-eyes.mjs) removes each part separately with and without the prompt. Door and key columns count pixels changed by that part in the live view. Lost means the pixel would change without the prompt but no longer does. The last two columns count green-dominant pixels on the projected signal plate and lens. Numbers are left / right, not reading scores.

| Visit:step:age | Work (s) | Door | Key | Door lost | Key lost | Plate green | Lens green |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| now:35535:0 | 2.75 | 116,048 / 111,867 | 0 / 0 | 436 / 461 | 0 / 0 | 0 / 0 | 0 / 0 |
| now:35566:0 | 3 | 40,650 / 38,652 | 122 / 122 | 0 / 0 | 0 / 0 | 587 / 616 | 390 / 398 |
| secure:35914:0 | 0 | 147,439 / 123,908 | 149 / 149 | 1,616 / 1,446 | 0 / 0 | 0 / 0 | 0 / 0 |
| secure:35986:0 | 0.75 | 142,465 / 130,364 | 0 / 50 | 571 / 557 | 0 / 0 | 0 / 0 | 0 / 0 |
| secure:36046:0 | 1.5 | 37,090 / 35,636 | 78 / 78 | 29 / 25 | 0 / 0 | 0 / 0 | 0 / 0 |
| secure:36091:0 | 2.25 | 116,048 / 111,867 | 8 / 1 | 436 / 461 | 0 / 0 | 0 / 0 | 0 / 0 |
| secure:36135:0 | 2.75 | 116,048 / 111,867 | 0 / 0 | 436 / 461 | 0 / 0 | 0 / 0 | 0 / 0 |
| secure:36136:0 | 3 | 37,121 / 35,661 | 0 / 0 | 0 / 0 | 0 / 0 | 224 / 215 | 387 / 400 |
| secure:36166:0 | 3 | 40,650 / 38,652 | 122 / 122 | 0 / 0 | 0 / 0 | 587 / 616 | 390 / 398 |

The immediate attempt has fresh Camera 2 images at 35583 and 35595. On the last free step both eyes have the clear status. The game registers contact on the following display. The tablet is still drawn there and at catch age 6, using the last exposure while the tablet drops. There is no new shutter event in the lunge. At age 22 the tablet has left the picture.

The delayed attempt shows green at 36136. Camera 2 refreshes at 36183 and 36195. At 36213 the moving frame still carries the 36195 exposure and reads “Nothing broken right now.” The next exposure occurs during the diagnostic redraw at the same step. X at 36214 lowers the tablet. At step 36259 the guard is free in Antiquities, the tablet is down and the night is running. The Statue's drawn root is 10.58 m away at -160.19° relative to the headset. This is the next starting point to reproduce from the title, not a save or a win.

The [shutter check](../../tools/lib/relay-shutter.mjs) counts display frames as well as game steps. At 36213 the moving frame used image 10, the held frame image 11. Between them, 1,862 / 1,891 changed pixel centres fell inside the screen. Another 8 / 2 pixels touched its edge and changed by just one channel level. Removing the tablet changed every one of those pixels in both comparisons. No change was found elsewhere. Picture 1379 uses the original moving frame.

The [tablet check](../../tools/lib/relay-eyes.mjs) removes the other prompt, the tablet and both. Index is the latest exposure, counted from zero. Face and line count changed pixels in the image and second status line. Tiles count camera buttons with at least one changed pixel reaching 128 in a colour channel. Bright counts such pixels on the status line. Lost and ink count hidden pixels and other prompt contributions across the projected surfaces. The dropping tablet can show an old message without a live message update.

| Visit:step:age | Index | Message | Face | Tiles | Bright | Line | Lost | Ink |
| --- | ---: | --- | --- | --- | --- | --- | --- | --- |
| now:35595:0 | 10 | Nothing broken right now. | 21,120 / 21,753 | 9 / 9 | 170 / 170 | 871 / 872 | 0 / 0 | 0 / 0 |
| now:35596:0 | 10 | Nothing broken right now. | 21,153 / 21,799 | 9 / 9 | 174 / 172 | 1,101 / 1,133 | 0 / 0 | 0 / 0 |
| now:35596:6 | 10 | Nothing broken right now. | 19,042 / 19,371 | 9 / 9 | 226 / 237 | 1,453 / 1,479 | 0 / 0 | 0 / 0 |
| secure:20805:0 | 6 | Nothing broken right now. | 37,040 / 38,113 | 9 / 9 | 347 / 361 | 2,367 / 2,435 | 0 / 0 | 0 / 0 |
| secure:31412:0 | 8 | Broken: Open case (Antiquities) | 37,037 / 38,112 | 9 / 9 | 236 / 236 | 1,995 / 2,287 | 0 / 0 | 0 / 0 |
| secure:36213:0 | 10 | Nothing broken right now. | 21,264 / 21,940 | 9 / 9 | 172 / 184 | 876 / 910 | 0 / 0 | 0 / 0 |

## Where to look

MEASURED: all three attackers were behind the guard's forward plane on the last free step. That does not explain the dim Statue once the attack moves in front of the headset.

- Office: the Listener was 140.91° off heading at 21000. Removing it changed no pixels in the sampled approach, at contact or six catch steps later. At age 22 the head filled much of both views. The figure changed 313,920 / 309,902 pixels.
- Lobby: the Listener was 94.75° off heading at 31905. It contributed no pixels in the sampled approach or at contact. By age 6 it had changed 19,230 / 15,836 pixels.
- Antiquities: the Statue was -147.47° off heading and 1.70 m away at 35595. The tablet views did not include a creature subtraction. They cannot establish whether the Statue was visible. By age 22 its root was just 0.23° off centre. Removing it changed 13,611 / 12,731 pixels but neither eye cleared the contrast check. At age 42 the counts rose to 272,414 / 270,693 and both eyes passed. The face is still a bright blank shape. All three catches were black at the age 85 sample.

The [eye test](../../tools/lib/hasp-eyes.mjs) measures the horizontal bearing of the rendered root relative to headset yaw, positive to the left. A second calculation rotates the root into headset coordinates. A root in front does not guarantee visible pixels. The table covers the sampled non-tablet views of the three attacks. Age counts catch steps after contact, with the night clock stopped. Changed counts any RGB change with the creature removed. Strong requires the absolute change in the sum of RGB to exceed nine. Head is the strong count within the projected head. Grid requires at least twelve 4 × 4 cells with a luma difference over 12 and a mean difference of at least 16 across those cells.

| Visit:step:age | Creature | Degrees | Metres | Changed | Strong | Head | Grid |
| --- | --- | ---: | ---: | --- | --- | --- | --- |
| flight:20902:0 | listener | -118.96 | 5.08 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| flight:20964:0 | listener | -174.10 | 4.05 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| flight:20994:0 | listener | 146.55 | 1.65 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| flight:21000:0 | listener | 140.91 | 1.15 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| flight:21001:0 | listener | 141.10 | 1.03 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| flight:21001:6 | listener | 66.46 | 0.98 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| flight:21001:22 | listener | 1.91 | 1.06 | 313,920 / 309,902 | 312,592 / 308,426 | 240,505 / 241,118 | yes / yes |
| flight:21001:42 | listener | 1.21 | 1.04 | 360,147 / 350,754 | 358,061 / 348,240 | 277,908 / 275,823 | yes / yes |
| flight:21001:85 | listener | 13.60 | 1.03 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| bolt:31755:0 | listener | 92.46 | 5.05 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| bolt:31830:0 | listener | 178.74 | 5.93 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| bolt:31875:0 | listener | 141.69 | 3.54 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| bolt:31905:0 | listener | 94.75 | 1.04 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| bolt:31906:0 | listener | 93.37 | 0.87 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| bolt:31906:6 | listener | 42.83 | 0.98 | 19,230 / 15,836 | 19,181 / 15,785 | 0 / 0 | yes / yes |
| bolt:31906:22 | listener | 1.84 | 1.02 | 344,327 / 334,918 | 342,526 / 334,033 | 277,806 / 274,137 | yes / yes |
| bolt:31906:42 | listener | 1.17 | 1.02 | 348,453 / 345,146 | 347,785 / 343,803 | 259,380 / 259,957 | yes / yes |
| bolt:31906:85 | listener | -34.13 | 0.87 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| now:35535:0 | statue | -156.08 | 4.87 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| now:35566:0 | statue | -153.15 | 3.23 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| now:35596:22 | statue | -0.23 | 0.67 | 13,611 / 12,731 | 3,738 / 2,888 | 3,735 / 2,884 | no / no |
| now:35596:42 | statue | -3.21 | 0.47 | 272,414 / 270,693 | 244,883 / 246,057 | 176,406 / 177,781 | yes / yes |
| now:35596:85 | statue | -147.08 | 1.60 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

MEASURED: the [catch beam](../../src/game/game.js#L155) flickers independently of the last flashlight setting. At 0.367 s after contact the beam was off and the Statue's drawn root was 0.67 m away. At 0.700 s it was on and the root was 0.47 m away. The two views differ in pose and distance as well as light. They do not isolate the effect of the beam. Both Listener catches kept the beam on at those times. The [second reader](../../tools/lib/hasp-guards.mjs) checks the beam, time, lunge progress and cut to black at all five samples of each catch.

UNKNOWN: how early a player can recognize the threat in a headset. The dark interval and the blank stand-in heads remain open. The response should preserve darkness 3 for now and keep solid walls opaque.

## Software capture

MEASURED: Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Emulated Quest 3, 640 × 640 each eye. No physical headset, live preview, hardware benchmark or new film render. The [input programs](../../tools/lib/hasp-live.mjs) have digest e8fa7eccb8d1a089199270d2b9c937a852af715ba905b7f45555049d7ca5015a. Game tree 05adbe3bb7e1c59ea2122dc3a985e2ff09909e04, owner 53c3de7ab10a03b5ff1d40bde5e90026c4b7ebea, package c76d76af5b79322fc1aa34ef33075bc4b546c472a200dcee99268623543c8a62, stage a9aac71ada3feefd33df2002d9f5ee47ad4c3a9af3747b7089b5f321f86d0e53.

| Visit | Packets | End step | Rule callbacks | Stereo samples | Layers | Exposures | End night s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4,384 | 293 | 1 | 6 | 0 | 73 |
| flight | 827 | 21,001 | 1,401 | 9 | 38 | 7 | 350 |
| pull | 851 | 21,511 | 1,435 | 2 | 10 | 7 | 358.5 |
| bolt | 1,072 | 31,906 | 2,128 | 9 | 36 | 9 | 531.75 |
| now | 1,215 | 35,596 | 2,374 | 8 | 39 | 11 | 593.25 |
| secure | 1,229 | 36,259 | 2,418 | 24 | 136 | 12 | 604.25 |

- Five reduced 144 px per-eye controls: 6d8b75fc52cee484a5d9c2ec2cbf17b7c0d3a684d84692eda079e6a59f017a6c. The full [software recording](../../tools/lib/hasp-run.mjs) includes one separate probe. Each visit used 126 requests for 125 distinct resources. Full index 177b8764bb29ea8a64eac63fba194c668e5ae571c303d3722eab1309f41f1e94: 120 files, 114 lossless images or differences, six compressed logs, 30,514,674 logical bytes.
- 5,288 packets, 10,049 rule callbacks, 53 stereo samples, 265 layer records including 151 exact copies, 46 camera exposures and 1 camera refresh between a moving and a held frame. Summaries 3e6edf744b31c96c7285909fa6a22ba5df35498b7579774c365f7bba02bbc2d0, eye record 8f2410186c944291c8d933b70e2deacc5270d6da860600a93aa23386e3b9a129, findings 53c5952318c626469c3b710a86a62e12b09b7cbf8ecd98477b17f3d4e24c2d63.
- The first archive stopped on this refresh. Five complete visits passed their original digests. Only the last visit ran again from the title. All 64 layers written before the stop matched the replay byte for byte, list 518c7bbad8bdfdde359e80d082e2fbefd89104d574d06f5bf3b3480fdbd00b21. All held images matched their restored images. Both eyes rejected a test change outside the screen.
- The [independent reader](../../tools/lib/hasp-guards.mjs) checks the controls against the full visits, verifies input and event timing, splits the eyes, recalculates direction and counts pixels. It rejects swapped eyes and a changed green-lens count. Result 795e9f973756a23b1c66c93fc080334959c09a08b5e2ae146011f843c8f77587. The earlier case and recorder programs still match their pinned versions. All twelve R673 picture rows passed the shared reader again.
- [The previous managed request](lead-1138-spill.md#software-capture) returned brokered_sandbox_required with an instruction not to start GPU work. No repeat submission, different provider or personal render. UNKNOWN: managed hardware result for this route. The [reproduction steps](../../FLOWS.md#reproduce-the-locker-test) distinguish simulation from reading saved software captures.

## Pictures

MEASURED: [four 1280 × 2100 sheets](../../tools/lib/hasp-stills.mjs), three unaltered moving stereo views on each. The labels sit outside the eyes. All twelve rows were compared with the captured views and each sheet was viewed at full size. Record 8437b5bd5fb783bb9fa64ed999f424759cfa2d9200f6a5c0c1c26e2c94fe8ba0.

- [1376](../../deliver/Horror%20VR%20Game%20-%201376%20-%20Office%20sprint%20and%20the%20Listener%20catch%20at%20the%20locker%20in%20emulated%20VR%20-%201280x2100.jpg): the sprint across Security, the prompt at the locker and the Listener lunge before the pull.
- [1377](../../deliver/Horror%20VR%20Game%20-%201377%20-%20Pulling%20the%20locker%20open%20and%20reading%20the%20case%20alert%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg): a full left-hand pull on the quieter route, the view through the locker and the case fault on Camera 2.
- [1378](../../deliver/Horror%20VR%20Game%20-%201378%20-%20Closing%20the%20Antiquities%20case%20and%20turning%20the%20key%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg): the door swing, the left wrist on the key and the green light after release.
- [1379](../../deliver/Horror%20VR%20Game%20-%201379%20-%20Statue%20catch%20after%20the%20repair%20and%20the%20same%20route%20ten%20seconds%20later%20in%20emulated%20VR%20-%201280x2100.jpg): the dim Statue in front of the player, its brighter lunge and the clear tablet on the delayed route.

## Next playable step

R675: continue the same Night 1, seed 12, from the title with the exact R674 secure inputs through step 36259. All three repairs are complete but the guard is still in Antiquities at 604.25 s. Turn to locate the Statue, compare a sprint with a quieter escape and try for cover or dawn with the sticks and a real grip. Keep the failed approach, the view back and any catch. If the guard survives, show the doors, night report and a fresh start. No state injection, skipped time, teleport or moved enemy. Check current managed GPU instructions first. Use a time-limited managed GPU for new views when available without repeating the prior refused submission.

UNKNOWN: physical Quest performance, signed-out access today, private preview revision, human recognition, grip comfort, complete balance, final creature art and sound. No quality score, phase gate, freeze or deployment.
