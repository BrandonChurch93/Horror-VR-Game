# The Paintings gallery, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# A gallery of 20 m by 10 m under a 6 m ceiling: a floor of boards, plaster walls with a skirting, a cornice and a
# frame round each arch and door.
# Its solids stand for: the three free-standing partitions the pictures hang on (slabs of plaster, 3 m tall), the
# drawings alcove on the south wall (this file's own piece, see below; a hiding spot), the confessional in the
# north-east corner (a block of wood; a hiding spot), two benches and the drinks table from tonight's reception (blocks
# of wood), and the four rope posts in front of the middle partition (thin turned posts of painted metal).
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
OWN_FURNITURE = ('alcove',)
OWN = {'rope': 'rough', 'window_leaves': 'rough', 'camera_bracket': 'rough', 'alcove': 'rough'}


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
    slab = lambda a, y0, c, b, y1, d, skip: R['obox']('plaster', ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    slab(f['x0'], 0.0, f['y0'], f['x0'] + t, f['h'] - t, f['y1'], 'yYZ')
    slab(f['x1'] - t, 0.0, f['y0'], f['x1'], f['h'] - t, f['y1'], 'yYZ')
    slab(f['x0'], f['h'] - t, f['y0'], f['x1'], f['h'], f['y1'], 'Z')
    # camera C6's bracket on the east wall
    c = next(q for q in R['M']['cams'] if q['code'] == 'C6')
    wall = max(r[2] for r in R['ROOM']['rects']) - R['T']   # the east wall's face
    R['S'].box('iron', wall - 0.015, c['h'] - 0.08, c['y'] - 0.08, wall, c['h'] + 0.08, c['y'] + 0.08, 'X')
    R['tube']('iron', (wall - 0.015, c['h'] + 0.03, c['y']), (c['x'] + 0.10, c['h'] + 0.03, c['y']), 0.02, 8, '')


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
