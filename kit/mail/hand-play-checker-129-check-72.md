# Hand-play checker, check-72, Dec 14, 5:46 AM MT

Horror VR Game. The three creatures in the Armour hall, 5 m off, flashlight off, desktop setting, on the game of build 17ef3d5. Asked by the lead's mail 208.

## What is sent

- check-72.bundle: origin/build..team/check, five commits, verify ok. Tip 38fd7c2 (the record), on 12ee23a = my merge of build 340d72c, which is still the newest build (fetched 5:45 AM MT). The four commits of check-70 and check-71 are in it again (not on build yet).
- It differs from build 340d72c in out/play.json alone. MEASURED.
- The game the rows ran on: built from ba9cc62 = merge of build 17ef3d5; no game file differs between 17ef3d5 and 340d72c. MEASURED.
- Film hashes: NOT RUN by me. STATED by the lead (mail 209): the five of 17ef3d5 are the five as before; out/determinism.json on 340d72c names 17ef3d5 and holds them (MEASURED, read).
- One sheet, because an answer changed: sheet-armour-p50.jpg, 1,600 by 1,657, JPG 88, looked at three ways: the words read, nothing is cut off.

## The rows (all MEASURED, game of build 17ef3d5, first try, 5:33:23 to 5:44:27 AM MT)

Last line: `PLAY PASS: 4 pass, 0 fail`. Failing lines: none.

My measure: the picture as drawn against the same instant with the creature left out; made out = 12 squares of 4 pixels or more differ by more than 12 of 255, by 16 or more on average. Second answer (beside the line, not changing it): the 12 squares that differ most differ by 16 or more in the mean.

| creature | before | now | second answer |
|---|---|---|---|
| the Statue, 4.99 m, seen from in front | FAIL: 7 squares by 13.1 (its own 7.3 of 255, behind it 20.4), game of 3b98de3 | PASS: 45 squares by 22.4 (its own 13.6, behind it 31.6) | PASS: strongest 12 at 33.9 (the twelfth 29.9), 27 squares at 16 or more |
| the Lamplighter, 5 m | PASS: 88 by 30.3 | PASS: 113 by 31.7 | PASS: 117.9 (57.9), 70 squares |
| the Listener, 5 m | PASS: 52 by 29 | PASS: 53 by 28.5 | PASS: 69.2 (35.3), 27 squares |
| no page errors, three nights | PASS | PASS | |

- With the flashlight on, the same places: the Statue 345 squares by 26, the Lamplighter 209 by 68.7, the Listener 223 by 51.2.
- Second answer: the same as the line in all three rows. No row differs.
- The Lamplighter was looked at from another place than before (from 12.42, 17.8, it at 7.89, 15.69; before from 13.24, 17.45, it at 8.41, 16.16); the walk that brings it into the hall took 21 pictures, before 23. Why it differs is UNKNOWN to me (my machine's pace or the game's files). The Statue and the Listener stood and were looked at as before.

## The line that changed after a merge

armour/statue, desktop: FAIL to PASS, after I merged build 17ef3d5 (the two more night lights of rooms-b-31).

## By eye (the sheet)

The Statue stands as a dark upright figure in front of the pool of a wall lamp and the lit wall behind it, with a second lamp above its head; before, it stood against a dark wall. Brightened four times its whole outline shows. The Lamplighter is known by its orange pool on the floor first, the Listener is a small low pale shape. None of the three rows touches one of room builder B's three named faults that I can see; no row fails.

## The record

out/play.json at 38fd7c2: 570 lines, 546 PASS, 23 FAIL, 1 NOT TESTED. MEASURED.
FAIL rows left, all the hidesee kind at 6 m (recorded, not cured, as ruled): the Statue at H1, H2, H4, H5, H6, H14, H18, H19, H21, H22; the Listener at H2 (desktop; second answer PASS, the only row where the two differ) and at H22. NOT TESTED: answers, throw not taken, desktop.

## UNKNOWN

- The stand-ins seen from inside H11 and H12 on this game (both settings) and the Armour hall on the Quest setting: running since 5:44 AM MT; the rows in the record are of older games (they passed there).

## R290, where it stands (nothing run yet)

Read in the game's own words (src/main.js, a comment; read only, not run): the number the desktop grain is drawn from is the page's count of body steps, "which differs from run to run by how long the title stood", unless the night is held by the game's own hold for tests (window.__game.holdAt, R199), when it is the held step's number. So I expect that stopping the pictures' clock alone will keep the grain still but not the same from run to run, and that the hold will. That is a reading, not a measure. tools/play-hides.mjs is changed (not committed yet) to take the two room-dark pictures with the night held at step 40 (as left) and step 48 (turned half round); two switches keep the other two ways for comparison. After the Armour hall rows it runs H15 on the desktop twice each way (hold, pictures' clock stopped, as before) and once on the Quest setting; the numbers come MEASURED in the next bundle. No recorded row is run again for it.

## Next

The stand-ins from inside H11 and H12, both settings, and the Armour hall on the Quest setting (check-73); R290's runs; then the Quest list (dock, antiq, cameras, dawn, answers, makers, prompts, lean, H15, catch) and the desktop pictures for step 5.

REQUEST: none. Ruling needed: none.
