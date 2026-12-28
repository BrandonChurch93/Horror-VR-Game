# Lead 944 · Dec 18, 2026 · Where a throw ends

MEASURED on [the rough game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61): the guard can release all nine objects with either tracked hand or with a mouse. In the Security office a jar goes through a locker and the plaster behind it, then breaks out of sight of most of the samples. The game stops its forward movement too late. The same kind of crossing occurs elsewhere. This check failed. It did not change the game.

## Three throws to compare

- [722 · Security office, left glove](../../deliver/Horror%20VR%20Game%20-%20722%20-%20Office%20jar%20disappearing%20into%20a%20locker%20in%20emulated%20VR%20-%201280x2092.jpg). The prompt says mugs. The jar is still in hand at step 308 and leaves at 309. Its centre crosses metal at 323 and plaster at 324. The jar disappears from the two views before the game stops horizontal travel at 325. The game changes the object to shards at 347 and requests the landing cue at 361.
- [723 · Lobby, right glove](../../deliver/Horror%20VR%20Game%20-%20723%20-%20Dropping%20the%20Lobby%20tray%20and%20picking%20it%20back%20up%20in%20emulated%20VR%20-%201280x2092.jpg). A tray of rods stands in for the coins. Release at 360, refused grip at 364, intact on the floor at 387, cue at 391. A new squeeze at 422 lifts the tray 83 cm in one step without lowering the hand. The last two rows keep the same crop and flashlight aim. The lifted tray is dark against the lit floor.
- [724 · Great Hall, right glove](../../deliver/Horror%20VR%20Game%20-%20724%20-%20Great%20Hall%20jar%20in%20flight%20and%20broken%20on%20the%20floor%20in%20emulated%20VR%20-%201280x2092.jpg). The prompt names bottles and glasses at 421. The jar leaves at 568, passes the mammoth at 586 and breaks on the floor at 606. This time the pieces are visible. The cue follows at 616. The base travelled 3.90 m across the floor plan, not the 4.30 m predicted using the height of the glove.

MEASURED: these are three separate visits to the compiled game in an emulated Quest 3. The guard started at the desk on seed 425 and walked or ran to each mark using the game's controls. No teleport, placement, changed clock, forced encounter or change to the provisional light level. Each visit returned 121 local replies without a page or request error. The recordings contain 6, 5 and 4 original stereo views. The sheets use four per visit with both eyes side by side, original brightness and captions outside the crops.

## What the game stopped

MEASURED: [the flight loop](../../src/game/body.js) tests the proposed horizontal position on the sight grid. At a blocked cell it cancels horizontal velocity, keeps the last allowed horizontal position and continues gravity. It does not test the drawn locker, plaster or the full size of the object there. The [independent arc](../../tools/lib/throw-line.mjs) reproduces the motion. That agreement is not evidence of good collision handling.

For [the office throw](../../tools/lib/throw-blockers.mjs), the centre segment crossed triangle 1034 of `office_metal` at the side of the locker and triangle 51 of `office_plaster` at the wall. The last permitted cell (219, 398) left the centre 25.14 mm past the wall. The next proposed cell (218, 399) was blocked. The jar then fell vertically at that same horizontal position. The compiled observation and the separate input replay agree on the surfaces, order and steps.

| Office step | Unblocked samples per eye, against those two meshes only | What that establishes |
| --- | ---: | --- |
| 309 | 706 of 706 | The room meshes do not yet hide the jar. |
| 324 and 325 | 0 of 706 at each step | Both eyes lose every sampled point before and at the grid stop. |
| 347 | 12 of 434 | Four vertices and eight triangle centres have a clear ray. Do not report that every shard vanished. |

These are geometric samples, not pixel counts. Of 226 unique jar vertices, 139 extended past the wall at 324 and 325. At the floor 85 of 146 unique vertices of the broken form were past it. The camera views are retained separately.

## How often the centre crossed a surface

MEASURED: [the room sweep](../../tools/lib/throw-sweep.mjs) checked the centre segment between successive steps against selected fixed front-facing triangles in each starting room. Of 27 deliberately obstructed routes, 24 crossed a surface in eight rooms. Twenty crossed before horizontal travel stopped. Four first crossed while falling. A route is counted once even if it crosses two faces. This is a targeted test, not a frequency estimate for play.

| Launch room | Left grip | Right grip | Mouse |
| --- | --- | --- | --- |
| Loading dock · N3 | Falling | Falling | Before stop |
| Workshop · N7 | Before stop | Before stop | Before stop |
| Staff room · N10 | None found | None found | None found |
| Service corridor · N12 | Before stop | Before stop | Before stop |
| Armour hall · N16 | Before stop | Before stop | Before stop |
| Great Hall · N21 | Before stop | Before stop | Falling |
| Paintings · N26 | Before stop | Before stop | Falling |
| Lobby · N29 | Before stop | Before stop | Before stop |
| Security office · N31 | Before stop | Before stop | Before stop |

No centre crossing was found on the 27 grid-clear throws or 18 still drops. The paired hands followed the same paths. The checker verifies the side, distance and triangle coordinates of each crossing and rejects a shortened segment. It excludes changing props, glass, neighbouring rooms, the object's outer surface and individual shards. A negative result does not certify clearance. See [R464](../REQUESTS.md) for the required controls.

## Release, break and pickup are different checks

MEASURED: [72 release and hold pairs](../../tools/lib/throw-check.mjs) covered the nine items, each with an open and obstructed swing per hand, a still drop per hand, and the two mouse directions. The source runs used the real input parsers, simulation, model transforms and cue decisions. The mouse events went through Node event targets, not a physical mouse. In 114,672 body steps and 7,778 rules callbacks, the greatest discrepancy from the predicted flight was under 0.000001 m. The grid stopped 27 trajectories on flight steps 11–21. That accurately reproduces a faulty result.

- R413 / R26. For all 54 tracked releases, undoing the first free step, gravity and the final hand movement recovers the carried base without a launch jump. For all 18 clear swings, [the old prediction](../../tools/xrtest.mjs) starts at the grip and misses by 40–50 cm. The pail reaches the floor in 38 steps, the others in 39. The grip predicts 43. Preserve the strict less-than-15-cm failure and [the separate 34.7 cm result](lead-922-statue-light.md). Do not raise the object to pass a test.
- R456. On all 18 mouse releases the launch started 0.404343 m from the held base, including 0.300 m up, after accounting for legitimate motion. The [earlier browser observation](lead-935-noise.md) stands. A matching tracked origin does not repair the desktop path.
- R408. Five items use the same shattering jar. The two trays, pail and N12 fallback box do not give the nine items nine distinct identities. The corridor cart and the object carried from it are not the same model. The tests use the existing dimensions; no replacement prop was accepted.
- Break and cue. Forty releases broke at floor contact. All 72 releases generated exactly one thrown event and one matching landing cue request 1–15 body steps after reaching the floor. The 72 matched holds generated none. Sound was off in the compiled visits. No playback, volume or new Listener response claim.
- [Fresh squeeze](../../tools/lib/throw-reach.mjs). None of the 18 still drops could be caught on the fifth flight step. Ten broke and stayed unavailable. Eight landed intact. The normal fresh squeeze raised those eight by 0.8068–0.8700 m with the grip 1.17 m above the floor. In separate probes each was accepted at 349 mm horizontal separation and refused at 351 mm. With the hand directly at the top, the lift disappeared. This isolates horizontal reach from grip height. It is not a regression of the press timing covered by R419. Do not silently replace the reach rule.

## Retest boundary

[FLOWS.md](../../FLOWS.md#throwing-dropping-and-breaking-lead-944) gives the collection and replay commands. Keep the original failing records. A reader reproducing a failure is a successful comparison, not a green game check. The strict checks return 2 for the known failures. No threshold, fixture, gameplay code or owner changed. This is a supplemental Phase 5 check, not a repeat of the complete gauntlet or a clearance of QA 8 or 18.

UNKNOWN: physical Quest behaviour, speed, comfort, real audibility and whether a player notices the fragments. The three attached sequences are frames, not watched motion. Next: the title, win and loss screens, using the saved full-night outcomes before any new recordings.
