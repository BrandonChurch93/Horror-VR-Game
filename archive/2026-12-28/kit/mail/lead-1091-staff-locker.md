# Horror VR Game · The Staff locker

Dec 23, 4:25:40 AM MT. Job 473, lead 1091. MEASURED in Quest 3 emulation. Starting at the title, the guard took the jar, sneaked around the Staff table, pulled the locker open, hid, watched the Listener search and pushed back out with the jar still in hand. Throwing it on the same route got the guard caught inside. On a later patrol the Lamplighter entered head first, without a staged camera or a placed enemy.

These are controls for the rough game, not a new build of the player or a quality pass. Both creatures are stand-ins. The exit instruction crosses the handle, and the glove contributes no pixels at the first squeeze. The proposed change stays out of the game. [Replay instructions](../../FLOWS.md#replay-the-staff-locker).

## What the player sees

- [1208 · Carry the jar, look through the slats, push out](../../deliver/Horror%20VR%20Game%20-%201208%20-%20Carrying%20the%20jar%20into%20the%20Staff%20locker%20and%20pushing%20back%20out%20in%20emulated%20VR%20-%201280x2100.jpg). The first row is the outside grip, not a pickup. The middle is the first clear display from the matching slat recording. The last shows the words across the grip before the exit starts.
- [1209 · The Listener searches or catches the guard](../../deliver/Horror%20VR%20Game%20-%201209%20-%20Listener%20stand-in%20searching%20after%20the%20carry%20and%20catching%20the%20guard%20after%20the%20throw%20in%20emulated%20VR%20-%201280x2100.jpg). The first row is the carry at 46.5 s. The next two are the throw at 46.25 and 46.75 s. They are not three consecutive frames of one chase.
- [1210 · Head first, then a separate catch](../../deliver/Horror%20VR%20Game%20-%201210%20-%20Lamplighter%20stand-in%20entering%20head%20first%20and%20a%20separate%20locker%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). With the light off on approach the head and neck precede the torso in the doorway. The last row is a different sprint with the light on at entry. It is not how the first two rows ended.

MEASURED: nine live stereo frames from the installed game. Each 640 × 640 eye is shown at its original dimensions. Headings are outside the game image. No omitted-layer tests, boosts, art trials or shifted words in the pictures. The proof reader checked each row against its original observation, then checked the decoded delivery pixels. Record SHA-256: 8c1567f4982c07dafcbe5843a522e38936b198972dc365912281829ef8618d61. The [older Preview 06](lead-991-night.md#preview-06) is a separate silent desktop cut with flashes at 13–14.5 s, not a recording of these nights.

## Sneak or sprint

MEASURED: seed 425, first night, left hand at N10, right hand on the flashlight. From the Security office the normal stick route reaches the Staff table at step 1014, position (45.35, 6.25). Face north at the table. Start moving at 34 s. Go east 3.8 m around the end and north 4.8 m to (49.15, 1.45). The player opens H6 by pulling the edge, not by changing the player's coordinates. A carried jar requires the left trigger on the edge. After throwing it the empty hand uses the grip. The door itself is noisy in both cases.

| Route | Hide registered | What the Listener did | Last observed |
| --- | ---: | --- | --- |
| Sneak, keep the jar | 44.25 s | Heard H6, searched, gave up at 57.75 s | Outside, still carrying at 64.5 s |
| Sneak, throw | 44.25 s | Heard the same entry and reached the locker in time | Caught inside at 46.75 s |
| Sprint, keep the jar | 37.75 s | Hunted from 34.25 s | Caught on the hide update |
| Sprint, throw | 37.75 s | Hunted from 34.25 s | Caught on the same update |

MEASURED: the two sneak visits shared 188 rule inputs, the two sprints 152. Within each pair the only changed input to the night was the thrown object at 34.75 s. The controller gestures themselves differ. Both throws released at step 2040 and landed at the same position, about (42.225, 6.09). This is not the [vending-machine throw](lead-1090-staff-throw.md).

The [catch rule](../../src/sim/night.js#L747) includes the last instant of the Listener's 2.5 s memory. At 46.75 s it had heard the same locker exactly 2.5 s earlier. The distance used by the rule was 1.975 m for the carry and 0.710 m for the throw. The latter was inside the 1.2 m limit. Both sprints had 0.571 m at entry. These are game distances, not estimates from a picture. This is one seed and one landing, not a general rule to avoid distractions.

MEASURED: the successful pull signalled at step 2572, with 200 mm of registered travel. The night accepted it at 2581. Hidden at 2656, the view was still fading at 2672 and clear at 2673 (44.5 s). After the search, a fresh trigger at 3731 and 150 mm of registered travel at 3736 sent one exit request. Accepted at 3751, free at 3796, first clear display at 3813 (63.5 s). The slat repeat matched the carry's 259 callbacks, controls and final state, plus the original RGB at both adjacent shared steps. Staying alive through 64.5 s does not mean reaching dawn.

## Head first

MEASURED: for [T4 in the film plan](../12-FILM.md#L12) the guard waited at the table and began the same sprint at 298 s. With the flashlight on, the Lamplighter started hunting at 299.5 s, saw the guard enter at 301.75 s and caught the guard inside at 304 s. The flashlight was already off by the clear inside view. In the second sprint the guard switched it off before approaching. The only changed rule input across 1,217 shared callbacks was the flashlight field, on 1,138 callbacks. There was no known hide for the Lamplighter at entry. The guard stayed inside through 360.25 s. A separate dark sneak matched the first 1,192 dark callbacks but got caught while still entering at 307.25 s.

MEASURED: the later doorway pass, looking out through H6. The live frame comes first. Stopped redraws omit the actor or just one group of meshes and put them back with the light still on. The rows count pixels in the left/right eye whose absolute change in RGB sum exceeded 9. Group masks are separate comparisons, not additive. The night clock updates at a different rate from the body, so several samples can share the same time.

| Step | Night s | Whole figure | Bulb | Face and jaw | Neck and stalk | Torso and limbs |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 21541 | 359 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| 21547 | 359 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| 21553 | 359 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| 21559 | 359.25 | 286/293 | 50/48 | 159/158 | 76/88 | 0/0 |
| 21565 | 359.25 | 458/486 | 62/63 | 209/206 | 146/160 | 47/66 |
| 21571 | 359.5 | 564/603 | 68/67 | 224/222 | 235/242 | 41/74 |
| 21577 | 359.5 | 831/881 | 70/71 | 225/224 | 391/406 | 148/179 |
| 21583 | 359.5 | 1752/1814 | 70/69 | 227/226 | 466/456 | 995/1064 |
| 21589 | 359.75 | 2322/2360 | 75/72 | 231/234 | 471/473 | 1548/1586 |
| 21595 | 359.75 | 2533/2571 | 74/77 | 240/239 | 490/480 | 1739/1777 |
| 21601 | 360 | 2733/2763 | 75/75 | 236/238 | 487/487 | 1939/1967 |
| 21607 | 360 | 2830/2825 | 58/58 | 183/185 | 439/441 | 2143/2141 |

At step 21553 the projected head alone would have suggested a sighting. Ten projection cells in each eye, but no changed actor pixels. At 21559 both eyes showed the bulb, face and neck, not the body. The body contributed at 21565. Samples are six simulation steps apart, not proof of the precise onset or duration. The earlier doorway samples did not separate head from torso. UNKNOWN: real headset recognition, warning time, comfort, final-mesh silhouette and film timing. No automatic camera turn or changed visibility rule.

## The exit handle

MEASURED: two additional visits replayed the quiet route using the installed game and VR 522's proposed H6-only 0.18 m shift. Each visit had 166 labelled actions, 211 feed entries, 259 callbacks, four original stereo frames and 22 stopped redraws. The control and proposal matched the carry on the game events, sound requests and ending. The compiled script changed only the H6 entry of the clearance table. H11 stayed at 0.06 m.

| Step | What was measured | Installed, left/right | Trial, left/right |
| ---: | --- | ---: | ---: |
| 2791 | Listener pixels changed when omitted | 3252/3280 | 3252/3280 |
| 2791 | Shared with instruction | 0/0 | 0/0 |
| 3731 | Glove pixels on first trigger press | 0/0 | 0/0 |
| 3735 | Handle pixels shared with instruction | 138/114 | 0/0 |
| 3736 | Handle pixels shared with instruction | 220/246 | 0/0 |
| 3736 | Glove pixels changed when omitted | 489/494 | 489/494 |

MEASURED: these are changed pixels, not the stronger threshold in the doorway table. At 3731 the handle itself still contributed 6,183/6,932 pixels. Even removing both the words and the handle exposed no glove contribution. That is not a zero-pixel clearance; the gap is unknown. At 3735 the gloves had 422/435 pixels. The hand action worked despite the missing first view. Do not mark the trial accepted.

MEASURED separately in [the placement check](../../tools/lib/staff-edge-board.mjs): the bar is upright, 35 × 240 × 35 mm. With the head centred, the signed gap between the board and bar in their plane changed from −55 to +125 mm for each hand. Checked 484 other-hide placements, 176 excluded cases and 4,332 H6 settings. The recorded left-trigger texture, 1024 × 256, SHA-256 22efbc04010dc1d5d361b9f894778b902ce7c476e545a31a909284330ce2171d, put bright letters across the handle's centre slice at integer turns 23° through 32° in the trial. It gave 875 bright texture samples at 23° and none at centre. These are texture samples, not eye pixels or a right-hand result. The estimate in the proposed source comment is not an acceptance measurement.

## Reproduction record

MEASURED: Node 20, Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Local emulation. Only the saved views are drawn to the main colour buffer; diagnostic replays step no game time. No headset speed or listening claim. Each browser visit started at the title, made 123 requests for 122 distinct keys, and ended without a recorded page error, failed or blocked request or aborted walk. The eight R620 visits alone gave 1,053 labels, 2,156 feeds, 60 live frames, 134 stopped redraws, 194 probes, 4,899 rule callbacks and 16,596 requested sounds. The two R621 visits are separate.

| Directory in out/work | Labels | Feeds | Callbacks | Live | Redraws | Sound requests | Last night s |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| h473-quiet | 166 | 211 | 259 | 11 | 6 | 859 | 64.5 |
| h473-throw | 129 | 162 | 188 | 7 | 4 | 510 | 46.75 |
| h473-dash | 106 | 132 | 152 | 4 | 2 | 343 | 37.75 |
| h473-scatter | 106 | 132 | 152 | 2 | 0 | 344 | 37.75 |
| h473-slats | 166 | 211 | 259 | 6 | 0 | 859 | 64.5 |
| h473-lit | 129 | 419 | 1217 | 5 | 4 | 4010 | 304 |
| h473-late | 106 | 402 | 1230 | 4 | 2 | 4098 | 307.25 |
| h473-cross | 145 | 487 | 1442 | 21 | 116 | 5573 | 360.25 |
| edge473-stock | 166 | 211 | 259 | 4 | 22 | 859 | 64.5 |
| edge473-aside | 166 | 211 | 259 | 4 | 22 | 859 | 64.5 |

| Input or result | Identity |
| --- | --- |
| Prior records | 81fd16e8e20f0d5066b2cff12bb123ed7f0ce8a4 |
| Installed game | 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1 |
| Game tree | ed35208c33240d432ad8199e8d14306c26e90933 |
| Package manifest | b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536 |
| Game script | 569a1d827654c5c8bd3a527278044574b32b2ee82e6a832d82328b712043e337 |
| R620 complete JSON including final newline | 5f427fc1c5046750fa754bb2f94f9a9b5ecadf42942295d5df821402ebb26316 |
| Installed XR settings | 2f61f4ca8ea4daf917a7d797c8360dedda80355761ddbe0b5914b237ff0d4671 |
| Local VR 522 settings | aed5d399e514080f383d62f8fa14659f434d9e5898a392d07a88c18455313483 |
| Local manifest | c7b707c3507ed11af346dc7bb359493550a7d0b0f6447fc5d3b2ed35ad6dcef3 |
| Local script | a79cf2c48185d10668a3f27b9f241dc38db193ad522260c1d78cec7cbdfe3a30 |

| Visit | Compressed recording SHA-256 | Callbacks SHA-256 |
| --- | --- | --- |
| h473-quiet | 9c10aaedb38feff969170760632dd238cb8e24f127fb8feed1a81e88c899a54e | b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96 |
| h473-throw | 948e9b5cccf649bb1ba8f19f49bcd34c74607003ec7f9a33925f508780bac11e | dd4295cabfe94e754fd68988d5a3a482d5a8422c13363d9313eebba6dc2f92d7 |
| h473-dash | b9390ed2c386a791c2326f949ce55f2fbdfeb38b28fa7f8696c2a863de472273 | f780c4d0713762bc56b9342bd44ce865a0c9593234082617ae2e008a81049fca |
| h473-scatter | 1a8fa8e402c1de30c02943cdaced39790df04848565d7064672b2bfb94b9e2a6 | 2629dddfa946a0344e6b9038a29fcc37655ca69c04a802d99ecec68465ada9c2 |
| h473-slats | cd1f5a4b58bfb9853169cb6e8b59af259efa2070573f2907da1b6efe049cd397 | b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96 |
| h473-lit | 9d9afcdc9975a47862cc2ca4a3fdeb0205266f6408908f85d392090bafadd10d | 8929406c805f7a635913a8982dbf370bec7ac2fe9f2fb5e66ebabbab64327b26 |
| h473-late | 559626fbe791d5b1e9358b70ef392ce193f901c57513fe523f171b22d5d20149 | 7be13842e94a9b1fdf7197c822dfebc9dd9026aa0410998125a619414c958a69 |
| h473-cross | af53c5036f362750c95365d4a426789ec814e73e074369a4c8d385061ebb11df | 5d12e0daaf80acc9a6b8e94d9a15fffb97d90129bd778ffc86aa9458a8ed4c53 |
| edge473-stock | 28503fbe125104c051d6f20359baccbef0dd2f9d492359563e005e868165a190 | b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96 |
| edge473-aside | a91ec03348836e269417f7062889370e082a3580f6c7fc60ca214f5f18311e82 | b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96 |

| Visit | Ordered sound request arrays SHA-256 |
| --- | --- |
| h473-quiet | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |
| h473-throw | ce464f8c7de20851586565afe0bddefb4d683158aca72f928ecd6a277e100c7b |
| h473-dash | 8fc4855d6d6f5d6aae1d994efe00bd2d1d1c889646440efb97b0f77df2a21892 |
| h473-scatter | 69896eb962c1c870cb5d7d17509eb43b4ede16a0965f10004e46ade1c36780d6 |
| h473-slats | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |
| h473-lit | c6446f93d15f7bfe1f53a4dac8283d3b9a232b7c3b2a8cb17ee6b4369364027b |
| h473-late | 08d664e14257737663eb24ef8cf32736c908d80fe76ce666f16866d6afe4db6e |
| h473-cross | 1c11c6f27be2d597efe0a7f1ea4ca1b44ffea0685adc6c0818895628be9c5e6f |
| edge473-stock | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |
| edge473-aside | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |

MEASURED: the first reader expected a boolean instead of a null brain. The next assumed the final summary carried the caught posture. Verified that posture from the live body and replay of the terminal rule input instead. The earlier exit-mask check required a visible glove at every sample and failed. Kept the missing-hand measurement explicit rather than treating it as a pass. Two complete audits matched. The checked-in report command then rebuilt the same JSON byte for byte and its compare mode checked it again. Both paired exit reads matched, as did the two placement and lettering reads.

The new report reproduced the original three picture sheets and record. Checked the single-walk and five-walk reads separately. A deliberate export to the existing report failed before any write. The original and comparison file still matched byte for byte.

## Next playable step

Use the installed game for R622. Replay the successful H6 sneak from the title, then change only head yaw toward the handle. Check 0°, 22°, 23°, 32°, 33° and 35° around the final push. Read both original eye buffers, not a texture intersection, with the existing and proposed instruction. Mirror the hand and compare carrying the jar with an empty hand on a surviving path. At the first squeeze, separate the glove from the handle, object, words, locker geometry and dark shell in zero-step redraws and require the original pixels back. Keep the Listener visible, the fresh press and hand travel, stick control and darkness 3. No forced gaze in game, moved enemy, synthetic catch or broad lighting change.

Keep the test local. Do not hide an instruction to make a comparison pass. If the shift fails, use the saved comparisons to bound a new proposal with the VR owner. Do not hold up the rest of the night for this one grip.
