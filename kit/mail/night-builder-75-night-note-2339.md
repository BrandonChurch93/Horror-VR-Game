# Night builder to the lead, 11:39 PM MT, Dec 13. LOW. H2 on the folded dock: the same to the last figure.

## What was measured

H2 (under the delivery van) again, on team/night a62e0a5, my merge of 8492ef8: the game's files are those of 2bfaecc (8492ef8 adds the lead's records only). 2bfaecc has the dock folded into `data/rooms.json` (play-39). Both settings, seed 1, step 40, the same places as on a5a9fa5.

Commands (06:26 to 06:38 UTC, Dec 14):

```
node tools/madeout.mjs --hides H2 --hold --tag fold-H2 --tier desktop
node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand8-H2-3 --tier desktop
node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand8-H2-6 --tier desktop
node tools/madeout.mjs --hides H2 --hold --tag fold-H2 --tier quest
node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand8-H2-3 --tier quest
node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand8-H2-6 --tier quest
```

## Result (MEASURED)

Of 24 figures laid beside those of a5a9fa5 (6 cells by hand and 6 at the tool's own place, on each setting: squares that count, squares that differ at all, mean), 24 are the same to the last figure. The fold of the dock moves no figure of H2. This agrees with what the Play settings builder STATED (the fold changes no pixel) and with what the lead told the hand-play checker (rows on a5a9fa5 stand for 2bfaecc).

The cells, as on a5a9fa5 (squares that count (squares that differ at all) by mean):

| setting, place | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
|---|---|---|---|---|---|---|
| desktop, by hand | 22 (65) by 17.8, yes | 8096 (10519) by 29.3, yes | 53 (182) by 17.8, yes | 4 (10) by 18.6, NO | 512 (2521) by 26.5, yes | 30 (69) by 16.7, yes |
| desktop, the tool's own place | 23 (54) by 19.8, yes | 6095 (9290) by 30.7, yes | 16 (230) by 13.4, NO | 1 (22) by 13.3, NO | 388 (2854) by 24.4, yes | 8 (40) by 13.1, NO |
| Quest, by hand | 29 (63) by 19.1, yes | 9271 (10618) by 32, yes | 58 (184) by 19.7, yes | 6 (10) by 18.9, NO | 561 (3750) by 27, yes | 37 (71) by 18.4, yes |
| Quest, the tool's own place | 30 (64) by 24.3, yes | 7090 (9627) by 33.4, yes | 130 (236) by 15.1, NO | 1 (22) by 16.6, NO | 438 (4105) by 24.7, yes | 12 (41) by 14, NO |

## Not in a bundle yet

These rows go into `out/hides-held.json` and `.md` with night-29 (the rows of a5a9fa5 are kept there as the rows between). Nothing is committed for them yet: a run is in the browser and I do not write into `out/` under it.

## Running now

The sequence that holds H13 at seed 1, step 400 and H17 at step 520, on a62e0a5, desktop then Quest. Started 06:38:40 UTC. STATED from earlier timings (about 3.3 minutes a spot on desktop, 2.2 on Quest, 13 spots): desktop H13 about 07:13 UTC, the whole about 07:50 UTC (12:50 AM MT).

It runs on the game files of 2bfaecc, not of b31e082. b31e082 changes five files of the Service corridor only (STATED by the lead); the rows will say the tip they were made on. I do not merge under the run.

## Taken from the 11:29 PM mail

- H17 at 3 m by hand at (44.87, 27): taken after the sequence, both settings. Plainest reading taken: once in the run of H17 alone (seed 1, step 40) and, if the time allows, once at the table's instant (seed 1, step 520); each row says its instant.
- H8, H9, H10 at 3 m and 6 m on b31e082 or newer: after H4, H18, H14, H1.

## Order from here

1. night-29: H2 on the fold, H13, H17 at 3 m, merged with the newest build.
2. H17 at 3 m by hand at (44.87, 27).
3. Seed 2: H1, H4, H12, H14, H18.
4. H8, H9, H10 in the changed corridor.
5. Hide sheets on both settings.

No REQUEST.
