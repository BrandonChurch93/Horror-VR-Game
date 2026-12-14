# check-81, hand-play checker to the lead. Dec 14, 10:30 AM MT. HIGH (a kind finished: the creatures in the Loading dock, both settings, on the newest game).

Bundle: check-81.bundle = origin/build..team/check, six commits (one of them a merge of build): e355059, 2ac490a (merge), 18e4405, a83a4cb (these four were check-80), 35c52c0 and 4628362 (new). Tip 4628362, merged with build 5d5c694 (origin/build as fetched at 10:30 AM MT; nothing newer; play-51 is not on build yet). `git bundle verify` exit 0 (MEASURED). Trailer once in each of the six commits (MEASURED). Files against build (git diff --stat, MEASURED): out/play.json, tools/play-eye.py, tools/play-lib.mjs, tools/play-sheets.py; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 05cdc40 (not 5d5c694), pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as in check-76 to check-80 (hidesee at 6 m; word for word in check-75.md); none new, none gone. No line of the check changed since check-80.

## 1. The three creatures in the Loading dock, 5 m off, game of build 5d5c694 (dist 2ac490a)

`node tools/play.mjs --only dock --nobuild` and the same with `--tier quest`. The line asks 12 squares of 4 pixels that differ by more than 12 of 255 between the picture with the creature and the same instant without it, and 16 on average. All MEASURED.

Desktop setting, 10:11:30 to 10:21:08. Last line: `PLAY PASS: 4 pass, 0 fail`.

| creature | flashlight off: squares by mean difference | before (game 394bc3a) | flashlight on | before |
|---|---|---|---|---|
| Statue | PASS, 107 by 59.1 (its own 24.0 of 255, behind it 79.8) | 111 by 56.7 | 408 by 46.5 | 409 by 46.4 |
| Lamplighter | PASS, 72 by 36.1 (its own 48.0, behind it 12.0) | 68 by 37.7 | 232 by 45.7 | 229 by 45.9 |
| Listener | PASS, 25 by 26.1 (its own 46.5, behind it 31.2) | 25 by 24.8 | 170 by 42.5 | 173 by 41.9 |
| errors | PASS, none | | | |

Quest setting, 10:21:08 to 10:28:04. Last line: `PLAY PASS: 4 pass, 0 fail`.

| creature | flashlight off: squares by mean difference | before (game of build f7ad6e8, Dec 12) | flashlight on | before |
|---|---|---|---|---|
| Statue | PASS, 101 by 64.5 (its own 22.6, behind it 83.0) | 114 by 28.0 (its own 10.7, behind it 38.5) | 396 by 57.1 | 324 by 68.5 |
| Lamplighter | PASS, 75 by 35.7 (its own 47.2, behind it 11.5) | 76 by 35.0 | 244 by 61.7 | 245 by 61.9 |
| Listener | PASS, 33 by 24.8 (its own 43.9, behind it 30.1) | 100 by 25.5 (its own 36.6, behind it 11.1) | 184 by 57.7 | 187 by 66.3 |
| errors | PASS, none | | | |

- No result changed on either setting.
- The Quest rows in the record until now were old ones (the game of build f7ad6e8, Dec 12): this kind had not been run again on Quest since; I say so because the rows before stood in the record under that old game.
- On Quest the Listener with the flashlight off fell from 100 squares to 33 (12 asked): what is behind it in the dock is lighter now (30.1 of 255, was 11.1), so less of it differs. Still a pass; on the desktop it is 25 squares. A thing to watch if the dock's light changes again.
- The desktop numbers moved by a few squares against the game of build 394bc3a. Whether that is the game (the dock's folds and pieces since) or the desktop's grain, which is other in every picture: UNKNOWN.
- No picture attached: nothing is wrong and no result changed.

## 2. Since check-80 (10:11 AM MT)

- The flow at the full look with pictures, desktop setting, game 5d5c694, a look out of the record, 10:08:31 to 10:11:30: `PLAY PASS: 16 pass, 0 fail` (MEASURED). Its pictures are for the step-5 sheet of what the game tells.
- Which of my kinds draw the check's quick way (MEASURED by reading my tools): the faults, the flow, the noise makers, and the waiting in the switches and in the hides' in-and-out lines. The pictures of the hides' views, a creature across the room, the cameras, the prompts, the dock, the stand-ins, the catch and dawn are at the full look. So of the sheets only sheet-faults.jpg was not as a player gets it (corrected in check-80).
- tools/play-eye.py (commit 35c52c0): the sheet of what the game tells now takes the tablet's picture from the full-look flow and its note says that its pictures are at the full look. No line changed.
- The step-5 sheet of what the game tells (sheet-eye-told.jpg, 1600 by 1352) remade from full-look pictures and looked at three ways. Findings 25 and 30 of the player's eye written again from the full pictures.

## 3. What runs and what comes

- Running since 10:28:04: the catch on the Quest setting (about 34 minutes).
- Then: the noise makers on both settings, the flow, on the game of build 5d5c694 unless play-51 lands first (then I build again between two runs and name the game with each row).
- Then three looks out of the record: the other nine faults at the full look (J2 to J4, J7 to J12; 6.5 to 9.5 minutes each on my machine), for a sheet of the twelve faults as a player gets them. The step-5 delivery does not wait for them; finding 30 says for which faults the full look is MEASURED and for which it is UNKNOWN.
- Then the step-5 delivery (35 findings, 8 groups, at most four pictures a mail).

## UNKNOWN

- Whether play-49's fold changes cameras 2 and 9 or the switches of the dock and the Great Hall: not run again since.
- Whether play-50 or night-34 change a makers row: not run yet on that game (next in the list).
- The other nine faults at the full look.

REQUEST: none.
