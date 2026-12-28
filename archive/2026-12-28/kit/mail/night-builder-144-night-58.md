# night-58: J3 joins the hand light list (leads 497, 529), the dial's own distance kept apart, and the part pass of the Workshop, the Loading dock and their joined rooms

Written 11:18 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead. HIGH: a finished step.

Labels: MEASURED = run here on the tip named. READ = read in a file, not run. STATED = said by another. UNKNOWN = not measured.

## What is sent

night-58.bundle: `origin/build..team/night`, tip 35ca06dd, which holds build cdcf7d55 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). Four commits, each with the trailer once; de2f7747 and 1c6d2d30 are not in its ancestry.

- 5395b89e, `config/rules.json` only: J3 joins `stage.tellLight.hand.codes`. No strength, reach or distance changes.
- 495cca00, `config/rules.json` only: `stage.tellLight.hand.outFor` gains `climate_dial@J3: 0.15`. A local remedy for the dial alone, kept apart so that it can be left out; the commit before it stands without it. NEEDS A RULING (below).
- 0c8bea3c, `out/hides-held.json` and `.md` only: the part pass.
- 35ca06dd, the merge of build cdcf7d55, trailed.

No rule of the night is touched: both numbers are in `stage`, a picture only. Balance is as Round 15 (below).

## J3 and the hand light (MEASURED, seed 10, `node tools/handlight.mjs --fault J3 --tier <setting> --bar --spare 5`)

"Wanted" is half of the part's own pixels; "spare" is how far the pixels over the level stand above the wanted, in 100 of it. Both halves of the blink are taken and the worse decides (mail 425 point 3): that is the dim-phase check lead 529 asks for, on both settings.

1. As build (J3 not in the list): no pixel of either part is over the level, on both settings, both halves, at every strength tried (0.25, 0.45, 0.5, 1).
2. In the list at the common distance 0.3: the reset is made out (Quest 213 and 208 of 120 wanted, spare 77.5 and 73.3; desktop 206 and 202, spare 71.7 and 68.3). The dial is NOT (Quest 214 and 208 of 261, spare -18 and -20.3; desktop 189 and 193 of 250, spare -24.4 and -22.8). At strength 1 it is still not (Quest -9.6 and -14.2; desktop -14 and -12.4). So the whole room's light raised is no remedy, and I did not raise it.
3. The dial's own distance, the worse half of the two, spare in 100, Quest / desktop: 0.1: 37.9 / 36.9. 0.15: 15.6 / 9.5. 0.2: 8.8 / 11.6. 0.3: -20.3 / -24.4. 0.45: -51.4 / -59.8.
4. On 495cca00 (list, dial at 0.15): `HAND LIGHT PASS: 7 of 7 checks` on Quest (dial 310 and 304 of 263, spare 17.9 and 15.6) and on desktop (276 and 279 of 252, spare 9.5 and 10.7). `PARTS PASS: 17 of 17 checks` on both.
5. On the tip 35ca06dd, after the merge (build's R415 changed `src/core/loading.js`, `renderer.js`, `start.js`), run again:
   - Quest: HAND LIGHT PASS: 7 of 7 checks, seed 10, fault J3, quest setting, light 0.5 at 0.3 and 0.15 m, reach 2.5, 1.7 min. Record: out/handlight-J3.json. Pictures: out/work/handlight/.
   - desktop: HAND LIGHT PASS: 7 of 7 checks, seed 10, fault J3, desktop setting, light 0.5 at 0.3 and 0.15 m, reach 2.5, 2.8 min. Record: out/handlight-J3.json. Pictures: out/work/handlight/.
   - parts, Quest: PARTS PASS: 17 of 17 checks, seed 10, fault J3, the page's own record, 1.2 min. Record: out/parts.json. Pictures: out/work/parts/.
   - parts, desktop: PARTS PASS: 17 of 17 checks, seed 10, fault J3, the page's own record, 1.9 min. Record: out/parts.json. Pictures: out/work/parts/.

NEEDS A RULING: the dial's distance. I chose 0.15 because it is the number already ruled for the handset of J2 and it passes on both settings with a spare over 5. 0.1 has the widest spare (37.9 / 36.9); 0.2 passes too (8.8 / 11.6). It is my choice among measured values, not a ruled number. To leave it out, drop 495cca00: the reset then has its light and the dial is not made out by it.

The whole table, every half of every run (the handlight records are not kept in git):

| run | setting | part | distance m | half of the blink | pixels over the level | wanted | spare in 100 | made out |
|---|---|---|---|---|---|---|---|---|
| J3 not in the list (as build) | quest | climate_reset | 0.3 | dark | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | quest | climate_reset | 0.3 | dark | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | quest | climate_reset | 0.3 | dark | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | quest | climate_reset | 0.3 | dark | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 1 | quest | climate_reset | 0.3 | dark | 0 | 92 | -100 | NO |
| J3 not in the list (as build) | quest | climate_reset | 0.3 | bright | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | quest | climate_reset | 0.3 | bright | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | quest | climate_reset | 0.3 | bright | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | quest | climate_reset | 0.3 | bright | 0 | 92 | -100 | NO |
| J3 not in the list (as build), strength 1 | quest | climate_reset | 0.3 | bright | 0 | 92 | -100 | NO |
| J3 not in the list (as build) | quest | climate_dial | 0.3 | bright | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | quest | climate_dial | 0.3 | bright | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | quest | climate_dial | 0.3 | bright | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | quest | climate_dial | 0.3 | bright | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 1 | quest | climate_dial | 0.3 | bright | 0 | 255 | -100 | NO |
| J3 not in the list (as build) | quest | climate_dial | 0.3 | dark | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | quest | climate_dial | 0.3 | dark | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | quest | climate_dial | 0.3 | dark | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | quest | climate_dial | 0.3 | dark | 0 | 255 | -100 | NO |
| J3 not in the list (as build), strength 1 | quest | climate_dial | 0.3 | dark | 0 | 255 | -100 | NO |
| J3 not in the list (as build) | desktop | climate_reset | 0.3 | bright | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | desktop | climate_reset | 0.3 | bright | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | desktop | climate_reset | 0.3 | bright | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | desktop | climate_reset | 0.3 | bright | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 1 | desktop | climate_reset | 0.3 | bright | 0 | 89 | -100 | NO |
| J3 not in the list (as build) | desktop | climate_reset | 0.3 | dark | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | desktop | climate_reset | 0.3 | dark | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | desktop | climate_reset | 0.3 | dark | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | desktop | climate_reset | 0.3 | dark | 0 | 89 | -100 | NO |
| J3 not in the list (as build), strength 1 | desktop | climate_reset | 0.3 | dark | 0 | 89 | -100 | NO |
| J3 not in the list (as build) | desktop | climate_dial | 0.3 | dark | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | desktop | climate_dial | 0.3 | dark | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | desktop | climate_dial | 0.3 | dark | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | desktop | climate_dial | 0.3 | dark | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 1 | desktop | climate_dial | 0.3 | dark | 0 | 242 | -100 | NO |
| J3 not in the list (as build) | desktop | climate_dial | 0.3 | bright | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 0.25 | desktop | climate_dial | 0.3 | bright | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 0.45 | desktop | climate_dial | 0.3 | bright | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 0.5 | desktop | climate_dial | 0.3 | bright | 0 | 242 | -100 | NO |
| J3 not in the list (as build), strength 1 | desktop | climate_dial | 0.3 | bright | 0 | 242 | -100 | NO |
| J3 in the list, no distance of its own | quest | climate_reset | 0.3 | bright | 213 | 120 | 77.5 | yes |
| J3 in the list, no distance of its own, strength 0.25 | quest | climate_reset | 0.3 | bright | 206 | 120 | 71.7 | yes |
| J3 in the list, no distance of its own, strength 0.45 | quest | climate_reset | 0.3 | bright | 212 | 120 | 76.7 | yes |
| J3 in the list, no distance of its own, strength 0.5 | quest | climate_reset | 0.3 | bright | 213 | 120 | 77.5 | yes |
| J3 in the list, no distance of its own, strength 1 | quest | climate_reset | 0.3 | bright | 217 | 120 | 80.8 | yes |
| J3 in the list, no distance of its own | quest | climate_reset | 0.3 | dark | 208 | 120 | 73.3 | yes |
| J3 in the list, no distance of its own, strength 0.25 | quest | climate_reset | 0.3 | dark | 203 | 120 | 69.2 | yes |
| J3 in the list, no distance of its own, strength 0.45 | quest | climate_reset | 0.3 | dark | 207 | 120 | 72.5 | yes |
| J3 in the list, no distance of its own, strength 0.5 | quest | climate_reset | 0.3 | dark | 208 | 120 | 73.3 | yes |
| J3 in the list, no distance of its own, strength 1 | quest | climate_reset | 0.3 | dark | 214 | 120 | 78.3 | yes |
| J3 in the list, no distance of its own | quest | climate_dial | 0.3 | dark | 214 | 261 | -18 | NO |
| J3 in the list, no distance of its own, strength 0.25 | quest | climate_dial | 0.3 | dark | 160 | 261 | -38.7 | NO |
| J3 in the list, no distance of its own, strength 0.45 | quest | climate_dial | 0.3 | dark | 202 | 261 | -22.6 | NO |
| J3 in the list, no distance of its own, strength 0.5 | quest | climate_dial | 0.3 | dark | 214 | 261 | -18 | NO |
| J3 in the list, no distance of its own, strength 1 | quest | climate_dial | 0.3 | dark | 236 | 261 | -9.6 | NO |
| J3 in the list, no distance of its own | quest | climate_dial | 0.3 | bright | 208 | 261 | -20.3 | NO |
| J3 in the list, no distance of its own, strength 0.25 | quest | climate_dial | 0.3 | bright | 161 | 261 | -38.3 | NO |
| J3 in the list, no distance of its own, strength 0.45 | quest | climate_dial | 0.3 | bright | 196 | 261 | -24.9 | NO |
| J3 in the list, no distance of its own, strength 0.5 | quest | climate_dial | 0.3 | bright | 208 | 261 | -20.3 | NO |
| J3 in the list, no distance of its own, strength 1 | quest | climate_dial | 0.3 | bright | 224 | 261 | -14.2 | NO |
| J3 in the list, no distance of its own | desktop | climate_reset | 0.3 | dark | 206 | 120 | 71.7 | yes |
| J3 in the list, no distance of its own, strength 0.25 | desktop | climate_reset | 0.3 | dark | 197 | 120 | 64.2 | yes |
| J3 in the list, no distance of its own, strength 0.45 | desktop | climate_reset | 0.3 | dark | 206 | 120 | 71.7 | yes |
| J3 in the list, no distance of its own, strength 0.5 | desktop | climate_reset | 0.3 | dark | 206 | 120 | 71.7 | yes |
| J3 in the list, no distance of its own, strength 1 | desktop | climate_reset | 0.3 | dark | 202 | 120 | 68.3 | yes |
| J3 in the list, no distance of its own | desktop | climate_reset | 0.3 | bright | 202 | 120 | 68.3 | yes |
| J3 in the list, no distance of its own, strength 0.25 | desktop | climate_reset | 0.3 | bright | 197 | 120 | 64.2 | yes |
| J3 in the list, no distance of its own, strength 0.45 | desktop | climate_reset | 0.3 | bright | 203 | 120 | 69.2 | yes |
| J3 in the list, no distance of its own, strength 0.5 | desktop | climate_reset | 0.3 | bright | 202 | 120 | 68.3 | yes |
| J3 in the list, no distance of its own, strength 1 | desktop | climate_reset | 0.3 | bright | 197 | 120 | 64.2 | yes |
| J3 in the list, no distance of its own | desktop | climate_dial | 0.3 | bright | 189 | 250 | -24.4 | NO |
| J3 in the list, no distance of its own, strength 0.25 | desktop | climate_dial | 0.3 | bright | 133 | 250 | -46.8 | NO |
| J3 in the list, no distance of its own, strength 0.45 | desktop | climate_dial | 0.3 | bright | 179 | 250 | -28.4 | NO |
| J3 in the list, no distance of its own, strength 0.5 | desktop | climate_dial | 0.3 | bright | 189 | 250 | -24.4 | NO |
| J3 in the list, no distance of its own, strength 1 | desktop | climate_dial | 0.3 | bright | 215 | 250 | -14 | NO |
| J3 in the list, no distance of its own | desktop | climate_dial | 0.3 | dark | 193 | 250 | -22.8 | NO |
| J3 in the list, no distance of its own, strength 0.25 | desktop | climate_dial | 0.3 | dark | 147 | 250 | -41.2 | NO |
| J3 in the list, no distance of its own, strength 0.45 | desktop | climate_dial | 0.3 | dark | 181 | 250 | -27.6 | NO |
| J3 in the list, no distance of its own, strength 0.5 | desktop | climate_dial | 0.3 | dark | 193 | 250 | -22.8 | NO |
| J3 in the list, no distance of its own, strength 1 | desktop | climate_dial | 0.3 | dark | 219 | 250 | -12.4 | NO |
| trial: dial at 0.1 | quest | climate_reset | 0.3 | bright | 213 | 120 | 77.5 | yes |
| trial: dial at 0.1 | quest | climate_reset | 0.3 | dark | 208 | 120 | 73.3 | yes |
| trial: dial at 0.1 | quest | climate_dial | 0.1 | dark | 360 | 261 | 37.9 | yes |
| trial: dial at 0.1 | quest | climate_dial | 0.1 | bright | 360 | 261 | 37.9 | yes |
| trial: dial at 0.1 | desktop | climate_reset | 0.3 | dark | 206 | 120 | 71.7 | yes |
| trial: dial at 0.1 | desktop | climate_reset | 0.3 | bright | 203 | 120 | 69.2 | yes |
| trial: dial at 0.1 | desktop | climate_dial | 0.1 | bright | 341 | 249 | 36.9 | yes |
| trial: dial at 0.1 | desktop | climate_dial | 0.1 | dark | 341 | 249 | 36.9 | yes |
| trial: dial at 0.15 | quest | climate_reset | 0.3 | bright | 213 | 120 | 77.5 | yes |
| trial: dial at 0.15 | quest | climate_reset | 0.3 | dark | 208 | 120 | 73.3 | yes |
| trial: dial at 0.15 | quest | climate_dial | 0.15 | dark | 310 | 263 | 17.9 | yes |
| trial: dial at 0.15 | quest | climate_dial | 0.15 | bright | 304 | 263 | 15.6 | yes |
| trial: dial at 0.15 | desktop | climate_reset | 0.3 | dark | 205 | 119 | 72.3 | yes |
| trial: dial at 0.15 | desktop | climate_reset | 0.3 | bright | 204 | 119 | 71.4 | yes |
| trial: dial at 0.15 | desktop | climate_dial | 0.15 | bright | 276 | 252 | 9.5 | yes |
| trial: dial at 0.15 | desktop | climate_dial | 0.15 | dark | 279 | 252 | 10.7 | yes |
| trial: dial at 0.2 | quest | climate_reset | 0.3 | bright | 213 | 120 | 77.5 | yes |
| trial: dial at 0.2 | quest | climate_reset | 0.3 | dark | 208 | 120 | 73.3 | yes |
| trial: dial at 0.2 | quest | climate_dial | 0.2 | dark | 298 | 261 | 14.2 | yes |
| trial: dial at 0.2 | quest | climate_dial | 0.2 | bright | 284 | 261 | 8.8 | yes |
| trial: dial at 0.2 | desktop | climate_reset | 0.3 | dark | 206 | 120 | 71.7 | yes |
| trial: dial at 0.2 | desktop | climate_reset | 0.3 | bright | 203 | 120 | 69.2 | yes |
| trial: dial at 0.2 | desktop | climate_dial | 0.2 | bright | 287 | 249 | 15.3 | yes |
| trial: dial at 0.2 | desktop | climate_dial | 0.2 | dark | 278 | 249 | 11.6 | yes |
| trial: dial at 0.45 | quest | climate_reset | 0.3 | dark | 213 | 120 | 77.5 | yes |
| trial: dial at 0.45 | quest | climate_reset | 0.3 | bright | 208 | 120 | 73.3 | yes |
| trial: dial at 0.45 | quest | climate_dial | 0.45 | bright | 125 | 257 | -51.4 | NO |
| trial: dial at 0.45 | quest | climate_dial | 0.45 | dark | 132 | 257 | -48.6 | NO |
| trial: dial at 0.45 | desktop | climate_reset | 0.3 | bright | 207 | 119 | 73.9 | yes |
| trial: dial at 0.45 | desktop | climate_reset | 0.3 | dark | 203 | 119 | 70.6 | yes |
| trial: dial at 0.45 | desktop | climate_dial | 0.45 | dark | 105 | 244 | -57 | NO |
| trial: dial at 0.45 | desktop | climate_dial | 0.45 | bright | 98 | 244 | -59.8 | NO |
| the tip 495cca00 (list and dial 0.15) | quest | climate_reset | 0.3 | dark | 213 | 120 | 77.5 | yes |
| the tip 495cca00 (list and dial 0.15) | quest | climate_reset | 0.3 | bright | 208 | 120 | 73.3 | yes |
| the tip 495cca00 (list and dial 0.15) | quest | climate_dial | 0.15 | bright | 310 | 263 | 17.9 | yes |
| the tip 495cca00 (list and dial 0.15) | quest | climate_dial | 0.15 | dark | 304 | 263 | 15.6 | yes |
| the tip 495cca00 (list and dial 0.15) | desktop | climate_reset | 0.3 | dark | 205 | 119 | 72.3 | yes |
| the tip 495cca00 (list and dial 0.15) | desktop | climate_reset | 0.3 | bright | 204 | 119 | 71.4 | yes |
| the tip 495cca00 (list and dial 0.15) | desktop | climate_dial | 0.15 | bright | 276 | 252 | 9.5 | yes |
| the tip 495cca00 (list and dial 0.15) | desktop | climate_dial | 0.15 | dark | 279 | 252 | 10.7 | yes |

## The part pass (mail 446 point 3), MEASURED on 495cca00

- From 507d42a (the build of the part pass of night-52) to 14928ad7. Rooms whose built files changed: the Workshop (H5) and the Loading dock (H1, H2).
- Taken as joined, by a door: the Service corridor (H8, H9, H10; D1, D3), Storage (H3, H4; D6, D7), the Staff room (H6; D8). Not covered: H7, H11 to H23.
- `src/world/joined.js` changed in that span too (play-74, a flat colour): a file of no one room. Said, not measured apart.
- Stood by the picture alone (the empty picture is the same file on both settings): H3, H8, H9, H10.
- The picture differs, measured again: H1, H2 (also at the two places given by hand, marked), H4 (188 / 189 pixels), H5, H6 (desktop the same, Quest 1 pixel).
- One cell changes its answer, on both settings: H1, the Statue at 6 m, is made out now (desktop 69 squares, 4 before; Quest 71, 5 before). Why is UNKNOWN to me beyond that the dock's files changed; the Statue at 3 m there rose too (140 to 233, 150 to 245). No other cell changes.
- Of 138 cells, desktop: 117 made out by the line (116 before), 118 by the second answer (117), 117 for step 8 (116). Quest: 118 (117), 119 (118), 118 (117).
- The older rows are kept; each row says the tip it was made on; the commands are in the record. The pass was made before the merge of cdcf7d55; from 14928ad7 to cdcf7d55 no built file of a room changed (READ from the diff's list of files), so it was not taken again.

## Checks

On 495cca00 (before the merge), MEASURED:
- build: ✓ built in 1.50s
- smoke: SMOKE PASS
- determinism: DETERMINISM PASS
- balance: PASS: all within 5 points (58 s, path search on demand)
- gate: GATE FAILED (1) (the one failing line is "branch: on team/night", as always on my branch)
- alive: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- probe: PASS

On the tip 35ca06dd (after the merge; build's files of the page changed, so every check was run again), MEASURED:
- build: ✓ built in 1.14s
- smoke: SMOKE PASS
- determinism: DETERMINISM PASS
- balance: PASS: all within 5 points (59 s, path search on demand)
- gate: GATE FAILED (1) (the branch line only)
- alive: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- probe: PASS

The five film hashes on the tip are those of build cdcf7d55's own record (`out/determinism.json` of `origin/build`): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)

## Answer to lead 724: R399a's first report, plainly

On its first whole run `tools/atfrom.mjs` ended `AT FROM FAIL: 20 of 24 checks`: 20 checks PASSED and 4 FAILED. The four, kept as they were (the record of that run is kept and goes with the R399a mail):
1. "from the picture that first has it to a second later nothing has moved": 3 pictures where the check wants 5. Every picture it had was right.
2. "fixed: each part stands at `to` from the first picture that has it fixed": 3 pictures where the check wants 5. Every picture it had was right.
3. "at the title after it each part is at `from` again": the parts stood as the night left them (fixed). Ruled in 724: the title stays as the night left it. The check is changed, not the game.
4. "at no picture was the body that never moves told of as a grip": 1 of 159 pictures. READ: that picture is from before the check's own record of lines was on; the made-up body is J12's own tap there. The check now counts from the picture its record is on.
A second run (unloaded machine) ended 22 of 24: lines 1 and 2 again, with 2 and 3 pictures. This page draws about 3 pictures a second there, so a second holds too few; the check now waits a second and six pictures more. Third run is queued; R399a goes out as night-59 when it passes.

## Taken in, not started (leads 721, 724, 731, 732, 735)

- R420: the latched stop as ruled in 724, with 731 (clean current build, the first live handoff before the first frame, no reliance on restoration or on new Play exports) and 735 (the `fit` listeners on resize and session end must not resize a stopped game). Waits for the VR boundary note on the session's end, as 724 says. Own bundle.
- R421: the title that starts only by a deliberate input once it is shown and playable. Own bundle, before R416.

## Open, in this order

R399a (night-59), R405 B (night-60), R417, R413 Night half, R408, R421, R416, R420, the last report. No bundle goes out between them that is not a finished step.
