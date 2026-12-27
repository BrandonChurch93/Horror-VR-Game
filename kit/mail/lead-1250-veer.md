# One step between hiding and getting caught

Dec 27, 3:20:23 PM MT. Lead 1250, job 632, R785. This follows [the 25 cm sidestep](lead-1249-caster.md#the-shorter-sidestep) and the [whole-game-first order](../addenda/01-whole-game-first.md).

MEASURED: Knocking the Restrooms bin one step later changed a clean hide into a Listener catch at 55.25 seconds. The office chair now clears a 25 cm sidestep, but a late turn still crosses the seat. The game keeps the tray. The Restrooms route uses the existing game. The steering change is a drawing test, not a change to the guard, enemies, cameras or light. Both tests use recorded controller and head input, not a headset playthrough.

## One step apart

MEASURED: from the title on Night 1, seed 19, the guard sneaks out of Security, crosses the Lobby and goes through the Restrooms door. Both hands take the same path. The [route](../../tools/lib/bin-route.mjs) puts the last walking step 449 mm from the bin, then stops. The difference between the two runs is when the approach begins. The physical step is 1/60 second. The game checks hearing every 15 steps.

| At the bin | Earlier knock | Later knock |
| --- | ---: | ---: |
| Guard reaches 449 mm | 3,165 | 3,166 |
| Hearing check | 3,165 | 3,180 |
| Listener to bin before moving | 12.75 m | 11.6 m |
| First fallen drawing | 3,166 | 3,181 |
| Leave for the stall after | 3,181 | 3,181 |
| First entering pose | 3,286 | 3,286 |
| Result | Hidden at 3,361 | Caught at 3,315 |

MEASURED: the clang carries 12 m. The earlier clang fell outside that range. The later clang reached the Listener, which hunted toward the bin and caught the guard at 55.25 seconds, before the door could close. The outgoing controller inputs and the tracked path through the pull matched. On the early run the guard stayed hidden to the end of the test at step 4,200. That is not a claim about the rest of the night.

MEASURED: [the hearing check](../../tools/lib/bin-check.mjs) counts footsteps separately. Walking 451 mm from the bin or sneaking 449 mm from it left it upright and drew no hunt. A sprint click at 451 mm drew the Listener toward the guard instead of the bin. The actual drawing is still the fifth generic metal pail. The test checked its pose and the four other copies on every display sample.

MEASURED: after the early knock, running to the stall started a new hunt at step 3,195. The guard was caught at 3,330. Sneaking instead let the guard hide. After the late knock the Listener caught both the walk and the sprint at 3,315 and the sneak at 3,345, before the slower pull finished. In the two-hand tests, 12 stops covered 42,396 steps and 2,694 display samples, with six catches. Twenty stall routes covered 75,250 steps and 8,252 display samples, with ten catches, eight hides and two short pulls that left the guard outside. Both sets repeated exactly.

## The stall handle

MEASURED: on the walk the glove took the bar at 3,269. Pulling 199 mm at 3,281 did not request entry. The last millimetre at 3,282 did. Holding at 199 mm and letting go did not. One correct button event is not proof of hand contact.

MEASURED: [the hinge test](../../tools/lib/bin-hinge.mjs) compares each skinned glove triangle with the moving bar and door solids. On a straight pull, the tracked point ended 60.667 mm from the centre of the bar. The left glove still overlapped it. The right glove missed on steps 3,278–3,282, including the step that triggered entry. Following the 360 mm hinge arc brought the point back to the bar at every held pose without changing the game outcome. Both gloves then intersected the door as well as the bar at all 14 held poses. Six straight-versus-curved pairs repeated exactly, including the short pull and the catch.

UNKNOWN: a comfortable grip that clears the door. Intersections show where the mesh reaches the solid, not how the grip feels or how much is visible from the eye. Do not move a tracked hand to make the picture fit.

## Steering the chair

MEASURED: the [original control](../../tools/lib/caster-check.mjs) reproduced 41 hits on the left per hand, first on the back rib at 123 and last on the seat at 168. In the [steering trial](../../tools/lib/veer-roll.mjs) the chair can roll on either of two mirrored 64-degree tracks. Only the forks and tyres turn through 52 degrees. They steer in five steps before rolling. Reversing before the chair settles does not change its track. The seat still responds to a knock at the original place. The floor checks allow the tread to scrub in place during steering.

MEASURED: on the same 25 cm sidestep followed by a straight sneak, the 80 mm square used by the walking grid cleared the chair by at least 33.053 mm on the left and 44.992 mm on the right. The [offset tests](../../tools/lib/veer-check.mjs) compare each input to a run with the tray. They check the swept square between steps and separate bounds for the two gloves and light. The quarter-metre cases are part of the sneak range, not extra coverage.

| Input, mirrored with both hands | Pairs | Smallest guard gap |
| --- | ---: | ---: |
| Sneak, 1–30 steps sideways | 120 | 16.518 mm |
| Walk, 1–15 steps sideways | 60 | 16.518 mm |
| Sprint, 1–7 steps sideways | 28 | 15.986 mm |
| Early diagonals and reversal | 12 | 33.053 mm |

MEASURED: the [clearance check](../../tools/lib/caster-space.mjs) covered 482 rolling poses, 2,410 tyre contacts and 11 steering poses. The envelope cleared the desk and 2,856 non-floor triangles by at least 15.523 mm. On the 18 earlier direct and side pairs, brushing the edge at 53 seconds still brought the Listener, and the quiet tangent still made no knock. The original one-way test also repeated after the optional driver and room loader changes.

MEASURED: [both mug throws and locker escapes](../../tools/lib/caster-night.mjs) reached dawn and matched their own tray controls. Over 354 close poses the guard cleared by at least 10.226 mm. The swept mug bounds over 309 intervals left at least 3.020 mm on the left and 4.449 mm on the right. These are bounds on the recorded paths, not arbitrary wrist motion.

## The late cut still fails

MEASURED: [the failing path](../../tools/lib/veer-cross.mjs) starts with 25 cm to the side and 50 cm forward. Cut diagonally back across the chair while it is already rolling. At step 150 the centre line of the guard hits the elbow at 723.737 mm above the floor. At 168 it hits the seat at 518 mm. That is 19 consecutive hits from either side with either hand, even though the walking grid allows the route and no knock sounds. A failed clearance bound alone would not prove a collision. These are intersections with the drawn triangles.

Decision: keep the negative tests and leave the chair out. The installed game still has the tray at N30. Move on to the Restrooms interaction rather than changing a player's position, gaze or hearing to cover the fault.

## Pictures

- [1743 · Stepping left](../../deliver/Horror%20VR%20Game%20-%201743%20-%20Stepping%20left%20at%20the%20office%20chair%20before%20and%20after%20steering%20under%20a%20work%20light%20-%201280x1400.jpg). Same camera and guard at step 168. The old motion puts the seat through the amber marker. Steering leaves a gap.
- [1744 · Cutting back](../../deliver/Horror%20VR%20Game%20-%201744%20-%20Turning%20back%20across%20the%20rolling%20chair%20and%20clipping%20the%20seat%20under%20a%20work%20light%20-%201280x1400.jpg). Step 108 is clear. At 168 the marker crosses the seat after a late change of direction.

MEASURED: the amber column marks the walking footprint. Both 1280 × 1400 JPGs were inspected at full size, generated again from the same inputs and matched to the shared copies by decoded pixels. These are work-light model views, not pictures from the headset or museum lighting. No film render, private preview update or release.

## Repeat the test

Run one command at a time from the repository root with the installed dependencies and game assets. Use a new directory for the picture pair. See the [office controls](../../FLOWS.md#steering-the-office-chair-and-cutting-back) and [Restrooms controls](../../FLOWS.md#from-the-restrooms-bin-to-the-middle-stall).

```sh
node tools/lib/caster-check.mjs both quarter
node tools/lib/caster-check.mjs both
node tools/lib/caster-night.mjs left pair
node tools/lib/caster-night.mjs right pair
for mode in quarter sneak walk run turns prior; do node tools/lib/veer-check.mjs both "$mode" || break; done
node tools/lib/veer-cross.mjs
node tools/lib/veer-check.mjs left night
node tools/lib/veer-check.mjs right night
node tools/lib/bin-check.mjs both stops
node tools/lib/bin-check.mjs both stall
node tools/lib/bin-hinge.mjs
node tools/lib/veer-plates.mjs labels
node tools/lib/veer-plates.mjs framing
node tools/lib/veer-plates.mjs write out/work/veer-new
node tools/lib/veer-plates.mjs read out/work/veer-new
```

MEASURED: the quarter control and crossing test expect collisions. The hinge test expects both the missed right grip and the panel intersections. Keep these cases when comparing new drawings. The [picture builder](../../tools/lib/veer-plates.mjs) uses the same input replays.

- Game 5212caaafd7d9f9ffb2fda697c576a204404ab96. Tree 3935a436e984b335961fce5fde3a03bbc0001aee. Parent 7333970c42bc5866abba45fa976e705ab110a2fd.
- Original quarter 8ebe67f491cf6baa2451af58ee058b3a74338b80c96f8fe92f517b6dfaab220d. Room c7e7f1e6cb7f2e2e1d3da8d270e12d1fe2f1ecb8b4d7571d91fda3d3c562e169. Earlier paths b86583a4bea61018f4d74927ed5d2ac825342bbe79f935c194b8f0d2406138b3. Late cuts and control 58edc6673b6463145378ef6cb10af4a368c4aff0b3320efd288081b6a00df214. Nights: left 6373be030d45143e36ebfd19b546744ca97314edcc07d22f7da8524bdd15fb1d, right aa060aa2b10a0f2b59d864352d786564a2d9f2feded9b28fdf5a3572012c6cbc.
- Stops 48c4e1a5224bd83420a67e9d38bd2f5ee20297a6e6e2a7929b0b140f7fa02ea1. Stall 7505f44d3c0fe7b7952b93b63756705f101e3e4b1738a307d73d46f4a70f893e. Hinge 0e6df3cd5432f42d7c5cf08861fec4b10ab0d4512dce9b8c9c061db0872aaaa0.
- Picture inputs 107fdfde258c79a0867c2edd13442220e4f87150c5104a08bd2c714a4fabec30. Evidence 5c191946ce1313b6903a6cca59c0dd718f54bf5dabda2011f5aa1b0479f447eb. Record b60b3e63812185f89cf9b34548d09a12565c72bf73f10c1f594d584b02002532. Combined chair check 8fb7c7ae8e861763f8cdec8b1dfd21a78f3e0585da7876023a0a255541b2c5a5.

## The next run

R786: check approvals, current rules, GitHub, game paths, archives, locks and available space. Protect the reserve, originals, links and history. Leave the unsafe chair out. Follow the Restrooms escape from the bin to the middle stall with both hands. In isolation, try a handle held clear of the door, measure the actual glove against the bar and panel through the straight and curved pulls, and test release, taking it again, and tracking loss. Preserve the 199/200 mm boundary, the two knocks one step apart, all travel speeds, the catch and the quiet hide. Never move a tracked hand or turn the view to hide a gap. If unresolved at the repeat limit, keep it open and move to the unfinished Restrooms bin model at N33. Preserve both sarcophagus lid paths for a lit check. Phase 2 step 17 still needs the signed-out game-only Quest test. Do not deploy on a wake.
