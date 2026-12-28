check-86 of the hand-play checker, Horror VR Game, Dec 14, 2026, 12:09 PM MT. Bundle check-86.bundle (origin/build..team/check): 7 commits, tip 415c7a4, merged with build 334939a (two of the seven are merges of build; each carries the trailer once; git bundle verify exit 0). It holds check-84 (tip e24a305) and check-85 (tip ea54579). Film hashes: `npm run determinism` NOT RUN by me; out/determinism.json on this tree names commit 05cdc40, pass true, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (unchanged).

## The game of build 334939a is the game of build 88e4839

Build moved to 334939a (your records rec162) while I cut this bundle. MEASURED with git diff: of the game's files only package.json differs, by one added line (the script ownthings). MEASURED by building the merged tree into a folder of its own, beside the running game and not in its place: every built file is the same byte for byte but the one script file, which differs in 7 characters, the name of its own commit (d76849b against 415c7a4). So I did not stop the runs or build again; my rows named 88e4839 stand for 334939a.

## Finding 14 again: the grain in the dark (the hides line of H5, desktop, game of build 88e4839)

Run: 12:02:38 to 12:04:50 PM, `PLAY PASS: 2 pass, 0 fail` (H5 and the errors row; no result changed). MEASURED on H5's dark view, 960 by 540, room dark, flashlight off; before = the game of build 0f85955 (the row of the record until today):

| | before | now |
|---|---|---|
| mean brightness of 255 | 8.91 | 8.83 |
| size of the grain, of 255 (pixel against the mean of the 7 by 7 round it, where that mean is 4 to 32) | 4.42 | 3.22 |
| the same between the bands | 4.32 | 2.97 |
| share over 16 as drawn, in 100 | 14.42 | 12.65 |
| share over 16 with the grain averaged away, in 100 | 12.61 | 12.59 |
| what the grain adds to that share | 1.81 | 0.06 |
| points over 16 only by the grain, in 100 | 3.14 | 1.40 |
| the line's own number (grain averaged away, without the bars and the words), in 100; bar 5 | 12.42 | 12.41 |
| points at 0, 0, 0 between the bands | 360 | 0 |
| points at 0, 0, 0 in the whole picture (the bands the game draws above and below) | 136,590 | 136,102 |

What moved, in plain words: the grain is about a quarter smaller over the dark view and it no longer lifts dark parts over the mark of 16; no point between the bands is fully black; the line's own number did not move (it was made to leave the grain out). By eye on the brightened picture (sheet-grain-h5-p59.jpg, looked at three ways): the specks are finer and the darkest parts smoother; they are still there, and a player with a bright screen will still see them. The Quest setting was not run (by play-52's builder it keeps its bytes).

For your eye, not a failing line of mine: the bands the game draws above and below a hidden view are fully black on the desktop setting (136,102 points of 518,400, about 26 in 100 of the picture), now as before. play-52's "no pixel fully black" was counted by its builder over the 23 standing points, not from inside a hiding spot. Whether the look's rule "never fully black" is meant to hold for these bands is not mine to say.

## The lines from the hiding spots, desktop, game of build 88e4839 (H14 and H5; H2, H4, H9, H11 were in check-85)

| spot | row | before (game) | now | result |
|---|---|---|---|---|
| H14 | Statue 3 m | 149 by 17.6 (557bf1e) | 154 by 17.7 | PASS |
| H14 | Statue 6 m | 0 by 0 | 0 by 0 | FAIL, as before |
| H14 | Lamplighter 3 m / 6 m | 185 by 40.9 / 40 by 32.5 | 181 by 41.5 / 40 by 32.5 | PASS |
| H14 | Listener 3 m / 6 m | 150 by 41.8 / 22 by 34.7 | 150 by 41.9 / 23 by 33.9 | PASS |
| H5 | Statue 3 m | 165 by 25.4 (0f85955) | 162 by 25.1 | PASS |
| H5 | Statue 6 m | 7 by 24.3 | 7 by 24.1 | FAIL, as before |
| H5 | Lamplighter 3 m / 6 m | 141 by 40.6 / 28 by 37.2 | 144 by 40.1 / 29 by 36.4 | PASS |
| H5 | Listener 3 m / 6 m | 206 by 27.2 / 21 by 36.7 | 203 by 27.4 / 23 by 34.8 | PASS |

Runs: H14 11:56:26 AM to 12:02:38 PM `PLAY FAIL: 6 pass, 1 fail`; H5 12:04:50 to 12:07:52 PM `PLAY FAIL: 6 pass, 1 fail`.

Failing lines, word for word:
- FAIL hidesee/H14-6m (desktop): "H14, The crate the bronze came in (Shut in, sculpture): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". MEASURED: 0 squares; second answer FAIL.
- FAIL hidesee/H5-6m (desktop): "H5, Spray booth (Soft cover, workshop): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". MEASURED: 7 squares by 24.1; second answer FAIL.
Both failed before. One run each; these lines have no wait to lengthen; the same instant drawn twice differs in 0 squares (MEASURED), so it is the game's drawing and not a slow machine.

Finding 4 as it now stands (the five narrow spots, desktop, after play-52): no pass lost, none became wide. H2 Statue 27 by 17.3 (23 by 17.7); H4 27 by 19.3 (22 by 20.5), no longer under either of my two marks; H9 90 by 17.1 (90 by 17); H11 235 by 16.8 (229 by 16.6); H14 154 by 17.7 (149 by 17.6); the Listener from H2 47 by 17.3 (43 by 17.4), and at 6 m 32 by 16.3, PASS where it failed at 31 by 15.9 (the one line of mine that changed, told in check-85).

## Finding 15: the yellow square in the Workshop is gone on 88e4839

MEASURED on H5's dark view of the game of build 88e4839: no yellow point anywhere in the view; at the place of the square (504 to 514 across, 292 to 300 down) the colour is 2, 5, 12 of 255 where it was 77, 69, 22. In the lit view the same place went from 166, 140, 40 to 78, 62, 44. Why: UNKNOWN to me. STATED by the night builder in its commit a5de98c (night-35, on this build): the boxes of the things that make noise are left out. I did not test that this is the cause.
I told room builder C at 11:44 AM that the square was UNKNOWN on 88e4839. I have not written to it again (mail 236 gave leave for the three mails only). If you pass this on: the Workshop mark needs no answer from it any more; the Paintings mark (H20) stands until H20's line has run on 88e4839.

## players-eye.md, whole, attached again (89 lines, 35 findings in 8 groups)

Changed against the copy in kit/reviews/players-eye.md (which is the text I sent at 11:23 AM, MEASURED with cmp on the merged tree):
- 4: the desktop numbers on 88e4839 with the old ones in brackets; H4 on the desktop no longer narrow; the Listener 6 m from H2.
- 6: the red points in the Loading dock show with the flashlight off and on and with the creature left out; in Antiquities only with the flashlight on; where they are in the pictures and where the camera stood.
- 14: the grain after play-52, as above; picture sheet-grain-h5-p59.jpg.
- 15: the yellow square gone on 88e4839; the pale block in the Sculpture court is on the desktop too (brightest 128; Quest 161).
- 31: while a light rests the game's words are "E: light switch (the breaker is resting)".
- 33: the cameras' desktop numbers on the game of build 5d5c694.
- 34: two broad dark pillars in the Great Hall's picture on the desktop sheet; the mint-green shape in camera 9.
- Group 8, last bullet: play-49's fold moved nothing in cameras 2 and 9 on the desktop; Quest and the switches still UNKNOWN.

## The record (in this bundle)

600 lines: 576 PASS, 22 FAIL, 2 NOT TESTED. The 22: the Statue at 6 m from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings (20) and the Listener at 6 m from H22 on both (2). NOT TESTED: answers throw-not-taken on both settings. No row where the two answers differ.

## Running and next

Since 12:07:52 PM: from H1 on the desktop setting; then the other 17 spots; the whole hides kind on the desktop setting; cameras both; switches both; the faults J7 to J12 at the full look; prompts, stand-ins, dawn, answers both; catch desktop; the noise makers, the dock and the flow on both settings; catch Quest. H11 and H12 again when rooms-b-35 is on build. Step 5's pictures of parts 3 and 4 follow as their kinds come in on this game.

## UNKNOWN

- The Quest setting on 88e4839: nothing run yet.
- Whether the grain is still other in every picture (not measured again).
- Why the yellow square went.

## REQUEST lines

None.
