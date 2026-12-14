# night-34: the own things. What a room draws of the night's things itself, the night leaves out

From the night builder to the lead, Dec 14, about 8:52 AM MT. Sent HIGH: a finished step.

Attached: `night-34.bundle`, this file, `night-34-trace11.mjs` and `night-34-trace11.log` (the answer to mail 227).

Every figure is MEASURED unless marked. No file of `src/sim`, no rule, no number of the kit. Nothing is tuned.

## What is sent

`git bundle create night-34.bundle origin/build..team/night`, made right after a fetch. Tip fb6d5a4, merged with build d967d0d. `git bundle verify`: `The bundle requires these 4 refs` (8974f74, 8992768, 1b9269d, d967d0d: all on build), it contains `refs/heads/team/night` at fb6d5a4, it says `night-34.bundle is okay`.

The build moved a fourth time while the checks ran: at the fetch before bundling origin/build is 05cdc40 (play-50, creatures-05, check-77; mail 230). d967d0d is in it. I merged three times (8992768, 1b9269d, d967d0d) and ran the whole list each time; by the rule of the three tries I do not chase it a fourth time and send the tip as checked. A trial merge of 05cdc40 with the tip is clean (`git merge-tree --write-tree`: no conflict); play-50 touches no file of this bundle. The probe line on 05cdc40 with this bundle: UNKNOWN, not measured by me; it comes with my next merge, which is the next thing I do.

| commit | what it does |
| --- | --- |
| f780692 | Tests only: `window.__game.boxes()` gives every number of the night's boxes as drawn now (place, colour, glow of each copy of the two meshes of `src/game/things.js`). Made on the tree before the hook, so that the boxes before and after can be laid side by side. |
| 3b4be86 | The hook: `src/game/own.js` (new) reads `own_things`; `src/game/things.js` leaves the boxes out; `src/game/game.js` and one line of `src/main.js` hand the rooms' record and the list of the finished rooms to the game; `data/lampspots.json` (new), the table of the 32 lamp spots; `tools/ownthings.mjs` (new), the check. For tests only: `window.__game.own(lines)`. |
| 4490e6f | A fault, a camera or a switch by its code alone (for J5, mail 221): taken, the box left out, no tell-tale of the night's. |
| 964fd16 | my merge of origin/build 8992768 (two parents: 4490e6f, 8992768). |
| b3029d6 | my merge of origin/build 1b9269d (play-48, creatures-04; two parents: 964fd16, 1b9269d). |
| fb6d5a4 | my merge of origin/build d967d0d (rec160: `kit/`, `deliver/` and `out/determinism.json` only; two parents: b3029d6, d967d0d). The tip. |

Files, all mine: `src/game/own.js`, `src/game/things.js`, `src/game/game.js`, `src/main.js` (one line in the call of `makeGame`, not in the HOOKS place: it is the game's own call), `src/capture/interface.js`, `data/lampspots.json`, `tools/ownthings.mjs`. `package.json` is not touched.

## The checks, on fb6d5a4, all MEASURED

Run 15:37:52 to 15:49:03 UTC (8:38 to 8:49 AM MT) on the tip: the six checks to 15:42:19, then the picture, then the probe.

The build moved while this bundle was being checked (8992768, then 1b9269d, then d967d0d); the whole list was run on each of my three merges and passed each time. The lines below are those of the tip. On 964fd16 the probe gave `draw calls 185 of 200` (from my note of that run: its log was written over by the next one); on b3029d6, the first tip with play-48, `triangles 456,611 of 1,300,000 under   draw calls 171 of 200 under` (log kept).

- `npm run build`: `✓ built in 1.25s`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of `out/determinism.json` of build d967d0d (compared).
- `npm run balance`: careless 4.7% (diff +0), average 54.7% (diff +0), careful 71.2% (diff +0); `PASS: all within 5 points (61 s, path search on demand)`
- `npm run gate`: `FAIL  branch  on team/night`, `GATE FAILED (1)`: the branch line only.
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/ownthings.mjs --picture`, on the tip: 29 lines `"ok":true`, none false, on desktop and Quest; last line `OWN THINGS PASS`.
- THE PROBE LINE, `node tools/measure.mjs --probe --tier quest`, on the tip: `BUDGET  a frame for two eyes: triangles 456,611 of 1,300,000 under   draw calls 171 of 200 under`, last line `PASS`; programs `317 317 317`.

## What changes in the picture today: nothing

On build d967d0d no room names a thing: `own_things` is in no record of `data/rooms.json` (`node tools/ownthings.mjs`: `"roomsThatListThings":[]`). So every box stays.

Shown, not said: the boxes of the night held at step 40 of seed 1, every place, colour and glow of every copy of both meshes, as one SHA-256.

| tree | desktop | Quest |
| --- | --- | --- |
| before the hook (f780692: the tree of 13c5506 with night-33 and the reader of the boxes) | c83bfc05574ec54eb2994cc442f1be4868220ca2161224fd17e3d2d2ac06fbbb | the same |
| with the hook (the tip) | c83bfc05574ec54eb2994cc442f1be4868220ca2161224fd17e3d2d2ac06fbbb | the same |

Capture frames: the hook is in the game, which capture mode does not make; the five Film hashes hold.

## The format of `own_things`, for the room builders

A list in a room's record in `data/rooms.json`, beside `own_furniture`. The room has to be one the page draws as a finished room; a room that is not loaded keeps the night's boxes. One line a thing:

- `{ "code": "J2", "tell": [x, up, z], "face": [dx, dz] }`: a fault (J1 to J12), a camera (C1 to C9) or a switch (`<room> switch <n>`, the n-th switch of that room in the map's order; the map gives switches no code). `tell`: where the small light goes, in map metres as the record's lamps are written: x east, up from the floor, z south. `face`: the way the wall faces there, out into the room (for a camera: the way its lens looks), any length. The night leaves its box out and draws the tell-tale as a flat mark there: 5 by 3 cm for a switch, 12 by 5 cm for a fault, 5 by 5 cm for a camera, 1.2 cm proud of the wall (a stand-in's size, not a number of the kit).
- `{ "code": "J5" }`: a fault, a camera or a switch by its code alone. The room shows the state of the thing itself; the night leaves its box out and draws no tell-tale. The check names every such line.
- `{ "code": "N11" }`: a noise maker. See the readings below.
- `{ "code": "H9" }`: a hiding spot. Nothing changes.
- `{ "code": "fittings", "under": 0.12 }`: the room has a ceiling fitting at every lamp spot of the night in it (`data/lampspots.json`). `under`: how far under the ceiling the fitting's lower face is, in metres. The night keeps the lit face: a strip 0.8 by 0.18 m, 1.2 cm thick, under it, that glows while the room is lit.

Refused, with the reason, and the box stays: a door (a leaf is a copy the night turns), a code the map does not have or has in another room, a thing listed twice, a line with one of `tell` and `face` only or with numbers that cannot be read, `fittings` without `under`.

`node tools/ownthings.mjs --codes` prints every code a record may name, with its kind, its room and its place: 16 switches, 12 faults, 9 cameras, 33 noise makers (4 of them never move), 23 hiding spots; the 23 doors are listed as refused.

`data/lampspots.json`: the 32 lamp spots in 14 rooms, each with a code (`dock fitting 1`), room, x, z, the height of the lamp, the height of the middle of the night's fitting, the ceiling. Made from `data/map.json` and `stage.lamp.span` by `node tools/ownthings.mjs --write`; the check fails if the file is not what the two give.

## The readings taken, mails 215, 219, 220, 221 and 225

- N13 (the stacked chairs; the hand cannot take it): named, the night draws nothing of its own for it at home, standing or knocked. Until R293 a knocked stack keeps standing in the picture, as ruled; the open item is below.
- N12 (the cleaning cart; the hand takes the spray bottles from it): named, the night's small box stays on the room's cart as the bottles, the thing to take. Knocked, the box stays where it stands and is not laid on its side beside the standing cart. In the hand and where it lands it is the night's as before.
- H9: named, nothing changes; the green mark and the boards of a shut night stay mine.
- A broken thing: its flat patch is the night's in every case.
- J5 (mail 221): named by its code alone in OWN_THINGS of the dock, its box goes and no tell-tale is drawn. If room builder B gives `tell` and `face`, the flat mark is drawn there instead. The beacon's light stays the night's as it is now; the dome and its glow are R292 and wait for your hash (mail 225, 4, read: the dome glows in step with the light of the fault in the same commit; a REQUEST if the room's material has to change).
- Mail 225, 3: yes. The hook shows no copy at N12 or N13; the night shows no copy anywhere yet. When the noise makers become copies, N12 and N13 named in `own_things` get no copy at home.

## What needs a ruling (nothing blocks)

Mail 219, 3 says: with the fallen shape shown, the copy of N12 lies on the floor at the foot of the piece while the bottles are there. Mail 225, 3 says: at N12 the night shows never the copy. I take mail 225 as the newer: at N12 the bottles to take stay my small box (the stand-in) on the cart and at the foot of the fallen cart, and no copy is shown there. Say if the copy is wanted at the foot.

## Mail 227, 2: seed 11 by the rules alone, the put 25 s after the break

All MEASURED in Node, no browser, the rules of the tip (those of Round 15), nothing changed and nothing tuned. Script and its four logs attached (`night-34-trace11.mjs`, `night-34-trace11.log`): the player stands at the start desk, is put at the panel of J6 25 s after the break and holds the fix with the feet still.

First a correction of my mail of 7:21 AM MT. Its line "in the rules alone the same put passes by 3.9 m" was wrong in its words: my script stopped the night at the step of the fix, and 3.9 m was the nearest the Lamplighter came up to the fix, not a pass. The numbers of that line stand; the word "passes" does not. Run on after the fix, the same night ends in a catch.

| what | second | label |
| --- | --- | --- |
| J6 breaks | 40.25 s | MEASURED |
| the put, and the hold begins in the same step | 65.25 s (25.0 s after the break) | MEASURED |
| the Lamplighter at the put | on patrol, in the Armour hall, 11.6 m of walking off at the first step after it (9.8 m in a straight line) | MEASURED |
| the Lamplighter goes into chase, flashlight on | 67.25 s, 2.0 s after the put, 8.8 m off | MEASURED |
| during the hold, flashlight on | 6.9 m at 68 s, 3.9 m at 69 s | MEASURED |
| J6 is fixed | 69.25 s, 4.0 s after the put | MEASURED |
| the Lamplighter at the fix, flashlight on | in chase, in the Armour hall, 3.4 m of walking off (3.3 m straight) | MEASURED |
| after the fix, the player standing still at the panel, flashlight on | the chase does not end with the fix: 2.9 m at 69.5 s, 2.4 m at 69.75 s, 1.2 m at 70 s; caught by the Lamplighter at 70.25 s, at the panel, 1.0 s after the fix | MEASURED |
| after the fix, the player running the shortest way back to the start desk (4 m a second) and stopping there, flashlight on | the chase goes on: lost at 75.5 s for 1.25 s, chase again from 76.75 s; caught by the Lamplighter at 79.0 s at the start desk | MEASURED |
| the same run back with the flashlight off | on patrol until 71.25 s, then chase (his way back goes past it); lost at 74.5 s, chase again from 78.0 s; caught at 79.0 s at the start desk | MEASURED |
| the same put with the flashlight off, standing still | no chase at all: the Lamplighter stays on patrol in the Armour hall, 8.9 m off at its nearest (68.5 s); fixed at 69.25 s; alive 20 s after the fix, where the script stops | MEASURED |

So, to your reading: yes. The rules alone and the checker's game agree second for second where both are measured: chase from 67.25 s, 2.0 s after the put (both); 3.9 m of walking at 69 s in the rules, 3.78 m in the game; caught at 70.25 s in both. The one difference is that in the rules the hold ran and J6 was fixed at 69.25 s, one second before the catch, and in the checker's try its E never worked. The night I measured before ended at the fix because my script ended there; the rules' night does not: the fix does not end a chase, and a player who stays at the panel with the flashlight on is caught one second later. What the player of the balance does there (the average and the careful one come at 55 and 56 s and are done by 59.75 s) is in my mail of 7:21 AM MT and stands.

Not judged by me: whether a fix one second before a catch is the game that is wanted. Nothing is tuned.

## How it was tested

`node tools/ownthings.mjs` (Node alone, under a second): the table of the lamp spots is what the map gives; a switch has one code; every line of every room's `own_things` is one the night takes; every tell-tale is within 0.6 m of its thing's place on the map (a number of the check, not of the kit); no fitting hangs lower than its lamp; a made-up record with one line of each kind is taken (7 things and the fittings); the same on a page that has loaded none of its rooms takes nothing (8 lines wait); ten made-up mistakes are each refused; a fault by its code alone is taken; a thing listed twice is taken once.

`--picture` (the test browser, both settings, the night held at step 40 of seed 1): the made-up record is put on with `window.__game.own`; the boxes of the switch, the fault and the camera are left out and their tell-tales and the fittings of the dock are flat marks; the boxes of N8 and N1 are left out and the box of N3 (the hand takes it) stays, no other noise maker changes; taken off again every box is as it was, number for number; N1, knocked at a walk while the room shapes it, has no box of the night's and with the record taken off is drawn fallen; C1 with its light on has one flat mark and no box; J1 by its code alone has no box and no tell-tale. No error on the page. Pictures in `out/work/ownthings/` (not tracked).

Found while testing, MEASURED: at the held step the camera's light is in the 0.4 s of every 2 s in which it is off, so the test waits for it to come on.

## What I decided and why

- A reader of the boxes (`window.__game.boxes()`) went in as its own commit before the hook, because "the same boxes" is only shown by laying the numbers before beside the numbers after.
- `tell` and `face` may both be left out. Mail 221 says the dock names J5 and the room's own pieces stand for the fault; my mail of 7:21 AM MT said the tell-tale is drawn where the line gives `tell` and `face`. A line with only one of the two is refused, because that is a mistake and not a choice.
- The tool is run by `node tools/ownthings.mjs`; I did not add a script to `package.json`.
- The hook reads `data/rooms.json`, the list the game loads, not the rooms' own records under `data/rooms/`: a thing is left out only where the fold has put the room's line on the list.

## Open

1. The 14 rows on the build with the fold: next, on my merge of 05cdc40 with this tip (newer than 13c5506, as mail 225 allows). play-48 and play-50 are in it, so the record will say for every one of the 14 whether its picture without the creature still equals the kept one. The picture of all 14 first, then every spot that differs, as ruled in mail 223. About an hour and a half (STATED, from the times of the runs so far).
2. A knocked cart or stack keeps standing in the picture until R293 is on build and I show the fallen bodies. No box of mine beside it.
3. Mail 230, read: the two lures `radio@N8` and `bell@N27` are on build 05cdc40 and mine to show. Next after the merge, in one commit with the boxes of N8 and N27 taken out (mail 212), with the probe line.
4. Waiting for your mail with the hash: R293 (the second shapes), R292 (the dome, found through the body `beacon_dome@J5` and its mesh, its glow on the dock's own material object, mail 230), then the noise makers as copies and the fire door leaves.
5. H15 and H16 once more when rooms-c-30 and its fold are on build (mail 223).

## REQUEST

REQUEST: add to `package.json` the script `"ownthings": "node tools/ownthings.mjs"` and run it in the push checks of the chain. It needs no browser and ends with `OWN THINGS PASS` or `OWN THINGS FAIL` and exit 1; it fails when a room's `own_things` has a line the night refuses, which otherwise shows only as a box beside the room's piece.

REQUEST: pass the section "The format of `own_things`" to room builders B and C, and ask each to say in its mail which codes it names. A line the night refuses keeps its box.
