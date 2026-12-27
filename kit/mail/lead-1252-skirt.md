# The bin on the turn and the dryer on the way back

Dec 27, 4:49:33 PM MT. Lead 1252, job 634, R787. This follows [the first pedal bin and the three stall handles](lead-1251-stile.md) and the [whole-game-first order](../addenda/01-whole-game-first.md).

MEASURED: On the walk back from the hand dryer, stopping 901 mm away let the guard hide. Two millimetres closer, the dryer started and the Listener caught the guard during entry at 55.25 seconds. The new shutters followed all 28 activations and stayed still on the other 52 runs. The narrow bin cleared the guard but its plate missed 45 of 391 angles at the trigger distance. These are independent tests against the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96). The bin test changes only the drawing of N33. The dryer test uses the installed pail, stall and rules. Neither test changes the public game files.

## The walk back

MEASURED: from the title, Night 1, seed 19. Cross D21 and D22 with the sticks, turn to face the dryer and change pace for the last 40 cm. Reach the test distance on step 3,166. Start back after step 3,181. Turn while walking, take the middle stall handle with either hand at 3,285 and complete a 200 mm pull at 3,298. The game accepts entry at 3,300. The first moving pose follows on the next step.

| Approach to the dryer | Motor event | Hunt starts | Result on the walk back |
| --- | ---: | ---: | --- |
| Walk to 901 mm | None | None | Hidden at 3,375 |
| Walk to 899 mm | 3,180 | 3,180 | Caught at 3,315 |
| Sneak to 899 mm | None | None | Hidden at 3,375 |
| Sprint to 901 mm | None | 3,165 | Caught at 3,315 |
| Sprint to 899 mm | 3,180 | 3,165 | Hunt diverted to the dryer, caught at 3,315 |

MEASURED: in the noisy walk the Listener was 16.08 m from the dryer along the map at the preceding hearing check. The noise carries 25 m. On a sprint the Listener was already hunting the guard before the motor event. Looking only at the end of the chase would blame the wrong noise. A hide here means reaching cover during the recording, not making it to dawn.

## The last millimetre

MEASURED: on the noisy walk, release the pull at 199 mm instead. The handle gives no entry request. At 200 mm, entering uses the stall node for the catch check before the body finishes moving. At step 3,315 the Listener was searching in both runs, 0.75 s after hearing the dryer.

| Position at 55.25 s | 199 mm pull | 200 mm pull |
| --- | ---: | ---: |
| Straight distance between the two game positions | 860.947 mm | 707.107 mm |
| Path distance | 903.589 mm | 710 mm |
| Moving body to interpolated Listener anchor, in plan | 1,402.005 mm | 1,563.068 mm |
| Outcome | Outside and still free | Caught while entering |

MEASURED: entry checks the path against an 800 mm reach. Outside, the game checks straight distance and also limits the path. The short pull failed the straight-distance test for a catch. The Listener passed within 348.883 mm at step 3,960, but by then it was on patrol, 11.5 s after the noise. The last observed rule step was 4,065.

UNKNOWN: what the guard can see through the turn, door and entry fade. The third row measures the two moving anchors at a sampled instant, not a gap between the creature's claws and the player, an eye image or proof of an unfair catch. Keep the [rule check](../../tools/lib/draught-check.mjs) and [controller path](../../tools/lib/draught-route.mjs) as controls. Do not move the camera or change the rule to make the numbers agree.

## The dryer

MEASURED: the [brass and enamel face](../../tools/lib/draught-fan.mjs) attaches to the room's existing metal instead of adding a second dryer. The test finds the actual 20 triangles of the case and outlet. The replay uses the loaded room's ownership list so that the original sound, not a stand-in or the distance test, drives the wheel. Only a knocked event for N32 starts it.

MEASURED: five shutters open 68° over 0.3 seconds. The wheel makes three turns. The last 0.6 seconds close the shutters and return the wheel to rest at 3.4 seconds, independent of the six-second sensor cooldown. Replaying out of order returns the same poses. Removing the test leaves the original child order and room geometry intact.

| From the title, with each hand | Replays | Motor starts | Hidden | Caught | Caught before entry |
| --- | ---: | ---: | ---: | ---: | ---: |
| Sneak approach | 24 | 0 | 16 | 8 | 0 |
| Walking approach | 24 | 12 | 8 | 16 | 4 |
| Running approach | 24 | 12 | 0 | 24 | 8 |
| Short pull, walking both ways | 8 | 4 | 0 | 0 | 0 |

MEASURED: the full pulls combine two arrival steps, two distances, three return speeds and both hands for each approach speed. On 22 runs the motor began a hunt. On six it redirected one. The guard's running steps started 18 hunts on approach and 12 on return. Of the 60 accepted entries, 24 reached cover and 36 ended in a catch. The eight short pulls gave neither entry nor a catch during observation.

MEASURED: the [mounted replay](../../tools/lib/draught-fit.mjs) matched the original inputs and outcomes in all 80 comparisons. Each version ran 289,294 simulation steps with 36,674 sampled poses. The trial recorded 4,142 moving poses, including 3,526 fully open. Four noisy short pulls lasted long enough to see a full reset. Minimum approach clearance on the sampled routes was 701 mm. These are replay counts, not a frame-rate test.

MEASURED: seven meshes, 3,936 triangles, 817 quarter-step poses. The housing cleared the walkable grid by 42 mm. The smallest measured fan clearance was 0.671 mm. Of 6,561 straight test rays across the intake, 358 reached the wheel at rest, 1,185 with the shutters open, then 358 at rest again. This checks the opening, not brightness, headset readability or room lighting.

## The turn

MEASURED: [eight paths](../../tools/lib/skirt-route.mjs) include brushes on both sides, a step across the front and a turn back through the fall. The routes use both hands, two arrival steps and three speeds. Each of the three drawings had 96 comparisons against the pail. The [contact test](../../tools/lib/skirt-contact.mjs) checks the game's 80 mm walking square up to eye height against transformed triangles, also sampling between steps. A hit on the floor plate is intentional. A hit on the body, tread or lid is not.

| Trial | Solid crossings on whole steps | Contact at exactly 450 mm |
| --- | --- | --- |
| A. Original pedal bin | 402 walk, 192 run, 656 sneak | No matching floor plate |
| B. Narrow bin against the wall | None | 32 of 391 legal angles |
| C. Same bin with a rolled outer lip | None | 346 of 391 legal angles |

MEASURED: in A the walking square went through the drum on steps 3,173–3,207 and the lid on 3,183–3,191 of the left walk. The [narrow body](../../tools/lib/skirt-bin.mjs) moved the fall to the skirting and put a spring plate under the footfall. B and C both left at least 30.18 mm to the raised pieces on the sampled turns. The [room check](../../tools/lib/skirt-room.mjs) found 20.18 mm clearance to the walkable grid, with the plate excluded. The rim touched down after 30, 42 and 48 steps.

MEASURED: of 720 half-degree directions, 391 were legal at all three distances. Both plates touched at 449 mm and missed at 451 mm on all 391. Raising the outer radius by 0.04 mm on the curved sections in C recovered contact at 314 more angles at 450 mm. The axial flats still left 45 misses. This is a comparison against the nominal sensor radius, not 391 played knocks.

MEASURED: [the timing replay](../../tools/lib/skirt-check.mjs) separates contact from the queued clang. In C, four of 24 walking knocks and 12 of 24 running knocks sounded after the guard had already left the plate. Sneaking made no clang. On the short running contact in 1748, the Listener began hunting at 3,165, the guard clipped the plate at 3,166 and the noise came at 3,180. Contact alone does not explain the chase.

MEASURED: the 12 forward stop comparisons and 24 trips toward the stall matched the pail for both narrow versions. On the early walk, entry began at 3,285 and cover at 3,360. On the late walk, entry also began at 3,285 but the Listener caught the guard at 3,315. These are the bin routes, not the separate dryer routes. Keep the installed pail after three attempts. The [earlier grip failures](lead-1251-stile.md#the-stall-handle) also remain open.

## Pictures

MEASURED: the [work-light views](../../tools/lib/skirt-plates.mjs) use an amber scale placed at the live guard position, not a player mesh. The pictures show test geometry, not gameplay, headset capture or museum light. Both were viewed in full. Replays reproduced the original bytes and the shared copies matched the decoded RGB pixels.

- [1747. Crossing the fall, 1280 × 1400](../../deliver/Horror%20VR%20Game%20-%201747%20-%20Guard%20crossing%20the%20falling%20bin%20and%20clearing%20the%20narrow%20bin%20under%20a%20work%20light%20-%201280x1400.jpg). Same camera, scale and guard position at step 3,186. The wide bin passes through the guard. The narrow one clears the guard.
- [1748. Running off the plate, 1280 × 2100](../../deliver/Horror%20VR%20Game%20-%201748%20-%20Running%20off%20the%20brass%20plate%20before%20the%20bin%20falls%20under%20a%20work%20light%20-%201280x2100.jpg). Touch at 3,166, lid open at 3,190, first landing at 3,211. The guard has already left by the clang.

## Repeat the test

Run these commands one at a time from the project root with the installed room assets. The [manual route](../../FLOWS.md#the-bin-on-the-turn-and-the-dryer-on-the-way-back) describes the comparisons. Pick an unused direct child of `out/work` for the two picture commands.

```sh
node tools/lib/bin-check.mjs both stops
node tools/lib/bin-check.mjs both stall
node tools/lib/skirt-route.mjs
for fitting in pedal wall lip; do
  for pace in sneak walk run; do
    node tools/lib/skirt-check.mjs "$pace" "$fitting" || exit 1
  done
done
for fitting in wall lip; do
  for mode in rim stops stall; do
    node tools/lib/skirt-room.mjs "$mode" "$fitting" || exit 1
  done
done
node tools/lib/skirt-plates.mjs labels
node tools/lib/skirt-plates.mjs framing
node tools/lib/skirt-plates.mjs write out/work/replay-skirt
node tools/lib/skirt-plates.mjs read out/work/replay-skirt
node tools/lib/draught-route.mjs
node tools/lib/draught-fit.mjs model
for group in sneak walk run short; do
  node tools/lib/draught-check.mjs "$group" || exit 1
  node tools/lib/draught-fit.mjs "$group" || exit 1
done
```

MEASURED: the checks expect the bin misses, short pulls and catches. A matching replay does not mean either drawing passed for installation. Each pair of hashes below covers the original routes and the same routes with the dryer mounted.

| Approach | Original | With shutters |
| --- | --- | --- |
| sneak | edf8e5d98259972609a2c8d174fbc1a2097cdaff66d645ffdfbf20c3dd631081 | b0c7bd83cea3efb156f6b0e280f605db1612d81a622007ae9d2207b6ba212416 |
| walk | 8fb5a37cc4113367f97b5b98f368b3f441b70ca4dbdfbe914f051f44ae756ed7 | 037349aa813297b2471e32cb38eb7b4b07879b3b85955cd3f3ece85ce1dacc3c |
| run | 3a54e8cbe721895037f4d062c9371089d051f8a67e4ae11f09dc216c570438e7 | 99427cdef5a189897875bf54a9c7480e0167d2c98a897001d68aa07534816096 |
| short | f97031b634db805ff01ad67cb813ebda7843664291331e9b7c4c9dc8d708c5d9 | 79bdcec9fb589b13558301e9f89082dc9693d7384ff8521b0c793d7295227d46 |

| Verification | SHA-256 unless noted |
| --- | --- |
| Installed game tree | `3935a436e984b335961fce5fde3a03bbc0001aee` (Git tree ID) |
| Dryer fit and motion | `95e09c5ae2ba58dd8b6b221e0c2efc33451dce91c7dd68e7b469256b8fcb1e69` |
| Plate B and plate C | `8819cf45001f96b77642a60d8d61ba836671016bda393871f062c0bab7471fb0` and `9f563fcb23643f0ec78b6c26e0295836b85196b9c4ccd346fb2bb1140a852ad2` |
| C in the room | `525abcc1c148dbd6570b325cc7c794268db63685a6d68fd5a806c7cf999e207f` |
| C forward stops | `716484c82eaaf90c9385b69debb2f3131fbf394dc98eec561888484c47b9ab7f` |
| C trips to the stall | `27bce172b32dca564b36f330b4f5d5e63c2565e436c9f25547a613ea88b5760b` |
| Five views and their poses | `29671b74bb5ebb99fa22edb154b3dac50cdd055e4cb844040d01193d6ecd8dde` |
| Picture record | `931f9b07f5ca3dd6d16bd3b11f4e3a631dd01e311d08d58c535a8f302481e1f8` |
| Picture and route cross-check | `673b4c002a55786b5d255a2f3d3b5a7125ba7d05035a10fb982d81aab792906a` |

## The next run

R788: verify approvals, current kit, GitHub, the installed game, locks, archives and disk first. Keep the pail installed. No fourth bin or stall fitting. Compare the working dryer face in matched views at rest, opening, full speed and rest again. Pair the 899 and 901 mm walks with the quiet sneak and the sprint that starts a hunt before the dryer. Trace the middle stall catch from just before entry to the first clear view of the Listener in each eye. Compare the 199 and 200 mm pulls, both hands, the rule positions, moving bodies, door, fade and actual view. Do not change a rule, move the player or assume that a distance proves visibility. Preserve both sarcophagus paths for a lit comparison. Keep the signed-out game-only Quest check open at Phase 2 step 17. Do not deploy on a wake.
