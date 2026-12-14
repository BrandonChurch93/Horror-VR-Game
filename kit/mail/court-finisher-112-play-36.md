# play-36: the crate of H14 opened at its eye (R273), and the fold of the rooms that came with build dd7fb4c

Written 7:23 PM MT, Dec 13 (clock READ). Everything MEASURED below was run in my sandbox.

## What is sent
- `play-36.bundle`, 5,031,666 B (sha256 3c594047f3e322f7…), `origin/build..team/play`, verifies.
- Tip **db53aca** on `build` dd7fb4c (merge 4825833). Build 0ecb2c6 is not merged in: you wrote my tree needs nothing from it.
- One commit, six files: `pipeline/blender/room.py` (+5 −1), the court's four built files, `data/rooms.json`.
- Built files in the bundle: 6,959,545 B in four files (below). No file over 50 MB; no cache committed.

## R273: what was changed
In the crate of `room.py` (`def crate`), boards 6, 7 and 8 of the north wall are left out where board 7 alone was.
The opening is 1.07 to 1.58 m instead of 1.24 to 1.43 m, so the eye of 1.48 m looks level through it. The crate's own
boards and material; no new part, no new material; the boards after them keep their places on the wood scan. No lamp, no
level, no texture, no grade touched.

Why lower boards and not only higher ones (MEASURED on the dark pictures of the checker's tool): only the moon's patch on
the floor is brighter than 16 of 255. The far wall reads 10 to 13 on both settings and does not count.

## The line, with the checker's own tool (MEASURED; `npm run play -- --only hides --who H14 --dev --shots [--tier quest]`)
The number of the line I READ in `tools/play-hides.mjs` (lines 16, 250): share 0.05 or more, brighter than 16 of 255,
room dark, the better direction, without the bars and the words. I can write to `/root` only.

| | Desktop, as left / turned round | Quest, as left / turned round | Line |
|---|---|---|---|
| Before, tip 4825833 | 4.06 / 0.04 in 100 | 2.16 / 0 | FAIL both (view alone) |
| After, tip db53aca | 10.76 / 0.05 | 6.63 / 0 | PASS both |
| After, with the bars and the words | 10.8 / 0.1 | 6.7 / 0.1 | |

In 1.25 s and out 0.75 s before and after. Share changed by the room's light, after: 50.7 in 100 desktop, 51.7 Quest.
Last lines: `PLAY PASS: 2 pass, 0 fail` on both settings (129 s desktop, 103 s Quest).
One run each on the committed tree; the same files in the side tree gave 10.87 and 6.63.

The three tries before the build (side tree, same tool):

| Boards out | Desktop | Quest | |
|---|---|---|---|
| 7 and 8 | 7.13 | 3.08 | FAIL Quest |
| 6 and 7 | 7.65 | 5.71 | PASS, thin |
| 6, 7 and 8 | 10.87 | 6.63 | PASS: taken |

Room to spare: Quest 6.63 against 5 (a third over); desktop twice over. If more is wanted on the Quest setting, the next
step is board 5 as well (NOT TRIED).

## The stand-ins from inside (MEASURED, `tools/madeout.mjs --hides H14 --hold`, side tree with the same four files, byte for byte; bar 12 squares by 16)

| | Desktop, 3 m | Quest, 3 m | 6 m |
|---|---|---|---|
| Statue | 133 squares by 17.8 | 65 by 21.9 | 0 squares on both: not made out, as before |
| Lamplighter | 356 by 33.0 | 410 by 32.9 | 1151 by 31.0; 1290 by 32.3 |
| Listener | 135 by 38.8 | 165 by 37.5 | 20 by 36.7; 24 by 35.7 |

## The five Film hashes (MEASURED, `npm run determinism -- --samples 2`)

| Frame | Before (4825833, side tree) | After (db53aca) |
|---|---|---|
| 0 | b58ac4ac1c157b17 | 7765ea60e42ab41a |
| 45 | 691d58a0a4c259b6 | 8e251fa221742d70 |
| 123 | 55bfd377f8c65a50 | 7541964eaadaccba |
| 240 | ef51b765732632c1 | 4b496024c2b4ef7e |
| 359 | 110a6fcc62e4f66d | 740343f2ef369621 |

All five change, as you expect. `DETERMINISM PASS` both times: in order, reversed and on a fresh page the same.

The court's still from the view of its room picture (`config/judge.json`, `room:sculpture`, `match`; Film setting,
1600 by 900, 16 samples, creatures 0): 12,346 of 1,440,000 pixels differ at all (0.86 in 100); 4,297 by more than 2 of
255, all inside x 357 to 511, y 409 to 466 (the crate, at the left in the dark); 265 by more than 12; the largest 19.

## The court's four files (R220: the bundle changes room.py, so the court is built again; 174 s)

| File | Before | After |
|---|---|---|
| `sculpture.glb` | 1,930,112 B 75578ab02e8fcf28 | 1,927,360 B 3ac8caa94433f928 |
| `sculpture_light1.exr` | 2,947,625 B 844513b35aa9dfda | 2,949,599 B c524c07ebc5b2d1e |
| `sculpture_air1.exr` | 41,245 B 8b461987891965d8 | 41,249 B 954aade58b309750 |
| `sculpture_wear.png` | 2,041,155 B 09a820856562184d | 2,041,337 B caf6fb5070f7f084 |

The bytes change, by intent. Two builds of the changed crate (side tree, then `team/play`) gave the same bytes in all four.
Other rooms: the change is inside the court's own crate. Proved on one room: the room `rest` built with the new
`room.py` into another folder (37 s): `rest.glb` 91,000 B, `rest_light.exr` 670,507 B, `rest_air.exr` 4,624 B, each
byte for byte as on build. The other rooms were not built: STATED from reading that theirs hold too.

## The fold
`node pipeline/rooms.mjs`: the court's new files, and the records of dock, hall, lobby, paintings, plant and storage
as they came with dd7fb4c. `--check`: `data/rooms.json is up to date`.

## The checks, last line of each (on the tree that is db53aca)
- determinism: `DETERMINISM PASS` (the new five above)
- smoke: `SMOKE PASS`
- gate: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
- rooms: `data/rooms.json is up to date`
- measure, the court's points (Quest: calls in the picture / frame of two eyes): start 57 / 100, court-arch 64 / 111,
  court-nw 83 / 146, court-se 66 / 115, court-west 95 / 168. Desktop calls: 73, 80, 99, 82, 111. The calls in the
  picture are the same as in the tracked `out/measure.json`; budget "under" on every row.
- Tracked `out/play.json`, `out/determinism.json`, `out/measure.json` restored; the tree is clean.

## Pictures (four, JPG 88, 1,600 px wide, each looked at in full)
1. `court-room-picture-view-before.jpg`: the court from its room picture's camera, before.
2. `court-room-picture-view-after.jpg`: the same, after. The crate is the dark shape at the left.
3. `crate-from-outside-before-left-after-right.jpg`: the crate from about 3.6 m, flashlight on, Quest setting.
4. `view-from-inside-the-crate-dark-before-left-after-right.jpg`: what the player sees hiding in the crate with the room
   dark, Quest setting (the checker's own shots). The small green light at the right is the court's light switch (map:
   19.8, 34.3), seen through the opening.

## Open, said plainly
- The Statue at 6 m is still not made out from inside the crate (0 squares on both settings), as before.
- Seen from outside, the opening is half a metre high at chest and eye height. The game hides the player by its rules,
  not by the boards; how it reads to a player is yours and Brandon's to judge.
- Three tries were used before the build; none after.

## R270 and R271 again, on your wording (READ; nothing built)

**R270.** My lines stand. Small: `furniture_faces()` leaves an `OWN_FURNITURE` piece out by one condition (line 1738 on db53aca);
letting it in when the room's file names the piece is about three lines, and `wall_lamp()` then hangs the plate and
shade on it as on any face. What speaks against it: the face it finds is the map's rectangle of the piece, not the
surface the room's file shaped. If the boiler's shaped front stands on the map's outline the plate sits on it; if it
stands back, the plate hangs in the air by that much. What the pool reads: UNKNOWN until one is built.

**R271.** A room's file can ask for it today: `R['S'].box('glow', ...)` in `pieces(R)`, as the Staff room's vending
machine (staff.py line 54) and the office's monitors (office.py line 217) do. No change in `room.py`.
- How the game lights the part: a flat, unlit pale cold blue (`#bfe3ff` at half, `src/world/rooms.js` line 38); it
  takes and casts no shadow; all glow of a room is one part, one draw call more for that room.
- It throws no light on a floor. Light comes only from the game's stand-in light at the map's `glows`
  (`src/world/greybox.js`), which is the map's, or from a lamp in `LAMPS`, baked.
- Against it for a burner box: the colour is the one cold blue for every `glow`. A fire colour would be a new part and
  material, and amber is the Lamplighter's alone.

**R272.** As sent at 7:05 PM MT; nothing to add.
