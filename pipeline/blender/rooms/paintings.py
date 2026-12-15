# The Paintings gallery, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# A gallery of 20 m by 10 m under a 6 m ceiling: a floor of boards, plaster walls with a skirting, a cornice and a
# frame round each arch and door.
# Its solids stand for: the three free-standing partitions the pictures hang on (slabs of plaster, 3 m tall; this
# file's own, see below), the drawings alcove on the south wall (this file's own piece, see below; a hiding spot),
# the confessional in the north-east corner (this file's own piece, see below; a hiding spot), the two benches (this
# file's own, on legs), the drinks table from tonight's reception (this file's own piece, under its cloth, see below),
# and the four rope posts in front of the middle partition (thin turned posts of painted metal).
ROUGH = True
# One cold yard lantern hung outside over the head of the window that bangs (ruled by the lead, request R112; README, Lamps).
# Two night lights more, for the views from inside the two hiding spots (the lead's request R277, Dec 13, 8:12 PM MT:
# with the flashlight off 5 in 100 of each view brighter than 16 of 255 on both Play settings; one small night light
# a spot, where the view the game leaves looks; cold, never even).
# The curtained drawings alcove (H19) looks north down the aisle between the west partition and the west end of the
# middle one. Both are this file's own pieces, on which the builder hangs no fitting, so the light hangs from the
# ceiling over the aisle in a shade of this file's own (hung_light below), as in the Loading dock. Its mouth stands
# above what the view shows. A wall light on the room's north or south wall was not built for this view.
# The confessional (H20) looks west at the east face of the east partition: a wall light of the builder's on the east
# wall, over the confessional (its roof stands at 2.5 m), lights the lower part of that face and the floor before it.
# MEASURED, Dec 13, software drawing, the share of the view over 16 of 255 by this builder's reading of the lead's
# count (each pixel by the mean of the 7 by 7 round it), flashlight off, in 100, desktop / Quest:
# H19 before 0.02 / 0.02, with the hung light 15.71 / 17.10; H20 before 0.05 / 0.05, with the wall light 12.60 / 19.37.
# Turned half round inside the alcove (to its back wall) 0.01 / 0.01 before and with the light: the flap on the
# shade's south side keeps the lamp's straight light out of the alcove (without the flap 65.42 / 68.02).
HUNG = (47.2, 3.4, 36.8)           # the hung light itself (x, height, z): over the aisle the curtained alcove (H19) looks down
SHADE = (0.09, 0.09, 0.21, 0.12)   # its shade: half its width at the top, how far its top stands over the light, half its width at the mouth, how far the mouth hangs under the light (metres)
FLAP = 0.40                        # how far under the light the foot of the flap on the shade's south side hangs (metres): see hung_light
CEIL = 6.0                         # the room's ceiling, the map's `ceil` (data/map.json)
LAMPS = [{'kind': 'yard', 'at': (58.0, 2.75, 40.75)}, {'kind': 'night', 'at': HUNG}, {'kind': 'night', 'at': (59.69, 3.6, 32.2)}]


# The rope of the rope posts (noise maker N25; the lead's order of Dec 12, 1:48 PM MT: what a player must use to play
# the night comes first). The map's piece `ropes` is a strip 3.7 m long and 0.2 m wide and the shared builder stands a
# post at each of its four corners, so there are two rows of two posts; a rope hangs along each row from post head to
# post head, 0.82 m up at the posts and 0.18 m lower at the middle, in six straight pieces. It joins `metal` as the
# posts do, so it costs no draw call and wears the posts' painted metal. It stands still: when the posts are knocked
# the game's own block shows it (`src/game/things.js`), not this.
#
# The window that bangs, fault J8 (the lead's order of Dec 12, 4:59 PM MT: a rough set-piece at each fault; the
# lead's mail 328 of Dec 14: its leaf and its latch are this file's, built as the parts the fix moves, in the form
# of the Loading dock's J5 and the Lobby's J10). The shared builder cuts the window through the south wall (57.2 to
# 58.8, 1.2 to 2.6 m up) and gives it a pane and a board under and over it. This file builds a casement into that
# opening, 6 to 10 cm behind the wall's face and in front of that pane, in the room's wood: a fixed frame 4 cm
# wide round the opening and in it two leaves, each with stiles and rails 4 cm wide of its own and one glazing bar.
# THE WEST LEAF is part of the room and does not move. THE EAST LEAF is a loose shape (`window_leaf`, LOOSE below),
# hung on the east side of the frame: it stands open into the room while the fault is on and the hand pulls it
# shut. On the west leaf's meeting stile hangs the latch (`window_latch`, a loose shape too): a short iron bar on a
# pin, standing up while the fault is on; dropped, it lies level across the two meeting stiles in the keep on the
# east leaf. The fix is the map's: "Reach up, pull it shut, drop the latch". The night shows the two shapes and
# poses them (OWN_THINGS, `move`), leaves its own box out and keeps its red tell-tale as a flat mark on the front
# of the board under the window. The bolt, its keep and its lever that stood on the meeting stiles are gone: the
# latch is what holds the window. What the night cannot show in this form: the leaf does not swing in the wind,
# it stands open; and the shared builder's pane stays in the wall behind both leaves, whichever is open.
# The bracket of camera C6 (the same order): a plate on the east wall and an arm from it to the side of the box the
# game draws for the camera (0.2 by 0.14 by 0.2 m at 59.5, 5.0, 39.5), which looks away to the north-west; nothing of
# it is in front of the box or of the feed's lens. It joins `metal`.
# The drawings alcove of hiding spot H19 (the lead's ruling R191, Dec 12, 5:42 PM MT: the room leaves the solid block
# of the map's piece `alcove` out and builds what never changes, the alcove as a recess with its two sides and its
# top; the curtain, and what shuts the hide on a night when it is shut, are the game's). Inside the map's outline
# (46.4 to 48.8, 38.8 to 39.85) and height (2.6 m): two sides 10 cm thick from the south wall's face out to the
# outline's front, 2.5 m tall, and a top 10 cm thick over them; the front is open, 2.2 m wide and 2.5 m high, the
# back is the room's own south wall, the floor the room's own. It joins `plaster`, as the block did.
# The two benches (the map's `bench_p1` and `bench_p2`; row 30 of the table of what the kit names and the rough rooms
# do not hold; the lead's order of Dec 12, 10:54 PM MT, and its word of 10:59 PM): a seat board at the map's height
# on board legs with a rail between them, in `wood`, inside the map's outline of each.
# The pictures (row 23 of the same table). The kit gives no count and no place for them, so both are this file's:
# 25, listed in PICTURES below with the wall each hangs on, its middle along that wall, its width and its lower and
# upper edge. Each is a plain frame of four rails in `wood` and, set back inside it, a flat panel in the wall's
# plaster: a rough room has four surfaces and no picture sheet (the README), so no picture is painted on it, and
# the panel stands for the canvas. The panel was first built in the posts' dark painted metal; a dark panel behind
# the Statue's stand-in took 1.8 from its difference to what is behind it (7.39 to 5.59 at 5.4 m from the measure
# point, flashlight off; plaster: 6.84), so the panel is the wall's plaster. One word in picture() below makes it
# metal again. No part more and no draw call more. On the room's four walls a frame stands
# 5 cm proud of the wall's face, as the door frames do. On the three partitions (the map's `part1`, `part2`,
# `part3`, this file's own pieces) the slab's faces stand in the map's outline (the lead's ruling of Dec 13, 11:53 AM
# MT), and each picture stands in a field of its own sunk 4 cm into the slab, 3 cm larger than the frame all round:
# the frame fills the field's depth, so its front lies in the plane of the outline, and slab and frames together stay
# inside the map's outline and height of the partition. A straight line through the outline meets the slab, a
# field's back or a field's side.
# Nothing hangs within half a metre of an arch, a door, the window that bangs, the light switch or the alcove, and
# nothing in front of a thing the game draws.
# The confessional of hiding spot H20 and the drinks table of noise maker N26 (the lead's mail 214 of Dec 14, 2026,
# point 3: "the confessional as you plan it: closed, flat roof at 2.5 m, door and lattice as sunk fields"; "the
# cloth ... in the wall's plaster so that no draw call is added"). Both were the builder's plain blocks; both are
# closed bodies on the map's outline still, from the floor to the map's height, and nothing of either lies more than
# 3 cm inside its outline (the lead's measure of Dec 13). Each side is a relief on the outline's plane (relief below):
# flat on the outline but for fields sunk into it with sloped edges.
# The confessional (the map's `confessional`, 1.25 m deep, 2.0 m wide, 2.5 m high, its back on the east wall), in the
# room's wood: a plinth band 0.20 m high, corner posts 8 cm wide, and a cornice band 10 cm high under the flat roof at
# 2.5 m, all on the outline; under the cornice a frieze sunk 2 cm; on the front, to the west, the door in the middle
# (0.8 m wide, from the plinth to 2.10 m) as a field sunk 1.5 cm, in it the lattice at the height of the eyes (0.40 by
# 0.48 m about 1.62 m) as a field sunk 1.2 cm more, and a bay each side of the door with two panels sunk 1.2 cm; two
# such panels on the north side and on the south side; the back, on the wall, plain. No hole and nothing hollow: the
# door and the lattice are drawn shut, the lattice is a plain field with no bars (a rough room).
# The player's eyes stand inside this body in the hide (59.2, 1.62, 32.2), where a face is drawn only if it looks
# toward them: every edge of a field is a gentle slope, so every face looks away from that place (checked in
# relief), and nothing of the confessional is drawn in the view from inside, as with the plain block before.
# The drinks table (the map's `drinks`, 1.6 by 0.7 m, 0.9 m high): the table under a cloth that hangs to the floor on
# all four sides, in the wall's plaster. The top lies flat at 0.9 m on the outline (the glasses on it are the
# game's); a rim 4 cm high under it on the outline, where the cloth lies over the table's edge; below it the cloth
# hangs in upright folds, each a field sunk 2 to 2.5 cm with sloped sides that runs down to the floor. The cloth is
# old and stained by the lead's word (mail 301, kept in mail 307): a rough room has four surfaces and no sheet of its
# own for it, so nothing of that is shown here; it wears the plaster as the walls do.
# Both keep the place the builder's block had on the scan and in the baked light sheet (five patches of the block's
# sizes each: west, east, top, north, south), so every other piece of the room keeps its own.
OWN_FURNITURE = ('alcove', 'bench_p1', 'bench_p2', 'confessional', 'drinks', 'part1', 'part2', 'part3')
OWN = {'hung_light_shade': 'rough', 'rope': 'rough', 'window_leaves': 'rough', 'camera_bracket': 'rough', 'alcove': 'rough', 'benches': 'rough',
       'partitions': 'rough', 'pictures': 'stand-in', 'confessional': 'rough', 'drinks_table': 'rough'}
HIDE_EYE = 1.62        # the height of the eyes of a player who stands in a hiding spot (config/rules.json, hand.eye)
# where: 'north', 'south', 'west', 'east' = that wall of the room; 'part1 west' = that face of that partition.
# Then the middle along the wall (the map's x on a wall that runs east to west, its y on one that runs north to
# south), the width, the lower edge and the upper edge, in metres.
PICTURES = (
    ('north', 41.9, 1.3, 1.15, 2.25), ('north', 44.6, 1.8, 1.05, 2.45), ('north', 47.5, 1.2, 1.20, 2.80),
    ('north', 54.9, 1.6, 1.10, 2.30), ('north', 57.4, 1.1, 1.20, 2.60),
    ('south', 41.3, 1.2, 1.20, 2.40), ('south', 43.4, 1.4, 1.45, 2.45), ('south', 45.3, 1.0, 1.20, 2.60),
    ('south', 50.6, 1.5, 1.15, 2.35), ('south', 53.0, 2.0, 1.00, 2.60), ('south', 55.5, 1.2, 1.20, 2.50),
    ('west', 35.55, 1.3, 1.20, 2.40),
    ('east', 34.6, 1.5, 1.15, 2.35), ('east', 36.9, 1.2, 1.20, 2.70),
    ('part1 west', 33.1, 1.3, 1.10, 2.30), ('part1 west', 35.3, 1.1, 1.20, 2.50),
    ('part1 east', 33.2, 1.0, 1.20, 2.50), ('part1 east', 35.2, 1.5, 1.10, 2.20),
    ('part2 north', 51.25, 2.6, 0.95, 2.55),
    ('part2 south', 50.1, 1.2, 1.15, 2.45), ('part2 south', 52.4, 1.4, 1.20, 2.30),
    ('part3 west', 32.7, 1.2, 1.15, 2.45), ('part3 west', 34.8, 1.4, 1.20, 2.30),
    ('part3 east', 32.6, 1.0, 1.20, 2.40), ('part3 east', 34.7, 1.3, 1.10, 2.40),
)
THIN = 0.04            # how deep a picture's field is sunk into a partition's long face: the depth of a frame on it
ROUND = 0.03           # how much larger than the frame the field is, all round
NARROW, WIDE = 0.12, 0.16   # a step of a grid narrower than NARROW is laid out WIDE in the light sheet, so that a face on it has texels of its own (metres)


import math
UP = (0.0, 1.0, 0.0)
ROW, GAP = 1.2, 0.06       # a named patch is laid out in rows this long, with this much between two faces (metres)
LAID = {}                  # (patch, material) -> [where the next face goes along its row, the row's foot, the row's height, its number]


# The window that bangs (fault J8; see the head of this file). Map metres: x east, height, z south; the room lies north of the wall.
WIN = (57.2, 58.8)                 # the opening along the south wall (the map's wallmark `Window that bangs`); casement() stops if the map says otherwise
WIN_FACE = 39.85                   # the south wall's face (the map's `wy` of J8)
WIN_UP = (1.22, 2.58)              # the clear opening between the builder's two boards
FRAME = 0.04                       # the fixed frame's width, and the width of a leaf's stiles and rails
WIN_Z = (round(WIN_FACE + 0.06, 4), round(WIN_FACE + 0.10, 4))   # the casement's front and back in the wall
PIN, PLAY = 0.006, 0.002           # the hinge line stands this far before the leaf's front; the leaf's play in the frame, all round
SWING = 50.0                       # how far the east leaf stands open while the fault is on, in degrees
RAISE = 75.0                       # how far over level the latch stands while the fault is on, in degrees
HINGE = (round(WIN[1] - FRAME, 4), round(WIN_UP[0] + FRAME + PLAY, 4), round(WIN_Z[0] - PIN, 4))   # the foot of the line the east leaf turns about: at the frame's east side
LEAF_W = round((WIN[1] - WIN[0]) / 2 - FRAME - 2 * PLAY, 4)                   # the east leaf, from 2 mm off that line to 2 mm off the middle of the window
LEAF_H = round(WIN_UP[1] - WIN_UP[0] - 2 * FRAME - 2 * PLAY, 4)
LEAF_T = round(WIN_Z[1] - WIN_Z[0], 4)
HANDLE_UP = 1.70                   # the middle of the pull on the east leaf's meeting stile, over the floor ("Reach up")
LATCH_UP = 1.84                    # the latch's pin, over the floor
LATCH_L = 0.065                    # the latch from its pin to its end
LATCH_AT = (round((WIN[0] + WIN[1]) / 2 - 0.025, 4), LATCH_UP, WIN_Z[0])       # the pin: on the west leaf's meeting stile, at the leaf's front
TELL = (round((WIN[0] + WIN[1]) / 2, 4), 1.18, round(WIN_FACE - 0.03, 4))               # the night's red tell-tale: a flat mark on the front of the board under the window, at its middle
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J8. `tell` and `face`:
# where the tell-tale goes and the way the wall faces there (north, into the room). `move`: the two parts the hand
# moves, in the order of the job. Each is a turn in degrees about the part's own axis through its origin,
# right-handed; `from` is the state while the fault is on, `to` the state when the job is done. The leaf is built
# shut (0) and stands open at -SWING: about its own upright, into the room (its own +z). The latch is built
# dropped (0) and stands up at -RAISE: about its own z, the pin. `share`: the leaf takes two parts of the work in
# three and the latch one (2 s and 1 s of the map's 3 s). `grip`: the point the hand takes, in the part's own space
# with the part at `from`: for the leaf the middle of its pull, for the latch the knob at its end.
_g = (PLAY + LEAF_W - FRAME / 2, HANDLE_UP - HINGE[1], -PIN + 0.03)
_c, _s = math.cos(math.radians(-SWING)), math.sin(math.radians(-SWING))
_k = (-(LATCH_L - 0.010), 0.0, 0.021)
_lc, _ls = math.cos(math.radians(-RAISE)), math.sin(math.radians(-RAISE))
OWN_THINGS = ({'code': 'J8', 'tell': list(TELL), 'face': [0, -1],
               'move': [{'body': 'window_leaf', 'kind': 'turn', 'axis': 'y', 'from': -SWING, 'to': 0.0, 'share': 2,
                         'grip': [round(_g[0] * _c + _g[2] * _s, 4), round(_g[1], 4), round(-_g[0] * _s + _g[2] * _c, 4)]},
                        {'body': 'window_latch', 'kind': 'turn', 'axis': 'z', 'from': -RAISE, 'to': 0.0, 'share': 1,
                         'grip': [round(_k[0] * _lc - _k[1] * _ls, 4), round(_k[0] * _ls + _k[1] * _lc, 4), round(_k[2], 4)]}]},)


def window_leaf(R):
    """The east leaf of the window that bangs (fault J8), a loose shape about the line it turns about (its own
    upright through its origin, the hinge's pin), built shut: the leaf runs along +x from 2 mm off that line and
    lies behind it (-z: in the wall), its front PIN behind the line. Two stiles and two rails 4 cm wide, one
    glazing bar across the middle; on the front of the free (meeting) stile a pull, and over it the keep the latch
    drops into. Two surfaces: the frame is the rough rooms' wood, the pull and the keep are the rough rooms'
    painted metal. NO GLASS OF ITS OWN: the west leaf has none either (the shared builder's pane stands in the wall
    behind both), and a pane in this leaf alone made its half of the shut window darker than the other (on the
    Quest setting, flashlight off, 101.7 of 255 beside 113.7: measured in a picture of the night, Dec 15)."""
    S = R['S']
    f, a, b, zb, zf, h = 'frame__wood', PLAY, PLAY + LEAF_W, -PIN - LEAF_T, -PIN, LEAF_H
    S.box(f, a, 0.0, zb, a + FRAME, h, zf)                             # the hinge stile
    S.box(f, b - FRAME, 0.0, zb, b, h, zf)                             # the free stile: the meeting stile
    S.box(f, a + FRAME, 0.0, zb, b - FRAME, FRAME, zf, skip='xX')      # the foot rail
    S.box(f, a + FRAME, h - FRAME, zb, b - FRAME, h, zf, skip='xX')    # the head rail
    bar = (WIN_UP[0] + WIN_UP[1]) / 2 - HINGE[1]                       # the glazing bar, level with the west leaf's
    S.box(f, a + FRAME, bar - 0.0125, zb, b - FRAME, bar + 0.0125, zf - 0.01, skip='xX')
    m, xm, up = 'iron__metal', b - FRAME / 2, HANDLE_UP - HINGE[1]
    for y in (up - 0.06, up + 0.06):                                   # the pull: two feet and an upright grip 3 cm before the stile
        R['tube'](m, (xm, y, zf), (xm, y, zf + 0.03), 0.006, 8, '')
    R['tube'](m, (xm, up - 0.07, zf + 0.03), (xm, up + 0.07, zf + 0.03), 0.007, 8, 'ab')
    k0, k1, ky = b - 0.018, b - 0.002, LATCH_UP - HINGE[1]             # the keep: a rest under the dropped latch and a lip before it
    S.box(m, k0, ky - 0.017, zf, k1, ky - 0.009, zf + 0.020, skip='z')
    S.box(m, k0, ky - 0.009, zf + 0.016, k1, ky + 0.003, zf + 0.020, skip='y')


def window_latch(R):
    """The latch of that window (fault J8), a loose shape about the line it turns about (its own z through its origin,
    the pin, out of the west leaf's meeting stile into the room), built dropped: a round boss on the pin, a flat bar
    1.8 cm wide and 8 mm thick from 1.2 cm behind the pin to 6.5 cm along -x (east, across the meeting stiles), 6 mm
    off the leaf's front, and a knob for the fingers near its end. One part, the rough rooms' painted metal. It
    carries no light."""
    m = 'latch__metal'
    R['tube'](m, (0.0, 0.0, 0.0), (0.0, 0.0, 0.018), 0.011, 10, 'b')
    R['S'].box(m, -LATCH_L, -0.009, 0.006, 0.012, 0.009, 0.014)
    R['tube'](m, (-(LATCH_L - 0.010), 0.0, 0.014), (-(LATCH_L - 0.010), 0.0, 0.028), 0.006, 8, 'b')


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of its origin, and its turn about the upright: 180 degrees, so that each shape's own z
# points north, out of the wall into the room, and its own x west: the leaf runs west from its hinge.
LOOSE = [{'name': 'window_leaf', 'make': window_leaf, 'place': [{'code': 'J8', 'x': HINGE[0], 'z': HINGE[2], 'rot': 180.0, 'y': HINGE[1]}], 'stand_ins': []},
         {'name': 'window_latch', 'make': window_latch, 'place': [{'code': 'J8', 'x': LATCH_AT[0], 'z': LATCH_AT[2], 'rot': 180.0, 'y': LATCH_AT[1]}], 'stand_ins': []}]


def place(name, mat, w, h):
    """Where the next flat piece (w by h metres) of a named patch lies in that patch."""
    c = LAID.setdefault((name, mat), [0.0, 0.0, 0.0, len(LAID)])
    if c[0] > 0.0 and c[0] + w > ROW:
        c[0], c[1], c[2] = 0.0, c[1] + c[2] + GAP, 0.0
    u, v = c[0], c[1]
    c[0] += w + GAP
    c[2] = max(c[2], h)
    return u, v, (0.37 * c[3], 0.61 * c[3])


def hung_light(R):
    """The shade and the stem of the hung night light (LAMPS, the second): a square shade that widens downward, open
    below, on a stem from the ceiling, as in the Loading dock. The builder gives a light this far from a wall no
    fitting, and the partitions are this file's own pieces, on which it hangs none. Painted metal. The inside is a
    skin of its own 8 mm inside the outer one, so that it takes the lamp's light and the outside does not; the rim
    takes the light of the outside. The inside lies in a patch of the light sheet of its own (`hung_lit`).
    On its south side the shade carries a flap that hangs straight down from the mouth: the alcove stands 2.0 m south
    of the light and its front is open in this room (the curtain is the game's and hangs only on the nights the
    hiding spot is open), so without the flap the lamp shone into the alcove and lit its back wall behind a drawn
    curtain. With the foot of the flap FLAP under the light, the lamp's straight light ends on the floor before the
    alcove's front (3.4 m up, 0.21 m out, 0.40 m down: 1.79 m out on the floor, the front at 2.0 m)."""
    x, y, z = HUNG
    a, up, b, down = SHADE
    keep = (x - b - 0.01, x + b + 0.01, CEIL, z - b - 0.01, z + b + 0.01)
    top, foot, t = y + up, y - down, 0.008
    slant = math.sqrt((b - a) ** 2 + (up + down) ** 2)
    def face(pts, w, h, want, line=None, patch='hung'):
        held(pts, keep, 'hung')
        if line is None:
            u, v, off = place(patch, 'metal', w, h)
            lay = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
        else:
            u, v, off = line
            lay = [(u, v + 0.03), (u + w, v + 0.03), (u + w, v + 0.03), (u, v + 0.03)]
        R['S'].quad('metal', pts, [(p + off[0], q + off[1]) for p, q in lay], want, lay=lay, patch=patch)
        return lay[0][0], lay[0][1], off
    for sx, sz in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        px, pz = -sz, sx                                           # along the side
        def ring(r, h):
            return ((x + sx * r - px * r, h, z + sz * r - pz * r), (x + sx * r + px * r, h, z + sz * r + pz * r))
        o0, o1 = ring(b, foot)
        o3, o2 = ring(a, top)
        i0, i1 = ring(b - t, foot)
        i3, i2 = ring(a - t, top - t)
        at = face([o0, o1, o2, o3], 2 * b, slant, (sx, 0.3, sz))                   # the outside
        face([i0, i1, i2, i3], 2 * (b - t), slant, (-sx, -0.3, -sz), patch='hung_lit')   # the inside, lit
        if sz != 1:
            face([o0, o1, i1, i0], 2 * b, t, (0.0, -1.0, 0.0), line=at)            # the rim
            continue
        low = y - FLAP                                                             # the flap on the south side
        f0, f1, g0, g1 = (o0[0], low, o0[2]), (o1[0], low, o1[2]), (o0[0], low, o0[2] - t), (o1[0], low, o1[2] - t)
        j0, j1 = (o0[0], foot, o0[2] - t), (o1[0], foot, o1[2] - t)
        at = face([f0, f1, o1, o0], 2 * b, foot - low, (0.0, 0.0, 1.0))                               # its outside, to the alcove
        face([g0, g1, j1, j0], 2 * b, foot - low, (0.0, 0.0, -1.0), patch='hung_lit')              # its inside, lit
        face([f0, f1, g1, g0], 2 * b, t, (0.0, -1.0, 0.0), line=at)                                 # its foot
        face([f0, g0, j0, o0], t, foot - low, (1.0, 0.0, 0.0), line=at)                             # its two ends
        face([f1, g1, j1, o1], t, foot - low, (-1.0, 0.0, 0.0), line=at)
    q = [(x - a, top, z - a), (x + a, top, z - a), (x + a, top, z + a), (x - a, top, z + a)]
    face(q, 2 * a, 2 * a, UP)                                                      # the top, from above
    face([(p[0] + (t if p[0] < x else -t), top - t, p[2] + (t if p[2] < z else -t)) for p in q], 2 * (a - t), 2 * (a - t), (0.0, -1.0, 0.0), patch='hung_lit')   # and from inside
    R['tube']('metal', (x, top, z), (x, CEIL, z), 0.012, 6, '')                     # the stem


def pieces(R):
    # The confessional and the drinks table were the builder's plain blocks, the first two it made of this room's
    # furniture, in that order. The builder gives every block its place on the scan by counting them: each of the two
    # keeps the number it had, and the count goes on as it did, so every later block wears its scan where it wore it.
    first = R['blocks']
    R['blocks'] += 2
    confessional(R, first + 1)
    drinks_table(R, first + 2)
    hung_light(R)
    f = next(q for q in R['M']['furn'] if q['id'] == 'ropes')
    x0, x1, n, top, sag = f['x0'], f['x1'], 6, f['h'] - 0.08, 0.18
    for z in (f['y0'], f['y1']):
        at = lambda i: (x0 + (x1 - x0) * i / n, top - sag * (1.0 - (2.0 * i / n - 1.0) ** 2), z)
        for i in range(n):
            R['tube']('metal', at(i), at(i + 1), 0.014, 8, '')
    casement(R)
    # the drawings alcove of hiding spot H19 (R191): two sides and a top
    f, t = R['furn']('alcove'), 0.10
    slab = lambda a, y0, c, b, y1, d, skip, mat='plaster': R['obox'](mat, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    slab(f['x0'], 0.0, f['y0'], f['x0'] + t, f['h'] - t, f['y1'], 'yYZ')
    slab(f['x1'] - t, 0.0, f['y0'], f['x1'], f['h'] - t, f['y1'], 'yYZ')
    slab(f['x0'], f['h'] - t, f['y0'], f['x1'], f['h'], f['y1'], 'Z')
    # the two benches (row 30): a seat board on board legs, a rail between them
    for fid in ('bench_p1', 'bench_p2'):
        f = R['furn'](fid)
        x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
        assert x1 - x0 > z1 - z0, 'the bench lies east to west'
        slab(x0, h - 0.06, z0, x1, h, z1, '', 'wood')
        legs = [x0 + 0.20, x1 - 0.26] if x1 - x0 <= 2.0 else [x0 + 0.20, (x0 + x1) / 2 - 0.03, x1 - 0.26]
        for a in legs:
            slab(a, 0.0, z0 + 0.06, a + 0.06, h - 0.06, z1 - 0.06, 'yY', 'wood')
        zm = (z0 + z1) / 2
        for a, b in zip(legs, legs[1:]):
            slab(a + 0.06, 0.14, zm - 0.02, b, 0.24, zm + 0.02, 'xX', 'wood')
    # the three partitions, each 4 cm thinner on its two long faces, and the pictures (row 23)
    x0, z0, x1, z1 = R['ROOM']['rects'][0]
    T = R['T']
    faces = {'north': ('h', z0 + T, 1, 0.05), 'south': ('h', z1 - T, -1, 0.05), 'west': ('v', x0 + T, 1, 0.05), 'east': ('v', x1 - T, -1, 0.05)}
    for fid in ('part1', 'part2', 'part3'):
        f = R['furn'](fid)
        if f['x1'] - f['x0'] > f['y1'] - f['y0']:              # it runs east to west: its long faces look north and south
            faces[fid + ' north'] = ('h', f['y0'] + THIN, -1, THIN, f)
            faces[fid + ' south'] = ('h', f['y1'] - THIN, 1, THIN, f)
        else:
            faces[fid + ' west'] = ('v', f['x0'] + THIN, -1, THIN, f)
            faces[fid + ' east'] = ('v', f['x1'] - THIN, 1, THIN, f)
        partition(R, f, fid)
    for i, (where, mid, wide, lo, hi) in enumerate(PICTURES):
        o, at, side, deep = faces[where][:4]
        if len(faces[where]) > 4:                               # on a partition: inside its outline and under its top
            f = faces[where][4]
            a, b = (f['x0'], f['x1']) if o == 'h' else (f['y0'], f['y1'])
            assert a + 0.2 <= mid - wide / 2 and mid + wide / 2 <= b - 0.2 and hi <= f['h'] - 0.2, 'picture %d hangs off its partition' % i
        picture(R, i, o, at, side, deep, mid, wide, lo, hi)
    # camera C6's bracket on the east wall
    c = next(q for q in R['M']['cams'] if q['code'] == 'C6')
    wall = max(r[2] for r in R['ROOM']['rects']) - R['T']   # the east wall's face
    R['S'].box('iron', wall - 0.015, c['h'] - 0.08, c['y'] - 0.08, wall, c['h'] + 0.08, c['y'] + 0.08, 'X')
    R['tube']('iron', (wall - 0.015, c['h'] + 0.03, c['y']), (c['x'] + 0.10, c['h'] + 0.03, c['y']), 0.02, 8, '')


def side_of(f, k):
    """One standing side of a rectangle of the map ('w', 'e', 'n', 's') as a plane of its own (as in hall.py). Returns
    P, out, along, W, flat: P(s, y, d) is the point s along the side (from its north or west end), y up and d inside
    the outline; out and along are the directions out of the side and along it; W is its width; flat(s, y) is where
    a point of the side lies in the patch of the baked light sheet that the builder's plain block had for this side."""
    x0, z0, x1, z1 = f['x0'], f['y0'], f['x1'], f['y1']
    wx, wz = 2 * ((x1 - x0) / 2), 2 * ((z1 - z0) / 2)       # the plain block's sizes, as the builder wrote them
    if k in 'we':
        sg, xa = (1.0, x0) if k == 'w' else (-1.0, x1)
        return (lambda s, y, d: (xa + sg * d, y, z0 if s == 0.0 else z1 if s == wz else z0 + s)), (-sg, 0.0, 0.0), (0.0, 0.0, 1.0), wz, (lambda s, y: (y, s))
    sg, za = (1.0, z0) if k == 'n' else (-1.0, z1)
    return (lambda s, y, d: (x0 if s == 0.0 else x1 if s == wx else x0 + s, y, za + sg * d)), (0.0, 0.0, -sg), (1.0, 0.0, 0.0), wx, (lambda s, y: (s, y))


def relief(R, f, n, what, mat, sides, eye=None):
    """A closed body on the map's outline of f, from the floor to the map's height, with a flat top. sides: for each
    standing side ('w', 'e', 'n', 's') its sunk fields as (a, b, lo, hi, deep, slope): from a to b along the side
    (metres from its north or west end), from lo to hi up, sunk `deep` into the outline, each edge a slope `slope`
    wide; a field with lo 0 runs down to the floor and has no lower edge; a field may lie in the flat middle of
    another and is then sunk that much more. None (and not a list) makes a side one plain face (a back on a wall,
    never seen: the corners of its neighbours' faces lie on its edges). What is no field lies flat on the outline.
    Every other face ends on the cuts of one grid: the heights of all sides' fields, and along a side the fields'
    ends of that side and of the one opposite. So no edge has another face's corner inside it, the corners between
    two sides and the edges of the top are shared corner by corner.
    The surface `mat`, at the place on the scan of the builder's block number n. The baked light sheet: the faces of
    a side lie in the patch the plain block had for it, where they lie on the outline's plane seen straight on (five
    patches of the block's sizes, in its order: west, east, top, north, south), so every other patch of the room
    keeps its place. eye: a place inside the body from which no face may be seen (a hiding spot's eyes): every face
    looks away from it, or this stops."""
    S = R['S']
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    keep = (x0, x1, h, z0, z1)
    at = (3.0 * R['mix'](n, 31), 3.0 * R['mix'](n, 32))      # the block's place on the scan, as the builder's obox
    wx, wz = 2 * ((x1 - x0) / 2), 2 * ((z1 - z0) / 2)
    V = sorted({0.0, h} | {v for k in sides for q in (sides[k] or ()) for v in q[2:4]})
    cut = {'x': sorted({0.0, wx} | {v for k in 'ns' for q in (sides.get(k) or ()) for v in q[:2]}),
           'z': sorted({0.0, wz} | {v for k in 'we' for q in (sides.get(k) or ()) for v in q[:2]})}

    def put(pts, tex, want, patch):
        held(pts, keep, what)
        a, b, c = pts[0], pts[1], pts[3]
        u, v = [b[i] - a[i] for i in range(3)], [c[i] - a[i] for i in range(3)]
        nn = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
        if sum(nn[i] * want[i] for i in range(3)) < 0:
            nn = (-nn[0], -nn[1], -nn[2])
        ln = math.sqrt(sum(q * q for q in nn))
        assert ln > 1e-12, '%s: a face without area at %r' % (what, (pts,))
        assert abs(sum((pts[2][i] - a[i]) * nn[i] for i in range(3))) / ln < 1e-9, '%s: a face is not flat at %r' % (what, (pts,))
        if eye is not None:
            assert all(sum((eye[i] - p[i]) * nn[i] for i in range(3)) / ln < -1e-6 for p in pts), '%s: a face looks toward the eyes inside it at %r' % (what, (pts,))
        S.quad(mat, pts, [(p + at[0], q + at[1]) for p, q in tex], want, lay=tex, patch='%s %s' % (f['id'], patch))

    for k in ('w', 'e', 'top', 'n', 's'):
        if k == 'top':                                       # the top, on the cuts of the sides
            xs, zs = cut['x'], cut['z']
            px = lambda u: x0 if u == 0.0 else x1 if u == wx else x0 + u
            pz = lambda v: z0 if v == 0.0 else z1 if v == wz else z0 + v
            for i in range(len(xs) - 1):
                for j in range(len(zs) - 1):
                    c = [(xs[i], zs[j]), (xs[i], zs[j + 1]), (xs[i + 1], zs[j + 1]), (xs[i + 1], zs[j])]
                    put([(px(u), h, pz(v)) for u, v in c], [(v, u) for u, v in c], UP, k)
            continue
        P, out, along, W, flat = side_of(f, k)
        face = lambda c: put([P(*q) for q in c], [flat(q[0], q[1]) for q in c], out, k)
        fields = sides.get(k)
        if fields is None:                                   # a plain side
            face([(0.0, 0.0, 0.0), (W, 0.0, 0.0), (W, h, 0.0), (0.0, h, 0.0)])
            continue
        U = cut['z' if k in 'we' else 'x']
        inside = lambda q, s, y: q[0] < s < q[1] and q[2] < y < q[3]
        base = []                                            # how deep the plane lies that each field is sunk into
        for q in fields:
            a, b, lo, hi, deep, slope = q
            assert 0.0 < a and b < W and 0.0 <= lo and hi < h and b - a > 2 * slope and hi - lo > 2 * slope and deep > 0.0, '%s: a field of the %s side does not fit' % (what, k)
            over = [r for r in fields if r is not q and r[0] <= a and b <= r[1] and r[2] <= lo and hi <= r[3]]
            for r in over:                                   # it lies in the flat middle of the field it is sunk into
                assert r[0] + r[5] < a and b < r[1] - r[5] and (r[2] + r[5] < lo or r[2] == 0.0 == lo) and hi < r[3] - r[5], '%s: a field of the %s side lies on the edge of another' % (what, k)
            base.append(sum(r[4] for r in over))
        for i in range(len(U) - 1):
            for j in range(len(V) - 1):
                u0, u1, v0, v1 = U[i], U[i + 1], V[j], V[j + 1]
                um, vm = (u0 + u1) / 2, (v0 + v1) / 2
                own = [m for m, q in enumerate(fields) if inside(q, um, vm)]
                if not own:                                  # no field here: flat on the outline
                    face([(u0, v0, 0.0), (u1, v0, 0.0), (u1, v1, 0.0), (u0, v1, 0.0)])
                    continue
                m = max(own, key=lambda m: base[m])          # the field sunk deepest
                a, b, lo, hi, deep, slope = fields[m]
                d0, d1 = base[m], base[m] + deep
                for w in (u0, u1):
                    assert w in (a, b) or a + slope < w < b - slope, '%s: a cut of the %s side crosses a sloped edge' % (what, k)
                for w in (v0, v1):
                    assert w in (lo, hi) or lo + slope < w < hi - slope or (lo == 0.0 and w < hi - slope), '%s: a cut of the %s side crosses a sloped edge' % (what, k)
                fu = lambda w: a + slope if w == a else b - slope if w == b else w
                fv = lambda w: (lo + slope if lo > 0.0 else lo) if w == lo else hi - slope if w == hi else w
                face([(fu(u0), fv(v0), d1), (fu(u1), fv(v0), d1), (fu(u1), fv(v1), d1), (fu(u0), fv(v1), d1)])   # the field
                if v0 == lo and lo > 0.0:                    # its sloped edges
                    face([(u0, lo, d0), (u1, lo, d0), (fu(u1), fv(lo), d1), (fu(u0), fv(lo), d1)])
                if v1 == hi:
                    face([(u0, hi, d0), (u1, hi, d0), (fu(u1), fv(hi), d1), (fu(u0), fv(hi), d1)])
                if u0 == a:
                    face([(a, v0, d0), (a, v1, d0), (fu(a), fv(v1), d1), (fu(a), fv(v0), d1)])
                if u1 == b:
                    face([(b, v0, d0), (b, v1, d0), (fu(b), fv(v1), d1), (fu(b), fv(v0), d1)])


def confessional(R, n):
    """The confessional (the map's `confessional`; hiding spot H20), shut: see the head of this file."""
    f = R['furn']('confessional')
    hide = next(q for q in R['M']['hides'] if q['obj'] == 'confessional')
    assert f['x0'] < hide['x'] < f['x1'] and f['y0'] < hide['y'] < f['y1'] and hide['ex'] < f['x0'], 'the way into the confessional is from the west'
    wide, deep = f['y1'] - f['y0'], f['x1'] - f['x0']
    post, foot, mid, top, fr0, fr1 = 0.08, 0.20, 0.05, 2.10, 2.24, 2.40      # a corner post; the plinth; half the rail between two panels; the panels' top; the frieze
    half = (foot + top) / 2
    door = (hide['y'] - f['y0'] - 0.40, hide['y'] - f['y0'] + 0.40)          # the door, before the place the player stands in
    panels = lambda a, b: [(a, b, foot, half - mid, 0.012, 0.05), (a, b, half + mid, top, 0.012, 0.05)]
    frieze = lambda w: [(post, w - post, fr0, fr1, 0.02, 0.05)]
    front = panels(post, door[0] - post) + panels(door[1] + post, wide - post) + frieze(wide)
    front.append((door[0], door[1], foot, top, 0.015, 0.05))                                              # the door
    front.append((hide['y'] - f['y0'] - 0.20, hide['y'] - f['y0'] + 0.20, HIDE_EYE - 0.24, HIDE_EYE + 0.24, 0.012, 0.04))   # the lattice in it
    flank = panels(post, deep - post) + frieze(deep)
    relief(R, f, n, 'the confessional', 'wood', {'w': front, 'e': None, 'n': flank, 's': flank}, eye=(hide['x'], HIDE_EYE, hide['y']))


def drinks_table(R, n):
    """The drinks table under its cloth (the map's `drinks`; noise maker N26, whose glasses are the game's): see the
    head of this file. The folds stand at uneven steps and are of uneven widths."""
    f = R['furn']('drinks')
    rim = f['h'] - 0.04
    fold = lambda a, b, deep: (a, b, 0.0, rim, deep, 0.04)
    long = [fold(0.10, 0.24, 0.025), fold(0.40, 0.50, 0.02), fold(0.68, 0.84, 0.025), fold(1.02, 1.12, 0.02), fold(1.30, 1.46, 0.025)]
    short = [fold(0.12, 0.26, 0.025), fold(0.44, 0.60, 0.025)]
    relief(R, f, n, 'the drinks table', 'plaster', {'w': short, 'e': short, 'n': long, 's': long})


def laid(cuts):
    """Where a grid's cuts lie in the light sheet (metres from the first). A step narrower than THIN is laid out WIDE
    wide, so that a face on it (the edge of a sunk board) has texels of its own."""
    out = [0.0]
    for i in range(len(cuts) - 1):
        w = cuts[i + 1] - cuts[i]
        out.append(out[-1] + (WIDE if w < NARROW else w))
    return out


def cells(R, mat, xs, ys, zs, full, keep):
    """A solid made of the cells of a grid (cuts xs, ys, zs; full(i, j, k) says whether a cell is filled): one face
    wherever a filled cell meets an empty one or the outside, none on the floor. Every face ends on the grid's lines,
    so no edge has another face's corner inside it. The faces of one plane lie together in one patch of the light
    sheet, as they lie in the plane, but for thin steps, which are laid out wider (laid). As in office.py and hall.py."""
    cuts = (xs, ys, zs)
    wide = tuple(laid(c) for c in cuts)
    n = [len(c) - 1 for c in cuts]
    held([(xs[0], 0.0, zs[0]), (xs[-1], ys[-1], zs[-1])], keep, 'a grid')
    is_full = lambda c: all(0 <= c[q] < n[q] for q in range(3)) and full(*c)
    flat = ((2, 1), (0, 2), (0, 1))       # the two axes a face is laid out along
    for a in range(3):
        b, d = flat[a]
        for sign in (-1, 1):
            for layer in range(n[a] + 1):
                if a == 1 and sign < 0 and layer == 0:
                    continue
                faces = []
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
                R['S'].patch()
                for p, q in faces:
                    pts, lay, sheet = [], [], []
                    for pp, qq in ((p, q), (p + 1, q), (p + 1, q + 1), (p, q + 1)):
                        c = [0.0, 0.0, 0.0]
                        c[a], c[b], c[d] = cuts[a][layer], cuts[b][pp], cuts[d][qq]
                        pts.append(tuple(c))
                        lay.append((cuts[b][pp] - cuts[b][0], cuts[d][qq] - cuts[d][0]))
                        sheet.append((wide[b][pp], wide[d][qq]))
                    want = [0.0, 0.0, 0.0]
                    want[a] = float(sign)
                    R['S'].quad(mat, pts, lay, tuple(want), lay=sheet)
                R['S'].done()


def held(pts, keep, what):
    """Every corner lies inside keep = (x0, x1, top, z0, z1): the map's outline and height of the piece it belongs to."""
    for p in pts:
        assert keep[0] - 1e-9 <= p[0] <= keep[1] + 1e-9 and p[1] <= keep[2] + 1e-9 and keep[3] - 1e-9 <= p[2] <= keep[4] + 1e-9, '%s leaves its outline at %r' % (what, (p,))


def partition(R, f, fid):
    """A partition: a slab on the map's outline, and in each long face a field sunk THIN for each picture that hangs
    there, ROUND larger than the picture all round (the head of this file)."""
    ew = f['x1'] - f['x0'] > f['y1'] - f['y0']                 # it runs east to west
    a0, a1, t0, t1 = (f['x0'], f['x1'], f['y0'], f['y1']) if ew else (f['y0'], f['y1'], f['x0'], f['x1'])     # along it; through it
    low, high = (' north', ' south') if ew else (' west', ' east')
    fields = {side: [(mid - wide / 2 - ROUND, mid + wide / 2 + ROUND, lo - ROUND, hi + ROUND) for where, mid, wide, lo, hi in PICTURES if where == fid + side] for side in (low, high)}
    al = sorted({a0, a1} | {v for side in fields for q in fields[side] for v in q[:2]})
    ys = sorted({0.0, f['h']} | {v for side in fields for q in fields[side] for v in q[2:]})
    th = [t0, t0 + THIN, t1 - THIN, t1]
    assert al[0] == a0 and al[-1] == a1 and ys[0] == 0.0 and ys[-1] == f['h'] and t1 - t0 > 4 * THIN

    def full(i, j, k):
        ia, it = (i, k) if ew else (k, i)
        s, y = (al[ia] + al[ia + 1]) / 2, (ys[j] + ys[j + 1]) / 2
        side = low if it == 0 else high if it == 2 else None
        return not (side and any(q[0] < s < q[1] and q[2] < y < q[3] for q in fields[side]))

    keep = (f['x0'], f['x1'], f['h'], f['y0'], f['y1'])
    if ew:
        cells(R, 'plaster', al, ys, th, full, keep)
    else:
        cells(R, 'plaster', th, ys, al, full, keep)


def picture(R, i, o, at, side, deep, mid, wide, lo, hi):
    """Picture i: a frame of four rails and a panel set back in it, on a face that runs east to west (o 'h', at = its z)
    or north to south (o 'v', at = its x) and looks toward side (+1 or -1 along the other axis); deep = how far the
    frame stands out of the face. The frame's fronts and the panel are one patch of the light sheet each; the frame's
    thin sides take the light at the edge they meet."""
    S = R['S']
    rail = 0.12 if wide >= 1.8 else 0.09
    back = deep * 0.3                                          # the panel's depth out of the face
    P = (lambda s, y, d: (s, y, at + side * d)) if o == 'h' else (lambda s, y, d: (at + side * d, y, s))
    out = (0.0, 0.0, float(side)) if o == 'h' else (float(side), 0.0, 0.0)
    along = (lambda q: (q, 0.0, 0.0)) if o == 'h' else (lambda q: (0.0, 0.0, q))
    a, b = mid - wide / 2, mid + wide / 2
    off = (0.37 * i, 0.61 * i)                                 # every picture starts at its own place on the surface
    name = 'picture %d' % i

    def flat(mat, s0, y0, s1, y1, d, turn=False):
        lay = [(s0, y0), (s1, y0), (s1, y1), (s0, y1)]
        uvs = [(y + off[0], s + off[1]) if turn else (s + off[0], y + off[1]) for s, y in lay]
        S.quad(mat, [P(s, y, d) for s, y in lay], uvs, out, lay=lay, patch=name)

    def edge(s0, y0, s1, y1, d0, d1, want):
        """A thin side from depth d0 to d1 along the line (s0, y0) to (s1, y1) of the frame's front."""
        ln = abs(s1 - s0) + abs(y1 - y0)
        S.quad('wood', [P(s0, y0, d0), P(s1, y1, d0), P(s1, y1, d1), P(s0, y0, d1)],
               [(off[0], off[1]), (ln + off[0], off[1]), (ln + off[0], d1 - d0 + off[1]), (off[0], d1 - d0 + off[1])],
               want, lay=[(s0, y0), (s1, y1), (s1, y1), (s0, y0)], patch=name)

    flat('wood', a, lo, b, lo + rail, deep)                                   # the bottom and the top rail
    flat('wood', a, hi - rail, b, hi, deep)
    flat('wood', a, lo + rail, a + rail, hi - rail, deep, True)               # the two side rails, the grain turned
    flat('wood', b - rail, lo + rail, b, hi - rail, deep, True)
    flat('plaster', a + rail, lo + rail, b - rail, hi - rail, back)           # the panel
    edge(a, lo, b, lo, 0.0, deep, (0.0, -1.0, 0.0)); edge(a, hi, b, hi, 0.0, deep, (0.0, 1.0, 0.0))                 # the frame's outer sides
    edge(a, lo, a, hi, 0.0, deep, along(-1.0)); edge(b, lo, b, hi, 0.0, deep, along(1.0))
    edge(a + rail, lo + rail, b - rail, lo + rail, back, deep, (0.0, 1.0, 0.0))                                     # and its inner sides
    edge(a + rail, hi - rail, b - rail, hi - rail, back, deep, (0.0, -1.0, 0.0))
    edge(a + rail, lo + rail, a + rail, hi - rail, back, deep, along(1.0))
    edge(b - rail, lo + rail, b - rail, hi - rail, back, deep, along(-1.0))


def casement(R):
    """The casement of the window that bangs as far as it never moves: the fixed frame round the opening and the
    west leaf, shut (see the head of this file). The east leaf and the latch are loose shapes (LOOSE)."""
    w = next(q for q in R['M']['wallmarks'] if q['kind'] == 'window' and q['name'] == 'Window that bangs')
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J8')
    a, b, face = w['x0'], w['x1'], j['wy']                  # the opening along the wall; the wall's face (the room lies north of it)
    sill, head = R['OUTSIDE_WINDOW']['h']
    lo, hi = sill + 0.02, head - 0.02                       # the clear opening between the builder's two boards
    z0, z1, t = face + 0.06, face + 0.10, FRAME             # the casement's depth in the wall; the frame's width
    same = lambda p, q: all(abs(u - v) < 1e-9 for u, v in zip(p, q))
    assert same((a, b), WIN) and abs(face - WIN_FACE) < 1e-9 and same((lo, hi), WIN_UP) and same((z0, z1), WIN_Z), 'the loose leaf and the latch (LOOSE) are placed by the numbers at the head of this file, and the map or the builder say otherwise'
    assert abs(j['wx'] - (a + b) / 2) < 1e-9 and math.hypot(TELL[0] - j['wx'], TELL[2] - j['wy']) < 0.6, 'the tell-tale (OWN_THINGS) is at the map\'s point of fault J8'
    W, n0, t0 = 'wood', R['blocks'], R['tubes']
    blk = lambda p, y0, q, y1, c=z0, d=z1, skip='Z', mat=W: R['obox'](mat, ((p + q) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (q - p) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    mid = (a + b) / 2
    blk(a, lo, a + t, hi, skip='xyYZ')                      # the fixed frame: its two stiles, against the reveals
    blk(b - t, lo, b, hi, skip='XyYZ')
    blk(a + t, lo, b - t, lo + t, skip='xXyZ')              # its bottom rail and its top rail
    blk(a + t, hi - t, b - t, hi, skip='xXYZ')
    blk(a + t, lo + t, a + 2 * t, hi - t, skip='xyYZ')      # the west leaf, shut: its hinge stile, against the frame
    blk(mid - t, lo + t, mid, hi - t, skip='yYZ')           # its meeting stile; the east leaf shuts on its east side
    blk(a + 2 * t, lo + t, mid - t, lo + 2 * t, skip='xXyZ')  # its foot rail and its head rail
    blk(a + 2 * t, hi - 2 * t, mid - t, hi - t, skip='xXYZ')
    bar = (lo + hi) / 2
    blk(a + 2 * t, bar - 0.0125, mid - t, bar + 0.0125, z0 + 0.01, z1, 'xXZ')   # its glazing bar
    # Nine blocks and one tube stood here before (the two leaves as one frame, the bolt, its keep and its lever). The
    # builder gives every block and every tube its place on the scan by counting them: the count goes on as it did,
    # so that every later piece of the room wears its scan where it wore it.
    assert R['blocks'] == n0 + 9 and R['tubes'] == t0, 'the casement is nine blocks and no tube'
    R['tubes'] += 1
