# Tilting the coin tray without moving the glove

Dec 27, 2:38:06 AM MT, lead 1231, R766. MEASURED: The old swivel crossed the glove in 77 of 260 wrist poses. The new joint cleared all 260 and both longer sweeps. It still moves too abruptly to put in the game. This is a test of the Lobby donation tray, N29. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the same stand-in. The game decides when the prop is picked up, released and heard.

## Pictures

MEASURED: Nine views of the recorded poses under a work light. Read each picture from top to bottom. These are inspection cameras, not what the player sees under the museum lights. Neither fitting is installed.

- [1686: left hand tilted 30° down](../../deliver/Horror%20VR%20Game%20-%201686%20-%20Left%20wrist%20tilted%20down%20on%20the%20swivel%20and%20jointed%20tray%20grips%20under%20a%20work%20light%20-%201280x2100.jpg). The complete tray, then the same squeeze at step 315. On the old swivel the handle crosses 114 triangles of the glove. The new handle turns with the hand. The tray and the glove have not moved between the two close views.
- [1687: right wrist rolled 5°](../../deliver/Horror%20VR%20Game%20-%201687%20-%20Right%20wrist%20rolled%20five%20degrees%20as%20the%20tray%20leaves%20the%20glove%20under%20a%20work%20light%20-%201280x2100.jpg). One step after release, the leather of the old handle still cuts through four glove triangles. The middle view shows the new joint at the same instant. The last view shows the glove moving away three steps later.
- [1688: right wrist rolled 30°](../../deliver/Horror%20VR%20Game%20-%201688%20-%20Coin%20tray%20landing%20and%20rising%20again%20with%20a%20thirty%20degree%20wrist%20roll%20under%20a%20work%20light%20-%201280x2100.jpg). First contact with the Lobby floor at 388, the second squeeze at 443 and the lift at 475. The tray stays on the floor until the hand lifts it. This is a low pickup, not the high reach that still causes a jump.

## The wrist test

MEASURED: The [old swivel](lead-1230-spindle.md#turning-the-wrist) could follow a level hand but not the tilt of the palm. The [new fitting](../../tools/lib/gimbal-object.mjs) joins the arch to the handle with a brass tube and a ball at either end. While held, the handle takes its orientation from the glove. In flight it stops following the wrist. The grip can slide away from the widening cuff as the hand pulls free.

The test counts distinct glove triangles that intersect any part of the tray. A triangle can touch both leather and metal. It is counted once, not twice. These are contact counts, not penetration depths.

| Poses with an intersection | Left | Right |
| --- | ---: | ---: |
| Old swivel, original samples | 38 / 130 | 39 / 130 |
| Joint with 52 mm slide, original samples | 0 / 130 | 0 / 130 |
| Joint with revised slide, original samples | 0 / 130 | 0 / 130 |
| Revised slide, longer sweep | 0 / 1,911 | 0 / 1,911 |

The [original test](../../tools/lib/spindle-wrist.mjs) takes ten samples at each of thirteen orientations: level and ±5°, ±15° and ±30° of pitch or roll. The [longer sweep](../../tools/lib/gimbal-check.mjs) uses 147 displayed poses per orientation between 292 and 451. It does not invent poses inside input packets. The two tests overlap and should not be added as a count of unique poses.

The short slide passed all ten original samples but failed between them. At −30° pitch on the right, 62 triangles crossed at step 370. At −30° roll on the right, 52 crossed at 369 and nine at 370. At 442 the short slide still stood out 22 mm on that roll and snapped home on the squeeze. The test keeps all three crossings and the 22 mm gap as failure controls.

The revised slide allows 95 mm of travel. At release the measured peaks on those two paths were 71.414 mm and 91.153 mm, respectively. The spring retracts at most 3 mm per simulation step on its own. At rest, pressure from the returning palm and movement past the cuff taper can also compress it. Both are measured in the same orientation so rotation alone cannot push the spring. The handle was seated before the squeeze. The check also reads back both ball centres, the piston ends, normals and bounds, so a missing or detached grip cannot pass on clearance alone.

MEASURED: At level, during the downward tilt and with opposite five-degree rolls, [two cuts through the glove](../../tools/lib/spindle-fit.mjs) gave closest sampled gaps of 1.196 mm at the ring finger and 3.504 mm at the little finger. The test takes seven poses for each hand at each setting. It does not measure force or how secure the grip feels.

## Turning during the throw

MEASURED: The [moving test](../../tools/lib/gimbal-motion.mjs) changes pitch and roll together. It checks every simulation step from 264 to 475 on the drop and 3085 to 3147 on the throw. The two hands cleared all 550 samples. The grip path, position of the tray, movement of the guard, rule events and results matched the corresponding level runs.

| Route / hand | Samples in moving interval | Peak extension (mm) | Largest grip movement (mm) | Step |
| --- | ---: | ---: | ---: | ---: |
| drop / left | 212 | 70.796 | 55.424 | 300 |
| drop / right | 212 | 55.902 | 32.143 | 429 |
| dash / left | 63 | 56.97 | 43.07 | 300 |
| dash / right | 63 | 39.428 | 39.428 | 3120 |

The movement columns cover each entire replay, including the approach before the swing. Movement is relative to the tray between sampled poses. The grip can still move abruptly as the hand approaches. The separate high reach still jumps 647.3 mm at 315. The left fitting turns 167° there. These are reasons not to install the trial, even though the contact tests pass.

## The chase

MEASURED: The [controller replay](../../tools/lib/alms-input.mjs) starts at the title on seed 19. Sixteen paired runs per hand compare the installed prop and the new drawing: 48,739 simulation steps and 9,575 display samples per drawing per hand. Five routes per hand also compare contact with the fixed tray, the floor and the room. With level wrists the new fitting cleared 3,036 displayed poses per hand.

- Grip low at 315, lift by 351, let go at 364. The tray lands at 388 and clatters at 390. All 49 base samples are on the Lobby floor at rest. Neither low squeeze shifts the tray.
- Throw 15° right of north at 3120. The tray lands at 3147 and clatters at 3150. Sprint for 30 steps, centre the stick, then sneak. The Listener searches near the landing. The guard hides in the coats at 3616.
- Carry the tray through the same swing or sprint one step longer after throwing. The Listener catches the guard at 53.25 seconds in both runs. This only describes this route and seed.
- Throw straight instead. The tray still crosses nine wood faces. The three [mouse throws](../../tools/lib/alms-mouse.mjs) still reach sloping plaster. The twelve desktop runs include both drawings and no-throw controls.

MEASURED: The [stereo depth test](../../tools/lib/spindle-sight.mjs) compares the new fitting against the fixed tray in 96 eye views on the left-hand route. The outlines in the scene changed in 50 views. The Listener itself gained or lost pixels in 21 views: 14 on the throw, four on the carry and three on the downward glance. All those differences were on its forelegs (`front0` and `front1`). No head pixels changed.

At the catch on the carry the head is past the left and bottom edges of both eyes. Looking down 25° voluntarily puts 6,479 and 3,782 head pixels in the two views without changing the catch. This is not a test of darkness. Never force that look.

## Repeat the check

Use Node 20.20.2 at the repository root with the game data and dependencies present. Run one process at a time. The first group repeats the swivel control. The last two commands use a fresh folder immediately under `out/work` and compare two independent draws of all nine views.

```sh
node tools/lib/spindle-check.mjs model
node tools/lib/spindle-fit.mjs
node tools/lib/spindle-sight.mjs
for hand in left right; do
  node tools/lib/spindle-wrist.mjs "$hand"
done
node tools/lib/gimbal-check.mjs model
for hand in left right; do
  for task in wrist sweep replay contact; do
    node tools/lib/gimbal-check.mjs "$task" "$hand"
  done
  node tools/lib/gimbal-motion.mjs drop "$hand"
  node tools/lib/gimbal-motion.mjs dash "$hand"
done
for task in fit release mouse eyes; do
  node tools/lib/gimbal-check.mjs "$task"
done
node tools/lib/gimbal-plates.mjs write out/work/compare-gimbal
node tools/lib/gimbal-plates.mjs read out/work/compare-gimbal
```

MEASURED: One indexed mesh has 25,740 vertices, 16,724 triangles and 422 parts. The 331 parts below the fitting retain their indices, positions, normals and colours. The earlier swivel model, finger sections, both wrist controls and stereo differences reproduce the [earlier digests](lead-1230-spindle.md#repeat-the-check). The [picture recipe](../../tools/lib/gimbal-plates.mjs) uses eleven saved assets. JPG quality 88 with 4:4:4 sampling, 1,280 × 2,100. Game tree `3935a436e984b335961fce5fde3a03bbc0001aee`. The [game manifest](../../tools/lib/rush-build.mjs) is `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a`.

| Check | SHA-256 |
| --- | --- |
| Model | `54bd4125d1ac8f6f5813844bd27af21b9e69bba48818ec87f9b1f04b486b6a7f` |
| Unchanged parts | `1672c5a008626fbe1a707b9a1299da27747e5f9999296322c70e48c2088c210c` |
| Left replay | `854c7f5be8eca06775c0eb615f55f73ca63b31b8cb0c9e9054d51f3bdaf77eee` |
| Right replay | `003c6a4b8e0882a061f52f397bee01be07bf7e95126ea8c53b25cc7ea5be6371` |
| Outcomes | `cf59860ef64cfe25c298afe93cf27c274c30598ad1cc2064c40949c09d95ec8b` |
| Left contact | `6c20da5ff17b43de8594d64f337f397878d1e658f15ccb7931d3ade347d514db` |
| Right contact | `878dee5319d91f689cc118ef191a52a76872909858714860f275722c4f33df13` |
| Left wrist | `5118f5e823ee30c0705e44613f044bda3be9d6a8ce2b09d62de610dbaccceb23` |
| Right wrist | `4e0085a6298e0ab183bb3e670fdcfed6bf4de1ee8ebc3f1c7467c342c9519fa4` |
| Left sweep | `e69365a9bc8ccb4b16f9baae85f36f53cf9a8aa4adb2b6286d41e1a2e73824b9` |
| Right sweep | `f1eb4dd5e30efcf0b28e01d72334b9a18f3515a69346baf9f7ed584643284c47` |
| Short and long slide | `be018dbfeca65e8b0911b8d7b8a062fef78ada1928e32485539a78ebc3584163` |
| drop / left | `0ced83eb2f4f00753cb0e064b73a60de3478fd3d86f1143d262952caaecac7ad` |
| drop / right | `3ad39285b9460d21bf2efee6f6a2eada815c4fbf7cbabb3fef7333fa74142607` |
| dash / left | `d47bdc54bd9eefc63610c2fa65e6df129d0e128599b66d60732367b7f0865485` |
| dash / right | `1ed197e509cf87b6c9186168ed57d817601baf8c8c133fb72c0e4cded91dbd2f` |
| Finger sections, three sets | `d6d4340dd18808dea76d2aa0918056dfd3e4a832381f6cc2153ab85730d9725a` |
| Mouse controls | `aa885d31e4ccd917603986867285069e63006feb355a3692ec6e59cb8c82753f` |
| Sight | `40a90b36d2edd73d79bf93fe957a4fcb38989a1b5ae4660a982d2b87c4e06dd1` |
| Eye differences | `bcb3851f37b3537c1a97aac756f740b9da58afc8c910cf5a83caf0a81d285a37` |
| Assets | `567c854ffb5f8626c05f3d6c8157c182de5f8b0b5ef4c5185a86888338acd8ad` |
| Nine row inputs | `daeb7df56c224a21052435b5c17abf31c490af59adde15cfce86d8afbafaa4de` |
| Picture evidence | `4615fe3d8cfef924393ffea72d328540b316767ca78808e5f0f34ce8cabaf3ee` |
| Picture record | `181e8e9bdb161c90e3a2d56a85da177e41defefc212b0f364766b1995f5e1cc2` |
| Combined check | `70362d170e3ac96556e13f0a6ccdc1b9a710b5af33f6aebb04e93001a6c19196` |

## The next run

MEASURED: The final picture check started with 2,107,824 KiB free, below the local browser and XR thresholds. The [earlier signed-out test](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: current hosted version, signed-out play, the moving grip under museum lighting and comfort on a physical Quest.

R767: check free space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower instruction, free gaze, three endings, VR exit and Night 2. Otherwise build the Lobby brochure stand at N28, still using the shared clatter model. Test a sprint that tips it and a near miss on the way to the cloakroom. Compare when the Listener turns, where the guard can hide and what both eyes see. Check the moving stand against the floor, the wall and the player. Keep noise, reach, speed and patrols unchanged. Leave the tray and tent warning out of the game pending lit tests.
