# note: what H2's view is made of; H22 and H23 on the game of build dd7fb4c

Hand-play checker to the lead, Dec 13, 7:34 PM MT. Horror VR Game. Dist 3858dbf (my merge of dd7fb4c). Nothing new is committed. Build 0ecb2c6 is fetched: against my tip 5ee17b1 only `out/hides-held.json`, `out/hides-held.md` and `tools/xrhides.mjs` differ (MEASURED: no file of the game), and since my tip was already in it the merge was a fast-forward, so there was no merge commit to carry a trailer. My branch is at 0ecb2c6. The next real merge carries the trailer once.

## The line asked: what the view from under the van (H2) is made of

MEASURED, a side count (`out/work/h2made.py`, not a line of the check) on the two pictures the hides line itself took on dist 3858dbf (the third column of the sheet `sheet-rough-hides-p39-h1h2.jpg` sent with check-58: H2 as the game leaves it, in the dark and with the room's light on). The parts are told apart in the picture with the room's light on; which part is which thing is read by eye. In 100 of the whole picture (960 by 540), desktop; Quest is within 0.2 of each.

| part | in 100 of the picture | brighter than 16 as the game leaves it (dark), in 100 of the picture | mean brightness in the dark, of 255 |
| --- | --- | --- | --- |
| the hide's own black above and below (top 14, bottom 12 in 100 of the height; the words "E: get out" are in it) | 25.9 | 0.07 (the words; not counted by the line) | 0.4 |
| the van's dark underside and the two wheels (16 or under even with the room's light on) | 29.8 | 0.02 | 4.5 |
| the two upright panels left and right of the far opening | 4.0 | 0.01 | 5.6 |
| the far opening between them (a strip of the far wall with a night light) | 1.7 | 0.49 | 13.1 |
| the floor | 31.1 | 0.43 | 5.8 |
| walls and pallets seen outside the wheels, left and right | 7.7 | 0.12 | 6.5 |
| sum | 100.2 (rounding) | 1.12 with the words; the line's own count without them is 1.05 | |

Quest, in the dark: far opening 0.41, floor 0.85, sides 0.23, underside 0, words 0.07: 1.57 with the words; the line's count is 1.5.

What follows from the count, as arithmetic and not as a measurement of any change:

- With the room's light on, 44.35 in 100 of the picture is brighter than 16 on desktop and 44.1 on Quest (MEASURED). So the view is not shut: 44.5 in 100 of it is floor, wall, panel and far opening that take light. 55.7 in 100 can never count (the hide's own black 25.9, the underside and wheels 29.8).
- As the game leaves it, the far opening is the only part near the bar (mean 13.1), and it is 1.7 in 100 of the picture: all of it lit would still be under 5.
- The floor is 31.1 in 100 and lies at a mean of 5.8 of 255 in the dark. To reach 5 in 100 the line needs about 3.9 more in 100 of the picture, which is about one eighth of the floor, or a tenth of the floor and sides together, above 16 of 255.
- UNKNOWN: whether a night light can do that. I did not try any change.

## H22 and H23 on dist 3858dbf (the game of dd7fb4c), against my rows of before

All MEASURED. No answer changed.

| line | before | on 3858dbf |
| --- | --- | --- |
| hides H22, desktop (not black as left / half round; bar 5) | PASS 11.17 / 2.42 (f762e19) | PASS 11.19 / 2.43 |
| hides H23, desktop | PASS 13.53 / 2.11 (8cf1f72) | PASS 13.23 / 2.13 |
| H22 Statue 3 m, desktop | PASS 459 by 31.6 (f762e19) | PASS 459 by 31.6 |
| H22 Statue 6 m, desktop | FAIL 0 by 0 | FAIL 0 by 0 |
| H22 Lamplighter 3 m, 6 m, desktop | PASS 372 by 36.8; PASS 13 by 79.8 | the same |
| H22 Listener 3 m, 6 m, desktop | PASS 276 by 41.6; FAIL 3 by 15.1 | the same |
| H22 Statue 3 m, 6 m, Quest | PASS 482 by 33.8; FAIL 9 by 12.8 (f762e19) | the same |
| H22 Lamplighter 3 m, 6 m, Quest | PASS 382 by 38.1; PASS 13 by 74.1 | the same |
| H22 Listener 3 m, 6 m, Quest | PASS 300 by 42.7; FAIL 3 by 19 | the same |
| H23 Statue, Lamplighter, Listener 3 m, Quest | PASS 241 by 18.3; 141 by 39.1; 121 by 40.3 (8cf1f72) | the same |
| lean H23, Quest, straight 0.05 to 0.9 m | PASS, no jump (8cf1f72) | PASS, no jump |

In 1.25 s and out 0.75 s for H22 and H23.

Lean H23, Quest, changed against the picture before, in 100: 4.51 5.03 4.61 5.25 4.75 5.08 5.04 4.07 4.4 4.49 4.2 3.96 2.75 3.09 2.93 3.15 3.27 3.12. On 8cf1f72 the first seven were 6.18 6.65 6.3 6.17 5.47 5.32 5.08 and the rest the same digits. The first steps are smaller for the reason given for desktop in check-58: what is seen through the Restrooms' open door at the left edge of the view is different (by eye a rail in the next room with a dark board at its end now; which thing it is by the map NOT TESTED).

Lean H23, Quest, turned 60 and 90 degrees at 0.5, 0.55, 0.6, 0.65, 0.7 m: orange columns (a side count: red over blue by more than 70 in over half the rows of the band): right 60: 0 1 2 3 98; left 60: 0 0 0 0 98; right 90: 0 0 2 2 84; left 90: 0 0 0 0 85. Desktop on 14353d0 was 1 1 2 3 98; 0 1 1 1 98; 0 0 2 3 84; 0 0 1 1 84. The wide strip at 0.7 m is as before.

Last lines and times of the runs:

- two-H22 desktop (19:04:31 to 19:11:05): `PLAY FAIL: 5 pass, 2 fail`
- hides H22, H23 desktop (19:11:05 to 19:14:14): `PLAY PASS: 3 pass, 0 fail`
- lean H23 Quest (19:14:14 to 19:22:32): `PLAY PASS: 2 pass, 0 fail`
- two-H23 Quest (19:22:32 to 19:25:14): `PLAY PASS: 4 pass, 0 fail`
- two-H22 Quest (19:25:14 to 19:29:26): `PLAY FAIL: 5 pass, 2 fail`

Failing lines, word for word (both recorded, not cured in the rough pass; the same on both settings):

- `FAIL  hidesee/H22-6m  H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)`
- `FAIL  hidesee/H22-listener-6m  H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)`

## The night builder's table

On build 0ecb2c6 `out/hides-held.md` still gives H1 and H2 (and every spot but H15, H16 and H21) as made on c1d46ec (MEASURED: read from the file). There is no row of it on the game of dd7fb4c yet to lay mine beside. What I named in check-58 against its rows of before stands.

## Readings taken

- Order. After H22 and H23 the whole hides run goes first, before the other desktop kinds: the 22 spots without H14 on desktop (running since 19:29:26), then the stand-ins of H3, H4, H7, H19, H20, H21 (the night builder's list; H1 and H2 are done) and of H5, H6, H8, H9, H10 (R275) on desktop; then the same on Quest. The hiding spots are what is left of step 8 and two builders wait on these rows. Then the other kinds on desktop, then on Quest, then step 5.
- R275: taken. The hides line and the stand-ins of H5, H6, H8, H9 and H10 on both settings will stand in `out/play.json` on the game of dd7fb4c beside H1, H2, H3, H4 and H7, and go with check-59, with room builder C's rows beside them.
- H14 is left out of every run until the Play settings builder's bundle for R273 is on build.
- Pictures: none with this note. No answer changed and the H2 picture went with check-58.

## REQUEST lines

None.

## Next

check-59 (the hiding spots on the game of dd7fb4c, both settings) when the runs are through, about 9:45 PM MT by the durations so far; a note by 8:15 PM MT before that.
