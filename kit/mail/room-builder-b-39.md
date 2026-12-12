# Room builder B, Dec 12, 1:16 PM MT by its own line (the chat stamps it 1:17 PM), low priority, no bundle and no picture: `rooms-b-10`, what the kit names or shows that its five rough rooms do not hold yet, 41 rows (the text below is the builder's own text copy, word for word)

# rooms-b-10 — what the kit names or shows that my five rough rooms do not hold yet (LOW; no build, no pictures, no bundle)

From Room builder B, 1:16 PM MT, Dec 12. Your point 6 of 1:08 PM. Nothing was built for this and nothing is committed; `team/rooms-b` is still `origin/build` 15dcf16, clean. The number 09 is kept for the bundle you named.

## What I read (all on 15dcf16)

`kit/02-SUBJECT.md`, `kit/12-FILM.md` (the moments and the film's order), the five pictures `references/rooms/room_{rest,office,lobby,paintings,hall}.jpg` (they are labelled grey-box views), `data/map.json` (furniture, hides, jobs, noise makers, switches, cameras, moments, wall marks), my five room files, `src/game/things.js`, `data/props.json` and the rooms' README.

## What the numbers are

- Triangles in the rooms as built now, MEASURED in the `.glb` files: Restrooms 420, Security office 584, Lobby 2,200, Paintings 1,274, Great Hall 5,292.
- Parts now, MEASURED in the same files: Restrooms 3 (floor, plaster, wood), office 6 (case, floor, glow, metal, plaster, wood), Lobby 4 (case, floor, plaster, wood), Paintings 5 (case, floor, metal, plaster, wood), Great Hall 5 (case, floor, plaster, sky, wood).
- The triangle column is MY ESTIMATE, which you asked for. It is not MEASURED and not STATED, because nothing is built. It is for plain solids of the rough pass that can be told for what they are, not for finished models; what a finished model takes is UNKNOWN.
- What the estimates are worked from: a box is 12 triangles, 10 when it stands on the floor (MEASURED: the stalls' one block is the Restrooms' whole `wood`, 10 triangles); a tube of 8 sides is 16 and 6 more for each closed end, a ball of 8 by 4 is 64, a turned shape is twice its sides for each step of its outline (READ in `room.py`, blob 4f6e4c3; not counted in a built file).
- "Joined" follows the README: a piece that stands still can be added to a part the room has through `pieces` at no draw call, and then wears that part's surface. A thing that moves (a door leaf, a sash, the chain, a curtain, anything that falls or is thrown) cannot be baked into a part. A rough room has no reflection and no picture sheet of its own.

## The table

| # | Room | The thing | Named or shown in | The rough room holds now | Who needs it | Triangles: MY ESTIMATE | Joined into a part the room has (no new call on `quest`)? |
|---|---|---|---|---|---|---|---|
| 1 | All five | Light switch plates, one a room (5) | map `switches`; SUBJECT "16 light switches" | the game's box with a green dot, night only | player | 120 (5 x 2 boxes) | YES `plaster`; the green dot stays the game's |
| 2 | Hall, Lobby, Paintings | Camera bodies C2, C1, C6 on brackets | map `cams`; pictures of the hall and the Paintings show a camera box | the game's box with a red light, night only | player (film: the body is not needed for a camera's own view) | 190 (3 x (3 boxes + 1 tube)) | YES `plaster` or `wood`, wearing that surface; the red light stays the game's |
| 3 | Hall, Office, Rest (and the Lobby's side of two) | Door leaves D11, D20, D21, D22, D23 (1.4 m wide each; one leaf or two is UNKNOWN) | map doors of kind `door`; SUBJECT "left hand ... opens doors"; FILM "a slow push through a doorway" | an open hole with a frame; no leaf anywhere | both | 200 (5 x about 40) | NO if they open (a moving thing cannot be baked into a part); YES `wood` only as leaves that stand open for good |
| 4 | Restrooms | Mirrors over the sinks | map "Sinks and mirrors"; picture: a pale panel over the counter; FILM T10 "The mirror: something stands in the doorway behind you" | none (the counter block only) | both; T10 cannot be shot without it | 60 (one long frame of 4 boxes + 1 pane) | the frame YES `wood`; the mirror itself NO: a rough room has no reflection (README). A pale slab would join `plaster` at no call but shows nothing in it |
| 5 | Restrooms | The stalls opened up: 4 partitions, 3 doors with the gap under them, 3 pans | map "Three stalls"; H23 "the gap under the door"; picture: three stall fronts | one block of wood, 3.8 x 1.45 x 2.1 m | both | 230 (8 boxes + 3 pans of about 44) | YES `wood` while the doors stand still; the door the player shuts NO |
| 6 | Restrooms | Basins and taps | map "Sinks"; J12 "A tap is left running" at 37.9, 35.7; picture: a yellow mark there | one block of plaster | both | 350 (3 basins of 5 boxes, 3 taps of 2 tubes) | YES `plaster` (taps then wear plaster; the room has no `metal`, metal taps are 1 call more: 3 to 4). The running water moves: NO |
| 7 | Restrooms | Hand dryer N32 on the wall | map noise (goes off by itself); picture | the game's block, night only | player | 30 (2 to 3 boxes) | YES `plaster` |
| 8 | Restrooms | Bin N33 | map noise (clang) | the game's block, night only | player | 70 (one turned shape, 12 sides, 3 steps) | NO if it is to fall or be thrown (a loose thing is a model file of its own with its own calls); YES if it only stands |
| 9 | Security office | Monitors as solids on the desk | map "Desk and monitors", glow "Office monitors"; FILM cold open; T1 is seen from this desk | a desk block with a lit panel on its front and back | both | 150 (4 x (screen, neck, foot)) | bodies YES `metal`; screens YES `glow` (the lit part the room has already) |
| 10 | Security office | Office chair on wheels N30 | map noise (clatter); picture: an orange block at the desk | the game's block, night only | both (the cold open is at this desk) | 220 (seat, back, post, 5 feet, 5 wheels) | NO: it rolls and falls; a loose thing |
| 11 | Security office | Shelf, kettle and mugs N31 | map "Shelf, kettle and mugs"; picture: a ball on the shelf | one block of wood; the game's block | player | 290 (shelf 4 boxes, kettle about 96, 3 mugs of 48) | shelf and kettle YES `wood` / `metal`; the mugs shatter: NO |
| 12 | Security office | Locker doors with slats | map "Lockers"; H22 looks out through "slats" | one block of painted metal | both | 250 (3 doors, 6 slat bars each) | YES `metal` while shut and still; the door the player opens NO |
| 13 | Security office | The recorder rack's front: units and their lamps | map "Camera recorder rack"; J11 "The cameras drop out"; picture: a mark at it | one block of painted metal; the game's fault box | player | 130 (about 10 boxes) | YES `metal`; lamps YES `glow` |
| 14 | Lobby | The front doors as doors: two leaves, panels, handles | map "Front doors, chained until 6 AM"; SUBJECT's win; FILM T11; picture: two pale panes | the grey box's slab, 6 cm thick, with the two panes of glass the builder cuts (README) | both | 220 (2 leaves of about 80, 2 handles of 28) | YES `wood` if they never open. T11 has "grey light comes in": if they open, NO |
| 15 | Lobby | The chain on the front doors | SUBJECT "The chain drops from the front doors"; FILM T11 | the game's 9 boxes, drawn in a night only and "never in capture frames" (`src/game/things.js`): the film has no chain now | both | 110 (9 links as boxes, as the game has them (round links: about 670)) | NO: it drops |
| 16 | Lobby | The urn turned, on its pedestal | map "Urn on a pedestal"; picture | a plain drum, 0.35 m across the half, 2.4 m tall | both | 240 (12 sides, 10 steps) | YES `plaster` |
| 17 | Lobby | The round settee with a seat and a back | map "Round settee"; picture | a plain drum | both | 190 (16 sides, 6 steps) | YES `plaster` (it wears plaster, for cloth) |
| 18 | Lobby | Ticket desk with a top and a front; the bell N27 on it | map "Ticket desk", noise "Bell on the ticket desk" (lure) | one block of wood; the game's block | player | 150 (desk 8 boxes, bell 48) | YES `wood` (the bell then wears wood; the room has no `metal`, a metal bell is 1 call more: 4 to 5) |
| 19 | Lobby | The cloakroom rail and the coats on it | map "Cloakroom rail, coats left behind"; H21 looks out "between the coats"; picture: a dark block | one block of plaster | both | 320 (rail of 3 tubes, 8 coats of about 30) | YES `plaster` / `wood` while the coats hang still |
| 20 | Lobby | Fire panel J10 on the wall at 26.15, 39.0 | map job "The fire panel faults"; picture: a mark at the right | the game's fault box, night only | player | 40 (box and a door) | YES `plaster`; its blinking lamp stays the game's |
| 21 | Lobby | Brochure stand N28, donation box N29 | map noise (both clatter); picture: one orange mark | the game's blocks, night only | player | 220 (stand about 160, box on a post about 60) | NO: they are knocked over; two loose things |
| 22 | Lobby | The bench on legs | map "Bench"; picture | one block of wood | film (small) | 60 (5 boxes) | YES `wood` |
| 23 | Paintings | The paintings on the walls and the three partitions (how many is UNKNOWN: neither file gives a count) | the room's name; map "Gallery partition"; FILM "The place: slow moves through ... the Paintings" | none: the walls and partitions are bare | both | 1,440 (if 24, each a frame of 4 boxes and a canvas (my count, not the kit's)) | frames YES `wood`. A painted picture NO in a rough room: it needs a picture sheet of its own, which the four surfaces do not have; joined, each is a slab of wood colour |
| 24 | Paintings | Painting on an easel N24 at 43.8, 30.9 | map noise (clatter); picture: an orange cone | the game's block, night only | both | 70 (3 legs, bar, canvas) | NO: it falls; a loose thing |
| 25 | Paintings | The alcove: its curtain with the gap, the drawings inside | map "Curtained drawings alcove"; H19 looks out through "the gap in the curtain"; picture: a dark red block | one block of plaster | both | 620 (curtain in folds about 480, rail 28, 3 walls, 6 drawings) | YES `plaster` while the curtain hangs still; a curtain that moves NO; the drawings as the paintings above |
| 26 | Paintings | The confessional: its body, door and lattice | map "Confessional"; H20 looks out through "the lattice"; FILM T8 "The lattice: the lamp sweeps past, stops, and comes back" | one block of wood | both; T8 needs the lattice | 400 (body 10 boxes, lattice of 24 strips) | YES `wood`. How the Lamplighter's light falls through it on the Play settings is UNKNOWN to me |
| 27 | Paintings | The window's sash that swings, and its latch | map "Window that bangs"; J8 "Reach up, pull it shut, drop the latch" | the window cut through the wall with fixed glass and boards; the game's fault box | both | 100 (sash of 5 boxes and a pane, latch) | NO: it swings |
| 28 | Paintings | The rope between the posts | map "Rope posts" N25 (clatter); picture: posts only | 4 turned posts of painted metal, no rope | both | 200 (2 spans of 6 pieces) | YES `metal` if nothing falls; posts that are knocked over NO |
| 29 | Paintings | Glasses and bottles on the drinks table N26 | map "Drinks table from tonight's reception" (shatter) | one block of wood; the game's block | both | 800 (12 glasses of 64 and a cloth) | those that only stand YES `case` (the glass the room has); those that shatter NO |
| 30 | Paintings | The two benches on legs | map "Bench" x 2; picture | two blocks of wood | film (small) | 120 (2 x 5 boxes) | YES `wood` |
| 31 | Great Hall | The balcony | SUBJECT, FILM | none; RULED not built in the rough pass (your mail of 1:08 PM) | film | not counted | ruled out; here only so the list is whole |
| 32 | Great Hall | Posts and ropes round the dais | map "Mammoth skeleton on a roped dais" | none | both | 480 (8 posts of 32, 8 straight ropes of 28) | YES `wood` or `plaster` (the hall has no `metal`) |
| 33 | Great Hall | The mammoth's bones as bones | map; picture: ribs, skull, legs | my stick figure of tubes and balls, joined to `plaster` | both | UNKNOWN: a model or a scan, for the quality rounds | YES by `pieces`, as now, if it stands still |
| 34 | Great Hall | The wolves in the east diorama (how many is UNKNOWN) | map "Diorama: wolves"; H16 "Inside the wolf diorama"; FILM T3 "among the stuffed wolves, it comes up to the glass" | an empty glass box on a wooden base | both; T3 cannot be shot without them | 800 (if 4 of about 200 (body, head, 4 legs, tail, ears)) | YES `plaster` or `wood`, wearing that surface (stone or wood colour, not fur) |
| 35 | Great Hall | The stags in the west diorama (how many is UNKNOWN) | map "Diorama: stags" | an empty glass box on a wooden base | film | 900 (if 3 of about 300 with antlers) | as the wolves |
| 36 | Great Hall | The dioramas' ground and painted backs | map "Diorama" | none | film | 200 (ground solids, 2 x about 100) | ground YES `plaster`; a painted back NO, as the paintings |
| 37 | Great Hall | The trunk hollow, with its opening | map "Hollow tree trunk"; H15 sees "the opening only"; picture: a dark opening | a closed drum, 1.15 m across the half, 3 m tall | both | 150 (outside and inside, 12 sides, with a slot) | YES `wood` |
| 38 | Great Hall | What lies in the four specimen cases | map "Specimen case" x 4; picture: cases with glass tops | four empty glass boxes on wooden bases | both | 960 (4 x 8 small solids of about 30) | YES `wood` or `plaster` |
| 39 | Great Hall | The jars on the table N20 | map "Table of specimen jars" (shatter); picture: a block on the table | one block of wood; the game's block | both | 640 (10 jars of 64) | those that only stand YES `case`; those that shatter NO |
| 40 | Great Hall | Drinks trolley N21 at 26.9, 28.6 | map noise "Drinks trolley from the reception" (shatter); picture: an orange post. It is not in the map's furniture at all | the game's block, night only | both | 450 (trolley about 150, glasses about 300) | NO: a loose thing |
| 41 | Great Hall | The globe as a ball on a stand | map "Globe" | a plain drum, 0.7 m across the half, 1.6 m tall | film (small) | 300 (ball 12 by 6, ring, turned stand) | YES `wood` |

Sums of my estimates (not measured): Restrooms 740, Security office 1,040, Lobby 1,550, Paintings 3,750, Great Hall 4,880, the three rows shared between rooms 510; 12,470 in all, of which 1,440 is the paintings at a count I assumed only to have a number (24) and 1,700 the wolves and stags at counts I assumed likewise (4 and 3). The real counts are UNKNOWN: neither kit file gives them.

## Three things the table shows, said plainly

1. Most of it can be joined. Everything that stands still (rows 1, 2, 5 to 7, 9, 12, 13, 16 to 20, 22, 25, 26, 28, 30, 32 to 35, 37, 38, 41, and the parts that stand still of rows 4, 11, 14, 23, 29, 36, 39) goes into a part the room has, with no new call on `quest`. The cost is that it wears that part's surface: a bell in wood colour, wolves in stone colour.
2. What cannot be joined is of three kinds. Things that move: the door leaves, the stall and locker doors the player uses, the sash, the chain, a curtain that moves, the running water. Things that fall or are thrown, which are loose model files with calls of their own (`data/props.json` holds three so far, none in my rooms): the bin, the chair, the mugs, the easel, the brochure stand, the donation box, the trolley, jars and glasses that break, rope posts that are knocked over. Things that need a picture of their own, which a rough room cannot carry: the painted canvases, the dioramas' painted backs, and the mirror, which needs a reflection.
3. Three of the film's moments cannot be shot in the rooms as they stand: T10 (no mirror in the Restrooms), T3 (no wolves in the diorama) and T8 (no lattice on the confessional). T11 has front doors that are a flat slab, and no chain in the film at all, because the game's chain, like its switches, fault boxes, noise makers and camera boxes, is "Drawn in a night only; never in capture frames" (`src/game/things.js`). I judge no fault in that; it is how the file reads.

## Not in the table, and why

- The clock, the tablet, the nine camera views and the job sheet: the game draws them on the tablet (`src/game/tablet.js`), not a room. No clock on a wall is in `data/map.json`; whether the kit means one is UNKNOWN ("the clocks", SUBJECT line 7; "a clock strikes twelve", FILM, is a sound over black).
- The three creatures and where the Statue stands in my rooms (Great Hall between the dioramas, Paintings end bay, Lobby by the front doors): not a room's furniture.
- The water on the floor after J12: the game draws it (`things.js`).
- The Great Hall's glass roof, the office's window onto the Lobby, the yard lantern outside the Paintings' window: held already.

## Open, for your ruling

- Opening up a block (the stalls, the coats, the trunk, the alcove, the confessional) changes what the baked light reaches and what is seen from inside a hiding spot. The walking grid stays the map's, which is not mine to change. Whether a hiding player may be seen through the new gaps is the rules' and the game's, not mine: UNKNOWN to me.
- Which room's file a door leaf belongs to when a door lies between two rooms is not written in the README.
- No REQUEST line comes with this mail: nothing was tried in the builder.

Nothing here was drawn, so there is no picture and no number from software drawing in this mail; as before, software drawing says nothing about a Quest 3 or a gaming PC. Tuned nothing, added no lamp, built nothing from the list.

I stand by for your order of the list, for `play-17` (then the Great Hall, the Lobby and the Paintings gallery again as `rooms-b-09`) and for `night-11` (then the views from inside H15 and H16 on `desktop`).

## What the lead did with it

- Came in while the records of this commit were being written, after the END line of the re-read that followed the ninety-fourth compaction (1:11:35 PM MT). Nothing was built for it and it carries no REQUEST line. Its triangle counts are its own estimates and not MEASURED, as it says itself.
- Not answered yet: the order in which the list is built is ruled in a mail of its own, with room builder C's table (`room-builder-c-29.md`), once the merge of `night-11` and `rooms-c-07` is under its checks. Its finding that three of the film's moments cannot be shot in the rooms as they stand (T10, T3, T8) and that the game's chain is never in capture frames (T11) is under "Open items" in `kit/PROGRESS.md`. It stands by for `play-17` (then `rooms-b-09`) and for `night-11` (then the views from inside H15 and H16).
