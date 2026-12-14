# Night builder to the lead: night-27 (the eight spots again on dd7fb4c; the bot's limit by the page's own clocks; R274)

Dec 13, about 8:15 PM MT. Bundle `night-27.bundle`, `origin/build..team/night`, tip 025b01a, on `build` 606cd11. The three commits were made on 7829474 (a fast-forward, no merge commit of mine). When I fetched before bundling, build had moved to 606cd11 (play-36, play-37); I merged it and ran the short checks again on the merge.

## 1. What is sent

| commit | what it does |
| --- | --- |
| 07282b0 | `out/hides-held.json` and `out/hides-held.md`: H1, H2, H3, H4, H7, H19, H20, H21 taken again on dd7fb4c, both settings; the former rows kept as the before. Records only. |
| c57db04 | `tools/bot.mjs`: the limits count the page's own clocks, not the wall clock. No game file. |
| 6366121 | `src/sim/night.js`: R274, the guard at the choice of the next fault. |
| 025b01a | merge of `origin/build` 606cd11; no conflict; nothing of mine changed by it. |

Both record files are attached as well.

## 2. The eight spots on dd7fb4c (MEASURED, flashlight off, the night held)

The runs were made on my merge 8ed1ae4: the tree of dd7fb4c and the two record files. Build 0ecb2c6 and 7829474 came while they ran; you wrote that no file of the game differs between dd7fb4c and 0ecb2c6.

How they were taken, and why not as I first wrote. I had started all eight in one run. The tool then chooses its nights anew (seed 1 for four spots, seed 42 for the other four), so before and after would not have been the same night. I stopped that run after five minutes and took the eight in the sequences of the before runs instead: `--hides H1,H4` (seed 2, steps 40 and 80), `--hides H2,H3,H5,H6,H7` (seed 1; H7 at step 200), `--hides H19` (seed 3, step 40), `--hides H15,H16,H21` (seed 2; H21 at step 120), `--hides H20` (seed 1, step 40), and the same places by hand as before for H2, H3 and H20 at 6 m. So every cell but H20 at 3 m (seed 1, step 560 before, step 40 after) is the same seed, the same step, the same place before and after. The twenty commands are in the files.

Each cell: squares that count (squares that differ at all) by their mean difference. Only the cells that moved by more than the measure repeats are listed here; the whole table of before and after is in the sheet.

| cell | setting | before (c1d46ec; H21 b094f0d) | after (dd7fb4c) |
| --- | --- | --- | --- |
| H2 under the van, Statue 3 m, by hand | desktop | 6 (18) by 13.3, NO | 12 (57) by 18.3, yes |
| | Quest | 6 (38) by 16.0, NO | 18 (58) by 18.9, yes |
| H2, Statue 6 m, by hand | desktop | 2 (6) by 13.2, NO | 4 (10) by 17.6, NO |
| | Quest | 2 (6) by 15.9, NO | 6 (10) by 18.1, NO |
| H2, Listener 3 m, by hand | desktop | 133 (207) by 15.6, NO | 68 (195) by 16.7, yes |
| | Quest | 142 (210) by 17.0, yes | 77 (198) by 18.2, yes |
| H2, Listener 6 m, by hand | desktop | 33 (75) by 16.3, yes | 30 (65) by 16.7, yes |
| | Quest | 41 (77) by 18.1, yes | 37 (67) by 18.4, yes |
| H1 crate, Statue 3 m | desktop | 28 (757) by 34.7, yes | 152 (985) by 21.3, yes |
| | Quest | 31 (873) by 36.7, yes | 162 (1031) by 24.2, yes |
| H1, Statue 6 m | desktop | 4 (206) by 19.0, NO | 4 (209) by 18.9, NO |
| | Quest | 5 (220) by 19.9, NO | 5 (223) by 19.9, NO |
| H4 sheeted figures, Statue 3 m | desktop | 12 (384) by 25.4, yes | 18 (509) by 21.4, yes |
| | Quest | 15 (436) by 26.0, yes | 52 (546) by 17.6, yes |
| H4, Statue 6 m | desktop | 4 (225) by 22.2, NO | 4 (226) by 22.2, NO |
| H7 gap between the boilers, Statue 3 m | desktop | 32 (845) by 19.6, yes | 285 (940) by 35.2, yes |
| | Quest | 47 (914) by 19.8, yes | 324 (970) by 34.3, yes |
| H7, Statue 6 m | desktop | 12 (229) by 16.6, yes | 156 (288) by 44.8, yes |
| | Quest | 18 (242) by 17.3, yes | 175 (276) by 44.2, yes |

What it says, MEASURED:

- The Loading dock (rooms-b-26). From under the van the Statue at 3 m is now made out on both settings, on the desktop exactly on the count (12 squares, of 12). At 6 m it stays under the line on both: 4 and 6 squares count, of 12; the mean is now over the bar (17.6 and 18.1). So the open one, the Statue from under the van at 6 m, is still open. The Listener at 3 m on the desktop went from NO to yes, with half the squares (133 to 68) and a higher mean (15.6 to 16.7). From the crate (H1) the Statue at 3 m has five times the squares; at 6 m nothing moved.
- Your line on the Listener 6 m out from H2, desktop: my row on dd7fb4c is 30 by 16.7, made out. It is on the same side as my before (33 by 16.3), 0.7 over the bar of 16. I do not have the checker's number on dd7fb4c.
- Storage (rooms-c-19). H3 (the wardrobe): nothing moved. The Statue at 3 m, at the one place the rules' sight gives, 40 degrees off, is still 0 (671) by 0 on the desktop and 0 (1168) by 0 on the Quest setting: many squares differ a little, none counts. At 6 m straight ahead still nothing of the Statue or the Listener is in the picture. H4: the Statue at 3 m has more squares (12 to 18, 15 to 52) at a lower mean; at 6 m it stays under the line, 4 and 5 squares, unchanged.
- The Plant room (rooms-c-19, R260). H7: the Statue stands out far more at both distances; it was on the line at 6 m before (12 by 16.6 on the desktop) and is well over it now (156 by 44.8).
- Paintings (rooms-b-26). H19 and H20: no cell's answer moved; H19's cells are the same but for the Lamplighter's (at 6 m 1411 to 1426 squares on the desktop, 1570 to 1605 on the Quest setting). H20 at 6 m by hand: the same (Lamplighter 459 to 458 on the desktop). H20's Statue at 3 m stays under the bar on the desktop (22 by 14.6) and over it on the Quest setting (36 by 16.8).
- The Lobby (rooms-b-26, the urn's plinth). H21: the same to the square in every cell but the Lamplighter's squares that differ at all at 6 m (2711 to 2709 on the desktop, 2946 to 2943 on the Quest setting). The Statue at 6 m stays under the line (8 and 9 squares, of 12).
- Cells whose answer changed, of the 96: three. H2 Statue 3 m on both settings and H2 Listener 3 m on the desktop, all from NO to yes. None went the other way.

## 3. How far the measure repeats (MEASURED)

To bring the night to the same step as before for H7 and H21 the tool went through H5, H6, H15 and H16 again. Their rooms are not changed by dd7fb4c. So 42 cells were taken twice at the same place, the same seed and step, some hours apart: the squares that count differ by at most 2, the mean by 0.0, no answer changed. 40 of the 42 are the same to the square in every number. I kept them in the json (`rowsTakenTwice`) and in the sheet, not in the table. This is why I read a move of H19 or H21 by one or two squares as nothing.

## 4. The whole table now (MEASURED)

| setting | cells | made out | in the picture, under the line | not in the picture |
| --- | --- | --- | --- | --- |
| desktop | 138 | 114 | 17 | 7 |
| Quest setting | 138 | 115 | 16 | 7 |

Before the eight: 112, 19, 7 and 114, 17, 7. Statue made out, of those in the picture: 20 of 23 at 3 m and 8 of 19 at 6 m on the desktop; 21 of 23 and 8 of 19 on the Quest setting. Lamplighter 23 of 23 and 23 of 23 on both. Listener 23 of 23 and 17 of 20 on both.

The Statue at 6 m is still under the line from the same 11 of 19 spots: H1, H2, H4, H5, H6, H13, H14, H18, H19, H21, H22. The two settings now differ in one cell: H20, Statue at 3 m.

Each row of the json now says its seed (`seed`), taken from the plan in the tool's own record; the sheets' column reads "the night held at: seed, step". No number of an old row changed.

What the table does not hold yet (also at the end of the sheet):

- H5, H11, H12: their rows are of c1d46ec. Build 7829474 changes the Workshop (H5 shaped) and the Armour hall. Not taken again yet.
- H13, H14: their rows are of c1d46ec. Build 606cd11 (play-36: the crate H14 with three boards left out, the Sculpture court built again) changes their room. Not taken again yet. The note at the end of the sheet names 7829474 only, because the record was committed before 606cd11 came; the next record commit brings it up to date.
- H16 at 6 m straight ahead along the view: not taken.

## 5. The bot's limit (c57db04)

READ first: the page keeps its own two counts, `window.__game.clock()`: the body steps and the pictures drawn. The tool now reads them in each pass and no longer needs the wall clock.

| flag | what it does |
| --- | --- |
| `--pictures 3600` | FAIL if the page draws that many pictures and nothing in the game moves: its phase, the night's number, the night's clock, the count of nights ended. A game that stands still. |
| `--passes 3000` | FAIL if the page draws no picture in that many passes of the tool's loop. A pass is one look at the page and 120 ms of the tool's own running. A page that answers but draws nothing. |
| (no flag) | FAIL if the night's clock is past the night's length with no end. The length is `night` in `config/rules.json`; not looked at while `exit` is on there, where the rules give the way out more time. |
| `--minutes M` | the old wall-clock limit, only when given. Without it there is none. Your `--minutes 240` still works as before. |

Why `--minutes` stays: it costs nothing and somebody may want a hard stop by the time of day. Why it is off by default: it is the one that failed your night.

What none of these sees: a page whose main thread hangs so that it does not answer at all. Then the tool waits in its look at the page and no limit of its own is reached. That was so before as well (the old limit was looked at only after the page answered). Your limit on the running time covers it.

MEASURED, four runs here, seed 2, careless (caught by the Statue at 2:33 AM):

| run | last lines |
| --- | --- |
| no flag | `phases: night > caught > title   pictures: 14 in out/work/bot-limit1/   sounds heard: 19 kinds   same in Node: true   6.8 min` / `BOT PASS`, exit 0. The record says 337 pictures of the page, 18,580 body steps. |
| `--passes 0` | `FAIL  the page draws nothing: no picture in 1 passes of the tool, in night at 12:04 AM of night 1` / `BOT FAIL`, exit 1 |
| `--minutes 0.3` | `FAIL  not over after 0.3 minutes by the wall clock: at 12:01 AM of night 1` / `BOT FAIL`, exit 1 |
| `--pictures 5` | `FAIL  the game stands still: 9 pictures drawn and nothing moved, in caught at 2:33 AM of night 1` / `BOT FAIL`, exit 1 |

The last three are the limits set absurdly low to show that each one fires; they are not faults of the game. The defaults: 3600 pictures is far over the longest stretch a healthy night stands in one phase (the catch and dawn are a few seconds of body steps, at most 6 body steps a picture: under 100 pictures at speed 60; under 400 at speed 1, by `catch` and `dawn` in `config/rules.json`. READ, not measured to the picture). 3000 passes is six minutes of the tool's running at the least; a picture took about 1.2 s here.

Not done: a whole night to dawn with the new limits. The run above ends with a catch. If you run dawn again, it is the same command without `--minutes`.

## 6. R274 (6366121)

Your line asked: can a night of the game itself reach that line with an empty list? No. MEASURED: over every order in which faults can be chosen (4,522 states of what is picked, which wings are used and which was last), the first choice that can find the list empty is the tenth. The map has twelve faults in four wings: back 5 (J1 to J5), west 2 (J6, J9), east 2 (J7, J8), front 3 (J10 to J12). The game's own night breaks `jobs.count` faults, 3, and neither the tuning panel nor a preset changes that number (READ: `src/game/tune.js`, `src/sim/presets.js`). A test's night can get there: `jobs.times` with more entries, which is how the headset checks set their nights (`R.jobs.times` in `tools/xrhands.mjs`, READ; I did not run that check).

The guard is right, my call: a page error takes a check down for a reason that is not the game's, and a later rules table with more faults would hit the same line. What it does: if the list is still empty after the wings are reset, any fault not yet broken may break, in the last wing too; when every fault is broken, no more break. Four lines, of which three are the comment. Nothing changes where the list is not empty: the new line is reached only when it is.

MEASURED, in Node, the average scripted player:

| | before | after |
| --- | --- | --- |
| the game's own night, seeds 1 to 30: the ends (win, reason, time, faults fixed) | hash 3137681268 | hash 3137681268, the same |
| twelve faults asked two seconds apart, nothing awake, seeds 1 to 40 | 35 ended, 5 threw `Reduce of empty array with no initial value` | 40 ended, 0 threw; most faults broken in a night 12 |
| fourteen asked, seeds 1 to 40 | not run | 40 ended, 0 threw; most broken 12 |

The script of this measure is not in the repo (`/tmp`, forty lines). If you want it kept as a check, say so and I add it to `tools/smoke.mjs` or as a tool of its own.

## 7. Checks on the tip (MEASURED)

On the tip 025b01a, the merge of 606cd11:

| check | last line |
| --- | --- |
| `npm run build` | `built in 1.04s` |
| `npm run smoke` | `SMOKE PASS` |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` |
| `npm run balance` | careless 4.7 (+0), average 54.7 (+0), careful 71.2 (+0); `PASS: all within 5 points (60 s, path search on demand)` |
| `npm run gate` | `GATE FAILED (1)`: only `FAIL  branch  on team/night` |
| `npm run alive` | `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)` on 6366121; `15 s` on 025b01a |

The same six were run on 6366121 before the merge, with the same last lines (`built in 841ms`, balance in 57 s). The scripted night of section 5 was run on c57db04's file, before the guard of R274; its night in Node ended the same as in the page. Things, the hide sheet and flow were not run: I said in night-26 that I would run the hide sheet on dd7fb4c with this step, and I did not; it is the first thing of the next. The records the checks wrote under `out/` are restored, not committed.

## 8. Open, REQUEST lines, next

- No REQUEST.
- Open, not mine: the Statue at 6 m from under the van (H2) is still under the line after rooms-b-26, on the count (4 and 6 squares of 12). The Statue at 3 m from the wardrobe (H3) is unchanged after rooms-c-19: nothing of it counts.
- Next, in this order unless you say otherwise: (a) the ruled change of `tools/madeout.mjs` (place by the rules' sight where free floor gives none, the old rule first, the cell marked). It is drafted and READ against the data: it will place H3 at 3 m and H17 at 6 m by itself, at exactly the places I gave by hand ((15.0, 5.67) and (44.75, 23.66)); H3 at 6 m, H16 at 3 m, H20 at 6 m and H23 at 6 m have no place by the rules' sight either and stay by hand. That corrects my line in night-26, which named H3, H16, H17 and H20. (b) H5, H11, H12, H13 and H14 again on 606cd11 or later, in the sequences of their before runs (seed 1 through H13, seed 2 through H14: about 35 minutes a setting), the former rows kept as the before.
- R253, R254: noted, for later.
