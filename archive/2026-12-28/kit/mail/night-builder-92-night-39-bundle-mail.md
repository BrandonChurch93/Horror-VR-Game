# night-39, from the night builder to the lead, Dec 14, 5:55 PM MT (clock read as this file was written)

Bundle `night-39.bundle`: `origin/build..team/night`, build c63730e, tip 671dd01. `git bundle verify`: okay (exit 0).

Asked by: mail 240 (finding 31 of the hand-play checker, the lamps), its own bundle.

## What is in it

| hash | what it does |
|---|---|
| fe75151 | `config/rules.json` `stage.lamp.candelaOf`: a strength of its own for a lamp spot, by the spot's code in `data/lampspots.json`; a spot not named has `stage.lamp.candela` (70). The five spots of the Service corridor ("corridor fitting 1" to "corridor fitting 5") have 9. `src/game/things.js` reads it (two lines: the spot carries its code, the lamp takes `candelaOf[code] ?? candela`). New check `tools/switchview.mjs`. Four records under `out/`. |
| 331d884 | Merge of build b00602e. |
| 5099e4b | Merge of build ccd12a1 (it holds night-38). |
| 9eeb3b8 | The two records of all 16 switches, made again on 5099e4b (records only). |
| 671dd01 | Merge of build c63730e. |

Where the number lives: a table in `config/rules.json`, beside `stage.lamp.candela`, so that the default and the exceptions are read in one place and `data/lampspots.json` stays what `tools/ownthings.mjs --write` makes from the map (that check compares the file with what the map gives, and a field added by hand would have to be carried through it). No number is written in code.

## Which number I took: 9, as you said

MEASURED by the Play settings builder's table (mail 240): of 70, 35, 18 and 9 only 9 keeps switch 6 under the bar (190.5 against 193.8 on Quest, 172.8 against 184.5 on desktop). I measured 70 and 9 with my own tool and no other strength. So "a number that suits the corridor better" was not looked for: 9 keeps the bar at all three switches, the corridor still reads as lit from its measure point, and switch 6 has 3.3 to spare on Quest (at 18 it is over, 218.2 in the table; where between 9 and 18 it crosses the bar is UNKNOWN). All five spots have 9; none has a number of its own beyond that.

## The measure (MEASURED, `tools/switchview.mjs`)

How: as the Play settings builder's table was made. Seed 5, a click starts the night, F puts the flashlight off (read back), the player is put on the game's own standing place for the switch, facing it, E lights the room (read back from the night's state), the night is held at a rules step, the page's own picture is taken, 960 by 540, the words on the screen in it. Brightness is Rec. 709 of the 8-bit values. One fresh page a switch. The rows before (at 70) were made on fe75151, which held build e9e1af7. The rows after (at 9) were made on fe75151 and again on 5099e4b, which holds build ccd12a1 (the Great Hall and Antiquities changed on build); the figures below are those of 5099e4b, and the records in the bundle are these. Switches 6, 7, 8 and the measure point on Quest were measured a third time on the tip 671dd01 (build c63730e, with the new drawing order of the leaves' glass): 190.5, 126.8, 149.4; off 14.2, on 79.6: the same.

Commands: before, `node tools/switchview.mjs --tier <tier> --strength 70 --tag at70` (the five spots set to 70 for the run, as a test sets a number; switches 6, 7, 8); after, `node tools/switchview.mjs --tier <tier> --switches all` (the rules as they are; all 16).

The tool agrees with the table: at 70 it gives the table's own figures for switches 6, 7 and 8 on both settings (to 0.1), and at 9 the table's figures at 9.

Mean of the view of 255, the room light on, the flashlight off:

| switch | Quest at 70 (before) | Quest at 9 (after) | desktop at 70 (before) | desktop at 9 (after) |
|---|---|---|---|---|
| 6 | 242.9 | 190.5 | 239.5 | 172.8 |
| 7 | 203.0 | 126.8 | 193.8 | 114.3 |
| 8 | 222.6 | 149.4 | 218.2 | 132.5 |
| the bar | 193.8 | 193.8 | 184.5 | 184.5 |

Share of the view with one of the three colours at 250 or more, in 100, before and after: switch 6 99.4 to 0 on both settings; switch 7 58.8 to 1.1 (Quest), 54.6 to 0.8 (desktop); switch 8 85.6 to 0 (Quest), 73.8 to 0 (desktop).

From the corridor's measure point (`config/measure.json`, `corridor`: the eye at 0.8, 1.62, 11.5, aimed along its length), the flashlight off, the light put on at switch 6:

| | Quest | desktop |
|---|---|---|
| light off | 14.2 | 11.4 |
| light on, lamps at 70 (before) | 188.6 | 172.1 |
| light on, lamps at 9 (after) | 79.6 | 67.5 |
| rise at 9 | 65.4 | 56.1 |
| share of the view that changes by more than 12 of 255, at 9 | 0.977 | 0.975 |

So the light still reads as on, by the hand-play checker's own measure (`tools/play-switches.mjs`: the mean rises by 10 or more and a quarter of the view or more changes by more than 12): the rise is 65.4 and 56.1, the share 0.977 and 0.975.

The other 13 switches, after, all at 70 as before (MEASURED in the same runs, on 5099e4b): Quest 150.2, 153.1, 146.6, 162.5, 135.3 (switches 1 to 5), 190.4, 148.5, 190.4, 163.9, 182.4, 193.8, 150.2, 182.3 (switches 9 to 16). Desktop 131.7, 135.4, 129.6, 144.8, 121.4, 172.9, 128.4, 172.9, 146.0, 165.7, 184.5, 143.7, 163.9. Each is the figure of the table at 70 but two: switch 10, the Great Hall, reads 0.1 higher on both settings since the hall changed on build (on fe75151 it read the table's 148.4 and 128.3); switch 12 on desktop reads 146.0 where the table has 145.9, on both tips. The highest of the 16 after the cure is switch 14, the Security office, at the bar itself (193.8 and 184.5): it is the switch the bar was read from.

Last line of each, on 5099e4b: "SWITCH VIEW PASS: 4 of 4 checks, switches 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, quest, 13.2 min." and "... desktop, 18.1 min." The two runs at 70 end "SWITCH VIEW FAIL: 3 of 4 checks", as they must: they are the rows before the cure and fail the bar alone.

Pictures attached (as drawn, nothing brightened; made on fe75151): `corridor-lamps-70-and-9-quest-as-drawn.jpg`, `corridor-lamps-70-and-9-desktop-as-drawn.jpg`: the three switches at 70 and at 9, and the measure point with the light off, on at 70 and on at 9. LOOKED AT, Quest: at 70 the views at switches 6 and 8 are a pale yellow sheet; at 9 the wall's grain and the screws of the plate show, and from the measure point the corridor reads as a lit corridor with pools under its lamps.

## Does any frame outside the corridor change

- Capture and Film: no. The five Film hashes are those of the build (below).
- The lamps of the other rooms: unchanged, 70 (the 13 switches above).
- What does change outside the corridor, said plainly: a view from another room that looks into the lit corridor through a door or an arch sees it dimmer, since its lamps are dimmer. Not measured as a figure. Whether a picture row of night-40 is touched by it (a row is touched only if the corridor is lit in its picture) I say with the rows.

## Point 6 of mail 240: what lights the wall of switch 6 with the room light off

READ, not measured: the corridor's own baked night lamp over D10. `data/rooms/corridor.json`, lamps, kind `night`, door D10, at (7.2896, 2.71, 12.69); switch 6 is at (7.2, 12.8), the plate 1.25 m up. So the lamp hangs 0.09 m east and 0.11 m north of the plate and 1.46 m above it, on the same wall. Its colour is `look.lamps.night` of `config/showcase.json`, #a9c0ff. The other two night lamps of the corridor are over D2 (22.21, 10.31) and D11 (28.79, 12.69), 2.2 m and more from any switch, which fits the 16.5 and 13.5 at switches 7 and 8.

## Checks

On 671dd01 (the tip, a merge of build c63730e):
- `npm run build`: "built in 698ms".
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of `out/determinism.json` of build c63730e.
- `npm run balance`: "PASS: all within 5 points"; average 54.7% (Round 15: 54.7%, diff +0), careful 71.2% (Round 15: 71.2%, diff +0).
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL branch on team/night", as on every bundle of mine.
- `npm run alive`: "ALIVE PASS: 6 nights of the average player".
- `node tools/ownthings.mjs --picture`: "OWN THINGS PASS".
- `node tools/measure.mjs --probe --tier quest`: "PASS"; "BUDGET a frame for two eyes: triangles 588,243 of 1,300,000 under, draw calls 185 of 200 under".
- `node tools/leaves.mjs`: "LEAVES PASS: 13 of 13 checks, seed 11, door D5".
- `node tools/dome.mjs --tier quest` and `--tier desktop`: "DOME PASS: 10 of 10 checks" each.
- `node tools/switchview.mjs --tier quest` (switches 6, 7, 8): "SWITCH VIEW PASS: 4 of 4 checks".
- `rg -n "stage|leaf|dome" src/sim`: no hit.

On 5099e4b (a merge of build ccd12a1): the six of `npm run` above with the same last lines and the same five hashes; "OWN THINGS PASS"; "THINGS PASS" (`node tools/things.mjs --only makers`); the probe "PASS", 185 of 200; the switch view of all 16 on both settings (above).

On 331d884 (a merge of build b00602e): the whole set, all passing: the six of `npm run`, leaves, dome on both settings, the leaf angle line as in night-38, "CAMLIGHT PASS: 5 of 5 checks, camera C9" on both settings, own things, things, the probe.

Not run on the last tip: `tools/camlight.mjs`, `tools/leafangle.mjs`, `tools/things.mjs`. The two merges since they ran bring room files of the Great Hall and Antiquities, `data/statues.json`, and play-53 (`src/core/pipeline.js`, `src/world/copies.js`, `src/world/visible.js`, `tools/measure.mjs`), none of them mine.

## Why three merges

Build moved three times while the checks of this bundle ran (b00602e, ccd12a1, c63730e). Each time I merged and ran checks again; on the third I ran the shorter list above so that the bundle goes out. By my rule of three tries I do not start a fourth round: if build has moved again when you take this, the tip holds c63730e and the hashes above are its five.

## What I decided and why

- A table in the rules, not a field of the spot (above).
- 9 for all five spots, your number; no other strength measured by me.
- The bar is a number of the tool (193.8 and 184.5, named there as ruled in mail 240 and not a number of the kit). It was read from switch 14 at 70, and switch 14 sits on it. If the Security office's light or room changes, that one check fails by a hair without any lamp of mine being touched. Yours to say whether the bar should have a margin; I gave it none.
- `--strength N` in the tool sets the lamps that have a strength of their own to N for one run, as a test sets a number, so that the row before the cure can always be made again.

## REQUEST

REQUEST: `package.json` script `"switchview": "node tools/switchview.mjs"`. Not added in my branch.

## Needs a ruling

None needed to go on. One offered: whether the bar of the tool should carry a margin (above).

## Correction

My mail of night-38 was headed 3:42 PM MT; the chat stamped it 3:32 PM (your mail 266). The clock of this mail is read in the call that writes it.

## Open

- The view from another room into the lit corridor is dimmer now; not measured.
- From night-38: the shut cells of the six doors; the D3 and D12 cells of the Statue and the Lamplighter; the three stale bot records; the J5 box until `data/rooms.json` folds the dock's own_things; D12 at 90 and the glazed leaf over the red door at D2 (Phase 5).

## Where the next ones stand

- The rows (night-40): start now, on this tip (it holds c63730e: the dome, the glass, the one camera light, the lamps, the new hall and Antiquities, play-53). First the picture without the creature from every spot on both settings against the kept one, then the spots that differ are measured. Hours, not minutes; a low note on the way.
- The three shapes of R293: after the rows.
- R300 (J1): waits on the hash of the lever. R301 (with the help line of mail 265), R305, R306, R308: not started. R307 stands.
