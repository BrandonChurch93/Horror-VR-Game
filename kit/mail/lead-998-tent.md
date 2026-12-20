# Can the guard survive the last sprint by waiting?

Dec 20, 2026 · 10:33:49 AM MT · Lead 998 · [R488](../REQUESTS.md#L990) · Rough Phase 5

MEASURED in scripted Quest 3 emulation: **Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.** On the earlier run the guard left as soon as the hand came off the keypad, and [the Statue caught the guard at 5:13 AM](lead-997-reset.md#the-interrupted-walk). This time the guard stood still in the dark for 30 extra seconds and made the same turns and sprint. The Statue was farther away when the guard reached the point of the earlier catch. The next 13 walking steps reached the campaign tent. The left glove slid the flap aside and the guard stayed hidden until dawn.

This is one way through one night. It is not a recommended 30-second rule for players. No patrol, hiding place, repair time, game setting or playable file changed.

## What the pictures show

| Picture | What to look for | Body steps or ending offset |
| --- | --- | --- |
| [893 · Sprint and approach](../../deliver/Horror%20VR%20Game%20-%20893%20-%20Running%20past%20the%20cases%20to%20the%20campaign%20tent%20in%20emulated%20VR%20-%201280x2100.jpg) | Past the dark cases and bright wall lamp. The first offer on the walk is a gauntlet, not the tent. | 39181, 39250, 39314 |
| [894 · The flap](../../deliver/Horror%20VR%20Game%20-%20894%20-%20Gripping%20and%20sliding%20the%20campaign%20tent%20flap%20in%20emulated%20VR%20-%201280x2100.jpg) | The glove reaches the grey edge. The grip turns yellow, then green as the flap slides left to its limit. | 39379, 39383, 39404 |
| [895 · From cover](../../deliver/Horror%20VR%20Game%20-%20895%20-%20Checking%20Camera%203%20from%20inside%20the%20tent%20before%20dawn%20in%20emulated%20VR%20-%201280x2100.jpg) | The slit opens onto the hall. Camera 3 shows the hall from above at 5:58 AM. The tablet is down by 5:59. | 39481, 43022, 43141 |
| [896 · The ending](../../deliver/Horror%20VR%20Game%20-%20896%20-%20Front%20doors%20at%20dawn%20and%20the%20night%20report%20after%20three%20repairs%20in%20emulated%20VR%20-%201280x2100.jpg) | The chain hangs across the doors, drops below the message, then the title gives the report. | +60 (dawn), +180 (dawn), +450 (title) |

MEASURED: the twelve rows are complete pairs of 320 × 320 views, enlarged twice without cropping or relighting. The labels are outside the game. Body steps stop at the end of the night. The offsets in the last picture count presentation steps from that moment. All four 1280 × 2100 JPGs were checked at full size, at 390 px wide and by decoding the sharing copies.

MEASURED by inspection: the wall lamp and green outline stand out but the cases are almost black. The tent flap still looks like a flat grey plate. The change from yellow to green is clear. The lighting in the opening, the tablet, the lowered chain and the title are visible in both eyes. At phone width the captions carry the story. The tiny tablet and report text cannot be read reliably there. Their quotations come from the recorded game text, not a reading of those pixels.

The accompanying [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop edit. It is not the emulated headset run. Flashing lights at 13–14.5 seconds in that video.

## One night from the title

MEASURED: a fresh session on seed 32 with the game’s bot off. Use the headset trigger at the title. Cross the museum by stick, lift the breaker by hand, slide into the gap between the boilers, turn off the tap, hide in the middle stall, push back out and use the left index finger for 1, 5, 9 and Enter. The last alert is the Armour hall motion sensor. The tablet and flashlight are down after withdrawal. No teleport, time skip, loaded session, forced chase or automatic repair.

| Repair | Alarm (s) | Fixed (s) | Hiding place | Inside (s) |
| --- | --- | --- | --- | --- |
| Breaker | 27 | 46 | Gap between the boilers | 52.25 |
| Tap | 288.25 | 376 | Middle stall | 381.75 |
| Motion sensor | 520.75 | 618.75 | Campaign tent | 658 |

The common part matched all 2477 rule observations and 1,013 timed input batches through body step 37145 · 619 s. A held picture changes the picture count without advancing the night. The opening comparison removes only the picture counter and measures the game clock relative to the first sample. The earlier [four presses](lead-997-reset.md#four-presses) still passed their separate check.

The route by room: Security office → Lobby → Great Hall → Service corridor → Plant room → Service corridor → Great Hall → Lobby → Restrooms → Lobby → Sculpture court → Armour hall. Total travel by stick: 232.7 m. Hunt, discovery and pursuit events in this run: Statue · started hunting · 587.75 s; Statue · gave up · 607.75 s.

## What changed at the panel

MEASURED: body step and time at hand withdrawal: 37145 · 619 s. End of the wait: 38945 · 649 s. The guard stayed on the same spot in the Armour hall. No stick movement, flashlight, tablet, repair, concealment or pause. The game advanced 1,800 body steps and 120 rule ticks. These are sampled straight-line distances, not distances round walls or proof that the guard saw a creature.

| Creature | Distance travelled while waiting (m) | Nearest during wait (m) | Nearest on repeated approach (m) | Time on approach (s) |
| --- | --- | --- | --- | --- |
| Statue | 20.140918 | 10.636612 | 8.675437 | 653 |
| Lamplighter | 32.349421 | 9.7316 | 27.792669 | 653 |
| Listener | 51.415663 | 18.353338 | 22.90383 | 656 |

MEASURED: 22 timed batches from turning away through the final walking input matched the failed run. The 28 rule inputs through the earlier catch also matched, shifted by 30 seconds. The Statue was 0.719085 m from the guard at 626 s in the control and 11.935501 m away at the same player position at 656 s here. The remaining 0.433333 m took 13 more walking steps. In the control, those steps belonged to the catch, not the walk.

| End of stretch | Move | First step | Last step | Rules (s) | Metres |
| --- | --- | --- | --- | --- | --- |
| `flight` | run | 39068 | 39181 | 653 | 7.6 |
| `past-case` | run | 39182 | 39250 | 654 | 4.6 |
| `line-up` | walk | 39252 | 39254 | 654 | 0.1 |
| `helmets` | walk | 39255 | 39374 | 656 | 4 |

At the table the game first offered a gauntlet, then the campaign tent. The guard did not pick up the gauntlet. The next section checks the actual hand and entry, not just the prompt.

## Pulling the tent flap

MEASURED: the grip moved along the negative z axis. The edge had a 200 mm travel limit. The guard was still outside at the short pull. Moving the glove past the limit generated one request. The edge stopped at the limit, the panel narrowed, and the opposite hem stayed still.

| Sample | Body step | Rule time (s) | Grip travel (mm) | Edge travel (mm) | Flap width (mm) |
| --- | --- | --- | --- | --- | --- |
| `tent` | 39379 | 656.25 | — | 0 | 360 |
| `flap-contact` | 39382 | 656.25 | 0.000001 | 0 | 360 |
| `flap-grip` | 39383 | 656.25 | 0.000001 | 0.000001 | 359.999999 |
| `flap-40` | 39387 | 656.25 | 39.999999 | 39.999999 | 320.000001 |
| `flap-80` | 39391 | 656.5 | 79.999998 | 79.999998 | 280.000002 |
| `flap-120` | 39395 | 656.5 | 119.999997 | 119.999997 | 240.000003 |
| `flap-160` | 39399 | 656.5 | 159.999996 | 159.999996 | 200.000004 |
| `flap-short` | 39403 | 656.5 | 199.000001 | 199.000001 | 160.999999 |
| `flap-request` | 39404 | 656.5 | 202.000007 | 200 | 160 |

Request: 39404 · 656.5 s. Accepted: 39406 · 656.75 s. Inside: 39481 · 658 s. View clear: 39511 · 658.5 s. The normal entry covered 2.1 m over 1.25 seconds between acceptance and the hidden state. The request itself was not cover.

MEASURED at entry: the Statue's rule node was 12.573385 m from the hiding node. Dark sight range: 8 m. Clear line between the nodes: false. Lamplighter's preceding sight flag: false. Creatures that saw the guard get in: none. Listener recorded the entry by ear: false. This checks the decision before the creatures moved, not a position taken afterward.

## Inside the tent

MEASURED: 68 observations from entering cover to the last pre-dawn sample. The rules continued for 61.75 s from entry through the ending, including 248 samples counting both endpoints. Camera 3 on the tablet at 5:58 AM, body step 43022 · 717 s, read “Nothing broken right now.” The tablet was lowered again by 43053 · 717.5 s. No new use of the flap.

| Creature | Closest by route (m) | Time (s) | Ticks with tent known | Hearing events | Projected samples L / R |
| --- | --- | --- | --- | --- | --- |
| Statue | 14.9369 | 658 | 0 | 0 | 0 / 0 |
| Lamplighter | 29.6253 | 719.75 | 0 | 0 | 0 / 0 |
| Listener | 22.09 | 684 | 0 | 0 | 0 / 0 |

The distance column is the closest route distance in the rules while hidden. Projected samples count observations with a projected head in each eye. They are not a test of visibility through cloth, depth, occlusion or readable contrast.

## The doors and the report

MEASURED: the last pre-dawn picture still had 5:59 AM in the game state. The last rule sample was at 719.75 seconds, the start of the final quarter second. The finished night displayed 6:00 AM. There were 43186 body steps and 2880 rule ticks. The guard remained inside the tent in the saved result. The presentation camera moved to the front doors. It did not move the guard there.

| Sample | Steps since dawn | First link (m) | Lock centre (m) | Angle (rad) | Board |
| --- | --- | --- | --- | --- | --- |
| `before-dawn` | -1 | 1.15 | 0.85 | 0 | — |
| `end-night` | 0 | 1.15 | 0.85 | 0 | — |
| `doors` | 60 | 1.15 | 0.85 | 0 | — |
| `falling` | 90 | 1.036352 | 0.739054 | 0.134311 | words |
| `chain` | 120 | 0.643495 | 0.395657 | 0.598597 | words |
| `dawn-words` | 180 | 0.05 | -0.03025 | 1.3 | words |
| `readout` | 240 | 0.05 | -0.03025 | 1.3 | words |
| `closing-1` | 300 | 0.05 | -0.03025 | 1.3 | words |
| `closing-2` | 360 | 0.05 | -0.03025 | 1.3 | words |
| `last-dawn` | 389 | 0.05 | -0.03025 | 1.3 | words |
| `returned` | 390 | 1.15 | 0.85 | 0 | title |
| `report` | 450 | 1.15 | 0.85 | 0 | title |

MEASURED: checked all nine chain links and the lock against the expected transforms, with the first link dropping from 1.15 m to 0.05 m. The game issued a dawn cue with the chain flag. It was muted, so this does not establish how the cue sounds. The title returned 6.5 seconds after dawn and was sampled again at 7.5 seconds after dawn. It reported “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

## What changed in each eye

MEASURED: 37 pairs of eye buffers, including 11 samples taken during running strides. The 4 fully black pairs were `flap-accepted`, `enter-tent-1`, `enter-tent-3`, `end-night`. Three were captured while entering the tent. The fourth was the first draw at dawn, as the camera left the hiding view. Checked the raw eye buffers and each lossless copy before preparing the JPGs. Differences here count changed pixels in the whole image. They do not isolate the moving object.

| From | To | Changed pixels, left | Changed pixels, right | Max channel change L / R |
| --- | --- | --- | --- | --- |
| `gauntlet` | `helmets` | 101923 | 101607 | 170 / 172 |
| `flap-contact` | `flap-grip` | 217 | 225 | 124 / 185 |
| `flap-grip` | `flap-80` | 1970 | 1967 | 234 / 234 |
| `flap-80` | `flap-short` | 2668 | 2710 | 233 / 233 |
| `flap-short` | `flap-request` | 580 | 625 | 217 / 216 |
| `enter-tent-5` | `shelter` | 58603 | 58800 | 150 / 150 |
| `shelter` | `safe-list` | 77218 | 78039 | 230 / 230 |
| `safe-list` | `last-second` | 77218 | 78039 | 230 / 230 |
| `doors` | `falling` | 9289 | 9289 | 222 / 222 |
| `falling` | `chain` | 570 | 573 | 167 / 167 |
| `chain` | `dawn-words` | 545 | 548 | 167 / 167 |
| `dawn-words` | `readout` | 102400 | 102400 | 141 / 141 |
| `readout` | `report` | 102398 | 102400 | 228 / 228 |

## Replay without a browser recording

MEASURED: [one command](../../FLOWS.md#replay-both-timings-from-a-checkout) now runs the two outcomes using only the game files, installed dependencies and a short [controller tape](../../tools/lib/night-xr-inputs.json). Its 312 rows expand to 1149 input batches through the last rule decision. Run the same inputs twice, removing only the 30 stationary batches in the first case. Start with the title trigger each time. Do not import the guard’s position, a repair, a hide, a pursuit or a nightly outcome.

| Extra wait (s) | Batches read | Body steps | Rule ticks | Last time (s) | Result |
| --- | --- | --- | --- | --- | --- |
| 0 | 1035 | 37561 | 2505 | 626 | Caught by Statue |
| 30 | 1149 | 43186 | 2880 | 719.75 | Win |

MEASURED: the [input replay](../../tools/lib/night-xr-tape.mjs) matched the two browser visits, including the timing and content of rule events and sound cues. A separate process with a minimal tree, six repair mesh files and the installed packages but no visits, reports, compiled site or Git metadata produced the same two lines. That replay ends at the last game decision. The report, chain and camera observations are from the browser, not the CPU replay.

## Reproduction record

MEASURED: Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, Quest 3 profile, compiled game unchanged. 121 checked responses, 120 distinct resources. Run the [retained-visit checks](../../FLOWS.md#check-the-recorded-views-and-events) separately from the portable replay. The [refusal tests](../../tools/lib/tent-xr-test.mjs) rejected 77 altered cases and checked the original again. The earlier R484–R487 visits remain controls, not extra wins.

| Item | Identifier |
| --- | --- |
| Records 320 | `1cc523589f0f26e70792bb57e8060d2d8ef82e20` |
| Records 319 | `ec8dff16e4fc0094209364ed5521aa593a094967` |
| Records 318 | `3e3c66dc7aecf0d55440ddd268e8bb8ddac037de` |
| Records 317 | `fbc3a287d4423286fb434e0cd9110bfb3509a847` |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Build merge | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest (130 files) | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Installed game checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| R487 report | `4102ec87d88152ae99c0bbcf4e4c83a8046522a1e9a75741e82537e9afffc447` |
| R487 visit | `aa9d3f0ea3582c9a7bacfa9754874ca045886cee5e8feed7a6768a91c92317a1` |
| Common controller input | `9571d44acf5ccaa5763b75c9ecd8c0e3bd83dcf6bd0cba4d94e734defc0b06e6` |
| Common rule samples | `a0c94c4ca93da9193cd3c12a4905058e6ae9e654c92195726f209db9749769c8` |
| Recorder | `4a177499ca2b8d4b9eb95a7a2e785e44b722fce18ae728109538b72307c1f704` |
| Visit | `014f877529115cc3ab8f792fc8552006db9905224071ab666d3b572c9be2a1a6` |
| Observations | `9b839fb55f7877a5f9d2d2e2ddf6d4435a5b575c6239ee2ee21bca528754f28f` |
| Controllers and labels | `61f9dfba3cd3c6b63927faecdc665c8342360563c6179ccfa04819946f2ef445` |
| Rule inputs | `234d4d9a1a6f7b34ce3ccfa1b7f57feda42e596527c095821291316945168f29` |
| Body poses | `46f3346bf3f1b62f186b1322f605226357be75aeb4699fec40d84e03c17d4451` |
| Tracked steps | `57372c36a366d7b17c3d7bf4074e9c5bfea1e81b799997e35d037cd007fc9b1f` |
| Creature knowledge | `2447368eb22e55da714ea72b0cb2bc89564d8127f1b07544c792afd3c893f669` |
| Stereo record | `1acbd386573ab9ef2d4fbc4543bf268277558efeda0ad6895e3ab6e6cdade6cf` |
| Portable inputs | `ba0fdd3029c04fee9867d918bdcb4cf646ab059944d78c16dbe738192ab79dfc` |
| Expanded inputs | `c1af765d2bb79a1a444df5080e01bc4c2e055be88daaefaf1f6c27ca74ae6de8` |
| Input replay | `6405526072c749bed817d94a94d4241679183149b13c462f1166f8933e04471a` |
| Matching run | `3ed641db7ea9484436aa058a074966525ea728c1f02c44487f92cd6c3aafeb2f` |
| Isolated run | `2bc6cd2aaf48d26f3c3ace607636174f5b2a9fad5e24874dc296e3fd298a87c5` |
| Two identical output lines | `b31eb76bfba3b74b1ee5d1e8565b65778db4bb997a05e1a9cf807d5bc7ad9689` |
| Visit report | `7322e7b7680c36cba33b824ed6da6e8016afbaf3c856cfa32d035516b04193ca` |
| Negative cases | `2ed70daf3127e4c567f086c9639effb5dc7acf67926af88920eadd89a86fae9f` |
| Negative test log | `9705f47a052b73475b02d1a9d2426d1337020c9c950790864a6828cd7b2660b6` |
| Picture record | `1f0c91a9c6cdc061a30db7b9af1fbc0ee08514e7836b2c6a6a56c250fe0b6441` |
| Post-share check | `1033e938bfe3cb6b3ed122dbacb762c5ce1f56ef6f3e5def2bafd7399f364f69` |
| Final local checks | `738a4e7ddf337fa97bd082dc4c96c16d20f0e731d92b16e72fefca00ea80d071` |

MEASURED: the first diagnostic caught two mistakes in the checks, not in the game. At acceptance the headset turns to face out and uses the first moving position (x = 12.529167 m), not the previous display position (12.5 m). At dawn releasing the hiding height keeps the whole first draw black. The fade has already advanced one step on return to the title. Checked each transition separately against the recorded pose, veil and both eye buffers. The original visit and game were not changed or run again to address these mistakes.

The clear view just after entry (`shelter`) and the later view with the tablet down (`last-second`) had identical RGB in both eyes. Picture 895 starts instead with the first opening view (`enter-tent-5`), keeping the later sample and the raised tablet between them. All twelve selected pairs in these four sheets have different RGB.

The tent event has `forced: true`. In [the night rules](../../src/sim/night.js#L319) this records that an awake creature was within 20 m. It does not trigger an entry. The controller, cloth, request, acceptance, movement and final hide event were checked separately.

## Next check

[R489](../REQUESTS.md#L991): the standing tap repair used up to 1.330108 m from the head to the grip. The [closer crouched repair](lead-996-watch.md#a-door-pull-is-not-cover) shortened that distance to 0.781935–0.842702 m, but the Statue saw the guard get into the stall. Keep both recordings and the R488 win.

STATED plan: from the same closer stance try one sneak step and 43 walking steps over the 1.45 m retreat, instead of 15 and 36. Check whether the seven saved body steps are enough to get the request in before step 22831. Verify the resulting noise, the turn, the grip, the exact entry and the Statue's pre-entry sight test, then follow the patrol if the guard survives. Keep the result even if it is a catch. Try the controller replay before spending another full browser visit. No state import, earlier repair credit, teleport, creature placement or rules change.

UNKNOWN: whether a new player can complete a night unaided, make these reaches comfortably or read the warning signs on a physical Quest. This test does not pass unaided keyboard play, the open N3 throw test or real hardware checks. No publication, quality restart or game freeze.
