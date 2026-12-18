# Lead 936 · Dec 18, 2026 · What changes between nights

MEASURED: [QA 2](../09-QA-GAUNTLET.md) failed the literal ten-way uniqueness test on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61). All ten office nights had different combinations and different lists of open hiding places. The repairs and wake order were not individually unique. Three creatures allow just six orders, and the sample included all six. This is a test result, not a request to change the creatures or reroll nights.

## What the guard got

MEASURED: start from the office and use the same controls across all ten seeds for each route. Each row lists actual breaks in order. The wake order is complete on the two sheltered routes: S = Statue, M = Lamplighter, L = Listener. In the court the Statue caught the guard at the time shown, in game seconds. There the observed wake order stops at S. The last column lists the seven closed places; the other sixteen stayed open through every recorded update.

| Seed | Locker H22 | Boilers H7 | Exposed court | Wake order | Court catch (s) | Closed |
| --- | --- | --- | --- | --- | ---: | --- |
| 1912 | J3 J6 J8 | J6 J4 J12 | J2 J7 | L S M | 296.25 | H1 H4 H12 H13 H17 H19 H21 |
| 1913 | J4 J7 J6 | J8 J10 J5 | J4 | S L M | 56.25 | H2 H4 H5 H12 H14 H18 H19 |
| 1914 | J7 J6 J2 | J11 J9 J5 | J7 J5 J12 | L M S | 536.25 | H1 H3 H9 H11 H13 H17 H19 |
| 1915 | J1 J8 J6 | J4 J12 J6 | J1 J8 | M S L | 296.25 | H2 H3 H11 H13 H17 H20 H21 |
| 1916 | J1 J7 J6 | J4 J9 J10 | J1 J7 J12 | M L S | 536.25 | H2 H4 H9 H11 H13 H18 H19 |
| 1917 | J6 J8 J4 | J10 J9 J8 | J5 | S L M | 56.25 | H2 H4 H11 H13 H18 H19 H21 |
| 1918 | J7 J6 J3 | J11 J9 J5 | J8 J5 | L S M | 296.25 | H2 H3 H9 H12 H14 H18 H20 |
| 1919 | J1 J7 J6 | J4 J9 J10 | J1 J7 | M S L | 296.25 | H1 H4 H11 H13 H18 H20 H21 |
| 1920 | J2 J8 J6 | J5 J11 J8 | J1 J8 | M S L | 296.25 | H1 H3 H11 H13 H18 H20 H21 |
| 1921 | J1 J7 J6 | J4 J10 J9 | J1 | S M L | 56.25 | H2 H4 H5 H11 H14 H17 H19 |

- Office: eight distinct repair sets and eight ordered lists. Nights 1916, 1919 and 1921 gave the same breaker, case and motion sensor sequence. Their open places differed.
- Plant room: six distinct sets and eight ordered lists. Moving the guard changed the ordered repairs on every seed without changing the seven closures, the scheduled order or the break times. The player position matters because the game chooses a repair at the break, not at midnight.
- Court: three first-slot, five second-slot and two last-slot Statue catches. Only 1914 and 1916 saw all three breaks and all three wakes. Missing events in the other eight are not assigned guessed jobs. Catches are not retries.
- No repairs were attempted on these routes. Both hiding routes ended at 6 AM with jobs left broken, as intended. These are twenty dawn losses, not wins or a survival-rate estimate. The location test did not rerun every hide or try to replay the entire game by hand.

## Why a short repair matters

The [subject](../02-SUBJECT.md) requires three different wings and at least 25 m to each repair. In the [night rules](https://github.com/BrandonChurch93/Horror-VR-Game/blob/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61/src/sim/night.js#L693-L703), if none of the remaining jobs reaches the minimum, the farthest is chosen anyway. This is distinct from QA 2's replay question and from a reachability failure.

MEASURED: at court node 7150, 1914 drew J7 then J5 (east then back), and 1916 drew J1 then J7 (back then east). All three draws in each run came from the same node. The back and east wings were the only two with any qualifying job. Changing just the order or the first choice cannot create a third qualifying wing there.

| Unused wing | Remaining job | Walk from 7150 |
| --- | --- | ---: |
| West | Armour hall sensor J6 | 18.52 m |
| West | Sculpture court PA J9 | 13.26 m |
| Front | Lobby fire alarm J10 | 14.16 m |
| Front | Office recorder J11 | 11.73 m |
| Front | Restrooms tap J12 | 24.42 m |

In both cases it picked J12, at 533.50 s and 517.25 s respectively. Moving 1.50 m west before the last break put the guard at node 7147. Both controls drew the same tap on the same tick but via the normal pool, at 26.29 m. The change in graph distance need not equal physical movement: the guard is assigned to a discrete node.

For each unchanged break, a second route left the plinth instead of waiting for the catch. Turn, run through D20, D21 and D22, face the tap. At the measured stop both guards had moved 24.008202 m along the floor and had the two-second interaction prompt. This measures a continuous body path to a usable position, not a shortest-path claim or a completed repair.

### Where all three repairs cannot qualify

MEASURED: hold the guard at one navigation point for all three draws. Of 8,069 points, **664** cannot supply three different wings with a walk of at least 25 m to each repair. Only the back and east qualify at 278 of those points, only the back and west at 386. A different draw order cannot supply a missing wing.

| Room | Points with fewer than three qualifying wings | Points tested |
| --- | ---: | ---: |
| Sculpture court | 233 | 709 |
| Lobby | 96 | 513 |
| Paintings | 335 | 741 |

No other room had a failing point. The largest shortfall was 5.92 m at Paintings point 6444. Even its best triple has a shortest walk of 19.08 m. At 7150 there were no qualifying triples; at 7147 there were ten. The test compared all 96,828 point-to-repair walks in both directions and counted each of 92 unordered triples in different wings. A separate count by wing agreed at every point. This is a map constraint, not a gameplay frequency. It does not tell us how often a moving guard gets a short repair.

## One step changes the escape

MEASURED: on 1914, leave the tap broken. After the alert, vary only the wait before starting the same half-second turn and sprint. The first survey tried 26 waits. The second covered every delay from 0 to 165 body steps at 60 steps per second. The zero-delay run is the one in picture 693. At the other extreme the catch happens before the turn. The tests ran from midnight, without a loaded save or a change to either actor.

| Wait before turning | Distance to the Statue at 536.25 s | What happened |
| --- | ---: | --- |
| 128 steps (2.133333 s, rounded) | 1.010868 m | Reached the tap prompt in the Restrooms |
| 129 steps (2.150000 s) | 0.954535 m | Caught in the Sculpture court |

For both rows the [Statue could see the guard and was unlit](https://github.com/BrandonChurch93/Horror-VR-Game/blob/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61/src/sim/night.js#L729-L747). The path-distance check passed in both. The straight-line separation crossed the 1 m catch radius. Waits 0–128 all reached the prompt (129 trials); waits 129–165 all ended in the same Statue catch (37 trials). This is one turn and running path on one seed, not a deadline for the player or a survival rate. The timing trials used game sessions, not 166 browser recordings.

## What appeared on screen

MEASURED: six local visits in Chromium 159.0.8154.6, flat Quest graphics, sound off. A trusted Enter started each visit. The game read the recorded commands from the desk, not a teleport or an edited save. Checks covered 49,552 input reads, 3,309 rules callbacks, 714 local GETs and 32 original pictures. No page error or failed request. These were six selected sequences, not thirty browser playthroughs. The longer paths in the table used the game session without drawing each step.

- [690 · Sheeted scaffold](../../deliver/Horror%20VR%20Game%20-%20690%20-%20Sheeted%20scaffold%20boarded%20up%20and%20open%20on%20consecutive%20nights%20-%201280x1654.jpg): identical viewpoint and time, 6.75 s. The game marked it boarded up on 1912 and offered hiding on 1913. Neither test entered here.
- [691 · Statue on the plinth and in pursuit](../../deliver/Horror%20VR%20Game%20-%20691%20-%20Statue%20stand-in%20on%20the%20plinth%20and%20closing%20in%20from%20the%20same%20viewpoint%20-%201280x2084.jpg): identical viewpoint at 55.50 s. On 1912 the Statue was dormant. On 1913 it was in pursuit, visible mainly as a dark silhouette at 56 s, and caught the guard at 56.25 s. Its head reaches the top of the frame at 56 s. This is not a picture of the catch.
- [692 · Camera 4 from two hiding spots](../../deliver/Horror%20VR%20Game%20-%20692%20-%20Camera%204%20from%20the%20office%20locker%20and%20between%20the%20boilers%20-%201280x1898.jpg): 57 s, or 12:28 AM on the tablet. In the office locker, 1912 gave a climate alarm and unavailable feed, 1913 a burst pipe and live feed. On 1912 again, between the boilers, the first alert was a motion sensor. The camera stayed on 4.
- [693 · Sprint to the tap](../../deliver/Horror%20VR%20Game%20-%20693%20-%20Running%20through%20the%20office%20and%20Lobby%20to%20the%20tap%20after%20the%20third%20alert%20-%201280x2077.jpg): 1914, same walk from midnight through the break at step 32011. Standing still led to a Statue catch 2.75 s later in the session check. The browser took the other route, turning and running. It crossed the office threshold at 32142, entered the Lobby at 32232 and crossed into the Restrooms at 32352. The game offered the bronze crate at 32077–32078 and the middle stall at 32379–32386. The guard took neither offer. A prompt does not establish a safe hide.
- First tap prompt: step 32397 after 23.675001 m of motion, not step 32417 at the 24.008202 m stop. The 24.42 m used to select the job is the route on the navigation graph. The body moves continuously and the prompt works before reaching the target point. After the stop the guard looked down, switched the flashlight on and raised the tablet. At 4:31 AM the Statue was searching the court and the list still held all three repairs. The run ends here.

## Scope of the checks

See [FLOWS](../../FLOWS.md) for replay commands. The open list and order were predicted from the pinned random primitive and the selection rules. A separate queue search recomputed repair candidates at each draw. The game and the check share map data and the random primitive, not the actual choices. The test used the state before the opening of the rules update, not the incoming body step.

MEASURED: the thirty routes recorded 1,027,080 body steps, 68,500 rules updates, 79 actual breaks and 79 actual wakes. Playing the routes and seeds in reverse order in a fresh process produced identical ledger bytes. Twenty Statue wakes occurred nearby after a 20 s wait, with 5 s of grace. The wake-distance exception is known; test it and the warning before a catch under QA 4. Do not use the absence of a catch in hiding to pass either.

UNKNOWN: how varied the night feels to a person, recognition on a real headset, and the sound a player hears. No game code, map, lighting, balance, assets or published page changed.
