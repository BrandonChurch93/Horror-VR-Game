# Horror VR Game · Between two

Dec 23, 5:13:27 AM MT. Job 474, lead 1092. [Replay instructions](../../FLOWS.md#replay-the-staff-locker-turn-and-between-two). The Staff locker escape and Service corridor chase are separate plays from the title, not consecutive scenes. No camera steering in the game, change to the night rules or new deployment.

## What the player sees

- [1211 · Looking through the slats, then reaching for the exit](../../deliver/Horror%20VR%20Game%20-%201211%20-%20Listener%20search%20and%20empty%20right%20grip%20at%20the%20Staff%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). Installed game, right grip, no jar. The Listener stand-in searches at 46.5 s. Much later the handle moves on a fresh grip. The hand itself is hard to find.
- [1212 · Why the shift looked promising straight ahead](../../deliver/Horror%20VR%20Game%20-%201212%20-%20Left%20trigger%20with%20the%20jar%20in%20the%20Staff%20locker%20facing%20forward%20and%20turned%20in%20emulated%20VR%20-%201280x2100.jpg). Left trigger, holding the jar. The first two rows are live at the same step in separate visits. The last row is the shift with a 23° turn in a paused redraw.
- [1213 · The other hand](../../deliver/Horror%20VR%20Game%20-%201213%20-%20Right%20trigger%20with%20the%20jar%20at%20two%20paused%20head%20turns%20in%20emulated%20VR%20-%201280x2100.jpg). Right trigger with the jar. Both layouts at 23° and the shifted layout at 35°. All three are paused views at the same final push, not a moving turn.

MEASURED: nine original stereo pairs, five live and four paused, 640 × 640 per eye. Labels are outside the capture. No gain, mask, crop or omitted object in a delivery frame. All three JPGs inspected at full size before sharing. The earlier silent desktop Preview 06 is a different night. It includes flashes at 13–14.5 s.

## First squeeze

MEASURED: four controller paths through the [Staff room](lead-1091-staff-locker.md#sneak-or-sprint), each replayed on the installed game and on VR 522. On seed 425 the guard sneaks to H6, pulls the locker 200 mm, is hidden at 44.25 s and watches the Listener outside. It gives up at 57.75 s. Fresh press at step 3731, full 150 mm push at 3736, outside at 63.25 s, clear at 63.5 s, observed through 64.5 s. Neither exiting nor entering is a response to a continuously held button. When carrying N10 the grip still holds the jar and a fresh trigger works the door. Without the jar the grip works the door. The other hand holds the unlit flashlight.

MEASURED: the action glove uses the same skinned mesh in both roles. The right role mirrors its carrier. At step 3731 the table counts changed pixels when omitting only that glove from otherwise matched views. Left eye / right eye throughout. Peak is the largest absolute change in any one 8-bit channel. “Shell removed” leaves the words in place. The last two columns remove the instruction, handle, locker and, if held, jar before checking the glove, with and without the dark shell. They are not additions to the game.

| Action | Layout | Live | Peak | Shell removed | Shell kept, others out | All five out |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| left-carry | stock | 0/0 | 0/0 | 3715/4532 | 0/0 | 7972/8978 |
| left-carry | aside | 0/0 | 0/0 | 3732/4540 | 0/0 | 7972/8978 |
| left-empty | stock | 16/15 | 1/1 | 5082/6292 | 16/15 | 8036/9083 |
| left-empty | aside | 16/15 | 1/1 | 5084/6298 | 16/15 | 8036/9083 |
| right-carry | stock | 0/0 | 0/0 | 4951/3881 | 0/0 | 8971/7964 |
| right-carry | aside | 0/0 | 0/0 | 4952/3887 | 0/0 | 8971/7964 |
| right-empty | stock | 20/17 | 2/3 | 6304/5079 | 20/17 | 9080/8026 |
| right-empty | aside | 20/17 | 2/3 | 6305/5080 | 20/17 | 9080/8026 |

MEASURED: in all four carrying visits the glove contributes no colour at that first press. Empty handed, the surviving edge changes by at most one channel value in each eye for the left grip, and by two and three for the right grip. Removing the other layers while retaining the shell does not bring back the fingers. Removing the shell does. The words are not the cause. The shell is drawn after the opaque glove, without a depth test. Do not make the shell transparent across the scene or draw hands through walls. The empty-hand comparison also rules out the jar as the only cause. UNKNOWN: safe order or clipping for the fingers, palm and jar in a finished locker, and what a player perceives on a headset.

## Exit instruction

MEASURED: at step 3736, compare full colour with colour without words. Intersect the changed pixels with the effect of removing the handle from that word-free view. Each cell gives all overlapping pixels L/R, then in parentheses just those where the minimum of R, G and B goes from below 128 to at least 128. A faint stroke edge can count in the first number. Neither number measures reading ability.

| Action | Layout | Straight | 22° | 23° | 32° | 33° | 35° |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| left-carry | stock | 220/246 (52/60) | 559/581 (139/135) | 552/582 (147/149) | 50/61 (5/7) | 0/3 (0/0) | 0/0 (0/0) |
| left-carry | aside | 0/0 (0/0) | 0/0 (0/0) | 249/261 (62/59) | 336/352 (90/93) | 39/51 (5/4) | 0/0 (0/0) |
| left-empty | stock | 122/151 (33/35) | 536/569 (138/150) | 535/563 (154/153) | 0/0 (0/0) | 0/0 (0/0) | 0/0 (0/0) |
| left-empty | aside | 0/0 (0/0) | 0/0 (0/0) | 162/183 (37/34) | 233/247 (58/62) | 0/0 (0/0) | 0/0 (0/0) |
| right-carry | stock | 276/246 (70/59) | 621/588 (188/153) | 629/596 (173/173) | 165/154 (45/40) | 74/58 (19/11) | 0/0 (0/0) |
| right-carry | aside | 0/0 (0/0) | 19/18 (1/0) | 293/279 (74/72) | 499/490 (139/136) | 153/140 (39/40) | 0/0 (0/0) |
| right-empty | stock | 172/141 (38/26) | 613/576 (156/147) | 614/583 (157/157) | 55/41 (18/3) | 0/0 (0/0) | 0/0 (0/0) |
| right-empty | aside | 0/0 (0/0) | 0/0 (0/0) | 197/183 (44/38) | 376/366 (104/99) | 49/30 (9/0) | 0/0 (0/0) |

MEASURED: across 48 final-push eye views per layout, the installed line crosses the handle in 33 and the shifted line in 24. The shift clears the handle straight ahead. At 22° toward the right trigger it already changes 19/18 pixels. For the left trigger, 23° gives 249/261, while 32° gives 336/352. At 35° the two layouts agree. All tested final boards stay within both eye pictures. No claim about angles between samples. The Listener at step 2791 has a nonempty image in both eyes with no overlap by the instruction. That single observation does not settle other passes.

MEASURED: VR 524 is a different, uninstalled proposal. The exact changes in [the projection test](../../tools/lib/staff-tight-board.mjs) give Git blob IDs for numbers, words and index, respectively: 31ef906c90760a756f4e2acf5e2d03937abc6755, 70bb126ff3c253ca66298b455f43f9bd66017259, 0c2d5b6043817ca29774d9104ad9777cf9c7e865. It splits the action into two lines, limits the text to 155 mm and the centre travel toward the grip to 15 mm. The stock projection matched 24 recorded stereo views to the precision stored by the game. With the same pitch and no lean, the projected maximum text width first reaches outside one eye at 41° in a whole-degree sweep. At 51° even the centre of the board is outside one eye. The opposite hand mirrors the failure. The stock board remains whole in this sweep through 55°. This rejects the placement, not the idea of two lines. This is a geometric screen, not a raster test of proposed glyphs. No new layout installed.

## Corridor rehearsal

MEASURED: On sticks, waiting two seconds switched the catch from the Lamplighter ahead to the Listener behind. At the trolley, one movement step separated a survivor from a catch. The same split held without a grip. This is a reproducible test of the player's movement and the night simulation, not a shot, a rendered eye, or a completed night. All seven routes start at the title on seed 425. There is no teleport, pursuit trigger, forced camera move or enemy placement.

The guard waits in the dark in the Security office until 250 s, walks through the Lobby into the Great Hall and waits by D11. At 279 s the guard can walk through the fire door, turn west on the right stick while steering on the left, click into a sprint and switch the flashlight on. The Listener starts hunting at 280.5 s and the Lamplighter follows at 281.5 s. The Lamplighter catches the guard at 284.75 s. Add just two seconds at D11 and the Listener catches the guard at 285.25 s instead. The lights, route and gestures after departure are identical between these two plays.

MEASURED: with the right trigger left alone on the 279 s run, the Lamplighter first gives chase at 285.25 s and catches the guard at 285.75 s. The separate lit shoulder check turns the head 150° and back while countersteering. It keeps the flashlight aimed along the lane. The greatest path difference from the forward run is 0.077977 m over the common steps. Dividing the forward input at the same instants without turning changes no body step, rule callback, offer or event. The scout used faster steering. Its 35 saved rows repeated here, but those are not measurements of the stick runs.

The counts under “Between” are first and last times in seconds and number of quarter-second rules observations with the Lamplighter west of the guard and the Listener east, both pursuing in the lane. They can include the catch. They do not count pictures or prove that either creature can be seen. Packets count the whole plan, steps stop at the catch or the recording limit. Sound requests are not audio samples.

| Route | Packets | Steps | Rules | Sound requests | Between: first / last / count | End s and result |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| west | 369 | 17,086 | 1,140 | 3,672 | 281.5 / 284.75 / 14 | 284.75 lamp |
| late | 371 | 17,116 | 1,142 | 3,677 | 283.25 / 285.25 / 9 | 285.25 listener |
| dark | 369 | 17,146 | 1,144 | 3,704 | 285.25 / 285.75 / 3 | 285.75 lamp |
| shelter | 355 | 16,951 | 1,131 | 3,600 | none | 282.5 listener |
| shoulder | 604 | 17,101 | 1,141 | 3,680 | 282.5 / 284.75 / 10 | 285 lamp |
| early | 354 | 18,600 | 1,240 | 4,366 | none | 309.75 alive at stop |
| edge | 354 | 16,936 | 1,130 | 3,596 | none | 282.25 listener |

### A single step at the trolley

MEASURED: leave D11 at 276.25 s and walk to the real edge of H9, flashlight off. The left grip closes at step 16840. Entry starts at 280.75 s, hiding completes at 282 s. The Listener passes closest during its search at 287.25 s, 1.372344 m from the fixed hiding spot. Its rules path length is 0.6665 m, not the distance in the player's view. The Listener last heard the guard at 279.5 s and gives up at 292.25 s. The guard stays hidden through the last observation at 309.75 s. This is not a win.

MEASURED: leave at 276.50 s instead, repeat the same walk and grip, and the Listener catches the guard in the callback that completes hiding at 282.25 s. Leave at 277 s and it instead catches the guard at 282.5 s while still getting in. A registered grip, completed entry and safe cover are three different observations.

MEASURED: every departure between the first two, one movement step apart, in two versions. In each pair the open hand follows the same poses without pressing the grip. In the first five pairs the guard stays alive through the test with or without gripping. In the other eleven pairs both guards are caught. The neighbouring departures at steps 16579 and 16580 both complete hiding at 282 s, but only the second has the Listener register H9 at that time. The later guard is caught a quarter-second later. This isolates a timing difference, not a general promise of safety from crouching beside a trolley.

Columns 1 and 2 use the 60 Hz body clock. Column 2 is the grip step in the closed version; the open version never requests cover. Entry, hide and outcomes are on the quarter-second night clock. The hearing field at the first hidden callback is −1 for no identified spot or 8 for H9. “Alive” means no catch by the last sample.

| Leave after step | Grip | Entry s | Hide s | Heard spot | Grip end | Open hand end |
| ---: | ---: | ---: | ---: | ---: | --- | --- |
| 16575 | 16840 | 280.75 | 282 | -1 | 309.75 alive | 309.75 alive |
| 16576 | 16841 | 280.75 | 282 | -1 | 309.75 alive | 309.75 alive |
| 16577 | 16842 | 280.75 | 282 | -1 | 309.75 alive | 309.75 alive |
| 16578 | 16843 | 280.75 | 282 | -1 | 309.75 alive | 309.75 alive |
| 16579 | 16844 | 280.75 | 282 | -1 | 309.75 alive | 309.75 alive |
| 16580 | 16845 | 280.75 | 282 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16581 | 16846 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16582 | 16847 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16583 | 16848 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16584 | 16849 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16585 | 16850 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16586 | 16851 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16587 | 16852 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16588 | 16853 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16589 | 16854 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |
| 16590 | 16855 | 281 | 282.25 | 8 | 282.25 listener (hidden) | 282.25 listener (idle) |

### The last footstep

MEASURED: all four adjacent versions have reached exactly the same position by the 279.75 s rules check. On the earlier walk, the last footstep was at 279.5 s. On the later one, that same check still receives a walk and the Listener hears it. By 282.25 s the earlier sound is 2.75 s old, outside the Listener's 2.5 s memory. On the later attempt with a grip it heard the entry itself at 282 s. Without a grip the later step is exactly 2.5 s old, still inside the window, and the Listener is within reach. These are the [game's existing catch rules](../../src/sim/night.js#L746), not extra exceptions for this shot.

The Listener's last hearing time, mode and distances are at 282.25 s. Route distance and direct distance are different game measurements. A new recording split preserves every body step, rule callback, event and offer in all four controls. No picture or human perception is inferred.

| Leave after step | Hand | Pace at 279.75 s | Last heard s | Mode | Path m | Direct m | Split controller hash |
| ---: | --- | --- | ---: | --- | ---: | ---: | --- |
| 16579 | grip | still | 279.5 | search | 1.18 | 1.166191 | 2f3bde803ed4890303546edf3ffa5f2a495a38dcb6c9288262de40e269714eea |
| 16579 | open | still | 279.5 | search | 1.285341 | 1.080558 | c0a207f43c59178477c5aae4d4e3978b2eb49d99b4ec82c0f1d3c17d0cc0fd51 |
| 16580 | grip | walk | 282 | hunt | 0.5971 | 0.589767 | d37e9b140e06daaa7bb918ad16079fa2634361695c6df0e0ffc3af4e259616e3 |
| 16580 | open | walk | 279.75 | hunt | 0.702441 | 0.568039 | 9412863fbb97ddc428fd9dc61dcf8131ab2651573e61948299518be917c1c77e |

### Frames for the next run

MEASURED: 86 candidate recording points on seven routes. Splitting the held packets at these points leaves the original body steps, rules, offers, events and outcome intact. On early, the first hidden display is at 16926. A new display exactly at the rules transition at 16921 changes the body yaw for steps 16922–16926. That version is rejected. The source display, first clear view, last moment before contact and first view after contact must be measured separately.

| Route | Split packets | Marked body steps | Controller hash after splitting |
| --- | ---: | --- | --- |
| west | 374 | 16740, 16773, 16803, 16831, 16833, 16834, 16891, 17071, 17080, 17085, 17086 | e97930c9f190cf225dd378fcb70875ff7a0b9b59f9d33dc50aa94d98fc761faa |
| late | 377 | 16860, 16876, 16893, 16923, 16953, 16954, 16996, 17101, 17110, 17115, 17116 | c82588fbfd2f65296b7827bd57593e970cbe5ae1105e6f36c93d8fc2d0426d27 |
| dark | 374 | 16740, 16773, 16803, 16831, 16833, 16834, 17116, 17131, 17140, 17145, 17146 | c65a32733bea4263043353f6b8d67c1759a94fdbfa66295b716b022688a4c78e |
| shelter | 359 | 16620, 16811, 16884, 16885, 16886, 16887, 16891, 16936, 16945, 16950, 16951 | eb4f341c2954649cf66544a34df4e295e955e2d620d96271c35e62c0d9318fac |
| shoulder | 608 | 16740, 16773, 16803, 16831, 16833, 16834, 16851, 16923, 16951, 16959, 17031, 17086, 17095, 17100, 17101 | 384d94f97cac1e5826f35056892ea7396dbb217cdeb27ffaad01db1e9f574095 |
| early | 361 | 16575, 16766, 16839, 16840, 16841, 16842, 16846, 16920, 16926, 16942, 16943, 17221, 17236, 17251, 17536, 18600 | 2414ff878b2d762a11bd39d31a5ec0f64a37577ed7b900ff209d51c7a4a93209 |
| edge | 358 | 16590, 16781, 16854, 16855, 16856, 16857, 16861, 16921, 16930, 16935, 16936 | 7a93d60228be9e67d8214eacff6c994bb1cfd50c5b1a937dd37235486758e4fc |

## Reproduction record

MEASURED: game 9d2caa9b20aa6c71c167d696d1d42a7a837d1bb1, tree ed35208c33240d432ad8199e8d14306c26e90933, previous records 7591b83d0b5381c3b407b611ae7c60fb0d1c450e. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), IWER 2.9.2. Each of eight browser visits had 123 requests for 122 keys, no observed failed or blocked request, page error or recording stop. Combined: 1,328 labelled inputs, 1,688 feed entries, 2,072 rules callbacks, 6,872 sound requests, 32 main frames, 404 zero-step redraws and 436 probes. Redrawing does not move a creature, the guard or the rule clock. Compare the no-word colour, not just trajectory or identical final outcomes. An independently rebuilt report matched the saved observations exactly. Ten corrupted pair comparisons and one shifted control input were rejected in memory.

| Item | SHA-256 |
| --- | --- |
| Installed package | b1928a2277dcc17e1563feb9d27d9d27fbadd78f14803775f7f994f354723536 |
| Installed script | 569a1d827654c5c8bd3a527278044574b32b2ee82e6a832d82328b712043e337 |
| Installed XR numbers | 2f61f4ca8ea4daf917a7d797c8360dedda80355761ddbe0b5914b237ff0d4671 |
| Isolated VR 522 numbers | aed5d399e514080f383d62f8fa14659f434d9e5898a392d07a88c18455313483 |
| Isolated package | c7b707c3507ed11af346dc7bb359493550a7d0b0f6447fc5d3b2ed35ad6dcef3 |
| Isolated script | a79cf2c48185d10668a3f27b9f241dc38db193ad522260c1d78cec7cbdfe3a30 |
| Full locker comparison, final newline included | e52464e6bb0d70d66a0ed1354093f3599e99dbf82be47d171d8bf9b77a2f18dd |
| Independent layer counts | 3772cfd752128a3b8bae251aa91689432a8aec1314c186a6e9e18beca0b71672 |
| Proposed VR 524 geometry | 1a44322b94b1d0b760092db40fa50a5e0a055d112b86076d252bd9d8f5d51f6c |
| Picture record | 3a20c699e0fefc294fc7daa258433d00643ddab6273e6317416e1dccd8295caa |
| Corridor scout, replayed here | ec6bd8f9ddc5a4d0b61526177ef8eb9f52c01d3ea822ed0a682f79d91ccd449f |
| Corridor split forward control | cd9259a67c52ce529fd5fdfe9bb4357278ad9c73ba5f49f1290b33ab581312c3 |
| Corridor body and rules comparison | cd3fe0c4a4e6dc0c2a8183501687b46a199fbb82aae97377555a3eae9e406ad8 |
| Marked schedules and open-hand control | 28218a047619819f50b1fa33ffa2507a53c3d04a4637edeace07b7f02a8442e0 |
| Sixteen matched departure pairs | 01f8a14af82b94be5cfaaccdd6d8991ff9d2996e64246c234eb77a7a72fd6a36 |
| Adjacent marked walks, with grip and open | 9e36e1f1db227f48cbdca793d5c67e007ebd1083129c11de1dd1cf2a99a534ec |

| Action | Layout | Redraws | Listener pixels at 2791 | Compressed visit | Events |
| --- | --- | ---: | ---: | --- | --- |
| left-carry | stock | 52 | 3252/3280 | 13be6dc3272b3677fc0f7ad4ab84b42ba866c507e9c97a4bfe971577adaccb09 | b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96 |
| left-carry | aside | 52 | 3252/3280 | 247b14ec88776d2acfb20273bec57ba35e44d68d4796761777196408e953b265 | b7893e224bf4b87390cdcc1e0d6c0c2db73a59a94936181863528a7353cbab96 |
| left-empty | stock | 49 | 3252/3280 | 31c8a4e2ec4300b4d5983fe03ba3f537b89a58d7733b718a80250c8873b2990f | f706c54c6a15d8eee1e97f039f1766a7e6a4b5ad38b8e3d94b84c1c65bd9ba15 |
| left-empty | aside | 49 | 3252/3280 | 60adfebdc6a9bc7c8880508af2ad861cb061dc2d92404b34118500eea47e44b7 | f706c54c6a15d8eee1e97f039f1766a7e6a4b5ad38b8e3d94b84c1c65bd9ba15 |
| right-carry | stock | 52 | 3252/3280 | 6263ee6518d26a66770c0d431860156df3b6971ff5357469321bafe3a9be3678 | b1db454f28a124a9707f1dd55fde7d01213d733361dd70459d203b4b55eb7fbf |
| right-carry | aside | 52 | 3252/3280 | 7da572d725b412a77becf4196bf3c5dbc4fb24a7b8cc03473c54eec9faeae1e6 | b1db454f28a124a9707f1dd55fde7d01213d733361dd70459d203b4b55eb7fbf |
| right-empty | stock | 49 | 3252/3280 | 2e7acdf573b2a6cd38a2c617bede9c33d85c3014303034b68cbf8e0d3958e35c | a5f294a04bf25969d7b90be0780b523a0c9181b8794c6f765b1a7e6759d00d31 |
| right-empty | aside | 49 | 3252/3280 | a29d23b4b364036a93c99331bd0195d30e5bb073e82552e9cdc84c0485cc7669 | a5f294a04bf25969d7b90be0780b523a0c9181b8794c6f765b1a7e6759d00d31 |

| Action | Controller plan | Rules inputs | Requested sounds |
| --- | --- | --- | --- |
| left-carry | 958f5ec97b1eda12356bbd10653c4eda23c9e4154960cc7664bfad9b6a7e8dd4 | 8f06973f84c3351c5a75aed11def190cdae4d79792a4229243bd2d900ffbe01d | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |
| left-empty | 29a831f78a0c5ceb8d943f6163a4f5edb199dd70d8fd5dcf68524ad38567bd46 | 8f06973f84c3351c5a75aed11def190cdae4d79792a4229243bd2d900ffbe01d | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |
| right-carry | 002ffbef342e81d100b547970e7db4f409675b505c66d6d72c4c813d2997a208 | f8b1ccbdbadeb85d8fd4dbc4ea3357d3f44d7a318f95f2b5caf389cda7690729 | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |
| right-empty | 44c6d7095a6507532360321c115516603bd996c3691c187cec2bad65e1684071 | f8b1ccbdbadeb85d8fd4dbc4ea3357d3f44d7a318f95f2b5caf389cda7690729 | 7d3d845a75e9284205ec9a7ab0be11db0d4d0a05cd3e0f296b069eccb5dbb6cd |

| Corridor run | Controller plan | Body | Rules | Requested sounds |
| --- | --- | --- | --- | --- |
| west | 81642a0f840ce864d6e849e5ac29da6084b5be712e1521e231d2e511b24fb1ff | 0d6530a2a758c46412ae344c49bb830e74bc4d3601c0537bff3ca8074667332d | 642a5d57ea4c25e5b0e5df729b07bba59d0f159aae33353b01604b28c7e52cc0 | 67df395f98161cbd307701553afd6dbac7aa32ab13e53822c2621fbdb448462e |
| late | b7d9e5bf377718815836a49c27f22b0396b56ed30a04b9030511800525167f48 | 19fdade3963f60a8ce5d8f7b7a408aaf844dc7f87ab52665fcf1e00c09f493d3 | f00283741ce328630f7ff93ec2a0e1e24e11aba3fbe477eb8213bf5698f262a4 | dbe9c7f9e226dcf04234f698c5c0bb88c305a162730093ee442029026b08cc51 |
| dark | 36780792d8494d343f3eb2442e469a9a05ef1c2a47486d2a1becee36d1bed49a | cbd21f25b8028169ab30f4cf66baf26c71b9d9a82b8af47f5c4a6b936efb73fb | b8bfdd360b3df8b4ded9bf528240d0637b95b580908b2efc93f5d4597e2bb94d | 8ee07fb6a8045887f243726ff2d472fa5ee04870aaae2b7cd77089926709bc51 |
| shelter | 72226670334f745bfcb5b1f5e4a9ec56a63ef15967f8fdf05bff4947b662abd7 | 1df3c0d17f610823ac61e0481f24f5861d8877a7ad63cb19d59e584f49b39fc0 | cfb188da22bc739f4d811b18729efd674ae0e61d7c86c16b64a0cc69afb48be5 | 5b05103384e4c0c195774bc6727478ad6a685b0bb02d965defac501c1aa37797 |
| shoulder | c77ca5dd559ebb9db58179aa3a2e7017e0f8e3fe86990179ce27c9da9ec4e6d1 | 778559d5ef2b64ebeda9aa6699ae21c16ebc2bee3a15b582d9c233bcef3b9a51 | 7cc67752710a5ecebc8a73770d330d24e39dd0378a93ad5825d75a6ab4fd385c | f3cc4d9f0f12759429b49a94fdfc2db6876158d9c2437a6eb6cecffb7948d8f2 |
| early | 2dfc751897fe2bcaa0cc20b3999ba1a0d9295dcbd4775a5136e48a0ed0c8b3c1 | 5418892052ffc5879222767eec6740f97e164cb7e8438b1cc25ca741747b6390 | e12018719e84014fbb6dacd0a73b1b82497717fc8adfff11c6f0967fcb8a01c6 | b6b84f50b767e44c34992c1c6ac7395d0142f1ae2ba401f454013cb30fd4a06c |
| edge | d7edd04fc35d50d1e99b87b6ffd4eb3ad35afdd09a5b182df2a959cdde3a5c7a | 2172c314165696f283515c0efb073a4548a70c68c426902e23ce9892f23c51d8 | e8916b69a765243659d8b7d6eee6e2c47b1b42374925f54301df527bb4baa739 | aa4a1cae9c789cfc7fd0b3e67dc0b4f48b8459e8ee9f12baa65892835e9a5a89 |

## Next playable step

R624: record T9 from the title in both emulated eyes on the installed game, seed 425. Start with the lit west sprint at 279 s and 281 s, then the dark run and voluntary shoulder check. Omit each actor separately at zero elapsed time and require both original eyes back. Distinguish the last step before contact, contact and first clear view. Compare the early H9 walk, the catch on entry and the unfinished entry. Use the actual left grip, the nearest search and the open-hand control. Preserve the first hidden display at 16926 on early. Check the neighbouring departures 16579 and 16580 separately. Darkness 3, no teleport, staged actor, forced gaze, boosted light, shortcut or deployment.

Keep the missing glove and both placement failures open separately. No new lamp, bright outlines, broad light change, enemy relocation, trigger shortcut or forced look. Darkness 3 stays provisional. Audio requests are not a listening test. Real headset behaviour, signed-out Quest access, final creatures, comfort and finish date remain UNKNOWN.
