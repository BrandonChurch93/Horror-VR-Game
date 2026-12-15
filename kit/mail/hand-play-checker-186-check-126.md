# check-126: the keys of J6 and the restart button of J11 (rooms-b-43, R372) on desktop in both halves of the blink, on the game of build 618d7ff, which holds the fold: all ten rows FAIL to PASS (hand-play checker)

Sent 10:10 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. High: the desktop half of the piece you asked for in your mail 434 (3 b). The Quest half and the views from inside the hides H11, H12 and H22 are running and come with check-127.

## What is sent

- `check-126.bundle`: `origin/build..team/check`, 12 commits, tip eb3f1a8, which holds build 618d7ff (build was 618d7ff when I fetched at 10:10 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (12 of 12 counted).
- Files against build 618d7ff: out/play.json, tools/play-answers.mjs, tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 734 PASS, 48 FAIL, 12 NOT TESTED (counted by python from the file at the tip); check-125 had 794, 724, 58, 12. Failing by kind and setting: buttons desktop: 5; buttons quest: 15; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3. The lines whose answer changed against check-125 are the ten of this mail, all on desktop, all FAIL to PASS; no other line changed (every line of the two records compared by python: ten differ, the ten of J6 and J11 on desktop). The other failing lines word for word are in check-120.md and stand as there.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build 618d7ff's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- Pictures, two, because results changed: `sheet-buttons-J6-desktop.jpg` (1,600 by 2,081) and `sheet-buttons-J11-desktop.jpg` (1,600 by 1,610), each looked at three ways (480 wide, full size part by part, brightened four times).

## Which tip I took, and what I stopped for it

- Your mail 434 said of point 3 b: "measure them on the tip that holds the fold, not on 64c827a; I send that tip." No mail with the tip had reached me when my fetch found build at 618d7ff (seen about 9:43 AM MT): on it the merge of play-68, "the fold of the records of the Armour hall and of the Security office", and of the game's files only `data/rooms.json` changed against 64c827a (24 lines). The plainest reading, which I took: 618d7ff is that tip. If you meant another, say so and I run them again.
- I merged it (ad12804, the trailer once), built the game again, and named it in my helper (90d14e9). Every row below is of the game of build 618d7ff (commit field ad12804).
- For it I stopped by hand the recorded run of the kind leaves on desktop, 8.5 minutes into about 31 (started 9:35:07 AM MT on the game of build 64c827a, stopped 9:44:05): nothing of it was written. Leaves desktop and Quest run again after the pieces of point 3 b, on the game of build 618d7ff.

## The ten rows on desktop: 1 m in front of each part, each in both halves

Bar (your mail 205, unchanged): half of the part's own pixels over 12 of 255, and 16 in the mean, against the same picture without the part; from 1 m; flashlight off or on as the row says. By your ruling 423 a row is PASS only when the part is made out in both halves; the row is the worse half; colour does not count; the view from the fault's own stand is a look, not a row. Each part is drawn by the game by itself while the fault is on.

Before (the rows of the record until now): all ten FAIL, each taken in one picture on the game of build c55ea50. Flashlight off: 0 pixels over 12 of 255 in each of the five (of 19, 31, 22, 27 own pixels for the keys "1", "5", "9", "enter" and 15 for the restart button). Flashlight on: 6, 5, 8, 5 of those and 2 of 15.

- J6, the four keys of the reset panel in the Armour hall, seed 11, the fault breaks at 40.25 s; recorded 9:44:56 to 10:00:09 AM MT: "PLAY PASS: 8 pass, 0 fail", page errors none, first try each.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J6-key1-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 24 of 42 by 18: made out; beside the dot 22 of 26 by 17.9: made out; in colour 40 by 64.3; the mark's red 96.3 | 36 of 44 by 53.6: made out; beside the dot 24 of 28 by 54.7: made out; in colour 36 by 102.6; the mark's red 249.7 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 50 of 75 by 21.4: made out; beside the dot 48 of 63 by 21.5: made out; in colour 75 by 77.1; the mark's red 97.6 | 70 of 107 by 71.5: made out; beside the dot 58 of 95 by 77.6: made out; in colour 74 by 140.3; the mark's red 251.6 | in both halves |
| buttons/J6-key1-lit-1m | PASS, the row is of the bright half | 1 m (the line) | 36 of 42 by 26.2: made out; beside the dot 24 of 26 by 28.8: made out; in colour 40 by 70.3; the mark's red 138.1 | 36 of 44 by 52.4: made out; beside the dot 24 of 28 by 52.6: made out; in colour 36 by 101.5; the mark's red 252 | in both halves |
|  |  | the fault's own stand, 0.78 m (a look) | 66 of 75 by 29.5: made out; beside the dot 58 of 63 by 30.7: made out; in colour 75 by 85.4; the mark's red 133.8 | 70 of 107 by 70.1: made out; beside the dot 58 of 95 by 76: made out; in colour 76 by 140.5; the mark's red 252.2 | in both halves |
| buttons/J6-key5-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 24 of 42 by 17.8: made out; beside the dot 22 of 26 by 17.8: made out; in colour 40 by 64.2; the mark's red 96.3 | 36 of 44 by 53: made out; beside the dot 24 of 28 by 53.9: made out; in colour 36 by 100.1; the mark's red 249.6 | in both halves |
|  |  | the fault's own stand, 0.77 m (a look) | 47 of 80 by 21.7: made out; beside the dot 45 of 68 by 21.9: made out; in colour 80 by 71.7; the mark's red 96.6 | 68 of 96 by 70.5: made out; beside the dot 56 of 84 by 76.7: made out; in colour 68 by 145.3; the mark's red 252 | in both halves |
| buttons/J6-key5-lit-1m | PASS, the row is of the bright half | 1 m (the line) | 36 of 42 by 26.3: made out; beside the dot 24 of 26 by 28.7: made out; in colour 40 by 70.3; the mark's red 139.2 | 36 of 44 by 51.3: made out; beside the dot 24 of 28 by 51.8: made out; in colour 36 by 98.8; the mark's red 251.7 | in both halves |
|  |  | the fault's own stand, 0.77 m (a look) | 66 of 80 by 29.8: made out; beside the dot 56 of 68 by 31.7: made out; in colour 80 by 79.9; the mark's red 129.7 | 68 of 96 by 69.7: made out; beside the dot 56 of 84 by 75.8: made out; in colour 68 by 149.3; the mark's red 251.5 | in both halves |
| buttons/J6-key9-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 26 of 36 by 18.8: made out; beside the dot 24 of 24 by 18.9: made out; in colour 36 by 75.1; the mark's red 87.2 | 36 of 36 by 61.5: made out; beside the dot 24 of 24 by 66.8: made out; in colour 36 by 122.4; the mark's red 251.6 | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 49 of 81 by 21.2: made out; beside the dot 47 of 69 by 21.4: made out; in colour 72 by 77.6; the mark's red 96.7 | 66 of 72 by 74: made out; beside the dot 58 of 60 by 76.8: made out; in colour 70 by 149.3; the mark's red 252.3 | in both halves |
| buttons/J6-key9-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 36 of 36 by 23.5: made out; beside the dot 24 of 24 by 26.4: made out; in colour 36 by 79.9; the mark's red 118 | 36 of 36 by 58.4: made out; beside the dot 24 of 24 by 62.4: made out; in colour 36 by 113.4; the mark's red 254.5 | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 58 of 72 by 24.6: made out; beside the dot 50 of 60 by 26: made out; in colour 72 by 81.5; the mark's red 108 | 66 of 81 by 72.9: made out; beside the dot 58 of 69 by 75.4: made out; in colour 66 by 151.1; the mark's red 252.9 | in both halves |
| buttons/J6-enter-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 26 of 36 by 18.8: made out; beside the dot 24 of 24 by 18.9: made out; in colour 36 by 75.2; the mark's red 87.3 | 36 of 36 by 62.1: made out; beside the dot 24 of 24 by 66.6: made out; in colour 36 by 125.3; the mark's red 251.2 | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 53 of 88 by 21.2: made out; beside the dot 51 of 76 by 21.3: made out; in colour 73 by 79.9; the mark's red 97 | 67 of 73 by 78.4: made out; beside the dot 59 of 61 by 81.5: made out; in colour 75 by 152.2; the mark's red 251.5 | in both halves |
| buttons/J6-enter-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 36 of 36 by 23.5: made out; beside the dot 24 of 24 by 26.5: made out; in colour 36 by 79.8; the mark's red 114.5 | 36 of 36 by 59.7: made out; beside the dot 24 of 24 by 63.8: made out; in colour 36 by 116.8; the mark's red 253.7 | in both halves |
|  |  | the fault's own stand, 0.79 m (a look) | 63 of 73 by 25: made out; beside the dot 55 of 61 by 26.2: made out; in colour 73 by 84.4; the mark's red 102.6 | 66 of 88 by 77.3: made out; beside the dot 58 of 76 by 80.4: made out; in colour 66 by 162.8; the mark's red 251.3 | in both halves |

- J11, the restart button of the recorder in the Security office, seed 5; recorded 10:00:09 to 10:08:06 AM MT: "PLAY PASS: 2 pass, 0 fail", page errors none, first try each.

| line | answer | from | the dim half | the bright half | found |
|---|---|---|---|---|---|
| buttons/J11-restart-dark-1m | PASS, the row is of the dim half | 1 m (the line) | 52 of 72 by 21.9: made out; beside the dot 48 of 56 by 22.3: made out; in colour 72 by 82.5; the mark's red 103.8 | 64 of 72 by 82: made out; beside the dot 48 of 56 by 92: made out; in colour 64 by 188.3; the mark's red 252.7 | in both halves |
|  |  | the fault's own stand, 0.68 m (a look) | 142 of 182 by 21.8: made out; beside the dot 140 of 166 by 21.9: made out; in colour 182 by 86.4; the mark's red 105.7 | 170 of 189 by 79.1: made out; beside the dot 154 of 173 by 82.9: made out; in colour 170 by 176.4; the mark's red 253.3 | in both halves |
| buttons/J11-restart-lit-1m | PASS, the row is of the dim half | 1 m (the line) | 54 of 72 by 19.9: made out; beside the dot 48 of 56 by 20.3: made out; in colour 72 by 78.8; the mark's red 123.4 | 64 of 72 by 73.1: made out; beside the dot 48 of 56 by 81.7: made out; in colour 64 by 165.7; the mark's red 251.4 | in both halves |
|  |  | the fault's own stand, 0.68 m (a look) | 145 of 182 by 22.8: made out; beside the dot 140 of 166 by 23: made out; in colour 182 by 87.1; the mark's red 107.3 | 170 of 189 by 78.3: made out; beside the dot 154 of 173 by 82: made out; in colour 170 by 172.6; the mark's red 253.2 | in both halves |

How near the bar: with the flashlight off, in the dim half and between two flashes, the keys are just over it: keys "1" and "5" have 24 of 42 pixels where 21 are wanted, by 18 and 17.8 where 16 are wanted; keys "9" and "enter" 26 of 36 where 18 are wanted, by 18.8. The restart button has 52 of 72 where 36 are wanted, by 21.9 (flashlight off) and 54 of 72 by 19.9 (flashlight on), each in the dim half. In the bright half every part is far over (36 to 64 pixels, by 51 to 82).

## Seen in the pictures of J6: the room's strobe

This is the first time J6 is taken in two pictures a row. The fault's own effect is a strobe in the Armour hall (`data/map.json`: "A strobe flashes in the Armour hall"), and the pictures show it: with nothing else changed, the whole view is 128 to 135 of 255 in the mean in some pictures (the room lit grey-white) and 11.3 (flashlight off) or 26.7 to 26.8 (flashlight on) in the others. The state says `strobe: true` in all of them and that the room's own light is not on.

- The mark's blink and the strobe are not in step. Of the four pictures of a key at 1 m, two fell in a flash and two between flashes: flashlight off, the dim half: between flashes (all four keys); flashlight off, the bright half: in a flash (all four); flashlight on, the dim half: in a flash for keys "1" and "5", between flashes for keys "9" and "enter"; flashlight on, the bright half: between flashes for "1" and "5", in a flash for "9" and "enter".
- So the hardest case for the eye, flashlight off, the mark dim, the room dark between flashes, is the row of each dark line, and it passes.
- NOT taken, so UNKNOWN: flashlight off with the mark bright between flashes (any key), and flashlight on with the mark dim between flashes for keys "1" and "5" (taken for "9" and "enter": 36 of 36 by 23.5, made out). My check takes two instants a row, as ruled, and does not look for the strobe. If you want these cases too, it is a third and fourth instant a row for this fault; I do not add them without your word.
- How I name the halves for J6 is unchanged: by the mean red of the mark's red pixels (96.3 against 249.7 for key "1" with the flashlight off; 138.1 against 252 with it on). In a flash the dim mark reads redder (138.1, with the flashlight too) than between flashes (96.3); the two halves still lie more than 30 apart.

## What a player sees (for the player's eye, not a row)

- J6, from 1 m. Between two flashes with the flashlight off the eye finds a dull red grid of two rows of six small squares on a wall that is all but black; the keys are the dark squares in it. In a flash, or with the flashlight on, the wall is grey and the red field is plain, four of its twelve squares black (the four keys of the rows) and the other eight grey. Which key is "1", "5", "9" or "enter" cannot be read: no figure can be read on any key from 1 m at 960 by 540 (a key is about 6 pixels wide in the view and has 36 to 44 pixels of its own). The game's words under the middle say what to do and do not ask for a key by name: "E, held: Key in the reset on the wall panel (4.0 s)".
- J11, from 1 m. A small red field with a black button in it, the button with a pale ring, on the dark front of the recorder; with the flashlight off the red field is the only thing in the middle of the view that can be told. The game's words: "E, held: Restart the recorder and wait for it to boot (8.0 s)".
- At both, with the flashlight on, the lit circle lies to the right of and below the middle of the view, so the part the eyes are on stands at the circle's left edge and not in its middle. I say what the pictures show; whether it is meant so is not mine to say.
- The player's-eye text (`kit/reviews/players-eye.md`, finding 37) still says these parts are not made out. I change it when the Quest rows are in and mail the whole text with check-127.

## Open, from me

- The answers' numbers from run to run (check-125): looked into. STATED from my own check's text, not a measurement of the game: `answers` is a kind of mine that still acts with the game running in real time, so the step in which a key or a click takes hold hangs on the machine's clock; the kinds with pictures hand the game its time and give the same numbers every run. I have written the same into `answers` (the game is handed its time, a step of the rules for every picture, stopped while a put, a key or a click is sent; the keys and clicks stay the real ones). It is NOT committed and NOT in this bundle: four looks (two on each setting) are queued to show that two runs then give the same numbers to the digit. If they do, I commit it and record the kind again; the numbers of its lines will then change a little once more, and I name them.
- The lever of J1: your ruling. Its rows are of the game of build 27ce6f6 (flashlight off) and stand; J1 is recorded again on the newest game after point 3 b.

## Next

- Running now: J6 on the Quest setting (since 10:08:06 AM MT), then J11 on the Quest setting, then the views from inside the hides H11, H12 and H22 on desktop and on the Quest setting (the kind `hides` with pictures). They come with check-127, with the player's-eye text.
- After them: what the three hides see (the kind `hidesee`, H11, H12, H22), leaves desktop and Quest again, the four looks of `answers`, J1 on both settings on the newest game, the other half of the hoist button (J5), then the list.
- Not taken, as you said: J7 and J12.

## UNKNOWN

- The cases of J6 not taken (above).
- Open from before, unchanged: why the lever's own pixels differ between my check and the night builder's tool (check-124); why a key or a click of a knock or a throw takes hold a step earlier or later from run to run is answered above as STATED, to be shown by the four looks.
