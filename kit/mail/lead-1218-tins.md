# Throwing the paint tins buys time at the spray booth

Dec 26, 7:46:37 PM MT, lead 1218, R753. MEASURED: In the Workshop replay, the guard walked for a quarter second on the way to the spray booth. Throwing the paint tins through the doors drew the Listener away long enough to hide. Carrying them on the same route led to a catch at 62.75 seconds. The same thing happened with either hand. Running the whole way got the guard caught even after the throw.

This is a [playtest route](../../FLOWS.md#a-diversion-at-the-workshop-doors) and a separate drawing of the [Workshop tins](../../data/map.json#L3242). The [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) uses the same rules but still shows a tray of rods. I changed no patrol, hearing distance or movement speed.

## Pictures

Read the rows from top to bottom. The first two sheets use inspection cameras and a work light. The last uses the guard's head pose and the depth of each surface, not night lighting. None is a headset recording.

- [1641: the same spot on the floor](../../deliver/Horror%20VR%20Game%20-%201641%20-%20Workshop%20tray%20and%20trial%20paint%20tins%20at%20the%20left%20grip%20under%20a%20work%20light%20-%201280x2100.jpg). The installed tray and the new stack share the same camera and floor point at step 970. Below, the left glove takes the wooden handle. The base stays on the floor but the glove goes through the handle.
- [1642: the flight through the doors](../../deliver/Horror%20VR%20Game%20-%201642%20-%20Throwing%20the%20paint%20tins%20through%20the%20Workshop%20doors%20under%20a%20work%20light%20-%201280x2100.jpg). One step after release, the hand is clear. At the next pictured instant the stack is 61 mm up, then its foot rests on the corridor floor. The last two views share a camera. The west door is the close one.
- [1643: where the Listener goes](../../deliver/Horror%20VR%20Game%20-%201643%20-%20Listener%20stand-in%20after%20the%20throw%20and%20at%20the%20catch%20with%20the%20tins%20still%20held%20in%20stereo%20depth%20-%201280x2100.jpg). At 61 seconds, the stand-in follows the clatter after the throw and stays on patrol after the same swing with a closed grip. At 62.75 seconds the carried stack is still in the guard's hand when the Listener catches up from low on the left. Both eyes have a view of the head and both ears but neither has a view of the jaw.

## What the Listener hears

MEASURED: On Night 1, seed 1, the [controller replay](../../tools/lib/tins-input.mjs) starts from the title. After the pickup the guard waits for the patrol, swings, turns back and heads for the hanging strips. The left stick controls movement regardless of which hand holds the tins. The two inputs in each pair differ only in the grip. The guard's motion agrees up to the earlier ending.

The release at step 3580 sent the stack through the Workshop doors at 7.35459 m/s. It landed at 3614 and made one clatter on the rules update at 3615, or 60.25 seconds. The [banging window](../../data/map.json#L3099) was masking sound. The landing was 5.37 m away by the game's paths, inside the reduced 6 m hearing distance. The Listener went to the landing rather than the player. It started searching at 3675. The closed grip produced no landing sound.

On the way to the booth the guard briefly pushed the stick from a sneak to a walk for 15 movement steps, 3736 through 3750. At the footfall, the Listener was 4.914 m away after the throw, outside the masked walking range of 4.5 m. With the tins still in the glove it was 2.736 m away and heard the guard. The [range check](../../tools/lib/tins-check.mjs) counts the partly travelled path at both ends before the Listener moves. These are rules events, not measurements of the soundtrack.

| Approach after the swing | Throw | Keep hold |
| --- | --- | --- |
| Sneak all the way | Hidden at step 4291 | Hidden at step 4291 |
| Walk briefly from 3721 | Hidden at step 4276 | Caught at 62.75 s |
| Walk briefly from 3736 | Hidden at step 4276 | Caught at 62.75 s |
| Walk briefly from 3751 | Hidden at step 4276 | Caught at 63 s |
| Walk all the way | Caught at 62.5 s | Caught at 62.5 s |
| Sprint | Caught at 61.5 s | Caught at 61.5 s |

The later footfall at 3765 was audible even after the throw, at 4.352 m. The Listener hunted the guard again, but the guard still reached cover. In the pictured throw, the guard slid the strips at 4191, began entering at 4201 and remained hidden through the last sample at 4493. Hiding here does not mean the night was won.

Timing mattered on the throw as well. A separate release half a second earlier at 3550 reached the same floor point while the Listener was 6.23 m away. It stayed on patrol. Both quiet approaches in that pair reached cover at 4261.

## What still clips

MEASURED: The [new model](../../tools/lib/tins-object.mjs) is one mesh with two tins, stamped wrappers, paint spills, a metal bail and a wooden grip. It has 15,254 vertices and 15,972 triangles. It uses the original 337.7 mm height and follows only the N7 copy. The [route](../../tools/lib/tins-route.mjs) reads the real Workshop, Service corridor, flashlight, tray and door geometry.

The [recorded inputs](../../tools/lib/floor-inputs.json) lifted the stack to a high grip. The first drawn pickup at 1030 was 646.442 mm above the floor. The original still drop released at 1050, landed at 1075 and made one clatter at 1080. The Listener was asleep. On a separate stooping approach the hand reached the floor point before squeezing. At 1021 the base had moved 0 mm. That difference came from the input, not a pickup fix.

The [contact check](../../tools/lib/tins-contact.mjs) found the first glove intersection at 1016, before pickup. At 1021, 233 left glove triangles and 39 right glove triangles intersected the handle assembly. At release, 28 left and 75 right still touched it. Both were clear at 3581. All 35 swept bounds on the throw cleared the room and door faces. The minimum horizontal gap to the west door bound was 55.853 mm. All 184 bottom vertex samples had floor under them at the landing.

On the separate quiet carry, the [booth test](../../tools/lib/tins-booth.mjs) measured contact with the steel at every step from the approach turn. Counts are draws with intersecting triangles, not numbers of collisions. The comparison separates free movement from the automatic entry under the fade.

| Hand and input | Tray before entry | Tins before entry | Tray during entry | Tins during entry |
| --- | ---: | ---: | ---: | ---: |
| Left, original | 58 | 41 | 12 | 8 |
| Right, original | 32 | 27 | 12 | 8 |
| Left, shorter | 0 | 0 | 17 | 9 |
| Right, shorter | 0 | 0 | 17 | 9 |

Drawing the hand in left a 135 mm gap at the first press, within the existing 140 mm reach. Both hands still gave one slide and the same entry. The shorter reach avoided the steel outside but not on the way in. Neither prop touched the steel on the 218 hidden draws. This is a different input, not a reason to change the player's reach.

## Repeat the check

Use Node 20.20.2 in the repository root with the existing dependencies and game data. Run one command at a time under the disk guard. Use a fresh directory under out/work for the write, then the same directory for the read.

```sh
node tools/lib/tins-check.mjs left
node tools/lib/tins-check.mjs right
node tools/lib/tins-contact.mjs left
node tools/lib/tins-contact.mjs right
node tools/lib/tins-booth.mjs
node tools/lib/tins-booth.mjs entry
node tools/lib/tins-plates.mjs labels
node tools/lib/tins-plates.mjs write out/work/compare-tins
node tools/lib/tins-plates.mjs read out/work/compare-tins
```

MEASURED: The 16 pairs covered 20,970 sampled draws and 119,796 movement steps at 60 Hz, counted once per input, not twice for the two drawings. For every input the tray and the tins matched on movements, sounds, rule changes, grip and ending. Other copies, hand bones and actor poses matched. Removing the trial restored the tray. These checks do not measure rendering speed. All nine [picture rows](../../tools/lib/tins-plates.mjs) rebuilt to identical files and the delivered copies matched the decoded RGB.

| Check | SHA-256 |
| --- | --- |
| Mesh description | `7b92b21d3d4fd54ddbc13ddec95bc54520655d3c8a97c23864904199e97ea93f` |
| Left replay | `2ea7e6f21deb738ec76b99814b40fb8a97b55b1c466e74da9d082aff42276e29` |
| Right replay | `01655ae0b377544b2eee85929fdf2a53d1402dbef4e49970f0f636fe82dc4dee` |
| Left clearance | `cd478f29011f5a6c938b821a92c4c2a840fde8ce315c9ffe9d956158bac0303e` |
| Right clearance | `524e025c0f2b0d0a0dbc09ab82fa2728a84a9351d161b4056c745a6389fd9568` |
| Booth samples | `7824238a318363def62a1640709a7ad001ed160195a14690846a853fa8e52328` |
| Full entry | `7cc05a62417df6cc9a875e35cccb13a8c026edbd873a4d1a0481489c7fe60b1c` |
| Picture record | `7944d512fd2ae3f0621f1db9357779c2cd00494275e073f4752d02c2cafbfc5a` |

## The next run

MEASURED: The final picture check started with 2,107,836 KiB free, below the browser and XR limits. The [earlier signed-out check](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: the revision served now, signed-out access on Quest, actual night visibility and comfort.

R754: check space first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids together with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise take the Workshop escape past the spray booth entry. Look back at the Listener from cover, test a fresh push to leave and compare a sprint with a quiet exit toward the banging window. Start at the title, keep the throw and the carried control, and follow the real patrol. Keep the glove, booth steel and missing jaw open. Do not install from work lights or depth alone.
