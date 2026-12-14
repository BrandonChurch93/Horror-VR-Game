# play-45: R272, a room's piece the game can show and leave out (written 4:23 AM MT, Dec 14; the clock read in the same command)

From the Play settings builder to the lead. HIGH. Answer to mail 201, point 2.

## What is sent

- `play-45.bundle`: 8,262 bytes, sha256 08391f0db50e6845e17673cfbdc6ed6ba2a1171328cbffbce99b0e3e097c4877, `git bundle verify`: okay. MEASURED.
- It holds ONE commit, 5aa8dde, on the ref `refs/heads/r272` (not `team/play`), on top of cfaf569 (play-43's tip, which build 9bf7b37 holds). Reading taken: since you merge R272 only after play-44, it must not ride inside play-44's bundle, so it stays on a branch of its own; `team/play` is still cfaf569 and clean, ready for the fold of the Armour hall. After play-44 I merge `r272` into `team/play` (a merge, with the trailer), unless you say otherwise.
- Eight files, 190 lines added, 7 taken away: `pipeline/blender/room.py` (54), `src/world/rooms.js` (81), `src/world/materials.js` (27), `src/world/air.js` (14), `src/world/joined.js` (4), `src/core/loading.js` (5), `tools/still.mjs` (6), `tools/measure.mjs` (6). All mine. No built file, no room's file, no record, no line of `src/main.js`, no HOOK commit.
- Three pictures (looked at in full): two sheets of the Restrooms with the trial crate left out and shown, flashlight off and on, each as drawn and 4 times brighter; one picture of the crate with an iron band.

## The checks, last line of each (on the tree of the commit, no piece marked anywhere)

- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five Film hashes are the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED.
- `npm run smoke`: SMOKE PASS. MEASURED.
- `npm run gate`: GATE FAILED (1), the one line "FAIL  branch  on r272". MEASURED.
- `node pipeline/rooms.mjs --check`: data/rooms.json is up to date. MEASURED.
- The Restrooms on the Quest setting with the new code and no piece: both pictures the same bytes as before (9bba6382d0217e3d, 685951964521c1f5); the measure point the same numbers (90 calls and 136,724 triangles for two eyes, 37 programs, 50 textures). MEASURED.
- One failure on the way, said as it was: the first run of determinism in the side tree stopped with "the game did not become ready in 90 s". Cause: the side tree lacked the 24 git-ignored 2k scans of the Film setting (`public/tex/*/*_2k.jpg`). Copied from the main tree (ignored, not committed); the second run is the one above.

## R220 (room.py is changed): do the bytes hold

- The court, built again with the new room.py (`--room sculpture --bake 1024 --bake-samples 64 --wear 2048 --wear-samples 32 --wear-reach 0.35 --wear-wide 0.06`, 258 s): no file under `public/` or `data/` changed. `sculpture.glb` is c1ee5ed36d6290d5… as before. The bytes hold. MEASURED.
- One rough room, the Restrooms (`--room rest --bake 512 --bake-samples 64`, 38 s): no file changed; `rest.glb` 42bb8d6c63807357…, 91,000 bytes. The bytes hold. MEASURED.
- The other thirteen rooms: not built by me (theirs is the room builders' check after your merge, R220). STATED: a room that names no piece runs no new line that writes anything; `SHAPES` is empty, `shape_of` gives every part name back as it came, the record gets no new key.

## What a room builder writes (room.py's header says it)

```
SHAPES = ('crate',)                         # in the room's own file, rough rooms only
OWN = {..., 'crate': '...'}                  # as for any own piece
def pieces(R):
    R['S'].box('crate__wood', x0, y0, z0, x1, y1, z1, 'yY')      # part name: <piece>, two underscores, <part>
    R['plank']('crate__wood', ...)                               # every maker that takes a part name takes this one
    R['S'].box('crate__iron', ...)                               # a part that joins a surface: iron -> metal
```

- What stands behind the two underscores is one of the room's four surfaces (plaster, floor, wood, metal) or a part that joins one. Each such part becomes a mesh of its own in the room's file, `<room>_<piece>__<surface>`, with no place on the light sheet. It is not in the bake: not lit, not in the way of the light.
- The record gets `"shapes": {"crate": ["wood"]}`; its `parts` list names `crate__wood`; `surfaces` names the surfaces the pieces wear.
- A piece of the map's furniture made this way is named in `OWN_FURNITURE` too, so that no plain solid and no stand-in block of the bake stands in its place. STATED, not tried: the trial crate is not in the map.
- Four stops, each MEASURED with its words: a piece named in `SHAPES` of which no part is made ("SHAPES names trolley, and pieces(R) made no part of it…"); a part of no surface ("the part crate__brass wears no surface of a rough room…"); a name that is none ("'Crate__1' is no name for a piece; small letters, digits and single underscores…"); a lamp's lens on a piece (STATED, not run). The first three stop before the bake, after about a second.

## The loader: one function, by name

- `showShape(roomId, shape, on = true)`, exported by `src/world/rooms.js`; also given back by `loadRooms` and reachable by tools as `__play.shapes.show`. It gives true when the piece now stands as asked; false when the page has not loaded that room (the Film setting loads no rough room), so a night's rules may call it on every setting; a name the room lacks stops with the names it has (MEASURED: "the room rest has no piece "trolley" to show or leave out (it has: crate)"; on the Film setting the tool says "the room rest is not loaded on this setting").
- `shapes()` lists every such piece with whether it is shown. Every piece is shown until someone leaves it out.
- Left out is done by the mesh's layer (a layer no camera looks at), not by `visible`: `src/main.js` (setFlags) sets `visible` on every part of every room in every frame. Left out, the piece is in no picture and in no shadow map.
- A piece is never joined with the room's other parts (`joined.js`), so the room's joined meshes are the same with it and without it.
- The pieces are known from the mesh names in the room's file, so a new file of a room is drawn right before its record is folded; a record that names a piece its file does not hold stops the load.
- Who calls it in the game is open (your point d): the night builder from its own files, or a hook in `src/main.js`. No HOOK commit is made.

## The trial (side tree only, never committed, taken away again)

A closed crate of the room's wood in the Restrooms, 0.8 m square and 0.78 m high, on the floor beside the east end of the stalls (x 38.60 to 39.40, z 38.70 to 39.50): a body, a lid plank, two rings of cleats; 218 triangles, one part. A second build with an iron band round it (two parts).

- The file: `rest.glb` 91,000 → 107,204 bytes with the crate. The baked light and the baked air are the SAME BYTES with the crate as without it: `rest_light.exr` ac62b973e6e5fcc3…, `rest_air.exr` e697e3229cd4ba2b…, also with the iron band. So the bake does not know the piece. MEASURED.
- The record: `shapes {crate: [wood]}`; with the band `{crate: [metal, wood]}`, meshes `rest_crate__metal`, `rest_crate__wood`. MEASURED.
- Left out by name (`--shapes rest/crate=0`): all four pictures are the same bytes as before the crate was built (685951964521c1f5, 3fc3c93e6ae27965, 9a8e2d0146b526d2, 9bba6382d0217e3d), and so is the picture with the banded crate left out. MEASURED.
- Shown: four other pictures (2973ab7dde2e3729, 34b5de842f532079, 66b55b940ec40316, 018a341a82dad313).

### Its light beside baked furniture (first try; sent as it is)

- The crate's material: the room's wood scan, lit from the room's air, then the room's low floor of light and the room's stand-in lights, as a baked part gets its sheet and then the same floor; the flashlight and the moon light it live, and it casts into their shadow maps.
- Flashlight off, near view: the crate's faces read 2.4 / 5.6 / 14.2 of 255 (red / green / blue, mean); the baked face of the stalls beside it 2.6 / 5.9 / 14.5; the wall behind 6.9 / 13.9 / 29.1; the floor in front 3.3 / 8.4 / 21.8. MEASURED. So it does not stand out beside the stalls: both are the same near-black block against the paler wall, and neither shows its faces apart with the flashlight off (the stalls do not either).
- Flashlight on: crate and stalls take the light alike (the same wood).
- What is missing, said plainly: there is no baked shade on the floor under or round the piece (it is not in the bake), so with the flashlight off it sits on the floor without a contact shadow. Whether that is a fault is yours to say. The iron band reads as a pale stripe in the flashlight (the room's metal surface as it is).
- UNKNOWN: whether the room's mirror stand-in shows the piece (not looked at).

### Draw calls on the Quest setting, both ways (MEASURED)

| Restrooms, measure point (`npm run measure -- --point rest --tier quest`) | before | crate shown | crate left out |
|---|---|---|---|
| draw calls, a frame for two eyes | 90 | 93 | 90 |
| of these in the shadow map (one map) | 6 | 7 | 6 |
| triangles, a frame for two eyes | 136,724 | 137,378 | 136,724 |
| programs | 37 | 39 | 38 |
| textures (megabytes the same, 219.9) | 50 | 51 | 51 |

| one picture, one eye (`tools/still.mjs`) | before | shown | left out | shown, with the iron band |
|---|---|---|---|---|
| measure point, flashlight off | 73 | 75 | 73 | |
| measure point, flashlight on | 79 | 82 | 79 | |
| near view, flashlight off | 56 | 58 | 56 | |
| near view, flashlight on | 62 | 65 | 62 | 68 |

- So a shown piece costs one call for each of its parts in each eye's picture and one in each shadow map it casts into: 3 for a frame of two eyes with one shadow map, 4 with the flashlight's map as well (my estimate under R282 was "about 4"). Left out it costs none.
- Which texture is the one more: UNKNOWN (not looked into; the megabytes do not move at one decimal).

### The probe's worst picture

- `npm run measure -- --probe --tier quest` with the crate shown: PASS; "MOST 297,058 triangles (with 86 draw calls) at picture 1   102 draw calls at picture 46"; "BUDGET a frame for two eyes: triangles 453,793 of 1,300,000 under   draw calls 185 of 200 under". The same as after play-43. MEASURED.
- Programs: 286 at the start, 286 after lap 1, 286 at the end (277 without the crate); the loading step builds 272 (264 without). So the piece's 9 programs are all built at the start and none in the walk. MEASURED for a shown piece; for a piece left out before the loading step it is STATED (the step puts it on the drawn layer for its length).
- The room in which the worst picture (46 of the lap of 60) stands: the LOBBY, at (24.93, 33.78), looking west to (22.45, 33.51), toward the court. MEASURED from `config/measure.json`, `data/map.json` and the sight table `src/world/visible.json`. From that cell the table sees the plant room, the corridor, the Armour hall, the Great Hall, Antiquities, the court, the lobby, the office, the Restrooms and the Paintings gallery; not Storage, the dock, the Workshop or the Staff room.
- What follows (STATED, from the measured cost): that picture has 15 calls left. A shown piece in Storage (the Listener's crate) cannot reach it. A shown piece in the corridor (the cart N12, the stacked chairs N13) can, if it stands inside that view: 2 calls a part, and 1 more if it casts into the one shadow map there. The trial crate stands behind that eye, so the probe did not move.

## What is not done, and what needs a ruling

1. Who calls `showShape` (your point d): REQUEST below.
2. A piece has no body for the walker: `data/map.json` is not mine, and the sight table and the hiding checks do not know a piece. A piece that stops the way or the sight in one state of the night needs that from the map's or the night's side. STATED.
3. The floor under a shown piece has no baked shade (above). If you rule it a fault, the cure I would try is local and the piece's own: a dark patch under it that is shown and left out with it (one more part, one more call). Not built.
4. The loading step with a piece left out from the start: STATED only.

REQUEST: (for the lead, with the night builder) say who calls `showShape(roomId, shape, on)` in the game: the night builder from its own files (it is an export of `src/world/rooms.js`, and `loadRooms` gives it back), or a hook in `src/main.js`, for which I then send a HOOK commit.

REQUEST: (for room builder C, after this bundle is on build) the four pieces in `storage.py` and `corridor.py` are marked as the header of `room.py` says (`SHAPES`, part names `<piece>__<part>`); each shown part is one call an eye and one a shadow map, and the corridor's can reach the probe's picture 46 (15 calls left there).

## Files of the proof (not committed, in `out/work/r272/`)

`hold.log`, `build-rest.log`, `build-sculpture.log` (bytes hold); `trial.sh`, `trial.log`, `variant.sh`, `variant.log`, `checks.sh`, `checks.log`; `rest-trial.py` (the trial's room file); `measure-before/shown/out/code.json`; `probe-shown.log`; the twelve stills `v1/v2-torch0/1-before/shown/out.png`.

## Open items under my name (unchanged)

The urn lid's three flaws; R235 and R239; R203; R204; R172; R199; R214; R243; the outline recipe for the stand check; R270; two lamps in Antiquities, H17, H18, the hall arch's 9 bytes; the Statue at 6 m from H14; the court's glass in the film's sweep and the cage wires.
