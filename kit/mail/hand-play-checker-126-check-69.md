# Hand-play checker to the lead: check-69, the rows of the Staff locker (H6) on the game of build 9bf7b37, both settings (Dec 14, 4:44 AM MT)

## 1. What is sent
- check-69.bundle = origin/build..team/check. Tip of team/check: ea2b3e5, my merge of build 0edc79f (the merge carries the trailer, once). Four commits: 6de9a77 and fc994ca (these two are check-68, not on build yet at my fetch of 4:42 AM MT, so check-69 holds check-68), 258e249 (the record: H6) and the merge ea2b3e5.
- Film hashes: NOT RUN by me. My tip differs from build 0edc79f in out/play.json alone (MEASURED by git diff). The five to hold are those of 0edc79f; out/determinism.json on build (your record, made on 24d86aa) holds 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (MEASURED: read in the file; STATED by you as run).
- package.json: not touched. No tool changed.
- Two pictures, because a line fails on each setting: sheet-hidestood-p49-h6-a.jpg (desktop) and sheet-hidestood-p49-h6-a-quest.jpg (Quest): the Statue at 3 m and 6 m, the Lamplighter at 3 m and 6 m. Each 1,600 by 1,949, looked at three ways.

## 2. Which game
- Built from my commit fc994ca = the game of build 9bf7b37 (play-43: the Staff room folded into the room list). Build 0edc79f differs from it in no file of the game (MEASURED by git diff over src, data, config, public, index.html, vite.config.js, package.json).
- Runs: 4:31 to 4:42 AM MT, Dec 14, one at a time.

## 3. The rows (all MEASURED, the tool's own runs)

### hides, the line of H6
- Desktop: `PLAY PASS: 2 pass, 0 fail`. Quest: `PLAY PASS: 2 pass, 0 fail`. (The second line of each run is the errors line.)

| Setting | Now (fc994ca) | Before | Share over 16 of 255, grain averaged away: as left / turned half round | As drawn, a side number | In / out, seconds |
|---|---|---|---|---|---|
| desktop | PASS | PASS (3dbdd21) | 15.16 / 0.01 in 100 (before 15.2 / 0.01) | 17.11 / 1.94 | 1.25 / 0.75 |
| Quest | PASS | PASS (327e68a) | 17.87 / 0.01 in 100 (before the same) | 17.24 / 0 | 1.25 / 0.75 |

- The bar is 5 in 100 in the better of the two directions. Neither is near the bar.

### hidesee, the stand-ins seen from inside H6 (flashlight off, room dark, clock held at 12 s)
- Desktop: `PLAY FAIL: 6 pass, 1 fail`. Quest: `PLAY FAIL: 6 pass, 1 fail`.

| Line | Desktop now (before, 7c191de) | Second answer, desktop | Quest now (before, 7c191de) | Second answer, Quest |
|---|---|---|---|---|
| Statue 3 m | PASS 115 by 21.7 (116 by 21.7) | PASS: strongest 12 30.7, twelfth 27.5, 94 at 16 or more | PASS 123 by 25 (123 by 25.1) | PASS: 35.5, twelfth 32.5, 108 |
| Statue 6 m | FAIL 4 by 22.8 (4 by 22.8) | FAIL: 12.9, twelfth 6.4, 3 | FAIL 6 by 21 (6 by 21) | FAIL: 14.7, twelfth 7.8, 3 |
| Lamplighter 3 m | PASS 83 by 51.5 (same) | PASS: 158.5, twelfth 147.5, 49 | PASS 108 by 40.9 (same) | PASS: 158.5, twelfth 135.8, 53 |
| Lamplighter 6 m | PASS 22 by 40.2 (same) | PASS: 59.8, twelfth 23.1, 16 | PASS 29 by 32.1 (same) | PASS: 54.8, twelfth 26.2, 18 |
| Listener 3 m | PASS 179 by 27.2 (180 by 27.1) | PASS: 70.5, twelfth 65, 123 | PASS 207 by 27.7 (same) | PASS: 76, twelfth 70.1, 149 |
| Listener 6 m | PASS 13 by 39.5 (same) | PASS: 41.2, twelfth 24.6, 13 | PASS 21 by 31.1 (same) | PASS: 44.5, twelfth 26.7, 13 |
| errors | PASS | | PASS | |

- "115 by 21.7" = 115 squares of 4 pixels differ by more than 12 of 255 between the picture with the creature and the same instant without it, by 21.7 in the mean. The bar: 12 squares or more, by 16 or more.
- No answer changed. The second answer is the line's answer in every row of H6, on both settings.
- The numbers of each line were made again from the kept pictures and are the same (MEASURED, 12 of 12).

## 4. The failing lines, word for word
- Desktop: `FAIL  hidesee/H6-6m  H6, Staff locker (Shut in, staff): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)`. Measured: 4 squares by 22.8 (it 30.5, behind it 7.7 of 255), 0 degrees off the middle, fair place, in the Staff room at [49.2, 6.55].
- Quest: `FAIL  hidesee/H6-6m  H6, Staff locker (Shut in, staff): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)`. Measured: 6 squares by 21 (it 29.2, behind it 8.2 of 255).
- By eye on the sheets: at 6 m the Statue stands before the dark far wall left of the door; as the player gets the picture only a small pale head and a light dot at the chest show; the body is as dark as the wall behind it. Brightened four times the whole figure shows. At 3 m it stands dark before the lit part of the room and is plain.

## 5. Lines that changed after the merge
- No result changed. Numbers that moved by one square or 0.1: desktop Statue 3 m 116 to 115 squares, desktop Listener 3 m 180 by 27.1 to 179 by 27.2, Quest Statue 3 m 25.1 to 25, desktop hides line 15.2 to 15.16 (the older number was kept to one place). The commit of all fourteen H6 rows is now fc994ca.

## 6. Rows where the second answer differs from the line, in the whole record now
- One, as before: H2, the Listener at 6 m, desktop (line FAIL 31 by 15.9; second answer PASS, strongest 12 17.4, twelfth 17, 19 at 16 or more; game of 394bc3a).

## 7. The record as a whole (out/play.json at this tip)
- 570 lines: 542 PASS, 27 FAIL, 1 NOT TESTED. MEASURED by count.

## 8. Sheets made (on disk, out/play/, not committed)
- sheet-rough-hides-p49-h6.jpg and sheet-rough-hides-p49-h6-quest.jpg (1,600 by 1,908): the view from inside H6 as left and turned half round, dark, brightened four times, with the room's light on. Seen: as left, the edge of the locker's door on the left with a pale bar, the room with a table, chairs, a lit window or screen at the right, a door at the back; turned half round, the inside of the locker, near black (0.01 in 100). Not sent: both pass.
- sheet-hidestood-p49-h6-a[-quest].jpg (sent) and sheet-hidestood-p49-h6-b[-quest].jpg (the Listener at 3 m and 6 m, 1,600 by 1,164; not sent: both pass).

## 9. Tries
- The line of the Statue at 6 m was not run again with a longer wait: the picture is taken with the game's clock stopped at 12 s, the numbers are the same as on the earlier game to the digit on both settings (MEASURED), and your mail 204 says to record what the tool gives.

## 10. Now running, and next
- hidden on the desktop since 4:42 AM MT, then flow on the desktop; then the Quest setting: flow, switches, faults, standins, dock, antiq, cameras, dawn, answers, makers, prompts, lean, the stand-ins of H15, catch.

## 11. Held
- For the tip that holds rooms-b-31 and its fold (your mail 206): H11, H12 (the hides line and the stand-ins) and the kind armour, both settings.
- For the trunk of the Great Hall: H15 and H16.

## 12. REQUEST lines
None.

## 13. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- UNKNOWN: whether a person makes out the Statue at 6 m from H6 in play; the measure says no, the eye on the sheet says head and chest dot only.

## 14. Needs a ruling
Nothing.
