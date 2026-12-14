# check-79, hand-play checker to the lead. Dec 14, 9:29 AM MT. HIGH.

Bundle: check-79.bundle = origin/build..team/check, three commits (one of them a merge of build), tip 18e4405, merged with build 5d5c694 (check-78, night-34, creatures-06). `git bundle verify` exit 0 (MEASURED). Trailer once in each of the three commits (MEASURED). Files against build (git diff --stat, MEASURED): out/play.json, tools/play-eye.py, tools/play-lib.mjs; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 05cdc40 (not 5d5c694), pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (read, MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as in check-76 to check-78 (hidesee at 6 m; word for word in check-75.md); none new, none gone.

Taken from your mail 231: check-78 on build 5d5c694; the tightening of sheetOpen stays; the night builder's trace of J6.

## 1. The faults on the desktop setting under the two rulings, game of build 05cdc40 (dist 905c656)

`node tools/play.mjs --only faults --shots --nobuild`, three nights at once, with pictures, 09:00:29 to 09:23:51. Last line: `PLAY PASS: 14 pass, 0 fail`. All MEASURED. The set step: the put falls after the step 1 s after the break; every row is on it.

| fault | result (tries) | seed | broke s | sheet open read s | last step before the put s (after the break) | on the set step | hold broken by the feet s | fixed s | sheet done read s | night still ran | words after the fix (as the reader read them) | pulled creature: nearest m straight, modes | the night ended |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| J1 | PASS (1) | 7 | 48.5 | 49 | 49.5 (1) | yes | 50 | 53.25 | 53.75 | yes | Camera 1 of 9: Lobby Nothina broken richt now. | none pulled | no |
| J2 | PASS (1) | 8 | 42.5 | 43 | 43.5 (1) | yes | 44 | 48.25 | 48.75 | yes | Camera 1 of 9: Lobby Mothina broken riacht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 27 steps; the music names it in 0 steps; first chase None | no |
| J3 | PASS (1) | 19 | 30 | 30.5 | 31 (1) | yes | 31.5 | 36.75 | 37.25 | yes | Camera 1 of 9: Lobby Mothina broken right now. | none pulled | no |
| J4 | PASS (2) | 0 | 39.5 | 40 | 40.5 (1) | yes | 41 | 47.25 | 47.75 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J5 | PASS (1) | 9 | 26.5 | 27 | 27.5 (1) | yes | 28 | 34.25 | 34.75 | yes | Camera 1 of 9: Lobby Methina broken richt now. | listener: nearest None m at None s (None); modes none; awake in 0 of 35 steps; the music names it in 0 steps; first chase None; lamp: nearest None m at None s (None); modes none; awake in 0 of 35 steps; the music names it in 0 steps; first chase None | no |
| J6 | PASS (1) | 11 | 40.25 | 40.75 | 41.25 (1) | yes | 41.75 | 46 | 46.5 | yes | Camera 1 of 9: Lobby Mothina broken right now. | lamp: nearest 27.1 m at 46.25 s (patrol); modes patrol from 40.25; awake in 27 of 27 steps; the music names it in 0 steps; first chase None | no |
| J7 | PASS (1) | 5 | 52.75 | 53.25 | 53.75 (1) | yes | 54.25 | 57.5 | 58 | yes | Camera 1 of 9: Lobby Mothina broken riaht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 23 steps; the music names it in 0 steps; first chase None | no |
| J8 | PASS (1) | 33 | 33 | 33.5 | 34 (1) | yes | 34.5 | 37.75 | 38.25 | yes | Camera 1 of 9: Lobby Mothina broken riaht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 23 steps; the music names it in 0 steps; first chase None | no |
| J9 | PASS (1) | 4 | 49.25 | 49.75 | 50.25 (1) | yes | 50.75 | 53 | 53.5 | yes | Camera 1 of 9: Lobby Mothina broken riaht now. | none pulled | no |
| J10 | PASS (1) | 22 | 40.25 | 40.75 | 41.25 (1) | yes | 41.75 | 47 | 47.5 | yes | Camera 1 of 9: Lobby MNothina broken richt now. | none pulled | no |
| J11 | PASS (1) | 5 | 52.75 | 53.25 | 53.75 (1) | yes | 54.25 | 62.5 | 63 | yes | Camera 1 of 9: Lobby Mothina broken riaht now. | none pulled | no |
| J12 | PASS (1) | 33 | 33 | 33.5 | 34 (1) | yes | 34.5 | 36.75 | 37.25 | yes | Camera 1 of 9: Lobby Mothina broken riaht now. | none pulled | no |
| J5-pull | PASS | {"withTheAlarm": "below", "withoutTheAlarm": {"set": true, "faultsBrokenByThen": [], "pull": [], "atSecond": 60.25, "listener": {"room": "lobby", "mode": "patrol", "x": 26.58, "z": 32.11}, "roomsItWentThrough": [{"t": 47.5, "room": "hall", "mode": "patrol"}, {"t": 58.75, "room": "lobby", "mode": "patrol"}], "metresFromWhereItWasWithTheAlarm": 26.8, "sameWakeSecond": true}, "pullProven": true, "see |
| errors | PASS | {"errors": []} |



- Every break, sheet, put, broken hold, fix and second sheet falls on the same step as on the Quest setting (check-78, part 4): the two tables are the same in every second. That is what the check's own clock was to give.
- No night ended before a fix; no night ended at all in a row.
- J6: PASS at the first try. Put after 41.25 s, fixed 46.0 s, sheet read 46.5 s with the night running; Lamplighter on patrol, nearest 27.1 m at 46.25 s; the music never named it.
- **J4 passed at the SECOND try.** What the first try said (kept by the tool now): the part `sheetOpen` was false, nothing else. That part is my reader of the picture of the tablet (it must find the fault's name in the words with at most 3 letters wrong). At the second try it read "Broken: A pine bursts (Storace)", two letters wrong. The words of the first try were not kept (they are from now on). So: not the game and not the clock, most likely my reader near its limit on that short name; which words it read is UNKNOWN. The tool's own word for it ("a slow machine") does not fit here and I say so. On the desktop setting the grain is other in every picture, so the reader does not get the same picture twice; on that point this part is not the same answer every time, and the three tries cover it. If you want it firmer I read the sheet from two pictures and take the better; say so.
- The same may be what failed at the first try of J2 and J7 on the Quest setting (check-78): UNKNOWN, not kept then.
- Against the old desktop rows (game of build 394bc3a, old line): 14 PASS then, 14 PASS now. No result changed.

## 2. The sheet of the twelve faults, made fresh (not sent: nothing is wrong, no result changed)

out/play/sheet-faults.jpg, 1,600 by 1,291, quality 88, from the pictures of this run; looked at three ways (480 wide; four parts at full size; brightened four times). MEASURED by looking: every prompt is whole and can be read; every fault is the same dark box with a red band; with the put 1 s after the break the picture now shows the fault's effect: J5's view is washed orange (mean 131.4 of 255), J6's is washed pale grey (mean 158.6 of 255, the strobe), the others are the flashlight's pool on a dark wall (mean 33.6 to 52.3; J8 91.5 with the window's wall). It goes with step 5.

## 3. A look, out of the record: J6 with the put 25 s after the break, Quest setting, game of build 05cdc40

`node tools/play.mjs --only faults --who J6 --jobs 1 --tier quest --put 25 --to out/work/look-J6-put25-quest.json --nobuild`, 09:23:51 to 09:28:17, no pictures. Not a line; made for step 5 (was there a warning before that catch). MEASURED, the same in all three tries (the clock is the check's):

- Break 40.25 s. Put after 65.25 s (25 s after the break), flashlight on. The Lamplighter then in the Armour hall on patrol, 9.77 m in a straight line, 11.52 m walked.
- **The music names the Lamplighter from 65.5 s, the first step after the put** (within its 16 m), in all 20 steps to the end: 4.75 s of music before the catch.
- **Chase from 67.25 s; the sting is in that step's list** (8.68 m off). It comes 0.7 m a step: 6.58 m at 68 s, 3.78 at 69, 1.02 at 70.
- My hold: begun 65.5, broken by the feet 65.75, **fixed at 70.0 s; caught at 70.25 s at 0.32 m, one step after the fix.** So the fault is fixed (all parts true but the second sheet: the night was over, no sheet to read, the part is false as ruled).
- It agrees with the night builder's trace you gave (hold from 65.25, fix 69.25, caught 70.25 if he stands): mine is 0.75 s later at the fix because my line breaks the hold once.

For the player (goes into step 5, finding 25): a player who comes to this panel 25 s after the break has music from the moment he arrives and a sting 3.0 s before the catch; the fix needs 4 s. He can finish the fix and is caught one step later, or leave it. The nearest hiding spot of all 23 is H11, 8.5 m walked (my rough bound, not played: 2.1 s at a run and 1.2 s to get in = 3.3 s; the sting leaves 3.0 s, the music 4.75 s).

The same look on the desktop setting runs now (game of build 5d5c694).

## 4. What runs, in order (one check at a time, game of build 5d5c694, dist 2ac490a, built 9:28 AM)

Game files that changed against 05cdc40 (MEASURED with git diff): data/lampspots.json, public/statues/mammoth.glb, public/statues/mammoth_play.glb, src/capture/interface.js, src/game/game.js, src/game/own.js, src/game/things.js, src/main.js (8 files). Rebuilt between two runs.

The look J6 put 25 desktop; hidesee H16, H1, H2 Quest; dock desktop, Quest; catch Quest; makers desktop, Quest; flow with pictures. Then the sheets fresh and step 5.

UNKNOWN until those have run: whether the fold of play-49 changes cameras 2 and 9 or the switches of the dock and the Great Hall (not run again since); whether play-50's two bodies or night-34 change a makers row.

## Game named with each row

- faults desktop (14 rows): game of build 05cdc40 (dist 905c656).
- faults Quest (14 rows): game of build d967d0d (dist a0154ac).
- The look J6 put 25 Quest: game of build 05cdc40.

REQUEST: none.

Rulings needed: none.
