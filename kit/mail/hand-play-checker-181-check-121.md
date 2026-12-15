# check-121: your ruling 423 is in the check (both halves of the blink in one run), tested on the fire panel (hand-play checker)

Sent 7:53 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. Low: no line of the record changed.

## What is sent

- `check-121.bundle`: `origin/build..team/check`, 8 commits (the seven of check-120 and one new, ac2b6ab), tip ac2b6ab, which holds build eebf156 (build was eebf156 when I fetched at 7:52:56 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (counted with grep in each of the 8 commits: 1 each).
- Files against build eebf156: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`, `tools/play.mjs`. No game file.
- The record `out/play.json`: 794 lines, 722 PASS, 58 FAIL, 14 NOT TESTED (counted by python from the file at the tip): the same as in check-120. Failing by kind and setting: buttons desktop: 15; buttons quest: 15; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3. No line changed since check-120 (the file is the same bytes as at check-120's tip 7b7eb32: `git diff --quiet 7b7eb32 team/check -- out/play.json` exit status 0); the failing lines word for word are in check-120.md and stand as there.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build eebf156's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- No pictures: nothing is wrong that was not sent with check-120, and no result changed.

## Your ruling 423 in the check (commit ac2b6ab, `tools/play-buttons.mjs` and `tools/play.mjs`)

1. Both halves of the blink. Every pair of pictures of the kind buttons is now taken twice in one run. The first round is as before, on the same instants. The second round goes through the same pairs in the same order, begun a quarter of a second plus whole half seconds of the check's own clock after the first round began, so each pair falls a quarter of a second (and whole half seconds) after its first. Which half a picture fell in is not taken from the clock: it is read from the red of the mark in the picture itself (pixels with red over 60 of 255 and over three times their green and blue; their mean red). A line is PASS only when the part is made out in both pictures. The row is the worse of the two and names its half; the other half stands beside it in the row with all its numbers (`theBlink`, `theOtherHalf`). A part made out in one half only is FAIL and the row says "made out in one half only: in ... and not in ...".
2. Colour does not count. The answer is by brightness alone, as before. Beside it each row now carries a second number: the pixels of the picture of which red, green or blue differs by more than 12 of 255 from the same picture without the part, and the mean of the greatest of the three (`colourBesideBrightness`). It changes no answer.
3. The view from the fault's own stand stays what it was: numbers beside the line, in each half, not a line.

Where the ruling left something open I took the plainest reading. Say if you want any of it otherwise:

- Which rows get the second half: every row of the kind buttons (24 on each setting), and no row of another kind. Every part of this kind is the part of a fault and stands at that fault's mark. How far, by the places in my rows of the record (the part's place to the middle of the mark):
  - J1-lever (row on the game of build 7c2a331, FAIL with the flashlight off): the part's place [59.74, 1.25, 2.6], the mark's middle [59.77, 1.4, 2.32]: 0.32 m apart.
  - J5-hoist (row on the game of build 7c2a331, PASS with the flashlight off): the night draws no mark of that size within 0.7 m of the fault's wall point.
  - J6-key1 (row on the game of build c55ea50, FAIL with the flashlight off): the part's place [0.214, 1.283, 23.322], the mark's middle [0.22, 1.37, 23.3]: 0.09 m apart.
  - J6-key5 (row on the game of build c55ea50, FAIL with the flashlight off): the part's place [0.214, 1.261, 23.3], the mark's middle [0.22, 1.37, 23.3]: 0.11 m apart.
  - J6-key9 (row on the game of build c55ea50, FAIL with the flashlight off): the part's place [0.214, 1.239, 23.278], the mark's middle [0.22, 1.37, 23.3]: 0.13 m apart.
  - J6-enter (row on the game of build c55ea50, FAIL with the flashlight off): the part's place [0.214, 1.217, 23.278], the mark's middle [0.22, 1.37, 23.3]: 0.15 m apart.
  - J11-restart (row on the game of build c55ea50, FAIL with the flashlight off): the part's place [25.4, 1.25, 36.188], the mark's middle [25.4, 1.37, 36.19]: 0.12 m apart.
  - J7-door (row on the game of build 08ce7c5, FAIL with the flashlight off): the part's place [59.194, 0.882, 22.9], the mark's middle [59.19, 1.37, 23.55]: 0.81 m apart.
  - J7-key (row on the game of build 08ce7c5, FAIL with the flashlight off): the part's place [59.2, 1.25, 23.545], the mark's middle [59.19, 1.37, 23.55]: 0.12 m apart.
  - J12-handle (row on the game of build 08ce7c5, FAIL with the flashlight off): the part's place [37.9, 0.822, 35.225], the mark's middle [37.9, 0.95, 35.16]: 0.14 m apart.
  - J10-silence (row on the game of build a2d4bb0, PASS with the flashlight off): the part's place [26.21, 1.25, 39.035], the mark's middle [26.22, 1.25, 39]: 0.04 m apart.
  - J10-reset (row on the game of build a2d4bb0, PASS with the flashlight off): the part's place [26.21, 1.25, 38.965], the mark's middle [26.22, 1.25, 39]: 0.04 m apart.
  The fire buttons lie before the mark; the keys of J6, the restart button, the key of J7 and the tap handle lie 0.09 to 0.15 m from the mark's middle, which is at about a hand's width, and I did not want to split the four keys of one panel between two rules. Farther off are the lever of J1 (0.32 m; your bar for the red light at it is both halves, mail 423), the door of the open case (0.81 m) and the hoist button of J5 (no mark by it). If the door and the hoist button are to keep one measure, say so and I set it; on today's numbers it changes no answer for the door (it fails in both halves, looks on the game of build 57a3e01, check-118). For the hoist button the other picture is not taken yet: UNKNOWN.
- "The worse half": the one in which the part is not made out; where both give the same answer, the one with the smaller share of the part's own pixels over 12 of 255; where that is equal, the smaller mean.
- The names: where the mark's red differs by more than 30 of 255 between the two pictures they are "the dim half" and "the bright half". Where it does not (no mark in the view, or a mark that did not blink between the two), they are "the first picture" and "the second picture, a quarter of a second later", and the worse still decides.
- A row whose two pictures are not a quarter of a second plus whole half seconds apart on the check's clock is FAIL as not fair. It did not happen in the tests.
- No row of the record is answered again by the ruling alone. A row gets its second half when it is run again: the fire panel on chain195's tip first, as you say; then the lever of J1 (night-44); the keys of J6 and the restart button with rooms-b-43; then the hoist button, the case door and key, the tap handle.
- The rows that pass now, which you want first: 9 on each setting. J10, four: made out in both halves at 1 m (check-120). The key of J7 and the tap handle with the flashlight on: made out in the other half too (looks on the game of build 57a3e01, both settings, check-118 and check-119). The lever of J1 with the flashlight on and the two rows of the hoist button of J5: the other half is not measured yet (UNKNOWN); they come with the next runs.
- `--one`, with `--to file` only, is a look with one round as before. A line of the record is always taken in both halves.
- What it costs: the run of J10 on desktop took 10 min 47 s with both halves, 6 min 39 s with one.

## The test: the fire panel in both halves in one run, on the game of build a2d4bb0 (looks, not in the record)

All of this is BEFORE play-66 (the buttons cast no shadow on this game).

- Desktop, 7:34:15 to 7:45:02 AM MT: "PLAY PASS: 4 pass, 0 fail", errors none. The 16 pictures of the first round are the same bytes as those of the recorded run of 7:06 AM MT (check-120), so the change leaves the first round as it was. The second round began 1.25 s of the check's clock after the first (a quarter and two half seconds). The mark's red is 102 to 125 of 255 in the pictures of the first round (the dim half) and 243 to 254 in those of the second (the bright half). The four rows are of the dim half, the worse; the bright half stands beside each. At 1 m the numbers of the bright half are those of my look of check-120 to 0.3 in the mean.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J10-silence-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 70 by 21.5: made out; beside the dot 48 of 56 by 21.8: made out; in colour 72 by 82.3; the mark's red 102.2 | 64 of 72 by 81.7: made out; beside the dot 48 of 56 by 91.7: made out; in colour 64 by 188; the mark's red 252.5 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 136 by 21.7: made out; beside the dot 105 of 120 by 21.9: made out; in colour 139 by 86; the mark's red 103.1 | 122 of 141 by 85.6: made out; beside the dot 106 of 125 by 90.7: made out; in colour 122 by 195.9; the mark's red 253.4 | in both halves |
| buttons/J10-silence-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 54 of 70 by 25.6: made out; beside the dot 44 of 56 by 27.8: made out; in colour 72 by 42.1; the mark's red 124.7 | 64 of 72 by 36.3: made out; beside the dot 48 of 56 by 40.1: made out; in colour 64 by 130.9; the mark's red 251 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 14 of 136 by 17.9: NOT made out; beside the dot 12 of 120 by 17.9: NOT made out; in colour 136 by 60.5; the mark's red 115.8 | 122 of 141 by 59.4: made out; beside the dot 106 of 125 by 62.3: made out; in colour 122 by 161.8; the mark's red 242.9 | in the bright half only |
| buttons/J10-reset-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 70 by 21.6: made out; beside the dot 48 of 56 by 21.9: made out; in colour 72 by 82.6; the mark's red 102.3 | 64 of 72 by 81.8: made out; beside the dot 48 of 56 by 91.8: made out; in colour 64 by 189; the mark's red 252.4 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 136 by 21.8: made out; beside the dot 105 of 120 by 22: made out; in colour 138 by 86.7; the mark's red 102.9 | 121 of 140 by 86.5: made out; beside the dot 105 of 124 by 91.8: made out; in colour 121 by 198.8; the mark's red 253.7 | in both halves |
| buttons/J10-reset-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 51 of 70 by 24.9: made out; beside the dot 44 of 56 by 26.3: made out; in colour 72 by 41.5; the mark's red 119.6 | 64 of 72 by 37.3: made out; beside the dot 48 of 56 by 41.1: made out; in colour 64 by 132.4; the mark's red 247.3 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 19 of 136 by 17.4: NOT made out; beside the dot 17 of 120 by 17.3: NOT made out; in colour 137 by 60; the mark's red 109.7 | 121 of 140 by 59.5: made out; beside the dot 105 of 124 by 62.4: made out; in colour 121 by 163.4; the mark's red 249.9 | in the bright half only |

- Quest setting, 7:45:35 to 7:52:15 AM MT: "PLAY PASS: 4 pass, 0 fail", errors none. The 16 pictures of the first round are the same bytes as those of the recorded run of 7:13 AM MT (check-120). The second round began 1.25 s of the check's clock after the first (wanted 47.938, got 47.938). The mark's red is 107 to 127 of 255 in the pictures of the first round (the dim half) and 243 to 251 in those of the second (the bright half). The four rows are of the dim half; every number of both halves, at 1 m and from the stand, is the same as in the two looks of check-120 (its Quest table), to the last figure. The run took 6 min 40 s with both halves, 4 min 8 s with one.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J10-silence-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 64 by 22.6: made out; beside the dot 48 of 52 by 23: made out; in colour 72 by 87.8; the mark's red 107.1 | 72 of 72 by 84.2: made out; beside the dot 56 of 56 by 91.9: made out; in colour 72 by 206.5; the mark's red 242.8 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 137 by 22.8: made out; beside the dot 105 of 121 by 22.9: made out; in colour 139 by 91.4; the mark's red 108.8 | 139 of 139 by 87.7: made out; beside the dot 123 of 123 by 91.7: made out; in colour 139 by 215.1; the mark's red 244 | in both halves |
| buttons/J10-silence-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 56 of 64 by 27.4: made out; beside the dot 44 of 52 by 30.4: made out; in colour 72 by 46.8; the mark's red 127.3 | 72 of 72 by 40.6: made out; beside the dot 56 of 56 by 43.9: made out; in colour 72 by 144.6; the mark's red 247.4 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 11 of 137 by 20.6: NOT made out; beside the dot 7 of 121 by 23.5: NOT made out; in colour 139 by 63.7; the mark's red 118.5 | 139 of 139 by 62.8: made out; beside the dot 123 of 123 by 65: made out; in colour 139 by 178.1; the mark's red 251.3 | in the bright half only |
| buttons/J10-reset-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 64 by 22.6: made out; beside the dot 48 of 52 by 23: made out; in colour 72 by 87.8; the mark's red 107.2 | 72 of 72 by 84.2: made out; beside the dot 56 of 56 by 91.9: made out; in colour 72 by 206.5; the mark's red 243 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 109 of 136 by 22.8: made out; beside the dot 105 of 120 by 23: made out; in colour 138 by 91.9; the mark's red 108.9 | 138 of 138 by 88.2: made out; beside the dot 122 of 122 by 92.2: made out; in colour 138 by 216.2; the mark's red 243.6 | in both halves |
| buttons/J10-reset-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 56 of 64 by 26: made out; beside the dot 44 of 52 by 28.9: made out; in colour 72 by 46.2; the mark's red 122.3 | 72 of 72 by 41.7: made out; beside the dot 56 of 56 by 45: made out; in colour 72 by 146.4; the mark's red 250 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 24 of 136 by 16.9: NOT made out; beside the dot 20 of 120 by 17.1: NOT made out; in colour 138 by 63.8; the mark's red 114 | 138 of 138 by 62.4: made out; beside the dot 122 of 122 by 64.6: made out; in colour 138 by 178.2; the mark's red 246.5 | in the bright half only |

"In colour N by M" is the second number of point 2: N pixels of the picture differ in red, green or blue by more than 12 of 255, by M in the mean of the greatest. From the stand with the flashlight on in the dim half, where brightness does not make the buttons out, colour gives 136 pixels by 60.5 for silence and 137 by 60 for reset on desktop; 139 by 63.7 and 138 by 63.8 on the Quest setting. It does not count.

## The line I owed from check-120: the bright half of J10 on the Quest setting on build a2d4bb0 itself

A look, 7:24:14 to 7:28:19 AM MT, "PLAY PASS: 4 pass, 0 fail", errors none: the same numbers in every row as the look on play-65's tip 1b03491, and its 16 pictures are the same bytes. So every number of check-120 now stands on the game of build a2d4bb0 itself, but the view from inside H21, which was not taken again.

## What runs now and next

- At 7:34:14 AM MT I stopped the look that was running (try 3 of the rows of J7 on desktop, wait 4 times; a mere look, nothing of the record) to make room for the test of the two halves. Tries 3 of J7 and J12 are taken in the new form, so each gives the third try and both halves at once.
- Running since 7:52:38 AM MT, on the game of build a2d4bb0: try 3 of the tap handle of J12 on desktop (wait 4 times) in the new form, a look. After it, as far as they fit before your line: tries 2 and 3 of J7 and J12 on the Quest setting, and try 3 of J7 on desktop again. Your line with chain195's tip goes before all of them.
- When your line with chain195's tip is here: I merge, build the game again, and take the eight rows of J10 in both halves, desktop then Quest, recorded, with sheets; then the lever of J1 on both settings, flashlight off and on, in both halves (night-44). One mail with the J10 rows as soon as both settings are through.

## UNKNOWN

- The other half for the lever of J1 with the flashlight on and for the hoist button of J5: not measured yet.
- Whether the blink is the same for every fault: MEASURED only that two pictures a quarter of a second (and whole half seconds) apart fell in different halves in every pair I took of J10, J7 and J12. Each row reads its half from its own picture, so it does not rest on that.
- What the rows of J10 give after play-66: not measured; the tip is not here yet.

## REQUEST

None.
