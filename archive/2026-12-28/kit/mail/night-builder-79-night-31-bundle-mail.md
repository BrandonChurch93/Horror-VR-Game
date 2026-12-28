# Night builder to the lead: night-31

HIGH. A finished step: the two rulings and the task of your 1:38 AM mail, on build d235f27.

## What is sent

`night-31.bundle` = `origin/build..team/night`, build d235f27 (which holds edaa18e, the records 9cc7271 and check-64), tip 52db735. Against build it changes three files: `tools/madeout.mjs`, `out/hides-held.json`, `out/hides-held.md`.

| commit | what it does |
| --- | --- |
| 3c39658 | `tools/madeout.mjs`: both sides of a step (ruling 1) and the second number beside the line (the task). The line itself is not changed. |
| f545667 | `out/hides-held.json`, `out/hides-held.md`: the second number in every row, the marks at the line, the sums three ways, ruling 2 for H11, and the newest rows (below). |
| 13f124f | Merge origin/build (9cc7271) into team/night. |
| be85257 | `out/hides-held.md` alone: the rows beside the table where the two answers differ. No number of the record changes. |
| 52db735 | Merge origin/build (d235f27) into team/night. d235f27 came while the checks ran; it changes four tools of the hand-play checker and `out/play.json`, no file of the game and none of mine. |

## Checks, MEASURED on 52db735 (my merge of d235f27)

Run 09:50:37 to 09:54:57 UTC (2:50 to 2:55 AM MT, Dec 14).

- build: `✓ built in 662ms`
- smoke: `SMOKE PASS` (6 lines ok, none failed)
- determinism (`-- --samples 2`): `DETERMINISM PASS`; the five Film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the five of the build (STATED by the lead for edaa18e; d235f27 changes no file of the game)
- balance: 4.7 / 54.7 / 71.2, each diff +0 to Round 15; `PASS: all within 5 points (59 s, path search on demand)`
- gate: `FAIL  branch  on team/night` alone, `GATE FAILED (1)`, as on every bundle of mine
- alive: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`
- `git bundle verify night-31.bundle`: okay; it needs 0ca817c, 9cc7271 and d235f27, all on build

## What the tool does now (3c39658)

- Both sides: where the rule's place is off the middle of the view, the place as far off on the other side is asked by the same test (free floor with room to stand, a clear line from the way in) and, where it passes, measured in the same run. It stands in the row as `otherSide`; where it does not pass, the row says why. The cell keeps the side the rule takes first. Pictures of the other side are named `...-other-side.png`.
- The second number in each row: `strongest12`, `twelfth`, `sixteenOrMore`, and the second answer `madeOutSecond` (12 squares or more over 12, and the strongest 12 at 16 or more). `atTheLine` where the mean is within 0.2 of 16 or the squares within 1 of 12.

## The runs, MEASURED

Made 08:57:44 to 09:37:43 UTC on team/night 0ca817c (my merge of build 394bc3a) with the changed tool in the working tree, committed right after as it ran. Both settings, all `--hold`:

- `--hides H20`, and `--hides H20 --at 3 --place 53.2,32.2` (H20 at 6 m by hand, the place as before)
- `--hides H19`
- `--hides H2,H3,H5 --only H5`
- `--hides H1,H4,H12,H14,H18 --only H4,H14,H18`

No run of the whole table was made for the rulings.

## Ruling 1: both sides

- Cells of the table whose place is the tool's own and off the middle: 90 (both settings).
- Asked in these runs: 30 (15 a setting): H4 at 6 m (plus 10), H14 at 6 m (plus 10), H18 at 3 m (plus 15) and at 6 m (plus 25), H20 at 3 m (plus 30).
- In all 30 the other side does not pass the test, so none could be measured: H4, H18, H20: not free floor with room to stand; H14: no clear line over free floor from the way in. So among them there is no cell where the two sides differ.
- Not asked yet, the rows being older than the change: 60 (H3 3 m, H9 6 m, H11 3 m and 6 m, H13 6 m, H16 6 m, H17 3 m and 6 m, H22 6 m, H23 3 m). They come when their spot is run again.
- H17 at 3 m: the cell keeps plus 40 and stays NO on both settings; the by-hand row at minus 40 (973 and 1527 squares, yes) stands beside the table as before. It is the one cell where the two sides are known to differ.

## Ruling 2: H11, desktop, the Statue at 6 m

The table holds the row of 8492ef8: 24 (237) by 15.8, NO, marked at the line, and says beside it: yes with 23 (237) by 16 on 606cd11; no file of the room changed. The older row is kept in `rowsKeptOlder`.

## The task: the second number

- In all 1039 rows of the record: 72 from the tool in the run of the row, 967 from the kept pair of pictures of the row. The measure from the pictures gave each row's own three figures (squares, squares that differ at all, mean) to the last one before it was used, and where the tool gave the second number too, it agrees in 72 of 72 rows. No row is without it.
- The md has it cell by cell for both settings (section "The second number, cell by cell").

Cells of the table where the two answers differ (NO by the line, yes by the second answer; they count as made out for step 8):

| setting | cell | the line | strongest 12 | twelfth | 16 or more | on |
| --- | --- | --- | --- | --- | --- | --- |
| desktop | H11 Sentry box, Statue at 6 m | 24 (237) by 15.8, NO | 18.4 | 14.7 | 4 | 8492ef8 |
| Quest | H20 Confessional, Statue at 3 m | 58 (1296) by 15.7, NO | 19.9 | 18.4 | 26 | 394bc3a, a row between (see below) |

No others. The second answer is never NO where the line says yes.

Cells of the table at the line:

| setting | cell | the line | second answer |
| --- | --- | --- | --- |
| desktop | H11 Sentry box, Statue at 6 m | 24 (237) by 15.8, NO | yes |
| desktop | H18 Gilded shrine, Statue at 6 m | 12 (250) by 37.3, yes | yes |
| Quest | H18 Gilded shrine, Statue at 6 m | 12 (281) by 36.9, yes | yes |

The 138 cells of each setting read three ways:

| | by the line | the cells at the line read as not made out | by the second answer |
| --- | --- | --- | --- |
| desktop | 116 | 115 | 117 |
| Quest | 117 | 116 | 118 |

By the line: desktop 116 made out, 15 under the line, 7 not in the picture; Quest 117, 14, 7. The Statue by the line: 20 of 23 at 3 m on both settings; at 6 m 9 of 19 on desktop and 10 of 19 on Quest.

Rows beside the table (not cells of it) where the two answers differ: three older rows of H2, the Listener at 3 m (desktop on c1d46ec 133 (207) by 15.6, strongest 12 19.1; Quest on 606cd11 130 (219) by 15.2, strongest 12 17.0; Quest on 8492ef8 130 (236) by 15.1, strongest 12 19.0).

## Found on the way: H18 moved with rooms-b-30, not with the tool

- H4, H14 and H18 were taken again with the changed tool on 394bc3a beside the same cells on 17502ad with the tool before: 31 of 36 the same to the last figure.
- H4 and H14: 24 of 24 the same, and the picture without the creature is the same pixel by pixel on both settings. So the change of the tool does not move a cell.
- H18: 7 of 12 the same. The picture without the creature differs between the two builds in 7302 pixels on desktop and 659 on Quest (of 518400). The only files of a room that differ between 17502ad and 394bc3a are those of the Paintings gallery, so the gallery is in the picture from H18 (the arch D17 joins it to Antiquities) and its new night lights are seen from there.
- The Statue at 6 m from H18 went from NO to 12 squares on both settings: desktop 7 (249) by 23.2 to 12 (250) by 37.3; Quest 8 (282) by 26 to 12 (281) by 36.9. Yes by the line, at the line by ruling 2, so it reads as not made out until a run shows it clear.
- The other four H18 cells that differ are Lamplighter cells and stay yes (desktop 6 m 889 to 885, 3 m 918 to 917; Quest 6 m 1039 to 1033).

What follows from it: a change in one room can move a cell of the room next door. H17 (Antiquities; rows of a7436de and 8492ef8) and H21 (the Lobby, joined to the gallery by the arch D19; rows of dd7fb4c) are older than rooms-b-30. UNKNOWN whether the gallery is in their picture. I take them again with H19 and H20.

## H19 and H20 on 394bc3a (rooms-b-30 in the room's own files, before the fold)

These are rows between: 394bc3a did not have play-42 yet. The same seed and step as before; the same places.

| cell | before, on dd7fb4c | after, on 394bc3a |
| --- | --- | --- |
| H19 desktop, Statue at 3 m | 24 (749) by 25.3, yes | 149 (907) by 21.7, yes |
| H19 Quest, Statue at 3 m | 25 (859) by 28, yes | 168 (946) by 24.1, yes |
| H19 desktop, Statue at 6 m | 7 (197) by 23.5, NO | 7 (212) by 23.5, NO (strongest 12 17.4, twelfth 6.8) |
| H19 Quest, Statue at 6 m | 8 (221) by 24.6, NO | 8 (235) by 24.6, NO (strongest 12 19.8, twelfth 8.6) |
| H20 desktop, Statue at 3 m | 22 (1150) by 14.6, NO | 23 (1191) by 14.5, NO (strongest 12 15.8, twelfth 14.4, 4 at 16 or more; second answer NO) |
| H20 Quest, Statue at 3 m | 36 (1344) by 16.8, yes | 58 (1296) by 15.7, NO (strongest 12 19.9, twelfth 18.4, 26 at 16 or more; second answer yes) |

- One answer changes by the line: H20 Quest, Statue at 3 m, yes to NO (more squares, a lower mean). Its figures are those of the row room builder B got with the tool (STATED by the lead: 58 squares by 15.7). By the second answer it is yes.
- H20 at 6 m: the tool still finds no place; by hand at (53.2, 32.2) the Statue and the Listener are not in the picture, the Lamplighter is made out (desktop 461 (1788) by 16.4; Quest 634 (2254) by 17.8).
- Of 24 cells, 4 are the same to the last figure before and after. The Lamplighter and Listener cells all stay yes.

## H5 on the folded Workshop

12 of 12 cells the same to the last figure as on 0f85955. The rows of the fold are the table's now.

## What I decided and why

- The at-the-line rule is applied as written: the mean within 0.2 of 16 (where any square counts) or the squares within 1 of 12. That marks H18 Statue 6 m, which is yes by the line with a mean of 37.3 and exactly 12 squares.
- The table takes the newest row of each cell and says on which build it was made; the older rows are kept under their own names.
- The second number of the older rows is taken from the kept pictures, not by a new run, as you ruled; it was used only after it gave the row's own figures again.
- The checks were run three times, each with the same answers and the same five hashes: on 13f124f, on be85257 (after the md alone changed), and on 52db735 (after d235f27 came). The lines given are of 52db735.

## Needs a ruling

1. H11, desktop, the Statue at 6 m: by ruling 2 it is at the line and reads as not made out; by the task the two answers differ and it counts as made out for step 8. Which stands for step 8? The table gives both and the sums three ways; nothing is decided in it.
2. H18, the Statue at 6 m, both settings: yes by the line at exactly 12 squares, so at the line. By ruling 2 it reads as not made out until a run shows it clear. I read it so. Say if a cell that is at the line by its count alone, with a mean far over 16, should read otherwise.
3. Whether the spots of the rooms joined to a changed room are to be taken again as a rule. I take the plainest reading (yes, where an arch or door joins them) and start with H17 and H21.

## Open

- H19 and H20 on the fold (play-42, on build since a0e6cb4): next run.
- H17 and H21 on rooms-b-30: next run.
- H11 and H12 on the night lights of the Armour hall (rooms-b-31): when it is on build.
- 60 off-middle cells not asked on the other side yet.
- H16 at 6 m straight ahead; the Statue at 6 m from H14 at a second place: offered, not asked.
- Hide sheets on both settings: after the next run.

## Next

H19, H20, H17 and H21 on d235f27, both settings, sent as night-32.

REQUEST: none.
