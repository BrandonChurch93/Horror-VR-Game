# A distraction that can give away the locker

MEASURED · Dec 22, 12:58:13 PM MT · Lead 1071 · R595 · Game 17746868d24a2a05cd4ab08765e1429b439e9e01

The guard can throw the office crockery and pull the locker shut before it hits the floor. Previously the jar hung in midair until the guard came back out. Now it lands even if the guard stays hidden. In two runs it broke on the same tile. The lower throw gave the Listener time to hear the locker next. The higher throw covered that noise and drew it toward the desk instead.

## What the player sees

Each row is one frame from both eyes of an emulated Quest 3. The headings are separate from the 640 × 640 views. No extra light or enlargement. The object named “Mugs on the shelf” is still drawn as one jar. The Listener is still a stand-in.

- [1134 · At the shelf, taking the jar, crossing the office](../../deliver/Horror%20VR%20Game%20-%201134%20-%20Picking%20up%20the%20office%20mugs%20and%20carrying%20them%20to%20the%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). Left glove at steps 228, 229 and 413. The flashlight stays in the right hand.
- [1135 · Keeping the jar through a controller gap](../../deliver/Horror%20VR%20Game%20-%201135%20-%20Right%20hand%20holding%20the%20mugs%20through%20a%20controller%20gap%20and%20a%20fresh%20push%20in%20emulated%20VR%20-%201280x2100.jpg). Right glove on the first trip, back inside after a tracking interruption on the next trip, then outside after a deliberate push. Steps 477, 984 and 1085.
- [1136 · Where the jar is after the same exit](../../deliver/Horror%20VR%20Game%20-%201136%20-%20Office%20floor%20after%20the%20same%20throw%20and%20locker%20exit%20before%20and%20after%20the%20fix%20in%20emulated%20VR%20-%201280x2100.jpg). Wind-up at 487. At 681 the prior game still has an airborne object. On the new game the pieces are already on the floor. This is the same eye pose at the same movement step, not two different angles.
- [1137 · The risk of a short throw](../../deliver/Horror%20VR%20Game%20-%201137%20-%20Listener%20stand-in%20catching%20the%20low%20throw%20and%20searching%20after%20the%20high%20throw%20in%20emulated%20VR%20-%201280x2100.jpg). The first two frames show the low throw at the slat and during the lunge. The last frame is the separate high throw as the Listener moves near the desk. Steps 4230, 4243 and 4276. These frames illustrate the routes; the recorded rule events give the exact times, not the captions.

## Why the Listener turned

MEASURED: two live emulated sessions on seed 1. Start at the desk, wait 60 seconds, walk and sneak to the shelf, take N31 with the left grip and go to H22. Only the swing differs. No player placement, enemy script or change to the hunt rules. The common movement and 283 non-throw rule inputs match through the shorter run. The pull starts the same request at step 4099. Both throws leave the glove at 4091, both land during entry at x 23.92, z 36.604 to the precision shown, and both runs register the hide at 69.75 seconds.

| What the game recorded | Low throw | High throw |
| --- | --- | --- |
| Flight, in movement steps | 50 | 82 |
| Break on the floor | 4140 | 4172 |
| Rule step receiving the impact | 4140, 69 s | 4185, 69.75 s |
| Target when the door shuts | Locker, node 7832 | Landing spot, node 7385 |
| Result | Caught inside at 70.5 s | Search at 71.25 s, hunt ends at 81.25 s |

The movement runs at 60 steps a second. The night processes noise every 15 steps. The low impact and door reached the Listener separately. On the higher swing the landing was physically earlier than the door, but the next rules update contained both noises. The loud impact won over the quieter door. The guard was still in H22 at 82 seconds, not at dawn. The first clear pair of eye views at step 4205 matched on both runs. This is a useful chase for the film because the outcome depends on the player's timing, not a staged cut.

## Keeping hold with either hand

MEASURED: both carry visits started at the office desk and used the sticks. Each took the offered object at step 229 and reached the locker. Each recorded 1,385 movement steps, 101 samples, 95 with the object held, and 93 night inputs. Each hand used the trigger while keeping the grip closed.

| Condition | Entry confirmed | Exit confirmed |
| --- | ---: | ---: |
| Missing pointing ray, then a fresh trigger pull | 600 | 705 |
| Controller gone, then a fresh trigger pull | 960 | 1065 |
| No interruption | 1290 | 1365 |

In each interrupted action the return alone did not finish the motion. Both visits ended holding N31. No unrequested throw, break, knock, landing cue or extra locker action. These probes measure state, including what happened when a grip pose was absent. They do not prove physical tracking quality or comfort.

## What changed

The night owner's [movement change](../../src/game/body.js) advances released objects once on every movement step, including entry, hiding and exit. Its [rules change](../../src/sim/night.js) handles the landing before a cover state can return early. The old free-movement order stays in place. Neither held items nor the Listener's tuning changed. Changing only movement could have fixed the image while losing the noise.

MEASURED: compare three emulated visits from the same launch at step 491. The old game waited 150 steps, then finished the identical 50-step flight at 690, after the exit, at 11.5 seconds. The new game broke the jar at 540 during entry, at 9 seconds, just like the control that never entered. All three delivered one event, one loud noise at the landing and one landing cue. These are recorded game events, not an audio mix or a listening test.

## When a throw backfires

MEASURED: in a separate rules-only test, the two recorded throws started after waits from 58 to 68 seconds, a quarter second apart. For each wait the guard stayed in the locker instead of asking to leave. The preceding game produced no impact while hidden. With the low throw restored, 14 of the 41 starts changed from the hunt ending to a catch, 17 changed the time of a catch, and 10 kept the same catch time. None became an escape. This tests one specific route, not overall difficulty. It does not include the higher swing.

The [earlier body test](../../tools/lib/locker-distraction.mjs) uses different input. Before the change all five pursuits ended in a catch at 71 seconds. Now keeping the object still ends that way. Across-office throws on steps 282 and 283 both end the hunt, at 80 and 80.25 seconds. A nearer throw at 282 ends it at 80.75 seconds, but waiting one more step leads to a catch at 70.5. In the timing test, outside, three exit times and staying inside all give break 325 and event 331. Keeping the item gives neither.

## Reproduction record

MEASURED: [repeat the checks](../../FLOWS.md#throwing-before-the-locker-shuts). Previous records 3d2447ede1b231378d92ad3fb608f03c1ddaab49. Candidate and installed game 17746868d24a2a05cd4ab08765e1429b439e9e01, tree 13c4212750522bc626f5cfc764f6d38604ff9679. Night patch 9749aa06fb80ea9f71fd23503ad3b19f5709ac48998f27383e61cb3557c150cd. Input list d5e9c65d97459898db03acb3586c9f2bb7670d7348ef2a70034a4248cfad6776. Before and after timing 3a2179ffd9eed7d8936f45377799f51f001de4b8be597482de669024c715320f and 7982ff29eb49b191b26d188614a17a310179725470558954e8ae4c3e93e717d5. Before and after five pursuits 164381a34024edd0b8d2072479f3c7721a856c301df2cbe2f681f916cfcea0f2 and 4f7e10a564aa69f761bdb79bc3a08fd277d25cc02044713bf59f05badbe38eea. Carry comparison f8c32530990cecb8c3eb696be3b244ba079c353d3edcd391c98f47277c5bd883. Wait sweep f28dd17c3f89b7c8012142c1080a3552c7cd04307e5cd3fa878456775e8da28a. Common inputs 8a19f07b1af1803832be8b1d217ad5fccf582163596506673b440594ba7fec4c. Two-swing comparison 3bfc140b81e9578de58cf21adda5c7940d786fdd36fc1dd614537ed73ff764af.

| Local visit under out/work | Samples | Rule inputs | Stereo frames | Compressed visit SHA-256 |
| --- | ---: | ---: | ---: | --- |
| carry453/carry-left | 101 | 93 | 7 | 2d953c09b771b551f6d713c726d191c6d9ee96df87069820b5730e3b4a46151d |
| carry453/carry-right | 101 | 93 | 6 | 28c6a2a8cdd736fdc57ba6721c09a50e9015e16536e03360241b46f09d9a5d32 |
| old453/toss-left | 256 | 49 | 7 | 9843164fb0afabb9f83d201301004e9b058c20665447a419ac421dee149a5696 |
| toss453/toss-left | 256 | 49 | 7 | ff9f372551456f69cce515839139f022c3df69c6baad039d5a41703db4dfa19d |
| outside453/outside-left | 192 | 45 | 0 | 9597c64f5f2ac632cfb585d58b01d22f9d3d77069790de79adaca707bca7b252 |
| arc453LowB/low | 197 | 283 | 5 | 567a01267127dc10e4dac3c815be160abba7dd9c6fb4e338c2f4d1d4d7d42830 |
| arc453High/high | 207 | 329 | 6 | aac0419921e952449f34e272a62af379a08f4a280cd340c5d61df2480a2ab4a5 |

Across those seven complete visits: 847 requests and 38 stereo frames. The interrupted first attempt to save a low throw is not one of them. Each visit used Chromium 159.0.8154.6 on ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Corrected build manifest 9e9a97fd5a8693b46eb3c349bb7e748e19793c7d4c380340a5aa83d9b6465a92, script 01bace74e3a5a9139d74e9eaf89dc08968e4e3f6d1f2a8f1286324e88b404678. Four JPEGs verified against twelve recorded pairs, record 3b0a2eb1b8c29560c3b3240b8695eb1ec9130fb545d96d7df69de92a6822e47e. Matching desktop client frame 3a9bae8949eb8e58d5932bb4ef8515b9462346f7c329b641fd6d51f180e395aa. Five frame checks: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.

MEASURED: gate, prop ownership, 18 headset text checks, live controls, scripted night, film smoke and browser start passed. At 1,500 nights per style the win rates were 4.7% careless, 54.7% average and 71.2% careful, unchanged from Round 15. All 600 frozen comparisons, 600 ghost replays and 12 browser comparisons matched. Five frame signatures matched in normal and reverse order and on a fresh page, plus fourteen prior records. No full film render. UNKNOWN: actual Quest performance, human reactions and how the impact sounds in a final mix.

## Next playable step

STATED by the prop owner: the upper three cups in the trial are open underneath. Their rims may reveal gaps at steep angles. MEASURED: the separate export is 46,032 bytes, 640 triangles and 1,280 vertices in the old bounds. Its nine companion model hashes match. This model is not part of R595. Trial patch 45c83df1572316380b90d25e567783f7059eae1072fd5f8ebc1ea11bd7513447, model dc139ffbf01975ed00b35cdd4f4a1cb04e9eed22bd755bc88bb9b049b6b5c754.

Check the four nested mugs for the office shelf (N31) in a separate build. Inspect the rims and bottoms from above and below, the handles and both grips, the shelf and the throw through breakage. Compare the old and new model in the same light, measure draw calls, shader programs and depth rendering, then repeat the two locker pursuits. Keep the eight other jars and the original noise, collision, reach and break rules. Accept only if the game keeps one owner per object and the checks pass. Keep the [five unresolved head views](lead-1070-locker-gaps.md#where-the-head-disappears) and [locker text overlap](lead-1070-locker-gaps.md#the-locker-in-both-eyes) open.
