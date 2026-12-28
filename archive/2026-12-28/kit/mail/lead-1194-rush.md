# The Listener at the sarcophagus

Horror VR Game · R729 · Dec 26, 7:09:03 AM MT · rough creature and hiding work

MEASURED: The Listener starts behind the guard. The shut lid blocks it as it enters both eyes. The left-grip trial shows part of the ear and body at 117 ms instead of the first sliver of ear at 183 ms. In the model, the opposite hinge covers part of the foreleg and hits the table if folded flat. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still uses the shut lid for this catch. The trial is separate. No site update or new film render.

## Pictures

Each row is the player's view at game brightness. The left eye is on the left. Each eye is 640 × 640, recorded in a Quest 3 emulation. These are stand-ins, not approved final creatures.

- [1563 · Same instant, two lids](../../deliver/Horror%20VR%20Game%20-%201563%20-%20Listener%20stand-in%20at%20the%20shut%20and%20open%20sarcophagus%20in%20emulated%20VR%20-%201280x1400.jpg). At 200 ms after contact, the shut lid fills most of both eyes in the game. In the bottom row, the trial exposes more of the ears and pale head along the lower edge. The flashlight, headset pose, fade and Listener are the same.
- [1564 · First glimpse](../../deliver/Horror%20VR%20Game%20-%201564%20-%20First%20glimpse%20of%20the%20Listener%20stand-in%20in%20the%20open%20lid%20trial%20in%20emulated%20VR%20-%201280x2100.jpg). Look for a pink ear at the bottom right of each eye at 117 ms. The pale head starts to rise into view at 167 ms and shows more at 183 ms. The player retains control of the view.
- [1565 · The lunge](../../deliver/Horror%20VR%20Game%20-%201565%20-%20Listener%20stand-in%20lunging%20at%20the%20guard%20in%20the%20open%20lid%20trial%20in%20emulated%20VR%20-%201280x2100.jpg). The pale head and red jaw fill the view at 367 ms, 700 ms and the last instant before black. This is the same left-grip test. The light stays on.
- [1566 · How the guard got there](../../deliver/Horror%20VR%20Game%20-%201566%20-%20Sprint%20from%20the%20case%20and%20left%20grip%20on%20the%20upright%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg). In the installed game the guard turns past the glass case, grips the yellow edge with the left glove and pulls 200 mm. The edge turns green. All three rows precede the catch.

MEASURED: the [picture check](../../tools/lib/rush-stills.mjs) rebuilt all eleven rows from the stored live buffers. All four JPGs matched byte for byte. The copies used for delivery matched the four originals in decoded RGB.

## The sprint

[Run from the repaired glass case](../../FLOWS.md#sprinting-from-the-glass-case-to-the-upright-sarcophagus) on seed 7, with the right hand holding the flashlight. On the recorded sprint the grip instruction first appears at body step 38,381. It appears on 19 logged displays. The left pull requests entry once at 38,438. Entry starts at 38,446. The Listener catches the guard 15 steps later at 38,461. The guard never finishes hiding.

MEASURED: the two [browser visits](../../tools/lib/rush-run.mjs) produced the same 1,027 input and state records, right through the next night. Each contains 30 saved stereo views and 105 image reads, including diagnostic redraws. All 49 reads outside the visible catch matched exactly. Of all reads, 49 matched and 56 changed. The latter include the room with the creature omitted, so a change between builds is not by itself evidence of a visible enemy.

The [extra samples](../../tools/lib/rush-live.mjs) split one six-step input with both controllers at rest into six single steps after contact. They add views at +7 through +11, not time to the night. At +12 the stored wrist history covers four steps instead of six. The [route check](../../tools/lib/rush-route.mjs) recomputes each interval and verifies zero travel, zero velocity and no throw. The largest difference in fade fraction at an old sample was 1.1102230246251565e-16. All 85 image reads from the prior 25 samples reproduced exactly.

MEASURED: the last nonblack view was +84. Both eyes were black at +85, +145 and +179. Title state began at +180, with the fade out of black complete at +240. The report read “Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed.” A fresh trigger started Night 2 on seed 8 and reached step 15. The [sneak and flashlight outcomes](lead-1192-ledge.md#the-three-routes) are previous recordings, not new runs.

## Why the first view is empty

MEASURED: the [fixed-step replay](../../tools/lib/rush-replay.mjs) followed all 38,461 body steps, then projected the actual stand-in at 85 catch poses for each eye. The bearing at contact was −160.935654° from the headset. Nothing projects into either eye from contact to +6. Opening the lid cannot reveal a pursuer behind you. The headset was not turned toward the creature.

- At +7 the shut front blocks all 3,185 / 3,594 projected pixel centres. It continues to block every one through +10. These counts and all pairs in this note are left / right.
- At +11 only the edge of one ear clears the lid: 98 / 91 centres. At +12 the lid still hides 42,533 / 42,664 of 49,841 / 49,872. The first clear head appears then.
- With the original backed lid held open on the left, the first unobstructed ear and body appear at +7, head at +10 and jaw at +17 in the [depth model](../../tools/lib/rush-depth.mjs). The lining still blocks some rays. No previously clear centre is lost at any pose on that side.

The fade is a separate question. At +7 it is still 55.6% dark and at +12 it is 27.8% dark. The [game's lunge](../../src/game/game.js#L155) keeps the beam on for the Listener. The Statue's flicker is not part of this catch. Neither the grip instruction nor the hiding mask was drawn over the sampled lunge.

## What the browser drew

MEASURED: for each build the [two-eye check](../../tools/lib/rush-eyes.mjs) holds the pose, removes only the Listener, restores it and verifies the original image byte for byte. The first two image columns below count any RGB change across the whole eye. The last two count only unobstructed centres on the model where the absolute change in the sum of the three colour channels exceeded nine. Times are rounded from 60 simulation steps per second, not a measured headset frame rate.

| Step | ms | Fade | Shut, RGB | Open, RGB | Shut, stronger | Open, stronger |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| +0 | 0 | 94.4% | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +1 | 17 | 88.9% | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +6 | 100 | 61.1% | 0 / 0 | 402 / 388 | 0 / 0 | 0 / 0 |
| +7 | 117 | 55.6% | 0 / 0 | 6,513 / 6,669 | 0 / 0 | 3,115 / 3,309 |
| +8 | 133 | 50% | 0 / 0 | 19,756 / 20,379 | 0 / 0 | 14,761 / 15,960 |
| +9 | 150 | 44.4% | 0 / 0 | 29,385 / 28,875 | 0 / 0 | 23,516 / 24,400 |
| +10 | 167 | 38.9% | 0 / 0 | 38,062 / 38,716 | 0 / 0 | 31,765 / 33,844 |
| +11 | 183 | 33.3% | 107 / 82 | 43,111 / 42,887 | 98 / 75 | 40,382 / 40,708 |
| +12 | 200 | 27.8% | 6,081 / 5,311 | 38,472 / 36,092 | 5,654 / 5,180 | 34,811 / 34,168 |
| +22 | 367 | 0% | 323,142 / 310,210 | 326,016 / 321,534 | 316,503 / 305,547 | 321,666 / 316,771 |
| +27 | 450 | 0% | 339,705 / 340,199 | 340,426 / 346,999 | 330,512 / 334,924 | 336,600 / 341,094 |
| +42 | 700 | 0% | 347,047 / 337,525 | 350,312 / 345,742 | 342,079 / 334,061 | 348,094 / 342,440 |
| +72 | 1200 | 0% | 341,953 / 345,640 | 344,871 / 353,960 | 337,604 / 341,478 | 341,644 / 347,716 |
| +84 | 1400 | 0% | 330,330 / 328,309 | 334,304 / 337,859 | 322,951 / 323,297 | 329,969 / 330,457 |

MEASURED: at +6 (100 ms) the open-lid run passes the whole-eye contrast test. Removing the Listener changes 402 / 388 pixels, but every one lies outside the projected mesh. There are no clear body surfaces in either eye then. The cause of the change is UNKNOWN. Do not count it as the first sight of the Listener.

The first sampled change on the creature itself is at +7 in the trial. Of 3,134 / 3,338 changed centres on clear surfaces, 2,965 / 2,938 are on the ear and only 5 / 214 on the torso. The installed version first shows 98 / 75 changed ear centres at +11. It does not pass the whole-eye contrast test until +12. These are measurements of image content, not a judgement of when a player would recognise the threat.

Each part column below counts changed RGB values at unobstructed pixel centres in the trial. A head square needs all 16 centres in the same 4 × 4 square to belong to the unobstructed head, with a change in mean luminance greater than 12. It is stricter than a single changed pixel.

| Step | First ear in view | Body | Head | Jaw | Open head squares | Shut head squares |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| +7 | 2,965 / 2,938 | 5 / 214 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| +10 | 10,393 / 11,424 | 18,157 / 19,048 | 295 / 299 | 0 / 0 | 2 / 3 | 0 / 0 |
| +11 | 10,724 / 11,452 | 15,271 / 15,882 | 3,123 / 3,664 | 0 / 0 | 137 / 135 | 0 / 0 |
| +12 | 7,450 / 7,982 | 9,229 / 9,357 | 6,675 / 6,571 | 0 / 0 | 368 / 354 | 76 / 59 |
| +22 | 0 / 0 | 604 / 1,850 | 236,042 / 235,244 | 88,884 / 81,742 | 14,561 / 14,483 | 13,842 / 13,739 |
| +42 | 0 / 0 | 0 / 2 | 206,641 / 206,613 | 143,255 / 138,692 | 12,756 / 12,694 | 11,988 / 11,906 |
| +84 | 0 / 0 | 480 / 217 | 227,938 / 228,412 | 105,440 / 108,824 | 14,086 / 14,074 | 13,353 / 13,257 |

The first recorded head contribution moves from +12 to +10, a gain of two simulation steps. Only 2 / 3 full head squares pass at +10 in the trial. At +12 there are 368 / 354, compared with 76 / 59 in the installed game. The jaw first clears in the model at +17 in both versions. The first recorded jaw response is at +22 in both. There is no RGB sample between +12 and +22.

The next table checks that a gain is not just a different background. The first two columns count clear model centres. The next counts newly clear centres that changed when the Listener was removed from the trial. The next two show losses and gains in RGB response at centres that stayed clear. The last counts differences between the two empty rooms away from surfaces of the sarcophagus in either model.

| Step | Clear shut | Clear open | Added with RGB | Lost RGB | New RGB | Other background |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| +7 | 0 / 0 | 3,134 / 3,338 | 3,134 / 3,338 | 0 / 0 | 0 / 0 | 194 / 183 |
| +10 | 0 / 0 | 33,736 / 35,087 | 32,946 / 35,018 | 0 / 0 | 0 / 0 | 194 / 183 |
| +11 | 98 / 91 | 44,043 / 43,849 | 41,063 / 41,634 | 0 / 0 | 0 / 0 | 194 / 183 |
| +12 | 7,308 / 7,208 | 45,593 / 45,172 | 29,942 / 29,563 | 0 / 0 | 0 / 0 | 194 / 183 |
| +22 | 322,660 / 309,665 | 325,530 / 321,002 | 2,870 / 11,337 | 0 / 0 | 3 / 3 | 194 / 183 |
| +42 | 346,624 / 337,086 | 349,896 / 345,307 | 3,272 / 8,221 | 0 / 0 | 8 / 3 | 194 / 183 |
| +84 | 329,870 / 327,883 | 333,858 / 337,453 | 3,988 / 9,570 | 0 / 0 | 2 / 3 | 194 / 183 |

MEASURED: at +12, opening the lid uncovers 38,285 / 37,964 centres. Of those, 29,942 / 29,563 show an RGB change when the Listener is removed. No previously clear centre lost its RGB response in the fourteen sampled comparisons. The rooms with the Listener removed differ even outside the modelled case: 183 / 188 pixels at contact, 190 / 182 at +1 and 194 / 183 at every sampled step from +6 to +84. Their cause is UNKNOWN. Those differences are not evidence of a larger creature.

## The other hand

MEASURED: the [test drawing](../../tools/lib/rush-door.mjs) changes one of 4,608 combinations: an interrupted entry into H17 in Antiquities when the Listener catches the player, before black. It preserves the Statue case and limits the existing head adjustment to the Statue. Both grip sides use the same backed geometry as the existing door. The check restores the original geometry at black and tests cleanup on exit.

Both browser runs used the left grip. For the other side the [angle test](../../tools/lib/rush-swing.mjs) reuses the same head and Listener path and changes the hinge only. The right hinge at 90° covers some previously clear body and foreleg centres, not the head. These are geometry results, not another recorded hand or a measured loss of contrast. A bigger silhouette overall is not enough to claim that nothing important was covered.

| Right hinge | Most centres lost | Affected poses | First step at maximum |
| --- | ---: | ---: | ---: |
| 90° | 4,555 / 2,789 | 70 / 30 | 45 / 36 |
| 105° | 2,834 / 2,060 | 69 / 20 | 20 / 19 |
| 120° | 614 / 402 | 45 / 14 | 16 / 19 |
| 135° | 357 / 144 | 13 / 7 | 15 / 14 |
| 150° | 272 / 113 | 9 / 5 | 15 / 14 |
| 165° | 203 / 81 | 7 / 2 | 14 / 14 |
| 180° | 153 / 50 | 6 / 2 | 14 / 14 |
| 195° | 85 / 19 | 4 / 2 | 14 / 13 |
| 210° | 0 / 0 | 0 / 0 | – / – |
| 225° | 0 / 0 | 0 / 0 | – / – |
| 240° | 0 / 0 | 0 / 0 | – / – |

The [room check](../../tools/lib/rush-fold.mjs) tests the face triangles against the exported tabletop at the amphora. Distances are in metres. A negative west gap means the lid reaches east of the table's west edge. The last column is an intersection test, not an inference from that distance.

| Right hinge | Tip x, z | South wall gap | Other case gap | West gap | Hits table |
| --- | --- | ---: | ---: | ---: | --- |
| 90° | 47.400002, 27.599998 | 1.050001 | 0.599998 | 1.099998 | No |
| 180° | 48.600002, 28.799999 | 1.050001 | 1.799999 | -0.100002 | Yes |
| 195° | 48.559113, 29.110582 | 0.739418 | 1.799999 | -0.059113 | Yes |
| 210° | 48.439232, 29.4 | 0.45 | 1.799999 | 0.060768 | No |
| 225° | 48.248531, 29.648527 | 0.201473 | 1.799999 | 0.251469 | No |
| 240° | 48, 29.83923 | 0.01077 | 1.799999 | 0.5 | No |

MEASURED: at 90° the left hinge costs no previously clear centres. The right one hides up to 4,555 / 2,789, with losses in 70 / 30 poses. Neither hinge costs a head centre. At 180° the right lid still hides up to 153 / 50 foreleg centres, and its face cuts through the oak tabletop. It also hits at 195°. At 210°, 225° and 240° both sides are clear in these static tests. A continuous turn to any of those angles must cross the failed positions. The last position also leaves just 0.01077 m to the south wall.

Do not install the wider swing or switch sides at contact. A clear resting position is not a clear path, and the right-hand test is not a second recorded approach. The next trial must keep the lid on the grip side and the player in control.

## Repeat the check

Use the [R728 game](lead-1193-sill.md#installed-game) with these test files. Preserve the [R727 recordings](lead-1192-ledge.md#repeat-the-check) and their earlier inputs. The following commands are separate jobs. Run one at a time from the repository under the resource monitor. The first replay in model mode needs the recorded positions, not the full image library. The last three commands read the saved pair and original images. They do not start a browser.

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571
export TAPER=out/work/taper572 HEM=out/work/hem573
node tools/lib/rush-replay.mjs model
node tools/lib/rush-replay.mjs eyes
node tools/lib/rush-door.mjs
node tools/lib/rush-depth.mjs
node tools/lib/rush-swing.mjs
node tools/lib/rush-fold.mjs
node tools/lib/rush-live.mjs
node tools/lib/rush-build.mjs
node tools/lib/rush-route.mjs
node tools/lib/rush-eyes.mjs
node tools/lib/rush-stills.mjs delivered
```

For a new pair use `node tools/lib/rush-run.mjs run out/work/NEW` with an unused prefix. Pass the prefix to the route and eye checks. Use `node tools/lib/rush-stills.mjs write out/work/NEW out/work/NEWpages` and then `read` with the same arguments. Do not overwrite the prior captures. The [isolated build](../../tools/lib/rush-build.mjs) replaces one module in memory. The other 133 files outside the script and the HTML match, and the HTML changes only the script name. Both visits made 126 requests to 125 distinct addresses.

MEASURED: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). This keeps the same software renderer for the regression test. UNKNOWN: physical Quest performance, comfort and readability, and what revision the hosted preview serves. The [cloud rule](../addenda/03-cloud-only.md) remains in force. No personal render, Runpod job, retry of the declined job, paid audio, helper or new publication.

| Record | SHA-256 |
| --- | --- |
| Installed package | c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a |
| Trial module | 54e6ebae401dcb45de5ce436db2c4fc30055e54e40309c76e2e03836e9736fd6 |
| Trial package | 675c29c5564ddbce429c2167ffd90c08b5665dc3c730e673a854e32c3108dfbd |
| Input schedule | fc96616bdb71b06fc3c78898a0599ed369cf36b12136641e16e69837cf8da764 |
| Browser program | 65527cf25633fbf6a1401f8524bec9b9af25f27ddc27b0d402cfe8ba1753ff73 |
| Prior sprint | 62bf6df4befb67c93a2a4507f6e493fa6b0a18c25d16760d4057682a1fb7c3e1 |
| Installed sprint | 3159069eaebf6159ef7048532b9794ff8f4c551de709c0380291d5ae6b953122 |
| Open-lid sprint | 0b303d597ba44f1dddeafe7aa3948eced83407042353e85ac0d8a59bb0fa5171 |
| Both runs | 64d08a14d5237f1faa81e348a0a4fd9fef40dc4a722614d7e8357f67712f4f92 |
| Shared state log | ab4055872d95003f1ccc3a9859af9cf7faa4edbd56f61cae51b5b9abea14678b |
| Route and restart | 1b98d086d1dcffa66d576a1278e34b771eff9266016a3759a10543f9e79ed73d |
| Depth | ffb105e0b8a66092e791f0cc60905a65b517bcffca97db5144e89f3165e8297d |
| Both recorded eyes | 1bc7d20bd881407fb4d3bac9a6ece286eb63d01360543bbb59009dbbc83f24df |
| Hinge angles | 8a612fa907adc7cee656a096c3e0257da897c99e34783d47846e30297a5806d4 |
| Rest positions | d8009850a78caedc1a4c88e0382857dd1925d5e25d9af0abf23b6e5afc24cab3 |
| Picture index | 5e739e6d31ab465693a4c3db6ce5df71a9b553163abddcd03f794cbbba74870f |

## The next run

R730: test a lid that swings to a right angle, then slides back beside the sarcophagus. Start with the saved sprint and both grip sides. Check the whole path against the room, table, lining and player, not just the final angle. Compare every previously clear part of the Listener in each eye. Keep the installed game unless both grips work. Preserve the three endings, the free view, the lower grip instruction, the steady beam and the cut to black. Do not treat this test as a fix. The [installed prompt](lead-1193-sill.md#what-the-player-gets) and the other two endings remain the controls.
