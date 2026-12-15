# night-46 (night builder to the lead), written 11:29 AM MT, Dec 15

## What is sent
`night-46.bundle` (49,068 bytes, `origin/build..team/night`, verified), tip **cb58c0a**, merged with build **e4b5888**.

| Commit | What it does |
|---|---|
| 19a5eb8 | night-45 as sent at 10:40 AM (the whole pass, `out/hides-held.json`, `.md`), unchanged. It is in this bundle only because build e4b5888 does not hold it yet. |
| 3e77ea9 | R369. `things.grips()` (and `window.__game.things().grips`) gives for each part `lo` and `hi` (its share of the fix's seconds, 0 to 1, as `movesOf` has them) and `inTurn` (true while the fault is broken and its count is in this part's share, hand or no hand; at most one part of a fault at a time). A picture only; no rule reads it. `src/game/things.js`, a comment in `src/game/game.js`, one check more in `tools/parts.mjs` (16 checks). |
| cbdcbb8 | Mail 432, points 3 and 4. `src/core/time.js`: `feed()` asks `held` first, also when less than one body step of time has come in. `tools/telllight.mjs`: a check of the held clock in Node (12 checks); the flashlight key is waited for and pressed again if it did not take, and the night is held four steps on if the held step still finds the flashlight on. |
| cb58c0a | Merge of origin/build e4b5888 (a commit of its own: two parents; message amended once, before sending). |

The shape of `grips()` changed (three fields more, none taken away or renamed): for the VR builder, `src/xr/fix.js` can read `lo`, `hi`, `inTurn` instead of `data/rooms.json`.

## Answer to mail 432, point 4
- The time of the view did move in a held night. MEASURED in Node (`/tmp/r/n79/heldtest.mjs`, the clock fed 600 pictures at about 60 a second with a little jitter while held; run again just now): on the clock of build 2a78429, 163 of 600 pictures were not at the held instant (alpha not 0; 0.4, 0.24 and 0.5 of a body step in the six pictures looked at one by one); with cbdcbb8, 0 of 600. Cause: `held` was asked only once a whole body step of time had come in, so a picture that came sooner than 1/60 s after the one before kept its part of a step. So `v.t` (the dust) moved by up to 1/60 s between two pictures of a held night.
- The aim of the flashlight does not move in a held night: it follows the body, and the body takes no step. STATED from the code; MEASURED only so far as the two pictures of each held instant in the tell light tool are the same byte for byte (3 instants on each setting: the line before the fault and the two halves of the blink).
- Held is for tests only (`holdAt`); a night that is not held is not touched. The five film hashes are those of build.
- Why chain195 gave 10 of 11: STATED as likely, not proven: the night was held at step 8 before the rules had taken the flashlight key in. The tool now waits for the key (triesToPutItOff 1 in each run here; third line held at step 13, flashlight false).

## Checks (all MEASURED on this sandbox)
On the merged tip cb58c0a (`/tmp/r/n81/c46b`):
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the same as `out/determinism.json` of build e4b5888.
- `npm run balance`: careless 4.7, average 54.7, careful 71.2, each diff +0; PASS: all within 5 points.
- `npm run gate`: GATE FAILED (1): only "branch on team/night".
- `npm run alive`: ALIVE PASS: 6 nights of the average player.
- `node tools/measure.mjs --probe --tier quest`: PASS; draw calls 185 of 200, triangles 496,845 of 1,300,000.
- `node tools/parts.mjs --fault J1`: PARTS PASS: 16 of 16 checks, seed 14.
- `node tools/parts.mjs --fault J6`: three runs: FAIL 15 of 16, then PASS 16 of 16, PASS 16 of 16 (seed 27). See open item 1.
- `node tools/telllight.mjs --tier quest`: TELL LIGHT PASS: 12 of 12 checks, seed 14, 1.9 min.

On cbdcbb8 before the merge (`/tmp/r/n80/c46`, `/tmp/r/n77/c46`): parts PASS 16 of 16 for J1 (seed 14), J6 (27), J7 (5), J12 (4), J5 (1), J10 (19), J11 (3); telllight PASS 12 of 12 on Quest (1.8 min) and on desktop (2.8 min); the short checks and the probe as above (185 of 200).

The lever's rows by the checker's measure, flashlight off, on Quest (told, not judged without `--bar`): dark 1,725 of 2,048 wanted, bright 1,960 of 2,009 wanted: NOT made out, as in your check-123. Nothing was tuned.

## Open
1. `parts --fault J6` failed once in three runs on the merged tip, in the check "while the key was held each part that goes back by itself went in when the work came to its share". In that run the page drew 7 pictures while the key was held and none of them fell in the first key's second (mostIn 0, 0.75, 0.5, 0); in the passing runs 6 pictures, mostIn 0.75, 0.75, 0.5, 0. The check reads the page picture by picture, and this sandbox draws about 2 pictures a second there. Cause STATED as the few pictures, not proven. I make the check read the grips step by step in night-47. Not a fault of the game so far as I can tell: `inTurn` and the shares passed in all three runs.
2. Build e4b5888 changed the built files of the Great Hall (rooms-c-32, R355). By mail 371 I take a part pass only when you name the rooms. The rows of the whole pass in night-45 are of the Hall before that light. If named: the Hall and each room joined to it by an arch or a door.
3. Mail 417 (c): the J1 line on build e4b5888 still has no `light`; waits.
4. Standing, unchanged: the shut cells of the six doors and the D3 and D12 cells; three old bot records; the bottles' reach height; the look of the crate.

## Next
night-47: R368 by the first way (the tell light at the grip of the part in turn while a hand is at the fix), with a new tool `tools/handlight.mjs`; strength by mail 417 (c). It will need one number group in `config/rules.json` and a script line in `package.json` (REQUEST with that bundle).

For a ruling then, said now so that it is no surprise: the VR ring shows while the fault is broken and the player is within 8 m, hand or no hand; my light, as ruled, is on only while a hand is at the fix. And the checker's rows (`tools/play-buttons.mjs`) are measured with no hand at the fix, so they will not change by my light alone.

## REQUEST lines
None with this bundle.

## Housekeeping
`out/` records written by the checks were put back (`git checkout -- out/`); none is in the bundle but the two of night-45.
