# The Security office, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# Where the night starts: a small room, 6 m by 5 m under a 3 m ceiling, with a floor of boards, plain plaster walls
# with a skirting and a frame round each of its two doors (to the Sculpture court, to the lobby), and no cornice.
# Its solids stand for: the desk with its row of monitors under the window onto the lobby (a block of wood with a lit
# panel on its front and back), the lockers on the south wall (a block of painted metal; one locker is a hiding
# spot), and the shelf with the kettle and the mugs (a block of wood).
# The camera recorder rack beside the desk is this file's own piece (the lead's order of Dec 12, 4:59 PM MT: a rough
# set-piece at each fault; J11, "The cameras drop out", is fixed at this rack): see pieces(R).
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (the lead's ruling R133, Dec 12: one a room without a window, by a door) beside door D20, the door
# to the Sculpture court: the court is where the Statue wakes, and D20 is the one door of the two that lies in what
# hiding spot H22 looks at (the lockers look north; the door to the lobby lies far to the right of that view).
LAMPS = [{'kind': 'night', 'door': 'D20'}]
OWN_FURNITURE = ('recorder',)
OWN = {'recorder': 'rough'}


# The camera recorder rack of fault J11, in the room's painted metal as the map's block was (no part more, no draw
# call more), inside the map's outline (25.0 to 25.8, 35.2 to 36.2) and height (2.0 m): a carcass whose front stands
# 6 cm inside the outline's front, a rail down each side of that front, and seven units between the rails, each with
# two grab handles: four under the bay of the recorder and three over it. The bay itself (1.00 to 1.50 m up) is left
# empty and bare: there the game stands its own fault box (0.34 by 0.44 by 0.34 m, its middle on the outline's front
# at 1.25 m) and its red tell-tale (`src/game/things.js`). The box's back 11 cm stand inside the carcass (its front
# face is at 36.14, the box reaches from 36.03 to 36.37), so the box looks let into the bay; no unit or handle
# comes nearer than 3 cm to it and nothing of this piece stands in front of it. In the film, which has no such box,
# the bay is a bare stretch of the carcass's front.
def pieces(R):
    f = R['furn']('recorder')
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    M = 'metal'
    blk = lambda a, y0, c, b, y1, d, skip='': R['obox'](M, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    face, proud = z1 - 0.06, z1 - 0.012                     # the carcass's front; the units' fronts; the handles end at z1
    blk(x0, 0.0, z0, x1, h, face, 'y')                      # the carcass
    for a in (x0, x1 - 0.05):                               # a rail down each side of the front
        blk(a, 0.0, face, a + 0.05, h, z1, 'yz')
    lo, hi = 1.25 - 0.22 - 0.03, 1.25 + 0.22 + 0.03         # the bay of the game's box, 3 cm clear of it: 1.00 to 1.50 m
    for u0, u1 in ((0.12, 0.30), (0.315, 0.495), (0.51, 0.69), (0.705, lo - 0.025), (hi, 1.59), (1.605, 1.785), (1.80, 1.93)):
        blk(x0 + 0.07, u0, face, x1 - 0.07, u1, proud, 'z')
        for a in (x0 + 0.10, x1 - 0.115):
            blk(a, u0 + 0.03, proud, a + 0.015, u1 - 0.03, z1, 'z')
