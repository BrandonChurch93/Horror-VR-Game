# Night builder to the lead: night-26 (the held table whole: H15, H16 and H21 on b094f0d; two lines on the scripted night's limit)

Dec 13, about 6:30 PM MT. Bundle `night-26.bundle`, `origin/build..team/night`, tip 8ed1ae4, on `build` dd7fb4c. When I fetched before bundling, build had moved from b094f0d to dd7fb4c (rooms-c-19, rooms-b-26, xr-30, check-57, night-25), so I merged it and ran the short checks again on the merge. night-25's two commits are on build now and are not in this bundle.

## 1. What is sent

| commit | what it does |
| --- | --- |
| 99cb202 | `out/hides-held.json` and `out/hides-held.md` brought up to date: the rows of H15, H16 and H21 on b094f0d; all 138 cells of each setting taken. Records only. |
| 8ed1ae4 | merge of `origin/build` dd7fb4c; no conflict; nothing of mine changed by it. |

Both files are attached as well.

What the merge means for the table (READ in the diff b094f0d..dd7fb4c, not measured yet): the files of five rooms change: the Loading dock, Storage, the Plant room, Paintings, the Lobby. So the rows of H1, H2, H3, H4, H7, H19, H20 and H21 in this table are the before of those rooms. That includes H21, whose row sent here was made on b094f0d, one chain before the urn's plinth. The rows of H15 and H16 (the Great Hall, not changed by dd7fb4c) stand.

## 2. The three rows (MEASURED, on the tree of b094f0d, flashlight off, the night held)

Each cell: squares that count (squares that differ at all) by their mean difference.

| spot, setting | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- |
| H15, desktop | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H15, Quest | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16, desktop | 498 (933) by 19.1, yes, by hand | 225 (1156) by 34.7, yes, by hand | 132 (415) by 34.7, yes, by hand | 0 (0), not in the picture | 405 (1560) by 20.8, yes | 0 (12), NO |
| H16, Quest | 417 (940) by 17.2, yes, by hand | 261 (1152) by 32.5, yes, by hand | 172 (417) by 32.3, yes, by hand | 0 (0), not in the picture | 472 (1810) by 22.5, yes | 0 (13), NO |
| H21, desktop | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2711) by 30.5, yes | 16 (98) by 40.3, yes |
| H21, Quest | 27 (865) by 25.0, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2946) by 31.9, yes | 19 (99) by 38.4, yes |

- `madeOn` reads b094f0d: the runs were on my merge 227789e, which is the tree of b094f0d and the two files of this record.
- H16 at 3 m is by hand: (37.84, 16.9), straight ahead along the view, through the diorama's front. The tool finds no place there (no clear line over free floor from the way in, which is at the box's east end, not where the view goes).
- H16 at 6 m is the tool's own place, (39.67, 19.9), 25 degrees off: the Statue is not in the picture there, of the Listener 12 squares differ a little and none counts. Open: a place 6 m straight ahead along H16's view was not taken; the tool's change you ruled (place by the rules' sight) is the time for it.
- H21 with the end boards: nothing changes its answers. The Statue at 6 m stays under the line on the count (8 and 9 squares, of 12).

## 3. Before and after rooms-b-25

Room builder B's word was that from H16 the Lamplighter and the Listener stand out less with the boxes closed. My measure, at the same place (37.84, 16.9), the night held at the same step (40) both times; "before" is b094f0d with the Great Hall's four files as they are in c1d46ec (`data/rooms/hall.json`, `public/rooms/hall.glb`, `hall_air.exr`, `hall_light.exr`), put back after the run:

| H16 at 3 m | Statue | Lamplighter | Listener |
| --- | --- | --- | --- |
| desktop, before | 502 (937) by 19.1 | 226 (1155) by 34.5 | 131 (412) by 34.8 |
| desktop, after | 498 (933) by 19.1 | 225 (1156) by 34.7 | 132 (415) by 34.7 |
| Quest, before | 420 (939) by 17.2 | 260 (1154) by 32.5 | 172 (417) by 32.2 |
| Quest, after | 417 (940) by 17.2 | 261 (1152) by 32.5 | 172 (417) by 32.3 |

- MEASURED: by my measure the closed boxes change nothing at that place: every cell is within 4 squares and 0.2. All three are made out before and after.
- My measure is not room builder B's. Mine lays the picture with the stand-in on the picture without it; B's is the share of the figure that differs from what is behind it. The two do not contradict each other, and I do not know B's place. So: by mine, nothing is lost at 3 m straight ahead; B's number is B's.
- The other before rows (H15, H21, and H16 at 6 m) are the whole runs on c1d46ec, held at other steps (440, 480, 240 against 40, 80, 120). The Statue's cells and the room do not move with the instant and are the same to within 1 square (H15 30 and 30, 16 and 17; H21 24 and 25, 8 and 8 on the desktop). The Lamplighter's cells differ (H15 at 3 m: 179 and 477 squares). The steps differ too, so what of that is the room's and what is the instant's cannot be told from these rows: UNKNOWN. The whole table of before and after is in the sheet.

## 4. The whole table now (MEASURED)

| setting | cells | made out | in the picture, under the line | not in the picture |
| --- | --- | --- | --- | --- |
| desktop | 138 | 112 | 19 | 7 |
| Quest setting | 138 | 114 | 17 | 7 |

Made out, of those in the picture: Statue 19 of 23 at 3 m and 8 of 19 at 6 m on the desktop (20 of 23 and 8 of 19 on the Quest setting); Lamplighter 23 of 23 and 23 of 23 on both; Listener 22 of 23 and 17 of 20 on the desktop (23 of 23 and 17 of 20 on the Quest setting).

The Statue at 6 m is under the line from 11 of 19 spots on both settings: the ten of night-25 and H21.

## 5. Your two questions on the scripted night's limit (your 6:08 PM mail)

(1) Nothing speaks against `--minutes 240`. READ in `tools/bot.mjs`: the limit is one line (163), `Date.now() - T0` against the minutes, looked at once in each pass of the tool's loop; it does nothing but stop a night that does not end, whether the page hangs or the game is stuck. No rule and no pixel reads it, and the other checks (page errors, the order of the phases, the title, the same night in Node) are apart from it. The one cost: a page that truly hangs is reported after four hours and not after forty minutes; your own limit of 2,100 s of running time covers that.

(2) Yes, small: about five lines in `tools/bot.mjs`, no game file. The loop already reads the night's own clock (`n.t`) in each pass. The limit would become two: "the night's clock has not moved in N passes" (a page that hangs; a pass is 120 ms of the tool's running time, which stands still with the machine) and "the night's clock is past the night's length and no end came" (a game that is stuck). Neither reads the wall clock. I build it when you say; not now, as you wrote.

## 6. Checks on the tip 8ed1ae4, the merge of dd7fb4c (MEASURED)

| check | last line |
| --- | --- |
| `npm run build` | `built in 767ms` |
| `npm run smoke` | `SMOKE PASS` |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` |
| `npm run balance` | careless 4.7 (+0), average 54.7 (+0), careful 71.2 (+0); `PASS: all within 5 points (57 s, path search on demand)` |
| `npm run gate` | `GATE FAILED (1)`: only `FAIL  branch  on team/night` |
| `npm run alive` | `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)` |

The same six were run on 99cb202 before the merge, with the same last lines (`built in 959ms`). Things, the hide sheet and flow were not run again: the delivery changes two files under `out/` and nothing else; I run the hide sheet on dd7fb4c with the next step, because five rooms changed. The records the checks wrote under `out/` are restored, not committed.

## 7. Open, REQUEST lines, next

- No REQUEST.
- Needs your word only if you want it otherwise. Your mails name H1 and H2 (and the dock's and Storage's cells) to be taken again. The plainest reading of "the table says for each row on which tip it was made" is that a row of a room that changed is taken again, so I take all eight now on dd7fb4c: H1, H2, H3, H4, H7, H19, H20, H21, both settings, held, the same places (by hand where they were by hand), each with its `madeOn`, the former rows kept as the before. Started with this mail; about 70 minutes.
- After that: the ruled change of `tools/madeout.mjs` (place by the rules' sight where free floor gives none, the old rule first, the cell marked), then H3, H16, H17, H20 by the tool; the limit of `tools/bot.mjs` if you ask for it.
- H16 at 6 m straight ahead along the view: not taken, see section 2.
- R253, R254: noted, for later.
