# check-82, hand-play checker to the lead. Dec 14, 10:59 AM MT. HIGH (kinds finished on the newest game: the catch on the Quest setting, the noise makers on both settings, the flow on the desktop setting).

Bundle: check-82.bundle = origin/build..team/check, seven commits (one of them a merge of build): e355059, 2ac490a (merge), 18e4405, a83a4cb, 35c52c0, 4628362 (these six were check-81) and 44eb63b (new: the record only). Tip 44eb63b, merged with build 5d5c694 (origin/build as fetched at 10:58 AM MT; nothing newer; play-51 is not on build yet). `git bundle verify` exit 0 (MEASURED). Trailer once in each of the seven commits (MEASURED). Files against build (git diff --stat, MEASURED): out/play.json, tools/play-eye.py, tools/play-lib.mjs, tools/play-sheets.py; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 05cdc40 (not 5d5c694), pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as in check-76 to check-81 (a creature across the room at 6 m; word for word in check-75.md); none new, none gone. No line of the check changed since check-81 (no tool is in the new commit).

## 1. The catch, Quest setting, game of build 5d5c694 (dist 2ac490a)

`node tools/play.mjs --only catch --tier quest --nobuild`, 10:28:04 to 10:53:35. Last line: `PLAY PASS: 8 pass, 0 fail`. The rows before stood under my dist cbae0b4 = the game of build acec389. All MEASURED.

| row | most of the view covered | music before the catch | sting | before (game acec389) |
|---|---|---|---|---|
| Statue, in view | PASS, 0.654 | 0 s | true | 0.6539, 0 s, true |
| Statue, from out of view | PASS, 0.6793 | 1.5 s | true | 0.6794, 1.5 s, true |
| Lamplighter, in view | PASS, 0.5534 | 0.5 s | true | 0.5552, 0.5 s, true |
| Lamplighter, from out of view | PASS, 0.5478 | 1.75 s | true | 0.5479, 1.75 s, true |
| Listener, in view | PASS, 0.6889 | 0 s | true | 0.6923, 0 s, true |
| Listener, from out of view | PASS, 0.691 | 1.5 s | true | 0.6909, 1.5 s, true |
| Listener, player standing still | PASS | | | PASS |
| errors | PASS, none | | | |

- No result changed.
- The frames of the Statue's catch, mean brightness of 255, frame by frame (motion is judged from frames in a row, not from video). In view: 53.4, then 24.2, 23.9, 23.1, 22, 21.4, then four frames of 164.6 that are the same number, then black (before: 49; 16.9 to 14.1; four of 160.1). From out of view: 29; 15.3 to 19.4; four of 154.6; black (before: 29.8; 15.6 to 19.4; four of 154.6). The Lamplighter's and the Listener's frames change from frame to frame (in view 30 to 134 and 17.8 to 135).
- The four same frames of the Statue are finding 20 of the player's eye (Brandon's "creatures that keep moving"; a catch "in your face like screaming"); they are as before, not new.
- Sheets remade (sheet-catch-seen-quest.jpg 1600 by 1811, sheet-catch-unseen-quest.jpg 1600 by 1790). Not attached: nothing changed. Seen whole only so far; they are looked at three ways before they go out with step 5.

## 2. The noise makers, both settings, game of build 5d5c694

`--only makers` and the same with `--tier quest`. Desktop 10:53:35 to 10:55:11, last line `PLAY PASS: 43 pass, 0 fail`. Quest 10:55:11 to 10:56:34, last line `PLAY PASS: 43 pass, 0 fail`. On each setting: 33 knocked, 9 thrown, 1 errors row. The rows before stood under the game of build 8d5ef64. All MEASURED.

- No result changed. Every row at its first try on both settings (as before).
- All 33 are knocked by a walk into them (W held) or by E, and the step's list of sounds names each. All nine thrown ones: prompt seen and names the thing, in the hand, thrown, landed on the floor plan, named where it landed.
- What moved in the numbers: where the body stopped (in 51 places of the desktop rows, 48 of the Quest rows, by parts of a metre: for N1 on the desktop the first number of the place is 9.47 now and was 8.97), and how far the body was from the thing when it was knocked (desktop 0.01 to 1.29 m, before 0.01 to 1.25; Quest 0.01 to 1.25, as before). Flight of a throw: 1 s or 0.75 s; three rows moved by one step of 0.25 s (desktop N16 and N29 0.75 to 1; Quest N21 1 to 0.75). Where each landed: the same distances as before.
- Why the body stops elsewhere: UNKNOWN by measurement. STATED by me as likely, not measured: play-50's keys reach the game a step sooner (see the flow below).
- With this the UNKNOWN of check-81 "whether play-50 or night-34 change a makers row" is closed: no row changed its answer.

## 3. The flow, desktop setting, game of build 5d5c694

`--only flow`, 10:56:34 to 10:57:31. Last line: `PLAY PASS: 16 pass, 0 fail`. The rows before stood under the game of build 8d5ef64. All MEASURED.

- No result changed. Title: the name, the start line, 8 of 8 keys listed. Walk 2, run 4, sneak 1 metres a second (lowest and highest the same), crouched walk 1; eye 1.62 standing, 1.001 crouched.
- What moved: F turns the flashlight on again in 1 step (before 9); Tab lowers the tablet in 1 step (before 10); off and lift 1 step as before. W, S, A, D each carry the body 0.06 m further in the same steps (W 1.33, S 1.6, A 1.93, D 2.33 m). The clock at the start reads 12:02 AM (before 12:01 AM). The run row counts 11 whole steps (before 12).
- This run took no pictures on purpose, so that the full-look pictures of the flow (the look of check-81) stay for the step-5 sheet.

## 4. The games of the rows now in the record (MEASURED from the record)

| kind | desktop rows on the game of build | Quest rows on the game of build |
|---|---|---|
| dock | 5d5c694 | 5d5c694 |
| noise makers | 5d5c694 | 5d5c694 |
| flow | 5d5c694 | 9bf7b37 |
| catch | a823942 | 5d5c694 |
| faults | 05cdc40 | d967d0d |
| cameras | a0e6cb4 | 2cbb1f1 |
| Antiquities (antiq) | a0e6cb4 | 2cbb1f1 |
| switches | a0e6cb4 | 9bf7b37 |
| prompts, dawn, answers | a0e6cb4 | 37055d7 |
| stand-ins | a0e6cb4 | 9bf7b37 |
| Armour hall | 17ef3d5 | 17ef3d5 |
| hidden, lean, hide's view | 17ef3d5, a823942, 8d5ef64 | 8d5ef64 |
| hides (in, view, out) | seven games from a7436de to 13c5506 | seven games from a5a9fa5 to 13c5506 |
| a creature across the room (hidesee) | ten games from 3ff8be3 to 8992768 | ten games from dd7fb4c to 5d5c694 |

So the standing order (every kind again on the newest game) is not through: what I had listed for the game of build 5d5c694 is done, the kinds above under older games are not. I do not call the round complete.

## 5. What runs and what comes

- Running since 10:57:31: a look out of the record, the faults J2, J3, J4 at the full look (about 25 minutes).
- The list after it, one check at a time, on the game of build 5d5c694 unless play-51 lands first (then I build again between two runs and name the game with each row): the flow on Quest; the cameras on both settings (closes the UNKNOWN on cameras 2 and 9 after play-49's fold); the switches on both settings (closes the UNKNOWN on the dock's and the Great Hall's switches); the looks of the faults J7 to J9 and J10 to J12 at the full look; then the prompts, the stand-ins, dawn, the answers on both settings; the catch on the desktop setting.
- Reading taken, said because it is mine: the cameras and the switches go before the two last looks, because they are rows of the record and answer two UNKNOWNs; the looks only feed finding 30.
- Step 5 (the player's eye, 35 findings in 8 groups) goes out next, in mails of at most four pictures, without waiting for the nine faults at the full look: finding 30 says for which faults the full look is MEASURED (J1, J5, J6) and for which it is UNKNOWN.

## UNKNOWN

- Whether play-49's fold changes cameras 2 and 9 or the switches of the dock and the Great Hall: not run again yet (next in the list).
- Why the body stops elsewhere in the makers rows (see 2).
- The other nine faults at the full look (J2 to J4 running).
- Every kind of the table in 4 that stands under an older game: whether its rows hold on the game of build 5d5c694.

REQUEST: none.
