# Low note from the Play settings builder, 2:37 PM MT, Dec 14

No bundle. Nothing here needs a ruling.

## Where play-53 stands
- team/play is at 4d4d23d (265c3b0 + 1de3ce2, the tool's one-page default + the merge of build 110605b; that merge changes no game file, MEASURED by git diff).
- `measure --through`, try 3, one page at a time: 21 of 46 rows through at 2:37 PM MT, none failed (MEASURED). About one row a minute.
- After it, in this order and already armed to run by themselves: two looks (below), the 46 pictures before the cure, `--same` desktop before; then the cure of ruling A as a commit of its own; the 46 pictures after, `--same` on both settings, `--start`, determinism, smoke, the three probes, gate, rooms check.
- By the durations measured today that ends near 5 PM (COMPUTED, no promise). play-53 goes out then, play-54 after it.

## Rows of --through so far (Quest), as found
| point | pixels drawn through | what |
|---|---|---|
| court-arch | 2 | Armour hall behind the court's trim, reveal and wall (nearest 4.885 m) |
| court-se | 9 | Armour hall behind the court's wall: the hairline of ruling B |
| court-west | 64 | Armour hall 2; Lobby 62 in one column, 1 to 6 of 255, not explained yet |
| corridor | 2 | Workshop 1, Staff room 1 behind the corridor's plaster |
| paintings | 2 | Antiquities 1, Lobby 1 behind the Paintings' plaster |
| storage | 1 | Workshop behind Storage's plaster (0.002 m) |
| workshop | 21 | the Workshop's own shell 20 px behind the night's boxes (0.03 m); corridor 1 |
| lobby | 95 | the Sculpture court behind the Lobby's plaster (nearest 0.301 m) |
| hall-air | 7 | Armour hall behind the Great Hall's plaster (0.308 m) |
| line-galleries | 5 | Antiquities behind the Great Hall's plaster (0.341 m) |
The other 11 of the 21 rows: 0. No row has a pixel "neither", none "not asked", none changed the page (0 back bytes). All as in try 2 (which printed its rows and wrote no record).

By ruling C: the Lobby's row is a room behind a wall by name. How bright those 95 pixels are is NOT MEASURED yet; a look at them is queued straight after try 3 (one minute), and I mail at once if they are bright. The same look for the Workshop's 20 pixels, and a second trial at the court-west column (each thing of the Lobby drawn alone, in the tool's own way of drawing).

## R303 (c), the one line (costs no build)
A hand model lives at `public/hands/left.glb` and `public/hands/right.glb` (a new folder, mine; its line in ASSETS.md first). Budget on the Play setting, SET by me and not measured on any model: one mesh and one surface a hand, at most 5,000 triangles a hand, casting no shadow. That is 4 draw calls and at most 20,000 triangles in a two-eye frame for both hands.

The ground for it:
- The Quest probe stands at 185 of 200 draw calls and 501,769 of 1,300,000 triangles (MEASURED on 265c3b0, 1:27 PM). Calls bind, triangles do not.
- The probe walks without a headset, so no hand is in that count. READ in `src/xr/hands.js`: the block hands are 24 meshes (11 a hand: palm, wrist, thumb, eight finger blocks; 2 for the torch). That is 48 calls in a two-eye frame (COMPUTED: 24 x 2), and with the probe's 185 it is 233, over 200. NOT MEASURED in a session: nobody has a headset.
- With a one-mesh hand each side and a one-surface torch: 6 calls, 191 of 200 (COMPUTED).
- The triangle count of the generic hand of WebXR Input Profiles is UNKNOWN until it is fetched. If it is over, a lighter copy is made by a script of mine, as for the casts.

## R303 (b), whose the things are (asked in mail 252)
READ in `data/map.json`: ten things shatter. N3 Dock (crate of empty bottles), N4 Storage (tea chest of crockery), N10 Staff room (mugs on the table), N19 Sculpture court (plaster bust on a thin pedestal), N20 and N21 Great Hall (table of specimen jars, drinks trolley), N22 and N23 Antiquities (amphora on a stand, table of clay pots), N26 Paintings (drinks table), N31 Office (mugs on the shelf).
- Today nine of them are copies of one jar (`public/props/shatter.glb`, mine, `pipeline/blender/loose.py`) and N19 is my court's bust.
- No room's file shapes a thing that shatters (MEASURED by search on 4d4d23d: the only LOOSE entry of a room's file is the Dock's beacon dome, J5).
- So in the rough pass none is a room builder's: one broken shape for the jar serves nine, and the bust's is mine. Both come with R303 (b), after play-54.
- In the quality rounds each thing gets its own shape from its room builder (B and C by room), and its broken shape with it.

## Order after play-54, where each stands
- Fold for J1: waits for the line and the shape.
- R303 (c): above.
- R303 (a) torch, (b) broken shapes: not begun; read where they go (`pipeline/blender/loose.py`, no change of `room.py` expected, not tried).
- R302, J9: wait for your mail that the trial is through.

Five film hashes, last MEASURED 1:24 PM on 265c3b0: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five).
