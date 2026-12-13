# The Restrooms, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# A small service room off the lobby, 6 m by 5 m under a 3 m ceiling, with no window: a tiled floor, plain plaster
# walls with a skirting and a frame round each of its two doors (to the lobby, to the Paintings gallery), and no cornice.
# Its solids stand for: the row of three stalls along the south wall (one block of wood; the middle stall is a
# hiding spot), and the counter of sinks under the mirror along the north wall.
# The counter is this file's own piece (OWN_FURNITURE, the lead's order of Dec 12, 3:27 PM MT): the map's block of
# the sinks with three basins sunk into its top (in the wall's plaster, for stone) and a tap of dark metal behind
# each, inside the map's outline and under the map's height of it. The east basin stands where the map has fault J12,
# the tap left running, which a player has to find and turn off. The taps are the room's one part of metal; with it
# the builder makes the night light's fitting of that metal too, as in the other rooms, and not of wall plaster. Over it, on the wall: one long frame in the room's wood with a plain pale pane in the wall's plaster. It
# stands for the mirror of the film's moment T10 and shows nothing: a rough room has no reflection (the README).
# One night light (the lead's ruling R133, Dec 12: one a room without a window, by a door) beside door D22, the door
# to the lobby: the lobby is the room both the Statue's and the Listener's rounds pass, and the spot in front of
# that door is the nearer of the two to what hiding spot H23 looks at (the floor before the middle stall).
# The hand dryer (the map's noise maker N32, which goes off by itself; row 7 of the table of what the kit names and
# the rough rooms do not hold; the lead's order of Dec 12, 10:54 PM MT): a plain box of the room's dark metal on the
# east wall where the map has it, 1.10 to 1.36 m up, 26 cm wide and 16 cm deep, with a short spout under it. The game
# lays its own flat plate on the floor under it in a night; nothing of this piece sounds or moves.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
LAMPS = [{'kind': 'night', 'door': 'D22'}]
OWN_FURNITURE = ('sinks',)
OWN = {'sinks': 'rough', 'mirror': 'stand-in', 'hand_dryer': 'rough'}


def pieces(R):
    S, tube = R['S'], R['tube']
    f = R['furn']('sinks')                                  # the map's block: x0, y0, x1, y1 on the plan, and h
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    top, deep, M = h - 0.07, 0.10, 'plaster'               # the counter's top, 7 cm under the map's height; a basin 10 cm deep
    mid = (x0 + x1) / 2
    off = abs(next(q for q in R['M']['jobs'] if q['code'] == 'J12')['wx'] - mid)      # J12's tap is the east basin's
    xs = [x0] + [mid + k * off + s * 0.23 for k in (-1, 0, 1) for s in (-1, 1)] + [x1]  # the sides of three basins 46 cm wide
    zs = [z0, z0 + 0.15, z1 - 0.10, z1]                     # the back strip with the taps, the basins, the front rim
    UP, flat = (0.0, 1.0, 0.0), lambda a, b, y, c, d: [(a, y, c), (b, y, c), (b, y, d), (a, y, d)]
    plan = lambda a, b, c, d: [(a, c), (b, c), (b, d), (a, d)]
    for i in range(7):
        a, b = xs[i], xs[i + 1]
        for j in range(3):
            c, d = zs[j], zs[j + 1]
            if j == 1 and i % 2 == 1:                       # a basin: its floor, and its four sides down from the top
                S.quad(M, flat(a, b, top - deep, c, d), plan(a, b, c, d), UP, patch='sinks top')
                for pts, want, line in (
                        ([(a, top - deep, c), (b, top - deep, c), (b, top, c), (a, top, c)], (0, 0, 1), [(a, c), (b, c), (b, c), (a, c)]),
                        ([(a, top - deep, d), (b, top - deep, d), (b, top, d), (a, top, d)], (0, 0, -1), [(a, d), (b, d), (b, d), (a, d)]),
                        ([(a, top - deep, c), (a, top - deep, d), (a, top, d), (a, top, c)], (1, 0, 0), [(a, c), (a, d), (a, d), (a, c)]),
                        ([(b, top - deep, c), (b, top - deep, d), (b, top, d), (b, top, c)], (-1, 0, 0), [(b, c), (b, d), (b, d), (b, c)])):
                    S.quad(M, pts, [(0, 0), (b - a, 0), (b - a, deep), (0, deep)], want, lay=line, patch='sinks top')
            else:                                           # the counter's top round the basins
                S.quad(M, flat(a, b, top, c, d), plan(a, b, c, d), UP, patch='sinks top')
        S.quad(M, [(a, 0.0, z1), (b, 0.0, z1), (b, top, z1), (a, top, z1)], [(a, 0.0), (b, 0.0), (b, top), (a, top)], (0, 0, 1), patch='sinks front')
    for x, want in ((x0, (-1, 0, 0)), (x1, (1, 0, 0))):     # the counter's two ends
        for j in range(3):
            c, d = zs[j], zs[j + 1]
            S.quad(M, [(x, 0.0, c), (x, 0.0, d), (x, top, d), (x, top, c)], [(c, 0.0), (d, 0.0), (d, top), (c, top)], want, patch='sinks end %d' % want[0])
    for k in (-1, 0, 1):                                    # a tap behind each basin: an upright and a spout, under the map's height
        x, z = mid + k * off, z0 + 0.075
        tube('iron', (x, top, z), (x, h - 0.01, z), 0.014, 8, 'b')
        tube('iron', (x, h - 0.025, z), (x, h - 0.04, z + 0.11), 0.011, 8, 'b')
    # the mirror's stand-in on the wall over the counter: a frame 5 cm wide and 3 cm deep, 1.05 to 1.95 m up, and the pane
    a, b, lo, hi, w = x0 + 0.10, x1 - 0.10, 1.05, 1.95, 0.05
    S.box('wood', a, hi - w, z0, b, hi, z0 + 0.03, 'z')
    S.box('wood', a, lo, z0, b, lo + w, z0 + 0.03, 'z')
    S.box('wood', a + 0.002, lo + w, z0, a + w, hi - w, z0 + 0.028, 'zyY')
    S.box('wood', b - w, lo + w, z0, b - 0.002, hi - w, z0 + 0.028, 'zyY')
    pa, pb, pl, ph, pz = a + w - 0.01, b - w + 0.01, lo + w - 0.01, hi - w + 0.01, z0 + 0.012
    S.quad(M, [(pa, pl, pz), (pb, pl, pz), (pb, ph, pz), (pa, ph, pz)], [(pa, pl), (pb, pl), (pb, ph), (pa, ph)], (0, 0, 1))
    # the hand dryer N32 on the east wall (row 7)
    n = next(q for q in R['M']['noise'] if q['code'] == 'N32')
    face = max(r[2] for r in R['ROOM']['rects']) - R['T']    # the east wall's face
    assert face - 0.2 < n['x'] < face, 'the hand dryer is on the east wall'
    S.box('iron', face - 0.16, 1.10, n['y'] - 0.13, face, 1.36, n['y'] + 0.13, 'X')
    S.box('iron', face - 0.12, 1.05, n['y'] - 0.05, face - 0.04, 1.10, n['y'] + 0.05, 'Y')
