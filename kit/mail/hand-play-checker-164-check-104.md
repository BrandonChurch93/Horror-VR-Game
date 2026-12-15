# check-104, hand-play checker, Horror VR Game

Written Dec 14, 2026; the bundle was made at 11:18 PM MT.

## What is sent

- `check-104.bundle`: `origin/build..team/check`, ten commits, tip 8e4a848, which holds build c2de70e (merged as a56f95f). `git bundle verify` exit 0 (MEASURED). The trailer is once in each (MEASURED). Five of them were in check-103 (be43824, 3d43c47, 14ab8ff, 300a22b, 7afdb5d: check-103 is in chain183, not on build yet); new are 62ce05c (hidesee H21 Quest), fb38aa3 (hides H21 and the makers on 1526af8, the kind `buttons` first written), 89cce56 (the kind takes the lever of J1), a56f95f (merge of build c2de70e) and 8e4a848 (the game of c2de70e in the map of games of `tools/play-eye.py`).
- Against build the bundle changes six files: `out/play.json`, `tools/play-buttons.mjs` (146 lines, new), `tools/play-eye.py`, `tools/play-lib.mjs`, `tools/play-makers.mjs`, `tools/play.mjs` (MEASURED). New in this bundle: `tools/play-buttons.mjs` (the new kind) and one word in `tools/play.mjs` (`buttons` added to its list of kinds).
- One picture: `sheet-buttons-try1-desktop.jpg` (1,600 by 1,238): the hoist button of J5 and the fire panel of J10 on the game of build 1526af8. Looked at three ways (480 wide, full size in four parts, brightened four times).

## Finished kinds (all MEASURED), game of build 1526af8

| kind | setting | ran (MT) | the tool's last line | answers changed |
|---|---|---|---|---|
| hidesee H21 | Quest | 10:33:51–10:39:26 PM | `PLAY FAIL: 6 pass, 1 fail` | none (before: game 557bf1e) |
| hides H21 | desktop | 10:39:26–10:42:22 PM | `PLAY PASS: 2 pass, 0 fail` | none (before: game da924fe) |
| hides H21 | Quest | 10:42:22–10:44:32 PM | `PLAY PASS: 2 pass, 0 fail` | none (before: game a5a9fa5) |
| makers | desktop | 10:44:32–10:46:12 PM | `PLAY PASS: 43 pass, 0 fail` | none (before: game dffdb48, the old tool) |
| makers | Quest | 10:46:12–10:47:46 PM | `PLAY PASS: 43 pass, 0 fail` | none (before: game dffdb48, the old tool) |

Failing line, word for word (Quest; the same line as on desktop in check-103; a 6 m line, recorded, not required):

- `FAIL  hidesee/H21-6m  H21, Cloakroom rail (Soft cover, lobby): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)` — 7 squares by 27.5.

## R329, the rows of H21 on 1526af8: done on both settings

- hidesee H21, Quest: every answer and every measured square and difference is the same as before (game 557bf1e): Statue 3 m 31 squares by 27.8 PASS, 6 m 7 by 27.5 FAIL, Lamplighter 3 m 187 by 32.8, 6 m 28 by 36.0, Listener 3 m 218 by 34.5, 6 m 20 by 39.5 (MEASURED). New in these rows: they carry the second answer, which the older Quest rows, made before it was ruled, did not have. It is PASS on the five passing lines and FAIL on the 6 m Statue line (7 squares, fewer than twelve; the twelve that differ most 20.3 in the mean), and differs from the line in none of the six.
- hidesee H21, desktop: in check-103, the same as on da924fe to the last digit.
- hides H21, the line that reads the view itself (the share of the whole view over 16 of 255 with the room dark, the grain averaged away; bar 5 in 100 in the better of two directions):
  - desktop: 7.05 in 100 as the game leaves the view, 0.01 turned round; before (da924fe) 7.05 and 0.01. No change. With the room's light on the view moved in the fourth place only (0.6827 to 0.6826 of the view without the bars and the words; mean in the band 89.4 to 89.3).
  - Quest: 6.95 in 100 as left, 0.01 turned round; before (a5a9fa5) 7.04 and 0.01. Down by 0.09, far from the bar and not ON THE BAR. In the band of the dark view: mean 22.2 to 22.1, share over 16 of 255 0.154 to 0.152. With the light on: mean of the whole view 67.8 to 67.7.
- So the 1,389 pixels that room builder B counts as changed in the view from inside H21 change no answer and move the dark view's number by nothing on desktop and by 0.09 in 100 on Quest (MEASURED). What in the room made the Quest number move: UNKNOWN, not traced; the Quest row before was on a much older game (a5a9fa5), so the move need not be of rooms-b-38.

## The makers on 1526af8 with the mended tool

- The 86 makers lines (43 a setting) now hold the mended tool's fields (`knockedAt`, `stepsWalked`, `startedOnAStepOfTheRules`; no `flewSeconds`). These are lines of mine that changed after they were merged with check-102. No answer changed.
- Every number of the 43 desktop lines and of the 43 Quest lines is the same as in the proof run on dffdb48 (0 of 43 differ on each setting; MEASURED). So the makers give the same numbers on two games and in three runs a setting.

## The buttons of J5 and J10, flashlight off (your mail 326)

### What I measured, and how

- The new kind `buttons` (`tools/play-buttons.mjs`). Each fault in a night of its own in which it is the first to break (J5: seed 9, breaks at 26.5 s; J10: seed 22, breaks at 40.25 s; J1: seed 7, breaks at 48.5 s). The check holds the game's clock from a little after the start, as the kind faults does; 1 s after the break the clock stands still and the pictures are taken (the flashlight is switched with F, which takes two steps of the rules, so the pictures with it off fall 1.5 s after the break and those with it on 2 s after).
- The player is stood 1 m in front of the part, on the line from the fault's wall point to its stand, the eyes on the part (1.07 m from the eyes to the part). The same again from the fault's own stand of the map (0.76 m at J5, 0.79 m at J10), given beside the line, not as the line.
- Two pictures of one instant, 960 by 540 as a player gets it: as drawn with the part, and with the part left out. They are compared pixel by pixel by brightness. The part's own pixels are those that differ by more than 2 of 255 with the flashlight on. Made out with the flashlight off, my bar: half of its own pixels or more differ by more than 12 of 255, and those differ by 16 or more in the mean. 12 and 16 are the numbers of the stand-in lines; their count of 12 squares cannot fit a part of 2.4 cm, so it is a share of the part's own pixels here. The bar is mine and is yours to rule.
- Two pictures of the same instant, taken one after the other, differ in 0 pixels in every pair (MEASURED): with the clock held the grain stands still, so the numbers hang on nothing but the part.
- A part the game itself leaves out while its fault is on gets the answer NOT TESTED, and its numbers are a look: the check switches the body's `visible` on for the pictures and off again. Nothing of the game is edited.

### On the game of build 1526af8, desktop (a look, kept out of the record; 10:47:46–11:01:09 PM MT)

- The game draws none of the three parts while its fault is on (MEASURED: each body is in the scene at its place with `visible` false, 1.5 s and 2 s after the break). A player cannot find them on that build, flashlight on or off.
- J5, the hoist button, switched on by the check, 1 m:
  - flashlight off: 116 of its 149 pixels differ by more than 12 of 255, by 27.0 in the mean (73 of them by 16 or more); the button 91.3 of 255, what is behind it 73.5. By my bar made out.
  - flashlight on: 91 of 149 by 16.9 in the mean (39 by 16 or more); the button 106.6, behind it 98.5. By my bar made out, by 0.9 over the 16.
  - from the fault's own stand (0.76 m): flashlight off 251 of 295 pixels by 27.7; flashlight on 158 of 295 by 19.8.
  - Why it shows with the flashlight off: the fault's own amber beacon lights the wall and the station; the whole picture has a mean of 105 of 255. The dock is not dark while J5 is on. With the flashlight on the button is fainter against its plate than without it (16.9 against 27.0).
  - What a player has to tell apart: the station has two buttons one over the other (1.39 m and 1.25 m up, STATED in the mail of room builder B with rooms-b-38); the upper is the room's and does not move, the lower is the hoist button. Both look alike in the picture.
- J10, the two buttons of the fire panel, switched on by the check, 1 m and from the stand, flashlight off and on: no pixel changes with the button or without it, in any of the eight pairs (MEASURED). The night's own box with its red band stands where the control plate and the buttons are; the plate and the buttons are behind its face. This is the lobby not yet being in the list the game loads (R327): until it is, the night keeps its box there. So on 1526af8 the question for J10 has no number: there is nothing of the buttons to see.
- The sheet shows both: `sheet-buttons-try1-desktop.jpg`.

### On the game of build c2de70e (the record's rows)

- Running since 11:02:52 PM MT on desktop, the lever of J1 with it (three nights at once, each in the full look); Quest follows. Not finished when this bundle was made, so the kind has no line in the record yet and the record's count has not grown. When both settings are in, it grows by 8 lines: 4 a setting (J1 lever, J5 hoist button, J10 silence, J10 reset).
- First pairs of that run, read by me from its pictures with the same arithmetic (MEASURED, desktop, c2de70e): J5 hoist button at 1 m, flashlight off: 116 pixels over 12 by 27.0, the same as on 1526af8; from the stand 250 by 27.8 (1526af8: 251 by 27.7). J10 silence at 1 m, flashlight off: 0 pixels, the night's box still stands there. Whether the game itself draws the hoist button on c2de70e: UNKNOWN until the run's own lines are out (the fold of the dock and the lobby, R327, is open, so I expect not; that is a reading of kit/REQUESTS.md, not a measure).
- The lever of J1 (1 m, the fault on, the flashlight off): in the same run, the game's own night-41 and play-57 being on c2de70e. Its row comes with check-105.

## Build c2de70e (chain182) and the list

- Build moved to c2de70e at 10:58 PM MT with game files (play-57, night-41). The game of 1526af8 is kept (`out/work/dist-14ab8ff`), build is merged (a56f95f) and the game built again at 11:02 PM MT. Every row from 11:02:52 PM MT on is on the game of c2de70e.
- The list on c2de70e, in this order: buttons desktop, buttons Quest, leaves desktop, leaves Quest, faults J1 desktop, switches both, the two looks at the faults in the full look, stand-ins both, dawn both, answers both, catch desktop, flow both, catch Quest, faults Quest, armour both, antiq both, hidden both, hideview both, lean both, cameras desktop. After it: hides and hidesee whole, makers, prompts, dock and cameras Quest again, since their rows are now on older games.
- Your mail 334 is read: the headset rows again on the build that holds xr-37, when you say it is pushed.

## Rows on which game now

- 1526af8: hidesee H21 and hides H21 on both settings, makers on both.
- dffdb48: hidesee and hides H8 to H10 on both, prompts on both, cameras Quest.
- 1bbcb54: cameras desktop; hidesee and hides H7, H17, H18 on both; leaves D5, D12 on both.
- Older: as in check-102 and check-103.

## The record

`out/play.json`: 746 lines, 692 PASS, 40 FAIL, 14 NOT TESTED; unchanged in its counts (MEASURED by python at 11:18 PM MT).

## The film's five

NOT RUN by me. READ from `out/determinism.json` at tip 8e4a848: pass true, commit 05cdc40, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of build.

## Requests

REQUEST: none from me. The buttons of J5 and J10 wait on R327 (the fold of the dock and the lobby, the Play settings builder) and R328 (the night builder), both open in kit/REQUESTS.md; I add nothing to them.
