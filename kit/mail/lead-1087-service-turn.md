# Keeping the switch warning in view on the turn for cover

Dec 23, 1:32:07 AM MT, lead 1087, R614. MEASURED in the compiled game with emulated Quest 3 controls. The guard can now turn toward the trolley and still see “the breaker is out” in both eyes on this route. Only the placement of this switch instruction changed. It does not turn the player or extend the glove's reach.

## What the player sees

Each row shows both original eyes, 640 × 640 apiece. The labels sit outside them. The time is the night clock in seconds, not time spent rendering. No exposure change, crop, lens correction or substitution of a test redraw for a player frame.

- [1196 · Turn toward the trolley at 76 s](../../deliver/Horror%20VR%20Game%20-%201196%20-%20Light%20switch%20warning%20before%20and%20after%20the%20turn%20fix%20in%20emulated%20VR%20-%201280x1400.jpg). At the same stick and head position the old view cuts off the right ends of both lines. With the light in the right hand the whole left-trigger instruction now sits against the wall, clear of the frame edge.
- [1197 · Turn a second time at 76.75 s](../../deliver/Horror%20VR%20Game%20-%201197%20-%20Right%20trigger%20warning%20on%20the%20second%20turn%20before%20and%20after%20in%20emulated%20VR%20-%201280x1400.jpg). The light is in the left hand. The longer right-trigger instruction also fits in both eyes.
- [1198 · Turn back, then take the edge of the trolley](../../deliver/Horror%20VR%20Game%20-%201198%20-%20Turning%20back%20to%20the%20switch%20and%20reaching%20the%20trolley%20grip%20in%20emulated%20VR%20-%201280x1400.jpg). At 76.5 s the switch line is still in front of part of the green frame. At 80.5 s the left glove reaches the grip. The separate hiding instruction is close to the top but the lettering fits. The glove is very dark and the trolley still has a rough, bright outline. These are not final materials.

## The same turn in both hands

MEASURED: the [first approach](lead-1086-two-pursuits.md#which-instructions-lose-letters) lost lettering at 4,568 and 4,569. Reusing that exact old visit and sending the same 121 input packets to the new game removed both cuts. Nine of eleven stereo frames were byte-identical after decoding. Only the two clipped switch views changed. The guard had already walked out of focus at 4,587. A missing instruction there is correct.

The other two pairs start at the title on seed 20 as well. Each one keeps the final incoming stride, turns with the stick, turns back, repeats the first turn, tries the free trigger and continues to the trolley. There is a display for each of the 78 steps from 4,544 to 4,621 inclusive. The player stops moving after the stride. To test the other line, swap flashlight and button roles, keeping the same tracked positions and timing. These are two versions of a control test, not two successful hides.

| Recording pair | Input packets | Last body step | Rule updates | Sound requests | Prompt samples | Steps with clipped fill before | After |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Original approach | 121 | 4,802 | 321 | 777 | 9 | 2 | 0 |
| Turn · light in right hand | 196 | 4,854 | 324 | 788 | 96 | 17 | 0 |
| Turn · light in left hand | 196 | 4,854 | 324 | 788 | 100 | 20 | 0 |

A prompt sample means a captured free-standing instruction. The longer counts include instructions after the switch. A cut means any light letter fill is outside either eye. The right-light misses were 4,565–4,574 and 4,615–4,621. With the left light they were 4,564–4,575 and 4,614–4,621. They are samples of these two turns, not a failure rate for the museum.

The [letter test](../../tools/lib/glance-ink.mjs) projects the centre of every nontransparent texel in the 1,024 × 256 prompt texture through each actual eye. It tests light fill separately from the entire outline and fill. Counts are missing texture samples, not letters or framebuffer pixels. Margins are minimum clearance to an eye edge expressed in pixels on the 640-wide eye, left / right. The bounds reconstructed from the four corners agree with the recorded view to under 0.001 in normalized coordinates.

| Recording pair | Lost fill before, L / R | After, L / R | New fill clearance, L / R | New outline and fill clearance, L / R |
| --- | ---: | ---: | ---: | ---: |
| Original approach | 6,949 / 3,803 | 0 / 0 | 10.915 / 10.915 | 8.349 / 8.349 |
| Turn · light in right hand | 38,136 / 19,357 | 0 / 0 | 10.915 / 10.915 | 8.349 / 8.349 |
| Turn · light in left hand | 45,977 / 25,779 | 0 / 0 | 10.915 / 10.915 | 8.349 / 8.349 |

At the old positions shown in 1196 and 1197 the losses were 3,948 / 2,549 and 4,330 / 3,027 respectively. All four readings are now zero. No nontransparent sample was outside either eye on the corrected visits. The transparent margin around the trolley instruction still crosses the edge. Moving that instruction, or the separate one inside cover, would solve the wrong problem.

## When the words move

The [input selection](../../src/xr/index.js) identifies the room and map index, not a substring in the English warning. The [earlier threshold](../../src/xr/numbers.js) is 22° instead of 35° for corridor switch 6 when on foot, empty-handed, with no panel or timed override and the body's own line showing. The warning keeps its wording and size. The other two switches in the corridor are 5 and 7. Neither acquires that threshold. The existing exceptions for J11 and H22 stay in place.

MEASURED in the [routing test](../../tools/lib/service-scope.mjs): one threshold change across 7,296 state combinations. The 48 boundary cases tested both signs just above and below each threshold, including a turn across ±180° and an invisible board. This was code coverage, not thousands of played turns.

On each longer turn the old board did not reset. The new one reset on 4,560, 4,593 and 4,610. That is one move per pass across the threshold, not a move every display. The middle reset returns to the original heading. At each reset the game had turned 23.048° relative to the last placement. The eye view was interpolated at 21.608°. The checks use current game yaw to decide when the board should move and the displayed eye matrices to decide whether a letter is cut. The shorter recording advances several steps between draws and first shows the new placement at 4,568. It cannot tell us the per-step timing.

## What the gloves did

MEASURED: the switch checks horizontal distance, up to 0.35 m. At 4,620 each longer run had a fresh trigger request, the correct switch in focus and no accepted use. The breaker was out. Both gloves were out of range, so this is not evidence about operating the switch from within reach. The hiding grip instead checks all three coordinates within 0.14 m.

| Recording pair | Distance at trigger | Grip sample | Distance to grip | Grip pulses | First sampled entry |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original approach | not pulled | 4,793 | 0.000000 m | 1 | 4,801 |
| Turn · light in right hand | 1.211246 m | 4,845 | 0.000000 m | 1 | 4,846 |
| Turn · light in left hand | 0.767174 m | 4,845 | 0.639285 m | 0 | no entry |

With the light in the right hand the free left glove reached (32.3, 0.8, 10.95) m to within 0.000001 m. The grip is a squeeze, not a long pull. Entry begins when the night processes the request, not necessarily on the next displayed step. Each original and fixed pair agreed exactly on the inputs, reach, use and outcome. The longer turn adds time before the grip. Its first entry is not expected to have the same step number as the shorter visit.

With the light in the left hand the right glove was still at the former flashlight position, 0.639285 m from the grip. The game did not enter. This is a valid miss, not a failure of right-handed hiding. R615 checks a separate right-hand approach with an actual reach.

## The right glove at the trolley

MEASURED in the [R615 input rehearsal](../../tools/lib/trolley-right.mjs), not in the six switch recordings. This separate test starts each route at the title. It runs the installed VR input, player and night logic without a renderer. The right glove moves from the right knee to the actual grip as the player kneels. The left hand carries the flashlight. Both gamepads and both tracked poses are checked against the roles on every packet. The sticks, head turns, walking route, heights, game rules and the first displayed frame inside stay on the original schedule.

With 0.14 m allowed, the first deliberate squeeze missed at 0.194212 m. The closed hand then came within 0.097106 m and finally within a micrometre of the grip. Neither approach while closed gave a request. In the retry the hand opened five steps before the planned squeeze. The fresh squeeze gave exactly one request, on the same step as the clean take. In the held control, even opening at the very end made no request. That control stops there, before any later patrol.

| Wait (steps) | Right grip | Closed at | Opened at | Requests at | Outcome |
| ---: | --- | --- | --- | --- | --- |
| 3,300 | clean | 4,792 | 4,794 | 4,792 | no catch by 100 s |
| 3,300 | retry | 4,777, 4,792 | 4,787, 4,794 | 4,792 | no catch by 100 s |
| 3,300 | held | 4,777 | 4,794 | none | stopped free on release |
| 3,420 | clean | 4,912 | 4,914 | 4,912 | caught in hiding at 83.75 s |
| 3,420 | retry | 4,897, 4,912 | 4,907, 4,914 | 4,912 | caught in hiding at 83.75 s |
| 3,420 | held | 4,897 | 4,914 | none | stopped free on release |

The early and late departures differ by two seconds. For each departure the two successful gestures matched their left-hand control step for step, including the hide transitions, pursuer states, events and sound requests. The first route ended at 100 s, not at dawn. On the other route the Lamplighter saw the guard get in and caught them under the trolley at 83.75 s. These results do not show whether the right glove, grip or threat is easy to see. That requires the next stereo recording.

Controller plan and receipt: 469handPlan and 469gripReplay. Test code 8cb60d7af3f1e6e35cb66d26ae4e8da047b6490cfabda10761daf8ea1b1669b7. Six measured results 7ce8c40b1e56e05aea4849e20e8e1ff73f245419bfcca06f6084ceec1b7c752f.

## What moved on screen

For every captured pair the [image comparison](../../tools/lib/service-eyes.mjs) compares the original player views before encoding to JPEG. It also subtracts same-time redraws with the creatures omitted and, on the two longer runs, with the hands omitted. Each restored view matched the player frame. It checks signed RGB contributions, not just the number of pixels. The night clock cannot advance during these redraws.

| Recording pair | Samples with a different board pose | Steps with a changed photograph | Identical stereo photos | Changed pixels | Hand pixels tested | Creature pixels tested |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| Original approach | 2 | 4,568, 4,569 | 9 of 11 | 46,738 | not isolated | 0 |
| Turn · light in right hand | 45 | 4,560, 4,569, 4,592, 4,619, 4,621 | 3 of 8 | 102,833 | 66,076 | 0 |
| Turn · light in left hand | 45 | 4,560, 4,569, 4,592, 4,619, 4,621 | 3 of 8 | 106,233 | 101,727 | 0 |

MEASURED: every difference was within the union of the two projected prompt bounds with a one-pixel raster allowance. None changed the measured hand or creature contribution. No creature contributed pixels to these particular photos. This cannot settle visibility during a chase. On each longer visit the last sample before the first reset, the return at 4,593 and the grip at 4,845 are identical to the original game. The position change is visible in the intermediate frames. UNKNOWN: whether the repositioning feels distracting on a real headset.

| Recording pair | Body step | Changed left | Changed right | Hand left | Hand right |
| --- | ---: | ---: | ---: | ---: | ---: |
| Original approach | 4,544 | 0 | 0 | — | — |
| Original approach | 4,568 | 11,461 | 12,231 | — | — |
| Original approach | 4,569 | 11,176 | 11,870 | — | — |
| Original approach | 4,587 | 0 | 0 | — | — |
| Original approach | 4,786 | 0 | 0 | — | — |
| Original approach | 4,791 | 0 | 0 | — | — |
| Original approach | 4,792 | 0 | 0 | — | — |
| Original approach | 4,793 | 0 | 0 | — | — |
| Original approach | 4,794 | 0 | 0 | — | — |
| Original approach | 4,798 | 0 | 0 | — | — |
| Original approach | 4,801 | 0 | 0 | — | — |
| Turn · light in right hand | 4,559 | 0 | 0 | 4,653 | 4,249 |
| Turn · light in right hand | 4,560 | 9,989 | 9,877 | 4,653 | 4,246 |
| Turn · light in right hand | 4,569 | 10,238 | 10,895 | 4,653 | 4,249 |
| Turn · light in right hand | 4,592 | 9,745 | 9,823 | 4,653 | 4,249 |
| Turn · light in right hand | 4,593 | 0 | 0 | 4,653 | 4,246 |
| Turn · light in right hand | 4,619 | 10,238 | 10,895 | 4,653 | 4,249 |
| Turn · light in right hand | 4,621 | 10,238 | 10,895 | 4,653 | 4,249 |
| Turn · light in right hand | 4,845 | 0 | 0 | 1,876 | 1,892 |
| Turn · light in left hand | 4,559 | 0 | 0 | 7,291 | 6,316 |
| Turn · light in left hand | 4,560 | 10,398 | 10,307 | 7,291 | 6,316 |
| Turn · light in left hand | 4,569 | 10,551 | 11,142 | 7,291 | 6,317 |
| Turn · light in left hand | 4,592 | 10,204 | 10,245 | 7,291 | 6,317 |
| Turn · light in left hand | 4,593 | 0 | 0 | 7,291 | 6,316 |
| Turn · light in left hand | 4,619 | 10,551 | 11,142 | 7,291 | 6,317 |
| Turn · light in left hand | 4,621 | 10,551 | 11,142 | 7,291 | 6,317 |
| Turn · light in left hand | 4,845 | 0 | 0 | 3,118 | 3,356 |

## Checks outside the turn

MEASURED on the isolated two-parent game: approved set and gate passed, 18 instruction lines passed, ownership and 339 hand checks passed. The 1,500-night runs per player profile gave careless 4.7% (Round 15: 4.7%), average 54.7% (Round 15: 54.7%), careful 71.2% (Round 15: 71.2%). Against the frozen simulator, 600 of 600 outcomes matched with the original path table. The player suite passed 13 checks including 600 matching ghost nights. The 12 browser and Node outcomes agreed. These are automated runs, not human playtests.

Five sampled Film frames matched in normal and reversed order and on fresh pages, also matching the prior R599 results. The desktop smoke test passed. The independent keyboard client entered the Security office with the flashlight on. Its image hash is 8759f47e4e83f10270ccfef257169a9ed047e0005390c8df1bb1496efd32af77. No final film, sound recording, headset performance measurement or new deployment was made. The [signed-out Quest check](lead-1035-window.md#quest-playtest) is still open.

## Reproduction record

Follow the [controller replay recipe](../../FLOWS.md#check-the-light-switch-on-the-turn-for-cover). The earlier game is 0329b06f159e291c17c8ebcc8d8a8c6a845f1753, its package ccec90dc8977a53d29fdd7981bd76860df08dd69c219df875c39434c6ff73701. Records parent b419ed5b89eeda746e71823043f18c2f5c591add, VR owner 294e510d6a82da115e7d0dd32c18b5f25f3d5b8d from bundle feb58ba3557ea34d130cc6fe6132a560bda5e9511642da4d866d15732f8c9827. The checked two-parent game is 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, tree ed35208c33240d432ad8199e8d14306c26e90933. Only [index.js](../../src/xr/index.js) and [numbers.js](../../src/xr/numbers.js) changed in the game. The 300 selected inputs have signature 963b969c213be72545aa2c837b3b68975888349e9676086234f6d1e753c92735.

The installed checkout compiled to the same 132-file package as the isolated candidate. The entry page and game script changed. All 130 remaining files matched the original. Package b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536, page f89713459fc9f5e3ca2d2da3c6c7ddc1ad2908698e859c55ead82cc6b94925cb, script assets/index-Bf7Owg16.js with SHA-256 569a1d827654c5c8bd3a527278044574b32b2ee82e6a832d82328b712043e337. Each visit matched 123 requests covering 122 distinct resources. The renderer was ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver) in Chromium 159.0.8154.6. These are local emulated views at the working level 3, not a claim about a public address.

- [Plans and recordings](../../tools/lib/service-turn.mjs), [compiled file check](../../tools/lib/service-build.mjs), [paired controls, reach and yaw](../../tools/lib/service-proof.mjs) and [picture selection](../../tools/lib/service-stills.mjs). The rule history and requested sound events match within each pair. No listening claim.
- Six picture rows checked independently against their original stereo captures. Picture record a15d80e18403aed9f1d8dd35d2ae7824c09f80db61189c666ce4cec53c41818b. Accepted inputs 55959fa43ee8b8145d27e8e77d429f9305a3e2b1c9a33f1a849ff948a703e8d5. The preview is the existing silent desktop [Preview 06](lead-991-night.md#preview-06), not a film of this VR test.
- Original approach. Visits 1f5ecad1227c0d4033b46841a449b5b26a7c39602145640d188d8354513c024e → 5e8dca926bfa1d691b2dba223b88f3ce6bb2201dabdb8fab70fe7095fcc31b5f. Controls e16c3f04b0c672c98bd8c592565f64d5115c41e34ed00e91f25afa05ec5462e9. Observer d4c24da3961a3dcb2f9ab585686e137c080949b3458659390b27de7252b209a5. Rules 505516f8bfe55f1280fd51adea26e56b6d9a3a2118124f7f0fd14920b42f2c47. Sound requests 9f6c1aab60eeb7ec26262ca44f3c2867b01fd0085e60469f8e768b4bfb40a9fd. Matched views eebba0a8e3a7cb3cef815ea032efa1e7ac357c6793f6905b1af8692d3a90998c. Pair b800d5ab761bba3c1f41e7d65feacba248b057f635dcd9b9b4fb68b474b73d98.
- Turn · light in right hand. Visits 7d5ce12f05e41400450c27cb1d278d545ca2032aa8557333a59c32f67e465386 → d72171810be9587ec7f671346c9947fd3973b4e127036a9f051d54b4cd819559. Controls 18aaaefd165865057e3a299064db76a82525dfac9741f178c4bab0539b2dc59f. Observer 243adecfa06619b3d9d65db0a436b5ce38b003e73f662cfc7b7bf8a27d28e9fd. Rules d6acdcb14b83cd63f1e28f071b1dc8b274ea3e5a414dd00fe67e55028ee80287. Sound requests 687204fdd9214480002d17cc081af288829be129f3dfc30b089eee53f9ebd254. Matched views eca22fb827ee1c04e2bb18c670d3ed79aa56aa4654606d7bcc99b5c7210ba4f2. Pair c8721471a6a6d4354a63a7b11b0b7a94ee3b5759c897b0e7a0d6853425660c8f.
- Turn · light in left hand. Visits 6421322117888db9429c9697abfdd137b919528e4b711196e71626424b303578 → 36b8eb2d8657afb3a854095da4d73e12a052db30b8a9fb5560e3927ef5a5850f. Controls 91a62ab86de41fb406fd3ab43a25f96c91883ee00092b63600614018abc95dc4. Observer e773efe50f3cb9d40e742dbcf21102c311b92ee659b85c649c53338ee178de89. Rules e0e4ddfe3aaa30483a9d0c3631ea7426b510a140a399b92e6e0cd720a2337ffd. Sound requests 4feb72d8f57d7ebcd8a2efb533e97c2d84358a2e19905051e90e2722a1895b4b. Matched views 4da2d120674c8aa64a3a1a2bbafdaa384eeb84c824d5ed926993a678d1cd5c53. Pair 94f95e06b23b7fda00c171b42f397adf0d34a76380b5fe724bcb9f576bafef5e.

## Next playable step

Run the right-hand trolley escape and catch in both eyes of the installed game, starting at the title. Reuse the verified seed 20 inputs from tools/lib/trolley-right.mjs, with the flashlight in the left hand. Show the hand out of reach, still closed in range, releasing and squeezing again. Compare to the clean squeeze and the continuous hold. Check the approach, the first displayed view from hiding and the Lamplighter passing or catching the guard. Keep the original display boundaries at entry, the player’s control of the view and the night rules. A logic rehearsal alone does not settle what is visible. Use the [two waits before the trolley](lead-1079-trolley.md#same-approach-different-outcomes) to distinguish an escape from being seen during entry. The negative control here ends before the later patrol and cannot answer that question.
