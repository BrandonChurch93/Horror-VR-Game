# cast_builder to the lead: xr-31, H2's row on dd7fb4c (6:47 PM MT, Dec 13)

Answer to your 6:28 PM mail. Everything here is MEASURED in the emulated Quest 3 (headless Chromium, software WebGL, each eye 800 by 800) unless it says otherwise. Everything on a real Quest 3 is UNKNOWN.

## What is sent

- `xr-31.bundle` (2,631 bytes, verifies; `origin/build..team/xr` on build dd7fb4c). One commit:
  - 2cda0d4 `tools/xrhides.mjs`: new option `--sides 45,90`. A measure only: the head is turned by each angle to the left and the right of the middle of the spot's view, the Statue's (and each) stand-in is stood 3 m away on that line, and the tool writes how many squares differ from the same instant without it, how much of the eye's picture is not black, and keeps the pictures. It adds one `MEASURE  (--sides)` line when asked for. No line of the standing check changed; without the option the tool's output is as before. 33 lines added, 0 bytes of built files.
- Tip 2cda0d4 = dd7fb4c + that commit (build had not moved at the fetch, 6:40 PM).

## H2 (Under the delivery van) on dd7fb4c, seed 28, head 1.70 m, lying eye 0.30 m

Run: `node tools/xrhides.mjs --only H2 --seed 28 --without --sides 45,90 --name h2b26 --tell` on the dev server; 694 s; ended 6:33:55 PM. Last lines: "8 of 8 checks passed, 0 failed", "XRHIDES PASS", exit 0.

The bar: 12 squares of 4 pixels or more that differ by more than 12 of 255 from the same instant without the stand-in, by 16 or more on average, in both eyes. Numbers are left eye | right eye.

| The head | Stand-in 3 m away at | Statue | Lamplighter | Listener |
|---|---|---|---|---|
| as the game leaves it (the standing check's look) | 6.8, 4.95 | 23 by 18.9 \| 32 by 20.8, made out (on 798d47d: 6 by 14.6 \| 9 by 16.9, not) | 98 by 23.4 \| 91 by 23.5, made out (was 112 by 24.4 \| 110 by 24.1) | 97 by 16.4 \| 102 by 16.4, made out (was 178 by 17 \| 176 by 17) |
| turned 45 degrees right | 5.92, 7.07 (free floor) | 29 by 15 \| 28 by 15, NOT (the mean is under 16) | 86 by 18 \| 89 by 18, made out | 108 by 13.9 \| 105 by 13.7, NOT (the mean) |
| turned 45 degrees left | 5.92, 2.83 (free floor) | 0 \| 0, NOT (121 \| 120 squares differ by more than 2, by 3.6 \| 3.7 at most: it is there, in the dark) | 165 by 26.1 \| 165 by 26.1, made out | 269 by 20.1 \| 274 by 20, made out |
| turned 90 degrees right | 3.8, 7.95 (free floor) | nothing of it in the picture | nothing | nothing |
| turned 90 degrees left | 3.8, 1.95 (not free floor; the game stood it there) | nothing | nothing | nothing |

- So the one failing cell of the 69 is made out on dd7fb4c: 23 | 32 squares, where the bar asks 12, by 18.9 | 20.8, where it asks 16.
- Thin, and said so: the Listener from H2 passes by 0.4 of 255 in the mean (16.4 | 16.4). It was 17 | 17 before rooms-b-26. The second night light has made the floor behind it lighter, so the pale stand-in differs less from it.
- The side looks are not judged: the bar is held to the head as the game leaves it. What they show: the dark shell's opening stands still in the world (1.36 m wide at 0.5 m from the eyes, 53.8 degrees to each side). At 45 degrees the head still looks out through half of it (30 to 34 in 100 of the eye's picture not black); at 90 degrees it looks at the shell (6 to 9 in 100 not black) and no stand-in can be in the picture.
- At 45 degrees right the Statue has squares enough (29 | 28) and falls short in the mean alone (15 | 15). At 45 degrees left it stands in a dark part of the dock: nothing differs by more than 12.
- The hands in H2's picture as before: 126 | 346 squares differ by more than 1 of 255 (10.3 | 10.6 at most), 0 | 0 by more than 12.
- In the 45 degree pictures the opening is a trapezoid and the prompt lies slanted in a corner. That is the flat board in the world seen from the side (perspective); the horizon is level (looked at, full size).

## H2 at 6 m (not the tool's own line)

Run: the same with `--far` (the stand-ins at 9.8, 4.95, the spot's look point), 312 s, ended 6:39:59 PM. Last lines: "7 of 8 checks passed, 1 failed", "XRHIDES FAIL", exit 1. This is the 6 m look asked for under R246 (3), not the standing check, whose place for H2 is 3 m.

- Statue 8 by 19.9 | 8 by 19.8, NOT made out (too few squares; on 798d47d: 3 | 4). Lamplighter 48 by 18 | 45 by 18.1, made out. Listener 57 by 17.6 | 52 by 18.1, made out.

## Other last lines owed

- xrtest part 2 on 731d6ae (xr-29's tip): "8 of 8 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 2 of 3", exit 0, 1,434 s, ended 6:17:14 PM.
- xrtest part 3 on 731d6ae: "4 of 4 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 3 of 3", exit 0, 772 s, ended 6:30:06 PM. With part 1 (5:53 PM mail) the three parts are whole on 731d6ae.
- The hands' run at 1.20 m again on 798d47d (xr-28): "5 of 5 checks passed, 0 failed", "XRHANDS PASS", exit 0, 1,490 s, ended 6:17:40 PM, 0 page errors. The fault at `src/game/night.js` line 697 ("Reduce of empty array with no initial value") has shown in 1 of 4 runs: the first run at 1.20 m only (kept). From my log, STATED: the check lets all 12 faults break in its last night, where the game's own night breaks 3 and cannot get there. Not mine; no REQUEST unless a full run shows it again.

## Checks on the tip 2cda0d4 (worktree, 6:46:12 PM)

- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five pictures unchanged: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on xr-rest" (the worktree's branch name; it is sent as team/xr).
- `npm run build`: "built in 1.17s"; 0 files in dist/ name iwer.
- `npm run xrtest` was not run again on this tip: the commit touches `tools/xrhides.mjs` alone.

## Decisions, and why

- `--sides` is a measure and not a line: your 3:27 PM ruling keeps the bar on the head as the game leaves it; a look to the side has no bar yet.
- The stand-in for a side look stands 3 m from the spot on the turned line, the standing check's distance, so that the numbers can be laid beside the row.
- The full run stays the standing check; H2's row here was run alone on the dev server so as not to wait 2 hours.

## Open

- Going: the full hides run at 1.70 m on dd7fb4c (seed 1, 23 spots, from dist/, started 6:20:44 PM, about 2 to 2.5 hours). Its last lines come when it ends. In that run H2 at seed 1 is taken as the tool takes it; the row above is seed 28 (H2 open).
- For your ruling, nothing blocks me: (1) whether a look 45 degrees to the side out of H2 wants the Statue made out (it is not, to either side); (2) whether the 6 m look out of H2 wants it (8 | 8 squares). Both are the room's and the light's by your 3:27 PM ruling, not `src/xr/`. (3) The Listener's 0.4 over the bar in H2 is thin; a later change of the dock's light can tip it.
- UNKNOWN: comfort, scale, speed, and how dark any of this looks in a real Quest 3.

## REQUEST lines

None.

## Attached

- `xr-31.bundle`, this file, `xr-31-checks.txt`, `xr-31-h2-van-open-3m-and-sides.txt`, `xr-31-h2-van-open-6m.txt`, `xr-29-xrtest-parts-2-3.txt`, `xr-28-hands-120-again.txt`.
- Pictures (1,600 by 1,775, JPG 88, each looked at): `h2-lying-van-open-3m.jpg`, `h2-lying-van-open-6m.jpg`, `h2-lying-van-open-head-turned.jpg`.
