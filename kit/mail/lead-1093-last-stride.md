# Horror VR Game · The last stride

Dec 23, 5:47:50 AM MT. Job 475, lead 1093. MEASURED in the installed game, in two separate plays from the title on an emulated Quest 3. Leaving two seconds later changed which stand-in caught the guard. The Lamplighter’s face dropped below view on the last stride. On the later run the Listener first appeared in both eyes 0.15 s after catching the guard from behind. Neither visit was a win. No gameplay, camera, patrol or lighting change.

## What the player sees

- [1214 · A threat straight ahead](../../deliver/Horror%20VR%20Game%20-%201214%20-%20Running%20west%20toward%20the%20Lamplighter%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg). The Lamplighter is in the beam a quarter of a second before the catch. On the last free step, the top of its head and the block shapes of its body remain but the face has slipped below the frame. The close-up is 0.30 s after contact, not the view at contact.
- [1215 · The threat behind](../../deliver/Horror%20VR%20Game%20-%201215%20-%20Waiting%20two%20seconds%20and%20getting%20caught%20by%20the%20Listener%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg). The last free step still shows the Lamplighter at the far end. The Listener enters at lower left 0.15 s after catching the guard. At 0.20 s both figures register in the same view. This is already the catch, not advance warning.

Both are original, unbrightened 640 × 640 player views side by side with labels outside the scene. The three rows of each sheet come from the same run. Removing an actor is a measurement only. None of the six rows is a removal view.

## The two departures

MEASURED: the guard walks from Security, waits at D11, goes through, turns west and clicks the stick to sprint with the right flashlight on. Departure is the end of the wait, not the first instant of running. The sprint starts at body steps 16834 and 16954. Both guards look straight down the corridor. Neither grabs a hiding spot.

| Run | Leave (s) | Listener hunts (s) | Lamplighter hunts (s) | Catch (s) | Last free step | Contact step | Seconds from departure |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| west | 279 | 280.5 | 281.5 | 284.75 | 17085 | 17086 | 5.75 |
| late | 281 | 281.25 | 283.25 | 285.25 | 17115 | 17116 | 4.25 |

The 120 extra steps of waiting move the catch just 30 steps later. That leaves 90 fewer steps, or 1.5 s less time, after departure. Both reports read 2:22 AM with 0 of 3 faults fixed and name the correct attacker. Both record a catch while travelling. Each run samples black at +85, +120 and +179, the return to the title at +180, and the title again at +240.

Night rules update every 0.25 s. The game reads the rule event on the next 60 Hz body step. After contact the night stops; a plus sign denotes elapsed presentation steps since that contact, not a continuing game clock. We sampled every step from contact through +12. Later samples have gaps. The displayed angle is measured from the view midpoint. The two distances on the last free step are horizontal distances to the drawn bases, not distances to the face or path lengths for sound.

### The Lamplighter ahead

MEASURED: on step 17085 the Lamplighter is 1.10513 m away at −2.79° and the Listener 5.02249 m away at 179.47°. The first sample that passes the whole-figure contrast test in both eyes is step 17071. The previous sample, 16891, fails. There are no pictures between those two markers, so this does not time the start of visibility.

A strong contrast result does not mean a full face. At the bottom edge, the figure changes 211/210 pixels inside the projected head area on the last free step and 286/286 at contact. The head centre is 61.66° below level at contact and 69.31° below on the next step. At +6 the projected area first clears the frame edges in both eyes during the catch. By +12 it touches the bottom again. These are stand-in proportions, not approval of a catch.

### The Listener behind

MEASURED: on step 17115 the distant Lamplighter is 9.20398 m away at −0.33°. The Listener is 1.92115 m away at 178.82°. Its head starts the catch behind and below the line of sight. Removing that rig makes no pixel change in either eye at any sampled approach point or from +0 through +8. Its centre moves into the forward half-space at +6, which is not yet in the picture. At +9 the left and bottom edges cut the projected head. At +11 it has 16 pixels of margin in each eye.

At the Listener catch, removing the Lamplighter changes 682 pixels in the left eye and 680 in the right. The fixed grid counts 13 and 10 blocks respectively, so the right eye misses the 12-block threshold. Of 16 grid alignments, including the original, 12 pass on the left and 11 on the right. The figure is faint, not absent. Both stand-ins pass the fixed grid at +9 through +12. At +12 both pass all 16 alignments in each eye. At +18 removing the distant figure changes no pixels in either eye. No proof that a player recognises either face or gets a warning before contact.

## Light and framing

MEASURED: both catches keep the same level view facing west. The [aim check](../../tools/lib/between-aim.mjs) traced the light from its actual origin to a target ten metres along the beam. Its ray passed through the recorded head joint at every sampled lit catch pose. At contact the body origin is 0.06666667 m ahead of the displayed head in each run. That is one running step. The gap is gone on the next step; the Lamplighter centre is then even lower. The gap alone does not explain the framing. Aiming more light at the same place would not move it into the view.

| Run | Step | Head yaw (°) | Head pitch (°) | Forward (m) | Both eyes pass with margin |
| --- | ---: | ---: | ---: | ---: | --- |
| west | +0 | 1.49 | -61.66 | 0.1325 | no |
| west | +1 | 2.73 | -69.31 | 0.0944 | no |
| west | +6 | 1.37 | -30.43 | 0.4499 | yes |
| west | +9 | 0.65 | -28.79 | 0.4508 | yes |
| west | +11 | 0.90 | -26.08 | 0.4490 | yes |
| west | +12 | 0.96 | -24.46 | 0.4469 | no |
| west | +18 | -0.36 | -9.15 | 0.4443 | no |
| late | +0 | -178.46 | -40.94 | -1.1146 | no |
| late | +1 | -163.67 | -39.30 | -1.1340 | no |
| late | +6 | -89.27 | -39.25 | 0.0150 | no |
| late | +9 | -44.64 | -37.38 | 0.8060 | no |
| late | +11 | -14.86 | -34.32 | 1.0252 | yes |
| late | +12 | 0.03 | -32.33 | 1.0169 | yes |
| late | +18 | -0.28 | -15.16 | 0.6779 | yes |

Positive forward is in front of the displayed eyes. “With margin” requires a contrast pass, changed pixels inside the projected head and at least one pixel to spare on every edge of that projection, independently in each eye. Other body parts may be inside this outline. It is not a facial-feature test.

### Pixel checks

MEASURED: for each non-black gameplay sample, compare normal, no Lamplighter, no Listener and normal again without advancing the simulation. Omit only the draw parts of one rig; retain the original light, pose, camera and game state. Reject the measurement if the original display and frozen normal disagree or if the restored image differs. The [eye check](../../tools/lib/between-eyes.mjs) measures the effect of each rig independently. The [existing contrast test](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 blocks with a mean brightness change over 12; a pass needs at least 12 such blocks averaging at least 16. Shifting the grid is a sensitivity check, not a replacement for a failed row.

Counts below are left/right. “Attacker” means the one that catches the guard. “Head” counts pixels changed by more than nine in the sum of RGB inside its projected head. Margin is the nearest distance in pixels from that projection to an image edge. A dash means no projected head. Bottom is the number of head signal pixels on the last image row.

| Run | Free step or +age | Lamp blocks | Listener blocks | Attacker pixels | Head | Margin | Bottom |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| west | 17071 | 711/689 | 0/0 | 12818/12252 | 1179/1176 | 237/237 | 0/0 |
| west | 17080 | 2513/2460 | 0/0 | 47129/46008 | 5961/5951 | 134/134 | 0/0 |
| west | 17085 | 3937/3457 | 0/0 | 78640/71109 | 14930/14703 | 0/0 | 211/210 |
| west | +0 | 3343/3030 | 0/0 | 58065/50670 | 17955/17960 | 0/0 | 286/286 |
| west | +6 | 2345/2036 | 0/0 | 42177/36844 | 24642/24323 | 12/12 | 0/0 |
| west | +8 | 2526/2239 | 0/0 | 45213/39892 | 27614/27346 | 9/9 | 0/0 |
| west | +9 | 2782/2451 | 0/0 | 49016/43305 | 31171/31142 | 9/9 | 0/0 |
| west | +11 | 3621/3148 | 0/0 | 62356/54516 | 43982/43843 | 3/3 | 0/0 |
| west | +12 | 4197/3676 | 0/0 | 73163/64740 | 53469/53149 | 0/0 | 43/41 |
| west | +18 | 10060/9704 | 0/0 | 168679/158897 | 155330/155822 | 0/0 | 122/127 |
| late | 17101 | 35/39 | 0/0 | 0/0 | 0/0 | –/– | 0/0 |
| late | 17110 | 45/49 | 0/0 | 0/0 | 0/0 | –/– | 0/0 |
| late | 17115 | 55/61 | 0/0 | 0/0 | 0/0 | –/– | 0/0 |
| late | +0 | 13/10 | 0/0 | 0/0 | 0/0 | –/– | 0/0 |
| late | +6 | 13/13 | 0/0 | 0/0 | 0/0 | –/– | 0/0 |
| late | +8 | 13/13 | 0/0 | 0/0 | 0/0 | –/– | 0/0 |
| late | +9 | 13/13 | 838/742 | 19106/16649 | 5107/4048 | 0/0 | 99/76 |
| late | +11 | 14/14 | 2337/2188 | 38777/35589 | 13119/13240 | 16/16 | 0/0 |
| late | +12 | 40/45 | 2506/2324 | 42714/38670 | 13805/13821 | 39/39 | 0/0 |
| late | +18 | 0/0 | 7267/6833 | 130093/123547 | 57673/56803 | 98/98 | 0/0 |

## Reproduction record

MEASURED: [replay instructions](../../FLOWS.md#replay-the-last-stride). Installed 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, tree ed35208c33240d432ad8199e8d14306c26e90933. The 132-file package b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536, script 569a1d827654c5c8bd3a527278044574b32b2ee82e6a832d82328b712043e337, was checked again against the same game. Chromium 159.0.8154.6, IWER 2.9.2, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Each visit used the Meta Quest 3 profile, seed 425, 123 requests for 122 distinct resources. No failed or blocked requests, script errors or early stops. The two browser visits ran separately. These were controlled samples on the software renderer, not measurements of frame rate on a physical headset.

The [recorder](../../tools/lib/between-live.mjs) prepares 12 controller programs. Two were recorded here. It skips default-framebuffer draws only on unsampled packets. The [audit](../../tools/lib/between-audit.mjs) replays the body and rules against the [controller rehearsals](lead-1092-between-two.md#corridor-rehearsal). The added view samples did not change the body path, events or result. West used 393 packets and 1,140 rule callbacks; late used 394 and 1,142. Across 34,202 body steps, 66/66 stereo displays matched, with 234 diagnostic reads and no unmatched live views. The original and two repeat [paired reports](../../tools/lib/between-report.mjs) agree byte for byte: 4f6ce22983b13b0b53c1f8ae7bff950c4739f8821c66fc0597d457c3bce448b3. Repeated light and pose check e8a52ef4e2f87ee217860201f7eadc1c7993c55eb9a6c2143f33266cbc590aca. [Six picture rows](../../tools/lib/between-stills.mjs) 5200fa9e83fe03d92a01a7f10649d07561ba8cff1bd44e045eaebe6a13127bb6.

| Run | Visit | Observations | Sampled controls | Browser program |
| --- | --- | --- | --- | --- |
| west | 9b08330914ed98a1cc144e2acb519d12e54f6189710489af427fde53b93dc70f | 0bd7c71f8122bd4f76985f8b633b1e31ae7a4faf064e203da79d1ce7cbf48283 | e97930c9f190cf225dd378fcb70875ff7a0b9b59f9d33dc50aa94d98fc761faa | a58cf220ad9119fca6f829ed30c209a496b29ca7bb96ac742536c10fc954c3d3 |
| late | 7914914d509cc01f03ef9c156b352cef97fcc9707f8bfce9c48bf21748f8c08c | b22ec8ef224d2c4c7b033003139d59b5cd10538128c562433cc0c86eb7bdbdf6 | c82588fbfd2f65296b7827bd57593e970cbe5ae1105e6f36c93d8fc2d0426d27 | 2320753d28c48108a1571cd3a79267137abea9e6e76ff72e80dcbfbd9f7feff5 |

| Run | Original controls | Body | Rules | Requested sounds |
| --- | --- | --- | --- | --- |
| west | 81642a0f840ce864d6e849e5ac29da6084b5be712e1521e231d2e511b24fb1ff | 0d6530a2a758c46412ae344c49bb830e74bc4d3601c0537bff3ca8074667332d | 642a5d57ea4c25e5b0e5df729b07bba59d0f159aae33353b01604b28c7e52cc0 | 67df395f98161cbd307701553afd6dbac7aa32ab13e53822c2621fbdb448462e |
| late | b7d9e5bf377718815836a49c27f22b0396b56ed30a04b9030511800525167f48 | 19fdade3963f60a8ce5d8f7b7a408aaf844dc7f87ab52665fcf1e00c09f493d3 | f00283741ce328630f7ff93ec2a0e1e24e11aba3fbe477eb8213bf5698f262a4 | dbe9c7f9e226dcf04234f698c5c0bb88c305a162730093ee442029026b08cc51 |

The tests rejected altered packet, clock, grip, sound, event and Listener path records. Separate image checks covered changed colours, false restoration, an empty difference, a missing picture and eye edges. The aim checks rejected a reversed beam, falsely synchronised head and shifted joint. With playback off, 3,672 and 3,677 sound requests matched the rules, including both hunt starts, the scream and a catch hit with a 0.4 s delay. UNKNOWN: how the warning sounds, whether a player notices it, real-device comfort, performance and final creature recognition.

## Next playable step

R624 continues from the two saved lit runs. Record dark and shoulder from the title on seed 425 in the installed game. Keep the same west departure at 279 s. Compare the flashlight off and the voluntary look back, with both normal eyes restored after each actor omission. Measure whether and when the Listener becomes visible before contact and whether the Lamplighter stays in frame on return. Then test the H9 trolley: early, edge, shelter and open, including the left grip, nearest search and first actual hidden display at step 16926 on early. Compare departures 16579 and 16580 with and without the grip. Keep stick movement, darkness 3 and real outcomes. No forced gaze, placed enemy, boosted light or checkpoint jump.

Keep the low head, the delayed rear reveal and the distant figure's right-eye contrast miss open separately. Do not turn the camera for the player or change the lighting to hide a framing problem. The pictures show where to improve the attack motion. They do not select a final trailer take.
