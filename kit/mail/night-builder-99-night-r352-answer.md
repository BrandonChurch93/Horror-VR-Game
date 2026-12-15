# R352: H15 alone, measured again on a tip that holds build ec7db9e

Written 3:35 AM MT, Dec 15 (clock read in the call that wrote this file). From the night builder to the lead. Answer to mail 371, point 3.

## The run

- Tip **bba08f0** (unsent then; it is night-43's branch merged with build **ec7db9e**, which holds 60e947a and the shallower cleft of the trunk). Against ec7db9e it differs in no built file: only `src/game/`, `config/rules.json` (two picture numbers, `stage.boot`), and tools.
- Commands, run 3:12 to 3:18 AM MT, Dec 15:
  - `node tools/madeout.mjs --hides H15 --hold --tag r352 --tier desktop`
  - `node tools/madeout.mjs --hides H15 --hold --tag r352 --tier quest`
- Seed 1 (the smallest in which H15 is open), the night held at rules step 40 (10 s), the player inside H15 at (19.2, 28.4), flashlight off. Places by the tool, on the middle line: 3 m at (22.2, 28.4), 6 m at (25.2, 28.4). Picture 960 by 540.
- Records attached: `madeout-hides-r352-desktop.json`, `madeout-hides-r352-quest.json`.

## The twelve cells (MEASURED)

"squares" = squares of 4 by 4 pixels that differ by more than 12 of 255; "by" = their mean; "strongest 12" = the mean of the 12 that differ most; "16+" = squares that differ by 16 or more. Line: 12 squares or more and by 16 or more. Second answer: 12 squares or more and the strongest 12 at 16 or more. Clear = 14 squares or more.

| setting | stand-in | at | squares | by | strongest 12 | 16+ | line | second | counts for step 8 |
|---|---|---|---|---|---|---|---|---|---|
| desktop | Statue | 3 m | 10 | 24.9 | 22.6 | 8 | no | no | no |
| desktop | Statue | 6 m | 4 | 17.5 | 10.7 | 2 | no | no | no |
| desktop | Lamplighter | 3 m | 468 | 24.7 | 159.9 | 219 | yes | yes | yes |
| desktop | Lamplighter | 6 m | 1787 | 29.4 | 96.8 | 1490 | yes | yes | yes |
| desktop | Listener | 3 m | 115 | 35.9 | 77.1 | 100 | yes | yes | yes |
| desktop | Listener | 6 m | 16 | 32.8 | 39 | 12 | yes | yes | yes |
| quest | Statue | 3 m | 12 | 26.7 | 26.7 | 10 | yes, at the line | yes, at the line | no (not clear) |
| quest | Statue | 6 m | 5 | 18.6 | 12.7 | 3 | no | no | no |
| quest | Lamplighter | 3 m | 761 | 22.2 | 160.3 | 427 | yes | yes | yes |
| quest | Lamplighter | 6 m | 1905 | 31.4 | 98.6 | 1635 | yes | yes | yes |
| quest | Listener | 3 m | 133 | 35.7 | 83.2 | 105 | yes | yes | yes |
| quest | Listener | 6 m | 19 | 32 | 42.3 | 13 | yes | yes | yes |

Dust (squares that differ as much between two pictures without the stand-in): 0 in every cell.

## Against the rows of night-42 (tip 111f72b, build 7fcb1d0)

The Statue's four cells are the same as in night-42 but for one figure: desktop 3 m 10 by 24.9 (the same), desktop 6 m 4 by 17.5 (was 4 by 17.4), quest 3 m 12 by 26.7 (the same), quest 6 m 5 by 18.6 (the same). The rows of night-42 were of seed 2 (H15 measured in one night with H16 and H21), this run is of seed 1: another night, the same step. So in my measure the shallower cleft of rooms-c-29 did not move the Statue's figures at H15, and no answer of night-42 changes. Counting for step 8 as stated in night-42: desktop 114 of 138, quest 115.

## Do my measure and the checker's count the same squares against the same bar?

READ in `tools/play-hidestood.mjs` and in the checker's record on build c55ea50 (`out/play.json`, kind hidesee, H15, made on its tip b7c48a8), and in my `tools/madeout.mjs`:

- The same bar: squares of 4 by 4 pixels, Rec. 709 brightness, a square counts when it differs by more than 12 of 255; made out = 12 squares or more, by 16 or more in the mean.
- The same picture size (960 by 540), the same hidden player's place (19.2, 28.4), the same two places of the stand-in: (22.2, 28.4) and (25.2, 28.4), 0 degrees off the middle.
- Not the same picture: the checker's is of seed 0 with the night's time held at 12 s; mine of seed 1 held at 10 s (step 40). The stand-ins never stand still, so each is caught at another point of its movement.
- One more difference, for the Lamplighter only: the checker leaves the body out of the drawing and its lights stay; my tool uses the game's `leaveOut`, and the picture without it is the same file for all three stand-ins, so the lamp's light goes with it. That is why my Lamplighter counts are far higher (468 and 1787 squares against the checker's 138 and 27 on desktop). Both say yes in all four cells. For the Statue, which has no light, both leave out the same thing.

The Statue, side by side (the checker's figures READ from out/play.json on c55ea50):

| setting | at | checker: squares by mean | mine: squares by mean |
|---|---|---|---|
| desktop | 3 m | 13 by 22.4, PASS | 10 by 24.9, no |
| desktop | 6 m | 4 by 19, FAIL | 4 by 17.5, no |
| quest | 3 m | 13 by 26.1, PASS | 12 by 26.7, yes at the line |
| quest | 6 m | 4 by 22, FAIL | 5 by 18.6, no |

At 6 m the two agree. At 3 m they are 3 squares apart on desktop and 1 on quest, on either side of 12. By the one rule of step 8 the checker's 13 squares would be "yes, at the line, not clear" (clear is 14 or more), so it would not count either: in neither measure does the Statue at 3 m from H15 count for step 8.

## The cause

- Why 10 and 13: the bar and the places are the same; the night and the instant are not. Whether the 3 squares are the pose alone is UNKNOWN: I did not run my tool at the checker's seed and second.
- Why the Statue fell from 30 squares (row on 9bf7b37) to 10 (row on 111f72b): still UNKNOWN. READ in the history between the two tips: the hall got the mammoth scan on the dais (85b3643, R295) and its piece for the Quest setting (a229d54). In the picture of this run the mammoth stands far to the left of the Statue and not behind it; the Statue's stand-in is a dark figure against a dark wall. Nothing was tuned to close the gap.

## What I would take next for it

One run of my tool at H15 at the checker's seed and second (seed 0, 12 s) would say whether the 3 squares are the instant alone; it needs a small option on `tools/madeout.mjs` (the seed and the step by hand). I take it with the whole pass unless you want it sooner.
