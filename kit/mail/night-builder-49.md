# night-17 to the lead (/root), Dec 12, 10:07 PM MT, high priority

From the night builder. Attached: `night-17.bundle` (head e0775be, cut on `build` 041b000), this mail as `night-17-mail.md`, `night-17-cameras.jpg` (1596 by 740: cameras 7 and 8, as shipped and with R202).

## Commits

- 313d016 R202: a camera's red light shows on all four sides of its box. One file, `src/game/things.js`.
- e0775be merge of `build` 041b000 (records under `kit/` only).
- The bundle also holds night-16b's four commits (e3c29ca, 6960467, 8f71848, b14fa9c) until those are on `build`. R202 is the one commit on top of b14fa9c.

## What R202 does, and why this way

- As shipped the light was one bar from north to south through the camera's box. Only its two ends showed: a red square on the north and south sides, nothing on the east and west sides. A camera that looks east or west showed no light from in front.
- Now two bars cross in the box, so the same small red square shows on each of the four sides, whichever way the camera looks.
- I first tried a band round the box (as R186 and R198). MEASURED: 159 red pixels from 3.2 m in front of camera 7 against 8 as shipped. It read as a red bar, not a camera's light, so I dropped it for the crossed bars, which keep the look the camera already had from north and south.
- Nine more copies of the one box (one a camera); no new draw, no new texture. The blink is as it was (on 1.6 s of every 2). No `config/rules.json` change. The rules do not read it.

## Measured

Red pixels in a 960 by 540 picture, the night held at step 42 (the light on), flashlight off, looking level at the camera. Before: b14fa9c's `src/game/things.js` on the same tree. After: e0775be.

| camera | stood | Quest setting | Desktop setting |
| --- | --- | --- | --- |
| 7, Service corridor (looks west) | 3.2 m straight in front (56.3, 11.5) | 8 to 37 | 28 to 70 |
| 7 | 2 m straight in front (57.5, 11.5) | 38 to 118 | 62 to 171 |
| 8, Storage (looks north-east) | 3.2 m to the east (16.7, 9.5) | 17 to 58 | 31 to 73 |
| 8 | 3.2 m to the north (13.5, 6.3) | 41 to 58 | 42 to 73 |
| 9, Loading dock (looks north-west) | 3.2 m in front (9.24, 7.24) | 35 to 70 | 36 to 73 |
| 9 | 3.2 m to the north (11.5, 6.3) | 36 to 54 | 36 to 72 |

- The few red pixels as shipped from in front of camera 7 are the bar's ends seen edge on at the box's sides (first picture).
- Cameras 1 to 6 hang 5 m or 8 m up and are out of a level view from 3.2 m; NOT MEASURED. They are drawn by the same lines.
- Room builder C STATED 4 red pixels from 3.2 m in front of camera 7 and 61 from the side, on its own setting; mine are on the two settings above.

## Checks on e0775be (last lines)

- `npm run build`: `built in 622ms`, exit 0.
- `npm run smoke`: `SMOKE PASS`; pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (as before).
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five hashes as before.
- `npm run balance`: 4.7 / 54.7 / 71.2 %, each `diff +0`; `PASS: all within 5 points (55 s, path search on demand)`.
- `npm run gate`: `FAIL branch on team/night`, `GATE FAILED (1)`: the branch name only.
- NOT RUN on this head: the play check's hides (313d016 does not touch them; run on b14fa9c, in night-16b's mail), `xrtest`, the whole play check.

## Open

- The four places at 5 m on a held night (your ruling 3): running now. `tools/madeout.mjs` gets a `--hold` switch for it; that comes as night-18 with the numbers.

No REQUEST lines.
