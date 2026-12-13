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
# The loose floor grating (the noise maker N11) is shaped here, not as the builder's plain slab: a frame with bars
# across it, inside the map's outline and height of it (2 cm), in the room's painted metal.
OWN_FURNITURE = ('grating',)
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'breaker_cabinet': 'rough', 'grating': 'rough'}


def pieces(R):
    """The breaker cabinet of the fault J1 (the map's job: 'Open the panel and throw the big lever back up'), on the
    east wall where the game stands its fault box (0.34 by 0.44 by 0.34 m, middle on the wall's face at 1.25 m, with
    its tell-tale): a steel cabinet in two parts, one over that box and one under it, each with a row of eight
    breakers on its face, and three conduits from the upper part to the ceiling, held by two straps. All of it is
    the room's painted metal: no part more. The lever, the tell-tale and whatever moves or lights stay the game's.
    The wall to the left and the right of the game's box is left bare: on this wall the game's tell-tale shows only
    at the two sides of its box, 5 cm off the wall, and a cabinet standing round the box hid it from the side
    (measured in live play). The cabinet's face stands 10 cm off the wall and the game's box 17 cm, and each part
    ends 3 cm clear of the box, so that no face of mine lies in a face of the game's."""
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
    zs = (zc - 0.45, zc + 0.45)                             # the cabinet's two sides
    ys = (yc - 0.55, yc - 0.25, yc + 0.25, yc + 0.65)       # the lower part, the game's box between, the upper part
    block(face, ys[0], zs[0], wall, ys[1], zs[1], 'X')
    block(face, ys[2], zs[0], wall, ys[3], zs[1], 'X')
    # two rows of eight breakers: small blocks standing 2.5 cm off the cabinet's face, one row on each part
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

    # ---- the loose floor grating (the noise maker N11; the game lays its own flat block, 0.7 by 0.7 m and 4 cm high,
    # on its middle): a frame of flat bar 5 cm wide round the map's outline and nine bars 6 cm wide across the short
    # way, all 2 cm high, the map's height of it. There is no pit under it: the floor is the builder's and is not cut.
    # A bar is its top face alone, with no sides: a bar's side under the game's block, seen from the end of the bar,
    # is a face seen edge on, and such a face showed as single bright and dark dots on the game's block in live play
    # (measured here, in software drawing). The frame keeps its sides: none of them lies under the block.
    g = R['furn']('grating')
    gx0, gz0, gx1, gz1, gh, fw = g['x0'], g['y0'], g['x1'], g['y1'], g['h'], 0.05
    S.box('metal', gx0, 0.0, gz0, gx1, gh, gz0 + fw, 'y')                       # the frame's two long sides
    S.box('metal', gx0, 0.0, gz1 - fw, gx1, gh, gz1, 'y')
    S.box('metal', gx0, 0.0, gz0 + fw, gx0 + fw, gh, gz1 - fw, 'yzZ')           # and its two short sides, between them
    S.box('metal', gx1 - fw, 0.0, gz0 + fw, gx1, gh, gz1 - fw, 'yzZ')
    bars, bw = 9, 0.06
    gap = (gx1 - gx0 - 2 * fw - bars * bw) / (bars + 1)
    for n in range(bars):
        bx = gx0 + fw + gap + n * (bw + gap)
        S.box('metal', bx, 0.0, gz0 + fw, bx + bw, gh, gz1 - fw, 'yxXzZ')       # the top face alone
