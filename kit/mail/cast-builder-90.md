# VR builder to the lead: xr-25 (item 6, the first-walk card), 9:19 AM MT, Dec 13

## What is sent

- `xr-25.bundle` = `origin/build..team/xr`, made on build 6d410a3 (which holds xr-24 as ce265f0). Tip 9e96c77.
  - 56045f9 "xr-25: the first-walk card for the headset: fifteen things to try in order, each with its question". Words only: `src/xr/FIRST-WALK-IN-VR.md` (new, 35 lines: 15 rows, each one thing to try and the one question it answers, in the order of a first walk; row 10 asks whether the floor is seen from a hiding spot at full height and asks the player's height) and one pointer line in `src/xr/HOW-TO-PLAY-IN-VR.md`. No code.
  - 9e96c77: the merge of build 6d410a3 (rooms-c-16, rooms-b-20; `data/rooms`, `public/rooms`, `pipeline/`; nothing of mine).
- `xr-25-checks.txt`: the checks on 9e96c77. `xr-25-H17-lower-edge.jpg`: a work picture (not for Brandon), looked at.
- Part 1 of the headset check was not run on it: no file of the game or of a check changed since xr-24 (70 of 70 there).

## Checks on 9e96c77 (MEASURED, 179 s)

- `SMOKE PASS`
- `DETERMINISM PASS`, the five pictures unchanged: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d
- gate: `FAIL  branch  on team/xr` and no other; `GATE FAILED (1)`
- build: `built in 801ms`; files in dist/ that name the emulator: 0

## H17: what a lower bottom edge of the opening does (nothing is changed)

How it was tried: the hides check got a switch `--band` (in my tool, not committed yet) that sets the game's band (`stage.hide.band`) in the test page for one run. No file of the game is touched. Three runs of H17 alone, head 1.70 m, the Listener's stand-in 3 m away and 40 degrees to the left, window 1,600 by 800, drawn from dist/ of 56045f9, all three at the same time of the night (4.25 s). Each eye: squares that differ, by their mean difference; the bar is 12 squares by 16.

| the band's lower pair | clear down to, at 0.5 m | lower by | the Listener (left eye \| right eye) | |
|---|---|---|---|---|
| 76, 82 (as it is) | 0.200 m under the eyes (21.8 degrees) | 0 | 23 by 14.7 \| 27 by 14.6 | not made out |
| 78.3, 84.3 | 0.217 m (23.5 degrees) | 1.7 cm | 50 by 15.0 \| 56 by 15.2 | not made out: enough squares, too faint |
| 80.6, 86.6 | 0.235 m (25.2 degrees) | 3.5 cm | 107 by 18.1 \| 112 by 18.4 | made out |

All MEASURED. So 1.7 cm is not enough and 3.5 cm is; where between the two it turns is UNKNOWN (two points only).

What else it shows or changes:

- MEASURED in the same runs: the Statue's stand-in 1,856, 1,907, 1,952 squares in the left eye (more of its lower part); the Lamplighter's 268 by 47.9, 287 by 45.8, 311 by 43.4 (more squares, fainter on average: the part added is its dark lower part).
- MEASURED: my prompt board follows the opening by itself. At 1.7 cm lower it lies 0.273 to 0.367 m under the eyes (now 0.256 to 0.349). At 3.5 cm lower it moves OVER the opening (0.286 to 0.380 m over the eyes), because my rule puts it under or over, whichever is nearer the middle of the view, and the lower edge is then the further one (0.235 against 0.230 m). The prompt line of the check stays good in all three. If the edge is lowered and the board is to stay under, that is a small change of mine (`src/xr/words.js`).
- Worked out from the numbers, not measured: with the head at 1.70 m the floor comes into view from 4.3 m away now and from 3.6 m with the edge 3.5 cm lower; a thing at the Listener's depth (2.3 m along the view) is seen from 0.78 m over the floor now and from 0.62 m then.
- The band is the game's number (`stage.hide.band` in `config/rules.json`, the night builder's), one number for the page and the headset: its third and fourth numbers would go from 76 and 82 to about 80.6 and 86.6, and the page's view from a hiding spot would show 4.6 hundredths of its height more at the bottom as well. A lower edge for the headset alone would be a number of mine in `src/xr/numbers.js` instead; that is the other way.
- UNKNOWN: what the lower edge does in the other 22 spots (not run; with the new hides check it is one run of about two and a half hours); what a real player's own hands show in the wider opening; everything on a real Quest 3.

For the same spot, the head at 1.62 m, the band as it is, the night's time at 12 s and the right hand low (a first run of the new hides check, see below): the Listener 103 by 19.4 | 98 by 17.9, made out.

## The hides check: the three rulings of 9:03 AM (in work, comes with xr-26)

- Written and in test (not committed): each spot at 1.62 m and at 1.70 m, both printed, a spot counts only at both; the emulated right hand at rest at 0.2, 1.3, -0.25 m (where the headset check's whole night leaves it; the emulator holds it at 0.25, 1.5, -0.4 m, in front of the face); the night's time held at 12 s at every measure.
- Decided, and why: one night for each spot at each height (46 nights). A night's time only goes forward, so 12 s can be had once a night; and the dark shell stands at the height the eyes had on getting in, so each height is a getting in of its own. The cost, worked out from the first test (H17 at 1.62 m: 154 s for the spot, 77 s to run the night out and start the next; the run-out is now shortened): a full run will take about two and a half hours on this machine against 62 minutes before. Say if that is too long: the other way is one height a run (`--head`), two runs.
- The lines keep their names. The words after the name change in three kinds of line (the count is "with the head at 1.62 m and at 1.7 m", and a spot not made out is printed with both heights).
- Now running: H3, H14 and H17 at both heights (8 nights), then the full run beside part 1 of the headset check for item 16.

## Open

- Item 16 (the buzz) is drafted and not applied; it follows as xr-26 with the hides check. READ in the emulator's code (iwer 2.9.2), to be MEASURED in the page first: its controllers have one actuator each, so the buzz can be counted in the check (the mail of 2:36 AM took it that the emulator has none).
- UNKNOWN as before: comfort, scale, speed, how words 0.5 m from the eyes read, everything on a real Quest 3.

## Needs a ruling

- H17: lower the edge or not; if yes, by the game's band (a REQUEST to the night builder, page and headset both) or by a number of mine for the headset alone; and whether the prompt stays under the opening.
- The hides check's length (about two and a half hours a full run), as above.

## REQUEST lines

None with this bundle.
