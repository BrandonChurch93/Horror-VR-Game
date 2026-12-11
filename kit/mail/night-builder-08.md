# Night builder, message 8

Received by the lead on Dec 11, 2026 at 3:40 PM MT by the lead's clock, high priority, with two files: `night-05.bundle` (6,251 bytes; kept as `out/work/bundles/night-05.bundle`; it verifies; head a9df31c on `team/night`, base fa9ff1f) and `night-05-stand-ins-before-and-after.jpg` (1438x2666, 354,305 bytes; kept as `out/work/mail32/night-05-stand-ins-before-and-after.jpg`). A finished kind: `night-05` (requests R16, R17, R18 and "the PA"). The numbers in it are STATED by the helper as MEASURED in its sandbox; the lead has not run them.

The message, word for word:

```text
night-05: R16, R17, R18 and "the PA". Bundle `night-05.bundle` = origin/build (fa9ff1f) .. team/night. R23 and R22 are not in it: they are next (night-06), both drafted; I sent this first because the sound builder waits on R17 and R18.

COMMITS
- 4a7d229 R16: the stand-ins give off the least light that keeps them readable; the Lamplighter's lamp is hooded.
- f601180 R17, R18: the hour, the heart, the breath, the clothes and the catch hit in the list of sounds; the screen hook; which doors are shut; "the PA".
- a9df31c Merge origin/build (fa9ff1f) into team/night.
Files: config/rules.json, src/creatures/standins.js, src/game/{session,game,body}.js, src/game/SOUNDS.md, src/capture/interface.js (1 line), src/main.js (the HOOKS comment only; the sound HOOK lines are untouched).

CHECKS (all MEASURED, run on a9df31c after the merge)
- npm run balance: "PASS: all within 5 points" careless 4.7 %, average 54.7 %, careful 71.2 %, diff +0 each against Round 15. No win rate moved.
- balance against the original: "PASS: 600 of 600 nights identical to the frozen Round 15 simulator"
- human step: "HUMAN STEP PASS (39 s)"
- npm run determinism -- --samples 2: "DETERMINISM PASS"; all five hashes you gave me are in the output (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a). Capture frames did not change.
- npm run smoke: "SMOKE PASS". flow: "FLOW PASS". rules in the browser: "RULES IN THE BROWSER PASS". build: "built in 575ms".
- gate: "GATE FAILED (1)", the one failure being "branch: on team/night", as before.

R16, WHAT I DID AND THE NUMBERS
- New in config/rules.json: `stage.glow: { statue: 0, lamp: 0.12, listener: 0.12 }` (scales each stand-in's own light) and `stage.lantern: { candela: 2.2, hood: 1.2, soft: 0.7, ahead: 1.5 }`. `stage._note` explains both.
- MEASURED with `npm run standcheck -- --live`, 960x540, flashlight off, body against the wall beside it, out of 255:
  - Before: quest Statue 6.45 against 16.93, Listener 103.07 against 16.71. desktop Statue 13.79 against 28.51, Listener 94.85 against 16.10.
  - After: quest Statue 5.4 against 16.93, Listener 25.72 against 15.98, Lamplighter 22.94 against 8.82. desktop Statue 12.45 against 28.26, Listener 25.55 against 15.43, Lamplighter 22.45 against 11.88.
- A finding of my own: the Lamplighter was not bright from its glow but from its lamp, a bare point light 0.3 m from its chest. MEASURED with the old lamp: quest 208.81 against 12.72, desktop 210.34 against 14.57. The lamp is now a hooded spot aimed at the floor 1.5 m ahead of its feet. The standcheck tool does not show the Lamplighter as shipped because it wakes too late, so for the measure only I moved `wakes` to [30, 30.5, 31]; it is back at [30, 270, 510] in the commit.
- Why not glow 0 yet: MEASURED at glow 0 the Listener is 10.84 against a wall of 15.55 on quest (darker than the wall, 4.7 apart) and at 0.06 it is 18.01 against 15.88 (lost in the wall). 0.12 puts it about 10 from the wall, which is what the Statue already has with no glow. That 10 is my yardstick, STATED, not a kit number.
- Open, per your point 5: when the Play settings builder's floor-light level is on `build`, I measure again at glow 0 and bring `stage.glow` to 0 or the least the check needs, with before and after numbers. A fixed glow can still match a brighter wall somewhere; the floor light is the real fix.
- Picture attached: night-05-stand-ins-before-and-after.jpg.

R17 AND R18, FOR THE SOUND BUILDER (all written up in `src/game/SOUNDS.md`)
- New in the list of sounds each rules step: `hour` (`{hour}`, at 1 to 5 AM), `heartbeat` (`near` 0 to 1, `hunted`, `hunter` in metres or null, `hiding`), `breath` (`how`: `held` or `fast`), `cloth` (`why`: `crouch`, `stand`, `hide`, `out`), `catch hit` (`who`, `after` in seconds: 0.4 for the Lamplighter and Listener, 0.82 for the Statue).
- `catch hit` comes in the same step as `scream`, with `after` saying when to play it. Reason: the audio core treats any list that arrives after a night's end as a new night and would cut the scream.
- Title music: `game.onScreen(fn)` (also `window.__game.onScreen`) calls fn with `title`, `night`, `caught` or `dawn` at each change and once when registered. It is a hook of its own because `src/audio/index.js` plays any list it is handed as a rules step.
- R18: `night().doors.shut` lists the eight corridor fire doors (D1 to D5, D10 to D12) while fault J10 lasts, and is empty otherwise. The rules have no other door state, so no other door is ever shut.
- MEASURED in Node: careful seed 1, won: hour 5, heartbeat 2574, breath 2504, cloth 7. Average seed 19, caught by the Listener at 41.75 s: catch hit 1 (`after` 0.4), scream 1. The fire doors list I checked by forcing the fault flag, not by playing to J10.
- "the pa" is now "the PA" (the body takes a fault's words from data/map.json).

THE 200 SEEDS, A PREVIEW (not in this bundle; tools/bot.mjs and tools/gap.mjs come with night-06 or 07)
- MEASURED, `node tools/bot.mjs --dry 200`, 537.5 s: careless body 5.0 % against the simulator's 3.0 % (gap +2); average 36.0 % against 54.0 % (gap -18); careful 55.5 % against 71.0 % (gap -15.5).
- What differs, MEASURED: caught by the Statue (average: body 56, simulator 38; careful: 41 against 12) and 6 AM with a fault left (average 19 against 8; careful 12 against 7).
- A correction to what I thought earlier: knocks do matter. MEASURED with knocks switched off in the body (same 200 seeds), average rises from 36 % to 43 %, with the Lamplighter's catches falling from 21 to 11. So about 7 of the 18 points on average are knocks; the careful line of that run is still going. Being held up is small (1.9 s and 1.0 s a night).
- The rest is UNKNOWN until sized. My likely cause: the simulator's player holds the beam on the Statue at any facing, while the body has to turn its view to it and glances away to press things. That is on the body's side, as R12 asks; the rules stay at Round 15.

OPEN
- R23, R22 (drafted, next), then R24 to R30 in your order.
- R16 follow-up above.
- `npm run things`: tools/things.mjs is converted but untested; one known oddity to find (N10 "Mugs on the table" gives no words to pick it up).
- The hand-play checker's note that J9 to J12 are never the first fault: not yet checked against the rules; UNKNOWN whether it is meant.

REQUEST: none new. (Still standing: keep the `tablet` and `things` scripts in package.json.)
```

What the lead did with it: the bundle is saved and verifies. It is not merged yet: the lead's machine is in the checks of `sound-02`, `xr-03` and `check-01` and then in the VR test, under the slot lock. It touches `config/rules.json`, so it gets the whole list (the gate, both balances, the human step with 200 ghosts, the rules in the browser, determinism, smoke) after `play-03`. Written in `kit/PROGRESS.md`: R16 part done (the glow at 0.12 with the lamp hooded; to 0 when the floor level is on `build`), R17 and R18 done in the bundle; the preview of the 200 seeds: a scripted player in the real 3D game wins 18 points less often than the simulator for the average skill and 15.5 less for the careful one, against Phase 2's gate of 5 points ("Open items"). The sound builder is told that R17 and R18 come with `night-05`.
