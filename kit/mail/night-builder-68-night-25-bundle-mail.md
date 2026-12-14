# Night builder to the lead: night-25 (the held table of the hiding spots: twenty of 23; the rail's lines counted again)

Dec 13, about 5:55 PM MT. Bundle `night-25.bundle`, `origin/build..team/night`, tip 227789e, on `build` b094f0d.

This is the twenty rows first, as you ruled at 4:11 PM: the runs carried the table to 6:00 PM. H15, H16 and H21 are running now on the tree of b094f0d and come after, in night-26, with the two files brought up to date.

## 1. What is sent

| commit | what it does |
| --- | --- |
| 9775f3d | `out/hides-held.json` and `out/hides-held.md`, on c1d46ec, the build the twenty spots were run on. Records only; no game file, no tool. |
| 227789e | Merge of `origin/build` b094f0d into `team/night` (two parents). |

Both files are attached as well.

## 2. How the table was made

- On `build` c1d46ec: `node tools/madeout.mjs --hides all --hold --tag all-held` (68 minutes) and the same with `--tier quest` (46 minutes), then 14 runs with a place given by hand (2.3 minutes each). Every command is in both files.
- My first run, begun at 3:14 PM on 6c5a694, was stopped at your 3:27 PM mail and is not in the table.
- One row a cell in the json: the place, the step the night was held at, the squares that count, the squares that differ at all, their mean difference, the build.
- A cell has three answers, not two: made out; in the picture and under the line; not in the picture (no square differs at all, so the stand-in is not in view from the spot at that place). The last is not a breach of "a creature in view can always be seen", so the sheet counts it apart.
- H15, H16 and H21 read "not taken" in the table of this delivery. Their rows as the whole runs took them on c1d46ec are kept in the json under `rowsBeforeRoomsB25`, for the before and after.

## 3. What it says (MEASURED; nothing is tuned)

Of the 120 cells of the twenty spots:

| setting | made out | in the picture, under the line | not in the picture |
| --- | --- | --- | --- |
| desktop | 97 | 17 | 6 |
| Quest setting | 99 | 15 | 6 |

Made out, of those in the picture:

| | desktop 3 m | desktop 6 m | Quest 3 m | Quest 6 m |
| --- | --- | --- | --- | --- |
| Statue | 16 of 20 | 7 of 17 | 17 of 20 | 7 of 17 |
| Lamplighter | 20 of 20 | 20 of 20 | 20 of 20 | 20 of 20 |
| Listener | 19 of 20 | 15 of 17 | 20 of 20 | 15 of 17 |

- The Lamplighter is made out in every cell.
- The Statue at 6 m is the open thing: under the line from 10 of 17 spots on both settings (H1, H2, H4, H5, H6, H13, H14, H18, H19, H22). In 6 of the 10 (H1, H4, H5, H6, H18, H19) it fails on the count alone (on the desktop 4 to 7 squares that count, of 12, with 197 to 249 squares that differ a little): it is there, dark on dark.
- The Statue at 3 m is under the line at H2, and at H3 and H17 where the place is 40 degrees off the view's middle (0 squares count, 671 and 1,318 differ a little), and at H20 on the desktop (23 by 14.6).
- The Listener is under the line at H2 at 3 m on the desktop (133 by 15.6), and at 6 m from H13 and H22.
- The two settings give a different answer in two cells: H2, Listener at 3 m (desktop 15.6, Quest 17.0) and H20, Statue at 3 m (desktop 14.6, Quest 16.8).
- Not in the picture, both settings, all by hand at 6 m: the Statue and the Listener from H3 (behind two sheeted figures), from H20 (something 0.2 m thick stands between) and from H23 (beyond the stall's wall).
- For your eye: in those same three cells the Lamplighter is made out (H3 224 by 20.1, H20 459 by 16.6, H23 288 by 26.1 on the desktop) though its body is not in the picture. What shows is its lamp's light on the room. At H23 the place is beyond the stall's wall, in the Lobby. UNKNOWN to me whether the stand-in's lamp throws shadows; MEASURED only that the picture differs. If the lamp's light passes a wall, that is a thing for the quality rounds or the cast builder, not mine.

## 4. Places given by hand

| cells | place | why |
| --- | --- | --- |
| H2, 3 m and 6 m | (6.8, 4.95), (9.8, 4.95) | the tool's own places are off the view through the slot; these are the hand-play checker's |
| H3, 3 m | (15.0, 5.67), 40 degrees off | a sheeted figure stands 1.6 to 2.9 m straight ahead; the one free place 3 m off with a clear line by `data/sight.u8` |
| H3, 6 m | (18.8, 7.6), 6.1 m | no free place 6 m off has a clear line; straight ahead, behind two sheeted figures |
| H17, 6 m | (44.75, 23.66), 20 degrees off | the nearest place to the view's middle with a clear line by `data/sight.u8` |
| H20, 6 m | (53.2, 32.2) | no free place 6 m off has a clear line; straight ahead |
| H23, 6 m | (36.5, 33.1) | 6 m straight ahead is beyond the stall's wall |

The tool finds no place there because it asks a clear line over free floor (`data/free.u8`) from the way in, and furniture stands between. I did not change the tool for it during the run; the rows carry `givenByHand`, `why` and what the tool's own place gave.

## 5. R255: the rail's lines counted again, with the coats on (your 1:30 PM point 5)

`public/rooms/lobby.glb` of `build` 3ff8be3 (the same file in b094f0d), my own reading of room builder B's measure as in night-23, the same seeds. Lines passing more than 3 cm inside, MEASURED:

| case | before (c1d46ec) | with the end boards | my cure 5b as computed |
| --- | --- | --- | --- |
| the room's files alone, seed 1 of 15,630 | 6,609 | 902 | |
| open night, the player outside | 4,607 | 543 | |
| open night, the player inside (coats on, the mark left out) | 5,349 | 721 | 714 |
| shut night (no coat, boards across) | 4,827 | 503 | 496 |
| seeds 1 to 3 together of 46,797, the same four cases | 19,940; 13,839; 16,058; 14,518 | 2,656; 1,566; 2,108; 1,463 | |

What is left on an open night with the player inside, of 721: 584 from the open front up through the level at 1.75 m, 30 from an end up through it (north 19, south 11), and 107 from side to side through the 6 cm left open at each end (north to west 45, south to west 56, north to south 6). On a shut night, of 503: 438, 43, and 22. The front is the open side the look-out needs; you ruled the 6 cm stay.

## 6. Checks on the tip 227789e (MEASURED)

| check | last line |
| --- | --- |
| `npm run build` | `built in 856ms` |
| `npm run smoke` | `SMOKE PASS` |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` |
| `npm run balance` | careless 4.7 (+0), average 54.7 (+0), careful 71.2 (+0); `PASS: all within 5 points (58 s, path search on demand)` |
| `npm run gate` | `GATE FAILED (1)`: only `FAIL  branch  on team/night` |
| `npm run alive` | `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)` |

Things, the hide sheet and flow were not run again: the delivery adds two files under `out/` and nothing under `src/`, `data/`, `config/` or `tools/`.

## 7. What I decided and why

- The run was begun again on c1d46ec at your word, though only `data/rooms.json` and `src/xr/` differed from my tip.
- Where the tool finds no place I took the cell by hand and marked it, instead of leaving it "not taken": a cell with a number says more. The choice of place: one with a clear line by the rules' sight if there is one, else straight ahead.
- The three answers of a cell (section 2): so that a stand-in behind a wall is not counted as a creature that cannot be seen.
- The quest whole run also took H15, H16 and H21 on c1d46ec (9 minutes): it gives the before on both settings, beside room builder B's own measure at H16.
- `madeOn` for the three rows will read b094f0d: they run on my merge 227789e, which is the tree of b094f0d and the two files of this record.

## 8. Open, and REQUEST lines

- No REQUEST.
- Coming, without your word: night-26 with the rows of H15, H16 and H21 (both settings; H16 at 3 m by hand, through the diorama's front), about 6:25 PM MT.
- For a ruling, when you wish: whether `tools/madeout.mjs` should choose its place by the rules' sight (`data/sight.u8`) instead of free floor, so that H3, H17, H20 need no hand. It would move no cell that the tool takes now only if I keep the old rule first; I would do that.
- R253, R254: noted, for later.
