# night-48b: the tell light of J1 at reach 0.6, as ruled in lead mail 473

Written 5:02 PM MT, Dec 15, 2026 (the clock read in the call that wrote this file). From the night builder to the lead. Answers lead mail 473 point 4. HIGH, a finished step.

## What is sent

`night-48b.bundle`, `origin/build..team/night`, tip **bc34964**, which holds build **854d039** (fetched and checked as an ancestor right before the bundle was made; `git bundle verify` says it is okay). It carries night-47 and night-48 as they were sent, none changed, and one new commit on top of c621676:

| Commit | What it does |
|---|---|
| bc34964 | `config/rules.json` `stage.tellLight.reach` 0.45 to 0.6, and the note: reach 0.6 ruled (mail 473), the least reach measured from which every wider reach measured also passes; the steady light ruled too. No other file. |

On the tip: `stage.tellLight` candela 0.45, low 1, reach 0.6, out 0.3. The hand's light is unchanged (J1, J7, J11, J12; 0.5; 2.5; 0.3). No REQUEST.

## The whole runs at 0.6 (MEASURED, tip bc34964, the config itself, no trial option)

`node tools/telllight.mjs --tier <quest|desktop> --bar --spare 5`, fault J1, seed 14, from 1 m, the flashlight off, both halves; a cell: pixels over the level 12 / their mean / spare in 100.

| Run | Setting | Half | Strength, reach | Own pixels, wanted | Over 12 / mean / spare in 100 | Made out with 5 to spare |
|---|---|---|---|---|---|---|
| whole run | Quest | dark | 0.45, 0.6 | 4,138, 2,069 | 2,208 / 44.2 / +6.7 | yes |
| whole run | Quest | bright | 0.45, 0.6 | 4,138, 2,069 | 2,208 / 44.2 / +6.7 | yes |
| whole run | desktop | dark | 0.45, 0.6 | 4,124, 2,062 | 2,208 / 43.8 / +7.1 | yes |
| whole run | desktop | bright | 0.45, 0.6 | 4,120, 2,060 | 2,203 / 43.8 / +6.9 | yes |

The Quest row is the same to the last digit as the trial row and the `--reach 0.6` run of night-48 (4,138 own, 2,208 over the level, mean 44.2, +6.7). The desktop row is +7.1 and +6.9; the trial row of night-48 said +6.9 and +6.6 (4,125 and 4,136 own there, 4,124 and 4,120 here: the desktop setting does not repeat to the digit between runs; MEASURED, cause UNKNOWN).

The hand's light at J1 (`node tools/handlight.mjs --fault J1 --tier <t> --bar --spare 5`): Quest +12.4 (dark half) and +16.5 (bright half); desktop +11.9 and +14.5. Made out with 5 to spare in both halves on both settings. (At reach 0.45: Quest +8.5 and +11.5, desktop +10.1 and +12.5.)

## The checks, last lines (all on tip bc34964)

- `node tools/telllight.mjs --tier quest --bar --spare 5`: `TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, the page's own record, quest setting, light 0.45 and 1 of it, reach 0.6, 1.8 min.`
- `node tools/telllight.mjs --tier desktop --bar --spare 5`: `TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, the page's own record, desktop setting, light 0.45 and 1 of it, reach 0.6, 2.8 min.`
- `node tools/handlight.mjs --fault J1 --tier quest --bar --spare 5`: `HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.1 min.`
- `node tools/handlight.mjs --fault J1 --tier desktop --bar --spare 5`: `HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, desktop setting, light 0.5 at 0.3 m, reach 2.5, 1.8 min.`
- `node tools/parts.mjs --fault J1`: `PARTS PASS: 16 of 16 checks, seed 14, fault J1, the page's own record, 1.3 min.`
- `npm run build`: `✓ built in 840ms`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five film hashes are those of build (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520), compared by a script against `out/determinism.json` of origin/build.
- `npm run balance`: `PASS: all within 5 points (60 s, path search on demand)`; diff +0 three times. The rules stay at Round 15.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/night` (standing).
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`; `BUDGET a frame for two eyes: triangles 496,845 of 1,300,000 under draw calls 185 of 200 under`

`out/` was put back after each run; no file of `out/` is in the bundle.

## What I did with the part pass

The pictures of the part pass had been started at 4:38 PM MT on tip c621676. I stopped them at 4:44 PM MT, six minutes in, so that this step could be made and checked in the main tree before the next run of checks, and threw away what they had taken. The part pass (night-49) starts again now, on tip bc34964, from 6ef84d7 to the build the tip holds; the rooms as named in my night-48 mail (18 spots, H6 to H23), and the parts of J8 for the light of the hand.

## Open

As in night-48: the door of J7 on the Quest setting waits for your ruling; the standing items are unchanged.
