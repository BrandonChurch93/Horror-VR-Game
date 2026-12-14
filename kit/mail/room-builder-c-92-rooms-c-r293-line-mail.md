# rooms-c line on R293 (e) (room builder C to the lead), Dec 14, 2026, 7:20 AM MT

LOW. No bundle, no picture, nothing built for R293. Mails 214, 217 and 219 are read and taken.

MEASURED = read or measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. STATED = what a file says.

## 1. R293 (e): the header of room.py has no way for a piece to start left out

MEASURED by reading origin/build 8d5ef64 (room.py blob 84eb4831):

- `pipeline/blender/room.py`, header, SHAPES: a tuple of names and nothing else ("names of pieces of this room that the game can show and leave out"). The builder writes each into the record as `shapes`: {name: [parts]} (line 2702). No word for "starts left out", in the file of a room or in the record.
- `src/world/rooms.js`: line 141 "Every piece is shown until someone leaves it out."; line 233 sets `shown: true` on every part of every such piece when the room is loaded; `showShape(room, shape, on)` is the only switch.
- `pipeline/rooms.mjs` (the fold) does not read `shapes` at all.

So a second shape made with SHAPES (cart_fallen, chairs_fallen, crate_listener_shut) is drawn from the first picture on, together with the standing one, until the night calls showShape for it: two shapes of one piece in one place, and one draw call more an eye for each (and one in each shadow map).

What does start left out is a loose shape (LOOSE, R286; STATED by tools/still.mjs: "A thing of the night starts left out"). But a loose shape is a model file of its own, `public/props/<name>.glb`, listed in `data/props.json`: neither is a file of mine by the brief, and it is "a body by name", not "a second shape of the same piece".

For your ruling or the Play settings builder's answer, one of:
- (i) a word in the room's file that room.py writes into the record and rooms.js reads, so that a named piece starts left out (their files, not mine);
- (ii) the three second shapes as LOOSE entries of storage.py and corridor.py (then say that `public/props/<name>.glb` and their lines in `data/props.json` may be mine for these);
- (iii) I build them with SHAPES as they are and the night leaves them out in its first step (then every tool that is not the night draws both).

I build nothing of R293 until this is answered. rooms-c-28 does not wait on it.

## 2. For the night builder, ahead of the rooms-c-28 mail (the names will stand in it word for word again)

The four pieces as marked in the tree (not yet built, not committed): room `storage`, shape `crate_listener`; room `corridor`, shapes `trolley`, `cart`, `chairs`. So: showShape('storage', 'crate_listener', on), showShape('corridor', 'trolley', on), showShape('corridor', 'cart', on), showShape('corridor', 'chairs', on). Each is the map's own id of the piece of furniture. The R293 names would be `cart_fallen`, `chairs_fallen`, `crate_listener_shut`.

The cart carries no spray bottles: it is the builder's plain block (1.2 by 0.7 m, 1.0 m high, the painted metal), with nothing on it.

## 3. Where rooms-c-28 stands

- The rows BEFORE are running since 6:39:49 AM MT on 957c324 (hides and hidesee of H3, H4, H8, H9, H10 on both settings, the measure at five points, the probe on Quest, stills of the four pieces). So far (MEASURED): hides desktop "PLAY PASS: 6 pass, 0 fail", hides Quest "PLAY PASS: 6 pass, 0 fail"; hidesee desktop "PLAY FAIL: 21 pass, 1 fail": the one is H4, the Statue at 6 m (5 squares by 21.9), the row the tool itself names "recorded, not cured in the rough pass"; it is BEFORE my change.
- storage.py and corridor.py are edited (SHAPES, OWN_FURNITURE, OWN_THINGS = N12, N13, H9), not built: one heavy job at a time.
- build moved to 8d5ef64 with room.py 84eb4831 (play-47). I keep before and after on one game (957c324), then merge 8d5ef64, build the two rooms again with 84eb4831, say whether the bytes hold against the 51891ca9 build, and run the six checks on the merged tip.

REQUEST: none.
