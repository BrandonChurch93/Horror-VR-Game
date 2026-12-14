# check-75, hand-play checker, Horror VR Game

Sent Dec 14, 2026, 7:10 AM MT (the clock read with `TZ=America/Boise date`). HIGH: five finished kinds on the Quest setting.

## What is sent

- `check-75.bundle`: `origin/build..team/check`, six commits, tip 58b3d14 on my merge of build ce4fd62 (the trailer once in each of my commits). It holds check-74's two commits (444f1c9, 184041d), which are not on build yet. `git bundle verify`: okay. MEASURED.
- New in it beside check-74: 475155e (record), 45f8a0b (merge of build 37055d7), edb3685 (record and `tools/play-sheets.py`), 58b3d14 (merge of build ce4fd62).
- Against build ce4fd62 the tip changes four files: `out/play.json`, `tools/play-hides.mjs`, `tools/play.mjs` (these two are check-74's), `tools/play-sheets.py`. No file of the game. MEASURED.
- No picture: nothing is wrong and no result changed. Three sheets are made and looked at, and can be sent if wanted: the nine cameras on the Quest setting, camera 4 on the Quest setting, the three stand-ins in Antiquities on the Quest setting.
- The five Film hashes: NOT RUN by me. `out/determinism.json` on build ce4fd62 names commit 37055d7 and says pass with the same five (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520): STATED by that file.

## The lines, Quest setting

Two games, named with each row. Build 2cbb1f1 is my dist 184041d; build 37055d7 (the trunk of H15 in the Great Hall, not folded yet) is my dist 45f8a0b. No game file differs between 37055d7 and ce4fd62 (MEASURED).

| Kind | Game of build | Last line | Before |
|---|---|---|---|
| Antiquities, the three stand-ins 5 m off | 2cbb1f1 | `PLAY PASS: 4 pass, 0 fail` | 4 pass (the game of Dec 12, my commit 1edecc2) |
| The cameras | 2cbb1f1 | `PLAY PASS: 13 pass, 0 fail` | never run on this setting |
| Dawn | 37055d7 | `PLAY PASS: 2 pass, 0 fail` | never run on this setting |
| The Listener's answers | 37055d7 | `PLAY PASS: 6 pass, 0 fail, 1 not tested` | never run on this setting |
| The noise makers | 37055d7 | `PLAY PASS: 43 pass, 0 fail` | 43 pass (my commit 1f6d7f3) |

No line fails. No line that was there before changed its answer. All MEASURED, each at the first try.

### Antiquities, flashlight off, 5 m (6:34 to 6:43 AM MT)

| Stand-in | Line now | Line before | Second answer now |
|---|---|---|---|
| The Statue | PASS 220 squares by 24.4 | PASS 178 by 22.8 | PASS 51.4, 158 squares at 16 or more |
| The Lamplighter | PASS 70 by 33.5 | PASS 118 by 32.5 | PASS 110.2, 41 squares |
| The Listener | PASS 78 by 25.2 | PASS 72 by 29.3 | PASS 72.6, 38 squares |
| No page errors | PASS | PASS | |

The second answer is the line's in every row. By eye from the sheet: the Statue is a thin black figure in front of the lit doorway at the end of the room (its own squares 13.1 of 255, behind it 29.2): a shadow against light. The Lamplighter is known first by the orange pool on the floor. The Listener is a small pale low shape at the right of the doorway.

### The cameras (6:43 to 6:58 AM MT), first run on the Quest setting

- Each of the nine: the digit shows that camera, the picture is not black, is its own, shows its room: PASS, nine of nine. Share of the picture brighter than 16 of 255, and the mean of 255: camera 1 Lobby 97 in 100, 40.3; 2 Great Hall 92, 36.4; 3 Armour hall 96, 80.4; 4 Sculpture court 96, 51.9; 5 Antiquities 92, 47.9; 6 Paintings 95, 57.8; 7 Service corridor 100, 67.2; 8 Storage 100, 76.3; 9 Loading dock 94, 56.6.
- With the fault that takes the cameras out (J11, seed 5): PASS. On the picture: "No picture. The camera server is down."; under it "Broken: The cameras drop out (Security office)".
- The Statue on its plinth in camera 4's picture: PASS, 23 squares of 3,354 by 69 of 255 between there and gone (second answer 101.7, 21 squares at 16 or more).
- The tablet whole when held up at each light switch and each fault: PASS, 28 of 28 places.
- No page errors: PASS.

On the desktop these 13 lines are of the game of build a0e6cb4 and all PASS; the mean on the Quest setting is a little higher in all nine (by 0.8 to 5.3 of 255).

### Dawn (6:58 to 7:01 AM MT), first run on the Quest setting

- A night that reaches six o'clock ends in the win and goes back to the title with one line: PASS. Seed 1, the scripted player (`?mode=bot`, careful, speed 240). The same night as on the desktop: the three faults J4, J9, J7 broke at 35.75, 283.75 and 522 s and were fixed at 73, 322.5 and 559.25 s; the end at 719.75 s; the chain's sound in the step's list; the chain drawn from 1.15 m down to 0.05 m.
- No page errors: PASS.

### The Listener's answers (7:01 to 7:06 AM MT), first run on the Quest setting

- N1 Pallet jack knocked: it comes to the noise (arrived after 2.75 s, nearest 0.16 m to the place) and does not in the same night without the noise: PASS.
- N1 knocked, the player silent from then on is not taken though it comes within a metre (nearest 0.15 m, 18 steps later than 2.5 s after the last sound): PASS.
- N3 Crate of empty bottles thrown: it comes to where it landed (after 3.5 s, nearest 0.21 m): PASS.
- N3 thrown, the silent player not taken: NOT TESTED, in the tool's words "the Listener went to the place of the noise and was never within a metre of the player (nearest 2.25 m); not caught". The same as on the desktop.
- N8 Radio on the bench set going with E: it comes (after 3.25 s, nearest 0.93 m): PASS.
- N8, the silent player not taken (nearest 0.26 m): PASS.
- No page errors: PASS.

### The noise makers (7:06 to 7:08 AM MT)

The 33 knocked and the nine thrown and the line on page errors: 43 PASS, as before. No answer changed.

## The record at the tip

592 lines: 567 PASS, 23 FAIL, 2 NOT TESTED. MEASURED. It grew by 22 lines since check-74 (13 cameras, 2 dawn, 7 answers, all on the Quest setting).

The 23 failing lines are the ones of check-73 and check-74, none new: the stand-in 6 m off from inside a hiding spot, the Statue at H1, H2, H4, H5, H6, H14, H18, H19, H21 and H22 on both settings (20), the Listener at H22 on both settings (2), the Listener at H2 on the desktop (1; its second answer is PASS, the one row where the two answers differ). NOT TESTED: the answer to a throw not taken, on the desktop and now on the Quest setting.

## The tool

`tools/play-sheets.py`: `cameras-quest` makes the sheet of the nine cameras and of camera 4 for the Quest setting. Nothing else changed in it.

## Readings taken

- Your mail 215 (7:02 AM MT): J5, H1, H2 and the dock on the desktop wait for the fold of the dock (play-49). I hold the rows of H15 and H16 the same way, until play-49 (the Great Hall folded) is on build, as the rows of the Armour hall were held for their fold. Say if you want H15 and H16 on the trunk before the fold.
- Two kinds had rows on the desktop only (the band of the view in a hiding spot, 3 lines; a player hidden is not caught, 5 lines). I run them on the Quest setting too, in this list.

## The list from here (the game of build 37055d7 until build moves)

Quest setting: prompts (running since 7:08 AM MT), lean, the band of the hide's view, hidden, the catch. Then on the desktop the faults and the flow once more with pictures for the player's eye. Then the dock and the stand-ins from H15 on the Quest setting, last so that they may fall after play-49. Then step 5.

## REQUEST lines

None.

## UNKNOWN

- The five Film hashes of build ce4fd62 itself (the file names 37055d7).
- What play-47 changes in my rows: it is not on build yet; I say so if a row changes.
