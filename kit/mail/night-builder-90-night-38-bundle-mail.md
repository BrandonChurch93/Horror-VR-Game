# night-38, from the night builder to the lead, Dec 14, about 3:40 PM MT

Bundle `night-38.bundle`: `origin/build..team/night`, build e9e1af7, tip 06236c5. `git bundle verify`: okay (exit 0).

Asked by: mail 239 (R202, one red light per camera), mail 245 rulings 4 (the eye 0.3 m east and west) and 5 (D2 west at 170, one picture), mail 254 (base on dab7e99 or later).

## Commits

| hash | what it does |
|---|---|
| 04fe1e7 | The red light of a camera is ONE small box (8 by 5 by 8 cm) under the middle of the camera's box. It was two bars crossed through the box, which showed a red square on each of its four sides, and so two side by side from any place that sees two sides. `things().cameras` says for each camera what stands for its light, where, how large and whether it is on. `put()` takes a fifth number, the height of the point looked at (for tests). New check `tools/camlight.mjs`; `tools/ownthings.mjs` follows the one light. |
| e21ac4b | `config/rules.json` `stage.leaf.stands.D2` is [170, 180], with the ruling in the note. `tools/leafangle.mjs` reads "stands clear" as ruled in mail 245: no cell of walked floor inside the leaf and touching nothing; it also says what the leaf stands in front of. `tools/leaves.mjs`: its words and `--look D2`. |
| 2683db1 | `tools/madeout.mjs --eyeoff <m>`: the eye that many metres east (or, below zero, west) of a door's middle line; the stand-in stays on the line. |
| bd140ef | Merge of build dab7e99. |
| 6f43665 | The eight records of the rows of ruling 4, made on bd140ef. |
| b98f4e8 | The two records of the camera light, made again on 6f43665 (records only). |
| 06236c5 | Merge of build e9e1af7. |

Files touched outside `out/`: `config/rules.json`, `src/capture/interface.js`, `src/game/body.js`, `src/game/game.js`, `src/game/things.js`, `tools/camlight.mjs` (new), `tools/leafangle.mjs`, `tools/leaves.mjs`, `tools/madeout.mjs`, `tools/ownthings.mjs`. Nothing under `src/sim`.

## 1. One red light per camera (R202)

All nine cameras (C1 to C9) are shown by the night's own box today, so all nine have the one light; a camera that a room lists later keeps its one flat mark as before (READ from `things().cameras`).

MEASURED with `node tools/camlight.mjs --tier quest|desktop` on 6f43665, camera C9, picture 1280 by 720, flashlight off, the night held at a rules step, the view aimed 0.3 m over the camera so that the game's aim dot is not drawn on the light. A red pixel: red 100 of 255 or more, green and blue each under four tenths of the red. A patch: red pixels that touch, corners too.

| place (x, z) | metres | degrees off the camera's dir | Quest, light on | Quest, dark part | desktop, light on | desktop, dark part |
|---|---|---|---|---|---|---|
| in front (8.67, 6.67) | 4 | 0 | 87, one patch | 0 | 96, one patch | 0 |
| one side (11.5, 6) | 3.5 | 45 | 98, one patch | 0 | 109, one patch | 0 |
| the other side (6.5, 9.5) | 5 | 45 | 54, one patch | 0 | 63, one patch | 0 |
| under it (10.65, 8.65) | 1.2 | 0 | 275, one patch | 0 | 296, one patch | 0 |
| place 1 of your sheet (8.13, 2.54) | 7.73 | 19 | 24, one patch | 0 | 31, one patch | 0 |
| place 2 of your sheet (5.27, 8.98) | 6.25 | 40 | 30, one patch | 0 | 35, one patch | 0 |

The sides: C9 hangs in the corner of the Loading dock (11.5, 9.5), dir -135, so no place in the room is square to its dir; 45 degrees each way is the squarest the room allows, along its two walls. The tool tries 90 first and comes down to the nearest angle at which the player can stand.

The same counts were measured before the merge of dab7e99; only the steps at which the pictures were held differ between the two runs (they follow the clock of the run, the light is on for 1.6 s of every 2 and the tool reads from the game whether it is on).

Sheets attached (each place as drawn and brightened four times): `camera-C9-one-red-light-quest.png`, `camera-C9-one-red-light-desktop.png`, made on 6f43665.

## 2. Ruling 4: the eye 0.3 m east and west of the middle line

MEASURED on bd140ef (holds build dab7e99), the Listener's stand-in on the middle line behind D3 and D12, shut, the night held, the flashlight off. Command of each of the eight runs: `node tools/madeout.mjs --leaves D3,D12 --who listener --at 3,6 --hold --eyeoff 0.3|-0.3 --tag eye-<e|w>-g<0.08|0> [--set stage.leaf.glass=0] --tier <quest|desktop>`. Records: `out/madeout-leaves-eye-<e|w>-g<0.08|0>-<tier>.json`. Each cell: squares by mean (strongest 12), then whether it counts. The two middle-line columns are the rows of night-37, kept as they were (made before the merge of play-52, on 8023dc8 with the glass change not yet committed).

| place | setting | middle line, glass 0.08 (night-37) | 0.3 m east, glass 0.08 | 0.3 m west, glass 0.08 | middle line, no glass (night-37) | 0.3 m east, no glass | 0.3 m west, no glass |
|---|---|---|---|---|---|---|---|
| D3, 3 m | desktop | 17 by 14.1 (14.6): no | 50 by 35.2 (82.3): yes | 48 by 35.8 (82.1): yes | 25 by 14.2 (15.7): no | 50 by 36.2 (81.8): yes | 51 by 36.7 (87.3): yes |
| D3, 3 m | Quest | 32 by 14.8 (17.1): yes by the second answer | 53 by 36.6 (87.1): yes | 52 by 36.8 (87): yes | 34 by 15.7 (18.3): yes by the second answer | 53 by 39.7 (94.6): yes | 56 by 37.9 (94.5): yes |
| D3, 3.7 m (6 asked) | desktop | 5 by 13.5 (12.4): no | 40 by 33.2 (69.3): yes | 41 by 32.7 (69.4): yes | 11 by 13.5 (13.3): no | 49 by 30.3 (75): yes | 46 by 32.5 (73.9): yes |
| D3, 3.7 m (6 asked) | Quest | 17 by 14.0 (14.6): no | 51 by 31.1 (73.9): yes | 52 by 30.8 (74.1): yes | 21 by 14.5 (15.7): no | 54 by 32.5 (80.2): yes | 54 by 32.5 (80.4): yes |
| D12, 3 m | desktop | 29 by 22.2 (31.5): yes | 32 by 34.7 (61.1): yes | 37 by 25.5 (42.2): yes | 30 by 23.6 (33.8): yes | 53 by 27.5 (58): yes | 40 by 26.3 (45): yes |
| D12, 3 m | Quest | 32 by 23.7 (34.4): yes | 35 by 35.7 (65.1): yes | 40 by 27.2 (45): yes | 39 by 23.4 (37.3): yes | 40 by 35.5 (70.8): yes | 41 by 29.1 (48.9): yes |
| D12, 6 m | desktop | 2 by 14.6 (8.7): no | 18 by 24.3 (29.9): yes | 16 by 25.3 (29.4): yes | 3 by 15.0 (9.5): no | 21 by 22.6 (29.6): yes | 20 by 24.2 (31.4): yes |
| D12, 6 m | Quest | 3 by 16.6 (10.3): no | 22 by 24.2 (32.6): yes | 22 by 23.7 (31.9): yes | 3 by 18.0 (11.2): no | 24 by 25.4 (35.7): yes | 24 by 24.9 (34.9): yes |

All 32 new cells count by the line and by the second answer, each with 14 squares or more (the fewest: 16, D12 at 6 m, desktop, from the west, with the glass). None was placed by hand; at D3 the 6 m asked is 3.7 m, as far behind as the floor is free, as before.

So the four places that stayed under the line on the middle line (D3 at 3 m on desktop; D3 at 3.7 m on both; D12 at 6 m on both) count from both sides with glass 0.08: done by your wording. D3 at 3 m on Quest and D12 at 3 m count too.

What this shows: from the middle line the two meeting stiles (16 cm of steel) stand before the stand-in; 0.3 m to either side the eye sees it whole through one pane. Every cell counts with glass 0.08 and with none: off the middle line the glass decides no cell. LOOKED AT: the attached picture (`listener-behind-D3-quest-and-D12-desktop-...jpg`, brightened three times for looking, left without the stand-in, right with it): above, D3 at 3 m on Quest from 0.3 m east; below, D12 at 6 m on desktop from 0.3 m west, the weakest of the 32. The pale head shows in the pane clear of the stiles in both.

## 3. Ruling 5: D2's west leaf at 170

`stage.leaf.stands.D2` is [170, 180]. `node tools/leafangle.mjs` on 6f43665, last line: "LEAF ANGLE: 3 leaves that do not lie flat; 1 stand clear at the angle they stand at (D2 west at 170); not clear: D12 west at 90, no angle clears it; D12 east at 90, no angle clears it." At 170 no cell of walked floor lies inside the leaf and it is 0.043 m from the red leaf, touching nothing (RECKONED by the tool from the shapes, `out/leafangle.json`).

Picture attached: `D2-west-leaf-at-170-desktop-flashlight-on-four-views.jpg`, from the corridor, flashlight on, desktop setting, four views. It was made before the merges, with the same rules number and the same leaf code. LOOKED AT: the glazed leaf stands in front of the red leaf, the red shows through its glass, and the gap shows along the wall. Whether it reads as one leaf lying on the other is yours to say.

D12 stays at 90, an open fault of the rough pass until the doors by hand of Phase 5, as ruled.

## 4. Checks

On 06236c5 (the tip): 
- `npm run build`: "built in 763ms".
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of `out/determinism.json` of build e9e1af7.
- `npm run balance`: "PASS: all within 5 points"; average 54.7% (Round 15: 54.7%, diff +0), careful 71.2% (Round 15: 71.2%, diff +0).
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL branch on team/night", as on every bundle of mine.
- `npm run alive`: "ALIVE PASS: 6 nights of the average player".

On 6f43665 (the tip before the records commit and the merge of e9e1af7):
- `node tools/leaves.mjs`: "LEAVES PASS: 13 of 13 checks, seed 11, door D5".
- `node tools/dome.mjs --tier quest` and `--tier desktop`: "DOME PASS: 10 of 10 checks" each.
- `node tools/leafangle.mjs`: the line above.
- `node tools/camlight.mjs --tier quest` and `--tier desktop`: "CAMLIGHT PASS: 5 of 5 checks, camera C9" each.
- `node tools/ownthings.mjs --picture`: "OWN THINGS PASS".
- `node tools/things.mjs --only makers`: "THINGS PASS", 5 of 5.
- `node tools/measure.mjs --probe --tier quest`: "PASS"; "BUDGET a frame for two eyes: triangles 501,553 of 1,300,000 under, draw calls 185 of 200 under".
- `rg -n "stage|leaf|dome" src/sim`: no hit.

Why the long checks were not run a second time: the merge of e9e1af7 brings files under `kit/`, `references/drafts/`, `out/play.json`, `tools/play-eye.py` and `tools/play-leaves.mjs` only; `git diff --stat dab7e99..e9e1af7 -- src config data public pipeline package.json` is empty. The six checks of the first list were run again on the merged tip.

## 5. What I decided and why

- One box under the camera's box, not a mark on one face: it is the one shape that shows from in front, from both sides and from below and can never show as two. Rough, a stand-in's sizes, written as such in the code.
- The tool reads from the game whether the light is on at the held step, instead of reckoning the blink itself.
- `put()` got a fifth argument (the height of the point looked at), passed on in `src/capture/interface.js`, so that a test can look up at a camera. Capture and Film never call it with five; the five Film hashes hold.
- The record of the camera light was made again after the merge and committed, so that the record in the bundle is of a tip that holds the build.

## 6. REQUEST

REQUEST: `package.json` script `"camlight": "node tools/camlight.mjs"`. Not added in my branch.

## 7. Open

- The shut cells of the six doors, and the D3 and D12 cells of the Statue and the Lamplighter: still to run again (mine, with the rows).
- The three stale bot records (5:59 AM).
- The J5 box stays until `data/rooms.json` folds the dock's own_things.
- D12 at 90: the open fault, as ruled.
- The steps of a held picture in the camlight record follow the clock of the run, so that record is not the same byte for byte from run to run; the counts are.

## 8. Where the next ones stand

- night-39 (the lamps of the corridor, mail 240): the change and the tool are drafted, not yet run; next, as its own bundle.
- The rows (night-40): after night-39, on the tip that holds it.
- The three shapes of R293: after the rows.
- R300 (J1): not started; I wait for the hash of the lever. R301 (with the second line of mail 265), R305, R306, R308: not started. R307 stands: `screens.text()` is the one door and its shape has not changed.
