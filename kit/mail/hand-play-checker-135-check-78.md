# check-78, hand-play checker to the lead. Dec 14, 9:02 AM MT. HIGH.

Bundle: check-78.bundle = origin/build..team/check, five commits (two of them merges of build), tip a799f1b, merged with build 05cdc40 (check-77, play-50, creatures-05). `git bundle verify` exit 0; fetched into a fresh clone of build alone, out/play.json reads whole (MEASURED). Trailer once in each of the five commits (MEASURED). Files against build (git diff --stat, MEASURED): out/play.json, tools/play-eye.py, tools/play-faults.mjs, tools/play-lib.mjs, tools/play.mjs; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 1b9269d (not 05cdc40: the tree of 05cdc40 carries the file of 1b9269d), pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (read, MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as in check-76 and check-77 (hidesee at 6 m; word for word in check-75.md); none new, none gone. NOT TESTED: answers/throw-not-taken on both settings, as before.

## 1. The set step (ruling 1 of mail 227)

**The put falls after the step 1 s after the break**, in every faults row, on both settings. In the rows: `thePut.setStep` = "the put falls after the step 1 s after the break", `thePut.onTheSetStep`, `thePut.secondsAfterTheBreak`; a new part `putOnTheSetStep`.

Why 1 s and not earlier: the tool needs 0.75 s after the break (the step after the break to read the effect, one step to lift the tablet and read the sheet, one step to lower it); one step is left in hand. A step is 0.25 s.

How the load no longer counts: from a little after the start of the night the check holds the game's clock itself (the tests' own frames clock of tools/lib, handed to the page; no file of the game touched). The clock stands still while the check reads, takes a picture or thinks; it moves one step of the rules a picture, only when the check says so. So the break, the sheet, the put, the hold, the feet and the fix fall on the same steps on any machine. What is still in real time: the start of the night up to the moment the clock is held (5.5 to 23.5 s of the game in this run, MEASURED; the earliest break is 26.5 s, J5). If a start ever took longer than a fault's break, that try fails and says so; it is not hidden.

## 2. The job sheet (ruling 2)

`sheetDone` passes only when: words were read; the night still ran at that step; the tablet was up; the words no longer name the fault. The words read are in the row (`sheetDone.words`, as the reader of the picture read them; it misreads letters: "Nothing broken right now." comes out as "Methina broken riaht now."; the test is that the fault's name is not there and words are). An empty sheet is false.

## 3. Lines that changed since they were merged (said, as ruled)

- Every faults line of a fault (J1 to J12, both settings): the words now end "; the player is put at the fault after the step 1 s after the break".
- New part `putOnTheSetStep` (the row fails if the put is not on the set step).
- `sheetDone`: as in 2 (was: the sheet no longer names the fault; empty words passed).
- `sheetOpen`: now needs that the words read name the fault (`namesIt === true`). Before it passed when it was "not false", so a sheet that could not be read passed. That tightening is mine, not ruled; say if it is to go back.
- New in the row, no bar: `theNightEnded` (second, seconds after the put, by which creature, its mode, metres straight and by the state, before the fix or not); `fromTheBreak` also carries the pulled creature's x and z, the walked metres at which the music names it, the view's yaw, the sting, hunt starts.
- A row that ends because a creature ends the night before the fix is FAIL and says by which creature, at what second and at what distance (none did).
- tools/play.mjs: `--put N --to file`: a look with the put N s after the break; refused without `--to`, so it can never be a line of the record.
- tools/play-lib.mjs: a pass at a later try now keeps what the earlier tries said (`earlierTries`: the wait, the error, the parts that were false). No bar changed. It is in force from the desktop run that goes now; the Quest run below was made before it.
- J5-pull and errors: unchanged.

## 4. The faults on the Quest setting under the rulings, game of build d967d0d (dist a0154ac; the same game as 1b9269d: play-48)

`node tools/play.mjs --only faults --tier quest --shots --nobuild`, three nights at once, with pictures, 08:37:53 to 08:59:36. Last line: `PLAY PASS: 14 pass, 0 fail`. All MEASURED.

**J6 on the Quest setting: PASS at the first try, in the whole run, three at once.** Seed 11; broke 40.25 s; sheet read 40.75 s (names it); put after the step 41.25 s (1 s after the break); hold broken by the feet 41.75 s; fixed 46.0 s; sheet read 46.5 s with the night still running, the fault no longer named. The Lamplighter stayed on patrol; nearest 27.1 m in a straight line at 46.25 s; the music never named it; no chase. The night did not end. This row takes the place of the row of J6 that was in doubt.

J2 and J7 passed at the SECOND try (wait 2): by the brief's rule a slow machine, not a fault. Which part failed at the first try is UNKNOWN: the tool kept the last try only (mended, see 3). The other ten passed at the first try. No night ended before a fix in any row.

| fault | result (tries) | seed | broke s | sheet open read s | last step before the put s (after the break) | on the set step | hold broken by the feet s | fixed s | sheet done read s | night still ran | words after the fix (as the reader read them) | pulled creature: nearest m straight, modes | the night ended |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| J1 | PASS (1) | 7 | 48.5 | 49 | 49.5 (1) | yes | 50 | 53.25 | 53.75 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J2 | PASS (2) | 8 | 42.5 | 43 | 43.5 (1) | yes | 44 | 48.25 | 48.75 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 27 steps; the music names it in 0 steps; first chase None | no |
| J3 | PASS (1) | 19 | 30 | 30.5 | 31 (1) | yes | 31.5 | 36.75 | 37.25 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J4 | PASS (1) | 0 | 39.5 | 40 | 40.5 (1) | yes | 41 | 47.25 | 47.75 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J5 | PASS (1) | 9 | 26.5 | 27 | 27.5 (1) | yes | 28 | 34.25 | 34.75 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 35 steps; the music names it in 0 steps; first chase None; lamp: nearest None m at None s (None); modes none; awake in 0 of 35 steps; the music names it in 0 steps; first chase None | no |
| J6 | PASS (1) | 11 | 40.25 | 40.75 | 41.25 (1) | yes | 41.75 | 46 | 46.5 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | lamp: nearest 27.1 m at 46.25 s (patrol); modes patrol from 40.25; awake in 27 of 27 steps; the music names it in 0 steps; first chase None | no |
| J7 | PASS (2) | 5 | 52.75 | 53.25 | 53.75 (1) | yes | 54.25 | 57.5 | 58 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 23 steps; the music names it in 0 steps; first chase None | no |
| J8 | PASS (1) | 33 | 33 | 33.5 | 34 (1) | yes | 34.5 | 37.75 | 38.25 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | listener: nearest None m at None s (None); modes none; awake in 0 of 23 steps; the music names it in 0 steps; first chase None | no |
| J9 | PASS (1) | 4 | 49.25 | 49.75 | 50.25 (1) | yes | 50.75 | 53 | 53.5 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J10 | PASS (1) | 22 | 40.25 | 40.75 | 41.25 (1) | yes | 41.75 | 47 | 47.5 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J11 | PASS (1) | 5 | 52.75 | 53.25 | 53.75 (1) | yes | 54.25 | 62.5 | 63 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J12 | PASS (1) | 33 | 33 | 33.5 | 34 (1) | yes | 34.5 | 36.75 | 37.25 | yes | Camera 1 of 9: Lobby Methina broken riaht now. | none pulled | no |
| J5-pull | PASS | {"withTheAlarm": "below", "withoutTheAlarm": {"set": true, "faultsBrokenByThen": [], "pull": [], "atSecond": 60.25, "listener": {"room": "lobby", "mode": "patrol", "x": 26.58, "z": 32.11}, "roomsItWentThrough": [{"t": 47.5, "room": "hall", "mode": "patrol"}, {"t": 58.75, "room": "lobby", "mode": "patrol"}], "metresFromWhereItWasWithTheAlarm": 26.8, "sameWakeSecond": true}, "pullProven": true, "see |
| errors | PASS | {"errors": []} |



Of the five faults that pull a creature only J6's creature (the Lamplighter) was awake at its break; at J2, J5, J7 and J8 the pulled creature was not yet awake in these seeds (MEASURED from the rows), so nothing came. That a pulled creature comes is the line J5-pull (PASS: the Listener is in a pulled room within 60 s with the alarm, 26.8 m from there without).

No picture sent: nothing is wrong and no result of the record changed (the record's J6 row was PASS and is PASS; the whole run that failed three times in R294 now passes).

What the rows no longer say, said plainly: with the put 1 s after the break the line does not test whether a player who walks to the fault gets there before a pulled creature. By your ruling that is the matter of the catch rows and the nights by the rules. For step 5 I keep the numbers of R294 (put 18.25 and 25 s after the break: seen within 2 s, caught 5 to 5.75 s after) as a finding, and two looks with `--put 25` are on the list (out of the record) to read whether music or a sting came before that catch.

## 5. The faults on the desktop setting under the rulings

Running since 09:00:29 on the game of build 05cdc40 (dist 905c656: play-50 on top; data/props.json, public/props/bell.glb, radio.glb, src/world/props.js changed against d967d0d, MEASURED with git diff). Not in this bundle; with the next. Until then the 14 desktop rows of the record are the old ones (game of build 394bc3a, old line, PASS).

## 6. A creature across the room (hidesee): H15, H16, H1, H2 on the game of build 8992768 (dist 3fb8fba; it holds night-33)

All MEASURED. Squares of 4 px that differ by more than 12 of 255, times their mean difference.

| spot, setting | last line | Statue 3 m | Statue 6 m | Lamplighter 3 m | Listener 3 m | changed |
|---|---|---|---|---|---|---|
| H15 desktop, 08:19:50 to 08:22:44 | `PLAY PASS: 5 pass, 0 fail` | 32 x 40.6 | 17 x 34.1 | 149 x 38.9 (before 150 x 38.7) | 143 x 33.5 | no result |
| H16 desktop, to 08:25:43 | `PLAY PASS: 5 pass, 0 fail` | 488 x 19.2 | 315 x 23.4 | 95 x 41.8 | 141 x 35.6 | no result |
| H1 desktop, to 08:29:20 | `PLAY FAIL: 6 pass, 1 fail` | as before | FAIL 3 x 23.8, as before | as before | as before | no result |
| H2 desktop, to 08:33:17 | `PLAY FAIL: 5 pass, 2 fail` | as before | FAIL 4 x 18.7, as before | as before | 6 m: FAIL 31 x 15.9, second answer yes, as before | no result |
| H15 Quest, 08:33:17 to 08:35:36 | `PLAY PASS: 5 pass, 0 fail` | 32 x 45 | 17 x 37.6 | 189 x 33.4 (before 157 x 37) | 175 x 32.4 (before 152 x 35.2) | no result |

The three failing lines are among the 23, word for word as before:
- FAIL hidesee/H1-6m (desktop): the Statue at 6 m from H1, 3 squares x 23.8.
- FAIL hidesee/H2-6m (desktop): the Statue at 6 m from H2, 4 squares x 18.7.
- FAIL hidesee/H2-listener-6m (desktop): the Listener at 6 m from H2, 31 squares x 15.9; the second answer says yes. By the ruling of lead-166/167 this row counts as made out for step 8; it is still the only row where the two answers differ.

All rows of these four spots now carry the second answer (the older rows of H1 and H16 did not have the field).

Your word on night-33 (mail 225): my rows with and without a creature are taken by the drawing's layers at the same instant, not by letting a stood creature go, so they do not depend on what the tool leaves behind; the Statue is let go once after its own rows and the Lamplighter and the Listener are then stood in the same night. All rows above ran on a merge that holds 0c3ed80. No result changed.

Still to run on the newest game: hidesee H16, H1, H2 on the Quest setting; dock on both settings; catch on the Quest setting; makers on both; flow. UNKNOWN until then: whether the fold of play-49 changes cameras 2 and 9 or the switches of the dock and the Great Hall (not run again on 13c5506 or later); whether play-50's two new bodies change a makers row.

## 7. What runs, in order (one check at a time, game of build 05cdc40)

faults desktop with pictures; the two looks J6 `--put 25` (Quest, desktop; out of the record); hidesee H16, H1, H2 Quest; dock desktop, Quest; catch Quest; makers desktop, Quest; flow with pictures. Then the sheets made fresh and step 5 (the player's eye: 35 findings in 8 groups, written; its numbers are brought up to the newest rows before it is sent).

## Game named with each row

- faults Quest (14 rows): game of build d967d0d (dist a0154ac).
- faults desktop (14 rows, old line): game of build 394bc3a (dist 8956b3a); to be replaced.
- hidesee H15, H16, H1, H2 desktop and H15 Quest: game of build 8992768 (dist 3fb8fba).
- hides H1, H2, H15, H16 both settings: game of build 13c5506 (dist 65d4b3b), as in check-77.

REQUEST: none.

Rulings needed: none. One thing to say no to if you wish: the tightening of `sheetOpen` (3).
