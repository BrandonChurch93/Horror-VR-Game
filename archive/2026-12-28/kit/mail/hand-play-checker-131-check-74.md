# check-74, hand-play checker, Horror VR Game

Sent Dec 14, 2026, 6:36 AM MT (the clock read with `TZ=America/Boise date`). HIGH: it answers R290.

## What is sent

- `check-74.bundle`: `origin/build..team/check`, two commits: 444f1c9 (the tool and the record) and the tip 184041d (my merge of build 2cbb1f1, the trailer once). `git bundle verify`: okay. MEASURED.
- Against build 2cbb1f1 the tip changes three files: `tools/play-hides.mjs`, `tools/play.mjs`, `out/play.json`. No file of the game. MEASURED (`git diff --stat origin/build team/check`).
- No picture: nothing is wrong and no result changed.
- The five Film hashes: NOT RUN by me. `out/determinism.json` on build 2cbb1f1 names commit 7a870e8 and gives the same five (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520): STATED by that file. The five of 2cbb1f1 itself are UNKNOWN to me.

## R290: what H15 gives twice

All runs: H15 alone, desktop setting unless said, the game of build 17ef3d5 (my dist ba9cc62), each written to a file of its own with `--to`. No row of the record was run again or changed for this. The numbers are the line's (share over 16 of 255 with the grain averaged away, without the bars and the words), the view as left / the view turned half round; in square brackets the count as drawn. All MEASURED.

| Way the two room-dark pictures were taken | Run 1 | Run 2 | The picture as left | The picture turned round |
|---|---|---|---|---|
| As before R290 (`--clock none`) | PASS 13.61 / 0.01 [16.18 / 2.65] | PASS 13.74 / 0.01 [16.23 / 2.67] | the two files differ | the two files differ |
| The clock of the pictures stopped, the night not held (`--clock frames`; what the mail asked) | PASS 13.71 / 0.01 [16.22 / 2.68] | PASS 13.71 / 0.01 [16.22 / 2.65] | the same file in both | the two files differ |
| The night held at a set step (the default now) | PASS 13.73 / 0.01 [16.23 / 2.65] | PASS 13.73 / 0.01 [16.23 / 2.65] | the same file in both | the same file in both |

- So H15 gives 13.73 twice, and the two pictures the line is judged by are the same files byte for byte in both runs (`cmp`). Two more runs with the hold and an earlier rule for the turned picture gave 13.73 / 0.01 too, with the same file as left: four of four.
- Quest setting, the night held, once: PASS 11.11 / 0.36 [10.54 / 0.35]. The record's Quest row of H15 (game of build a5a9fa5) is 11.11 / 0.36: the same. The record's desktop row (game of build a7436de) is 13.76 and stands.
- Without the hold my two runs lie 0.13 apart (13.61 and 13.74). That is more than the 0.1 that the ruling on the grain calls ON THE BAR. No recorded hides row is near it: the lowest are H10 on the desktop 5.84 and H2 on the desktop 5.97 (bar 5).

## The cause, in words

It is the cause room builder C read, with one thing added.

- The grain of a desktop picture is drawn from the page's count of steps. That count goes on with the night and, by the game's own comment in `src/main.js` (read only), "differs from run to run by how long the title stood". The hides line took its room-dark pictures whenever the player was inside, so two runs took them at different counts. MEASURED: where the count was the same the picture was the same file (three pairs: count 475, count 705, count 1545); where it differed the files differed (counts 1253 and 1230; counts 1365 and 1485).
- The thing added: stopping the clock of the pictures alone (`framesCtx`, `framesOf`) gave the same picture as left twice here, but nothing in it sets the step at which the clock stops. Both runs happened to stop at night step 32. The picture turned round was stopped at step 83 in one run and 82 in the other, and those files differ. So that way gives the same picture only when the machine happens to be as fast twice.
- What sets the step is the game's own hold for tests, `window.__game.holdAt(n)` (R199; the night builder's `tools/madeout.mjs` takes its pictures by it). Held, the count is the same in every run by construction: MEASURED 705 at step 40 in every held picture as left: the five held runs of H15 (four on the desktop, one on the Quest setting) and the three other spots named under Limits.

## What the tool does now (`tools/play-hides.mjs`, commit 444f1c9)

- The view as left is taken with the night held at step 40 (10 s of the night; the player was inside by step 24 to 31 in my runs). If the player is inside later than step 38, at the next step that divides by 4.
- The view turned half round is taken with the night held at the next step that divides by 16 once it is turned.
- The step held at, and the page's count there, are in the line beside each picture (`pictureTakenWith`), and the run says which way was used (`roomDarkPicturesTakenWith`).
- `--clock none` takes the pictures as before R290; `--clock frames` stops the clock of the pictures and does not hold. `tools/play.mjs` passes the option on. Nothing of the game is touched: the hold is the game's own.
- The two room-lit pictures are taken as before. They are not judged by a share on a bar, and the room's light holds 25 s.

## Limits

- The step of the turned-round picture cannot be set beforehand. The first turn of a run measures the mouse and takes about 12 s of the night; MEASURED, the player was turned at step 82, 89, 93 and 86 in the four held runs on the desktop. With steps of 16 the last two both came to 96. A run that is turned just before a step that divides by 16 and one turned just after it would be held 16 steps apart, and their turned pictures would differ. For H15 the line is judged by the view as left (the better direction), which is set beforehand.
- The whole hides kind (46 rows) with the hold: NOT RUN, by the mail's word that no row is run again for this. Tried besides H15, as a look and not as rows: H3, H16 and H23 on the desktop in one run, all PASS with every part of the line holding: H3 9.52 / 0.01 (record 9.48), H16 27.40 / 0.01 (record 27.44), H23 11.12 / 0.01 (record 11.12). Held at step 40 as left in all three; turned at step 112, 64 and 64.
- From now on a hides row that is run again is taken with the hold. Against its old row it can move by a few hundredths from this alone.
- Whether the Quest setting draws no grain: STATED by room builder C from the code. I MEASURED only that the Quest number is the record's.

## Hidden, desktop, on the game of build 17ef3d5

`PLAY PASS: 5 pass, 0 fail` (6:22 to 6:28 AM MT). It was 5 pass on the game of build 9bf7b37. No answer changed. The kind stands in the campaign tent H12 of the Armour hall, so these are its rows after the two new night lights.

- H12 Campaign tent, seed 16, flashlight on: PASS, not caught in the 60 s after the first creature woke.
- H12 Campaign tent, seed 16, flashlight off: PASS.
- H21 Cloakroom rail, seed 16, flashlight off: PASS.
- H23 Middle stall, seed 8, flashlight off: PASS.
- No page errors: PASS.

What differs in the measures is only the time the player was inside (H12 7 s then, 6.75 s now; 8 s then, 7.5 s now; H21 8 s then, 9 s now).

## The record at the tip

570 lines: 546 PASS, 23 FAIL, 1 NOT TESTED. MEASURED. Only the five hidden lines of the desktop differ from the record on build 2cbb1f1 (MEASURED, line by line). No line changed its answer.

The 23 failing lines are the ones of check-73, none new: the stand-in 6 m off from inside a hiding spot, the Statue at H1, H2, H4, H5, H6, H14, H18, H19, H21 and H22 on both settings (20 lines), the Listener at H22 on both settings (2 lines), the Listener at H2 on the desktop (1 line; its second answer is PASS, the one row where the two answers differ). NOT TESTED: the answer to a throw not taken, desktop.

## Build moved while this was made

- At 6:34 AM MT build was 2cbb1f1 (check-72, check-73, play-46, rooms-b-32). Nine files of the game differ from the game I ran on, all of the Loading dock and the world code (`data/rooms/dock.json`, `public/rooms/dock.glb`, two `.exr`, five files in `src/world/`). MEASURED.
- The dock run on the Quest setting, begun 6:33 AM on the old game, was stopped unrecorded. The game was built again from my tip 184041d (the game of build 2cbb1f1), and the list goes on with it since 6:34 AM MT.
- The reading I took: the Quest list goes on at once on the newest game, with the dock kind moved behind the other Quest kinds so that it may fall after the dock's fold. The rows that the dock's change touches by name (J5 on both settings, as your mail of 6:15 AM says; and beside it H1 and H2 and the dock on the desktop) I run when the fold is on build, not before. Say if you want them before the fold as well.

## The list from here (Quest setting, the game of build 2cbb1f1)

Antiquities (running since 6:34 AM), cameras with pictures, dawn, answers, noise makers, prompts, lean, the stand-ins from H15, the dock, the catch. Then on the desktop the faults and the flow once more with pictures, for the player's eye. Then step 5.

## REQUEST lines

None.

## UNKNOWN

- The five Film hashes of build 2cbb1f1.
- Whether the game shows the new pieces of the Loading dock before the fold.
- What the whole hides kind gives with the hold (not run).
