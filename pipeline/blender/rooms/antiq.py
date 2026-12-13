# Antiquities, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A public gallery: plastered walls with skirting, cornice and door surrounds, a stone floor. The colossal head, the
# tomb chamber's walls and roof slab, the relief wall, the jackals and the winged bull are plain solids in the wall's
# plaster (the map's stone); the gilded shrine and the upright sarcophagus are in the painted metal; the bases of the
# table cases and of the wall cases are oak. The glass of the cases is a part of its own (`case`), one draw call more
# than the four.
ROUGH = True
# One small night light over the door a creature comes in by (README, Lamps).
LAMPS = [{'kind': 'night', 'door': 'D14'}, {'kind': 'night', 'at': (43.31, 4.4, 24.8)}, {'kind': 'night', 'at': (57.2, 2.31, 20.34)}]
# The tomb chamber's walls overlap at its corners in the map (0.3 m by 0.3 m at each). As plain solids two of their
# faces then lie in one plane there, and the one shut in takes its baked light from whatever lies beside it in the
# sheet: a pale upright strip on the chamber's south-west corner once the relief wall's end was lit (seen Dec 12).
# So the east wall and the two halves of the west wall are made here, each cut back to where it meets the north and
# south walls, with no face at the joint. Inside the map's outline and height of each.
OWN_FURNITURE = ('tomb1', 'tomb4', 'tomb5')


def pieces(R):
    north, south_w, south_e = R['furn']('tomb0'), R['furn']('tomb2'), R['furn']('tomb3')
    for fid, lo, hi, skip in (('tomb1', north['y1'], south_e['y0'], 'zZ'), ('tomb4', north['y1'], None, 'z'), ('tomb5', None, south_w['y0'], 'Z')):
        f = R['furn'](fid)
        z0, z1 = f['y0'] if lo is None else lo, f['y1'] if hi is None else hi
        R['obox']('plaster', ((f['x0'] + f['x1']) / 2, f['h'] / 2, (z0 + z1) / 2), R['AX'], R['AY'], R['AZ'], (f['x1'] - f['x0']) / 2, f['h'] / 2, (z1 - z0) / 2, 'y' + skip)
