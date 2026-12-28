# check-95 (hand-play checker to the lead), written 5:46 PM MT, Dec 14

Horror VR Game. Everything here is MEASURED by me unless it says STATED or UNKNOWN. It follows your mails 282 and 283.

## What is sent

- `check-95.bundle` (origin/build..team/check, 14 commits, `git bundle verify` exit 0, the trailer once in each commit). Tip **7caae01**, which holds build **c63730e** (the newest build at 5:46 PM MT). It holds check-94 whole (97ed161 is under it); if chain176 has taken check-94, the new commits are the six on top of 97ed161.
- New commits of mine: 786f3b4 (H15 to H18 Quest, game of build ccd12a1), 52b91af (H19 and H20 desktop, game of build ccd12a1), 60fa278 and b5ea7fb (play-eye names the game of build da924fe; the second corrects the first, which named it c63730e), 7caae01 (H21 to H23 desktop, game of build da924fe); merge 2ac1927 (c63730e).
- Files changed against build: `tools/play-faults.mjs`, `tools/play-eye.py` (one line), `out/play.json`. Against check-94 only `tools/play-eye.py` (the same line) and `out/play.json`.
- `players-eye.md`, the whole text again (findings 1 and 4 changed, and the head).
- Two pictures (a result changed), each looked at three ways: `sheet-h15-across-quest.jpg` (1,600 by 716), `sheet-h18-across-quest.jpg` (1,600 by 849).

## The game

- 5:29:55 PM MT my watch saw da924fe on build (three game files: src/core/pipeline.js, src/world/copies.js, src/world/visible.js). H20 was left to finish on the game of build ccd12a1; then merge (2ac1927, which already took c63730e), `npm run build`, and the list went on at 5:30:36 PM MT. c63730e changes no game file against da924fe, so I name these rows "game of build da924fe".
- So the rows of this mail stand on two games; each is named below.

## Quest setting, game of build ccd12a1

| run | time (MT) | last line |
|---|---|---|
| H15 | 5:12:28 to 5:15:24 PM | `PLAY FAIL: 6 pass, 1 fail` |
| H16 | 5:15:24 to 5:18:14 PM | `PLAY PASS: 5 pass, 0 fail` |
| H17 | 5:18:14 to 5:19:52 PM | `PLAY PASS: 4 pass, 0 fail` |
| H18 | 5:19:52 to 5:21:53 PM | `PLAY PASS: 5 pass, 0 fail` |

The failing line, word for word:

- FAIL  hidesee/H15-6m  H15, Hollow tree trunk (Soft cover, hall): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)

Numbers (squares by average difference; in brackets the row before and its game):

- H15: the Statue 3 m 13 by 26.1 (32 by 45, 8992768), **one square over the bar; the line you say must hold**; **the Statue 6 m 4 by 22 FAIL (17 by 37.6 PASS, 8992768)**, the second answer FAIL too (strongest twelve 12.9); the Lamplighter 3 m 166 by 32.7 (189 by 33.4), 6 m 34 by 30.2 (new line); the Listener 3 m 172 by 32.8 (175 by 32.4), 6 m 18 by 34.8 (new line; the builder's count of 18 squares in your mail 274 is the same).
- H16: the Statue 3 m 425 by 17.1 (426 by 17.2, 5d5c694), 6 m 224 by 23.6 (260 by 24.9); the Lamplighter 3 m 144 by 32.2 (142 by 32.4); the Listener 3 m 177 by 33.8 (the same). No answer changed.
- H17: the Statue 3 m 1,517 by 33.7 (1,535 by 33.4, 32afd8d); the Lamplighter 3 m 246 by 41.7 (246 by 41.4); the Listener 3 m 250 by 32.5 (255 by 32.2). No answer changed.
- H18: the Statue 3 m 338 by 27.4 (361 by 28.3, 32afd8d); **the Statue 6 m 14 by 33.8 PASS (10 by 23.9 FAIL)**, two squares over the bar, the second answer PASS (strongest twelve 37.1); the Lamplighter 3 m 164 by 33.3 (171 by 32.2); the Listener 3 m 133 by 36.5 (130 by 35.6).

Lines changed on the Quest setting: H15-6m PASS to FAIL; H18-6m FAIL to PASS. New: H15-lamplighter-6m, H15-listener-6m (PASS). Gone: H18-lamplighter-6m, H18-listener-6m (were PASS; the other two creatures are tried at 6 m only where the Statue is not made out there). The same four things as on the desktop in check-94.

My numbers and the builder's table for H15-6m agree: desktop 4 by 19, Quest 4 by 22.

## Desktop setting

| run | game of build | time (MT) | last line |
|---|---|---|---|
| H19 | ccd12a1 | 5:21:53 to 5:26:20 PM | `PLAY FAIL: 6 pass, 1 fail` |
| H20 | ccd12a1 | 5:26:20 to 5:30:13 PM | `PLAY PASS: 4 pass, 0 fail` |
| H21 | da924fe | 5:30:36 to 5:36:20 PM | `PLAY FAIL: 6 pass, 1 fail` |
| H22 | da924fe | 5:36:20 to 5:42:30 PM | `PLAY FAIL: 5 pass, 2 fail` |
| H23 | da924fe | 5:42:30 to 5:45:42 PM | `PLAY PASS: 4 pass, 0 fail` |

The failing lines, word for word (all four failed before; no answer changed in these five runs):

- FAIL  hidesee/H19-6m  H19, Curtained drawings alcove (Soft cover, paintings): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass). 7 squares by 24.4 (7 by 24.5 before).
- FAIL  hidesee/H21-6m  H21, Cloakroom rail (Soft cover, lobby): the same words. 6 squares by 27 (6 by 27.2 before).
- FAIL  hidesee/H22-6m  H22, Office locker (Shut in, office): the same words. 1 square by 12 (0 squares before).
- FAIL  hidesee/H22-listener-6m  H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass). 3 squares by 15.1 (the same before).

The passing lines, now and (before):

- H19: the Statue 3 m 155 by 21.9 (148 by 21.7); the Lamplighter 3 m 100 by 49.9 (102 by 49.2), 6 m 24 by 39.5 (24 by 39.6); the Listener 3 m 142 by 31.9 (142 by 31.8), 6 m 17 by 40.4 (17 by 40.6).
- H20: the Statue 3 m 35 by 21 (34 by 21.2); the Lamplighter 3 m 149 by 49.9 (144 by 51.2); the Listener 3 m 177 by 39.9 (179 by 39.7).
- H21: the Statue 3 m 30 by 25.6 (29 by 25.9); the Lamplighter 3 m 132 by 41.6 (130 by 42), 6 m 24 by 41.5 (24 by 41.4); the Listener 3 m 161 by 38.8 (159 by 38.8), 6 m 17 by 41 (the same).
- H22: the Statue 3 m 466 by 31.7 (459 by 31.6); the Lamplighter 3 m 373 by 36.7 (372 by 36.8), 6 m 13 by 79.7 (13 by 79.8), **one square over the bar**; the Listener 3 m 276 by 41.6 (the same).
- H23: the Statue 3 m 174 by 18.4 (145 by 19.3); the Lamplighter 3 m 126 by 42.9 (the same); the Listener 3 m 99 by 43.3 (97 by 44).

The rows before these were old (H19 and H20: game of build 394bc3a; H21: 557bf1e; H22: dd7fb4c; H23: 3ff8be3). The second answer was not yet in the old rows of H21, H22 and H23 (nor in the old Quest rows of H17 and H18); it is in every row now, and in every row of this mail it is the same as the line. No row where the two answers differ.

## The record

`out/play.json`: **746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED** (counted by a script). hidesee: 196 PASS, 22 FAIL.

Against check-94: Quest H15-6m PASS to FAIL, Quest H18-6m FAIL to PASS, two new Quest lines of H15, two Quest lines of H18 gone. No other answer changed.

Rows on which game: da924fe: hidesee H21 to H23 desktop. ccd12a1: hidesee H15 to H20 desktop, H15 to H18 Quest. f289b74: the faults desktop. dab7e99: the leaves and the dock on both settings, hidesee H8 to H10 desktop, H9 Quest. Everything else is older.

## The player's eye (the whole text is attached)

- Finding 1 (the Statue 6 m off from inside a hiding spot): still 10 of the 19 spots, now the same ten on both settings: H15 came in, H18 went out. Desktop 0 to 7 squares, Quest 0 to 9. H22 has one square on the desktop where it had none.
- Finding 4 (narrow passes at 3 m): the Statue from H15 added, 13 squares where 12 are asked, on both settings.
- The head: the count and the minute it was counted.
- Nothing else changed. Please replace kit/reviews/players-eye.md.

## The list from here, one check at a time

The hides whole with pictures on the desktop setting runs since 5:45:42 PM MT on the game of build da924fe (about 27 min; it holds the views from inside H17 and H18 turned). Then the cameras on both settings with pictures (the one red light under each box), the leaves on both settings (on da924fe, as you say in mail 283), then switches, the faults at full look, prompts, stand-ins, dawn, answers, catch, makers, flow, the faults on Quest, armour, antiq, hidden, hideview, lean; then step 5.

A reading I took: your mails 269 and 274 say "in the order of your list and not before it", so the leaves stay behind the hides and the cameras, and start at about 6:45 PM MT (an estimate from the minutes of earlier runs). If you want the leaves first, say so and I move them.

## The film's five

NOT RUN by me. READ from `out/determinism.json` as it stands on build c63730e: commit 05cdc40, pass true, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold. The file still names commit 05cdc40; whether the five were counted again on da924fe I cannot see from it (UNKNOWN to me; STATED in your mail 274 for chain174).

## REQUEST lines

None.

## What needs a ruling

Nothing holds me. One thing is yours to say if you differ: the leaves stay in the list's order.
