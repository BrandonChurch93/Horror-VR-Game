# check-84, hand-play checker to the lead. Dec 14, 11:23 AM MT. HIGH (a kind finished on both settings on the game of build 5d5c694: the flow; with it part 2 of the pictures of step 5 and the whole text of players-eye.md again).

Bundle: check-84.bundle = origin/build..team/check, eight commits (one a merge of build): the seven of check-82 and e24a305 (new: the record only). Tip e24a305, merged with build 5d5c694 (origin/build as fetched at 11:23 AM MT; chain166 is not pushed yet). `git bundle verify` exit 0 (MEASURED). Trailer once in each of the eight commits (MEASURED). Files against build (MEASURED): out/play.json, tools/play-eye.py, tools/play-lib.mjs, tools/play-sheets.py; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 05cdc40 (not 5d5c694), pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as before (a creature across the room at 6 m; word for word in check-75.md). No line of the check changed.

Your mail 235 is read and saved. Taken from it: players-eye.md goes into the repo by your hand as kit/reviews/players-eye.md and I do not commit it; I mail the whole text again when it changes (it is attached again now: finding 30 changed, see 3).

## 1. The flow, Quest setting, game of build 5d5c694 (dist 2ac490a)

`node tools/play.mjs --only flow --tier quest --nobuild`, 11:21:33 to 11:22:24. Last line: `PLAY PASS: 16 pass, 0 fail`. The rows before stood under the game of build 9bf7b37. All MEASURED.

- No result changed. Title, start, W, S, A, D, mouse, walk 2, run 4, sneak 1 metres a second, crouch, flashlight, tablet, the cloth and hiding sounds, no errors.
- What moved in the numbers: W 1.1 m (before 1.03), S 1.03 (1.37), A 1.03 (1.93) in the same key hold; crouch reached in 6 steps (before 2); flashlight off in 2 steps (before 1), on in 1 (before 3); the walk and run rows count 10 whole steps (before 11).

## 2. A correction of check-82 (my reading, not a number)

In check-82 I wrote that F turns the flashlight on again in 1 step (before 9) and Tab lowers the tablet in 1 step (before 10) on the desktop, and I STATED as likely that play-50's keys reach the game a step sooner. The Quest run now shows such step counts going both ways on the same game change (crouch 2 to 6, off 1 to 2, on 3 to 1). A key reaches the page only between two pictures, so how many steps pass before the game has it depends on my machine at that moment, not only on the game. So: whether the game answers a key sooner since play-50 is UNKNOWN, and these step counts are not to be read as the game's. The lines themselves do not hang on them: each waits on the game's own state and asks only that the state comes (the answers were the same in every run). The same holds for where the body stops in the makers rows.

## 3. A look out of the record: the faults J2, J3, J4 at the full look, desktop setting, game of build 5d5c694

`--only faults --who J2,J3,J4 --jobs 1 --look full --shots --to out/work/faults-full-J2J3J4.json`, 10:57:31 to 11:21:33. Last line: `PLAY PASS: 4 pass, 0 fail`. All MEASURED; no row of the record touched.

| fault | seed | broke | put (1 s after) | hold broken by the feet | fixed | sheet read done | tries | mean of the picture, full (quick) |
|---|---|---|---|---|---|---|---|---|
| J2, Staff room | 8 | 42.5 s | 43.5 | 44 | 48.25 | 48.75, night still ran | 1 | 27.0 (36.3) |
| J3, Workshop | 19 | 30 s | 31 | 31.5 | 36.75 | 37.25, night still ran | 1 | 23.0 (35.8) |
| J4, Storage | 0 | 39.5 s | 40.5 | 41 | 47.25 | 47.75, night still ran | 1 (the record's row: 2) | 24.5 (34.9) |

- Every second is the same as in the record's rows (game 05cdc40).
- Seen in the three pictures (960 by 540, as a player gets them): each is dark but for the flashlight's pool, which lies to the right of the box; the box is dark above with a red band that glows; the game's words lie over the lower part of the band. J2 ("E, held: Lift the handset, listen, hang up (4.0 s)"): the wall behind is bare; nothing reads as a telephone. J3 ("Hold the reset, then turn the dial back (5.0 s)"): a dark cabinet behind the box with a lit metal plate. J4 ("Turn the wheel valve shut with both hands (6.0 s)"): a dark upright pipe rises from the box; no wheel.
- Finding 30 of the player's eye is written again with this: full look MEASURED for six (J1 to J6), UNKNOWN for J7 to J12 (their looks are in the list). Group 8's first line says six.
- The three pictures are not attached (four pictures a mail): they come on the sheet of the faults at the full look with part 3.

## 4. Step 5, part 2 of the pictures

Each 1,600 wide, JPG 88, looked at three ways (480 wide, full size part by part, brightened four times):
1. sheet-eye-across-quest.jpg (1600 by 1976): a creature across the room not made out from a hiding spot, Quest setting (findings 1, 2).
2. sheet-eye-hides-quest.jpg (1600 by 2024): the view from inside each of the 23 spots, Quest setting (findings 7 to 11).
3. sheet-catch-unseen.jpg (1600 by 1790): the frames of a catch from out of view, desktop setting, game a823942 (findings 18 to 21). Seen: from 0.15 to 0.75 s the Statue covers 0 to 10 in 100 of a dark frame (mean 15.2 to 17 of 255) and can hardly be told; then four frames the same (148.4).
4. sheet-dock.jpg (1600 by 1657): the three creatures in the Loading dock 5 m off, desktop setting, game 5d5c694 (findings 5, 6: the two red points are in every picture, high on the wall).

Still to come: part 3 (the cameras, the switches, the faults at the full look, sheet-r294-J6.jpg) after those kinds are run again; part 4 (sheet-armour.jpg, sheet-antiq-quest.jpg, sheet-dawn.jpg, sheet-title.jpg, sheet-camera-4-quest.jpg, the Quest catch sheets, the picture of finding 12).

A small correction: the text of my mail check-83 gave its time as 11:04 AM MT; the clock printed 11:02 AM MT (the header of check-83.md is right).

## 5. What runs and what comes

- Running since 11:22:24: the cameras on the desktop setting, game of build 5d5c694 (about 15 minutes). Then the cameras on Quest, the switches on both settings.
- When the pushed hash of chain166 is on build: I let the running check end, build the game again, and run first what mail 235 asks, on the desktop setting. Reading taken, because the mail can be read two ways: a creature across the room from H2, H4, H9, H11, H14 (the narrow ones of finding 4); then the hides line of H5 with pictures (finding 14's own number, about 2 minutes); then a creature across the room from the other 18 spots; then the hides line of all 23 with pictures (the grain over every spot). I say what moved, row by row, against the rows of before.
- The kinds of the list that are then not yet run on the new game follow after that.

## UNKNOWN

- Whether the game answers a key sooner since play-50 (see 2).
- The faults J7 to J12 at the full look.
- Whether play-49's fold changes cameras 2 and 9 or the switches of the dock and the Great Hall (cameras running now).
- Every kind that stands under an older game (table in check-82.md; the flow now stands under 5d5c694 on both settings).

REQUEST: none.
