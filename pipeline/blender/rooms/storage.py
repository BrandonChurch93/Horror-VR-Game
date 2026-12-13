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
LAMPS = [{'kind': 'night', 'door': 'D6'}]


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
