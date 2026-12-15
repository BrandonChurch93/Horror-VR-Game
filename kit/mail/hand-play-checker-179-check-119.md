# check-119: the other half of the blink for J7 and J12 on Quest, the aiming dot in my pictures, and where the fire panel stands (hand-play checker)

Sent 6:50 AM MT, Dec 15 (the time my clock printed). Every number below is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-119.bundle`: `origin/build..team/check`, 4 commits, tip a4d78a7, which holds build 6ef84d7 (merged with the trailer, never rebased; build was 6ef84d7 when I fetched at 6:50 AM MT). `git bundle verify` gave exit status 0. Each commit carries the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (counted with grep in each of the 4 commit messages: 4 times 1). It holds the three commits of check-118 that are not on build yet (be2a3a9, 3af34f1, ba0b3a2; they are in chain194) and one new one: a4d78a7, the merge of build 6ef84d7. Nothing else is new in it; if a bundle that only adds a merge is of no use to you, leave it out.
- Files against build 6ef84d7: tools/play-buttons.mjs, tools/play-eye.py. No game file.
- The record `out/play.json`: 794 lines, 718 PASS, 62 FAIL, 14 NOT TESTED (counted by python from the file at the tip): the same file as on build 6ef84d7 (git diff --quiet against origin/build gave 0). Failing by kind and setting: buttons desktop: 17; buttons quest: 17; hidesee desktop: 11; hidesee quest: 11; leaves desktop: 3; leaves quest: 3.
- The film's five hashes: READ from `out/determinism.json` at the tip, not run by me (`npm run determinism` NOT RUN by me): 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e; pass true; commit field 05cdc40; the file is the same as on build 6ef84d7 (git diff --quiet gave 0).
- Pictures: none. No result changed.
- `players-eye.md`: not sent again; its text did not change.

## Which game

The game built at my commit 3af34f1, which holds build 57a3e01. Build 6ef84d7 (merged at 6:34 AM MT as a4d78a7) differs from it in no game file, so the rows keep the name "game of build 57a3e01". For the fire panel only, see below.

## The other half of the blink, J7 and J12, Quest setting (your mail 405, point 3)

Looks with `--put 1.25`: J7 6:15:35 to 6:21:41 AM MT "PLAY FAIL: 1 pass, 3 fail"; J12 6:21:41 to 6:23:50 AM MT "PLAY FAIL: 1 pass, 1 fail"; errors of the runs none; game of build 57a3e01 (the rows of the record are of the game of build 08ce7c5).

On the Quest setting the half changes no answer and no number: every count is the same to the pixel in both halves.

| part | flashlight | the half of the record's row: the mark's mean colour, result at 1 m | the other half: the mark's mean colour, result at 1 m | found in which half |
|---|---|---|---|---|
| the door of the open case (J7) | off | dim (108.4, 5.6, 13.8): 0 of 11,727 own pixels over 12 of 255, FAIL | bright (253.4, 70.6, 41.1): 0 of 11,727, FAIL | in neither |
| the door of the open case (J7) | on | dim (108.4, 5.6, 13.8): 2,364 of 11,727 by 19.6, FAIL | bright (253.4, 70.6, 41.1): 2,364 of 11,727 by 19.6, FAIL | in neither |
| the key of the case door (J7) | off | dim (106.8, 5.6, 13.8): no pixel changes (0 of 26), FAIL | bright (249.7, 69.7, 40.7): no pixel changes (0 of 26), FAIL | in neither |
| the key of the case door (J7) | on | dim (120.3, 15.2, 18.3): 15 of 26 by 24.4, PASS | bright (253.0, 78.5, 45.9): 15 of 26 by 24.4, PASS | in both |
| the handle of the tap (J12) | off | bright (249.0, 71.0, 43.3): 2 of 200 by 13.8, FAIL | dim (108.0, 6.7, 15.6): 2 of 200 by 13.8, FAIL | in neither |
| the handle of the tap (J12) | on | bright (254.8, 80.3, 48.1): 156 of 200 by 67.8, PASS | dim (124.2, 17.1, 20.5): 156 of 200 by 67.8, PASS | in both |

From the fault's own stand the same in both halves: the door not made out; the key not made out (flashlight on: 19 of 40 pixels, 20 asked); the handle made out with the flashlight on only (140 of 175).

So for both settings together: for the door, the key and the handle the half of the blink changes no answer. With the flashlight off none of the three is found in either half; with it on the key and the handle are found in both and the door in neither. On the Quest setting the mark changes no pixel of a part at all between its two halves; on desktop it changes a few (door 12,121 and 12,193 own pixels, key 24 and 25, handle 186 and 184; whether the half or the newer game made these: UNKNOWN until try 2 on the game of build 57a3e01, which runs now).

### Every row, both halves (Quest)

- Quest, the door of the open case (J7-door), flashlight off, 1 m:
  the row of the record, the dim half: FAIL; game of build 08ce7c5; picture at 54.25 s of the night (1.5 s after the break at 52.75 s); the mark in it: 939 red pixels of mean 108.4, 5.6, 13.8; at 1 m 0 of 11727 own pixels over 12 of 255 by 0 in the mean (the part 5.1, behind it 8.7): NOT made out; from the stand 371 of 32908 by 12.6 (the mark there: 3862 red pixels of mean 108.6, 5.8, 14.2): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): FAIL; game of build 57a3e01; picture at 54.5 s of the night (1.75 s after the break at 52.75 s); the mark in it: 942 red pixels of mean 253.4, 70.6, 41.1; at 1 m 0 of 11727 own pixels over 12 of 255 by 0 in the mean (the part 5.1, behind it 8.7): NOT made out; from the stand 371 of 32908 by 12.6 (the mark there: 3908 red pixels of mean 252.4, 70.6, 41.5): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half no, in the bright half no
- Quest, the door of the open case (J7-door), flashlight on, 1 m:
  the row of the record, the dim half: FAIL; game of build 08ce7c5; picture at 54.75 s of the night (2 s after the break at 52.75 s); the mark in it: 939 red pixels of mean 108.4, 5.6, 13.8; at 1 m 2364 of 11727 own pixels over 12 of 255 by 19.6 in the mean (the part 10.8, behind it 17.3): NOT made out; from the stand 1099 of 32908 by 21.1 (the mark there: 3862 red pixels of mean 108.6, 5.8, 14.2): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): FAIL; game of build 57a3e01; picture at 55 s of the night (2.25 s after the break at 52.75 s); the mark in it: 942 red pixels of mean 253.4, 70.6, 41.1; at 1 m 2364 of 11727 own pixels over 12 of 255 by 19.6 in the mean (the part 10.8, behind it 17.3): NOT made out; from the stand 1099 of 32908 by 21.1 (the mark there: 3908 red pixels of mean 252.4, 70.6, 41.5): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half no, in the bright half no
- Quest, the key of the case door (J7-key), flashlight off, 1 m:
  the row of the record, the dim half: FAIL; game of build 08ce7c5; picture at 54.25 s of the night (1.5 s after the break at 52.75 s); the mark in it: 754 red pixels of mean 106.8, 5.6, 13.8; at 1 m 0 of 26 own pixels over 12 of 255 by 0 in the mean (the part None, behind it None): NOT made out; from the stand 0 of 40 by 0 (the mark there: 1088 red pixels of mean 108.5, 5.7, 14.0): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): FAIL; game of build 57a3e01; picture at 54.5 s of the night (1.75 s after the break at 52.75 s); the mark in it: 756 red pixels of mean 249.7, 69.7, 40.7; at 1 m 0 of 26 own pixels over 12 of 255 by 0 in the mean (the part None, behind it None): NOT made out; from the stand 0 of 40 by 0 (the mark there: 1118 red pixels of mean 250.3, 70.0, 41.1): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half no, in the bright half no
- Quest, the key of the case door (J7-key), flashlight on, 1 m:
  the row of the record, the dim half: PASS; game of build 08ce7c5; picture at 54.75 s of the night (2 s after the break at 52.75 s); the mark in it: 755 red pixels of mean 120.3, 15.2, 18.3; at 1 m 15 of 26 own pixels over 12 of 255 by 24.4 in the mean (the part 71, behind it 59.9): made out; from the stand 19 of 40 by 30.1 (the mark there: 1100 red pixels of mean 110.3, 7.0, 14.7): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the bright one (a look, no line): PASS; game of build 57a3e01; picture at 55 s of the night (2.25 s after the break at 52.75 s); the mark in it: 717 red pixels of mean 253.0, 78.5, 45.9; at 1 m 15 of 26 own pixels over 12 of 255 by 24.4 in the mean (the part 71, behind it 59.9): made out; from the stand 19 of 40 by 30.1 (the mark there: 1118 red pixels of mean 250.4, 71.4, 41.9): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the dim half yes, in the bright half yes

- Quest, the handle of the tap (J12-handle), flashlight off, 1 m:
  the row of the record, the bright half: FAIL; game of build 08ce7c5; picture at 34.5 s of the night (1.5 s after the break at 33 s); the mark in it: 476 red pixels of mean 249.0, 71.0, 43.3; at 1 m 2 of 200 own pixels over 12 of 255 by 13.8 in the mean (the part 6.4, behind it 12.1): NOT made out; from the stand 2 of 175 by 12.7 (the mark there: 416 red pixels of mean 254.8, 72.2, 43.5): NOT made out; drawn by the game True; fair True; tries 1
  the other half, the dim one (a look, no line): FAIL; game of build 57a3e01; picture at 34.75 s of the night (1.75 s after the break at 33 s); the mark in it: 474 red pixels of mean 108.0, 6.7, 15.6; at 1 m 2 of 200 own pixels over 12 of 255 by 13.8 in the mean (the part 6.4, behind it 12.1): NOT made out; from the stand 2 of 175 by 12.7 (the mark there: 416 red pixels of mean 110.1, 6.4, 15.2): NOT made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the bright half no, in the dim half no
- Quest, the handle of the tap (J12-handle), flashlight on, 1 m:
  the row of the record, the bright half: PASS; game of build 08ce7c5; picture at 35 s of the night (2 s after the break at 33 s); the mark in it: 433 red pixels of mean 254.8, 80.3, 48.1; at 1 m 156 of 200 own pixels over 12 of 255 by 67.8 in the mean (the part 50.2, behind it 98): made out; from the stand 140 of 175 by 70.6 (the mark there: 416 red pixels of mean 254.8, 80.4, 48.0): made out; drawn by the game True; fair True; tries 1
  the other half, the dim one (a look, no line): PASS; game of build 57a3e01; picture at 35.25 s of the night (2.25 s after the break at 33 s); the mark in it: 474 red pixels of mean 124.2, 17.1, 20.5; at 1 m 156 of 200 own pixels over 12 of 255 by 67.8 in the mean (the part 50.2, behind it 98): made out; from the stand 140 of 175 by 70.6 (the mark there: 416 red pixels of mean 124.0, 15.1, 19.1): made out; drawn by the game True; fair True; tries 1
  found at 1 m: in the bright half yes, in the dim half yes

## The aiming dot (your mail 416, point 3)

In one line: yes, the pictures of my check carry the game's aiming dot on both settings, and at 1 m it lies on the part the eyes are on.

MEASURED in my pictures (960 by 540): the dot is a pale block of 4 by 4 pixels in the middle of the picture (x 478 to 481, y 268 to 271), about 96 to 98 of 255 with the flashlight off where the pixels around it are 5 to 14. Both pictures of a pair carry it (with the part and with the part left out), so under the dot the part changes the picture less than beside it. My sheets have said so since the first buttons sheet ("the small pale point in the middle is the game's own aiming point"); what I had not measured is how much of a small part it covers. For each part: its own pixels, how many of them lie under the dot, and the difference under the dot and beside it:

Desktop, J6 and J11 (pictures of try 3, game of build 3d4b3ac):
- J11-restart, flashlight off: the middle 4 by 4 block 96.8 of 255 with the part, 97.7 without; around it 7.1 and 7.2; own pixels 15, of them under the block 11; difference under the block 1.0 in the mean (0 of 11 over 12), beside it 0.9 (0 of 4 over 12)
- J11-restart, flashlight on: the middle 4 by 4 block 131.8 of 255 with the part, 133.4 without; around it 71.9 and 71.9; own pixels 15, of them under the block 11; difference under the block 6.5 in the mean (2 of 11 over 12), beside it 5.8 (0 of 4 over 12)
- J6-enter, flashlight off: the middle 4 by 4 block 96.7 of 255 with the part, 97.8 without; around it 7.5 and 7.7; own pixels 27, of them under the block 10; difference under the block 1.2 in the mean (0 of 10 over 12), beside it 0.8 (0 of 17 over 12)
- J6-enter, flashlight on: the middle 4 by 4 block 160.1 of 255 with the part, 160.6 without; around it 123.8 and 125.2; own pixels 27, of them under the block 10; difference under the block 4.1 in the mean (0 of 10 over 12), beside it 10.0 (5 of 17 over 12)
- J6-key1, flashlight off: the middle 4 by 4 block 97.0 of 255 with the part, 98.1 without; around it 6.7 and 7.0; own pixels 18, of them under the block 5; difference under the block 1.3 in the mean (0 of 5 over 12), beside it 1.1 (0 of 13 over 12)
- J6-key1, flashlight on: the middle 4 by 4 block 168.0 of 255 with the part, 166.8 without; around it 125.3 and 126.5; own pixels 18, of them under the block 5; difference under the block 3.4 in the mean (0 of 5 over 12), beside it 13.6 (6 of 13 over 12)
- J6-key5, flashlight off: the middle 4 by 4 block 96.4 of 255 with the part, 97.4 without; around it 6.7 and 6.9; own pixels 31, of them under the block 12; difference under the block 1.1 in the mean (0 of 12 over 12), beside it 0.9 (0 of 19 over 12)
- J6-key5, flashlight on: the middle 4 by 4 block 164.6 of 255 with the part, 160.6 without; around it 121.9 and 122.5; own pixels 31, of them under the block 12; difference under the block 4.8 in the mean (0 of 12 over 12), beside it 10.6 (5 of 19 over 12)
- J6-key9, flashlight off: the middle 4 by 4 block 96.2 of 255 with the part, 97.2 without; around it 7.0 and 7.2; own pixels 22, of them under the block 6; difference under the block 1.3 in the mean (0 of 6 over 12), beside it 0.9 (0 of 16 over 12)
- J6-key9, flashlight on: the middle 4 by 4 block 159.2 of 255 with the part, 162.1 without; around it 123.0 and 125.1; own pixels 22, of them under the block 6; difference under the block 7.2 in the mean (1 of 6 over 12), beside it 12.4 (7 of 16 over 12)

Quest, J6 and J11 (pictures of try 2, game of build 08ce7c5):
- J11-restart, flashlight off: the middle 4 by 4 block 96.3 of 255 with the part, 97.0 without; around it 7.1 and 7.1; own pixels 18, of them under the block 12; difference under the block 0.7 in the mean (0 of 12 over 12), beside it 0.5 (0 of 6 over 12)
- J11-restart, flashlight on: the middle 4 by 4 block 130.5 of 255 with the part, 132.8 without; around it 71.4 and 71.3; own pixels 18, of them under the block 12; difference under the block 7.5 in the mean (4 of 12 over 12), beside it 5.3 (1 of 6 over 12)
- J6-enter, flashlight off: the middle 4 by 4 block 96.3 of 255 with the part, 97.0 without; around it 6.9 and 7.1; own pixels 29, of them under the block 11; difference under the block 0.6 in the mean (0 of 11 over 12), beside it 0.8 (0 of 18 over 12)
- J6-enter, flashlight on: the middle 4 by 4 block 158.2 of 255 with the part, 159.1 without; around it 121.2 and 123.1; own pixels 29, of them under the block 11; difference under the block 5.1 in the mean (1 of 11 over 12), beside it 12.2 (6 of 18 over 12)
- J6-key1, flashlight off: the middle 4 by 4 block 96.3 of 255 with the part, 97.1 without; around it 7.0 and 7.2; own pixels 22, of them under the block 6; difference under the block 0.7 in the mean (0 of 6 over 12), beside it 0.9 (0 of 16 over 12)
- J6-key1, flashlight on: the middle 4 by 4 block 167.4 of 255 with the part, 166.1 without; around it 122.9 and 124.6; own pixels 22, of them under the block 6; difference under the block 3.4 in the mean (0 of 6 over 12), beside it 14.9 (6 of 16 over 12)
- J6-key5, flashlight off: the middle 4 by 4 block 96.3 of 255 with the part, 96.9 without; around it 7.0 and 7.2; own pixels 33, of them under the block 13; difference under the block 0.6 in the mean (0 of 13 over 12), beside it 0.7 (0 of 20 over 12)
- J6-key5, flashlight on: the middle 4 by 4 block 164.0 of 255 with the part, 159.6 without; around it 119.1 and 120.2; own pixels 33, of them under the block 13; difference under the block 5.0 in the mean (0 of 13 over 12), beside it 12.8 (6 of 20 over 12)
- J6-key9, flashlight off: the middle 4 by 4 block 96.2 of 255 with the part, 96.9 without; around it 7.0 and 7.2; own pixels 24, of them under the block 8; difference under the block 0.7 in the mean (0 of 8 over 12), beside it 0.7 (0 of 16 over 12)
- J6-key9, flashlight on: the middle 4 by 4 block 156.9 of 255 with the part, 160.6 without; around it 119.7 and 122.4; own pixels 24, of them under the block 8; difference under the block 7.9 in the mean (2 of 8 over 12), beside it 16.1 (8 of 16 over 12)

Desktop, J7 and J12 (pictures of the record's rows, game of build 08ce7c5):
- J7-door, flashlight off: the middle 4 by 4 block 96.5 of 255 with the part, 96.7 without; around it 5.2 and 5.6; own pixels 12121, of them under the block 11; difference under the block 0.3 in the mean (0 of 11 over 12), beside it 0.4 (0 of 12110 over 12)
- J7-door, flashlight on: the middle 4 by 4 block 107.0 of 255 with the part, 109.9 without; around it 17.6 and 27.1; own pixels 12121, of them under the block 11; difference under the block 5.5 in the mean (1 of 11 over 12), beside it 9.6 (3134 of 12110 over 12)
- J7-key, flashlight off: the middle 4 by 4 block 96.6 of 255 with the part, 96.6 without; around it 5.6 and 5.6; own pixels 24, of them under the block 9; difference under the block 0.0 in the mean (0 of 9 over 12), beside it 0.1 (0 of 15 over 12)
- J7-key, flashlight on: the middle 4 by 4 block 108.1 of 255 with the part, 108.7 without; around it 27.6 and 25.7; own pixels 24, of them under the block 9; difference under the block 8.4 in the mean (2 of 9 over 12), beside it 23.9 (13 of 15 over 12)
- J12-handle, flashlight off: the middle 4 by 4 block 97.2 of 255 with the part, 98.5 without; around it 12.0 and 13.9; own pixels 186, of them under the block 1; difference under the block 2.1 in the mean (0 of 1 over 12), beside it 1.6 (2 of 185 over 12)
- J12-handle, flashlight on: the middle 4 by 4 block 124.4 of 255 with the part, 125.3 without; around it 69.4 and 88.7; own pixels 186, of them under the block 1; difference under the block 2.1 in the mean (0 of 1 over 12), beside it 53.1 (147 of 185 over 12)

Quest, J7 and J12 (pictures of the record's rows, game of build 08ce7c5):
- J12-handle, flashlight off: the middle 4 by 4 block 96.6 of 255 with the part, 97.8 without; around it 11.7 and 13.7; own pixels 200, of them under the block 0; difference under the block 0.0 in the mean (0 of 0 over 12), beside it 1.5 (2 of 200 over 12)
- J12-handle, flashlight on: the middle 4 by 4 block 119.6 of 255 with the part, 119.8 without; around it 61.1 and 82.2; own pixels 200, of them under the block 0; difference under the block 0.0 in the mean (0 of 0 over 12), beside it 54.5 (156 of 200 over 12)
- J7-door, flashlight off: the middle 4 by 4 block 96.1 of 255 with the part, 96.4 without; around it 5.3 and 5.7; own pixels 11727, of them under the block 13; difference under the block 0.4 in the mean (0 of 13 over 12), beside it 0.4 (0 of 11714 over 12)
- J7-door, flashlight on: the middle 4 by 4 block 104.3 of 255 with the part, 108.1 without; around it 15.4 and 25.3; own pixels 11727, of them under the block 13; difference under the block 5.8 in the mean (1 of 13 over 12), beside it 8.9 (2363 of 11714 over 12)
- J7-key, flashlight off: the middle 4 by 4 block 96.3 of 255 with the part, 96.2 without; around it 5.4 and 5.4; own pixels 26, of them under the block 11; difference under the block 0.1 in the mean (0 of 11 over 12), beside it 0.0 (0 of 15 over 12)
- J7-key, flashlight on: the middle 4 by 4 block 105.9 of 255 with the part, 106.2 without; around it 25.7 and 23.7; own pixels 26, of them under the block 11; difference under the block 6.9 in the mean (2 of 11 over 12), beside it 23.7 (13 of 15 over 12)

What follows from the numbers, and what does not:

- A key of the reset panel or the restart button has 15 to 33 own pixels at 1 m, and 5 to 13 of them lie under the dot; there the difference is 3 to 8 of 255 in the mean with the flashlight on, where beside the dot it is 5 to 16. So room builder B's statement holds in my pictures for the four keys: the dot covers about a third of a key and the difference under it is smaller than beside it. On the restart button it covers 11 of 15 (desktop) and 12 of 18 (Quest) pixels, and there the difference is small under it and beside it alike (6.5 and 7.5 under it, 5.8 and 5.3 beside it).
- It is not the dot alone that fails those rows: beside the dot too, fewer than half of the pixels are over 12 of 255 on nine of the ten flashlight-on rows (desktop 6 of 13, 5 of 19, 7 of 16, 5 of 17, 0 of 4; Quest 6 of 16, 6 of 20, 6 of 18, 1 of 6); only the key "9" on Quest has half of them beside the dot (8 of 16).
- The dot is what a player on a flat screen sees on the part he looks at, so my lines leave it in; I change nothing in the check, as you say. Whether a headset shows the dot: UNKNOWN.
- For the two buttons of the fire panel the numbers of the dot come with their rows.

## The fire panel (J10): which tree, and where it stands

- The tree: play-65's tip 1b03491 (build 57a3e01 and the fold), fetched from your bundle `play-65.bundle` into a ref of my own clone only, built in a work tree beside my clone; my branch does not hold it. Every J10 number I send later names 1b03491 as the game measured.
- Taken there as looks, nothing in the record: desktop, the clock stopped 1 s after the break, with the view from inside H21 (6:24:05 to 6:32:46 AM MT); desktop, 1.25 s, the other half (6:32:46 to 6:39:28 AM MT); Quest, 1 s with the view from inside H21 (6:39:28 to 6:44:32 AM MT); Quest, 1.25 s (6:44:32 to 6:48:33 AM MT). Errors of the four runs: none. Each look gives both buttons at 1 m and from the fault's own stand, flashlight off and on.
- As you say, I send the rows only after your tip that chain194 has pushed. Then I merge build, build the game again, run the two recorded runs of J10 on build itself (desktop and Quest, about 13 minutes together, an estimate) so that the record's rows are of a build, and send them with the looks of both halves, the view from inside H21, the dot, the plain word on the player who walks up with the flashlight on, and the sheets. If chain194 does not push the fold, the looks are dropped.
- The rows are taken before the piece that makes the two buttons cast a shadow again (the size 0.03 m to 0.02 m): the game of 1b03491 has 0.03. I say so in the rows.

## What runs now

One check at a time, on the game of build 57a3e01: try 2 of the eight failing rows of J7 and J12 runs since 6:48:43 AM MT (J7 on desktop first), then their try 3, desktop then Quest. When your tip comes: the fire panel first (merge, build, the two recorded runs, the mail). After that the list of the standing order (hidesee, hides, faults, switches, stand-ins, dawn, answers, catch, flow, armour, antiquities, hidden, hideview, lean, cameras, leaves). Try 3 of J6 and J11 on Quest I leave until rooms-b-43 is on build, as you offer: the rows are then taken again on the new shapes with their own three tries. J1's lever when R356 is on build.

## UNKNOWN

- Slow machine or real fault for the ten Quest rows of J6 and J11: two tries with the same numbers; the third is left until the new shapes are on build, so by my rule the word stays UNKNOWN for the old shapes.
- Slow machine or real fault for the eight rows of J7 and J12: UNKNOWN until their tries 2 and 3 end.
- Whether play-64 or rooms-b-42 changed any number of the rows of J7 and J12 in their own half: UNKNOWN until try 2 on the game of build 57a3e01.
- Whether a headset shows the aiming dot: UNKNOWN.
- What a headset shows at all: UNKNOWN; all of this is software drawing in a browser without a display, 960 by 540.

## REQUEST

None.
