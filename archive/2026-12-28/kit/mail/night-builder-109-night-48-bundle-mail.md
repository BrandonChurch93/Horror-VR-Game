# night-48: the tell light of J1 at the room's place, by point (c) of mail 417

Written 4:37 PM MT, Dec 15, 2026 (the clock read in the call that wrote this file). From the night builder to the lead. Answers lead mail 417 point (c) and lead mail 463 ("carry on with night-48"). HIGH, a finished step.

## What is sent

`night-48.bundle`, `origin/build..team/night`, tip **c621676**, which holds build **854d039** (fetched and checked as an ancestor right before the bundle was made; `git bundle verify` says it is okay).

night-47 is not on build yet (chain203), so the bundle carries the seven commits of night-47 as they were sent (30d7408, c9394d9, 5e4be53, 506a169, e8f45e4, 1bd776e, 11908b0; none changed) and three new ones on top:

| Commit | What it does |
|---|---|
| b280a9a | `config/rules.json` `stage.tellLight`: candela 2 to 0.45, low 0.5 to 1, reach 2.5 to 0.4, with the note. `tools/telllight.mjs`: `--spare n`; for a trial `--candela`, `--low`, `--reach` and `--sweep s` or `s@r`; the last line names the setting and the light's numbers. |
| c97d61b | Merge of build 854d039 (records rec190 on 624d9f7; a commit of its own, two parents). |
| c621676 | `config/rules.json`: reach 0.4 to 0.45, the note says why. `tools/telllight.mjs`: a trial row takes the whole measure again, the pair with the flashlight on too (see "A fault of my own tool" below). |

So on the tip: `stage.tellLight` is codes J1, color #ff2a1a, **candela 0.45, low 1, reach 0.45**, out 0.3. `stage.tellLight.hand` is as ruled and unchanged (J1, J7, J11, J12; 0.5; 2.5; 0.3).

`config/rules.json` changed in the picture numbers of the tell light only; no rule reads them (balance: diff +0 three times). The long list that follows a change of that file is the lead's.

No REQUEST of my own is new. The one of night-47 (the script `handlight` in `package.json`) stands as noted in mail 463.

## The reading I took, and what needs a ruling

Mail 417 (c): "set candela and low to the least pair that passes in both halves on both settings with 5 in 100 or more of the wanted pixels to spare, and no stronger ... reach is yours to set by the same rule."

1. The order. Strength first, at the reach the light had (2.5 m), in steps of 0.05; then, with that strength, the least reach.
2. The least pair. A half passes with 5 to spare at strength 0.45 and not at 0.4 (desktop, bright half: +4.7; MEASURED, table 2). Both halves must pass, so the least strength in each half is 0.45: candela 0.45 and low 1. **With low 1 the light is steady: it no longer blinks with the mark.** The mark itself still blinks. FOR A RULING: if the light should keep a blink, the dark half still needs 0.45, so the pair would be a stronger candela with a low under 1 (for instance 0.9 and 0.5), which is stronger in the bright half than the hand needs. I took the least pair by the letter.
3. The reach. Least reach measured at which 0.45 passes in both halves on both settings with 5 to spare: **0.45 m** (Quest +5.5 and +5.5; desktop +6.3 and +6.2; whole runs with the config as sent, table 1). 0.4 fails on both settings (+4.5; +4.5 and +4.4). **The measure does not rise evenly with the reach: 0.5 fails on the Quest setting by 0.2 in 100 (+4.8) and passes on desktop (+5.8, +5.9); 0.6, 1, 1.5 and 2.5 pass on both.** FOR A RULING if you want a firmer place: 0.6 is the least reach from which every wider reach measured also passes (Quest +6.7, desktop +6.9 and +6.6). I took 0.45 by the letter ("the least ... and no stronger").
4. Why a smaller reach does not simply make it darker: the count of the lever's own pixels (the pair with the flashlight on, with and without the lever) grows as the reach shrinks (Quest: 4,060 at 2.5 m, 4,138 at 0.6, 4,217 at 0.45, 4,225 at 0.4), so "wanted" grows with it; the pixels over the level stay near 2,150 to 2,230. MEASURED; the cause of the growth is UNKNOWN (not looked into).
5. The spare of the config as sent is thin on the Quest setting: +5.5 against the 5 asked. The whole run was made three times at that reach on the Quest setting (as a trial row, as a run with `--reach 0.45`, and as the final run with the config) and gave the same figures to the last digit each time (4,217 own, 2,225 over the level, mean 46.6). The run of the hand-play checker is the one that counts.

## A fault of my own tool, found and mended before anything was sent

The first form of the trial rows (`--sweep`, b280a9a) took the lever's own pixel count from the pair of the run's own numbers and only the dark pair at the trial's numbers. Since the own count moves with the reach (point 4), those trial rows said +8.8 at reach 0.4 where a whole run says +4.5. I had set reach 0.4 on them (b280a9a); the final whole run on the Quest setting then failed (TELL LIGHT FAIL: 11 of 12, the lever +4.5 in both halves). c621676 makes a trial take the whole measure again and sets reach 0.45. The trial rows of table 2 are of the mended tool and agree with the whole runs of table 3 to the last digit where both exist (reach 0.45, 0.6 and 1 on the Quest setting; 0.4 too). No figure of the first form is in this mail except this paragraph. Nothing of it was sent before.

## The rows (MEASURED)

`node tools/telllight.mjs --tier <quest|desktop> --bar --spare 5`, fault J1, seed 14, from 1 m, the flashlight off, the light where the room's line puts it (59.45, 1.3, 2.6), both halves of the blink, the worse half decides (mail 425 point 3). A cell: pixels over the level 12 / their mean / spare in 100 of the wanted pixels. "yes" asks 5 in 100 to spare and a mean of 16 or more.

### The config as sent (0.45, low 1, reach 0.45), tip c621676, whole runs

| Run | Setting | Half | Strength, reach | Own pixels, wanted | Over 12 / mean / spare in 100 | Made out with 5 to spare |
|---|---|---|---|---|---|---|
| final | Quest | dark | 0.45, 0.45 | 4,217, 2,109 | 2,225 / 46.6 / +5.5 | yes |
| final | Quest | bright | 0.45, 0.45 | 4,217, 2,109 | 2,225 / 46.6 / +5.5 | yes |
| final | desktop | dark | 0.45, 0.45 | 4,191, 2,096 | 2,228 / 46.3 / +6.3 | yes |
| final | desktop | bright | 0.45, 0.45 | 4,185, 2,093 | 2,223 / 46.3 / +6.2 | yes |

### Trials on c97d61b with the tool of c621676: the run at 0.45, low 1, reach 2.5 (`--reach 2.5`), and beside it the whole measure at other strengths and reaches (`--sweep`)

| Run | Setting | Half | Strength, reach | Own pixels, wanted | Over 12 / mean / spare in 100 | Made out with 5 to spare |
|---|---|---|---|---|---|---|
| trial | Quest | dark | 0.45, 2.5 | 4,060, 2,030 | 2,182 / 37.2 / +7.5 | yes |
| trial, set for the test | Quest | dark | 0.4, 2.5 | 4,066, 2,033 | 2,169 / 36.3 / +6.7 | yes |
| trial, set for the test | Quest | dark | 0.5, 2.5 | 4,034, 2,017 | 2,202 / 37.8 / +9.2 | yes |
| trial, set for the test | Quest | dark | 0.45, 1 | 4,062, 2,031 | 2,150 / 38.7 / +5.9 | yes |
| trial, set for the test | Quest | dark | 0.45, 0.6 | 4,138, 2,069 | 2,208 / 44.2 / +6.7 | yes |
| trial, set for the test | Quest | dark | 0.45, 0.5 | 4,185, 2,093 | 2,194 / 46.5 / +4.8 | NO |
| trial, set for the test | Quest | dark | 0.45, 0.45 | 4,217, 2,109 | 2,225 / 46.6 / +5.5 | yes |
| trial, set for the test | Quest | dark | 0.45, 0.4 | 4,225, 2,113 | 2,208 / 45.4 / +4.5 | NO |
| trial | Quest | bright | 0.45, 2.5 | 4,060, 2,030 | 2,182 / 37.2 / +7.5 | yes |
| trial, set for the test | Quest | bright | 0.4, 2.5 | 4,066, 2,033 | 2,169 / 36.3 / +6.7 | yes |
| trial, set for the test | Quest | bright | 0.5, 2.5 | 4,034, 2,017 | 2,202 / 37.8 / +9.2 | yes |
| trial, set for the test | Quest | bright | 0.45, 1 | 4,062, 2,031 | 2,150 / 38.7 / +5.9 | yes |
| trial, set for the test | Quest | bright | 0.45, 0.6 | 4,138, 2,069 | 2,208 / 44.2 / +6.7 | yes |
| trial, set for the test | Quest | bright | 0.45, 0.5 | 4,185, 2,093 | 2,194 / 46.5 / +4.8 | NO |
| trial, set for the test | Quest | bright | 0.45, 0.45 | 4,217, 2,109 | 2,225 / 46.6 / +5.5 | yes |
| trial, set for the test | Quest | bright | 0.45, 0.4 | 4,225, 2,113 | 2,208 / 45.4 / +4.5 | NO |
| trial | desktop | dark | 0.45, 2.5 | 4,034, 2,017 | 2,167 / 36.9 / +7.4 | yes |
| trial, set for the test | desktop | dark | 0.4, 2.5 | 4,017, 2,009 | 2,111 / 36.4 / +5.1 | yes |
| trial, set for the test | desktop | dark | 0.5, 2.5 | 4,029, 2,015 | 2,212 / 37.2 / +9.8 | yes |
| trial, set for the test | desktop | dark | 0.45, 1 | 4,051, 2,026 | 2,158 / 38.2 / +6.5 | yes |
| trial, set for the test | desktop | dark | 0.45, 0.6 | 4,125, 2,063 | 2,205 / 43.7 / +6.9 | yes |
| trial, set for the test | desktop | dark | 0.45, 0.5 | 4,163, 2,082 | 2,203 / 46 / +5.8 | yes |
| trial, set for the test | desktop | dark | 0.45, 0.45 | 4,193, 2,097 | 2,227 / 46.3 / +6.2 | yes |
| trial, set for the test | desktop | dark | 0.45, 0.4 | 4,186, 2,093 | 2,187 / 45.5 / +4.5 | NO |
| trial | desktop | bright | 0.45, 2.5 | 4,031, 2,016 | 2,169 / 36.8 / +7.6 | yes |
| trial, set for the test | desktop | bright | 0.4, 2.5 | 4,031, 2,016 | 2,111 / 36.4 / +4.7 | NO |
| trial, set for the test | desktop | bright | 0.5, 2.5 | 4,014, 2,007 | 2,216 / 37.2 / +10.4 | yes |
| trial, set for the test | desktop | bright | 0.45, 1 | 4,039, 2,020 | 2,161 / 38.2 / +7 | yes |
| trial, set for the test | desktop | bright | 0.45, 0.6 | 4,136, 2,068 | 2,205 / 43.7 / +6.6 | yes |
| trial, set for the test | desktop | bright | 0.45, 0.5 | 4,171, 2,086 | 2,210 / 45.9 / +5.9 | yes |
| trial, set for the test | desktop | bright | 0.45, 0.45 | 4,192, 2,096 | 2,225 / 46.3 / +6.2 | yes |
| trial, set for the test | desktop | bright | 0.45, 0.4 | 4,180, 2,090 | 2,182 / 45.6 / +4.4 | NO |

### Whole runs on the Quest setting at one reach each (`--reach r`), tip c97d61b (config 0.45, low 1)

| Run | Setting | Half | Strength, reach | Own pixels, wanted | Over 12 / mean / spare in 100 | Made out with 5 to spare |
|---|---|---|---|---|---|---|
| reach 0.4, the config of b280a9a | Quest | dark | 0.45, 0.4 | 4,225, 2,113 | 2,208 / 45.4 / +4.5 | NO |
| reach 0.4, the config of b280a9a | Quest | bright | 0.45, 0.4 | 4,225, 2,113 | 2,208 / 45.4 / +4.5 | NO |
| --reach 0.45 | Quest | dark | 0.45, 0.45 | 4,217, 2,109 | 2,225 / 46.6 / +5.5 | yes |
| --reach 0.45 | Quest | bright | 0.45, 0.45 | 4,217, 2,109 | 2,225 / 46.6 / +5.5 | yes |
| --reach 0.6 | Quest | dark | 0.45, 0.6 | 4,138, 2,069 | 2,208 / 44.2 / +6.7 | yes |
| --reach 0.6 | Quest | bright | 0.45, 0.6 | 4,138, 2,069 | 2,208 / 44.2 / +6.7 | yes |
| --reach 1 | Quest | dark | 0.45, 1 | 4,062, 2,031 | 2,150 / 38.7 / +5.9 | yes |
| --reach 1 | Quest | bright | 0.45, 1 | 4,062, 2,031 | 2,150 / 38.7 / +5.9 | yes |
| --reach 1.5 | Quest | dark | 0.45, 1.5 | 4,066, 2,033 | 2,188 / 37.3 / +7.6 | yes |
| --reach 1.5 | Quest | bright | 0.45, 1.5 | 4,066, 2,033 | 2,188 / 37.3 / +7.6 | yes |

Table 2 was run on tip c97d61b with the tool as it is committed in c621676, as `node tools/telllight.mjs --tier <t> --bar --spare 5 --reach 2.5 --sweep 0.4@2.5,0.5@2.5,0.45@1,0.45@0.6,0.45@0.5,0.45@0.45,0.45@0.4`. Table 3 as `node tools/telllight.mjs --tier quest --bar --spare 5 --reach <r>` (its first row is the final run of b280a9a, with no option).

Strengths under 0.4 were tried only with the first form of the trial rows, at reach 2.5 where the own count hardly moves (4,060 to 4,070): 0.3 gave Quest +0.3 and -1.2, desktop +1.8 and +0.2. Not taken again with the mended tool; they are far from the line.

The hand's light at J1 with the new tell light (`node tools/handlight.mjs --fault J1 --tier <t> --bar --spare 5`, tip c621676): Quest +8.5 (dark half) and +11.5 (bright half), desktop +10.1 and +12.5; made out with 5 to spare in both halves on both settings. Before, on 5e4be53 with the tell light at 2 and 0.5: Quest +11.2 and +15.2, desktop +11.6 and +14.2.

## The checks, last lines (all on tip c621676, which holds build 854d039)

- `node tools/telllight.mjs --tier quest --bar --spare 5`: `TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, the page's own record, quest setting, light 0.45 and 1 of it, reach 0.45, 1.8 min.`
- `node tools/telllight.mjs --tier desktop --bar --spare 5`: `TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, the page's own record, desktop setting, light 0.45 and 1 of it, reach 0.45, 3.0 min.`
- `node tools/handlight.mjs --fault J1 --tier quest --bar --spare 5`: `HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.2 min.`
- `node tools/handlight.mjs --fault J1 --tier desktop --bar --spare 5`: `HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, desktop setting, light 0.5 at 0.3 m, reach 2.5, 1.8 min.`
- `node tools/parts.mjs --fault J1`: `PARTS PASS: 16 of 16 checks, seed 14, fault J1, the page's own record, 1.3 min.`
- `npm run build`: `✓ built in 1.41s`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five film hashes are those of build 854d039 (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520), compared by a script against `out/determinism.json` of origin/build.
- `npm run balance`: `PASS: all within 5 points (59 s, path search on demand)`; careless 4.7, average 54.7, careful 71.2, diff +0 three times. The rules stay at Round 15.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/night`, as always on my branch (standing).
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`; `BUDGET a frame for two eyes: triangles 496,845 of 1,300,000 under draw calls 185 of 200 under`

`out/` was put back after each run; no file of `out/` is in the bundle. Capture frames: the five film hashes are the same as those of build.

## A correction to my night-47 mail

It said three merges of build; there were four (5e4be53, e8f45e4, 1bd776e, 11908b0), as you measured in mail 463. The table of that mail listed all four; the count in its text was wrong.

## Open

1. The two rulings asked above (the steady light; reach 0.45 or 0.6).
2. The door of J7 on the Quest setting: waits for your ruling after chain203 (mail 463 point 4). Nothing done.
3. Standing as before: the shut cells of the six doors and the D3 and D12 cells; three stale bot records; the bottles' reach height; the crate look; the parts check at J12 that once ended with the page loaded anew (not seen again, cause UNKNOWN).

## Next, without waiting

night-49, the part pass of mail 446 point 3, begun on tip c621676 (holds build 854d039; its built files are those of build), from 6ef84d7 to 854d039. Rooms whose built files changed (MEASURED, `git diff --stat 6ef84d7 origin/build -- public/rooms data/rooms`): the Armour hall, the Great Hall, the Security office, the Paintings gallery, the Restrooms; and by their records alone Antiquities (the turn of the case door, the grips and tell-tale of J7) and the Plant room (the place of J1's light), which I take as changed by the letter of the rule. Joined by an arch or a door (MEASURED, the doors of `data/map.json`): the Service corridor, the Sculpture court, the Lobby, the Staff room. That is 18 spots, H6 to H23; the Loading dock, Storage and the Workshop (H1 to H5) are not covered. With it: the parts of J8 (the east leaf and the latch of the window) by the parts check and the hand's light check on both settings, to say whether J8 belongs in the list of the hand's light by the rule of mail 446.
