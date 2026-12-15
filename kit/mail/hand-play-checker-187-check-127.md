# check-127: the keys of J6 and the restart button of J11 (rooms-b-43, R372) on the Quest setting in both halves of the blink, on the game of build 618d7ff: all ten rows FAIL to PASS; the views from inside the hides H11, H12 and H22 on both settings; a fault in my own naming of the halves, found and cured (hand-play checker)

Sent 10:43 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. High: the rest of the piece you asked for in your mail 434 (3 b). With check-126 (the desktop rows) point 3 b is done.

## What is sent

- `check-127.bundle`: `origin/build..team/check`, 18 commits, tip 0ed7a9a, which holds build 618d7ff (build was 618d7ff when I fetched at 10:43 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (18 of 18 counted).
- Files against build 618d7ff: out/play.json, tools/play-answers.mjs, tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 744 PASS, 38 FAIL, 12 NOT TESTED (counted by python from the file at the tip); check-126 had 794, 734, 48, 12. Failing by kind and setting: buttons desktop: 5; buttons quest: 5; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3. The lines whose answer changed against check-126 are the ten Quest rows of this mail, all FAIL to PASS. Every line of the two records compared by python: 18 differ, those ten and the eight lines of the kind hides that were run again (H11, H12, H22 and the line of page errors, on each setting), whose answers are PASS as before. The other failing lines word for word are in check-120.md and stand as there (J1 lever dark on both settings, J7 and J12 on both settings, hidesee, leaves); none of them was run again.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build 618d7ff's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- Pictures, four: `sheet-buttons-J6-quest.jpg` (1,600 by 2,081) and `sheet-buttons-J11-quest.jpg` (1,600 by 1,610), because results changed; `sheet-hides-H11-H12-H22-desktop.jpg` and `sheet-hides-H11-H12-H22-quest.jpg` (1,600 by 1,448 each), because the views changed where the parts are and room builder B asked for them. Each looked at three ways (480 wide, full size part by part, brightened four times).
- `players-eye.md`, the whole text, for `kit/reviews/players-eye.md` (your ruling 188): finding 37 has a new part (h) for J6 and J11 on this game, the counts at the head and the list of sheets are brought up to date. Nothing else in it is changed.

## A fault in my own check, found in these rows and cured

- What was wrong. A row is taken in two pictures and my check names them "the dim half" and "the bright half" by the red of the mark in each: a pixel counted as red where its red is over 60 of 255 and over three times its green and its blue. On the Quest setting at J6, in a flash of the room's strobe, the bright mark is washed to a pale orange and for the keys "9" and "enter" at 1 m not one pixel of that picture is red by that rule. The check then read "no red" as dimmer than the dim mark's red (104) and named the two pictures the wrong way round: in the first run of J6 on the Quest setting (10:08:06 to 10:16:25 AM MT, commit 6f39f47) the four rows `J6-key9-dark-1m`, `J6-key9-lit-1m`, `J6-enter-dark-1m`, `J6-enter-lit-1m` said "the row is of the bright half" where the row was of the dim half.
- What it did not touch. No answer and no number of a part: the worse picture decides whatever its name, and both pictures of each row were made out. Only the name of the half and the words that go with it.
- Where else. Looked for in every picture of this stretch with a helper of my own (`out/work/redrules.py`, not in the bundle): J6 desktop, J11 desktop and J11 Quest have red by the rule in both pictures of every row and are named rightly; so the ten desktop rows of check-126 stand as sent. For keys "1" and "5" on the Quest setting the picture in a flash had 11 to 13 red pixels left of some 340 and was named rightly, by that little.
- The cure (`tools/play-buttons.mjs`, commit 95fdde8, mine): beside the first count the check takes a wider one (red over 60 and over one and a half times its green and its blue). Where one picture of a row has no pixel red by the first rule and the other has, both are read by the wider count, and the row's words say so. Nothing else changes: a row whose two pictures both have red by the first rule is named as before, to the digit.
- J6 on the Quest setting was then recorded again (10:21:08 to 10:29:23 AM MT, commit b57950c): "PLAY PASS: 8 pass, 0 fail". The four rows now say "the row is of the dim half", read by the wider count, and their words say so. All 64 pictures of the second run are the same bytes as those of the first; of the eight rows nothing differs but the names of the halves, the wider count beside the first, and the reading of the check's own clock (see UNKNOWN).
- The rows of the older faults (J1, J5, J10, J7, J12) were not run again for this; where both of a row's pictures have red by the first rule the cure does nothing. J5's rows are of one picture still (its other half is on my list).

## The ten rows on the Quest setting: 1 m in front of each part, each in both halves

Bar and rulings as in check-126 (your mails 205 and 423). Before (the rows of the record until now): all ten FAIL, each taken in one picture on the game of build 0dc5b6d. Flashlight off: 0 pixels over 12 of 255 in each of the five (of 22, 33, 24, 29 own pixels for the keys "1", "5", "9", "enter" and 18 for the restart button). Flashlight on: 6, 6, 10, 7 of those and 5 of 18.

- J6, the four keys of the reset panel in the Armour hall, seed 11; recorded 10:21:08 to 10:29:23 AM MT (the second run, with the cure): "PLAY PASS: 8 pass, 0 fail", page errors none, first try each.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J6-key1-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 26 of 42 by 18.9: made out; beside the dot 22 of 26 by 19.6: made out; in colour 42 by 69.2; the mark's red 101.2 | 42 of 42 by 71.6: made out; beside the dot 26 of 26 by 85.9: made out; in colour 42 by 159.6; the mark's red 255 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 51 of 75 by 22.3: made out; beside the dot 48 of 63 by 22.7: made out; in colour 75 by 83.9; the mark's red 105.2 | 75 of 75 by 86.4: made out; beside the dot 63 of 63 by 92.6: made out; in colour 75 by 193.3; the mark's red 255 | in both halves |
| buttons/J6-key1-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 36 of 42 by 31.7: made out; beside the dot 24 of 26 by 35.6: made out; in colour 42 by 85.2; the mark's red 141.4 | 42 of 42 by 70: made out; beside the dot 26 of 26 by 83.5: made out; in colour 42 by 159.6; the mark's red 253.9 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 70 of 75 by 32.2: made out; beside the dot 58 of 63 by 34.8: made out; in colour 75 by 99.8; the mark's red 134.1 | 75 of 75 by 83.1: made out; beside the dot 63 of 63 by 88.9: made out; in colour 75 by 195.4; the mark's red 248.6 | in both halves |
| buttons/J6-key5-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 26 of 42 by 18.9: made out; beside the dot 22 of 26 by 19.6: made out; in colour 42 by 69.2; the mark's red 102 | 42 of 42 by 71.7: made out; beside the dot 26 of 26 by 86: made out; in colour 42 by 159.6; the mark's red 255 | in both halves |
|  |  | the fault's own stand, 0.77 m (a look) | 48 of 80 by 22.7: made out; beside the dot 45 of 68 by 23.1: made out; in colour 80 by 78.6; the mark's red 105.2 | 80 of 80 by 81.3: made out; beside the dot 68 of 68 by 86: made out; in colour 80 by 181.4; the mark's red 255 | in both halves |
| buttons/J6-key5-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 36 of 42 by 31.8: made out; beside the dot 24 of 26 by 35.6: made out; in colour 42 by 85.3; the mark's red 136.2 | 42 of 42 by 70: made out; beside the dot 26 of 26 by 83.5: made out; in colour 42 by 159.6; the mark's red 250.7 | in both halves |
|  |  | the fault's own stand, 0.77 m (a look) | 68 of 80 by 33: made out; beside the dot 56 of 68 by 35.8: made out; in colour 80 by 94.2; the mark's red 129.7 | 80 of 80 by 78.2: made out; beside the dot 68 of 68 by 82.7: made out; in colour 80 by 183.1; the mark's red 234.9 | in both halves |
| buttons/J6-key9-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 28 of 36 by 19.8: made out; beside the dot 24 of 24 by 20.5: made out; in colour 36 by 81.9; the mark's red 104.9 by the wider count | 36 of 36 by 84.7: made out; beside the dot 24 of 24 by 97.7: made out; in colour 36 by 188.7; the mark's red 198 by the wider count | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 51 of 72 by 21.7: made out; beside the dot 48 of 60 by 22: made out; in colour 72 by 83.3; the mark's red 103.5 | 72 of 72 by 85.9: made out; beside the dot 60 of 60 by 93.1: made out; in colour 72 by 192.1; the mark's red 255 | in both halves |
| buttons/J6-key9-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 36 of 36 by 26.1: made out; beside the dot 24 of 24 by 29.8: made out; in colour 36 by 92.9; the mark's red 113 by the wider count | 36 of 36 by 86.8: made out; beside the dot 24 of 24 by 99.7: made out; in colour 36 by 183.9; the mark's red 208.5 by the wider count | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 66 of 72 by 24.5: made out; beside the dot 58 of 60 by 25.6: made out; in colour 72 by 90.6; the mark's red 108.8 | 72 of 72 by 87.5: made out; beside the dot 60 of 60 by 94.8: made out; in colour 72 by 189.9; the mark's red 255 | in both halves |
| buttons/J6-enter-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 28 of 36 by 19.8: made out; beside the dot 24 of 24 by 20.5: made out; in colour 36 by 81.9; the mark's red 106.3 by the wider count | 36 of 36 by 84.8: made out; beside the dot 24 of 24 by 97.8: made out; in colour 36 by 188.7; the mark's red 197.9 by the wider count | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 54 of 73 by 21.9: made out; beside the dot 51 of 61 by 22.2: made out; in colour 73 by 85.1; the mark's red 104.9 | 73 of 73 by 87.9: made out; beside the dot 61 of 61 by 95.4: made out; in colour 73 by 196.3; the mark's red 255 | in both halves |
| buttons/J6-enter-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 36 of 36 by 26.1: made out; beside the dot 24 of 24 by 29.8: made out; in colour 36 by 92.9; the mark's red 106.6 by the wider count | 36 of 36 by 86.8: made out; beside the dot 24 of 24 by 99.7: made out; in colour 36 by 183.8; the mark's red 205.8 by the wider count | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 66 of 73 by 25.8: made out; beside the dot 58 of 61 by 27: made out; in colour 73 by 93; the mark's red 106.3 | 73 of 73 by 89.8: made out; beside the dot 61 of 61 by 97.3: made out; in colour 73 by 194; the mark's red 255 | in both halves |

- J11, the restart button of the recorder in the Security office, seed 5; recorded 10:16:25 to 10:21:08 AM MT: "PLAY PASS: 2 pass, 0 fail", page errors none, first try each.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J11-restart-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 54 of 72 by 22.6: made out; beside the dot 48 of 56 by 23.4: made out; in colour 72 by 87.9; the mark's red 107.6 | 72 of 72 by 84.5: made out; beside the dot 56 of 56 by 92.2: made out; in colour 72 by 206.8; the mark's red 247 | in both halves |
|  |  | the fault's own stand, 0.68 m (a look) | 146 of 182 by 22.6: made out; beside the dot 140 of 166 by 22.9: made out; in colour 182 by 92.2; the mark's red 110 | 182 of 182 by 88.6: made out; beside the dot 166 of 166 by 92: made out; in colour 182 by 217.1; the mark's red 252.1 | in both halves |
| buttons/J11-restart-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 54 of 72 by 21.4: made out; beside the dot 48 of 56 by 21.8: made out; in colour 72 by 87; the mark's red 124.9 | 72 of 72 by 79.6: made out; beside the dot 56 of 56 by 86.8: made out; in colour 72 by 190.9; the mark's red 254.4 | in both halves |
|  |  | the fault's own stand, 0.68 m (a look) | 152 of 182 by 23.3: made out; beside the dot 145 of 166 by 23.7: made out; in colour 182 by 94.1; the mark's red 111 | 182 of 182 by 89.1: made out; beside the dot 166 of 166 by 92.5: made out; in colour 182 by 215.7; the mark's red 252.2 | in both halves |

How near the bar: as on desktop, a little further over it. Flashlight off, the dim half, between two flashes: keys "1" and "5" have 26 of 42 pixels where 21 are wanted, by 18.9 where 16 are wanted (desktop 24 by 18 and 17.8); keys "9" and "enter" 28 of 36 where 18 are wanted, by 19.8 (desktop 26 by 18.8). The restart button has 54 of 72 where 36 are wanted, by 22.6 (flashlight off) and 21.4 (flashlight on), each in the dim half. In the bright half every pixel of every part is over 12 of 255 (42 of 42, 36 of 36, 72 of 72), by 70 to 86.8.

The strobe on the Quest setting: the same as on desktop. In a flash the whole view is 149.6 to 155.7 of 255 in the mean; between flashes 13.9 (flashlight off) and 29.2 to 29.3 (flashlight on). Of a key's four pictures at 1 m two fell in a flash and two between: flashlight off, the dim half between flashes and the bright half in a flash (all four keys); flashlight on, keys "1" and "5" the dim half in a flash and the bright half between flashes, keys "9" and "enter" the dim half between flashes and the bright half in a flash. All 64 pictures of the second run are the same bytes as those of the first.

## The views from inside the hides H11, H12 (Armour hall) and H22 (Security office), both settings

Asked by room builder B (R372). The kind `hides` with its pictures, the three spots alone, on the game of build 618d7ff: desktop 10:29:23 to 10:34:29 AM MT, "PLAY PASS: 4 pass, 0 fail"; Quest setting 10:34:29 to 10:38:55 AM MT, "PLAY PASS: 4 pass, 0 fail". Before: the rows of the game of build e589302 (commit field b3320c7), the pictures of 8:51 and 8:56 AM MT today.

| hide | setting | answer before and now | not black with the room dark (5 in 100 asked), as left / turned round, before and now | in and out | the pictures against those before: pixels that differ by more than 12 of 255, of 518,400 |
|---|---|---|---|---|---|
| H11, Sentry box (Armour hall) | desktop | PASS, PASS | 13.39 / 0.01, the same now | in 1.25 s, out 0.75 s, the same | room lit: 99, scattered in the dark of the doorway to the next room and six single pixels; lit and turned round: 0; room dark: 0; dark and turned round: 0 |
| H11 | Quest | PASS, PASS | 18.85 / 0.18, the same now | 1.25, 0.75, the same | 0 in all four pictures |
| H12, Campaign tent (Armour hall) | desktop | PASS, PASS | 10.52 / 0.01, the same now | 1.25, 0.75, the same | room lit: 92, at the plate of J6 on the far wall; the other three: 0 |
| H12 | Quest | PASS, PASS | 11.15 / 0.01, the same now | 1.25, 0.75, the same | room lit: 109, at the plate of J6; the other three: 0 |
| H22, Office locker (Security office) | desktop | PASS, PASS | 8.11 / 0.01, the same now | 1.25, 0.75, the same | room lit: 1,520, at the front of the recorder's cabinet; room dark: 1; the two turned round: 0 |
| H22 | Quest | PASS, PASS | 8.32 / 0.01, the same now | 1.25, 0.75, the same | room lit: 1,972, at the front of the recorder's cabinet; room dark: 32, at the same place; the two turned round: 0 |

- The six lines hold with the same numbers to the digit; the fourth line of each run, "no page errors in the nights of the hiding spots", is PASS on both settings.
- What changed in the views, seen in the pictures (no fault is on in these nights). From H12 the plate of J6 on the far wall had a dark red band across its upper part, the box with the red band that stood for the fault; now the band is gone and the plate is plain grey with a small dark mark where the keys are. No key can be told from the hide. From H22 a box with a dark red band stood out from the front of the recorder's cabinet; now the box is gone and a small dull red rectangle lies on the cabinet's front with a point at its right end where the button is (pale on desktop, dark on the Quest setting). From H11 the panel of J6 is not in the place that changed: on desktop 93 of the 99 pixels lie scattered in the dark of the doorway to the next room and my eye finds no difference; on the Quest setting not one pixel differs. Why those desktop pixels differ: UNKNOWN.
- With the room dark the three views are as before (0, 0 and 1 pixel on desktop; 0, 0 and 32 on the Quest setting, at the recorder's front).
- Not in these rows: the views from inside while J6 or J11 is on (the strobe, the blinking mark). The kind `hides` takes its pictures in a night without a fault. If room builder B wants the hides' views with the fault on, that is a new look; say so.

## What a player sees (for the player's eye; the whole text is attached)

- J6 on the Quest setting, from 1 m: as on desktop. Between two flashes with the flashlight off, a dull red grid of two rows of six squares on a wall that is all but black, the keys dark squares in it; in a flash or with the flashlight on, a grey plate with the red field, four black keys and eight grey squares. No figure can be read on a key. In the whole view with the flashlight on, the lit circle lies round the panel.
- J11 on the Quest setting, from 1 m: as on desktop, a black button with a pale ring in a small red field on the dark front of the recorder.
- One thing of check-126 to take back in part: I wrote that at both faults the flashlight's circle lies to the right of and below the middle of the view. I wrote that of the desktop pictures. At J6 on the Quest setting the circle lies round the panel in the middle of the view, so it does not hold as a general word. I have not looked again at the desktop pictures or at J11 on the Quest setting for this; where the circle lies there is UNKNOWN until I do.
- From the hides: above.
- `players-eye.md` (attached, whole): finding 37 has the new part (h) with all of this; in part (e) the words "as at J1, J6 and J11" now read "as at J1 (and as at J10 until the game of build a2d4bb0, see (f), and at J6 and J11 until the game of build 618d7ff, see (h))"; the counts at the head and the list of sheets under H are brought up to date.

## Open, from me

- The cases of J6 not taken (check-126): your ruling. On the Quest setting the same cases are open: flashlight off with the mark bright between flashes (any key), and flashlight on with the mark dim between flashes for keys "1" and "5" (taken for "9" and "enter": 36 of 36 by 26.1, made out). NOT taken, so UNKNOWN.
- The answers' numbers from run to run: as in check-126; the four looks are queued behind leaves.
- The lever of J1: your ruling.

## Next

- Point 3 c of your mail 434, what I took: the rows that are NOT TESTED first. They are the 12 of the kind leaves (the corridor rows of D3 and D4 at 6 m, six on each setting). Leaves on desktop is running since 10:39:31 AM MT on the game of build 618d7ff (about 31 minutes), then leaves on the Quest setting.
- After them, in this order: what the hides H11, H12 and H22 see (the kind `hidesee`, both settings, on the game with the fold); the four looks of `answers` with the handed clock; J1 on both settings on the newest game; the other half of the hoist button (J5); then the list.
- Not taken, as you said: J7 and J12.

## UNKNOWN

- The cases of J6 not taken, on both settings (above).
- Why 99 pixels of the lit view from H11 differ on desktop and none on the Quest setting.
- A side number, not an answer: the reading of the check's own clock at a picture differed between the two runs of J6 on the Quest setting (47.703 s and 47.521 s for key "1"), while the seconds between a row's two pictures (1.75) and all 64 pictures are the same. Why: UNKNOWN; I look into it with the looks of `answers`, which are about the same clock.
- Where the flashlight's circle lies at J6 on desktop and at J11 on both settings (above).
- Open from before, unchanged: why the lever's own pixels differ between my check and the night builder's tool (check-124).
