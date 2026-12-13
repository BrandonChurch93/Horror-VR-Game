# Storage, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A store room 18 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a concrete floor, three doors (to the corridor, the loading dock and the Workshop), no window. The nine runs of
# shelving are plain solids in the painted metal (the builder's part for the map's kind `rack`); the wardrobe (the
# hiding spot H3), the crate pile and the small crate are plain solids in oak; the five figures under dust sheets
# (the hiding spot H4 is among them) are a cone with a rounded head each, in the wall's plaster. Four surfaces.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D6, the door to the
# loading dock, at the west end of the middle aisle: the lit thing behind whatever stands in that aisle.
# One more of the same kind (the lead's rule (1) of Dec 12, 10:54 PM MT: from inside a hiding spot a creature's
# stand-in at the spot's one place must be made out; at most one more small lamp a room, nothing else changed). It
# stands low on the south wall, 1.3 m up, beside the one place that the wardrobe (H3) sees a creature stand in:
# 14.61, 9.51 on the map, 2.7 m from the spot, between the first shelving of the south row and the wall. From inside
# the wardrobe that place is seen against the foot of this wall and the floor before it, and the smallest stand-in is
# 1.0 m tall: a light at the kind's usual 3.0 m lights the wall above it and leaves it unseen (measured). 0.15 m out
# from the wall's face; 15.35 m along, 0.7 m east of the place, clear of what stands there.
LAMPS = [{'kind': 'night', 'door': 'D6'}, {'kind': 'night', 'at': (15.35, 1.3, 9.70)}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'water_pipe': 'rough', 'camera_bracket': 'rough'}


def pieces(R):
    """The water pipe of the fault J4 (the map's job: 'A pipe bursts', 'Turn the wheel valve shut with both hands'),
    on the north wall where the game stands its fault box (0.34 by 0.44 by 0.34 m, middle on the wall's face at
    1.25 m, with its tell-tale): a main along the whole wall at 3.0 m, in six lengths with a collar at each joint and
    a bracket under each length, and a branch that drops from a tee over the box, through it, to the floor. All of it
    is the room's painted metal: no part more. The wheel valve, the tell-tale and the water stay the game's. The
    pipe is whole: the split is there only on a night when the pipe has burst, so it is not joined into this file
    (the lead's order of Dec 12, 1:48 PM MT)."""
    S, tube = R['S'], R['tube']
    job = next(j for j in R['M']['jobs'] if j['code'] == 'J4')
    x0, z0, x1, z1 = R['ROOM']['rects'][0]
    wall = job['wy']                                       # the north wall's face (the room is to its south)
    west, east = x0 + R['M']['wall'], x1 - R['M']['wall']  # the faces of the west and the east wall
    y, z, r = 3.0, wall + 0.12, 0.05                       # the main: 10 cm across, 7 cm clear of the wall
    n = 6
    cut = [west + (east - west) * i / n for i in range(n + 1)]
    for a, b in zip(cut, cut[1:]):
        tube('metal', (a, y, z), (b, y, z), r, 8, '')
        m = a + 0.7 * (b - a)                              # clear of the tee, which stands near the middle of the second length
        S.box('metal', m - 0.02, y - r - 0.04, wall, m + 0.02, y - r, z + r + 0.02, skip='z')     # its bracket
    for x in cut[1:-1]:
        tube('metal', (x - 0.05, y, z), (x + 0.05, y, z), 0.07, 8, 'ab')                           # a collar
    xj = job['wx']
    tube('metal', (xj - 0.07, y, z), (xj + 0.07, y, z), 0.07, 8, 'ab')                             # the tee
    tube('metal', (xj, y - r, z), (xj, 0.0, z), 0.04, 8, '')                                       # the branch

    # ---- what holds camera 8 (the map's C8): the game draws the camera as a box 0.2 by 0.14 by 0.2 m with a red
    # light, 0.35 m in front of the south wall and 3.3 m up, and nothing joins it to the wall. Here: a wall plate, an
    # arm from the plate to the back of the game's box, a conduit from the plate to the ceiling and an aerial that
    # stands on the arm behind the box, all in the room's painted metal. All of it stands behind the feed's own
    # lens, which stands 0.2 m in front of the box and 0.1 m under its middle (src/game/tablet.js) and must see
    # none of it.
    c = next(c for c in R['M']['cams'] if c['code'] == 'C8')
    south = z1 - R['M']['wall']                             # the south wall's face (the room is to its north)
    cx, cy, back = c['x'], c['h'], c['y'] + 0.10            # the back of the game's box
    S.box('metal', cx - 0.07, cy - 0.09, south - 0.012, cx + 0.07, cy + 0.09, south, 'Z')      # the wall plate
    S.box('metal', cx - 0.02, cy - 0.02, back, cx + 0.02, cy + 0.02, south - 0.012, 'Z')       # the arm
    tube('metal', (cx, cy + 0.09, south - 0.03), (cx, R['CEIL'], south - 0.03), 0.012, 8, '')  # the conduit
    tube('metal', (cx, cy + 0.02, back + 0.03), (cx, cy + 0.27, back + 0.03), 0.008, 8, 'b')   # the aerial, up from the arm
