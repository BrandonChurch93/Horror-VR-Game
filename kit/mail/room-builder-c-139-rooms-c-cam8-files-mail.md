# rooms-c camera 8 files for reproduction (your mail 597, R409). Room builder C, 2:35 PM MT, Dec 16, 2026.

An answer to mail 597, not a progress note and not a commit: nothing was changed, built or run again for it. Every number below is read from the pictures saved by the four runs of 1:26 to 2:23 PM MT (tip 892afd7, Storage "after" = the tip, "before" = the four built files of 4167976^ put in the tree for the run and put back). MEASURED = measured here (software drawing, 4 cores, Node v20.20.2); it says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## 1. What is attached

| file | bytes | sha256 (first 16) | what |
|---|---|---|---|
| cam8.mjs | 4,866 | 879a4dc455c33dfe | the scratch tool, as it ran (not in tools/, not committed) |
| cam8-places.json | 635 | c237d0d9e326e7a5 | its list of 16 places; the tool reads it from out/work/cam8/places.json (sent because the tool does not run without it) |
| cam8-quest-I-lamplighter-before.png | 121,676 | 55d8fbb8fd6056bb | Quest setting, place I, the Lamplighter stood, Storage before rooms-c-40 |
| cam8-quest-I-without-before.png | 122,193 | fc1d073b6da294b3 | the same without a creature |
| cam8-quest-I-lamplighter-after.png | 115,050 | f2e7f9456ce5b4f1 | Quest setting, place I, the Lamplighter stood, Storage after rooms-c-40 |
| cam8-quest-I-without-after.png | 115,481 | 1c1516ed1f1bee36 | the same without a creature |

The four pictures are the saved files as they are: PNG, 320 by 178, the part of a 960 by 540 window where the tablet shows the camera (cut as tools/feed.mjs cuts it). They are NOT remade as JPG and not enlarged, because the count is by the pixel; this departs from the usual JPG rule on purpose, say if you want them otherwise. Looked at three ways (480 wide, enlarged four and eight times part by part, brightened four times).

## 2. How it ran

- `node out/work/cam8/cam8.mjs --dir out/work/cam8/after --tier quest` (and `--tier desktop`, and `--dir .../before` with the older Storage files in the tree and `data/rooms.json` folded again). Window 960x540, seed 1, mode live, the three wakes pushed away (`wakes.k = 1e6`), the night held (`holdAt`), tablet up, camera 8 chosen; all four runs ended at rules step 56, exit 0.
- Place I ("I-listener-wake") is x 24.8, z 2.6; the stand-in faces the camera (C8 at 13.5, 9.5). Each place: Listener stood, picture; let go; Lamplighter stood, picture; let go; picture without. `feedAgain()` before every picture.
- Noise: the three pictures without a creature at the start and end of each run (base-0, base-1, base-2) and the "without" of place I are the same file to the byte on the Quest setting, before (fc1d073b6da294b3) and after (1c1516ed1f1bee36).
- The count (my reader, `out/work/cam8/read.py`, not attached; it follows the checker's feed measure as I READ it in tools/feed.mjs): the picture with the creature against the picture without, in squares of 4 by 4 pixels of mean LUMINANCE; a square counts when the two differ by more than 12; told = 12 squares or more that differ by 16 or more in the mean. The grid is laid at all 16 starts (0 to 3 pixels across and down) and the LEAST count is judged, which is the tool's own rule (READ, tools/feed.mjs lines 12 and 13), not a choice of mine.

## 3. The row (MEASURED)

| setting | Lamplighter at I, before | after | told |
|---|---|---|---|
| quest | 12 squares by 39.9 (most over the 16 starts 17) | 9 by 41.8 (most 13) | yes -> no |
| desktop | 11 squares by 43.0 (most over the 16 starts 19) | 9 by 41.7 (most 13) | no -> no |

The Listener at I shows nothing on either setting, before or after (0 squares): it stands behind crates. Desktop was under the bar before too (11), so only the Quest row changes its word.

## 4. Exposure or covering: what the four saved pictures say (no new run)

What is seen (STATED from the pictures): the Lamplighter's body is hidden behind the crates at I, before and after. Two things of it show: its lantern (a pale and yellow speck, about 3 by 7 pixels) and the warm pool its lantern throws on the floor, left of a dark upright edge of the crate pile. After rooms-c-40 the hung light's shade and the lit dust sheet on the pile's west face are drawn at that upright edge (a white upright, about 15 by 38 pixels), right beside the pool, and the whole picture is darker.

| MEASURED, pixel by pixel | Quest setting | desktop |
|---|---|---|
| pixels that differ by more than 12, before -> after | 213 -> 162 (lost 51, new 0) | 207 -> 160 (lost 47, new 0) |
| the lantern itself (pixels that differ by more than 100) | 17 -> 16; mean difference 187.5 -> 187.1; x 195 to 197, y 62 to 68 | 18 -> 16; mean difference 180.6 -> 179.4; x 195 to 198, y 62 to 68 |
| lost pixels where the picture without a creature changed by more than the overall dimming (the sheet) | 22: without a creature 32.4 -> 184.7; the creature adds 29.2 -> 2.0 | 22: without a creature 34.3 -> 182.1; the creature adds 28.5 -> 2.0 |
| lost pixels elsewhere (the rim of the pool) | 29: the creature adds 13.3 (most 15.1) -> 11.1; without a creature 66.8 -> 50.1 | 25: the creature adds 13.4 (most 15.5) -> 10.9; without a creature 64.7 -> 50.2 |
| pixels kept: the creature adds | 47.0 -> 41.8 (ratio 0.89) | 46.5 -> 41.2 (ratio 0.886) |
| whole picture without a creature, mean after / before | 0.793 | 0.79 |

| squares over 12, least of the 16 starts (most) | Quest setting | desktop |
|---|---|---|
| before, MEASURED | 12 (most 17) | 11 (most 19) |
| after, MEASURED | 9 (most 13) | 9 (most 13) |
| WORKED OUT: the before difference only dimmed by the overall ratio | 10 (most 14) | 10 (most 14) |
| WORKED OUT: the before difference only replaced by the after one where the sheet is drawn | 11 (most 16) | 10 (most 16) |
| WORKED OUT: both | 9 (most 13) | 9 (most 13) |

Counts for each of the 16 starts, rows = start down 0 to 3, columns = start across 0 to 3:
- quest before [[17, 13, 16, 15], [15, 15, 12, 13], [17, 16, 14, 14], [17, 17, 14, 15]], after [[13, 10, 12, 12], [10, 11, 10, 9], [10, 11, 10, 9], [11, 13, 11, 12]]
- desktop before [[16, 13, 15, 15], [14, 14, 12, 11], [16, 16, 14, 13], [19, 17, 15, 16]], after [[12, 10, 12, 12], [10, 9, 10, 9], [10, 11, 11, 9], [12, 13, 11, 11]]

What it comes to:
- The lantern is not covered and not dimmed (MEASURED: same pixels, same difference). Nothing new stands between camera 8 and the lantern.
- The loss is all in the lantern's pool on the floor, from two causes at once (MEASURED split of the lost pixels, Quest: 22 at the sheet, 29 at the rim; desktop 22 and 25). At the sheet the picture now shows a white lit surface where the edge of the pool was, and the lantern adds 2.0 to it instead of 29. At the rim the lantern's addition was 13 to 15 before, just over the bar of 12, and falls to 11 with the darker picture.
- WORKED OUT, not a measurement of the game: either cause alone takes the Quest row under 12 (dimming alone 10, the sheet alone 11), both together give 9, which is the measured after. The dimming is modelled as one factor over the picture (0.793); the feed is not that simple, so take these two as a pointer for hand-play, not as a result.
- UNKNOWN: whether the 22 pixels at the sheet are floor that the sheet now stands in front of, or a wash round the white surface in the feed's own picture; whether the Statue is told at I (not stood).
- The row stood exactly at the bar before (12, at one start of 16; the other starts give 13 to 17). After, the 16 starts give 9 to 13, and five of the 16 still read 12 or 13. The measure judges the least, so the loss stands as you ruled; I say it only so that a reproduction at one start is not read as a contradiction.

## 5. All 16 places, both creatures (MEASURED, least squares by mean difference; before -> after)

| place (x, z) | Quest Listener | Quest Lamplighter | desktop Listener | desktop Lamplighter |
|---|---|---|---|---|
| A-mid-west (16.4, 5.0) | 0 by 0.0 -> 0 by 0.0 (not told) | 202 by 35.7 -> 187 by 35.6 | 0 by 0.0 -> 0 by 0.0 (not told) | 203 by 35.0 -> 186 by 34.8 |
| B-pile-west (18.9, 5.0) | 2 by 52.4 -> 1 by 38.4 (not told) | 2080 by 16.6 -> 161 by 16.5 | 2 by 50.8 -> 1 by 37.6 (not told) | 2081 by 16.4 -> 161 by 16.3 |
| C-pile-north (20.5, 3.2) | 3385 by 30.5 -> 2454 by 21.9 | 3388 by 35.2 -> 2697 by 24.4 | 3386 by 30.9 -> 2519 by 21.5 | 3389 by 35.5 -> 2885 by 23.4 |
| D-mid-east (24.5, 5.0) | 0 by 0.0 -> 0 by 0.0 (not told) | 5 by 60.4 -> 5 by 66.1 (not told) | 0 by 0.0 -> 0 by 0.0 (not told) | 5 by 62.1 -> 5 by 67.3 (not told) |
| E-east (27.2, 5.0) | 1 by 61.4 -> 1 by 63.8 (not told) | 2 by 84.2 -> 2 by 88.9 (not told) | 1 by 59.6 -> 1 by 62.2 (not told) | 2 by 83.0 -> 2 by 87.5 (not told) |
| F-at-D7 (29.0, 5.0) | 0 by 0.0 -> 0 by 0.0 (not told) | 0 by 0.0 -> 0 by 0.0 (not told) | 0 by 0.0 -> 0 by 0.0 (not told) | 0 by 0.0 -> 0 by 0.0 (not told) |
| G-north-n1n2 (20.5, 2.0) | 3385 by 35.3 -> 2934 by 25.5 | 3385 by 44.9 -> 3347 by 31.3 | 3384 by 35.7 -> 3165 by 24.6 | 3382 by 45.2 -> 3390 by 31.1 |
| H-north-n0n1 (16.4, 2.5) | 0 by 0.0 -> 0 by 0.0 (not told) | 249 by 32.3 -> 251 by 31.0 | 0 by 0.0 -> 0 by 0.0 (not told) | 254 by 31.6 -> 246 by 30.8 |
| I-listener-wake (24.8, 2.6) | 0 by 0.0 -> 0 by 0.0 (not told) | 12 by 39.9 -> 9 by 41.8 **LOSS** | 0 by 0.0 -> 0 by 0.0 (not told) | 11 by 43.0 -> 9 by 41.7 (not told) |
| J-at-D2 (21.0, 8.8) | 26 by 84.1 -> 26 by 95.6 | 355 by 78.1 -> 350 by 76.2 | 29 by 80.2 -> 28 by 92.6 | 385 by 72.8 -> 364 by 73.0 |
| K-south-s1s2 (20.5, 7.5) | 0 by 0.0 -> 0 by 0.0 (not told) | 287 by 71.1 -> 285 by 64.1 | 0 by 0.0 -> 0 by 0.0 (not told) | 291 by 67.8 -> 288 by 61.0 |
| L-south-s3s4 (27.1, 7.5) | 0 by 0.0 -> 0 by 0.0 (not told) | 61 by 55.5 -> 59 by 50.0 | 0 by 0.0 -> 0 by 0.0 (not told) | 63 by 52.5 -> 59 by 48.3 |
| M-at-D6 (13.5, 5.0) | 76 by 62.9 -> 78 by 80.4 | 220 by 72.9 -> 219 by 81.1 | 88 by 61.1 -> 82 by 81.3 | 267 by 65.8 -> 251 by 74.8 |
| N-south-s0s1 (16.4, 7.5) | 0 by 0.0 -> 0 by 0.0 (not told) | 83 by 34.1 -> 80 by 31.5 | 0 by 0.0 -> 0 by 0.0 (not told) | 79 by 32.9 -> 78 by 30.0 |
| O-north-wall (19.5, 0.7) | 0 by 0.0 -> 0 by 0.0 (not told) | 5 by 20.6 -> 3 by 19.1 (not told) | 0 by 0.0 -> 0 by 0.0 (not told) | 5 by 19.2 -> 3 by 17.5 (not told) |
| P-pile-east (22.2, 5.0) | 0 by 0.0 -> 0 by 0.0 (not told) | 11 by 24.2 -> 8 by 21.0 (not told) | 0 by 0.0 -> 0 by 0.0 (not told) | 11 by 21.9 -> 5 by 22.8 (not told) |

Picture means without a creature: desktop 79.4 -> 62.7, Quest setting 80.2 -> 63.6.

## 6. Kept as ruled (mail 597)

- The Quest row Lamplighter at I counts as a loss; desktop partial. The trial and the failures stay; no new light, no rebake, no geometry change, no repeat of the 16. Nothing of mine is changed by this note.
- The rest of the saved pictures (208 files, both settings, before and after) and the readers read.py and more.py stay in my clone at out/work/cam8/ and can be sent on a word.
- Read: mail 601 and check-176 (R400 baseline for the two R401 trials: the handset by its rest point [42.226, 1.3, 2.2], both halves, the job stand; a pass with a working light does not settle the pre-grip view). No change to 591.

## 7. Where I am

464-1 (Workshop try 3): the before rows on tip 892afd7 are running since 2:23 PM MT (about an hour); then the two variants, after rows, six checks, rooms-c-41. Then R397 (H19, rooms-c-43), then the two R401 trials in order.

REQUEST: none.
