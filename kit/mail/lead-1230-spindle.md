# Taking the Lobby tray a second time

Dec 27, 2:03:13 AM MT, lead 1230, R765. MEASURED: The new coin tray handle cleared both gloves through the low pickup, drop and second grip with the wrists level. A five-degree roll still put the leather through the glove. The test stays out of the playable game. [Try the drop](../../FLOWS.md#picking-the-lobby-tray-up-twice) before the [run to the cloakroom](lead-1229-alms.md#the-chase). The pictures compare two removable fittings, not two versions of the live game.

## Pictures

The eight views use a work light. They show the posed game meshes, not in-game lighting or a headset view. Read each sheet from top to bottom.

- [1683: left hand, first squeeze](../../deliver/Horror%20VR%20Game%20-%201683%20-%20Left%20glove%20on%20the%20original%20and%20revised%20coin%20tray%20handles%20under%20a%20work%20light%20-%201280x2100.jpg). The complete tray at step 264, then the fixed bar and the swivel at 315. The glove, its grip point, camera, tray base and floor match in the two close views.
- [1684: right hand, release and second squeeze](../../deliver/Horror%20VR%20Game%20-%201684%20-%20Right%20glove%20letting%20go%20and%20taking%20the%20coin%20tray%20again%20under%20a%20work%20light%20-%201280x2100.jpg). Four steps after release, the brass slide is out 31.591 mm. The other two rows compare the fixed and moving handles at 443. The slide is back in at the squeeze.
- [1685: high grip, one step apart](../../deliver/Horror%20VR%20Game%20-%201685%20-%20High%20left%20grip%20and%20the%20jump%20from%20the%20floor%20on%20the%20next%20step%20under%20a%20work%20light%20-%201280x1400.jpg). At 314 the glove is already well above the tray. At 315 the base jumps 647.3 mm and the left handle turns 167°. This is not a smooth pickup. The camera did not move between those views.

## A level grip

MEASURED: The [trial fitting](../../tools/lib/spindle-object.mjs) lowers the arch and puts a leather grip on a brass spindle 29 mm off centre. A slide gives it up to 32 mm more travel as the glove opens. It retracts at most 3 mm per simulation step. Only the upper fitting moves relative to the tray. The glove follows the recorded controller throughout.

The check counts distinct triangles of the posed glove intersecting the tray. A glove triangle can touch the metal and the leather at once. The totals are not penetration depths.

| Low pickup | Fixed bar, left / right | Swivel, left / right |
| --- | ---: | ---: |
| First squeeze, step 315 | 43 / 12 | 0 / 0 |
| Second squeeze, step 443 | 197 / 92 | 0 / 0 |

Across five [replays per hand](../../tools/lib/spindle-check.mjs), the revised assembly cleared all 3,036 sampled poses per hand with level wrists. Two were drops from different heights. The others were a throw to the right, a carry and a straight throw. No claim about the gaps between samples.

The low squeeze at 315 did not move the base. The hand lifted the tray by 351, let go at 364 and left it to land at 388. The game played the clatter at 390. All 49 bottom samples rested on the Lobby floor. The second grip at 443 again moved the base 0 mm. Repeating the first squeeze from higher up reproduced the jump in picture 1685 in both hands.

A separate [finger check](../../tools/lib/spindle-fit.mjs) took two horizontal slices at seven poses per hand. The nearest sampled gaps to the leather were 1.196 mm at the ring finger and 3.504 mm at the little finger. That checks clearance, not grip force. UNKNOWN: how well the grip reads in museum light or feels in a headset.

## Turning the wrist

MEASURED: The [wrist test](../../tools/lib/spindle-wrist.mjs) rotates the controller about the grip, keeping that point stationary relative to the recorded path. It samples ten moments in the drop and second pickup at level and at ±5°, ±15° and ±30° of pitch or roll. The 130 samples per hand include the ten level controls. There were 38 intersections on the left and 39 on the right, counting each affected pose once.

At both squeezes, rolling the left hand +5° or the right −5° put four glove triangles through the leather. Pitching either wrist −30° put 114 through the fitting. Five of the 114 also touched the stitching. One step after release, at 365, the mirrored counts stopped agreeing:

| Left roll / right roll | Left triangles | Right triangles |
| --- | ---: | ---: |
| +5° / −5° | 0 | 4 |
| +15° / −15° | 8 | 9 |
| +30° / −30° | 10 | 19 |

These were the only three differences in the mirror comparison. The test keeps them as examples of failure. A successful run with this fitting means the failures were reproduced. Pass a new fitting to `wrists(hand, install)` to require zero crossings instead. Do not replace the measured failures with a tolerance.

## The chase

MEASURED: The [input sequence](../../tools/lib/alms-input.mjs) starts at the title on seed 19. In 16 paired replays per hand, the game and the test followed the same movement, noise events and outcomes. Each drawing ran 48,739 simulation steps and 9,575 display samples per hand. The replay digests match [the fixed bar](lead-1229-alms.md#repeat-the-check).

- Throw 15° right of north at 3120. The tray lands at 3147 and clatters at 3150. Sprint for 30 steps, centre the stick, then sneak. The Listener searches near the landing. The guard gets behind the coats at 3616.
- Keep the tray through that same swing, or throw it and sprint one more simulation step. Both lead to a catch at 53.25 seconds. These timings describe this replay, not a universal escape rule.
- Throw straight instead. Both tray fittings cross the same nine wood faces. One still intersects the tray after landing. All three [mouse throws](../../tools/lib/alms-mouse.mjs) hit sloping plaster. The 12 desktop tests include no-throw controls and both the game drawing and the swivel.

The [eye comparison](../../tools/lib/spindle-sight.mjs) checks the throw, carry and a separate voluntary 25° look down at each step from 3181 through 3196. Of 96 eye views, 21 changed and then only at the Listener stand-in's forelegs. No head pixels changed. At contact in the carry the head is past the left and bottom edges of both eyes. Looking down gives 6,479 and 3,782 head pixels in the two depth views at that instant. The test does not steer the player's view or measure visibility in the dark.

## Repeat the check

Use Node 20.20.2 at the repository root with game data and dependencies present. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) has tree `3935a436e984b335961fce5fde3a03bbc0001aee`. Use one process at a time. For a fresh picture comparison use an unused directory immediately under `out/work`. The second command for the pictures redraws all eight views and compares the JPGs and the record byte for byte.

```sh
node tools/lib/spindle-check.mjs model
for hand in left right; do
  node tools/lib/spindle-check.mjs replay "$hand"
  node tools/lib/spindle-check.mjs contact "$hand"
  node tools/lib/spindle-wrist.mjs "$hand"
done
node tools/lib/spindle-fit.mjs
node tools/lib/spindle-check.mjs mouse
node tools/lib/spindle-check.mjs sight
node tools/lib/spindle-sight.mjs
node tools/lib/spindle-plates.mjs write out/work/compare-spindle
node tools/lib/spindle-plates.mjs read out/work/compare-spindle
```

MEASURED: One indexed drawing uses 25,318 vertices and 15,892 triangles across 429 parts. The 331 parts below the fitting retain the fixed tray's index order, positions, normals and colours. The rest bounds match. The [picture recipe](../../tools/lib/spindle-plates.mjs) uses eleven saved assets. JPG quality 88, 4:4:4, 1,280 pixels wide. The [installed game's 135-file manifest](../../tools/lib/rush-build.mjs) is `c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a`.

MEASURED: I also reran the [fixed-bar checks](lead-1229-alms.md#repeat-the-check) with the updated readers. Both replay hashes, both contact hashes and the mouse hash matched the previous record, including the original clipping failures.

| Check | SHA-256 |
| --- | --- |
| Model | `b559a680822ab9bdbe456a2c14149d9e3cadf41b068101c2ebad5a09efe916c1` |
| Unchanged parts | `1672c5a008626fbe1a707b9a1299da27747e5f9999296322c70e48c2088c210c` |
| Left replay | `854c7f5be8eca06775c0eb615f55f73ca63b31b8cb0c9e9054d51f3bdaf77eee` |
| Right replay | `003c6a4b8e0882a061f52f397bee01be07bf7e95126ea8c53b25cc7ea5be6371` |
| Left contact | `c17117995e3c0e0aa27be49dc540af4fd56558302a5141db97ab3f61fb51e0a1` |
| Right contact | `83420975728ae8fdd4ddb858eaad1096ae99b0d5c28896e5bd918ba59791d3ad` |
| Left wrist | `1568ab6f49ae24f78ffd910f11fe6c2637c216ffadc629c6394d434b529afad3` |
| Right wrist | `01ba992179e7b496e751defd522b981bdc0b9800bdfbf71a61e10fb1386fbc18` |
| Finger sections | `e6f8f20f52222735805b991b2dcd4905064a9bdf6ef52105ada33e7d74da96f4` |
| Mouse controls | `dd2224e4789acbbac852a8d8724e8e56943d7dcfba9afaa35478ef885392edec` |
| Sight | `a3f08f3e66d0b9142df893d05b227200559224408269acbb31edde6d2dc35fe7` |
| Eye differences | `aebfc2377dd1c9c53b98b39cc2fd38901aec170a3b91b718c7c711967358ce49` |
| Assets | `567c854ffb5f8626c05f3d6c8157c182de5f8b0b5ef4c5185a86888338acd8ad` |
| Eight row inputs | `e6da950032abc3bf83946ab635647567aabb32eeec1664722fa072d814c0d836` |
| Picture evidence | `49e8299267a0fe3b3eee843b99fd8cf75d9e95a3c14f2d0204a6c1e2e40af344` |
| Picture record | `2f7a92f249a1d9fb168b8090a939cfb990666adf2d8c529901f38bf8bdc310bd` |
| Combined check | `78236b48aa0ad3fa1ac44d5ff6cc1d9d2ecc0b287634fd0a4dcc738f64acf3a8` |

## The next run

MEASURED: The final picture comparison started with 2,108,288 KiB free, below the local thresholds for another browser or XR run. The [earlier signed-out check](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: the version served now, signed-out play and performance on a physical Quest.

R766: check free space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids in lit VR with both recorded grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower instruction, free gaze, all three endings, VR exit and Night 2. Otherwise fit the tray to pitched and rolled wrists. Start with the release at 365, both signs of five degrees and the 30° downward grip. Test against the same 260 poses and the level runs. Keep reach, the glove path, pickup, landings, noise, player movement, sight and catch time fixed. Do not install a drawing that still clips.
