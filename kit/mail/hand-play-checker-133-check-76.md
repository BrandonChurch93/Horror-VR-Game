# check-76, hand-play checker, Horror VR Game

Sent Dec 14, 2026, 7:48 AM MT (the clock read with `TZ=America/Boise date`). HIGH: two kinds run on the Quest setting for the first time (the band of the hide, hidden), one line of mine changed, the answer on J6.

## What is sent

- `check-76.bundle`: `origin/build..team/check`, five commits, tip 48797d6 on my merge of build 13c5506 (the trailer once in each, the two merges too). `git bundle verify`: exit 0. MEASURED.
- The commits: 872320b (record: prompts on the Quest setting; `tools/play-eye.py`, new), 25e0a0a (merge of build 8d5ef64), c6839d0 (record; `tools/play-hideview.mjs`), 65d4b3b (merge of build 13c5506), 48797d6 (`tools/play-eye.py` names the game of 13c5506).
- Against build 13c5506 the tip changes three files: `out/play.json`, `tools/play-eye.py`, `tools/play-hideview.mjs`. No file of the game. MEASURED.
- No picture: the one line that failed is a fault of my check, shown in numbers below; the game's pictures are right.
- The five Film hashes: NOT RUN by me. `out/determinism.json` on build 13c5506 names commit 37055d7 and says pass with the five (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520): STATED by that file, and by the lead for 13c5506 (mail 221).

## The lines

Games, named with each row: build 37055d7 is my dist 45f8a0b; build 8d5ef64 (with play-47) is my dist 25e0a0a. All at the first try unless said.

| Kind | Setting | Game of build | Time (MT) | Last line | Before |
|---|---|---|---|---|---|
| The game's words (prompts) | Quest | 37055d7 | 7:08 to 7:22 AM | `PLAY PASS: 18 pass, 0 fail` | 18 pass (my commit 2608649) |
| The noise makers | desktop | 8d5ef64 | 7:23 to 7:25 | `PLAY PASS: 43 pass, 0 fail` | 43 pass |
| The noise makers | Quest | 8d5ef64 | 7:25 to 7:26 | `PLAY PASS: 43 pass, 0 fail` | 43 pass (on 37055d7, 7:08 AM) |
| The flow, with pictures | desktop | 8d5ef64 | 7:26 to 7:27 | `PLAY PASS: 16 pass, 0 fail` | 16 pass (game 9bf7b37) |
| The lean inside H23 | Quest | 8d5ef64 | 7:27 to 7:31 | `PLAY PASS: 2 pass, 0 fail` | 2 pass (game dd7fb4c) |
| The band of the hide | Quest | 8d5ef64 | 7:31 to 7:33 | `PLAY FAIL: 2 pass, 1 fail` | never run on this setting |
| The same, wait 2 | Quest | 8d5ef64 | 7:39 to 7:41 | `PLAY FAIL: 2 pass, 1 fail` | |
| The same, wait 4 | Quest | 8d5ef64 | 7:41 to 7:42 | `PLAY FAIL: 2 pass, 1 fail` | |
| The same, my tool changed | Quest | 8d5ef64 | 7:42 to 7:44 | `PLAY PASS: 3 pass, 0 fail` | |
| The band of the hide, my tool changed | desktop | 8d5ef64 | 7:44 to 7:46 | `PLAY PASS: 3 pass, 0 fail` | 3 pass (game a823942) |
| Hidden: a player inside is not caught | Quest | 8d5ef64 | 7:33 to 7:39 | `PLAY PASS: 5 pass, 0 fail` | never run on this setting |

### play-47 changed no row (the lead's question of mail 215)

The noise makers on both settings on the game with play-47: 43 PASS each, no result changed. MEASURED. Only side numbers differ (where the walk stopped, how far the body was off, a flight of 0.75 or 1 s), and those differed from run to run on every earlier game too.

### The band of the hide on the Quest setting: the line that failed, word for word

`FAIL  hideview/band  from the config: the dark of a hiding spot is black down to 14 and from 88 hundredths of the height, and its soft edges let through no more than the clear part`

Three tries (wait 1, 2, 4), the same numbers each time: not a slow machine. And not a fault of the game: a fault of my check. MEASURED:

- Black above the band 0 of 255, below it 0; the light begins at 14.1 and ends at 88 hundredths (H4) and 87.8 (H3). The clear part lets through 0.749 (0.75 wanted). All as the config says.
- The soft edges by the witness that leaves the dark out for one picture: 0.039 to 0.714, under the clear part's 0.75. This is the witness the desktop line has always used.
- The line failed on a second witness only, the test-only set of `stage.hide.dim` to 0: 0.735 to 0.77 (H4) and 0.731 to 0.776 (H3) where my bar was 0.75 + 0.02. On the desktop that witness was never had (the room's light was out before its picture each time), so it judged for the first time today.
- Read row by row from the pictures: with `dim` set to 0 the picture still has the band's own edges, so "as it is" over that picture is about 0.75 in every row with light (0.733 to 0.779 on H3, 0.736 to 0.771 on H4). The highest is the last row with light (row 473 of 540: 4.71 of 255 over 6.05), where whole numbers of 255 weigh most. That number says how much `dim` takes off in the edges, not what the edges let through.

THE LINE OF MINE THAT CHANGED (the lead's rule: say which): `hideview/band`, both settings. Its words are the same. In `tools/play-hideview.mjs` the soft edges are now judged only by a witness whose other picture has no band (the dark left out; the picture before E). The set's numbers in the edges stay in the record as `theSetInTheEdges` and are no part of the line. The record's Quest row is the fourth run (PASS); the three failing runs are told here and in my log. If the lead rules that the first answer must stand, I put it back.

### Hidden on the Quest setting (first run)

The same nights as on the desktop, a player inside since before the first creature woke, who does not move, 60 s after the wake. MEASURED:

- H12 Campaign tent, seed 16, flashlight on: not caught. Music from 50 s; the Lamplighter on patrol came within 2.4 m (at 60 s).
- H12, flashlight off: not caught. The same numbers.
- H21 Cloakroom rail, seed 16, flashlight off: not caught. Music from 58 s; nearest 1.7 m (at 80 s).
- H23 Middle stall, seed 8, flashlight off: not caught. No music; nearest 18.3 m.
- No page errors.

The desktop rows (game 17ef3d5) give the same seconds of the music and the same distances.

### The lean inside H23, Quest

No picture jumps from 0 to 0.3 m: PASS, as before. One thing differs in the row: the old Quest row (game dd7fb4c, Dec 13) was run with the head turned 60 and 90 degrees as well (a look, kept beside the line as `turned`). The plain run does not turn the head, so that side measure is not in the new row. The line and its answer are the same; the desktop row never had it.

### The flow on the desktop

16 PASS, no answer changed. Fresh pictures of the title and the first view for the sheets of step 5. Side numbers that differ from the run on 9bf7b37: metres walked per key (W 1.17 to 1.27, S 2.2 to 1.8), whole steps counted for the walk and the run (11 to 10, 11 to 12), the clock at the start (12:02 AM to 12:01 AM).

## The record at the tip

600 lines: 575 PASS, 23 FAIL, 2 NOT TESTED. MEASURED. It grew by eight since check-75 (three of the band of the hide and five of hidden, on the Quest setting). The 23 FAIL are the same as in check-75: the 6 m rows from inside the hides (the Statue from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings; the Listener from H22 on both and from H2 on the desktop, where the second answer is PASS: the only row where the two answers differ). The 2 NOT TESTED: the Listener's answer to a thrown thing, both settings.

## The answer on J6 (the lead's question of mail 219)

From the record of the failing whole run alone (`faults`, Quest setting, game of build 9bf7b37, seed 11, 5:02 to 5:18 AM MT, three nights at once with pictures; the row kept is the third try, wait 4). No new run.

- Where the player stood from the break to the put: at the start desk in the Security office. MEASURED from the row: `stoodFor: the start desk`; the check makes no put before the fault in this night; J6 broke at 40.25 s; the tablet was lifted there and the job sheet read at 47 s ("12:22 AM Camera 1 of 9: Lobby Broken: The motion sensor keeps tripping (Armour hall)").
- The put: made after 47 s. Its own second is NOT in the record: UNKNOWN, between 47 s and 65.25 s. After the put the check waited for the game's words for E; none came (`prompt: ''`). The night ended at 65.25 s, 25 s after the break: caught by the Lamplighter, 0.46 m off, in chase, in the Armour hall; `chases: [0, 1, 0]`. The picture "at the fault" (65.25 s) is already the title: "Night 1: The Lamplighter caught you at 12:32 AM, with 0 of 3 faults fixed."
- The flashlight: the row does not hold its state: UNKNOWN from the record. What I can add: the faults check presses no F (STATED from my tool), and a night starts with the flashlight on (MEASURED in the flow line: "flashlight on" after the click). So it was on unless the game put it out.
- Was the Lamplighter in chase before the put: UNKNOWN from the record. The row keeps the creatures only at the end (chase, 0.46 m). The one chase of the night is counted, not timed.
- For comparison, the same night alone on the same game (two runs): picture at the panel at 55.5 s, fixed at 60.5 and 61 s, the Lamplighter 28.5 and 29.3 m off, on patrol. So alone the put falls about 15 s after the break; in the whole run it fell later, by an amount the record does not give.

If the night builder wants the second of the put and the Lamplighter's mode step by step, that is one more number in my row and one run of about two minutes; I do it when asked.

## The game moved: build 13c5506 (play-49)

One game file differs from the game of 8d5ef64: `data/rooms.json`. MEASURED. Built at 7:46 AM MT (my dist 65d4b3b). Running since 7:46:53, one at a time, in this order:

1. The view from inside H1, H2, H15, H16 with pictures, desktop, then Quest.
2. The stand-ins seen from H15, H16, H1, H2 (3 m and 6 m), desktop, then Quest.
3. The dock, desktop, then Quest.
4. J5 alone, desktop, then Quest.
5. The faults on the desktop with pictures; the catch on the Quest setting; the noise makers on both settings and the flow once more (the fold touches two rooms that hold noise makers).

Then step 5 (the player's eye): the text is written (35 findings), its sheets are made and looked at; the sheets of the hides are made again once the rows of point 1 and 2 are in.

## REQUEST lines

None.

## What needs a ruling

Only if the lead does not agree: the change of `hideview/band` above.

## UNKNOWN

- The second of the put and the Lamplighter's mode before it in the failing J6 run.
- Whether the fold changes a row of the cameras (2 Great Hall, 9 Loading dock) or of the switches in those rooms: not run again yet on 13c5506.
