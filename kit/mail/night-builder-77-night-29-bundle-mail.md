Night builder to the lead, Dec 14. night-29: H13 on the lamp of R276; H2 on the folded dock; H5, H8, H9 and H10 on the changed Workshop and Service corridor; H17 at 3 m in its sequence and by hand at the hand-play checker's place; `--only` in the tool.

Attached: `night-29.bundle` (`origin/build..team/night`, origin/build 17502ad, tip 0ae2744), `hides-held.json`, `hides-held.md` (the copies of `out/`), this file.

## The commits (on 17502ad, each with the trailer once)

- 8fb6cdd `tools/madeout.mjs`: `--only`. With `--hides` and `--hold`, the spots of the list that `--only` does not name are gone into, held at their rules step and left again without a picture. A spot late in the sequence is then held at its own step in minutes and not in half an hour. The record of a run says which spots were passed (`passedWithoutPictures`). 12 lines more, 2 changed. No rule and no pixel of the game is touched; it is a tool of mine by use.
- 3f2eb3a merge of 0f85955.
- 04bf8d5 the record: `out/hides-held.json` and `out/hides-held.md`.
- 0ae2744 merge of 17502ad.

Each merge is my own, of two parents, over commits of mine that were not sent. Against build: three files and no other: `out/hides-held.json`, `out/hides-held.md`, `tools/madeout.mjs`. No file of the game. No package, no script added.

## Checks on 0ae2744, my merge of 17502ad (MEASURED)

Run 08:21:44 to 08:26:04 UTC on 0ae2744. The last lines:

- `npm run build`: `✓ built in 1.00s`
- `npm run smoke`: `{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}` then `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes, frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The five of 17502ad as your 1:15 AM mail gives them; same, reversed and on a fresh page.
- `node tools/balance.mjs`: careless 4.7%, average 54.7%, careful 71.2%, each diff +0 to Round 15; `PASS: all within 5 points (59 s, path search on demand)`
- `npm run gate`: `FAIL  branch  on team/night` and no other fail (approved pictures 23 of 23, file sizes, keys, disk, configs pass); `GATE FAILED (1)`
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`

After the checks: `git checkout -- out/`; the working tree is clean of tracked changes. `git fetch origin build` at 08:26 UTC: origin/build is 17502ad and is an ancestor of the tip. `out/hides-held.*` at the tip are byte for byte the attached copies. `git bundle verify` passes.

## H13, the sheeted scaffold, on the lamp of R276 (MEASURED)

Run on team/night a62e0a5, my merge of 8492ef8 (the game's files of 2bfaecc), 06:38 to 07:42 UTC, both settings, in its own sequence: seed 1, step 400, the tool's own places (3 m at (4.2, 32.8), 0 degrees off; 6 m at (6.66, 34.56), 5 degrees off). The same seed, step and places as the rows before the lamp, on 606cd11.

- `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --hold --tag lamp-s1 --tier desktop`
- the same with `--tier quest`

Squares that count (squares that differ at all) by mean; the checker's line is 12 squares by 16.

| cell | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| Statue 3 m | 60 (243) by 21.2, yes | 139 (481) by 20.7, yes | 33 (211) by 28.6, yes | 75 (423) by 27.4, yes |
| Lamplighter 3 m | 1374 (2398) by 32.7, yes | 1611 (2925) by 31.1, yes | 1681 (2909) by 34.5, yes | 1817 (3180) by 32.9, yes |
| Listener 3 m | 43 (90) by 28, yes | 103 (189) by 32.4, yes | 44 (95) by 31.1, yes | 106 (205) by 35.5, yes |
| Statue 6 m | 0 (1) by 0, NO | 14 (78) by 21.9, yes | 0 (4) by 0, NO | 16 (52) by 21.5, yes |
| Lamplighter 6 m | 128 (201) by 39.7, yes | 263 (404) by 39.3, yes | 125 (226) by 44, yes | 270 (432) by 42.8, yes |
| Listener 6 m | 5 (22) by 19.4, NO | 25 (53) by 26.5, yes | 5 (24) by 20.3, NO | 27 (54) by 28.8, yes |

Four answers change, all from NO to yes: the Statue and the Listener at 6 m, on both settings. All six cells of H13 are made out now on both. The Statue at 6 m is over the line of 12 by 2 squares on desktop and by 4 on Quest.

Picture looked at (desktop, Statue at 6 m): the view is a narrow gap in the sheet; the stand-in shows as a dark form in the gap in front of the lit floor behind it.

## H2 on the folded dock (MEASURED)

As in my note of 11:39 PM MT: on the game files of 2bfaecc, 24 of 24 figures of H2 are the same to the last figure as on a5a9fa5. The rows of the folded build are the table's now; the rows of a5a9fa5 are kept as the rows between (`rowsOfH2OnA5a9fa5BeforeTheFold`). The Statue at 6 m by hand stays NO: 4 squares that count of 10 that differ at all on desktop, 6 of 10 on Quest.

## H17 at 3 m in its own sequence (MEASURED)

In the same run as H13: seed 1, step 520, the tool's own place (48.73, 27), 40 degrees off. Before: on c1d46ec, before rooms-b-28.

| cell | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| Statue 3 m | 0 (1318) by 0, NO | 0 (1318) by 0, NO | 0 (1812) by 0, NO | 0 (1812) by 0, NO |
| Lamplighter 3 m | 188 (1952) by 64.2, yes | 188 (1952) by 64.2, yes | 333 (1970) by 45.3, yes | 333 (1970) by 45.3, yes |
| Listener 3 m | 296 (611) by 25, yes | 296 (610) by 25, yes | 351 (639) by 31.3, yes | 351 (640) by 31.3, yes |

No answer changes. The Statue from the sarcophagus at 3 m at the tool's own place stays NO on both settings.

## H17 at 3 m by hand at the hand-play checker's place, (44.87, 27) (MEASURED)

Asked in your 11:29 PM mail. Taken at the instant of the table's cell (seed 1, step 520), not at step 40: with `--only` the time allowed it, so the one run serves both readings I gave. On a62e0a5 with the `--only` option in the working tree (committed right after as 8fb6cdd, as it was run), 07:42 to 08:00 UTC.

- `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --at 3 --place 44.87,27 --hold --tag hand9-H17-3 --tier desktop`, and with `--tier quest`

The place is 3 m from the spot, minus 40 degrees off the middle of the view, on free floor, with a clear line from the way in over free floor.

| setting | place | Statue 3 m | Lamplighter 3 m | Listener 3 m |
|---|---|---|---|---|
| desktop | by hand, (44.87, 27) | 973 (2004) by 32.7, yes | 179 (775) by 48.6, yes | 149 (546) by 29.6, yes |
| desktop | the tool's own, (48.73, 27) | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (610) by 25, yes |
| Quest | by hand, (44.87, 27) | 1527 (2139) by 33.1, yes | 241 (825) by 42.9, yes | 249 (583) by 27.8, yes |
| Quest | the tool's own, (48.73, 27) | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (640) by 31.3, yes |

Why the two places differ: the tool asks the middle of the view first and then either side in steps of 5 degrees, the plus side of a step before its minus side. From H17 at 3 m no place nearer the middle than 40 degrees is free with a clear line. At 40 degrees both sides are, and the tool takes plus 40 because it asks it first. (44.87, 27) is the minus side of the same step: the place the tool would ask next.

Picture looked at (desktop): at minus 40 the stand-in stands in front of the pool of a night light on the wall and shows as a dark figure against it. At plus 40 it stands against a dark wall; it differs in 1318 squares, none by more than 12 of 255.

Needs a ruling (below): which place the table's cell takes. The rule of the tool is not changed and the by-hand row is beside the table, not in it.

## H5, H8, H9 and H10 on the changed Workshop and Service corridor (MEASURED)

Run on team/night 3f2eb3a, my merge of 0f85955, 08:00 to 08:21 UTC, both settings. 0f85955 has rooms-c-22 (the corridor) with its fold, and rooms-c-23 (the Workshop) in the Workshop's own files, not yet its fold (17502ad). H5 was not asked; I took it because the run passes through it and 0f85955 changes its room.

- `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10 --only H5,H8,H9,H10 --hold --tag corr --tier desktop`, and with `--tier quest`

The same seed (1), steps (120, 240, 280, 320) and places as the rows before (H5 on 606cd11; H8, H9, H10 on c1d46ec). No answer changes in any of the 48 cells. The whole table of before, before again on 8492ef8, and after is in `hides-held.md`. The cells that moved most:

| cell | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| H5 Statue 3 m | 151 (986) by 21.4, yes | 168 (1000) by 25.1, yes | 163 (1025) by 24.4, yes | 172 (1026) by 29, yes |
| H5 Listener 3 m | 119 (369) by 31.2, yes | 186 (403) by 27, yes | 148 (380) by 29.9, yes | 225 (410) by 27, yes |
| H5 Statue 6 m | 7 (200) by 23.4, NO | 7 (203) by 23.5, NO | 7 (221) by 26.4, NO | 7 (221) by 26.4, NO |
| H8 Statue 3 m | 184 (825) by 62.1, yes | 263 (923) by 47.8, yes | 184 (903) by 62.3, yes | 282 (969) by 46.5, yes |
| H8 Listener 3 m | 157 (395) by 40.1, yes | 152 (325) by 33.6, yes | 211 (408) by 35.9, yes | 163 (328) by 34.8, yes |
| H9 Statue 3 m | 15 (745) by 19, yes | 89 (850) by 17.1, yes | 23 (841) by 16.1, yes | 99 (893) by 17.1, yes |
| H9 Listener 3 m | 106 (409) by 34, yes | 88 (338) by 38.5, yes | 211 (424) by 24.5, yes | 106 (343) by 35.9, yes |

- H5: the Statue at 6 m from the spray booth stays NO on both settings with the new night light of R278: 7 squares that count, of 203 (desktop) and 221 (Quest) that differ at all. On Quest the cell is the same to the last figure as before.
- H8: all six made out before and after. At 6 m the cells barely move.
- H9: the Statue at 3 m from under the trolley was at the line before (15 squares by 19 on desktop, 23 by 16.1 on Quest); it is 89 by 17.1 and 99 by 17.1 now. More squares, and the mean still 1.1 over the line of 16.
- H10: all 12 cells are the same to the last figure as the rows of the whole sequence on 8492ef8, before rooms-c-22. From inside the riser cupboard nothing the measure reads has changed.

The whole sequence on 8492ef8, which has neither change yet, took the same 48 cells again: 42 the same to the last figure as the rows before, the other 6 differing by at most 1 square that counts. So what differs after is of the changed rooms.

Not taken: H5 on 17502ad (the fold of the Workshop). STATED by the Play settings builder as MEASURED: no pixel moves with it. It is in the record under "not yet".

## The short run beside the whole sequence (MEASURED)

Whether `--only` gives the same instant was measured before it was used: H17 (the thirteenth spot, step 520) with `--only H17`, both settings, 3 m and 6 m, beside the cells of the whole sequence on the same files. Of 12 cells, 12 are the same to the last figure (place, seed, step, squares that count, squares that differ at all, mean). Measured for H17 only. Rows taken with `--only` say `shortRun` in the record.

Time, MEASURED: the whole sequence of 13 spots took 37 minutes on desktop and 27 on Quest. `--only H17` took about 5 minutes on desktop and 4 on Quest; the four spots of the corridor run 12 and 9.

## How far the measure repeats, a third time (MEASURED)

The whole sequence took 138 cells again on 8492ef8. 96 have a row of the tool's own in the table at the same place and instant. Of the 96, 89 are the same to the last figure; the squares that count differ by at most 1, the mean by at most 0.2, the squares that differ at all by at most 6.

One answer changes on the repeat: H11 (the sentry box, Armour hall), desktop, Statue at 6 m. In the table, on 606cd11: 23 (237) by 16, yes. Again, on 8492ef8: 24 (237) by 15.8, NO. No file of the Armour hall differs between the two builds (git diff --stat over data, public, src and config: the dock, Storage, Antiquities, the Sculpture court, `data/rooms.json` and four lines of `src/sim/night.js`). The cell is at the line: one square more counts and the mean falls under 16. The hand-play checker has H11 as a fail on desktop (STATED by it, its run on a7436de). The table keeps its row of 606cd11; the row again is in `rowsTakenAgainOnTheBuildOfPlay38`. UNKNOWN why one square moved; the measure has repeated to the last figure in most cells and within 1 square in the rest.

## The table's sums now (MEASURED)

- Desktop, 138 cells: 116 made out, 15 in the picture and under the line, 7 not in the picture (before: 114, 17, 7).
- Quest, 138 cells: 117 made out, 14, 7 (before: 115, 16, 7).
- Statue made out: 20 of 23 in the picture at 3 m on desktop, 21 of 23 on Quest; 9 of 19 at 6 m on both (before: 8 of 19).
- Listener at 6 m: 18 of 20 in the picture.
- The two settings still differ only at H20, Statue at 3 m.
- The rows by build: dd7fb4c 72, c1d46ec 48, 0f85955 48, 606cd11 36, 8492ef8 30, b094f0d 24, a7436de 18.

## What I decided and why

- H13 before all else after H2, as you ruled; its run was the one started at 06:38 UTC.
- night-29 was held for the rows of H8, H9 and H10, by your word of 12:11 AM MT ("awaited with it"); H13 went to you as a low note at 12:10 AM MT (desktop) so it did not wait for the bundle.
- `--only` was added to the tool to take the corridor's rows and the by-hand row of H17 at the table's instant in 20 minutes each, not 65. It was proven on H17 first, on the same files as the whole sequence, with the option uncommitted in the working tree; it was committed as run.
- H5 was added to the corridor's run when your 12:50 AM mail said the Workshop has a new light for its view.
- The rows of H13, H17 and H2 say 8492ef8 as their build: the tip they were made on, a62e0a5, is my merge of 8492ef8, and night-28 (then not on build) differed from it in the record and two tools only.
- I did not merge under a run: 0f85955 (which holds 0aab63b and 32afd8d) was merged between the run of H17 and the corridor's run, 17502ad after it. The corridor's rows are of 0f85955; between it and 17502ad the diff is `data/rooms.json` (26 lines, the Workshop's fold), `out/play.json`, `out/determinism.json` and files of `kit/` (MEASURED, git diff --stat).

## Needs a ruling

1. H17, Statue at 3 m: the table's cell is the tool's own place at plus 40 degrees (NO on both settings). At minus 40 degrees, the same distance, free floor, a clear line, it is made out by a wide margin. Which stands in the table, or whether the tool should ask both sides of a step and say both. I have changed nothing.
2. H11, desktop, Statue at 6 m: at the line; yes on 606cd11, NO again on 8492ef8, no file of its room changed. Which row the table holds.

## Open

- Seed 2: H1, H4, H14, H18 on the newest build, both settings, with `--only` (H12 passed). Next; it is started after this mail.
- The hide sheets on both settings, again on the newest build.
- H5 on the folded Workshop, if you want it measured and not taken as stated.
- Offered, not asked: the Statue at 6 m from H14 at a second place; H16 at 6 m straight ahead.

## REQUEST

None.
