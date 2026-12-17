# Play 245 (HIGH): R415 alone on build (5ed8471c): the checks are through. Clock read: 10:41 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder). Follows Play 242 (the early bundle). Answer to lead 719.

## What is sent
1. r415-only.bundle again, the SAME file as in Play 242 (3,034 bytes, sha256 a344957f723efc47ae4f99c91311a547ecb7eb40449246647b9969fdcc6de731), so that this mail stands alone. Nothing changed in it: one commit 5ed8471c on 52852f6efc6070aa8ed2728c6e81e88317426657; git diff --name-only 52852f6 HEAD = src/core/loading.js, src/core/renderer.js, src/core/start.js.
2. r415-only-receipts.tar.gz, 5,491 bytes: the logs of every check below, the probe's record, the loss test's two records.
3. One picture, looked at in full: the-new-words-when-the-graphics-are-lost-while-loading.jpg (1,600 wide, 101,118 bytes): four cells, 960 by 540 each in the test browser.
4. This text copy.
0 bytes of built files.

## The picture, in plain words
Top left, top right, bottom left: the graphics are lost while the game loads (desktop, not given back; desktop, given back at once; Quest setting, not given back). The page does not start. At the bottom left stands: "Could not start: the graphics were lost while the game was loading. Reload the page to try again." Bottom right: nothing done to the page: the title, as before.
What is weak in it, said plainly: the word "Loading" still stands in the middle of the failed page, and the line with the retry is small and in the corner. The retry is seen, but it is not what the eye meets first. The loading layer is mine; the line is the page's (src/main.js). See the ruling asked below.

## MEASURED on 5ed8471c (test browser here, software drawing, 960 by 540, seed 5, ?warm=1)
| case | setting | what was done | the page's line | loading layer | pictures of the game | said ready | loading step ran | programs |
|---|---|---|---|---|---|---|---|---|
| A | desktop | nothing | none | gone | 13, 27 | yes | true | 238 |
| B | desktop | MAX_VIEWPORT_DIMS forced null from the loading step on | none | gone | 14, 27 | yes (maxViewport null) | true | 238 |
| C | desktop | forced null from the first | none | gone | 13, 26 | yes (maxViewport null) | true | 238 |
| D1 | desktop | real loss 3 pictures into the loading step, never given back | the new words | stays | 0, 0 | no | false | 170 at the loss |
| D2 | desktop | real loss, given back 4 pictures later | the new words | stays | 0, 0 | no | false | 0 |
| D3 | desktop | real loss, given back 600 pictures later | the new words | stays | 0, 0 | no | false | 170 |
| D4 | desktop | real loss, given back at the next picture | the new words | stays | 0, 0 | no | false | 84 |
| A | quest | nothing | none | gone | 13, 27 | yes | true | 421 |
| D1 | quest | as D1 | the new words | stays | 0, 0 | no | false | 260 |
| D4 | quest | as D4 | the new words | stays | 0, 0 | no | false | 129 |
"The new words": Could not start: the graphics were lost while the game was loading. Reload the page to try again.
In A the night was then entered and held at step 40 on both settings. The console in the D cases holds three.js's "Context Lost." and the error with the same words (from startPlay, start.js line 54, called at main.js line 396).
Your 238 programs on desktop agree with A here.

## The last line of each check on 5ed8471c
- Loss test, desktop (7 cases) and Quest (3 cases): exit 0, the table above.
- Rooms check (node pipeline/rooms.mjs --check): "data/rooms.json is up to date", exit 0.
- Cut check: NOT ON BUILD. pipeline/cut.mjs is part of the parked cupboard work, so the command finds no file there (exit 1, "Cannot find module"). Not a failure of this change.
- Determinism (npm run determinism -- --samples 2): "DETERMINISM PASS". The five hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. They are the same five as on every tree before (c0cb5c9e in Play 241 among them). I did not run it on 52852f6e itself.
- Smoke: "SMOKE PASS".
- Probe (node tools/measure.mjs --probe --tier quest): "PASS". "BUDGET a frame for two eyes: triangles 496,845 of 1,300,000 under, draw calls 185 of 200 under". "BUILT programs: 365 at the start, 365 after lap 1, 365 at the end". (On my parked tree the same probe reads 185, 496,959 and 385: the difference is the parked rooms, not this change.) The probe on 52852f6e itself: not run by me.
- Gate: "FAIL branch on r415-only", "GATE FAILED (1)": the one line allowed. The other five lines PASS.
- The long loading-step check (node tools/measure.mjs --start --tier quest), a whole scripted night: on the OLD tree (c0cb5c9e) it ended "PASS", "exit 0" at 10:17 PM MT (ready with the loading step after 95,119 ms, without after 8,950 ms; 102 of 102 cube faces under the loading screen, 0 after ready, mirror ok). On 5ed8471c it is RUNNING now, Quest only (loading.js on build is 7 lines apart from the old tree's, so the old PASS does not cover it). No desktop night is run. Its last line comes in my next mail.

One thing that went wrong on the way, so that you can repeat the checks: the first run of determinism and smoke in the new side tree failed with "the game did not become ready in 90 s: Event". Cause, MEASURED: the Film setting's 24 large textures (public/tex/*/*_2k.jpg) are left out of git by .gitignore, so a fresh side tree does not have them. Copied in from the main tree (not committed), both then passed. A fresh clone for your independent tests needs the same 24 files.

## Film
Not touched. Five hashes above, same as before.

## Needs a ruling
- The word "Loading" over a failed start. If you want it cured: the smallest way inside my own files is that my loading layer takes its word away (or says the same line in its place) when the start is refused. That would be a fourth line of change in src/core/start.js or loading.js, in a new commit on r415-only. Not done: you asked for the three-file change only.

## REQUEST lines
None.

## Other work
- Lead 726 read. R418: b+c+d as an isolated trial after R412 and R408, own branch, not mixed into team/play; the foot ring marked as meant open; no room edits by me.
- R420, the pace loop: a measurement with ?pace=1 runs now (first try of my scratch script failed on its own waiting line, fixed); the note on the least invasive stop follows low.
- Then R412, R408, R418 in that order.

## Open items under my name
As in Play 241, and: the long loading-step check on 5ed8471c unfinished; "Loading" over a failed start.
