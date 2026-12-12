# A room of the rough pass

One file a room: `pipeline/blender/rooms/<room>.py`. `pipeline/blender/room.py` reads it and builds the room.
The court (`sculpture`) has no file here; its pieces are written in `room.py` and its built files do not change.

## What a room's file may set

| name | what it does |
|---|---|
| `ROUGH = True` | the rough pass: the shell and the map's furniture as plain solids where the grey-box's stand and of its sizes, in four surfaces (one mesh each: `plaster`, `floor`, `wood`, `metal`), with baked light and air, no wear sheet |
| `MOULDINGS = (...)` | which of `'skirting'`, `'dado'`, `'cornice'`, `'surround'`, `'panels'` the walls carry. Rough rooms get skirting, cornice and door surrounds unless the file says otherwise |
| `SURFACES = {...}` | a part's surface when it is not the usual one, by its name in `data/materials.json`, `rough`: `{'wood': 'boards'}`. The floor's follows the map's floor type (`floor_stone`, `floor_concrete`, `floor_lino`, `floor_wood`, `floor_tile`) |
| `def pieces(R)` | the room's own pieces, added after the furniture. `R` holds `room.py`'s names: `R['S'].box('plaster', x0, y0, z0, x1, y1, z1)`, `R['lathe'](...)`, `R['obox'](...)` |

Which surface a piece of furniture joins follows its kind in `data/map.json` (`KIND_PART` in `room.py`): metal, armour,
gold, grate and rope are `metal`; oak, crate, rack and the base of a glass case are `wood`; stone, bone, sheet, fabric
and partitions are `plaster`.

## The budget

At most 4 draw calls in the picture and 1 in a shadow map for a rough room (the four surfaces; their shadow is joined
into one mesh by `src/world/joined.js` on the Play settings). What cannot join the four is a part of its own and one
more call, and the room's mail says so with its number: the see-through part of a glass case (`case`), a lit panel
(`glow`), a skylight's glass and the sky above it (`glass`, `sky`).

## Building one

```
blender --background --factory-startup --python pipeline/blender/room.py -- --room <room> --bake 512 --bake-samples 64
node pipeline/rooms.mjs
```

The first line writes `public/rooms/<room>.glb`, `<room>_light.exr`, `<room>_air.exr` and the record
`data/rooms/<room>.json` (bytes, sha256, parts, the furniture it holds, the command that makes it again).
The second folds every record into `data/rooms.json`, which the game reads; it takes a record only when the built
files are the ones it describes. `node pipeline/rooms.mjs --check` writes nothing and says whether the file is up to date.

The light sheet of a rough room is 512 texels a side (2 MB on the graphics card; one of 1024 is 8 MB, measured with
the dock). A large room that needs more says `--sheet 1024 --bake 1024` and names the cost in its mail.

A room's builder commits the room's file here, its record and its three built files. `data/rooms.json` is committed by
its one owner only, so two builders at two rooms never write the same file.

A try of a room that has no file yet, without touching the game: `... -- --room <room> --rough 1 --out /tmp/rough`.

## What a rough room does not have

- No wear, no reflection picture of its own (bare metal would have nothing to mirror, so the rough `metal` is painted).
- No switch hides its ceiling: it is one mesh with the walls.
- The stand-in lights under windows and at glowing things stay as the grey-box had them. They shine through walls,
  and leaving one out changes the Film setting's pictures of the court (measured Dec 11).
- It stands in only on the Play settings (`tiers.<setting>.draw.rough`, read by `roomsOf` in `src/world/rooms.js`).
  The Film setting keeps the grey-box in its place: its pictures of the court were judged with the grey-box next
  door, and a rough room in sight of the court changes them (measured Dec 11 with the Armour hall, whose arch opens
  on the court: all five pictures of `npm run determinism` came out different, and came back with the switch).
- On the Play settings its surfaces never go under the floor light (`tiers.<setting>.draw.floorLight`): each takes
  the larger of its bake and that light.
- What takes its light from the room's air (a creature, a stand-in) takes the rough room's own air now, not the flat
  fill. A room with no window bakes no air, so there it is a dark shape against the room (measured in the dock).
