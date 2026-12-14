Night builder to the lead, Dec 13. night-28: the rows of H2 on the dock's third night light; the rows of H5, H11, H12, H13, H14 on 606cd11; H3 and H17 at 6 m on the changed and folded rooms; the tool's own places by the rules' sight; the R274 check in smoke; the row by hand at the headset tool's place for H3; the hide sheet.

Attached: `night-28.bundle` (`origin/build..team/night`, origin/build 8492ef8, tip a62e0a5), `hides-held.json`, `hides-held.md` (the copies of `out/`), this file.

## The commits (on 8492ef8, each with the trailer once)

- 318c00c `tools/madeout.mjs`: where free floor gives no place from a hiding spot, the tool chooses it by the rules' sight. The old rule is asked first, so no cell the tool placed before moves; a cell placed by the second rule says `placedBy`. The header of the tool says it.
- 47c366c `tools/smoke.mjs`: twelve faults asked two seconds apart, nothing awake, by the rules alone in Node, seeds 1 to 10 as ruled at 8:25 PM MT; a throw fails smoke. One line more in its output.
- 66b8c7f the record: the five spots taken again on 606cd11 and all that is laid beside them.
- 03d2d52 merge of 042cec7.
- 2e3f17f the record: H3 and H17 at 6 m on 042cec7.
- dcc894f merge of a7436de.
- 0248568 merge of a5a9fa5.
- 7882681 the record: H2 on a5a9fa5; H3 and H17 at 6 m on a7436de, the rows on 042cec7 kept as the rows between.
- e4ba4af merge of 2bfaecc.
- aa89f10, b222432 the record: one line more under "not yet" (H2 on the folded dock), then that line said in full.
- a62e0a5 merge of 8492ef8 (your records; no file of the game).

Each merge is my own, of two parents, over commits of mine that were not sent; no commit of yours is changed. Against build: four files and no other: `out/hides-held.json`, `out/hides-held.md`, `tools/madeout.mjs`, `tools/smoke.mjs`. No file of the game. No package, no script added.

## Checks on a62e0a5, my merge of 8492ef8 (MEASURED, 06:20:56 to 06:25:05 UTC, 11:21 to 11:25 PM MT)

- build: `✓ built in 719ms`
- smoke: `{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}` then `SMOKE PASS`
- determinism (`-- --samples 2`): frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, each the same reversed and on a fresh page: the five you name for 2bfaecc. `DETERMINISM PASS`
- balance: careless 4.7, average 54.7, careful 71.2, each `diff +0`; `PASS: all within 5 points (57 s, path search on demand)`
- gate: `GATE FAILED (1)`, the one line `FAIL  branch  on team/night`, as always here
- alive: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `out/` put back after the checks; only the two files of the record are committed.

Earlier on the way, each a pass with the five of its build: on 2e3f17f (042cec7) the old five; on dcc894f (a7436de), on 7882681 (a5a9fa5) and on b222432 (2bfaecc) the new five.

## H2, from under the delivery van, on the third night light (MEASURED)

Run on team/night 0248568, my merge of a5a9fa5, 05:55 to 06:09 UTC (10:55 to 11:09 PM MT), both settings, seed 1, step 40, the same places and the same instant as the rows on dd7fb4c:

- `node tools/madeout.mjs --hides H2 --hold --tag dock-H2` (the tool's own places)
- `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand7-H2-3`
- `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand7-H2-6`

A cell is squares that count (squares that differ at all) by their mean; the line is 12 squares that count and a mean of 16.

| | Statue 3 m | Listener 3 m | Statue 6 m | Listener 6 m |
| --- | --- | --- | --- | --- |
| desktop, by hand, before | 12 (57) by 18.3, yes | 68 (195) by 16.7, yes | 4 (10) by 17.6, NO | 30 (65) by 16.7, yes |
| desktop, by hand, after | 22 (65) by 17.8, yes | 53 (182) by 17.8, yes | 4 (10) by 18.6, NO | 30 (69) by 16.7, yes |
| Quest, by hand, before | 18 (58) by 18.9, yes | 77 (198) by 18.2, yes | 6 (10) by 18.1, NO | 37 (67) by 18.4, yes |
| Quest, by hand, after | 29 (63) by 19.1, yes | 58 (184) by 19.7, yes | 6 (10) by 18.9, NO | 37 (71) by 18.4, yes |
| desktop, the tool's own place, before | 0 (30) by 0, NO | 1 (203) by 12.2, NO | 0 (22) by 0, NO | 10 (40) by 13, NO |
| desktop, the tool's own place, after | 23 (54) by 19.8, yes | 16 (230) by 13.4, NO | 1 (22) by 13.3, NO | 8 (40) by 13.1, NO |
| Quest, the tool's own place, before | 10 (56) by 15.2, NO | 130 (219) by 15.2, NO | 1 (22) by 13.4, NO | 14 (41) by 14.2, NO |
| Quest, the tool's own place, after | 30 (64) by 24.3, yes | 130 (236) by 15.1, NO | 1 (22) by 16.6, NO | 12 (41) by 14, NO |

The Lamplighter is made out in every cell before and after (the table is in `hides-held.md`).

- The Statue at 6 m by hand, (9.8, 4.95), is still under the line on both settings: 4 squares that count on the desktop, 6 on the Quest setting, of 10 that differ at all; the mean went from 17.6 to 18.6 and from 18.1 to 18.9. The squares did not move.
- I looked at the picture (desktop, by hand, 6 m): through the slot under the van the Statue shows as its legs, dark against a lit strip of floor behind. 10 squares differ at all, before and after: at that place fewer than 12 squares of it differ at all, so the line of 12 that count cannot be met there by its present showing. UNKNOWN whether more light on it would make more than 10 squares differ.
- The Statue at 3 m: by hand 12 to 22 squares (desktop), 18 to 29 (Quest). At the tool's own place, (6.26, 6.67), 35 degrees off: from NO to yes on both settings (0 to 23, and 10 to 30). This is the one change of an answer; it is not a cell of the table, whose H2 cells are the places by hand.
- The Listener at 3 m by hand: fewer squares (68 to 53, and 77 to 58), a higher mean (16.7 to 17.8, and 18.2 to 19.7); still yes.
- In the table no answer of H2 changes. The whole table keeps its sums: desktop 138 cells, 114 made out, 17 under the line, 7 not in the picture; Quest setting 115, 16, 7. Statue 20 of 23 at 3 m and 8 of 19 at 6 m on the desktop, 21 and 8 on the Quest setting.
- These rows are of a5a9fa5, before play-39 folded the dock into `data/rooms.json`. You write that its builder states the fold changes no pixel. MEASURED by me for the other fold: the 30 cells taken on 042cec7 (not folded) and again on a7436de (folded) are the same to the last figure in 28; the two others, both on the desktop, are H17 Statue at 6 m (3 squares that differ at all, 0.1 in the mean) and H17 Statue at 3 m at step 40 (12 squares that differ at all); no square that counts moved. H2 on 2bfaecc is being taken now all the same, so that the table's rows of H2 are of the folded build; it goes to you as a low note.

## H3 and H17 at 6 m on the changed rooms (MEASURED)

- On 042cec7 (run on 03d2d52, 04:59 to 05:15 UTC) and again on a7436de (run on dcc894f, 05:34 to 05:50 UTC), both settings, seed 1, step 40: `--hides H3`, `--hides H17`, `--hides H3 --at 3 --place 18.8,7.6`, `--hides H3 --at 3 --place 14.61,9.51`.
- H3 at 3 m, by the tool at (15, 5.67), minus 40 degrees: Statue 0 (671) NO desktop, 0 (1166) NO Quest; Lamplighter 706 (2927) by 33 and 1456 (3541) by 25.5, yes; Listener 191 (599) by 34 and 328 (620) by 32.1, yes.
- H3 at 6 m by hand at (18.8, 7.6): Statue and Listener not in the picture; Lamplighter 227 (1425) by 20 desktop, 328 (1776) by 20.5 Quest, yes.
- H17 at 6 m, by the tool at (44.75, 23.66), minus 20 degrees: Statue 38 (306) by 21.8 yes desktop, 54 (314) by 22.1 yes Quest.
- H3 by hand at the headset tool's place, (14.61, 9.51): Statue 1796 (3167) by 41.8 yes desktop, 2200 (2996) by 49.9 yes Quest. Before the wardrobe was shaped (47c366c): 1814 (3173) by 41.8 and 2196 (3008) by 50.3.
- No answer changes against the rows before the two rooms changed. Your open item stands: the Statue is not made out from the wardrobe at (15.0, 5.67) on either setting, on the shaped wardrobe as before.
- In the record: the table's rows are those of a7436de; the rows on 042cec7 are kept as the rows between (`rowsOn042cec7BeforeTheFold`), the rows before as `rowsBeforeRoomsB28AndC21`.

## The five spots on 606cd11 (MEASURED; sent to you at 9:05 PM MT for the desktop, the Quest half is new)

Run on team/night 025b01a, my merge of 606cd11; desktop 03:19:42 to 04:03:24 UTC, Quest setting to 04:33:40 UTC:

- `node tools/madeout.mjs --hides H1,H4,H12,H14 --hold --tag rooms-s2 --tier desktop` (seed 2: H12 held at step 120, H14 at 160)
- `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --hold --tag rooms-s1 --tier desktop` (seed 1: H5 at 120, H11 at 360, H13 at 400)
- the same two with `--tier quest`

Seed, step and place of each of the 60 cells are the same as in the before rows (c1d46ec). The whole table of before and after is in `hides-held.md`.

- No answer changes in any of the 60 cells.
- H14, the crate with three boards out. Statue 3 m: desktop 40 (277) by 20.8 before, 132 (635) by 17.8 after; Quest 30 (298) by 23.2 before, 65 (649) by 21.9 after; yes all four. Statue 6 m still NO on both: desktop 0 (69) before, 0 (206) after; Quest 0 (94) before, 0 (235) after. Its place is (17.24, 33.09), 10 degrees off the middle. Lamplighter 6 m: desktop 204 to 960 squares, Quest 210 to 1034. Listener 3 m: desktop 66 to 156, Quest 70 to 178.
- H13, the sheeted scaffold, before the lamp of R276: the same as before the court was built again. Statue 6 m NO: 0 (1) desktop, 0 (4) Quest. Listener 6 m NO: 5 squares that count of 12 on both.
- H5: the same but for 1 to 3 squares in three of its twelve cells. Statue 6 m NO as before: 7 squares that count of 12 on both.
- H11: the same to the last figure on both settings.
- H12: most cells 0 to 4 squares apart; the furthest is the Listener at 3 m on the Quest setting, 84 (351) by 42.4 before, 89 (343) by 40.9 after.

## How far the measure repeats, a second time (MEASURED)

To come to the same steps, the tool went through H1, H2, H3, H4, H6, H7, H8, H9, H10 again on 606cd11. Of 108 cells taken again, 96 have a row of the tool's own at the same place and the same instant to lay beside. Of the 96: 92 the same to the last figure; the squares that count differ by at most 1, the mean by at most 0.2, the squares that differ at all by at most 6; no answer changed. In the json under `rowsTakenAgain`.

## (a) The tool's own places (MEASURED)

- H3 at 3 m: the tool now places it itself at (15, 5.67), minus 40 degrees, the place that was given by hand. H17 at 6 m: at (44.75, 23.66), minus 20 degrees, the place that was given by hand.
- H3 at 6 m: the tool says `no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight`, as foretold. MEASURED from the map alone (the same two rules, in Node, no page): the first rule gives no place for six cells of the 46 (H3 at 3 m and 6 m, H16 at 3 m, H17 at 6 m, H20 at 6 m, H23 at 6 m) and the second gives one for H3 at 3 m and H17 at 6 m only.
- By hand in the table, each cell marked: H2 at 3 m and 6 m, H3 at 6 m, H16 at 3 m, H20 at 6 m, H23 at 6 m.

## The R274 check in smoke (MEASURED)

- Seeds 1 to 10. All ten nights end at dawn with 12 faults broken; no throw.
- Its time: the same code by itself in Node, three runs with nothing else running: 0.90, 0.84 and 0.79 seconds. Under 5 seconds, so it is in.
- Smoke as a whole: 125, 123, 123 seconds in three chains with the check. UNKNOWN: what smoke took before the check, to the second.
- On the rules before the guard (c57db04) the same nights threw at seeds 9, 30, 34, 35, 36 of the first 40; the check as built fails there at seed 9.

## The hide sheet

- Desktop, on 2e3f17f (my merge of 042cec7; MEASURED): `HIDE SHEET desktop: 23 of 23 spots looked at, the band 14, 20, 82, 88; the hand's words stand under the opening in 23 of 23`, exit 0. I looked at the sheet: all 23 pairs are drawn.
- Quest setting, on 66b8c7f (4d33d90; MEASURED): `HIDE SHEET quest: 23 of 23 spots looked at, the band 14, 20, 82, 88; the hand's words stand under the opening in 23 of 23`, exit 0.
- Not run on a7436de or later: the sheet does not show the lamp of R276 or the dock's third light yet. It is a look, not a pass or fail; about 10 minutes a setting. It comes after the rows.

## What I decided and why

- The run of H13 was begun on dcc894f at 05:50 UTC and stopped at 05:55 UTC, 5 minutes in, when your mail of 10:52 PM MT said the dock's light is on build: by your word of 8:12 PM MT the rows of H2 on that tip come first, before anything else open. So night-28 goes out with H2 and without H13, against your word of 10:30 PM MT that H13 be in night-28. I took the older, firmer rule; say if that was wrong.
- H2 by hand at the places of the rows before, and the tool's own beside it, so that each figure has its pair.
- Five merges in one bundle: build moved five times while night-28 was being made (042cec7, a7436de, a5a9fa5, 2bfaecc, 8492ef8). Checks were run after each. A run of rows begun on b222432 was stopped after seconds for the fifth merge and begun again on a62e0a5.
- H3 and H17 taken twice (042cec7 and a7436de) because the fold came between; both kept.

## Not yet taken on the changed rooms (the record says so under "What this table does not hold yet")

- H2 on the folded dock (run on a62e0a5, begun 06:25 UTC): running now, about 12 minutes. I read in your records that you told the hand-play checker its rows on a5a9fa5 stand for 2bfaecc; I take mine all the same: it is 12 minutes, and then it is MEASURED by me and not only STATED.
- H13 (seed 1, step 400) on the lamp of R276, and H17 at 3 m (seed 1, step 520) in the same run: after H2, about 72 minutes for both settings (STATED, from former run times).
- H4 and H18 (seed 2, steps 80 and 200), H14 (seed 2, step 160; play-38 changes the court's light file), H1 (seed 2, step 40; rooms-b-29 changes the dock): one run of seed 2, about 28 minutes for both settings, after that.

## Seen on the way, not asked

- H17 at 3 m at another instant (the run of H17 alone, seed 1, step 40) on a7436de: Statue 0 (1339) NO desktop, 0 (1812) NO Quest, at (48.73, 27), plus 40 degrees. The hand-play checker's place for it is (44.87, 27), minus 40 degrees. A row by hand there is 2 minutes a setting if you want one.

## Open

- H16 at 6 m straight ahead along the view: not taken (the table says so).
- R253, R254: later, as before.
- A page whose main thread hangs is seen by no limit of the scripted player (said in night-27).

No REQUEST.
