# The Plant room, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The boiler room, 10 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a concrete floor, two doors (to the corridor and the Staff room), no window. The two boilers (the hiding
# spot H7 is the gap between them), the chiller and the loose floor grating are plain solids in the painted metal;
# the water tank is a plain cylinder in the same metal; the bench is a plain solid in oak.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D5, the door to
# the corridor: the door straight ahead of the gap between the boilers (the hiding spot H7; the west boiler hides
# D9 from there, and D9 has the Staff room's night light on its other side).
LAMPS = [{'kind': 'night', 'door': 'D5'}]


def pieces(R):
    """The breaker cabinet of the fault J1 (the map's job: 'Open the panel and throw the big lever back up'), on the
    east wall where the game stands its fault box (0.34 by 0.44 by 0.34 m, middle on the wall's face at 1.25 m, with
    its tell-tale): a steel cabinet standing open round that box, two rows of breakers on its face and three conduits
    from its top to the ceiling, held by two straps. All of it is the room's painted metal: no part more. The lever,
    the tell-tale and whatever moves or lights stay the game's. The cabinet's face stands 10 cm off the wall and the
    game's box 17 cm, and the opening is 3 cm wider than the box all round, so that no face of mine lies in a face
    of the game's."""
    S, tube = R['S'], R['tube']

    def block(x0, y0, z0, x1, y1, z1, skip=''):
        """Shell.box() with the texture laid by the place in the room, so that it runs on from one block of the
        cabinet to the next and no two blocks show the same piece of it."""
        faces = {
            'x': ([(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], (2, 1), (-1, 0, 0)),
            'X': ([(x1, y0, z0), (x1, y0, z1), (x1, y1, z1), (x1, y1, z0)], (2, 1), (1, 0, 0)),
            'y': ([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], (0, 2), (0, -1, 0)),
            'Y': ([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], (0, 2), (0, 1, 0)),
            'z': ([(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0)], (0, 1), (0, 0, -1)),
            'Z': ([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], (0, 1), (0, 0, 1)),
        }
        for k, (pts, (a, b), want) in faces.items():
            if k not in skip:
                S.quad('metal', pts, [(p[a], p[b]) for p in pts], want)

    job = next(j for j in R['M']['jobs'] if j['code'] == 'J1')
    wall, zc, yc = job['wx'], job['wy'], 1.25               # the wall's face (east wall: the room is to its west)
    face = wall - 0.10
    zs = (zc - 0.45, zc - 0.20, zc + 0.20, zc + 0.45)       # left side, the opening, right side
    ys = (yc - 0.55, yc - 0.25, yc + 0.25, yc + 0.65)       # under the opening, the opening, over it
    for i in range(3):
        for k in range(3):
            if i == 1 and k == 1:
                continue                                     # the opening: the game's box stands in it
            # faces left out: the back (on the wall) and every face that lies on a neighbour block of the cabinet
            skip = 'X' + ('' if i == 0 or (i == 2 and k == 1) else 'z') + ('' if i == 2 or (i == 0 and k == 1) else 'Z') \
                + ('' if k == 0 or (k == 2 and i == 1) else 'y') + ('' if k == 2 or (k == 0 and i == 1) else 'Y')
            block(face, ys[k], zs[i], wall, ys[k + 1], zs[i + 1], skip)
    # two rows of eight breakers: small blocks standing 2.5 cm off the cabinet's face, over and under the opening
    for y in (ys[2] + 0.14, ys[0] + 0.10):
        for n in range(8):
            z = zs[0] + 0.075 + 0.10 * n
            block(face - 0.025, y, z, face, y + 0.10, z + 0.05, 'X')
    # three conduits from the cabinet's top to the ceiling, 1.5 cm clear of the wall, and two straps that hold them
    top, ceil = ys[3], R['CEIL']
    for z in (zc - 0.25, zc, zc + 0.25):
        tube('metal', (wall - 0.035, top, z), (wall - 0.035, ceil, z), 0.02, 8, '')
    for y in (top + 0.60, top + 1.30):
        block(wall - 0.06, y, zc - 0.31, wall, y + 0.04, zc + 0.31, 'X')
