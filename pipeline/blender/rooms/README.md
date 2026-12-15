# A room of the rough pass

One file a room: `pipeline/blender/rooms/<room>.py`. `pipeline/blender/room.py` reads it and builds the room.
The court (`sculpture`) has no file here; its pieces are written in `room.py` and its built files do not change.

## What a room's file may set

| name | what it does |
|---|---|
| `ROUGH = True` | the rough pass: the shell and the map's furniture as plain solids where the grey-box's stand and of its sizes, in four surfaces (one mesh each: `plaster`, `floor`, `wood`, `metal`), with baked light and air, no wear sheet |
| `MOULDINGS = (...)` | which of `'skirting'`, `'dado'`, `'cornice'`, `'surround'`, `'panels'` the walls carry. Rough rooms get skirting, cornice and door surrounds unless the file says otherwise |
| `SURFACES = {...}` | a part's surface when it is not the usual one, by its name in `data/materials.json`, `rough`: `{'wood': 'boards'}`. The floor's follows the map's floor type (`floor_stone`, `floor_concrete`, `floor_lino`, `floor_wood`, `floor_tile`) |
| `PARTS = {...}` | a part that joins another in this room, so that the two are one mesh and one picture call (request R108): `{'iron': 'wood', 'glass': 'case'}`. The joined part takes the surface of the part it joins, in the bake and in the game: iron bars joined to `wood` wear the room's wood, a roof's glass joined to `case` is drawn as the cases' glass (a little denser: 0.22 against 0.12, `src/world/rooms.js`). A part may join only a part that joins no other; the builder stops otherwise. The room's record says `joined` |
| `OWN_FURNITURE = (...)` | ids of the map's furniture of this room that the room's file shapes itself (requests R160, R163): `OWN_FURNITURE = ('trunk',)`. The builder leaves the plain solid of each out and still lists it in `built`; the room's `pieces(R)` makes it. See "A piece of furniture with a shape of its own" |
| `LAMP_WALLS = (...)` | ids out of `OWN_FURNITURE` whose standing faces still count as a wall for a lamp (request R310): `LAMP_WALLS = ('tomb3',)`. A lamp with no wall of the room near enough hangs its fitting on the nearest standing face of a plain rectangular piece; a piece the room's file shapes itself is left out there unless it is named here. The face is the one of the map's outline, so the file keeps its piece plain and to that outline where the lamp hangs. A room that does not set it builds as before. The builder stops at an id that is not in `OWN_FURNITURE` or is no rectangle in the map. The record says the list (`lamp_walls`) when it is set |
| `def pieces(R)` | the room's own pieces, added after the furniture. `R` holds `room.py`'s names: `R['S'].box('plaster', x0, y0, z0, x1, y1, z1)`, `R['lathe'](...)`, `R['obox'](...)` |
| `OWN = {...}` | what the room's own pieces are, a name for each and a word for what it is (request R170): `OWN = {'wolves': 'stand-in', 'globe': 'rough'}`. It is written into the room's record as it stands (`own` in `data/rooms/<room>.json`, and in `data/rooms.json` once folded). Nothing in the builder or the game reads it and no built file changes; it needs a `pieces(R)` in the same file |
| `LOOSE = [...]` | the loose shapes that belong to this room (request R286): things the night shows, leaves out, turns, lays down or puts in the hand. Each is a model file of its own, `public/props/<name>.glb`, listed in `data/props.json` with `night`: true, and built by `--room <room> --props 1` (about 2 s; the room's own file and its bake are not touched). One entry: `{'name': 'fuse_lever', 'make': fuse_lever, 'place': [{'code': 'J3', 'x': 55.2, 'z': 4.1, 'rot': 90.0}], 'foot': 'hinge', 'stand_ins': []}`. `make(R)` builds it with the builder's own names (`R['S'].box`, `R['obox']`, `R['tube']`, `R['lathe']`) about its own foot point, standing on y = 0; each part is named `<piece>__<surface>`, and a surface is one of `data/materials.json` "props" or, for a plain thing, one of "rough" (`wood`, `metal`, `plaster`, `boards`). `place`: the map's code of the thing it is, the map point, the turn about the upright in degrees, and `y` for what it stands on; with no place the model is built and listed and nothing stands. `foot`: `'hinge'` is a door leaf, built about its hinge line at the floor: the hinge line is the upright through (0, 0), the leaf runs from there along +x and lies evenly on both sides of z = 0, so one shape serves either hand; the build stops if the shape does not stand so. In the game such a thing is a body named `<name>@<code>` that starts left out; the night's rules show it, turn it and change its room by that name (`src/world/props.js`). A shape that stands in more than one room is not a room's: it belongs in `pipeline/blender/loose.py`, the file of no room, which is not a room builder's |
| `OWN_THINGS = (...)` | the night's things of this room that the room's file shapes itself, whether in `pieces(R)` or in `LOOSE`, one line a thing in the night's own format (`src/game/own.js`; requests R286 and R297). A line is a bare code (`'N7'`, `'H9'`, `'J5'`, `'C3'`, `'dock switch 1'`: the n-th switch of the room in the map's order) or a record with a code and what the night needs with it: `{'code': 'J2', 'tell': [x, up, z], 'face': [dx, dz]}` for a fault, a camera or a switch with its tell-tale, `{'code': 'fittings', 'under': 0.12}` for the ceiling fittings: `OWN_THINGS = ('N7', {'code': 'J2', 'tell': [6.9, 1.3, 9.8], 'face': [0, -1]})`. A record may also say what of the thing the hand moves, in the field `move` (requests R300 and R321): a list, one entry for each loose piece that moves, `{'body': 'breaker_lever', 'kind': 'turn', 'axis': 'x', 'from': 100.0, 'to': 0.0, 'grip': [0.0, -0.2758, 0.2314]}`. `body` is the name of a piece in this room's `LOOSE`; `kind` is one of two, `'turn'` or `'slide'` (the lead's ruling of Dec 14: a turn is in degrees, a slide in metres; a button that is pressed is a slide); `axis` is `'x'`, `'y'` or `'z'`, the body's own axis through its origin: a turn goes about it, right-handed, a slide goes along it; `from` is where the body stands as the fault leaves it and `to` where the hand brings it (the Plant room's lever: down at 100 degrees, up at 0); `grip` is the point of the body the hand takes, in metres from the body's origin in the body's own space, with the body at `from`. The builder writes `move` into the record as it is given and judges none of it. A record may also name the small light that shows a job at work, in the field `boot` (request R331): `{'body': 'recorder_lamp', 'mesh': 'recorder_lamp__lens__signyellow'}` (the Security office, fault J11: the recorder's light beside its restart button). `body` is the name of a piece in this room's `LOOSE`, and `mesh` is the name of the one mesh of that piece that the night lets glow, as it is named in the piece's file (`<body>__<piece>__<surface>`). The room gives the shape only: the piece has no lamp and no glow as built, and when it glows, how strongly and in what colour is the night's (dark while the fault is on, blinking while the job runs, steady when it is done). The builder writes `boot` into the record as it is given and judges none of it. The builder stops at a code the map does not have in this room, at a door (the night takes no door from a room) and at a code named twice; the numbers of a record are judged by `node tools/ownthings.mjs`. The room's record says the list as records (`own_things` in `data/rooms/<room>.json`, and in `data/rooms.json` once folded): a bare code as `{"code": "N7"}`, a record as it is, in the order of the codes. Nothing in the builder reads it and no built file changes |

Which surface a piece of furniture joins follows its kind in `data/map.json` (`KIND_PART` in `room.py`): metal, armour,
gold, grate, rope and rack (the shelving, painted metal in the room's picture of Storage, R101) are `metal`; oak, crate
and the base of a glass case are `wood`; stone, bone, sheet, fabric
and partitions are `plaster`.

## A piece of furniture with a shape of its own

A hollow trunk, a locker with a door, a wardrobe that stands open: name the piece's id (as in `data/map.json`, `furn`)
in `OWN_FURNITURE` and make it in `pieces(R)`.

```python
OWN_FURNITURE = ('trunk',)

def pieces(R):
    f = R['furn']('trunk')          # the map's entry: x0, y0, x1, y1 and h (a round piece: cx, cy, r and h)
    R['S'].box('wood', f['x0'], 0.0, f['y0'], f['x0'] + 0.05, f['h'], f['y1'])      # one side of it, and so on
```

- The builder makes no plain solid for a named piece. It stays in the record's `built`, so the grey-box's block of
  it is left out in the game and the bake has no stand-in block for it; the record says the list, `own_furniture`.
- The piece stays inside the map's outline and height of it: the hiding places, the creatures' paths, the sight table
  and `tools/standcheck.mjs` rest on that box, and none of them reads the built file.
- Made of the room's four surfaces it costs no call. A part of its own (`case`, `glow`) is one more call, as for any
  piece; a lit panel or the glass of a case that the plain solid would have carried is the room's to make.
- A name that is not a piece of furniture of the room, or a list without `pieces(R)`, stops the build with a line
  that says which.
- Nothing changes for a room that does not set it: its built files come out byte for byte (shown on the dock,
  Dec 12).

## The budget

At most 4 draw calls in the picture and 1 in a shadow map for a rough room (the four surfaces; their shadow is joined
into one mesh by `src/world/joined.js` on the Play settings). What cannot join the four is a part of its own and one
more call, and the room's mail says so with its number: the see-through part of a glass case or of a window onto
another room (`case`), a lit panel (`glow`), a skylight's glass and the sky above it (`glass`, `sky`).
Five in the picture and one in a shadow map are accepted for a room with glass (the lead, Dec 12).
Where a thing of the room glows (a lit panel, `glow`: the vending machine's front, a desk's screen) the room draws one
call more in the picture and none more in a shadow map, since the panel is drawn without light and can join neither
the four lit surfaces nor the glass. So the most a rough room draws is 6 in the picture and 1 in a shadow map: the
four surfaces, `case` and `glow`. The Staff room (5 and 1) and the Security office (6 and 1) are taken as built on the
lead's lean of Dec 12, 4:57 AM MT, until it is ruled. How the panel could cost no call, not built yet: as a patch of
the light sheet in `plaster`, its texels written bright by the bake, the way the yard lantern's lens is made (Lamps).
The working budget of a frame of two eyes on `quest` is 200 calls, and every part of a room is drawn twice wherever
the room is in sight: a room of 4 and 1 costs 9 calls of the 200 where it is seen, one of 6 and 1 costs 13.

## Windows

A window in a wall between two rooms (the map's `wallmarks` of kind `window` with a room on both sides: the office's
onto the lobby) is cut by the shared builder in both rooms: the wall is open from 1.0 to 2.2 m up over the window's
width, with jambs, soffit and sill to the middle of the wall, a pane (part `case`) 2 cm on the room's side of the
wall's middle, and a wood board under and over it. The bake's copy of the rooms next door has the hole too.
While only one of the two rooms is a rough room the grey-box draws the pane's other face.

A window in an outside wall (the corridor's two at x 0 and x 60, the Paintings gallery's at y 40) is cut by the
shared builder too, through the whole wall: 1.0 to 2.4 m up in a west or east wall, 1.2 to 2.6 m in the south wall
(the heights of the grey-box's pale pane), with jambs, soffit and sill to the middle of the wall, the same pane
(`case`) and boards. The glass of the lobby's front doors (two panes, 0.9 to 2.9 m up) is cut the same way without a
reveal or a pane: the grey-box's door and its glass stand in front of it. The grey-box moves its pale pane to the
wall's middle behind a rough room's glass. Nothing is set in the room's file for any of this.

Round every cut right through an outside wall the wall's body is closed, 1 cm behind the reveal, by faces that are
never seen (request R127). The moon is live and comes in at the cut; what of it went on sideways or downward inside
the wall reached the back of the wall's inside face, and the skirting in front of that face showed a pale speckled
strip (beside the Lobby's front doors). A room with such a cut has to be built again for it: the Lobby, the
Paintings gallery, the corridor.

Where a lower room stands across a wall, the wall's far face is built from that room's ceiling up to this room's,
never seen (request R138). Over the lower roof the wall was one face thick and its body stood open; the moon came
down it, and beside a corner of the taller room a pale upright strip showed on the wall that looks towards the moon
(the Lobby's west wall beside the Security office; two corners of the Great Hall). The taller room is the one built
again for it. The Sculpture court is not built by these rules and its files stay as they are.

In the bake every outside window of the whole building stands open, whichever room is being built, the rest of the
wall's thickness stands round each cut, and the ground lies outside. So the night sky and the moon's bounce off the
ground come in through the glass, into the room and on into its neighbours through their doorways.
MEASURED Dec 12 in the Paintings gallery: this light is on the window's reveals and next to nowhere else (the
brightest texel of the sheet 0.034, 95 in 100 texels under 0.0007); it gives no patch one can see on the floor. The
moon itself does not come in through any of these windows: it stands too high (it drops 1.88 m while it crosses the
south wall's 30 cm).

## What is never seen and keeps the moon out

The moon is one live light with one shadow sheet for the whole building, and a surface throws a shadow into it only
when it faces away from the moon. So every wall of a rough room has a lid over its whole thickness at the ceiling's
height, and an outside wall has an outer skin with the same cuts as its inner face. Both are in `plaster`, take no
texels of the light sheet and are never in sight from inside. Before them a band of moonlight ran along the top of
a wall that faces the moon (the Restrooms' west wall, MEASURED Dec 12: 989 pixels of one still, 32.4 -> 17.3 of 255).

Where a taller room stands across a wall, the lid and the roof over that wall stop at the wall's middle: run to the
taller room's wall face they ended exactly in its plane and showed there as a row of single pale pixels (request
R104, the Staff room's strips seen from the Workshop). The taller room's own lid and roof stand over the other half.

The lid and the ceiling are made once more 0.3 m higher (the roof), which cures the last bright line under the
ceiling. That roof stands above the room's ceiling, and the game never leaves out a part that rises above its
room's ceiling when the room is behind walls; so the room's record says how high its roof stands (`cover`, written
by the builder) and `src/world/visible.js` lets that much pass. A record without `cover` is a room built before
this: it has no roof and nothing changes for it. In the same way the record says `outside_windows` when windows
were cut into its outside walls, and only then does the grey-box move their night sky off the wall's inside face (see
Lamps for where it stands).

## No edge with another piece's corner inside it

Every piece of wall in a rough room is cut at the height of every sill and head in the room, the floor and the
ceiling have a line at every opening's sides, and whatever piece still has another's corner inside one of its edges
is made again as a fan of triangles that has it (`close_edges` in `room.py`). The builder counts them and prints
`edges_with_a_corner_inside: {found, left}` in its `ROOM` line; `left` must be 0. A card may leave single pixels
open along such an edge: the dotted line down a door frame of request R85.

## The grey-box's flat doors

The dock's roller door, the front doors and the corridor's fire doors held open are still the grey-box's: slabs 6 cm
thick standing on the wall face (`src/world/greybox.js`, the map's `wallmarks`). The skirting stands 6 cm out too, so
its front lay in the plane of the slab's front and the two flickered in stripes at the slab's foot (request R107: a
wedge of 27 by 28 pixels at the left foot of the Lobby's front doors, MEASURED Dec 12). In a rough room the skirting
(and a dado, where a room has one) now stops at such a slab with its end left open: the slab's side covers it (`slabs`
and `stops` in `room.py`). A room with such a door has to be built again for it: the dock, the Lobby, and the corridor
once it is a rough room. No other room's geometry changes.

## A taller room beside a room with a night sky

A room with a skylight carries its night sky as one sheet above its roof, wider than the room (the part `sky`). The
court's stands 9.4 m up and reaches from x -14 to 34 and z 16 to 54, so it crossed the Great Hall (12 m high) and hid
the hall's roof from below west of x 34. Nothing in a room's file is needed for this: where a rough room in the game
stands taller than another room's sheet, the game cuts that sheet at the taller room's wall lines and turns it down
along the cut to the lower room's ceiling height (`cutSheet` in `src/world/rooms.js`). The built files do not change,
and the Film setting, which loads no rough room, draws the sheet whole as before. MEASURED Dec 12 with the hall
folded in scratch: the hall's roof is seen; five views up the court's wells differ from before by 3 of 255 at most.

## Lamps

A room's file may ask for small lamps:

```
LAMPS = [{'kind': 'yard', 'at': (x, y, z)}]      # x, z as on the map; y is the height of the light itself
LAMPS = [{'kind': 'night', 'door': 'D15'}]       # over that door of the room, placed by the builder
LAMPS = [{'kind': 'night', 'at': (x, y, z)}]     # on the wall nearest that place (see `night` below)
```

Each is baked into the room's light sheet and air as a third pass, with its shadows. Nothing of it is live and it
costs no draw call. A kind's colour and strength are in `config/showcase.json`, `look.lamps`; a room never sets its
own. `--lamp kind:x,y,z` (or `--lamp night:D9`, `--lamp night:D9/hi`: placed at that door as the room's file would), `--lamp-lens`, `--lamp-color`, `--lamp-candela`, `--lamp-back-samples` and `--lamp-clamp` are for a try into
another folder (`--out`) and are refused for `public/rooms`.

What comes back off the room from a lamp is grainy at the bake's own 64 paths a texel: single bright hits stood on
the sheet as pale blotches. A kind carries its own cure in `look.lamps`: `back` (that many paths for the lamp's
bounce; the yard lantern has 512, which adds 77 s to the Paintings gallery's bake on four threads, 153 s in place of
76) or `clamp` (a cap on any one path; the night light has it, because its shade's inside is hundreds of times
brighter than its pool and more paths do not cure that). A room with both kinds takes both.

`yard` (ruled by the lead Dec 12, request R92: cold `#a9c0ff`, 0.8 cd): an old hooded lantern on a bracket, hung
OUTSIDE the building over the head of a window. Put it 0.75 m out from the wall line, over the middle of the window,
with the light 0.15 m above the window's head (for the Paintings gallery's window that is `(58.0, 2.75, 40.75)`). The
builder makes the lantern and its bracket in the room's `metal` part (or `plaster` if the room has no metal); the hood
keeps the light a pool under the window, not a fill. Three things go with it, all done by the builder and the game:

- A window in an outside wall is cut through the whole wall, so the lantern is seen through the glass. The record
  says `windows_through`, and the grey-box then stands the night sky 1.6 m out from the wall instead of in it.
- The record lists the room's `lamps`. A window with a lantern outside it loses the grey-box's stand-in light
  (`src/world/greybox.js`); the room's other stand-in lights stay as they are.
- The lantern has a lens (request R128): a small glass under the hood's mouth, 10 cm wide and 12 cm high, so that
  the pool on the floor has a source a player can see through the window. It is five quads of the room's `plaster`
  that the bake leaves out (the lamp's light passes where it hangs) and whose texels of the light sheet are written
  with the lamp's colour at `look.lamps.yard.lens`. Nothing of it is live and it costs no draw call. A kind without
  `lens` has none. Its place on the sheet moves the other pieces by parts of a texel; a piece a few texels
  wide (the hood's own faces, 24 cm at 15 texels a metre) may change its shade by that.
- One duty for whoever builds the room: with the stand-in light gone the room is darker away from the pool. Bring
  the stand-in sheet for it (the three stand-ins at about 5 m, flashlight off, as drawn and brightened four times).

A room with a window in an outside wall is built once more for this, with or without a lantern. A room without
such a window gets nothing from `yard`.

`night` (a working lamp of the rough pass, Dec 12; cold `#a9c0ff`): an old night light in a scoop shade on the wall
over a door, for a room without a window, and also for a stretch of a room that the windows' light does not reach,
where a creature in view could not be made out with the flashlight off (request R205; the first such is the
Service corridor at door D2). Name the door by its code on the map (`data/map.json`); the builder puts
the light over the door's middle, `above` metres over its head and `off` metres out from the room's own wall face,
and makes the shade and its wall plate in the room's `metal` part (or in `plaster` if the room has no metal; either
way the fitting is counted as a fitting and not as the room's skin, so the closing of the skin's edges leaves it
alone: request R187). The shade's lit inside is a box of its own, 6 mm inside the outer one on every side and 15 mm
under its top: with inside faces as large as the outer ones the lit inside won single pixels along the top and the
corners (request R164). A faint line one pixel wide can still show where a lit inside face ends behind the shade's
side and is seen almost along itself: MEASURED Dec 12 to be the software drawing of the build machine with four
samples a pixel, which takes a sample's depth up to half a pixel beside the sample (a bare page shows it without any
of our code; with one sample a pixel it does not). Its strength is set by what it gives the floor
straight under it (`look.lamps.night.floor`), so a lamp over a 3.5 m arch throws the same pool as one over a 2.1 m
door. Under a low ceiling the light stands lower, so that the top of its wall plate stays `under` metres below
the ceiling (request R134: over a 2.1 m door in a room 3.0 m high it stood at the ceiling's height, the shade's top
over the ceiling). Where the door has a surround it then stands BESIDE the door, its plate `beside` metres clear of
the surround, on the side with more wall: lowered over the door its shade would stand in the surround's cap. A room's
file may name the side: `{'kind': 'night', 'door': 'D9', 'side': 'lo'}` (`lo` or `hi` along the wall, by the map's x
or y). The shade is open downward and to the room, so the light is a pool in front of the door and a patch on the
door's head, and the far walls and the ceiling get next to nothing. One night light a room; a second only by the
lead's ruling, where a room without a window leaves a hiding spot's view black; the Loading dock has one over D6 by
the ruling of Dec 13. Choose the door by where a creature comes in and by what the hides look at. The pool ends at the
middle of the wall under the door: the neighbour's half of the threshold is the neighbour's sheet and has none of it.

A night light may also be given a place instead of a door: `{'kind': 'night', 'at': (x, y, z)}`, the light itself at
(x, y, z), 0.14 to 0.5 m in front of a wall of the room; the builder hangs the shade on the nearest wall. Where no
wall of the room is that near, it hangs on the standing face of a plain rectangular piece of furniture that reaches
up past the top of the shade's plate (`furniture_faces` in `room.py`; not a roof slab, a glass case, a plinth or a
piece the room's file shapes itself). Where neither is near, the light is a bare point with no fitting. The lead's
rule of Dec 12, 10:54 PM MT lets a room's owner add a small lamp where a creature's stand-in 3 m from a hiding spot
could not be made out from inside it with the flashlight off. Antiquities has two such (requests R177 and R178): one
on the west wall 4.4 m up, the height the room's door light had while it hung over the arch D14 (since Dec 14 that
light hangs over the fire door D12 from the Service corridor: request R322, `antiq.py`), whose pool lies behind a
creature seen from the upright sarcophagus (H17), and one on the inner face of the tomb chamber's south wall, under its roof slab, behind a creature
seen from the gilded shrine (H18).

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
- The stand-in lights under windows and at glowing things stay in the scene as the grey-box had them (leaving one
  out changes the Film setting's pictures of the court, measured Dec 11). They cast no shadow and shine through walls,
  so a rough room's surfaces take one only when it stands inside the room (`ownStandIns` in `src/core/play.js`).
  Before that the corridor's window lit a strip of the Armour hall's floor through the wall (measured Dec 12), and
  a rough room next to a window looked lighter than it is.
- It stands in only on the Play settings (`tiers.<setting>.draw.rough`, read by `roomsOf` in `src/world/rooms.js`).
  The Film setting keeps the grey-box in its place: its pictures of the court were judged with the grey-box next
  door, and a rough room in sight of the court changes them (measured Dec 11 with the Armour hall, whose arch opens
  on the court: all five pictures of `npm run determinism` came out different, and came back with the switch).
- On the Play settings its surfaces never go under the floor light (`tiers.<setting>.draw.floorLight`): each takes
  the larger of its bake and that light.
- What takes its light from the room's air (a creature, a stand-in) takes the rough room's own air now, not the flat
  fill. A room with no window bakes no air, so there it is a dark shape against the room (measured in the dock).
