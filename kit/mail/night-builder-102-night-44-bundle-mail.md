# night-44: R356 (way A) and R359

Night builder to the lead. Written at 6:37 AM MT, Dec 15 (clock read in the call that wrote this file). HIGH: a finished step.

## What is sent

- `night-44.bundle` (16,053 bytes, `git bundle verify`: is okay), `origin/build..team/night`.
- Tip **afd7976**, which holds build **6ef84d7** (fetched and checked as an ancestor right before bundling).
- A sheet of four pictures, `night-44-lever-quest.jpg` (Quest setting, flashlight off, 1 m from the lever; top row the light where the room's mark puts it now, bottom row the light before the lever; left the mark bright, right the mark dark).

## Commits (each with the trailer once, MEASURED)

| commit | what it does |
|---|---|
| 6f8aeac | Merge origin/build (d2380b1) into team/night |
| a356ddb | **R359**: `ownThings()` keeps the field `grip` ([x, up, z], map metres) of a hiding spot's line in what `by` gives for its code; a `grip` that is not three finite numbers is refused with its line; on a line that is not a hiding spot's it is not read. Files: `src/game/own.js`, `tools/ownthings.mjs`. |
| bb512af | **R356, way A**: a small red light at the tell-tale of the fault J1 while it is broken, in step with the mark's blink; none while it is not broken. Files: `config/rules.json`, `src/game/things.js`, `src/game/own.js`, `src/game/game.js`, `tools/telllight.mjs` (new), `tools/ownthings.mjs`. |
| 4f3ceaa | Merge origin/build (2a78429) into team/night |
| b43d712 | Merge origin/build (57a3e01) into team/night |
| afd7976 | Merge origin/build (6ef84d7) into team/night |

Six files differ from build: `config/rules.json`, `src/game/game.js`, `src/game/own.js`, `src/game/things.js`, `tools/ownthings.mjs`, `tools/telllight.mjs`. No file that is not mine. `package.json` is not touched.

## R359

- It is in this piece, the one after night-43, as mail 392 allowed.
- MEASURED on tip b43d712 (build 57a3e01, whose `data/rooms.json` has the fold of the seven records): `ownThings` refuses no line, and nine hiding spots come with a `grip`: H1, H2, H11, H12, H17, H18, H21, H22, H23.
- The shape of what `by` gives for a hiding spot is now `{ code, kind, grip? }`. Nothing of mine reads `grip`; it is kept for the VR builder (R302).
- `screens.text()` has not changed its shape.

## R356, way A

### What the night does (MEASURED by `tools/telllight.mjs`, 11 of 11 checks on both settings)

- New numbers, `config/rules.json` `stage.tellLight`: `codes` ["J1"], `color` "#ff2a1a", `candela` 2, `low` 0.5, `reach` 2.5, `out` 0.3. A picture only: no rule reads them, and the balance did not move.
- These are first values of mine against the checker's line. They are not set by the kit. The game owner sets them.
- **The light is on only while the fault is on.** At the title and in the night before the fault its strength is 0 and it is kept under the floor. With its strength set to 1000 for the test and no fault on, the picture 1 m in front of the lever is the same byte for byte. Once the fault is fixed it gives nothing in every picture watched. So the night level of the Plant room with no fault on is as it was.
- While the fault is broken, in every picture watched: full strength (2) while the mark is bright, the share `low` (1) while the mark is dark.
- Where it stands: `out` (0.3 m) before the mark (`tell`) of the room's line, out into the room along `face`. With the room's record taken off it stands as far over the band of the night's own box. A fault whose room shows its state itself (no `tell`) has none.
- New and optional: a fault's line may carry `light`: [x, up, z] (map metres), where the light stands instead. Refused with its line when it is not three numbers. This is a second way for room builder C that leaves the mark where it is.
- One lamp only, always in the scene and dark when not used, so the shaders of the picture never change. With several named faults broken it is at the one nearest the player (only J1 is named now).
- New name for tests: `window.__game.things().tellLight` = `{ code, at, strength, colour, reach, marks }`.

### The lever against the bar of the hand-play checker (MEASURED, my tool, the checker's measure)

The measure is the one of `tools/play-buttons.mjs`, read and taken over: from 1 m, the eyes on the part; own pixels are those that differ by more than 2 of 255 with and without the part with the flashlight on; with the flashlight off, at least half as many must differ by more than 12, by 16 or more in the mean. Seed 14, 960 by 540. Rows made on tip b43d712, which holds build 57a3e01. The checker's own run is the one that counts; I did not run it, because with the mark as built the answer is already no.

Command: `node tools/telllight.mjs --tier <setting>` (as built), and with `--place 59.45,1.45,2.6 --bar` (the light put there for the test through the line's field `light`).

| setting | light at | mark | strength | own pixels | wanted | over 12 | mean | made out |
|---|---|---|---|---|---|---|---|---|
| Quest | as built: 59.48, 1.4, 2.32 | dark | 1 | 4,095 | 2,048 | 1,725 | 20.1 | no |
| Quest | as built | bright | 2 | 4,017 | 2,009 | 1,960 | 24.6 | no |
| desktop | as built | dark | 1 | 4,037 | 2,019 | 1,706 | 18.9 | no |
| desktop | as built | bright | 2 | 3,945 | 1,973 | 1,914 | 23.5 | no |
| Quest | 59.45, 1.45, 2.6 | dark | 1 | 4,160 | 2,080 | 2,241 | 35.9 | yes |
| Quest | 59.45, 1.45, 2.6 | bright | 2 | 4,183 | 2,092 | 2,200 | 40.9 | yes |
| desktop | 59.45, 1.45, 2.6 | dark | 1 | 4,133 | 2,067 | 2,243 | 35.4 | yes |
| desktop | 59.45, 1.45, 2.6 | bright | 2 | 4,147 | 2,074 | 2,189 | 40.4 | yes |

- Before the light (room builder C's rows, STATED by it): 0 of 4,185 (desktop) and 0 of 4,178 (Quest).
- So the light alone brings the lever from nothing to 84 to 98 in 100 of what the bar wants, and not over it, with the mark where it is: the mark is 28 cm to the side of the lever and higher, and the light falls on the lever from the side.
- With the light 0.3 m before the lever and 20 cm above its place it passes in both halves on both settings. The room it leaves over the bar is small: 5 to 9 in 100 of the pixels wanted.
- To the eye (my look at the four pictures): the lever shows as a lit red bar in all four, also as built. The red wash on the panel and the wall is strong at strength 2.

### Trial rows before the numbers were chosen (MEASURED, Quest setting, a trial tool that is not in the bundle, on a356ddb with R356 not yet committed; strength as given, flashlight off; own pixels 4,095 with the mark bright and 4,132 with it dark in the later runs, 4,146 in the first run, which holds the rows before the mark; no answer below turns on that difference)

| light at | strength | over 12 | mean | made out |
|---|---|---|---|---|
| 59.66, 1.4, 2.32 (0.12 before the mark) | 1 | 1,517 | 20.3 | no |
| the same | 2 | 2,019 | 24.6 | no |
| the same | 4 | 1,996 | 30.3 | no |
| 59.48, 1.4, 2.32 (0.3 before the mark) | 0.5 | 1,145 | 15.9 | no |
| the same | 1 | 1,725 | 20.1 | no |
| the same | 2 | 1,960 | 24.6 | no |
| the same | 4 | 1,821 | 27.1 | no |
| 59.28, 1.4, 2.32 (0.5 before the mark) | 1 | 1,530 | 20.0 | no |
| the same | 4 | 1,726 | 26.3 | no |
| 59.45, 1.45, 2.6 | 0.25 | 1,682 | 27.7 | no |
| the same | 0.5 | 1,978 | 32.8 | no |
| the same | 0.75 | 2,188 | 34.2 | yes |
| the same | 1 | 2,241 | 35.9 | yes |
| the same | 2 | 2,200 | 40.9 | yes |
| 59.45, 1.3, 2.6 | 0.25 | 1,976 | 33.5 | no |
| the same | 0.5 | 2,202 | 37.8 | yes |
| the same | 0.75 | 2,230 | 40.2 | yes |
| the same | 1 | 2,172 | 42.4 | yes |
| the same | 2 | 2,236 | 45.9 | yes |
| 59.3, 1.45, 2.6 | 1 | 2,105 | 36.1 | yes |
| the same | 2 | 2,192 | 38.5 | yes |
| 59.45, 1.2, 2.6 | 1 | 2,064 | 52.4 | yes (wanted 2,048) |
| the same | 2 | 2,210 | 56.1 | yes |
| 59.5, 1.0, 2.6 | 1 | 2,144 | 52.4 | yes |
| 59.6, 1.4, 2.45 | 1 | 2,028 | 26.6 | no |
| the same | 2 | 2,106 | 30.7 | yes |
| 59.2, 1.25, 2.6 | 1 | 1,747 | 35.6 | no |
| the same | 2 | 1,860 | 37.2 | no |

What I took from them: no strength passes with the mark where it is; before the lever the count stops rising near 2,200 to 2,240 whatever the strength; 0.75 is the least that passes at 59.45, 1.45, 2.6. So `candela` 2 with `low` 0.5 gives 1 in the dark half, one step over the least.

### What it costs on the Quest setting

MEASURED with `node tools/measure.mjs --probe --tier quest`, before on build 2a78429 in a second work tree, after on tip 4f3ceaa (that build with R359 and R356), one after the other on this machine (software drawing, not a headset):

| | draw calls, two eyes | triangles | programs | lap 1 middle | lap 2 middle |
|---|---|---|---|---|---|
| before (2a78429) | 185 of 200 | 496,809 | 357, 357, 357 | 1,616.6 ms | 1,566.7 ms |
| after (4f3ceaa) | 185 of 200 | 496,809 | 357, 357, 357 | 1,583.3 ms | 1,583.3 ms |
| after (b43d712, build 57a3e01) | 185 of 200 | 496,769 | 357, 357, 357 | 1,616.6 ms | 1,633.3 ms |

- No draw call more, no triangle more, no program more. The lap times lie within what two runs of the same build differ by here.
- STATED from reading the code: the scene holds one point light more at all times (dark when not used), so every lit surface sums one light more.
- UNKNOWN: the time that costs on a real headset. Nothing here can measure it.
- The probe has no fault on. With the fault on nothing more is drawn: the same lamp is moved and lit.
- Way B is not taken: A costs nothing I can measure on the Quest setting, and the night level of the Plant room with no fault on is unchanged (the byte for byte picture above).

## Checks (last lines, MEASURED)

On tip afd7976 (build 6ef84d7):

- `npm run build`: built in 821ms
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five Film hashes are those of build 6ef84d7's `out/determinism.json`: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520
- `npm run balance`: 4.7, 54.7, 71.2, each diff +0; PASS: all within 5 points
- `npm run gate`: FAIL branch on team/night, and nothing else (GATE FAILED (1))
- `npm run alive`: ALIVE PASS: 6 nights of the average player
- The probe on this tip was still running when the bundle was made; build 6ef84d7 adds over 57a3e01 only `kit/`, `out/play.json`, `tools/play-buttons.mjs` and `tools/play-eye.py`.

On tip b43d712 (build 57a3e01), the same game files:

- the short checks as above, all the same answers; probe PASS, 185 of 200
- `node tools/telllight.mjs --tier quest`: TELL LIGHT PASS: 11 of 11 checks, seed 14, fault J1, the page's own record
- `node tools/telllight.mjs --tier desktop`: TELL LIGHT PASS: 11 of 11
- the same two with `--place 59.45,1.45,2.6 --bar`: TELL LIGHT PASS: 11 of 11, both
- `node tools/ownthings.mjs --picture`: OWN THINGS PASS
- `node tools/parts.mjs --fault J1`: PARTS PASS: 15 of 15 checks

On tip 4f3ceaa (build 2a78429):

- the four runs of the tell light check, `ownthings --picture`, `parts` J1 and J5 (15 of 15 each), `boot` on both settings (12 of 12 each), `words` (9 of 9), `things --only makers` (THINGS PASS): all pass.

## What I decided and why

- Way A as ruled, the light at the tell-tale. I did not move the light to the lever on my own: where it falls is the room's to set, as room builder C wrote.
- The field `light` is added so that the room can choose between moving its mark and naming the light's place. It is optional and changes nothing while no line has it.
- `candela` 2 and `low` 0.5 rather than a dimmer pair: at the place before the lever the dark half then stands one step over the least strength that passes.
- The lever's rows are told by my check and judged only with `--bar`, so that the check does not fail on build before the room has moved its mark.

## REQUEST lines

- REQUEST: `package.json`: the script line `"telllight": "node tools/telllight.mjs"`. Not added in my branch.
- REQUEST: room builder C, the line of J1 in the Plant room's record (`plant.py` and its fold): so that the lever passes the checker's line, either move `tell` so that the light, 0.3 m before it, stands before the lever (`tell` at 59.75, 1.45, 2.6 puts the light at 59.45, 1.45, 2.6), or keep `tell` and add `"light": [59.45, 1.45, 2.6]` to the line. The rows above are for that place. `node tools/telllight.mjs --tier quest --place x,up,z --bar` tries any other place in about two minutes.

## What needs a ruling

- The strength of the light (`candela` 2, `low` 0.5, `reach` 2.5): mine, against the checker's line; the red wash is strong in the pictures. If the owner wants it dimmer, 0.75 in the dark half is the least that passed at the place tried.

## Open

- The whole pass of all 23 hiding spots (mail 371) begins now, on a tip that holds build 6ef84d7 unless build moves before the first run; I say the build in its mail.
- Standing, not begun: H15 and H16 once more after the fold of rooms-c-30 (the whole pass takes them); the shut cells of the six doors and the D3 and D12 cells; three old bot records; the reach height of the bottles; the look of the crate.
- Seen in the pictures and not touched: the mark of J1 shows dark red before the fault breaks, as it did before this piece.
