# night-33: the spots measured again with the Statue turned back; H11 and H12 on the night lights of the Armour hall; the joined spots by the picture; the 14 spots of the dock and the Great Hall held by the picture

From the night builder to the lead, Dec 14, about 7:55 AM MT. Sent HIGH: a finished step.

Attached: `night-33.bundle`, `hides-held.json`, `hides-held.md` (the same two files as in `out/` of the tip), this file.

Every figure is MEASURED unless marked. Nothing is tuned; no rule and no number of the kit changes; no answer by the line and no reading for step 8 changes.

## What is sent

`git bundle create night-33.bundle origin/build..team/night`, made right after a fetch: origin/build is 13c5506 and is an ancestor of the tip. Tip 8974f74. `git bundle verify`: `night-33.bundle is okay`; it holds refs/heads/team/night at 8974f74 and needs 13c5506.

| commit | what it does |
| --- | --- |
| 9d20d8c | Tests only (ruling 3 of mail 205): `stand()` in `src/game/game.js` keeps how the Statue is drawn at its first stand (`keep(i)` in `src/creatures/standins.js`: its turn, its time, every joint) and puts it back when the tool lets it go. Nothing calls `stand()` in a night that is played or filmed; capture frames are not touched. |
| 69cef4b | my merge of origin/build 7a870e8 (two parents: 9d20d8c, 7a870e8). |
| 4a9ac8f | `out/hides-held.json`, `out/hides-held.md`: the runs on 9bf7b37 and on 7a870e8. |
| 9bbfa58 | my merge of origin/build 8d5ef64 (two parents: 4a9ac8f, 8d5ef64). |
| 4b12f42 | `out/hides-held.json`, `out/hides-held.md`: the 14 spots of the Loading dock, the Great Hall and their joined rooms by the picture on 8d5ef64 (ruling 1 of mail 219). No cell of the table changes. |
| 8974f74 | my merge of origin/build 13c5506 (two parents: 4b12f42, 13c5506). The tip. |

Files of mine only: `src/creatures/standins.js`, `src/game/game.js`, `out/hides-held.json`, `out/hides-held.md`. No file of `src/sim`, no rule, no number of the kit, nothing in `config/`.

## The checks, on 8974f74 (Dec 14, 7:47 to 7:52 AM MT), all MEASURED

Run on 8974f74, the tip of the bundle (the tree of 13c5506 with the four files of mine named above), 14:47:10 to 14:51:34 UTC.

- `npm run build`: `✓ built in 1.56s`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. They are the five of `out/determinism.json` of build 13c5506 (compared).
- `npm run balance`: careless 4.7% (diff +0), average 54.7% (diff +0), careful 71.2% (diff +0); `PASS: all within 5 points (60 s, path search on demand)`
- `npm run gate`: four PASS lines and `FAIL  branch  on team/night`, `GATE FAILED (1)`: the branch line only, as in every bundle of mine.
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`

The files the checks write under `out/` were put back with `git checkout -- out/` after the run; the tree of the tip is clean.

## Ruling 3 of mail 205: the Statue is turned back when the tool lets it go

Before, a Statue that the tool had stood and let go waited on its plinth with the turn and the sway it was last drawn with. So the pictures of the Lamplighter's and the Listener's cells had a Statue on the plinth that the night never had, and a spot with the plinth in view had no one picture without the creature. Now it is let go as the night had it.

Measured at H11 and H13, the two spots where the kept pictures differed among themselves, on build 9bf7b37: the tool before the change (tag `b-s1`) and after it, the same seed, step and place.

Cells of the Lamplighter and the Listener that move by it: 5 of 16, all at H13, none at H11. None changes its answer.

| cell | before | after |
| --- | --- | --- |
| H13, desktop, Lamplighter at 3 m | 1611 (2925) by 31.1, yes, strongest 12 83.6 | 1612 (2931) by 31.1, yes, strongest 12 83.6 |
| H13, desktop, Lamplighter at 6 m | 263 (404) by 39.3, yes, strongest 12 78.3 | 263 (403) by 39.3, yes, strongest 12 78.5 |
| H13, desktop, Listener at 6 m | 25 (53) by 26.5, yes, strongest 12 37.2 | 25 (53) by 26.5, yes, strongest 12 37.1 |
| H13, Quest, Lamplighter at 3 m | 1817 (3180) by 32.9, yes, strongest 12 92.2 | 1838 (3181) by 32.7, yes, strongest 12 92.2 |
| H13, Quest, Lamplighter at 6 m | 270 (432) by 42.8, yes, strongest 12 81.3 | 270 (432) by 42.8, yes, strongest 12 81.5 |

(squares that count, in brackets the squares that differ at all, then the mean.) The other 11 of the 16 do not move in any figure. Of the 8 cells of the Statue, which the change does not reach, 0 differ between the two runs.

One picture: of the 16 cells of the Lamplighter and the Listener, the picture without the creature is the same file as the picture of `--empty` at that seed and step in 0 before the change and in 16 after it. Pictures kept per spot at one seed and step: H13 3 before, 2 after; H11 desktop 4 before, 2 after; H11 Quest 3 before, 2 after. The second picture that stays is the Statue's own: its cells are measured against the picture with the Statue left out, which has no Statue on the plinth.

## Ruling 2 of mail 205: the spots measured again

On build 9bf7b37 (my tip 9d20d8c on it, which adds only the turning back to night-32), in the order ruled: H13, H22 and H23; H15 and H16; H11. With them H6 (below, the Staff room). H11 was measured on 9bf7b37 because the comparison of ruling 3 needs it there, and again on the build with rooms-b-31; H12 was measured on the build with rooms-b-31 only, once, as ruled.

Of the 84 cells (7 spots, 6 cells, 2 settings), 74 are the same to the last figure before and after. No answer by the line changes. No reading for step 8 changes. The 10 that are not the same:

- H6, desktop, Lamplighter at 6 m: 982 (2121) by 36 on c1d46ec; 980 (2123) by 36 on 9bf7b37
- H6, desktop, Statue at 3 m: 111 (943) by 22 on c1d46ec; 110 (943) by 22.1 on 9bf7b37
- H6, desktop, Lamplighter at 3 m: 473 (1079) by 39.7 on c1d46ec; 474 (1080) by 39.6 on 9bf7b37
- H23, desktop, Lamplighter at 6 m: 288 (1559) by 26.1 on c1d46ec; 288 (1558) by 26.1 on 9bf7b37
- H13, desktop, Lamplighter at 6 m: 263 (404) by 39.3 on 8492ef8; 263 (403) by 39.3 on 9bf7b37
- H13, desktop, Lamplighter at 3 m: 1611 (2925) by 31.1 on 8492ef8; 1612 (2931) by 31.1 on 9bf7b37
- H6, Quest, Lamplighter at 6 m: 1034 (2208) by 37.3 on c1d46ec; 1035 (2208) by 37.3 on 9bf7b37
- H6, Quest, Statue at 3 m: 120 (971) by 25.1 on c1d46ec; 120 (970) by 25.1 on 9bf7b37
- H22, Quest, Lamplighter at 3 m: 814 (2443) by 29.8 on c1d46ec; 814 (2442) by 29.8 on 9bf7b37
- H13, Quest, Lamplighter at 3 m: 1817 (3180) by 32.9 on 8492ef8; 1838 (3181) by 32.7 on 9bf7b37

## Ruling 1 of mail 205: the Staff room by the picture (rooms-c-24, folded by play-43), on 9bf7b37

Joined rooms taken: the Workshop (door D8), the Plant room (door D9), the Service corridor (door D4).

| spot | room | desktop | Quest |
| --- | --- | --- | --- |
| H5 | Workshop | the same | the same |
| H6 | Staff room | 4872 pixels differ | 5789 pixels differ |
| H7 | Plant room | the same | the same |
| H8 | Service corridor | the same | the same |
| H9 | Service corridor | the same | the same |
| H10 | Service corridor | the same | the same |

Stood by the picture alone: H5, H7, H8, H9, H10. H6 measured again (its cells are in the list above).

## H11 and H12 on the night lights of the Armour hall (rooms-b-31, folded by play-44)

Measured on build 7a870e8, not on 17ef3d5 as mailed: at my fetch build had gone on to 7a870e8. No file outside `kit/`, `deliver/` and `out/` differs between the two (`git diff`), so the built files and the data are those of 17ef3d5.

No answer by the line changes and no reading for step 8 changes, at H11 or at H12. H11, desktop, Statue at 6 m stays NO at the line (24 (238) by 15.8) and counts for step 8 by its second answer, as before.

| cell | before | on 7a870e8 |
| --- | --- | --- |
| H12, desktop, Statue at 3 m | 140 (934) by 18.6 on 606cd11 | 203 (977) by 23.4 |
| H12, desktop, Lamplighter at 3 m | 196 (1003) by 35.9 | 156 (1006) by 38 |
| H12, desktop, Listener at 3 m | 77 (324) by 42.3 | 184 (400) by 23.3 |
| H12, desktop, Statue at 6 m | 18 (163) by 19.8 | 19 (163) by 19.7 |
| H12, desktop, Lamplighter at 6 m | 1375 (3183) by 24.5 | 1211 (3208) by 23.4 |
| H12, desktop, Listener at 6 m | 17 (82) by 42 | 17 (88) by 42 |
| H12, Quest, Statue at 3 m | 163 (960) by 20.8 | 216 (999) by 26.5 |
| H12, Quest, Lamplighter at 3 m | 218 (979) by 34.1 | 200 (979) by 32.4 |
| H12, Quest, Listener at 3 m | 89 (343) by 40.9 | 214 (408) by 24.1 |
| H12, Quest, Statue at 6 m | 23 (177) by 20.7 | 25 (177) by 20.4 |
| H12, Quest, Lamplighter at 6 m | 1559 (3555) by 25.2 | 1366 (3501) by 23.7 |
| H12, Quest, Listener at 6 m | 25 (86) by 35.4 | 26 (90) by 34.5 |

H11 (before: 9bf7b37, with the tool that turns the Statue back): desktop Statue 3 m 150 (819) by 17.6 to 151 (846) by 17.5; Lamplighter 3 m 799 (1533) by 27.2 to 785 (1592) by 27.2; Listener 3 m 390 (459) by 31.3 to 384 (456) by 30.5; Statue 6 m 24 (237) by 15.8 to 24 (238) by 15.8; Lamplighter 6 m 1125 (1811) by 32.8 to 1125 (1847) by 32.3; Listener 6 m the same. Quest: Statue 3 m 162 (937) by 20.2 to 162 (954) by 20.2; Lamplighter 3 m 861 (1696) by 28.6 to 843 (1652) by 28.4; Listener 3 m 403 (477) by 34.9 to 393 (476) by 33.9; Lamplighter 6 m 1225 (2044) by 36 to 1222 (1985) by 35.1; Statue 6 m and Listener 6 m the same.

What the two night lights do, read from these rows and not judged by me: at H12 the Statue at 3 m gains squares and mean on both settings (140 to 203 by 18.6 to 23.4; 163 to 216 by 20.8 to 26.5); the Listener at 3 m gains squares and loses mean (77 to 184, 42.3 to 23.3; 89 to 214, 40.9 to 24.1). At H11 the Statue at 6 m on the desktop does not move off the line.

## The spots joined to the Armour hall by the picture, on 7a870e8

Joined rooms taken: the Service corridor (door D10), the Sculpture court (arch D15), the Great Hall (arch D13).

| spot | room | seed, step | desktop | Quest |
| --- | --- | --- | --- | --- |
| H8 | Service corridor | 1, 240 | 22 pixels differ | 64 pixels differ |
| H9 | Service corridor | 1, 280 | the same | the same |
| H10 | Service corridor | 1, 320 | the same | the same |
| H13 | Sculpture court | 1, 400 | 1840 to 4176 pixels differ | 2677 to 4250 pixels differ |
| H14 | Sculpture court | 2, 160 | 4041 pixels differ | 5432 pixels differ |
| H15 | Great Hall | 2, 40 | the same | the same |
| H16 | Great Hall | 1, 40 | 258 pixels differ | 378 pixels differ |
| H16 | Great Hall | 2, 80 | 274 pixels differ | 378 pixels differ |

Stood by the picture alone: H9, H10, H15. Measured again on 7a870e8 because the picture differs: H8, H13, H14, H16 (H16 at 3 m at the place by hand, 37.84, 16.9, as before). Result: every cell of H8, H14 and H16 is the same to the last figure as before; at H13 two cells move by a few squares that differ at all (desktop Lamplighter 3 m 1612 (2931) to 1612 (2932); Quest Lamplighter 3 m 1838 (3181) to 1838 (3178)). Of the 72 cells measured on 7a870e8 (H11, H12 and these four), 49 are the same to the last figure; the 23 that are not are the 12 of H12, 9 of H11 and the 2 of H13.

The sums of the 138 cells stand as in night-32: desktop 116 by the line, 115 with the cells at the line read as not made out, 117 by the second answer, 116 for step 8; Quest 117, 116, 118, 117.

## The 14 spots of the Loading dock, the Great Hall and their joined rooms, by the picture (ruling 1 of mail 219)

Build 8d5ef64 changed the built files of the Loading dock (rooms-b-32) and of the Great Hall (rooms-c-27); their fold (play-49) was not on it. Joined rooms taken, one join out: Storage (door D6), the Service corridor (doors D1 and D11), the Armour hall (arch D13), Antiquities (arch D14), the Lobby (arch D16). So the 14 spots are H1, H2, H3, H4, H8, H9, H10, H11, H12, H15, H16, H17, H18, H21.

The picture without the creature of each was taken on 8d5ef64 (run on team/night 9bbfa58, my merge of 8d5ef64), both settings, at the seed and step of each of its rows in the table, and held pixel for pixel against the kept one of that row. The ten commands are in the record. No cell is measured in this bundle on 8d5ef64 and no cell of the table is changed by this section.

| spot | room | seed, step | rows made on | desktop | Quest |
| --- | --- | --- | --- | --- | --- |
| H1 | Loading dock | 2, 40 | 17502ad | 1234 pixels differ | 735 pixels differ |
| H2 | Loading dock | 1, 40 | 8492ef8 | 21 pixels differ | 52 pixels differ |
| H3 | Storage | 1, 40 | a7436de | the same | the same |
| H4 | Storage | 2, 80 | 394bc3a | the same | the same |
| H8 | Service corridor | 1, 240 | 7a870e8 | the same | the same |
| H9 | Service corridor | 1, 280 | 0f85955 | 769 pixels differ | 1028 pixels differ |
| H10 | Service corridor | 1, 320 | 0f85955 | the same | the same |
| H11 | Armour hall | 1, 360 | 7a870e8 | 0 to 516 pixels differ | 0 to 275 pixels differ |
| H12 | Armour hall | 2, 120 | 7a870e8 | the same | the same |
| H15 | Great Hall | 2, 40 | 9bf7b37 | 15580 pixels differ | 25287 pixels differ |
| H16 | Great Hall | 1, 40 | 7a870e8 | 938 pixels differ | 1857 pixels differ |
| H16 | Great Hall | 2, 80 | 7a870e8 | 948 pixels differ | 1857 pixels differ |
| H17 | Antiquities | 1, 40 | d235f27 | 2 pixels differ | the same |
| H17 | Antiquities | 1, 520 | d235f27 | the same | the same |
| H18 | Antiquities | 2, 200 | 394bc3a | the same | the same |
| H21 | Lobby | 2, 120 | d235f27 | 237 pixels differ | 254 pixels differ |

"0 to 516" at H11: the spot has two kept pictures at that seed and step. The new picture is the same file as one of them (0 pixels) and differs from the other by 516 pixels on the desktop and 275 on the Quest setting. By the record of ruling 3 the two are the picture of the Lamplighter's and the Listener's cells, which is the picture `--empty` takes, and the Statue's own, taken with the Statue left out, which `--empty` does not take. So for H11 this comparison cannot say that the picture of the Statue's two cells a setting stands; the spot is counted as differing and is measured with the others.

Stood by the picture alone on 8d5ef64 (the same file on both settings at every seed and step of its rows): H3, H4, H8, H10, H12, H18.

The picture differs, the rows wait: H1, H2, H9, H11, H15, H16, H17, H21. Their rows in the table stay as made on the build each names (the column "rows made on"), which is before rooms-b-32 and rooms-c-27. They are not rows of 8d5ef64 and not rows of 13c5506. H17 differs in 2 pixels on the desktop at one of its two instants and in nothing else; by the rule any pixel counts, so it waits with the others.

What is not known from this run (UNKNOWN): whether the six that stood on 8d5ef64 still stand on 13c5506. The fold changes `data/rooms.json` (23 lines in, 18 out, STATED by the lead), and a room's record there can move a picture, as it did at the folds before. The comparison of this bundle was made before your mail 221 came (run ended 7:44 AM MT, the mail is of 7:43 AM MT).

## What I decided and why

- The comparison is sent as made on 8d5ef64 and the tip is merged with 13c5506. Reason: the run was done when mail 221 came; the record says for each row on which tip it was made; taking it again first would hold night-33 back another hour for a figure that the next run gives anyway.
- On 13c5506 I take the picture without the creature of all 14 again first (about 15 minutes), then measure the cells of every spot whose picture differs there from the kept one: the eight named above, and any of the six that no longer stands. Reason: ruling 1 says the differing ones are measured once on the build with the fold; a spot that stood before the fold and differs after it falls under the rule of the joined rooms the same way. The plainest reading; tell me if only the eight are wanted.
- Order: night-34 (the own things, HIGH by mail 207) goes first, because it needs the browser for about half an hour and the 14 rows need it for about an hour and a quarter (STATED, from the times of the runs so far: 4 to 5 minutes a measured spot and setting). The rows are measured on the tree of the night-33 tip (the merge of 13c5506 without night-34), so that no change of mine lies between the build and the rows.
- 7a870e8 was used for the Armour hall and not 17ef3d5: when the run started build had moved to 7a870e8, which holds 17ef3d5 (play-44, the fold of rooms-b-31) and on top of it only merges that change no built file of a room (MEASURED by `git diff --stat 17ef3d5 7a870e8` over `public/rooms`, `data/rooms`, `data/rooms.json`: no line). A row is to be of a build that is on `build`, and the newest one was taken.
- The Statue's turn-back (9d20d8c) is in `src/game/game.js` and `src/creatures/standins.js`, both mine, and is reached only through `stand()`, which only the tools call. Shown by the checks: the five Film hashes, smoke, the balance run and the gate give what they gave before.

## Mails read and what each changes here

- Mail 213 (leaves): read; nothing of it is in this bundle. The far side of each fire door and what the game draws there are named in the mail on the leaves.
- Mail 215 (budget, D2, own things): read. A bundle that shows a kind as copies takes those things out of my mesh and gives the probe line. D2 west leaf square to the wall. The own things of the Service corridor (N12, N13, H9) are answered in my mail of 7:21 AM MT.
- Mail 217 (R292): not done; waits for your mail with the hash.
- Mail 219: rulings 1 to 5 taken as written. Ruling 1 is this section. R284 and J6 are closed by it.
- Mail 220 (names, the second shapes as loose bodies `cart_fallen`, `chairs_fallen`, `crate_listener_shut`): read; R293 waits for your mail with the hash.
- Mail 221: build 13c5506 is merged in this bundle; the rows are measured on its merge next. J5 by `beacon_dome@J5` and OWN_THINGS of the dock: night-34 takes the box of J5 away where the room names it; the dome's light waits for the hash.

## Open

1. The cells of H1, H2, H9, H11, H15, H16, H17, H21 on the merge of 13c5506, and the picture of the other six there. Next but one (after night-34). Until then the table's rows of those eight are of older builds, as the record says in its first "not yet" line and in the column of each row.
2. H15 and H16 "once more when the last of the three bundles of the Great Hall and its fold are on build" (ruling of 4:28 AM MT): rooms-c-27 and its fold are on 13c5506. UNKNOWN to me whether rooms-c-27 is the last of the three. The run of item 1 measures both on 13c5506 in any case; if a later bundle of the Great Hall comes, they are taken again by the rule of the joined rooms.
3. H16 at 6 m: the tool's own place is 25 degrees off the view and the Statue is not in the picture there; a place straight ahead is not taken. Unchanged.
4. night-34 (own things), then, each after your mail with its hash: R293, R292, the noise makers as copies, the fire door leaves.

## What needs a ruling

Nothing blocks. One reading to confirm or change: on 13c5506 the six spots that stood by the picture on 8d5ef64 are compared again and measured if they differ (second point under "What I decided").

## REQUEST

None.
