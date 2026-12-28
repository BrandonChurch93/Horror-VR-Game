# Can the guard get out of the boiler gap and shut the tap by hand?

Dec 20, 2026 · Lead 994 · Rough Phase 5 · [R484](../REQUESTS.md#L981)

MEASURED: the guard left the boiler gap and shut the tap at 376 s in a continuous Quest 3 emulation from the title. The Statue caught the guard at 382.25 s, before the first grip on the middle stall. Unlike the [desktop night](lead-991-night.md), this route ended in the Restrooms.

## What the pictures show

MEASURED: left eye first. Eleven rows use the original stereo pairs at 640 × 640 per eye. The middle row of 880 uses a 128 × 128 replay per eye enlarged five times, labelled on the sheet. Headings sit outside the game. Times are the last rules reading in seconds since the start of the night, not elapsed recording time.

| Picture | What to look for | Game seconds |
| --- | --- | --- |
| [877 · Leaving cover](../../deliver/Horror%20VR%20Game%20-%20877%20-%20Tap%20alert%20and%20sliding%20out%20from%20between%20the%20boilers%20in%20emulated%20VR%20-%201280x2100.jpg) | Camera 1 shows the Lobby but names the broken Restrooms tap. The edge is still short of release at 149 mm. The view clears back in the Plant room. | 289.25, 290, 291.5 |
| [878 · On the way to the tap](../../deliver/Horror%20VR%20Game%20-%20878%20-%20Sneaking%20through%20the%20Service%20corridor%20and%20Great%20Hall%20to%20the%20Restrooms%20in%20emulated%20VR%20-%201280x2100.jpg) | The route passes the corridor lamps and the mammoth. At the Restrooms doorway the red tap marker is on the left, opposite the stalls. | 302, 336, 366.75 |
| [879 · The left wrist](../../deliver/Horror%20VR%20Game%20-%20879%20-%20Turning%20the%20tap%20handle%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg) | The guard reaches the tap in the dark and switches on the flashlight. The left glove turns the handle, the timer drops from 2.0 to 1.0 s and the mark turns green. | 373.5, 375, 376.5 |
| [880 · Caught before cover](../../deliver/Horror%20VR%20Game%20-%20880%20-%20Clear%20tablet%2C%20Statue%20on%20the%20turn%20and%20the%20dark%20catch%20by%20the%20stall%20in%20emulated%20VR%20-%201280x2100.jpg) | The tablet clears. The Statue stands against the doorway on the turn (5× replay). The last pair shows a dark interval of the catch, not a view from inside the stall. | 377, 381, 382.25 |

MEASURED by inspection: the red fault light washes out much of the glove at the sink. In picture 880 the tall stand-in can be seen against the doorway in both eyes. No face can be made out in the dark catch frame. The small tablet print needs the full-size view.

## From the title to the second alert

MEASURED: the [recorder](../../tools/lib/second-xr-live.mjs) started a fresh Night 1 on seed 32. It took the first 160 batches of head pose, pad input, duration and labels from the [right flashlight run](lead-993-lever.md). It did not load a player, a rules state, an alert or a destination. The game ran its own clock and could end the trip. No photographs were taken of the repeated opening.

The [opening comparison](../../tools/lib/second-xr-replay.mjs) matched the 3,166 body steps in those batches, all 212 rules readings, events, sound messages, displayed poses and the first repair. It excludes absolute page time, draw counts and fields added to this recording. The guard ran 84 m, restored power at 46 s and settled in H7 at 52.75 s. The flashlight stayed off while waiting. The new fault began at 288.25 s. Camera 1 showed the Lobby, but its repair list said “Broken: Tap (Restrooms)”.

## The exit and the walk back

| Observation | Movement step | Rules time (s) |
| --- | ---: | ---: |
| Tap fault, first step after the rules reading | 17296 | 288.25 |
| Camera 1 raised between the boilers | 17357 | 289.25 |
| Exit requested | 17415 | 290 |
| Exit accepted | 17416 | 290.25 |
| Last step still exiting | 17460 | 290.75 |
| First free step | 17461 | 291 |
| View clear in the check | 17491 | 291.5 |
| First movement by stick | 17492 | 291.5 |
| Tap, flashlight off | 22415 | 373.5 |
| Fresh flashlight trigger | 22416 | 373.5 |
| Squeeze on the handle | 22451 | 374 |
| Wrist turned halfway | 22511 | 375 |
| Tap fixed | 22561 | 376 |
| Left grip released | 22562 | 376 |
| Clear tablet | 22623 | 377 |
| Middle stall offered | 22931 | 382 |
| Statue caught the guard | 22936 | 382.25 |

MEASURED: the rules read the control every quarter second. The body moves at 60 steps per game second. A rules callback records the step just before the body's reply, so the table uses the first body step with the reply. The request is not the reply.

- The left grip slid the inside edge along the gap. At 149 mm it had not asked to leave. A 152 mm grip displacement brought the edge to its 150 mm limit and asked once. Releasing it did not cancel the pending request.
- The [exit check](../../tools/lib/second-xr-check.mjs) followed the body and the view one step at a time. The body covered 2 m during the exit. Its displacement between the last exiting step and the first free step was 0 m. The separate view sample after the fade was clear, still with the light off. The first stick movement was a sneak.
- From the Plant room the guard went through the Service corridor, Great Hall and Lobby to the Restrooms. A half-tilt of the left stick gave 77.5 m to the tap and 2.666667 m back toward the stall before the catch. The six smooth turns used the right stick. Total by stick, including the opening: 164.166667 m. This excludes automatic entry and exit travel.

## The tap and water

MEASURED: the guard reached the basin in the dark, then a new right trigger pull lit the tap. The hand met the east tap's own [handle](../../pipeline/blender/rooms/rest.py), `tap_handle@J12`, rather than a second object drawn over it. The check follows the grip on the 60 mm radius around the vertical axis and compares the left controller's rotation with the moving handle and the rules. A grip sample follows the preceding displayed handle. The wrist, the handle and the remaining time are separate observations.

MEASURED: after the squeeze at 374 s, eight quarter-second readings credited the two seconds of work. At 375 s the wrist had turned 45° and the handle 47.14°. The prompt showed 1.0 s left. At 376 s the wrist had turned 82.5° and the handle had reached 90°. The game cleared the fault then, before the next step released the grip. The green mark is visible in the 376.5 s view. The full quarter-turn describes the handle, not the wrist.

MEASURED: the water flag covered the Restrooms and Lobby from 288.25 s up to, but not including, 376 s. Wet footstep events: Lobby 49 (354–366.75 s), Restrooms 23 (367–373.25 s). Dry footsteps after the repair: Restrooms 12 (377.75–382.25 s). The visit was muted. These are game events, not a listening test.

At 377 s the tablet showed “Nothing broken right now.” This is not the end of the night. The third fault had not occurred when the guard was caught.

## Why the stall did not count

MEASURED: the Statue started hunting at 378 s. The middle stall was available at 382 s. The prompt was an offer, not protection. The Statue caught the guard on step 22936, at 382.25 s, before any squeeze. Only 4 of the 27 requested movement steps ran, leaving 0.383333 m to the planned approach point. The remaining 23 steps belonged to the catch, not travel. The guard was still sneaking with the flashlight on. The night recorded two fixes, one hide between the boilers and one chase. It did not record a stall entry.

## What the guard could see

MEASURED: at 381 s the guard faced the lit Statue stand-in. Its drawn position was 3.292795 m away in plan view and the head covered 10 projection samples in each eye. The 5× replay in picture 880 shows the silhouette against the doorway. At 382 s the guard faced the stall. The Statue was closer, at 1.30269 m, but behind the viewing direction. Neither eye had a head sample. The earlier corridor projection at 316 s in the replay was a different encounter, not this chase.

The bottom row of 880 is the original view at the last rules reading, 382.25 s. The rules had stopped, but the catch animation had run 23 steps (0.383 s). The replay recorded 123 head samples per eye. Although the player still had the flashlight selected, the [catch beam](../../src/game/game.js) was off between flickers and the cut to black had not started. The image is too dark to identify the face. UNKNOWN: how much of the lunge is readable. This single dark interval does not settle that question.

| Stand-in | Grid lines clear / free steps | Nearest drawn root (m) | Head projected / measured batches | Both at once |
| --- | ---: | ---: | ---: | ---: |
| Statue | 364 / 5475 | 1.1269 at 382 s | 10 / 133 | 2 |
| Listener | 913 / 5475 | 3.9039 at 298 s | 38 / 133 | 10 |

The head check casts one ray through the centre of each square in a 64 × 64 grid per eye at sampled frames. It does not check walls in front of the head. The separate sight test goes to the figure's interpolated root on a two-dimensional grid at every free movement step of the new leg before the catch. It does not test the full body or the brightness of pixels. Neither test by itself is a sighting.

## How far the hand went

| Action | Samples held | Horizontal at grip (m) | Below head (m) | Nearest (m) | Farthest (m) |
| --- | ---: | ---: | ---: | ---: | ---: |
| Boiler slide | 6 | 0.380789 | 0.3 | 0.484768 | 0.551093 |
| Tap turn | 23 | 1.076673 | 0.781 | 1.280838 | 1.330108 |

MEASURED: these are straight distances to the tracked grip during the action, not a sum along the path and not distances from the shoulder. The emulated head was 1.62 m above the floor. The feet were still. The [earlier control](cast-builder-184-xr-51.md) also found a long reach. Its starting position and game version differ.

MEASURED, grid calculation only: from the recorded tap position, 15 full forward sneak increments (0.25 m) fit on the collision grid. The last free point was (37.9, 36.05) and the next point (37.9, 36.033333) failed the footprint test. Holding the initial grip fixed gives a horizontal gap of 0.827179 m there. The straight-line distances would be 1.137623 m at the standing eye height and 0.842702 m at the configured 1 m crouch height. No player moved for this calculation. It cannot show that the hand, view or focus still works at that point.

UNKNOWN: reach on a physical Quest, comfort, hardware rate and whether an unassisted player finds and completes this route. The [existing QA list](../09-QA-GAUNTLET.md) remains open. This is a test of the rough game, not a freeze, a finished VR night or a film render.

## Reproduction record

Use the [commands and input limits](../../FLOWS.md#can-the-guard-leave-the-boilers-and-shut-the-tap-in-vr). MEASURED: Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, Meta Quest 3 profile, right flashlight, left working hand. Local server only. Checked 121 responses against the compiled package. No failed or blocked requests or page errors in the recording.

The 128 px replay contains 587 batches, 22936 movement steps and 1530 rules readings. The replay runs the captured controls through a separate input reader, rig, body and night. It checks the contact sensors against the parts separately. It does not simulate another independent human hand. The [negative checks](../../tools/lib/second-xr-test.mjs) rejected 64 altered observations, then checked the unchanged original again.

The replay kept 16 pairs at 128 px per eye. Both eyes in each replay pair were checked against WebGL. The [picture recipe](../../tools/lib/second-xr-stills.mjs) uses eleven original pairs at 640 px per eye and one labelled replay pair at 128 px per eye. Each pixel of that replay became a 5 × 5 square before JPG encoding. No view was cropped or brightened. All four JPGs are 1280 × 2100 at quality 88. Checked the full rows, the 390 px views and decoded pixels after sharing. Keep the recordings and local reports in `out/work/`; the repository contains the check programs and the four pictures, not browser caches or intermediate captures.

The first recorder exited 1 after saving all 14 original stereo pairs. Its report builder read `record` before initialization. No original visit file exists. The original code, console and WebPs are pinned separately. The corrected recorder names the opening hash separately and saves observations before image checks. A new run at 128 px per eye matched all 119 shared labelled readings and the stop record. It added the two views on the turn. The detailed step and pose measurements come from that replay, not from a recovered full-size recording. At the catch the headset rig had settled to the final position while the interpolated walking position still held the preceding step. The check verifies both positions rather than moving the camera.

| Item | Identifier |
| --- | --- |
| Records 316 | `fc348bdf2d72436e817d762e74e4fb6350e0ff75` |
| Merge on build | `ad3f48e72ad5cb1ec665ef1a40d557d21235b341` |
| Game commit | `30e34b47af0a4e04c843f08e938734beffccd640` |
| Game tree | `a93ee2cbf9bde540cfe57e1861fb7ec9e7b8bfef` |
| Game file manifest (130 files) | `f6c29c648841cb99c1305c72304ae98eed2953b2910f13752e635297732c3ade` |
| Served game script | `5171d361f32d2ce0bba680981a7db603b3f80995f582eaea6c5c602572f055c3` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| R483 installed checks | `531083d0de54ea4d6e27af9d368055adfa3837cfd3e7caf97f156b972f0b9870` |
| R483 right flashlight control | `9e53a71bb7a0a252247b9f79c9442d40f7573c1d9b4348c29eba79721b25d9d1` |
| Opening head and pad batches | `6f0b0ddc71be76ba189195fb9c50ec39c5fe18a1ef4a62c1cae8aaeedd9594d0` |
| Opening elapsed samples | `dbf3c8eee4bb03682b42ae4ebf40483ea03973f917c6e690c9ce39a71f62a6d3` |
| Opening rules | `a5c29e02c8e68ee3534c6fadf8808bd6d235c0478e0a3f996f6d0fdbd9e14135` |
| First run: source, console and frame manifest | `1beeeadec1fe1e3258b6da891254de9abd2d3bfe4eb7278f6c65af7f8c354186` |
| First recorder | `18ea35f5f4b10f8694becb5e6a9c5dd969a6b8324c761e84515417373a2a01f8` |
| First console | `9e10abaf490c74dc6ce09faa3707180525667323876e1ed8e94c01a7853d5b5d` |
| Shared console observations | `f77f0822bfe6371a2f8e86c1973468a597cdd5b097a7de2f2713b9bb6c6da549` |
| Reduced replay before picture checks | `e61569c62a4f29eeb882b6d13c4450930c65fb9e5f46510d88024099aa22ed56` |
| Reduced replay with probes | `dfe8baf003b2aeb18ee2f07d774d53bc38fe5888fb66396e7cf13b0100a75020` |
| Rules inputs | `2e5ba9928638f29e9eba31b4e7df806faf68bbc5b771c8fa86ddc21cbf08f6e8` |
| Body observations | `8ac6c1154c49ea3897b1ab61078e8208f90ad9799b5b38fb8184e67167300cdf` |
| Original stereo eyes | `ccbcab161e5246b6b11aeb050fbbbcecb2710dd571c94ec77d062eec369a4bff` |
| Visit report | `4d48da6b6d8f940b6eb8de0d441f7814e1bfd1a045ae868fe4ba49bfd015c0db` |
| Negative cases | `1655b76ec2e9ea85dbe0ab898cce5dba3bf1368ffe486e242a18fc67795326f2` |
| Negative test log | `d785f9d48a662967d93e76317162c8476455cc8aa87f51e0bc0b838b0ebb6bf4` |
| Picture record | `04422312160d23b19430dd61c638f82ca850cb92f68ba7d9c3b642d92901047f` |
| Check after sharing | `7609123400f7beea7745d5791f19791f2c885ec03b8f306309516963b8c0a9c1` |
| Final local check log | `5c0f9016446b9b9dd98ad89125b3a45f2f90a48349252ae1e4a1f1519a0b3792` |

## Next check

[R485](../REQUESTS.md#L983): can the guard see the Statue on the turn and during its lunge? Keep this loss. Use its inputs to locate the first clear sight line, the head and the guard's facing. Check both eyes at shorter intervals from the last repair through the catch, including the face and cut to black. A geometric projection is not proof that the creature can be seen.

Try a different route to cover by ordinary stick, grip and flashlight inputs. Record what the guard sees and keep the outcome even if it is another catch. Do not place the guard, move the Statue, turn off its rules or splice different nights together. Separately, test a nearer stance and a lower view at the basin before treating this as a comfortable reach.
