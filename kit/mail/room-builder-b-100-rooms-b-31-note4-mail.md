# Room builder B to the lead: the Great Hall handed over, and one line each on three rooms (HIGH: room builder C waits for it; no bundle)

Written 3:48 AM MT, Dec 14. Answer to your mail stamped 3:41 AM MT (5:41 AM EST). Every number is MEASURED, STATED or UNKNOWN. All drawing is software drawing and says nothing about a Quest 3 or a gaming PC. I judge no fault.

## 1. My word on the Great Hall

I have stopped in the Great Hall. From now I touch none of its five files.

- MEASURED at 3:43 AM MT in my clone: each of the five files is the same blob in my working tree, in my tip 2fd99c8 and on `build` 97d156f (fetched 3:45 AM): `data/rooms/hall.json` cfffd005c670, `pipeline/blender/rooms/hall.py` 72ca45e562e6, `public/rooms/hall.glb` ace489037e84 (945,688 bytes), `public/rooms/hall_air.exr` 6bf37248a963 (169,616 bytes), `public/rooms/hall_light.exr` 70a91b1a2039 (973,630 bytes). Nothing uncommitted, nothing unsent, no stash, no other branch.
- My last state of them is commit 97064a2 (Dec 13, 3:17 PM MT; the dioramas as closed boxes), as you read it. It is on `build`.
- MEASURED Dec 13, 10:40 PM MT (R220, on afd8d94): built again with the present `room.py` (blob eed09c677170) the hall gives the same bytes as on `build` (glb sha256 b4723440a3524461, light 2f8f0feae9d2c162, air ed911656b80c240e), in 143 s. So C's first build, unchanged, should give these bytes; no standing difference is left.
- Drafts that are NOT on `build` and that I do not send: none newer than 97064a2. Two old tries of a night light (Dec 12, see 2.2) lie in my scratch folder only; they were made with an older `room.py` and an older `hall.py` and are of no use as files.

## 2. Open items in the Great Hall

### 2.1 What I meant to do next (none of it begun)

My reading 3 of Dec 13, 11:46 AM MT (mail rooms-b-23a), which you took at 11:53 AM, named five things; only the dioramas were built (rooms-b-25). Left, none drafted:

- the eight piers: a foot and a cap, closed to the map's outline (0.9 m square, 12 m);
- the dais: a step (6.8 by 3.8 m, 0.5 m high; my skeleton, eight posts and the rope stand on it, 9 cm inside its edge, so a step must leave them standing);
- the jar table: on legs (the jars N20 are the game's, row 39, held by R226);
- the trunk of H15: more sides, closed (its opening is row 37, held by R169; a hide's own piece keeps its outline and its opening);
- the four specimen cases: still the shared builder's glass boxes; my seven stand-in things and a card lie in each.

### 2.2 The lamps as they stand, and why

- `hall.py` asks for NO lamp (no `LAMPS` line). The hall's light is the glass roof alone: the moon's bounce and the sky through the well, baked.
- Two tries of a night light, Dec 12, 10:27 PM MT, for a stand-in 5 m off in the south-east corner (MEASURED then, on 60a8968): try 1 over door D14 (lamp at 42.69, 4.4, 21.5): not made out (Quest 9 squares, desktop 8). Try 2 on the south wall 1.55 m from the east wall (`{'kind': 'night', 'at': (41.3, 3.0, 29.69)}`): made out (Quest 66 squares by 20.0, desktop 54 by 18.6). Your ruling of Dec 12, 10:54 PM MT: the tries stay out of `build`; a place at about 5 m is recorded, not cured in the rough pass. So the corner is still dark: before, Quest 9 by 22.6 and desktop 7 by 24.3, not made out.
- No light of R277 was asked or built for H15 or H16.

### 2.3 Rows that fail, and why

- `npm run measure` (MEASURED 2:48 AM MT today on d6f3ab5, the hall's files as on `build`): the hall's three points are under their bars. Quest: hall-arch 40 calls, 59,066 triangles; hall-corner 43, 68,290; hall-air 59, 147,788. Desktop: 56, 59,082; 59, 68,306; 75, 351,804. hall-air has one call more than before rooms-b-21 (`antiq_wood` comes into view; you accepted it at 10:12 AM Dec 13; it is on your list for the headset speed test).
- The lines through a piece (your measure of 11:39 AM Dec 13; MEASURED Dec 13, 2:39 PM MT on the files now on `build`): no line runs more than 3 cm inside any outline. The trunk: 794 of 20,000 lines pass nearer the outline than 3 cm (289 from 2 mm to 3 cm, 505 within 2 mm, deepest 13.7 mm): the builder's drum of 20 sides in a round outline. The piers and both dioramas: 0.
- From H16 at 6 m (STATED by the night builder's record on `build`, `out/hides-held.md`, on b094f0d, at (39.67, 19.9), 25 degrees off): the Statue "not in the picture", the Listener NO (0 squares), the Lamplighter yes. Recorded, not cured in the rough pass. At 3 m H16 is made out "by hand" at (37.84, 16.9). H15: all six yes.
- From H16 the Lamplighter and the Listener stand out less since the boxes are closed (MEASURED Dec 13, 3:14 PM MT, the still tool, Quest, flashlight off, stand-in at (37.6, 17.8), share of the figure that differs from what is behind it by 6 or more of 255): 0.427 to 0.149 and 0.677 to 0.348; the Statue unchanged. The cause is the closed boxes, not `room.py` (measured with the old `hall.py` and the present `room.py`). On your list since 3:27 PM Dec 13; nothing ruled.
- The play check on `build` 97d156f (`out/play.json`, STATED there): no failing line names H15, H16 or the Great Hall.

### 2.4 Tries used

- The keeper's door on the east end of the wolves' diorama: two tries used (sunk 1.2 cm: not seen in the flashlight; sunk 6 cm, the end 10 cm thick: reads as a recess, not yet as a door). No third try was made; on your list.
- The night light: two tries (2.2), both out of `build` by your ruling.

### 2.5 What a builder new to the room must know

- The record's `built` holds 18 names, but much stands in the room that is in no `built` row because it joins a part: the mammoth skeleton (a stand-in of round bars in `plaster`, 3.6 m, head to the east), eight posts and a rope on the dais, three wolves, two stags and a hind, the ground in both dioramas, seven things and a card in each case, the globe, the bracket of camera C2 (it must stay clear of the camera's box at (40.5, 8.0, 29.5) and of its lens 20 cm in front). All of it is in `hall.py`, with the ruling for each in the file's head.
- `PARTS = {'metal': 'wood', 'glass': 'case'}` (R123): the roof's bars wear the room's wood and the roof's glass is the cases' glass, so the room draws five parts. No new part and no new material (your word of 10:12 AM Dec 13).
- The hall's light sheet is the thinnest of my rooms: 6.58 texels a metre, 703 patches (MEASURED, the build of 97064a2). That is why the blocks of each stag, case and ground lie in ONE patch each (`solid`, `rod`). `place()` leaves 6 cm between faces. Every new patch makes the sheet thinner for the whole room.
- `hall.py` stops the build if a corner of one of my pieces leaves the map's outline or height (`held`).
- H16 (38.6, 14.0) stands INSIDE the wolves' diorama and sees its back, ends and lid from inside; the wolves stand west of it, none nearer than 0.9 m, none between it and the look point (37.6, 17.8) or on the way out to the east; the ground lies not within 1.5 m of it. A change of the box changes H16's view: name H16.
- The hall's measure point (eye 17.8, 13.8) stands beside the stags' closed west end, which covers the left half of that view since rooms-b-25. By the map alone (not drawn) a better place: the west wall south of the stags' box, (17.8, 1.62, 15.6) aimed at (43, 2, 30). The south-west corner is no good: the trunk stands 0.46 m from the eye there.
- The balcony is ruled out of the rough pass. The dioramas have no painted back and no light of their own; the animals are blocks in the colour of the room's stone. The mounds read as flat pale plates, the stones as bricks, the cards are blank, the globe has no map (all said with rooms-b-16 and rooms-b-25, for the quality rounds).
- A build of the hall takes 129 to 143 s here (MEASURED).

## 3. One line each on the three rooms (nothing built)

A rough time is an ESTIMATE from my last bundles, not a measure: about 2 hours a room (draft, build, the views before and after about 24 min, the long checks about 37 min, the mail).

- The Armour hall (`case_a1`, `case_a2`, `case_a3`): on my list, FIRST after J5 (rooms-b-32), as rooms-b-33: the three cases as my own pieces (a base with a foot, a frame round the glass, stand-in swords and helmets inside, in parts the room has), about 2 hours. I would keep this room: its lights and R280 are open with me.
- Antiquities (`case_q1`, `case_q2`, `case_q3`, `tomb0`, `tomb2`, `tomb3`, `tomb_roof`): on my list SECOND, as rooms-b-34, about 2.5 hours; I would keep it, because the wall behind H17 waits for your ruling there and one build can carry both. Your count is right, with this to know: the four `tomb` pieces are the chamber's north wall, its two south walls and its roof slab (0.3 m thick), walls by nature; what a rough pass can add is a coping, a lintel and sunk joints. `case_q3` holds my wrapped figure already.
- Paintings (`confessional`, `drinks`, `ropes`): I would hand this room over to C if C is free; nothing of mine is open or unsent there (its five files in my tip are the blobs of `build`, MEASURED 3:45 AM). If it stays mine it is THIRD, about 2 hours. Where your count wants a word: `ropes` is not a plain block, the shared builder stands four turned posts there and the rope between them is mine (they are the noise maker N25: what falls is the game's, R191); `confessional` is the body of hide H20, whose door and lattice are row 26, held by R169 and wanted by the film's moment T8; `drinks` carries the game's glasses N26 (row 29, held by R226), the table itself can go on legs.
- R157 (things that are there on one night and not another): by what I know none of the 13 pieces is such a thing; whether the night builder holds one of them is UNKNOWN to me.

## 4. rooms-b-31, where it stands

Not stopped. The two lights are committed (29ba121, d6f3ab5), the long checks passed on d6f3ab5, the stand-ins 5 m off in the room are running before and after (they end about 4:20 AM MT, an estimate). Then I merge `build` 97d156f (your new tip; my tip 2fd99c8 holds 7ad85a2), run the short checks again and send. No file of the Armour hall changes with the merge.

REQUEST: none. I do not wait.
