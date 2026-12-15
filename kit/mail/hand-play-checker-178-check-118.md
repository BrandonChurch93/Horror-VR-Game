# check-118: the other half of the blink for J7 and J12 (looks), try 2 of J6 and J11 on Quest, and which record the game of build 57a3e01 draws the Lobby's mark from (hand-play checker)

Sent 6:16 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-118.bundle`: `origin/build..team/check`, 14 commits, tip ba0b3a2, which holds build 57a3e01 (merged with the trailer, never rebased; build was 57a3e01 when I fetched at 6:15 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (counted with grep in each of the 14 commit messages: 14 times 1). The bundle holds the eleven commits of check-117 too, since they are not on build yet (chain193), and three new ones: be2a3a9 (`--at <hiding spot>`, a look, in `tools/play-buttons.mjs`), 3af34f1 (the merge of build 57a3e01), ba0b3a2 (the player's-eye sheet names the game of build 57a3e01, `tools/play-eye.py`).
- Files against build 57a3e01: out/play.json, tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 718 PASS, 62 FAIL, 14 NOT TESTED (counted by python from the file at the tip). The same as in check-117: no line of the record changed since (compared key by key with the record at f521b89, the tip of check-117: 794 keys, 0 differ). Failing by kind and setting: buttons desktop: 17; buttons quest: 17; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as on build 57a3e01 (git diff --quiet gave 0).
- Pictures: none. No result of the record changed, and the looks give the same answers in the other half as the rows give in theirs.
- `players-eye.md`: not sent again; its text did not change.

## Which game

- Until 5:52:45 AM MT: the game built at my commit 8bab7b6, which holds build 08ce7c5.
- From 5:54 AM MT: the game built at my commit 3af34f1, which holds build 57a3e01 (play-64 and rooms-b-42; 57a3e01 differs from 6e175f3 in no game file). Against the game before, these game files changed: `config/showcase.json`, `data/props.json`, `data/rooms.json`, `data/rooms/lobby.json`, `public/props/fire_reset.glb`, `public/props/fire_silence.glb`, `src/core/pipeline.js`, `src/world/props.js`.

Each row below names its game.

## The other half of the blink, J7 and J12 (your mail 405, point 3)

How: the same check with `--put 1.25` (a look, no line of the record): the clock is stopped 1.25 s after the break in place of 1 s, so every picture falls a quarter of a second later, in the other half. Which half is which is MEASURED in each picture from the red mark's own pixels (red over 60 of 255 and over three times green and blue); "bright" and "dim" are my words for the two colours measured, the numbers stand beside them.

Mind: the rows of the record are of the game of build 08ce7c5 and the looks of the other half are of the game of build 57a3e01. So where a number differs between the two, whether the half or the game made it is UNKNOWN until try 2 of these rows (the row's own half again, on the game of build 57a3e01) has run; it is next in my list.

The answer for each part, desktop setting (the Quest looks run now):

| part | flashlight | the half of the record's row: the mark's mean colour, result at 1 m | the other half: the mark's mean colour, result at 1 m | found in which half |
|---|---|---|---|---|
| the door of the open case (J7) | off | dim (89.7, 5.6, 13.5): 0 of 12,121 own pixels over 12 of 255, FAIL | bright (250.4, 56.5, 33.1): 0 of 12,193, FAIL | in neither |
| the door of the open case (J7) | on | dim (89.8, 5.6, 13.5): 3,135 of 12,121 by 19.4, FAIL | bright (250.4, 56.6, 33.4): 3,166 of 12,193 by 19.3, FAIL | in neither |
| the key of the case door (J7) | off | dim (102.9, 5.5, 13.5): no pixel changes (0 of 24), FAIL | bright (254.8, 67.5, 38.9): no pixel changes (0 of 25), FAIL | in neither |
| the key of the case door (J7) | on | dim (117.5, 16.7, 19.0): 15 of 24 by 24.5, PASS | bright (254.3, 77.0, 45.5): 14 of 25 by 25.1, PASS | in both |
| the handle of the tap (J12) | off | bright (254.8, 69.1, 42.7): 2 of 186 by 12.4, FAIL | dim (103.9, 7.1, 16.0): 2 of 184 by 12.3, FAIL | in neither |
| the handle of the tap (J12) | on | bright (254.8, 81.2, 49.4): 147 of 186 by 65.3, PASS | dim (123.5, 22.2, 22.5): 147 of 184 by 65.2, PASS | in both |

Plainly, desktop: the half of the blink changes no answer for these three parts. With the flashlight off none of them is found in either half: the red mark at its brightest (about 250 to 255 of 255 in red) does not light the door, the key or the handle enough to be made out at 1 m. With the flashlight on the key and the handle are found in both halves and the door in neither. From the fault's own stand the answers are the same in both halves too (door not made out, key and handle made out with the flashlight on only).

Small differences between the two halves, cause UNKNOWN (half or game, see above): the door's own pixels 12,121 and 12,193; the key's 24 and 25 at 1 m, 37 and 32 from the stand; the handle's 186 and 184.

### J7, desktop (look 6:00:30 to 6:11:51 AM MT, "PLAY FAIL: 1 pass, 3 fail", errors of the run none)

- Desktop, the door of the open case (J7-door), flashlight off, 1 m:
  the row of the record, the dim half: FAIL; game of build 08ce7c5; picture at 54.25 s of the night (1.5 s after the break at 52.75 s); the mark in it: 939 red pixels of mean 89.7, 5.6, 13.5; at 1 m 0 of 12121 own pixels over 12 of 255 by 0 in the mean (the part 6.3, behind it 9.3): NOT made out; from the stand 1 of 30565 by 12 (the mark there: 3831 red pixels of mean 77.0, 5.6, 13.5): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): FAIL; game of build 57a3e01; picture at 54.5 s of the night (1.75 s after the break at 52.75 s); the mark in it: 1048 red pixels of mean 250.4, 56.5, 33.1; at 1 m 0 of 12193 own pixels over 12 of 255 by 0 in the mean (the part 6, behind it 9.2): NOT made out; from the stand 2 of 30668 by 12.8 (the mark there: 4003 red pixels of mean 253.4, 52.1, 30.7): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half no, in the bright half no
- Desktop, the door of the open case (J7-door), flashlight on, 1 m:
  the row of the record, the dim half: FAIL; game of build 08ce7c5; picture at 54.75 s of the night (2 s after the break at 52.75 s); the mark in it: 939 red pixels of mean 89.8, 5.6, 13.5; at 1 m 3135 of 12121 own pixels over 12 of 255 by 19.4 in the mean (the part 12.1, behind it 19.6): NOT made out; from the stand 810 of 30565 by 22.7 (the mark there: 3835 red pixels of mean 77.0, 5.6, 13.6): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): FAIL; game of build 57a3e01; picture at 55 s of the night (2.25 s after the break at 52.75 s); the mark in it: 1048 red pixels of mean 250.4, 56.6, 33.4; at 1 m 3166 of 12193 own pixels over 12 of 255 by 19.3 in the mean (the part 12.1, behind it 19.6): NOT made out; from the stand 802 of 30668 by 22.9 (the mark there: 4003 red pixels of mean 253.4, 52.1, 30.7): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half no, in the bright half no
- Desktop, the key of the case door (J7-key), flashlight off, 1 m:
  the row of the record, the dim half: FAIL; game of build 08ce7c5; picture at 54.25 s of the night (1.5 s after the break at 52.75 s); the mark in it: 756 red pixels of mean 102.9, 5.5, 13.5; at 1 m 0 of 24 own pixels over 12 of 255 by 0 in the mean (the part None, behind it None): NOT made out; from the stand 0 of 37 by 0 (the mark there: 1127 red pixels of mean 103.2, 5.8, 13.7): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): FAIL; game of build 57a3e01; picture at 54.5 s of the night (1.75 s after the break at 52.75 s); the mark in it: 756 red pixels of mean 254.8, 67.5, 38.9; at 1 m 0 of 25 own pixels over 12 of 255 by 0 in the mean (the part None, behind it None): NOT made out; from the stand 0 of 32 by 0 (the mark there: 1168 red pixels of mean 253.9, 66.5, 39.0): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half no, in the bright half no
- Desktop, the key of the case door (J7-key), flashlight on, 1 m:
  the row of the record, the dim half: PASS; game of build 08ce7c5; picture at 54.75 s of the night (2 s after the break at 52.75 s); the mark in it: 753 red pixels of mean 117.5, 16.7, 19.0; at 1 m 15 of 24 own pixels over 12 of 255 by 24.5 in the mean (the part 68.6, behind it 57.1): made out; from the stand 19 of 37 by 29.1 (the mark there: 1123 red pixels of mean 106.1, 7.9, 14.8): made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): PASS; game of build 57a3e01; picture at 55 s of the night (2.25 s after the break at 52.75 s); the mark in it: 753 red pixels of mean 254.3, 77.0, 45.5; at 1 m 14 of 25 own pixels over 12 of 255 by 25.1 in the mean (the part 71.5, behind it 60.4): made out; from the stand 19 of 32 by 28.6 (the mark there: 1171 red pixels of mean 253.5, 68.3, 40.2): made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half yes, in the bright half yes

### J12, desktop (look 6:11:51 to 6:15:35 AM MT, "PLAY FAIL: 1 pass, 1 fail", errors of the run none)

- Desktop, the handle of the tap (J12-handle), flashlight off, 1 m:
  the row of the record, the bright half: FAIL; game of build 08ce7c5; picture at 34.5 s of the night (1.5 s after the break at 33 s); the mark in it: 476 red pixels of mean 254.8, 69.1, 42.7; at 1 m 2 of 186 own pixels over 12 of 255 by 12.4 in the mean (the part 11, behind it 15.8): NOT made out; from the stand 1 of 173 by 12.4 (the mark there: 458 red pixels of mean 252.3, 66.7, 42.3): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the dim one (a look, no line): FAIL; game of build 57a3e01; picture at 34.75 s of the night (1.75 s after the break at 33 s); the mark in it: 475 red pixels of mean 103.9, 7.1, 16.0; at 1 m 2 of 184 own pixels over 12 of 255 by 12.3 in the mean (the part 9.9, behind it 15): NOT made out; from the stand 0 of 173 by 0 (the mark there: 416 red pixels of mean 105.3, 6.9, 15.6): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the bright half no, in the dim half no
- Desktop, the handle of the tap (J12-handle), flashlight on, 1 m:
  the row of the record, the bright half: PASS; game of build 08ce7c5; picture at 35 s of the night (2 s after the break at 33 s); the mark in it: 387 red pixels of mean 254.8, 81.2, 49.4; at 1 m 147 of 186 own pixels over 12 of 255 by 65.3 in the mean (the part 53.1, behind it 99.4): made out; from the stand 133 of 173 by 68.5 (the mark there: 330 red pixels of mean 254.7, 81.6, 49.5): made out; drawn by the game True; fair True; tries 1
  the other half, the dim one (a look, no line): PASS; game of build 57a3e01; picture at 35.25 s of the night (2.25 s after the break at 33 s); the mark in it: 433 red pixels of mean 123.5, 22.2, 22.5; at 1 m 147 of 184 own pixels over 12 of 255 by 65.2 in the mean (the part 53.4, behind it 100.1): made out; from the stand 134 of 173 by 68.4 (the mark there: 416 red pixels of mean 124.3, 23.5, 23.1): made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the bright half yes, in the dim half yes

### Quest setting

Not run yet: the look of J7 on Quest runs since 6:15:35 AM MT, J12 on Quest after it. Until they end, in which half each part is found on the Quest setting is UNKNOWN. They come in my next mail.

## J6 and J11 on Quest, try 2: the same answers and the same numbers

Try 2 (`--wait 2`, a look, 5:37:38 to 5:47:26 AM MT, game of build 08ce7c5; try 1, the record, was on the game of build 0dc5b6d): "PLAY FAIL: 0 pass, 10 fail". Pictures waited [6, 4] in place of [3, 2]; every line fair, the run's own tries 1, two pictures of the same instant differ in 0, errors of the run none. All ten lines FAIL as in try 1, with the same numbers to the pixel: flashlight off 0 pixels over 12 of 255 on all five parts; flashlight on 6 of 22 (key "1"), 6 of 33 (key "5"), 10 of 24 (key "9"), 7 of 29 (enter), 5 of 18 (restart), where half is asked. Slow machine or real fault for the ten Quest rows: UNKNOWN until try 3 (wait four times) has run; it is in my list after the looks of the other half.

### The ten rows, tries 1 and 2 (Quest)

- Quest, buttons/J6-key1-dark-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 0 of 22 pixels over 12 of 255 by 0 in the mean (over 2: 1; greatest difference 0); the part 5.7 of 255, behind it 7.7; from the stand 0 of 52 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 0 of 22 pixels over 12 of 255 by 0 in the mean (over 2: 1; greatest difference 0); the part 5.7 of 255, behind it 7.7; from the stand 0 of 52 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-key1-lit-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 6 of 22 pixels over 12 of 255 by 31.8 in the mean (over 2: 22; greatest difference 37.7); the part 131.2 of 255, behind it 137; from the stand 17 of 52 by 22.5; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 6 of 22 pixels over 12 of 255 by 31.8 in the mean (over 2: 22; greatest difference 37.7); the part 131.2 of 255, behind it 137; from the stand 17 of 52 by 22.5; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-key5-dark-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 0 of 33 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 63 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 0 of 33 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 63 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-key5-lit-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 6 of 33 pixels over 12 of 255 by 28.6 in the mean (over 2: 33; greatest difference 32.1); the part 134.2 of 255, behind it 134.9; from the stand 9 of 63 by 27; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 6 of 33 pixels over 12 of 255 by 28.6 in the mean (over 2: 33; greatest difference 32.1); the part 134.2 of 255, behind it 134.9; from the stand 9 of 63 by 27; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-key9-dark-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 0 of 24 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 49 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 0 of 24 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 49 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-key9-lit-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 10 of 24 pixels over 12 of 255 by 25.3 in the mean (over 2: 24; greatest difference 35.5); the part 124 of 255, behind it 135.6; from the stand 23 of 49 by 29.5; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 10 of 24 pixels over 12 of 255 by 25.3 in the mean (over 2: 24; greatest difference 35.5); the part 124 of 255, behind it 135.6; from the stand 23 of 49 by 29.5; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-enter-dark-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 0 of 29 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 45 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 0 of 29 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 45 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J6-enter-lit-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 7 of 29 pixels over 12 of 255 by 26.2 in the mean (over 2: 29; greatest difference 32.7); the part 127.6 of 255, behind it 133.7; from the stand 8 of 45 by 39; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 7 of 29 pixels over 12 of 255 by 26.2 in the mean (over 2: 29; greatest difference 32.7); the part 127.6 of 255, behind it 133.7; from the stand 8 of 45 by 39; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run []
- Quest, buttons/J11-restart-dark-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 0 of 18 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 22 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 52.75 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 0 of 18 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 22 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 52.75 s; errors of the run []
- Quest, buttons/J11-restart-lit-1m:
  try 1 (the record): FAIL; game of build 0dc5b6d; pictures waited [3, 2]; 5 of 18 pixels over 12 of 255 by 16.2 in the mean (over 2: 18; greatest difference 21.9); the part 108 of 255, behind it 110.3; from the stand 0 of 22 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 52.75 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 08ce7c5; pictures waited [6, 4]; 5 of 18 pixels over 12 of 255 by 16.2 in the mean (over 2: 18; greatest difference 21.9); the part 108 of 255, behind it 110.3; from the stand 0 of 22 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 52.75 s; errors of the run []

## The fire panel (J10) on the game of build 57a3e01: which record the game drew (information only, no row, nothing recorded)

Your mail 401 said: "If your game draws the Lobby from the room's own record before the fold, you may measure sooner; then say in the rows which record the game drew." To know, I took one look of J10 on desktop (5:54 to 6:00:30 AM MT, "PLAY FAIL: 2 pass, 2 fail", errors of the run none, the record not touched). MEASURED:

- The red mark of the fault is drawn at 26.22, 1.37, 39 (boxes, copy 83, 0.12 by 0.05 by 0.01 m): the height of the room list (`data/rooms.json`, tell 1.37), not that of the Lobby's own record (`data/rooms/lobby.json`, tell 1.25). So the game of build 57a3e01 draws the mark from the room list, as the two builders state, and the fold R361 is needed before the mark moves.
- The two buttons are drawn at their new places: silence at 26.21, 1.25, 39.035 and reset at 26.21, 1.25, 38.965 (7 cm apart; on the game before: 39.1 and 38.9), as `data/props.json` of this build has them.
- So this game shows a state between: the buttons moved, the mark not. I keep to your word and do not put J10 rows into the record before the fold is on build and your tip has come. The numbers of this look, for your information only: flashlight off, 1 m: 0 of 80 own pixels over 12 of 255 on both buttons (FAIL as in the record). Flashlight on, 1 m: silence 64 of 80 by 37.4 in the mean, reset 68 of 80 by 32.7 (PASS as in the record). From the fault's own stand with the flashlight on: silence 105 of 121 by 28.3, reset 102 of 155 by 26.5. The mark in these pictures: mean 104.1, 6.5 to 6.8, 14.8 to 14.9 of 255 (flashlight off, 41.75 s of the night) and 116.2 to 121.0, 15.6 to 19.9, 19.3 to 21.8 (flashlight on, 42.25 s): both the dim half, as room builder B states for these instants.

## My check: a new look, `--at <hiding spot>` (commit be2a3a9)

For the view from inside hide H21 while J10 is on (R362). With `--to <file>` only (a look, never a line of the record; `tools/play.mjs` refuses it without `--to`): after the pairs of pictures the flashlight is put off, the player is put at the hiding spot's way in, E is pressed, the clock goes on a quarter of a second a picture until the game says the player is hidden there, then two instants a quarter of a second apart are taken ("a" and "b", so the two halves of the blink), each as drawn and with each part left out.

Tried on my tool only, with J12 and the Middle stall H23 (5:47:28 to 5:52:45 AM MT, game of build 08ce7c5): the game's words at the way in "E: hide in here (Middle stall)"; hidden after 6 quarter seconds; picture a at 37.0 s of the night: 70 red pixels of the mark of mean 186.4, 42.0, 29.1; picture b at 37.25 s: 42 red pixels of mean 73.0, 5.9, 12.5; the handle of the tap from inside: 0 of 8 and 0 of 7 pixels over 12 of 255; two pictures of the same instant differ in 0. So from inside the Middle stall the red mark of the running tap is seen in both halves and the handle is not; this is information from a test of the tool, no row.

## What runs now

One check at a time, on the game of build 57a3e01, in this order: the other half of J7 and of J12 on Quest; try 3 of J6 and J11 on Quest; tries 2 and 3 of the eight failing rows of J7 and J12, desktop then Quest; then the list of the standing order (hidesee, hides, faults, switches, stand-ins, dawn, answers, catch, flow, armour, antiquities, hidden, hideview, lean, cameras, leaves). J10 with its four cases, both halves and the view from inside H21 when the fold R361 is on build and your tip has come; J1's lever when R356 is on build; J6 and J11 again when rooms-b-43 is on build.

## UNKNOWN

- In which half each of the three parts is found on the Quest setting: UNKNOWN until the two looks end.
- Slow machine or real fault for the ten Quest rows of J6 and J11: UNKNOWN until try 3; for the eight rows of J7 and J12: UNKNOWN until their tries 2 and 3.
- Whether play-64 or rooms-b-42 changed any number of the rows of J7 and J12 in their own half: UNKNOWN until try 2 on the game of build 57a3e01.
- Why J7 on desktop takes 11 minutes where J12 takes 4: UNKNOWN (it did so on both games).
- How the two buttons of the fire panel stand in the bright half, and from inside H21: UNKNOWN, not measured (not due before the fold).
- What a headset shows: UNKNOWN; all of this is software drawing in a browser without a display, 960 by 540.

## REQUEST

None.
