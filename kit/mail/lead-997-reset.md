# Three repairs and a catch outside the campaign tent

Dec 20, 2026, 9:51:30 AM MT. Lead 997, job 379. [R487](../REQUESTS.md#L988), rough Phase 5. [Reproduction steps](../../FLOWS.md#can-the-guard-reset-the-motion-sensor-and-reach-dawn-in-vr).

MEASURED in one scripted Quest 3 emulator visit: **all three hand repairs worked, but the guard lost the night**. The Statue caught the guard in the Armour hall at 5:13 AM, 7.25 game seconds after the keypad reset. The guard was still walking toward the campaign tent. Neither the glove nor the guard got inside.

## What the pictures show

One visit, both eyes in every row. The enlarged views are for inspection, not the resolution of a headset. Body steps count from the start of the night. After the catch, the body stops and only the presentation clock advances.

| Picture | What to look for | Body or catch steps in order |
| --- | --- | --- |
| [889 · Leaving the stall](../../deliver/Horror%20VR%20Game%20-%20889%20-%20Pushing%20out%20of%20the%20stall%20and%20sprinting%20through%20the%20Lobby%20to%20the%20court%20in%20emulated%20VR%20-%201280x2100.jpg) | The left grip pushes the door to 149 mm. The next rows pass the ticket desk and cross the court. | 35011, 35399, 35696 |
| [890 · First two keys](../../deliver/Horror%20VR%20Game%20-%20890%20-%20Finding%20the%20motion%20sensor%20and%20pressing%201%20and%205%20in%20emulated%20VR%20-%201280x2100.jpg) | The panel offers four seconds of work. The left glove presses 1, then 5 in dim light. | 36889, 36916, 36976 |
| [891 · Last two keys and the tent](../../deliver/Horror%20VR%20Game%20-%20891%20-%20Pressing%209%20and%20Enter%20and%20running%20toward%20the%20campaign%20tent%20in%20emulated%20VR%20-%201280x2100.jpg) | The strobe lights the glove at 9 and Enter. On the run past the case, the second hunt has started. | 37036, 37096, 37450 |
| [892 · The result](../../deliver/Horror%20VR%20Game%20-%20892%20-%20Statue%20catch%20at%20the%20tent%20and%20the%20night%20report%20after%20three%20repairs%20in%20emulated%20VR%20-%201280x2100.jpg) | The Statue is a dark silhouette, then a bright head in the flash. The title reports the catch with all three repairs done. | catch +36, catch +60, title at catch +264 |

MEASURED by inspection: the left glove nearly disappears against the panel at 1 and 5. The strobe lights it at 9 and Enter. The tent has a green outline. The Statue reads as a silhouette at catch step 36, but the flash at step 60 leaves a nearly white, featureless head. The report text is tiny at phone width. UNKNOWN: how soon a player can recognise the threat in motion.

The attached [Preview 06](lead-991-night.md#preview-06) is the previous silent desktop win, not this VR visit. It has flashing lights at 13–14.5 seconds. No new video, in-game grade or exposure change.

## The whole route

MEASURED: the [browser](../../tools/lib/reset-xr-live.mjs) began on the title, not in a restroom. The first 799 batches came from the [standing visit](lead-996-watch.md#the-third-alert): controller states, headset poses, durations and labels only. The new run matched those controls and all 2,093 rules ticks through step 31,385, 523 s. The end of the opening is still inside the middle stall. Camera 3 selected, tablet down, first two repairs complete, motion sensor broken and no credit on it.

| Task | Alarm (s) | Fixed (s) | Cover | Inside (s) |
| --- | --- | --- | --- | --- |
| Breaker | 27 | 46 | Gap between the boilers | 52.25 |
| Tap | 288.25 | 376 | Middle stall | 381.75 |
| Motion sensor | 520.75 | 618.75 | Caught outside the tent | None |

The guard covered 232.266667 m by stick over the night, excluding moves into and out of cover. The rooms in order were Security office → Lobby → Great Hall → Service corridor → Plant room → Service corridor → Great Hall → Lobby → Restrooms → Lobby → Sculpture court → Armour hall. This was a scripted player input test in the real browser game, not an unassisted run.

## Pushing out of the stall

MEASURED: the guard waited another 60 seconds inside with hands, sticks and buttons at rest. The night continued. The left grip pushed the inside edge of the door away from the guard. Times paired with body steps are readings of the rules clock in seconds. The request, its acceptance and the end of the exit are three different steps.

| Action | Last short motion (mm) | Grip movement (mm) | Limit (mm) | Request | Accepted | Outside | View clear |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Push stall door | 149 | 152 | 150 | 35012 · 583.5 s | 35026 · 583.75 s | 35071 · 584.5 s | 35101 · 585 s |

The hand passed the limit by 2 mm. The edge itself stopped at the limit. The last short movement did not issue a request. The [exit check](../../tools/lib/second-xr-check.mjs) followed 1.15 m in 45 steps with the view covered during the move. The last exit position and the first free position differed by 0 m. The first stick step after the view cleared was 35102 · 585 s. No position was assigned to get the guard across the museum.

## Running for the panel and the tent

MEASURED: the [replay](../../tools/lib/second-xr-replay.mjs) followed 2491 body steps, including stops, from the first free step through the catch. After leaving the stall, the guard ran 46 m, walked 3.666667 m and sneaked 18.05 m, 67.716667 m in all. The flashlight stayed off during play. The stick was clicked once to sprint toward the Lobby and once to get away from the panel.

| End of stretch | Move | First step | Last step | Rules (s) | Metres |
| --- | --- | --- | --- | --- | --- |
| `aisle-out` | sneak | 35102 | 35128 | 585.25 | 0.45 |
| `lobby` | run | 35190 | 35228 | 587 | 2.6 |
| `settee` | run | 35229 | 35324 | 588.5 | 6.4 |
| `desk` | run | 35325 | 35399 | 589.75 | 5 |
| `arch` | run | 35400 | 35510 | 591.75 | 7.4 |
| `casts` | run | 35511 | 35549 | 592.25 | 2.6 |
| `skirt-plinth` | run | 35550 | 35561 | 592.5 | 0.8 |
| `court` | run | 35562 | 35696 | 594.75 | 9 |
| `armour` | sneak | 35758 | 35955 | 599 | 3.3 |
| `horse` | sneak | 35956 | 36357 | 605.75 | 6.7 |
| `panel` | sneak | 36419 | 36874 | 614.5 | 7.6 |
| `flight` | run | 37268 | 37381 | 623 | 7.6 |
| `past-case` | run | 37382 | 37450 | 624 | 4.6 |
| `line-up` | walk | 37452 | 37454 | 624 | 0.1 |
| `helmets` | walk | 37455 | 37561 | 626 | 3.566667 |

Hunt events from the end of the earlier tape: Statue · hunt · 587.75 s; Statue · giveup · 607.75 s; Statue · hunt · 624 s; Statue · caught · 626 s. These are changes of behaviour reported by the rules and checked against the event cues. A hunt does not imply a view of the creature.

| Stand-in | Time (s) | Mode | Separation (m) | Guard room | Projected and clear samples |
| --- | --- | --- | --- | --- | --- |
| Statue | 626 | chase | 0.719085 | Armour hall | 3 |
| Lamplighter | 605.25 | patrol | 8.050117 | Armour hall | 2 |
| Listener | 606 | patrol | 16.130251 | Armour hall | 0 |

Distances are the smallest straight-line separations sampled by the rules during this free stretch, not the lengths of routes through doorways. The right column counts recorded free endpoints where the stand-in's head projected into at least one view and a line to its root passed the floor test. Neither test checks occlusion by the rendered scene. These are not confirmed sightings. There was no creature omission comparison in this run.

## Four presses

MEASURED: stopped at the Armour hall wall panel at 36874 · 614.5 s. At 36889 · 614.75 s, the instruction was “Key in the reset on the wall panel (4.0 s)”. The [check](../../tools/lib/reset-xr-check.mjs) used the room's four actual key meshes and their bounds. The contact test used the open glove's fingertip and the face from the preceding draw. The first touch was 5 mm past the face and did not count. At 10 mm it counted, past the configured 6 mm. Those distances describe finger contact, not the distance the key moves. No trigger, grip or keyboard action did the work.

| Key | Press step | First credit (s) | Complete (s) | Largest observed key travel (mm) | Farthest grip (m) |
| --- | --- | --- | --- | --- | --- |
| 1 | 36895 | 615 | 615.75 | 1.633333 | 0.682031 |
| 5 | 36956 | 616 | 616.75 | 1.633333 | 0.678385 |
| 9 | 37016 | 617 | 617.75 | 1.633333 | 0.693096 |
| enter | 37076 | 618 | 618.75 | 1.333333 | 0.693276 |

Each key needed four quarter-second ticks. The ring moved on as each second of work was earned. The time credited was 4 s. The reset completed at 37126 · 618.75 s. The strobe flag cleared with that event. At 37145 · 619 s, the glove had withdrawn and no new use was active. The instruction fitted within both eye bounds at 31 active panel observations. Bounds alone do not prove readable text.

Across the keypad observations, head-to-grip distance ranged from 0.651663 m to 0.693276 m. This measures controller position, not arm length. The earlier standing tap path still used a [1.330108 m reach](lead-996-watch.md). The shorter tap route from that comparison was caught. UNKNOWN: what a player can comfortably reach on a physical headset.

## The interrupted walk

MEASURED: the Statue started its second hunt as the guard ran past the case. The guard released the sprint, lined up with the opening and walked toward the tent. At 37514 · 625 s the body offered a gauntlet from the table of helmets. At 37561 · 626 s the Statue caught up. The last request for 60 steps gave 47 steps of walking and 13 of the catch. The guard walked 107 of the 120 steps on that last straight.

| Rule time (s) | Body step | Guard at rule sample (x, z) | Statue (x, z) | Separation (m) |
| --- | --- | --- | --- | --- |
| 624 | 37441 | 8.5, 27.233333 | 9.05, 33.587599 | 6.378024 |
| 624.25 | 37456 | 8.533333, 28 | 8.900481, 32.802401 | 4.816415 |
| 624.5 | 37471 | 9.033333, 28 | 9.021573, 32.035281 | 4.035298 |
| 624.75 | 37486 | 9.533333, 28 | 9.05, 31.236501 | 3.272392 |
| 625 | 37501 | 10.033333, 28 | 9.22271, 30.466413 | 2.59621 |
| 625.25 | 37516 | 10.533333, 28 | 9.49178, 29.713015 | 2.004808 |
| 625.5 | 37531 | 11.033333, 28 | 10.060149, 29.185607 | 1.533868 |
| 625.75 | 37546 | 11.533333, 28 | 10.756887, 28.796555 | 1.112371 |
| 626 | 37561 | 12.033333, 28 | 11.482865, 28.462675 | 0.719085 |

The last rules reading used the position just before the body completed its final step. The body stopped at (12.066667, 28), 0.433333 m short of the planned standing point (12.5, 28). That is **not** a distance to the handle or a measure of how much time would have saved the guard. The actual left grip was 0.795669 m from the handle at (13, 1.05, 28).

The frozen body selected H12 and held the internal line “Left grip on the edge, drawn aside: hide in here (Campaign tent)”. The catch screen displayed no such prompt. The flap had not moved. There was no grip, hand request, entry or third hide. The guard did not raise the tablet again after the earlier alert. The catch came 7.25 s after the reset. No dawn event occurred.

## What changed in the two eyes

MEASURED: these counts compare complete 320 × 320 eye images at the sampled catch steps. A pixel counts once if any of its RGB channels changed. The last column is the largest change in any one channel. No creature was removed to make these comparisons.

| Catch steps compared | Changed pixels, left | Changed pixels, right | Largest channel change, left / right |
| --- | --- | --- | --- |
| 13 → 18 | 0 | 2 | 0 / 3 |
| 18 → 36 | 44859 | 44855 | 73 / 73 |
| 36 → 60 | 101371 | 100479 | 253 / 253 |
| 60 → 84 | 0 | 0 | 0 / 0 |

Between steps 13 and 18 the head moved in the pose record. The left image did not change at all and just two pixels changed in the right image. The later silhouette at step 36 cannot establish that the earlier threat was visible. Steps 60 and 84 held the same lit pose and the same pixels. Keep the early visibility issue open.

MEASURED: the catch generated a scream cue and a hit cue with a 0.82 s delay. The catch state was black at step 144, but that sample was not saved as a picture. The configured transition lasts 3 s. The title was first observed at +3.4 s and checked again at +4.4 s, not necessarily its first frame. The view returned to the office while the body record stayed in the Armour hall. The screen and night record agreed:

> Night 1: The Statue caught you at 5:13 AM, with 3 of 3 faults fixed.

## Reproduction record

MEASURED: Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, emulated Meta Quest 3, seed 32. Right flashlight, sound disabled. The [compiled game](lead-993-lever.md) served 121 local responses from 120 distinct paths with no browser error, blocked request or failed request. A body step is 1/60 game second. The rules read the player's choices every 15 steps. This does not measure display speed.

The visit recorded 1042 batches, 37561 body steps, 2505 rules observations and 76 stereo pairs, including 40 intermediate running observations. The two intended black views (`push-accepted`, `last-out`) belong to the stall exit. Both eyes of every other saved pair were nonempty and differed from one another. Each retained WebP reproduced the same RGB as the original capture. For each display sheet, both 320 × 320 eyes were enlarged 2× without cropping or brightening. Checked the full JPG and a 390-pixel version. The shared copies matched by decoded pixels.

MEASURED: one start and one completion cue for J6. The active alarm lasted 98 s with 392 active fault cues and 15 quiet repair cues. The tick that finished the work reported completion instead. These are game events, not an audio review. No ElevenLabs calls.

The [negative cases](../../tools/lib/reset-xr-test.mjs) rejected 86 alterations in memory, then accepted the restored observations. The older R484, R485 and R486 controls were rechecked separately. Identifiers are Git IDs or SHA-256. Keep the controls, both observation files and the unaltered stereo views.

| Item | Identifier |
| --- | --- |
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
| R486 report | `0ef6401cccd3e621aa912415f69d217b9ed2dacdd16d4c920fb592a4260e7bfa` |
| R486 standing visit | `2338d3fdc5ad947d0f2a58a1f5804d4f920ed0c0130de25144eeaeceb392aeff` |
| R486 inputs | `4dba842db99214785d22054b5008190caca7ed6d5b17142bd3ff8b1e8013b3a9` |
| R486 rules | `e8880eb6c06aecabbf5c483da36409c964e0474d2394c8dfb0fd2c2461cfc268` |
| Recorder | `23aebadeabec664fa8fd911c34ef9d7269f14ba3005d8c2dd547aaa85fc36774` |
| Visit | `aa9d3f0ea3582c9a7bacfa9754874ca045886cee5e8feed7a6768a91c92317a1` |
| Observations | `3d055c368667eff8c0dfb00c00a436df2c2fddb57cb7f16c36ac57a026f639f9` |
| Controllers | `bd6654d8be861e32916638d069bd9542226757f264f44fcc529737371e48478c` |
| Rule inputs | `30eff9c6050307c84908b23a332ff18b67f08fdf8028e0aee714cb10c33c83ae` |
| Body poses | `5a69c84c1ea999ae318aaa855581c717942bc5ad73060c72a60689b3f819daff` |
| New free steps | `139a307cf6e59c89b41de63c1cf62a7b423cd248bacff7fcbcb7e6beb9e0e813` |
| Key faces | `ed28df29f5798806432f4b75ba9aec3ba331897949ea9b34403452f985a077dd` |
| Prompt bounds | `dfb5b0ce592cb7f4f7a78dc0379243f27c237e5d5c7416f742344a4cd628996f` |
| Stereo record | `7123327974ebb74248b65652db99724d05d2d42b73c3aee2a94ff0aae5934a51` |
| Visit report | `4102ec87d88152ae99c0bbcf4e4c83a8046522a1e9a75741e82537e9afffc447` |
| Negative cases | `a59afb45f451ee7b6b91f99b4b8dfcf38e3dd4c3fd5c6b0fd52d585822c91f0f` |
| Negative test log | `5be8a36ecf648911716135eea1616dffdd1f1f52404d0dc679a3899eff76592e` |
| Picture record | `32b34f84052682c4c204ebddbaf5574323640f1bcc590fcc9cb84d3b0d15294b` |
| Post-share check | `d24d2e27c83858bf288e12ca9241cc08c150fd7b4f83298d71706a44a9853da5` |
| Final local checks | `b825d7fc5d30381537f5972391a4df92f256f504b0eff2c82bd66236eef56004` |
| Timing study (local script) | `e24839d21788d67e768b6040efb8e500fd8fc764e15962c1f19b4f8356707d02` |
| Timing study (local output) | `9b043041d3aa7c9410412ae40242a16fc6bf518b25b0d5d6375f42cb8abbf879` |

MEASURED: the first diagnostics expected the proposed dawn route, assumed globally unique labels and missed the extra screen fields on the earlier alert. The checker now selects the later “outside” and “lobby” within their part of the recording, checks those extra fields and follows the actual interruption. The first title comparison also omitted the introduction, help and stand-in notice. A uniqueness check on the pictures rejected the identical early left eye. The corrected tests require the full board, the observed duplicates and the per-eye changes. The same retained visit passed twice and again in the combined check. No replacement browser run.

## A timing test, not another night in VR

MEASURED in the [rules only](../../FLOWS.md#planning-the-next-attempt): replayed each case from the beginning. Just after the hand withdrew at 619 s, the test added 0 to 30 seconds in whole seconds using the next stationary input, then resumed the exact recorded requests. The zero-delay case matched the events of the browser visit. The script never gave the guard a hiding request at the tent.

At waits from 0 through 29 s the guard was caught by the last recorded approach input. The Listener caught the guard in the 15 s case, the Statue in the other 29. With 30 s added, no new hunt or catch occurred up to that input at 656 s. The smallest sampled separation from the Statue after the split was 8.675437 m in that case. This is the end of the recorded approach, **not** a tent entry, a safe route or a win.

## Next check

[R488](../REQUESTS.md#L989): from the title, repeat the standing route and earn all three repairs with the same controls. Keep R487 as the immediate-departure comparison. After the keypad release at 619 s, stay still with the flashlight and tablet down for another 30 s. Let the night run. Then make the same turns, sprint and approach by stick. No saved night state, creature placement or forced cover.

Check each eye on the run. If the tent is reachable, distinguish the gauntlet prompt, tent prompt, grip, slide, request, acceptance, entry and whether a creature saw it. If still hidden, check the tablet and follow the night through the ending and title. Keep a refusal, loss or interruption if that is what happens.

Separate follow-up, not part of the delay comparison: try walking back sooner after the [closer crouched tap repair](lead-996-watch.md#a-door-pull-is-not-cover). Try one sneak step and 43 walking steps instead of 15 and 36 over the same 1.45 m. STATED plan: the seven saved body steps could put the request before step 22831. UNKNOWN until played: the actual sound, entry time and the Statue's sight test.

UNKNOWN: real headset speed, reach, comfort, performance of the final creatures and whether a new player can finish unaided. This scripted loss does not pass QA 17, the open QA 18 throw check or the physical Quest checks. The run changes no game behaviour, deployment or quality score.
