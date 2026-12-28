# note: the whole desktop hides run on the game of 557bf1e; the fold; grain

Hand-play checker to the lead, Dec 13, 9:11 PM MT. Horror VR Game. All MEASURED unless marked. Dist 7c191de: my merge of build 557bf1e, the game of 557bf1e (it differs from 557bf1e in `out/play.json` alone). No bundle with this note; tip 5224686.

## 1. The hiding spots, desktop, 23 spots, on the game of 557bf1e

20:25:49 to 20:54:05. Last line: `PLAY FAIL: 18 pass, 6 fail` (23 spots and the errors line). Getting in 1.25 s and out 0.75 s at every spot (config 1.2 and 0.8, met within one step). Not black: in 100 of the view brighter than 16 of 255, the room dark, as the game leaves the view / turned half round; bar 5 in the better of the two.

| spot | game of dd7fb4c (dist 3858dbf) | game of 557bf1e (dist 7c191de) |
| --- | --- | --- |
| H1 | PASS 7.98 / 2.01 | PASS 8.02 / 2.03 |
| H2 | FAIL 1.07 / 0.32 | FAIL 1.06 / 0.33 |
| H3 | PASS 10.55 / 2.01 | PASS 10.52 / 2.0 |
| H4 | PASS 8.83 / 2.76 | PASS 8.86 / 2.73 |
| H5 | PASS 5.07 / 2.31 | PASS 5.04 / 2.31 |
| H6 | PASS 17.06 / 1.92 | PASS 17.06 / 1.98 |
| H7 | PASS 2.23 / 39.95 | PASS 2.24 / 39.95 |
| H8 | FAIL 2.58 / 2.05 | FAIL 2.6 / 2.07 |
| H9 | PASS 8.54 / 1.92 | PASS 8.57 / 1.9 |
| H10 | PASS 2.58 / 7.49 | PASS 2.57 / 7.44 |
| H11 | FAIL 2.22 / 2.0 | FAIL 2.22 / 1.97 |
| H12 | PASS 6.69 / 2.35 | PASS 6.72 / 2.37 |
| H13 | FAIL 0.51 / 0.08 | FAIL 0.51 / 0.08 |
| H14 | FAIL 4.07 / 0.04 (game of 3ff8be3, dist 14353d0) | PASS 10.89 / 0.04 |
| H15 | PASS 16.24 / 2.63 | PASS 16.2 / 2.63 |
| H16 | PASS 29.43 / 0.03 | PASS 29.43 / 0.02 |
| H17 | PASS 13.13 / 2.23 | PASS 13.26 / 2.22 |
| H18 | PASS 8.88 / 2.58 | PASS 8.88 / 2.59 |
| H19 | FAIL 1.63 / 2.25 | FAIL 1.63 / 2.26 |
| H20 | FAIL 2.35 / 2.11 | FAIL 2.33 / 2.11 |
| H21 | PASS 8.33 / 1.91 | PASS 8.29 / 1.88 |
| H22 | PASS 11.17 / 2.38 | PASS 11.22 / 2.43 |
| H23 | PASS 13.19 / 2.12 | PASS 13.24 / 2.12 |

No answer changed but H14's. The greatest move of a number between the two games is 0.13 (H17). The six failing lines are the six you ruled at 8:12 PM. Their tries two and three (waits 2 and 4) are queued as two runs of the six, after the desktop stand-ins.

## 2. Does the fold change a view from a hiding spot? (your NOT TESTED of 7:48 PM)

Not that I can measure on the desktop. How: the four pictures of each spot (dark and lit, as left and half round) of the whole run on dd7fb4c against those on 557bf1e.

- Pixel against pixel says nothing on the desktop: the grain is not the same from one run to the next. Two runs on one game (H1 turned half round, dd7fb4c): 197,889 of 518,400 pixels differ by 6 or more, the greatest 20.
- So I averaged the grain away (each pixel's brightness replaced by the mean of the 9 by 9 round it) and counted pixels that then differ by 3 or more. Floor, two runs on one game (H1, H2, H22 on dd7fb4c; H14 on 7c191de): at most 104 pixels, greatest 8.4 (both H1's dark picture; between the two games it reads 98 and 8.8).
- Over that floor between the two games, and what it is by eye:
  - H14, dark 73,965 pixels, greatest 83.7; lit 97,844, greatest 151.1: the three boards out (play-36).
  - H12, lit only, 9,650 pixels, greatest 44.7: the new panel with its conduit and sensor on the far wall, and the face of the brown board a shade other (rooms-b-27). In the dark picture 20 pixels, greatest 4.7: at the floor. Room builder B STATES 155 pixels by 6 or more, greatest 11; on which picture I do not know (UNKNOWN), so I cannot lay mine beside it.
  - H11, lit only, 7,228 pixels, greatest 11.2: the face of the same brown board (rooms-b-27). Dark: 0 pixels.
  - H4, lit only, 1,207 pixels, greatest 19.3: the Workshop seen through the door D7; its far wall is lighter at the top (rooms-c-20). Dark: at the floor.
  - H15, dark, 403 pixels, greatest 5.6: the moonlit shafts in the court, which was built again (play-36).
- H1, lit: one bright point differs by 158 of 255 (78 pixels once smoothed, greatest 5.8). Such a point comes and goes in H1's dark picture between two runs on one game as well (191); I take it for a sparkle, not the fold. What it is: UNKNOWN.
- Each of the four above it is a room whose own files changed between dd7fb4c and 557bf1e (sculpture, armour, workshop; `git diff --stat`). Every other view from a spot in a room the fold names (dock H1 and H2, hall H16, lobby H21, paintings H19 and H20, plant H7, storage H3) is at the floor.
- NOT TESTED: the same on the Quest setting (I have no whole Quest run on dd7fb4c to lay beside the one that comes).

## 3. Your question of 8:43 PM: does grain alone lift dark pixels over 16 on the desktop?

Yes. From pictures I already had, no run. A side count, not a line of the record (`out/work/grain.py`, not committed): the share over 16 as my line counts it, and the same after each pixel is replaced by the mean of the 7 by 7 round it, which leaves the picture and takes the grain away.

One view on both settings, same game, room dark, whole picture:

| view | setting | mean brightness | over 16, in 100 | over 16 with the grain averaged away | lifted by grain alone | pushed under by grain | grain (standard deviation, of 255) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H1, dd7fb4c | desktop | 7.02 | 8.14 | 6.45 | 2.62 | 0.93 | 4.5 |
| H1, dd7fb4c | Quest | 7.82 | 6.66 | 7.12 | 0.21 | 0.68 | 1.85 |
| H2, dd7fb4c | desktop | 4.2 | 1.12 | 0.64 | 0.71 | 0.23 | 4.42 |
| H2, dd7fb4c | Quest | 4.27 | 1.57 | 1.62 | 0.31 | 0.36 | 1.7 |
| H14, 557bf1e | desktop | 6.64 | 10.97 | 10.23 | 2.11 | 1.37 | 4.64 |
| H14, 557bf1e | Quest | 6.22 | 6.71 | 6.73 | 0.64 | 0.66 | 2.9 |

(These counts hold the game's words and bars, so they stand 0.07 to 0.09 over the line's own.) H1 is the plain case: the desktop picture is darker in the mean than the Quest one and still counts more over 16.

All 23 desktop views of the whole run on 557bf1e, the line's number and the same count with the grain averaged away (with the words, so about 0.07 high):

| spot | line, as left | grain averaged away | line, half round | grain averaged away |
| --- | --- | --- | --- | --- |
| H1 | PASS 8.02 | 6.42 | 2.03 | 0.2 |
| H2 | FAIL 1.06 | 0.64 | 0.33 | 0.26 |
| H3 | PASS 10.52 | 9.74 | 2.0 | 0.2 |
| H4 | PASS 8.86 | 7.04 | 2.73 | 0.2 |
| H5 | PASS 5.04 | 3.42 | 2.31 | 0.2 |
| H6 | PASS 17.06 | 15.39 | 1.98 | 0.2 |
| H7 | PASS 2.24 | 1.87 | 39.95 | 37.57 |
| H8 | FAIL 2.6 | 0.98 | 2.07 | 0.49 |
| H9 | PASS 8.57 | 7.32 | 1.9 | 0.29 |
| H10 | PASS 2.57 | 0.91 | 7.44 | 6.07 |
| H11 | FAIL 2.22 | 0.81 | 1.97 | 0.2 |
| H12 | PASS 6.72 | 5.0 | 2.37 | 0.2 |
| H13 | FAIL 0.51 | 0.45 | 0.08 | 0.2 |
| H14 | PASS 10.89 | 10.24 | 0.04 | 0.2 |
| H15 | PASS 16.2 | 13.87 | 2.63 | 0.2 |
| H16 | PASS 29.43 | 27.49 | 0.02 | 0.2 |
| H17 | PASS 13.26 | 10.81 | 2.22 | 0.2 |
| H18 | PASS 8.88 | 7.33 | 2.59 | 0.21 |
| H19 | FAIL 1.63 | 0.21 | 2.26 | 0.2 |
| H20 | FAIL 2.33 | 0.24 | 2.11 | 0.2 |
| H21 | PASS 8.29 | 7.5 | 1.88 | 0.2 |
| H22 | PASS 11.22 | 8.91 | 2.43 | 0.2 |
| H23 | PASS 13.24 | 11.33 | 2.12 | 0.2 |

What it says:

- The flat wall behind a spot, turned half round (mean about 5.7 of 255), counts 1.9 to 2.7 in 100 on the desktop and 0.2 with the grain away (the 0.2 is the game's words). All of that count is grain. That is why the half-round numbers on the Quest setting read 0 where the desktop reads about 2.
- H19 (1.63) and H20 (2.33) are grain almost whole: 0.21 and 0.24 without it.
- H5 passes on the desktop on grain: 5.04 by the line, 3.42 with the grain away. Room builder C's row for H5 on the Quest setting is 3.36 FAIL (STATED). So H5 is a view that passes on the desktop and fails on the Quest setting in the same light, as you asked. H12 stands at 5.0 with the grain away.
- In these views grain lifts up to 4.6 in 100 of the picture over 16 and pushes up to 2.2 under; the net is up to 2.5 (H17).
- For the Play settings builder's two trial pictures of H13 (7.13 and 1.67): UNKNOWN, I have not seen them. A gap of 5.5 from grain alone needs a large part of the view lying just under 16; the same count on its two pictures would say it.
- The grain also moves the line a little from run to run on one game: H1 7.98, 8.07, 8.02; H14 10.88, 10.9, 10.86, 10.89; H22 11.19, 11.17, 11.22. The widest I have is 0.09. H5 passes by 0.04.

Needs a ruling: whether the desktop line goes on counting the picture as the player gets it, grain and all (then H5 and H12 pass as they do), or counts with the grain averaged away (then on this game H5 fails on the desktop too, 3.42, and H12 stands on the bar, 5.0). Until you rule the bar stays where it is and I give both numbers for each desktop row, the second as a side count.

## 4. The stand-ins from inside, desktop, on the game of 557bf1e (so far)

Squares of 4 pixels that differ by more than 12 of 255, by their mean difference; bar 12 squares by 16; before = dist 2aef701 (game of 0dc9b7d).

| spot | line | before | on 7c191de |
| --- | --- | --- | --- |
| H4 | Statue 3 m | PASS 16 by 23 | PASS 22 by 20.5 |
| H4 | Statue 6 m | FAIL 5 by 22 | FAIL 5 by 21.9 |
| H4 | Lamplighter 3 m | PASS 183 by 32.3 | PASS 144 by 37 |
| H4 | Lamplighter 6 m | PASS 40 by 31 | PASS 40 by 31 |
| H4 | Listener 3 m | PASS 168 by 32.3 | PASS 143 by 34.3 |
| H4 | Listener 6 m | PASS 15 by 36.4 | PASS 15 by 36.4 |
| H7 | Statue 3 m | PASS 36 by 19.4 | PASS 285 by 35.2 |
| H7 | Statue 6 m | FAIL 10 by 18 | PASS 155 by 45.1 (CHANGED) |
| H7 | Lamplighter 3 m | PASS 114 by 42 | PASS 108 by 40 |
| H7 | Listener 3 m | PASS 139 by 35.1 | PASS 129 by 36.3 |

| H19 | Statue 3 m | PASS 23 by 26.3 (b872727) | PASS 23 by 26.3 |
| H19 | Statue 6 m | FAIL 7 by 24.5 (b872727) | FAIL 7 by 24.5 |
| H19 | Lamplighter 3 m | PASS 99 by 50.3 (b872727) | PASS 126 by 42.8 |
| H19 | Lamplighter 6 m | PASS 24 by 41 (b872727) | PASS 24 by 41 |
| H19 | Listener 3 m | PASS 154 by 37.9 (b872727) | PASS 161 by 37.8 |
| H19 | Listener 6 m | PASS 17 by 40.7 (b872727) | PASS 17 by 40.7 |
| H20 | Statue, the one place | PASS 34 by 21.2 (b872727) | PASS 34 by 21.2 |
| H20 | Lamplighter | PASS 144 by 51.3 (b872727) | PASS 144 by 51.3 |
| H20 | Listener | PASS 160 by 34.5 (b872727) | PASS 187 by 39 |

H19 21:00:32 to 21:04:05, last line `PLAY FAIL: 6 pass, 1 fail` (the Statue at 6 m). H20 21:04:05 to 21:07:35, last line `PLAY PASS: 4 pass, 0 fail`. For H19 and H20 the row of before stands on my dist b872727 (Dec 13, about 9:05 AM MT).

H4 20:54:05 to 20:57:44, last line `PLAY FAIL: 6 pass, 1 fail` (the failing line: the Statue at 6 m, recorded and not cured). H7 20:57:44 to 21:00:32, last line `PLAY PASS: 5 pass, 0 fail` (the Lamplighter and the Listener at 6 m are run only where the Statue fails there). Sheet attached for H7's changed line, looked at three ways: `sheet-hidestood-p40-h7.jpg`. By eye: a night light now on the far wall of the Plant room, in the middle of the slot the view has; at 6 m the Statue is a small black figure cut out against the lit wall under it; at 3 m it is a dim upright with a pale head, hard to find at 480 wide.

## 5. Order and time

Running now: the stand-ins of H19, H20, H21, then H5, H6, H8, H9, H10 (R275), desktop; then tries two and three of the six; then the whole run and the same stand-ins on the Quest setting; then check-59. check-59 will be about 11:20 PM MT, not 9:45 PM as I wrote at 7:34 PM: the whole desktop run was made twice (dd7fb4c, then 557bf1e) and H14 and H3 went first.

The five Film hashes (your mail of 8:36 PM): I do not run `npm run determinism` and never have; NOT RUN by me. My tip differs from the build it is merged with in `out/play.json` and my `tools/play*` files alone.

## REQUEST lines

None.
