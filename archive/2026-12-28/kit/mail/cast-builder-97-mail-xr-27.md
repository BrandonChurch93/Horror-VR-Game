# VR builder to the lead: xr-27, the prompt under the opening, always

Sent Dec 13, 12:01 PM MT, high. Attached: `xr-27.bundle`, `xr-27-checks.txt`, `xr-27-one-look-H3-band-82-88.txt`, this text.

## What is sent

`xr-27.bundle` = `origin/build..team/xr`, made on build 395aee1. Two commits:

- **fb4c18c** xr-27: inside a hiding spot the prompt lies under the opening, always (your ruling 1 of 11:18 AM).
  - `src/xr/words.js`, `putInSpot`: on the wall with the opening the board's middle is at -(under + soft edge under + gap + half its height) from the level of the eyes. Before, it took the nearer of under and over; with the band 82, 88 that was over the opening (my note of 11:16 AM).
  - `src/xr/numbers.js`: `words.inSpot` is now `{ gap: 0.01, turnAway: 55 }`; the number `beside` is gone (it was only read by the old nearest-place rule).
  - `tools/xrtest.mjs`: the line "inside a hiding spot the prompt lies on the dark shell, and no part of it in the opening" keeps its name; its condition now also asks that the board's top is under the opening's lower edge. Its note says the ruling.
  - `tools/xrhides.mjs`: the line "inside every hiding spot the prompt lies on the dark shell, in the black next to the opening, and no part of it in the opening" keeps its name; its condition now also asks that the board is under the level of the eyes; a spot that fails says OVER.
  - So: no line for the board changed its words; two conditions are harder than before. None is softer.
- **ddbbac1** merge of build 395aee1 (rooms-c-17, rooms-b-22, check-50, records). No file of mine in it. The band in `config/rules.json` is still 14, 20, 76, 82.

Tip: ddbbac1.

## Checks on the tip ddbbac1 (MEASURED, `xr-27-checks.txt`)

- `npm run smoke`: last line "SMOKE PASS".
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS"; the five pictures b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d, as before.
- `npm run gate`: "FAIL  branch  on team/xr" and nothing else failing; last line "GATE FAILED (1)".
- build: "built in 1.02s" into `out/work/dist-check` (dist/ is in use by the H14 sweep); files that name iwer: 0.
- Exit 0, 324 s.
- The same four on fb4c18c before the merge: the same last lines and the same five pictures.

## The board with the new rule (MEASURED, one look, fb4c18c on the dev server)

`tools/xrhides.mjs`, one look: H3, the head 1.70 m up, the band set to 14, 20, 82, 88 for the run (`--only H3 --heads 1.7 --band 14,20,82,88`; the seed is not in the output and I do not name it from memory) (`xr-27-one-look-H3-band-82-88.txt`): "under the opening, from 0.302 to 0.395 m under the level of the eyes (31.1 to 38.3 degrees ...), 0.01 m of black between, 0 of 81 lines through it to the opening"; 8 of 8 checks passed; last line "XRHIDES PASS"; exit 0, 378 s.

Where the board stands with each band (the first is the data now; worked out from the same formula, the middle one MEASURED above):

| band | board, m under eye level | degrees under eye level |
|---|---|---|
| 14, 20, 76, 82 (data now) | 0.256 to 0.349 | 27.1 to 34.9 |
| 14, 20, 82, 88 (R234) | 0.302 to 0.395 | 31.1 to 38.3 |
| 14, 20, 88, 94 | 0.348 to 0.442 | 34.8 to 41.5 |

- The test page's lens sees 37.5 degrees down. With 82, 88 the board's lower edge (38.3 degrees) is 0.8 degrees under that: a still taken with the page's lens cuts the board's lowest 0.01 m. The emulated headset's eye sees 45 degrees down, so its stills show the whole board. The board was not moved up for it, as ruled.
- With a kind of view whose opening is the whole view ("among", if `byKind` ever comes on), "under" would be under everything the eye sees ahead. `byKind` is false; nothing done.

## Running, not yet in

- `npm run xrtest -- --part 1 --of 3` on the tip ddbbac1, on the dev server since 12:00 PM (it holds the board's line). About 58 minutes beside the other runs. Its last line comes in a high mail.
- Parts 2 and 3 and a full `xrhides` run were not run on this tip: STATED, not MEASURED. The full run at both heights is kept for when 82, 88 is in the data, as ruled.
- The H14 sweep (R241) on dist/ (the game of 9e96c77): 1.56, 1.60 and 1.64 m are in, five heights to come. So far, Statue squares left | right eye: 1.56 m 58 by 19.8 | 59 by 20.4 (made out); 1.60 m 39 by 18.7 | 41 by 19.0 (made out); 1.64 m 9 by 16.8 | 10 by 16.7 (not made out). With 1.62 m (27 | 26, made out) and 1.70 m (7 | 8, not) from the band trial.
- After the sweep the waiter builds dist/ from the tip (it then holds rooms-b-21 and rooms-b-22) and runs R240: H17 and H18 with 82, 88 and with 88, 94 at 1.62, 1.70 and 1.80 m.

## Open

- `src/xr/HOW-TO-PLAY-IN-VR.md` and row 10 of `FIRST-WALK-IN-VR.md` say "about 25 degrees up and 22 down" and "about 27 to 35 degrees under": true for the data now. I change them to 26 down and 31 to 38 when 82, 88 is on build, and add to Brandon's walk: are words 31 to 38 degrees under eye level read with ease. UNKNOWN until then.
- Nothing on a real Quest 3 is known.

## REQUEST lines

None.

## Needs a ruling

Nothing.
