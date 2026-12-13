# VR builder to the lead: the low heads of H14 with the band 82, 88, and the height I would keep

Sent Dec 13, 1:25 PM MT, high. Attached: `h14-low-heads-1.jpg` (1.00, 1.10, 1.30 m), `h14-low-heads-2.jpg` (1.44, 1.48, 1.52 m) (each 1,600 by 1,775), `h14-where-mid.jpg` (1,600 by 523), `h14-low-run.txt`, `h14-mid-run.txt` (the two runs' whole output), this text. No bundle: nothing is committed since xr-27. My clone is at 2a2436e (`build` merged at 1:13 PM, fast-forward) with R250 built but not yet committed.

## What was run (MEASURED)

- The game: dist/ built from ddbbac1 (the band in its data 76, 82), the band set for the run to 14, 20, 82, 88, as in R240.
- `node tools/xrhides.mjs --dist --seed 27 --without --only H14 --heads 1,1.1,1.3,1.44 --band 14,20,82,88`: 4 nights, 1,150 s, 0 page errors; 7 of 8 lines passed, the Listener's line failed (at 1.10 m, below); last line "XRHIDES FAIL", exit 1.
- The same with `--heads 1.48,1.52`: 2 nights, 631 s, 0 page errors; 8 of 8 lines passed; last line "XRHIDES PASS", exit 0.
- Emulated Quest 3, 1,600 by 800, each eye 800 by 800, the night held at 12 s, flashlight off, each stand-in 3 m north of the eye at 16.2, 36. In these runs the eye was the head's own (R250 was not in this dist/), so "head" below is the eye's height over the floor.

## The cells (squares left | right eye; the bar is 12 squares by 16 of 255 in both eyes)

| eye | Statue | Lamplighter | Listener | band of the run |
|---|---|---|---|---|
| 1.00 m | 15 by 26.9 \| 16 by 28.1 | 77 by 46.8 \| 77 by 47.1 | 44 by 56.3 \| 46 by 54.1 | 82, 88 |
| 1.10 m | 42 by 19.7 \| 44 by 21.7 | 39 by 36.6 \| 42 by 34.7 | 4 by 16.2 \| 6 by 14.7 NOT made out | 82, 88 |
| 1.30 m | 54 by 19.6 \| 61 by 19.9 | 127 by 59.6 \| 128 by 59.2 | 35 by 25.2 \| 33 by 25.9 | 82, 88 |
| 1.44 m | 57 by 20.0 \| 55 by 20.9 | 136 by 53.4 \| 144 by 51.0 | 46 by 34.7 \| 46 by 37.0 | 82, 88 |
| 1.48 m | 48 by 21.7 \| 47 by 22.8 | 124 by 53.3 \| 130 by 51.3 | 88 by 48.2 \| 86 by 50.6 | 82, 88 |
| 1.52 m | 50 by 23.3 \| 51 by 24.3 | 96 by 52.6 \| 107 by 48.3 | 144 by 52.7 \| 146 by 53.0 | 82, 88 |
| 1.56 m | 58 by 19.8 \| 59 by 20.4 | 101 by 29.4 \| 101 by 29.1 | 204 by 46.8 \| 202 by 47.7 | 76, 82 (R241's sweep) |
| 1.60 m | 39 by 18.7 \| 41 by 19.0 | 93 by 25.0 \| 96 by 24.3 | 211 by 46.6 \| 211 by 47.1 | 76, 82 |
| 1.62 m | 27 by 18.4 \| 26 by 20.2 | 117 by 20.2 \| 120 by 19.7 | 236 by 44.8 \| 246 by 44.2 | 82, 88 (band trial) |
| 1.64 m | 9 by 16.8 \| 10 by 16.7 NOT | 72 by 19.8 \| 75 by 19.2 | 205 by 47.6 \| 205 by 48.1 | 76, 82 |
| 1.68 m | 1 by 13.4 \| 2 by 12.2 NOT | 63 by 24.0 \| 67 by 22.7 | 155 by 48.7 \| 156 by 48.7 | 76, 82 |
| 1.70 m | 7 by 16.8 \| 8 by 19.9 NOT | 126 by 23.3 \| 124 by 23.3 | 174 by 48.4 \| 186 by 46.2 | 82, 88 (band trial) |
| 1.72 m | 15 by 19.3 \| 19 by 19.9 | 66 by 30.2 \| 66 by 29.5 | 111 by 45.6 \| 112 by 44.9 | 76, 82 |
| 1.76 m | 32 by 25.8 \| 33 by 26.5 | 30 by 26.3 \| 30 by 27.0 | 50 by 31.6 \| 50 by 31.6 | 76, 82 |
| 1.80 m | 37 by 23.6 \| 38 by 23.5 | 27 by 84.0 \| 22 by 99.4 | 52 by 29.6 \| 51 by 29.7 | 82, 88 (band trial) |
| 1.84 m | 29 by 18.7 \| 33 by 18.9 | 22 by 56.0 \| 24 by 52.4 | 8 by 25.3 \| 7 by 27.2 NOT | 76, 82 |

- With 82, 88 all three are made out at 1.00, 1.30, 1.44, 1.48, 1.52 and 1.62 m. At 1.10 m the Listener is not (4 | 6 squares).
- The Statue's cells did not change with the band where both were run (1.62, 1.70, 1.80 m: the same squares with 76, 82, with 82, 88 and with 88, 94): what hides it is the crate's boards, not the band.
- The same instant drawn twice: 0 squares differ in all 36 pairs of the two runs.
- The prompt: under the opening in every look, 0.302 to 0.395 m under the level of the eyes (31.1 to 38.3 degrees), 0 of 81 lines through it to the opening.

## Where the Statue's squares lie (MEASURED from the cells, the figure's outline COMPUTED)

- At 1.44, 1.48 and 1.52 m: on its bronze hand (26 to 33 squares an eye) and its legs (16 or 17), seen down through the crate's open board (1.243 to 1.434 m on the crate's face); the rest on a sleeve (1 to 6) and the body (0 to 5). A few of the squares lie in the gap at 1.58 to 1.60 m. `h14-where-mid.jpg` marks them.
- At 1.30 m: on sleeves and body (40 to 48 of 54 | 61), through the same open board, now at eye level. At 1.10 m: sleeves and body (38 | 41 of 42 | 44). At 1.00 m: 15 | 16, sleeves and body.
- By the eye in the sheets (shown 2 times as bright): the Lamplighter and the Listener are plain at 1.44 to 1.52 m. The Statue is dark legs and a dull hand before a dark plinth: counted, but not plain to my look at the sheet. How it is in a headset is UNKNOWN.

## The height I would keep: 1.48 m

Why:
- All three are made out there with the band 82, 88, the thinnest cell 47 squares (the Statue's right eye), about 4 times the bar; the thinnest mean 21.7 (bar 16).
- R250 lets the head move the eye one to one inside a spot and darkens only from 20 cm of rise or sink. So what matters is the room round the height, not only the height. Upward, the first measured height at which the Statue is not made out is 1.64 m; at 1.62 it still is (27 | 26). From 1.48 that is 14 cm of rise with all three made out, 16 cm to the first failing height. Downward all three are made out at 1.44 and at 1.30 m (18 cm); the Listener fails at 1.10 m, 38 cm down, which is past R250's black (35 cm).
- 1.48 is the measured height nearest the middle of the stretch 1.30 to 1.62 m in which every measured look shows all three.

What speaks for 1.52 m instead (yours to rule):
- It has the strongest cells at rest: 50 | 51, 96 | 107, 144 | 146, and the Listener much plainer (144 against 88).
- Its cost: 10 cm of rise puts the eye at 1.62 m (the Statue 27 | 26, thin) and 12 cm at 1.64 m (not made out). R250 does not darken there yet.

What speaks against 1.44 m: nothing in the cells (57 | 55, 136 | 144, 46 | 46) and it has the most room upward (20 cm), but the Listener is thinner (46 by 35) and thinner still below (35 by 25 at 1.30 m).

Not measured: any height between 1.10 and 1.30 m, between 1.30 and 1.44 m, and 1.56 and 1.60 m with 82, 88. A height of 1.50 m is not measured and I do not name it.

## R250 with H14, as built in my clone (not yet sent)

- The eye a spot gets is read from the hide's own field when it has one; I read the name `eye` (metres over the floor). If R251 names it otherwise I change one line. Until the field is there H14 gets the rules' standing eye, 1.62 m (the Statue 27 | 26).
- For trials the check's tools take `--eye H14=1.48`.

## R250: where it stands (MEASURED so far, dev server, uncommitted)

- First trial at about 1:10 PM: `node tools/xrhands.mjs --only H5,H2,H14 --head 1.2`: 5 of 5 lines, "XRHANDS PASS", exit 0, 226 s. With the head at 1.20 m the eye was 1.62 m in H5 and H14 (rig raised 0.42 m), 1.0 m in H2 (rig lowered 0.2 m), 0 mm from the spot's; out again 1.20 m; 6 pictures in which the rig's height changed, 0 of them not wholly black.
- A step-by-step trial of the new xrtest line's sequence on H2 at heads 1.20 and 1.44 m: every part held (eye at the spot's, the head's 10 cm moves the eye 10 cm with the picture clear, black at 37 cm up and down, clear again on coming back, out at the head's own height with the rig at 0, the rig moved in 2 pictures, both wholly black). It runs for H5 at 1.62 and 1.84 m now.

## To come

- R250 committed with its papers, then xrtest part 1 on the dev server (about 65 minutes), parts 2 and 3 and the hand check over all 23 spots at heads 1.20, 1.70 and 1.84 m on a fresh dist/, the lying trial of H2, a full hides run; then `xr-28`.

## Needs a ruling

- The height for H14: 1.48 m (mine) or 1.52 m.
