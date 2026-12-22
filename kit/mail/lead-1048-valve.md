# Losing a grip halfway through the valve repair

Lead 1048 · Dec 21, 2026, 8:39:31 PM MT · Job 430 · Records 371

MEASURED: when a repair update sees a lost grip, the hand now lets go. The Storage valve no longer turns on a squeeze the game cannot track. A player who has earned three seconds keeps all three and can squeeze again to finish. A [shorter interruption between updates](#between-updates) still matters. The [door-glass lighting trial](#the-statue-in-the-lobby) failed and did not enter the game.

## What the player sees

- [1058 · First squeeze](../../deliver/Horror%20VR%20Game%20-%201058%20-%20First%20squeeze%20on%20the%20Storage%20valve%20without%20a%20tracked%20grip%20before%20and%20now%20in%20emulated%20VR%20-%201280x2100.jpg). Same missing position in both versions. The old timer counted 0.25 s. The new timer still needs all six seconds. The bottom row shows the controller tracked again but still clenched.
- [1059 · Halfway](../../deliver/Horror%20VR%20Game%20-%201059%20-%20Grip%20lost%20halfway%20through%20the%20turn%20and%20the%20clear%20tablet%20after%20a%20fresh%20squeeze%20in%20emulated%20VR%20-%201280x2100.jpg). An interruption releases the valve. After opening the grip, the player takes it again at the same angle, finishes the repair and checks the tablet.
- [1060 · Rejected light](../../deliver/Horror%20VR%20Game%20-%201060%20-%20Rejected%20Lobby%20light%20with%20the%20Statue%20stand-in%20on%20approach%20and%20under%20the%20flashlight%20in%20emulated%20VR%20-%201280x2100.jpg). This is the separate trial, not a change to the game. The top view is the actual approach. The last two hold the pose constant while omitting and restoring the flashlight. The Statue is difficult to find without the beam.

MEASURED: nine original pairs of 640 × 640 emulated eyes. Only the captions sit outside the game views. No brightness lift, contrast map or replacement text in the image. The full-size originals and sent copies matched after JPEG decoding. [Preview 06](lead-991-night.md#preview-06) is the existing silent 26-second desktop edit, not this controller test. Flashing lights at 13–14.5 s.

## When a repair update sees the loss

The [controller reader](../../src/xr/input.js) distinguishes losing the position of a known grip from using a device that never supplied grip space. The aiming ray can still report a position. It is not a substitute for a hand touching a valve, holding a lever or turning a key. The [one change in the repair code](../../src/xr/fix.js#L896) withholds the working hand in that case. The game maps either physical working hand into this slot. Nothing changes in the stick controls, heading, flashlight assignment, repair duration or night rules.

MEASURED in Chromium with an emulated Quest 3: the [controller sequence](../../tools/lib/tree-xr-rim.mjs) starts at the title, goes to the hollow tree, waits ten seconds outside after leaving it and sneaks back to Storage. It changes no player position, job state or ending directly. In each of two browser visits the left grip space reports no pose on inputs 225 and 241. The controller and aiming ray remain present. The second missing pose comes after 12 valid turns of the game clock. This test ends after the player reads the tablet, not at dawn.

The middle columns give work already credited in seconds, not the countdown on the screen. A release and a new squeeze can occur within one quarter-second clock interval.

| Input | Event | Time in night (s) | Before (s) | After (s) | Held after change |
| ---: | --- | ---: | ---: | ---: | --- |
| 224 | Hand ready | 125.75 | 0.00 | 0.00 | no |
| 225 | Missing at squeeze | 126.00 | 0.25 | 0.00 | no |
| 226 | Back, still closed | 126.25 | 0.25 | 0.00 | no |
| 228 | New squeeze | 126.25 | 0.25 | 0.00 | yes |
| 240 | Halfway | 129.25 | 3.25 | 3.00 | yes |
| 241 | Missing while held | 129.50 | 3.50 | 3.00 | no |
| 242 | Back, still closed | 129.75 | 3.50 | 3.00 | no |
| 244 | New squeeze | 129.75 | 3.50 | 3.00 | yes |
| 256 | End of turn | 132.75 | 6.00 | 6.00 | no |
| 266 | Check tablet | 134.00 | 6.00 | 6.00 | no |

The player received credit at 126.00 s in the old game, before a valid take. In the new game the first credit is at 126.50 s. After the interruption, returning with a closed grip does not start the timer. The working hand must open and squeeze again. The new timer counts 12 intervals on each side of the break and completes at 132.75 s. At 134 s the valve is closed, water has cleared and the tablet says “Nothing broken right now.”

### Both hands and the other repairs

- MEASURED: the [two-hand replay](../../tools/lib/tree-xr-rim-pair.mjs) compares ten patterns for each hand. Ten of the twenty histories agree exactly, including the ordinary turn, withholding the squeeze, losing the pointing ray, losing the flashlight grip and a device with no grip space. The other ten change. A held squeeze that first arrived without a grip position can no longer finish a six-second repair. A lost grip halfway through now stops at twelve intervals, not twenty-four.
- The interrupted recovery on the old version finished at 132.50 s with the left hand and 132.25 s with the right. At the second loss the old totals had reached 3.50 s and 3.75 s respectively. The corrected replay gives the same 3.00 s and 132.75 s finish in both hands. The right-hand result is a replay, not a separate headset recording.
- The [mounted controls](../../tools/lib/tree-xr-grip-timing.mjs) test 11 gripping stages with each hand and 15 direct readings per pairing, 330 per version. Before: 0/22 pairings rejected the invalid take, let go on the second loss and stayed released on return. After: 22/22. The two PA stages require physical travel before use. Holding the door or plug stationary is not work.
- The [nine buttons](../../tools/lib/tree-xr-gap-keys.mjs) still give the same action results across 252 readings. The hand position in the diagnostic record changes on loss, so the complete record hashes differ. This does not reverse [the button correction](lead-1047-grip.md#keeping-a-repair-honest).

### Between updates

MEASURED component test, not a measured headset rate. The simulation moves the player at 60 Hz. At each of three synthetic display rates, 72, 90 and 120 Hz, one sample without the grip position fell entirely between two movement updates. The recorder of input edges can keep a new closure until the next movement step. The repair code never sees the missing pose. An existing hold can also survive.

| Sequence | Original | Accepted game |
| --- | ---: | ---: |
| Tracked new squeeze | 66/66 | 66/66 |
| New squeeze while untracked | 66/66 | 66/66 |
| Uninterrupted hold | 66/66 | 66/66 |
| Hold across a lost position | 66/66 | 66/66 |

In both missing-pose cases, 54 of 66 scenarios allowed use. The other 12 were the two stationary PA stages. The bench holds the repair stage constant. Permission to use a control is not measured work credited by a complete night. A valid new squeeze or uninterrupted hold between updates must continue to work.

## The Statue in the Lobby

MEASURED: the separate three-file trial used light from the two front panes on the Statue's bronze. It did change pixels. On approach 87 pixels changed in the left eye and 85 in the right, but no additional 4 × 4 area qualified. Lighting only this small part of the figure did not solve the problem. The original [two-eye test](../../tools/lib/xr-booth-meter.mjs) counts cells whose mean luminance changes by more than 12 when removing the Statue. Each eye needs 12 cells and a mean difference of at least 16. Both eyes must pass.

| Comparison | Before, left / right | Trial, left / right | Empty background matches |
| --- | ---: | ---: | --- |
| Approach | 8 / 7 | 8 / 7 | yes |
| Lobby under beam | 401 / 372 | 401 / 372 | yes |
| Same pose without beam | 7 / 6 | 7 / 6 | yes |
| Turn at office | 857 / 1,225 | 857 / 1,225 | yes |
| Statue stopped | 2,078 / 2,341 | 2,078 / 2,341 | yes |
| Light on target | 1,711 / 1,604 | 1,711 / 1,604 | yes |
| After the turn | 1,691 / 1,641 | 1,691 / 1,641 | yes |
| Fixed wrist at office | 0 / 0 | 0 / 0 | yes |
| First catch pose | 700 / 653 | 700 / 653 | no |
| Lunge | 272 / 491 | 272 / 491 | no |
| Flicker at impact | 0 / 25 | 0 / 25 | yes |

The approach, beam-omitted control, fixed-wrist doorway and flicker at impact still fail. At the doorway with the wrist turned toward the Statue the result is 857 / 1,225, compared with 0 / 0 with the wrist fixed. During the flicker 0.30 s into the lunge there are still zero qualifying cells in the left eye. No improvement on any of the eleven counts. Two comparisons at the catch also have a one-pixel difference per eye when the Statue is absent. They are not clean controls and cannot support an improvement claim.

The [two complete trial nights](../../tools/lib/tree-xr-pane-check.mjs) reproduced the original routes and results: the guard reached dawn on the turn and was caught with the wrist fixed. The title can show plain hands or the loaded gloves on the first unsampled update. The verifier accepts just those two observed initial states and checks the remaining inputs against the original visit. It rejected eleven deliberately altered records. Neither trial changed the accepted game.

### Desktop controls

MEASURED in the original game, not the rejected material. [The scripted views](../../tools/lib/lobby-pane-live.mjs) place the guard and comparison figures for inspection. They are not controller playthroughs. From H21, the Statue gave 33 qualifying cells at three metres and 10 at six metres. The six-metre result still falls short. Five positions at the boundary of the bay and three by the board are retained. Turning on S13 with E changed mean scene luminance from 13.5 to 167.0 in this view.

J10 uses single pixels rather than the figure's 4 × 4 grid. Values are counts of pixels changing by more than 12 luminance units with one button removed. The camera moves between the one-metre and work positions. The first and second halves are separate samples; these counts alone do not establish that a player can identify either control.

| Blink sample | Flashlight | Silence at 1 m | Silence at work position | Reset at 1 m | Reset at work position |
| --- | --- | ---: | ---: | ---: | ---: |
| First | Off | 64 | 121 | 64 | 121 |
| First | On | 56 | 15 | 56 | 25 |
| Second | Off | 64 | 122 | 64 | 121 |
| Second | On | 64 | 122 | 64 | 121 |

The failed stereo result ended the trial. There is no matched desktop or flat Quest approval of the new material. Do not transfer these baseline counts to it or raise the whole museum's light level. Level 3 is still provisional.

## Reproduction record

MEASURED: [commands and recorded inputs](../../FLOWS.md#repair-grips-and-the-front-panes). Previous game 508d5ce01f6937d57ec4cc018c102684fd459fd2. Prior records 8c4bb555f1cdf622a5d186bf8fe718124b566bfa. Accepted 0d3350d7a002d8086687b072c8b1958b36276cd8, tree 5f647a04031484d97c57bba0dbcc97c9bdaa53fc. Only src/xr/fix.js changed. Rejected local tree 123669635eb2041f5142fa90d09e8f6aa3289888, not an ancestor of the accepted game.

- Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). IWER 2.9.2, seed 666, right flashlight, sound off for the valve check. Each browser visit covered 267 inputs, 8,042 movement steps, 537 rule callbacks, 10 stereo samples, 121 requests and 120 different files. No blocked or failed requests or page errors. The last three control pictures with equal RGB across versions are the ready hand, end of the turn and tablet. The seven other pairs changed.
- Corrected package: 130 files, manifest 22b89afc5d7a3fdc34e1677a8fc6c82d6e6b2a08561812d496480588fca4c6db, JavaScript da9d1c4c86c672ea1879f03a6a870dcee272774cd9aad4e4a24098794a384cdd. Route c9a7d5b8633e75d429396824337a790e235c3113cdf3159e1cbdb61619dc0c8a. Old and new browser proofs 920a16372add105eab74184d8773a2d852175371c93ec62e520ac53e71c5c79a and 668943147d41f48e8e8ea96ddeb0aaa3401dd7c9fdc06fd23ac5e7930f2204e5. Each verifier rejected 13 altered records. Paired check 39977bdad323a9899a57a77178f71e4c451c03ccc1f9cd9bb7df8174290c7542 rejected 12 more. Rebuilt and checked again from the merged game against the isolated outputs.
- Direct tests and split timing: old 8ef859319d6d5d765bb3cd425ac88ccd1eb71dcf7e0d1c780fdae70dc4c2d48b, new f99015af56ea79cc10d33208d9b2b19593e5c9c09cb07a1c5aeedcf42c616257. Stereo lighting check bcbc39222fb4257888f8728e52c2f5a573c23fc4f60de91b72dc37cfe9fedef9. Original desktop control sets 356448401de0379d0992cf1ea3fa6512c41d96a8006081bc400c35107774cd9c, 70163e86015b47b725aa08d18e56deea1de766ea2b6947d65e59bfa8f0e32546, af0e7b9e763276529b674b10d41cc3436083a63d6d92c98fb25d3a672801c84c. Picture record 2f1ad6ee202efb23281c7ed6776508ddb40deb4135674c1655c84ac58c203947.
- Prompt board 18/18. Desktop smoke passed. Five Film frames matched reversed order, a new page and six earlier sets, without a new cut. Input record 339cc4db280cdd22e8a0070e2b5855189832b6dd56386dae138926be2171fca6, accepted checks 5d9e0b711b778340239cc933d4099bc92ee25097a25a03a8209f4589155bb7f4, local evidence 8314b7a0a249ea713a8bff04a347a6547d204577e55edf1b254b40a9a8238dcb. The original comparison renderer is unchanged.
- UNKNOWN: physical Quest behavior, frequency of tracking interruptions, human recognition, speed, comfort, the signed-out playtest and finish date. No new score, new publication, final art, audio generation or freeze.

## Next playable step

R571: carry a missing repair grip across an intervening display sample without replaying the invalid closure or resuming a stale hold. Require a new tracked squeeze. Keep the valid short press, uninterrupted hold, lamp, trigger, thumbsticks, controller without grip space, all nine buttons, hiding, pickups and throws. Start with the two measured failures above, then test both hands and the interrupted valve route. A no-step display loss must not change unrelated inputs or grant work. Keep the door-glass material out of the game. The next visibility change needs a readable silhouette in both eyes, not just brighter bronze.
