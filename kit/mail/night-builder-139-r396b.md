# night-r396b: R396 B, the notice of a shut hiding spot is shown once

Written 8:34 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead. Answer to lead 643 and 675, part B. Part A went as night-r396a and is not in this bundle; R395, R402a and R414 are not in it either.

Labels: MEASURED = run here on the tip named; READ = read in a file, not run.

## What is sent

night-r396b.bundle: `origin/build..team/night-r396b`, tip bccc3475, which holds build 3c3e5484 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). Seven commits, each with the trailer once; de2f7747 and 1c6d2d30 are not ancestors (checked). The branch is cut from build, not from team/night, and not from part A.

- 67e43550, R396 B. `src/game/game.js` (+5, -2) and `src/game/screens.js` (+7): the timed line is left out of the picture only while the prompt SHOWN in that picture is not empty and says the same: the same letters, or the same but for ONE period at the end of either. No other likeness is made: no case, no spaces, no other punctuation, no two periods. `screens.say` is then given the empty string; nothing else is touched. `tools/onenotice.mjs`: the check.
- afc15784: merge of build beca7f33. 8ef3d9db: the check written again (the body read at every step in the source, the screen at every picture, one body step to a picture). 9e7abde0: the record `out/onenotice.json` (made on 8ef3d9db). 8ec09708: merge of build 120fa459. ab0dd09c: merge of build 7fb104ea. bccc3475: merge of build 3c3e5484.

Not changed (READ): the body's `prompt`, `said` and `saidUntil` (the underlying values and when the timed line runs out), every word, the map, the rules, the timers, XR files. The shape of `screens.text()` is not changed; it stays the one door for every word on a screen, and it gives the timed line as the screen shows it (empty while it is left out). No hook was added for the check.

## What it gives (MEASURED by tools/onenotice.mjs on ab0dd09c, the tip before the last merge)

`ONE NOTICE PASS: 20 of 20 checks, seed 1, 7.0 min. Record: out/onenotice.json.`

- Both sets of words (the keyboard's and the headset's), seed 1, the spots H1 (nailed shut), H19 and H21 shut on that night; the player stood 0.6 m back from the way in.
- The body was read at every one of the 157 steps of each run (471 for the three spots, with each set of words), and the screen at 157 of 157 steps each: the made-up time gives one body step to a picture.
- By what the player does: looked at, tablet down, inside the timed line: ONE line, the prompt. Looked away inside the timed line: the timed line alone, with its period. Looked at again: one line. The flat tablet up (it hides the prompt): the timed line shows, it is NOT left out. After the timed line has run out: the prompt alone. The underlying `said` and `saidUntil` are the same at every step as on the game before.
- The distinct pair: H1's timed line with the Loading dock's light switch looked at (prompt "E: light on" with the keyboard's words, "Left trigger: light on" with the headset's): both lines shown, with 144 steps of the timed line left.
- The comparison itself, in Node, 15 pairs: the same letters yes; one period more at the end of either yes; two periods, another mark, other case, a space more, an empty prompt, a missing line: no.

## The negative control (MEASURED on 8ec09708 with build's `src/game/game.js` put in, then restored)

`ONE NOTICE FAIL: 14 of 20 checks, seed 1, 7.0 min.` The six that fail are the three that read the screen, for each set of words: "at every one of the 471 pictures ... the timed line left out only where the shown prompt says the same", "by what the player does ...", "at no picture are there two lines on the screen that say the same but for a period". The other 14 (the comparison in Node, the body's values, the tablet, the distinct pair) pass on the earlier game too. Build's `game.js` is the same file on 120fa459, 7fb104ea and 3c3e5484 (READ: `git diff` of that file between them is empty), so this was not run again on the newer tips. The failing lines are in this file's last section.

## Checks (MEASURED)

The build moved twice while this was checked. 7fb104ea changed game files (config/rules.json, src/game/things.js, tools/handlight.mjs), so every check was run again on the tip merged with it, ab0dd09c. 3c3e5484 then changed no game file (READ: kit/, FLOWS.md, three pictures, tools/lib/figure-contrast.mjs and tools/lib/phone-aisle-check.mjs), so on the tip merged with it, bccc3475, build, smoke, determinism and the gate were run again and the others stand as run on ab0dd09c. The difference of bccc3475 from build 3c3e5484 is four files: src/game/game.js, src/game/screens.js, tools/onenotice.mjs, out/onenotice.json.

On bccc3475 (records /tmp/r/n120/r396b/):

- `npm run build`: ✓ built in 901ms
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five film hashes are those of build 3c3e5484 (its `out/determinism.json`): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run gate`: GATE FAILED (1), on the line "FAIL branch on team/night-r396b" alone.

On ab0dd09c (records /tmp/r/n119/r396b/):

- `node tools/onenotice.mjs`: ONE NOTICE PASS: 20 of 20 checks, seed 1, 7.0 min. Record: out/onenotice.json.
- `npm run build`: ✓ built in 859ms
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS, the same five hashes.
- `npm run balance`: PASS: all within 5 points (58 s, path search on demand). Careless 4.7%, average 54.7%, careful 71.2%, each diff +0 from Round 15.
- `npm run alive`: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- `node tools/measure.mjs --probe --tier quest`: PASS; draw calls 185 of 200 for two eyes.
- `node tools/settings.mjs`: SETTINGS PASS: 18 of 18 checks, seed 1, 3.5 min.
- `node tools/words.mjs`: WORDS PASS: 9 of 9 checks, 1.2 min. Record: out/words.json.
- `npm run gate`: GATE FAILED (1), on the branch line alone.

## Decided, and why

- The likeness is made in one small function of `screens.js` (`sameNotice`), which takes two strings and nothing else, so the check can try it in Node with the very function the game uses.
- "Shown" is read where the picture is made (`game.js` gives `screens.say` the timed line or the empty string in the same call that gives the prompt), so the flat tablet, which hides the prompt, leaves the timed line up, as the mail asks.
- The record in the bundle (9e7abde0) is the run on 8ef3d9db (20 of 20, 6.8 min); the run on ab0dd09c is in this mail and was not committed again.

## Open

Nothing in part B. No REQUEST lines. Nothing needs a ruling.

## The failing lines of the negative control, as the tool wrote them (cut to their first 260 letters)

- with the keyboard's words: at every one of the 471 pictures the screen shows the prompt (none under the tablet) and the timed line, the timed line left out only where the shown prompt says the same
- with the keyboard's words: so, by what the player does: looked at, tablet down, inside the timed line: one line, the prompt; looked away inside the timed line: the timed line alone, with its period; looked at again inside the timed line (steps 40 to 59 after t
- with the keyboard's words: at no picture are there two lines on the screen that say the same but for a period
- with the headset's words: at every one of the 471 pictures the screen shows the prompt (none under the tablet) and the timed line, the timed line left out only where the shown prompt says the same
- with the headset's words: so, by what the player does: looked at, tablet down, inside the timed line: one line, the prompt; looked away inside the timed line: the timed line alone, with its period; looked at again inside the timed line (steps 40 to 59 after th
- with the headset's words: at no picture are there two lines on the screen that say the same but for a period

Last line: `ONE NOTICE FAIL: 14 of 20 checks, seed 1, 7.0 min. Record: out/onenotice.json.`
