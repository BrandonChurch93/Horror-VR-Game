# The Statue stays clear of the grip instruction

Horror VR Game · R728 · Dec 26, 6:29:59 AM MT · rough hands and hiding work

MEASURED: The sarcophagus grip instruction now stays clear of the Statue’s leg on the flashlight retreat. On the recorded approach, the letters crossed the leg in 11 of 40 eye views before the change and none afterward. The left grip still triggered entry once at 200 mm. The [playable change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) is in the game code. It does not turn the player or move the Statue. No website was updated.

## Pictures

All four show the same flashlight retreat in [the recorded Quest emulation](lead-1192-ledge.md#the-three-routes). Each row has the left eye on the left and the right eye on the right. The new rows use the player’s recorded view. The old rows are stopped redraws of the same instant at the original text height. None is a new headset capture.

- [1559 · The last view before turning](../../deliver/Horror%20VR%20Game%20-%201559%20-%20Statue%20stand-in%20at%20the%20sarcophagus%20before%20and%20after%20lowering%20the%20grip%20instruction%20in%20emulated%20VR%20-%201280x1400.jpg). At step 38,990, look at the lower leg. The old lettering touched 154 projected leg pixels on the left and 168 on the right. The new line leaves 30 and 33 rows clear at this stop.
- [1560 · The leg at twice the size](../../deliver/Horror%20VR%20Game%20-%201560%20-%20Lower%20leg%20and%20grip%20instruction%20on%20the%20retreat%20in%20both%20emulated%20eyes%20at%202x%20-%201280x1400.jpg). At 38,985 the original counts were 93 and 79. Both are zero at the lower position. This is an enlargement, not a brighter exposure.
- [1561 · Turning toward the lid](../../deliver/Horror%20VR%20Game%20-%201561%20-%20Turning%20from%20the%20Statue%20toward%20the%20sarcophagus%20lid%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 39,005, 39,008 and 39,014 show the same turn as the hand comes into position. The player controls the view.
- [1562 · The last short pull](../../deliver/Horror%20VR%20Game%20-%201562%20-%20Left%20glove%20pulling%20the%20lid%20just%20short%20of%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg). The left hand pulls about 50, 150 and 199 mm. The last row is still outside. The following step, not pictured here, starts the request to hide.

MEASURED: the [picture tool](../../tools/lib/ledge-frames.mjs) rebuilt all ten eye pairs from the saved RGB. The four original JPGs matched the rebuilt bytes. The copies returned after attachment matched the originals pixel for pixel when decoded. The original files remain in the repository.

## What the player gets

In Antiquities, [back away with the beam on the Statue](../../FLOWS.md#backing-up-to-the-sarcophagus-with-the-flashlight-on). The open sarcophagus offers a left-hand grip. The game now chooses a lower line when the player is looking out into the aisle at that first offer. It keeps that choice through the turn and the pull. The choice uses the approach and the projected corners of the text, never an enemy’s position or presence. A raised or moving tablet keeps its own layout.

MEASURED: the lower line starts 27 cm below the ordinary position. When the game places it again during a downward turn, it compensates for the angle and limits the extra drop to half the board height. If a corner would fall outside either eye’s permitted bounds, the ordinary line takes over for the rest of this offer. There is no new input, change to stick movement, change in darkness or change to the [interrupted Statue catch](lead-1190-taper.md#installed-game).

MEASURED: [on the recorded turn](lead-1192-ledge.md#the-turn), the projected centre rose 42.38 pixels in 50 ms, against 44.13 originally and 85.82 in the discarded trial. Those are changes in the moving eye at steps 38,999–39,002. They are not a headset comfort rating. The lettering cleared the leg in all 40 sampled eye views, even where the surrounding rectangles overlapped. No lettering crossed either glove or the flashlight.

## Installed game

MEASURED: only three files changed between the preceding records and the game merge. Each matched its frozen trial bytes and Git object. The owner and merge trees were identical.

| Module | Bytes | SHA-256 |
| --- | ---: | --- |
| [src/xr/index.js](../../src/xr/index.js) | 86,176 | 47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569 |
| [src/xr/numbers.js](../../src/xr/numbers.js) | 61,719 | 743e7442ff14b6629c053fe4d9d92ff4790f5efca8af70751c80ef1a60aa8906 |
| [src/xr/words.js](../../src/xr/words.js) | 33,642 | e00ced852b13631f77f308f13d408b396966f5672731329c6eeaf0af31735024 |

The [build check](../../tools/lib/ledge-install.mjs) compiled the installed revision without replacing any modules. Of 135 files, 133 matched the recording directly. Replacing just the seven-character revision in a memory copy of the JavaScript and its generated filename in a copy of the HTML recovered the other two files exactly. The unmodified installed package served all 135 expected responses on loopback with no mismatches.

MEASURED: the [scope check](../../tools/lib/ledge-safety.mjs) selected one of 900 synthetic cases and lowered 129 of 377 placement samples. The [installed replay](../../tools/lib/ledge-replay.mjs) then ran the actual placement code at 20 recorded displays. All 160 corner projections were inside the required bounds. Maximum differences against the recorded original and lowered transforms were 1.110e-16 m and 1.531e-15 rad. In a separate test a simulated right-eye rejection at 39,002 restored the ordinary height on that display and kept it for all 12 remaining displays including that one. The next offer used the lower line again.

MEASURED: the first replay check failed by 0.016667 m. It had used the interpolated drawing position instead of the completed body step for the horizontal anchor. Repeating the test with the game’s horizontal position and tracked eye height matched both recordings. Neither the game nor the tolerances changed to make that test pass. The simulated text canvas measures placement only. The overlap test uses actual recorded pixels, not those simulated metrics.

## Grip and outcomes

MEASURED: the line stayed at least 65 rows above the moving handle while the glove held it. The clearance is measured against the entire projected handle box, including the part behind the glove. Only one use request occurred.

| Body step | Left pull, mm | Use requested | Rows clear, left / right |
| --- | ---: | --- | ---: |
| 39,015 | 0.000 | No | 65 / 65 |
| 39,018 | 49.546 | No | 82 / 82 |
| 39,021 | 99.546 | No | 102 / 102 |
| 39,024 | 149.546 | No | 128 / 128 |
| 39,027 | 198.546 | No | 160 / 160 |
| 39,028 | 200.000 | Yes | 161 / 161 |
| 39,030 | 200.000 | No | 161 / 161 |

Entry began at 39,031. At 39,121 the first recorded view from inside had the light off and matched the earlier view byte for byte. The code change concerns the instruction before hiding, not the view from cover.

MEASURED: the saved controller runs show three different endings after the same three repairs. On all three routes a fresh trigger pull after the report started Night 2 on seed 8 and reached step 15. These runs were verified against the installed package and replayed for placement, not newly played on hardware.

| Approach | Step at outcome | Recorded report |
| --- | ---: | --- |
| Sprint | 38,461 | Night 1: The Listener caught you at 5:20 AM, with 3 of 3 faults fixed. |
| Sneak | 39,046 | Night 1: The Statue caught you at 5:25 AM, with 3 of 3 faults fixed. |
| Back away with the beam on the Statue | 43,186 | Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors. |

## Browser and map

MEASURED: in the isolated installed build, desktop play started and moved 3.97 m. Autopilot and film capture ran without reported page errors. The four stand-in configurations drew four distinct pictures. The accelerated twelve-fault test ended on all ten seeds without an exception. The ordinary game client opened the office at 12:06 AM with the flashlight on.

MEASURED: the two Settings visits opened the menu, reversed the vertical look, restored it, closed the menu and started the night. The control states and office JPG matched before and after. The Settings JPGs did not match: 45,940 pixels differed at 960 × 540, with a maximum channel difference of 11. UNKNOWN: the cause. This is not a claim that the two menus rendered identically.

MEASURED: the [map check](../../tools/lib/ledge-map.mjs) verified the packaged navigation, sight and floor bytes against the inputs. It reached 164,156 of 164,166 free cells. Three isolated groups contained the other ten. The test covered 14 rooms, 23 doors and 58 simulated patrol legs. A separate 59.10 m input route exercised collisions at the plinth and mounted knight. These are simulated checks, not physical walks through a headset.

MEASURED: the Sculpture court sweep at 960 × 540 and two samples produced the same hash at each selected frame in forward order, reverse order and a new page. These are the reported hash prefixes. No new movie was made.

| Frame | Forward | Reverse | Fresh page |
| ---: | --- | --- | --- |
| 0 | 8d2d679286eddc0c | 8d2d679286eddc0c | 8d2d679286eddc0c |
| 45 | 8cd2bfe6ba7f0bf6 | 8cd2bfe6ba7f0bf6 | 8cd2bfe6ba7f0bf6 |
| 123 | 81d21b5a14ed4a24 | 81d21b5a14ed4a24 | 81d21b5a14ed4a24 |
| 240 | db2257d64ee3976e | db2257d64ee3976e | db2257d64ee3976e |
| 359 | 4ca2247e431a0520 | 4ca2247e431a0520 | 4ca2247e431a0520 |

The graphics control was SwiftShader. UNKNOWN: physical Quest legibility, comfort, performance, the hosted revision and signed-out Quest access. No new GPU job, paid work, personal render, publication, quality round or phase gate.

## Repeat the check

Use the code at game 5212caaafd7d9f9ffb2fda697c576a204404ab96 with the four test files from the following records commit. Keep the [recorded inputs](lead-1192-ledge.md#repeat-the-check) and the previous recordings they reference. Run one command at a time under the project resource monitor. The first two commands do not need saved eye buffers. The last two require the retained input logs, both original eye buffers and the recorded picture index; they do not create a new recording.

```sh
node tools/lib/ledge-install.mjs 5212caaafd7d9f9ffb2fda697c576a204404ab96
node tools/lib/ledge-map.mjs 5212caaafd7d9f9ffb2fda697c576a204404ab96
export AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571
export TAPER=out/work/taper572 HEM=out/work/hem573
node tools/lib/ledge-replay.mjs out/work/ledge574 out/work/plates484/record.json
node tools/lib/ledge-frames.mjs delivered out/work/ledge574 out/work/plates485
```

For the browser checks follow [the installed-game procedure](lead-1190-taper.md#repeat-the-check) with this revision. Keep the package in an isolated web root. Add the 24 film texture files only during the two recording tests. Run `npm run -s determinism -- --dist --samples 2` and `npm run -s smoke -- --dist` separately. Check all 135 package files before and after. Leave the tracked film report unchanged.

| Record | SHA-256 |
| --- | --- |
| Three modules together | aed7cc0564e7cfd9f6ee36459be8b3170f4e007d3c9d5a7943e8e5c63873db5c |
| Trial manifest | b9be1eb184f3d799f0aa506ffdbad16542dea375979680c6e9f1f1a3f1c390b9 |
| Installed manifest | c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a |
| Unchanged files | f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026 |
| Installation receipt | 76307925fed70f8c969a70a24f333b07edafa62de647a7a459deea20e06df02d |
| Recorded tests | a2bfdb7eedf3f9f3759848a7a62aeb88464be003b90fb3bdfb313aa50526fee3 |
| Recorded inputs | 78175a3c084416898a2b8f37a993d37c0ede89ed4ea900d3bd096ed02cf00a16 |
| Recorded eye measurements | 4d06b3a55fbac62e0b17bbb845eb515dd51d1bd7359a3885ba72dbb95bdc68ee |
| Replayed positions | f925075b934428ff8527b2296afdd895ca67729c1afed6242d87d3542da0c2db |
| First view from cover | 36b48aafa90ed1518e7ab404a33c4d5f452e4e80484a9a88223ea064b219b612 |
| Installed replay | 66434e54becc4c05fc23d7b3b4db925a9f01a6a9c899307c8f5cf50bc250c773 |
| Picture index | 6b385a4603ae833834bec60b16a11ad29f6512682d6177952e695173c23d0315 |
| Browser controls | 331ccfffd26b7f31650d1402a449a4e65da4c6fe92c49d7fa9000cf971f8ffc2 |
| Client picture | a1231fe61de72c354611ecb9f5465728786ae8c5e4192e882623d0d7772eb668 |
| Map test | 29f9a5382f3a4585bbba3a0e73af02725c2484a939df7455269bc2c03ece7a27 |
| Film test | d564c6e1f164492876fc0b310c6506095e74ca8c02ad55b998cbba2673720803 |

## The next run

R729: check the Listener catch during the sprint to the upright sarcophagus. Use the saved approach first. At contact and through the first contribution in both eyes, distinguish a pursuer behind the player from one hidden by the entry fade, the lid or the lining. Check the actual visible body parts before changing anything. Preserve head control, the sprint, the other two outcomes and the installed grip instruction. If the approach is sound, move on to the next unfinished interaction.

MEASURED in [the earlier sprint](lead-1187-clasp.md#two-catches): the Listener started at −160.94° relative to the player. The fade at contact was 0.944444. The first sampled contribution in both eyes was 12 steps later, or 0.20 seconds. UNKNOWN: the precise first visible instant and what, if anything, obscured it before that sample.
