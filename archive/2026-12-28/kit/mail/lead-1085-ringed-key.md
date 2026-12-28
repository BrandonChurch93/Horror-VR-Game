# Follow the ring in the Armour hall

Dec 22, 11:54:49 PM MT, lead 1085. MEASURED on seed 20 in the compiled game with emulated Quest 3 controls. The panel now tells the guard to hold the ringed key and counts the four holds. The same left-hand presses cleared the alarm at 540 s. The guard hid in the sentry box and reached 6 AM with all three repairs.

## What the player sees

The pictures show the actual left and right views, at the original exposure. The labels give seconds since midnight in the game. Only the middle strip enlarges the panel. The alarm flashes during the repair.

- [1190: Same pose and flash, old wording above and new wording below](../../deliver/Horror%20VR%20Game%20-%201190%20-%20Armour%20hall%20keypad%20instructions%20before%20and%20after%20in%20emulated%20VR%20-%201280x1400.jpg).
- [1191: The ring moves to 5, 9 and Enter before the glove lifts, at 2×](../../deliver/Horror%20VR%20Game%20-%201191%20-%20The%20ring%20moving%20to%205%20then%209%20then%20Enter%20in%20both%20emulated%20eyes%20at%202x%20-%201280x2100.jpg).
- [1192: Enter through the flash, the last countdown and the green signal after release](../../deliver/Horror%20VR%20Game%20-%201192%20-%20Holding%20Enter%20through%20the%20flash%20and%20releasing%20after%20green%20in%20emulated%20VR%20-%201280x2100.jpg).

## Which key comes next

“Key in the reset on the wall panel” did not tell the player whether to tap or hold. The new line is for a hand on the panel, not the keyboard or the fallback trigger. The number in “2 of 4” is the second hold, not the key labelled 2. The ring points to 5.

In all three changes of key, the previous cap was still down when the ring moved. The [hand instruction](../../src/game/input.js#L99) follows work already credited by the night rules, not the last fingertip contact. Each second of credited work advances the ring once. An unfinished hold can be resumed. There is no new input, forced movement, reset, light change or change to how long a press takes.

| Step | Night (s) | Under finger | Ring | Quarters credited | First line for this key |
| ---: | ---: | --- | --- | ---: | --- |
| 31893 | 531.5 | none | 1 | 0 | Hold the ringed key: 1 of 4 (4.0 s) |
| 32176 | 536.25 | 1 | 5 | 4 | Hold the ringed key: 2 of 4 (3.0 s) |
| 32251 | 537.5 | 5 | 9 | 8 | Hold the ringed key: 3 of 4 (2.0 s) |
| 32326 | 538.75 | 9 | Enter | 12 | Hold the ringed key: 4 of 4 (1.0 s) |

The rules credited 16 quarter-seconds. At 539.75 s, one quarter remained. The timer displayed 0.3 s because it rounds to one decimal. At step 32,401 the alarm stopped, the ring and words disappeared and the light turned green with Enter still depressed. At step 32,435, 540.5 s, the finger was clear and the signal was still green. The count of bright green pixels was 101 left and 130 right at both displays, as it was in the original.

## Both eyes during the flash

MEASURED: 49 instructed displays in each recording. The entire instruction board stayed inside both emulated eyes at those displays. Its closest projected edge was 181.86 pixels from the edge of a 640 × 640 eye. The table counts changes to native RGB pixels at the same pose in the old and new builds, before compression for the pictures. The lamp column is the intensity of the flashing light, not the panel signal or the flashlight.

| Step | Night (s) | Ring | Under finger | Lamp (cd) | Words in the game | Changed left | Changed right |
| ---: | ---: | --- | --- | ---: | --- | ---: | ---: |
| 31893 | 531.5 | 1 | none | 0 | Hold the ringed key: 1 of 4 (4.0 s) | 4,895 | 4,894 |
| 31959 | 532.5 | 1 | none | 0 | Hold the ringed key: 1 of 4 (4.0 s) | 5,059 | 5,084 |
| 32019 | 533.5 | 1 | none | 0 | Hold the ringed key: 1 of 4 (4.0 s) | 5,059 | 5,084 |
| 32079 | 534.5 | 1 | none | 90 | Hold the ringed key: 1 of 4 (4.0 s) | 5,536 | 5,509 |
| 32120 | 535.25 | 1 | none | 90 | Hold the ringed key: 1 of 4 (4.0 s) | 5,536 | 5,509 |
| 32131 | 535.5 | 1 | 1 | 90 | Hold the ringed key: 1 of 4 (3.8 s) | 5,550 | 5,521 |
| 32176 | 536.25 | 5 | 1 | 0 | Hold the ringed key: 2 of 4 (3.0 s) | 5,104 | 5,123 |
| 32206 | 536.75 | 5 | 5 | 90 | Hold the ringed key: 2 of 4 (2.8 s) | 5,566 | 5,540 |
| 32251 | 537.5 | 9 | 5 | 0 | Hold the ringed key: 3 of 4 (2.0 s) | 5,101 | 5,122 |
| 32281 | 538 | 9 | 9 | 90 | Hold the ringed key: 3 of 4 (1.8 s) | 5,544 | 5,528 |
| 32326 | 538.75 | Enter | 9 | 0 | Hold the ringed key: 4 of 4 (1.0 s) | 5,044 | 5,068 |
| 32356 | 539.25 | Enter | Enter | 90 | Hold the ringed key: 4 of 4 (0.8 s) | 5,548 | 5,528 |
| 32386 | 539.75 | Enter | Enter | 0 | Hold the ringed key: 4 of 4 (0.3 s) | 5,089 | 5,104 |

At the 50 matched stereo samples, 37 were identical and the 13 above differed. The 137,245 changed pixels summed over the 26 eye images all lay inside the projected bounds of the instruction board. Each key was sampled at 0 and 90 cd: 1: 3 off, 3 on; 5: 1 off, 1 on; 9: 1 off, 1 on; Enter: 2 off, 1 on. Across all 128 readings, including checks with a figure omitted and restored, the only 39 that differed were the three draws of each of those 13 views. The player saw the normal draws, not the diagnostic ones.

The flash itself remains very strong. At an unchanged pose, the control from 532.5 to 533.5 s had no pixels brighter by more than 36 summed RGB levels. From 533.5 to 534.5 s, 406,565 left and 406,654 right pixels out of 409,600 per eye brightened by more than that. In 1190 the words cross the edge of the grey panel and have little contrast during the flash. In 1191 the glove all but disappears in the dark. These pictures retain the game exposure. UNKNOWN: comfort and how easily a person can read the words or pick out the ring on a real headset. This test checks rendering and fit, not safety.

## Checks outside the keypad

The [previous walk](lead-1084-trolley-armour.md#the-three-approaches) and this one both start at the title, without a saved position. Both use the same inputs through the trolley, the breaker, the boiler gap, the recorder and the walk from Security into the Armour hall. The flashlight stays off at the panel. The tablet was up for 8 recorded displays earlier in the night. No Camera 3 picture was added at the last alert. After the keypad the guard used the same sentry box grip. The last rule time was 719.75 s, step 43,186, and the title reported a win with three repairs.

The [recording check](../../tools/lib/ringed-proof.mjs) matched all 1,340 controller packets, 2,880 rule updates and 13,239 sound events. Playback was off. Only the game prompt, its displayed line and the rendered line list differed on the 49 J6 displays during play. The input comparison includes the actual controller poses, both sticks and the left index finger. The independent replay matched the 54 panel observations, 239 contact steps and all movement. Running it first against the original words, then against the installed change, gave the same report.

The test rejects the old or preceding line at each change, a wrong key, a line left after green, an unexpected tablet lift and an extra sound. The [pixel check](../../tools/lib/ringed-eyes.mjs) also rejects an altered corner of either eye and a purported update with no changed pixels. These tests change private copies, not the recorded night.

The repository gate, 18 XR board checks, item ownership checks and all 339 [hand checks](../../tools/handpart.mjs#L600) passed. Both flashlight hands, the keyboard, mouse drag, trigger-only use, interrupted holds and the other eleven repairs were checked separately. Those are logic checks. Only the left hand was used for the compiled keypad walk.

| Simulated play | Nights | Win rate | Round 15 | Difference in points |
| --- | ---: | ---: | ---: | ---: |
| careless | 1,500 | 4.7% | 4.7% | 0 |
| average | 1,500 | 54.7% | 54.7% | 0 |
| careful | 1,500 | 71.2% | 71.2% | 0 |

The separate frozen simulator comparison matched 600 of 600 outcomes. The table was verified and supplied through a pipe in the isolated checkout. All 13 human-input checks passed, including 600 matching replays. The 12 browser outcomes matched Node. Five Film frames matched in reverse order, on fresh loads and against the earlier R599 results. Desktop smoke passed. The stock browser client entered the Security office with the flashlight on. These checks do not constitute a completed physical Quest test or a quality score.

## What still needs a look

Two earlier light-switch displays and four trolley displays still had instructions extending beyond an eye. They occur at steps 4,568–4,569 and 4,791–4,794, not at the keypad. The [two losing approaches](lead-1084-trolley-armour.md#before-and-after-contact) remain separate evidence: the Listener caught the sprint at 518.5 s, the Statue caught the sneak at 536.5 s. Each approached from behind. Neither showed during the sampled pursuit. The keypad change does not fix that.

### Looking back without changing the path

MEASURED in game logic only: six runs, three per route. On each route the original and a control with more frequent input samples gave identical movement and rule hashes. The third run used a preset headset rotation, with the left stick turned to compensate. No enemy position was used to steer. Compared with the original, the maximum position difference was under 0.000001 m and the maximum speed difference under 0.000001 m/s. The heading changed, so the full movement hashes differ. The pace, actions, enemy senses, events, sound requests, chase times and catches matched. The flashlight and tablet stayed off on both final approaches.

| Approach | First pursuit (s) | Contact (s) | First sample within 40° when looking back | Straight / turned samples within 40° |
| --- | ---: | ---: | --- | --- |
| Sprint, Listener | 512.5 | 518.5 | Step 30,990, 5.704 m, −38.282° | 0 / 23 of 80 |
| Sneak, Statue | 535 | 536.5 | Step 32,101, 5.021 m, −20.155° | 0 / 11 of 11 |

The 40° test measures horizontal direction to the actor's origin, not what was drawn. The samples are unevenly spaced. Their counts are not durations. One movement step before contact the Listener was 1.853 m away at −11.043° instead of −161.043°. The Statue was 1.304 m away at 18.630° instead of 153.630°. The guard was already still for that last Listener sample, but was moving at the first one within 40°. The Statue test used a continuous sneak at those ten closing samples. These are artificial tracked poses, not advice to twist around in a headset. UNKNOWN: occlusion, contrast, recognition and warning time in either eye after the turn.

R613. Check both eyes in the compiled R612 game on the sprint and the sneak from Security, looking ahead and looking back. Use the four fixed controller sequences from the six logic tests. Start at the title on seed 20. Keep each route and its own timing. Compare the last ten selected steps before contact, as well as the earlier pursuit. Find the first and last clear player views of each stand-in, not just its bearing or the lunge. No camera assist, steering from enemy data, teleport, patrol change or extra light. Keep level 3.

## Reproduction record

[Replay instructions](../../FLOWS.md#follow-the-ring-in-the-armour-hall). Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). The runner kept the same rule and input schedule, omitting canvas draws on 1170 packets. Initial clock and frame offsets in this comparison: 0 and 0. The sampled views are not continuous footage or a real-time speed measurement. No cloud GPU, physical Quest, signed-out address, audio playback or final render was measured here.

- Game 0329b06f159e291c17c8ebcc8d8a8c6a845f1753. Tree 86ae0cfd0549d55d838b253a58215d46930c0009. Parents: records 491c551e7da5aeab42385768ef308916763db2f1 and night owner 25cf626c431b3803394bcb46a1f66823b2e9649b. Bundle a4c32ac06313cd1b650c829e5f0ce768520d1b6bfe48c39761f9018970925cbb. Original game 5f2dfc410eb895698785cab0af681222b18d7a36.
- Browser entry assets/index-D8md7UOa.js, SHA-256 4b3a72a956f7e2de6356d68fbef21beacc4646e66724f20f9933d46da988bad0. Page 8f89cf2021add4e78502a2a8a40ef15a41582eef3494c8c5e2424f11fe7c3e20. Package ccec90dc8977a53d29fdd7981bd76860df08dd69c219df875c39434c6ff73701. Only the script and its page reference changed among 132 files. Unchanged 130-file set 068e8f13d9753d6415214b22dfb7091c4e6cb085bde2926c2f8271181d064bd8. All 123 recorded local replies matched the installed package. Armour hall 9b058f7ca320af2b6213b7dbcc425730ec9edbf8f08fbf267370cacb43ffb64c.
- Inputs 5319dd22e2eeb87db133785295a10d3835054f14177902ce842b7b85e9a11e51. Observer 0c15ec9d139e52c2182e64129ce9be6ac1fb66d4cae972d3031550d7e4435371. Controls 188d88d0925fce597f620e34c1b4ed7727228ceb234b67b2aaf4142be8e78386. Previous visit f0ed288feabfd0e20f51fd584d8f7aec940fc17a11a185248a1d3fadc3c7759d. Revised visit dcd1bf3bf1ea27e63d82bfcc66e41da90b4f89df2799fbad04377bf1a93b3c8e. Observations 0cb7316381c27d8c27d94c353ad9cf2843b925eab502bd4a4f3538cf10d4cd83.
- Body 1adca436adb029fb93ff26143d27cf40a0a7f23e092f496aee7ecd165220d582. Rules 0950b30b3be0e0836a404db53f23b37b18bd62f273cb69a2ce41dd88e1839f79. Rule callbacks 1f70340ddffa4fdb5d2119302f62c667dc92a19651f592e35beb5094ce0f3852. Sound requests fbcee4437edf39184d2972d04c4eef32d7b7822b210efbfebed75a58e8888bb3. Physical keys b2e1e5c47abe7d0481de2766cb6f3c91cdc9e1fea27eaaca34d4fdbf708845d7. Earlier guide comparison 48dedf3753bbe88706181f2aabf6be4729589b56a3bdc4ac0a52ac5014262523. Displayed lines 8af42834e3f3c65efdd8cfb9829047a0b092d9c11f207a2e8011840591eb7a9a. Full replay a33084b58bc5e9b347c3a22fad61db9fed91c46d291d8c89c9da78b8484f5566.
- Stereo 0c4d041b3004eb4b31bf762c574d21e3f0b309d0d703dec6691da934eb749439. Table of changes 6b67f0417f78d293d19fa8116974c4ab7d5977426f3923ff50606975e4303b4b. Picture record 80e2c5b1b3fda45d3bff9b2d4d61a438751a756f216fac53433af3076d9ac383. Browser client PNG fc6b7b61158ceeaec98516ee8b34cf000061d6fe7570e5e726e38d8f7b1e82d2. Installation evidence 6e85c96f4b2ab639d2a89c1428555a3b21f1fb21c7bf3c1af6d6f3e362d385e1.

| Check | Result file SHA-256 |
| --- | --- |
| xrboard | 54ead64dc118742a3847156fde2f7cc2e8f44f4796c751a5082f882e3843b626 |
| handpart | 8842e9cefa3e597cb3cc71d7ad8548cfb878f7d05e3a3323a558fd805b231f0e |
| balance | 1f5a2458c5f772c17656bbe8c7d14d96928e73e72f8bca1b748c0ca6c0b0ecf8 |
| balance-original | 68221fe097c9afae43c42f37c0ad92155dc1ed6c20133bd256e35e0b578d6d6f |
| human | f32bec8d3925e09be166b40c9817b8671ddbf153a7d1bfe14a2d2c4feddea1af |
| rules-browser | 36f680117d441365458948c5cfa1597ac6e09d9871792ccc9efe2d59fe9573d3 |
| determinism | 0ce3ebad302a3101e9234413c70e9a3e08c6bef329e1f018402de01c3daa861c |
