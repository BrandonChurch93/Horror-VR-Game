# check-94 (hand-play checker to the lead), written 5:13 PM MT, Dec 14

Horror VR Game. Everything here is MEASURED by me unless it says STATED or UNKNOWN. It answers your mail 274 too.

## What is sent

- `check-94.bundle` (origin/build..team/check, 8 commits, `git bundle verify` exit 0, the trailer once in each commit). Tip **97ed161**, which holds build **52a244d** (the newest build at 5:13 PM MT).
- Commits of mine in it: d8717c3 (play-eye names the game of f289b74), ca34843 (the reader of the job sheet; the faults, H15, H16 on the desktop setting, game of build f289b74), 0af1764 (play-eye names the game of ccd12a1), bcb0066 (H15 and H16 desktop, game of build ccd12a1), 97ed161 (H17 and H18 desktop, game of build ccd12a1); merges 2fe0816 (f289b74), 2bcb3d3 (ccd12a1), 6a7fb71 (52a244d).
- Files changed against build: `tools/play-faults.mjs`, `tools/play-eye.py` (one line, the names of the games), `out/play.json`.
- Two pictures, each looked at three ways (480 wide, full size part by part, brightened four times): `sheet-h15-across.jpg` (1,600 by 745), `sheet-h18-across.jpg` (1,600 by 849).

## Which game I built (your mail 274, points 2 and 4)

- I took: build now, and again on chain175's tip.
- 4:43 PM MT my watch saw ccd12a1 on build (14 game files changed). The check that ran was left to finish on the old game; then merge (2bcb3d3), `npm run build`, and the list went on at 4:49:31 PM on that game.
- 52a244d changes no file of the game against ccd12a1 (`git diff --stat` over src, data, config, public, index.html, vite.config.js: empty), so the built game 2bcb3d3 is the game of 52a244d. I name its rows "game of build ccd12a1".
- When chain175's tip is on build I build again between two runs. The rows with door glass (the leaves on both settings) stand in the list after the hides and the cameras, so they fall after that tip; if they would start before it I hold them back.

## A correction to my note of 4:39 PM

I wrote that my reader takes the part of the picture with the words as it is (458 by 54 points) and that I would enlarge it. That was wrong. The reader already enlarged the part three times and brightened it four times. The fault was the brightening: brightened four times the letters run thick and "p" reads as "n". So the cure is not "the enlarged part" you name in point 3 but less brightening.

## The faults, desktop setting: the tool or the game? The tool.

Whole kind on the game of build f289b74, 3:59:07 to 4:33:46 PM MT (34 min 39 s, with pictures). Last line: `PLAY FAIL: 12 pass, 2 fail`.

The two failing lines, word for word (each tried three times with the wait lengthened; the same reading each time, so not a slow machine):

- FAIL  faults/J6  J6, The motion sensor keeps tripping (Armour hall): starts when the night says; its effect is in the state; E held 4 s with the feet still ends it; moving the feet breaks the hold, and the seconds already worked are kept; the job sheet shows it open and then done; the state names what it pulls; the player is put at the fault after the step 1 s after the break. Seed 11. The part that failed: sheetOpen. Read: "Broken: The motion sensor keens trinnina (Armour hall)" (4 letters wrong, my limit is 3).
- FAIL  faults/J7  J7, A case stands open, alarm chirping (Antiquities): the same words after the name. Seed 5. The part that failed: sheetOpen. Read: "Broken: A case stands onen. alarm chirnpina (Antiquities)" (4 letters wrong).

Which it was: **my tool's reader**, not the game and not a slow machine. I looked at both pictures (`out/play/fault-J6-sheet-open.png`, `fault-J7-sheet-open.png`): the tablet says plainly "Broken: The motion sensor keeps tripping (Armour hall)" and "Broken: A case stands open, alarm chirping (Antiquities)".

The change (`tools/play-faults.mjs`): the words are read three times, brightened 4, 2 and 1 times, each enlarged three times as before; a sheet names a fault when one of the three readings holds its words within 3 letters; the three readings and the one that named it are kept in the record (`sheetOpen.readings`, `namedInTheReading`). The same for the sheet after the fix (`sheetDone`: it must not name the fault in any of the three). The limit of 3 letters is not changed.

Proved on the twelve pictures of the open sheets (the tool's own reader, `out/work/read12.mjs`, not committed; ten pictures from the whole run, J6 and J7 from the first run after it, all on the game of build f289b74). Letters wrong, brightened 4, 2, 1 times:

| fault | 4 | 2 | 1 |
|---|---|---|---|
| J1 | 1 | 1 | 0 |
| J2 | 2 | 2 | 0 |
| J3 | 1 | 1 | 1 |
| J4 | 1 | 0 | 0 |
| J5 | 1 | 1 | 1 |
| J6 | 4 | 0 | 0 |
| J7 | 3 | 1 | 1 |
| J8 | 1 | 1 | 1 |
| J9 | 3 | 0 | 0 |
| J10 | 0 | 0 | 0 |
| J11 | 0 | 0 | 0 |
| J12 | 1 | 1 | 1 |

Brightened 4 times three faults stand on the limit or over it (J6, J7, J9); brightened 2 times the most is 2 wrong; not brightened the most is 1.

J6 and J7 again three times with the changed reader:

| run | game of build | time (MT) | last line | J6 named in the reading | J7 named in the reading |
|---|---|---|---|---|---|
| 1 | f289b74 | 4:43:25 to 4:48:35 PM | `PLAY PASS: 3 pass, 0 fail` | brightened 2 times | brightened 4 times ("open. alarm chirnina", 3 wrong) |
| 2 | ccd12a1 | 5:02:06 to 5:07:25 PM | `PLAY PASS: 3 pass, 0 fail` | brightened 2 times | brightened 2 times |
| 3 | ccd12a1 | 5:07:25 to 5:12:28 PM | `PLAY PASS: 3 pass, 0 fail` | brightened 2 times | brightened 2 times |

- In all three runs J6 reads "keens trinnina" brightened 4 times and "keeps tripping" (0 wrong) at 2 and at 1. In all three J7 reads "open. alarm chirping" (1 wrong, the full stop for the comma) not brightened.
- One thing I say openly: J7's reading brightened 4 times was not the same in every run ("onen. alarm chirnpina" in the whole run and in runs 2 and 3, "open. alarm chirnina" in run 1). UNKNOWN why; the words on the tablet are the same. With the three readings the line no longer rests on that one reading, and the readings at 2 and at 1 were the same in the three runs.
- Runs 2 and 3 were kept out of the record (`--to`). In the record the fourteen desktop lines of the faults are PASS on the game of build f289b74: J6 and J7 from run 1, the other twelve from the whole run. No answer changed against the game of build 05cdc40. The whole kind on the game of build ccd12a1 stands later in the list.

## H15 (hollow tree trunk, Great Hall), desktop setting

- Game of build f289b74, 4:33:46 to 4:39:11 PM MT: `PLAY FAIL: 6 pass, 1 fail`.
- Game of build ccd12a1 (the mammoth on the dais), 4:49:31 to 4:53:31 PM MT: `PLAY FAIL: 6 pass, 1 fail`.

The failing line, word for word (the same on both games):

- FAIL  hidesee/H15-6m  H15, Hollow tree trunk (Soft cover, hall): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)

Numbers (squares of 4 pixels that differ by more than 12 of 255, by their average difference; my bar is 12 squares by 16 or more):

| line | game 8992768 | game f289b74 | game ccd12a1 |
|---|---|---|---|
| H15-6m, the Statue | 17 by 34.1 PASS | 4 by 18.9 FAIL | 4 by 19 FAIL |
| H15-3m, the Statue | 32 by 40.6 PASS | 13 by 22.4 PASS | 13 by 22.4 PASS |
| H15-lamplighter-3m | 149 by 38.9 PASS | 139 by 37.1 PASS | 138 by 37.3 PASS |
| H15-lamplighter-6m | (not run then) | 27 by 36 PASS | 27 by 36 PASS |
| H15-listener-3m | 143 by 33.5 PASS | 142 by 33.9 PASS | 146 by 33.3 PASS |
| H15-listener-6m | (not run then) | 13 by 39.6 PASS | 14 by 37.7 PASS |

- **A line of mine changed: H15-6m on the desktop setting was PASS in my record (game of build 8992768) and is FAIL.** Your mail 274 has the builder's count as "fails on both settings as before": by my record it did not fail before on the desktop. The second way of counting says FAIL too (strongest twelve 10.9), so it is not a row where the two answers differ.
- H15-3m is PASS with **one square over the bar** (13, the bar is 12). The second answer is PASS (strongest twelve 23.2).
- What the picture shows: the Statue's body is as dark as the wall of the hall behind it; only its pale head counts. In the record of the game of build 8992768 the Statue was dark (14.9 of 255) against something light behind it (38.2); now its counted part is the head (29.8) against 9.6 behind.
- A real answer of the game, not a slow machine: it is a count on a picture of a held night, the same in two runs on two games.
- UNKNOWN: which change between build 8992768 and build f289b74 did it. I have no picture from the game of 8992768 and I did not run old games to find out. It is not the mammoth: the count is the same before and after it.
- The two lines of the other creatures at 6 m are run only where the Statue is not made out at 6 m; that is why they are new here.
- Owner as I read your ruling of mail 259 (the builder of the room the stand-in stands in): **room builder C** (Great Hall). A 6 m line is recorded, not cured in the rough pass; I name it because the 3 m line beside it is one square from the bar.
- One command: `node tools/play.mjs --only hidesee --who H15` (about 4 min; pictures `out/play/hidesee-H15-3m.png`, `hidesee-H15-6m.png`).
- H15 on the Quest setting runs since 5:12:28 PM MT; its row in the record is still that of the game of build 8992768.

## H16 (Great Hall), desktop setting

- Game of build f289b74, 4:39:11 to 4:43:25 PM MT: `PLAY PASS: 5 pass, 0 fail`.
- Game of build ccd12a1, 4:53:31 to 4:56:50 PM MT: `PLAY PASS: 5 pass, 0 fail`.
- No answer changed. On ccd12a1: the Statue 3 m 512 by 19.3, 6 m 308 by 22.9; the Lamplighter 3 m 102 by 39.9; the Listener 3 m 147 by 34.9 (on f289b74: 516 by 19.3, 310 by 23.4, 101 by 40.2, 147 by 34.9).

## H17 and H18 (Antiquities, built a third time), desktop setting, game of build ccd12a1

These are the lines with a stand-in in the view. The views from inside turned (the kind hides, with your "H17 turned 40 degrees to the right stays under the bar of 5") come with the hides whole, further down the list.

- H17 (upright sarcophagus), 4:56:50 to 4:59:15 PM MT: `PLAY PASS: 4 pass, 0 fail`. The Statue 3 m 1,034 by 32.6 (on the game of build 32afd8d: 985 by 33.1); the Lamplighter 3 m 183 by 46.9 (184 by 46.4); the Listener 3 m 169 by 32.6 (175 by 32). The second answer PASS on all three.
- H18 (gilded shrine in the tomb), 4:59:15 to 5:02:06 PM MT: `PLAY PASS: 5 pass, 0 fail`. The Statue 3 m 336 by 26.3 (347 by 27.4); **the Statue 6 m 14 by 33.7 PASS (it was FAIL, 8 by 21.8)**, two squares over the bar, the second answer PASS (strongest twelve 37.3); the Lamplighter 3 m 143 by 36.2 (155 by 34); the Listener 3 m 125 by 34.8 (113 by 35.8).
- **A line changed: H18-6m on the desktop setting was FAIL and is PASS.** Because the Statue is now made out at 6 m, the two lines H18-lamplighter-6m and H18-listener-6m (both PASS on the game of build 32afd8d) are no longer run and are out of the record.
- The rows before were old (game of build 32afd8d), so the change lies somewhere between that game and ccd12a1; which change did it is UNKNOWN.

## The record

`out/play.json`: **746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED** (counted by a script). The same three numbers as with check-93, but not the same lines:

- Changed: hidesee H15-6m desktop PASS to FAIL; hidesee H18-6m desktop FAIL to PASS.
- New: hidesee H15-lamplighter-6m and H15-listener-6m, desktop, both PASS.
- Gone: hidesee H18-lamplighter-6m and H18-listener-6m, desktop (were PASS).
- hidesee: 196 PASS, 22 FAIL. faults: 28 PASS. leaves: 114 PASS, 20 FAIL, 12 NOT TESTED. Every other kind as in check-93.

Rows on which game: ccd12a1: hidesee H15, H16, H17, H18 desktop. f289b74: the faults desktop. dab7e99: the leaves on both settings, the dock on both, hidesee H8 to H10 desktop and H9 Quest. Everything else is older and is being run again down the list.

## The list from here, one check at a time

H15 Quest (running), H16, H17, H18 Quest, H19 to H23 desktop, the hides whole with pictures (the views from inside H17 and H18), the cameras on both settings with pictures (the one red light under each box), the leaves on both settings (D2's west leaf at 170, the hall and Antiquities behind D11 and D12, the order of the glass after chain175), then switches, the faults at full look, prompts, stand-ins, dawn, answers, catch, makers, flow, the faults on Quest, armour, antiq, hidden, hideview, lean; then step 5.

## The film's five

NOT RUN by me. READ from `out/determinism.json` as it stands on build 52a244d: commit 05cdc40, pass true, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold.

## The player's eye

Not changed in this mail. H15 belongs into finding 1 (the Statue across the room, 6 m) and finding 4 (narrow passes at 3 m), and H18 comes out of finding 1 on the desktop. I change the text when H15 and H18 have run on the Quest setting too, and mail the whole text then.

## REQUEST lines

None.

## What needs a ruling

Nothing holds me. One reading I took: the owner of H15-6m is room builder C. Say if it is another.
