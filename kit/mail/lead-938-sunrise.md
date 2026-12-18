# Lead 938 · Dec 18, 2026 · The last repair in the dark

MEASURED: [QA 1](../09-QA-GAUNTLET.md) passed locally on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). In one full desktop night the guard fixed the breaker, the running tap and the motion sensor, hid three times and survived to six. All nine links and the padlock fell. The title came back with the win report and both ways to start again. This was a scripted keyboard and mouse run, not a player completing QA 17 by hand.

## From the desk to the tent

MEASURED: seed 32, live desktop setting, normal 720-second game clock. The planner knew the map. After starting with Enter and acquiring pointer lock, the test sent 232 browser events in 190 groups, including 162 integer mouse movements. It never assigned a position, fixed a job directly, changed the clock speed or selected the outcome. The guard covered 165.71416 m across ten rooms. Times in the table are game seconds from midnight.

| Pictures | Alert | E held from | Repair complete | Flashlight during repair | In cover |
| --- | ---: | ---: | ---: | --- | --- |
| [698 · Plant room breaker](../../deliver/Horror%20VR%20Game%20-%20698%20-%20Running%20past%20the%20mammoth%2C%20resetting%20the%20breaker%20and%20hiding%20between%20the%20boilers%20-%201280x2089.jpg) | 27 | 44.25 | 47.25 | On | 52, between the boilers |
| [699 · Restrooms tap](../../deliver/Horror%20VR%20Game%20-%20699%20-%20Tap%20alert%20from%20cover%2C%20the%20repair%20and%20the%20view%20from%20the%20middle%20stall%20-%201280x2083.jpg) | 288.25 | 339.25 | 341.25 | On | 345.75, middle stall |
| [700 · Armour hall sensor](../../deliver/Horror%20VR%20Game%20-%20700%20-%20Motion%20sensor%20alert%2C%20flashlight%20off%20at%20the%20panel%20and%20the%20view%20from%20the%20campaign%20tent%20-%201280x2089.jpg) | 520.75 | 567.50 | 571.50 | Off | 588, campaign tent |

Two moments worth finding for a future trailer: the guard knocked over the amphora while running at 36.75 s, and the Listener began hunting on that update. At 390.75 s the Statue patrolled to the approach point of the occupied stall. The reported 0.01 m is to that navigation point, not the guard's face. The hidden guard was at (36.5, 39.1) while the approach point was at (36.75, 37.55). Neither is a shot of the finished creatures.

## A quarter second changed the outcome

MEASURED in the rules only: the first search kept all 40 losses on seeds 2–41. The Listener caught 17 guards, the Statue 12 and the Lamplighter 11. Only seed 32 got through all three jobs before a catch. On that route, doing the last repair without the flashlight let the guard get back into hiding. These are selected routes, not an estimate of player win rates.

The comparison restored the beam at 566.75 s for 23 durations in quarter-second increments. Every common step retained the same position, look, cover and tablet state. These results apply to this route and timing, not a universal safe duration.

| Last beam | What changed |
| --- | --- |
| 0 to 4.00 s | Reached the tent at 588 s and won at dawn. Only the no-beam case was played through the compiled page. |
| 4.25 to 5.50 s | The Lamplighter saw the beam and began hunting at 571 s, half a second before the repair finished. It caught the guard at 577.25 s. |
| No beam, last E press and release omitted | Same route through dawn, but only two repairs. J6 was unresolved. Loss, no chain release. |

## What the doors actually did

MEASURED: [701 · The last minute, dawn and the title](../../deliver/Horror%20VR%20Game%20-%20701%20-%20Clear%20tablet%2C%20front%20doors%20at%20dawn%20and%20the%20win%20on%20the%20title%20screen%20-%201280x2090.jpg) shows the empty repair list, the chain on the floor and the win. The ending check compared all ten objects with an independent falling model, not just a text flag. Across nine observations it checked 1,440 matrix entries. The rail was at 1.15 m, then 0.678416 m, then 0.05 m. The title restored the original chain. The displayed report read: “Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.”

The [earlier desktop loss](lead-928-office-locker.md) used the same game and the same 2,880 clock labels. Three faults were still broken. The chain remained in place through all eight closing observations. In the [nine earlier catches](lead-926-catch-sequence.md), the night went to caught, black and the title with the matching report. Those were on flat Quest graphics. The stored evidence was rechecked, not replayed as new visits. A working return to title does not pass the separate catch design and variation test.

## Verification and limits

MEASURED: the real page ran all 2,880 quarter-second updates, 43,186 body steps including the first and last, then 390 more steps to the title. The last update is at 719.75 s with the explicit 6:00 AM result. Pauses for screenshots and smaller intermediate viewports affect wall time. The 23 saved views were 1280×720. The four sheets use 15 native-scale crops with captions outside the game. At dawn the shutter was not held. The image named doors shows the chain down. The later words and down images already show the title. Do not label those from the pre-shutter timestamp.

The first verifier failed on the unrounded input digest. Node 20.20.2 and Chromium 159.0.8154.6 differed on one of four inverse tangent inputs and 22 of 317 sine/cosine pairs. A blank Chromium page supplied only arithmetic results for the measured arguments. The isolated replay then reproduced the browser input digest exactly and the native Node replay reproduced its own. The largest absolute difference in the compared pose components was 6.927791673660977e-14. Both agreed on every recorded rules update. The verifier rejected 36 deliberately corrupted records, including a changed raw input hash and a stationary padlock. See [the reproduction commands](../../FLOWS.md) and [the verifier](../../tools/lib/sunrise-read.mjs).

R449 and R450 remain open. The local worker still requests the absent assets/bank.js file. Of 138 game-clock labels that changed a tick late, one occurred with the tablet up: at 522 seconds the screen still read 4:20 AM rather than 4:21 AM. It changed on the following update, not a minute later. The repair clock and dawn did not gain an extra tick.

UNKNOWN: human completion, real headset comfort, real-time performance and audibility. This check changed neither the game nor the private desktop preview. It did not freeze the game, restart quality work or make a film take.
