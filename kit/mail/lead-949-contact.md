# Where the jar breaks

Dec 18, 2026, job 331. Phase 5, throwing and breaking. **MEASURED: trial A rejected.** The first version of the collision fix keeps the jar in view as it approaches the office locker. It also lets the jar break in mid-air. The playable code stays on [the earlier game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/fc1b7bc4b97bf1951b2aa3f2de0c535c70f715cd). R464 is open.

## Test the outside, not just the centre

The [original test](lead-944-throws.md) saw the centre enter a surface in 24 of 27 obstructed throws. This check uses the same walk, pickup, swing and aim. It sweeps the triangles of the moving model between successive positions. It checks the last intact descent, then the actual broken or intact object at rest. No physics change in the control. Each release also has a held, silent counterpart.

| MEASURED | Current game | Trial A |
| --- | ---: | ---: |
| Blocked throws touching the inside of a solid | 27 / 27 | 6 / 27 |
| During forward travel | 27 | 0 |
| On the way down after stopping | 27 | 4 |
| Intact at rest | 12 | 1 |
| Broken at rest | 15 | 5 |
| Clear throws changed from the original | 0 / 27 | 2 / 27 |
| Drops changed | 0 / 18 | 0 / 18 |
| Steps in flight, including landing | 2,492 | 2,413 |
| Breaks / successful pickups after intact drops | 40 / 8 | 40 / 8 |

The contact rows overlap. Both hands and the mouse are included. The eight intact drops were taken up again, not the broken ones. An early squeeze never picked a falling object back up. Each release reached the rules and requested one landing sound, 1–15 body steps after landing in the control. None of the held controls requested one. Audibility on a player's device is UNKNOWN.

## Why the trial fails

- **Security office, N31.** The control hits plaster at 320, then metal at 322. The old sight cell refuses forward motion at 325. Both eyes have already lost the jar. In the trial it stops moving forward at 317. Both of the unobstructed controller throws also stop a metre short. The mouse result is separate.
- **Paintings gallery, N26.** Three throws still hit the room on the final descent and in the broken state. The 90 cm height agrees with part of the table. It does not make every part of the broken jar rest on the table.
- **Lobby, N29.** A 1.5 m/s upward launch from each hand produces no rise on the first step. The mouse object reaches plaster during its original first step. The trial holds it in place horizontally but it intersects plaster on the descent and at rest. Do not change the mouse origin here to conceal R456.
- **Changing the aim.** The same 54 moving releases, 2.5° to either side, with a held counterpart for each. The control crossed a surface on 54 of 108. Three crossings in the Lobby had no sight-grid stop. Trial A crossed on nine, left unsupported pieces or objects on 14, and changed nine previously clear paths. The counts can overlap.

The floor-only model found a clear vertical drop on the first attempted stop in one of 27 cases. It needed an earlier stop in 22. No such floor landing was found on three gallery paths and the Lobby mouse path. Allowing an actual supporting surface gave at least one possible stop on each path. These are **model tests**, not player outcomes. They do not simulate tipping, rolling or a rebound.

## In both eyes

[Staff room, picture 739](../../deliver/Horror%20VR%20Game%20-%20739%20-%20Staff%20room%20jar%20in%20flight%20and%20at%20the%20break%20in%20both%20emulated%20eyes%20-%201280x2092.jpg). The jar is still the model for the mugs. Its centre clears the metal, but its side does not. At step 1146 the left eye has 602 clear lines to the jar out of 706, and the right eye has 600. The break registers at 1166.

[Security office, picture 740](../../deliver/Horror%20VR%20Game%20-%20740%20-%20Office%20locker%20throw%20and%20floating%20pieces%20in%20the%20rejected%20trial%20-%201280x2092.jpg). At step 324 the control has zero clear lines in either eye. Trial A has 706 of 706 in each. It breaks at 343 instead of 347. Seven of the nine separate parts have 30 cm of empty space below them. In the gallery, three parts of the broken jar in each of the three blocked throws have 90 cm to fall. The test measures available downward movement, not a second simulated fall.

MEASURED: both pictures use unbrightened, full-width crops from the local builds with an emulated left controller. The labels sit outside the images. The sight test casts lines from the eyes to model samples, not to screen pixels. These are not measurements on a physical headset.

## Where the Listener went

MEASURED: in both builds the Listener searched near the landing on 27 of 27 blocked throws, 2 to 2.75 seconds after hearing the event. It stayed on patrol in all 27 corresponding holds on each build. It searches at a reachable point near the landing, not necessarily at the exact spot where a piece lies.

The landing moved horizontally by 0.40 to 1.77 m across the 27 pairs. The destination changed on 21. Only 17 pairs started with the same seed, time and patrol state. **In 11 of those 17 the destination changed.** Do not attribute differences in the other ten pairs to the throw alone. A successful distraction does not clear the failed landing.

## What a replacement has to show

STATED by Night 175: the coarse grid can promote a wall foot to a landing surface and treat a closed cell as a ceiling. Its own 3,024-flight test checks crossings, not support, so its pass is not acceptance. The proposed remedy is to check actual supporting surfaces, including under each broken part, avoid a false ceiling and stop where there is room to settle. The lead has not accepted that design as a result.

Replay [the same controls](../../FLOWS.md#replay-the-collision-and-distraction-checks) before trying a new build. Require clear travel, descent and rest; independent support at the lowest points of all disconnected parts; no shortened free throws; the original grip motion, drops, pickup and break rules; and a single distraction where the object actually lands. Keep the original red tests. Keep the failed child separate from both the control and the next attempt.

Scope: fixed room groups in the originating room and the tested paths, not glass, movable obstacles, all angles or all rooms. A gap can be hidden by a side intersection, so the support and crossing checks must both pass. Current stereo visits use emulated controllers and software graphics. No conclusion about real Quest speed, hand feel or comfort. No film or game freeze.
