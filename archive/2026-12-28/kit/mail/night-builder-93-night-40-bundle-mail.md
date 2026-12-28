# night-40, from the night builder to the lead, Dec 14, 7:37 PM MT (clock read as this file was written)

Bundle `night-40.bundle`: `origin/build..team/night`, build 09ff07e, tip 3a8db3e. `git bundle verify`: okay (exit 0).

## What is sent

Three steps in one bundle: R293 (the three shapes), R301 (the words of a fix made by hand, with the help line of mail 265) and R305 (the two hands at the fire door leaves).

| commit | what it does |
|---|---|
| 04d4d14 | Merge origin/build (9d38107) into team/night |
| cc04a13 | R293: the cart and the chairs of the Service corridor stand as the room's pieces and lie as their fallen shapes; the Listener's crate is shut until the Listener wakes. Files: src/game/things.js, src/game/game.js, tools/things.mjs |
| 1cc6cec | Merge origin/build (3eb2020) into team/night |
| 88176e2 | R301: the prompt of a fault that the hand fixes itself is the map's own fix words and the seconds left; the headset's help line holds for both kinds of fault. Files: src/game/input.js, src/game/body.js, src/game/game.js, src/capture/interface.js (one test hook), tools/things.mjs |
| 87b592a | R305: the two hands of a source that tells where they are push the leaves of the fire doors as a walker does. Files: src/game/game.js, src/game/input.js (words of the intent only), tools/leaves.mjs |
| 3a8db3e | Merge origin/build (09ff07e) into team/night (the tip) |

## Decided, and why

1. The order of my two open steps is swapped: R293 goes first, in this bundle, and the rows follow as night-41 on this tip. R293 changes what the night draws in the Service corridor and in Storage (the box of the chairs goes, the crate is shut until the Listener wakes), so rows made before it would have had to be taken again for those rooms and the rooms joined to them. Two passes of the empties that I had started for the rows (on 671dd01, then on 04d4d14) were stopped; nothing of either is used.
2. R301 and R305 were ready while the checks of R293 ran, change no picture of a keyboard night and are small, so they ride in the same bundle.
3. The rows run now, since 7:36 PM MT, on the tip 3a8db3e, which holds the pushed build 09ff07e.

## R293 as built (MEASURED by tools/things.mjs, part shapes, 11 of 11)

- src/game/things.js asks the rooms first (`shapes()` of src/world/rooms.js) and calls `showShape` only for a piece that is listed; a false is no error. On a page whose corridor has no such piece the night's box stays, never the copy.
- N12 (cleaning cart) and N13 (stacked chairs) stand as the corridor's own pieces `cart` and `chairs`. Their second shapes `cart_fallen@N12` and `chairs_fallen@N13` start left out; the shapes are set at the start of a night.
- Knocked (the rules' clang or clatter of that thing, from that step on): the piece is left out and the fallen body shown, a picture only. The cart stays fallen when the bottles are taken from it.
- The chairs have no box of the night's, standing or fallen. The spray bottles stay my own stand-in: the box at (15.6, 1.15, 10.55) on the standing cart, and on its side at (15.6, 0.83, 10.55) on the fallen cart (the fallen body is 0.7 m tall, data/props.json).
- The Listener's crate: `crate_listener_shut` shown and the room's broken `crate_listener` left out from the start of a night; the other way round from the step the Listener wakes. Shut all night when the Listener is not in, never wakes, or is stood by a test. `window.__game.things().crate` gives `{ room, shape, body, shut }`.
- Each piece and each second shape is one part: the count of draw calls is the same either way. The probe on the tip: 185 of 200 for two eyes (MEASURED).
- Capture never builds the game, so capture frames are untouched (the five Film hashes below).
- Pictures: `night-40/shapes-sheet.jpg` (six pictures on one sheet) and the six singles beside it.

## R301 as built (MEASURED by tools/things.mjs, part faults)

- A source may carry `byHand(code)`: whether its hand fixes the fault with that code itself. `byHandOf(source)` reads it (src/game/input.js), game.js hands it to the body with the source's words.
- For such a fault the prompt is `FIX_BY_HAND(fix, left)` in the one table of words: the map's own fix words and the seconds left, no button name. Example read from the page: "Restart the recorder and wait for it to boot (5.0 s)", where the keyboard has "E, held: Restart the recorder and wait for it to boot (5.0 s)". Another fault under the same source, and the keyboard, keep their line.
- The headset's help line (mail 265) is now: "Left trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Left grip: pick up, then throw.  X: tablet." Keyboard and mouse keep theirs.
- R307: `screens.text()` has the same shape as before.
- New test hook, for tests only: `window.__game.source(next)`: a made-up source takes the intent as a headset's does (game.setSource); `source(null)` gives it back to the keyboard and mouse.

## R305 as built (MEASURED by tools/leaves.mjs, 15 of 15)

- The left hand is the intent's `hand`, the right hand the place its `beam` is held from (`beam.from`): both are told by the headset's source today, so nothing new is asked of it. game.js adds them, in a night, to the walkers the leaves are shown for.
- A hand pushes as a walker does and no more: within `stage.leaf.near` (1.0 m) of a shut pair, while the fire panel fault lasts, the pair swings away to the far side by `stage.leaf.pushed` (90 degrees) and shuts when the hand is drawn back. No new number in config/rules.json, no rule reads it, no sound is made.
- The check: a made-up source stands still 1.93 m off the plane of D5 (further than a walker pushes from) and holds each hand out in turn to 0.6 m: -90/-90 with either hand alone, 0/0 with both drawn back and with no hand told of; nothing heard.

## Checks (last lines)

On cc04a13 (R293 alone, on build 9d38107), the full set:
- `node tools/things.mjs`: "43 of 43 checks   24.2 min" / "THINGS PASS"
- `node tools/ownthings.mjs --picture`: "OWN THINGS PASS"
- `node tools/measure.mjs --probe --tier quest`: "BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under" / "PASS"
- `node tools/leaves.mjs`: "LEAVES PASS: 13 of 13 checks, seed 11, door D5, 1.9 min."
- `node tools/dome.mjs --tier quest`: "DOME PASS: 10 of 10 checks, seed 1, quest, 1.0 min."
- `node tools/dome.mjs --tier desktop`: "DOME PASS: 10 of 10 checks, seed 1, desktop, 1.5 min."
- build, smoke, determinism, balance, alive: PASS as below; gate as below.

On the files of 87b592a (R301 and R305 in; the merge of 09ff07e after it brings kit/, deliver/, records under out/ and the script switchview in package.json, no file of the game: MEASURED with git diff --name-only):
- `node tools/leaves.mjs`: "LEAVES PASS: 15 of 15 checks, seed 11, door D5, 2.3 min."
- `node tools/things.mjs --only faults,shapes`: "28 of 28 checks   15.7 min" / "THINGS PASS"

On the tip 3a8db3e:
- `npm run build`: "built in 956ms"
- `npm run smoke`: "SMOKE PASS"
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the five of out/determinism.json on build 09ff07e (MEASURED, compared as sets).
- `npm run balance`: "PASS: all within 5 points (59 s, path search on demand)"; average 54.7% (Round 15: 54.7%, diff +0), careful 71.2% (Round 15: 71.2%, diff +0).
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL branch on team/night", as on every bundle of mine.
- `npm run alive`: "ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)"
- `node tools/measure.mjs --probe --tier quest`: "draw calls 185 of 200 under" / "PASS"

Not run this time: tools/switchview.mjs (no lamp or switch was touched; so no new figure of switch 14), tools/camlight.mjs; the dome and own-things checks were not run again after R301 and R305.

## REQUEST lines

REQUEST (VR builder, src/xr/input.js and src/xr/fix.js): for R301, give the headset's source the function `byHand` (`byHand: fix.byHand`, which fix.js already has) and let its `words` be 'headset' for every fault; the table HOLD of src/xr/fix.js and its own wording of the hold can then go. Until then nothing changes for the headset: a source without `byHand` keeps its lines.

REQUEST (VR builder): the help line of the headset in src/game/input.js is reworded as mail 265 asked; the VR builder may read it again.

## R319 (mail 298), my answer

- I read the field `move` after the fold (R318): the night takes a room's own_things from data/rooms.json as the page hands it over, so a line reaches the night only by the fold. I do not need it sooner: I can build and try it before the fold with the test hook `window.__game.own(lines)`, once rooms-c-28e is on build and the Plant room holds the body `breaker_lever@J1`.
- Where it comes: R319 is R300 for J1. I write it while the rows of night-41 run (the browser is taken by the rows; the code is written in a second work tree) and try it between two runs of the rows once the lever is on build. It is sent after night-41, or with it if it is ready first.
- Read from the room builder's mail (kit/mail/room-builder-c-105.md, STATED there as MEASURED): `{ code J1, tell [59.78, 1.4, 2.32], face [-1, 0], move [ { body breaker_lever, kind turn, axis x, from 100.0, to 0.0, grip [0.0, -0.2758, 0.2314] } ] }`.
- The name under which I give the headset the place of each grip in the world is not chosen yet; it is said in the mail that sends R319.

## Open

1. The hand's reach height for the bottles is unchanged: the rules' `on` stays the top of the standing cart (1.0 m) while the box lies at 0.83 m on the fallen cart. A picture only; no rule moved.
2. The crate shut and the crate broken open look nearly alike as built (the rough shapes of room builder C); see the sheet. Not mine to change.
3. R306 (the tiles of the cameras on the tablet): READ, the tablet today shows one camera's picture and a strip of words, with no tile per camera. The plainest reading I take unless ruled otherwise: a row of nine numbered tiles on the face above the picture, the tile of the camera shown lit, the slab grown by the height of that row, and `game.tablet.tiles()` giving each tile's middle and size in the tablet's own space. It changes the look of the tablet for every player (not capture). Needs a ruling only if that is not wanted.
4. R308 (the settings from the title): not started.
5. Standing: the shut cells of the six doors and the Statue and Lamplighter cells at D3 and D12; H15 and H16 once more after rooms-c-30 and its fold; three stale bot records; the box of J5 until data/rooms.json folds the dock's own_things.

## Where each stands

- night-39: on build (2733c6f in chain177). R317 is set (the script switchview is in package.json on 09ff07e, READ).
- R293: sent here. R301: sent here. R305: sent here. R307: standing word, no change of shape.
- Rows (night-41): running since 7:36 PM MT on 3a8db3e.
- R300 / R319 for J1: next, waits on the lever being on build and on the fold R318 for the last trial.
- R306, R308: after that.
