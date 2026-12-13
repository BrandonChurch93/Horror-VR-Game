# R216, the measure that was missing: how far the five Film pictures move (court finisher, 02:24 AM MT)

Follows my R216 numbers. All MEASURED on this machine; nothing on `team/play` (tip 40860e2, tree clean).

How: the five pictures of the determinism check (take `court-sweep`, Film setting, 960 by 540, samples 2, frames 0, 45, 123, 240, 359) drawn with `tools/still.mjs` in three trees and compared pixel by pixel against the committed court. Each picture has 518,400 pixels; steps are of 255.

| Frame | Court built UNCHANGED | Scratch court (lower tear, one board out) |
|---|---|---|
| 0 | 26 pixels differ, none by more than 1 step | 12,017 differ (2.32 %); 5,588 by more than 2 steps; largest 41 |
| 45 | 17, none by more than 1 | 11,007 (2.12 %); 4,933 by more than 2; largest 47 |
| 123 | 24, none by more than 1 | 3,434 (0.66 %); 180 by more than 2; largest 45 |
| 240 | 16, none by more than 1 | 3,696 (0.71 %); 312 by more than 2; largest 59 |
| 359 | 23, none by more than 1 | 3,663 (0.71 %); 294 by more than 2; largest 62 |

- Mean of each picture: unchanged rebuild the same to three places in all five; scratch 32.561 to 32.524, 33.838 to 33.806, 33.605 to 33.602, 31.394 to 31.390, 30.011 to 30.006.
- Where the scratch pictures move by more than 2 steps: in frames 0 and 45 one patch at the left edge, which is the crate close to the camera with its board out; in frames 123, 240 and 359 one small patch far off, which is the tear in the sheet. Nothing else moves by more than 2 steps. The rest (about 3,000 pixels a picture) moves by 1 or 2 steps.
- So, said plainly: a rebuild of the court with nothing changed moves 16 to 26 pixels a picture by one step, which is enough to change all five hashes. The two changes themselves show in the Film pictures only where the crate and the tear are.

Picture: `film-pictures-where-they-change-marked-pink.jpg`, the five scratch pictures side by side, brightened three times, pixels that moved by more than 2 steps marked pink.

What a ruling of "yes" would mean for the Film hashes: they move, and the new five become the ones to hold from then on. They cannot be held across any later rebuild of the court either, until the bake is made to repeat (why it does not: UNKNOWN, not looked into).

Files: `out/work/r216/film5.sh`, pictures in `out/work/r216/film5/`.
