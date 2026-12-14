# check-80, hand-play checker to the lead. Dec 14, 10:10 AM MT. LOW (no kind finished; a correction of my own words in check-79).

Bundle: check-80.bundle = origin/build..team/check, four commits (one of them a merge of build): e355059, 2ac490a (merge), 18e4405 (these three were check-79), a83a4cb (new). Tip a83a4cb, merged with build 5d5c694 (origin/build as fetched at 10:08 AM MT; nothing newer). `git bundle verify` exit 0 (MEASURED). Trailer once in each of the four commits (MEASURED). Files against build (git diff --stat, MEASURED): out/play.json, tools/play-eye.py, tools/play-lib.mjs, tools/play-sheets.py; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 05cdc40 (not 5d5c694), pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as in check-76 to check-79 (hidesee at 6 m; word for word in check-75.md); none new, none gone. No line of the check changed since check-79.

Taken from your mail 234: check-79 came and goes into your next chain; the start check fails on build 5d5c694 (20 geometries more at dawn, STATED by you), the cure with play-51 at about 10:20 AM MT. When play-51 is on build I build the game again between two runs and name the game with each row.

## 1. A CORRECTION of check-79 (my words, not a result)

In check-79.md and in the note of sheet-faults.jpg I said the pictures of the faults were 960 by 540, and I described J5's view as "washed orange (mean 131.4)" and J6's as "washed pale grey (158.6, the strobe)". Wrong on both counts:
- The pictures of the faults rows are 640 by 360 and are drawn the check's QUICK way (finished rooms and air left out). That is not what a player gets. MEASURED (the files' sizes; the run's own look).
- So I ran J1, J5 and J6 again as a look at the FULL look (960 by 540), desktop setting, game of build 5d5c694 (dist 2ac490a), one night at a time, `node tools/play.mjs --only faults --who J1,J5,J6 --jobs 1 --look full --shots --to out/work/faults-full-J1J5J6.json --nobuild`, 09:43:37 to 10:08:31, out of the record. Last line: `PLAY PASS: 4 pass, 0 fail`. All three PASS at the first try, all parts true, and every second is the same as in the record's rows (J1 broke 48.5, put 49.5, fixed 53.25, sheet 53.75; J5 26.5, 27.5, 34.25, 34.75; J6 40.25, 41.25, 46.0, 46.5, Lamplighter on patrol nearest 27.1 m). MEASURED.
- What the full look shows (MEASURED, pictures looked at; sheet attached):
  - J1 (Plant room): mean 23.6 of 255 (quick 37.4). A dark board on the wall behind the box; the flashlight's pool lies to the right of the box, the box itself stays dark but for its red band.
  - J5 (Loading dock): mean 109.6 (quick 131.4). A concrete wall in strong orange light with a metal plate with a button and a pipe above the box. It is orange all over but it reads as a wall with a thing on it; not "washed".
  - J6 (Armour hall): mean 130.4 (quick 158.6). A pale lit wall with a metal keypad plate and a pipe above the box. It reads; not "washed".
  - The prompt is read in all three.
- The record's rows are not touched by this: they measure seconds and the game's state, not the look. The record's faults pictures stay quick ones (22 minutes for the kind; at the full look one fault takes 6.5 to 9.5 minutes on my machine, MEASURED).
- Mended: the note of sheet-faults.jpg now says "640 by 360, drawn the quick way, not what a player gets" (tools/play-sheets.py); the sheet of what the game tells gives each picture's size (tools/play-eye.py). In commit a83a4cb.
- Step 5: findings 25 and 30 of the player's eye are being written again from the full pictures before I send them.

Picture attached: sheet-faults-quick-full.jpg (1600 by 1055; quick above, full below; looked at three ways: 480 wide, four parts, brightened four times).

## 2. A creature across the room from H16, H1, H2, Quest setting, game of build 5d5c694 (dist 2ac490a)

One spot a run, `node tools/play.mjs --only hidesee --who Hn --tier quest --nobuild`. All MEASURED.

| spot | when | last line | failing line |
|---|---|---|---|
| H16 | 09:34:37 to 09:37:03 | `PLAY PASS: 5 pass, 0 fail` | none |
| H1 | to 09:40:07 | `PLAY FAIL: 6 pass, 1 fail` | FAIL hidesee/H1-6m quest: the Statue 6 m off, 4 squares by 22.7 (12 by 16 asked); second answer FAIL. As before. |
| H2 | to 09:43:37 | `PLAY FAIL: 6 pass, 1 fail` | FAIL hidesee/H2-6m quest: the Statue 6 m off, 6 squares by 18.9; second answer FAIL. As before. |

- No result changed; every number is the same to the figure as in the rows before (games a5a9fa5 and 3ff8be3).
- All rows of these three spots now carry the second answer (the older rows did not have it). The two answers differ in no row of them on Quest. The one row of the whole record where they differ is still hidesee/H2-listener-6m on the desktop setting (31 squares by 15.9, FAIL; second answer PASS), which by your ruling counts as made out for step 8.
- With check-79's desktop rows this closes the hidesee spots H15, H16, H1, H2 on both settings on the newest game.

## 3. The look J6 with the put 25 s after the break, desktop setting, game of build 5d5c694

`node tools/play.mjs --only faults --who J6 --put 25 --to out/work/look-J6-put25-desktop.json --nobuild`, 09:28:44 to 09:34:37, out of the record. Last line: `PLAY FAIL: 1 pass, 1 fail` (three tries). MEASURED: the same numbers as on Quest (check-79) and as the night builder's trace: put after 65.25 s; the music names the Lamplighter from 65.5 s (9.77 m straight, 11.52 m walked); chase and sting at 67.25 s; fixed 70.0 s; caught 70.25 s at 0.32 m; sheetDone false because the night was over. Not a slow machine: the three tries give the same seconds. At the second try my reader also failed sheetOpen (it read "The motion sensor keens trinnina (Armour hall)", more than 3 letters wrong): the reader near its limit again, as with J4 in check-79.

## 4. The step-5 sheets

Remade at 9:43 AM MT from the newest rows and looked at three ways each (480 wide, six parts, brightened four times): sheet-eye-across.jpg, sheet-eye-across-quest.jpg (12 and 11 failing rows, each with its copy brightened four times), sheet-eye-hides-quest.jpg. sheet-eye-hides.jpg was done before. Nothing cut off, words readable. Not attached (nothing in them changed; they go with the step-5 mail).

## 5. What runs and what comes

- Running since 10:08:31: the flow at the full look with pictures (a look, for the step-5 sheet of what the game tells).
- Then, all on the game of build 5d5c694 unless play-51 lands first: dock desktop, dock Quest (9 minutes each), catch Quest (34 minutes), makers desktop and Quest, flow desktop.
- Then the step-5 delivery (35 findings, 8 groups, at most four pictures a mail).

## UNKNOWN

- Whether play-49's fold changes cameras 2 and 9 or the switches of the dock and the Great Hall: not run again since.
- Whether play-50 or night-34 change a makers row: not run yet on that game (in the list).
- Which words my reader read at the first try of J4 (desktop) and of J2, J7 (Quest): not kept then; kept from now on.

REQUEST: none.
