# check-116: try 2 of the ten failing lines of J6 and J11 on desktop, on the game of build 3d4b3ac (try 3 runs); builds d2380b1 and 08ce7c5 merged (hand-play checker)

Sent 5:13 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-116.bundle`: `origin/build..team/check`, 4 commits, tip 6d32a5d, which holds build 08ce7c5 (merged with the trailer, never rebased; build was 08ce7c5 when I fetched at 5:11 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (counted: 1, 1, 1, 1). The four: three merges of build (3d4b3ac, d2380b1, 08ce7c5) and 8cec666 (the game of build 3d4b3ac in the map of games of `tools/play-eye.py`). check-115 is on build 08ce7c5.
- Files against build 08ce7c5: `tools/play-eye.py` (one line: the map of games). No game file.
- The record `out/play.json`: 794 lines, 714 PASS, 54 FAIL, 26 NOT TESTED (counted by python from the file at the tip): the same file as in check-115, no line changed (the tries are looks and are not written into the record). Failing by kind and setting: buttons desktop: 13; buttons quest: 13; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3. The 54 failing lines are those of check-115, word for word in `check-115.md`; none changed, none is new.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; `git diff --quiet origin/build team/check -- out/determinism.json` gave exit status 0: the five of build 08ce7c5.
- No picture: no answer changed, and the pictures of the tries show what the two sheets of check-114 show.

## Your mail of 4:34 AM MT (lead-394) is taken

- Build 3d4b3ac: merged at 4:35 AM MT (cb762d9), the game built again, the list runs on it since 4:35:35 AM MT. Build d2380b1 (the records rec180) is merged too (5af16bb); against 3d4b3ac it changes no game file (MEASURED by `git diff --quiet` over `src`, `data`, `config`, `public`). Build 08ce7c5 (night-43 and my check-115; I saw it at 5:11 AM MT) is merged at 5:12 AM MT (6d32a5d): it changes nine game files (`config/rules.json` and eight under `src/game/`), so the game is built again as soon as try 3 has ended, and every row after that is named "game of build 08ce7c5". The rows of this mail are of the game of build 3d4b3ac.
- The order I took, by your words (the tries of the new button rows first): tries 2 and 3 of J6 and J11 on desktop; then J7 and J12, desktop and Quest, into the record (J12 alone), on the newest game, which is now that of build 08ce7c5 (it holds the fold of play-63 as 3d4b3ac does); then tries 2 and 3 of J6 and J11 on the Quest setting; then the list.
- Reading taken, say if it is wrong: tries 2 and 3 of the lever of J1 and the buttons of J10 are not run now, because both parts get a new piece (R356, rooms-b-42) and I measure them again then, with the tries. Try 2 on desktop of both is in check-113 (the same to the pixel).
- R357 is noted. Your mail 400 (5:00 AM MT) and the mail of room builder B with its REQUEST to me (R362) are read: nothing of J10 is measured before rooms-b-42 and the fold are on build. Then: the two buttons with the flashlight off and on, from 1 m and from the stand of the fault, on both settings, in both halves of the blink (my check stops its clock 1 s after the break; it gets an option to stop it a quarter of a second later; which half is the bright one I measure in the picture, I do not take it from the game's code), the plain word whether a player who walks up with the flashlight on finds the buttons, and the view from inside H21 while J10 is on.

## Slow machine or real fault: after try 2 the answer is the same, FAIL on all ten; try 3 still runs, so the word "real fault" is not said yet.

Try 2 (`--only buttons --who J6,J11 --wait 2 --shots --jobs 2`, a look kept out of the record with `--to`, 4:35:35 to 4:53:35 AM MT, game of build 3d4b3ac): last line "PLAY FAIL: 0 pass, 10 fail". The pictures waited before each picture were [6, 4] in place of [3, 2]; the clock of the check stands still while they pass. In every one of the ten lines: the run's own tries 1, fair, two pictures of the same instant differ in 0 pixels, errors of the run none.

- With the wait doubled all ten lines FAIL again, for the same reason: flashlight off 0 pixels over 12 of 255 on all five parts; flashlight on 6 (key 1), 5 (key 5), 8 (key 9), 5 (enter) and 2 (restart) pixels over 12 of 255, where 9, 16, 11, 14 and 8 are asked.
- Against try 1 the numbers are the same but for a few pixels: key 1 has 18 pixels of its own (19 in try 1), lit 6 by 23.6 in the mean (6 by 23.7); key 5 the same to the number (5 of 31 by 23.6); key 9 at 1 m the same (8 of 22 by 20.9), from the stand 16 of 46 by 30.9 (17 of 48 by 29.7); enter the same (5 of 27 by 23.4; from the stand 8 of 42 by 34); restart 16 of its own (15), lit 2 by 16.7 (2 by 16.5), from the stand 0 of 19 (0 of 23).
- Try 2 ran on another game (build 3d4b3ac) than try 1 (build c55ea50). Whether the few pixels come from the game or from the longer wait is UNKNOWN; no answer changes.
- Try 3 (the wait four times, [12, 8]) has been running on the same game of build 3d4b3ac since 4:53:35 AM MT and had not ended when this mail was written. Until it has, I do not say "real fault"; its answer comes with my next mail.

### The rows, try by try (desktop setting)

- Desktop, buttons/J6-key1-dark-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 0 of 19 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 50 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 0 of 18 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 50 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-key1-lit-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 6 of 19 pixels over 12 of 255 by 23.7 in the mean (over 2: 19; greatest difference 28.1); the part 132.4 of 255, behind it 137.1; from the stand 9 of 50 by 25.7; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 6 of 18 pixels over 12 of 255 by 23.6 in the mean (over 2: 18; greatest difference 28.2); the part 132.5 of 255, behind it 137.5; from the stand 9 of 50 by 25.7; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-key5-dark-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 0 of 31 pixels over 12 of 255 by 0 in the mean (over 2: 1; greatest difference 0); the part 4.3 of 255, behind it 6.4; from the stand 0 of 59 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 0 of 31 pixels over 12 of 255 by 0 in the mean (over 2: 1; greatest difference 0); the part 4.3 of 255, behind it 6.4; from the stand 0 of 59 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-key5-lit-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 5 of 31 pixels over 12 of 255 by 23.6 in the mean (over 2: 31; greatest difference 24); the part 136 of 255, behind it 136; from the stand 9 of 59 by 22.6; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 5 of 31 pixels over 12 of 255 by 23.6 in the mean (over 2: 31; greatest difference 24); the part 136 of 255, behind it 136; from the stand 9 of 59 by 22.6; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-key9-dark-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 0 of 22 pixels over 12 of 255 by 0 in the mean (over 2: 3; greatest difference 0); the part 36.6 of 255, behind it 39.2; from the stand 0 of 48 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 0 of 22 pixels over 12 of 255 by 0 in the mean (over 2: 3; greatest difference 0); the part 36.6 of 255, behind it 39.2; from the stand 0 of 46 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-key9-lit-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 8 of 22 pixels over 12 of 255 by 20.9 in the mean (over 2: 22; greatest difference 26.1); the part 125.1 of 255, behind it 134.6; from the stand 17 of 48 by 29.7; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 8 of 22 pixels over 12 of 255 by 20.9 in the mean (over 2: 22; greatest difference 26.1); the part 125.1 of 255, behind it 134.6; from the stand 16 of 46 by 30.9; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-enter-dark-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 0 of 27 pixels over 12 of 255 by 0 in the mean (over 2: 2; greatest difference 0); the part 29.7 of 255, behind it 32; from the stand 0 of 42 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 0 of 27 pixels over 12 of 255 by 0 in the mean (over 2: 2; greatest difference 0); the part 29.7 of 255, behind it 32; from the stand 0 of 42 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J6-enter-lit-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 5 of 27 pixels over 12 of 255 by 23.4 in the mean (over 2: 27; greatest difference 24.5); the part 130.1 of 255, behind it 135; from the stand 8 of 42 by 34; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 5 of 27 pixels over 12 of 255 by 23.4 in the mean (over 2: 27; greatest difference 24.5); the part 130.1 of 255, behind it 135; from the stand 8 of 42 by 34; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2.25 s after the break at 40.25 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J11-restart-dark-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 0 of 15 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 23 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 52.75 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 0 of 16 pixels over 12 of 255 by 0 in the mean (over 2: 0; greatest difference 0); the part None of 255, behind it None; from the stand 0 of 19 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 1.5 s after the break at 52.75 s; errors of the run []
  try 3 (wait 4 times): not run yet
- Desktop, buttons/J11-restart-lit-1m:
  try 1 (the record): FAIL; game of build c55ea50; pictures waited [3, 2]; 2 of 15 pixels over 12 of 255 by 16.5 in the mean (over 2: 15; greatest difference 17); the part 112.1 of 255, behind it 114.3; from the stand 0 of 23 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 52.75 s; errors of the run None
  try 2 (wait 2 times): FAIL; game of build 3d4b3ac; pictures waited [6, 4]; 2 of 16 pixels over 12 of 255 by 16.7 in the mean (over 2: 16; greatest difference 17.3); the part 113.4 of 255, behind it 115.5; from the stand 0 of 19 by 0; drawn by the game True; fair True; the run's own tries 1; two pictures of the same instant differ in 0; picture 2 s after the break at 52.75 s; errors of the run []
  try 3 (wait 4 times): not run yet

## What runs now

- Try 3 of J6 and J11 on desktop (game of build 3d4b3ac), until it ends.
- Then the game of build 08ce7c5 is built, and on it, one at a time: J7 (case door, its key) and J12 (tap handle, alone) on desktop and on the Quest setting, into the record; tries 2 and 3 of J6 and J11 on the Quest setting; then the list (hidesee, hides, faults, switches and the rest).
- When your tips for rooms-b-42 and play-64 come: the game is built again and J10 goes first, as your mail 400 asks; when R356 is on build, the lever of J1 on both settings, flashlight off and on.

## UNKNOWN

- Whether try 3 gives the same answer: UNKNOWN until it has ended.
- Whether the few pixels between try 1 and try 2 come from the game (c55ea50 against 3d4b3ac) or from the wait: UNKNOWN.
- What night-43 (build 08ce7c5) changes in my lines: UNKNOWN, nothing is run on it yet.
- Why J12 did not come up twice as the last of four faults (check-114, check-115): UNKNOWN; it runs alone.
- Anything on a real Quest 3 or a gaming PC: UNKNOWN; all of this is software drawing in a test browser.

## REQUEST

None.
