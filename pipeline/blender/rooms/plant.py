# The Plant room, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The boiler room, 10 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a concrete floor, two doors (to the corridor and the Staff room), no window. All six pieces of its
# furniture are shaped here (OWN_FURNITURE, pieces(R) below), each inside the map's outline and height of it and in
# a surface the room has: the two boilers (the hiding spot H7 is the gap between them), the chiller, the water tank
# and the loose floor grating in the painted metal, the bench in the oak. The boilers, the chiller and the tank
# stop sight in the game's rules over their whole outlines (data/sight.u8), so each is closed to its outline from
# the floor up to 1.75 m at the least (ruled by the lead Dec 13, 2026): only their faces are shaped, in relief no
# deeper than 6 cm, and what is above 1.75 m. A boiler is not hollow, and the two faces the gap lies between are
# whole. Over the furniture, in the same metal: a flue from each boiler to the ceiling, two pipes along the north
# wall with a pair of risers from each boiler, two pipes from the chiller and one from the tank to the ceiling.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It hangs on the south wall beside
# D5, the door to the corridor, 3.0 m up (as high as it hung over that door until Dec 13) and 1.4 m west of the
# door's middle: straight ahead of the gap between the boilers (the hiding spot H7), in the middle of the slot the
# gap's view is. The lead's order R260 of Dec 13, 2026 and its ruling of 2:56 PM MT: what counts at H7 is that a
# creature before the gap's mouth can be made out from inside, and "a dark figure needs lit floor or wall behind it
# along its height". Over D5 the light stood at the left edge of that slot, and a figure in the slot stood before
# the unlit wall: the Statue's stand-in was made out by 36 squares at 3 m and 10 at 6 m (desktop; 50 and 16 on the
# Quest setting); with the light straight ahead by 285 and 155 (323 and 172). MEASURED Dec 13 with the checker's
# line `hidesee`. (The west boiler hides D9 from the gap, and D9 has the Staff room's night light on its other side.)
# One more of the same kind (R260: from inside the gap the dark room read as black on the checker's line `hides`,
# under 5 in 100 of the view brighter than 16 of 255, as the game leaves the view and turned half round). It hangs
# on the north wall in the gap between the boilers, 2.2 m up: under the two pipes that cross the gap at 2.8 and
# 3.1 m (at the kind's usual 3.0 m they ran through its shade: a first try) and under the boilers' tops at 2.4 m.
# It lights the two boilers' faces at the north end of the gap and the gap's floor, behind a player who looks out
# of the gap. The view out of the gap toward the room is a slot a fifth of the view wide between the boilers'
# faces: with the light straight ahead it reads 2.23 in 100 (desktop) and 1.70 (Quest setting), and the line
# `hides` is met by the view turned half round alone (MEASURED Dec 13).
LAMPS = [{'kind': 'night', 'at': (53.6, 3.0, 9.69)}, {'kind': 'night', 'at': (53.6, 2.2, 0.31)}]
# The loose floor grating (the noise maker N11) is shaped here, not as the builder's plain slab: a frame with bars
# across it, inside the map's outline and height of it (2 cm), in the room's painted metal.
# The two boilers, the chiller, the water tank and the bench are the large furniture of the rough pass (the lead's
# order of kinds, Dec 12, 2026: kind 4, plain shapes joined into the surfaces the room has, no draw call more).
OWN_FURNITURE = ('grating', 'boiler_a', 'boiler_b', 'chiller', 'tank', 'plant_bench')
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'breaker_cabinet': 'rough', 'grating': 'rough', 'flues': 'rough', 'pipes': 'rough'}
# The big lever of the fault J1 (request R300, the lead's mail 251 of Dec 14, 2026: the moving part of a fault for
# good, on both Play settings; J1 is the trial of the way). It is a loose shape (README, LOOSE and OWN_THINGS): a
# model of its own, public/props/breaker_lever.glb, built by --room plant --props 1, which the game holds as the body
# breaker_lever@J1 and which starts left out. It is no part of the room's file and of no bake. The night shows it
# and turns it with the job's own progress. What stands behind it for good is the room's (pieces(R) below): a panel
# face between the cabinet's two parts and two lugs on it that the lever's hub turns between.
# The lever's own space: its origin lies on the line it turns about, which is its own x; y is up; z is out of the
# wall. Its place turns it -90 degrees about the upright, so that its z points west into the room and its x south
# along the wall. It is built with the lever UP (the breaker in, no fault): the arm rises 50 degrees over level.
# A turn of +100 degrees about its own x (right-handed: the handle comes toward the room and goes down) is the
# lever DOWN, as the fault leaves it, 50 degrees under level.
PIVOT = (59.74, 1.25, 2.6)         # the line the lever turns about (x, height, z): 4 cm before the panel's face, at the height of the map's point of J1; pieces() stops if the map or the panel say otherwise
PANEL = 0.07                       # how far the panel's face stands off the wall (the cabinet's face: 0.10)
ARM = 0.36                         # from the line it turns about to the middle of the handle (metres)
UP, SWING = 50.0, 100.0            # the arm over level with the lever up, and the turn from up to down (degrees)
TELL = (59.78, 1.40, 2.32)         # the night's red tell-tale: a flat mark on the panel's face, 28 cm north of the lever and 15 cm over its hub
# Where the night's small red light of the fault stands while the fault is on (request R367 of the night builder, the
# lead's mail 418 of Dec 15, 2026; the field `light` of src/game/own.js, R356): 29 cm out into the room before the line the
# lever turns about and 5 cm over it, so that it falls on the lever and not beside it. The mark (TELL) stays where it is.
# It lies in the plane the arm swings in: thrown up, the arm goes through this place at about four tenths of its way.
LIGHT = (59.45, 1.30, 2.6)
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J1. `tell` and `face`
# as for any listed fault; `move` is the new field of R300, one part: the body that moves, how (a turn about the
# body's own x through its origin), the degrees with the lever down as the fault leaves it (`from`) and up (`to`),
# and the point of the handle the hand takes, in metres from the origin in the lever's own space with the lever at
# `from`: the middle of the handle.
import math
OWN_THINGS = ({'code': 'J1', 'tell': list(TELL), 'face': [-1, 0], 'light': list(LIGHT),
               'move': [{'body': 'breaker_lever', 'kind': 'turn', 'axis': 'x', 'from': SWING, 'to': 0.0,
                         'grip': [0.0, round(ARM * math.sin(math.radians(UP - SWING)), 4), round(ARM * math.cos(math.radians(UP - SWING)), 4)]}]},)


def breaker_lever(R):
    """The big lever of the breaker cabinet (fault J1), a loose shape about the line it turns about (its own x through
    its origin), built with the lever up: a hub 6 cm across and 8 cm long on that line, a flat arm 3 cm wide and
    1.6 cm thick rising 50 degrees over level out of the wall (+z), and across its end a round handle 3.6 cm thick
    and 14 cm long, its middle 36 cm from the line. One part, the room's painted metal. It carries no light."""
    M = 'lever__metal'
    a = math.radians(UP)
    d = (0.0, math.sin(a), math.cos(a))                            # along the arm
    n = (0.0, -math.cos(a), math.sin(a))                       # across it, in the plane it swings in (x, d, n: right-handed)
    end = (0.0, d[1] * ARM, d[2] * ARM)
    R['tube'](M, (-0.04, 0.0, 0.0), (0.04, 0.0, 0.0), 0.03, 12, 'ab')
    R['obox'](M, (0.0, d[1] * ARM / 2, d[2] * ARM / 2), (1.0, 0.0, 0.0), d, n, 0.015, ARM / 2, 0.008, 'yY')
    R['tube'](M, (-0.07, end[1], end[2]), (0.07, end[1], end[2]), 0.018, 10, 'ab')


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of the line it turns about, and its turn about the upright.
LOOSE = [{'name': 'breaker_lever', 'make': breaker_lever, 'place': [{'code': 'J1', 'x': PIVOT[0], 'z': PIVOT[2], 'rot': -90.0, 'y': PIVOT[1]}], 'stand_ins': []}]


def pieces(R):
    """The breaker cabinet of the fault J1 (the map's job: 'Open the panel and throw the big lever back up'), on the
    east wall where the game stands its fault box (0.34 by 0.44 by 0.34 m, middle on the wall's face at 1.25 m, with
    its tell-tale) until the room's record lists J1: a steel cabinet in two parts, one over that box and one under
    it, each with a row of eight breakers on its face, and three conduits from the upper part to the ceiling, held by
    two straps. Between the two parts, where the game's box stood (request R300, the lead's mail 251 of Dec 14): a
    panel face 0.9 m wide and 0.5 m high, 7 cm off the wall and so 3 cm behind the cabinet's face, and on it two lugs
    8 cm high, 2 cm thick and 6.5 cm deep, 9 cm apart, which the hub of the lever turns between. All of it is the
    room's painted metal: no part more. The lever is a loose shape of this file (LOOSE above); the red tell-tale
    and whatever lights stay the game's, the tell-tale as a flat mark on the panel's face at TELL (OWN_THINGS).
    The wall to the left and the right of the cabinet is left bare."""
    S, tube = R['S'], R['tube']
    import math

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
    # the panel between the two parts and the two lugs of the lever's hub (R300); the panel's top and foot lie against
    # the two parts and are left out, as is the back of every block of the cabinet
    panel = wall - PANEL
    block(panel, ys[1], zs[0], wall, ys[2], zs[1], 'XyY')
    for z in (zc - 0.065, zc + 0.045):
        block(panel - 0.065, yc - 0.04, z, panel, yc + 0.04, z + 0.02, 'X')
    assert max(abs(p - q) for p, q in zip(PIVOT, (panel - 0.04, yc, zc))) < 1e-9, 'the lever (LOOSE) turns about a line 4 cm before the panel\'s face, at the map\'s point of fault J1'
    assert abs(TELL[0] - panel) < 1e-9 and ys[1] + 0.03 < TELL[1] < ys[2] - 0.03 and zs[0] + 0.07 < TELL[2] < zc - 0.14, 'the tell-tale (OWN_THINGS) lies on the panel\'s face, clear of the lever'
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

    lathe = R['lathe']

    def wb(mat, a0, lo, c0, a1, hi, c1, skip=''):
        """A block as S.box makes it, its faces textured by their place in the room."""
        faces = {
            'x': ([(a0, lo, c0), (a0, lo, c1), (a0, hi, c1), (a0, hi, c0)], 2, (-1, 0, 0)),
            'X': ([(a1, lo, c0), (a1, lo, c1), (a1, hi, c1), (a1, hi, c0)], 2, (1, 0, 0)),
            'y': ([(a0, lo, c0), (a1, lo, c0), (a1, lo, c1), (a0, lo, c1)], 1, (0, -1, 0)),
            'Y': ([(a0, hi, c0), (a1, hi, c0), (a1, hi, c1), (a0, hi, c1)], 1, (0, 1, 0)),
            'z': ([(a0, lo, c0), (a1, lo, c0), (a1, hi, c0), (a0, hi, c0)], 0, (0, 0, -1)),
            'Z': ([(a0, lo, c1), (a1, lo, c1), (a1, hi, c1), (a0, hi, c1)], 0, (0, 0, 1)),
        }
        for k, (pts, how, want) in faces.items():
            if k not in skip:
                uvs = [((q[0], q[1]), (q[0], q[2]), (q[2], q[1]))[how] for q in pts]
                S.quad(mat, pts, uvs, want)

    # ---- the two boilers (the map's `boiler_a`, `boiler_b`: each 1.8 m wide, 2.5 m deep, 2.4 m high, their backs
    # 35 cm off the north wall; the hiding spot H7 is the gap 0.8 m wide between them). A boiler is a casing the
    # size of the map's solid: its two sides, its back and its top are the solid's own faces, whole, so the gap
    # between the two is as it was, and it is not hollow. Its front alone is shaped, in relief: a panel 6 cm back
    # between the two sides and under the top, and on it a door in the upper part, the burner's box under it and
    # two gauges beside the door, none of them standing out past the map's outline.
    # Over each boiler, above the map's height of it: a flue to the ceiling, and two risers to the two pipes that
    # run along the north wall (see the pipes below).
    ceil = R['CEIL']
    north = R['ROOM']['rects'][0][1] + R['M']['wall']      # the north wall's face (the room is to its south)
    py = (2.80, 3.10)                                       # the two pipes along the north wall: their heights
    pz = north + 0.12
    for fid in ('boiler_a', 'boiler_b'):
        f = R['furn'](fid)
        x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
        s, d, t = 0.15, 0.06, 0.06                          # a side's width; how far back the front is; the top's thickness
        wb('metal', x0, 0.0, za, x0 + s, h - t, zb, 'yYX')                        # the west side: outside, back, front
        wb('metal', x1 - s, 0.0, za, x1, h - t, zb, 'yYx')                        # the east side
        wb('metal', x0, h - t, za, x1, h, zb, 'y')                                # the top
        S.quad('metal', [(x0 + s, h - t, zb - d), (x1 - s, h - t, zb - d), (x1 - s, h - t, zb), (x0 + s, h - t, zb)],
               [(x0 + s, zb - d), (x1 - s, zb - d), (x1 - s, zb), (x0 + s, zb)], (0, -1, 0))    # its underside over the front
        wb('metal', x0 + s, 0.0, za, x1 - s, h - t, zb - d, 'yYxX')               # between them: the back and the front
        for a0, a1, want in ((x0 + s, x0 + s, (1, 0, 0)), (x1 - s, x1 - s, (-1, 0, 0))):
            S.quad('metal', [(a0, 0.0, zb - d), (a0, 0.0, zb), (a0, h - t, zb), (a0, h - t, zb - d)],
                   [(zb - d, 0.0), (zb, 0.0), (zb, h - t), (zb - d, h - t)], want)    # the two sides' faces in the recess
        xm, fr = (x0 + x1) / 2, zb - d                                            # the middle; the front's face
        wb('metal', xm - 0.50, 0.95, fr, xm + 0.22, 2.05, fr + 0.03, 'z')         # the door
        wb('metal', xm - 0.46, 1.40, fr + 0.03, xm - 0.42, 1.60, fr + 0.06, 'z')  # its handle
        wb('metal', xm - 0.30, 0.20, fr, xm + 0.30, 0.75, fr + 0.04, 'z')         # the burner's box
        tube('metal', (xm, 0.48, fr + 0.04), (xm, 0.48, fr + 0.06), 0.09, 8, 'b')                 # its fan's cover
        for gy in (1.45, 1.75):
            tube('metal', (xm + 0.46, gy, fr), (xm + 0.46, gy, fr + 0.03), 0.07, 8, 'b')          # a gauge
        tube('metal', (xm, h, za + 0.55), (xm, ceil, za + 0.55), 0.16, 8, '')                     # the flue
        tube('metal', (xm, h, za + 0.55), (xm, h + 0.05, za + 0.55), 0.19, 8, 'ab')               # its collar on the top
        for k, px in enumerate((xm - 0.45, xm + 0.45)):                           # two risers, to the lower and the upper pipe
            tube('metal', (px, h, za + 0.20), (px, py[k], za + 0.20), 0.04, 8, '')
            tube('metal', (px, py[k], za + 0.24), (px, py[k], pz), 0.04, 8, 'a')
            tube('metal', (px - 0.06, py[k], pz), (px + 0.06, py[k], pz), 0.065, 8, 'ab')         # the tee on the pipe

    # ---- the pipes along the north wall: two, 8 cm across, 8 cm clear of the wall, at 2.8 and 3.1 m, from the
    # west wall to the east wall, in five lengths each with a collar at each joint and a bracket under each
    # length. They run behind and over the boilers and cross the gap between them 0.4 m over the boilers' tops.
    # Nothing stands on the floor of the gap or in front of it.
    x0, z0, x1, z1 = R['ROOM']['rects'][0]
    west, east = x0 + R['M']['wall'], x1 - R['M']['wall']
    n = 5
    cut = [west + (east - west) * i / n for i in range(n + 1)]
    for y in py:
        for a, b in zip(cut, cut[1:]):
            tube('metal', (a, y, pz), (b, y, pz), 0.04, 8, '')
        for x in cut[1:-1]:
            tube('metal', (x - 0.04, y, pz), (x + 0.04, y, pz), 0.055, 8, 'ab')   # a collar
    for a, b in zip(cut, cut[1:]):
        m = a + 0.3 * (b - a)
        wb('metal', m - 0.02, py[0] - 0.08, north, m + 0.02, py[1] + 0.08, north + 0.03, 'z')     # a bracket: a flat bar behind both

    # ---- the chiller (the map's `chiller`: 2.2 by 2.2 m, 1.9 m high): a casing 6 cm inside the map's outline, to
    # 1.76 m, with a post at each corner at the outline; between the posts on its west and its south side, the two
    # the doors look at, ten louvre slats out to the outline; on its top the fan's cowl, a ring with a sunk middle,
    # to the map's height. Two pipes from its top to the ceiling, above the map's height of it. Nothing of it is
    # open: a straight line through the outline under 1.75 m meets the casing or a post.
    f = R['furn']('chiller')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    i, top, p = 0.06, h - 0.14, 0.10                        # how far in the casing stands; its top (1.76 m: over a standing player's eyes); a post's width
    wb('metal', x0 + i, 0.0, za + i, x1 - i, top, zb - i, 'y')                    # the casing
    for a in (x0, x1 - p):
        for c in (za, zb - p):
            wb('metal', a, 0.0, c, a + p, top, c + p, 'y')                        # a corner post
    for k in range(10):
        y = 0.25 + k * 0.14
        wb('metal', x0, y, za + p, x0 + i, y + 0.05, zb - p, 'XzZ')               # a slat on the west side
        wb('metal', x0 + p, y, zb - i, x1 - p, y + 0.05, zb, 'zxX')               # a slat on the south side
    xm, zm = (x0 + x1) / 2, (za + zb) / 2
    lathe('metal', (xm, top, zm), (0.0, 1.0, 0.0), [(0.78, 0.0), (0.78, 0.14), (0.66, 0.14), (0.66, 0.06), (0.0, 0.06)], 16)
    for c in (zm - 0.15, zm + 0.15):
        tube('metal', (x1 - 0.22, top, c), (x1 - 0.22, ceil, c), 0.04, 8, '')     # the two pipes

    # ---- the water tank (the map's `tank`: a circle 0.95 m in radius, 2.2 m high). It stops sight in the game's
    # rules over its whole circle, so it is closed to that circle from the floor up to 1.85 m (ruled by the lead
    # Dec 13, 2026: the outline whole by the plainest means until a shaped tank is ruled): a plain drum of 24 sides
    # at the map's radius, standing on the floor. Above that a domed top to the map's height, and one pipe from the
    # top of the dome to the ceiling, above the map's height of it.
    f = R['furn']('tank')
    cx, cz, r, h = f['cx'], f['cy'], f['r'], f['h']
    sh = 1.85                                               # where the dome starts
    dome = [(r * math.cos(math.pi * k / 8), sh + (h - sh) * math.sin(math.pi * k / 8)) for k in range(5)]
    lathe('metal', (cx, 0.0, cz), (0.0, 1.0, 0.0), [(r, 0.0), (r, sh)] + dome[1:], 24)
    tube('metal', (cx, h, cz), (cx, ceil, cz), 0.04, 8, '')                       # the pipe from the dome

    # ---- the bench (the map's `plant_bench`: 0.7 m deep, 2.0 m long, 0.9 m high, its back to the west wall), in
    # the room's oak: a top 5 cm thick, four legs 7 cm square and a shelf low between them.
    f = R['furn']('plant_bench')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    wb('wood', x0, h - 0.05, za, x1, h, zb)                                       # the top
    for a in (x0 + 0.04, x1 - 0.11):
        for c in (za + 0.06, zb - 0.13):
            wb('wood', a, 0.0, c, a + 0.07, h - 0.05, c + 0.07, 'yY')             # a leg
    wb('wood', x0 + 0.06, 0.22, za + 0.10, x1 - 0.06, 0.26, zb - 0.10)            # the shelf
