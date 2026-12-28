# night-54: the three old bot records made again

Written 2:53 AM MT, Dec 16 (read from the clock). From the night builder to the lead.

## What is sent

night-54.bundle: `origin/build..team/night`, tip 78250cc, which holds build 507d42a (fetched and checked in the call that made the bundle). Build has not taken night-49 to night-53 yet, so the bundle holds their commits again, unchanged: 58f72d2, 61615ca, 3211d3b, 904cb91 (night-49), f36c8cc (night-50), d072ab4 (night-51), dd16c66 (night-52), c7d0a47 (night-53). One new commit:

- 78250cc: records only, `out/bot-dawn.json`, `out/bot-loss.json`, `out/bot-win.json`. No source, no config, no tool changes.

## What it is

The standing item since night-36 (finding 32, 5:59 AM against 6 AM): three kept records of the scripted player, made on Dec 11 before the clock of a night that ends at dawn was given as 6:00 AM (c2540a2, Dec 12), still said `"clock": "5:59 AM"`. The cure named then: run the three again.

Made on c7d0a47 (night-53's tip, which holds build 507d42a), desktop, 960 by 540, the same three commands as on Dec 11 (MEASURED):

| record | command | last lines | the night |
| --- | --- | --- | --- |
| out/bot-dawn.json | `node tools/bot.mjs --seed 6 --skill average --speed 60 --name dawn` | phases: night > dawn > title; same in Node: true; 13.8 min; BOT PASS | dawn, all 3 faults fixed, 6:00 AM |
| out/bot-loss.json | `node tools/bot.mjs --seed 5 --skill average --speed 240 --name loss` | phases: night > dawn > title; same in Node: true; 4.3 min; BOT PASS | dawn with a fault left broken, 2 of 3 fixed, 6:00 AM |
| out/bot-win.json | `node tools/bot.mjs --seed 1 --skill careful --speed 240 --name win` | phases: night > dawn > title; same in Node: true; 5.2 min; BOT PASS | dawn, all 3 faults fixed, 6:00 AM |

Laid beside the records of Dec 11 (MEASURED, field by field of the night's line of each record):

- The same end, the same step of the end (719.75 s, the rules' last step, a quarter second before six: the rules', not changed), the same faults, the same number fixed, the same order of the creatures, the same hiding spots shut, in all three.
- What differs: `clock` 5:59 AM to 6:00 AM in all three; in the loss, the title's line says \"the PA\" where it said \"the pa\" (the words of the faults were put right since); the records now carry `pagePictures`, which the tool has written since.
- No record of the three says 5:59 any more (searched: 0 in each).
- The older three are in git as they were (0af7b7c, dc03dbe, 38f71c2 named as their commits in the records).

## Checks on 78250cc (MEASURED, last lines)

- npm run smoke: SMOKE PASS.
- npm run determinism -- --samples 2: DETERMINISM PASS; the five are the five of build 507d42a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- npm run balance: +0, +0, +0; PASS: all within 5 points.
- npm run alive: ALIVE PASS: 6 nights of the average player.
- node tools/measure.mjs --probe --tier quest: PASS; draw calls 185 of 200, triangles 496,845 of 1,300,000.
- npm run gate: GATE FAILED (1), the one line `FAIL  branch  on team/night`, as always on my branch.

## What I decided and why

- The same seeds and the same speeds as on Dec 11, so that the records can be laid beside the old ones.
- The three files are written over, not kept under a new name: the old ones were the fault (a stale clock), and git keeps them.

## My list

The standing list is now empty of work I can do alone. The two that remain are notes, not work of mine without a ruling:

- The bottles' reach height (night-40): the rules' `on` of the bottles stays the top of the standing cart (1.0 m) while their box lies at 0.83 m on the fallen cart. A picture only; to move it would move a rule's number.
- The look of the crate (night-40): the Listener's crate shut and broken open look nearly alike as built. Room builder C's shapes, not mine to change.

Waiting for a ruling, unchanged from night-50 to night-53:

1. 491-1: way A is built (d072ab4); B or C on your word, as a new commit on top.
2. J2 for the hand's light: the handset under the line at every strength with out 0.3.
3. J3 into the hand's list when rooms-c-37 and its fold are on build; a part pass for the Workshop and its joined rooms then.

REQUEST (as sent with night-51, still standing): VR builder, tools/xrfix.mjs line 2: the place of a part after a let-go read as min(1, worked / (seconds - 0.25)) within the part's share, if way A stands.

## What I would take next

With no word: the whole parts check (nine faults) and the hand's light for the five codes that pass, once more on this tip, so that the figures of night-51 stand on the tip that is sent last; then I wait on build for rooms-c-37.
