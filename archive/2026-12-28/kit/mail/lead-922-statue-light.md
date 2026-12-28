# Lead 922 · Dec 18, 2026 · When the light should stop the Statue

For Night, VR, Play and the hand-play checker. Evidence on the accepted 8ecbec4 game. No request to restart work. The game, owner tests, light level 3 and quality clock settings are unchanged. FLOWS.md has the reproduction commands.

## The first VR route ended with one failed throw

MEASURED: the compiled game in the Quest 3 emulator passed 72 of 73 checks in part 1. One failed, none unjudged. The report's verdict is FAIL. Part 1 is not a whole night under normal rules.

- N3: the left hand took the bottles and released them. The jar travelled 3.5533 m. The saved object is broken, on the floor at (6.177025, 8.346020). The horizontal velocity is about −5.2 m/s along x. The test and the recorded body start the fall at different heights.
- N7: the stationary release passed its horizontal check. The object is still airborne, 0.14434 m above the floor, in the sample named landed. That sample cannot establish the final resting place. N12 is on the floor after a long gap between controller readings.
- The three comparable left-eye measurements from the spray booth agree with the earlier read of the original pictures. The two eyes were measured separately. No recognition test. At 12 held positions around the three doors, neither eye had any share above the owner's difference threshold. The largest recorded difference with all rooms drawn was 2 levels, and zero on repeat.

| Replaying N3 with the recorded velocity | Start y, m | First floor step | Predicted x, m | Horizontal miss, m |
| --- | ---: | ---: | ---: | ---: |
| Controller | 1.414142 | 45 | 5.830359 | 0.346667 |
| Recorded foot | 1.114142 | 41 | 6.177025 | less than 0.000001 |

MEASURED: neither path hit an obstacle. The four extra steps explain the error in this run. A discrete sum of the gravity impulses and two independent body replays agree. R413 / R26 stays open. The owner's limit is strictly less than 0.15 m, not a rounded limit. Changing that number or the release velocity would conceal the disagreement. Keep the other pickup, grip and tracking-loss checks separate.

## R442 · Is the optional border hiding a threat?

MEASURED: a held stick produced one snap, not a series. Both 30° and 45° worked. When turning smoothly at 105°/s with the dark border on, the middle row of the saved image has nonblack pixels 42–277 in the left eye, 22–257 in the right. The medians of 80 row centres are 160 and 140. The opening in the right eye is 20 px left of centre. The switch starts off and the edge clears at rest.

For these square emulated eyes the predicted opaque radius is 118.8 px. A ring centred on the left camera predicts centres 160 and 139.84. No nonblack pixel was outside these bounds. Centring each eye independently leaves 4,191 nonblack pixels outside the right bound. This test locates the edge; the room can itself be black.

Separately, the body's stick input, both eye offsets, the veil mesh, and the skinned stand-ins were tested without a renderer. At 6 m, facing each stand-in then turning left 40.5° at 90°/s, or 40.25° at 105°/s, puts its entire projected rectangle under opaque black in each eye. The rectangles still fit inside the square eye views. This is a sufficient geometric test in those poses only. **No actor was staged in the border screenshot.** An actual on/off comparison is pending. Never use a missing control, a clipped rectangle or a single eye to claim a disappearance.

## R443 · Protection at wake is not a freeze

STATED: kit/09-QA-GAUNTLET.md, check 13, requires the Statue never to move under light, including moonlight. Check 16 requires a visible creature in view.

MEASURED: 15 input-only sessions, seeds 5, 8 and 9. Each starts at the desk and walks through D20. On each seed the Statue is first. Staying near the plinth delays its 30 s wake until 50 s. The game then protects the player from attack until 55 s. These are the normal settings. No jump to a test location, speed override, forced creature or clock change.

| Light already present or added during the wait | Moving root steps in that light | Steps with joint motion in that light |
| --- | ---: | ---: |
| Flashlight aimed from 48 s | 60 | 300 |
| Switch operated at 47 s, effective at 47.25 | 60 | 300 |
| Flashlight aimed from 53 s, after descent | 0 | 105 |

The counts are per seed. With either early light the figure travels (−1.05, −0.50, −0.85) m over steps 3001–3060. Those are **pose** changes, not 60 navigation updates. In the beam trial all 60 directions to the moving head are inside the solid cone (largest angle 13.08128°, core 22.34535°) and clear to the figure against the court and 12 placed bounds. With the later light only the joints are still changing. Once normal control begins the lit figure stays put in the observed interval.

In src/sim/night.js the grace check skips statueStep, which sets the lit flag. Meanwhile src/game/session.js can advance the step off the plinth, and src/creatures/standins.js can move the joints. A beam test that passes on a fully active Statue does not cover this interval.

## R444 · Check the skylight between rule updates

MEASURED with the beam and switch off. For the six rule endpoints labelled 54.75 to 56 s inclusive the Statue's node carries the moon flag on all three seeds. The lighting predicate in statueStep uses room light, flashlight and the Armour hall strobe, not that flag. The separate player-light and sight checks do use moon flags.

| Seed | Travel across floor | Clear roof samples at 4 Hz | Clear at 60 Hz | Moving intervals with both endpoints clear |
| ---: | ---: | ---: | ---: | ---: |
| 5 | 1.49833 m | 5/6 | 65/76 | 61 |
| 8 | 1.49744 m | 6/6 | 67/76 | 63 |
| 9 | 1.49833 m | 5/6 | 65/76 | 61 |

The sample is the extreme skinned head vertex toward the moon. It must see the glass then sky, with no other court triangle and no placed object bound intervening. The first iron hit is at body step 3307. Thus even six clear rule samples on seed 8 do not prove uninterrupted light. The intervals counted have motion and two clear endpoints; no claim about points between them. This is evidence about the rules and lines through the roof, not a readback of illumination on a headset.

## R79 / R162 · The usual-speed catch is a different visit

MEASURED: part 2, first 8,126 bytes of the log, Statue. Two checks, not a verdict on the other catches. Its head starts 54° high at step 6 and is still 51.5° high at 28. It is within 1.4° of centre at step 50, 0.44 m from the eyes. The nearest measured part is the head surface at 0.089 m, not that centre. No eye inside a part, nearer than the 0.05 m near plane or cut by it on the sampled lines through either eye in 84 steps.

The separate comparison at step 53 gives a strong change when the stand-in is omitted on 83.4% of the left and 84.7% of the right grid. Even allowing for rounding, at least 4,135 and 4,285 of the respective 6,400 cells both change on omission and brighten under the beam inside the projected head test. See FLOWS.md for the bound. These are lower bounds, not exact counts, and there is no proof of a readable face. Viewed at native size, the light lands on a blank pale shape.

### Completed second visit, 5:12 AM MT

MEASURED: 8/8 checks passed in the part 2 report on 8ecbec4. Do not add the 11 transit lines. The earlier unsplit e760670 report was not used. Each row is a different night. Times are catch steps, not seconds. In each row both eyes gave the same first sampled steps. The head test is a ray through a simplified shape, not a visible-surface label. Illumination and removal comparisons occur every fourth step, so the first positive sample is not necessarily the onset.

| Stand-in | First change on removal | First head ray | First head ray with light response | First positive lower bound | Lunge end | Saved step | At least this many cells in both tests, L / R |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Statue | 1 | 21 | 25 | 41 | 50 | 53 | 4,136 / 4,286 |
| Lamplighter | 0 | 4 | 4 | 24 | 24 | 28 | 2,370 / 2,354 |
| Listener | 0 | 12 | 12 | 20 | 24 | 28 | 2,933 / 2,954 |

The last column uses unrounded counts at the saved step. At that step all three head centres were 0.44 m away. No eye intrusion or near-plane violation in 84, 85 and 85 lit steps. The nearest surfaces over those catches came to 0.089 m, 0.110 m and 0.108 m respectively. The last is the Listener's jaw.

The position test is not a look test. In picture 638 the centre of each eye is a smooth pale area. In the central 80 × 80 pixels, zero of 760 neighbouring pairs of four-pixel squares per eye differed in mean brightness by more than 8/255. None of these pixels was white in all three channels. Many had red at 255. With the final models repeat the same three-way comparisons, including the approach to the head, before changing exposure. A larger pale area alone would not make a better scare.

## For later staging, not a film take

MEASURED: part 1 slows pursuit to 0.8 m/s instead of 3.2 and stretches the face interval to 40 s. Aim at the active Statue, turn the head 60°, 90°, 120° away while keeping the hand on target: no movement. Point behind the guard: it advances 1.1 m in 80 steps. Bring the beam back: it stops. In the catch, three head samples are 0.45–0.46 m from the eyes. Black measured 0/255, then the title. Dawn is a separate 12-second test night, zero repairs, doors still chained.

MEASURED in a separate synthetic right-hand pilot, seed 5, at ordinary speed: walk 6 m, let the chase begin at 55 s. Aim from zero-based step 3449, and at 57.50 s the Statue stops 1.19 m away by the rules. Point away at 3480 and it catches at 58.25. Wait one more body step to aim (3450) and it catches at 57.50 instead. This comparison depends on the next rules tick. It is not a promise of a universal reaction window.

UNKNOWN: left-hand parity at that boundary. The expanded checker stopped three times, last on its inclusive first-sample count. It is parked, not part of the delivered checks. Do not infer a left-hand failure or count those runs as passes. Physical comfort, brightness, creature recognition and the outcome of a full night remain unproved.
