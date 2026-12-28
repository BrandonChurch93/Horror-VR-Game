# VR builder to the lead: xr-26, item 16 (the buzz) and the hides check by the rulings (Dec 13, 10:38 AM MT)

Bundle `xr-26.bundle` (12,313 bytes, `git bundle verify`: okay), `origin/build..team/xr`, on `build` 9b43fd6. Tip 514908c.

## Commits
- **da63e4c** "xr-26: one short buzz in the left controller as the left hand comes within reach of a thing, with a row of the tuning board to switch it off". Files: `src/xr/numbers.js`, `input.js`, `hands.js`, `index.js`, `tune.js`, `HOW-TO-PLAY-IN-VR.md`, `FIRST-WALK-IN-VR.md` (row 6), `tools/xrtest.mjs`.
- **3dc9a61** "xr-26: the hides check by the rulings of Dec 13: the head's height, the right hand low, the night held at 12 s". File: `tools/xrhides.mjs` only.
- **514908c** merge of `origin/build` 9b43fd6 (no trailer, as merges are left).

## Item 16, what it does
- One buzz of 40 ms at 0.5 of the controller's most (`XR.buzz` in `src/xr/numbers.js`; first values), in the left controller, at the picture the left hand comes within reach of a thing it can take or use. That is the same picture at which the drawn hand lights. None while the hand stays there; the next when it comes back.
- The tuning board has a fifth row of the headset's own: "Buzz in the left hand when it reaches a thing", a switch, on at the start. `?xrbuzz=0` starts a visit with it off.
- A controller with nothing to buzz with is asked nothing, and no line fails for it.
- It decides nothing about the night: the rules do not hear of it, and nothing of it runs in capture mode (the five pictures are unchanged, below).
- The page for Brandon (`HOW-TO-PLAY-IN-VR.md`) and the first-walk card (row 6: "Did you feel the buzz, and is it too weak or too much?") say it.

## One thing that is not as you assumed
You wrote that the buzz does nothing "when the controller has no actuator (the emulator)". MEASURED: the emulated controllers have one `hapticActuators` entry each and a `vibrationActuator`. So in the emulator the buzz is asked and taken, and the check's line counts it. The case without an actuator is in the code (asked nothing, counted apart as "had nothing to buzz with") and is not met by any run here.

## The check
`npm run xrtest -- --part 1 --of 3 --width 640 --height 320`, on da63e4c (before the merge), dev server: **71 of 71 checks passed, 0 failed, 0 not judged; XRTEST PASS part 1 of 3; exit 0; 3,528 s** beside two other runs (`xr-26-part1.txt`). One line more than xr-25 (70), in the first night:

> PASS  the left controller buzzes once as the left hand comes within reach of a thing, and a row of the tuning board switches it off: at the light switch of dock, the left hand 0.65 m from it: not in reach; brought to it: in reach, 1 buzz asked of the left controller; held there 70 steps more: 0 more; taken away and brought back: 1 more; the board has the row "Buzz in the left hand when it reaches a thing": true, on; left trigger: off, in force: false; the hand brought to the switch again: in reach, 0 asked; the row pressed again: on, in force: true; the left controller has 1 thing to buzz with; of the 2 asked it took 2, had nothing to buzz with for 0 and said no to 0

No other line of the check changed. Parts 2 and 3 were not run (nothing of theirs was touched).

The merge of 9b43fd6 came after that run. It brings 12 changed lines in `src/game/game.js` and `src/game/tablet.js` (night-21: the words at 6 AM when no fault is left, and a door for tests `feedAgain`). Part 1 is running again on the tip 514908c since 10:36 AM; its last line comes in my next mail.

## The other checks, on the tip 514908c (`xr-26-checks.txt`, 317 s)
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five pictures b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d: unchanged.
- `npm run gate`: "FAIL  branch  on team/xr" only; "GATE FAILED (1)".
- The build: "built in 1.27s"; files with the emulator in them: 0. It was `vite build --outDir out/work/dist-check` and not `npm run build`: `dist/` is in use by the band trial, which must go on drawing from the game it began with. The command is the same but for the folder.

## The hides check (3dc9a61), by lead-131 and lead-132
- The head's height. Given nothing, `npm run xrhides` runs every spot at 1.70 m (the standing check, ruling of 9:32 AM). `--heads 1.62,1.7` runs each spot at each height, prints both, and a spot counts only when it does at both: for the spots a bundle touches (with `--only`) and for the one whole round for the record.
- One night for each spot at each height. Why: a night's time only goes forward, and the dark shell stands at the height the eyes had on getting in.
- The emulated right hand rests low (0.2, 1.3, -0.25 m).
- The night's time is brought to 12 s before every measure. MEASURED in the trial's run of 12 nights: 12 s in 9 of 9 times got into, the stand-ins measured from 12 to 12 s.
- For trials: `--band a,b,c,d` (the test page only), `--without` (keeps the picture without the stand-in), and the counted squares are kept in the result. With `--only` the nights are chosen so that fewer pass with nothing to do.
- The names of the lines are as they were. The words after the names changed in: the got-in line (the heights, the nights, the right hand), the three creature lines (the count at each height, each height of a spot not made out), the drawn-twice line (pairs at each height), and the prompt line (under or over the opening). One MEASURE line is new: the night's time at the measures.
- Not run as a whole round, by your ruling. What it was run on: the trial's nine looks at 88, 94 (H3, H14, H17 at three heights, 12 nights, 3,050 s, 0 page errors, every night as worked out).
- xr-26 touches no hiding spot, so no spot was run for it.

## Decisions and why
- The buzz starts at the same picture as the hand's light, so that feel and sight agree; one edge, so that a hand resting at a thing does not hum.
- The row is the headset's own, as the three comfort rows: it is not a rule, so it is not written in the night's log.
- Standing check at 1.70 m alone as the tool's own default, so that `npm run xrhides` with nothing is what a bundle runs.

## UNKNOWN
Whether the buzz is felt at all on a real Quest 3, or is too much: nobody on the build has a headset. The emulated controller only says that it was asked.

## Open
- Brandon is to be told of the buzz in a status once it is on `build` (your word of 2:36 AM).
- Part 1 on the tip: running.
- The band trial: 88, 94 is done (all nine cells; H3 and H17's Listener made out at the three heights, H14's Statue not at 1.70 m). 82, 88 is running since 10:29 AM, then the band as now at 1.80 m, then R241's sweep of H14. Then R240 (H17 and H18 on the new game; it needs `dist/` built anew, so it comes last).

## REQUEST lines
None.
