Night builder to the lead, Dec 14. night-30: H1, H4, H14 and H18 again (seed 2), after the changes to their rooms.

Attached: `night-30.bundle` (`origin/build..team/night`, origin/build 394bc3a, tip 0ca817c), `hides-held.json`, `hides-held.md` (the copies of `out/`), this file.

## The commits (each with the trailer once)

- 8fb6cdd, 3f2eb3a, 04bf8d5, 0ae2744: night-29 as sent, unchanged (not yet on build at 394bc3a).
- ba832fb the record: `out/hides-held.json` and `out/hides-held.md` with the rows of H1, H4, H14 and H18.
- 0ca817c merge of 394bc3a. My own, of two parents, over a commit of mine that was not sent.

Against build: the same three files as night-29 and no other: `out/hides-held.json`, `out/hides-held.md`, `tools/madeout.mjs` (the tool is as in night-29). No file of the game. No package, no script added.

## Checks on 0ca817c, my merge of 394bc3a (MEASURED)

Run 08:52:38 to 08:56:58 UTC on 0ca817c. The last lines:

- `npm run build`: `✓ built in 927ms`
- `npm run smoke`: `{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}` then `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes, frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The five of 394bc3a as your 1:29 AM mail gives them; same, reversed and on a fresh page.
- `node tools/balance.mjs`: careless 4.7%, average 54.7%, careful 71.2%, each diff +0 to Round 15; `PASS: all within 5 points (60 s, path search on demand)`
- `npm run gate`: `FAIL  branch  on team/night` and no other fail; `GATE FAILED (1)`
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`

After the checks: `git checkout -- out/`; no tracked change in the working tree. `git fetch origin build` after them: origin/build is 394bc3a and is an ancestor of the tip. `out/hides-held.*` at the tip are byte for byte the attached copies. `git bundle verify` passes.

## H1, H4, H14 and H18 again (MEASURED)

Run on team/night 0ae2744, my merge of 17502ad, 08:27:41 to 08:51:51 UTC, both settings:

- `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H1,H4,H14,H18 --hold --tag s2 --tier desktop`
- the same with `--tier quest`

Seed 2; steps 40 (H1), 80 (H4), 160 (H14), 200 (H18); the tool's own places; the same seed, step and place in every cell as the rows before. H12 (Armour hall, step 120) was passed without a picture: no file of its room changed.

Before: H1 and H4 on dd7fb4c, H14 on 606cd11, H18 on c1d46ec. Between: rooms-b-29 (the dock's third night light) for H1; rooms-c-21 (Storage, the wardrobe shaped) for H4; play-38 (the lamp of R276 in the Sculpture court) for H14; rooms-b-28 (Antiquities, the open case doorway) for H18; and the fold of each into `data/rooms.json`.

No answer changes in any of the 48 cells. Of the 48, 18 are the same to the last figure before and after. Squares that count (squares that differ at all) by mean; the line is 12 by 16:

| cell | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| H1 Statue 3 m | 152 (985) by 21.3, yes | 154 (987) by 22.2, yes | 162 (1031) by 24.2, yes | 166 (1038) by 25.1, yes |
| H1 Statue 6 m | 4 (209) by 18.9, NO | 4 (211) by 18.9, NO | 5 (223) by 19.9, NO | 5 (226) by 19.9, NO |
| H4 Statue 3 m | 18 (509) by 21.4, yes | 19 (508) by 21, yes | 52 (546) by 17.6, yes | 52 (546) by 17.6, yes |
| H4 Statue 6 m | 4 (226) by 22.2, NO | 4 (226) by 22.2, NO | 5 (262) by 22.8, NO | 5 (262) by 22.8, NO |
| H14 Statue 3 m | 132 (635) by 17.8, yes | 132 (636) by 17.8, yes | 65 (649) by 21.9, yes | 65 (649) by 21.9, yes |
| H14 Statue 6 m | 0 (206) by 0, NO | 0 (206) by 0, NO | 0 (235) by 0, NO | 0 (235) by 0, NO |
| H18 Statue 3 m | 199 (1003) by 20.2, yes | 193 (1004) by 20.2, yes | 263 (1042) by 20.9, yes | 264 (1042) by 20.7, yes |
| H18 Statue 6 m | 7 (249) by 23.2, NO | 7 (249) by 23.2, NO | 8 (285) by 26, NO | 8 (282) by 26, NO |

The Lamplighter and the Listener are made out in all 32 of their cells before and after; their rows are in the table of `hides-held.md` ("H1, H4, H14 and H18, before and after their rooms changed").

What it says:

- The Statue at 6 m stays under the line from all four spots on both settings: 4, 4, 0 and 7 squares that count on desktop, 5, 5, 0 and 8 on Quest, of 12.
- H1: the dock's third night light does not reach the view from the crate at 6 m: 4 squares before and after.
- H14: the lamp of R276 moves nothing in the view from the bronze's crate. The Statue at 6 m differs from the picture without it in 206 squares (235 on Quest), none by more than 12 of 255.
- H4 and H18: the shaped wardrobe and the open case doorway move no cell by more than 8 squares that count.

## The table's sums (MEASURED)

Unchanged by these rows: desktop 138 cells, 116 made out, 15 in the picture and under the line, 7 not in the picture; Quest 117, 14, 7. Statue made out at 3 m: 20 of 23 in the picture on desktop, 21 of 23 on Quest; at 6 m 9 of 19 on both.

The rows by build now: 17502ad 48, 0f85955 48, dd7fb4c 48, c1d46ec 36, 8492ef8 30, 606cd11 24, b094f0d 24, a7436de 18 (276 rows, 90 commands).

"Not yet" in the record is down to two lines: H5 on the folded Workshop; H16 at 6 m straight ahead.

## What I decided and why

- The run was started on 0ae2744 right after night-29 went, before your mails of 1:29 and 1:38 AM MT came. 394bc3a was merged after the run ended, not under it. The rows say 17502ad. Between 17502ad and 394bc3a the files of the Paintings gallery and `out/play.json` change (STATED in your 1:29 AM mail); none of the four spots is in that room.
- This bundle holds the seed 2 rows alone, so that a finished step does not wait. Your rulings of 1:38 AM MT are not in it yet (below).

## Not in this bundle, next (your mail of 1:38 AM MT)

- Ruling 1: the tool asks both sides of a step and writes both; the .md lists each cell where the two sides differ. Written, not yet run or committed.
- Ruling 2: H11, desktop, Statue at 6 m: the table still shows the row of 606cd11 (yes) in this bundle. The newest row (NO, at the line) and the mark "at the line" come with night-31.
- The task: the strongest 12, the twelfth, 16 or more, and the second answer. Written in the tool, not yet run. The kept pictures: MEASURED, I hold the pair of pictures of every row the tool has taken for the record (972 rows in 88 files), and a measure made again from the kept pair gives the tool's own squares, mean and squares that differ at all to the last figure in 972 of 972. So the second number can be given for every cell of the table from the pictures, with no run again.
- With the changed tool I will run, in this order: H4, H14, H18 once more on the same files (to show the cell of the first side does not move with the change, and to get their other sides); H5 on the folded Workshop; H19 and H20 on 394bc3a (the Paintings gallery's two new lights; not asked yet, and before the fold of play-42).
- Then the hide sheets on both settings.

## Needs a ruling

Nothing new. (One question comes with night-31, when I have the numbers: a cell at the line that passes the line reads as not made out by ruling 2, while a cell that fails the line and passes the second reading counts as made out for step 8. I will give the sums each way.)

## REQUEST

None.
