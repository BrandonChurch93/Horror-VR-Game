# Room builder C, Dec 12, 1:14 PM MT by its own line (the chat stamps it 1:14 PM), low priority, no bundle and no picture: the one table of what the kit names or shows that its five rough rooms lack, 60 rows (the text below is the builder's own text copy, word for word)

Room builder C, Dec 12, 1:14 PM MT (low priority: the ONE table you asked for at 1:08 PM MT; nothing built, nothing committed, no picture). I still WAIT for the hash of `build` with `night-11`.

WHAT IT IS: every thing that `kit/02-SUBJECT.md` names or the room's picture in `references/rooms/` shows for my five rooms and that the rough room does not hold yet. 60 rows.

HOW TO READ IT:
- "Named or shown by": S = `kit/02-SUBJECT.md`; P = the room's picture (`references/rooms/room_<room>.jpg`; all five are labelled grey-box views, looked at here at full size); M = `data/map.json`, which S says wins over its page and which holds the names and places of what S only counts (134 pieces of furniture, 23 hiding spots, 12 faults, 33 noise makers, 9 cameras, 16 switches, 11 moments).
- "There now" is MEASURED by reading: my room files and records (`pipeline/blender/rooms/<room>.py`, `data/rooms/<room>.json`, tip 306a9b6) and `src/game/things.js`, which draws "the game's" boxes (switches, room lights, faults, hiding-spot frames, noise makers, cameras) as 2 draw calls for the whole building.
- TRIANGLES ARE MY ESTIMATES, NOT MEASURED. Each is a count of plain pieces I would write, at 12 triangles a box, 16 a length of 8-sided pipe, 50 to 60 for a small round thing; folded cloth 400 a figure. A thing built with care could take 2 to 5 times as many. For scale, MEASURED: the loose props on `build` are 156 triangles (the floor sign), 1,560 (the turned pedestal) and 9,006 (the mop and bucket, 7,344 of them the mop head).
- "Joins a part" follows the rule in `pipeline/blender/rooms/README.md` (STATED there): a fixed piece written in the room's file (`def pieces(R)`) goes into `plaster`, `floor`, `wood` or `metal` and costs no call. What moves, falls, is carried, opens, lights, is see-through, or is there on one night and gone on another cannot join: it is the game's thing or a loose prop. PART = the fixed half joins, the other half cannot.

| # | Room | Thing | Named or shown by | There now | Who needs it | Triangles, my ESTIMATE (how counted) | Joins a part the room has (no new call on `quest`) |
|---|---|---|---|---|---|---|---|
| 1 | Staff room | Table with legs and five chairs round it (the sixth chair is N9) | M "Table and chairs"; P | one oak block 2.8 x 1.8 x 0.75 m | both | 420 (table 5 boxes, 5 chairs of 6 boxes) | YES, `wood` |
| 2 | Staff room | N9, the chair that clatters | M; P (orange stand-in) | the game's small block | player | 72 (6 boxes) | NO: it falls; a loose prop |
| 3 | Staff room | N10, mugs on the table (shatter; thrown) | M; P | the game's small block | player | 280 (4 mugs of 60, shards 40) | NO: thrown and broken; a loose prop |
| 4 | Staff room | Kitchenette: worktop, cupboard fronts, sink and tap, wall cupboards, kettle | M; P (the block) | one oak block 3.6 x 0.65 x 0.9 m | both | 200 (about 16 boxes and a tap) | YES, `wood` (sink and tap `metal`) |
| 5 | Staff room | Staff lockers: a row of seven doors with slats and handles | M; hide view "slats"; P | one metal block 2.8 x 0.7 x 1.9 m | both (T4) | 350 (7 doors of 50) | YES, `metal` |
| 6 | Staff room | H6, the locker you stand in: hollow, with its own door | S (shut in); M; P | the game's green frame on the block | both (T4 is seen from inside it) | 60: 10 joined, 50 not (inside 5 faces; door 50) | PART: inside YES `metal`; door NO if it swings |
| 7 | Staff room | Sofa: seat, back, arms, cushions | M (not in P's view) | one block in `plaster` | player | 100 (8 boxes) | YES, `plaster`, and it then wears the wall's plaster; cloth of its own is a new part, 1 call more |
| 8 | Staff room | Vending machine's front: window, rows of goods, coin slot | M "lit"; P | metal block; lit panel on its two narrow ends (`glow`, 2 triangles) | both (the room's one light; T4) | 100 (8 boxes) | YES, `metal`; the lit front is the `glow` part the room has |
| 9 | Staff room | J2, the phone that keeps ringing: wall phone, handset, cord | S; M; P (yellow plate) | the game's fault box and tell-tale | player | 108: 12 joined, 96 not (body 1 box; handset 3 boxes, cord 60) | PART: body YES `metal`; handset NO (lifted) |
| 10 | Staff room | Light switch plate and 1 ceiling light | S (16 switches, room lights); M | the game's plate with green dot; the game's fitting box | player | 52 (plate 12, fitting 40) | PART: bodies YES; the green dot and the lit tube NO (they light), the game's as now |
| 11 | Storage | Shelving, nine runs: uprights and shelves, backs closed | M; P (three shelf lines on each run) | nine metal blocks, 10 triangles each | both | 972 (9 runs of 9 boxes) | YES, `metal` |
| 12 | Storage | Wardrobe (H3): two doors with a crack between, feet, cornice | M; hide view; P | one oak block; the game's green frame | player | 120: 60 joined, 60 not (carcass 5 boxes; 2 doors and handles 60) | PART: carcass YES `wood`; doors NO if they swing |
| 13 | Storage | Crate pile: six crates with battens | M | one oak block 1.8 x 1.6 x 1.9 m | player | 220 (6 crates of 36) | YES, `wood` |
| 14 | Storage | Small crate, broken open from inside: open crate, splintered lid, packing | S (the Listener wakes there); M; P | one oak block 0.8 m cube | both | 200 (5 sides 60, 6 boards 72, packing 68) | YES, `wood`, if it is broken all night; NO if it must stand whole until the Listener wakes (UNKNOWN which) |
| 15 | Storage | Five figures under dust sheets: cloth with folds over a figure | M; P | a cone with a rounded head each, in `plaster` | both (H4) | 2,000 (5 of 400) | YES, `plaster`; NO if "figures moved out" must show on a night when H4 is shut (UNKNOWN) |
| 16 | Storage | J4, the pipe along the north wall with brackets, and its split | S (burst pipe); M; P (yellow ring) | nothing | both ("water" is in the film's list) | 300 (18 m of 8-sided pipe in 6 lengths, 10 brackets, bends) | YES, `metal` |
| 17 | Storage | J4, the wheel valve | S; M "Turn the wheel valve shut with both hands" | the game's fault box and tell-tale | both | 210 (ring 144, 4 spokes, stem) | NO: it turns |
| 18 | Storage | J4, the spray, and water over the floor | S; M | the game's see-through sheet, 2 triangles a room; no spray | both | 100 (spray 100) | NO: see-through and moving; the game's |
| 19 | Storage | C8, the camera: body, bracket, lens, aerial | S (nine cameras); M; P (a camera with an aerial) | the game's box with a red light | player | 80 (6 boxes and a lens) | PART: body YES `metal`; the red light NO |
| 20 | Storage | N4, tea chest of crockery (shatter) | M | the game's small block | player | 300 (chest 60, 10 pieces, shards) | NO: a loose prop |
| 21 | Storage | N5, picture frames leaning on a shelf (clatter) | M; P | the game's small block | player | 200 (4 frames of 50) | NO: a loose prop |
| 22 | Storage | Light switch plate and 2 ceiling lights | S; M | the game's boxes | player | 92 (plate 12, 2 fittings of 40) | PART, as in the Staff room |
| 23 | Workshop | Work table: top and legs | M; P | one oak block 4 x 2 x 0.9 m | player | 100 (8 boxes) | YES, `wood` |
| 24 | Workshop | Altarpiece under a sheet, on the table: gabled shape, cloth with folds | M; P (pale block) | one block in `plaster`, to 2.2 m | both | 500 (folded cloth) | YES, `plaster` |
| 25 | Workshop | Tool bench: top, legs, drawers, vice, tools on a board | M; P | one oak block 8.4 x 0.7 x 0.9 m | player | 600 (about 50 boxes) | YES, `wood` (tools `metal`) |
| 26 | Workshop | N8, the radio on the bench (a lure) | M; P | the game's small block | player | 120 (body, dial, grille, aerial) | PART: body YES `wood`; a lit dial NO; all of it NO if it can be knocked off |
| 27 | Workshop | Chemical cabinets: three, with doors and handles | M; P | one metal block 0.65 x 2.9 x 2.0 m | player | 150 (12 boxes) | YES, `metal`; hazard labels need a printed surface, a new part |
| 28 | Workshop | Spray booth (H5): open-fronted box, hood and duct, filter wall | M; P | one SOLID metal block: no inside to stand in | player | 160 (5 walls 60, hood 40, filter 60) | YES, `metal` |
| 29 | Workshop | The booth's strip curtain | M "with a strip curtain"; hide view "through the plastic strips" | nothing | player | 96 (12 strips of 8) | NO: see-through; a `case` part, which the Workshop has not: 1 call more in the picture |
| 30 | Workshop | The booth's shutter, down on a night when H5 is shut | M "shutter down" | the game's boards | player | 12 (1 box) | NO: it comes and goes; the game's |
| 31 | Workshop | Sink and kiln | M | one metal block 2.3 x 1.1 x 1.3 m | player | 160 (kiln 80, sink and tap 80) | YES, `metal` |
| 32 | Workshop | Figure under a dust sheet | M; P | a cone with a rounded head, in `plaster` | both | 400 (folded cloth) | YES, `plaster` |
| 33 | Workshop | J3, the climate panel: box, display, reset button, dial, alarm lamp | S (climate alarm); M | the game's fault box and tell-tale | player | 100: 40 joined, 60 not (box and display 40; dial, button, lamp 60) | PART: box YES `metal`; dial and lamp NO |
| 34 | Workshop | N6, tool trolley (clang) | M | the game's small block | player | 300 (trays, castors, tools) | NO: a loose prop |
| 35 | Workshop | N7, stack of paint tins (clatter; thrown) | M; P | the game's small block | player | 400 (8 tins of 50) | NO: loose props |
| 36 | Workshop | Light switch plate and 1 ceiling light | S; M | the game's boxes | player | 52 (plate 12, fitting 40) | PART, as in the Staff room |
| 37 | Plant room | Two boilers: casing, door, burner, flue to the ceiling, gauges | M; P | two metal blocks 1.8 x 2.5 x 2.4 m | both | 500 (2 of 250) | YES, `metal` |
| 38 | Plant room | Pipes between and round the boilers (H7 looks out "between the pipes") | M hide view | nothing | player | 400 (25 lengths of 8-sided pipe) | YES, `metal` |
| 39 | Plant room | Chiller: louvres, fan cowl, pipes | M; P | one metal block 2.2 x 2.2 x 1.9 m | player | 450 (20 slats 240, cowl 110, pipes 100) | YES, `metal` |
| 40 | Plant room | Water tank: domed top, bands, feet, pipe, gauge | M; P | a plain cylinder | player | 300 (dome 120, the rest 180) | YES, `metal` |
| 41 | Plant room | Bench: top and legs | M | one oak block | player | 60 (5 boxes) | YES, `wood` |
| 42 | Plant room | N11, the loose floor grating: bars over a pit | M; P | a metal slab 2 cm high; the game's flat block on it | player | 204: 60 joined, 144 not (pit and frame 60; 12 bars 144) | PART: pit and frame YES; the grating NO if it rocks under the foot |
| 43 | Plant room | J1, the breaker cabinet, rows of breakers, conduits up the wall | S (breaker); M; P (yellow plate) | nothing (the game's fault box) | both ("the breaker" is in the film's list) | 200 (cabinet 12, breakers 120, conduits 64) | YES, `metal` |
| 44 | Plant room | J1, the cabinet's door, the big lever, a warning lamp | S; M "Open the panel and throw the big lever back up" | the game's tell-tale | both | 70 (door 12, lever 36, lamp 22) | NO: they move and light |
| 45 | Plant room | Light switch plate and 1 ceiling light | S; M | the game's boxes | player | 52 (plate 12, fitting 40) | PART, as in the Staff room |
| 46 | Service corridor | Cleaner's cupboard (H8): louvred door, frame, shelf inside | M; hide view "louvred door"; P | one oak block; the game's green frame | player | 280: 110 joined, 170 not (carcass and shelf 110; door of 14 slats 170) | PART: carcass YES `wood`; door NO if it swings |
| 47 | Service corridor | Cleaning cart: frame, two shelves, castors, bag | M; P | one metal block; the game's block for N12 | player | 250 (about 20 boxes) | YES, `metal`, if it never moves; NO if it rolls or tips when knocked (N12 clatters) |
| 48 | Service corridor | N12, the spray bottles on the cart (thrown) | M | the game's small block | player | 240 (3 of 80) | NO: loose props |
| 49 | Service corridor | N13, the stacked chairs: five chairs | M; P | one oak block; the game's block | player | 360 (5 of 72) | YES, `wood`, if only the sound plays; NO if the stack falls |
| 50 | Service corridor | Trolley under a dust sheet (H9): deck on wheels, cloth down to a hem, room to crouch under | M; hide view "under the hem of the sheet" | one SOLID block in `plaster`, down to the floor | player | 500 (trolley 100, cloth 400) | YES, `plaster` and `metal`; NO if "trolley gone" must show on a night when H9 is shut (UNKNOWN) |
| 51 | Service corridor | Crates: three, with battens | M | one oak block | player | 110 (3 of 36) | YES, `wood` |
| 52 | Service corridor | Riser cupboard (H10): door with a vent grille, pipes inside | M; hide view "vent grille" | one metal block; the game's green frame | player | 250: 110 joined, 140 not (carcass and 4 pipes 110; door with 10 slats 140) | PART: carcass YES `metal`; door NO if it swings |
| 53 | Service corridor | N14, the bucket under a drip | M | the game's small block | player | 100 (bucket 80, drop and puddle 20) | NO: a loose prop; the drop moves |
| 54 | Service corridor | Fire doors, two pairs: four leaves with a glass panel, plates, closers | M "Fire doors, held open"; J10 "swing shut"; P (dark slabs) | NOT in my room: the grey box's flat slabs, 6 cm thick | both (T9 runs through the pair at x 40) | 320 (4 of 80) | NO: they swing shut while J10 lasts |
| 55 | Service corridor | The two end windows: frame and glazing bars | S (8 openings that let moonlight in); M; P (pale window far off) | cut and cased, one pane (`case`), a board over and under | both | 190 (2 of 8 boxes) | YES, `wood` |
| 56 | Service corridor | C7, the camera: body, bracket, lens | S; M | the game's box with a red light | player | 80 (6 boxes and a lens) | PART: body YES `metal`; the red light NO |
| 57 | Service corridor | Three light switch plates and 5 ceiling lights | S; M | the game's boxes | player | 236 (3 plates of 12, 5 fittings of 40) | PART, as in the Staff room |
| 58 | Service corridor | T6, the ceiling the Listener runs: pipes, a cable tray and hangers along the 60 m | S (the Listener: ceilings, feet placed on the real surface); M moment T6 | a plain plaster ceiling | film (and player) | 2,000 (2 pipes 960, tray 360, 30 hangers 680) | YES, `metal`; but each piece is then a "real surface" for its feet (the night builder's to weigh) |
| 59 | Service corridor | J4, water along the corridor | S; M | the game's see-through sheet | both | 0 (the game's, 2 triangles) | NO: see-through; the game's as now |
| 60 | All five | Door leaves at the 12 doorways D1 to D12 | S (the left hand "opens doors"; 23 doors); P (frames, no leaf) | surrounds and open doorways, no leaf | both (the film: "a slow push through a doorway") | 1,320 (12 of 110) | NO if they swing; YES, `wood`, if they are fixed open (UNKNOWN whether a door is to open at all) |

SUMS, my arithmetic on the estimates above (joined / not joined / together):
- Staff room: 1,244 / 498 / 1,742. Storage: 3,924 / 870 / 4,794. Workshop: 2,282 / 868 / 3,150. Plant room: 2,022 / 214 / 2,236. Service corridor: 3,946 / 970 / 4,916. Door leaves: 0 / 1,320 / 1,320.
- All: 13,418 that could be joined into parts the rooms have, 4,740 that could not; 18,158 together.

AGAINST WHAT THE ROOMS ARE NOW, MEASURED (Quest setting, software drawing; my run of 12:38 PM MT on 7c4c0af with the corridor folded; it says nothing about a Quest 3 or a gaming PC):
- Triangles in each room's file: Staff room 672, Storage 1,432, Workshop 796, Plant room 596, Service corridor 2,106.
- The frame of two eyes at each room's point, calls and triangles: `staff` 64 and 36,958; `storage` 87 and 40,590; `workshop` 71 and 40,362; `plant` 80 and 36,424; `corridor` 117 and 50,286. The working budget in `config/showcase.json` is 200 calls and 1,300,000 triangles. So triangles are not what is scarce in these rooms; calls are.

WHAT I WOULD HAVE YOU KNOW BEFORE YOU RULE THE ORDER (my reading, not measured):
- Six solids are blocks where the map wants a hollow: the spray booth (H5 stands inside its footprint), the trolley (H9 crouches under it), and the wardrobe, the lockers and the two cupboards (H3, H6, H8, H10 stand inside). Opened up they change what is SEEN from the spot; the rules' own sight and walking come from the map and its data files, not from my model, so nothing of the night should change. Not tested.
- Every joined piece takes texels of the room's light sheet of 512. The corridor's is thin already (MEASURED 8.51 texels a metre, blotchy when brightened); 2,000 triangles of pipes on its ceiling would thin it further or want a sheet of 1024 (8 MB against 2 MB, STATED in the README).
- The 11 noise makers and thrown things of my rooms cost nothing now (one mesh of copies for all 33). As loose props each is a model of its own; `data/props.json` on `build` has them at 1, 2 and 6 parts a model. How many calls that is where several are in sight: UNKNOWN, not measured; it is the dearest line of the table in calls.
- Five things need your word or the night builder's before they can be joined at all, since they are there on one night or in one state and not another: the figures of H4 ("figures moved out"), the trolley of H9 ("trolley gone"), the Listener's crate (whole before it wakes, or broken all night), the cart and the stacked chairs (do they move when knocked), and whether any door is to open.
- Not in the table, since neither source names them: what stands on Storage's shelves, signs, notice boards, wall clocks (S says "on the clocks" and names no place), wear.

NEXT: I WAIT, building nothing, for the hash of `build` with `night-11`, then measure Storage and the Staff room as ruled.

## What the lead did with it

- Came in while the records of this commit were being written, after the END line of the re-read that followed the ninety-fourth compaction (1:11:35 PM MT). Nothing was built for it. Its triangle counts are its own estimates and not MEASURED, as it says itself.
- Not answered yet: the order in which the list is built is ruled in a mail of its own, with room builder B's table (`room-builder-b-39.md`), once the merge of `night-11` and `rooms-c-07` is under its checks. It still waits for the hash of `build` with `night-11`. The five things it says need the lead's or the night builder's word before they can be joined (the figures of H4, the trolley of H9, the Listener's crate, the cart and the stacked chairs, whether any door is to open) are under "Open items" in `kit/PROGRESS.md`.
