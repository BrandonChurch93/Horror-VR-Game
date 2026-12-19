# Antiquities, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A public gallery: plastered walls with skirting, cornice and door surrounds, a stone floor.
# Every piece of the map's furniture is this file's own (OWN_FURNITURE), each a plain shape in a part the room
# has, inside the map's outline and height of the piece, so none costs a draw call (the lead's order of Dec 13,
# 7:13 AM MT). The rule of Dec 13, 7:25 AM MT for a piece that stops sight over its whole outline in data/sight.u8:
# every straight line through its outline below 1.75 m meets a face. So such a piece is closed to its outline from
# the floor to 1.75 m (a sunk panel in a flat face, away from the face's edges, keeps that), and is shaped above.
# - The colossal stone head: a round drum of 64 sides to 1.75 m, and on it a king's head in plain blocks that looks
#   west to the arch from the Great Hall: headcloth, band and cobra, brow, eyes, nose, mouth, beard. Plaster.
# - The winged bull: a closed block to 1.75 m with its belly sunk between the legs on both long faces; above it the
#   back, two wings that rise in steps to the tail, and at the west end a bearded head under a tall cap. Plaster.
# - The carved relief wall: a foot, a cap and three sunk panels on each face. The carving is not made. Plaster.
# - The wall cases (the lead's ruling 4 of Dec 13, 7:25 AM MT): an oak carcass with a closed base, back, ends and
#   top, two uprights and a shelf, and glass at the front only (the part `case`).
#   The case that stands open, fault J7 (the lead's order of Dec 13, 11:39 AM MT, by R191: the room draws what never
#   changes; what moves stays the game's): where the map has the fault (`jobs`, J7: wx 59.2, wy 23.2, in the north
#   bay) the front has a doorway 0.60 m wide with no glass in it, from the base to the top rail, between a stile 4 cm
#   wide on its north side and a post on its south side (the bay's upright, made wider). The game stands its box in
#   that doorway (0.34 by 0.44 by 0.34 m, its middle on the case's front 1.25 m up, under the shelf) with its
#   tell-tale band, until the room's record lists the fault. It lists it now (OWN_THINGS below; the lead's form
#   mail on request R300, Dec 14), so the night leaves that box out, and the two parts the hand moves are loose
#   shapes of this file (LOOSE below), each a model of its own, built by --room antiq --props 1, no part of the
#   room's file and of no bake:
#   `case_door`, the door's leaf: an oak frame (stiles and head rail 4 cm, foot rail 5 cm, 2 cm thick) with a lock
#   rail 8 cm high at the height of the lock (the key's height, 1.25 m), under that rail a sunk panel of old pale
#   boards and over it one pane of glass, 0.596 m wide and 1.256 m high, as wide and as high as the doorway less
#   2 mm all round. Until request R363 (the lead's mail 406 of Dec 15: the leaf itself is to read as a door under
#   the flashlight from 1 m) the frame held one pane from foot to head: seen from before the doorway the leaf was
#   four thin lines of oak round glass that shows 12 parts in 100 of itself, and the hand-play checker could not
#   make it out (its line J7-door-lit-1m). An oak panel does not read either: it stands before the oak of the
#   case's base. So the panel is the rough rooms' boards, which are paler than the oak. It turns
#   about an upright line 6 mm before the case's front at the doorway's north side (where a hinge's pin stands),
#   and is built shut: shut, the leaf lies in the front 2 cm of the case, inside the map's outline. While the fault
#   is on it stands half open, by SWING degrees, out into the room: 50 since R363 (100 before), so that one who
#   stands before the doorway has the leaf's face before the flashlight and not its edge, and so that from the
#   map's standing point of J7 the key shows past the leaf's free edge. The hand pushes it shut.
#   `case_key`, the key: a thick black turn-key, a block 18 mm wide and 30 mm high that stands out of the post on the
#   doorway's south side (the lock is in the post and not in the leaf, so that the key does not ride on the door:
#   the form has no way for one body to ride on another), 1.25 m up. It turns about its own line out of the post, a
#   quarter turn: upright while the fault is on, lying across when the case is locked.
#   The red tell-tale stays the night's, a flat mark on the post's front, and since request R363 (the lead's mail 406
#   of Dec 15: the key is to be found from 1 m with the fault on and the flashlight off, by the light of the tell-tale
#   of its own fault; the mark glows and throws no light) it stands BEHIND the key, at the key's own height, and not
#   12 cm over it: the key is seen as a dark shape before the lit mark, as the fire buttons of the Lobby (R349) and
#   the keys of the Armour hall's reset panel (R357). For that the key is black, the loose shapes' surface `print`
#   (darker than the mark in both halves of its blink), its face stands 8 mm or more before the mark's face, and
#   the face leans forward by about 37 degrees (LOW, HIGH below), since a flat black face that looks at the
#   flashlight shone back as bright as the mark's dark half (MEASURED on the Armour hall's keys, Dec 15). It is no
#   flat key with a bow any more.
#   No part more: the stile and the post are the carcass's oak, the glass beside the doorway is the bay's glass.
# - The upright sarcophagus (hiding spot H17) and the gilded shrine (H18): plain faces closed to the outline to
#   1.75 m; above it the sarcophagus has shoulders and a head, the shrine a sunk band, a cornice and a roof slab.
#   Painted metal, as before.
# - The tomb chamber's north wall: flat and closed to its outline, and in its north face, away from the face's edges,
#   a false door: two sunk frames one inside the other and a niche, on a sill. Plaster. Its south face, inside the
#   chamber, is flat and whole.
# - The tomb chamber's roof slab: the map gives its height as 2.6 m, which the game and the shared builder take as
#   its underside, the slab 0.28 m thick over it. It keeps that box: a lower course 12 cm high set back 5 cm all
#   round and a cap over it out to the outline. Its underside is flat, as it was. Plaster.
# These do not stop sight in data/sight.u8 and are shaped freely:
# - The two stone jackals by door D12: each lies on a block and looks south into the room. Plaster.
# - The two table cases and the mummy's case: an oak foot and body up to the deck at 0.40 m (where the shared
#   builder's base ended), on it an oak frame (corner posts, a post at the middle of each long side, a rail round the
#   deck and round the top, a bar across at the middle) and the glass in it: four standing panes and a lid, the part
#   `case` as before (one draw call more than the four). What lies in them are stand-ins in the wall's plaster:
#   in `case_q1` four jars with lids shaped as heads in one bay and a bowl, a tall jar and a round pot in the other;
#   in `case_q2` five small standing figures on an oak step in one bay and a stone tablet leaning on an oak rest with
#   two small bowls in the other; in `case_q3` the wrapped figure, lying on the deck, as before.
# Two pieces are pictures only: the map has nothing there, so nothing stops steps or sight (the lead's ruling R232 of
# Dec 13, 7:42 AM MT): a slender turned stand under noise maker N22 (its top at 0.9 m) and a table on four legs under
# N23 (1.0 by 0.6 m, its top at 0.75 m, nothing under it). Oak. The amphora and the pots are not made here.
# All of them are rough; the record names the figures as stand-ins.
ROUGH = True
# One small night light over a door a creature comes in by (README, Lamps): over the fire door D12 from the Service
# corridor. It hung over the arch D14 until Dec 14: with the fire doors shut by the fire panel fault (J10) and the
# flashlight off, the Statue's stand-in 3 m from a player in the corridor, behind the glass of D12, could not be
# made out (the hand-play record's line D12-corridor-3m; the lead's mail of Dec 14: the cure is the place of a lamp
# that is there). The other two are the hides' (requests R177 and R178) and stay.
LAMPS = [{'kind': 'night', 'door': 'D12'}, {'kind': 'night', 'at': (43.31, 4.4, 24.8)}, {'kind': 'night', 'at': (57.2, 2.31, 20.34)}]
# The tomb chamber's walls overlap at its corners in the map (0.3 m by 0.3 m at each). As plain solids two of their
# faces then lie in one plane there, and the one shut in takes its baked light from whatever lies beside it in the
# sheet: a pale upright strip on the chamber's south-west corner once the relief wall's end was lit (seen Dec 12).
# So the east wall and the two halves of the west wall are made here, each cut back to where it meets the north and
# south walls, with no face at the joint. Inside the map's outline and height of each.
# The chamber's two south walls, beside its doorway (`tomb2`, `tomb3`), are this file's too (the lead's mail 300 of
# Dec 14, the rest of request R310): each a plain block to the map's outline and height, as the shared builder made
# them. The chamber's night light hangs on `tomb3`: LAMP_WALLS names it, so its standing faces still count as a wall
# for a lamp, and it is kept plain and to the outline where the lamp hangs.
CASES = {'case_q1': 'jars', 'case_q2': 'figures', 'case_q3': 'mummy'}                     # what lies in each case
OWN_FURNITURE = ('tomb0', 'tomb1', 'tomb2', 'tomb3', 'tomb4', 'tomb5', 'tomb_roof', 'colossus', 'lamassu', 'relief', 'wall_cases', 'sarcophagus', 'shrine', 'jackal_w', 'jackal_e') + tuple(CASES)
OWN = {'colossal_head': 'stand-in', 'winged_bull': 'stand-in', 'jackals': 'stand-in', 'mummy': 'stand-in', 'relief_wall': 'rough',
       'wall_cases': 'rough', 'open_case_doorway_J7': 'rough', 'sarcophagus': 'rough', 'shrine': 'rough', 'stand_under_N22': 'rough', 'table_under_N23': 'rough',
       'table_cases': 'rough', 'mummy_case': 'rough', 'jars_pots_figures_and_tablet_in_the_cases': 'stand-in', 'tomb_false_door': 'rough', 'tomb_roof': 'rough'}
LAMP_WALLS = ('tomb3',)            # the chamber's night light hangs on it (README, LAMP_WALLS; request R310)
ROOF = 0.28                        # the roof slab's thickness over the map's height, as the game and the shared builder have it
STAND = (44.2, 19.3, 0.9)          # the stand under N22: its middle (x, z) and its top
TABLE = (49.0, 28.9, 0.75)         # the table under N23: its middle (x, z) and its top; 1.0 m east to west, 0.6 m north to south

import math
UP = (0.0, 1.0, 0.0)

# Fault J7, the case that stands open: its door and its key (the lead's form mail on request R300, Dec 14).
FRONT, J7Z = 59.2, 23.2            # the wall cases' front (x) and the fault's point along it (z), as the map has them (wall_cases checks both)
CASE_BASE, CASE_RAIL = 0.88, 2.14  # the doorway's foot (the top of the case's base) and its head (the underside of the top rail)
HALF = 0.30                        # half the doorway's width
PIN, LEAF = 0.006, 0.02            # the hinge line stands this far before the case's front; the leaf's thickness
PLAY = 0.002                       # the leaf's play in the doorway, all round
SWING = 50.0                       # how far the door stands open while the fault is on, in degrees
HINGE = (FRONT - PIN, CASE_BASE + PLAY, J7Z - HALF)              # the hinge line's foot: at the doorway's north side
LEAF_W, LEAF_H = 2 * HALF - 2 * PLAY, CASE_RAIL - CASE_BASE - 2 * PLAY
KEY_AT = (FRONT, 1.25, J7Z + HALF + 0.045)                      # where the key's shank leaves the post's front
LOCK_RAIL = 0.08                   # the height of the leaf's lock rail; its middle is at the key's height (KEY_AT), the glass begins over it
KEYW, KEYH = 0.009, 0.015          # half the width and half the height of the key's block, upright as it stands while the fault is on (metres)
LOW, HIGH = 0.020, 0.0425          # how far the bottom edge and the top edge of the key's leaning face stand before the post's front (metres)
MARK = (0.12, 0.05, 0.012)         # the night's flat mark of a listed fault: along the wall, upright, off the wall (metres). The game's own numbers, read from src/game/things.js (MARK.fault) on Dec 15, 2026; wall_cases() holds the key to them
TELL = (FRONT, KEY_AT[1], KEY_AT[2])   # the night's red tell-tale: a flat mark on the post's front, behind the key (R363)
# A second, fixed tell-tale of fault J7 (request R453: the lead's mail 957c of Dec 19, on finding 283 of the Play
# settings builder). From the place where the hand works the door, the free stile of the open leaf stands between the
# eye and the mark behind the key. So the night draws that mark once more, small, on the front of the stile at the
# doorway's NORTH side, the hinge side (wall_cases, "S": the front 3 cm of a board 4 cm wide), at the key's height.
# The leaf hangs on that side and never comes north of its hinge line, so its wood cannot stand before both marks.
# The room gives the place only (`lens` in the fault's line of OWN_THINGS: [x, up, z] in map metres as `tell`, the
# middle of the mark on the stile's front, facing as `face` says): nothing is built for it, no piece and no built
# file changes, and it gives no light. The mark behind the key and the key stay as they are.
STILE = 0.04                       # the width of the stile at the doorway's north side: the carcass's board (wall_cases checks it)
LENS_MARK = (0.03, MARK[1], MARK[2])   # the second mark as the lead gave it: along the wall, upright, off the wall (metres); the last two are MARK's
LENS = (FRONT, KEY_AT[1], J7Z - HALF - STILE / 2)   # its middle: on the stile's front, half way across the stile, at the key's height
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J7. `tell` and `face`:
# where the tell-tale goes and the way the case's front faces there (west, into the room). `move`: the two parts
# the hand moves, in the order of the job ("Swing the case door shut and turn the key"). Each is a turn in degrees
# about the part's own axis through its origin, right-handed; `from` is the state while the fault is on, `to` the
# state when the job is done. The door is built shut (0) and stands open at -SWING: about its own upright, out of
# the case (its own +z). The key is built as it stands while the fault is on (0) and is locked at 90. `grip`: the
# point the hand takes, in the part's own space with the part at `from`: for the door the front of its free stile
# 1.25 m over the floor (given in the built, shut frame and turned by `from`), for the key the middle of its face.
_g = (PLAY + LEAF_W - 0.02, 1.25 - HINGE[1], -PIN)
_c, _s = math.cos(math.radians(-SWING)), math.sin(math.radians(-SWING))
OWN_THINGS = ({'code': 'J7', 'tell': list(TELL), 'face': [-1, 0], 'lens': list(LENS),
               'move': [{'body': 'case_door', 'kind': 'turn', 'axis': 'y', 'from': -SWING, 'to': 0.0,
                         'grip': [round(_g[0] * _c + _g[2] * _s, 4), round(_g[1], 4), round(-_g[0] * _s + _g[2] * _c, 4)]},
                        {'body': 'case_key', 'kind': 'turn', 'axis': 'z', 'from': 0.0, 'to': 90.0, 'grip': [0.0, 0.0, round((LOW + HIGH) / 2, 4)]}]},)
# What the hand takes to get into the hiding spots H17 and H18 (request R302 of the VR builder, kit/REQUESTS.md; the lead's
# mails 253 and 300): one point a spot, the field `grip`: [x, up, z] in map metres as `tell`, in the spot's line of
# OWN_THINGS. The room gives the place only: nothing is built for it, no piece changes and no built file changes.
# What the hand does there is the VR builder's, and how the night reads the field is the Play settings builder's fold.
# Here the sarcophagus and the shrine have plain faces to 1.75 m: no lid and no door is built. So each point is
# where the line from the spot's way in to the spot meets the face of its piece (the map's outline): the
# sarcophagus's north face and the shrine's south face.
# GRIP_UP: the height of a grip on a plain face: where the stand-in edge of the VR builder stands today
# (src/xr/numbers.js, way.high).
GRIP_UP = 1.05
GRIP_H17 = (46.8, GRIP_UP, 28.8)
GRIP_H18 = (57.6, GRIP_UP, 17.6)
OWN_THINGS += ({'code': 'H17', 'grip': list(GRIP_H17)}, {'code': 'H18', 'grip': list(GRIP_H18)})


def grip_face(R, code, piece, up):
    """Where the straight line from a hiding spot's way in to the spot meets the map's outline of the spot's piece,
    `up` m over the floor (request R302)."""
    h, f = next(q for q in R['M']['hides'] if q['code'] == code), R['furn'](piece)
    assert h['obj'] == piece and (h['ex'] == h['x']) != (h['ey'] == h['y']), 'the way into %s runs along the map\'s x or y' % code
    if h['ex'] == h['x']:
        assert f['x0'] < h['x'] < f['x1'] and not f['y0'] <= h['ey'] <= f['y1'], 'the way into %s is outside its piece' % code
        return (h['x'], up, f['y1'] if h['ey'] > f['y1'] else f['y0'])
    assert f['y0'] < h['y'] < f['y1'] and not f['x0'] <= h['ex'] <= f['x1'], 'the way into %s is outside its piece' % code
    return (f['x1'] if h['ex'] > f['x1'] else f['x0'], up, h['y'])


def grip_is(a, b):
    return len(a) == len(b) and all(abs(p - q) < 1e-9 for p, q in zip(a, b))


def case_door(R):
    """The door of the case that stands open (fault J7), a loose shape about the line it turns about (its own
    upright through its origin, the hinge's pin), built shut: the leaf runs along +x from 2 mm off that line and lies
    behind it (-z: in the case), its front PIN behind the line. An oak frame with a lock rail whose middle is at the
    height of the lock (the key, 1.25 m over the floor); under that rail a panel of boards, sunk 5 mm on both faces;
    over it one pane of glass. Three surfaces: the frame is the rough rooms' oak and the panel the rough rooms'
    boards (data/materials.json, rough: wood, boards); the glass is the loose shapes' glass, which casts no
    shadow."""
    S = R['S']
    f, a, b, zb, zf, h = 'frame__wood', PLAY, PLAY + LEAF_W, -PIN - LEAF, -PIN, LEAF_H
    m = KEY_AT[1] + LOCK_RAIL / 2 - HINGE[1]                           # the top of the lock rail, in the leaf's own height
    S.box(f, a, 0.0, zb, a + 0.04, h, zf)                              # the hinge stile
    S.box(f, b - 0.04, 0.0, zb, b, h, zf)                              # the free stile
    S.box(f, a + 0.04, 0.0, zb, b - 0.04, 0.05, zf, skip='xX')         # the foot rail
    S.box(f, a + 0.04, m - LOCK_RAIL, zb, b - 0.04, m, zf, skip='xX')  # the lock rail
    S.box(f, a + 0.04, h - 0.04, zb, b - 0.04, h, zf, skip='xX')       # the head rail
    S.box('frame__boards', a + 0.04, 0.05, zb + 0.005, b - 0.04, m - LOCK_RAIL, zf - 0.005, skip='xXyY')     # the panel
    zm = (zb + zf) / 2                                                 # the glass: two faces back to back, 6 mm apart
    S.box('pane__glass', a + 0.04, m, zm - 0.003, b - 0.04, h - 0.04, zm + 0.003, skip='xXyY')


def case_key(R):
    """The key of that case (fault J7), a loose shape about the line it turns about (its own z through its origin,
    out of the post's front), built as it stands while the fault is on: a block 18 mm wide and 30 mm high whose face
    leans forward and looks down: the bottom edge of the face stands 20 mm before the post's front and the top edge
    42.5 mm (LOW, HIGH), so the face is 8 mm or more before the face of the night's tell-tale. The top and the bottom
    of the block are level; behind, it ends inside the post's front board. One part, black: the loose shapes' surface
    `print` (data/materials.json, props). Black, so that it is darker than the mark in both halves of its blink;
    leaning, so that the flashlight of one who stands before the case does not shine back from the face. It carries
    no light."""
    lean, deep = HIGH - LOW, 0.046                              # the top edge stands this much farther out than the bottom edge; the block's length along z
    up = (0.0, 2 * KEYH, lean)                                  # from the bottom edge of the face to its top edge
    half = math.hypot(up[1], up[2]) / 2
    R['obox']('key__print', (0.0, 0.0, (LOW + HIGH) / 2 - deep / 2), R['AX'], up, R['AZ'], KEYW, half, deep / 2, 'z')
    assert HIGH - deep < -0.001 and LOW - deep > -(0.03 - 0.002), 'behind, the key ends inside the front board of the post (3 cm)'


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of its origin, and its turn about the upright: -90 degrees, so that each shape's own z
# points west, out of the case's front into the room, and the door's leaf runs south from its hinge.
LOOSE = [{'name': 'case_door', 'make': case_door, 'place': [{'code': 'J7', 'x': HINGE[0], 'z': HINGE[2], 'rot': -90.0, 'y': HINGE[1]}], 'stand_ins': []},
         {'name': 'case_key', 'make': case_key, 'place': [{'code': 'J7', 'x': KEY_AT[0], 'z': KEY_AT[2], 'rot': -90.0, 'y': KEY_AT[1]}], 'stand_ins': []}]
LINE = 1.75                # a piece that stops sight stays closed to its outline up to here (metres)
ROW, GAP = 1.2, 0.06       # a named patch is laid out in rows this long, with this much between two faces (metres)
LAID = {}                  # (patch, material) -> [where the next face goes along its row, the row's foot, the row's height, its number]
# The narrow faces of the pieces below (a post or a rail of a case is 3.5 cm wide: a third of a texel of the light
# sheet) went wrong twice on Dec 14, and both times a lamp's fitting lay next to them in the sheet:
# 1. A face that holds no texel's middle gets no texel of its own from the builder and takes the light of what lies
#    next to it: the top rail of a table case stood out pale with the flashlight off, lit by a lamp's fitting four
#    texels away in the sheet and 11.8 m away in the room (first build).
# 2. Laid out wide, each plane a patch of its own: two pale dashes of four pixels at the false door's inner frame,
#    on a face 3 cm deep seen nearly edge on (less than a pixel of the picture), whose patch lay one to three texels
#    from a lamp's fitting (second build). The sheet under the face itself was dark; that the game reads such a face
#    beside itself in the sheet is this file's reading of it and is not proven.
# So these pieces put their faces into a lot (cells(..., lot=), solid(..., lot=)) and put() lays the lot out as one
# patch for each surface: no run of faces narrower than THIN in the sheet (and a narrow face no longer than LONG
# there), GAP_IN between two planes, and every plane but two MARGIN in from the patch's two sides, between two plain
# large faces of the same piece that lie along its foot and its head. What then lies beside a narrow face in the
# sheet is the piece's own light. Only the layout in the sheet changes; the shape does not.
THIN = 0.2                 # metres: two texels at ten texels a metre
LONG = 0.6                 # metres: a narrow face is laid no longer than this along its length
GAP_IN = 0.2               # metres between two planes of a lot
MARGIN = 0.5               # metres between a lot's inner planes and the patch's two sides
BIG = 0.25                 # metres: a plain face at least this high may lie along the patch's edge


def place(name, mat, w, h):
    """Where the next flat piece (w by h metres) of a named patch lies in that patch."""
    c = LAID.setdefault((name, mat), [0.0, 0.0, 0.0, len(LAID)])
    if c[0] > 0.0 and c[0] + w > ROW:
        c[0], c[1], c[2] = 0.0, c[1] + c[2] + GAP, 0.0
    u, v = c[0], c[1]
    c[0] += w + GAP
    c[2] = max(c[2], h)
    return u, v, (0.37 * c[3], 0.61 * c[3])


def held(pts, keep, what):
    """Every corner lies inside keep = (x0, x1, top, z0, z1): the map's outline and height of the piece it belongs to."""
    for p in pts:
        assert keep[0] - 1e-9 <= p[0] <= keep[1] + 1e-9 and p[1] <= keep[2] + 1e-9 and keep[3] - 1e-9 <= p[2] <= keep[4] + 1e-9, '%s leaves its outline at %r' % (what, (p,))


def box_of(f):
    return (f['x0'], f['x1'], f['h'], f['y0'], f['y1'])


def solid(R, mat, name, c, ax, ay, az, hx, hy, hz, skip='', keep=None, lot=None):
    """A block at any angle, as the builder's obox (middle c, three axes at right angles, half its size along each;
    skip names the faces left out), but all its faces join the patch `name` of the light sheet. lot: the faces are
    not laid out here but kept in this list, each a plane of its own, for put()."""
    axes, half = (ax, ay, az), (hx, hy, hz)
    for a in range(3):
        b, d = (a + 1) % 3, (a + 2) % 3
        for sign, nm in ((-1, 'xyz'[a]), (1, 'XYZ'[a])):
            if nm in skip:
                continue
            s = [0, 0, 0]
            s[a] = sign
            pts = []
            for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                s[b], s[d] = sb, sd
                pts.append(tuple(c[q] + sum(axes[m][q] * s[m] * half[m] for m in range(3)) for q in range(3)))
            held(pts, keep, name)
            w, h = 2 * half[b], 2 * half[d]
            u, v, off = place(name, mat, w, h)
            lay = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
            tex = [(p + off[0], q + off[1]) for p, q in lay]
            want = tuple(axes[a][q] * sign for q in range(3))
            if lot is None:
                R['S'].quad(mat, pts, tex, want, lay=lay, patch=name)
            else:
                lw, lh = max(w, THIN), max(h, THIN)
                lot.append((mat, want, [(pts, tex, [(0.0, 0.0), (lw, 0.0), (lw, lh), (0.0, lh)])], w >= THIN and h >= THIN))


def rod(R, mat, name, a, b, r, sides=6, caps='', keep=None):
    """A bar from a to b, round (six sides or more, shaded round) or square (four), unrolled into the patch `name`.
    caps: 'a', 'b': that end is closed; a closed end takes the light at its rim."""
    d = (b[0] - a[0], b[1] - a[1], b[2] - a[2])
    L = math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2])
    w = (d[0] / L, d[1] / L, d[2] / L)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = (w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0])
    n = math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2])
    u = (u[0] / n, u[1] / n, u[2] / n)
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    ring = []
    for i in range(sides + 1):
        t = 2 * math.pi * ((i % sides) + (0.5 if sides == 4 else 0.0)) / sides
        cs, sn = math.cos(t), math.sin(t)
        ring.append((u[0] * cs + v[0] * sn, u[1] * cs + v[1] * sn, u[2] * cs + v[2] * sn))
    g = 2 * math.pi * r / sides
    cu, cv, off = place(name, mat, g * sides, L)
    tex = lambda lay: [(p + off[0], q + off[1]) for p, q in lay]
    pt = lambda e, q: (e[0] + q[0] * r, e[1] + q[1] * r, e[2] + q[2] * r)
    for i in range(sides):
        d0, d1 = ring[i], ring[i + 1]
        pts = [pt(a, d0), pt(a, d1), pt(b, d1), pt(b, d0)]
        held(pts, keep, name)
        lay = [(cu + g * i, cv), (cu + g * (i + 1), cv), (cu + g * (i + 1), cv + L), (cu + g * i, cv + L)]
        R['S'].quad(mat, pts, tex(lay), (d0[0] + d1[0], d0[1] + d1[1], d0[2] + d1[2]), ns=[d0, d1, d1, d0] if sides > 4 else None, lay=lay, patch=name)
    for end, e, out, at in (('a', a, (-w[0], -w[1], -w[2]), cv), ('b', b, w, cv + L)):
        if end in caps:
            for i in range(sides):
                lay = [(cu + g * i, at), (cu + g * (i + 1), at), (cu + g * (i + 0.5), at), (cu + g * (i + 0.5), at)]
                R['S'].quad(mat, [pt(e, ring[i]), pt(e, ring[i + 1]), e, e], tex(lay), out, lay=lay, patch=name)


def cells(R, mat, xs, ys, zs, full, keep, at=(0.0, 0.0), under=False, lot=None):
    """A solid made of the cells of a grid (cuts xs, ys, zs; full(i, j, k) says whether a cell is filled): one face
    wherever a filled cell meets an empty one or the outside, none on the floor (under: the grid does not stand on
    the floor, so its underside is made too). Every face ends on the grid's lines, so no edge has another face's
    corner inside it. The faces of one plane lie together in one patch of the light sheet, as they lie in the plane.
    lot: the planes are not laid out here but kept in this list for put(); in each, a run of faces narrower than
    THIN is widened to THIN, and the faces still meet as they meet in the plane."""
    cuts = (xs, ys, zs)
    n = [len(c) - 1 for c in cuts]
    held([(xs[0], ys[0], zs[0]), (xs[-1], ys[-1], zs[-1])], keep, 'a grid')
    is_full = lambda c: all(0 <= c[q] < n[q] for q in range(3)) and full(*c)
    flat = ((2, 1), (0, 2), (0, 1))       # the two axes a face is laid out along: (z, y) for a face across x, (x, z) for a top, (x, y) across z
    for a in range(3):
        b, d = flat[a]
        for sign in (-1, 1):
            for layer in range(n[a] + 1):
                if a == 1 and sign < 0 and layer == 0 and not under:
                    continue
                faces, quads = [], []
                for p in range(n[b]):
                    for q in range(n[d]):
                        inn, out = [0, 0, 0], [0, 0, 0]
                        inn[b] = out[b] = p
                        inn[d] = out[d] = q
                        inn[a], out[a] = (layer - 1, layer) if sign > 0 else (layer, layer - 1)
                        if is_full(inn) and not is_full(out):
                            faces.append((p, q))
                if not faces:
                    continue
                wb, wd, same = spread_out(cuts[b], cuts[d], faces) if lot is not None else (None, None, True)
                for p, q in faces:
                    pts, tex, lay = [], [], []
                    for pp, qq in ((p, q), (p + 1, q), (p + 1, q + 1), (p, q + 1)):
                        c = [0.0, 0.0, 0.0]
                        c[a], c[b], c[d] = cuts[a][layer], cuts[b][pp], cuts[d][qq]
                        pts.append(tuple(c))
                        tex.append((cuts[b][pp] - cuts[b][0] + at[0], cuts[d][qq] - cuts[d][0] + at[1]))
                        lay.append((wb[pp], wd[qq]) if lot is not None else (cuts[b][pp] - cuts[b][0], cuts[d][qq] - cuts[d][0]))
                    quads.append((pts, tex, lay))
                want = [0.0, 0.0, 0.0]
                want[a] = float(sign)
                if lot is None:
                    R['S'].patch()
                    for pts, tex, lay in quads:
                        R['S'].quad(mat, pts, tex, tuple(want), lay=lay)
                    R['S'].done()
                else:
                    ps, qs = sorted({p for p, q in faces}), sorted({q for p, q in faces})
                    whole = len(faces) == len(ps) * len(qs) and ps == list(range(ps[0], ps[-1] + 1)) and qs == list(range(qs[0], qs[-1] + 1))
                    lot.append((mat, tuple(want), quads, whole and same))


def spread_out(cut_b, cut_d, faces):
    """Where the cuts of a plane lie in the sheet along its two axes, each from its first cut, for a lot. faces: the
    (step along the first axis, step along the second) that hold a face. A run of faces side by side that is narrower
    than THIN is widened to THIN, each of its steps by the same share. A step longer than LONG that holds nothing but
    such narrow runs (a rail along its length) is laid LONG. Also says whether nothing was changed."""
    has, cut = set(faces), (cut_b, cut_d)
    step = [[c[i + 1] - c[i] for i in range(len(c) - 1)] for c in cut]
    size = ({}, {})                       # for each face, the size of the run of faces it lies in, along each axis
    for axis in (0, 1):
        for line in sorted({f[1 - axis] for f in has}):
            at = sorted(f[axis] for f in has if f[1 - axis] == line)
            run = []
            for i in at + [None]:
                if run and (i is None or i != run[-1] + 1):
                    whole = sum(step[axis][r] for r in run)
                    for r in run:
                        size[axis][(r, line) if axis == 0 else (line, r)] = whole
                    run = []
                if i is not None:
                    run.append(i)
    out, same = [], True
    for axis in (0, 1):
        grow = []
        for i, st in enumerate(step[axis]):
            here = [f for f in has if f[axis] == i]
            g = max([THIN / size[axis][f] for f in here if size[axis][f] < THIN - 1e-9] + [1.0])
            if g == 1.0 and here and st > LONG and all(size[1 - axis][f] < THIN - 1e-9 for f in here):
                g = LONG / st
            grow.append(g)
        w = [0.0]
        for i, st in enumerate(step[axis]):
            w.append(w[-1] + st * grow[i])
        out.append(w)
        same = same and all(g == 1.0 for g in grow)
    return out[0], out[1], same


def put(R, name, lot):
    """Lays a lot out (see THIN) and makes its faces: for each surface one patch `name` of the light sheet. The two
    widest plain planes at least BIG high lie along the patch's foot and head, drawn out to its whole width; the
    others lie between them in rows, GAP_IN apart and MARGIN in from the two sides."""
    for mat in sorted({g[0] for g in lot}):
        planes = []
        for m, want, quads, plain in lot:
            if m != mat:
                continue
            us = [u for q in quads for u, v in q[2]]; vs = [v for q in quads for u, v in q[2]]
            w, h = max(us) - min(us), max(vs) - min(vs)
            planes.append({'w': max(w, h), 'h': min(w, h), 'turn': h > w, 'u0': min(us), 'v0': min(vs), 'want': want, 'quads': quads, 'plain': plain, 'k': len(planes)})
        edge = sorted((g for g in planes if g['plain'] and g['h'] >= BIG), key=lambda g: (-g['w'], -g['h'], g['k']))
        assert len(edge) >= 2, '%s, %s: no two plain faces to lie along the patch\'s edges' % (name, mat)
        foot, head = edge[0], edge[1]
        inner = sorted((g for g in planes if g is not foot and g is not head), key=lambda g: (-g['h'], -g['w'], g['k']))
        wide = max(g['w'] for g in planes) + 2 * MARGIN
        foot['at'] = (0.0, 0.0, wide / foot['w'])
        rows = []                         # [where the next plane goes along it, its height, its planes]; the highest plane of a row comes first
        for g in inner:
            row = next((r for r in rows if r[0] + g['w'] <= wide - MARGIN + 1e-9), None)
            if row is None:
                row = [MARGIN, g['h'], []]
                rows.append(row)
            assert g['h'] <= row[1] + 1e-9 and row[0] + g['w'] <= wide - MARGIN + 1e-9
            row[2].append((g, row[0]))
            row[0] += g['w'] + GAP_IN
        y = foot['h'] + GAP_IN
        for _, high, held_planes in rows:
            for g, x in held_planes:
                g['at'] = (x, y, 1.0)
            y += high + GAP_IN
        head['at'] = (0.0, y, wide / head['w'])
        for g in planes:
            ox, oy, draw = g['at']
            for pts, tex, lay in g['quads']:
                laid = []
                for u, v in lay:
                    a, b = (v - g['v0'], u - g['u0']) if g['turn'] else (u - g['u0'], v - g['v0'])
                    laid.append((ox + a * draw, oy + b))
                R['S'].quad(mat, pts, tex, g['want'], lay=laid, patch=name)


def tri(R, mat, a, b, c, want, lay):
    """A three-cornered face (a gable), its own patch of the light sheet."""
    R['S'].quad(mat, [a, b, c, c], lay + [lay[2]], want, lay=lay + [lay[2]])


def blk(R, mat, name, keep, x0, x1, y0, y1, z0, z1, skip='y', lot=None):
    """A block along the room's lines, its faces in the patch `name` (or kept in a lot, see solid)."""
    solid(R, mat, name, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, skip, keep, lot)


def colossus(R, f):
    """The colossal head: the drum to the line, and on it the head, looking west."""
    cx, cz, r, top = f['cx'], f['cy'], f['r'], f['h']
    R['lathe']('plaster', (cx, 0.0, cz), UP, [(r, 0.0), (r, LINE), (0.0, LINE)], 64)
    keep = (cx - r, cx + r, top, cz - r, cz + r)

    def B(f0, f1, s0, s1, y0, y1, skip='y'):
        """A block of the head: f0 to f1 forward of the drum's middle (west), s0 to s1 to its side (south), y0 to y1 up."""
        for a in (f0, f1):
            for b in (s0, s1):
                assert math.hypot(a, b) <= r + 1e-9, 'the colossal head leaves its circle at %r' % ((a, b),)
        blk(R, 'plaster', 'colossus', keep, cx - f1, cx - f0, y0, y1, cz + s0, cz + s1, skip)

    B(-0.75, 0.25, -0.95, 0.95, LINE, 3.15)                     # the headcloth behind the face
    B(-0.65, 0.35, -0.70, 0.70, 3.15, 3.38)                     # and over the skull
    B(-0.45, 0.25, -0.45, 0.45, 3.38, top)
    for q in (-1, 1):
        B(0.25, 0.50, min(q * 0.52, q * 0.95), max(q * 0.52, q * 0.95), LINE, 3.05)      # its two flaps beside the face
    B(0.25, 0.62, -0.52, 0.52, 1.95, 3.05)                      # the face
    B(0.25, 0.68, -0.60, 0.60, 3.05, 3.22)                      # the band over the brow
    B(0.68, 0.78, -0.06, 0.06, 3.05, 3.40)                      # the cobra on it
    B(0.62, 0.70, -0.48, 0.48, 2.72, 2.82)                      # the brow
    B(0.62, 0.68, -0.50, 0.50, 2.20, 2.55)                      # the cheeks; the eyes lie sunk between brow and cheeks
    for q in (-1, 1):
        B(0.62, 0.655, min(q * 0.14, q * 0.40), max(q * 0.14, q * 0.40), 2.58, 2.69)     # an eye
    B(0.62, 0.78, -0.07, 0.07, 2.50, 2.82)                      # the nose: its bridge
    B(0.62, 0.88, -0.10, 0.10, 2.28, 2.50)                      # and its end
    B(0.62, 0.72, -0.20, 0.20, 2.08, 2.17)                      # the mouth
    B(0.25, 0.66, -0.36, 0.36, 1.95, 2.04)                      # the chin
    B(0.38, 0.64, -0.13, 0.13, LINE, 1.95)                      # the beard, down to the drum
    B(-0.05, 0.38, -0.35, 0.35, LINE, 1.95)                     # the neck


def lamassu(R, f):
    """The winged bull: closed to the line with the belly sunk on both long faces; above it the back, wings and head."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    cells(R, 'plaster', [x0, x0 + 0.55, x1 - 0.55, x1], [0.0, 1.0, LINE], [z0, z0 + 0.15, z1 - 0.15, z1],
          lambda i, j, k: not (i == 1 and j == 0 and k in (0, 2)), keep, at=(x0, z0))
    zc, N = (z0 + z1) / 2, 'lamassu'
    B = lambda a, b, s0, s1, y0, y1, skip='y': blk(R, 'plaster', N, keep, x0 + a, x0 + b, y0, y1, zc + s0, zc + s1, skip)
    B(0.50, 2.50, -0.40, 0.40, LINE, 1.95)                      # the back
    for q in (-1, 1):                                           # a wing on each side, rising in steps to the tail
        s0, s1 = min(q * 0.42, q * 0.58), max(q * 0.42, q * 0.58)
        B(0.75, 1.35, s0, s1, LINE, 2.20)
        B(1.35, 1.95, s0, s1, LINE, 2.42)
        B(1.95, 2.55, s0, s1, LINE, 2.62)
    B(0.10, 0.70, -0.33, 0.33, LINE, 2.05)                      # the chest and neck
    B(0.50, 0.82, -0.30, 0.30, 1.95, 2.55)                      # the hair behind the head
    B(0.12, 0.62, -0.26, 0.26, 2.05, 2.62)                      # the head; it looks west
    B(0.04, 0.30, -0.20, 0.20, 1.92, 2.30)                      # the squared beard
    B(0.05, 0.12, -0.045, 0.045, 2.33, 2.50)                    # the nose
    B(0.08, 0.12, -0.24, 0.24, 2.50, 2.56)                      # the brow
    B(0.10, 0.64, -0.28, 0.28, 2.62, 2.70)                      # the cap's band of horns
    B(0.14, 0.60, -0.24, 0.24, 2.70, 2.92)                      # the cap
    B(0.20, 0.54, -0.18, 0.18, 2.92, top)


def relief(R, f):
    """The relief wall: a foot, a cap, and three sunk panels on each face."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    pier, mid, sunk = 0.15, 0.10, 0.04
    w = (x1 - x0 - 2 * pier - 2 * mid) / 3
    xs = [x0, x0 + pier, x0 + pier + w, x0 + pier + w + mid, x1 - pier - w - mid, x1 - pier - w, x1 - pier, x1]
    cells(R, 'plaster', xs, [0.0, 0.30, top - 0.30, top], [z0, z0 + sunk, z1 - sunk, z1],
          lambda i, j, k: not (j == 1 and i in (1, 3, 5) and k in (0, 2)), keep, at=(x0, z0))


def wall_cases(R, f):
    """The wall cases: the oak carcass, and glass at the front (west) only. In the north bay the doorway of the case
    that stands open (fault J7): no glass there, a stile on one side and a post on the other. The door's leaf and
    its key are loose shapes of this file (case_door, case_key; LOOSE at the top of this file)."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    base, board, shelf = 0.88, 0.04, 1.50
    bay = (z1 - z0 - 4 * board) / 3
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J7')
    assert abs(j['wx'] - x0) < 1e-6, 'fault J7 is on the wall cases\' front'
    assert abs(FRONT - x0) < 1e-9 and abs(J7Z - j['wy']) < 1e-9 and abs(CASE_BASE - base) < 1e-9 and abs(CASE_RAIL - (top - 0.06)) < 1e-9, \
        'the door and the key (LOOSE) and the tell-tale (OWN_THINGS) are placed by the map\'s wall point of fault J7 and by this case\'s base and top rail'
    da, db = j['wy'] - HALF, j['wy'] + HALF                    # the doorway, 13 cm clear of the game's box at each side
    assert z0 + board + 0.3 < da - board and db < z0 + board + bay, 'the doorway lies in the north bay'
    assert db + 0.02 < KEY_AT[2] < z0 + 2 * board + bay - 0.02 and abs(TELL[2] - KEY_AT[2]) < 1e-9 and abs(TELL[1] - KEY_AT[1]) < 1e-9 and CASE_BASE + 0.1 < KEY_AT[1] < CASE_RAIL - 0.1, \
        'the key (LOOSE) and the tell-tale (OWN_THINGS) lie on the front of the post beside the doorway, the tell-tale behind the key'
    assert KEYW + 0.002 <= MARK[0] / 2 and KEYH + 0.004 <= MARK[1] / 2 and LOW > MARK[2] + 0.004 and LOW < HIGH, \
        'the key (LOOSE), upright, lies inside the outline of the tell-tale behind it and its face stands 8 mm or more before the mark\'s face'
    assert abs(STILE - board) < 1e-9 and abs(LENS[0] - x0) < 1e-9 and abs(LENS[1] - KEY_AT[1]) < 1e-9 and LENS_MARK[2] <= MARK[2] \
        and da - board + LENS_MARK[0] / 2 <= LENS[2] <= da - LENS_MARK[0] / 2 and LENS[2] + LENS_MARK[0] / 2 < HINGE[2] \
        and base < LENS[1] - LENS_MARK[1] / 2 and LENS[1] + LENS_MARK[1] / 2 < top - 0.06, \
        'the second tell-tale of fault J7 (OWN_THINGS, `lens`) lies on the front of the stile at the doorway\'s north side, at the key\'s height, north of the hinge line'
    assert LEAF <= 0.03 and LEAF_W < db - da and LEAF_H < top - 0.06 - base, 'the door (LOOSE), shut, lies in the doorway, in the front of the case'
    # along z: B a board or upright (full), G a glazed bay, S a stile (the front 3 cm only), D the doorway (a bay with no glass)
    zs = [z0, z0 + board, da - board, da, db, z0 + board + bay, z0 + 2 * board + bay, z1 - 2 * board - bay, z1 - board - bay, z1 - board, z1]
    kind = 'BGSDSBGBGB'
    cells(R, 'wood', [x0, x0 + 0.03, x1 - board, x1], [0.0, base, shelf, shelf + board, top - 0.06, top], zs,
          lambda i, j, k: j in (0, 4) or i == 2 or kind[k] == 'B' or (j == 2 and i == 1) or (kind[k] == 'S' and i == 0), keep, at=(x0, z0))
    for k in range(len(kind)):
        if kind[k] == 'G':
            R['S'].box('case', x0 + 0.02, base, zs[k], x1 - board, top - 0.06, zs[k + 1], 'XyYzZ')


def sarcophagus(R, f):
    """The upright sarcophagus (hiding spot H17): plain to the line; shoulders and a head above."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    cells(R, 'metal', [x0, x0 + 0.14, x0 + 0.34, x1 - 0.34, x1 - 0.14, x1], [0.0, LINE, 1.95, top], [z0, z1],
          lambda i, j, k: j == 0 or (j == 1 and 1 <= i <= 3) or i == 2, keep, at=(x0, z0))


def shrine(R, f):
    """The gilded shrine (hiding spot H18): plain to the line; a sunk band, a cornice and a roof slab above."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    inn = lambda i, k: i == 1 and k == 1
    cells(R, 'metal', [x0, x0 + 0.05, x1 - 0.05, x1], [0.0, LINE, 1.81, 1.93, top], [z0, z0 + 0.05, z1 - 0.05, z1],
          lambda i, j, k: j in (0, 2) or inn(i, k), keep, at=(x0, z0))


def jackal(R, f):
    """A stone jackal lying on a block, its head to the south."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    xc, N = (x0 + x1) / 2, f['id']
    B = lambda s0, s1, y0, y1, a, b, skip='y': blk(R, 'plaster', N, keep, xc + s0, xc + s1, y0, y1, a, b, skip)
    B(-0.30, 0.30, 0.0, 0.50, z0, z1)                           # the block it lies on
    B(-0.15, 0.15, 0.50, 0.82, z0 + 0.10, z1 - 0.35)            # the body
    B(-0.20, 0.20, 0.50, 0.90, z0 + 0.08, z0 + 0.42)            # the haunches
    B(-0.04, 0.04, 0.50, 0.80, z0 + 0.02, z0 + 0.08)            # the tail
    for q in (-1, 1):
        B(q * 0.11 - 0.05, q * 0.11 + 0.05, 0.50, 0.60, z1 - 0.50, z1 - 0.04)     # a foreleg, stretched out
        B(q * 0.065 - 0.03, q * 0.065 + 0.03, 1.28, top, z1 - 0.44, z1 - 0.38)   # an ear, upright
    B(-0.14, 0.14, 0.50, 0.98, z1 - 0.48, z1 - 0.28)            # the chest
    B(-0.085, 0.085, 0.98, 1.12, z1 - 0.44, z1 - 0.28)          # the neck
    B(-0.10, 0.10, 1.10, 1.28, z1 - 0.46, z1 - 0.22)            # the head
    B(-0.055, 0.055, 1.10, 1.21, z1 - 0.22, z1 - 0.02)          # the muzzle


def mummy(R, f):
    """A wrapped figure lying in the mummy's case, on its deck and under its glass, its head to the east."""
    x0, x1, top, z0, z1 = box_of(f)
    base = min(0.9, top * 0.4)                                   # the case's deck, where the shared builder's base ended
    prof = [(0.0, 0.0), (0.085, 0.02), (0.10, 0.12), (0.085, 0.30), (0.12, 0.80), (0.155, 1.05), (0.165, 1.30), (0.17, 1.42),
            (0.09, 1.50), (0.105, 1.58), (0.11, 1.66), (0.07, 1.74), (0.0, 1.76)]
    r = max(p[0] for p in prof)
    a = (x0 + x1) / 2 - prof[-1][1] / 2
    assert a > x0 + 0.02 and a + prof[-1][1] < x1 - 0.02 and base + 2 * r < top - 0.02 and r < (z1 - z0) / 2 - 0.02, 'the wrapped figure leaves its case'
    R['lathe']('plaster', (a, base + r, (z0 + z1) / 2), R['AX'], prof, 12)


def turned(R, name, keep, x, y, z, prof, sides=10):
    """A turned thing of stone or clay standing at (x, y, z): a stand-in in the wall's plaster."""
    r, high = max(p[0] for p in prof), max(p[1] for p in prof)
    held([(x - r, y + high, z - r), (x + r, y + high, z + r)], keep, name)
    assert min(p[1] for p in prof) >= 0.0, '%s goes under its deck' % name
    R['lathe']('plaster', (x, y, z), UP, prof, sides)


JAR = [(0.060, 0.0), (0.085, 0.10), (0.090, 0.17), (0.072, 0.245), (0.060, 0.255), (0.066, 0.27), (0.070, 0.33), (0.048, 0.385), (0.0, 0.40)]     # a jar and its lid, a head
BOWL = [(0.050, 0.0), (0.060, 0.012), (0.150, 0.095), (0.150, 0.105), (0.136, 0.105), (0.050, 0.035), (0.0, 0.035)]
TALL = [(0.050, 0.0), (0.110, 0.12), (0.120, 0.20), (0.090, 0.30), (0.045, 0.36), (0.045, 0.42), (0.060, 0.44), (0.0, 0.44)]
ROUND = [(0.060, 0.0), (0.120, 0.07), (0.130, 0.13), (0.100, 0.20), (0.070, 0.22), (0.080, 0.24), (0.0, 0.24)]
SMALL = [(0.035, 0.0), (0.040, 0.008), (0.090, 0.055), (0.090, 0.062), (0.080, 0.062), (0.035, 0.022), (0.0, 0.022)]
FIGURE = [(0.030, 0.0), (0.040, 0.02), (0.038, 0.13), (0.052, 0.20), (0.055, 0.24), (0.034, 0.265), (0.042, 0.30), (0.038, 0.335), (0.0, 0.35)]   # a small standing figure, wrapped


def case(R, f, show):
    """A table case: the oak foot, body and frame, the glass, and what lies in it (see the head of this file)."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    name, xm, zm = f['id'], (x0 + x1) / 2, (z0 + z1) / 2
    deck = min(0.9, top * 0.4)                                   # the deck: where the shared builder's base ended and its glass began
    foot, back, post, rail = 0.08, 0.04, 0.035, 0.03
    lot = []                                                     # its flat faces of oak and plaster, laid out together at the end
    cells(R, 'wood', [x0, x0 + back, x1 - back, x1], [0.0, foot, deck], [z0, z0 + back, z1 - back, z1],
          lambda i, j, k: j == 1 or (i == 1 and k == 1), keep, at=(x0, z0), lot=lot)
    xs = [x0, x0 + post, xm - post / 2, xm + post / 2, x1 - post, x1]
    cells(R, 'wood', xs, [deck, deck + rail, top - rail, top], [z0, z0 + post, z1 - post, z1],
          lambda i, j, k: (i in (0, 2, 4)) + (j in (0, 2)) + (k in (0, 2)) >= 2, keep, at=(x0, z0), lot=lot)
    g = post / 2
    R['S'].box('case', x0 + g, deck, z0 + g, x1 - g, top - rail / 2, z1 - g, 'y')
    inner = (x0 + post, x1 - post, top - rail, z0 + post, z1 - post)            # inside the frame, under the top rail
    (a, b), (c, d) = (xs[1], xs[2]), (xs[3], xs[4])                             # the two bays, west and east
    if show == 'jars':
        for t in (0.14, 0.38, 0.62, 0.86):
            turned(R, name, inner, a + t * (b - a), deck, zm, JAR)
        turned(R, name, inner, c + 0.20 * (d - c), deck, zm + 0.08, BOWL, 12)
        turned(R, name, inner, c + 0.52 * (d - c), deck, zm - 0.10, TALL)
        turned(R, name, inner, c + 0.82 * (d - c), deck, zm + 0.05, ROUND)
    elif show == 'figures':
        step, mid = 0.05, (a + b) / 2
        blk(R, 'wood', name, inner, mid - 0.50, mid + 0.50, deck, deck + step, zm - 0.09, zm + 0.09, lot=lot)
        for q in range(5):
            turned(R, name, inner, mid + (q - 2) * 0.21, deck + step, zm, FIGURE, 8)
        # the tablet: 0.44 m wide, 0.42 m high, 5 cm thick, leaning 18 degrees back; it faces south
        lean, hx, hy, hz = math.radians(18.0), 0.22, 0.21, 0.025
        up, out = (0.0, math.cos(lean), -math.sin(lean)), (0.0, math.sin(lean), math.cos(lean))
        tx, tz = c + 0.36 * (d - c), zm - 0.08
        solid(R, 'plaster', name, (tx, deck + hy * up[1] + hz * out[1], tz), (1.0, 0.0, 0.0), up, out, hx, hy, hz, 'y', inner, lot)
        blk(R, 'wood', name, inner, tx - 0.03, tx + 0.03, deck, deck + 0.24, tz - 0.20, tz - 0.14, lot=lot)      # its rest, behind it
        turned(R, name, inner, c + 0.74 * (d - c), deck, zm + 0.12, SMALL)
        turned(R, name, inner, c + 0.86 * (d - c), deck, zm - 0.12, SMALL)
    else:
        mummy(R, f)
    put(R, name + '_flat', lot)


def north_wall(R, f):
    """The tomb chamber's north wall: closed to its outline; in its north face a false door (two sunk frames and a
    niche on a sill), away from the face's edges. Its south face is whole, also where the chamber's west and east walls
    meet it: they have no end face there, and a line through their outline must meet a face."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    west, east = R['furn']('tomb4'), R['furn']('tomb1')
    xc = (x0 + x1) / 2
    xs = [x0, west['x1'], xc - 0.80, xc - 0.50, xc - 0.22, xc + 0.22, xc + 0.50, xc + 0.80, east['x0'], x1]
    assert xs == sorted(xs) and xs[2] - xs[1] > 0.5 and xs[8] - xs[7] > 0.5, 'the false door stands away from the wall\'s ends'
    lot = []
    sunk = lambda i, j, k: (k == 0 and 2 <= i <= 6 and 1 <= j <= 3) or (k == 1 and 3 <= i <= 5 and 1 <= j <= 2) or (k == 2 and i == 4 and j == 1)
    cells(R, 'plaster', xs, [0.0, 0.20, 1.50, 1.80, 2.20, top], [z0, z0 + 0.03, z0 + 0.06, z0 + 0.10, z1],
          lambda i, j, k: not sunk(i, j, k), keep, at=(x0, z0), lot=lot)
    put(R, f['id'] + '_flat', lot)


def roof(R, f):
    """The tomb chamber's roof slab, in the box the game has it in (from the map's height up by ROOF): a lower course
    set back all round and a cap over it out to the outline. The underside is flat."""
    x0, x1, z0, z1, low = f['x0'], f['x1'], f['y0'], f['y1'], f['h']
    keep = (x0, x1, low + ROOF, z0, z1)
    back, course = 0.05, 0.12
    lot = []
    cells(R, 'plaster', [x0, x0 + back, x1 - back, x1], [low, low + course, low + ROOF], [z0, z0 + back, z1 - back, z1],
          lambda i, j, k: j == 1 or (i == 1 and k == 1), keep, at=(x0, z0), under=True, lot=lot)
    put(R, f['id'] + '_flat', lot)


def stand(R):
    """The stand under N22: turned oak, 0.18 m at its widest, its top at 0.9 m. A picture only."""
    x, z, top = STAND
    prof = [(0.18, 0.0), (0.18, 0.04), (0.07, 0.09), (0.045, 0.30), (0.06, 0.48), (0.04, 0.66), (0.055, 0.82), (0.16, 0.86), (0.16, top), (0.0, top)]
    assert max(p[0] for p in prof) <= 0.2 and prof[-1][1] == top
    R['lathe']('wood', (x, 0.0, z), UP, prof, 12, True, True)


def table(R):
    """The table under N23: a top of 1.0 by 0.6 m at 0.75 m on four legs, nothing under it. A picture only."""
    x, z, top = TABLE
    keep = (x - 0.5, x + 0.5, top, z - 0.3, z + 0.3)
    blk(R, 'wood', 'table', keep, x - 0.5, x + 0.5, top - 0.04, top, z - 0.3, z + 0.3, '')
    for qx in (-1, 1):
        for qz in (-1, 1):
            lx, lz = x + qx * 0.43, z + qz * 0.23
            blk(R, 'wood', 'table', keep, lx - 0.025, lx + 0.025, 0.0, top - 0.04, lz - 0.025, lz + 0.025, 'yY')


def pieces(R):
    north, south_w, south_e = R['furn']('tomb0'), R['furn']('tomb2'), R['furn']('tomb3')
    north_wall(R, north)
    for f in (south_w, south_e):       # the chamber's two south walls: plain blocks to the map's outline (a lamp hangs on tomb3: LAMP_WALLS)
        R['obox']('plaster', ((f['x0'] + f['x1']) / 2, f['h'] / 2, (f['y0'] + f['y1']) / 2), R['AX'], R['AY'], R['AZ'], (f['x1'] - f['x0']) / 2, f['h'] / 2, (f['y1'] - f['y0']) / 2, 'y')
    roof(R, R['furn']('tomb_roof'))
    for fid, lo, hi, skip in (('tomb1', north['y1'], south_e['y0'], 'zZ'), ('tomb4', north['y1'], None, 'z'), ('tomb5', None, south_w['y0'], 'Z')):
        f = R['furn'](fid)
        z0, z1 = f['y0'] if lo is None else lo, f['y1'] if hi is None else hi
        R['obox']('plaster', ((f['x0'] + f['x1']) / 2, f['h'] / 2, (z0 + z1) / 2), R['AX'], R['AY'], R['AZ'], (f['x1'] - f['x0']) / 2, f['h'] / 2, (z1 - z0) / 2, 'y' + skip)
    colossus(R, R['furn']('colossus'))
    lamassu(R, R['furn']('lamassu'))
    relief(R, R['furn']('relief'))
    wall_cases(R, R['furn']('wall_cases'))
    sarcophagus(R, R['furn']('sarcophagus'))
    shrine(R, R['furn']('shrine'))
    assert grip_is(GRIP_H17, grip_face(R, 'H17', 'sarcophagus', GRIP_UP)) and grip_is(GRIP_H18, grip_face(R, 'H18', 'shrine', GRIP_UP)) and GRIP_UP < LINE, \
        'the grips of H17 and H18 (OWN_THINGS) lie on the plain faces of the sarcophagus and the shrine, where the way in meets them'
    jackal(R, R['furn']('jackal_w'))
    jackal(R, R['furn']('jackal_e'))
    for fid, show in CASES.items():
        case(R, R['furn'](fid), show)
    stand(R)
    table(R)
