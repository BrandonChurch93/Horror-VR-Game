# check-77, hand-play checker to the lead. Dec 14, 8:21 AM MT. HIGH.

Bundle: check-77.bundle = origin/build..team/check, three commits, tip bde2e8f, merged with build 8992768 (rec159; it holds 0c3ed80 with night-33 and creatures-03). `git bundle verify` exit 0 (MEASURED). Trailer once in each of the three commits (MEASURED). Files against build (git diff --stat, MEASURED): out/play.json, tools/play-eye.py, tools/play-faults.mjs; no file of the game.

Film hashes: NOT RUN by me. out/determinism.json on this tree names commit 0c3ed80, pass true, and the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (read, MEASURED as read).

Record at the tip: 600 lines, 575 PASS, 23 FAIL, 2 NOT TESTED (MEASURED by count). The 23 failing lines are the same as in check-76 (hidesee at 6 m; word for word in check-75.md and check-76.md); none new, none gone.

## 1. Hiding spots that were held: H1, H2, H15, H16, game of build 13c5506 (dist 65d4b3b)

Kind hides, with pictures. Not black with the grain averaged away, in 100: as left / turned half round. All MEASURED.

| spot | desktop now | desktop before (game) | Quest now | Quest before (game) |
|---|---|---|---|---|
| H1 Crate with a loose side, Loading dock | 11.2 / 0.01 | 11.2 / 0.01 (a5a9fa5) | 12.6 / 0.01 | 12.58 / 0.01 (a5a9fa5) |
| H2 Under the delivery van, Loading dock | 5.97 / 0.63 | 5.97 / 0.66 (a5a9fa5) | 8.19 / 4.05 | 8.19 / 4.05 (a5a9fa5) |
| H15 Hollow tree trunk, Great Hall | 13.74 / 0.01 | 13.76 (a7436de) | 11.13 / 0.36 | 11.11 / 0.36 (a5a9fa5) |
| H16 Inside the wolf diorama, Great Hall | 27.4 / 0.01 | 27.44 (a7436de) | 27.15 / 0.01 | 27.14 / 0.01 (a5a9fa5) |

Last lines: desktop 07:46:53 to 07:52:51 `PLAY PASS: 5 pass, 0 fail`; Quest 07:52:51 to 07:58:01 `PLAY PASS: 5 pass, 0 fail`. No result changed by the fold of play-49. No picture sent (nothing wrong, nothing changed).

Kind hidesee, H15 on the desktop setting, game of 13c5506, 08:13:10 to 08:16:04: `PLAY PASS: 5 pass, 0 fail` (H15-3m, H15-6m, H15-lamplighter-3m, H15-listener-3m; no result changed). It runs again on the game of 8992768 with the others (see 4).

## 2. R294: the faults on the Quest setting, whole run, seed 11 for J6, three nights at once, with pictures, game of build 13c5506

Command: `node tools/play.mjs --only faults --tier quest --shots --nobuild` on dist 65d4b3b. 07:58:01 to 08:13:10. Last line: `PLAY FAIL: 13 pass, 1 fail`.

**J6 fails again.** The failing line, word for word:

FAIL faults/J6 (quest) "J6, The motion sensor keeps tripping (Armour hall): starts when the night says; its effect is in the state; E held 4 s with the feet still ends it; moving the feet breaks the hold, and the seconds already worked are kept; the job sheet shows it open and then done; the state names what it pulls"

Three tries with the wait 1, 2, 4: all three failed; the tool keeps the numbers of the third. Parts: starts true, effect true, pull true, sheetOpen true; feetBreakTheHold, fix, brokenHoldKeepsItsSeconds, effectGone, sheetDone false. The other 13 rows PASS, no result changed against the game of 9bf7b37.

All MEASURED, third try:

- Seed 11. J6 broke at 40.25 s. The player stood at the start desk (Security office, x 23, z 37.4) from the break to the put. Flashlight on in every one of the 121 steps from the break to the end; never off.
- The job sheet was read at 46.75 s ("Broken: The motion sensor keeps tripping (Armour hall)").
- **The put: the last step before it is 65.25 s, that is 25.0 s after the break; the first step after it is 65.5 s**, the player at x 0.95, z 23.25 in the Armour hall. The night was not over before the put.
- The Lamplighter: patrol from the break. In the Storage room until 51 s, the Loading dock 52 to 57 s, the Service corridor 58 and 59 s, in the Armour hall from 60 s (read at the whole seconds). **Not in chase before the put.** At the first step after the put: patrol, 9.63 m in a straight line (10.82 m by the state), does not see the player.
- **Chase from 67.25 s, 2.0 s after the put.** 6.58 m at 68 s, 3.78 m at 69 s, 1.02 m at 70 s; the night ended at 70.25 s, caught by the Lamplighter at 0.32 m, 5.0 s after the put. chases [0, 1, 0].
- The game's prompt came ("E, held: Key in the reset on the wall panel (4.0 s)"). My E never worked: the picture of the fault (--shots) is of 70.25 s, the step of the catch. So 4.75 s of the game passed between the put and my E (waiting for the prompt and taking the picture at wait 4).

So the put fell on the same second as in the night builder's night by the rules alone (25 s after the break; STATED by the builder: passes, nearest 3.9 m). **The two differ by more than the time of the put.** What I can say from my row: at 69 s, 3.5 s after the put, the Lamplighter is 3.78 m off in chase and it catches 1.25 s later. My line stands at the panel longer than 4 s (a picture, a hold broken with the feet, then the fix). Whether the builder's night ends at the fix is UNKNOWN to me.

### J6 alone on the same game (one night at a time, with pictures)

`node tools/play.mjs --only faults --who J6 --jobs 1 --tier quest --shots --nobuild`, 08:16:04 to 08:18:51, last line `PLAY PASS: 2 pass, 0 fail`. PASS at the second try (wait 2); which part failed at the first try is UNKNOWN (the tool keeps the last try only).

- Broke 40.25 s; flashlight on in all 97 steps; **put: last step before 58.5 s = 18.25 s after the break, first after 58.75 s.** Lamplighter then patrol in the Service corridor, 12.82 m straight (13.96 by the state).
- **Chase from 60.25 s, 1.75 s after the last step before the put.** 9.32 m at 61 s, 6.69 at 62, 4.09 at 63, 1.37 at 64.
- Picture 59.25 s; hold begun 59.5 s, broken by the feet 59.75 s (0.25 s kept); **fixed at 64.0 s; the night ended at 64.25 s, caught by the Lamplighter at 0.66 m, one step after the fix.**
- A WEAKNESS OF MY LINE, said plainly: the part "the job sheet shows it ... done" passed with no words read (the sheet's words are empty at 64.25 s, the night was over). The line asks only that the sheet no longer names the fault. In this row that part is in truth not tested.

By your reading of lead-176 (the load of my machine; the record stays at 14 PASS) the record's row of J6 on the Quest setting is this run alone: PASS, game 13c5506. I took that reading again and say so. The failing row of the whole run is not in the record; both rows whole are in the attached r294-J6-rows.json.

What this shows beyond the load (MEASURED on both runs): on seed 11 a player who stands at the panel of J6 with the flashlight on 18 to 25 s after the break is seen within 1.75 to 2 s and reached 5 to 5.75 s after the last step before the put; the fix takes 4 s. From the start desk to the panel is 26.2 m in a straight line (from the two places; the way on foot was not walked).

### The picture (one, because J6 fails)

sheet-r294-J6.jpg (1,600 by 730, quality 88; looked at reduced to 480 wide, in two parts at full size, and brightened four times): the player's view at the panel in the run alone (59.25 s) and in the whole run (70.25 s, the step of the catch). MEASURED by looking: the two views are alike; the wall is pale grey in the flashlight, the panel is a dark box with a red band, the prompt is whole and readable. In neither is a creature to be seen: at the step of the catch the Lamplighter is 0.32 m off and not in the view. Where it stood relative to the view is not in the row (UNKNOWN).

### Every step, from the tables of the two rows

Each whole second from the break, and every step (0.25 s) around the put and after.

WHOLE RUN (three nights at once), third try, wait 4: FAIL

| second | flashlight | player in | player x, z | Lamplighter mode | its room | metres (state) | metres straight | sees the player |
|---|---|---|---|---|---|---|---|---|
| 41 | on | office | 23, 37.4 | patrol | storage | 49.72 | 36.83 | no |
| 42 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 43 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 44 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 45 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 46 | on | office | 23, 37.4 | patrol | storage | 49.71 | 36.83 | no |
| 47 | on | office | 23, 37.4 | patrol | storage | 48.69 | 35.66 | no |
| 48 | on | office | 23, 37.4 | patrol | storage | 48.26 | 34.58 | no |
| 49 | on | office | 23, 37.4 | patrol | storage | 48.66 | 34.21 | no |
| 50 | on | office | 23, 37.4 | patrol | storage | 47.27 | 34.3 | no |
| 51 | on | office | 23, 37.4 | patrol | storage | 45.87 | 34.04 | no |
| 52 | on | office | 23, 37.4 | patrol | dock | 44.47 | 33.68 | no |
| 53 | on | office | 23, 37.4 | patrol | dock | 43.07 | 33.57 | no |
| 54 | on | office | 23, 37.4 | patrol | dock | 41.67 | 33.47 | no |
| 55 | on | office | 23, 37.4 | patrol | dock | 40.27 | 33.45 | no |
| 56 | on | office | 23, 37.4 | patrol | dock | 38.86 | 32.94 | no |
| 57 | on | office | 23, 37.4 | patrol | dock | 37.46 | 31.95 | no |
| 58 | on | office | 23, 37.4 | patrol | corridor | 36.06 | 30.55 | no |
| 59 | on | office | 23, 37.4 | patrol | corridor | 34.66 | 29.17 | no |
| 60 | on | office | 23, 37.4 | patrol | armour | 33.26 | 27.78 | no |
| 61 | on | office | 23, 37.4 | patrol | armour | 31.87 | 26.41 | no |
| 62 | on | office | 23, 37.4 | patrol | armour | 30.47 | 25.04 | no |
| 63 | on | office | 23, 37.4 | patrol | armour | 29.07 | 23.68 | no |
| 64 | on | office | 23, 37.4 | patrol | armour | 27.67 | 22.52 | no |
| 64.25 | on | office | 23, 37.4 | patrol | armour | 27.31 | 22.19 | no |
| 64.5 | on | office | 23, 37.4 | patrol | armour | 26.96 | 21.84 | no |
| 64.75 | on | office | 23, 37.4 | patrol | armour | 26.61 | 21.52 | no |
| 65 | on | office | 23, 37.4 | patrol | armour | 26.26 | 21.23 | no |
| 65.25 | on | office | 23, 37.4 | patrol | armour | 25.91 | 20.95 | no |
| 65.5 | on | armour | 0.95, 23.25 | patrol | armour | 11.52 | 9.77 | no |
| 65.75 | on | armour | 0.95, 23.25 | patrol | armour | 11.17 | 9.69 | no |
| 66 | on | armour | 0.95, 23.25 | patrol | armour | 10.82 | 9.63 | no |
| 66.25 | on | armour | 0.95, 23.25 | patrol | armour | 10.47 | 9.58 | no |
| 66.5 | on | armour | 0.95, 23.25 | patrol | armour | 10.12 | 9.54 | no |
| 66.75 | on | armour | 0.95, 23.25 | patrol | armour | 9.77 | 9.51 | no |
| 67 | on | armour | 0.95, 23.25 | patrol | armour | 9.68 | 9.48 | no |
| 67.25 | on | armour | 0.95, 23.25 | chase | armour | 8.72 | 8.68 | yes |
| 67.5 | on | armour | 0.95, 23.25 | chase | armour | 8.02 | 7.98 | yes |
| 67.75 | on | armour | 0.95, 23.25 | chase | armour | 7.32 | 7.28 | yes |
| 68 | on | armour | 0.95, 23.25 | chase | armour | 6.62 | 6.58 | yes |
| 68.25 | on | armour | 0.95, 23.25 | chase | armour | 5.92 | 5.88 | yes |
| 68.5 | on | armour | 0.95, 23.25 | chase | armour | 5.22 | 5.18 | yes |
| 68.75 | on | armour | 0.95, 23.25 | chase | armour | 4.52 | 4.48 | yes |
| 69 | on | armour | 0.95, 23.25 | chase | armour | 3.82 | 3.78 | yes |
| 69.25 | on | armour | 0.95, 23.25 | chase | armour | 3.12 | 3.08 | yes |
| 69.5 | on | armour | 0.95, 23.25 | chase | armour | 2.42 | 2.39 | yes |
| 69.75 | on | armour | 0.95, 23.25 | chase | armour | 1.72 | 1.7 | yes |
| 70 | on | armour | 0.95, 23.25 | chase | armour | 1.02 | 1.02 | yes |
| 70.25 | on | armour | 0.95, 23.25 | chase | armour | 0.32 | 0.32 | yes |

J6 ALONE, second try, wait 2: PASS by the line

| second | flashlight | player in | player x, z | Lamplighter mode | its room | metres (state) | metres straight | sees the player |
|---|---|---|---|---|---|---|---|---|
| 41 | on | office | 23, 37.4 | patrol | storage | 49.72 | 36.83 | no |
| 42 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 43 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 44 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 45 | on | office | 23, 37.4 | patrol | storage | 49.19 | 36.83 | no |
| 46 | on | office | 23, 37.4 | patrol | storage | 49.71 | 36.83 | no |
| 47 | on | office | 23, 37.4 | patrol | storage | 48.69 | 35.66 | no |
| 48 | on | office | 23, 37.4 | patrol | storage | 48.26 | 34.58 | no |
| 49 | on | office | 23, 37.4 | patrol | storage | 48.66 | 34.21 | no |
| 50 | on | office | 23, 37.4 | patrol | storage | 47.27 | 34.3 | no |
| 51 | on | office | 23, 37.4 | patrol | storage | 45.87 | 34.04 | no |
| 52 | on | office | 23, 37.4 | patrol | dock | 44.47 | 33.68 | no |
| 53 | on | office | 23, 37.4 | patrol | dock | 43.07 | 33.57 | no |
| 54 | on | office | 23, 37.4 | patrol | dock | 41.67 | 33.47 | no |
| 55 | on | office | 23, 37.4 | patrol | dock | 40.27 | 33.45 | no |
| 56 | on | office | 23, 37.4 | patrol | dock | 38.86 | 32.94 | no |
| 57 | on | office | 23, 37.4 | patrol | dock | 37.46 | 31.95 | no |
| 57.25 | on | office | 23, 37.4 | patrol | dock | 37.11 | 31.6 | no |
| 57.5 | on | office | 23, 37.4 | patrol | corridor | 36.76 | 31.24 | no |
| 57.75 | on | office | 23, 37.4 | patrol | corridor | 36.41 | 30.89 | no |
| 58 | on | office | 23, 37.4 | patrol | corridor | 36.06 | 30.55 | no |
| 58.25 | on | office | 23, 37.4 | patrol | corridor | 35.71 | 30.21 | no |
| 58.5 | on | office | 23, 37.4 | patrol | corridor | 35.36 | 29.87 | no |
| 58.75 | on | armour | 0.95, 23.25 | patrol | corridor | 14.31 | 12.96 | no |
| 59 | on | armour | 0.95, 23.25 | patrol | corridor | 13.96 | 12.82 | no |
| 59.25 | on | armour | 0.95, 23.25 | patrol | corridor | 13.61 | 12.67 | no |
| 59.5 | on | armour | 0.95, 23.25 | patrol | corridor | 13.26 | 12.52 | no |
| 59.75 | on | armour | 0.98, 23.68 | patrol | corridor | 13.29 | 12.71 | no |
| 60 | on | armour | 1, 23.98 | patrol | armour | 13.38 | 12.73 | no |
| 60.25 | on | armour | 1, 23.98 | chase | armour | 12.54 | 11.95 | yes |
| 60.5 | on | armour | 0.95, 23.25 | chase | armour | 11.16 | 10.71 | yes |
| 60.75 | on | armour | 0.95, 23.25 | chase | armour | 10.46 | 10.02 | yes |
| 61 | on | armour | 0.95, 23.25 | chase | armour | 9.77 | 9.32 | yes |
| 61.25 | on | armour | 0.95, 23.25 | chase | armour | 9.07 | 8.67 | yes |
| 61.5 | on | armour | 0.95, 23.25 | chase | armour | 8.37 | 8.03 | yes |
| 61.75 | on | armour | 0.95, 23.25 | chase | armour | 7.67 | 7.35 | yes |
| 62 | on | armour | 0.95, 23.25 | chase | armour | 6.97 | 6.69 | yes |
| 62.25 | on | armour | 0.95, 23.25 | chase | armour | 6.26 | 6.04 | yes |
| 62.5 | on | armour | 0.95, 23.25 | chase | armour | 5.56 | 5.42 | yes |
| 62.75 | on | armour | 0.95, 23.25 | chase | armour | 4.87 | 4.77 | yes |
| 63 | on | armour | 0.95, 23.25 | chase | armour | 4.17 | 4.09 | yes |
| 63.25 | on | armour | 0.95, 23.25 | chase | armour | 3.47 | 3.45 | yes |
| 63.5 | on | armour | 0.95, 23.25 | chase | armour | 2.77 | 2.76 | yes |
| 63.75 | on | armour | 0.95, 23.25 | chase | armour | 2.07 | 2.06 | yes |
| 64 | on | armour | 0.95, 23.25 | chase | armour | 1.36 | 1.37 | yes |
| 64.25 | on | armour | 0.95, 23.25 | chase | armour | 0.66 | 0.66 | yes |

Rooms as the state names them: office = Security office, armour = Armour hall, corridor = Service corridor, dock = Loading dock, storage = Storage.

### The other faults that pull a creature, same whole run (MEASURED)

| fault | break to the put | pulled creature awake in the steps from the break |
|---|---|---|
| J2 | 22.5 s (put after 65.0 s) | Listener: not awake in any step |
| J5 | 15.25 s (put after 41.75 s) | Listener, Lamplighter: not awake in any step |
| J7 | 21.0 s (put after 73.75 s) | Listener: not awake in any step |
| J8 | 16.5 s (put after 49.5 s) | Listener: not awake in any step |

So J6 is the one fault of the five whose pulled creature is awake when my line stands at it.

## 3. The tool: tools/play-faults.mjs (said because a merged tool changed; no line changed)

More in the row, nothing else: `thePut` (last step before the put, seconds after the break, the player's place and flashlight before and after, first step after); for J2, J5, J6, J7, J8 `fromTheBreak` (each step: second, flashlight, the player's room and place, hidden, and per pulled creature its mode, room, distance by the state, metres straight, whether it sees the player; `inWords`: the modes in order, the first step of a chase, whether before the put, the nearest). Read from the steps' record at the end; nothing is moved and no wait is added for it. No line's words, bar or result changed. The record grew from 2,075,876 to 2,260,027 bytes.

tools/play-eye.py: `--alsoonly=H3,H23` (a look counts for the named spots only) and the names of the games of 13c5506 and 8992768.

## 4. night-33 (your mail 225) and what runs now

build 8992768 changes src/game/game.js and src/creatures/standins.js against 13c5506 (MEASURED with git diff), so I built the game again at 8:19 AM (dist 3fb8fba = game of build 8992768) between two runs.

Does a row of mine depend on what a tool leaves behind? My hidesee rows take the picture with and the picture without the creature at the same instant by the drawing's layers, not by letting it go. The Statue is let go once, after its own rows of a spot; the Lamplighter and the Listener are then stood in the same night. A Statue that was let go is therefore in both pictures of their rows alike. Only where its plinth is in the view could its pose have covered a stood creature or been covered by it. Which rows that touches: UNKNOWN, not measured. All hidesee rows still to run go on the game of 8992768: H15 (again), H16, H1, H2 on the desktop setting, then the four on the Quest setting. I will say in that mail whether any row changed.

Running since 08:19:50 on the game of 8992768, one check at a time: hidesee H15, H16, H1, H2 desktop; the same four Quest; dock desktop, Quest; J5 alone desktop, Quest; faults desktop with pictures; catch Quest; makers desktop, Quest; flow desktop with pictures. Then step 5.

## 5. UNKNOWN / not tested

- Whether the fold of play-49 changes cameras 2 and 9 or the switches of the Loading dock and the Great Hall: not run again on 13c5506 or later.
- Whether the steps before the catch at J6 carried the warning music: not in the row.
- The first two tries of J6 in the whole run and the first try alone: numbers not kept.
- answers throw-not-taken, both settings: NOT TESTED, as before.

## 6. What needs a ruling

1. J6 on the Quest setting: the record says PASS (alone), the whole run says FAIL, and the answer turns on how many seconds of the game my machine lets pass between the break and the put (18.25 s alone, 25.0 s with three at once). That is against "a line gives the same answer on the same seed every time". I can make the put fall on a set step after the break in every faults row, so that load no longer counts. Which second: your word. With 18 s or more J6 on seed 11 will be caught at the panel every time.
2. The part "sheet done": shall it need words read from the sheet (then the alone row above turns FAIL)? Until you rule, the line stays as it is.

REQUEST: none.
