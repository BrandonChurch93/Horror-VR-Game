# check-113: the case door, its key (J7) and the tap handle (J12) with the kind buttons, a look on the game of build ec7db9e; try 2 of the three failing buttons lines on desktop; build c55ea50 merged (hand-play checker)

Sent 3:32 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-113.bundle`: `origin/build..team/check`, 8 commits, tip 93a4498, which holds build c55ea50 (merged with the trailer, never rebased; build was c55ea50 when I fetched at 3:29 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (8 of 8). Build c55ea50 holds check-110 (tip 0672b6b). Five of the eight were in check-112 (216a6aa, 9e3fd9b, f47b4ef, 034c88d, 89c0f2c); new here: 86e2ac3 (the tool: J7, J12), 5ad38e2 (the merge of build c55ea50), 93a4498 (the game of build c55ea50 in the map of games of `tools/play-eye.py`).
- Files against build c55ea50: `out/play.json`, `tools/play-buttons.mjs`, `tools/play-eye.py`. No game file.
- The record `out/play.json`: 762 lines, 714 PASS, 34 FAIL, 14 NOT TESTED (counted by python from the file at the tip). The same counts as in check-112: no line of the record changed since (the two runs told here are looks). The record on build c55ea50 has 762 lines, 710 PASS, 32 FAIL, 20 NOT TESTED (counted by me from `origin/build:out/play.json`). Failing by kind and setting: buttons desktop: 3; buttons quest: 3; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520; pass true; commit field 05cdc40; the file is the same as on build c55ea50.
- One sheet: `sheet-buttons-J7J12-desktop.jpg` (1,600 by 1,727, JPG quality 88, words under each picture, nothing drawn over one): the three parts at 1 m, flashlight off, the same brightened four times, flashlight on, and the middle of the view enlarged; the words say NOT TESTED. I looked at it whole, 480 wide, brightened four times and full size in its four parts. No sheet for try 2: its pictures give the same numbers as those of try 1.
- `players-eye.md` is not sent again: its text did not change. Finding 37 (d) will get J7 and J12 when their rows are in the record.

## The tool: three parts more in the kind buttons (commit 86e2ac3)

`tools/play-buttons.mjs` gets the three loose shapes of rooms-b-40 of room builder B, in the same form as the other parts (two lines a part: flashlight off and flashlight on, the player 1 m in front of the part on the line from the fault's wall point to its stand, the eyes on the part; the bar of lead-205):

- `J7-door`: the door of the open case (`case_door` of `data/props.json`, placed at 59.194, 0.882, 22.9 in Antiquities);
- `J7-key`: the key of the case door (`case_key`, at 59.2, 1.25, 23.545);
- `J12-handle`: the handle of the tap (`tap_handle`, at 37.9, 0.822, 35.225 in the Restrooms).

The nights are those of the record's `seeds.firstFault`: J7 seed 5 (it breaks at 52.75 s), J12 seed 33 (it breaks at 33 s). The default list of the kind is now J1, J5, J10, J6, J11, J7, J12. The change touches no line that is merged: the answers of J1, J5 and J10 are computed as before. What should happen is taken from `data/props.json`, `data/map.json` and `data/rooms.json`, not from the game's code.

One thing to know of the door's lines: the door is a part of 0.6 by 1.26 m, not a small part. Its lines use the same bar (half of its own pixels). From 1 m the flashlight lights only a part of it, so with the flashlight on and the door switched on by the check 2,418 of its 7,012 pixels differ by over 12 where 3,506 are asked: the look's answer is NOT made out. That is information of a look, not a line's answer; if the bar should be another for a part of that size, it needs your word when the door can be reached.

## The look: J7 and J12, desktop setting, game of build ec7db9e, 2:56:30 to 3:12:03 AM MT (not in the record)

`PLAY PASS: 0 pass, 0 fail, 6 not tested`. Tries 1, every pair fair, no page error, two pictures of the same instant differ in 0 pixels on every row.

All six lines are NOT TESTED by lead-205: the game cannot reach the three parts yet. The list of rooms the game loads (`data/rooms.json`) on build ec7db9e has a `move` only for J1, J5 and J10; the moves of J7 and J12 stand in `data/rooms/antiq.json` and `data/rooms/rest.json` (MEASURED by reading the files). The three bodies are in the scene while the fault is on, with `visible` false.

What a player sees at the two faults (STATED from the pictures, looked at whole and brightened four times): the night's dark box with the red band, and the words "E, held: Swing the case door shut and turn the key (3.0 s)" at J7 and "E, held: Turn the tap off (2.0 s)" at J12. At J12 the box stands over the tap.

The numbers with the part switched on by the check (information, lead-205):

- The door of the open case: its own pixels 7,012. Flashlight off: 0 pixels over 12 of 255 (1,121 differ by over 2). Flashlight on: 2,418 by 20.2, wanted 3,506: NOT made out. From the fault's own stand: 0 of 7,777 off, 416 by 15.8 on.
- The key of the case door: its own pixels 25. Flashlight off: 0 over 12. Flashlight on: 16 by 23.5, wanted 13: made out. From the fault's own stand: 0 of 37 off, 20 by 28.3 on.
- The handle of the tap: no pixel of the picture changes with it switched on, flashlight off or on, from 1 m or from the stand: the night's two boxes (copies 86 and 87, 0.34 by 0.44 by 0.34 m at 37.9, 1.25, 35.7 and 0.36 by 0.1 by 0.36 m at 37.9, 1.37, 35.7) stand between the eyes and the part.
- At J7 the night's two boxes (copies 76 and 77, at 59.2, 1.25, 23.2 and 59.2, 1.37, 23.2) do not stand between the eyes and the door or the key.

In the pictures of the kind hides from inside H23 a handle shows at the tap of the middle basin (check-112, STATED from the pictures). Whether that is the body `tap_handle` or a part of the room's own shape, and whether J12 is on in that night, I did not measure (UNKNOWN).

### The rows of the look, every one

### Desktop setting: 6 lines, 0 PASS, 0 FAIL, 6 NOT TESTED

- NOT TESTED  buttons/J7-door-dark-1m  J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the door of the open case, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Why: the game cannot reach the door of the open case yet: the list of rooms the game loads (data/rooms.json) has no move with the body case_door for J7, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. With the body switched on by the check: NOT made out (0 pixels over 12 of 255, differing by 0 in the mean; wanted 3506 pixels or more over 12 of 255, differing by 16 or more in the mean).
  Game of build ec7db9e (commit f47b4ef), seed 5, the fault broke at 52.75 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.24 m from the eyes to the part, the player at [58.194, 22.9]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: NO. In the list of rooms the game loads: NO. Its own pixels: 7012. Wanted: 3506 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part 27.2 of 255, what is behind it 30.1. Pixels differing by more than 2: 1121.
  From the fault's own stand (1.06 m from the eyes, the player at [58.5, 23.2]): 0 of 7777 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
  The numbers are a look: the game left the part out and the check switched it on for the pictures.
- NOT TESTED  buttons/J7-door-lit-1m  J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight on, the room as the night leaves it, the player 1 m in front of the door of the open case, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Why: the game cannot reach the door of the open case yet: the list of rooms the game loads (data/rooms.json) has no move with the body case_door for J7, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. With the body switched on by the check: NOT made out (2418 pixels over 12 of 255, differing by 20.2 in the mean; wanted 3506 pixels or more over 12 of 255, differing by 16 or more in the mean).
  Game of build ec7db9e (commit f47b4ef), seed 5, the fault broke at 52.75 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.24 m from the eyes to the part, the player at [58.194, 22.9]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: NO. In the list of rooms the game loads: NO. Its own pixels: 7012. Wanted: 3506 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 2418 pixels over 12 of 255, differing by 20.2 in the mean. Made out: NO. The part 26.3 of 255, what is behind it 19. Pixels differing by more than 2: 7012.
  From the fault's own stand (1.06 m from the eyes, the player at [58.5, 23.2]): 416 of 7777 pixels over 12 of 255, by 15.8 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
  The numbers are a look: the game left the part out and the check switched it on for the pictures.
- NOT TESTED  buttons/J7-key-dark-1m  J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the key of the case door, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Why: the game cannot reach the key of the case door yet: the list of rooms the game loads (data/rooms.json) has no move with the body case_key for J7, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. With the body switched on by the check: NOT made out (0 pixels over 12 of 255, differing by 0 in the mean; wanted 13 pixels or more over 12 of 255, differing by 16 or more in the mean).
  Game of build ec7db9e (commit f47b4ef), seed 5, the fault broke at 52.75 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [58.2, 23.545]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: NO. In the list of rooms the game loads: NO. Its own pixels: 25. Wanted: 13 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part None of 255, what is behind it None. Pixels differing by more than 2: 0.
  From the fault's own stand (0.86 m from the eyes, the player at [58.5, 23.2]): 0 of 37 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
  The numbers are a look: the game left the part out and the check switched it on for the pictures.
- NOT TESTED  buttons/J7-key-lit-1m  J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight on, the room as the night leaves it, the player 1 m in front of the key of the case door, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Why: the game cannot reach the key of the case door yet: the list of rooms the game loads (data/rooms.json) has no move with the body case_key for J7, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. With the body switched on by the check: made out (16 pixels over 12 of 255, differing by 23.5 in the mean; wanted 13 pixels or more over 12 of 255, differing by 16 or more in the mean).
  Game of build ec7db9e (commit f47b4ef), seed 5, the fault broke at 52.75 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.07 m from the eyes to the part, the player at [58.2, 23.545]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: NO. In the list of rooms the game loads: NO. Its own pixels: 25. Wanted: 13 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 16 pixels over 12 of 255, differing by 23.5 in the mean. Made out: yes. The part 70.9 of 255, what is behind it 59.8. Pixels differing by more than 2: 25.
  From the fault's own stand (0.86 m from the eyes, the player at [58.5, 23.2]): 20 of 37 pixels over 12 of 255, by 28.3 in the mean: made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
  The numbers are a look: the game left the part out and the check switched it on for the pictures.
- NOT TESTED  buttons/J12-handle-dark-1m  J12, Restrooms, desktop setting: the fault on (A tap is left running), flashlight off, the room as the night leaves it, the player 1 m in front of the handle of the tap, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Why: the game cannot reach the handle of the tap yet: the list of rooms the game loads (data/rooms.json) has no move with the body tap_handle for J12, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. With the body switched on by the check no pixel of the picture changes: a box of the night (night things: boxes, copy 86) of 0.34 by 0.44 by 0.34 m at 37.9, 1.25, 35.7 and a box of the night (night things: boxes, copy 87) of 0.36 by 0.1 by 0.36 m at 37.9, 1.37, 35.7 stand between the eyes and the part.
  Game of build ec7db9e (commit f47b4ef), seed 33, the fault broke at 33 s, picture 1.5 s after; setting desktop; flashlight off; distance 1 m in front of the part (1.28 m from the eyes to the part, the player at [37.9, 36.225]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: NO. In the list of rooms the game loads: NO. Its own pixels: 0. Wanted: 0 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part None of 255, what is behind it None. Pixels differing by more than 2: 0.
  From the fault's own stand (1.34 m from the eyes, the player at [37.9, 36.3]): 0 of 0 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
  The numbers are a look: the game left the part out and the check switched it on for the pictures.
- NOT TESTED  buttons/J12-handle-lit-1m  J12, Restrooms, desktop setting: the fault on (A tap is left running), flashlight on, the room as the night leaves it, the player 1 m in front of the handle of the tap, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
  Why: the game cannot reach the handle of the tap yet: the list of rooms the game loads (data/rooms.json) has no move with the body tap_handle for J12, and the game leaves the body out of the drawing while the fault is on (in the scene with visible false). A player cannot find it on this build. With the body switched on by the check no pixel of the picture changes: a box of the night (night things: boxes, copy 86) of 0.34 by 0.44 by 0.34 m at 37.9, 1.25, 35.7 and a box of the night (night things: boxes, copy 87) of 0.36 by 0.1 by 0.36 m at 37.9, 1.37, 35.7 stand between the eyes and the part.
  Game of build ec7db9e (commit f47b4ef), seed 33, the fault broke at 33 s, picture 2 s after; setting desktop; flashlight on; distance 1 m in front of the part (1.28 m from the eyes to the part, the player at [37.9, 36.225]); bar: half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean.
  Drawn by the game: NO. In the list of rooms the game loads: NO. Its own pixels: 0. Wanted: 0 pixels or more over 12 of 255, differing by 16 or more in the mean. Got: 0 pixels over 12 of 255, differing by 0 in the mean. Made out: NO. The part None of 255, what is behind it None. Pixels differing by more than 2: 0.
  From the fault's own stand (1.34 m from the eyes, the player at [37.9, 36.3]): 0 of 0 pixels over 12 of 255, by 0 in the mean: NOT made out.
  Tries: 1; the pair fair: True; two pictures of the same instant differ in 0 pixels.
  The numbers are a look: the game left the part out and the check switched it on for the pictures.

### Quest setting: 0 lines, 0 PASS, 0 FAIL, 0 NOT TESTED

## Try 2 of the three failing buttons lines, desktop setting, on the game of build ec7db9e (3:12:03 to 3:28:50 AM MT, a look, not in the record)

The brief: a line that fails gets three tries with the wait lengthened in steps, to tell a slow machine from a real fault. Try 1 is the row of the record (game of build 7c2a331, 3 and 2 pictures waited before each picture of a pair). Try 2 waited twice as long (6 and 4 pictures; the check's clock stands still while they pass). `PLAY FAIL: 3 pass, 3 fail`, no page error, every pair fair.

Result: every number of try 2 is the same as in try 1, to the pixel and to the tenth, on all six lines of J1 and J10. So far a real answer of the game, not a slow machine; try 3 (four times the wait) runs next on the game of build c55ea50, and I say the last word after it.

Between build 7c2a331 and build ec7db9e no file of the Plant room or the Lobby differs, and their entries in `data/rooms.json` and the places of their parts in `data/props.json` are the same (MEASURED by `git diff` and by comparing the two files); so try 2 answers for the same rooms as try 1.

This is also the first measure of the sameness from run to run for this kind: two runs, the same numbers on all six lines.

The failing lines, word for word (the lines of the record; the look gave the same words and the same numbers):

- FAIL  buttons/J1-lever-dark-1m  J1, Plant room, desktop setting: the fault on (The breaker trips), flashlight off, the room as the night leaves it, the player 1 m in front of the lever of the breaker, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
- FAIL  buttons/J10-silence-dark-1m  J10, Lobby, desktop setting: the fault on (The fire panel faults), flashlight off, the room as the night leaves it, the player 1 m in front of the button "silence" of the fire panel, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)
- FAIL  buttons/J10-reset-dark-1m  J10, Lobby, desktop setting: the fault on (The fire panel faults), flashlight off, the room as the night leaves it, the player 1 m in front of the button "reset" of the fire panel, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean)

### Try 1 and try 2, line by line

- Desktop, buttons/J1-lever-dark-1m:
  try 1 (the record): FAIL; game of build 7c2a331; pictures waited [3, 2]; 0 of 4185 pixels over 12 of 255 by 0 in the mean (over 2: 624; greatest difference 0); the part 7.5 of 255, behind it 9.9; from the stand 0 of 8449 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 48.5 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build ec7db9e; pictures waited [6, 4]; 0 of 4185 pixels over 12 of 255 by 0 in the mean (over 2: 624; greatest difference 0); the part 7.5 of 255, behind it 9.9; from the stand 0 of 8449 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 48.5 s; errors of the run []
- Desktop, buttons/J10-silence-dark-1m:
  try 1 (the record): FAIL; game of build 7c2a331; pictures waited [3, 2]; 0 of 72 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 118 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build ec7db9e; pictures waited [6, 4]; 0 of 72 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 118 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
- Desktop, buttons/J10-reset-dark-1m:
  try 1 (the record): FAIL; game of build 7c2a331; pictures waited [3, 2]; 0 of 72 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 129 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build ec7db9e; pictures waited [6, 4]; 0 of 72 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 129 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
- Desktop, buttons/J1-lever-lit-1m:
  try 1 (the record): PASS; game of build 7c2a331; pictures waited [3, 2]; 3222 of 4185 pixels over 12 of 255 by 41.5 in the mean (over 2: 4185; greatest difference 102.6); the part 52.6 of 255, behind it 78.3; from the stand 6172 of 8449 by 29.6; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 48.5 s; errors of the run None
  try 2 (wait 2 times): PASS; game of build ec7db9e; pictures waited [6, 4]; 3222 of 4185 pixels over 12 of 255 by 41.5 in the mean (over 2: 4185; greatest difference 102.6); the part 52.6 of 255, behind it 78.3; from the stand 6172 of 8449 by 29.6; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 48.5 s; errors of the run []
- Desktop, buttons/J10-silence-lit-1m:
  try 1 (the record): PASS; game of build 7c2a331; pictures waited [3, 2]; 64 of 72 pixels over 12 of 255 by 34.7 in the mean (over 2: 72; greatest difference 46.4); the part 77.1 of 255, behind it 47.3; from the stand 104 of 118 by 23.9; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): PASS; game of build ec7db9e; pictures waited [6, 4]; 64 of 72 pixels over 12 of 255 by 34.7 in the mean (over 2: 72; greatest difference 46.4); the part 77.1 of 255, behind it 47.3; from the stand 104 of 118 by 23.9; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run []
- Desktop, buttons/J10-reset-lit-1m:
  try 1 (the record): PASS; game of build 7c2a331; pictures waited [3, 2]; 65 of 72 pixels over 12 of 255 by 35.8 in the mean (over 2: 72; greatest difference 51.5); the part 77.3 of 255, behind it 46.2; from the stand 105 of 129 by 27; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): PASS; game of build ec7db9e; pictures waited [6, 4]; 65 of 72 pixels over 12 of 255 by 35.8 in the mean (over 2: 72; greatest difference 51.5); the part 77.3 of 255, behind it 46.2; from the stand 105 of 129 by 27; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run []

## What runs now

Build c55ea50 came at 3:23 AM MT by my fetch (no tip of yours yet; by your word of mail 203 nothing waits on the old game). I let the running look end (3:28:50), merged (5ad38e2), built the game again and started the list at 3:29:28 AM MT on the game of build c55ea50. Its game files differ from build ec7db9e in one file, `data/rooms.json`: the entries of the Armour hall, the Great Hall and the Security office (the folds of play-60). The list of rooms the game loads now has the moves of the four keys of J6 and of the restart button of J11 (MEASURED by reading the file); it has none for J7 or J12 yet.

The order I took:

1. The kind buttons for J6, J11, J7 and J12 on desktop, into the record (runs now). The lines of J6 and J11 should now be answers, no longer NOT TESTED; J7 and J12 as in the look above.
2. Try 3 of the three failing lines on desktop (four times the wait).
3. The same parts on Quest, then tries 2 and 3 on Quest.
4. Reading taken: because the fold changes what the game loads in the Armour hall, the Security office and the Great Hall, I measure the view from inside H11, H12, H22 and H15 and their kind hides again on both settings on the game of build c55ea50 (R340 and R344 were measured on games without the fold).
5. Then the list as before: the view from inside H3, H4, H5, H8, H9, H10 and the rest.

## UNKNOWN

Slow machine or real fault for the three failing lines on Quest (tries 2 and 3 not run yet) and the last word for desktop (try 3 not run yet). Whether the handle in the pictures from inside H23 is the body `tap_handle`. Whether the fold changes any row of H11, H12, H22 or H15 (to be measured).

## REQUEST

None.
