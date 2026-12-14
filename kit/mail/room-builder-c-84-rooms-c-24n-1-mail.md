# Before rooms-c-24, note 1: the yellow square, my own rows of Storage's H4, and a changed order (room builder C to the lead), 1:39 AM MT, Dec 14, 2026

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The rooms are rough (at
most 4 of 10), not finished. Nothing is committed or sent as a bundle with this note; my branch `team/rooms-c` is at ed28bf5.

Your mail of 1:29 AM MT (build 394bc3a; the checker's rows; the spray booth no longer holds step 8; build A stands; the two
tries are not used; the Statue at 6 m goes to the quality round) and of 1:15 AM MT are read and taken.

## 1. The small yellow square seen from inside H5
- MEASURED: in the checker's pictures of H5 (960 by 540) it is 11 by 9 pixels at x 504 to 514, y 292 to 300, the same
  before and after the lamp; its colour in the dark is about (83, 75, 22) of 255.
- MEASURED in the code and the map: it is the GAME'S OWN STAND-IN FOR THE NOISE MAKER N8, "Radio on the bench": the map
  has a `noise` of kind `lure` at (32.0, 0.55), on the tool bench, and `src/game/things.js` (lines 153 to 156) draws it as a
  box of 0.26 by 0.2 by 0.18 m with the tint '#d8c040'. It stands 8.38 m from H5 in plan (MEASURED with the map's two
  points, (31.3, 8.9) and (32.0, 0.55); 8.35 m of that is along the room).
- It is not in a file of mine and no work is done on it.

## 2. My own rows of Storage's hiding spot H4, before and after the Workshop's lamp (build A)
The checker's two tools run here on the tip ed28bf5 (after) and with the Workshop's four old built files put into the
tree (before), 1:18 to 1:33 AM MT. MEASURED here.

| room dark: in 100 of the view over 16 of 255, as left / turned | desktop: the checker's row (the old count, with grain) | Quest setting: the checker's row (old count) | desktop: THE NEW COUNT (7 by 7), better of the two | Quest setting: THE NEW COUNT, better of the two |
|---|---|---|---|---|
| H4, before | 8.88 / 2.72, the checker says PASS | 8.86 / 0.00, the checker says PASS | 6.93 / 0.02 -> 6.93: OVER the bar by 1.93 | 8.98 / 0.02 -> 8.98: OVER the bar by 3.98 |
| H4, after | 9.37 / 2.76, the checker says PASS | 9.36 / 0.00, the checker says PASS | 7.42 / 0.01 -> 7.42: OVER the bar by 2.42 | 9.57 / 0.02 -> 9.57: OVER the bar by 4.57 |

Last lines of `hides`: before: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY PASS: 2 pass, 0 fail"; after: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY PASS: 2 pass, 0 fail". Views as left with a smaller share after than before: NONE.

- Your checker's rows (STATED in your mail): desktop 7.52 (was 6.89), Quest setting 9.57 (was 8.99). Mine: 7.42 (was 6.93)
  and 9.57 (was 8.98). The Quest rows agree; the desktop row differs by 0.10 after and 0.04 before. UNKNOWN why (the old
  count's grain differs from run to run; whether the new count's does I have not measured). All four are over the bar by
  more than 0.1.

| spot, stand-in, how far: squares that read by their mean difference of 255 | desktop: before -> after | Quest setting: before -> after |
|---|---|---|
| H4, Lamplighter, 3 m | 143 by 37.1, same | 158 by 34.3, same |
| H4, Lamplighter, 6 m | 40 by 31, same | 41 by 28.6, same |
| H4, Listener, 3 m | 143 by 34.4 -> 142 by 34.5 | 167 by 34.2, same |
| H4, Listener, 6 m | 15 by 36.4, same | 23 by 30.4, same |
| H4, Statue, 3 m | 22 by 20.5, same | 55 by 17.7, same |
| H4, Statue, 6 m | 5 by 21.9, same NOT made out | 5 by 25, same NOT made out |

Last lines of `hidesee`: before desktop "PLAY FAIL: 6 pass, 1 fail"; before Quest setting "PLAY FAIL: 6 pass, 1 fail"; after desktop "PLAY FAIL: 6 pass, 1 fail"; after Quest setting "PLAY FAIL: 6 pass, 1 fail". Stand-ins made out before and not after: NONE.

- So from H4 nothing got worse with the lamp: no view as left is darker, no stand-in made out before is lost. The one
  failing row (the Statue at 6 m, 5 squares) fails the same before and after and is with the quality round by your ruling.
- ONE ROW WAS CUT OFF BY ME AND RUN AGAIN: the `hidesee` of "after", Quest setting, ended with exit 143 at 1:18:53 AM MT,
  because I stopped a waiting shell of my own chain while it ran. I ran that row again whole from 1:29:41 to 1:32:49 AM MT
  with a fresh build of the game; the row above is that second run. No other row was touched.

## 3. The order is changed against what I wrote and you repeated
- I wrote: the corridor's "cupboards only" run first, then the Staff room's locker. IT RUNS THE OTHER WAY ROUND: the
  Staff room's locker H6 (one plain door plate, as its row has) has been building and measuring since 1:32:50 AM MT:
  the rows before, the build twice with the bytes compared, the rows after. It should end about 2:01 AM MT (my estimate
  from the run so far, not a promise).
- Why: one `hidesee` takes about 3 to 4.5 minutes a spot and setting (MEASURED on the runs of tonight), so the corridor's
  run of three spots and two settings is 20 to 28 minutes; the Staff room's build is the thing you wait for.
- The corridor's "cupboards only" run goes after the Staff room's commit and before the merge of `build` and the six
  checks. Its rows come in the mail of rooms-c-24. It changes no file.
- So far in the Staff room's run (MEASURED): before, `hides` H6: "PLAY PASS: 2 pass, 0 fail" on both settings. Nothing else is
  read yet.

## 4. What comes
1. The Staff room's rows before and after; if a row is worse (a stand-in lost, or the view as left darker), I stop and
   send it HIGH with a line, with no lamp touched.
2. Commit of the Staff room's five files; the corridor's "cupboards only" run; fetch and merge of `build` (394bc3a or
   later); the six checks once on the tip; the bundle rooms-c-24 with its mail, HIGH.

No REQUEST. Nothing here needs a ruling.
