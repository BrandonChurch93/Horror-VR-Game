# Hand-play checker: the first row of lead-165, and the answer to the question

Sent 1:37 AM MT, Dec 14 (America/Boise). No bundle with this mail: the row is in the working record and goes into check-63 with the other rows of H19 and H20.

## The row asked first (MEASURED)

The game: build 394bc3a (my tip 8956b3a = team/check merged with 394bc3a, trailer once; the fold play-42 is not in it). Run `node tools/play.mjs --only hidesee --who H20 --tier quest --nobuild`, 01:32:17 to 01:34:49 AM. Last line: `PLAY PASS: 4 pass, 0 fail`.

| row, Quest setting, seen from H20 (the confessional) | before, game of 557bf1e | now, game of 394bc3a | answer |
|---|---|---|---|
| Statue at 3 m | PASS 39 by 24.5 | PASS 39 by 24.5 | not changed, same digits |
| Lamplighter at 3 m | PASS 214 by 39 | PASS 174 by 44.9 | not changed, moved |
| Listener at 3 m | PASS 232 by 38.9 | PASS 200 by 42.2 | not changed, moved |
| errors of the page | PASS | PASS | |

"39 by 24.5" = 39 squares of 4 by 4 pixels differ by more than 12 of 255 between the picture with the figure and the picture without it, and those differ by 24.5 in the mean (the line asks 12 squares and 16). Night held 12 s, picture 960 by 540. H20 has one place and no 6 m line, as before.

Where my line stands the figure: (56.48, 30.93), 3 m from the spot, 25 degrees to the right of the line the view looks down. The same place before and now.

What is in the two pairs of pictures (MEASURED from the kept pictures):
- The room did get lighter in this view: in the picture without the figure the share over 16 of 255 went from 0.09 to 19.36 in 100 as drawn (the hides line itself, with the grain averaged away, is running now).
- The Statue's 39 squares are the same 39 squares before and now, all in one patch high in the picture (squares 158 to 165 across, 23 to 29 down, of 240 by 135): the head. No new square of the body came over 12 at my place. Squares that differ by more than 6: 671 before, 696 now; those between 6 and 12 differ by 6.9 in the mean both times. So at my place the body is there, but under the line's 12, before and now.
- Lamplighter and Listener lost squares (214 to 174, 232 to 200) and kept every strong one: squares that differ by 16 or more 117 and 117, 150 and 144. The lighter room takes the weakest squares under 12; the mean went up.

Why my row is not room builder B's row (STATED by the lead: 36 by 16.8 before, 58 by 15.7 after): B's numbers are from `tools/madeout.mjs`, the night builder's tool. It stands the figure at its own place and holds the night at its own step. Which place it took for this row is UNKNOWN to me (not run by me; its record `out/madeout-hides-quest.json` is not in the tree). Mine is the checker's line at the place above. Both can be true at once.

The desktop row of the same (STATED by B: 22 by 14.6 to 23 by 14.5) is in my queue; before, on 557bf1e, my line gave PASS 34 by 21.2.

## The question: a second number beside the line

MEASURED with a copy of the line's measure that works from the kept pictures (`out/work/second.py`, not committed): it gives the line's own two numbers again exactly on all 30 rows tried (24 rows of H5 and H4 on 0f85955, 6 rows of H20 before and now).

What I would add beside each stand-in row, the line itself not changed:
1. "the strongest 12": the mean of the 12 squares that differ most, with the twelfth square's own number.
2. "16 or more": how many squares differ by 16 or more.

And one second reading made of the first: at least 12 squares over 12 (as the line), and the strongest 12 differ by 16 or more in the mean.
- It never fails where the line passes (the strongest 12 of a set cannot have a lower mean than the whole set).
- It never falls when more of the figure shows (new weaker squares do not touch the strongest 12).
- It differs from the line in one case only: 12 squares or more, the mean of all under 16, the strongest 12 at 16 or over. That is B's row (58 by 15.7 with a head of 36 by 16.8).

Why not either number alone (MEASURED, game of 0f85955):
- "16 or more" alone, with a bar of 12, would say no to a row the line passes: Statue 3 m from H4, desktop: line PASS 22 by 20.5, but 11 squares at 16 or more.
- "the strongest 12" alone would say yes to a figure of 7 squares: Statue 6 m from H5, desktop: line FAIL 7 by 24.3, the strongest 12 give 17.3 (the twelfth 6.5). So it must keep the line's "12 squares over 12".

The numbers, for the rows whose pictures I hold:

| row | game | line | 16 or more | strongest 12 (the twelfth) |
|---|---|---|---|---|
| H20 Statue 3 m, Quest | 394bc3a | PASS 39 by 24.5 | 32 by 26.7 | 32.6 (28.6) |
| H20 Statue 3 m, Quest | 557bf1e | PASS 39 by 24.5 | 32 by 26.7 | 32.6 (28.6) |
| H20 Lamplighter 3 m, Quest | 394bc3a | PASS 174 by 44.9 | 117 by 60.3 | 160.4 (160.1) |
| H20 Lamplighter 3 m, Quest | 557bf1e | PASS 214 by 39 | 117 by 60.4 | 161.0 (160.7) |
| H20 Listener 3 m, Quest | 394bc3a | PASS 200 by 42.2 | 144 by 52.9 | 87.4 (85.9) |
| H20 Listener 3 m, Quest | 557bf1e | PASS 232 by 38.9 | 150 by 52.5 | 87.7 (86.1) |
| H5 Statue 3 m, desktop | 0f85955 | PASS 165 by 25.4 | 148 by 26.7 | 46.6 (37.8) |
| H5 Statue 6 m, desktop | 0f85955 | FAIL 7 by 24.3 | 6 by 26.2 | 17.3 (6.5) |
| H5 Lamplighter 3 m, desktop | 0f85955 | PASS 141 by 40.6 | 93 by 54.2 | 162.3 (148.2) |
| H5 Lamplighter 6 m, desktop | 0f85955 | PASS 28 by 37.2 | 18 by 50.3 | 65.2 (25.5) |
| H5 Listener 3 m, desktop | 0f85955 | PASS 206 by 27.2 | 148 by 32.5 | 62.0 (60.3) |
| H5 Listener 6 m, desktop | 0f85955 | PASS 21 by 36.7 | 18 by 40.7 | 50.5 (26.7) |
| H4 Statue 3 m, desktop | 0f85955 | PASS 22 by 20.5 | 11 by 27.3 | 26.4 (16.0) |
| H4 Statue 6 m, desktop | 0f85955 | FAIL 5 by 21.9 | 4 by 23.9 | 13.0 (5.8) |
| H4 Lamplighter 3 m, desktop | 0f85955 | PASS 143 by 37.1 | 78 by 56.7 | 159.1 (148.0) |
| H4 Lamplighter 6 m, desktop | 0f85955 | PASS 40 by 31 | 28 by 38.1 | 63.7 (22.7) |
| H4 Listener 3 m, desktop | 0f85955 | PASS 142 by 34.5 | 112 by 40.1 | 77.8 (75.5) |
| H4 Listener 6 m, desktop | 0f85955 | PASS 15 by 36.4 | 12 by 42.2 | 42.2 (18.1) |
| H5 Statue 3 m, Quest | 0f85955 | PASS 171 by 29.2 | 158 by 30.5 | 53.3 (44.0) |
| H5 Statue 6 m, Quest | 0f85955 | FAIL 7 by 27.2 | 6 by 29.3 | 19.5 (8.3) |
| H5 Lamplighter 3 m, Quest | 0f85955 | PASS 150 by 38.5 | 109 by 48.0 | 163.5 (136.7) |
| H5 Lamplighter 6 m, Quest | 0f85955 | PASS 40 by 29.2 | 20 by 44.9 | 60.5 (28.2) |
| H5 Listener 3 m, Quest | 0f85955 | PASS 237 by 27.9 | 168 by 33.6 | 66.1 (64.1) |
| H5 Listener 6 m, Quest | 0f85955 | PASS 34 by 29.8 | 18 by 44.5 | 55.1 (29.3) |
| H4 Statue 3 m, Quest | 0f85955 | PASS 55 by 17.7 | 19 by 25.5 | 30.3 (18.8) |
| H4 Statue 6 m, Quest | 0f85955 | FAIL 5 by 25 | 4 by 27.3 | 15.2 (7.2) |
| H4 Lamplighter 3 m, Quest | 0f85955 | PASS 158 by 34.3 | 89 by 50.4 | 158.9 (136.0) |
| H4 Lamplighter 6 m, Quest | 0f85955 | PASS 41 by 28.6 | 28 by 35.4 | 57.8 (25.3) |
| H4 Listener 3 m, Quest | 0f85955 | PASS 167 by 34.2 | 127 by 40.7 | 84.6 (81.2) |
| H4 Listener 6 m, Quest | 0f85955 | PASS 23 by 30.4 | 13 by 43.4 | 45.7 (19.2) |

No row of these 30 would read otherwise by the second reading than by the line.

What it would cost on my side:
- The code: about 6 lines in `tools/play-lib.mjs` (sort the differences, take the top 12, count those at 16 or more), two more numbers in each row of `out/play.json`, and the words in the sheets. No answer of any line changes.
- A side table, not in the record: for every row whose two pictures I hold, about a minute, with no run.
- In the record itself the numbers come only with a run of the stand-ins again: 2 to 8 minutes a spot a setting (MEASURED over the last runs), so about 2.5 to 3 hours for all 23 spots on both settings, or only the rows near the bar if so ruled.
- It does not make my line and `tools/madeout.mjs` agree on a row: the two stand the figure at their own places. That part is the night builder's to answer.

## What runs now

One check at a time, on the game of 394bc3a: the hides line of H19 and H20 on Quest (with pictures), then on desktop, then the stand-ins of H20 desktop, H19 Quest, H19 desktop. check-63 follows with all of it, merged with the newest build. The parked kinds (dock desktop first) go on after it.

Film hashes: NOT RUN by me. Tries: no line failed in this run. REQUEST lines: none.
