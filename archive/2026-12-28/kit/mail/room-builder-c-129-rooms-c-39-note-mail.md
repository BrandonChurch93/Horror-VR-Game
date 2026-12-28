# room builder C: note on 455-4, the four rows and the line before a lamp moves (9:18 PM MT, Dec 15)

LOW. No bundle. Tip of team/rooms-c: 1862ba2 (build 507d42a + rooms-c-37 + rooms-c-38, folded in my tree only). Nothing built, nothing committed since rooms-c-38.

MEASURED here means: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS; it says nothing about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## 1. The four rows of 455-4 on 1862ba2 (MEASURED)

Run: `npm run play -- --only hidesee --who H4,H5,H6,H19 --shots` (desktop), the same with `--tier quest`; the tool run, not edited. Last lines: desktop `PLAY FAIL: 21 pass, 4 fail`, Quest `PLAY FAIL: 21 pass, 4 fail`. The four fails on each setting are these four rows; every other row of the four hides passes.

The place of the stand-in is the one the check takes (READ in the rows): H4 hidden at 28.4, 1.5, Statue at 27.36, 7.41 (6 m, 10 degrees off); H5 at 31.3, 8.9, Statue at 31.3, 2.9; H6 at 49.2, 0.55, Statue at 49.2, 6.55; H19 at 47.6, 39.3, Statue at 47.6, 33.3.

My own count: the two pictures of the row (with and without the Statue, 960 by 540) cut into squares of 4 by 4 pixels, the mean luminance of each; squares that differ by more than 12. Wanted: 12 squares by 16 or more.

| row | setting | the tool | my count | its brightness / behind it | squares over 8 | squares over 2 |
|---|---|---|---|---|---|---|
| H4-6m (Storage) | desktop | 5 by 21.8 FAIL | 5 by 21.8 | 32.6 / 10.8 | 6 | 238 |
| H4-6m | Quest | 5 by 25 FAIL | 5 by 25.0 | 35.9 / 11.0 | 8 | 264 |
| H5-6m (Workshop) | desktop | 7 by 24.1 FAIL | 7 by 24.1 | 35.0 / 10.9 | 8 | 210 |
| H5-6m | Quest | 7 by 27.2 FAIL | 7 by 27.2 | 37.8 / 10.6 | 14 | 222 |
| H6-6m (Staff) | desktop | 5 by 20.5 FAIL | 5 by 20.5 | 29.0 / 8.5 | 7 | 221 |
| H6-6m | Quest | 6 by 21 FAIL | 6 by 21.0 | 29.2 / 8.2 | 10 | 230 |
| H19-6m (Paintings) | desktop | 7 by 24.4 FAIL | 7 by 24.4 | 34.8 / 10.4 | 11 | 218 |
| H19-6m | Quest | 7 by 27.4 FAIL | 7 by 27.4 | 37.9 / 10.5 | 15 | 234 |

All four are the same picture (MEASURED): the squares that count are the pale head alone (a box of 12 by 12 or 16 by 12 pixels, none of them darker with the Statue than without). The body is there in 210 to 264 squares, but differs from what is behind it by 2 to 8 only. In H19-6m (desktop), in bands of 8 pixel rows from the shoulders to the feet, the body reads 4.3 to 6.1 and what is behind it 8.1 to 13.9 (one band, where a picture frame hangs behind: 10.5 on 16.6).

Seven of the eight are the numbers I READ in out/play.json of build 507d42a for these rows (H19-6m desktop I did not read there): J3 and J4 changed none of the seven.

H4-6m, H5-6m, H6-6m: recorded, not cured (mail 476).

## 2. The other rows of Paintings on 1862ba2, the before of the cure (MEASURED)

| row | desktop | Quest |
|---|---|---|
| H19-3m (Statue) | 155 by 21.9 PASS | 168 by 24.2 PASS |
| H19-6m (Statue) | 7 by 24.4 FAIL | 7 by 27.4 FAIL |
| H19-lamplighter-3m | 100 by 49.9 PASS | 105 by 46.8 PASS |
| H19-lamplighter-6m | 24 by 39.5 PASS | 31 by 32.1 PASS |
| H19-listener-3m | 142 by 31.9 PASS | 171 by 31.2 PASS |
| H19-listener-6m | 17 by 40.4 PASS | 28 by 31.6 PASS |
| H20-3m (Statue) | 35 by 21 PASS | 39 by 24.5 PASS |
| H20-lamplighter-3m | 149 by 49.9 PASS | 174 by 44.9 PASS |
| H20-listener-3m | 177 by 39.9 PASS | 200 by 42.1 PASS |
| hides H19, the view as left / turned round (in 100, bar 5) | 15.73 / 0.01 | 17.12 / 0.01 |
| hides H20, the view as left | 12.81 | 19.22 |
| measure point (eye 59.5, 1.62, 39.5 to 49.1, 1.5, 30.1), flashlight off: mean / share over 16 | 11.77 / 15.65 in 100 | 13.73 / 12.23 in 100 |

## 3. The line before a lamp moves (the order of Dec 13)

What holds H19-6m (MEASURED above; the reason WORKED OUT): the creatures take their light from the room's air, and the Statue's body is dark; it stands 6 m up the aisle before the north wall, which no lamp reaches (8.1 to 13.9). A dark body on a dark wall.

What I intend, try 1: the hung night light of Paintings, the one lamp over that aisle (now at 47.2, 3.4 up, 36.8), is moved north along the aisle, same x and same height, to a place between z 32.0 and z 34.0, so that its light falls on the foot of the north wall and the floor behind the 6 m place: a lit ground behind a dark body. Its shade stays; the flap on the shade's south side is shortened or left off (it is there to keep the lamp's straight light out of the alcove 2.0 m away; from 4.8 m and more the shade's own edge does that: WORKED OUT, to be measured). No lamp is added, none taken away, no strength changed (config is not mine).

What I watch, each beside its before, on both settings: every row of table 2 (the stop rule of mails 260, 319, 322), the alcove's back wall behind a drawn curtain, the measure point (dark first: if the room reads plainly lighter from it, or a passing row fails, I change nothing and send the numbers of both ways), the row of the latch of J8 (a FAIL row that must not get worse).

The two rows I expect to be thin (WORKED OUT): H19-lamplighter-6m and H19-listener-6m are pale figures on a dark ground at the same place; a lit ground behind them may take squares from them. H19 as left may fall, the lit partition being farther from the alcove.

## 4. Open

- UNKNOWN until built: whether the wall behind takes enough light at 2 m and more from the lamp; whether the Statue at 6 m, then nearly under the lamp, turns pale enough to be lost on a lit wall.
- Nothing asked. No REQUEST.
