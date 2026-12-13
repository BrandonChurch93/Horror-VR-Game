# The Workshop, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The conservation workshop, 12 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door
# frames, no cornice, a concrete floor, three doors (to the corridor, Storage and the Staff room), no window. The
# work table and the tool bench are plain solids in oak; the chemical cabinets, the spray booth (the hiding spot H5)
# and the sink and kiln are plain solids in the painted metal; the altarpiece under its sheet on the table is a
# plain block and the figure under a dust sheet a cone with a rounded head, both in the wall's plaster.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D7, the door to
# Storage: the door in front of the spray booth's opening (seen from the hiding spot H5 a little left of straight
# ahead; the booth's own wall hides D8 from there), and the doorway one looks into from Storage.
LAMPS = [{'kind': 'night', 'door': 'D7'}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'climate_panel': 'rough'}


def pieces(R):
    """The climate panel of the fault J3 (the map's job: 'The climate alarm goes off', 'Hold the reset, then turn
    the dial back'), on the north wall between the bench and the chemicals cabinet, where the game stands its fault
    box (0.34 by 0.44 by 0.34 m, middle on the wall's face at 1.25 m, with its tell-tale): a steel panel standing
    open round that box, the plate of its display over the opening, and one conduit from its top to the ceiling. All
    of it is the room's painted metal: no part more. The reset, the dial, the alarm lamp and the tell-tale stay the
    game's. The panel's face stands 8 cm off the wall and the game's box 17 cm, and the opening is 3 cm wider than
    the box all round, so that no face of mine lies in a face of the game's."""
    S, tube = R['S'], R['tube']

    def block(x0, y0, z0, x1, y1, z1, skip=''):
        """Shell.box() with the texture laid by the place in the room, so that it runs on from one block of the
        panel to the next and no two blocks show the same piece of it."""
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

    job = next(j for j in R['M']['jobs'] if j['code'] == 'J3')
    xc, wall, yc = job['wx'], job['wy'], 1.25               # the wall's face (north wall: the room is to its south)
    face = wall + 0.08
    xs = (xc - 0.35, xc - 0.20, xc + 0.20, xc + 0.35)       # left side, the opening, right side
    ys = (yc - 0.40, yc - 0.25, yc + 0.25, yc + 0.55)       # under the opening, the opening, over it
    for i in range(3):
        for k in range(3):
            if i == 1 and k == 1:
                continue                                     # the opening: the game's box stands in it
            # faces left out: the back (on the wall) and every face that lies on a neighbour block of the panel
            skip = 'z' + ('' if i == 0 or (i == 2 and k == 1) else 'x') + ('' if i == 2 or (i == 0 and k == 1) else 'X') \
                + ('' if k == 0 or (k == 2 and i == 1) else 'y') + ('' if k == 2 or (k == 0 and i == 1) else 'Y')
            block(xs[i], ys[k], wall, xs[i + 1], ys[k + 1], face, skip)
    block(xc - 0.18, ys[2] + 0.08, face, xc + 0.18, ys[2] + 0.22, face + 0.015, 'z')                # the display's plate
    tube('metal', (xc, ys[3], wall + 0.035), (xc, R['CEIL'], wall + 0.035), 0.02, 8, '')            # the conduit
