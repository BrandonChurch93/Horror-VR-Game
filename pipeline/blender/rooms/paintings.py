# The Paintings gallery, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# A gallery of 20 m by 10 m under a 6 m ceiling: a floor of boards, plaster walls with a skirting, a cornice and a
# frame round each arch and door.
# Its solids stand for: the three free-standing partitions the pictures hang on (slabs of plaster, 3 m tall; this
# file's own, see below), the drawings alcove on the south wall (this file's own piece, see below; a hiding spot),
# the confessional in the north-east corner (a block of wood; a hiding spot), the two benches (this file's own, on
# legs), the drinks table from tonight's reception (a block of wood), and the four rope posts in front of the middle
# partition (thin turned posts of painted metal).
ROUGH = True
# One cold yard lantern hung outside over the head of the window that bangs (ruled by the lead, request R112; README, Lamps).
LAMPS = [{'kind': 'yard', 'at': (58.0, 2.75, 40.75)}]


# The rope of the rope posts (noise maker N25; the lead's order of Dec 12, 1:48 PM MT: what a player must use to play
# the night comes first). The map's piece `ropes` is a strip 3.7 m long and 0.2 m wide and the shared builder stands a
# post at each of its four corners, so there are two rows of two posts; a rope hangs along each row from post head to
# post head, 0.82 m up at the posts and 0.18 m lower at the middle, in six straight pieces. It joins `metal` as the
# posts do, so it costs no draw call and wears the posts' painted metal. It stands still: when the posts are knocked
# the game's own block shows it (`src/game/things.js`), not this.
#
# The window that bangs, fault J8 (the lead's order of Dec 12, 4:59 PM MT: a rough set-piece at each fault, shaped so
# that the game's own fault box and its red tell-tale still show). The shared builder cuts the window through the
# south wall (57.2 to 58.8, 1.2 to 2.6 m up) and gives it a pane and a board under and over it. This file sets the
# window's two leaves into that opening, SHUT: a frame 4 cm wide round the opening, two meeting stiles at its middle
# and one glazing bar across each leaf, in the room's wood, 6 to 10 cm behind the wall's face and in front of the
# pane; and on the meeting stiles the bolt that holds them shut, with its lever and its keep at the head, in the
# posts' painted metal. No part more and no draw call more. The game stands its fault box (0.34 by 0.44 by 0.34 m)
# on the wall's face at 58.0, 1.25 m up, in front of the foot of the meeting stiles: nothing of this piece is in front
# of that box, and the bolt begins 3 cm over it. The leaves do not move: a window standing open or banging is a
# state of the night and is the game's to show.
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
# `part3`, now this file's own pieces) the slab is made 4 cm thinner on each of its two long faces and the frames
# fill those 4 cm, so that slab and frames together stay inside the map's outline and height of the partition.
# Nothing hangs within half a metre of an arch, a door, the window that bangs, the light switch or the alcove, and
# nothing in front of a thing the game draws.
OWN_FURNITURE = ('alcove', 'bench_p1', 'bench_p2', 'part1', 'part2', 'part3')
OWN = {'rope': 'rough', 'window_leaves': 'rough', 'camera_bracket': 'rough', 'alcove': 'rough', 'benches': 'rough',
       'partitions': 'rough', 'pictures': 'stand-in'}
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
THIN = 0.04            # how much thinner a partition's slab is on each long face: the depth of a frame on it


def pieces(R):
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
            slab(f['x0'], 0.0, f['y0'] + THIN, f['x1'], f['h'], f['y1'] - THIN, 'y')
            faces[fid + ' north'] = ('h', f['y0'] + THIN, -1, THIN, f)
            faces[fid + ' south'] = ('h', f['y1'] - THIN, 1, THIN, f)
        else:
            slab(f['x0'] + THIN, 0.0, f['y0'], f['x1'] - THIN, f['h'], f['y1'], 'y')
            faces[fid + ' west'] = ('v', f['x0'] + THIN, -1, THIN, f)
            faces[fid + ' east'] = ('v', f['x1'] - THIN, 1, THIN, f)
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
    """The two shut leaves of the window that bangs and their bolt (see the head of this file)."""
    w = next(q for q in R['M']['wallmarks'] if q['kind'] == 'window' and q['name'] == 'Window that bangs')
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J8')
    a, b, face = w['x0'], w['x1'], j['wy']                  # the opening along the wall; the wall's face (the room lies north of it)
    sill, head = R['OUTSIDE_WINDOW']['h']
    lo, hi = sill + 0.02, head - 0.02                       # the clear opening between the builder's two boards
    z0, z1, t = face + 0.06, face + 0.10, 0.04              # the leaves' depth in the wall; a stile's width
    W = 'wood'
    blk = lambda p, y0, q, y1, c=z0, d=z1, skip='Z', mat=W: R['obox'](mat, ((p + q) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (q - p) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    mid = (a + b) / 2
    blk(a, lo, a + t, hi, skip='xyYZ')                      # the two outer stiles, against the reveals
    blk(b - t, lo, b, hi, skip='XyYZ')
    blk(a + t, lo, b - t, lo + t, skip='xXyZ')              # the bottom rail and the top rail
    blk(a + t, hi - t, b - t, hi, skip='xXYZ')
    blk(mid - 0.04, lo + t, mid + 0.04, hi - t, skip='yYZ')  # the two meeting stiles, shut on each other
    bar = (lo + hi) / 2
    for p, q in ((a + t, mid - 0.04), (mid + 0.04, b - t)):  # one glazing bar across each leaf
        blk(p, bar - 0.0125, q, bar + 0.0125, z0 + 0.01, z1, 'xXZ')
    top = 1.25 + 0.22 + 0.03                                # 3 cm over the game's box
    R['tube']('iron', (mid, top, z0 - 0.012), (mid, hi - t, z0 - 0.012), 0.008, 8, 'a')        # the bolt
    blk(mid - 0.025, hi - t - 0.06, mid + 0.025, hi - t, z0 - 0.025, z0, 'Z', 'iron')         # its keep at the head
    blk(mid, top + 0.10, mid + 0.09, top + 0.12, z0 - 0.03, z0 - 0.012, '', 'iron')           # its lever
