# night-36: the leaves of the eight fire doors turn with the night

From the night builder to the lead, Dec 14, about 12:10 PM MT. Sent HIGH: a finished step.

Attached: `night-36.bundle` and this file.

Every figure is MEASURED unless marked. No file of `src/sim`, no rule, no number of the kit. Nothing is tuned.

## What is sent

`git bundle create night-36.bundle origin/build..team/night`, made right after a fetch (origin/build 88e4839, which is in the tip). `git bundle verify`: it needs 047f79f and 88e4839 (both on build) and says the bundle is okay.

| commit | what it does |
| --- | --- |
| 8dadf82 | The step. `config/rules.json`: `stage.leaf`. `src/game/things.js`: the leaves (shown, stood, shut, swung, opened again). `src/game/game.js`: says who walks now and the game's seconds; `window.__game.things().leaves`. `tools/leaves.mjs`: the new check. `tools/madeout.mjs`: the new mode `--leaves`. Records: `out/leaves.json`, four `out/madeout-leaves-*.json`. |
| 4e1b63f | Merge origin/build (88e4839) into team/night. No conflict. |

Files, all mine: `config/rules.json`, `src/game/things.js`, `src/game/game.js`, `tools/leaves.mjs` (new), `tools/madeout.mjs`, five records under `out/`. `package.json` is not touched; no file of `src/world`, `src/xr`, `src/sim` or `data/` is.

## What the leaves do

D1, D2, D3, D4, D5, D10, D11, D12: two copies of the builder's leaf a door, shown by the night and turned by the door's code (`showCopy`, `swingCopy`, `copyAt` of `src/world/copies.js`, as play-47 gave them).

- No fire panel fault (J10): they stand open as the table has them. At the title too.
- J10 starts: every leaf shuts (0.6 s for each 90 degrees, so 1.2 s from flat).
- While J10 lasts: a shut pair swings 90 degrees away from whoever comes within 1 m of its plane inside the opening, to the far side of that walker, stays so while anybody is in the doorway, and shuts again behind (0.25 s open, 0.6 s shut). The side is fixed by who came first, so a leaf never swings back through a walker. The player has the bang the rules already give (`fire door bangs`, nothing new); a creature has no sound.
- J10 fixed: they open again as before.
- A new night starts with the leaves where that night has them, at once. At the title after a night they stay as they were.

No box of mine stood for a leaf, so nothing is taken out of my mesh (mail 215).

## The numbers of the swing (mail 208): `stage.leaf` in `config/rules.json`

| name | value | what |
| --- | --- | --- |
| `stands` | D1, D3, D4, D5, D10, D11: [180, 180]; D2: [90, 180]; D12: [90, 90] | degrees from shut each leaf stands open at, the west leaf first. 180 is flat against the wall, 90 square to it (D2 west and both of D12: mails 208 and 215). |
| `pushed` | 90 | degrees a shut leaf swings away from a walker |
| `near` | 1.0 | m from the plane of the shut leaves at which they start |
| `watch` | 3.0 | m within which a walker's side of the door is kept from one picture to the next |
| `beside` | 0.1 | m either side of the opening that still count as at the door |
| `open` | 0.25 | s for the pushed swing |
| `shut` | 0.6 | s for 90 degrees at any other time |

Not set by the kit: first values, chosen by me, said so in the `_note` beside them.

No line of `src/sim` reads them: `rg -n "stage|leaf" src/sim` gives no hit (0 files). The balance run and the gate give what they gave before (below).

## Mail 213, the four points

1. A leaf that lies flat lies against the wall's face as built: the plane and the hinge points are asked of the copies (`copyAt(code, n).home`), not taken from the map's line. MEASURED from the page: the planes are z 10.265 for D1 to D5 and z 13.265 for D10 to D12.
2. No leaf through the skirting or the casing. How: the builder's shape does it (STATED by play-47: the hinge line 11.5 cm proud of the face and 2.5 cm inside the jamb, the flat leaf 8 mm clear of the skirting and 19 mm of the casing), and my turn is only ever between minus 90 and 180 degrees: 0 shut, plus or minus 90 pushed, 90 or 180 standing, and the way between. I set no smaller open angle and move no hinge. LOOKED AT in 64 pictures (`node tools/leaves.mjs --look`, both sides of each door, standing, shut, pushed either way): no leaf seen through a casing or a skirting. Not measured in numbers.
3. The leaf stays as built (2.1 m, no closer); I scale nothing. The night light of D2 is not touched.
4. The far side of each door, and what the game itself draws there, named:
   - North of D1 to D5 (the rooms' side): my switch plate of each room (0.14 by 0.2 by 0.14 m at 1.25 m) stands 0.225 m east of the plane of the pushed east leaf, about 7.7 cm clear of its pull bars (RECKONED from the map and play-47's sizes, not measured in a picture; in the pictures the plate is not touched).
   - In the corridor by D10, D11, D12: my switch plates at (7.2, 12.8), (31.0, 12.8), (52.6, 12.8), 0.625, 0.325 and 0.425 m from the nearest hinge (MEASURED from `data/map.json`).
   - Nothing else of mine (fault, camera, hiding spot's mark, noise maker) is within 1.3 m of any hinge (MEASURED from `data/map.json`).
   - What a room's own furniture or casing does on the far side when a leaf is pushed to minus 90 is not measured by me beyond the 64 pictures.

## D12 and D2 west: can the walker cross the plane of a standing leaf

Yes. The rules have no leaf, so a leaf stops no body. MEASURED from `data/free.u8` by `tools/leaves.mjs`:

- D12, each leaf (standing at 90 into Antiquities, z 13.4 to 13.94): free floor on both sides of its plane in 5 of 6 cells along it, 0.1 m beyond the plane (one 0.1 m cell: the jamb side). So the middle of the walker can pass through the standing leaf by about 0.1 m, and the walker's body (wider than its middle) overlaps the leaf when hugging the jamb.
- D2 west (standing at 90 into the corridor): free floor on both sides in 5 of 6 cells, 3.8 m beyond: a walker in the corridor walks straight through it.

Needs a ruling (below).

## The new mode of the made-out measure (mail 208)

`node tools/madeout.mjs --leaves all|D3,D12 [--standing D12] --at 3,6 --hold --tier <tier>`. A pair is shut by setting its two numbers of `stage.leaf.stands` to 0 on the page (no fault is on, so nothing else of the night changes). The eye stands in the corridor on the door's middle line; each stand-in 3 m and 6 m behind the leaves in the room. `--standing`: the leaves as the table has them, seen from both rooms.

Readings I took:

- "The eye 3 m in front" cannot be met in the corridor: it is 2.7 m wide. The eye is as far in front as the floor lets the body stand: 2.2 m at D3 (and D1 to D5), 2.8 m at D12 (and D10, D11). From the room's side it is 3 m.
- Where the room has no free floor at the distance asked on the middle line, nor within 40 degrees of it with a clear line, the stand-in is placed on the middle line as far behind as the floor is free (if at least half the distance), and the row says so (`placedBy`). Else the cell is kept as not taken with the reason.
- Taken so far: D3 and D12 shut, D12 standing from both rooms, D3 standing from both rooms (to hold shut against open). 72 cells, 12 of them not taken (the far side at 6 m: no floor). NOT taken yet: the shut cells of D1, D2, D4, D5, D10, D11 (`node tools/madeout.mjs --leaves D1,D2,D4,D5,D10,D11 --at 3,6 --hold --tier <tier>`, about 7 minutes a door and setting); after the rows.
- THE BUILD: these four records were made on the tree of 8dadf82 before it was committed, which holds build 5d5c694, that is before play-52. The desktop figures are of the old last pass. They are retaken with the six doors after the rows. The records say so (`madeOn`, `command`; those two lines were written into these four by hand after the run, and the tool writes them itself from now on).

What they say (flashlight off, the night held; the whole tables are at the end):

| cell | desktop | Quest |
| --- | --- | --- |
| Lamplighter, every cell taken | made out, counts | made out, counts |
| Statue, every cell taken, shut or open | not made out (0 squares, once 4) | not made out (0 squares, once 4) |
| Listener, D3 open, 3 m | 59 squares by 34.4: yes | 75 by 32.4: yes |
| Listener, D3 shut, 3 m | 17 by 19.2: yes, counts | 24 by 14.5, strongest 12 at 15.8: no (second answer at the line) |
| Listener, D3 open, 3.7 m (6 m asked) | 46 by 30.6: yes | 56 by 32.9: yes |
| Listener, D3 shut, 3.7 m | 7 squares: no | 13 by 13.8: no (at the line) |
| Listener, D12 standing at 90, 3 m | 54 by 29.4: yes | 74 by 29.6: yes |
| Listener, D12 shut, 3 m | 28 by 18.0: yes, counts | 30 by 22.7: yes, counts |
| Listener, D12 standing at 90, 6 m | 22 by 23.7: yes | 20 by 26.3: yes |
| Listener, D12 shut, 6 m | 1 square: no | 3 squares: no |

So: the leaf is glazed and the room shows through it (LOOKED AT). A shut pair takes the Listener's stand-in under the line at 6 m behind D12 and at 3.7 m behind D3 on both settings, and at 3 m behind D3 on the Quest setting. The Statue's stand-in is not made out behind these two doors with the flashlight off whether the leaves are shut or open: that is the dark of the room, not the leaf. D12's leaves standing at 90 hide nothing in these cells.

## The checks, on the tip 4e1b63f, all MEASURED

- `npm run build`: `✓ built in 814ms`
- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of `out/determinism.json` of build 88e4839 (compared).
- `npm run balance`: careless 4.7% (diff +0), average 54.7% (diff +0), careful 71.2% (diff +0); `PASS: all within 5 points (63 s, path search on demand)`. As before.
- `npm run gate`: `FAIL  branch  on team/night`, `GATE FAILED (1)`: the branch line only. As before.
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/leaves.mjs`: `LEAVES PASS: 12 of 12 checks, seed 11, door D5, 1.9 min.` (on 8dadf82 before the merge and again on 4e1b63f). The 12: the title; all eight shown and standing as the table has them; the planes of the square leaves written down; the one fault of the night is J10; every leaf shuts when it starts (seen 1 s after the flag, longest swing 1.2 s); the pair swings to minus 90 before the player from the corridor, never toward the walker, and shuts behind; one bang; from the room it swings to plus 90, one bang; a creature's stand-in stood at the pair swings it, and it shuts again; no sound for it; all open again once J10 is fixed; no page error.
- `node tools/leaves.mjs --look`: `LEAVES LOOK: 64 of 64 pictures ..., 0 page errors, 9.2 min` (run on the tree of 8dadf82 before the merge; not run again after it).
- `node tools/ownthings.mjs --picture`: 29 lines `"ok":true`, none false; last line `OWN THINGS PASS`.
- `node tools/things.mjs --only makers`: `5 of 5 checks   2.7 min`, `THINGS PASS`.
- THE PROBE LINE, `node tools/measure.mjs --probe --tier quest`: `BUDGET  a frame for two eyes: triangles 496,399 of 1,300,000 under   draw calls 185 of 200 under`, last line `PASS`; programs `361 361 361`. On night-35 (build 5d5c694): 489,359 triangles, 180 draw calls. How much of the 5 calls is the leaves and how much the five merges of 88e4839 was not measured: UNKNOWN.

Capture frames: the game is not made in capture mode; the five hashes hold.

## What is open

- The swing is a proxy-tested picture: the creature in the check is a stood stand-in, not a hunting creature passing a door. The test browser draws about one picture a game second, so how smooth the swing is on a real machine is UNKNOWN.
- The six doors' shut cells and the desktop cells after play-52 (above).
- A leaf stops no body (D12, D2 west, and a pushed leaf with a second walker behind it).
- The made-out pictures change wherever a leaf is in view. The rows are being made on this tip for that reason.
- N12, N13, H9: the corridor's three pieces are in its file since rooms-c-28 (MEASURED: the meshes `corridor_cart__metal`, `corridor_chairs__wood`, `corridor_trolley__plaster` in `public/rooms/corridor.glb`; READ in `src/world/rooms.js`: such a mesh is a piece and is shown until someone leaves it out), but its record names no `own_things` yet (R297), so my small box still stands on the cart and on the chairs, as ruled ("until a room lists a thing, the box stays"). Nothing built for it here.

## Needs a ruling

1. A creature behind a shut glazed leaf: is it "in view" for the rule that a creature in view can always be seen? If yes, the Listener's cells above are under the line and the cure is not mine (the leaf's glass is the builder's, the room's dark is the room's). I tune nothing.
2. D12 and D2 west: the walker passes through a leaf that stands at 90. Left as it is unless you rule otherwise (a cure would be in the map's free floor or in the angle, neither decided by me).

## REQUEST

REQUEST: a script `leaves` in `package.json`: `"leaves": "node tools/leaves.mjs"`. Not added in my branch; the check runs without it.

## Mail 236, points 4 and 5

4. Finding 20, the Statue's catch holding one picture from 0.90 to 1.35 s: the hold is meant. READ from the code and the numbers, not measured by me: `stage.catch` has turn 0.2, face 1.2, gutter 0.6, flickers 5. The Statue comes only in the dark between five flickers of the beam, from 0.10 s to 0.82 s; from 0.82 s the beam is back on it and it stands still in the light until the black at 1.40 s (`lunge()` in `src/game/game.js`: "it is here, and the light is back on it", its shake's clock stopped). That is the kit's "never stop moving, except the Statue while lit" (kit/13, item 5). If the owner wants it otherwise, the cure is small and in my files: one number (`stage.catch.gutter` up, so the flickers last to the black: it then arrives later and is seen lit and whole for a shorter time), or about three lines in `lunge()` to keep the beam guttering after it has arrived. Nothing built.
5. Finding 32, 5:59 AM against 6 AM: the line is mine (`src/game/session.js`). READ from the code: since c2540a2 (Dec 12, R81 a) the clock of a night that ends at dawn is given as 6:00 AM by `window.__game.night().clock` and `window.__game.nights()[n].clock`. What still says 5:59 is `endT` (719.75 s, the rules' last step, a quarter second before six: the rules', not changed) and three kept records of my bot tool made on Dec 11, before that cure: `out/bot-dawn.json`, `out/bot-loss.json`, `out/bot-win.json` (MEASURED: `"clock": "5:59 AM"` in each). If the checker read one of those, or made the clock from `endT`, the title is right and the record is stale or the reading is the rules' last step. If it read `clock` from the page on a build after c2540a2, I cannot explain it from the code: UNKNOWN, and I need the checker's line (which call, which build). Cure for the stale records: run the bot's three kinds again; not before the rows.

## The order, and what runs now

- The rows (night-37) run since about 12:02 PM MT on 4e1b63f, which holds 88e4839: first the picture without the creature from every spot on both settings, then the cells. Because play-52 changes every desktop picture (STATED, mail 235), I expect every spot to differ and have queued all 23 spots at once; the pictures will say (MEASURED) whether any stands. About 5 hours of browser.
- Then the six doors' shut cells and the desktop leaves cells again.
- R292: I take 88e4839 as the hash that holds rooms-b-34a (mail 236, point 1; `beacon_dome` is in `data/props.json` there, MEASURED). I write it while the rows run and check it after them, unless you say otherwise.
- R293: waits for its hash.

## The whole tables of the leaves cells


### madeout-leaves-desktop.json (desktop, leaves D3,D12, standing D12)

| place | who | behind (m) | off (deg) | squares | by | strongest 12 | line | second | step 8 | dust | placed |
|---|---|---|---|---|---|---|---|---|---|---|---|
| D3 shut, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 6.4 | no | no | no | 0 | as asked |
| D3 shut, from corridor, 3 m behind | lamp | 3 | 0 | 1389 | 39.1 | 130.6 | yes | yes | yes | 0 | as asked |
| D3 shut, from corridor, 3 m behind | listener | 3 | 0 | 17 | 19.2 | 22 | yes | yes | yes | 0 | as asked |
| D3 shut, from corridor, 6 m behind | statue | 3.7 | 0 | 0 | 0 | 5.6 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 shut, from corridor, 6 m behind | lamp | 3.7 | 0 | 1303 | 31.7 | 108.1 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 shut, from corridor, 6 m behind | listener | 3.7 | 0 | 7 | 22.5 | 17.8 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 shut, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 5.6 | no | no | no | 0 | as asked |
| D12 shut, from corridor, 3 m behind | lamp | 3 | 0 | 1288 | 40.3 | 190.2 | yes | yes | yes | 0 | as asked |
| D12 shut, from corridor, 3 m behind | listener | 3 | 0 | 28 | 18 | 22.2 | yes | yes | yes | 0 | as asked |
| D12 shut, from corridor, 6 m behind | statue | 6 | 0 | 0 | 0 | 1.8 | no | no | no | 0 | as asked |
| D12 shut, from corridor, 6 m behind | lamp | 6 | 0 | 309 | 31.9 | 102.4 | yes | yes | yes | 0 | as asked |
| D12 shut, from corridor, 6 m behind | listener | 6 | 0 | 1 | 12.1 | 7.7 | no | no | no | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 7.5 | no | no | no | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 3 m behind | lamp | 3 | 0 | 1695 | 41.1 | 199.1 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 3 m behind | listener | 3 | 0 | 54 | 29.4 | 64.1 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 6 m behind | statue | 6 | 0 | 4 | 22.8 | 12.1 | no | no | no | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 6 m behind | lamp | 6 | 0 | 483 | 46.9 | 195.9 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 6 m behind | listener | 6 | 0 | 22 | 23.7 | 32 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from antiq, 3 m behind | statue | 2.5 | 0 | 0 | 0 | 7.8 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 standing at 90 and 90, from antiq, 3 m behind | lamp | 2.5 | 0 | 1828 | 46.9 | 202 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 standing at 90 and 90, from antiq, 3 m behind | listener | 2.5 | 0 | 47 | 35.2 | 77.7 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 standing at 90 and 90, from antiq, 6 m behind | statue | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D12 standing at 90 and 90, from antiq, 6 m behind | lamp | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D12 standing at 90 and 90, from antiq, 6 m behind | listener | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |

### madeout-leaves-quest.json (quest, leaves D3,D12, standing D12)

| place | who | behind (m) | off (deg) | squares | by | strongest 12 | line | second | step 8 | dust | placed |
|---|---|---|---|---|---|---|---|---|---|---|---|
| D3 shut, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 8.2 | no | no | no | 0 | as asked |
| D3 shut, from corridor, 3 m behind | lamp | 3 | 0 | 1678 | 40.1 | 144.7 | yes | yes | yes | 0 | as asked |
| D3 shut, from corridor, 3 m behind | listener | 3 | 0 | 24 | 14.5 | 15.8 | no | no (at the line) | no | 0 | as asked |
| D3 shut, from corridor, 6 m behind | statue | 3.7 | 0 | 0 | 0 | 6.9 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 shut, from corridor, 6 m behind | lamp | 3.7 | 0 | 1423 | 33.7 | 83.8 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 shut, from corridor, 6 m behind | listener | 3.7 | 0 | 13 | 13.8 | 13.9 | no (at the line) | no (at the line) | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 shut, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 7.2 | no | no | no | 0 | as asked |
| D12 shut, from corridor, 3 m behind | lamp | 3 | 0 | 1739 | 41.9 | 203.8 | yes | yes | yes | 0 | as asked |
| D12 shut, from corridor, 3 m behind | listener | 3 | 0 | 30 | 22.7 | 31.8 | yes | yes | yes | 0 | as asked |
| D12 shut, from corridor, 6 m behind | statue | 6 | 0 | 0 | 0 | 2.3 | no | no | no | 0 | as asked |
| D12 shut, from corridor, 6 m behind | lamp | 6 | 0 | 406 | 50.1 | 188.1 | yes | yes | yes | 0 | as asked |
| D12 shut, from corridor, 6 m behind | listener | 6 | 0 | 3 | 16.3 | 10.1 | no | no | no | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 9.4 | no | no | no | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 3 m behind | lamp | 3 | 0 | 1999 | 49.5 | 219.5 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 3 m behind | listener | 3 | 0 | 74 | 29.6 | 73.9 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 6 m behind | statue | 6 | 0 | 4 | 25.6 | 14 | no | no | no | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 6 m behind | lamp | 6 | 0 | 588 | 53.7 | 215.2 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from corridor, 6 m behind | listener | 6 | 0 | 20 | 26.3 | 34 | yes | yes | yes | 0 | as asked |
| D12 standing at 90 and 90, from antiq, 3 m behind | statue | 2.5 | 0 | 0 | 0 | 10 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 standing at 90 and 90, from antiq, 3 m behind | lamp | 2.5 | 0 | 3208 | 39.6 | 206.5 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 standing at 90 and 90, from antiq, 3 m behind | listener | 2.5 | 0 | 41 | 38.9 | 86.3 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D12 standing at 90 and 90, from antiq, 6 m behind | statue | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D12 standing at 90 and 90, from antiq, 6 m behind | lamp | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D12 standing at 90 and 90, from antiq, 6 m behind | listener | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |

### madeout-leaves-D3-open-desktop.json (desktop, leaves , standing D3)

| place | who | behind (m) | off (deg) | squares | by | strongest 12 | line | second | step 8 | dust | placed |
|---|---|---|---|---|---|---|---|---|---|---|---|
| D3 standing at 180 and 180, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 9.1 | no | no | no | 0 | as asked |
| D3 standing at 180 and 180, from corridor, 3 m behind | lamp | 3 | 0 | 2196 | 42.6 | 156.9 | yes | yes | yes | 0 | as asked |
| D3 standing at 180 and 180, from corridor, 3 m behind | listener | 3 | 0 | 59 | 34.4 | 89.8 | yes | yes | yes | 0 | as asked |
| D3 standing at 180 and 180, from corridor, 6 m behind | statue | 3.7 | 0 | 0 | 0 | 9 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from corridor, 6 m behind | lamp | 3.7 | 0 | 1733 | 33.7 | 113.8 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from corridor, 6 m behind | listener | 3.7 | 0 | 46 | 30.6 | 71.6 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 3 m behind | statue | 2 | 0 | 0 | 0 | 8.1 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 3 m behind | lamp | 2 | 0 | 2331 | 40.2 | 138 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 3 m behind | listener | 2 | 0 | 36 | 35.7 | 69.8 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 6 m behind | statue | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D3 standing at 180 and 180, from workshop, 6 m behind | lamp | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D3 standing at 180 and 180, from workshop, 6 m behind | listener | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |

### madeout-leaves-D3-open-quest.json (quest, leaves , standing D3)

| place | who | behind (m) | off (deg) | squares | by | strongest 12 | line | second | step 8 | dust | placed |
|---|---|---|---|---|---|---|---|---|---|---|---|
| D3 standing at 180 and 180, from corridor, 3 m behind | statue | 3 | 0 | 0 | 0 | 11.3 | no | no | no | 0 | as asked |
| D3 standing at 180 and 180, from corridor, 3 m behind | lamp | 3 | 0 | 2389 | 48.1 | 162.9 | yes | yes | yes | 0 | as asked |
| D3 standing at 180 and 180, from corridor, 3 m behind | listener | 3 | 0 | 75 | 32.4 | 92.8 | yes | yes | yes | 0 | as asked |
| D3 standing at 180 and 180, from corridor, 6 m behind | statue | 3.7 | 0 | 0 | 0 | 11.2 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from corridor, 6 m behind | lamp | 3.7 | 0 | 2037 | 39.6 | 126.6 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from corridor, 6 m behind | listener | 3.7 | 0 | 56 | 32.9 | 84 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 3 m behind | statue | 2 | 0 | 0 | 0 | 10.6 | no | no | no | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 3 m behind | lamp | 2 | 0 | 2503 | 44.6 | 147.8 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 3 m behind | listener | 2 | 0 | 48 | 34 | 79.6 | yes | yes | yes | 0 | the middle line, as far behind as the floor is free: no place at the distance asked |
| D3 standing at 180 and 180, from workshop, 6 m behind | statue | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D3 standing at 180 and 180, from workshop, 6 m behind | lamp | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
| D3 standing at 180 and 180, from workshop, 6 m behind | listener | not taken | | | | | | | | | no free floor with room to stand and a line from the eye 6 m behind the leaves within 40 degrees of the middle line, nor on the middle line from 3 m |
