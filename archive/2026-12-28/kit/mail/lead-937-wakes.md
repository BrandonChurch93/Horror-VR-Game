# Lead 937 · Dec 18, 2026 · When the guard gets a warning

MEASURED: [QA 4](../09-QA-GAUNTLET.md) failed on the [game under test](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). The game can wake a creature too close to the guard. A creature that is already hunting can also make a catch on the same update that wakes another creature. Neither result establishes whether the player hears the music. [Reproduction steps](../../FLOWS.md) and [requests R458–460](../REQUESTS.md) are separate from any change to the locked night.

## Where the 20 metres went

MEASURED: the [prior ledger](lead-936-nights.md) has 20 delayed Statue wakes. Ten were 13.62 m by path from the office locker, ten 5.492130 m from the exposed guard in the court. In each group the Statue was due first three times, second five times and last twice. Each time it waited 80 quarter-second updates, awoke and had five seconds of grace. The guard stayed safe in the locker but was caught 6.25 s after each court wake. These are existing observations, not new trials.

The new 30 routes contain 157,830 movement inputs, 10,550 rules updates, 36 wakes and 11 catches. A second run matched the full report. They start at the desk, with normal commands, no relocation and no change to the rules. They deliberately include close approaches. The counts are not estimates of the chances in ordinary play.

| Distance measured at each wake | At or inside 20 m, of 36 |
| --- | ---: |
| Last walking distance available to the wake decision | 15 |
| Walking distance with the incoming guard, before a creature stride | 18 |
| Straight line from that guard to the starting navigation point | 25 |
| Straight line to the map's separate display origin | 27 |

The [rules](../../src/sim/night.js) use walking distance, including the player's partial link, never shorter than direct distance. The starting point is the creature's navigation point, not necessarily its drawn plinth or crate. The test rebuilds that distance before the creature's first stride. Using the distance at the end of the update would count some of the creature's own movement.

### R458 · Waiting does not guarantee clearance

In the 15 cases already inside by the previous sample, the [configured wait](../../config/rules.json) ran out after 20 s. All 15 were still close. The director allowed the wake but paused that creature's actions for 5 s. This is a deliberate exception in the implementation, not an extra 5 s before the wake event. In particular, the Listener woke 2.40 m from the guard by path, 2.332381 m in a straight line.

| First creature and seed | Clear path (m) | Around a bend: path / straight (m) | Crossing inward: previous / current path (m) | Same end, already inside: wake / first eligible action (s) |
| --- | ---: | ---: | ---: | ---: |
| Statue 1913 | 23.592481 | 20.740000 / 19.942417 | 20.844916 / 19.936666 | 50 / 55 |
| Lamplighter 1915 | 47.610000 | 20.374347 / 17.012185 | 20.374347 / 19.374347 | 50 / 55 |
| Listener 1912 | 47.630000 | 20.932129 / 14.021769 | 20.932129 / 19.932130 | 50 / 55 |

All three clear controls and all three bends woke at 30 s. Crossing outwards at the scheduled time produced wakes at 30.25 s for all three. Leave later and the wakes came at 36, 38 and 38.25 s respectively, without waiting for the timeout.

### R459 · One movement input changes a wake by twenty seconds

The [director](../../src/sim/night.js) opens a rules update before it consumes the human movement sample and refreshes distances. The three inward crossings above woke immediately at 30 s with no grace. Moving the same run earlier, then waiting at exactly the same point, could defer that wake to 50 s. This is distinct from the timeout.

MEASURED: the second series shifted the same movement by 0 to 15 body steps before the scheduled wake, inclusive. The guard's commands while moving and final pose matched within each group. All 48 cases, 103,248 inputs and 6,928 callbacks repeated in reverse order. There were 34 immediate and 14 delayed wakes. The decisive changes were one sixtieth of a second apart.

| Creature | Arrival lead in body steps, early wake → delayed wake | Previous path on those two runs (m) | Wake immediately / after waiting, of 16 |
| --- | ---: | ---: | ---: |
| Statue | 14 → 15 | 20.245333 → 19.936666 | 15 / 1 |
| Lamplighter | 4 → 5 | 20.053227 → 19.993601 | 5 / 11 |
| Listener | 13 → 14 | 20.026410 → 19.979270 | 14 / 2 |

The [compiled-game check](../../tools/lib/wake-cross-view.mjs) repeated both sides of each boundary. The guard stopped in the Lobby for the Statue, the Armour hall for the Lamplighter and the Great Hall for the Listener. These are the guard's rooms, not new creature starting points.

| Creature | Steps early | Previous path (m) | Awake at 30 s? | Wake (s) | Wake sound callback | Protected until (s) |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| Statue | 14 | 20.245333 | Yes | 30 | 121 | None |
| Statue | 15 | 19.936666 | No | 50 | 201 | 55 |
| Lamplighter | 4 | 20.053227 | Yes | 30 | 121 | None |
| Lamplighter | 5 | 19.993601 | No | 50 | 201 | 55 |
| Listener | 13 | 20.026410 | Yes | 30 | 121 | None |
| Listener | 14 | 19.979270 | No | 50 | 201 | 55 |

MEASURED: 14,406 movement inputs, 966 rules updates and 726 local requests across those six additional visits. The game raised one wake event and started its matching sound once in each visit. No refused one-shots. One late callback each on the 14-step Statue and 13-step Listener routes. Protection here applies to the waking creature alone.

At 30 s each pair had the same final pose, camera, projection, viewport and flashlight state. Both the recorded lossless image hashes and the saved JPEG bytes matched within every pair. Looking at those frames alone would miss the 20-second difference. The rules trace and the start of the native wake sound distinguish the two outcomes. The catch comparisons in 694–697 are separate runs.

### R460 · Whose wake, whose catch?

On 1913 the Statue woke at 50 s. The guard held it in the flashlight beam. The Listener woke at 270 s, 45.048994 m away by path. Only the timing of the flashlight release changed. Times are game seconds from midnight. The release is the body command, which the rules read on the next update.

| Release command (s) | Statue catch (s) | Since Listener wake (s) | Since Statue wake (s) |
| ---: | ---: | ---: | ---: |
| 268.50 | 270.00 | 0.00 | 220.00 |
| 268.75 | 270.25 | 0.25 | 220.25 |
| 270.00 | 271.50 | 1.50 | 221.50 |
| 270.50 | 272.00 | 2.00 | 222.00 |
| 270.75 | 272.25 | 2.25 | 222.25 |
| Held | No catch through 274 | — | — |

Three catches were strictly under two seconds from the latest wake. One was exactly at two seconds, reported separately. None of the 11 catches across all 30 routes was within two seconds of the attacker's own wake. The shortest such gap was 5.50 s. The game checks grace per attacker. The written requirement does not restrict the test to the attacker. Do not weaken it, change the numbers, extend protection globally or allow permanent camping on this evidence alone.

## What the guard could see

MEASURED: three pairs of fresh browser sessions, facing the creature or turned halfway around. These were ordinary movement commands in the compiled game, not relocated players. In each pair all rule samples matched except the player's heading. The view check used the actual rendered camera, not the command sent to it. The last two panels of each picture compare the last free body step before the catch.

| Approach | Samples entirely behind the guard when facing away | Nearest point to the camera plane on that last step, behind (m) | Music / sting / catch (game s) | Warning before catch (game s) |
| --- | ---: | ---: | ---: | ---: |
| [694 · Statue in the Sculpture court](../../deliver/Horror%20VR%20Game%20-%20694%20-%20Statue%20stand-in%20closing%20in%20under%20the%20skylight%20and%20the%20same%20step%20facing%20away%20-%201280x2088.jpg) | 26/26 | 1.006 | 50 / 55 / 56.25 | 6.25 |
| [695 · Lamplighter by the van](../../deliver/Horror%20VR%20Game%20-%20695%20-%20Lamplighter%20stand-in%20beside%20the%20van%20and%20the%20same%20step%20facing%20away%20-%201280x2075.jpg) | 27/27 | 0.137 | 50 / 55 / 56.50 | 6.50 |
| [696 · Listener in Storage](../../deliver/Horror%20VR%20Game%20-%20696%20-%20Listener%20stand-in%20chasing%20a%20sprint%20across%20Storage%20and%20the%20same%20step%20facing%20away%20-%201280x2073.jpg) | 23/23 | 0.627 | 50 / 55 / 55.50 | 5.50 |

Every tested vertex of the attacking stand-in was behind the camera at each rules sample from the wake and at the last free body step in each rear run. The awareness event nevertheless reported `seen: true` in all six visits. That flag does not show what the guard saw. The front visits put points of the model in the picture, which by itself does not rule out obstruction, poor contrast or a cropped head. The samples do not cover every intervening drawn frame.

[697 · Hold the beam or release it](../../deliver/Horror%20VR%20Game%20-%20697%20-%20Statue%20stand-in%20with%20the%20beam%20held%20or%20switched%20off%20as%20the%20Listener%20wakes%20-%201280x2088.jpg) compares the same court approach continued past the first wake. The two traces agreed through the 268.50 s rules sample. At 270 s the compiled game reported a Listener wake followed by a Statue catch on that same update with the beam off. With the beam held, only the Listener woke and the guard remained free through 274 s. This is a short survival control, not a win at dawn.

## What the audio check proves

MEASURED: the three rear approaches had three warnings before three catches. An independent [buffer check](../../tools/lib/wake-bank.mjs) identified 18 sounds by their actual channel data: three music layers, a hunt sting, a wake and a scream per creature. The [browser observer](../../tools/lib/wake-frame.mjs) recorded native source starts, stops, downstream gain targets, the running audio clock and the three active music keys. All three layers had positive gain targets on each approach. The clock had reached their scheduled starts by the last free step. The sting and scream were separate from the warning. The held beam had no catch scream.

MEASURED: the eight visits used 52,838 body inputs and 3,530 rule updates. No short visit lost a one-shot. Each short front visit had a late callback at 50 s, and none of the three rear visits did. The [engine](../../src/audio/engine.js) limits one-shots to [48 simultaneous voices](../../src/audio/numbers.js), separate from the looping music. In the two long visits, the count of rejected one-shots was zero when the warning started, then rose between 64.25 and 266.50 s: 411 on 324 updates with the beam released, 410 on 323 with it held. Neither lost the warning, either wake or the hunt sting. The release visit also started the Statue scream. The count alone does not identify which other effects were rejected.

UNKNOWN: how clearly someone hears the warning, which effects would be lost at real speed, and how it runs on a headset. This was muted Chromium 159.0.8154.6 with batched time, a flat camera and Quest graphics, not device playback. All eight visits recorded the known local `assets/bank.js` 404, no missing sound keys and no page exception. Do not interpret game seconds as a sound-card latency or the long-run count as a real-time drop rate. Repeat at normal speed with an actual listener before judging clarity.

The pictures use 16 unbrightened, native-scale crops from 31 saved browser frames. Captions are outside the images. The Statue is a very dark silhouette under the skylight. The Lamplighter's bulb is a yellow disc and the Listener's ears are simple slabs. These are functional stand-ins, not final creature reviews.
