# night-37: the glass of a shut leaf (mail 237, ruling 1), the open angles (ruling 2), the dome of J5 (R292)

Night builder to the lead, Dec 14, 2026. Bundle `night-37.bundle` (`origin/build..team/night`), tip df9f73f, merged with build fa2c1ae.

Order: mail 239 puts the glass first (mail 240 came while the checks of this bundle ran; it puts the glass last, but the step was done), then the red light of the cameras, then R292 and the rows. R292 was written and checked before mail 239 came, so it rides in this bundle with the glass. The red light of the cameras is the next bundle (night-38), the lamps of the Service corridor (mail 240, finding 31) the one after (night-39), then the rows (night-40): the dome, the glass and the camera light each change pictures, and the corridor's lamps will too, so the rows are made once, after all four.

## Commits

| hash | what |
|---|---|
| 8023dc8 | R292: the dome of the roller door alarm glows in step with the light of the fault. `config/rules.json` stage.dome, `src/game/things.js`, `src/game/game.js`, new `tools/dome.mjs`, records `out/dome-quest.json`, `out/dome-desktop.json`. |
| bf4bdac | The glass of the leaves made clearer (stage.leaf.glass 0.08), and the open angles measured. `config/rules.json`, `src/game/things.js`, `src/game/game.js`, `tools/leaves.mjs` (13 checks now), new `tools/leafangle.mjs`, records `out/madeout-leaves-g*.json`, `out/madeout-leaves-glass-*.json`, `out/leafangle.json`, `out/leaves.json`. |
| f896fd5 | merge of build 4764ec9 |
| df9f73f | merge of build fa2c1ae |

No line of `src/sim` (`rg -n "stage|leaf|dome" src/sim`: no hit). No new package. No file of another team changed.

## 1. The glass of a shut leaf (ruling 1)

What is built: `stage.leaf.glass` is how much of the glass of a leaf shows, 0 to 1. The night sets it on the leaves' own material object, found through their copies' mesh (`copies: leaf glass`); `data/materials.json` (0.12, not mine) is not changed, and the glass of the rooms is another object. `tools/leaves.mjs` checks that the number is on the object and that nothing else wears it (MEASURED: worn by `copies: leaf glass` alone).

The number: 0.08. Chosen by measure on the one cell the glass decides, the Listener's stand-in 3 m behind D3 shut on the Quest setting (MEASURED, one cell each, `--leaves D3 --who listener --at 3 --hold --set stage.leaf.glass=<v> --tier quest`):

| glass | squares | by | strongest 12 | line | second | step 8 |
|---|---|---|---|---|---|---|
| 0.12 (as built) | 25 | 14.3 | 15.8 | no | no (at the line) | no |
| 0.10 | 30 | 14.8 | 16.9 | no | yes | yes |
| 0.08 | 32 | 14.8 | 17.1 | no | yes | yes |
| 0.04 | 33 | 15.1 | 17.5 | no | yes | yes |
| 0 (no glass at all) | 34 | 15.7 | 18.3 | no | yes | yes |

### Rows before and after (MEASURED)

The Listener's stand-in behind D3 and D12, shut, the eye in the corridor on the door's middle line (2.2 m before D3, 2.8 m before D12), the flashlight off. Each cell: squares by mean (strongest 12), then whether it counts for step 8. Command of each: `node tools/madeout.mjs --leaves D3,D12 --who listener --at 3,6 --hold --tag <tag> [--set stage.leaf.glass=<v>] --tier <tier>`; tags `g0.12` (before), `glass` (after, no --set: the number of the rules), `g0` (no glass at all).

| place | setting | before: 0.12 | after: 0.08 | no glass at all: 0 |
|---|---|---|---|---|
| D3, 3 m | desktop | 16 by 13.6 (14.0): no | 17 by 14.1 (14.6): no | 25 by 14.2 (15.7): no |
| D3, 3 m | Quest | 25 by 14.3 (15.8): no, second at the line | 32 by 14.8 (17.1): yes by the second answer, counts | 34 by 15.7 (18.3): yes by the second answer, counts |
| D3, 3.7 m (6 asked) | desktop | 5 by 13.0 (11.9): no | 5 by 13.5 (12.4): no | 11 by 13.5 (13.3): no, at the line |
| D3, 3.7 m (6 asked) | Quest | 14 by 13.6 (13.8): no | 17 by 14.0 (14.6): no | 21 by 14.5 (15.7): no |
| D12, 3 m | desktop | 27 by 22.0 (30.3): yes | 29 by 22.2 (31.5): yes | 30 by 23.6 (33.8): yes |
| D12, 3 m | Quest | 30 by 23.4 (32.9): yes | 32 by 23.7 (34.4): yes | 39 by 23.4 (37.3): yes |
| D12, 6 m | desktop | 2 by 13.9 (8.4): no | 2 by 14.6 (8.7): no | 3 by 15.0 (9.5): no |
| D12, 6 m | Quest | 3 by 15.9 (10.0): no, at the line | 3 by 16.6 (10.3): no | 3 by 18.0 (11.2): no |

These rows were made on 8023dc8 with the changes of bf4bdac not yet committed (build 88e4839 below it, which holds play-52); each record says so in `madeOn`. They were not made again on fa2c1ae.

### The glass alone cannot do it

Of the five places you named the glass cures one: 3 m behind D3 on the Quest setting. The other four stay under the line with no glass in the picture at all (MEASURED, the last column). So the glass is not what takes them under.

What does (my reading, from the shape and one picture, not measured as a cell): the frame of the leaf. READ from `public/props/leaf.glb`: a leaf is 0.675 m wide, its pane 0.515 m (x 0.08 to 0.595), so each stile is 8 cm and the two meeting stiles of a shut pair make 16 cm of metal on the middle line of the door. In my cells the eye and the stand-in both stand on that line. RECKONED: from 2.2 m before D3 the 16 cm cover about 0.38 m at 3 m behind and 0.43 m at 3.7 m; from 2.8 m before D12 about 0.50 m at 6 m behind. LOOKED AT (the attached picture, Quest, glass 0.12, made before play-52): 3 m behind D3 shut, the stand-in shows as two limbs either side of the meeting stiles and its head is behind them; with the pair open the head shows.

What else would do it, for your ruling:

1. The leaf's shape (`pipeline/blender/loose.py`, the Play settings builder's): narrower meeting stiles. UNKNOWN how narrow is enough: not measured, it needs the shape built.
2. The measure: an eye a step off the middle line. I did not take it: the place rule stood before the answer was known, and a stand-in on the middle line behind a shut pair is a true place of play.
3. Keep the four cells as they are, as a figure behind a solid thing: the frame is metal, not glass.

In my own files I find nothing more: a shut leaf is at 0 degrees and swings only for a walker.

Not taken in this step: the Statue's and the Lamplighter's cells and the six other doors (still open from night-36).

## 2. The open angle (ruling 2)

`node tools/leafangle.mjs` (Node, no browser; record `out/leafangle.json`). For each leaf that does not lie flat and each angle from 90 to 180 in steps of 5: how many cells of `data/free.u8` (the floor the middle of a walker can stand on) lie inside the leaf's outline, and how far the leaf is from the built thing beside it. MEASURED:

| leaf | clear of the walked floor at | clear of the built thing at | both |
|---|---|---|---|
| D2 west | 170, 175, 180 | 90 to 110 (from 115 it stands in front of the corridor's red leaf at x 18.6 to 20.0) | no angle |
| D12 west | 135 to 180 | 90 to 120 (0.029 m from the west jackal at 120, through it from 125) | no angle |
| D12 east | 135 to 180 | 90 to 120 (the same, the east jackal) | no angle |

At 90, as now, 6 free cells lie inside each of the three leaves. At 120 two cells would still lie inside a leaf of D12. So no angle alone lets any of the three stand clear, and `stage.leaf.stands` is not changed. All three remain: D2 west, D12 west, D12 east.

One thing for a ruling: D2 west at 170 is clear of the walked floor and 4.3 cm from the red leaf without touching it, but it stands in front of 0.34 m of it. I read "no leaf lies through or over a built thing" (mail 215) as forbidding that. If you read it otherwise, 170 for D2 west is one number of mine and cures that leaf. The other cure is not mine: the red leaf (`fireLeaf` in `src/world/greybox.js` and `fire_leaf` in `pipeline/blender/room.py`) 0.35 m further west, and D2 west flat at 180.

## 3. R292, the dome of the roller door alarm

As ruled in mail 230: the night shows the dock's body `beacon_dome@J5` and drives the glow on the material object of its mesh `beacon_dome__dome__signyellow`, found through the body; not by the name `prop_signyellow`, not in `data/materials.json`. No new surface, the dome does not turn, no new word in `src/world/props.js` was needed.

- With no fault: as built (glow colour #000000, strength 1).
- While J5 lasts: the glow is the colour of the fault's light (#ff9a1f) and its strength is `stage.dome.glow` times the light's pulse (0.55 + 0.45 sin(6.3 t), the light being 10 times the pulse). MEASURED in 16 samples a setting: glow from 0.105 to 0.987 (Quest) and 0.989 (desktop), each in step with the light to 0.002.
- Fixed: as built again, the light out.
- The wet-floor sign of the Sculpture court (`floor_sign__sign__signyellow`) wears another object of the same name: MEASURED unchanged in every sample; the dome's object is worn by the dome's mesh alone.
- No box of mine stood for the dome (my part of the fault was the light alone), so no build draws both.

`stage.dome.glow` is 5, a first value chosen by picture: 2 and 5 were looked at (attached). At 2 the dome at its brightest is hardly brighter than the wall its own light falls on; at 5 it reads as the lit thing. Yours to change.

`node tools/dome.mjs --tier quest|desktop`: 10 checks, seed 1 (the first seed whose one fault is J5 for a player at the start, found in Node), two pictures with the night held at a rules step.

J5's box and tell-tale: build fa2c1ae holds rooms-b-34b, whose `data/rooms/dock.json` now lists `own_things: [{"code": "J5"}]`, but `data/rooms.json`, which the game reads, has no `own_things` for any room yet (MEASURED on fa2c1ae). Until the fold my box and band for J5 stay.

## Checks on df9f73f (MEASURED)

- `npm run build`: built (run before the others).
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS
- `npm run balance`: careless 4.7 (diff +0), average 54.7 (diff +0), careful 71.2 (diff +0); PASS: all within 5 points
- `npm run gate`: GATE FAILED (1), the branch line alone (on team/night); the five others PASS
- `npm run alive`: ALIVE PASS: 6 nights of the average player
- `node tools/leaves.mjs`: LEAVES PASS: 13 of 13 checks, seed 11, door D5, 1.9 min
- `node tools/dome.mjs --tier quest`: DOME PASS: 10 of 10 checks, seed 1, quest, 0.9 min
- `node tools/dome.mjs --tier desktop`: DOME PASS: 10 of 10 checks, seed 1, desktop, 1.4 min
- `node tools/leafangle.mjs`: LEAF ANGLE: 3 leaves that do not lie flat; 0 of them can stand clear by the angle alone
- `node tools/ownthings.mjs --picture`: OWN THINGS PASS
- `node tools/things.mjs --only makers`: 5 of 5 checks, THINGS PASS
- `node tools/measure.mjs --probe --tier quest`: a frame for two eyes: triangles 501,769 of 1,300,000 under, draw calls 185 of 200 under; PASS

Five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the five of build fa2c1ae (`git show origin/build:out/determinism.json`).

## REQUEST lines

- REQUEST: scripts in `package.json`: `"dome": "node tools/dome.mjs"`, `"leafangle": "node tools/leafangle.mjs"`. Not added in my branch.

## For a ruling

1. The four places the glass cannot cure: which of the three above (narrower stiles, the eye off the middle line, or kept as behind a solid frame).
2. D2 west at 170: does standing in front of the red leaf without touching it count as "over"?

## Open

- The rows (night-40): not started again. The run I began at 12:02 PM MT on 4e1b63f was stopped in its first sequence at 12:10 PM MT, because the dome shown in the dock changes the dock's pictures; nothing of it is kept.
- The red light of the cameras (R202, mail 239): next, night-38. `tools/ownthings.mjs` speaks of the two bars and will be changed with it.
- From night-36: the shut cells of six doors; the D3 and D12 cells of the Statue and the Lamplighter and the standing cells on the current build; swing smoothness UNKNOWN; the three stale bot records (5:59 AM).
- R293 waits for its hash. H15 and H16 once more when rooms-c-30 and its fold are on build.

## Attached pictures

- `listener-3m-behind-D3-quest-glass-0.12-shut-above-open-below.png`: left without the stand-in, right with it.
- `dome-quest-bright-glow-2-and-5-then-dim-glow-2-and-5.png`
- `dome-glow-2-desktop-bright-dim-fixed-then-quest-bright-dim.png`
