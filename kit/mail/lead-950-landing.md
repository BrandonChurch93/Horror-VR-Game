# Does the throw have somewhere to land?

Dec 18–19, 2026, job 332. Phase 5, R464. **MEASURED: reject trial B.** The gallery jar now breaks on the drinks table with support under all nine pieces. The Lobby tray lands on the floor when thrown with the right glove, but the mouse can leave it caught on the wall trim. A separate throw in the Great Hall stops where the jar should clear a rope. Keep the [playable code](https://github.com/BrandonChurch93/Horror-VR-Game/commit/fc1b7bc4b97bf1951b2aa3f2de0c535c70f715cd) unchanged.

## The same throws in three builds

The 72 original releases cover nine objects, both hands, mouse throws and still drops. Repeat the 54 moving releases 2.5° to either side for another 108. Every release has a silent hold for comparison. Use the same inputs, not a new aim chosen by the collision test.

| MEASURED, number of releases | Original | [Trial A](lead-949-contact.md) | Trial B |
| --- | ---: | ---: | ---: |
| Crosses a fixed opaque surface in its starting room | 81 | 15 | 3 |
| No level surface under at least one base | 36 | 24 | 3 |
| At least one part can drop farther than 0.01 mm | 0 | 21 | 0 |
| Upward launch lost, out of 108 | 0 | 4 | 0 |
| Touches another room's solids | 2 | 0 | 0 |
| Floor support includes a different room | 38 | 28 | 36 |
| Breaks | 100 | 100 | 100 |
| Failed travel, vertical motion or landing, counting a throw once | 81 | 24 | 3 |

The rows overlap. A throw into the next room can be fine. In the original, both Lobby grips aimed 2.5° to the same side passed through office plaster at step 317. Both were already failures in their first room. Checking the adjoining room catches the second crossing without counting the throw twice.

The landing test examines 1,160 bases per build: the intact form, then either its settled form or each of the nine separate parts. It tests the lowest points, edges and faces over the floor or an upward level triangle at the reported height. A rim over a ledge is not enough. Keep the separate downward sweep: a side collision can prevent a further fall even when there is nothing under the base. These are acceptance tests for the current upright props, not a simulation of tipping or rolling.

## What the player sees

- [741 · Picking up the gallery jar](../../deliver/Horror%20VR%20Game%20-%20741%20-%20Picking%20up%20and%20throwing%20the%20gallery%20jar%20with%20the%20left%20glove%20-%201280x2092.jpg). The prompt says “glasses” but the model is one jar. Both eyes start with 706 of 706 clear lines to samples on the jar at release, step 487.
- [742 · Original and trial A](../../deliver/Horror%20VR%20Game%20-%20742%20-%20Gallery%20jar%20at%20the%20wall%20and%20at%20the%20break%20in%20the%20original%20and%20trial%20A%20-%201280x2092.jpg). The original touches plaster at step 503. At 506 each eye has 187 clear lines. At the break, step 525, each has zero of 434. A stops forward travel at 500 and breaks at 511, 90 cm above the floor. Six of nine pieces lack support at their lowest points. Three could fall another 90 cm. The two breaks are not simultaneous.
- [743 · Trial B on the table](../../deliver/Horror%20VR%20Game%20-%20743%20-%20Gallery%20throw%20and%20the%20landing%20of%20the%20nine%20pieces%20in%20trial%20B%20-%201280x2092.jpg). Forward motion stops at 494. The break is still at 511, but all nine pieces now have support at 90 cm. The landing event is on step 526, not on first contact.
- [744 · Right hand in the Lobby](../../deliver/Horror%20VR%20Game%20-%20744%20-%20Lobby%20tray%20thrown%20with%20the%20right%20glove%20in%20the%20original%20and%20trial%20B%20-%201280x2092.jpg). The original touches plaster at 305 and only stops forward motion at 312. B stops at 303. Both reach the floor at 340, and request the cue at 346. This is not a picture of the mouse failure.

Crops are unbrightened and use both emulated eyes. The step labels are outside the game. At the gallery break B had 434 clear sample lines per eye, A had 432 and the original none. At the Lobby landing B had 308 per eye against 16. A sight line is a geometric test, not a count of visible pixels. The hands, prop models and room lighting are still rough.

MEASURED: the held and release views matched byte for byte, as did the first four steps into the gallery throw at the sampled frame. Before pickup at step 458, one pixel in B's right eye differed from the original: (774, 258) on the full pair, RGB (43, 42, 47) to (44, 43, 48). The pose and game state matched. The sheet reader requires those three byte differences and no others in that pair. The picture uses the original pixels. No colour correction.

## The three failed mouse releases

MEASURED on N29: the central aim and the one at −2.5° start clear. Both end against sloped plaster face 340 at about 34 cm, with no level base under the tray. The offsets below first contact are 0.720 and 0.740 micrometres respectively. A test lift of 10 micrometres clears that contact. This is not a claim that a player can see a submicrometre error. The problem is where the whole tray is left. The +2.5° release starts in plaster face 270 and ends in face 266. It still intersects after the same test lift. Keep the separate [mouse origin and grip-height failures](lead-944-throws.md) open.

## Clear paths outside the 180

STATED by Night 178: the wider tool flew 3,024 synthetic cases twice. Seven of eight checks passed, including all 2,421 upward launches it counted. Its line test classified 779 paths as clear. Five changed. It also reported 201 releases without room and 89 with no straight descent to a supported landing. Do not treat those exclusions as successes or add this sample to the 180. The owner's smoke test passed. No balance or determinism result claimed for B.

MEASURED with the drawn jar in the Great Hall, starting from (27.85, 23.75). At way 5, right hand, speed 5 with upward component 0.5, the surface below the jar at release is 1.354187 mm away. The original flight clears the rope and reaches the floor in 46 steps. B keeps the jar over the release point and ends after 27 steps. Treating the widest ring as the width at every height can stop a legal throw. Way 7, left hand, is different: the jar already intersects face 2290 at release, before any step. These synthetic hands reproduce the owner's test, not a visit in the headset.

MEASURED separately on the three N26 synthetic placements: the original and B both took 46 steps on each. No overlap was found at release, on the drawn jar's sweep, or on any of the nine displayed pieces at the end, against the room inventory used here. That does not excuse a shortened throw. From (44.05, 32.55), way 2, B stopped 1.193 m short. From (56.05, 37.55), way 4, it stopped 3.638 m short for each hand. Together with the Great Hall test that is four clear paths cut short and one that started in contact, not five identical cases. These placements do not replace either controller route.

## Did the Listener follow?

MEASURED: all 27 fixed blocked throws drew a search near the landing 2–2.75 seconds after the Listener heard it. None of their held controls did. All 27 landing points moved horizontally by 0.20–1.48 m from the original. Eighteen search destinations changed. Only 16 pairs began in the same patrol state at the same time and seed. Seven of those 16 changed destination. Do not attribute the other differences to the throw alone.

B keeps the 27 open throws and 18 drops unchanged. The fixed set still has 40 breaks and eight intact drops picked up again. Each throw requested one landing cue. The Listener responding to it does not prove the tray or jar landed in the right place. Audibility and physical Quest performance are UNKNOWN.

## Scope and next check

MEASURED: the isolated distribution's triangle file matched the independent room inventory, including multiplicity: 74,996 fixed opaque triangles, 620 floor triangles and 142 in separate flat material groups. Altering one vertex by 1 mm in a copy caused three mismatches. This inventory check does not extend the 180 opaque sweeps to glass, lamps, loose equipment or moving doors.

[Replay the test](../../FLOWS.md#check-the-base-of-every-piece) on a clean parent and keep both rejected trials separate. Preserve the clear launches, drops, grips, pickup, rule inputs, single cue and search behaviour. Test the jar at its actual widths. A wall edge cannot hold an upright tray by its side. Do not shift the starting pose, change a model or relax an earlier failure to pass this test.

R456 is a separate job on the original game. The [desktop carry and launch](../../src/game/body.js#L231-L243) use different offsets. Keep the same input and compare to a held control at the release step, especially while walking, turning and crouching. Undo one step of genuine flight before measuring the jump. For a blocked first step use the actual command, not a backward projection through a solid. Retain the old launch as a failing control. Do not mix a new mouse origin into the R464 trial or drop its three Lobby failures from the record.
