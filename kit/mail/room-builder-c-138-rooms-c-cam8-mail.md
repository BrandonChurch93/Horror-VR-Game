rooms-c note (LOW): camera 8 (Storage) after rooms-c-40, checked for lost information (your mail 499). Room builder C, 2:25 PM MT, Dec 16. Nothing changed, no bundle.

SENT: `rooms-c-cam8-mail.md` (rows of 16 places, both settings), one picture.

HOW: the tablet's own picture of camera 8 in the live game, the Listener and the Lamplighter stood at 16 places in Storage, before and after rooms-c-40, both settings; the checker's feed measure (12 squares by 16). MEASURED here.

FOUND:
- Darker, not emptier: mean 79.4 -> 62.7 desktop, 80.2 -> 63.6 Quest setting; share over 16 stays 99.7 to 99.9 in 100. Cause READ: the feed's own gain.
- Told before = told after in 32 of 32 rows on desktop, 31 of 32 on the Quest setting. The one: Lamplighter by the Listener's crate, 12 -> 9 squares (it stood exactly at the bar). Two more small sights of its lantern shrink (11 -> 5, 5 -> 3) without changing their word.
- Not from rooms-c-40, but seen: the Listener is hidden from camera 8 by shelves and crates at 10 of 16 places, before and after; at D7 neither creature shows; a pale creature in a light darkens the whole picture, before and after.
- Statue not stood: UNKNOWN.

RULING NEEDED: whether the 12 -> 9 row counts as a loss. I change nothing without your word. REQUEST: none.

NOW: 464-1 (Workshop) before-rows running; then R397; then the two R401 trials (your mail 591, read).

---

# Camera 8 (Storage) after rooms-c-40: is anything the player needs lost in the darker picture? (your mail 499; room builder C), 2:25 PM MT, Dec 16

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20.20.2); it says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). READ = read in a file. WORKED OUT = reckoned by me. UNKNOWN = not known to me. Nothing is committed, built or changed for this note; no bundle.

## 1. What was done

- A scratch tool of mine (`out/work/cam8/cam8.mjs`, not in `tools/`, not committed), made after `tools/feed.mjs`: the live game, the night held at one rules step (step 56 in all four runs), the tablet up on camera 8, a creature's stand-in stood (`window.__game.stand`, R111) at each of 16 places in Storage, facing the camera; the camera's picture cut out of the window as `tools/feed.mjs` cuts it (320 by 178 pixels). At each place: the Listener, the Lamplighter, and nothing. The Statue was not stood (UNKNOWN for it here; rooms-c-40 holds its rows from under the van).
- Twice: on the tip 892afd7 (AFTER: Storage of rooms-c-40, `storage.glb` 289,848 bytes, 09b49848fe29993a) and with the four built files of Storage of the commit before rooms-c-40 put in the tree for the run only (BEFORE: `storage.glb` 270,068 bytes, c3f31d4edf7b93c9), then put back (MEASURED: the tree clean after, `storage.glb` 09b49848fe29993a again). Each on the desktop setting and on the Quest setting. Run 1:26 PM to 2:23 PM MT today; all four exits 0, no error of the page.
- The measure is the hand-play checker's for the feed (READ, `tools/feed.mjs` lines 8 to 13): squares of 4 by 4 pixels that differ from the picture without the creature by more than 12 of 255, counted for all 16 starts of the grid, the least taken; TOLD = 12 or more such squares that differ by 16 or more on average. The picture without a creature is the same to the last pixel every time it is drawn (MEASURED: 0 squares differ between any two), so there is no noise in these counts.

## 2. What I find

- THE PICTURE IS DARKER, NOT EMPTIER (MEASURED). No creature: desktop mean 79.4 -> 62.7, median 68.3 -> 52.0, the darkest twentieth 36.9 -> 26.3, share over 16 99.9 -> 99.9 in 100; Quest setting mean 80.2 -> 63.6, median 70.3 -> 53.1, darkest twentieth 31.2 -> 23.2, share over 16 99.8 -> 99.7 in 100. The cause is the feed's own gain (READ, `src/game/tablet.js` lines 18 to 26: `max(1, feed level / the picture's mean)`): the hung light's pool and the pale sheet raise the raw mean, so the gain falls. Shelves, crates, floor and doors stay readable in the pictures; the black gap between the crate stacks of BEFORE is the pale sheet in AFTER.
- TOLD BEFORE AND AFTER, BY THE CHECKER'S MEASURE: of the 32 rows (16 places, two creatures) the word (yes, part, no) is the same before and after in 32 on the desktop setting and in 31 on the Quest setting. The rows whose word changes: desktop none; Quest setting I-listener-wake|lamp yes -> part (12 -> 9 squares).
- THREE SMALL SIGHTS OF THE LAMPLIGHTER SHRINK (MEASURED): at I, by the Listener's crate, 11 -> 9 squares (desktop) and 12 -> 9 (Quest setting: from just at the bar to under it); at P, east of the crate pile, 11 -> 5 and 11 -> 8; at O, at the north wall, 5 -> 3 and 5 -> 3. In all three only its lantern or its head shows over or between the crates, before and after; what shows is the same shape (section 4, picture), a few squares of it now differ by less than 12; my reading (WORKED OUT, not proved) is that this is the lower gain of the whole picture and not a thing standing in the way. This is the one loss I can measure. I did not change anything for it.
- NOT CAUSED BY rooms-c-40, BUT SEEN, SO SAID: (a) the Listener (1.0 m, on all fours) is NOT SEEN AT ALL from camera 8 at 10 of the 16 places, before and after alike (0 pixels differ); my reading is that the shelves and crates hide it (which of them, not measured). It is told at C, G, J, M; one or two squares at B and E. (b) At F, by the door D7, neither creature is seen, before or after. (c) A pale creature standing in a light darkens the WHOLE picture, before and after: at G with the Lamplighter the mean falls to 34.6 before and 32.1 after (desktop), the share over 16 to 84.1 and 79.9 in 100; the same gain. The checker's bar of half the picture over 16 holds in every picture of the four runs (the least: 76.2 in 100).
- MY READING: no creature that was told from camera 8 before is lost after, but for the Lamplighter at I on the Quest setting, which stood exactly at the bar (12) and now stands at 9. Whether that counts is yours to rule. I change nothing without your word.

## 3. The rows (MEASURED; the least count of the 16 starts, the mean difference of those squares, the largest group that touches, wide x tall in squares)

Desktop setting. A count near 3,400 is the whole picture: the creature stands in a light and the gain falls (the column "own" takes that out: the picture without it scaled by the ratio of the two medians, then the same count from one start; my own measure, WORKED OUT, not the checker's).

| place (x, z) | creature | before: squares (mean, group) | after: squares (mean, group) | told before -> after | own squares before -> after | picture mean before -> after |
|---|---|---|---|---|---|---|
| A-mid-west (16.4, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| A-mid-west (16.4, 5.0) | Lamplighter | 203 (35.0, 23x12) | 186 (34.8, 23x12) | yes -> yes | 205 -> 189 | 81.8 -> 65.1 |
| B-pile-west (18.9, 5.0) | Listener | 2 (50.8, 2x1) | 1 (37.6, 1x1) | part -> part | 2 -> 1 | 79.4 -> 62.8 |
| B-pile-west (18.9, 5.0) | Lamplighter | 2081 (16.4, 79x43) | 161 (16.3, 13x9) | yes -> yes | 343 -> 118 | 67.4 -> 56.7 |
| C-pile-north (20.5, 3.2) | Listener | 3386 (30.9, 79x43) | 2519 (21.5, 79x43) | yes -> yes | 358 -> 203 | 49.0 -> 44.5 |
| C-pile-north (20.5, 3.2) | Lamplighter | 3389 (35.5, 79x43) | 2885 (23.4, 79x43) | yes -> yes | 367 -> 219 | 44.7 -> 41.8 |
| D-mid-east (24.5, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| D-mid-east (24.5, 5.0) | Lamplighter | 5 (62.1, 3x2) | 5 (67.3, 3x2) | part -> part | 5 -> 5 | 79.6 -> 63.0 |
| E-east (27.2, 5.0) | Listener | 1 (59.6, 1x1) | 1 (62.2, 1x1) | part -> part | 1 -> 1 | 79.4 -> 62.8 |
| E-east (27.2, 5.0) | Lamplighter | 2 (83.0, 1x2) | 2 (87.5, 1x2) | part -> part | 4 -> 4 | 79.4 -> 62.8 |
| F-at-D7 (29.0, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| F-at-D7 (29.0, 5.0) | Lamplighter | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.3 -> 62.8 |
| G-north-n1n2 (20.5, 2.0) | Listener | 3384 (35.7, 79x43) | 3165 (24.6, 79x43) | yes -> yes | 361 -> 229 | 44.0 -> 39.4 |
| G-north-n1n2 (20.5, 2.0) | Lamplighter | 3382 (45.2, 79x43) | 3390 (31.1, 79x43) | yes -> yes | 350 -> 237 | 34.6 -> 32.1 |
| H-north-n0n1 (16.4, 2.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| H-north-n0n1 (16.4, 2.5) | Lamplighter | 254 (31.6, 28x18) | 246 (30.8, 25x17) | yes -> yes | 243 -> 239 | 82.3 -> 65.4 |
| I-listener-wake (24.8, 2.6) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| I-listener-wake (24.8, 2.6) | Lamplighter | 11 (43.0, 4x3) | 9 (41.7, 3x2) | part -> part | 19 -> 13 | 77.6 -> 61.8 |
| J-at-D2 (21.0, 8.8) | Listener | 29 (80.2, 7x7) | 28 (92.6, 6x8) | yes -> yes | 29 -> 28 | 80.3 -> 63.7 |
| J-at-D2 (21.0, 8.8) | Lamplighter | 385 (72.8, 25x24) | 364 (73.0, 25x24) | yes -> yes | 369 -> 354 | 88.2 -> 71.0 |
| K-south-s1s2 (20.5, 7.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| K-south-s1s2 (20.5, 7.5) | Lamplighter | 291 (67.8, 24x16) | 288 (61.0, 24x16) | yes -> yes | 290 -> 287 | 85.5 -> 68.2 |
| L-south-s3s4 (27.1, 7.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| L-south-s3s4 (27.1, 7.5) | Lamplighter | 63 (52.5, 13x8) | 59 (48.3, 13x8) | yes -> yes | 63 -> 63 | 80.5 -> 63.7 |
| M-at-D6 (13.5, 5.0) | Listener | 88 (61.1, 12x12) | 82 (81.3, 12x11) | yes -> yes | 88 -> 84 | 81.4 -> 65.1 |
| M-at-D6 (13.5, 5.0) | Lamplighter | 267 (65.8, 32x17) | 251 (74.8, 30x16) | yes -> yes | 268 -> 253 | 85.5 -> 69.1 |
| N-south-s0s1 (16.4, 7.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| N-south-s0s1 (16.4, 7.5) | Lamplighter | 79 (32.9, 18x5) | 78 (30.0, 18x5) | yes -> yes | 121 -> 96 | 75.4 -> 60.8 |
| O-north-wall (19.5, 0.7) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| O-north-wall (19.5, 0.7) | Lamplighter | 5 (19.2, 1x5) | 3 (17.5, 1x3) | part -> part | 7 -> 4 | 79.7 -> 63.0 |
| P-pile-east (22.2, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 79.4 -> 62.7 |
| P-pile-east (22.2, 5.0) | Lamplighter | 11 (21.9, 4x3) | 5 (22.8, 3x2) | part -> part | 12 -> 5 | 79.9 -> 63.1 |

Quest setting. A count near 3,400 is the whole picture: the creature stands in a light and the gain falls (the column "own" takes that out: the picture without it scaled by the ratio of the two medians, then the same count from one start; my own measure, WORKED OUT, not the checker's).

| place (x, z) | creature | before: squares (mean, group) | after: squares (mean, group) | told before -> after | own squares before -> after | picture mean before -> after |
|---|---|---|---|---|---|---|
| A-mid-west (16.4, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| A-mid-west (16.4, 5.0) | Lamplighter | 202 (35.7, 23x12) | 187 (35.6, 23x12) | yes -> yes | 205 -> 191 | 82.6 -> 66.0 |
| B-pile-west (18.9, 5.0) | Listener | 2 (52.4, 2x1) | 1 (38.4, 1x1) | part -> part | 2 -> 1 | 80.2 -> 63.6 |
| B-pile-west (18.9, 5.0) | Lamplighter | 2080 (16.6, 79x43) | 161 (16.5, 13x9) | yes -> yes | 403 -> 148 | 68.2 -> 57.5 |
| C-pile-north (20.5, 3.2) | Listener | 3385 (30.5, 79x43) | 2454 (21.9, 79x43) | yes -> yes | 392 -> 292 | 50.1 -> 45.4 |
| C-pile-north (20.5, 3.2) | Lamplighter | 3388 (35.2, 79x43) | 2697 (24.4, 79x43) | yes -> yes | 404 -> 312 | 45.8 -> 42.7 |
| D-mid-east (24.5, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| D-mid-east (24.5, 5.0) | Lamplighter | 5 (60.4, 3x2) | 5 (66.1, 3x2) | part -> part | 5 -> 5 | 80.4 -> 63.8 |
| E-east (27.2, 5.0) | Listener | 1 (61.4, 1x1) | 1 (63.8, 1x1) | part -> part | 1 -> 1 | 80.2 -> 63.6 |
| E-east (27.2, 5.0) | Lamplighter | 2 (84.2, 1x2) | 2 (88.9, 1x2) | part -> part | 4 -> 4 | 80.1 -> 63.6 |
| F-at-D7 (29.0, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| F-at-D7 (29.0, 5.0) | Lamplighter | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| G-north-n1n2 (20.5, 2.0) | Listener | 3385 (35.3, 79x43) | 2934 (25.5, 79x43) | yes -> yes | 396 -> 318 | 45.2 -> 40.4 |
| G-north-n1n2 (20.5, 2.0) | Lamplighter | 3385 (44.9, 79x43) | 3347 (31.3, 79x43) | yes -> yes | 400 -> 329 | 35.6 -> 33.0 |
| H-north-n0n1 (16.4, 2.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| H-north-n0n1 (16.4, 2.5) | Lamplighter | 249 (32.3, 30x17) | 251 (31.0, 27x18) | yes -> yes | 246 -> 237 | 82.9 -> 66.2 |
| I-listener-wake (24.8, 2.6) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| I-listener-wake (24.8, 2.6) | Lamplighter | 12 (39.9, 4x4) | 9 (41.8, 4x2) | yes -> part | 20 -> 14 | 78.4 -> 62.7 |
| J-at-D2 (21.0, 8.8) | Listener | 26 (84.1, 6x7) | 26 (95.6, 6x7) | yes -> yes | 27 -> 26 | 80.8 -> 64.3 |
| J-at-D2 (21.0, 8.8) | Lamplighter | 355 (78.1, 25x23) | 350 (76.2, 25x23) | yes -> yes | 348 -> 341 | 88.4 -> 71.4 |
| K-south-s1s2 (20.5, 7.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| K-south-s1s2 (20.5, 7.5) | Lamplighter | 287 (71.1, 24x15) | 285 (64.1, 24x15) | yes -> yes | 284 -> 285 | 86.3 -> 69.1 |
| L-south-s3s4 (27.1, 7.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| L-south-s3s4 (27.1, 7.5) | Lamplighter | 61 (55.5, 12x8) | 59 (50.0, 12x8) | yes -> yes | 63 -> 63 | 81.3 -> 64.6 |
| M-at-D6 (13.5, 5.0) | Listener | 76 (62.9, 12x11) | 78 (80.4, 12x11) | yes -> yes | 78 -> 80 | 81.5 -> 65.3 |
| M-at-D6 (13.5, 5.0) | Lamplighter | 220 (72.9, 30x15) | 219 (81.1, 30x15) | yes -> yes | 229 -> 231 | 85.1 -> 69.1 |
| N-south-s0s1 (16.4, 7.5) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| N-south-s0s1 (16.4, 7.5) | Lamplighter | 83 (34.1, 18x6) | 80 (31.5, 18x5) | yes -> yes | 123 -> 100 | 76.3 -> 61.7 |
| O-north-wall (19.5, 0.7) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| O-north-wall (19.5, 0.7) | Lamplighter | 5 (20.6, 1x5) | 3 (19.1, 1x3) | part -> part | 7 -> 4 | 80.5 -> 63.9 |
| P-pile-east (22.2, 5.0) | Listener | 0 (0.0, 0x0) | 0 (0.0, 0x0) | no -> no | 0 -> 0 | 80.2 -> 63.6 |
| P-pile-east (22.2, 5.0) | Lamplighter | 11 (24.2, 4x3) | 8 (21.0, 3x2) | part -> part | 13 -> 9 | 80.7 -> 64.0 |

## 4. Picture (JPG, quality 88; looked at three ways: 480 wide, full size part by part, brightened four times)

`rooms-c-cam8-1-camera-8-storage-before-after.jpg` (1,600 by 1,930): camera 8 on the desktop setting, enlarged 2.5 times without smoothing; left BEFORE, right AFTER; rows: no creature; the Lamplighter at I; at P; at G. What I see: AFTER is darker all over and the shelves, crates, floor and the far doors still read; the hung light's shade is a dark blob with a bright bar under it, and the sheet a bright upright strip where BEFORE has a black gap. At I only the lantern shows, a dot over the crates, in both. At P an orange spill of the lantern on the crates' side, in both. At G the figure stands pale green and plain in both and the whole picture is much darker in both. Brightened four times nothing new shows but the picture's grain. The bright green shape at the lower left corner is in every picture, before and after (UNKNOWN what it is; not mine to change here).

## 5. Open

- The Statue from camera 8: not stood here. UNKNOWN.
- The Listener unseen from camera 8 at 10 of 16 places, and both creatures unseen at D7: a matter of the camera's place and the shelves, there before rooms-c-40. Recorded, not touched.
- The whole picture darkening when a pale creature stands in a light: the feed's gain, not a room file. Recorded, not touched.
- No REQUEST. The tool and the 204 pictures are in my clone under `out/work/cam8/` (not committed).
