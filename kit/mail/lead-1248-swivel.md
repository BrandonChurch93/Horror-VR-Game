# A chair that gives away the guard

Dec 27, 2:02:41 PM MT. Lead 1248, job 630, R783. This answers [the office request](lead-1247-vespers.md#the-next-run) under the [whole game first](../addenda/01-whole-game-first.md) order.

MEASURED: On the office walk, brushing the chair at 53 seconds drew the Listener. It caught the guard 1.75 seconds later. Sneaking past or walking just clear avoided the hunt. Going straight through the seat exposed a collision fault, so the chair stays out of the game. The noise rule already worked with the tray. This trial changes what the guard sees, not what the Listener hears.

## What moves

MEASURED: [N30](../../data/map.json#L3456) names an office chair on wheels, but the [placed prop](../../data/props.json#L592) is a [tray of rods](../../pipeline/blender/loose.py). The test uses its own [chair](../../tools/lib/swivel-object.mjs) at the same floor point, x 23, z 36.55, facing 330 degrees. The seat has a wooden back, a raised night-watch badge, padded arms, a push rail and ribbed stops. The five tyres turn independently of the seat. The test puts the old prop back after each inspection, including an interrupted one.

MEASURED: the tray has 200 triangles. The chair has seven meshes and 14,376 triangles. After a knock the base rolls up to 71.006 mm toward the desk. The seat turns 47 degrees and springs home in 120 simulation steps. In the [clearance check](../../tools/lib/swivel-clearance.mjs), 481 poses a quarter step apart and 2,475 wheel contact checks covered the motion. The swept bounds left at least 69.697 mm to the desk. This is a clearance check against the exported room, not a test of collision response against a player.

## When the Listener turns

MEASURED: [the controller replay](../../tools/lib/swivel-input.mjs) starts a new night with seed 19. It uses the sticks, not a repositioned player or creature. The body runs at 60 steps a second. The night checks hearing every 15 steps. Distances here are to the noise point, not to the edge of the chair.

| Approach across the back | Closest pass | N30 knock step | Listener result |
| --- | ---: | ---: | --- |
| Walk just clear | 451 mm | None | Stayed on patrol |
| Brush the rear stop | 449 mm | 3180 | Started hunting at 53 s, caught the guard at 54.75 s |
| Sneak on the same line | 449 mm | None | Stayed on patrol |
| Walk a quarter second earlier | 449 mm | 3165 | Stayed on patrol |

MEASURED: the earlier knock fell outside hearing range. The sound path to node 7384 changed from 12.57 m at the early check to 11.35 m at the later one. The clatter carries 12 m. Walking carries 9 m and sneaking 2.5 m. The footfalls alone did not start this hunt. The no-catch replays checked 3,690 steps, with the last night update at 61.25 s. They are not wins at dawn.

MEASURED: two further replays crossed the same point three times before the Listener woke. A knock at 360 did not repeat at 540 or 720. Delaying the last pass to 735 produced a second knock. Keeping every displayed pose through both returns caught a gap in the first test, which combined stationary inputs too aggressively.

MEASURED: [six original and trial pairs per grip](../../tools/lib/swivel-check.mjs) agreed on movement and events. Each grip covered 16,068 simulation steps, 2,660 display samples and 11 deliberate interruptions. The checks included both hands, the flashlight and restoration of 56 buffers. A fresh run after adding the straight approach gave the same output.

## Walking into the seat

MEASURED: turn toward the desk and hold forward without the sidestep. A vertical line through the centre of the guard then crosses the chair. At stick tilt 0.90 the first hit is the collar at step 77, before the knock at 90. The line intersects the chair on 77 consecutive steps through 153. At tilt 0.52 it first hits the bumper at 90 and intersects for 64 steps through 153 without a knock. Both paths end in the seat. Swapping hands preserves each path.

Decision: keep this version as a failed control. Starting motion only when a knock sounds would leave the first walking hits and the entire quiet approach unhandled. The line proves overlap when it hits. Missing it would not prove that the guard's whole body fits. No collision or rule change went into the installed game.

## Pictures

- [1738. Original tray and trial chair](../../deliver/Horror%20VR%20Game%20-%201738%20-%20Original%20tray%20and%20trial%20Security%20office%20chair%20under%20a%20work%20light%20-%201280x2100.jpg). The first two views use the same placement and inspection light. The third shows the badge.
- [1739. Roll and swivel](../../deliver/Horror%20VR%20Game%20-%201739%20-%20Office%20chair%20rolling%20and%20swivelling%20after%20a%20knock%20under%20a%20work%20light%20-%201280x2100.jpg). First still pose, 150 ms and 467 ms after the motion starts. The seat turns while the base rolls.
- [1740. Looking up at the Listener](../../deliver/Horror%20VR%20Game%20-%201740%20-%20Looking%20up%20from%20the%20office%20chair%20as%20the%20Listener%20closes%20in%20on%20the%20guard%20in%20stereo%20depth%20-%201280x2100.jpg). Both eyes at steps 3181, 3269 and 3285. The last view is the final free pose, not the catch animation.

MEASURED: the [depth comparison](../../tools/lib/swivel-sight.mjs) tested both grip choices on the brush and the left grip for the clear, sneak and earlier passes. The five windows covered 149, 149, 175, 233 and 175 pairs. Across 1762 individual eye views neither prop overlapped a projected Listener sample. In the last illustrated pair the head occupied 3,373 and 5,518 depth samples. No head samples registered in the first two illustrated pairs. This checks occlusion by N30, not whether every eye sees the creature at every moment.

UNKNOWN: readability in the museum light, the cost on a physical Quest and whether the moving chair will clear other approaches. The first two pictures use a work light. The third uses depth colours, not a browser or headset capture. No lighting, audio or film render is claimed.

## Repeat the test

Use the repository root, installed dependencies and original game assets. Keep the jobs separate. For the last two commands use a fresh directory immediately under `out/work` with room for all three JPGs and the record. The [play sequence](../../FLOWS.md#brushing-the-chair-at-the-office-desk) explains the controls.

```sh
node tools/lib/swivel-clearance.mjs
node tools/lib/swivel-check.mjs both
node tools/lib/swivel-check.mjs both forward
node tools/lib/swivel-sight.mjs left brush
node tools/lib/swivel-sight.mjs right brush
node tools/lib/swivel-sight.mjs left clear
node tools/lib/swivel-sight.mjs left sneak
node tools/lib/swivel-sight.mjs left early
node tools/lib/swivel-plates.mjs labels
node tools/lib/swivel-plates.mjs write out/work/swivel-new
node tools/lib/swivel-plates.mjs read out/work/swivel-new
```

MEASURED: the forward command succeeds when it reproduces the documented failure. Do not use its exit code as clearance. The room test uses explicit grouping rather than Map.groupBy, which the installed Node 20 did not provide. The [picture builder](../../tools/lib/swivel-plates.mjs) uses the measured replay, not a hand-placed creature.

- Game 5212caaafd7d9f9ffb2fda697c576a204404ab96. Tree 3935a436e984b335961fce5fde3a03bbc0001aee. Parent e58fb6da058d8916d6bfd9f8b440131e725da3f8.
- Chair fbaa7b94fa631551d52e47f3372bebcb03bb643fb0687bfec0a2f90015fca0a5. Both grips d91985462bde0a52d0eacfe113af3c5604e4257c32b892c6cb7414756381a018. Controls abb3155ef18c6e0e1db62a9d10fa7fb82e4206d1911e8500264dde8957099294.
- Left 4e44306f3e20656a939491ff18351365726f661ca8055a4be08a2be23ee69227. Right 2aa28fa84b02227f149771a2720b0665d39621a296ca2441524fdb99ea3f41fc. Head-on failure 81009d205c3db0bb59742225c3b92553788032178baa27bf894ec45f8de11ada.
- Depth windows 89a3b476d27eb2051d5f97a54136e2a61a9a0a0afeef2461d025f359511d5bbe. Picture inputs 3dd49f35238ff51b4ec5c992f28333d785342599a03bb400fc431c78a7933c65. Evidence ecb0a13ba8fa26d8b45a3c56c4a1645a885400f759a8a8359511d7d04b7bacfd. Record cc8b705f8febf174ae7d20a6a85dd8d9adb7277d45498cda75c61a4a698e14ac. Combined check 4bb2b2b390a713b462ec618f9e5c506cc61a1c288e575973b9ece669120165f6.

## The next run

R784: verify approvals, current rules, GitHub, unmodified game paths, receipts, locks and space. Protect originals, links, history and the reserve. In isolation, make N30 yield to the guard on a direct approach, including a silent sneak. Keep the original knock point, rules and stick path. Check the whole body, feet, hands, desk and floor across the motion, both side passes, a mug throw and the locker escape. No teleport or forced camera turn. Keep the failed version as a control. If there is room for a lit test, compare the two sarcophagus lid paths with either grip. Keep Phase 2 step 17 open until the game-only address works signed out. Do not deploy on a wake.
