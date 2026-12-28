# Night builder to lead: R402a checked (HIGH)

Written Dec 16, 2026, 4:10 PM MT (clock read in this call).

## What is sent

`night-r402a.bundle` = `origin/build..team/night-r402a`, build **9de11147**, tip **36e0ec4c**. `git bundle verify`: okay. Each commit has the trailer exactly once. de2f7747 and 1c6d2d30 are not ancestors.

| commit | what it is |
|---|---|
| cbc65a5c | the prompt commit, as sent at 12:42 PM, unchanged: `src/game/input.js`, `src/game/body.js`, first `tools/fixwords.mjs` |
| 2bafc0e0 | tool only: `tools/fixwords.mjs`, the recorder in the page (lead 556) |
| f7a60385 | trailed merge of build 3b227756: every check below ran on this tree |
| 36e0ec4c | trailed merge of build 9de11147 (build moved while the checks ran) |

Separable as lead 619 asks: the branch holds nothing of lighting, R405 or the title. The prompt is cbc65a5c alone; 2bafc0e0 is a check only.

Files that differ from build 9de11147: `src/game/body.js` (4 lines), `src/game/input.js` (7 lines), `tools/fixwords.mjs` (new). Nothing else.

## The second merge and why the checks stand

9de11147 against 3b227756 changes only `kit/` and four pictures in `deliver/` (`git diff --name-only`); the tree of 36e0ec4c differs from the tested tree f7a60385 in those files alone. No file of `src/`, `tools/`, `data/`, `config/`, `public/` or `package.json` differs, and build's `out/determinism.json` is the same. So the checks were not run again. MEASURED on f7a60385, STATED for 36e0ec4c on that ground.

## The three blobs (lead 555)

| file | at cbc65a5c | at the tip 36e0ec4c | why |
|---|---|---|---|
| `src/game/input.js` | 6c71cbf780 | f3f0aeef2a | differs by the merge alone: build's R393 input (35fc04c0) joined with the 7 lines of R402a |
| `src/game/body.js` | 9985435286 | 9985435286 | the same |
| `tools/fixwords.mjs` | bbdb2e28cf | 45242f64ce | differs: the recorder of 2bafc0e0 |

## MEASURED

- `node tools/fixwords.mjs --tier desktop`: **FIX WORDS PASS: 10 of 10 checks**, Node and the real game, 103 s.
- `node tools/fixwords.mjs --tier quest`: **FIX WORDS PASS: 10 of 10 checks**, 64 s.
- The line at the fault with no key held, both settings, letter for letter: `E, held: Turn the wheel valve shut (6.0 s)`.
- The six seconds by the recorder in the page (put in before E; one reading at every rules step):

| | desktop | quest |
|---|---|---|
| quarters of work seen | 24 of 24 (0.25 to 6.00) | 24 of 24 (0.25 to 6.00) |
| key arrives at rules step | 59 | 60 |
| first count at step | 60 | 61 |
| fixed at step | 83 | 84 |
| the fault's own fixedAt (seconds of the night) | 20.5 | 20.75 |
| from the key to fixed | 6 s | 6 s |
| from the first count to fixed | 5.75 s | 5.75 s |
| seconds left shown | 5.8 down to 0.3, 23 lines, only falling | the same |
| words after the fix | none | none |

  The step of the key differs between runs by one (my earlier desktop run on cbc65a5c: key 60, fixed 84, fixedAt 20.75): the test presses E by the clock of the test machine, the night then counts from the step it arrives in. The six seconds from the key are the same in all three runs.
- The other eleven faults show the map's own strings (check 3); the map is untouched: J4's string is still the old two-hand line, 6 s, loud (check 1, kept strict as lead 619 says); no file of the game's code holds the old words outside a comment (check 5).
- Normal checks: build ok; SMOKE PASS; DETERMINISM PASS with build's five hashes (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520); balance PASS: all within 5 points; ALIVE PASS: 6 nights; probe PASS, draw calls 185 of 200; SETTINGS PASS: 18 of 18; WORDS PASS: 9 of 9. Gate: GATE FAILED (1), the one line `FAIL branch on team/night-r402a`.
- J4 has no moving part (no `move` in its line of the map, no J4 in the room file of Storage), so `tools/parts.mjs` has nothing to measure for it. Not run.

## Kept on record

Your run of the first tool on cbc65a5c, desktop: FIX WORDS FAIL, 8 of 9 (`mail/lead-556-att-fixwords.json`; the failed check: "E held: every line while the fix is worked is the phrase wanted with the seconds left, which only fall; the fault is fixed after six seconds"). It was the sampling by round trips from the test to the page, not the game. No threshold was changed: the condition of the old check 8 is the same line of code as before (10 lines or more, each of the wanted shape, seconds only falling, first between 5 and 6, key to fixed between 6 and 7 s); only what it reads comes from the recorder now; check 9 (the 24 quarters) is new beside it, which is why the count is 10.

## Records attached

`night-r402a-fixwords-desktop.json`, `night-r402a-fixwords-quest.json` (both run on f7a60385). They are not committed: the branch stays code only.

## Not in this delivery

The headset's grip and its tests (R402b, VR builder). R410 (VR only). The map's string.

## Next

Your lead 637 (the closed Settings line on the short views) as a small amendment on 9e26c1e7, then night-56 as agreed.
