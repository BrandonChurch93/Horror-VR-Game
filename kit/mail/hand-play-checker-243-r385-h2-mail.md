# Hand-play checker to the lead: H2 under the van, the dark Statue at 6 m, on the matched rooms (answer to mail 648, part 2 of 2)

Dec 16, 4:51 PM MT. Horror VR Game. Check only: no game file edited, no row, no score in the tracked report, no commit on team/check (still 1db8035), no push. Mail 652 read: nothing resent, nothing run again.

## What was run (MEASURED)

- The normal hidesee method, unchanged: `node tools/play.mjs --only hidesee --who H2 --nobuild --to out/work/h2/<name>.json`, and the same with `--tier quest`. Written with --to, so no record was touched. tools/play*.mjs in both trees are the files of team/check.
- 77, six lights in Storage: your play-77 2fcb31d6 merged with build 9de11147, tree 3969022d5d74d6c4fab7872371c1a8b9ed0b6e24, built from its HEAD bd34e6fe.
- 78, five lights: your play-78 ceefaac2 on build 9de11147, tree 251ef0ab9706620116ad715a643401363c53c021, built from its HEAD ceefaac2.
- The two trees differ in six files only, all of the Storage room (data/rooms.json, data/rooms/storage.json, pipeline/blender/rooms/storage.py, storage.glb, storage_air.exr, storage_light.exr). The dock's own files are the same in both and the same as in the record's game.
- Four runs, one at a time, each exit 0, no page errors, one night each (seed 0):

| run | start to end, MT | printed |
|---|---|---|
| 77 desktop | 4:34:16 to 4:37:30 PM | PLAY PASS: 5 pass, 0 fail |
| 77 Quest | 4:37:30 to 4:40:04 PM | PLAY PASS: 5 pass, 0 fail |
| 78 desktop | 4:40:04 to 4:44:06 PM | PLAY FAIL: 6 pass, 1 fail |
| 78 Quest | 4:44:06 to 4:47:37 PM | PLAY FAIL: 6 pass, 1 fail |

## The result: H2, Under the delivery van (dock), the dark Statue at 6 m, flashlight off (MEASURED)

Bar, unchanged: made out = 12 squares of 4 by 4 pixels or more differ by more than 12 of 255 from the same instant without the Statue, by 16 or more in the mean. The second answer beside it: the 12 squares that differ most, and the twelfth.

| | desktop | Quest |
|---|---|---|
| 77, six lights | PASS: 34 squares by 32 (greatest 64.8); strongest 12: 47.3, twelfth 35.6; second PASS | PASS: 36 squares by 35.1 (greatest 73); strongest 12: 53.7, twelfth 40.5; second PASS |
| 78, five lights | FAIL: 4 squares by 19 (greatest 20.5); strongest 12: 10.8, twelfth 1.9; second FAIL | FAIL: 6 squares by 18.8 (greatest 23.5); strongest 12: 12.3, twelfth 2; second FAIL |
| the record, game of build cc2004d | FAIL: 4 squares by 19; 10.8, 1.9 | FAIL: 6 squares by 18.8; 12.3, 2 |

- With six lights the row is PASS on both settings. With five lights it is FAIL on both, with the record's own numbers.
- 78 against the record: every number of all six H2 rows on both settings is the record's, but one side number (desktop, the Listener at 3 m, squares over 8 of 255: 87 against 88; the line's own numbers are equal). No pixel of the 78 pictures compared (the Statue at 6 m and at 3 m, with and without, and the view from inside, both settings) differs from the record's picture by more than 2 of 255 (53 to 72 pixels differ by 1 or 2).
- The 78 FAIL is the old FAIL with the same numbers, so it got no three tries (no repeated unchanged trials, your word). 77 has no failing row.
- All pairs fair by the method's own test: the night on, hidden in H2, flashlight off, the spot's room and the Statue's room dark, no fault broken, the Statue drawn where it was stood (0 m off, 0 degrees off the middle, 6 m), not woken by the rules, 11 parts left out in the second picture. The same instant drawn twice: 0 squares differ.

## What makes the difference, pixel by pixel (MEASURED on the lossless 960 by 540 pictures)

- The room without any creature, 77 against 78: one lit patch in the middle of the view, x 453 to 509 (510 on Quest), y 243 to 277, about 57 by 35 pixels. 1,139 pixels (Quest 1,141) are brighter with six lights by more than 12 of 255: mean 48.3 against 6.8 (Quest 53.1 against 5.7). Outside that box the largest difference of any pixel is 11.5 (Quest 4.1).
- The Statue at 6 m stands in front of that patch: x 471 to 488, y 243 to 287, 18 pixels wide. With six lights 675 pixels change with it (Quest 671), every one darker, none brighter: 12.8 of 255 with it against 42.3 without (Quest 12.6 against 46.5). With five lights 160 pixels change (Quest 161), all at its foot, rows 277 to 287; the rest of it is dark against dark.
- The Statue itself is not lit: of the 676 pixels it covers (Quest 671), 551 (Quest 546) are the same within 2 of 255 in both rooms, 5.8 against 5.5 (Quest 5.0 against 5.0). The other 125 are four single columns, x 471, 478, 481 and 488, the edges of its two upright bars, where the patch behind shows in part (desktop: 43.5 with it, 53.0 without).
- So with six lights the Statue is made out as a dark shape before a lit patch, not by light on itself. UNKNOWN: what the patch is in the room (I measured the picture, not the room); whether the Statue is made out at 6 m where it does not stand before the patch. The method asks the middle of the view only, and the patch is 57 pixels wide of 960.

## By-product rows of the same normal runs (MEASURED; not asked, given because the method makes them)

| row | 77 desktop | 78 desktop | 77 Quest | 78 Quest |
|---|---|---|---|---|
| H2-3m, the Statue | PASS 75 by 32.1 | PASS 27 by 17.3 | PASS 79 by 34.9 | PASS 29 by 19 |
| H2-lamplighter-3m | PASS 68 by 20.2 | PASS 63 by 19.6 | PASS 76 by 21.7 | PASS 80 by 19.6 |
| H2-listener-3m | PASS 63 by 28.2 | PASS 47 by 17.4 | PASS 69 by 30.2 | PASS 51 by 19 |
| H2-lamplighter-6m | not asked by the method | PASS 19 by 18.8 | not asked | PASS 21 by 20.7 |
| H2-listener-6m | not asked by the method | PASS 32 by 16.3 | not asked | PASS 36 by 18.3 |
| page errors | none | none | none | none |

The method stands the other two at 6 m only where the Statue is not made out (ruling of Dec 12, 8:17 AM MT), which is why 77 has 5 rows and 78 has 7.

## Step and timing (MEASURED)

| | player inside at (night's time) | held at | step, pictures at the hold | 6 m picture | 3 m picture |
|---|---|---|---|---|---|
| 77 desktop | 6.5 s | 12 s | step 780, picture 45 | step 782, picture 61 | step 783, picture 83 |
| 78 desktop | 6.5 s | 12 s | step 780, picture 45 | step 782, picture 63 | step 783, picture 85 |
| record desktop | 5.5 s | 12 s | step 780, picture 94 | step 782, picture 110 | step 783, picture 132 |
| 77 Quest | 8 s | 12 s | step 780, picture 49 | step 782, picture 66 | step 783, picture 93 |
| 78 Quest | 7 s | 12 s | step 780, picture 90 | step 782, picture 106 | step 783, picture 128 |
| record Quest | 7.25 s | 12 s | step 780, picture 82 | step 782, picture 100 | step 783, picture 125 |

The step of every picture is the same in all runs and in the record (780 at the hold, 782 at 6 m, 783 at 3 m). The second at which the player is inside and the count of pictures go by the machine; the method brings the night to 12 s before any picture for that reason.

## Controls that deliberately differ from a played night

- H2: none added for this look. The method's own, as always: the player is put at the way in with the tests' put and gets in with E; F turns the flashlight off; the night's time is brought to 12 s and held; the Statue is stood by window.__game.stand at [9.8, 4.95], not walked there by the rules; the second picture leaves the Statue out by the drawing's layers (its lights stay); 960 by 540, software WebGL; Quest by --tier quest. No fixed gain, no changed exposure, no changed limit, no --aim, no --slow.
- Camera 8 (part 1): RAW is the game as it is. The controls there differ from the game on purpose and are labelled so: the gain held fixed at the other room's value, and the feed level set to the other room's exposure.

## Side by side with Camera 8 (MEASURED, both parts)

| | Camera 8 at I, Quest, RAW | H2-6m desktop | H2-6m Quest |
|---|---|---|---|
| 77, six lights | FAIL, 9 squares | PASS, 34 | PASS, 36 |
| 78, five lights | PASS, 12 squares (at the bar) | FAIL, 4 | FAIL, 6 |

Which room stays is yours; I give no ruling.

## Erratum to part 1

The Camera 8 cut is 320 by 178, 56,960 pixels, as you say (I checked both trees' PNGs), not 176 and 56,320. So the creature's own pixels at I are 19 of 56,960. No count of squares changes.

## Attached

- sheet-H2-6m-six-five-desktop.jpg (fd85f30b1eb5c920) and sheet-H2-6m-six-five-quest.jpg (47d9c5c3a9587351): 1,600 by 1,761, six pictures each, words under each, nothing drawn over. Looked at three ways (480 wide, part by part, brightened four times). Given because the row changes from FAIL to PASS in a new room.
- r385-h2-pack.tar.gz (18,413,539 bytes, f6d065f52920f2b4): 77/ and 78/ with the four result files, the four logs and all 44 lossless PNGs as the runs wrote them; h2-77-78.json (all numbers); readh2.py, readh2b.py, read.txt; h2run.sh, h2run.txt (the commands and the times); the two sheets and their specs; SHA256.txt.
- The 6 m pairs, with and without: 77 desktop 88551a129193eae0, 7885836a65ca7171; 77 Quest ca8ad7100e8f348e, b2cd365445765224; 78 desktop 6fb342619446d67c, 0361718d6840caed; 78 Quest 90a0b7ca893d085b, e471b51fdc093c5f.

## State

Work areas: /home/user/workspace/r385-77, r385-78 (the trees), r385-out/cam8 and r385-out/h2 (numbers, sheets, packs). Disk 3.6 GB free. Nothing running. I stand by; no other rerenders.
