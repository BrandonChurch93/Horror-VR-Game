# LOW note to the lead, 8:05 PM MT, Dec 15 (court finisher): pieces 459-1 and 495-1, the first two tries measured. No answer needed.

Clock read with `TZ=America/Boise date` as this file was written: 8:05 PM MT, Dec 15.

## The mail's text

LOW note, 8:05 PM MT, Dec 15, court finisher. Pieces 459-1 and 495-1: two of three tries measured; no answer needed yet.

MEASURED with the checker's own check of check-143, the Statue alone, as looks. Squares by mean; wanted 12 by 16.

| | H14-6m Quest | H14-6m desktop | H22-6m Quest | H22-6m desktop |
|---|---|---|---|---|
| the court as it is | 0 (strongest twelve 9.1) FAIL | 0 (8.1) FAIL | 31 by 12.9 FAIL | 0 (10.6) FAIL |
| small lamp on the north wall, 2.2 m up | 76 by 45.9 PASS | 77 by 48.7 PASS | 46 by 13.0 FAIL | 0 (10.8) FAIL |
| the same, 3.0 m up | 141 by 48.3 PASS | 142 by 47.1 PASS | 78 by 13.1 FAIL | still running |

- So far the lamp cures H14-6m and leaves H22-6m failing: the wall behind that stand-in lies 2.4 m west of the lamp (WORKED OUT).
- Fixed views, lamp at 2.2 m, mean of 255: room picture view 16.11 to 17.00 Quest, 17.27 to 17.93 desktop, 17.41 to 18.06 Film; wide view 18.15 to 18.43, 19.29 to 19.48, 19.34 to 19.52. Whether that is plainly lighter is yours to say; one picture attached.

The third try (over the arch) ends about 8:27 PM MT; then the full mail.

REQUEST: none.

Attached: sent-note-0806pm.md, one picture.

## How it was measured
- Side tree on check-143's tip 331f0e0 (the game of build a0c656d), the court's four built files of each try copied in; `node tools/play.mjs --only hidesee --who H14 --at 6@10 --dev --tier <setting> --shots --to <file>` and `--who H22 --at 6@-32`. `--at` gives the place by hand (metres@degrees from the middle of the view): for H14 the rule's own place (10 degrees right, 17.24, 33.09), for H22 the checker's place by hand (32 degrees left, 18.02, 34.41). The check then stands the Statue alone; the row's own line is not written, the answer is a look "H14-at-6m@10", "H22-at-6m@-32". The measure and the bar are the row's.
- The tries: `room.py --room sculpture ... --lamp night:17.78,2.2,30.31 --out <folder>` and `night:17.78,3.0,30.31`, the bake as for the court (1024, 64 samples; wear 2048). The lamp is the builder's night light (cold, #a9c0ff, 0.063 times its height squared in candela: 0.305 at 2.2 m, 0.567 at 3.0 m) in its scoop shade on the north wall, straight behind the stand-in of H14 as the crate sees it.
- Times: the court as it is 7:25 to 7:36 PM MT, the lamp at 2.2 m 7:40 to 7:51 PM MT, at 3.0 m from 7:56 PM MT.

## The rows in full
| try | row | setting | answer | squares by mean | strongest twelve (twelfth) |
|---|---|---|---|---|---|
| the court as it is | H14-6m | Quest | FAIL | 0 | 9.1 (8.6) |
| the court as it is | H22-6m | Quest | FAIL | 31 by 12.9 | 13.6 (13.1) |
| the court as it is | H14-6m | desktop | FAIL | 0 | 8.1 (7.6) |
| the court as it is | H22-6m | desktop | FAIL | 0 | 10.6 (10.2) |
| lamp at 2.2 m | H14-6m | Quest | PASS | 76 by 45.9 | 127.3 (69) |
| lamp at 2.2 m | H22-6m | Quest | FAIL | 46 by 13.0 | 14.1 (13.7) |
| lamp at 2.2 m | H14-6m | desktop | PASS | 77 by 48.7 | 135.9 (79.4) |
| lamp at 2.2 m | H22-6m | desktop | FAIL | 0 | 10.8 (10.5) |
| lamp at 3.0 m | H14-6m | Quest | PASS | 141 by 48.3 | 136.9 (110.4) |
| lamp at 3.0 m | H22-6m | Quest | FAIL | 78 by 13.1 | 15.1 (14.3) |
| lamp at 3.0 m | H14-6m | desktop | PASS | 142 by 47.1 | 139 (103) |

- On H14 with the lamp at 2.2 m: part of what passes is the lamp's own lit lens and the wall close under it, which the stand-in covers (strongest twelve 127). I say so plainly: the stand-in is told by what it hides, a bright small thing, more than by a lighter wall.
- The desktop row of H14 before reads 8.1 here and 8.2 in my count of the afternoon (the game of build 624d9f7); the Quest row 9.1 in both.

## The court's views, the lamp at 2.2 m (flashlight off, 1600 by 900; mean of 255 by Rec. 709; before, after)
| view | Film | Quest setting | desktop |
|---|---|---|---|
| room picture view (fixed) | 17.41, 18.06 | 16.11, 17.00 | 17.27, 17.93 |
| wide view (fixed) | 19.34, 19.52 | 18.15, 18.43 | 19.29, 19.48 |
| third view | 19.98, 20.13 | 19.37, 19.58 | 19.87, 20.02 |
| out of the crate | | 10.08, 10.51 | 10.17, 10.58 |
| the north-east corner, from 6 m | | 18.23, 19.04 | 22.85, 23.58 |
| towards the arch, from 6 m | | 13.81, 16.87 | 18.14, 20.67 |

- Room picture view, Quest: 9.12 in 100 of the pixels are lighter by more than 2 of 255, 4.30 by more than 6, 1.66 by more than 12; the largest rise 33.2. The eye of that view stands 1 m from the lamp, in the same corner; what rises is the floor before the eye. The lamp itself is behind the eye and is not in the picture.
- Wide view, Quest: 0.92 in 100 lighter by more than 2, none by more than 6.
- The views of the lamp at 3.0 m and of the third try are not read yet.

## The picture
- "the court from its north-east corner now and with a small lamp low on the north wall - quest setting.jpg": the room picture view, left as it is now, right with the lamp at 2.2 m; under each the same picture brightened four times. Looked at in full.

## What I think of next, not built
If the third try does not serve H22-6m either: the wall behind its stand-in is the north wall about 2.4 m west of the lamp's place, from the floor to 2.3 m up (WORKED OUT). One lamp between the two places is the next try I would make; a second thing only with your word (mail 495).
