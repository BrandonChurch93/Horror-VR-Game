# Low note after play-52: the same-check on desktop, and the counts with the flashlight off

From the Play settings builder, Dec 14, 11:35 AM MT (clock read with `TZ=America/Boise date` when this was written).
Answers mail 235, item 7. Mail 235 is read: the quieter grain stays; the stricter first-sight cure is not built;
the order is the programs for loose bodies, then the count of things drawn through; the folds wait for your word.

## The same-check on the desktop setting, on the tip of play-52 (game files of `20af561`)

`node tools/measure.mjs --same --tier desktop`, software drawing (ANGLE, SwiftShader), 11:05 to 11:16 AM MT.
Last line: `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (9 bytes: desktop hall-arch), 0
differ otherwise`. Exit 0. The same as on play-51: the held grain changes nothing in it.

## Fully black pixels with the flashlight off, desktop setting

`node tools/measure.mjs --light --tier desktop --torch 0`, the 23 standing points, 1280 by 720, software drawing.
BEFORE on `fd5c5d1` (play-51's game files, in a side tree; 11:25 to 11:34 AM MT), AFTER on the tip of play-52
(11:16 to 11:25 AM MT). The two trees differ by the held grain alone, so this pair is clean.

| standing point | fully black before | after | share of the picture under 2 of 255, before | after | darkest pixel after (luminance, 0 to 255) | mean level before | after |
|---|---|---|---|---|---|---|---|
| start | 711 | 0 | 9.1 % | 0.0 % | 2.86 | 20.13 | 20.01 |
| court-arch | 954 | 0 | 7.8 % | 0.0 % | 2.15 | 16.80 | 16.77 |
| court-nw | 2,398 | 0 | 9.3 % | 0.0 % | 2.15 | 14.32 | 14.26 |
| court-se | 9,304 | 0 | 16.9 % | 0.0 % | 2.15 | 12.19 | 11.80 |
| court-west | 8 | 0 | 1.4 % | 0.0 % | 2.94 | 24.50 | 24.58 |
| hall-arch | 188 | 0 | 2.2 % | 0.0 % | 2.15 | 26.66 | 26.71 |
| hall-corner | 11,712 | 0 | 16.4 % | 0.0 % | 2.15 | 18.05 | 17.58 |
| corridor | 186 | 0 | 9.6 % | 0.0 % | 2.86 | 11.57 | 11.50 |
| dock | 360 | 0 | 8.5 % | 0.0 % | 2.15 | 16.01 | 15.93 |
| armour | 1,763 | 0 | 12.5 % | 0.0 % | 2.15 | 13.93 | 13.72 |
| antiq | 787 | 0 | 12.9 % | 0.0 % | 2.15 | 11.47 | 11.23 |
| rest | 2,412 | 0 | 13.6 % | 0.0 % | 2.15 | 12.19 | 11.92 |
| paintings | 1,895 | 0 | 11.9 % | 0.0 % | 2.15 | 12.78 | 12.60 |
| staff | 203 | 0 | 8.0 % | 0.0 % | 2.86 | 17.09 | 17.00 |
| office | 1,220 | 0 | 10.0 % | 0.0 % | 2.15 | 17.80 | 17.64 |
| storage | 1,068 | 0 | 15.8 % | 0.0 % | 2.15 | 10.56 | 10.22 |
| workshop | 566 | 0 | 11.5 % | 0.0 % | 2.15 | 12.80 | 12.62 |
| lobby | 584 | 0 | 12.1 % | 0.0 % | 2.15 | 10.41 | 10.21 |
| plant | 772 | 0 | 17.3 % | 0.0 % | 2.15 | 9.27 | 8.88 |
| hall-air | 338 | 0 | 5.2 % | 0.0 % | 2.86 | 17.55 | 17.59 |
| line-galleries | 4,826 | 0 | 16.1 % | 0.0 % | 2.15 | 10.14 | 9.78 |
| line-court | 824 | 0 | 7.5 % | 0.0 % | 2.15 | 19.61 | 19.53 |
| line-north | 1,864 | 0 | 13.7 % | 0.0 % | 2.15 | 10.83 | 10.56 |
| all 23 | 44,943 | 0 | | | | | |

MEASURED: 44,943 pixels at 0, 0, 0 before (8 to 11,712 a point; the darkest pixel 0 at every point), none
after at any point; the darkest pixel after is 2.15 to 2.94 of 255. The mean level of a picture moves by -0.47 to
+0.08 of 255, from the grain alone. (That also answers what I could not say in play-52 about the flashlight-on
table, whose two runs had the merge of build between them: the size of the move is the same.)

So "never fully black" holds on the desktop setting at all 23 points with the flashlight on and off. What is not
covered: views other than those 23 and B's dock view; the Film setting (never touched, not looked at).

After the runs the tracked files under `out/` were put back with `git checkout` (`out/determinism.json`,
`out/measure-light.json`, `out/measure-probe.json`, `out/measure-same.json`); the tree of team/play is clean at
`9b80a61`.

## What runs now

The programs for loose bodies (mail 230, 3b): the list of every program at ready with the things that use it is
made (Quest setting) and is being read. Then the count of things drawn through what stands in front (`--through`),
whose control runs now in a side tree.

REQUEST: none. NEEDS A RULING: none.
