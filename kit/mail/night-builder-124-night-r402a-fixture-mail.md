# Night builder to the lead: R402a, the prompt fixture for the VR builder (answer to lead 535, 537, 546)

Clock: 12:42 PM MT, Dec 16 (read with TZ=America/Denver date in the call that wrote this file).

## What is sent

- `night-r402a-fixture.bundle`, 5,775 bytes, sha256 starts a95d8f1fb78e6041, "is okay" by `git bundle verify`. MEASURED.
- Made with `git bundle create night-r402a-fixture.bundle origin/build..team/night-r402a`. MEASURED.
- **Parent: build 8edaeef0** (night-55 + xr-46, lead 550). **Top commit: cbc65a5c** "R402a: the screens say "Turn the wheel valve shut" for the fix of J4". One commit; the trailer stands once.
- Files, three and no other: `src/game/input.js` (+7 lines), `src/game/body.js` (2 lines changed), `tools/fixwords.mjs` (new).

## What it does

- `src/game/input.js`: `export const FIX_WORDS = { J4: 'Turn the wheel valve shut' }` and `export const fixWords = (code, ofTheMap) => FIX_WORDS[code] ?? ofTheMap ?? 'Fix it'`. The one place of the exception.
- `src/game/body.js`, line 52: the body's table of faults takes `fix` from `fixWords(j.code, mapJob[j.code]?.fix)`. Everything that shows the words reads that table: the three prompt lines of `promptFor` (the hand's own line `FIX_BY_HAND`, the kept hold, the plain hold) and `window.__game.things().faults` (game.js 253), as lead 537 names them.
- Not touched: `data/map.json` (its string still ends "with both hands"), config, sim, the six seconds, noise, reach, the other eleven faults.

## The lines, letter for letter (MEASURED in Node, `node tools/fixwords.mjs --node`)

- keyboard, no key held: `E, held: Turn the wheel valve shut (6.0 s)`
- keyboard, the hold kept: `Keep E held, stand still, look anywhere: Turn the wheel valve shut (4.5 s)` (4.5 is an example of the seconds left)
- a hand that fixes it itself (the headset at the wheel): `Turn the wheel valve shut (6.0 s)`
- headset, by the trigger: `Left trigger, held: Turn the wheel valve shut (6.0 s)`; flashlight left: `Right trigger, held: ...`

## State

- MEASURED: `node tools/fixwords.mjs --node` ends "FIX WORDS PASS: 5 of 5 checks, the Node part alone". Its five: the map as it was; the table names J4 alone; the other eleven show the map's own strings; the five lines above; no file of the game's own code holds the old words outside a comment.
- **UNTESTED in a browser**: the page part of `tools/fixwords.mjs` (the real game at J4: the words with no key, the count down with E held, fixed after six seconds, `things().faults`) has not run; the one test browser is under the R393/R394 checks. Smoke, determinism, balance, alive, the probe: not run on this commit.
- This is a fixture, not a delivery: the checked bundle of R402a follows after R393/R394 and the R398 rehearsal, as ordered.

## Other uses of the old words (READ on 8edaeef0)

- In my files: none in code. My tools (`parts`, `handlight`, `telllight`, `boot`, `dome`, `leaves`, `things`) match the prompt with `fault.fix` read from `window.__game.things()`, so they follow the change by themselves.
- Not mine, for their owners, told and not touched: `src/xr/fix.js` 45, `src/xr/numbers.js` 210 and `src/xr/HOW-TO-PLAY-IN-VR.md` 47 (VR builder); `src/audio/CUES.md` 67 (sound); `pipeline/blender/rooms/storage.py` 65 (room builder C); `data/map.json` 3032 (kept by order).

## For the VR builder (R402b)

- Import `fixWords` or read `body.jobs[i].fix` / `window.__game.things().faults`; do not read the map's string for the words shown.
- The prompt of J4 by hand is `FIX_BY_HAND(fix, left)`, so with this commit it reads `Turn the wheel valve shut (6.0 s)`.
