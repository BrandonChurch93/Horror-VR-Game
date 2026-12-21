# The banging window and the sprint that gives the guard away

Dec 21, 2026, lead 1035. Rough Phase 5, R531–532, and Phase 2 delivery preparation, R533. MEASURED in a compiled local browser game with emulated Quest 3 inputs, not on a worn headset. The guard starts at the title, not in the gallery. The game decides who wakes, when the window starts banging, whether the guard is heard and whether the repair works.

## The two approaches

MEASURED: on seed 38, the Listener wakes at 30 s and the Paintings window starts banging at 54.25 s. Camera 6 names the room and the repair. Use the left stick to go from Security through the Lobby and Restrooms to Paintings. There are two very different ways this ends.

- Sprint. The Listener starts hunting at 58.25 s. Its last-heard time updates on 25 consecutive quarter seconds. The alcove prompt appears at 63.25 s. The guard runs past it and is caught at 64.25 s without touching the window. The lunge, black and return to title use the display clock after the night stops. This was not an attempt to enter the alcove. It does not prove hiding was impossible.
- Walk. Enter Paintings at 66 s. The Listener remains on patrol. There is no hearing event on this route. The guard gets to the window, closes it, turns the latch and clears the fault at 81.75 s. There is no catch through 83.75 s. This is a selected route, not a win rate or a whole night.

MEASURED: the earlier game supplied the recorded sprint and the first left-hand walk. The new game supplied both recorded hand repairs. The new sprint result is independently reproduced by input replay, not a new browser recording. No change to the creature, light, movement, hearing or contact rules.

## When to turn

MEASURED: the first two seconds of the three-second repair belong to the moving leaf. The last second belongs to the latch. Previously the player got the same instruction throughout. The [part selector](../../src/xr/fix.js) now checks the actual loaded handle and rotary latch. The [controller words](../../src/game/input.js) say “Turn the latch until the light is green” when that second part becomes available. The original text remains on the leaf, fallback slides, keyboard and trigger path. The instruction is not driven by a second countdown.

| Night time | Input or observation | Work credited |
| --- | --- | --- |
| 77.50–79.25 s | Take the handle and move the leaf. Release at step 4756. | 2.00 s |
| 79.25 s | Latch now due. Leaf is still 6.25° open in the drawing. Its swing finishes at step 4771. | 2.00 s |
| 80.00 s | Release after the first squeeze on the latch without turning. | 2.25 s |
| 80.25 s | Open and squeeze again with the wrist still. | 2.25 s |
| 81.25 s | Halfway through the 75° wrist turn at step 4876 in the grouped recording. | 2.75 s |
| 81.75 s | Finish the turn. End the prompt and change the signal to green. | 3.00 s |

MEASURED: on the separate one-sample-per-body-step control, the penultimate quarter arrives at 81.50 instead of 81.25. Both cadences, hands and game versions finish at the same time. The first squeeze allowance remains, but the stationary retake is not a substitute for a turn. The [earlier seed 61 control](lead-1017-wrists.md#compiled-visits) is separate. It again gave 2.25 s of work even after four still grips.

## Visibility and sound

MEASURED: the two left-hand walks differ in 20 sampled instructions, from release at step 4756 to the last unfinished turn at step 4901. There are zero changed pixels in either eye on the last pull sample. At level the revised line changes 7,045 / 7,178 pixels in the left and right views respectively. The view stays level for a comparison, not as a requirement to play.

MEASURED: on each walk, 43 of 50 sampled window prompt rectangles extend beyond an eye boundary. This is not a count of illegible lines. At 18° up the board grazes the edges. At 25° up the bottom cuts through the instruction. With the head level the board fits. The status lamp is below the raised view during the turn. The first line still says “drop” while the second says “turn”. A glove is hard to distinguish in the dark half of the flash. R434 remains open. Do not move the board across a threat or retry either rejected layout. The green light and the clear tablet can be seen after the hand comes back. The first returning tablet render matches a held redraw exactly in both eyes on both new visits. It is not yet fully in view until the lift ends.

MEASURED in the night: 110 window alarm requests from 54.25 to 81.50, eleven quiet work requests, then a single completion at 81.75 and no further J8 request through the end of the walk. STATED by Sound 69 from logged scheduling calls, not a recording: the existing alarm loop fades at 81.75 and stops at 81.99. A bang within that loop falls at 81.80, 0.05 s after the fix, during the fade. UNKNOWN: whether the player hears it. No headset feedback or final sound judgment. No ElevenLabs use.

## Quest playtest

MEASURED: the staged tab for c61be280 contains 132 files, 63,275,429 bytes. File-list seal fbc5520a9943eef23b889d9429a7d4f0d92e50f5ffec9c4b2ca13c25fee1e85f. The previous 131 files remain separate. Locally, clicking the title and dragging to look worked on desktop. On the emulated headset, Enter VR opened two live title views with two hands, a trigger started the night once, and two office views rendered without load errors. The guide-only merge 8a7d3179472f5abdd268b6c8bd102b9fa251457e adds the [Quest opening sequence](../../src/xr/HOW-TO-PLAY-IN-VR.md#open-the-game-on-the-headset). It does not change the tested game.

MEASURED: the existing private preview was updated. A separate signed-out browser returned HTTP 403 before the game loaded. This proves neither a public playtest nor a game crash. Keep the private address out of the public repo. STATED: public playtest approved via Partner. The first public name still belongs to Brandon. The main chat must handle the name, the required review and publication. Test the resulting HTTPS page signed out, as a tab of its own, and verify the build and controls there. Do not mark step 17 from a local pass, a preview upload or the guide alone.

MEASURED by reading the [packaging code](../../tools/lib/private-preview.mjs) and [settings messages](../../src/xr/settings.js): the test page stores preferences in a new map on each load. A successful write can still be described as kept for the next visit. The guide warns about this. A real reload on the public page and a physical Quest test remain UNKNOWN.

## Evidence

MEASURED: four independent saved visits, 41 stereo pairs including two diagnostic redraws. Each walk has 158 input packets, 5,029 body steps and 336 rule observations. The sprint has 92 display packets and 258 observations. Its last rule index stays 257 at body step 3856. Per visit 121 requests, 120 distinct files. The checker rejects 21 deliberate errors per walk and 16 on the sprint. See [how to repeat the check](../../FLOWS.md#the-window-in-paintings).

| Capture | Game | SHA-256 of visit |
| --- | --- | --- |
| Baseline walk | 5570f10d6836769bd7c989a2483bce42280c70b8 | 070d53aeccba7c73edfc36d6080862efb9b8eb56cace41e892848e3e02fa1088 |
| Left glove | c61be2803b33afff7da183d275ba736f3f374616 | 0421f1bca007531ee650be511a7a9de5e01ca6bea433d6d58a08dd90d1ddadb3 |
| Right glove | c61be2803b33afff7da183d275ba736f3f374616 | a28d337dc233f57d19d3a1615745565eabf9199a24200e9b60d6ad2ce8de6d11 |
| Caught sprint | 5570f10d6836769bd7c989a2483bce42280c70b8 | ee2b3414396e3692ab0040e40b6c89d94d73dccba2ac3c0c927e94f5f4430e72 |

- [1010](../../deliver/Horror%20VR%20Game%20-%201010%20-%20Window%20alert%20on%20Camera%206%20and%20the%20Listener%20stand-in%20catching%20a%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg) shows the earlier alert, run and Listener catch. This is still a faceless stand-in.
- [1011](../../deliver/Horror%20VR%20Game%20-%201011%20-%20Walking%20to%20the%20window%20and%20the%20old%20and%20new%20latch%20instructions%20in%20emulated%20VR%20-%201280x2100.jpg) shows the leaf pull and a matched comparison of the old and new instructions.
- [1012](../../deliver/Horror%20VR%20Game%20-%201012%20-%20Looking%20up%20at%20the%20gallery%20latch%20and%20turning%20it%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg) shows the cropped words when looking up, the still retake and the left wrist turning.
- [1013](../../deliver/Horror%20VR%20Game%20-%201013%20-%20Right%20glove%20on%20the%20latch%2C%20green%20light%20and%20a%20clear%20Camera%206%20in%20emulated%20VR%20-%201280x2100.jpg) shows the right wrist, green light and the clear tablet. Details marked 2× are crops. No exposure changes.

MEASURED: Night f0afc78c9bce002acb8cd1f4bb9c77eaf49c76f7, VR c0e08f1285f592abfa4b69de924dd1856e863572, latch tests ed7999f9b0efa23756fa20cbd093756b72d19c8d, combined game c61be2803b33afff7da183d275ba736f3f374616, tree f274f938f3c4e7d97a484b6603b1b0cc5b3051c9. Compiled script SHA-256 de79fc3dd01fe3b8da565f03b32387383124e4049523dc6385ccec2b8083cf2e. The controller tests passed: 254 latch, 239 hand instruction, 187 dial, 124 part, 112 spring, 356 rest. The five deterministic Film frames, browser smoke, client, prior repairs and installed replays passed. Neither a complete QA gauntlet nor a final frame-rate test.

Keep the failures. Route checks found a duplicate label and a catch clock that had been advanced through the lunge. The first mirrored replay used the wrong flashlight assignment. One inspection initially classified the earlier sprint as a current-game capture. Both first audits expected a new rule interval after contact. The final checks pin both executables and distinguish the frozen night from continuing display draws. The first guide integration stopped at the lab slot guard before any file changed. The documentation-only integration used the existing installed receipt, verified all objects and kept the old linked copy intact.

## Next work

STATED plan: R534, correct the test tab's false saved-setting message without giving it persistent storage. Check a setting change, another night in the tab and a reload. Keep normal saved and refused-storage controls. Do not republish on a schedule. R535, finish the rough-hand inventory against playable evidence for all twelve jobs and address the first remaining mechanical gap. Start with the [PA handle and socket](lead-964-return.md#the-pa-grip-is-still-held) if no more urgent missing action appears. Reuse the existing records, not another tour of passed windows. Keep the painting instructions and the chase as separate controls.
