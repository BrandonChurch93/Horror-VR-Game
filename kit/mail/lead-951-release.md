# When the jar breaks, does the Listener turn?

Dec 19, 2026, job 333. Rough Phase 5, R456. **MEASURED: reject the carried-position trial.** It fixes the jump at the click, but a jar that cleared the Security office doorway now clips plaster. A different throw at the edge of that room breaks the jar without making a distraction. Keep the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/fc1b7bc4b97bf1951b2aa3f2de0c535c70f715cd) unchanged.

## What changes at release

The [original body](../../src/game/body.js#L231-L251) carries a desktop object low on the left, then launches it from in front of the eye. Night 179 uses the position the guard would still be carrying it at on the release step. It changes neither the camera nor the impulse. The isolated trial is 0d5fd17 on 692fbc2, not either of the [two collision trials](lead-950-landing.md).

| MEASURED on the same inputs | Original | Trial |
| --- | ---: | ---: |
| Gap between held base and launch, 72 mouse pairs | 40.4–41.7 cm | 0 |
| Upward component of that gap | 30 cm | 0 |
| Flight length, 18 standing mouse throws | 32 steps | 29 steps |
| Mouse throws blocked on the first step, out of 18 | 0 | 1 |
| Previously clear fixed aims now intersecting a room surface | 0 | 1 |
| Breaks in 72 complete flights, all inputs | 40 | 40 |
| Intact drops picked up again, out of eight | 8 | 8 |
| Landing cue requests on 72 complete flights / their holds | 72 / 0 | 72 / 0 |

These are two different sets of 72. The **mouse** test pairs 18 standing throws with 54 one-step checks: walk, run, turn, look, crouch and a combined input on each of nine props. Compare with a hold after that step's movement, not the previous frame. Read the origin before the first displacement and check the first step including gravity. A blocked horizontal step cannot be undone as if the object flew freely.

The **complete flights** are the same 18 standing mouse throws plus 54 tracked-hand releases, including 18 drops. All 54 tracked records matched the originals. This preserves the earlier hand test; it does not fix its [separate height fault](lead-944-throws.md). The 18 mouse landing points moved by 0.271–1.394 m. Both sets requested the cue 1–15 body steps after landing.

## Four clicks, each with a no-click control

MEASURED: two local production builds, four throws apiece and eight quiet holds. The camera, projection, clicks and held view match within each comparison. The figures here are distances between projected prop centres on successive steps in a 1280 × 720 browser view. They include real flight. They are not the launch gaps measured in centimetres above.

- [745 · Staff room](../../deliver/Horror%20VR%20Game%20-%20745%20-%20Staff%20room%20jar%20before%20and%20after%20the%20click%20in%20the%20original%20and%20trial%20-%201600x2090.jpg). The prompt says mugs; the stand-in is one jar. At step 2192 the centre moves 409.77 pixels in the original, 98.98 in the trial. Both start the landing sound once.
- [746 · Lobby](../../deliver/Horror%20VR%20Game%20-%20746%20-%20Lobby%20tray%20at%20the%20wall%20before%20the%20click%2C%20on%20release%20and%20at%20the%20floor%20-%201600x2090.jpg). The tray stands in for coins. At step 182 the centre moves 413.28 pixels versus 4.38. In the trial the first forward step is refused. The tray still moves vertically. It does not break.
- [747 · Security office doorway](../../deliver/Horror%20VR%20Game%20-%20747%20-%20Security%20office%20jar%20in%20flight%20at%20the%20wall%20and%20after%20the%20break%20-%201600x2090.jpg). Both jars break, and both start the landing sound once. The overlap in the picture alone is not evidence of a wall crossing. Compare the jar and the plaster in world coordinates.
- [748 · Security office boundary](../../deliver/Horror%20VR%20Game%20-%20748%20-%20Throwing%20the%20jar%20from%20the%20edge%20of%20the%20Security%20office%20-%201600x2090.jpg). Walk 4.50 m from the desk, taking the jar on the way. Release at step 227. Both bodies report a break. Only the original starts the landing sound. The browser run is early in the night, before the Listener wakes.

All eight holds have zero first-step drift and no landing start. The images are native-scale crops from the flat browser on Quest graphics, not from a headset. No exposure change. The browser check counts starts of the expected sound buffer, not subjective loudness. Audibility and performance on a physical Quest are UNKNOWN.

## Where the sound is lost

MEASURED on the boundary walk (row 915, zero-based): the original landed at step 269 with Z = 39.8682 m. The trial dropped straight down, landing at step 266 with Z = 40.0096 m, beyond the 40 m grid. Both sent one landing to the same rules update at step 271. The [lookup](../../src/sim/night.js#L385-L394) found no clear line to any of the 24 candidate nodes for the trial. The [throw rule](../../src/sim/night.js#L432-L433) skips that landing. This is not a dropped audio buffer. Do not make the sound play unconditionally or invent a position on the other side of a wall.

## When the Listener is awake

MEASURED: on the original game, the Listener left its patrol for the jar. **In the trial, throwing it had exactly the same effect on the Listener as keeping it.** This is a lost game action, not just a quieter break.

The [paired test](../../tools/lib/throw-release-ear.mjs) selected a quiet stretch of patrol without throwing, then started four nights on seed 19. The guard walked the same 4.50 m and held the jar still for an extra 49 seconds before the click. The only differences were which body code ran and whether the guard threw. No creature was placed, silenced or pushed onto a new route.

| Time into the night | Original throw | Trial throw and both holds |
| --- | --- | --- |
| 53.25 s | Patrolling | Same patrol |
| 53.50 s | Heard the jar 11.77 m away by the route graph. Turned towards it, not the guard. | Continued patrolling |
| 55.75 s | Searching at node 8014, 32 cm from the break | Still on patrol, 8.34 m from the original Listener position |
| 58.00 s | Still searching | Still on patrol |

The ordinary test alone would miss this. On **both** builds the Listener investigated all 36 fixed throws in 1.75–2.75 s and none of the paired holds. The fixed set uses all 27 obstructed aims and nine open mouse throws, not the office boundary walk. Of the 31 pairs with the same seed, time and starting patrol state, eight changed search destination. Do not attribute differences in the other five pairs solely to the launch.

## Why the wider check matters

MEASURED: the same 1,368 synthetic releases ran twice per build. The owner's tool passed eight checks on the trial, but counts a missing cue or lost pickup without refusing the build. Compare the outcome of each input instead of only comparing totals. The changed cases overlap.

| Outcome | Original | Trial | Newly lost | Restored |
| --- | ---: | ---: | ---: | ---: |
| No landing cue, of 1,368 | 3 | 22 | 21 | 2 |
| No pickup after an intact landing, of 608 | 12 | 19 | 9 | 2 |
| Landing beyond the map, of 1,368 | 0 | 8 | 8 | 0 |

This is a stress test of 936 mouse and 432 hand releases, not the frequency a player will encounter. All nine newly lost pickups are also in the 21 lost cues. All 432 hand records match. The following [walks](../../tools/lib/throw-release-walk.mjs) distinguish actual routes from synthetic starts:

- MEASURED: 18 of those 21 releases were reproduced by walking from the office and picking up the prop. In every case the original game reported a distraction and the trial did not. Neither game did on the paired holds.
- Rows 520, 521 and 527 begin on square 2470, in a two-square pocket outside the connected floor. They stay in the synthetic test. They do not count as walks.
- Five **additional** throws from the connected squares 2494–2498 in the Loading dock reproduced the same loss. The guard walked 59.7–60.1 m, carried the jar with a clear line to it and threw east. All five original landings generated one cue each. None of the five trial landings did. These five are not part of the 1,368.

## What catches the wall

MEASURED: on the doorway throw, an [independent intersection test](../../tools/lib/throw-release-crossing.mjs) found ten jar edges passing through the interior of office plaster triangle 87 at body step 357. Eight vertex paths crossed at that step and another 44 at step 358. One edge ran from 29.75 mm in front of the plane to 3.49 mm behind it. The original had no such crossing. Those are mesh indices, not 52 separate impacts. The fixed route releases at step 334. The shorter browser route releases at 122. Both put the jar in the same place 23 steps later **within the trial**, not at the same absolute step.

To separate the three changes to the launch, the check calculated all eight combinations of forward reach, height and lateral position. Only the all-original and all-trial starts were actually played. Each matched the predicted result, down to the indices of the crossing edges and vertices in the office.

| Prediction on the tested aim | Centred | Shifted 25 cm left |
| --- | --- | --- |
| Office, moving vertices through face 87 | 0 at either height and reach | 52 at either height and reach |
| Dock, five connected starts and isolated 520 | A rule location exists at either height and reach | None at either height and reach |

STATED by Night 180: a second, unsent version retracts an obstructed carry, restoring 20 of the 21 missing cues, but leaves 520. Its explanation that lowering alone caused both failures is inconsistent with these predictions. That version was not flown here. Its result on the connected dock walks and doorway is UNKNOWN. The diagnostic is not a recommendation to move the prop to the middle of the screen: the carried and released positions must still agree.

Keep the [repeatable commands](../../FLOWS.md#lead-951--phase-5-r456--mouse-pickup-to-release), the original failures and both negative controls. Keep R456, the R413 hand-height fault and R464 physical support separate. A changed launch cannot make the earlier three Lobby failures go away by changing the test. No game, sound or private preview change.
