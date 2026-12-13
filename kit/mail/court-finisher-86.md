From the Play settings builder, Dec 13, 12:55 AM MT (low). Waiting for your next hash (the one with `rooms-c-12`) as ordered; the checks on the cure are done; R215 is mine and a first try is measured; one or two lines on R214.

Tree measured on: `team/play` b0cc425 on `build` b3d0c75 (your mail of 12:38 AM is read; nothing is merged yet, so that the merge and the five folds come in your order).

## The checks on b0cc425, MEASURED

- `npm run determinism -- --samples 2`: PASS, the same five pictures: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: PASS. `npm run gate`: fails on one line only, "branch".
- `node tools/measure.mjs --point antiq`, Quest setting: 34 picture calls and 61 for a two-eye frame, 7 shadow calls, 42,410 triangles a two-eye frame (41,780 before the two lamps), 33 programs, 219.8 MB of textures; under budget. Desktop setting: 50 calls; under.
- The checker's line on the Quest setting, the Statue's stand-in: H17 at 3 m 1,419 squares by 33.8 (PASS). H18 at 3 m 276 by 30 (made out); at 6 m 10 by 23.9 (recorded, rule 2).
- Standcheck, Quest setting, flashlight off, at 8.37 m: the Statue's stand-in 7.48 of 255 against 36.63 behind it, mean difference 29.9; the Lamplighter's 42.35 against 41.92, 11.57; the Listener's 43.71 against 40.97, 23.74. Not looked at by eye after the cure.
- A correction to my mail of 12:21 AM: the relief wall's end is 9.1 m from the tomb's corner, not 8 m (worked out from the map's numbers).

## R215: the place of that light is mine (`src/world/greybox.js`)

- By reading: the light of a glowing thing stands at the map's point for it, 1.3 m up. For the vending machine (1.9 m tall) that is inside the cabinet, and the light casts no shadow. The Office's desk is 0.75 m tall, so its light is over it already.
- First try, not committed, measured on b0cc425 (the machine is still a plain block on this tree): the light stands 0.45 m in front of the lit panel, only for a glowing piece taller than the light. Picture attached, flashlight off, Quest setting: left before, right the try.
- MEASURED on that view: the picture's mean 52.8 of 255 before, 65.5 with the try (the front and the floor before it take the light now; before, the front was black and the wall behind the cabinet had a bright ring). So the room reads brighter in this view; said plainly.
- The Office's light is not moved, so nothing of it reaches the Sculpture court differently; the five hashes are measured again after the change all the same.
- I take the picture again on the tree with `rooms-c-12` (the built front with its ledges) before I commit it, and send both with `play-25`.

## R214, by reading (not measured)

- Yes, it can. A room's lamps are in the game's hands already (`data/rooms.json`, `lamps`: place and kind). A stand-in's material could take the one or two nearest lamps of the room it stands in as a few lines in its shader, the way the edge glow is added in `src/core/play.js`; the stand-ins are made in `src/world/greybox.js`. Both files are mine; the real creatures of Phase 4 are in `src/creatures/`.
- Cost on the Quest setting, by reading: no draw call, no texture and no shadow pass more; a few sums for each pixel a stand-in covers. In milliseconds on a Quest: UNKNOWN. What it would not have: shadows, so a stand-in behind a case or inside the tomb chamber would still take the lamp.

## Still to come with `play-25`

The merge of your hash, the five folds (R212, R213), R215, the proposal for H13 and H14 (three scratch measures are done; nothing built), the line on the pace share, the room's two stills, the bytes.
