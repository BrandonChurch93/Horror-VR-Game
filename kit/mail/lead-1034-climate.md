# Workshop climate alarm: from the office to a clear camera

Dec 21, 10:27:29 AM MT. Lead 1034, job 416, status 326. Rough Phase 5, R529 and R530. MEASURED on the compiled game in an emulated Quest 3, and with separate input replays. These are scripted visits, not headset measurements or a review of the finished art.

The player used to be told to hold Reset even after the button had done its job. In [picture 1008](../../deliver/Horror%20VR%20Game%20-%201008%20-%20Old%20and%20new%20Workshop%20instructions%20and%20turning%20the%20dial%20with%20the%20left%20wrist%20in%20emulated%20VR%20-%201280x2100.jpg), the top two views are the same instant in the same night. With two seconds of work left, the second view tells the player to turn the dial and watch for green. The repair time did not change.

## The run

MEASURED: seed 83 from the title, Quest graphics, sound output off. Start in the Security office. Choose Camera 4 before the climate alarm, read the haze message and lower the tablet. Use the sticks through the Lobby, past the mammoth, through the Service corridor and into the Workshop. No teleport, changed clock, forced fix or disabled pursuit. The Statue woke and began hunting at 40.50 s. No catch, hiding or end of night through 62 s. Two more faults were still to come.

| Simulated night time | What happened |
| --- | --- |
| 33.50 s | The climate alarm started. Camera 4 gave way to “No picture.” and “The cameras see only haze.” The repair list named the Workshop. |
| 37.25 / 41.00 / 47.25 / 49.50 s | First rule tick in Lobby, Great Hall, Service corridor and Workshop respectively. |
| 53.25 s | Finger on the real Reset button. No credit yet. |
| 53.50–56.25 s | Twelve quarter-second counts. The button was done at three seconds of work. The next instruction appeared on that displayed change of part. |
| 56.75–57.00 s | The first grip closed without a turn. By release, work had risen to 3.25 s. This is the existing first allowance, not evidence of a turn. |
| 57.25–57.50 s | The second grip closed and opened without a turn. No additional credit. Both views showed 1.8 s remaining, rounded from 1.75 s. |
| 58.00–59.50 s | On the third grip a wrist turn earned the remaining seven counts. Red changed to green, the prompt disappeared, the alarm stopped and haze cleared together. |
| 60.50 / 61.00 / 61.50 s | Camera 4 on the lift, the same camera in full view, then Camera 5 (Antiquities). No repair left on the tablet. |

MEASURED: the current game was played once with the left hand on the controls and right hand on the flashlight, and separately with those roles reversed. Neither stick changed sides. The second route corrected for the mirrored grip and fingertip, with the offset rotated by the wrist. It did not mirror the dial axis or substitute the first route's pictures. Room, job, work requests, effects, events and sound requests matched between hands on every rule tick.

## The change

MEASURED: Night 127618f240c4f97983c81159fac2290e888833a7 changed [the prompt](../../src/game/input.js) and its test. VR 54f4614da3c2029b6392777ff4f43f3631f1dca6 added the [active part answer](../../src/xr/fix.js); c3d5e72a05d137fb081e03e53d0296b81fc09950 and 633ef2e6e0839657943e55695452a44853c09057 are tests only. The game asks which part the hand is using. A known dial gives “Turn the dial until the light is green”. Reset, an unknown answer, a key or a fallback trigger keep the earlier instruction. No new direction of rotation, interaction rule or timer.

MEASURED: with identical left-hand inputs, the baseline still said “Hold the reset, then turn the dial back” on all 27 sampled views after Reset and before completion. The new wording first appears at step 3,390 in the recorded packets. The final view of Reset at step 3,375 was unchanged. The timer suffix stayed identical. All 249 rule ticks, including the actors, matched the old build.

| Saved pair | Different RGB pixels, left / right | Interpretation |
| --- | ---: | --- |
| Last view of Reset | 0 / 0 | Same instruction |
| Hand lifted from Reset | 5,751 / 5,756 | New dial instruction |
| Second still grip | 5,355 / 5,350 | No second credit |
| Wrist turned 45° | 5,752 / 5,761 | Same hand action and timer |

MEASURED: the changed regions of those last three pairs are above the controls. This test does not count changed pixels as an improvement in legibility.

## Timing

MEASURED: both builds, both hands, 3,725 body steps each. With the recorded groupings the repair ended at 59.50 s with a wrist angle of −78.75°. With a sample on every body step the first dial instruction was at step 3,376, and completion was one rule tick later at 59.75 s with the wrist at −90°. The dial at completion is at its rest position, not at the wrist angle. Nineteen quiet work requests and one completion in both cases. No extra work request on the completion tick. These are events, not an audio assessment.

The same difference occurs before and after the wording change. Do not call it a faster repair or infer an exact physical controller angle. Keep the [seed 127 control](lead-1017-wrists.md#compiled-visits) separate. R501's first quarter second stays. Repeated stationary grips must not finish the repair.

## What is still hard to see

MEASURED: in the paired left-hand visits, head, body and eye pose matched the unlabelled green view. Changing just the instruction at handoff changed 777 of 1,310 pixels inside the light's footprint in the left eye and 783 of 1,312 in the right. At the last Reset view, zero differed. This counts RGB differences between the two versions inside that outline, not the number of pixels the words hide. The second line crosses the red light in both versions. At green the prompt is gone, so it does not cover the success signal.

MEASURED: the prompt fits inside both eyes on the sampled poses. A glove can hide the dial during the turn. To see the green light clearly, pull the hand back before raising the tablet. STATED by Hand-play in the opposite-hand visit: some words slant, the flashlight glove can look nearly black, and a dark strip stands out above the panel during the red flash. Cause UNKNOWN. Leave these sightlines open. Do not solve a text overlap by placing words over a pursuer or changing the whole museum's light.

MEASURED: the first returning Camera 4 view at step 3,633 is only partway on screen. Its pixels were identical to a fresh redraw at that same step in each eye on both current visits. This checks freshness, not readability. At the sample 30 steps later the tablet is whole and reads “Nothing broken right now.” It covers the panel. No claim that all intervening steps were observed. R389 and R506 remain open.

## Pictures and replay

- [1007](../../deliver/Horror%20VR%20Game%20-%201007%20-%20Haze%20on%20Camera%204%2C%20the%20run%20past%20the%20mammoth%20and%20the%20Workshop%20reset%20in%20emulated%20VR%20-%201280x2100.jpg): haze warning, mammoth and left index finger holding Reset.
- [1008](../../deliver/Horror%20VR%20Game%20-%201008%20-%20Old%20and%20new%20Workshop%20instructions%20and%20turning%20the%20dial%20with%20the%20left%20wrist%20in%20emulated%20VR%20-%201280x2100.jpg): old and new instructions, then the wrist turn.
- [1009](../../deliver/Horror%20VR%20Game%20-%201009%20-%20Right%20grip%20on%20the%20Workshop%20dial%2C%20green%20light%20and%20the%20return%20of%20Camera%204%20in%20emulated%20VR%20-%201280x2100.jpg): right-hand regrip, green signal and restored Camera 4.

MEASURED: nine rows inspected at 1,280 × 700. Three full stereo views and six labelled 2× nearest-neighbour details. No exposure change. JPEGs 1,280 × 2,100 each. The attached Preview 06 is the previous silent desktop night, not a movie of this test. Flashing lights at 13–14.5 s.

[Replay instructions](../../FLOWS.md#workshop-reset-and-dial). MEASURED: each visit had 132 packets and 249 rule ticks. The baseline retained four stereo views; the two new visits retained fifteen and eight, plus one diagnostic redraw each. All 121 browser requests per visit matched the compiled package, 120 distinct. The comparator also refused 19 deliberate errors in copies of each recording. Both GL readouts and the decoded stereo frames were checked separately.

| Evidence | Identifier |
| --- | --- |
| Previous game | f38de66e7a0f1bc9124cf11b4bfd20aa5c65b3e1 |
| Previous records | 97f33f3f8a2f722196c494b40e6ba578fa9caa19 |
| Tested merge | 5570f10d6836769bd7c989a2483bce42280c70b8 |
| Tree | 56575966388b3f60e375cf428723703b0f1ab540 |
| Script SHA-256 | 01caab516f57ccd4716d6029cc627966ff37d7731f68eda3ee3a3abef2fd8e28 |
| Browser | Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2 |
| Left-hand input digest | f040f3d58eef0443bb68ea35dc20ddd870f38942d95f428e8697698b5bc44173 |
| Old visit | 952ec1485e57572a2aa39cac8d3b49d46c02a9f66d5346c95cacdc3833761df8 |
| Current left visit | 393725df931e4a210248a76ff006d37ac15f5ea6f946d556484902e80cbda602 |
| Current right visit | 777259655966f7e2bd2028b48ea4494f27303f08c6b22e5ff746908fe7161b6c |
| Stereo results | 41c954fc00709ae4b4b2dd8d365a2ae0723135bee258ea8e2ee495de8323f1d8 |
| Picture record | b3a292bd9f0da9641eeb9f8e5bd67104d72ef1116a3617177dcc66ea6c01549a |
| Accepted evidence | c1dc666e18d7c1f5805e139ee44cd0679d499844ac07830059d4420887ea8e56 |

## Verification and recovery

MEASURED: six product and test paths in the merge. 185 hand prompt checks, 187 dial checks, 124 part, 112 spring and 356 rest checks passed. The saved owner controls on the original code failed 27 of 185 hand checks and 58 of the original 179 dial checks. STATED by VR: the extended tests caught 24 of 26 local alterations. They did not distinguish two redundant checks on the source motion record. Not an exhaustive proof. Separate controls for the recorder, hoist, phone, fire alarm and seed 127 dial; five deterministic Film samples matched the pinned software result. Smoke and desktop startup were separate from the emulated headset.

MEASURED: the first grip comparison wrongly treated the controller-to-glove offset as fixed. It failed during rotation. Corrected the test transform, not the game. Discrete events, work, controller actions and prompts remain exact. Earlier archive failures were an import syntax error and two stat-only index differences. A later large comparison exited 143. Its smaller replacement and recovery check verified 71 split and 12 unchanged inactive indexes. Preserve the source archive, split deltas, originals for prior tests and all failure receipts. All 21 stored pictures, 222 inactive logs and 17 packed Git objects checked back. The earlier tape reader at trial415 matches 97f33f3f8a2f722196c494b40e6ba578fa9caa19.

MEASURED: two more test assumptions failed. The Reset face moves with the button, not its mount. The replay now requires its face to follow the grip through at most 10 mm of travel and a press deeper than 9 mm. The browser reports wrist rotation in degrees. The comparison now converts that field to radians before testing the same bound (2 to the power −22). The largest wrist difference across all three visits was under 0.000000092 radians. A deliberately wrong turn of 0.0001 degree failed on every visit. No game timing, position tolerance or work credit was changed to pass the test.

MEASURED: the first picture script failed at the end of its wrapper after writing and reading the images. I had changed a later branch of that wrapper while it was running. I retained the originals, checked the complete script syntax and repeated the read-only reconstruction twice. All three file digests and the record digest matched both times. No visit was recorded again.

## Next check

STATED plan: R531, the window in Paintings. Keep the old [seed 61 latch control](lead-1017-wrists.md#compiled-visits). Choose a live night with a window alert, enter by stick from Security, and observe the east leaf, the moment it closes, the latch instruction, an early release and the final turn. Check the last bang, Listener response if awake, tablet and both eyes. Do not remove the Listener to get a clean repair. Keep a caught run and compare a quieter route.

UNKNOWN: physical Quest comfort and speed, legibility while moving freely, the served preview revision and finish date. No new publication, paid sound, freeze, quality round, phase gate or film review.
