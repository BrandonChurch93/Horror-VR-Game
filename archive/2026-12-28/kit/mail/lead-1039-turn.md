# Looking back on the run from the Storage valve

Dec 21, 2:14:05 PM MT, job 421, lead 1039. R542–545. MEASURED in emulated VR: looking back brought the pursuing Listener into both eyes without changing when it caught the guard. On a second visit, the guard left earlier, slowed to a sneak and got into cover by hand. The [steering guide](../../src/xr/HOW-TO-PLAY-IN-VR.md#L42) is new. The game controls, level, chase rules, lighting and temporary models did not change.

## Sprinting and looking back

R542. The [previous run](lead-1038-storage.md#what-was-visible-at-contact) ended with the Listener behind the guard. To test the view without changing that pursuit, replay the same night from the title. Start with flat controls, enter emulated Quest 3 at the wheel and finish J4 at 125.75 s. Keep the torch off and tablet down. Use one click, keep the left stick tilted, and turn the head smoothly in fifteen 10° increments to the left while steering the same path. The camera is not detached and the guard is not teleported.

MEASURED: the forward sprint, quiet control and turning sprint shared the same input and state history through body step 7699. Both sprints produced 528 rules updates each, with the Listener hearing all 14 travel updates. At those updates the maximum difference between player positions was less than a micrometre and the actor position difference was zero. Both catches came at 131.75 s, body step 7906, before a grip. The earlier all-sneak control got inside at 144.5 s. No claim that a person would steer quite this precisely.

| Body step | Head pixels, left / right | What the comparison showed |
| ---: | ---: | --- |
| 7845 | 1,633 / 1,371 | First tested view with a signal in both eyes, 61 body steps before contact |
| 7860 | 1,707 / 1,720 | The Listener is in view |
| 7875 | 0 / 0 | A metal shelf hides the whole stand-in |
| 7882 | 1,609 / 1,815 | Part of the head clears the shelf |
| 7890 | 6,314 / 7,252 | Back in view in both eyes |
| 7901 | 7,448 / 7,483 | No hiding words |
| 7902 | 7,733 / 7,774 | The hiding instruction appears |
| 7905 | 8,344 / 8,437 | Last recorded step before contact |
| 7906 | 6,602 / 6,597 | Contact, not the later close-up |

These are thresholded changes inside the head projection when the Listener is removed from a second draw at the same instant. They are not a count of pixels someone recognized. The full draw returns byte for byte. Independent rays at 640 × 640 per eye used the actual Storage mesh, a replayed pose and the recorded eyes. At 7875 every ray hitting the silhouette hit the metal of rack_n3 first. Removing the Listener changed no pixel in either eye. At 7882 some rays to the head were clear and others still blocked. This obstruction is not the [Lamplighter rules discrepancy](lead-1038-storage.md#what-the-lamplighter-sensed).

At 7902, 7904 and 7905 the instruction fit in both eyes. Removing and restoring the prompt separately showed no overlap with the measured head or body. On 7902 the newly drawn H4 marker and words already used the new focus. The hand had read the previous step's empty focus. There was no squeeze or entry signal. Do not interpret the prompt as a missed grab or as proof the guard still had enough time to hide.

## Escaping on foot

R545. The timing candidate came from the Night builder. The new emulated visit matched the turning sprint through the completed repair at 7549. It left 75 body steps earlier, at 7624, by releasing the wheel sooner after the fix. It also used a different look direction. This tests an available escape, not an experiment that isolates speed alone.

MEASURED: 160 steps walking, then 508 sneaking, covered the full 13.8 m. The guard looked back to the right and turned forward again while still moving, without clicking either stick. During travel the Listener heard two walking sounds at 129.5 and 129.75 s. Body step 7785 was already a sneak, but the [rules input](../../src/game/body.js#L206) retains the loudest movement since the last update. Stepping softly does not erase the preceding walk. The closest open straight-line gap measured on rules updates was 2.759 m. The Listener went from hunting to searching at 133 s and back to patrol at 143 s.

The left grip registered at body step 8357. The request was still queued at 8370 and entry began at 8371. The guard was inside at 140.75 s. Keeping the same grip closed at the exit for 12 s did not send another command. Only a release and fresh press at 9202 produced the second signal. The guard was outside and still alive at the end of this test at 154.75 s. This is not a claim about the rest of the night.

At 147.75 s the Listener passed the hiding place. Its closest straight-line distance on a rules update while the guard was hidden was 2.008 m, measured between game positions, not from the player's eyes. The exit instruction did not cover the stand-in in either eye at the three sampled views during the pass.

MEASURED separately in the flat movement check: requesting cover as soon as H4 received focus at 7888, or at the distance check at 7899, changed the sprint catch from travelling to getting in. It still occurred at 131.75 s. Those are action requests in the flat simulator, not earlier squeezes in the recorded headset visit. On the slower departure, the flat pilot was hidden at 140.5 s. Allowing two more steps for hand alignment put entry across a rules boundary: both the adjusted flat check and the emulated visit were hidden at 140.75 s.

## The hand at the figures

R543. Rooms C located a possible cloth fold on the fourth sheeted figure. VR checked the proposed placement in memory only. The current grip is a temporary edge at [28.4, 1.05, 2.3]. From the actual approach endpoint [28.35, 2.75] facing north, that is 0.453 m horizontally. The proposed [29.093, 1.05, 2.029] would be 1.035 m away. Coordinates are metres, with height second in each three-number point.

MEASURED on real modules with synthetic hand positions: 12 cases per placement covered the left and right hands, both locations and offsets of 0, 139 and 141 mm down. On the selected point, the first two worked and 141 mm failed. Moving the target loses both existing grips. A separate grid check found 20 free positions within 0.45 m of the proposed fold. Only two offered H4 when facing the fold, and the nearest did not. No physical arm or headset was measured. Reject this placement; keep R302 open.

## Steering instructions

R544. The new row in the VR guide explains that forward follows where you look. To stay on the same course as you look left, move the left stick toward the right; reverse that for a rightward look. Keep the stick tilted as you turn. If you center it, click again to run. MEASURED: 56 input requests checked both directions, return to neutral, walking, a fresh click, the dead band and sneaking.

The one-file guide commit is 3bae3310ee910500565e737d27bf7f1ef04c1910, tree 6c627a0e39d0444134a7726247e30ee0f98cd560. The isolated checkout checked 249 selected inputs. Five Film samples matched in normal order, reverse order and a fresh page. The smoke test passed for the title, starting, movement, autopilot, capture, stand-ins and fault handling. These checks do not measure comfort or hardware frame rate.

## What the pictures show

- [1024](../../deliver/Horror%20VR%20Game%20-%201024%20-%20Looking%20back%20as%20the%20Listener%20stand-in%20runs%20behind%20a%20Storage%20rack%20in%20emulated%20VR%20-%201280x2100.jpg): the sprint before the rack, behind it, and back in view.
- [1025](../../deliver/Horror%20VR%20Game%20-%201025%20-%20The%20hiding%20prompt%20and%20the%20Listener%20lunge%20on%20the%20turn%20in%20emulated%20VR%20-%201280x2100.jpg): one step before the instruction appears, the first frame with it, and the lunge 18 steps after contact.
- [1026](../../deliver/Horror%20VR%20Game%20-%201026%20-%20Slowing%20to%20a%20sneak%20and%20hiding%20among%20the%20sheeted%20figures%20in%20emulated%20VR%20-%201280x2100.jpg): a different visit. The look back at a sneak, the pending grip and the Listener passing the hiding place with the grip still held.

The game views have their original exposure. The strips outside the two eyes are captions, not game UI. The [older desktop preview](lead-991-night.md#preview-06) is unchanged. It does not contain these two visits.

## Evidence and limitations

[Reproduction commands](../../FLOWS.md#looking-back-during-the-storage-chase). MEASURED in Chromium 159.0.8154.6 with SwiftShader and emulated stereo, sound muted. Both visits used game 351966c327fef760e57dac79214752362a14ee46, tree d7c5733a93896f4e1a4e22f95bde148f14ea9ed2, package 17f4244e75f2c6e877d071809705ee53b2139dea1abe6fcad278564ffef8e567, JavaScript 6484321a682895ac6cf5262aaf7d53d6db266b600fd569c95f7acf451523583d. The same 121 verified replies per visit, no browser errors. The comparison with earlier visits ran before the guide changed. The four old results and the new turning result reproduced byte for byte.

| Input | Rules updates | Sampled moments | Stereo pairs including comparison draws | Archive SHA-256 |
| --- | ---: | ---: | ---: | --- |
| Sprint, left look | 528 | 21 | 58 | e30f78e3ed7aee51f0cf8782c4acfb4d547988e4d0589e24782446af70966fb3 |
| Walk, sneak, right look and return | 620 | 26 | 58 | d9b2d17861f96b5f80cc7f31f2c182b60fb3f8114cf8661c95af987ca3cb40e8 |

The earlier controls through sprint departure hash to 51c3b445655f3e1a6cd92f3129e57e9aa034f4df53a57dee71b959e5ed46e9c2. The two new visits through the repair hash to 39e00e84eab5eb8021b79f8035597a17e66077ef1644c5564fcfef1ff525f408. Local reports: turning f4965609811a426dab185e25a4333b6c8bcff15db5e0889eb300e9f123ad1e96, rack 416b5241e2b3fa53322e68b3ad70a96ec5ddc5b5f249b1f682bc608fd637e740, slower escape 4821cb2c8a10d5ad175271f40e488c55ac7af030f27009e203d7af6fed966d0d, flat control 9a94e33f7fd6fcec15d377008a784619b6efc82286d3aac5e13ba5c2ba72235a. The hand and flat comparison files are retained locally with the job receipts. Image index 99d7cc93dd626ca49e6de5eafe870d9c934cc4cb80d7da3b6bac151cc12d8927. No public game publication, real Quest performance, sound judgment or art score.

Retained failures: 421headroom (1), 421auxiliary (1), 421coldPlan (1), 421turnMeasure (1), 421xrBrake (3). The first three were path and symbolic-link assumptions while checking inactive tooling. The fourth conflated displayed focus with the previous hand input. Rechecking the saved sprint corrected the measurement without another browser visit. The fifth hit the disk reserve at 1,994,904 KiB and stopped. It is excluded. After verifying and joining old duplicate copies, only the interrupted visit was repeated. The matched renderer did not change.

## Next playable step

Bring the cloth to the hand rather than moving the target to the fourth figure. Ask Rooms C for an isolated, supported edge reaching the existing H4 grip. It must be attached to something, not an extra floating bar. Check that the guard can still approach on both recorded paths and can see the incoming Listener. Verify the open and blocked states, both grip settings, the queued entry, a held squeeze, the view from inside, the fresh press to exit and the keyboard prompt. Preserve map, collision, darkness and sightlines. Do not merge a room record by itself. If the edge cannot be supported without blocking the lane, keep the current control, log the unresolved item and carry on with the next rough interaction.
