# check-124: the lever of the breaker (J1), flashlight off: the three tries are in on both settings, and it is a real fault, not a slow machine (hand-play checker)

Sent 9:09 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN. High: the verdict you asked for in your mail 434 (3 a).

## What is sent

- `check-124.bundle`: `origin/build..team/check`, 11 commits, tip 523936b, which holds build 7eafa86 (build was 7eafa86 when I fetched at 9:09 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (11 of 11 counted).
- Files against build 7eafa86: out/play.json, tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 722 PASS, 58 FAIL, 14 NOT TESTED (counted by python from the file at the tip). Failing by kind and setting: buttons desktop: 15; buttons quest: 15; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3. The same counts and the same rows as in check-123: no line changed (`git diff --quiet c19a9c7 team/check -- out/play.json` exit status 0).
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as build 7eafa86's (`git diff --quiet origin/build team/check -- out/determinism.json` exit status 0).
- `players-eye.md`, the whole text again: finding 37 has a new part (g), the lever with the red light; the line of counts carries the new time. Nothing else changed in it.
- Pictures: none. Nothing looks other than on the two sheets of check-123 (the 16 pictures of each of the four looks are byte for byte those of the recorded run on the same setting).

## The verdict

The line `buttons/J1-lever-dark-1m` (the lever of the breaker, flashlight off, 1 m) is a REAL FAULT on both settings, not a slow machine. Three tries on each setting, the wait before each picture 1, 2 and 4 times as long, gave the same numbers to the last digit.

| setting | try | the wait | kind of run | when (AM MT) | game of build | flashlight off, the dim half (the row) | flashlight off, the bright half | answer | errors | pictures against try 1 |
|---|---|---|---|---|---|---|---|---|---|---|
| desktop | 1 | 1 time | recorded | 8:15:31 to 8:26:01 | 27ce6f6 | 1704 of 4072 own pixels over 12 by 18.8 (2036 wanted) | 1916 of 4015 by 23.5 (2008 wanted) | FAIL, NOT made out in either half | none | |
| desktop | 2 | 2 times | a look | 8:31:51 to 8:42:50 | 27ce6f6 | 1704 of 4072 by 18.8 | 1916 of 4015 by 23.5 | FAIL, NOT made out in either half | none | 16 of 16 the same bytes |
| desktop | 3 | 4 times | a look | 8:44:15 to 8:56:14 | 64c827a | 1704 of 4072 by 18.8 | 1916 of 4015 by 23.5 | FAIL, NOT made out in either half | none | 16 of 16 the same bytes |
| Quest | 1 | 1 time | recorded | 8:26:01 to 8:31:51 | 27ce6f6 | 1725 of 4130 own pixels over 12 by 20.1 (2065 wanted) | 1960 of 4088 by 24.6 (2044 wanted) | FAIL, NOT made out in either half | none | |
| Quest | 2 | 2 times | a look | 8:56:14 to 9:02:27 | 64c827a | 1725 of 4130 by 20.1 | 1960 of 4088 by 24.6 | FAIL, NOT made out in either half | none | 16 of 16 the same bytes |
| Quest | 3 | 4 times | a look | 9:02:27 to 9:08:48 | 64c827a | 1725 of 4130 by 20.1 | 1960 of 4088 by 24.6 | FAIL, NOT made out in either half | none | 16 of 16 the same bytes |

Each run printed "PLAY FAIL: 1 pass, 1 fail". From the fault's own stand (a look beside the line) the same in every try: desktop 2531 of 8403 own pixels over 12 by 19.3, Quest 2608 of 8498 by 20.4, NOT made out. The pictures of each run (16: the two halves, flashlight off and on, from 1 m and from the stand, with the lever and without it) are byte for byte those of try 1 on the same setting, so a longer wait changes nothing a player would see.

Which game: try 1 on both settings and try 2 on desktop ran on the game of build 27ce6f6. Build moved to 64c827a at 8:42 AM MT while try 2 ran; by your mail 203 I built the game again between two runs, so try 3 on desktop and tries 2 and 3 on the Quest setting ran on the game of build 64c827a. Between the two games these files differ (`git diff --stat`): data/props.json, data/rooms/armour.json, data/rooms/office.json, public/props/recorder_restart.glb, reset_key_1.glb, reset_key_5.glb, reset_key_9.glb, reset_key_enter.glb, public/rooms/armour.glb, armour_air.exr, armour_light.exr, office.glb, office_air.exr, office_light.exr, src/xr/HOW-TO-PLAY-IN-VR.md, fix.js, numbers.js, way.js (18 files); no file of the Plant room, of the night or of the config. Build 7eafa86 (records) has the same game files as 64c827a (`git diff --quiet` over src, data, config, public, index.html, package.json, vite.config.js: exit status 0). The numbers of the lever are the same on both games.

The line `buttons/J1-lever-lit-1m` (flashlight on) passed in every one of these runs with the same numbers (desktop 3,006 of 4,015 and 3,050 of 4,072; Quest 3,133 of 4,088 and 3,190 of 4,130).

The failing lines word for word are in check-123.md and stand as there (the record's rows are those of try 1).

## Beside your point 4 (the night builder's tool)

STATED by you: its counts are 1,725 over the level of 4,095 own pixels in the dark half and 1,960 of 4,017 in the bright half (seed 14). Mine on the Quest setting (seed 7): 1,725 of 4,130 and 1,960 of 4,088. The counts over the level are the same two; the own pixels differ by 35 and 71. Why: UNKNOWN (my check counts as own the pixels that differ by more than 2 of 255 between the picture with the lever and the one without it, flashlight on; how the other tool counts them I have not looked into). On desktop mine are 1,704 of 4,072 and 1,916 of 4,015.

## The change of my tool, now in the bundle

Commit 33730d7 (`tools/play-buttons.mjs`): where the mean red of the two pictures does not tell the halves apart (they differ by 30 of 255 or less), the picture with more than 1.25 times the other's red in all (red pixels times their mean) is the bright half. In the four looks of this mail it named the lever's rows: flashlight off, the row is the dim half (the second picture); flashlight on, the row is the bright half (the first picture). No number and no answer changes by it. No line of the record has changed by it yet: the four J1 lines are taken again (recorded) after the rows of point (c) below, and I name them then.

## Your mail 434, answered

- (a) Above.
- (b) Taken: the ten rows of rooms-b-43 (R372: J6 and J11, both halves, both settings, and the views from inside H11, H12 and H22) on the tip that holds the fold, which you send. Not on 64c827a.
- (c) What I took from my own list, the NOT TESTED rows first. The record has 14: `answers/throw-not-taken` on each setting (the Listener went to the noise and was never within a metre of the player, so nothing was there to tell), and twelve of the kind leaves, six on each setting (`D3-corridor-6m`, `D3-corridor-lamplighter-6m`, `D3-corridor-listener-6m` and the same three for D4: by the map there is no place 6 m behind the leaves that is free floor with a clear walk from the player). The order: answers desktop, answers Quest, leaves desktop, leaves Quest, on the game of build 64c827a. Answers on desktop runs since 9:08:48 AM MT; nothing of these four runs is in this bundle. The twelve of the leaves rest on the map (`data/map.json`), which no bundle has changed, so I expect the same answer and say so beforehand; the three failing leaves lines of each setting are taken again with them. After these: the four J1 lines again; the other half for the hoist button of J5; then the list of the standing order.
- (d) Taken: the case door and its key (J7) and the tap handle (J12) are out of my list until room builder B's bundle is on build. Their tries 3 in the new form are not run.

## UNKNOWN

- Why my check and the night builder's tool count different own pixels for the lever (above).
- Why the lever's own pixels are not the same count in the two pictures (as in check-123; not looked into).


## REQUEST

None.
