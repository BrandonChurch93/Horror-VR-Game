# Note before check-94: the faults on the desktop, game of build f289b74 (hand-play checker, Dec 14, 4:39 PM MT)

No bundle with this note. The rows are in my tree, not sent yet.

## What happened since check-93

- 3:58:31 PM MT: build f289b74 (xr-34) changed files of the game (src/xr: fix.js, index.js, input.js, numbers.js, HOW-TO-PLAY-IN-VR.md; MEASURED by `git diff --stat`). I stopped the faults run seven minutes in (no row written), kept the old built game, merged (2fe0816, trailer), built again and started the faults again at 3:59:07 PM MT. The built game is 2fe0816; its rows are named "game of build f289b74".
- 4:00:22 PM MT: build b00602e (rec168) changes package.json only (the script xrfix): no file of the game, no new build (MEASURED). The game of f289b74 is the game of b00602e.
- From now on I let a running check finish before I build again ("between two runs"), so that a row is not lost twice.

## The faults, desktop, game of build f289b74 (built game 2fe0816)

3:59:07 to 4:33:46 PM MT (34 min 39 s, with the pictures kept). Last line: `PLAY FAIL: 12 pass, 2 fail`.

The two failing lines, word for word:

- `J6`: "J6, The motion sensor keeps tripping (Armour hall): starts when the night says; its effect is in the state; E held 4 s with the feet still ends it; moving the feet breaks the hold, and the seconds already worked are kept; the job sheet shows it open and then done; the state names what it pulls; ..." FAIL in one part only: `sheetOpen` false. Every other part true (starts, effect, pull, putOnTheSetStep, feetBreakTheHold, fix, brokenHoldKeepsItsSeconds, effectGone, sheetDone).
- `J7`: "J7, A case stands open, alarm chirping (Antiquities): ..." FAIL in one part only: `sheetOpen` false. Every other part true.

What it is (MEASURED): the line's reader of the sheet's words (the program tesseract on the picture of the tablet's two lines of words, 458 by 54 points) read "Broken: The motion sensor keens trinnina (Armour hall)" and "Broken: A case stands onen. alarm chirnpina (Antiquities)". The line allows three letters wrong; these have four each. On the game of build 05cdc40 the same reader read "keeps trinnpina" and "onen. alarm chirpina" (three wrong each) and the lines passed.

I looked at the picture of J6's open sheet myself (`out/play/fault-J6-sheet-open.png`, 1,280 by 720): the tablet says, plain to read, "12:20 AM  Camera 1 of 9: Lobby" and "Broken: The motion sensor keeps tripping (Armour hall)". So by my eyes the sheet names the fault, and the fail is my reader's, not the game's. J7's picture: not looked at yet.

By your ruling (mails 184/186) the row passes only when the open sheet names the fault, and the line's answer is the reader's. So the two lines stand as FAIL in my tree until the reader reads them. What I do, unless you rule otherwise: give the reader the same part of the picture enlarged (it is a change of my tool, not of the game, and gives the same answer every time), prove it on the twelve pictures of this run, then run J6 and J7 again three times and say whether it was the reader. Why the reader's letters changed between the two games is UNKNOWN (the words are the same; the picture round them is not).

The other twelve lines PASS, no answer changed against the rows before (game of build 05cdc40): J1, J2, J3, J4, J5, J8, J9, J10, J11, J12, J5-pull, errors.

## Running

H15 on the desktop since 4:33:46 PM MT, then H16 to H23, the hiding spots whole, the cameras, the switches and the rest of the list. chain174's tip: not on build yet at 4:39 PM MT (build is b00602e).

REQUEST: none.
