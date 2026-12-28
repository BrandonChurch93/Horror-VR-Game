# A grip lost between two movement steps

Lead 1049 · Dec 21, 2026, 9:20:27 PM MT · Job 431 · Records 372

MEASURED in emulation: losing the controller position briefly no longer starts a repair or keeps a grip working. Halfway through the Storage valve, the player keeps three seconds of work and must squeeze again to turn it farther. The [Statue shirt trial](#the-statue-in-the-dark) failed and is not in the game.

## What the player sees

- [1061 · A squeeze during lost tracking](../../deliver/Horror%20VR%20Game%20-%201061%20-%20Storage%20valve%20before%20and%20after%20a%20missed%20grip%20between%20steps%20in%20emulated%20VR%20-%201280x2100.jpg). At the first sample, the movement clock has not advanced. When the controller returns closed, the original game shows 5.8 s left. The corrected game still shows 6.0 s. The difference in credited work is exactly one quarter of a second.
- [1062 · Halfway through the repair](../../deliver/Horror%20VR%20Game%20-%201062%20-%20Halfway%20through%20the%20valve%20repair%20and%20back%20on%20the%20tablet%20after%20a%20fresh%20grip%20in%20emulated%20VR%20-%201280x2100.jpg). Same return position. The old game has counted two extra intervals by now and shows 2.5 s left. The new game has 3.0 s left. The last view is after the player opens the grip, takes the wheel and finishes the turn.
- [1063 · Rejected clothing test](../../deliver/Horror%20VR%20Game%20-%201063%20-%20Trial%20shirt%20on%20the%20Statue%20stand-in%20in%20the%20dark%2C%20in%20the%20beam%20and%20at%20the%20lunge%20in%20emulated%20VR%20-%201280x2100.jpg). Top: the Statue by the Lobby doors. Middle: two inputs later, with the flashlight. Bottom: a separate run with the wrist fixed. The first view still gives little warning of the catch.

MEASURED: nine pairs of 640 × 640 eyes from the emulated Quest 3, left then right, without brightening. Captions sit outside the recorded views. Each JPG was inspected at full size before sending. The decoded pixels of all three sent files match the originals. [Preview 06](lead-991-night.md#preview-06) is the latest existing desktop edit, not footage of these tests. It is silent and contains flashing lights at 13–14.5 s.

## Which grips count

The [previous change](lead-1048-valve.md#when-a-repair-update-sees-the-loss) works if a movement step sees the missing position. A display sample can fall between those steps. The hand can be back before the next step, in a different place and with the grip still closed. The old game could treat the return as a new squeeze or credit movement nobody tracked.

The [controller reader](../../src/xr/input.js#L212) now remembers the interruption until the next step and records whether the last closure was trustworthy. The [repair code](../../src/xr/fix.js#L903) lets go of the old contact before considering a fresh, tracked squeeze. The hand that performs repairs maps to either physical controller. The other hand, buttons, devices that never supply a grip position, movement, repair durations and night rules keep their existing behavior in the tests.

MEASURED: the [same route](../../tools/lib/tree-xr-split.mjs) in both browser builds begins at the title, goes to the hollow tree and returns to Storage. The left grip loses its position at inputs 225 and 241. Each shares its movement step with the preceding sample. No player placement, job completion or ending was injected. The two work columns show seconds earned, not the remaining time in the prompt. The final column is the corrected hold as of the last processed step.

| Input | Step | Event | Night time (s) | Original work (s) | New work (s) | Held |
| ---: | ---: | --- | ---: | ---: | ---: | --- |
| 224 | 7556 | Hand ready | 125.75 | 0.00 | 0.00 | no |
| 225 | 7556 | Squeeze during loss | 125.75 | 0.00 | 0.00 | no |
| 226 | 7571 | Back, still closed | 126.00 | 0.25 | 0.00 | no |
| 228 | 7573 | Tracked squeeze | 126.00 | 0.25 | 0.00 | yes |
| 240 | 7753 | Halfway | 129.00 | 3.25 | 3.00 | yes |
| 241 | 7753 | Loss while held | 129.00 | 3.25 | 3.00 | yes |
| 242 | 7768 | Back, still closed | 129.25 | 3.50 | 3.00 | no |
| 243 | 7769 | Open | 129.25 | 3.50 | 3.00 | no |
| 244 | 7770 | Tracked squeeze | 129.25 | 3.50 | 3.00 | yes |
| 256 | 7950 | End of turn | 132.25 | 6.00 | 6.00 | no |
| 266 | 8012 | Check tablet | 133.50 | 6.00 | 6.00 | no |

At input 241 the old hand is still shown as holding because no step has run. At 242 the game processes the gap, releases the wheel and does not count the displacement. The new grip at 244 works on that step. The first credited interval moved from 126.00 to 126.25 s. The additional interval at 129.25 s also disappeared. Completion moved from 131.75 to 132.25 s. Both versions finish with 24 credited intervals, a closed wheel and no water. At 133.50 s the tablet reads “Nothing broken right now.”

### Losing tracking and squeezing again

MEASURED: the [timing test](../../tools/lib/tree-xr-grip-timing.mjs) uses 11 gripping stages, both working hands and synthetic 72, 90 and 120 Hz display samples around a 60 Hz movement clock. The table counts hands holding a part at the relevant step. A hold is not a completed repair. For example, the PA door and plug still need physical travel. The original 66 invalid holds in each failure group allowed use in 54 cases, not all 66. Both numbers are zero after the change.

| Sequence | Before | After |
| --- | ---: | ---: |
| Tracked new squeeze | 66/66 | 66/66 |
| New squeeze while untracked | 66/66 | 0/66 |
| Uninterrupted hold | 66/66 | 66/66 |
| Hold across lost tracking | 66/66 | 0/66 |

An earlier candidate failed the left-hand breaker test at synthetic 72 Hz: it also dropped a legitimate squeeze that followed the interruption before the next step. That candidate never entered build. The replacement releases the stale hand first and can take the fresh grip immediately.

MEASURED: the [broader test](../../tools/lib/tree-xr-split-cases.mjs) runs 2,200 cases per version. It includes losing the pose after a valid squeeze but before a step, losing it again after a recovery, a loss at a full step, and rapid open and close sequences. Counts below include both hands. The final column counts successful new grips in the two recovery sequences for each loss type.

| What went missing | Invalid holds before | Invalid holds after | Valid retakes after |
| --- | ---: | ---: | ---: |
| Grip alone lost | 264 | 0 | 132 |
| Pointing ray lost | 264 | 0 | 132 |
| Both poses lost | 264 | 0 | 132 |
| Controller disconnected | 66 | 0 | 132 |

Across that matrix, 858 inappropriate holds disappeared, all 528 legal retakes worked and the 528 ordinary controls kept their hold and use results. All 264 separate handoff, start and session cases matched. The 20 earlier direct-loss valve histories and all 252 readings on nine buttons also matched.

The [two-hand comparison](../../tools/lib/tree-xr-split-pair.mjs) has ten valve patterns per hand. Eight histories match exactly, two rapid retakes keep the timing but replace the contact, and ten interrupted histories change. The two hands agree on the recorded work and the 132.25 s finish for the displaced return. This is a right-hand replay and a left-hand replay checked against a left-hand browser run, not two physical headset recordings. All 2,274 controller histories and four Loading dock controls (throw, hold, drop and delayed release) matched the original.

## The Statue in the dark

MEASURED in a separate checkout: the trial added a muted shirt front and cuffs to the stand-in under existing Play lighting. It changed neither the room nor the suit outline. One complete route turned the wrist and reached dawn with all three repairs done. The fixed wrist ended in a Statue catch at 627 s, also with all three repairs done. Neither ending changed.

The original comparison stopped at the fixed-wrist night report. Thirteen pixels in the left eye and fourteen in the right differed, with a largest channel difference of four. The other four control views matched exactly. The reason for the report differences is UNKNOWN. The rejection stands. A [separate diagnostic](../../tools/lib/tree-xr-shirt.mjs) checks the exact failed pair before examining the gameplay pictures. It cannot qualify this trial for use.

The [unchanged visibility test](../../tools/lib/xr-booth-meter.mjs) compares each view with the same view without the Statue. A 4 × 4 cell counts when its average luminance changes by more than 12. Each eye must have at least 12 such cells and a mean difference of at least 16 in the changed cells. “Background matches” means the views without the Statue agree between versions. “Both eyes” concerns this visibility test only, not acceptance of the build.

| View | Original, left / right | Trial, left / right | Background matches | Both eyes |
| --- | ---: | ---: | --- | --- |
| Approach | 8 / 7 | 8 / 7 | yes | no |
| Lobby under beam | 401 / 372 | 400 / 372 | yes | yes |
| Same pose without beam | 7 / 6 | 7 / 6 | yes | no |
| Turn at office | 857 / 1,225 | 861 / 1,228 | yes | yes |
| Statue stopped | 2,078 / 2,341 | 2,085 / 2,338 | yes | yes |
| Light on target | 1,711 / 1,604 | 1,712 / 1,603 | yes | yes |
| After the turn | 1,691 / 1,641 | 1,691 / 1,643 | yes | yes |
| Fixed wrist at office | 0 / 0 | 0 / 0 | yes | no |
| First catch pose | 700 / 653 | 782 / 736 | yes | yes |
| Lunge | 272 / 491 | 288 / 499 | yes | yes |
| Flicker at impact | 0 / 25 | 0 / 25 | yes | no |

The shirt adds detail at the first catch pose and during the lunge, when the player is already caught. It adds no qualifying cells to the unlit approach, the beam-omitted redraw, the fixed-wrist doorway or the flicker. Only the head qualifies on approach. A stronger contrast during the lunge is not evidence of earlier warning. Keep the original stand-in and level 3. No paler variant, new room bake or change to the visibility threshold. The missing silhouette remains open.

## Reproduction record

MEASURED: [commands, inputs and expected results](../../FLOWS.md#a-grip-lost-between-two-movement-steps). Original game 0d3350d7a002d8086687b072c8b1958b36276cd8, prior records 577fff6c04f95663571fa31ce4daa97de1956692. Accepted game da59d968669581718a0afdad4e5338fae0230054, tree c2ef7c439b681eff3acb262ec8ed6d01796fc295. Runtime changes only in src/xr/input.js and src/xr/fix.js. The trial rooted at the same prior records, tree ccdd058a40170e6cb41a2c68863800d3c25bb881, is separate and not an ancestor.

- Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), IWER 2.9.2, seed 666, right flashlight, sound off. Each valve visit: 267 controller inputs, 8,012 movement steps, 535 rule callbacks, eleven stereo samples, 121 requests for 120 distinct files, no blocked or failed requests and no page errors. Four samples match exactly: ready hand, first loss, closed wheel and last tablet. The seven intervening samples change.
- Corrected package: 130 files. Manifest c0b36af9aab788664ca88a4c63c43801cef09d53eb53ac6746d5f9309e9d1890, JavaScript 2bbd92a13906e337683c2eeaca80b007e814d33d3e7cce7fd703d9d8759d04b3, controller route 0e202b16260c0ceffeced884206af39d6984e5d1cf24dc883e966449a932ffb0. Browser records 6bb8367a412bfae7e620603b0b87710d00cbf792b00ef6109826664668cfc46c and a556c7e764ed558e19586e483af5e4536d0e84d18fe51fb2dd64c07b0a553cb1. Each checker rejected fifteen altered records. Paired comparison 9feab0161e7b71ad9f43bb9a1d996c5254d17f59cc02e28f17681695fbefe4fe rejected sixteen more. Timing f99015af56ea79cc10d33208d9b2b19593e5c9c09cb07a1c5aeedcf42c616257 and 00c33331d97c3c678d8db8cab28a5be899637e75668bc9cf60dfa62312f3da1d. All eight verification reports reproduced against the merged game.
- Shirt trial: 1,120 inputs, 2,880 rule callbacks and eleven stereo samples in the winning run, 1,021 inputs, 2,509 callbacks and six stereo samples in the losing run. Eleven deliberately altered records rejected. Staging b32550d08b224cde05c4f57f7a63da16359fd29368c114be1b38f31bf94efdbd, diagnostic 922920551571a783e5c58f4b3f69adab388c75ad6de4e1c44f07c8499bec4558. All eleven actor-omitted comparisons matched. The separate failed report is retained.
- Prompt board 18/18. Local game client reached the office at 12:05 AM game time. Desktop smoke passed. Five Film frames matched reverse order, a fresh page and seven previous sets, with the original comparison renderer. No new cut. Staging 89258b3d6f7bbcc73cd798e5ac65a51e7127472a2635230dd2a43bb251a047c9, accepted checks 11e52b89cd8fbbc4b74a832d247f626fd27fba92900a025e1ab20e0ecdf77717, picture record e129c7192e51e7d1d4dee6ade5acac596b00b4027615b178b2d6133aee7fddfe, local evidence 0605d2742dffd89981b1b9bd1be617b860199e27177c4c4a0efa978143f2a99b.
- UNKNOWN: actual headset behavior and performance, comfort, interruption frequency, what a person can recognize in time, signed-out Quest access and delivery date. No quality score, final art, freeze, new deployment or audio generation.

## Next playable step

R573, continuing [R413](lead-878-jar-position.md): keep the carried jar from jumping when the hand disappears. [The earlier run](lead-891-ordered-grip.md) measured a 59.7 cm jump, not a new measurement of this game. This is not the [landing test](lead-1007-van-chase.md#what-the-vr-test-passed). Do not alter the throw or release rules to fix the picture.

First measure the held model, the body position and the real grip before and after a missing pose. Compare a stationary head, a glance, walking and turning with the sticks. Test near and far positions with each hand, missing grip only, complete controller loss, the floor, recovery and a deliberate release. Repeat with a new possession, a handoff, a session change and a new night. A head glance must not swing the object, and tracking loss must never invent a hand, new reach, swing or throw.

VR owner: test one isolated drawing-only change in [the hands](../../src/xr/hands.js). Remember only the last real grip for this possession in the headset's floor coordinates. Reapply the current rig transform, not the gaze. Keep the real input and body evidence separate. Measure the gap between the drawn foot and the simulated foot, including release at a new position. Reject a new jump on release, stale memory across resets or any change to the normal desktop, pickups, hiding or throw histories. Keep xranchor, handanchor, xredge, xrjoin and the Dock controls. If the two positions cannot agree without a body change, return the comparison before expanding scope. No implementation or pass is claimed here.
