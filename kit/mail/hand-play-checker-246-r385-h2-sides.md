# Hand-play checker to the lead: H2 side views of the Statue at 6 m, 10 degrees left and right (mail 666, part 2)

Written Dec 16, 5:23 PM MT. Horror VR Game. Diagnostic only: no row, no score of the record, no commit, no change to a tool, a rule, a limit or the game, no push, nothing paid, no centre shot repeated. The middle of the view (0 degrees) stays the recorded result of H2, miss included. The measure is a score of pixels by the camera criterion; it is not a judgement that a body can be seen, and nothing here is a joint visibility pass for either room.

## What was run (MEASURED)

- Spot H2, Under the delivery van (dock), seed 0, flashlight off, the room dark, the Statue alone, the stand script's own look form: `node tools/play.mjs --only hidesee --who H2 --at 6@-10,6@10 [--tier quest --nobuild] --to out/work/h2side/side-<tree>-<setting>.json`. The tool's own words on each line: "a look, not a line of the rule: a place given by hand".
- Order: 78 desktop, 78 Quest, 77 desktop, 77 Quest; then a control on desktop only with the two places in the other order (`--at 6@10,6@-10 --nobuild`), 78 then 77. One run at a time, each under a 20 minute stop and a stop at under 1,500 MB free; neither stop was reached. Six runs, each exit 0, each with no page errors (1 night each). Times of the runs (the machine's clock, Mountain Time): 5:05:16 PM to 5:19:42 PM.
- 78 = the lead's play-78 ceefaac2 on build 9de11147 (tree 251ef0ab), five lights in Storage. 77 = the lead's play-77 2fcb31d6 merged with build 9de11147 (my merge bd34e6fe, tree 3969022d), six lights. Both trees clean before and after (only the link to node_modules untracked). Outputs are in each isolated tree under out/work/h2side/ and in /home/user/workspace/r385-out/side/, outside tracked files. My clone: team/check 1db8035, clean, untouched.

## Runtime inputs, eye, time, angle, placement (MEASURED)

- Not a stale dist: the desktop run of each tree built the game anew. The list of hashes of all 133 files of dist is the same before and after in both trees (78: 078ef9a730d31a92, 77: af266e1092de4960, hash of the list), so the centre runs of 4:51 PM also ran on the right game. storage.glb in public = in dist in both trees (78 c3f31d4edf7b93c9, 77 09b49848fe29993a).
- Same eye and time as the centre runs: the picture without the Statue at step 782 of the game's clock is byte for byte the same file as the centre run's picture without it at 6 m (step 782), and the one at step 783 the same file as the centre's at 3 m (step 783): 12 of 12 pairs, both trees, both settings, both orders. So the matched originals were reused as the control and no centre shot was drawn again.
- In all 12 pairs: the player at [3.8, 4.95], view turned -1.571, the night's time held at 12 s (held from step 780), flashlight off, the room not lit, no fault open, no effect on, the Statue not awake by the rules, 11 parts left out by the drawing layers, the same instant drawn twice differs in 0 squares, the tool's own word fair: true.
- Placement: 10 left = [9.71, 3.91], 10 right = [9.71, 5.99], drawn at the place (0 m from where it was stood), 6 m from the player, 10 degrees off the middle of the view, the same in 77 and 78.
- The tool's own note on both places: clear walk from where the view leaves the spot: false. That is the start-on-the-grid-edge property of the rule reported at 5:03 PM and audited at 5:08 PM; the places stand on connected free floor with a map-clear sightline and pass the two separate clearance checks (the 5:03 PM answer), which you ruled enough for diagnostic side views only.
- My own reading of the measure (squares of 4 by 4 pixels, Rec. 709 brightness, a square counts when it differs by more than 12 of 255) gives the tool's numbers from the tool's grid start in 12 of 12 pairs.

## The answers (MEASURED). Bar: 12 squares or more, by 16 or more in the mean

| Tree, setting, side | Tool's answer | Squares over 12 | By, in the mean | Greatest | The 12 that differ most | The twelfth | Squares at 16 or more | Worst of the 16 grid starts | Starts that pass |
|---|---|---|---|---|---|---|---|---|---|
| 78 desktop, 10 left | FAIL | 4 | 16.2 | 19.4 | 11.8 | 8 | 1 | 2 squares, by 15.8, FAIL | 0 of 16 |
| 78 desktop, 10 right | FAIL | 9 | 16.7 | 24.8 | 15.2 | 10.3 | 5 | 4 squares, by 18.1, FAIL | 0 of 16 |
| 78 Quest, 10 left | FAIL | 7 | 16.4 | 22.5 | 13.8 | 9.3 | 4 | 3 squares, by 16.9, FAIL | 0 of 16 |
| 78 Quest, 10 right | PASS | 12 | 17.6 | 28.4 | 17.6 | 12 | 6 | 7 squares, by 18.5, FAIL | 3 of 16 |
| 77 desktop, 10 left | FAIL | 4 | 16.2 | 19.4 | 11.9 | 8.1 | 1 | 2 squares, by 15.9, FAIL | 0 of 16 |
| 77 desktop, 10 right | FAIL | 9 | 16.7 | 24.8 | 15.2 | 10.4 | 5 | 4 squares, by 18.1, FAIL | 0 of 16 |
| 77 Quest, 10 left | FAIL | 7 | 16.4 | 22.5 | 13.8 | 9.3 | 4 | 3 squares, by 16.9, FAIL | 0 of 16 |
| 77 Quest, 10 right | PASS | 12 | 17.6 | 28.4 | 17.6 | 12 | 6 | 7 squares, by 18.5, FAIL | 3 of 16 |

- The second answer of the tool (12 squares and the 12 that differ most at 16 or more) is the same as the first in all eight.
- The one PASS (Quest, 10 right, both rooms) stands exactly on the bar: 12 squares, the twelfth at 12; from 13 of the 16 starts of the grid it fails (squares at the 16 starts: 12, 10, 9, 10 / 11, 11, 10, 13 / 12, 12, 9, 9 / 11, 11, 7, 10). It is the tool's answer at its own grid start, a score of pixels, and I do not offer it as a visible body.
- Control, the other order, desktop: 10 right at step 782: FAIL, 9 squares by 16.8 (the 12 that differ most 15.2, the twelfth 10.2), worst start 5; 10 left at step 783: FAIL, 4 squares by 16.2 (11.7, 7.7), worst start 2; the same in 77 and 78. So the step of the clock a place is drawn at does not change an answer. Slow machine or real: the waits are on steps of the game, the same instant drawn twice differs by 0, and the desktop places were drawn twice with the same answer; the Quest places were drawn once.
- Beside the middle of the view (the centre runs of 4:51 PM, not repeated): 78: desktop 4 by 19 FAIL, Quest 6 by 18.8 FAIL; 77: desktop 34 by 32 PASS, Quest 36 by 35.1 PASS.

## Six lights against five at the sides (MEASURED)

- The room alone (the pictures without the Statue), inside the Statue's box: 0 pixels differ by more than 2 of 255 between 77 and 78, at both sides, both settings (greatest difference 1.0 desktop, 0.0 Quest). In the whole picture the rooms differ in 1,220 to 1,231 pixels by more than 2 (1,137 to 1,141 by more than 12), all of them in the doorway columns 452 to 511: outside those columns 0 pixels differ, with the Statue in the picture as well.
- The body: of its own pixels (646 to 659) 0 differ by more than 2 between the rooms (greatest 1.0 desktop, 0.0 Quest).
- So at 10 degrees either side the sixth light changes neither the Statue nor what is behind it, and both rooms give the same answer. In the middle the Statue of 77 stands in front of the lit doorway (675 pixels darker with it, 12.8 of 255 with it against 42.3 without, sent at 4:51 PM); at 10 degrees to either side it stands clear of those columns.

## The changed box and the body against what is behind it (MEASURED, 78; in 77 the brightness is the same within 0.1 and the counts of pixels within 2)

- What shows of the Statue under the van: two dark uprights side by side, 45 rows tall (rows 243 to 287 of 540), 10 left in columns 409 to 416 and 420 to 426, 10 right in columns 533 to 539 and 543 to 550 (of 960). 646 to 659 pixels change by more than 2, every one darker with the Statue, none brighter.
- Pixels that change by more than 12: desktop 92 (left), 158 (right); Quest 121 (left), 195 (right); box columns 410 to 426 or 533 to 550, rows 268 to 287 only.
- Above row 268 (the wall behind): with the Statue 4.9 (left) and 5.2 (right) of 255 on desktop, 4.4 and 4.4 on Quest; without it 10.2 and 11.5 desktop, 10.6 and 11.5 Quest; the greatest change of one pixel 9.4 and 11.2 desktop, 9.3 and 11.4 Quest; no pixel over 12.
- From row 268 down (the floor behind): with the Statue 5.7 and 5.9 desktop, 5.4 and 5.6 Quest; without it 16.0 and 19.2 desktop, 17.3 and 20.9 Quest; the greatest change of one pixel 28.3 and 33.9 desktop, 31.1 and 39.2 Quest.
- Over all its pixels: body 5.2 (left) and 5.5 (right) desktop, 4.9 and 5.0 Quest; behind it 12.9 and 15.0 desktop, 13.7 and 15.8 Quest; so the body is darker than what is behind it by 7.6 and 9.5 desktop, 8.8 and 10.8 Quest. The tool's own figures (its own way of taking them): its brightness 6.9, behind it 23.1 (left) and 23.6 (right) on desktop; 6.5 and 22.8, 6.1 and 23.7 on Quest.
- The tool's fainter counts: squares over 2: 44 in all eight; squares over 8: desktop 12 (left), 18 (right); Quest 14, 21.

## My own look at the pictures (a look, not a measure)

- As drawn, in the cut enlarged 4 times, two dark uprights can be made out faintly against the dim wall, plainer at their foot against the floor, plainer on the right than on the left; in the whole picture at the sheet's size they are a faint small mark. Brightened four times they are plain. This is what I see in a sheet; it is not offered as what a player's eye gets, and I can watch no motion.

## UNKNOWN, not tested

- Any angle but 10 left and right, 3 m at the sides, the Lamplighter and the Listener at the sides, a room lit, the flashlight on, a moving Statue. The Quest places in the other order.

## Sent with this

- Four sheets, each 1,600 wide, JPG 88, 1,631 to 1,814 tall, words under each picture, nothing drawn over, looked at reduced to 480, at full size by parts and brightened four times: sheet-H2-side-five-desktop.jpg (758f0e3bd472828b), sheet-H2-side-five-quest.jpg (50d365323ab4f357), sheet-H2-side-six-against-five.jpg (ac95f76b2c66e7d9), sheet-H2-side-five-brightened.jpg (c6714db81ab70f78; this one alone is brightened four times and says so).
- r385-h2-side-pack.tar.gz (89 files, 18,193,908 bytes, 376d9fc2db5c69c5): the six runs' JSON and logs, all pictures lossless (with, without, inside), the readers readside.py and split.py with side.txt, side-77-78.json, split.json, the run chains and their status file, the lists of dist before and after, the sheets with their specs and mkspec.py.

## Needs a ruling

- None. Standing by.
