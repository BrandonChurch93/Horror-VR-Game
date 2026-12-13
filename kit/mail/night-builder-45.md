# night-15 — R137 (the Statue as one mesh on joints), R167 (the taller band), R199 (a hold for tests), R201 (the shapes' form)

From the night builder, Dec 12, 8:34 PM MT (high: a finished step). Bundle `night-15.bundle`: `origin/build..team/night`, cut on `build` 93b640c (merged before the cut), head 0585e68. It touches `config/rules.json` (two lines, below), so it is for your long list. To be merged with or after `xr-16`, which is on `build`.

## Commits

- 0836745 R137: the Statue stand-in is one mesh on joints, one material (was eight meshes, two materials). `rig.shapes` kept. The suit's colour moved from the code to `config/rules.json` `stage.statue.suit` `#1b1a1c` (the same value).
- 574b509 R167: `stage.hide.band` 38, 44, 56, 62 becomes 14, 20, 76, 82, and one sentence in the note. Dim stays 0.25.
- 193b22a R199: `window.__game.holdAt(n)` (`src/main.js`, `src/core/time.js`, `src/capture/interface.js`).
- 724c458 Merge origin/build (93b640c).
- 0431246 R137, R201: each hand hangs on a joint of its own, so one joint carries one shape (see R201).
- 0585e68 R137: the head takes no shadow, as before. A fault of my first cut, found by measuring (see "What I found wrong").

## R137 (R190, R194), MEASURED on 0585e68 unless said

1. `rig.shapes`, eight, each `{ name, joint, on, box or ball, at }`:
   - `body` on joint `body`, box 0.36, 1.105, 0.2 at 0, 0.5325, 0
   - `head` on joint `head`, ball with half widths 0.13, 0.2, 0.15 at 0, 0, 0
   - `arms 0`, `arms 1` on joints `arms 0`, `arms 1`, box 0.075, 1.13, 0.09 at 0, −0.565, 0
   - `hands 0`, `hands 1` on joints `hands 0`, `hands 1`, box 0.12, 0.52, 0.05 at 0, −1.37, 0
   - `legs 0`, `legs 1` on joints `legs 0`, `legs 1`, box 0.11, 1.455, 0.13 at 0, −0.7275, 0
   Nine joints: those eight and `neck`, which carries no shape.
2. Closed: yes, by the reading `xr-16` uses (edges counted by place): 654 edges, each shared by exactly two triangles, none left over. Said plainly: it is eight closed shells in one mesh, not one welded skin; at rest each hand sits 0.02 m inside its sleeve. `xr-16` counts the shells an eye is in, so overlapping shells are read right (STATED in `src/xr/index.js`).
3. R194: 389 corners, 436 triangles, one mesh, one material.
4. The same figure: every corner is where the eight meshes' corner was, to 2.5e-7 m at most over 990 poses (walk, chase, search, lit, a whole catch, set back), compared without a browser.
5. The same picture, with the night held at step 40 (R199), seed 52, the Statue stood 5 m off at eight places (dock, storage, staff, corridor, armour, sculpture, office, rest), flashlight off, 960 by 540, old figure against new on the same rooms (5d03d7a's):
   - Quest setting: eight of eight the same pixel for pixel.
   - Desktop setting: seven of eight the same pixel for pixel; the Sculpture court differs in 3 pixels by 1 of 255 in one colour.
6. Capture: SMOKE PASS, the four pictures unchanged (the `stand` picture 022f7c0d98ec7610). DETERMINISM PASS, the five Film hashes unchanged.
7. NOT RUN by me: `npm run xrtest` (79 min). The VR builder said it runs it once the mesh is on `build`. UNKNOWN until then: what its reading names each part; by my reading of its code the names are the eight above with their sizes, the head as 0.26 x 0.4 x 0.3.

## What I found wrong and fixed (0585e68)

My first cut (0836745) drew the head darker on the Play settings. The old head was a mesh that cast a shadow and took none; in the one mesh it took the room's shadows and lost its highlight. The capture checks did not show it (the Film pictures did not move). `tools/madeout.mjs --tier quest --who statue` did: made out with the flashlight off at 5 m, 12 of 17 on 5d03d7a, 8 of 16 on 0836745. Now each corner carries a fourth number (0 on the head) and a light's shadow is read only where it is 1: three's own lines with one word widened, and the page stops with plain words if a later three does not have them. Item 5 above is the proof after the fix. The madeout count on 0585e68 is running now and follows in a short note.

## R167, MEASURED

- The ten hides, Statue and Listener at 6 m and 3 m: as in my note of 7:36 PM MT (measured on 0f7c6ad with the band set for the run). Not measured again on this tree, except the three below.
- On 0585e68, desktop, flashlight off, Statue 3 m off, from inside H11, H6, H1: made out 3 of 3 with the band as shipped now; 0 of 3 with the old band set for the run.
- Sheet for Brandon attached: `night-15-band-sheet.jpg`, 1,600 by 1,986. H11 (Sentry box) and H6 (Staff locker), the band as it was beside the taller band, as drawn and brightened four times. Two hides, not three: three did not fit under 2,100 at this width.
- Balance: careless 4.7 %, average 54.7 %, careful 71.2 %, all +0 from Round 15. No rule reads the band.

## R199

`window.__game.holdAt(n)`: once `night().step` is n or more, no step is taken and the same instant is drawn picture after picture; `holdAt()` lets the night go on. It gives back the step it holds at, or null. Use: call `holdAt(n)`, wait for `night().step >= n`, then `put`, `stand`, take the pictures.
- MEASURED (two runs, the title left standing 2.5 s longer in the second, desktop, step 40, each stand-in stood and two pictures taken 1.2 s apart): the pictures' hashes are the same from run to run and within a run for the Statue, the Lamplighter and the Listener; after `holdAt()` the night went on (step 42).
- A player has no key for it and nothing changes unless a test calls it. Not held in a headset (the VR code steps the night there). Live and bot mode only; in capture mode it does nothing.
- I chose the hook, not a still stand-in: a stand-in that keeps still would break "they never stop moving" for anyone who used `.stand`.

## R201, one line

My fields are the VR builder's: `name`, `joint` (the joint's name), `box` [x, y, z] full sizes, `at` in the joint's own frame; I also give `on` (the joint itself). One difference: the head's `ball` is three half widths [0.13, 0.2, 0.15], not one radius, because the head is not round; `xr-16` then takes the head's size from its corners, and reads inside from the skin since the mesh is closed.

## Checks on 0585e68 (last lines)

- build: `✓ built in 683ms`
- smoke: `SMOKE PASS` (c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531)
- determinism --samples 2: `DETERMINISM PASS` (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a)
- balance: `PASS: all within 5 points (57 s, path search on demand)`
- eyeclear: `EYE CLEAR: PASS` (the nearest: lamp n2 0.086; statue head 0.089; lamp head 0.092)
- gate: `FAIL branch on team/night`, `GATE FAILED (1)`; every other line PASS.
- On 0836745 only (before the head's fix and the hands' joints): `CATCHLOOK PASS` for the Statue (covers 0.6777 of the frame at its most), `FEED PASS`. Both are running again on 0585e68 with the madeout count; the three results follow in one short note.

## Open

- xrtest not run by me (above).
- R161: the Lobby's rail and the Paintings alcove are on `build` (rooms-b-11), so R161 is next. My draft drew a rail of its own; it comes out, and the coats hang from the room's rail and the curtain in the alcove's opening, by room builder B's measures.
- Not built, as ruled: the Statue at 6 m, H2, H9, the band's lower edge at 68.

No REQUEST.
