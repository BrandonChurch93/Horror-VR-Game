# Storage, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A store room 18 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a concrete floor, three doors (to the corridor, the loading dock and the Workshop), no window. The nine runs of
# shelving and the crate pile are shaped here (OWN_FURNITURE, pieces(R) below), each inside the map's outline and
# height of it: the shelving in the painted metal (the builder's part for the map's kind `rack`), each run closed at
# its two ends and down its middle, with five shelves; the pile six crates with battens, in the oak, closed too. The
# wardrobe (the hiding spot H3) is shaped here too, in the oak: closed, whole to the map's outline, not hollow (ruled
# by the lead Dec 13, 2026, 5:52 PM MT). The small crate (the Listener's, "broken open from inside") is a piece the
# game can show and leave out (SHAPES below, request R285): the plain block in oak that the builder made of it, as
# it stood, now a mesh of its own beside the room and out of the bake; the five figures
# under dust sheets (the hiding spot H4 is among them) are shaped here too, in the wall's plaster: each closed to the
# map's circle from the floor up to 1.76 m, the cloth closing over a head above that. Four surfaces.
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
# A fifth of the same kind (ruled by the lead Dec 14, 2026, mail 315, on the order of mail 262: a creature that
# stands 3 m inside this room, seen from the corridor through the open fire door D2, must be made out; its stand-in
# read against nothing lit there, 0 squares of the checker's row D2-corridor-3m on both settings, MEASURED Dec 14).
# It stands over D2, the door to the corridor, at the kind's usual height: the cure is the light of the room where
# the stand-in stands. No lamp was moved for it: with the one over D6 moved here the views from the wardrobe (H3)
# and from among the figures (H4) fell (MEASURED Dec 14), so that one stays where it was.
LAMPS = [{'kind': 'night', 'door': 'D6'}, {'kind': 'night', 'at': (15.35, 1.3, 9.70)}, {'kind': 'night', 'at': (14.8, 3.0, 9.70)}, {'kind': 'night', 'at': (29.69, 3.0, 3.8)}, {'kind': 'night', 'door': 'D2'}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'water_pipe': 'rough', 'camera_bracket': 'rough', 'crate_listener': 'rough'}
# The nine runs of shelving and the crate pile are the large furniture of the rough pass (the lead's order of kinds,
# Dec 12, 2026: kind 4, plain shapes joined into the surfaces the room has, no draw call more). The wardrobe (H3) is
# in this list since the lead's ruling of Dec 13, 2026, 5:52 PM MT (closed, whole to the map's outline, not hollow;
# request R169 stays open for the night builder). The small crate is in this list since Dec 14, 2026 (request R285,
# the lead's mail 208): it is one of the things the game's state moves (request R157), so it is a piece the game can
# show and leave out (SHAPES below), and such a piece of the map's furniture is named here as well, so that no plain
# solid and no stand-in block of the bake stands in its place.
# The five figures under dust sheets are in the list since Dec 13, 2026 (ruled by the lead that day: a piece whose
# whole outline stops sight in data/sight.u8 stays closed to its outline up to 1.75 m at the least; the builder's
# own cone narrows to half its width under the head and lets lines by that the rules stop). They are not made
# hollow, and nothing is cut into them.
OWN_FURNITURE = ('rack_n0', 'rack_n1', 'rack_n2', 'rack_n3', 'rack_s0', 'rack_s1', 'rack_s2', 'rack_s3', 'rack_s4',
                 'crate_pile', 'sheeted0', 'sheeted1', 'sheeted2', 'sheeted3', 'sheeted4', 'wardrobe', 'crate_listener')
# The piece the game can show and leave out (request R285, the lead's mail 208 of Dec 14, 2026; the header of
# pipeline/blender/room.py, SHAPES): the Listener's small crate, under the map's own id. One shape, standing as the
# builder built it: no fallen and no broken shape in the rough pass. It is a mesh of its own in the room's file
# (storage_crate_listener__wood), not on the light sheet and not in the bake: it is neither lit by the baked light nor
# in its way, the game lights it from the room's air, and shown it is a draw call of its own.
SHAPES = ('crate_listener',)

# ---- THE WHEEL VALVE OF THE WATER PIPE (fault J4: 'A pipe bursts'; 'Turn the wheel valve shut with both hands'; the
# lead's mail 455 of Dec 15, 2026: the wheel is the loose part that the fix moves, in the form of the list `move`
# in the room's record). The branch of the pipe dropped through the night's fault box; the night leaves that box
# out now (OWN_THINGS). On the branch, where the box stood, stands THE VALVE, part of the room (pieces(R), its last
# lines): a body round the branch, its front 17 cm off the wall where the night's box had its own, a stem out of
# that front, and over the body a tag plate clamped on the branch; all in the room's painted metal, no draw call
# more. THE WHEEL (`valve_wheel`, LOOSE below) is a loose shape on the end of the stem, flat on the wall's plane:
# the night shows it and poses it, and keeps its red tell-tale as a flat mark on the tag plate. No lamp, no glow,
# no water: the water is the night's. Plain shapes all.
VALVE = (16.4, 0.15)               # the valve's middle along the north wall, and the wall's face (it looks south, into the room): the map's point of J4
V_UP = 1.25                        # the wheel's middle over the floor
V_FRONT = 0.17                     # the front of the valve's body and of the tag plate, off the wall
V_WHEEL = 0.24                     # the wheel's plane, off the wall
W_R, W_TUBE = 0.16, 0.014          # the wheel: its radius to the outside of the rim; the radius of the rim's tube
W_TURN = 120.0                     # a third of a turn shuts it
TELL = (VALVE[0], 1.53, round(VALVE[1] + V_FRONT, 4))                          # the night's red tell-tale: a flat mark on the tag plate, clear over the wheel
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J4. `tell` and `face`:
# where the tell-tale goes and the way the wall faces there (south, into the room). `move`: the one part the hands
# move, a turn in degrees about the wheel's own z through its origin (the stem's line, out of the wall),
# right-handed: built shut (0); while the fault is on it stands open, W_TURN against the clock for one who looks at
# the wall, and the fix turns it shut with the clock. `grip`: a point the hand takes, in the part's own space with
# the part at `from`: the rim's west side, to the left of one who looks at the wall.
# (R546, the lead's mail 1040 of Dec 21, 2026; A TRIAL, isolated) What the hand takes to get in among the sheeted
# figures (H4): one point, the field `grip`: [x, up, z] in map metres, in the spot's line of OWN_THINGS
# (src/xr/way.js reads it). It is the place the headset's stand-in edge has had from the first (0.45 m from the
# spot's way in toward the spot, 1.05 m up), not moved: the cloth is brought to the hand. The upright crease of the
# loose end of dust sheet that hangs between the two front figures (pieces(), below) stands at the north face of
# the bar the headset draws there (35 mm thick about the point, 0.93 to 1.17 m up), so the bar stands in front of
# the cloth for one who comes from the south.
GRIP_H4 = (28.4, 1.05, 2.3)
H4_BAR = 0.0175                                             # m: half the thickness of the headset's bar (way.bar.thick)
OWN_THINGS = ({'code': 'J4', 'tell': list(TELL), 'face': [0, 1],
               'move': [{'body': 'valve_wheel', 'kind': 'turn', 'axis': 'z', 'from': W_TURN, 'to': 0.0, 'grip': [round(-(W_R - W_TUBE), 4), 0.0, 0.0]}]},
              {'code': 'H4', 'grip': list(GRIP_H4)})


def valve_wheel(R):
    """The wheel of the valve (fault J4), a loose shape about the line it turns about (its own z through its origin,
    the stem's line, out of the wall into the room), built shut, flat on its own x-y plane: a rim of sixteen
    straight lengths of tube, 0.32 m across to its outside, four spokes from the hub to the rim, one of them
    upright, and a hub on the stem's end. One part, the rough rooms' painted metal. It carries no light."""
    import math
    m, tube, rr = 'wheel__metal', R['tube'], W_R - W_TUBE
    n = 16
    ring = [(rr * math.cos(2 * math.pi * i / n), rr * math.sin(2 * math.pi * i / n), 0.0) for i in range(n)]
    for i in range(n):
        tube(m, ring[i], ring[(i + 1) % n], W_TUBE, 6, '')                         # the rim
    for k in range(4):
        c, sn = math.cos(math.pi / 2 * k + math.pi / 2), math.sin(math.pi / 2 * k + math.pi / 2)
        tube(m, (0.022 * c, 0.022 * sn, 0.0), (rr * c, rr * sn, 0.0), 0.009, 6, '')   # a spoke
    tube(m, (0.0, 0.0, -0.02), (0.0, 0.0, 0.014), 0.026, 10, 'ab')                 # the hub


# The room's place for the wheel (README, LOOSE): the map's code of the thing, its map point, the height of its
# origin, and its turn about the upright: 0, so that the wheel's own z points south, out of the wall into the room,
# and its own x east, to the right of one who looks at the wall.
WHEEL_PLACE = {'name': 'valve_wheel', 'make': valve_wheel, 'place': [{'code': 'J4', 'x': VALVE[0], 'z': round(VALVE[1] + V_WHEEL, 4), 'rot': 0.0, 'y': V_UP}], 'stand_ins': []}


def pieces(R):
    """The water pipe of the fault J4 (the map's job: 'A pipe bursts', 'Turn the wheel valve shut with both hands'),
    on the north wall where the game stands its fault box (0.34 by 0.44 by 0.34 m, middle on the wall's face at
    1.25 m, with its tell-tale): a main along the whole wall at 3.0 m, in six lengths with a collar at each joint and
    a bracket under each length, and a branch that drops from a tee over the box, through it, to the floor. All of it
    is the room's painted metal: no part more. Since the lead's mail 455 of Dec 15, 2026 the night leaves its box
    out (OWN_THINGS at the head of this file): the valve that stands on the branch now is the last piece of this
    function, its wheel is a loose shape (LOOSE), and the tell-tale is the night's flat mark on the valve's tag
    plate. The water stays the game's. The pipe is whole: the split is there only on a night when the pipe has burst, so it is not joined into this file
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

    # ---- (R546, A TRIAL) the loose end of dust sheet between the two front figures, what a hand takes at H4: a
    # narrow band of the same cloth, gathered out of the sheets of `sheeted3` and `sheeted4` at 1.58 m, under the eye of one who stands in the spot (it starts
    # 2 cm inside each drum's cloth, on the line from the figure to the hem), hanging as a swag to its low point
    # over the middle of the way in (1.30 m up), and from there a narrow gathered tail straight down to 0.76 m: two
    # wings 7.6 cm wide that meet in an upright crease. The crease is the handhold: it stands at x 28.4, at the
    # north face of the headset's bar (GRIP_H4, above), from 0.76 to 1.30 m up. All of it is cloth with two sides
    # and no thickness, in one patch of the baked light; nothing of it is solid, the five figures are as they were,
    # and the map, the walking grid and the rules know nothing of it (a body walks through it, as through a cloth
    # that parts). SAID PLAINLY: a cloth carried by the figures alone would hang on the straight line between its
    # two ends (z 1.83 there); the low point stands 0.45 m south of that line and 0.28 m under its ends: it leans.
    fig = {f['id']: f for f in R['M']['furn'] if f['room'] == 'storage' and f['kind'] == 'sheet'}
    hx, hz = GRIP_H4[0], GRIP_H4[2] - H4_BAR                # the crease, on the map
    HIGH, LOW, DEEP, FOOT, WING, BACK, SEG = 1.58, 1.30, 0.14, 0.76, 0.07, 0.03, 6
    assert FOOT < GRIP_H4[1] - 0.12 and LOW > GRIP_H4[1] + 0.12, 'the crease spans the headset\'s bar at H4'
    S.patch()
    lay0 = [0.0]

    def cloth(top, low):
        """A strip of cloth with two sides: top and low are its two edges, point for point; it lies unrolled in
        the patch, each side beside the other."""
        run = [0.0]
        for i in range(1, len(top)):
            run.append(run[-1] + math.dist(top[i], top[i - 1]))
        for i in range(len(top) - 1):
            pts = [low[i], low[i + 1], top[i + 1], top[i]]
            u, v = [pts[1][k] - pts[0][k] for k in range(3)], [pts[3][k] - pts[0][k] for k in range(3)]
            want = unit((u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]))
            tall = [math.dist(low[i], top[i]), math.dist(low[i + 1], top[i + 1])]
            for side in (1, -1):
                o = lay0[0] + (0.0 if side == 1 else run[-1] + 0.04)
                lay = [(o + run[i], 0.0), (o + run[i + 1], 0.0), (o + run[i + 1], tall[1]), (o + run[i], tall[0])]
                S.quad('plaster', pts, [(a + hx, b + hz) for a, b in lay], tuple(side * q for q in want), lay=lay)
        lay0[0] += 2 * run[-1] + 0.08

    for fid in ('sheeted3', 'sheeted4'):                    # a leg of the swag from each figure to the low point
        f = fig[fid]
        d = math.hypot(hx - f['cx'], hz - f['cy'])
        ax, az = f['cx'] + (f['r'] - 0.02) * (hx - f['cx']) / d, f['cy'] + (f['r'] - 0.02) * (hz - f['cy']) / d
        top = [(hx + (ax - hx) * q, LOW + (HIGH - LOW) * q * q, hz + (az - hz) * q) for q in [1 - k / SEG for k in range(SEG + 1)]]
        cloth(top, [(x, y - DEEP, z) for x, y, z in top])
    for sx in (-1, 1):                                      # the tail: two wings back from the crease
        ys = [FOOT + (LOW - FOOT) * k / 3 for k in range(4)]
        cloth([(hx, y, hz) for y in ys], [(hx + sx * WING, y + (0.06 if k == 0 else 0.0), hz - BACK) for k, y in enumerate(ys)])
    S.done()

    # ---- the wardrobe (the map's `wardrobe`: 1.0 m deep, 1.6 m wide, 2.2 m high, its back to the west wall), in
    # the oak: no part more. It is the hiding spot H3 ('the crack between the doors') and it stops sight in the
    # game's rules over its whole outline, so it is one closed body on that outline from the floor to 2.04 m, not
    # hollow (ruled by the lead Dec 13, 2026). Its front, to the east, is two doors between two corner posts: each
    # door a frame with two sunk panels, 1.2 cm deep with sloped edges, and where the doors meet a groove of 0.8 cm
    # with sloped sides: the crack is drawn shut. Its north and south sides have one sunk panel each. Over the body
    # a frieze stands 2.5 cm in and a cornice comes out again to the outline under the top at 2.2 m, on the three
    # sides that are seen; the back is plain to the top. No knob, no foot: either would stand outside the map's
    # outline.
    # The player's eyes stand inside this body in the hide (12.7, 1.62, 7.6 m, src/game/things.js), where a face is
    # drawn only if it looks toward them. So every face of the wardrobe looks away from that place: the panels'
    # edges and the groove's sides are gentle slopes, the ledge under the frieze looks up from above the eyes and
    # the cornice's underside is steep. Nothing of the wardrobe is drawn in the view from inside, as with the plain
    # solid before.
    f = R['furn']('wardrobe')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    body = 2.04                                             # the body's top, where the frieze begins
    zm = (za + zb) / 2
    deep, slope = 0.012, 0.06                               # a panel's depth; its sloped edge's width

    def wq(pts, want, lay=None):
        """A face of the wardrobe, textured by its place in the room; lay: where it lies in its patch of the light."""
        how = 2 if abs(want[0]) > 0.7 else 1 if abs(want[1]) > 0.7 else 0
        S.quad('wood', pts, [((q[0], q[1]), (q[0], q[2]), (q[2], q[1]))[how] for q in pts], want, lay=lay)

    def side(axis, at, out, a, b, cells, grooves=()):
        """One upright side of the body, in one patch of the light. axis: 'x' for a side at x = at that runs along
        z from a to b, 'z' for one at z = at that runs along x; out: +1 or -1, the way it looks; cells: the sunk
        panels as (a, b, lo, hi); grooves: a groove from the floor to the body's top, as (middle, half its width,
        depth). What is not a panel or a groove is flat in the outline's plane."""
        if axis == 'x':
            P, want = (lambda u, y, d=0.0: (at - out * d, y, u)), (out, 0, 0)
        else:
            P, want = (lambda u, y, d=0.0: (u, y, at - out * d)), (0, 0, out)
        put = lambda pts: wq([P(*q) for q in pts], want, [(q[0], q[1]) for q in pts])
        S.patch()
        us = sorted({a, b} | {v for c in cells for v in c[:2]} | {g[0] + k * g[1] for g in grooves for k in (-1, 1)})
        for u0, u1 in zip(us, us[1:]):                      # the side in upright bands between the cuts
            g = next((g for g in grooves if abs((u0 + u1) / 2 - g[0]) < g[1]), None)
            if g:                                           # the groove: two slopes that meet in its middle
                put([(u0, 0.0), (g[0], 0.0, g[2]), (g[0], body, g[2]), (u0, body)])
                put([(g[0], 0.0, g[2]), (u1, 0.0), (u1, body), (g[0], body, g[2])])
                continue
            y = 0.0
            for c in sorted((c for c in cells if c[0] <= u0 + 1e-9 and u1 <= c[1] + 1e-9), key=lambda c: c[2]):
                put([(u0, y), (u1, y), (u1, c[2]), (u0, c[2])])   # the frame under each panel of this band
                y = c[3]
            put([(u0, y), (u1, y), (u1, body), (u0, body)])  # and over the last
        for ca, cb, lo, hi in cells:                        # the panels: a field and four sloped edges
            o = [(ca, lo), (cb, lo), (cb, hi), (ca, hi)]
            q = [(ca + slope, lo + slope, deep), (cb - slope, lo + slope, deep), (cb - slope, hi - slope, deep), (ca + slope, hi - slope, deep)]
            put(q)
            for k in range(4):
                put([o[k], o[(k + 1) % 4], q[(k + 1) % 4], q[k]])
        S.done()

    post, rim, crack = 0.06, 0.09, 0.015                    # a corner post's width; a door's frame; half the groove's width
    doors = []
    for a, b in ((za + post, zm - crack), (zm + crack, zb - post)):
        doors += [(a + rim, b - rim, 0.24, 0.96), (a + rim, b - rim, 0.96 + rim, 1.92)]
    side('x', x1, 1, za, zb, doors, [(zm, crack, 0.008)])   # the front: two doors, the crack between them shut
    panel = [(x0 + 0.12, x1 - 0.12, 0.24, 1.92)]
    side('z', za, -1, x0, x1, panel)                        # the north side
    side('z', zb, 1, x0, x1, panel)                         # the south side
    wb('wood', x0, 0.0, za, x1, h, zb, 'yYzZX')             # the back, plain to the top
    ins, fr, cv = 0.025, 2.10, 2.18                         # the frieze: in by this much, to this height; the cornice's foot
    ro = [(x0, za), (x1, za), (x1, zb), (x0, zb)]           # the outline, and the frieze's line inside it
    ri = [(x0, za + ins), (x1 - ins, za + ins), (x1 - ins, zb - ins), (x0, zb - ins)]
    for k, want in enumerate(((0, 0, -1), (1, 0, 0), (0, 0, 1))):
        j = k + 1
        for (ra, ya), (rb, yb), w in (((ro, body), (ri, body), (0, 1, 0)),      # the ledge under the frieze
                                      ((ri, body), (ri, fr), want),             # the frieze
                                      ((ri, fr), (ro, cv), want),               # the cornice's underside, steep
                                      ((ro, cv), (ro, h), want)):               # its face
            wq([(ra[k][0], ya, ra[k][1]), (ra[j][0], ya, ra[j][1]), (rb[j][0], yb, rb[j][1]), (rb[k][0], yb, rb[k][1])], w)
    wq([(x0, h, za), (x1, h, za), (x1, h, zb), (x0, h, zb)], (0, 1, 0))                             # the top

    # ---- the Listener's small crate (the map's `crate_listener`: 0.8 by 0.8 m, 0.8 m high, east of the third run of
    # the north shelving): the piece the game can show and leave out (SHAPES above, request R285). The plain block
    # the builder made of it, to the map's outline and height, with no face under it, in the wood the map's kind
    # `crate` wears: nothing shaped, nothing added.
    plain_block(R, 'crate_listener', 'crate_listener')

    # ---- the valve of the water pipe (fault J4; see the head of this file), on the branch where the night's fault
    # box stood: a body round the branch, 14 cm wide and 18 cm high, from 5 cm off the wall to 17 cm; a square stem
    # out of its front to the wheel's hub; and over the body, clear over the wheel's rim, a tag plate 14 cm wide and
    # 10 cm high clamped on the branch, its front level with the body's. The wheel is a loose shape (LOOSE). These
    # are the last pieces of the room, and blocks all (no tube: the builder gives every tube its place on the scan
    # by counting them): every piece before them wears its scan where it wore it.
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J4')
    assert abs(j['wx'] - VALVE[0]) < 1e-9 and abs(j['wy'] - VALVE[1]) < 1e-9 and j['y'] > j['wy'], 'the valve (and the loose wheel, LOOSE) is placed by the numbers at the head of this file, and the map says otherwise'
    vx, vw = VALVE
    S.box('metal', vx - 0.07, V_UP - 0.09, vw + 0.05, vx + 0.07, V_UP + 0.09, vw + V_FRONT)                    # the body
    S.box('metal', vx - 0.012, V_UP - 0.012, vw + V_FRONT, vx + 0.012, V_UP + 0.012, vw + V_WHEEL - 0.02, 'zZ')  # the stem
    S.box('metal', vx - 0.07, TELL[1] - 0.05, vw + 0.07, vx + 0.07, TELL[1] + 0.05, vw + V_FRONT)              # the tag plate


def plain_block(R, shape, fid):
    """The map's piece of furniture `fid` as the builder's own plain block (pipeline/blender/room.py, rough_furniture:
    the map's outline from the floor to the map's height, no face under it, in the surface the map's kind wears),
    made as the one part of the piece `shape` that the game can show and leave out."""
    f = R['furn'](fid)
    part = R['KIND_PART'].get(f['kind'], 'plaster')
    R['obox']('%s__%s' % (shape, part), ((f['x0'] + f['x1']) / 2, f['h'] / 2, (f['y0'] + f['y1']) / 2), R['AX'], R['AY'], R['AZ'],
              (f['x1'] - f['x0']) / 2, f['h'] / 2, (f['y1'] - f['y0']) / 2, 'y')


# The second shape of the Listener's crate (request R293 (d), the lead's mails 219 and 220 of Dec 14, 2026: way (ii),
# a loose shape): the crate shut, lid on, whole. A loose shape of its own, built about its own foot point, the
# middle of the piece's rectangle on the map (23.8, 2.0), and it starts left out: the night leaves the standing
# piece out with showShape('storage', 'crate_listener', false) and shows this one by its name,
# crate_listener_shut@crate_listener, until the Listener wakes. The map has no code for the crate (it is a piece of
# furniture, not a thing of the night), so the place is named by the piece's id on the map.
def crate_listener_shut(R):
    """The Listener's crate, shut: a box 0.76 m square and 0.75 m high with its lid on it, 0.80 m square and 5 cm
    thick, so 2 cm proud of the box all round; 0.80 m high in all, as the standing piece, and inside its rectangle.
    One part, the wood of the room. No face under the box or under the lid's middle (the box's top is left out)."""
    R['obox']('crate__wood', (0.0, 0.375, 0.0), R['AX'], R['AY'], R['AZ'], 0.38, 0.375, 0.38, 'yY')
    R['obox']('crate__wood', (0.0, 0.775, 0.0), R['AX'], R['AY'], R['AZ'], 0.40, 0.025, 0.40)


LOOSE = [
    {'name': 'crate_listener_shut', 'make': crate_listener_shut, 'place': [{'code': 'crate_listener', 'x': 23.8, 'z': 2.0, 'rot': 0.0}]},
    WHEEL_PLACE,
]
