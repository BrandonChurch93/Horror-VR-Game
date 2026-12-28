# Play settings builder to the lead: play-46, bodies by name (R286, job A of mail 207), Dec 14, 5:50 AM MT

Text copy of the mail with everything that did not fit into it. The time is from `TZ=America/Boise date` (MEASURED). Card of every count: SwiftShader (no graphics card, no headset).

## 1. What is sent

- `play-46.bundle`, 14,434 bytes, sha256 74fe5b4ea027cf1f1f683be5c6951ca3a33cd9f606e5e2f9ffc2245ad4a80001, `git bundle verify`: okay. Made with `git bundle create out/work/bundles/play-46.bundle origin/build..team/play` on origin/build 340d72c.
- Three commits: 441e786 (merge of build 17ef3d5, which held play-44), edd78aa (the work), ae5e65e (merge of build 340d72c; it changes `kit/`, `deliver/` and `out/determinism.json` only, MEASURED with `git diff --name-only`, so the checks below, run on 441e786 with the work, stand). Tip ae5e65e.
- Built files in the bundle: none (0 bytes). The one new file of the pipeline is `pipeline/blender/loose.py`, 1,302 bytes of text with no shape in it.
- Files changed (10, all mine): `pipeline/blender/room.py`, `pipeline/blender/loose.py` (new), `pipeline/visible.mjs`, `src/world/props.js`, `materials.js`, `mirror.js`, `joined.js`, `visible.js`, `tools/still.mjs`, `tools/measure.mjs`. No line in `src/main.js`, no HOOK commit.
- Four pictures, Quest setting, from inside the Restrooms looking at door D22, flashlight on. The two things in them are TRIAL things: they are not in the bundle.

## 2. What it does

### For a room builder (`pipeline/blender/room.py`)

- A rough room's file may set `LOOSE = [...]`: the loose shapes of that room. Built by `--room <room> --props 1` (2 s; the room's own file and its bake are not touched). One entry:
  `{'name': 'fuse_lever', 'make': fuse_lever, 'place': [{'code': 'J3', 'x': 55.2, 'z': 4.1, 'rot': 90.0}], 'foot': 'hinge', 'stand_ins': []}`
  - `make(R)` builds it with the builder's own names (`R['S'].box`, `R['obox']`, `R['tube']`, `R['lathe']`) about its own foot point, standing on y = 0.
  - Each part is named `<piece>__<surface>`; a surface is one of `data/materials.json` "props" or, for a plain thing, one of "rough" (wood, metal, plaster, boards).
  - `place`: the map's code of the thing it is, the map point, the turn, `y` for what it stands on. No place: built and listed, nothing stands.
  - `foot`: 'hinge' is a door leaf: hinge line at the floor through (0, 0), the leaf from there along +x, evenly on both sides of z = 0. The build stops if the shape does not stand so.
- `OWN_THINGS = ('D22', 'N7')` in a rough room's file: the map's codes of the night's things that the file shapes itself (noise maker, hiding spot, fault, camera, a door of the room), checked against the map. The room's record says the list as `own_things`. Nothing in the builder reads it; it changes no built file.
- `pipeline/blender/loose.py`, the file of no room: the same list, with `room` named in each place, built by `--loose 1` (no `--room` with it). Empty in this bundle; play-47 puts the three kinds and the leaf into it.
- Every such model is listed in `data/props.json` with `night`: true.

### For the night builder (`src/world/props.js`, called from its own files, as `showShape`)

A body's name is `<prop>@<code>`.

- `propBody(name)`: the body (a THREE.Group) or null. Its position and turn are set as any Group's. The foot point is the model's own: for a leaf the hinge line at the floor, so a turn about the upright swings it.
- `propBodies(code)`: every body that stands for that code.
- `showProp(name, on)`: shows it or leaves it out.
- `propRoom(name, room)`: the change of room. The body takes the air and the mirror light of the new room and is from then on left out with that room.
- `props()`: the list, for tests.
- showProp and propRoom give false on a page that holds no such body (`?props=0`, a room that is not finished on that setting). A name that no record has stops with the names there are.

### Tools

`--things <name>=1|0|at:x:y:z:turn[:tip:roll]|room:<room>` on `tools/still.mjs` and `tools/measure.mjs`, several split by a comma, done in the order written.

## 3. Readings taken (say if one is wrong)

1. A thing of the night starts LEFT OUT and is shown by the night's rules. This is ruling 4 of mail 207 (written for the copies) read for the bodies as well: no build on origin draws a body and the night's own box at once, and the Film setting, which runs no night, never shows one.
2. The proof things are trial things in a side tree, never committed (as R272).
3. A moved or turned body, and a body that has changed room, is left out with the room it is in, not by the unit reckoned for its first place. A thing of the night gets no unit of its own in the table (25 of 32 units are used; MEASURED: `node pipeline/visible.mjs` writes the table byte for byte).
4. `OWN_THINGS` is my reading of "a list own_things beside own_furniture in a room's record": the room's file says it, `room.py` checks and writes it.

## 4. Proof with two plain things (side tree `wt-r272`, trial files kept in `out/work/p46/`: `trial-loose.py`, `trial.patch`)

- `trial_crate`, from the file of no room, at code N33 in the Restrooms: a crate 0.5 by 0.4 by 0.45 m, wood with two metal bands; 4,208 bytes, 14 quads. Built twice, the same sha256 (44ba244f…).
- `trial_leaf`, from the Restrooms' file, `foot`: 'hinge', at door D22: a leaf 1.36 by 2.05 m, 4.4 cm thick, wood with a push plate and a kick plate on each face; 5,888 bytes, 26 quads. Built twice, the same sha256 (663a329a…).
- `OWN_THINGS = ('D22',)` in the trial Restrooms file: the room built again (37 s) changed its record by `own_things`: ["D22"] and nothing else; the fold (`node pipeline/rooms.mjs`) carried it into `data/rooms.json` with no line of the fold changed.

MEASURED on a live Quest page, one eye's picture with its shadow map (`out/work/p46/proof.log`):

| state | eye in the Restrooms: calls, triangles | eye in the lobby where the Restrooms are behind a wall: calls, left out by the table |
| --- | --- | --- |
| both left out (as loaded) | 73, 225,554 | 61, none shown |
| crate shown | 76, 225,610 | 61, crate left out |
| crate and leaf shown | 79, 225,714 | 61, both left out |
| leaf turned on its hinge | 79 | 61, both left out |
| crate laid on its side | 79 | 61, both left out |
| crate set in the lobby, room not changed | 79 | 61, both left out (it goes with the Restrooms still) |
| crate's room changed to the lobby | 79 | 64, the leaf alone left out; the crate is drawn |
| both left out again | 73, 225,554 | 61 |

- A body of two surfaces costs 3 calls in one eye's picture with one shadow map: 2 in the picture, 1 in the shadow map. For two eyes: 5. Turned, laid or moved it costs the same.
- The change of room built no program: 44 before, 44 after, with the crate drawn before and after (eye in the Restrooms).
- The change of room changes the crate's pixels by up to 4 of 255 with the flashlight on and up to 3 with it off (mean in its box, flashlight off: 2.39, 5.88, 14.62 with the lobby's air against 2.68, 6.13, 14.90 with the Restrooms'): it is small here because the crate stands just outside the door.
- The still with both trial things loaded and left out is pixel for pixel the still of the tree before (3982f31560aac743).
- Stills, capture mode, 1600 by 900 (`out/work/p46/stills.log`): 123 calls left out, 131 with both shown, 131 turned, laid and moved.

Eight wrong inputs stop the build, each with one plain line (`out/work/p46/stops.log`): a room named with `--loose 1`; a part with no surface in its name; a name that is taken; a room the map does not have; no room in the file of no room; a leaf built about its middle; a thing of another room in `OWN_THINGS`; a foot that is not known.

## 5. R220: the court's bytes hold

Built again with the new `room.py` in the side tree (`out/work/p46/hold.log`, `hold-bytes.txt`):

- the court's props (`--room sculpture --props 1`, 2 s), the file of no room with nothing in it (`--loose 1`, 1 s), the Restrooms (37 s), the court (261 s, its full recipe from `data/rooms.json`);
- all 10 files compared with `cmp`: the same, byte for byte (the court's 4 files, the Restrooms' 3, the three props); `git status` showed no change under `public/` or `data/` after any of the four.

## 6. Checks (main tree, 441e786 with the work; `out/work/p46/checks.log`)

- `node pipeline/rooms.mjs --check`: "data/rooms.json is up to date" (again on the tip ae5e65e).
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes, unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: "SMOKE PASS".
- `npm run gate`: 5 PASS lines and one FAIL line, "FAIL  branch  on team/play".
- Three stills before (tree at 441e786) and after (with the work), pixel for pixel the same: Restrooms on Quest 3982f31560aac743 (123 calls), the court's mop bucket on Quest 93c5ca194169dbb7 (85 calls), the court's bust on the desktop setting 71b8aa680baa3b3a (135 calls).
- `npm run measure -- --tier quest`: 23 points, exit 0; most calls 95 at court-west.
- Quest probe: "BUDGET  a frame for two eyes: triangles 454,021 of 1,300,000 under   draw calls 185 of 200 under", most calls 102 at picture 46, "BUILT   programs: 277 at the start, 277 after lap 1, 277 at the end", PASS. The same three numbers as at play-44.

## 7. The two answers asked for

**own_things in the fold.** It takes no line. The fold copies a room's whole record (`index[id] = entry`), so `own_things` rides with it as `own_furniture` does (MEASURED with the trial Restrooms, section 4). What writes it is `room.py`, from `OWN_THINGS` in the room's file: about a dozen lines, in this bundle.

**R288, what else could bring picture 46 down.** The list is MEASURED (`out/work/p46/drawn-46.log`, a still page at the probe's eye: it stands in the lobby at (24.93, 33.78) and looks west into the court, so the court, the lobby, and through doors the Armour hall, the corridor, the Great Hall and the office are all drawn). One eye's picture there: 42 calls for the rooms (court 17, office 6, Armour hall 5, corridor 5, Great Hall 5, lobby 4), 14 for the court's props and casts, 3 grey-box, 4 others; the flashlight's shadow map: 20. The savings are RECKONED from that list, not measured:

1. The court's six plaster figures as one mesh. They never move and wear one material (read from the code of `props.js`: one material a surface a room). 6 calls become 1 in each eye and in the shadow map: about 15 calls for two eyes. They would then be left out together, not one by one.
2. The rooms' small panes and unlit patches as one mesh each for all rooms: the five `case` panes (2 to 46 triangles each) and the four sky, glow and LED patches. About 8 and 6: about 14 calls.
3. A far room seen through a doorway is drawn whole today: four rooms, 21 calls an eye here. A finer table that leaves out the surfaces of such a room that the doorway does not show: up to about 20 calls, UNKNOWN until built; the largest job of the three (the table holds 32 units a cell today).

UNKNOWN: the probe's page draws 102 calls a frame at this picture where my still page draws 83. The 19 between them are things of the running night that my list does not hold; I can list them on the probe's page if you want it.

## 8. What is not good, or not known

- At 194 of 200 there is room for one body of two surfaces in view at the worst picture (5 calls for two eyes), not more. A body of one surface costs 3.
- A body that stands in a doorway is left out when the room it belongs to is not seen, even if the room beside it is. The night's own small things are judged by "the rooms it stands on or beside". If a leaf or a fallen thing is seen to vanish at a door, this is why; the cure is a second room for a body, which I have not built.
- Whether a body rises above its room's ceiling is judged once, for the room it was placed in.
- A body in the hand needs `propRoom` from the caller at each change of room. The first time a surface comes into a room a material is made: no program (MEASURED once, above), a few uniforms.
- No shade lies on the floor under a body (the open item "no baked shade under a shown piece" holds for bodies too). It does cast in the flashlight's shadow map.
- `src/main.js` loads a prop only if every one of its places is in a finished room of that setting. On the Play settings all 14 rooms are finished, so nothing is lost today; a shape of no room with one place in an unfinished room would not load at all.
- The casts can be named too (`francis@plinth1`); moving a cast that has a light copy is not tested.
- The rough rooms' wood on a plain flat thing reads blotchy (pictures 2 to 4): trial things, not a look.
- In picture 3 the laid crate stands against the open leaf: a trial arrangement, nothing checks that two bodies do not meet.
- The README of the rooms (`pipeline/blender/rooms/README.md`) does not name `LOOSE` and `OWN_THINGS`; it is not my file. The words are in the head of `room.py`.
- Not seen on a headset. Every count is SwiftShader's.

## 9. REQUEST lines

REQUEST: the README of the rooms gets two rows, `LOOSE = [...]` and `OWN_THINGS = (...)`, with the words of section 2 above, by whoever keeps that file.

## 10. Needs a ruling

1. Reading 1: a thing of the night starts left out. (Else: shown as loaded, and the night leaves it out.)
2. R288: which of the three, if any, and when. None is started.

## 11. Next

play-47, the copies, now: `src/world/copies.js`, the three kinds and the glazed leaf of mail 208 (a pair of 0.7 m at each of the eight doors, 16 copies, any angle each frame), the count, stills, the five Film hashes.

## Pictures (attached; plain words)

1. `1 restrooms trial things left out.jpg`: the Restrooms as they are today, door D22 open to the lobby. The two trial things are loaded and not shown.
2. `2 restrooms trial crate and door leaf shown.jpg`: the same view with the trial crate on the floor and the trial door leaf shut in the doorway.
3. `3 restrooms leaf turned on its hinge crate laid on its side.jpg`: the leaf swung open about its hinge at the right jamb; the crate laid on its side.
4. `4 restrooms crate moved into the lobby.jpg`: the crate carried through the door and set down in the lobby, lit by the lobby's air.
