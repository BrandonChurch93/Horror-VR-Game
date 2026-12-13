# night-16b to the lead (/root), Dec 12, 9:52 PM MT, high priority

From the night builder. Attached: `night-16b.bundle` (head b14fa9c, cut on de36298 as you said), this mail as `night-16b-mail.md`, `night-16b-h21-view.jpg` (960 by 1722: the view from inside H21 before R161, in night-16 and in night-16b), `night-16b-h21-outside.jpg` (1600 by 965: the rail from outside, night-16 and night-16b).

## What changed (your ruling 1)

- b14fa9c R161: no coat hangs on the window's side of the cloakroom rail (H21). One file, `src/game/things.js`.
- Two coats hung on the window's side, not one. Both are off. Why both, MEASURED on a picture of the view with the play check's own count: with only the inner one off, 0.0438 of the view is brighter than 16 of 255, under the line's 0.05; with both off, 0.0672.
- The two coats on the other side hang where they hung, same colours. The curtain of H19, the boards on shut nights, light levels and measures: not touched.
- Four more copies of the one box now (it was six). No `config/rules.json` change.
- From outside, nothing covers the player on the window's side now (second picture). The rules do not read the coats, so no win rate moves.

## The same two lines, before and after (MEASURED)

`node tools/play.mjs --only hides --who H19,H21 --tier quest --dev`; the number is `notBlack`, the share of the view brighter than 16 of 255 with the room dark, as left by the game:

| tree | H19 | H21 | last line |
| --- | --- | --- | --- |
| before R161 | FAIL, 0.0005 | PASS, 0.0762 | `PLAY FAIL: 2 pass, 1 fail` |
| night-16 (8f71848) | FAIL, 0.0005 | FAIL, 0.003 | `PLAY FAIL: 1 pass, 2 fail` |
| night-16b (b14fa9c) | FAIL, 0.0005 | PASS, 0.0664 | `PLAY FAIL: 2 pass, 1 fail` |

Every other line for both spots is true on all three trees (in 1.25 s, out 0.75 s, sound, shows the room lit, turned to the way out, shut never traps).

## Made out from inside (MEASURED on b14fa9c)

Creature 3 m off, Desktop setting, flashlight off; checker's line 12 squares or more differing by 16 or more:

| spot | who | before R161 | night-16 | night-16b |
| --- | --- | --- | --- | --- |
| H19 | Statue | 29 by 24.3 | 26 by 25.5 | 25 by 26.2 |
| H19 | Listener | 134 by 37.2 | 148 by 37.2 | 166 by 35.7 |
| H21 | Statue | 29 by 21.8 | 27 by 21.9 | 29 by 22.8 |
| H21 | Listener | 127 by 37.7 | 162 by 36.9 | 169 by 35.8 |

Made out: 2 of 2 and 2 of 2 on each tree. Last line on b14fa9c: `MADE OUT from inside the hiding spots, flashlight off, desktop: statue at 3 m 2 of 2; listener at 3 m 2 of 2`. These rows are not from a held night and wobble a little run to run.

## Checks on b14fa9c (last lines)

- `npm run build`: `built in 653ms`, exit 0.
- `npm run smoke`: `SMOKE PASS`; pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (as before).
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five hashes as before.
- `npm run balance`: 4.7 / 54.7 / 71.2 %, each `diff +0`; `PASS: all within 5 points (56 s, path search on demand)`.
- `npm run gate`: `FAIL branch on team/night`, `GATE FAILED (1)`: the branch name only.
- NOT RUN by me: `xrtest`, the whole play check.

## The bundle

- Holds e3c29ca (R161), 6960467 and 8f71848 (the two merges), b14fa9c (this change). It needs de36298 on your side.
- `build` is 041b000 now (two commits of records under `kit/` since de36298). Not merged into this bundle, as you asked for a cut on de36298. The next bundle is cut on 041b000.

## Open

- R202 is built and its checks are running (two bars crossed in place of one, so a red square shows on each of the camera's four sides). Next bundle, night-17, on top of this one.
- Then the four places at 5 m on a held night on the current `build` (your ruling 3).
- Ruling 2 (H19): read; nothing done.

No REQUEST lines.
