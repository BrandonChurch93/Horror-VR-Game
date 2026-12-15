# night-43: R331 to R334, R328 settled, the field back, three picture fixes, R342

Written 4:21 AM MT, Dec 15 (clock read in the call that wrote this file). From the night builder to the lead.

## What is sent

- Bundle `night-43.bundle` (`origin/build..team/night`, verified: "is okay"), tip **9ff4438**, which holds build **0dc5b6d**.
- Ten commits of work and three merges. Trailer once in each.

| commit | what it does |
|---|---|
| 27ee9b8 | The three things seen in the pictures of night-41 (mail 320, point 5): the open list of settings stands in the column of the title under the help lines and covers no line of it; its rows say a step in plain words ("Mouse speed: 4 of 12", "Loudness: 10 of 10"); the number of the lit tile of the tablet is written heavy with an edge of its own. `src/game/screens.js`, `settings.js`, `tablet.js`, `tools/settings.mjs` (two new checks). |
| 3c257f8 | The parts check looks at the page's own record first, where a room's line is folded into `data/rooms.json` (R318); its last line says which it was. |
| 1d3c02e | R331: the night reads the field `boot: { body, mesh }` of a fault's line and lights its lamp. `config/rules.json` `stage.boot`, `src/game/own.js`, `things.js`, `game.js`, new `tools/boot.mjs`. |
| 716152a | The parts check takes a fault by name (`--fault J10`) and holds every part of its line for its own share (R328). |
| 12f22aa | The parts check and the lamp check find a night for a fault near the map's start (J10, J11). |
| e86f837 | R332, R333, R334: the headset's lines for both ways round of the hands, the words at a hiding spot the hand does at its edge, the help line of the settings board. `src/game/input.js`, `body.js`, `game.js`, new `tools/words.mjs`. |
| 6ede5b6 | The field `back` of a part of `move`: a button or a key is out while nothing presses it. `src/game/own.js`, `things.js`, `tools/parts.mjs`. |
| fda927a | The parts check reads the parts of its own fault only; the words check lets a step go by after a change of source. |
| 5b19425 | R342: the plaster bust N19 broken at home shows the copy `N19/broken` as the room built it, in place of the flat patch; left out when the night starts again. The night does not place it. Broken away from home the patch is kept. |
| bba08f0 | Merge of build ec7db9e. |
| 654cd56 | Two faults of my own checks, found on the first run: the lamp check on a machine that draws a picture a second; the parts check holds a grip that does not move to 1 mm, not to nought (the key of the case at J7). Tools only. |
| 03bef06 | Merge of build c55ea50. |
| 9ff4438 | Merge of build 0dc5b6d. |

## New names and fields

- R331. A line of `own_things` for a fault may carry `boot: { body, mesh }`. The night shows that body and sets the glow of that mesh: dark while the fault is on and nothing is done; blinking from the first of the work until it is done; steady when it is done and while no fault is on. `config/rules.json` `stage.boot`: `glow` 5, `blink` 2 a second. Both are first values of mine, a picture only; no rule reads them and the balance is unchanged. Exports `bootOf`, `bootsOf`, `bootGlows`; for tests `window.__game.things().boots`. Check: `node tools/boot.mjs [--tier quest]`, record `out/boot.json`.
- R332. `WORDS.headset` (flashlight in the right hand, letter for letter as it was) and `WORDS['headset, flashlight left']` (the hands changed over), both from `headsetWords(uses, light, tablet, board)`. A source that says the bare word headset may carry `light` ('left' or 'right', or a function); `wordsOf` gives the table for it; `lightOf` reads it.
- R333. A source may carry `atEdge(code)`. At such a hiding spot the prompt names what the hand does at the edge: lines `edge` ("Left grip on the edge") and `edgeFull` ("Left trigger at the edge", when that hand carries a thing); `EDGE_DOES` (pulled open, pushed open, drawn aside), `AT_EDGE`, `atEdgeOf`; `body.words(w, hand, edge)`.
- R334. The headset's help has three lines. The third: "Y: settings (turning, which hand holds the flashlight, seated or standing)." and with the hands changed over "B: ...".
- Check for R332 to R334: `node tools/words.mjs`, record `out/words.json`. It holds the lines against what the VR builder carried in xr-37.
- Field `back` on a part of `move`: left out, true for a slide and false for a turn. A part that goes back is at `from` while no fault is on, goes in as far as its share of the work has come while the hand is at the work, and is out again when the hand is off, when its share is over and when the fault is fixed. A lever is as before. `things().grips` entries gain `back`.
- `tools/parts.mjs --fault <code>`.
- R307: the shape of `screens.text()` is unchanged.

## What I settled

- R328 (mail 325), how the night shares the time of a job among its parts: even shares in the order of the room's list, unless the room gives `share` on a part. J6: four keys, 1 s each of 4 s. J7: the case door 1.5 s, then the key 1.5 s, of 3 s. J12: one part, the whole time.
- J7 and J12 needed no new wiring. The parts check passes on the rooms' own lines as they stand on build (put on by the check, since `data/rooms.json` does not hold them yet).
- The open leaf of the case door of J7, your question: a part of `move` is a picture only. No rule reads it and nothing collides with it, so the player and a creature walk through the open leaf. I changed nothing in `src/sim` for it, by your word on the walker at a leaf ("doors by hand are Phase 5"). How it shows: the case door is a turn, so `back` is false: with no fault it stands shut (`to`, 0 degrees); when the fault starts it swings open (`from`, -100 degrees) in `stage.move.trip` (0.25 s); the work shuts it. So the leaf stands out into the room only while J7 is broken. SEEN in the check's pictures.
- "Pressed home with no fault" (found by room builder B): not as meant; mended by `back`.
- R359 (your mail 392, `grip` of a hiding spot kept in `ownThings()`): not in this piece, so that R331 to R334 are not held back. It goes into night-44 with R356.
- R356 (your mail 385, way A): night-44.

## Checks on the bundle's tip 9ff4438 (MEASURED, last lines)

- `npm run build`: "built in 831ms".
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes are those of build 0dc5b6d's own `out/determinism.json`: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- balance: careless 4.7%, average 54.7%, careful 71.2%, each diff +0 to Round 15; "PASS: all within 5 points (62 s, path search on demand)".
- gate: "GATE FAILED (1)", the one line being "FAIL branch on team/night", as on every bundle of mine.
- alive: "ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)".
- probe, setting quest: "BUDGET a frame for two eyes: triangles 495,049 of 1,300,000 under draw calls 197 of 200 under"; "PASS"; programs 357, 357, 357.

## My own checks (MEASURED on 03bef06, the tip before the last merge)

The last merge (0dc5b6d) brought `src/xr/hands.js`, `index.js`, `input.js`, `numbers.js`, the hand-play tools, the headset tools, `out/play.json` and `kit/`: no file these checks read. They were not run again on 9ff4438.

- "WORDS PASS: 9 of 9 checks, 1.2 min."
- "PARTS PASS: 15 of 15 checks, seed 14, fault J1, the page's own record"
- "PARTS PASS: 15 of 15 checks, seed 1, fault J5, the page's own record"
- "PARTS PASS: 15 of 15 checks, seed 19, fault J10, the page's own record"
- "PARTS PASS: 15 of 15 checks, seed 27, fault J6, the page's own record"
- "PARTS PASS: 15 of 15 checks, seed 3, fault J11, the page's own record"
- "PARTS PASS: 14 of 14 checks, seed 5, fault J7, the room's own line, put on by the check"
- "PARTS PASS: 14 of 14 checks, seed 4, fault J12, the room's own line, put on by the check"
- "BOOT PASS: 12 of 12 checks, seed 3, fault J11, the page's own record" (desktop) and the same line on the Quest setting.
- "SETTINGS PASS: 18 of 18 checks, seed 1, 3.6 min."
- "TILES PASS: 9 of 9 checks, seed 1, 0.9 min."
- "OWN THINGS PASS" (`--picture`).
- "THINGS PASS" (`--only makers`), with the line of R324 ok for N19 (R342).

The lamp check on this machine: the page draws a picture every 1 s of the night here (0.86 s on the Quest setting), so 2 blinks a second cannot show. The check then sets `stage.boot.blink` to 0.2 (0.233) for the test only, watches again by the same sum and sets the number back. The record says so (`slowed`). The number that ships is 2.

## The probe: 197 of 200, and whose the 12 are (MEASURED)

- On bba08f0 (build ec7db9e with all of night-43's game files) the probe gave 185 of 200. On 03bef06 (build c55ea50) and on 9ff4438 it gives 197. Between bba08f0 and 03bef06 the only file the page loads that differs is `data/rooms.json`: the fold of play-60, which brought the lines of J6 (four keys) and J11 (button and lamp). Six loose bodies, twelve calls for two eyes. By picture: +8 in each (picture 1: 100 against 92; picture 46: 112 against 104).
- No game file of night-43 adds a call at the worst place: night-42's tip (no night-43) and bba08f0 (all of night-43) both gave 185.
- Not measured: build c55ea50 or 0dc5b6d alone. I take the sum above as enough; say if you want the run.
- READ in the Play settings builder's note of 4:16 AM: with its R350 (play-63, in chain190) the four keys are not drawn from the lobby and the worst place is 185 again. So I ask nothing; I name it because the margin on build as it stands is 3 calls, and R356 adds a light, not a call.

## For the VR builder, through you

- Until it takes out its own line, the headset's title shows the settings line twice (its own and the third help line of R334).
- Its `over()` still works on `WORDS.headset`; with R332 it can instead say `light` on its source and drop the copy.
- The bodies of J6 and J11 are shown by the night from the page's own record; nothing of the hands is changed.

## What is open

1. Switchview and camlight, once on this tip (mail 320, point 6): they start now, about 47 min; last lines in a low note.
2. Then the whole pass of all 23 spots (mail 371), on a tip that holds build as it stands when I begin; I say that build in its mail.
3. night-44: R356 (way A, with its cost on the Quest setting) and R359.
4. Standing: H15 and H16 once more after rooms-c-30 and its fold; the shut cells of the six doors and the D3 and D12 cells; three stale bot records; the bottles' reach height; the look of the crate.

## Needs a ruling

- Order: switchview and camlight (47 min) and the whole pass (about 4 h) hold the browser. R356 and R359 are small. Plainest reading taken: switchview and camlight first as ruled, then night-44 (R356, R359), then the whole pass, since the VR builder builds on R359 at about 7:00 AM. Say if the pass goes first.

## REQUEST lines

- REQUEST: `package.json` scripts `"boot": "node tools/boot.mjs"` and `"words": "node tools/words.mjs"`. Not added in my branch.
