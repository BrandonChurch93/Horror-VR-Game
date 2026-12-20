# When a held VR stick changes your stance or starts a sprint

Dec 19, 2026 · Lead 978 · Rough Phase 5 · [R477](../REQUESTS.md#L949)

MEASURED: A guard crouching in the Sculpture court stood up when the right controller came back, even though the player had not clicked again. A guard walking with the left stick tilted travelled twice as far when that controller came back with the stick button down. Changing which hand carried the flashlight did not change either result. This was a Quest 3 emulator, not a physical headset.

The two recordings are of [VR 261](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b3425757d19f58f2aea04aa80298b4999976ed7f), the version accepted for [trigger and tablet controls](lead-977-release.md). The tests in this report cover stick clicks, which that change deliberately left alone. No gameplay change, deployment or update to the earlier private desktop preview in this record.

## What the player saw

I started at the title, used the work-hand trigger to begin the night and walked four metres from the Security office to the court. The player returned to the same floor mark between tests using the stick. Neither the player nor the camera was repositioned by the test. The first click was intentional. I then kept the button pressed, interrupted the controller, and restored it with the button still down. After that, I released and clicked again.

MEASURED: Each movement comparison uses the next 15 body steps, a quarter second. These distances are how far the player's feet travelled, not an estimate from the pictures.

| What was happening when the signal changed | No interruption | On return with the same button down |
| --- | --- | --- |
| Stationary crouch, right stick | Eye height 1.00 m | The guard stands. Eye height 1.62 m. |
| Moving crouched, right stick | Sneak, 0.25 m | The guard walks upright, 0.50 m. |
| Walking after a sprint, left stick | Walk, 0.50 m | A second sprint begins, 1.00 m. |

The left-stick comparison separates the click from the tilt. I clicked once to run, centred the stick to end the run, then tilted it forward again without lifting my thumb off the button. The guard walked as expected. Only the interruption turned that same held click into another sprint. In a separate test I removed the movement controller during a run for three actual body steps. The feet stopped throughout the gap. They moved 1.00 m in the first quarter second back, although there had been no new click.

Holding a click through the headset menu gave the same result as an uninterrupted hold in the matched controls. Starting a click while the menu had focus was different. One of those clicks lowered the standing view to 1.00 m on return. The other turned the walk into a sprint. A missing hand pose with live buttons, and a controller that returned with the button already up, both matched the normal controls. The next real click still worked after one release sample between steps.

The game changes stance before it finishes moving the view. At body step 381 the crouch command was already off, but both drawn eyes remained at 1.00 m. They were at 1.62 m by step 395 and back to 1.00 m by step 410 after the new click. A second interruption with the button still held raised the view again. Checking only the final stance would miss the fault.

## Reading the pictures

MEASURED: Each row contains the left and right eye from the same game display. The labels sit outside the game. All four sheets show the problem in the current game, not a proposed fix.

- [827](../../deliver/Horror%20VR%20Game%20-%20827%20-%20The%20view%20rising%20on%20a%20held%20right%20stick%20in%20the%20Quest%203%20emulator%20-%201280x2100.jpg) · Watch the top of the lit plinth against the floor. The feet stay planted as the eyes rise from 1.00 to 1.62 m in the middle row. Only after the guard releases and clicks again does the lower view return.
- [828](../../deliver/Horror%20VR%20Game%20-%20828%20-%20Sneaking%20toward%20the%20cast%20and%20standing%20up%20on%20reconnect%20in%20emulated%20VR%20-%201280x2100.jpg) · The flashlight is now in the left hand. The forward tilt stays the same across the interruption. The right controller returns with the button down and the guard walks upright at 2 m/s instead of sneaking at 1 m/s. For the last row the guard backed up to the starting mark and clicked again while stationary.
- [829](../../deliver/Horror%20VR%20Game%20-%20829%20-%20Walking%20and%20two%20unintended%20sprints%20from%20the%20same%20spot%20in%20emulated%20VR%20-%201280x2100.jpg) · Three approaches from the same point, not three successive steps. Compare the width of the green frame on the left. Both the returning click and a click begun during the menu carry the guard twice as far as the normal hold in 0.25 seconds.
- [830](../../deliver/Horror%20VR%20Game%20-%20830%20-%20The%20left%20controller%20dropping%20out%20during%20a%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg) · The left glove disappears while the right glove remains visible. The feet stop for all three steps without the left controller. On return the guard sprints up to the crate and its hiding prompt appears across the plinth in both eyes. The guard does not enter the crate.

## How the fault was isolated

MEASURED: The same input sequence ran in two clean browser contexts, with the flashlight on the right and on the left. Each visit stayed in one session, using Quest graphics, seed 83 and sound off. The combined records contain 356 displays, 3,318 night steps, 222 callbacks from the night rules, 18 captured stereo pairs and 242 verified local responses. The engine was Chromium 159.0.8154.6 on SwiftShader with IWER 2.9.2. The browser timings do not measure headset performance.

The [input history](../../tools/lib/stick-check.mjs) counts a new click only after a reported release on that same physical controller. IWER kept the last tilt on its internal controller during a disconnect. The game saw no matching input source. The check distinguishes those records and tests both the stop and the return. Tracking loss is simulated separately by suppressing the two poses, without removing the gamepad. Menu tests change the session's visibility and do not advance the night while the menu is up.

The two visits agreed on the body, camera, rules and button results. In each visit, two returns in the stationary test and two in the approach test changed stance without a new right-stick click. The two left-controller returns with the button still down each started a new sprint. The two presses begun inside the menu caused one further stance change and one further sprint per visit. These counts describe the scripted cases, not a prediction of how often a headset loses tracking.

The night rules reacted to the unintended movements in both visits. While the guard stayed crouched at step 210 there was no clothing cue. At step 390 the rules requested the sound of standing up. The quiet approach requested sneaking footsteps at step 450, but its interrupted counterpart requested standing and walking at step 750. The normal walk requested walking footsteps at step 870. Both the reconnect at step 1365 and the menu case at 1485 requested running footsteps. These are the steps at which the rules reported the actions, not the earlier displays where the buttons changed.

The displayed camera trails the feet by one body step on this route. Across the matched crouched movement the view advanced 0.25 m without interruption and 0.483333 m on reconnect. Across the walking comparison it advanced 0.5 m and 0.966667 m respectively. The pictures and the travel figures therefore describe different readings on the same display. The check also verifies the two eye positions, the hands that should remain visible, the active beam, the tablet and the movement cues requested by the rules. No listening test was made.

The normal [acceptance check](../../tools/lib/stick-audit.mjs) rejected both original visits at the first unintended rise. The ordinary command-line check refused to write a passing receipt. The separate witness mode is limited to VR 261 and requires all five fault patterns. It also required 70 deliberately wrong records or expectations to be rejected across the pair. Reproducing the fault is not a pass.

The [input replay](../../tools/lib/stick-replay.mjs) also reproduced the fault without a renderer, using the actual sampled button reports. In a separate synthetic variant the source stayed present but its gamepad was null. Fourteen further input checks per variant covered the other hand still working, a run continuing through a pause, centring, half tilt, steering, the next crouch click and the held tuning shortcut. These are command checks, not four more in-game visits.

## Why it happens

The accepted [controller reader](../../src/xr/input.js) remembers whether the run and crouch buttons were down on the last read. With a controller missing, the raw button test returns false, as if the player had released it. A held button on the returning controller can then look like a new click. During a menu the reader does not see when a click begins. Trigger and tablet controls already require a reported release after an interruption. The stick clicks do not.

UNKNOWN: how often a physical Quest reports these transitions, headset comfort and performance, and whether a correction passes the same in-game tests. Camera height and pace are measured. A different result in a creature encounter has not been tested.

## Reproduction record

MEASURED: [Commands and capture recipe](../../FLOWS.md#crouch-and-sprint-when-a-controller-returns). The first three identifiers are Git objects. All others are SHA-256 digests. The recording digests identify the stored sessions, not an expected browser request order in a new session.

| Record | Identifier |
| --- | --- |
| Build, previous records | `b144e91f233368f17e16102ab5fa207cc29d025c` |
| VR 261 | `b3425757d19f58f2aea04aa80298b4999976ed7f` |
| VR 261 tree | `10056c7316196d64e7664ae345ac1ac82cd7d8c6` |
| Package manifest | `7853bec8362f72d015514439de47beea69ff982de0155f30ac97d87092ee1e8b` |
| Entry script | `c3f921f5add3f56ddb4411f12ad1486ebb4353544997b433396585ce6601ce14` |
| Right flashlight recording | `97b100a349cb885e461d504410e8b4453e4a9a0937007d7ab9fc4e0e02cfa0d0` |
| Left flashlight recording | `2795457cfe083bdec0a44cbdb8948700809d29f43dc89e52055bea7e312d52e4` |
| Timing in either visit | `e641b691a4f34384d6fa6939ef21c22be30f23401a7a036b8b32c5caeb7a4539` |
| Body and eyes in either visit | `9ae7dbbb0416263eb6fe22ec60c986ab96aba33e280c72dc37b38d82b570e895` |
| Rule reports in either visit | `b9e63ae71c4b0a5b5d5c3f25aa90b69e47486b4992f98f58c4ace6213c3112e4` |
| Witness report | `e8e095767822c9723a3b25a9e2680f7d3ee42b963af76ccd4b6c418f6ae62ebc` |
| Status picture record | `7d81c0947ca6d4be43327d9a3d98b1c24c0f013770fac8f8467977fa0d51bd2e` |

## Next check

I sent [the isolated correction request](../REQUESTS.md#L951) to the VR owner. It concerns the stick buttons, not the tilt axes. Releasing one button must not arm the other. A tracked button with a missing pose still counts. A controller with no gamepad does not. A tilt must still let the guard walk and turn immediately. One observed release, even between body steps, must be enough for a new click.

Keep VR 261 as the control. Check the requested source change and both input replays first. Then compare a separately compiled candidate at the same displays in both eyes, with both light assignments and no witness exemption. Check not only the distances but the clothing and footstep requests at the same rule updates. Verify the earlier [trigger, flashlight, grip and tablet controls](lead-977-release.md#independent-controls), keyboard play, game balance, Film determinism, smoke and gate before deciding whether to merge. No quality restart or release follows from the reproduction alone.
