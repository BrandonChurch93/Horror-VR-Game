# Storage, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A store room 18 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a concrete floor, three doors (to the corridor, the loading dock and the Workshop), no window. The nine runs of
# shelving and the crate pile are shaped here (OWN_FURNITURE, pieces(R) below), each inside the map's outline and
# height of it: the shelving in the painted metal (the builder's part for the map's kind `rack`), each run closed at
# its two ends and down its middle, with five shelves; the pile six crates with battens, in the oak, closed too. The
# wardrobe (the hiding spot H3) and the small crate stay the builder's plain solids in oak; the five figures under
# dust sheets (the hiding spot H4 is among them) are shaped here too, in the wall's plaster: each closed to the map's
# circle from the floor up to 1.76 m, the cloth closing over a head above that. Four surfaces.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D6, the door to the
# loading dock, at the west end of the middle aisle: the lit thing behind whatever stands in that aisle.
# One more of the same kind (the lead's rule (1) of Dec 12, 10:54 PM MT: from inside a hiding spot a creature's
# stand-in at the spot's one place must be made out; at most one more small lamp a room, nothing else changed). It
# stands low on the south wall, 1.3 m up, beside the one place that the wardrobe (H3) sees a creature stand in:
# 14.61, 9.51 on the map, 2.7 m from the spot, between the first shelving of the south row and the wall. From inside
# the wardrobe that place is seen against the foot of this wall and the floor before it, and the smallest stand-in is
# 1.0 m tall: a light at the kind's usual 3.0 m lights the wall above it and leaves it unseen (measured). 0.15 m out
# from the wall's face; 15.35 m along, 0.7 m east of the place, clear of what stands there.
# Two more of the same kind (the lead's order R260 of Dec 13, 2026, 2:10 PM MT: from inside the wardrobe (H3) and
# from among the sheeted figures (H4) the dark room read as black on the checker's line `hides`, under 5 in 100 of
# the view brighter than 16 of 255; cured in the room with small lamps, nothing tuned, the room stays dark). The
# third hangs at the kind's usual 3.0 m on the south wall, 14.8 m along: 0.55 m west of the low one and 1.7 m over
# it; from the wardrobe its cone on the wall and its pool stand to the right of the first shelving. The fourth
# hangs at 3.0 m on the east wall, 3.8 m along: beside D7 on its north side and not over it, 2.3 m ahead of the
# place among the figures and to its left. Over the door the cone falls into the door's opening and the line
# stayed short (MEASURED Dec 13 on a first try).
LAMPS = [{'kind': 'night', 'door': 'D6'}, {'kind': 'night', 'at': (15.35, 1.3, 9.70)}, {'kind': 'night', 'at': (14.8, 3.0, 9.70)}, {'kind': 'night', 'at': (29.69, 3.0, 3.8)}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'water_pipe': 'rough', 'camera_bracket': 'rough'}
# The nine runs of shelving and the crate pile are the large furniture of the rough pass (the lead's order of kinds,
# Dec 12, 2026: kind 4, plain shapes joined into the surfaces the room has, no draw call more). The wardrobe (H3) is
# not in this list: a hide's furniture is not shaped until that is ruled (request R169). Nor is the small crate,
# which is one of the five things the game's state moves (request R157).
# The five figures under dust sheets are in the list since Dec 13, 2026 (ruled by the lead that day: a piece whose
# whole outline stops sight in data/sight.u8 stays closed to its outline up to 1.75 m at the least; the builder's
# own cone narrows to half its width under the head and lets lines by that the rules stop). They are not made
# hollow, and nothing is cut into them.
OWN_FURNITURE = ('rack_n0', 'rack_n1', 'rack_n2', 'rack_n3', 'rack_s0', 'rack_s1', 'rack_s2', 'rack_s3', 'rack_s4',
                 'crate_pile', 'sheeted0', 'sheeted1', 'sheeted2', 'sheeted3', 'sheeted4')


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

    # ---- what holds camera 8 (the map's C8): the game draws the camera as a box 0.2 by 0.14 by 0.2 m with a red
    # light, 0.35 m in front of the south wall and 3.3 m up, and nothing joins it to the wall. Here: a wall plate, an
    # arm from the plate to the back of the game's box, a conduit from the plate to the ceiling and an aerial that
    # stands on the arm behind the box, all in the room's painted metal. All of it stands behind the feed's own
    # lens, which stands 0.2 m in front of the box and 0.1 m under its middle (src/game/tablet.js) and must see
    # none of it.
    c = next(c for c in R['M']['cams'] if c['code'] == 'C8')
    south = z1 - R['M']['wall']                             # the south wall's face (the room is to its north)
    cx, cy, back = c['x'], c['h'], c['y'] + 0.10            # the back of the game's box
    S.box('metal', cx - 0.07, cy - 0.09, south - 0.012, cx + 0.07, cy + 0.09, south, 'Z')      # the wall plate
    S.box('metal', cx - 0.02, cy - 0.02, back, cx + 0.02, cy + 0.02, south - 0.012, 'Z')       # the arm
    tube('metal', (cx, cy + 0.09, south - 0.03), (cx, R['CEIL'], south - 0.03), 0.012, 8, '')  # the conduit
    tube('metal', (cx, cy + 0.02, back + 0.03), (cx, cy + 0.27, back + 0.03), 0.008, 8, 'b')   # the aerial, up from the arm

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

    import math
    unit = R['unit']

    def drape(mat, cx, cz, rings, sides, folds, power=0.5):
        """A cloth that hangs over something: rings from the hem up, each (height, half its size west to east,
        half its size north to south, how deep its folds are), round the middle (cx, cz). A ring is a rectangle
        with round corners (power 0.5) or an ellipse (power 1); a fold pulls it in, never out, so the hem given is
        the furthest the cloth reaches. The
        last ring may have no size one way: the cloth then closes on a line (a ridge) or a point. One patch of the
        baked light, the cloth unrolled; the shading runs smooth over it."""
        grid = []
        for y, ax, az, amp in rings:
            row = []
            for i in range(sides):
                t = 2 * math.pi * i / sides
                c, s = math.cos(t), math.sin(t)
                k = 1.0 - amp * 0.5 * (1.0 - math.cos(folds * t))
                row.append((cx + k * ax * math.copysign(abs(c) ** power, c), y, cz + k * az * math.copysign(abs(s) ** power, s)))
            grid.append(row)
        n = len(grid)

        def normal(j, i):
            a, b = grid[j][(i + 1) % sides], grid[j][(i - 1) % sides]
            u, d = grid[min(j + 1, n - 1)][i], grid[max(j - 1, 0)][i]
            p, q = tuple(a[k] - b[k] for k in range(3)), tuple(u[k] - d[k] for k in range(3))
            v = (p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0])
            out = (grid[j][i][0] - cx, 0.35, grid[j][i][2] - cz)          # out from the middle and a little up
            if v[0] * v[0] + v[1] * v[1] + v[2] * v[2] < 1e-12:
                return unit(out)
            if v[0] * out[0] + v[1] * out[1] + v[2] * out[2] < 0:
                v = (-v[0], -v[1], -v[2])
            return unit(v)
        girth = [0.0]                                                    # the hem unrolled: how far round each point is
        for i in range(sides):
            a, b = grid[0][i], grid[0][(i + 1) % sides]
            girth.append(girth[-1] + math.dist(a, b))
        rise = [0.0]                                                     # how far up the cloth each ring is
        for j in range(1, n):
            rise.append(rise[-1] + max(math.dist(grid[j][i], grid[j - 1][i]) for i in range(sides)))
        S.patch()
        for j in range(n - 1):
            for i in range(sides):
                k = (i + 1) % sides
                pts = [grid[j][i], grid[j][k], grid[j + 1][k], grid[j + 1][i]]
                ns = [normal(j, i), normal(j, k), normal(j + 1, k), normal(j + 1, i)]
                lay = [(girth[i], rise[j]), (girth[i + 1], rise[j]), (girth[i + 1], rise[j + 1]), (girth[i], rise[j + 1])]
                mid = [sum(p[q] for p in pts) / 4 for q in range(3)]
                S.quad(mat, pts, [(a + cx, b + cz) for a, b in lay], (mid[0] - cx, 0.35, mid[2] - cz), ns=ns, lay=lay)
        S.done()

    # ---- the shelving (the map's nine `rack_*`: each 0.8 m deep, 2.2 m long and 2.4 m high, its length north to
    # south), in the room's painted metal. A run is shelving from both of its long sides: an end panel at each end,
    # the full depth and height; a panel down its middle from end to end, its back from either side; a plinth, three
    # shelves and a top through from side to side, 0.6 m apart as the room's picture has its three lines. Nothing
    # is seen through a run from any side, as through the map's solid: its ends and its middle are closed. The
    # shelves are bare.
    for f in [f for f in R['M']['furn'] if f['room'] == 'storage' and f['kind'] == 'rack']:
        x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
        e, t = 0.04, 0.04                                   # an end panel's and a shelf's thickness
        xm = (x0 + x1) / 2
        wb('metal', x0, 0.0, za, x1, h, za + e, 'y')        # the north end panel
        wb('metal', x0, 0.0, zb - e, x1, h, zb, 'y')        # the south end panel
        wb('metal', xm - 0.01, 0.10, za + e, xm + 0.01, h - t, zb - e, 'yYzZ')    # the panel down the middle
        wb('metal', x0, 0.0, za + e, x1, 0.10, zb - e, 'yzZ')                     # the plinth, the lowest shelf
        for y in (0.6, 1.2, 1.8):
            wb('metal', x0, y - t, za + e, x1, y, zb - e, 'zZ')                   # a shelf
        wb('metal', x0, h - t, za + e, x1, h, zb - e, 'zZ')                       # the top

    # ---- the crate pile (the map's `crate_pile`: 1.8 by 1.6 m, 1.9 m high), in the room's oak: six crates in three
    # layers, two a layer, each a box with a batten round its foot and a lid that stands out round its top. The
    # pile stops sight in the game's rules over its whole outline (data/sight.u8), as the shelving does, so nothing
    # is seen through it or past it inside its outline below 1.76 m: every crate stands out to the outline, the two
    # crates of a layer touch, and the groove between their bodies is closed half way along by a board. The layers
    # are split the other way from one to the next (north to south, east to west, north to south), and the two
    # crates of the top layer are of two heights (1.9 and 1.76 m): what tells a pile from a block.
    f = R['furn']('crate_pile')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    b, w = 0.02, 0.09                                       # a body stands 2 cm inside its batten and its lid, each 9 cm high

    def crate(a0, lo, c0, a1, hi, c1, top):
        """A crate that fills the block given: its body, a batten round its foot and its lid. top: the lid's upper
        face is seen (nothing stands on it)."""
        wb('wood', a0 + b, lo + w, c0 + b, a1 - b, hi - w, c1 - b, 'yY')          # the body between batten and lid
        wb('wood', a0, lo, c0, a1, lo + w, c1, 'y')                               # the batten round its foot
        wb('wood', a0, hi - w, c0, a1, hi, c1, '' if top else 'Y')                # the lid

    def shut(lo, hi, x=None, z=None):
        """The board that closes the groove between the bodies of two crates that touch, half way along it."""
        if x is not None:                                   # the groove runs north to south at x
            m = (za + zb) / 2
            S.quad('wood', [(x - b, lo + w, m), (x + b, lo + w, m), (x + b, hi - w, m), (x - b, hi - w, m)],
                   [(x - b, lo + w), (x + b, lo + w), (x + b, hi - w), (x - b, hi - w)], (0, 0, -1))
            S.quad('wood', [(x - b, lo + w, m), (x + b, lo + w, m), (x + b, hi - w, m), (x - b, hi - w, m)],
                   [(x - b, lo + w), (x + b, lo + w), (x + b, hi - w), (x - b, hi - w)], (0, 0, 1))
        else:                                               # the groove runs east to west at z
            m = (x0 + x1) / 2
            S.quad('wood', [(m, lo + w, z - b), (m, lo + w, z + b), (m, hi - w, z + b), (m, hi - w, z - b)],
                   [(z - b, lo + w), (z + b, lo + w), (z + b, hi - w), (z - b, hi - w)], (-1, 0, 0))
            S.quad('wood', [(m, lo + w, z - b), (m, lo + w, z + b), (m, hi - w, z + b), (m, hi - w, z - b)],
                   [(z - b, lo + w), (z + b, lo + w), (z + b, hi - w), (z - b, hi - w)], (1, 0, 0))
    xa, zm, xb = x0 + 0.92, za + 0.86, x0 + 1.08            # where each layer is split
    crate(x0, 0.0, za, xa, 0.66, zb, False); crate(xa, 0.0, za, x1, 0.66, zb, False); shut(0.0, 0.66, x=xa)       # the lowest layer
    crate(x0, 0.66, za, x1, 1.30, zm, False); crate(x0, 0.66, zm, x1, 1.30, zb, False); shut(0.66, 1.30, z=zm)    # the second
    crate(x0, 1.30, za, xb, h, zb, True); crate(xb, 1.30, za, x1, 1.76, zb, True); shut(1.30, 1.76, x=xb)         # the top layer

    # ---- the five figures under dust sheets (the map's `sheeted0` to `sheeted4`: each a circle 0.36 m in radius,
    # 1.9 m high), in the wall's plaster. Each stops sight in the game's rules over its whole circle, so it is
    # closed to that circle from the floor up to 1.76 m (ruled by the lead Dec 13, 2026: the outline whole by the
    # plainest means): a drum of 16 sides. Above that the cloth closes over a head, 14 cm of it. The hiding spot H4
    # stands among them; none of them is hollow, and all five are alike.
    for f in [f for f in R['M']['furn'] if f['room'] == 'storage' and f['kind'] == 'sheet']:
        r, h = f['r'], f['h']
        top = h - 1.76
        drape('plaster', f['cx'], f['cy'],
              [(0.0, r, r, 0.0), (0.88, r, r, 0.0), (1.76, r, r, 0.0), (1.76 + top * 0.34, r * 0.62, r * 0.62, 0.0),
               (1.76 + top * 0.67, r * 0.36, r * 0.36, 0.0), (1.76 + top * 0.94, r * 0.17, r * 0.17, 0.0),
               (h, 0.0, 0.0, 0.0)], 16, 4, 1.0)
