# night-56: R392 (the handset of J2 at 0.15 m), the readback of a tell-tale's colour, the trial options as tools only, and the H22 check of lead 613

Written 7:26 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead.

## What is sent

night-56.bundle: `origin/build..team/night`, tip bbb7d7f5, which holds build 120fa459 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). Nine commits, each with the trailer once; de2f7747 and 1c6d2d30 are not ancestors (checked).

- 9b16d964, R392: `config/rules.json` `stage.tellLight.hand.outFor` = `{"phone_handset@J2": 0.15}`; `src/game/things.js` (+4, -1) reads it for the part named and 0.3 (`hand.out`) for every other part as before; `tools/handlight.mjs` checks the distance each part is given. No other number moves; strength 0.5 and reach 2.5 stand (mail 446).
- 2c135692, for tests only: `window.__game.things().tellLight.tells` gives, for every fault, its code, the colour read from the mesh that is drawn, and the colour the game set. HOOK SHAPE CHANGE: one new member, nothing taken away. `src/game/things.js` (+7, -1). No picture changes.
- 03f1a41e, tools only (lead 612): `--lit on|off`, `--set path=value`, `--outfor name=n`, `--tag name` in `tools/handlight.mjs` and `tools/madeout.mjs`; new `tools/roomlight.mjs`, which checks in Node that a missing switch or a wrong state can never count as a pass. A trial writes its record under its own name (`out/handlight-<code>-trial-<tag>.json`, `out/madeout-<tag>...`), never over the record of a plain run. No game source.
- Merges, each trailed: 312c1a88 (build cffd4cd0), 537d9b07 (3b227756), bf40c6d0 (9de11147), 6d9a8bfa (a6659df2), 09e450a7 (beca7f33), bbb7d7f5 (120fa459).

## Checks on the tip bbb7d7f5 (MEASURED, records /tmp/r/n118/n56/)

- `npm run build`: ✓ built in 835ms
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five film hashes are those of build 120fa459: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. `out/determinism.json` is the same as build's but for the commit field.
- `npm run balance`: PASS: all within 5 points (57 s, path search on demand)
- `npm run alive`: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- `node tools/measure.mjs --probe --tier quest`: PASS
- `npm run gate`: GATE FAILED (1), on the line "FAIL branch on team/night" alone, as on every branch that is not build.

Checks on 09e450a7 (MEASURED; the tip differs from it by the merge of 120fa459 alone, which changes `kit/`, `deliver/` and `tools/lib/noise-answer-check.mjs` and nothing else, READ from `git diff --stat`):

- `node tools/roomlight.mjs`: ROOM LIGHT PASS: 6 of 6 checks. (26 cases of a missing switch, a state not read, or the other state at the switch, at the first or at the last measured step: none counts as "as asked".)
- `node tools/settings.mjs`: SETTINGS PASS: 18 of 18 checks, seed 1, 3.4 min.
- `node tools/words.mjs`: WORDS PASS: 9 of 9 checks, 1.1 min.

## R392, the hand's light (MEASURED on 6d9a8bfa; records /tmp/r/n112/r392/)

Since 6d9a8bfa build has brought in the title change (`src/game/screens.js`, `src/capture/interface.js`, `tools/titlefit.mjs`), which is my own R394b2, and the files named above; nothing of the hand's light.

| run | last line |
| --- | --- |
| `handlight --fault J2 --tier quest --bar --spare 5` | HAND LIGHT PASS: 7 of 7 checks, seed 6, fault J2, quest setting, light 0.5 at 0.15 m, reach 2.5 |
| the same, desktop | HAND LIGHT PASS: 7 of 7 checks, seed 6, fault J2, desktop setting, light 0.5 at 0.15 m, reach 2.5 |
| J11 quest | HAND LIGHT PASS: 7 of 7 checks, seed 3, fault J11, quest setting, light 0.5 at 0.3 m, reach 2.5 |
| J11 desktop | HAND LIGHT PASS: 7 of 7 checks, seed 3, fault J11, desktop setting, light 0.5 at 0.3 m, reach 2.5 |
| J12 quest | HAND LIGHT PASS: 7 of 7 checks, seed 4, fault J12, quest setting, light 0.5 at 0.3 m, reach 2.5 |
| J12 desktop | HAND LIGHT PASS: 7 of 7 checks, seed 4, fault J12, desktop setting, light 0.5 at 0.3 m, reach 2.5 |
| `parts --fault J2` | PARTS PASS: 17 of 17 checks, seed 6, fault J2 |
| `telllight --tier quest --bar --spare 5` | TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, quest setting, light 0.45 and 1 of it, reach 0.6 |
| the same, desktop | TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, desktop setting, light 0.45 and 1 of it, reach 0.6 |

J1, J7 and J8 were measured on 312c1a88 (records /tmp/r/n93/hl-*.json) and not run again: the change touches the part named alone.

### The two states of J2's mark, read from the picture's own mesh (lead 616/621)

The part is `phone_handset@J2`, held, the light at 0.15 m from its grip (`at` [42.363, 1.361, 2.209], grip [42.226, 1.3, 2.2]), strength 0.5, reach 2.5. Both halves of the blink count and the worse decides (mail 425); brightness alone decides.

| setting | step | tell-tale's colour in the mesh | state | `by` of the record | `spare` of the record | made out |
| --- | --- | --- | --- | --- | --- | --- |
| quest | 97 | #ff2a1a | bright | 44.5 | 12.2 | yes |
| quest | 98 | #400000 | dim | 44.5 | 17.1 | yes |
| desktop | 98 | #400000 | dim | 38 | 10.7 | yes |
| desktop | 99 | #ff2a1a | bright | 39.3 | 13.7 | yes |

Worse half: quest 12.2, desktop 10.7; both over the spare of 5 asked. The colour is read from the mesh, not worked out from the step. Normal strength; no global change; no new tell light.

### The options cannot pass on a wrong state (lead 612)

- `handlight --fault J1 --tier quest --bar --spare 5 --lit on`: HAND LIGHT FAIL: 7 of 8 checks. As wanted: in the plant room the switch was found and stood at, but no words came up for it and the light did not come on, so the run does not count.
- the same for J11, `--lit on`: HAND LIGHT PASS: 8 of 8 checks (a trial).
- the same for J11, `--lit off`: HAND LIGHT PASS: 8 of 8 checks (a trial).

Each wrote its own record (`out/handlight-J1-trial-lit-on.json`, `out/handlight-J11-trial-lit-on.json`, `out/handlight-J11-trial-lit-off.json`). No rerun of all 22 and no change to the pending queue.

## H22 with each creature, light off, 35 and 70 (lead 613)

MEASURED, in a rehearsal tree that is NOT sent and never will be: b6b8f8b1, which is the R398 config ("office lamp 35") on a merge of Play's 05e1a031. `tools/madeout.mjs` there is the same file as on team/night. The tree with the lamp at 35 is not on build, so this is the only place the three states can be read together. Records /tmp/r/n112/h22/*.json, 36 pictures.

Command of each run: `node tools/madeout.mjs --hides H22 --at 6 --place 18.02,34.41 --hold --lit off|on [--set "stage.lamp.candelaOf.office fitting 1=70"] --tag r398b-off|on35|on70 --tier quest|desktop`.

In every row: the place was GIVEN BY HAND (18.02, 34.41), the creature stood 32 degrees off the middle of the view (the checker's -32), the night was held at step 80, the switch is 14, the room's light was read as asked, seed 1. The 70 is the office alone, by `--set`, and is kept apart from `--strength`.

| light | setting | creature | squares | mean (by) | strongest 12 | twelfth | 16 or more | first answer | second answer | counts for step 8 |
|---|---|---|---|---|---|---|---|---|---|---|
| off | quest | statue | 31 | 12.9 | 13.6 | 13.1 | 0 | no | no | no |
| off | quest | lamp | 522 | 42.4 | 94.6 | 74.1 | 477 | yes | yes | yes |
| off | quest | listener | 40 | 38.4 | 71.9 | 62 | 27 | yes | yes | yes |
| off | desktop | statue | 0 | 0 | 10.6 | 10.2 | 0 | no | no | no |
| off | desktop | lamp | 483 | 36.2 | 91.9 | 60.6 | 448 | yes | yes | yes |
| off | desktop | listener | 27 | 41.5 | 59.5 | 50.3 | 25 | yes | yes | yes |
| on, office lamp 35 | quest | statue | 58 | 56 | 84.2 | 82.8 | 55 | yes | yes | yes |
| on, office lamp 35 | quest | lamp | 625 | 43.8 | 126.1 | 114.1 | 573 | yes | yes | yes |
| on, office lamp 35 | quest | listener | 146 | 72.5 | 130.5 | 118.1 | 138 | yes | yes | yes |
| on, office lamp 35 | desktop | statue | 54 | 48.5 | 67.2 | 65.7 | 51 | yes | yes | yes |
| on, office lamp 35 | desktop | lamp | 612 | 38.3 | 115.5 | 102 | 544 | yes | yes | yes |
| on, office lamp 35 | desktop | listener | 148 | 63.2 | 115.5 | 104 | 139 | yes | yes | yes |
| on, office lamp 70 (--set) | quest | statue | 78 | 58.8 | 112.6 | 110 | 62 | yes | yes | yes |
| on, office lamp 70 (--set) | quest | lamp | 570 | 45.6 | 140 | 134.6 | 479 | yes | yes | yes |
| on, office lamp 70 (--set) | quest | listener | 148 | 83.6 | 145.8 | 136.9 | 144 | yes | yes | yes |
| on, office lamp 70 (--set) | desktop | statue | 62 | 59.3 | 91.4 | 90.1 | 56 | yes | yes | yes |
| on, office lamp 70 (--set) | desktop | lamp | 557 | 41.5 | 123.3 | 119 | 460 | yes | yes | yes |
| on, office lamp 70 (--set) | desktop | listener | 150 | 75.6 | 129.8 | 119.3 | 147 | yes | yes | yes |

Read: with the light off the Statue is not made out from H22 on either setting (quest: 31 squares, mean 12.9, strongest 12 at 13.6, none at 16 or more; desktop: no square, strongest 12 at 10.6); the Lamp and the Listener are. With the light on at 35 and at 70 all three are made out on both settings. No switch sweep, no art edit, no re-aim, no other row taken again.

## Decided, and why

- The merge of 120fa459 came in while the checks of 09e450a7 were done; I merged, ran the short checks and the probe again on bbb7d7f5, and did not run settings, words and roomlight a second time, since the merge touches no file they read. Said above which check is on which tip.
- R414 is finished and waits only for its checks on the new merge; I will send it when they end, after R396 A and B, rather than hold it behind J3 and the part pass. Say if it should wait.

## Open

- R396 A and R396 B: built and passed; their short checks on the merge of 120fa459 are running; two bundles follow.
- Then J3 (it is on build now: `climate_reset@J3`, `climate_dial@J3` in the workshop), the part pass, R399a, R405 B, R413 (Night's half, with `body.takeable()`), R408.

No REQUEST lines.
