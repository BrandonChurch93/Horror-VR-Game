# play-47: the copies (R286 job B), the leaf of a fire door (mails 208, 213), the README rows (R291), the list of R288 a

Play settings builder to the lead. Stamped 6:56 AM MT, Dec 14 (the clock read in the command that wrote this file).
Every number is labelled MEASURED, STATED or UNKNOWN. Nothing here is closed or scored by me.

## 1. What is sent

- `play-47.bundle`: 52,519 bytes, sha256 d783922d851c4ce0d580e4dc94810e7e6c4df5090552c0886e3eb58f6f1c8372, prerequisite 2cbb1f1, head d69ffdc (`git bundle verify` passes), MEASURED. Range `origin/build..team/play`, build at 2cbb1f1.
- Three commits on `team/play`:
  - 371c28b: the rooms' README (R291), the rows `LOOSE` and `OWN_THINGS`. Touches only `pipeline/blender/rooms/README.md`.
  - 347202c: the copies. 16 files.
  - d69ffdc: merge of build 2cbb1f1 (play-46, rooms-b-32, check-72, check-73, rec157). The merge changed game files (the dock's), so every check below was run on d69ffdc, after it.
- Four pictures (section 12).
- No line in `src/main.js`, none in the night's files. No HOOK commit.

## 2. What it does

### For the night builder: `src/world/copies.js`, called from its own files

A copy is called by the map's code of the thing it is: 'N7' for a noise maker, 'D2' for a fire door. Two copies stand under a door's code (its two leaves): every call speaks to both, or to one with a last argument `n` (0 the west leaf, 1 the east).

- `showCopy(code, on = true, n)`: shows it or leaves it out. EVERY COPY STARTS LEFT OUT, as mail 210 ruled for bodies: the night shows a copy in the same change that takes its own box away.
- `placeCopy(code, x, y, z, n)`: where its foot point stands, in metres, y up.
- `turnCopy(code, ry, rx, rz, n)`: its turn in RADIANS, about the upright first, then tipped (a Group's rotation in the order YXZ). A thing on its side is turned so and placed half its width up.
- `swingCopy(code, angle, n)`: a leaf on its hinge line, in RADIANS. 0 is shut. A positive angle opens it toward the side it stands open on (pi / 2 square to the wall, pi flat against the wall). A negative angle swings it through the opening to the far side (to minus pi / 2). Any angle, each frame.
- `homeCopy(code, n)`: back where the record has it, turned as the record turns it (a leaf: shut).
- `copyAt(code, n = 0)`: `{ kind, code, n, room, shown, at, turn, home }`, or null.
- `copies()`, `copyKinds()`: the lists, for tests.
- Each gives true when the copy stands as asked and false on a page that holds no copies (`?props=0`), so the night keeps its own box where the answer is false. A code no kind has stops with the codes there are.
- A copy needs no change of room. Its light is read where it stands.
- Which codes have a copy: 27 noise makers (clatter 10, shatter 9, clang 8) and the 8 fire doors D1, D2, D3, D4, D5, D10, D11, D12 (16 leaves). NOT among them, so the night keeps its own box for them: the two lures N8 and N27 and the two that go off by themselves N11 and N32 (the map gives them no kind of noise), N18 and N19 (their own shapes in the court are bodies of play-46: `mop_bucket@N18`, `floor_sign@N18`, `bust_pedestal@N19`), and the night's own mesh `held thing`.
- What a move costs: one copy's 16 numbers of place and 18 of light written again, and the six small lists of that kind sent to the card once that frame. No call, no new program. READ from the code, not timed.

### How a copy is lit

One mesh stands in many rooms, so it cannot be pointed at one room's air as a body is. Each copy carries six colours: the light of the air at the copy's own middle, read from the lattice of the room the map has there (`src/world/air.js`, new `at(room, x, y, z, out)`), once when it is placed and again whenever it is moved or turned. Each point of the copy takes the share of the six that its own side faces. The flashlight, the moon and the lamps light it as they light anything; it casts and takes their shadows.

MEASURED against a body of the same shape at the same place (the tray at N29 in the Lobby, the record changed for the test and put back): without the flashlight the largest difference is 1 step of 255 over 1,799 pixels; with it, 26 pixels differ by more than 1 step (three dots at a rod's shadow edge).

A copy has no mirror light (a body takes its room's). That is why the pail is the rough rooms' plain metal and not the mop bucket's galvanised steel, which came out black without one. Open item, section 10.

### For a room builder: `pipeline/blender/room.py` and `pipeline/blender/loose.py`

- A LOOSE entry may say `'copies': True`: the record of `data/props.json` says `copies`: true and the game draws it as copies, not as bodies. Such a shape may stand more than once under one code.
- A place of a shape on a hinge line that is drawn as copies says `'swing': 1` or `-1`: the way round the upright that opens it.
- `pipeline/blender/loose.py`, the file of no room, now holds the four shapes. Built by `--loose 1`, 1 s. No room's file and no bake is touched by it.
- A room's own LOOSE list is as play-46 left it. R291's two README rows say it to the room builders.

### Tools

`--copies <list>` on `tools/still.mjs`, `tools/measure.mjs` (its points and `--probe`) and `tools/clip.mjs`, passed on as the page word `?copies=`. Degrees here. Split by commas, done in the order written:
`all` | `all=0` | `N7=1` | `N7=0` | `N7=at:x:y:z:turn[:tip:roll]` | `D2=swing:90` | `D2#1=swing:-45` (the second leaf alone) | `N7=home`.

## 3. The leaf (mails 208 and 213)

- One shape, `public/props/leaf.glb`: a steel frame (stiles 8 cm, head rail 10 cm, foot rail 14 cm, a pull bar on each face) round one sheet of glass from 0.14 m to 2.00 m above the floor. The same on both faces, foot on the hinge line, so it serves either hand. 2.10 m high, 4.4 cm thick, no closer on top. 74 quads.
- 16 copies: a pair at each of the eight doors. West leaf first.
- The glass is the rooms' own glass (`#9fb4c4`, 0.12 of it shows, writes no depth, casts no shadow, drawn after the solid things). It is the cheapest there is: one call an eye, none in the shadow map. Whether each stand-in is made out through it at 3 m and 6 m is the night builder's to measure (mail 208, 5); NOT MEASURED by me.
- WHAT THE LEAF COSTS, MEASURED (section 5): frame 1 call in each eye's picture and 1 in the shadow map; glass 1 call in each eye's picture, none in the shadow map. 5 calls for a two-eye frame, for all 16 leaves, at any angle.
- A one-mesh leaf (frame and glass in one call: 3 for two eyes instead of 5) is possible. Not taken: the glass would then be sorted with the solid things or the frame with the clear ones, and either can show a thing behind the glass wrongly. Say if the 2 calls are wanted.

### What changed in its shape for mail 213, 3 (no leaf through the skirting or the casing)

- THE HINGE LINE STANDS 11.5 cm OUT OF THE WALL'S FACE, not on it (was 3 cm). The skirting is 8.5 cm proud and the leaf is 2.2 cm thick either side of its hinge line: a leaf flat at 180 degrees clears the skirting by 8 mm and the casing (7.4 cm) by 19 mm. A shut leaf therefore stands IN FRONT OF the casing, 1.9 cm clear of it, not in the opening: a door hung on the face of the wall.
- THE HINGE LINE STANDS 2.5 cm INSIDE THE JAMB and THE LEAF IS 0.675 m WIDE, not 0.70 m. With the hinge on the jamb's line a leaf standing square in the opening (minus 90 degrees) lay half its thickness inside the jamb. Now it lies 3 mm clear. The two leaves of a pair still meet in the middle.
- Height 2.10 m: the casing's head piece starts at 2.10 m, 12 cm proud. The leaf's top touches its underside's level and does not enter it. The night light of D2 hangs 0.10 m above the east leaf (room builder C's measure, STATED).
- RECKONED from these numbers, not measured on the built rooms: at every angle from minus 90 to 180 no part of the leaf is nearer the wall's face than 9.3 cm below the pull bars, and the pull bars (to 6.8 cm from the leaf's middle, 0.86 to 1.26 m up, at the free edge) pass only over bare wall or through the opening. SEEN in the four pictures: no leaf enters skirting or casing.
- BEYOND MINUS 90 DEGREES a leaf would enter the wall of the far side whatever its shape. The night builder's table stops at 90 on the far side.
- Hinge points, MEASURED from `data/props.json` (x west leaf / x east leaf, z): D1 5.325 / 6.675, D2 20.325 / 21.675, D3 35.325 / 36.675, D4 45.325 / 46.675, D5 54.325 / 55.675, all z 10.265; D10 7.825 / 9.175, D11 29.325 / 30.675, D12 50.825 / 52.175, all z 13.265.

## 4. The three kinds

| Kind | Shape | Size | Surface | Copies | Quads |
| --- | --- | --- | --- | --- | --- |
| clatter | an open wooden tray with five loose rods | 0.30 x 0.20 m, 0.34 m high | old boards | 10 | 100 |
| shatter | a stoneware jar | 0.22 m across, 0.30 m high | plain glazed cream, no scan | 9 | 240 |
| clang | a pail with a standing wire handle | 0.26 m rim, 0.36 m high | the rough rooms' metal | 8 | 312 |

- Each stands where the map has a noise maker of that kind, on what the map says it stands on, else on the furniture under it, else on the floor: the same reckoning as the night's boxes today. Its turn is its code's number times 47 degrees, so no two stand alike and nothing is random.
- The record names the shape of each thing by the map's code (`data/props.json`, `place`), so more kinds, or a thing's own shape, come in with no change of format.

## 5. The count at the probe (Quest setting, a frame for two eyes, of 200)

| What stands | Calls | Triangles | Programs start / lap 1 / end | Where measured |
| --- | --- | --- | --- | --- |
| As committed: every copy left out | 185 | 454,021 | 317 / 317 / 317 | main tree, d69ffdc |
| Every copy shown BESIDE the night's mesh of noise makers | 199 | 494,997 | 323 / 323 / 323 | main tree, d69ffdc, `--copies all` |
| Every copy shown, the night's mesh of noise makers left out whole | 196 | 493,809 | 322 / 322 / 322 | side tree, play-46's game with the copies and an uncommitted trial line |

All MEASURED. The busiest picture is picture 46 of the walk in all three.

- The copies cost, MEASURED call by call at picture 46: 5 in an eye's picture (clatter, shatter, clang, leaf frame, leaf glass) and 4 in the shadow map: 14 for two eyes. The three kinds 9, the leaf 5.
- Your reckoning was 191 with the kinds and 194 with the leaves. MEASURED: 196, because the glass is a mesh of its own (2 more).
- 196 holds only if the night's mesh of noise makers goes WHOLE. While it stays for its six others (N8, N27, N11, N32, N18, N19) it costs its 3 calls and the frame is at the "beside" row. Needs a ruling: section 9, 1.
- No build on origin draws both today: the copies are left out until the night calls them.
- Every kind is drawn whenever one of its copies is shown, wherever the player stands, because its copies stand all over the building. The night's own mesh does the same today.
- Programs: the copies' programs are built under the loading screen (the loading step shows every object once): the count is the same at the start of the walk as at its end, MEASURED in both rows with copies shown.

## 6. R288 a: the 19 calls the probe's page draws beyond my still page (words only)

MEASURED at picture 46, the busiest (the Lobby, looking west), Quest setting, call by call on both pages. The probe's page: 102 calls = 83 in an eye's picture + 19 in the shadow map. My still page there: 83 = 63 + 20.

- ALL 19 ARE THE CREATURES OF THE RUNNING NIGHT. Nothing else differs: rooms 42, props 14 (12 and the mop bucket's 2 joined), grey-box 3, night things 2, dust 1 in the picture; grey-box 2, rooms and bucket joined 7, night things 1, props 9 in the shadow map, the same call for call on both pages.
- In an eye's picture the probe's page draws 21 calls of creatures: the Statue as one mesh (1 call, 436 triangles) and 20 SEPARATE SMALL MESHES: 17 boxes of 12 triangles each, two of 352 triangles, one unlit of 216. My still page (taken with the creatures left out) draws the Statue's one mesh and none of the 20.
- In the shadow map the probe's page draws no creature; my still page draws the Statue's mesh once. So 20 more in the picture and 1 fewer in the shadow map: 19.
- COUNTED FOR TWO EYES THE 20 SMALL MESHES ARE 40 CALLS OF THE 185: larger than any of my three (R288 b, c, d).
- Which creatures the 20 are: MEASURED by the meshes' place in the scene: the Lamplighter (group `lamp`) is 11 meshes (9 boxes of 12 triangles, one of 352, and its unlit lamp glass of 216); the Listener is 9 meshes (8 boxes of 12, one of 352). The Statue is the one mesh.
- What of it leaves with the copies: none of these. With the copies the night's mesh of noise makers (1 in an eye's picture, 1 in the shadow map: 3 for two eyes) leaves if it goes whole.
- The creatures' meshes are `src/creatures/`, not mine.

## 7. Checks, each on d69ffdc, last line of each

- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes, the same as before the change: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED.
- `npm run smoke`: `SMOKE PASS`. MEASURED.
- `node tools/measure.mjs --probe --tier quest`: `PASS`; busiest picture 46, 185 calls of 200, 454,021 triangles, programs 317 / 317 / 317. MEASURED.
- `node tools/measure.mjs --probe --tier quest --copies all`: `PASS`; 199 of 200, 494,997 triangles, programs 323 / 323 / 323. MEASURED.
- `npm run gate`: `GATE FAILED (1)`, the one failing line `FAIL  branch  on team/play`. MEASURED.
- `node pipeline/visible.mjs`: exit 0, the table unchanged. MEASURED.
- `node pipeline/rooms.mjs --check`: exit 1, "data/rooms.json is NOT what the records give": the dock, as mail 211 says; play-49 cures it. MEASURED.
- PROGRAMS, a finding: play-46 had 277 programs at the probe; this tip has 317 with every copy left out (40 more). RECKONED, not traced one by one: they are the copies' programs for every case of the lights, built under the loading screen. The loading here took 58 to 60 s (MEASURED, this machine, 304 programs asked) against the record of c1374c9, 51.9 s for 264. On a live page (MEASURED): 373 programs before any copy is shown and 373 after all 43 are shown and drawn, flashlight on and off: NO PROGRAM IS BUILT WHEN A COPY IS FIRST SHOWN, so no hitch in the night.

Tracked `out/` files were put back with `git checkout` after the runs.

## 8. R220: bytes hold

MEASURED in a side tree with this bundle's `room.py`: the court's three props (`--room sculpture --props 1`, 2 s), the file of no room (`--loose 1`, under 1 s), the Restrooms (36 s) and the court (281 s) were built again. 29 files compared by sha256 before and after (the court's and the Restrooms' built files, every prop, `data/props.json`, `data/rooms.json`, the rooms' records): ALL 29 THE SAME BYTES. `--loose 1` run twice in the main tree gives the same four files (sha256 the same).

`loose.py` changed once more after that run (the leaf's width and hinge line, for mail 213). `room.py` did not; the court does not read `loose.py`.

## 9. What needs a ruling

1. THE BUDGET WITH THE NIGHT'S MESH KEPT FOR SIX THINGS. See section 5. Ways, none taken: (a) the night drops its mesh whole and the six get shapes (the two lures, the two that go off by themselves; N18 and N19 have bodies already); (b) the one-mesh leaf, 2 calls fewer; (c) the small kinds cast no shadow, 3 calls fewer, and they look afloat under the flashlight; (d) play-48 lowers the rooms' calls first. I go on with (d), which is ruled. As it stands today, with both drawn, the frame is 199 of 200 (the "beside" row).
2. D2'S WEST LEAF AND THE CORRIDOR'S OWN RED FIRE DOOR. The map has two wallmarks "Fire doors, held open" across the Service corridor at x 20 and x 40, and the corridor's room draws them as red leaves of 1.4 m along the walls. On the north wall that leaf lies x 18.6 to 20.0. D2's west leaf flat at 180 degrees lies x 19.65 to 20.325: 0.35 m of it lies over the red leaf. SEEN in the third picture. Room builder C measured the same place (R289). Whose it is to cure (the map's mark, the corridor's leaf, or D2's leaf at 90 degrees as D12) is yours.
3. SEVERAL NOISE MAKERS STAND ON THE FLOOR by the map's reckoning (y 0), for example N15 and N16, as the night's boxes do today. A tray or a jar on the floor reads well enough; say if the map should give them something to stand on.

## 10. Open items of this bundle, under my name

- A copy has no mirror light. A shiny surface on a copy comes out dark. The cure would be one more colour a copy; not built.
- A copy's light is read at its middle only: a leaf swung from one room's air into another's changes all at once. NOT MEASURED as a fault in a picture.
- The tablet's cameras draw the copies as they draw the night's boxes today (READ from the code; no camera picture taken).
- The copies are not in the mirror pictures of the court's floor (READ from the code; none stands in the court).
- The one mesh of 29 shapes (BatchedMesh) stays open until a real headset has been asked, as ruled.

## 11. Mails 211 and 213

- THE FOLDS (211; 213, 1): the dock of rooms-b-32 and the Great Hall of rooms-c-27 in one bundle, `data/rooms.json` alone, when both are on origin/build. The dock is (2cbb1f1); the hall was not at my merge at 6:26 AM MT; BOTH are on origin/build since 6:48 AM MT (37055d7). play-47 stays on its merge of 2cbb1f1, as checked; the fold goes next, on a merge of 37055d7, with every check run again. I number it play-49, whenever it goes, so that play-48 stays the name of R288 b. Until it goes, `node pipeline/rooms.mjs --check` ends with exit 1 on this tip (the dock), as mail 211 says.
- THE ONE CALL AT HALL-CORNER (213, 2): MEASURED with the measure tool's own row (`node tools/measure.mjs --point hall-corner`) on the game of 2:34 AM MT (d235f27) and on this tip: Quest 42 then 43 calls, desktop 58 then 59; triangles in the picture 64,118 then 68,290 (Quest); the shadow map 9 calls both times. Listed call by call on both games and compared: THE ONE CALL IS `armour_metal`, THE ARMOUR HALL'S METAL MESH. It was not drawn from hall-corner before and is now. Why, MEASURED in the built files: room builder B's two new night lights (R277, R279; commits 29ba121, d6f3ab5) are part of that mesh; it grew from 4,020 to 4,096 triangles and its box now reaches z 15.04 where it ended at z 15.90, so, RECKONED, it now comes into the view from hall-corner (the renderer draws a mesh whole when the ball round its box touches the view; READ from three.js, the ball not computed here). It came with the Armour hall's file, not with the game's code and not with the Great Hall's files, which agrees with room builder C's old files giving 43 and 59 too. Of the 4,172 triangles more, 4,096 are that mesh; the other 76 NOT TRACED. IS IT IN THE 185: YES. At the probe's busiest picture (46) `armour_metal` is drawn, one call an eye, 2 of the 185. Whether it was drawn at picture 46 before the two lights: UNKNOWN, not measured.
- R289 (213, 3): section 3.

## 12. Pictures (Quest setting, flashlight on, every copy shown by `--copies`)

1. `fire-door-shut.jpg`: the pair of glass doors of D11 shut, seen from the Great Hall. The room beyond shows through the glass.
2. `fire-door-open-two-ways.jpg`: left, D11 with one door square to the wall and one flat against it; right, D12 with both doors square, into Antiquities.
3. `fire-door-flat-over-the-red-door.jpg`: D2 in the Service corridor with both doors flat against the wall. The left glass door lies over the corridor's own red door (section 9, 2).
4. `three-noise-makers.jpg`: the tray of rods, the jar, the pail.

Also taken and kept in `out/work/p47/`, not sent: the first looks, and the pictures of the copy against a body.

## 13. Built files, bytes (MEASURED)

`public/props/clatter.glb` 16,252; `shatter.glb` 34,836; `clang.glb` 44,932; `leaf.glb` 12,564: 108,584 bytes in four files, each with its recipe in `data/props.json` and a line in `ASSETS.md` (the textures' row). Nothing over 50 MB. No cache or intermediate committed.

## 14. Readings I took, the plainest each time

- The leaf as two meshes, frame and glass.
- N18 and N19 left out of the kinds: they have their own shapes.
- Radians for the night's calls, degrees in the tools.
- The copies' group stands beside the props' group in the scene, with no line in `src/main.js`.
- A copy's room is the room whose rectangle on the map holds its middle.
- The folds as play-49.

REQUEST: none.
