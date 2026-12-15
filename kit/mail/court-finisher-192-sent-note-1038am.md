# Note to the lead, 10:38 AM MT, Dec 15 (LOW) - play-61: the proof passes on both settings; the rows by room

Clock read with `TZ=America/Boise date` as this file was written: 10:38 AM MT.

## The proof on 67c722d (branch `cull`: the cure + team/play 3efc4d6)
`node tools/measure.mjs --cull --tier quest`: 9:00:24 to 9:31:53 AM MT, exit 0, last line `PASS` (numbers in my note of 9:32).
`node tools/measure.mjs --cull --tier desktop`: 9:31:53 to 10:24:37 AM MT, exit 0, last line `PASS`. MEASURED:
- Walk of the probe, 60 places x 3 states: 0 differ, control differs at 0; fewer calls with the cure at 12, 47, 46 places. Worst place picture 46 in all three states: 120 calls without, 120 with.
- Edge, 58 places: 0 differ; last pixels of the copy at 60.26 degrees off the middle (180 px on the right, 33 px on the left), first left out of the view at 63.76; left out with pixels of it in the picture: 0.
- Moved: 10 changes, 0 differ, 0 not as they must be.
- Stills of the start check, calls without/with: bust whole 79/77 (frame 45) and 78/76 (frame 240); bust broken 81/77 and 80/76; every copy shown 81/77 and 80/76; 0 px differ. In these two stills no copy lies in the picture (pixels of copies 0 on both settings): they show the calls saved, not a copy kept.
- Tablet, a held night with every copy shown: 9 of 9 cameras the same, 8 with a copy in the picture; calls with/without 25/26, 34/35, 53/54, 51/51, 30/31, 50/50, 44/44, 26/27, 25/26.
- Places compared: 263 on Quest and 263 on desktop, 0 differ on either.

## Merged (git only; no check has run on it yet)
- 51944e5: `cull` merged into team/play (no-ff). Its tree is the same as 67c722d, file for file (`git diff --stat 51944e5 cull` is empty).
- 8fd7050: build 618d7ff merged by its hash (chain197: check-123 and play-68; fetched and looked at). It brings `out/play.json` and `tools/play-eye.py` only. team/play now differs from build 618d7ff in four files, all mine: `src/core/probe.js`, `src/world/copies.js`, `tools/measure.mjs`, `tools/still.mjs`.
- No bundle yet: the wide check runs first, then the chain on 8fd7050.

## Rows by room (mail 421), `node tools/measure.mjs` on 67c722d, 10:24:37 to 10:35:50 AM MT, exit 0
The page as it stands in live mode from the 23 fixed standing points; the night's loose bodies are not shown. The last columns are the same rows on 01e6143 (play-64, 5:11 AM MT today, without the cure). Between the two trees lie play-65 to play-68, chains 192 to 197 and the cure, so the change is NOT the cure alone.

| setting | place | calls, one eye | shadow calls | frame calls (two eyes on Quest) | frame triangles | programs | on 01e6143 without the cure: calls, frame calls | change of frame calls |
|---|---|---|---|---|---|---|---|---|
| quest | start | 61 | 17 | 105 | 408111 | 40 | 61, 105 | 0 |
| quest | court-arch | 70 | 20 | 120 | 476115 | 44 | 70, 120 | 0 |
| quest | court-nw | 91 | 26 | 156 | 508333 | 47 | 88, 152 | 4 |
| quest | court-se | 75 | 19 | 131 | 477049 | 45 | 76, 132 | -1 |
| quest | court-west | 107 | 29 | 185 | 531473 | 49 | 104, 181 | 4 |
| quest | hall-arch | 53 | 13 | 93 | 180528 | 39 | 53, 93 | 0 |
| quest | hall-corner | 62 | 17 | 107 | 194362 | 40 | 62, 107 | 0 |
| quest | corridor | 80 | 20 | 140 | 174514 | 42 | 80, 140 | 0 |
| quest | dock | 34 | 9 | 59 | 78586 | 37 | 36, 62 | -3 |
| quest | armour | 84 | 20 | 148 | 310176 | 48 | 82, 146 | 2 |
| quest | antiq | 44 | 13 | 75 | 124640 | 38 | 44, 75 | 0 |
| quest | rest | 56 | 9 | 103 | 176702 | 40 | 56, 103 | 0 |
| quest | paintings | 73 | 13 | 133 | 232862 | 44 | 72, 131 | 2 |
| quest | staff | 43 | 12 | 74 | 108500 | 36 | 43, 74 | 0 |
| quest | office | 48 | 9 | 87 | 132174 | 35 | 48, 87 | 0 |
| quest | storage | 56 | 17 | 95 | 120892 | 41 | 56, 95 | 0 |
| quest | workshop | 47 | 13 | 81 | 110406 | 38 | 47, 81 | 0 |
| quest | lobby | 81 | 22 | 140 | 360161 | 47 | 78, 136 | 4 |
| quest | plant | 48 | 13 | 83 | 104942 | 41 | 48, 83 | 0 |
| quest | hall-air | 72 | 17 | 127 | 331384 | 44 | 72, 127 | 0 |
| quest | line-galleries | 81 | 16 | 146 | 314048 | 52 | 80, 144 | 2 |
| quest | line-court | 82 | 17 | 147 | 301926 | 46 | 79, 143 | 4 |
| quest | line-north | 63 | 14 | 112 | 179558 | 40 | 63, 112 | 0 |
| desktop | start | 77 | 17 | 77 | 744852 | 44 | 77, 77 | 0 |
| desktop | court-arch | 86 | 20 | 86 | 833344 | 48 | 86, 86 | 0 |
| desktop | court-nw | 107 | 26 | 107 | 851824 | 51 | 104, 104 | 3 |
| desktop | court-se | 91 | 19 | 91 | 829448 | 49 | 92, 92 | -1 |
| desktop | court-west | 123 | 29 | 123 | 867182 | 53 | 120, 120 | 3 |
| desktop | hall-arch | 69 | 13 | 69 | 176034 | 43 | 69, 69 | 0 |
| desktop | hall-corner | 78 | 17 | 78 | 190864 | 44 | 78, 78 | 0 |
| desktop | corridor | 96 | 20 | 96 | 113814 | 46 | 96, 96 | 0 |
| desktop | dock | 50 | 9 | 50 | 50934 | 41 | 52, 52 | -2 |
| desktop | armour | 100 | 20 | 100 | 340182 | 52 | 98, 98 | 2 |
| desktop | antiq | 60 | 13 | 60 | 81600 | 42 | 60, 60 | 0 |
| desktop | rest | 72 | 9 | 72 | 236956 | 44 | 72, 72 | 0 |
| desktop | paintings | 89 | 13 | 89 | 216552 | 48 | 88, 88 | 1 |
| desktop | staff | 59 | 12 | 59 | 70946 | 40 | 59, 59 | 0 |
| desktop | office | 64 | 9 | 64 | 88666 | 39 | 64, 64 | 0 |
| desktop | storage | 72 | 17 | 72 | 78984 | 45 | 72, 72 | 0 |
| desktop | workshop | 63 | 13 | 63 | 72144 | 42 | 63, 63 | 0 |
| desktop | lobby | 97 | 22 | 97 | 511136 | 51 | 94, 94 | 3 |
| desktop | plant | 64 | 13 | 64 | 68240 | 45 | 64, 64 | 0 |
| desktop | hall-air | 88 | 17 | 88 | 474068 | 48 | 88, 88 | 0 |
| desktop | line-galleries | 97 | 16 | 97 | 463877 | 56 | 96, 96 | 1 |
| desktop | line-court | 98 | 17 | 98 | 388534 | 50 | 95, 95 | 3 |
| desktop | line-north | 79 | 14 | 79 | 175554 | 44 | 79, 79 | 0 |

Read from the table (MEASURED):
- The gallery from inside (`paintings`): Quest 73 calls one eye, 133 a two-eye frame, 232,862 triangles a frame; desktop 89 calls. Under the budget of 200.
- The highest row on Quest: `court-west` 185 a frame (was 181 on 01e6143).
- Rows that rose against 01e6143 on Quest: court-nw +4, court-west +4, lobby +4, line-court +4, armour +2, paintings +2, line-galleries +2. Rows that fell: dock -3, court-se -1.
- Which piece brings the rises: UNKNOWN. It is not the cure by the proof: at each of the 263 places the calls with the bound are the same as or fewer than without it. I name the piece with the count on the tips between (your mail 440 point 5), after play-61.

## Running now
The wide check, `node tools/measure.mjs --same --grid --tier quest --things <the 19 loose bodies of the night>`, since 10:35:50 AM MT in `wt-bust`; 5 of 152 places after about 1.7 min, all the same picture so far. Then the same on desktop. Time to the end: UNKNOWN (about 50 min for Quest by this pace).

## UNKNOWN
- The wide check on both settings, and with it the unit of the mammoth (mail 386).
- The chain on 8fd7050.

No REQUEST. Nothing needs a ruling.
