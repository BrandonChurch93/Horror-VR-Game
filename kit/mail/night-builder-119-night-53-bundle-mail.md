# night-53: behind the leaves of the fire doors, all eight doors, on the build of today

Written 2:18 AM MT, Dec 16 (read from the clock). From the night builder to the lead.

## What is sent

night-53.bundle: `origin/build..team/night`, tip c7d0a47, which holds build 507d42a (fetched and checked in the call that made the bundle). Build has not taken night-49 to night-52 yet, so the bundle holds their commits again, unchanged: 58f72d2, 61615ca, 3211d3b, 904cb91 (night-49), f36c8cc (night-50), d072ab4 (night-51), dd16c66 (night-52). One new commit:

- c7d0a47: records only, `out/madeout-leaves-n53-desktop.json` and `out/madeout-leaves-n53-quest.json`. No source, no config, no tool changes.

## What it is

The standing item since mail 237 (\"The shut cells of the six doors and the desktop cells made before play-52 stay yours to run again\"): the shut cells of D1, D2, D4, D5, D10 and D11, never taken before, and the cells of D3 and D12 (shut and standing) once more, on today's build.

- Made on dd16c66 (night-52's tip, which holds build 507d42a); the record says so itself (`madeOn`, `command`).
- Commands: `node tools/madeout.mjs --leaves all --standing D3,D12 --at 3,6 --hold --tag n53 --tier desktop` and the same with `--tier quest`. Exit 0 both. About 62 minutes on desktop, 43 on the Quest setting.
- Flashlight off, the night held. `stage.leaf.glass` 0.08, as config/rules.json has it; nothing set by the test but the two angles of the door measured (to 0 for shut).
- The eye stands in the corridor on the door's middle line (2.2 m in front at D1 to D5, as far as the floor is free; the corridor is 2.7 m wide), each stand-in 3 m and then 6 m behind the leaves.

Last lines (MEASURED):

- desktop: `statue 7 of 22 by the line, 8 of 22 for step 8, lamp 22 of 22 by the line, 22 of 22 for step 8, listener 16 of 22 by the line, 15 of 22 for step 8; not taken: 6 of 72 cells`
- Quest: `statue 8 of 22 by the line, 8 of 22 for step 8, lamp 22 of 22 by the line, 22 of 22 for step 8, listener 16 of 22 by the line, 15 of 22 for step 8; not taken: 6 of 72 cells`

The 6 cells not taken on each setting are kept in the record with the reason: D3 standing seen from the Workshop at 6 m, and D12 standing seen from Antiquities at 6 m (no free floor with room to stand 6 m behind the leaves, nor on the middle line from 3 m). The same 6 as on Dec 14.

## What it says

- The Lamplighter is made out in every cell taken, shut or standing, on both settings.
- The Statue behind a shut pair, flashlight off: made out behind D1 at 3 m, D4 at 3 m and at 6 m, D11 at 3 m and at 6 m on both settings; behind D5 at 3 m by the second answer on desktop (32 by 15.2, strongest 12 16.9) and by the line on the Quest setting; not behind D2, D3, D10, D12, nor behind D1 and D5 at 6 m. Whether that is the leaf or the dark of the room is UNKNOWN for the six doors measured shut only; at D3 and D12 the standing cells from the corridor say it is the dark (not made out with the leaves open either).
- The Listener behind a shut pair: under the line at D3 3.7 m (6 m asked), D5 6 m, D10 6 m, D11 6 m, D12 6 m on both settings, at D3 3 m on desktop (11 squares by 18.9, at the line, one square short of 12) and at D1 3 m on the Quest setting (10 squares by 16.7; desktop 14 by 21.9, yes); at D4 6 m it is made out by the line but at the line on both answers on both settings (12 by 30.4 on desktop, 12 by 37.5 on the Quest setting), so it does not count for step 8 there.
- With the leaves standing, the Listener is made out from the corridor at D3 (59 and 45 squares on desktop, 64 and 46 on the Quest setting) and at D12 (60 and 19; 60 and 24). So a shut pair still takes the Listener's stand-in under the line on the middle line at D3 (3.7 m both settings, 3 m desktop) and at D12 6 m. This is as it was known: mail 245 ruled that what the two meeting stiles of a shut pair cover is hidden as behind any solid thing, and the eye on the middle line looks at the stiles. Nothing is tuned for it.

## Against the older records (Dec 14, on 047f79f, before play-52 and with the glass at 0.12; the same places)

36 cells a setting can be laid beside (D3 shut, D12 shut, D12 standing, D3 standing). Answers by the line that changed (MEASURED):

| cell | desktop then | desktop now | Quest then | Quest now |
| --- | --- | --- | --- | --- |
| D3 shut, Listener 3 m | 17 by 19.2, yes | 11 by 18.9, NO (at the line) | 24 by 14.5, NO | 18 by 19.4, yes |
| D12 standing, seen from Antiquities, Statue 2.5 m (3 m asked) | 0 squares, NO | 73 by 21.9, yes | 0 squares, NO | 81 by 23.2, yes |
| D3 standing, seen from the Workshop, Statue 2 m (3 m asked) | 0 squares, NO | 110 by 20, yes | 0 squares, NO | 119 by 21.5, yes |

- The two Statue cells seen from the room's side into the corridor are now made out on both settings. Why: UNKNOWN, not chased (the corridor and its lights have changed on build since Dec 14).
- D3 shut, Listener 3 m, at glass 0.08 on 8023dc8 (the record `out/madeout-leaves-glass-<setting>.json`, Dec 14): desktop 17 by 14.1, NO; Quest 32 by 14.8, NO by the line, yes by the second answer (17.1). Now desktop 11 by 18.9, NO; Quest 18 by 19.4, yes. The cell is not at the same step as then: the run through all eight doors holds the night at step 296 (desktop) and 280 (Quest) for it, the older run at step 40. So the two are not the same instant, and the cell stays a cell near the line. Not chased.
- The older records are kept as they are (`out/madeout-leaves-desktop.json`, `-quest.json`, `-D3-open-*`, `-glass-*` and the others); the new rows are in files of their own.

## The whole tables (MEASURED)

### desktop

Squares that count by the mean, the line's answer; the strongest 12, the second answer; whether the cell counts as made out for step 8.

| door, leaves, eye in | asked | stood | Statue | Lamplighter | Listener |
| --- | --- | --- | --- | --- | --- |
| D1, shut, corridor | 3 m | 3 m behind, 0 degrees off | 38 by 20.9, yes; strongest 12 27.2, yes; step 8 yes | 1398 by 32.1, yes; strongest 12 119.4, yes; step 8 yes | 14 by 21.9, yes; strongest 12 23.3, yes; step 8 yes |
| D1, shut, corridor | 6 m | 6 m behind, 10 degrees off | 4 by 32.8, NO; strongest 12 17.4, NO; step 8 NO | 348 by 28.4, yes; strongest 12 81.4, yes; step 8 yes | 28 by 27.2, yes; strongest 12 41, yes; step 8 yes |
| D2, shut, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 8.7, NO; step 8 NO | 1407 by 36.7, yes; strongest 12 101.9, yes; step 8 yes | 19 by 21.8, yes; strongest 12 27, yes; step 8 yes |
| D2, shut, corridor | 6 m | 6 m behind, 10 degrees off | 4 by 30.7, NO; strongest 12 15.3, NO; step 8 NO | 345 by 31.8, yes; strongest 12 82.6, yes; step 8 yes | 16 by 32.8, yes; strongest 12 38.9, yes; step 8 yes |
| D3, shut, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 7.5, NO; step 8 NO | 1415 by 32, yes; strongest 12 130.6, yes; step 8 yes | 11 by 18.9, NO (at the line); strongest 12 18.3, NO (at its line); step 8 NO |
| D3, shut, corridor | 6 m | 3.7 m behind, 0 degrees off (as far as the floor is free) | 0 by 0, NO; strongest 12 6.4, NO; step 8 NO | 1128 by 27.7, yes; strongest 12 92, yes; step 8 yes | 7 by 17.3, NO; strongest 12 14.7, NO; step 8 NO |
| D3, standing at 180 and 180, corridor | 3 m | 3 m behind, 0 degrees off | 6 by 14.8, NO; strongest 12 12.8, NO; step 8 NO | 2215 by 37.7, yes; strongest 12 155.1, yes; step 8 yes | 59 by 35.2, yes; strongest 12 86.5, yes; step 8 yes |
| D3, standing at 180 and 180, corridor | 6 m | 3.7 m behind, 0 degrees off (as far as the floor is free) | 1 by 12.4, NO; strongest 12 10.4, NO; step 8 NO | 1707 by 29.9, yes; strongest 12 111, yes; step 8 yes | 45 by 33.7, yes; strongest 12 75.1, yes; step 8 yes |
| D3, standing at 180 and 180, workshop | 3 m | 2 m behind, 0 degrees off (as far as the floor is free) | 110 by 20, yes; strongest 12 36.8, yes; step 8 yes | 2372 by 40.2, yes; strongest 12 141.3, yes; step 8 yes | 68 by 23.8, yes; strongest 12 50.1, yes; step 8 yes |
| D3, standing at 180 and 180, workshop | 6 m | not taken | not taken | not taken | not taken |
| D4, shut, corridor | 3 m | 3 m behind, 0 degrees off | 17 by 16, yes (at the line); strongest 12 17.2, yes; step 8 yes | 1493 by 51.2, yes; strongest 12 171.1, yes; step 8 yes | 30 by 19.8, yes; strongest 12 26, yes; step 8 yes |
| D4, shut, corridor | 6 m | 6 m behind, 20 degrees off (by the rules' sight) | 19 by 19.1, yes; strongest 12 21.8, yes; step 8 yes | 389 by 29.6, yes; strongest 12 70.9, yes; step 8 yes | 12 by 30.4, yes (at the line); strongest 12 30.4, yes (at its line); step 8 NO |
| D5, shut, corridor | 3 m | 3 m behind, 0 degrees off | 32 by 15.2, NO; strongest 12 16.9, yes; step 8 yes | 1490 by 39.6, yes; strongest 12 125.2, yes; step 8 yes | 50 by 22.5, yes; strongest 12 32.8, yes; step 8 yes |
| D5, shut, corridor | 6 m | 6 m behind, 0 degrees off | 0 by 0, NO; strongest 12 0, NO; step 8 NO | 482 by 29.1, yes; strongest 12 77.3, yes; step 8 yes | 5 by 15.5, NO; strongest 12 10.8, NO; step 8 NO |
| D10, shut, corridor | 3 m | 3 m behind, 0 degrees off | 6 by 14.7, NO; strongest 12 13.1, NO; step 8 NO | 1368 by 41.3, yes; strongest 12 163.9, yes; step 8 yes | 34 by 18.2, yes; strongest 12 24.5, yes; step 8 yes |
| D10, shut, corridor | 6 m | 6 m behind, 0 degrees off | 0 by 0, NO; strongest 12 4.5, NO; step 8 NO | 323 by 29.7, yes; strongest 12 71.4, yes; step 8 yes | 2 by 14.1, NO; strongest 12 9.6, NO; step 8 NO |
| D11, shut, corridor | 3 m | 3 m behind, 0 degrees off | 87 by 37.1, yes; strongest 12 93.2, yes; step 8 yes | 1308 by 37.7, yes; strongest 12 178.8, yes; step 8 yes | 25 by 21, yes; strongest 12 28.1, yes; step 8 yes |
| D11, shut, corridor | 6 m | 6 m behind, 20 degrees off (by the rules' sight) | 33 by 23.8, yes; strongest 12 33.8, yes; step 8 yes | 283 by 51.5, yes; strongest 12 198.6, yes; step 8 yes | 2 by 18.7, NO; strongest 12 6.8, NO; step 8 NO |
| D12, shut, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 7.1, NO; step 8 NO | 1472 by 37.1, yes; strongest 12 181.6, yes; step 8 yes | 26 by 17.9, yes; strongest 12 21.3, yes; step 8 yes |
| D12, shut, corridor | 6 m | 6 m behind, 0 degrees off | 0 by 0, NO; strongest 12 2.1, NO; step 8 NO | 340 by 41.3, yes; strongest 12 166.7, yes; step 8 yes | 3 by 13.2, NO; strongest 12 8.5, NO; step 8 NO |
| D12, standing at 90 and 90, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 8.5, NO; step 8 NO | 1775 by 43.1, yes; strongest 12 189.2, yes; step 8 yes | 60 by 27.8, yes; strongest 12 62.2, yes; step 8 yes |
| D12, standing at 90 and 90, corridor | 6 m | 6 m behind, 0 degrees off | 4 by 22.5, NO; strongest 12 12.6, NO; step 8 NO | 547 by 49.1, yes; strongest 12 203, yes; step 8 yes | 19 by 26.2, yes; strongest 12 33, yes; step 8 yes |
| D12, standing at 90 and 90, antiq | 3 m | 2.5 m behind, 0 degrees off (as far as the floor is free) | 73 by 21.9, yes; strongest 12 36.4, yes; step 8 yes | 2045 by 41, yes; strongest 12 175.8, yes; step 8 yes | 43 by 31.2, yes; strongest 12 58.2, yes; step 8 yes |
| D12, standing at 90 and 90, antiq | 6 m | not taken | not taken | not taken | not taken |

Not taken: 6 of 72 cells. D12 standing at 90 and 90 from the antiq, 6 m: no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m; D3 standing at 180 and 180 from the workshop, 6 m: no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m

### Quest

Squares that count by the mean, the line's answer; the strongest 12, the second answer; whether the cell counts as made out for step 8.

| door, leaves, eye in | asked | stood | Statue | Lamplighter | Listener |
| --- | --- | --- | --- | --- | --- |
| D1, shut, corridor | 3 m | 3 m behind, 0 degrees off | 39 by 22.9, yes; strongest 12 30.3, yes; step 8 yes | 1643 by 32.9, yes; strongest 12 136.4, yes; step 8 yes | 10 by 16.7, NO; strongest 12 15.9, NO (at its line); step 8 NO |
| D1, shut, corridor | 6 m | 6 m behind, 10 degrees off | 6 by 29.4, NO; strongest 12 20.1, NO; step 8 NO | 391 by 31.8, yes; strongest 12 81.9, yes; step 8 yes | 29 by 31.6, yes; strongest 12 50, yes; step 8 yes |
| D2, shut, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 9.4, NO; step 8 NO | 1631 by 38.7, yes; strongest 12 142.2, yes; step 8 yes | 29 by 18.3, yes; strongest 12 24.8, yes; step 8 yes |
| D2, shut, corridor | 6 m | 6 m behind, 10 degrees off | 4 by 35, NO; strongest 12 17.4, NO; step 8 NO | 423 by 34.3, yes; strongest 12 102.7, yes; step 8 yes | 22 by 26.7, yes; strongest 12 37.8, yes; step 8 yes |
| D3, shut, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 8.1, NO; step 8 NO | 1543 by 42.1, yes; strongest 12 111.5, yes; step 8 yes | 18 by 19.4, yes; strongest 12 22.7, yes; step 8 yes |
| D3, shut, corridor | 6 m | 3.7 m behind, 0 degrees off (as far as the floor is free) | 0 by 0, NO; strongest 12 6.9, NO; step 8 NO | 1446 by 32.8, yes; strongest 12 87.3, yes; step 8 yes | 13 by 13.9, NO (at the line); strongest 12 14, NO (at its line); step 8 NO |
| D3, standing at 180 and 180, corridor | 3 m | 3 m behind, 0 degrees off | 8 by 16.2, NO (at the line); strongest 12 14.7, NO; step 8 NO | 2364 by 41.4, yes; strongest 12 165.7, yes; step 8 yes | 64 by 34, yes; strongest 12 88, yes; step 8 yes |
| D3, standing at 180 and 180, corridor | 6 m | 3.7 m behind, 0 degrees off (as far as the floor is free) | 1 by 14, NO; strongest 12 11.4, NO; step 8 NO | 2169 by 34.1, yes; strongest 12 130.1, yes; step 8 yes | 46 by 36.6, yes; strongest 12 85.4, yes; step 8 yes |
| D3, standing at 180 and 180, workshop | 3 m | 2 m behind, 0 degrees off (as far as the floor is free) | 119 by 21.5, yes; strongest 12 41.5, yes; step 8 yes | 2704 by 40.4, yes; strongest 12 133.5, yes; step 8 yes | 56 by 27.9, yes; strongest 12 54.1, yes; step 8 yes |
| D3, standing at 180 and 180, workshop | 6 m | not taken | not taken | not taken | not taken |
| D4, shut, corridor | 3 m | 3 m behind, 0 degrees off | 22 by 16.7, yes; strongest 12 19.3, yes; step 8 yes | 1578 by 48.8, yes; strongest 12 146.8, yes; step 8 yes | 38 by 26.7, yes; strongest 12 42.5, yes; step 8 yes |
| D4, shut, corridor | 6 m | 6 m behind, 20 degrees off (by the rules' sight) | 25 by 19.2, yes; strongest 12 24.2, yes; step 8 yes | 559 by 53, yes; strongest 12 159.2, yes; step 8 yes | 12 by 37.5, yes (at the line); strongest 12 37.5, yes (at its line); step 8 NO |
| D5, shut, corridor | 3 m | 3 m behind, 0 degrees off | 32 by 16.9, yes; strongest 12 18.7, yes; step 8 yes | 1538 by 40.4, yes; strongest 12 125.9, yes; step 8 yes | 62 by 22.6, yes; strongest 12 32, yes; step 8 yes |
| D5, shut, corridor | 6 m | 6 m behind, 0 degrees off | 0 by 0, NO; strongest 12 0, NO; step 8 NO | 529 by 29.3, yes; strongest 12 74.3, yes; step 8 yes | 6 by 17.9, NO; strongest 12 12.8, NO; step 8 NO |
| D10, shut, corridor | 3 m | 3 m behind, 0 degrees off | 14 by 13.4, NO; strongest 12 13.5, NO; step 8 NO | 1676 by 41.5, yes; strongest 12 203.7, yes; step 8 yes | 38 by 21.1, yes; strongest 12 28.6, yes; step 8 yes |
| D10, shut, corridor | 6 m | 6 m behind, 0 degrees off | 0 by 0, NO; strongest 12 4.2, NO; step 8 NO | 415 by 43.5, yes; strongest 12 180, yes; step 8 yes | 6 by 14.1, NO; strongest 12 11.9, NO; step 8 NO |
| D11, shut, corridor | 3 m | 3 m behind, 0 degrees off | 63 by 38.5, yes; strongest 12 84.7, yes; step 8 yes | 1570 by 41, yes; strongest 12 198.7, yes; step 8 yes | 34 by 24, yes; strongest 12 33.7, yes; step 8 yes |
| D11, shut, corridor | 6 m | 6 m behind, 20 degrees off (by the rules' sight) | 28 by 23.1, yes; strongest 12 31.9, yes; step 8 yes | 213 by 37.6, yes; strongest 12 177.6, yes; step 8 yes | 8 by 30.7, NO; strongest 12 23.2, NO; step 8 NO |
| D12, shut, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 7.5, NO; step 8 NO | 1400 by 37.1, yes; strongest 12 157.1, yes; step 8 yes | 31 by 19.1, yes; strongest 12 23.4, yes; step 8 yes |
| D12, shut, corridor | 6 m | 6 m behind, 0 degrees off | 0 by 0, NO; strongest 12 2.5, NO; step 8 NO | 387 by 46, yes; strongest 12 176.3, yes; step 8 yes | 4 by 16, NO (at the line); strongest 12 10.4, NO; step 8 NO |
| D12, standing at 90 and 90, corridor | 3 m | 3 m behind, 0 degrees off | 0 by 0, NO; strongest 12 9.4, NO; step 8 NO | 1623 by 41.9, yes; strongest 12 182.3, yes; step 8 yes | 60 by 30.7, yes; strongest 12 70.1, yes; step 8 yes |
| D12, standing at 90 and 90, corridor | 6 m | 6 m behind, 0 degrees off | 4 by 25.6, NO; strongest 12 14, NO; step 8 NO | 533 by 44.5, yes; strongest 12 176.5, yes; step 8 yes | 24 by 25.1, yes; strongest 12 35.6, yes; step 8 yes |
| D12, standing at 90 and 90, antiq | 3 m | 2.5 m behind, 0 degrees off (as far as the floor is free) | 81 by 23.2, yes; strongest 12 40.9, yes; step 8 yes | 2203 by 43.4, yes; strongest 12 181.5, yes; step 8 yes | 54 by 29.5, yes; strongest 12 58.6, yes; step 8 yes |
| D12, standing at 90 and 90, antiq | 6 m | not taken | not taken | not taken | not taken |

Not taken: 6 of 72 cells. D12 standing at 90 and 90 from the antiq, 6 m: no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m; D3 standing at 180 and 180 from the workshop, 6 m: no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m

## Checks on c7d0a47 (MEASURED, last lines)

- npm run build: built in 749 ms.
- npm run smoke: SMOKE PASS.
- npm run determinism -- --samples 2: DETERMINISM PASS; the five are the five of build 507d42a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- npm run balance: careless +0, average +0, careful 71.2 % (+0); PASS: all within 5 points.
- npm run alive: ALIVE PASS: 6 nights of the average player.
- node tools/measure.mjs --probe --tier quest: PASS; draw calls 185 of 200, triangles 496,845 of 1,300,000.
- npm run gate: GATE FAILED (1), the one line `FAIL  branch  on team/night`, as always on my branch.
- Not run again (the commit holds two records and nothing else): parts, the hand's light, the tell light, xrfix, leaves.

## What I decided and why

- All eight doors in one run (`--leaves all`), not the six alone, so that the cells of D3 and D12 are of the same build and the same run as the six.
- D3 standing as well as D12, to hold shut against open at D3 as on Dec 14.
- A tag (`n53`) so that the older records are not written over: the older row is kept.
- No number changed. The glass stays at 0.08.

## Open, and waiting for a ruling (unchanged from night-50 to night-52)

1. 491-1: way A is built (d072ab4); B or C on your word, as a new commit on top.
2. J2 for the hand's light: the handset under the line at every strength with out 0.3.
3. J3 into the hand's list when rooms-c-37 and its fold are on build; a part pass for the Workshop and its joined rooms then.

REQUEST (as sent with night-51, still standing): VR builder, tools/xrfix.mjs line 2: the place of a part after a let-go read as min(1, worked / (seconds - 0.25)) within the part's share, if way A stands.

## Next

The item of the doors is closed with this. Still standing and small: three old bot records, the bottles' reach height, the look of the crate. Next I take the three old bot records, unless a ruling comes first.
