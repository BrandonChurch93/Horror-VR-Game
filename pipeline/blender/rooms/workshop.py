# The Workshop, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The conservation workshop, 12 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door
# frames, no cornice, a concrete floor, three doors (to the corridor, Storage and the Staff room), no window. Six
# pieces of its furniture are shaped here (OWN_FURNITURE, pieces(R) below), each inside the map's outline and height
# of it and in a surface the room has: the work table and the tool bench in the oak; the three chemical cabinets,
# the sink and kiln and the spray booth in the painted metal; the altarpiece under its sheet on the table and the
# figure under a dust sheet in the wall's plaster. Those two, the cabinets and the booth stop sight in the game's
# rules over their whole outline (data/sight.u8), so each is closed to that outline up to 1.75 m at the least
# (ruled by the lead Dec 13, 2026) and shaped only above it. The spray booth is the hiding spot H5: it is closed,
# not hollow (ruled by the lead Dec 13, 2026, 5:52 PM MT; whether a hide's furniture is made hollow stays request
# R169).
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D7, the door to
# Storage: the door in front of the spray booth's opening (seen from the hiding spot H5 a little left of straight
# ahead; the booth's own wall hides D8 from there), and the doorway one looks into from Storage.
# One more of the same kind, the spray booth's own (request R278, ruled by the lead Dec 13, 2026, 10:39 PM MT: "A
# lamp by its place and not by a door is allowed here because it belongs to a thing"): on the west wall, 0.9 m
# north of the booth's front and 2 m south of the one over D7, at the same height; the lamp is 2.55 m from the eyes
# inside the booth (the hiding spot H5; from the two places). From inside, the view as the game leaves it looks
# north, and the room read too dark in it; no shape of the booth could change that (nothing of the booth is drawn
# from inside, and with no booth in the bake at all the view read the same, MEASURED Dec 13). Its light falls on
# the west wall under it and on the floor before the booth; in that view most of what it adds is the wall
# (MEASURED Dec 13). No door's place lies in that view (D8 is far to its right, D3 behind it). Its colour and
# strength are the kind's own (config/showcase.json, look.lamps.night); nothing is set here.
# A third of the same kind (ruled by the lead Dec 14, 2026, mail 315, on the order of mail 262: a creature that
# stands 3 m inside this room, seen from the corridor through the open fire door D3, must be made out; its stand-in
# read against nothing lit there, 0 squares of the checker's row D3-corridor-3m on both settings, MEASURED Dec 14).
# It stands over D3, the door to the corridor: the cure is the light of the room where the stand-in stands. No lamp
# was moved for it: with the one over D7 moved here the view from the spray booth (H5) fell by more than a quarter
# (MEASURED Dec 14), so that one stays where it was.
# It hangs as high as this room's ceiling of 3.6 m lets it, 3.31 m (its wall plate's top 0.1 m under the ceiling,
# as the builder keeps it for a lamp by a door), and not at the kind's usual 3.0 m: a night light's strength goes
# with the square of its height (config/showcase.json, look.lamps.night), and at 3.0 m the row stayed under the
# lead's line of 16.5 on the mean on the desktop setting (MEASURED Dec 14; the numbers are in the mail of
# rooms-c-28k). The place is written by hand because the builder's own form for a door gives 3.0 m here.
LAMPS = [{'kind': 'night', 'door': 'D7'}, {'kind': 'night', 'at': (30.31, 3.0, 7.0)}, {'kind': 'night', 'at': (36.0, 3.31, 9.69)}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'climate_panel': 'rough'}
# The large furniture of the rough pass (the lead's order of kinds, Dec 12, 2026: kind 4, plain shapes joined into
# the surfaces the room has, no draw call more). The spray booth (H5) is in this list since the lead's ruling of
# Dec 13, 2026, 5:52 PM MT: shaped closed, as the cabinets are.
OWN_FURNITURE = ('work_table', 'work_sheeted', 'work_bench', 'chem_cab', 'kiln', 'work_figure', 'spray_booth')

# ---- THE CONTROLS OF THE CLIMATE PANEL (fault J3: 'The climate alarm goes off'; 'Hold the reset, then turn the dial
# back'; the lead's mail 455 of Dec 15, 2026: the button and the dial are the loose parts that the fix moves, in the
# form of the list `move` in the room's record). The panel stood open round the night's fault box; the night leaves
# that box out now (OWN_THINGS), and in the opening stands THE CONTROL BOX, part of the room (pieces(R), its last
# lines): the room's painted metal, no draw call more, its front where the night's box had its own, 17 cm off the
# wall. On that front, side by side at 1.22 m: THE RESET, a round button (`climate_reset`), west of the middle, and
# THE DIAL, a round knob with a ridge that points (`climate_dial`), east of it; both loose shapes (LOOSE below) that
# the night shows and poses. Over them, on the box's front, the night keeps its red tell-tale as a flat mark. No
# lamp, no glow, no lettering: plain shapes all. The alarm is the night's.
CP = (40.2, 0.15)                  # the panel's middle along the north wall, and the wall's face (it looks south, into the room): the map's point of J3
CP_FRONT = 0.17                    # the control box's front, off the wall
CP_UP = 1.22                       # the middle of the reset and of the dial over the floor
CP_SIDE = 0.07                     # the reset this far west of the panel's middle, the dial this far east
BTN_R, BTN_OUT, BTN_IN = 0.03, 0.03, 0.01      # the reset: its radius, how far it stands out of the box's front, how far it goes in
DIAL_R, DIAL_OUT, DIAL_BACK = 0.035, 0.03, 90.0  # the dial: its radius, how far it stands out, the quarter turn it is turned back
TELL = (CP[0], 1.37, round(CP[1] + CP_FRONT, 4))                               # the night's red tell-tale: a flat mark on the box's front, over the two
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J3. `tell` and `face`:
# where the tell-tale goes and the way the wall faces there (south, into the room). `move`: the two parts the hand
# moves, in the order of the job; `share`: the reset takes three parts of the work in five and the dial two (3 s and
# 2 s of the map's 5 s). The reset is a slide along its own z (out of the wall): 0, out, while nothing presses it,
# BTN_IN in while it is held; it goes back by itself (a slide does). The dial is a turn in degrees about its own z
# through its origin, right-handed: built with its ridge upright (0), which is where it stands when nothing is
# wrong; while the fault is on it stands a quarter turn with the clock (-DIAL_BACK: the ridge points east, to the
# right of one who looks at the wall) and the fix turns it back against the clock. `grip`: the point the hand
# takes, in the part's own space with the part at `from`: the middle of the button's face, and of the dial's.
OWN_THINGS = ({'code': 'J3', 'tell': list(TELL), 'face': [0, 1],
               'move': [{'body': 'climate_reset', 'kind': 'slide', 'axis': 'z', 'from': 0.0, 'to': -BTN_IN, 'share': 3, 'grip': [0.0, 0.0, BTN_OUT]},
                        {'body': 'climate_dial', 'kind': 'turn', 'axis': 'z', 'from': -DIAL_BACK, 'to': 0.0, 'share': 2, 'grip': [0.0, 0.0, DIAL_OUT]}]},)


def climate_reset(R):
    """The reset of the climate panel (fault J3), a loose shape on the line it slides along (its own z through its
    origin, out of the control box's front into the room): a round button from the box's front to BTN_OUT before
    it, closed at its face. One part, the rough rooms' painted metal. It carries no light."""
    R['tube']('reset__metal', (0.0, 0.0, 0.0), (0.0, 0.0, BTN_OUT), BTN_R, 12, 'b')


def climate_dial(R):
    """The dial of the climate panel (fault J3), a loose shape about the line it turns about (its own z through its
    origin, out of the control box's front into the room), built with its ridge upright: a round knob from the
    box's front to DIAL_OUT before it, closed at its face, and on the face a ridge 1.2 cm wide from the middle to
    the rim, which shows the turn. One part, the rough rooms' painted metal. It carries no light."""
    R['tube']('dial__metal', (0.0, 0.0, 0.0), (0.0, 0.0, DIAL_OUT), DIAL_R, 14, 'b')
    R['S'].box('dial__metal', -0.006, 0.0, DIAL_OUT, 0.006, DIAL_R, DIAL_OUT + 0.008, skip='z')


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of its origin, and its turn about the upright: 0, so that each shape's own z points
# south, out of the wall into the room, and its own x east, to the right of one who looks at the wall.
LOOSE = [{'name': 'climate_reset', 'make': climate_reset, 'place': [{'code': 'J3', 'x': round(CP[0] - CP_SIDE, 4), 'z': round(CP[1] + CP_FRONT, 4), 'rot': 0.0, 'y': CP_UP}], 'stand_ins': []},
         {'name': 'climate_dial', 'make': climate_dial, 'place': [{'code': 'J3', 'x': round(CP[0] + CP_SIDE, 4), 'z': round(CP[1] + CP_FRONT, 4), 'rot': 0.0, 'y': CP_UP}], 'stand_ins': []}]


def pieces(R):
    """The climate panel of the fault J3 (the map's job: 'The climate alarm goes off', 'Hold the reset, then turn
    the dial back'), on the north wall between the bench and the chemicals cabinet, where the game stands its fault
    box (0.34 by 0.44 by 0.34 m, middle on the wall's face at 1.25 m, with its tell-tale): a steel panel standing
    open round that box, the plate of its display over the opening, and one conduit from its top to the ceiling. All
    of it is the room's painted metal: no part more. Since the lead's mail 455 of Dec 15, 2026 the night leaves its
    box out (OWN_THINGS at the head of this file): the control box that stands in the opening now is the last piece
    of this function, the reset and the dial are loose shapes (LOOSE), and the tell-tale is the night's flat mark on
    the control box. The panel's face stands 8 cm off the wall and the control box 17 cm, and the opening is 3 cm
    wider than the box all round."""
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

    import math
    unit = R['unit']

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

    # ---- the work table (the map's `work_table`: 4 by 2 m, 0.9 m high), in the room's oak: a top 8 cm thick, the
    # size of the map's outline, its top face at the map's height; under it a rail on each side, set in 10 cm; six
    # legs 10 cm square, one at each corner and one under the middle of each long side. It is open underneath.
    f = R['furn']('work_table')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    wb('wood', x0, h - 0.08, za, x1, h, zb)                                       # the top
    i, r0, r1 = 0.10, h - 0.20, h - 0.08                                          # how far the rails are set in; their height
    wb('wood', x0 + i, r0, za + i, x1 - i, r1, za + i + 0.04, 'Y')                # the rails: north, south, west, east
    wb('wood', x0 + i, r0, zb - i - 0.04, x1 - i, r1, zb - i, 'Y')
    wb('wood', x0 + i, r0, za + i + 0.04, x0 + i + 0.04, r1, zb - i - 0.04, 'YzZ')
    wb('wood', x1 - i - 0.04, r0, za + i + 0.04, x1 - i, r1, zb - i - 0.04, 'YzZ')
    for lx in (x0 + i + 0.04, (x0 + x1) / 2 - 0.05, x1 - i - 0.14):
        for lz in (za + i + 0.04, zb - i - 0.14):
            wb('wood', lx, 0.0, lz, lx + 0.10, r1, lz + 0.10, 'yY')               # a leg, up to the top
    top = h

    # ---- the altarpiece under a sheet, on the table (the map's `work_sheeted`: 2 by 1.2 m, to 2.2 m), in the
    # wall's plaster. The piece stops sight in the game's rules over its whole outline (data/sight.u8), so it is
    # closed to that outline from the table up to 1.78 m, above the eyes of a player who stands (1.62 m): four
    # plain sides and a top (ruled by the lead Dec 13, 2026: the outline whole by the plainest means until the
    # hanging cloth is ruled). Above that the cloth is drawn in over the altarpiece's gable and closes on a ridge
    # 0.3 m long at the map's height.
    f = R['furn']('work_sheeted')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    ax, az = (x1 - x0) / 2, (zb - za) / 2
    wb('plaster', x0, top, za, x1, 1.78, zb, 'y')
    drape('plaster', (x0 + x1) / 2, (za + zb) / 2,
          [(1.78, ax - 0.02, az - 0.02, 0.0), (1.92, ax - 0.40, az - 0.22, 0.0), (2.06, ax - 0.70, az - 0.38, 0.0),
           (h, 0.0, az - 0.45, 0.0)], 24, 6, 0.35)

    # ---- the tool bench (the map's `work_bench`: 8.4 m long, 0.7 m deep, 0.9 m high, its back to the north wall),
    # in the room's oak: a top 6 cm thick, its top face at the map's height (the radio N8 stands on it); eight
    # upright panels under it, 1.2 m apart, and a low shelf from panel to panel; in every second bay a block of
    # three drawers. Its back is open to the wall. No vice and no tools on a board: both stand above the map's
    # height of the piece.
    f = R['furn']('work_bench')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    wb('wood', x0, h - 0.06, za, x1, h, zb, 'z')                                  # the top
    n, p = 7, 0.05                                                                # bays; an upright panel's thickness
    cut = [x0 + 0.02 + (x1 - x0 - 0.04 - p) * k / n for k in range(n + 1)]
    for x in cut:
        wb('wood', x, 0.0, za + 0.04, x + p, h - 0.06, zb - 0.04, 'yYz')          # an upright panel
    for k, (a, b) in enumerate(zip(cut, cut[1:])):
        if k % 2:                                                                 # a block of three drawers
            wb('wood', a + p, 0.10, za + 0.04, b, h - 0.06, zb - 0.06, 'xXyYz')   # its carcass: the front alone
            for d in range(3):
                lo = 0.12 + d * 0.24
                wb('wood', a + p + 0.02, lo, zb - 0.06, b - 0.02, lo + 0.22, zb - 0.04, 'z')    # a drawer's front
        else:
            wb('wood', a + p, 0.14, za + 0.04, b, 0.18, zb - 0.06, 'xXyz')        # the low shelf

    # ---- the chemical cabinets (the map's `chem_cab`: 2.9 m long, 0.65 m deep, 2.0 m high, their backs to the
    # east wall), in the room's painted metal: three cabinets side by side, each on a plinth, with two
    # plain doors and a bar handle on each door; the joint between two cabinets is closed 1 cm behind their fronts.
    # The piece stops sight in the rules: nothing of it is open. Its plinth stands flush with the doors, 2.5 cm
    # inside the outline, and reaches up to the doors' foot: a plinth set back under the cabinets let level lines
    # by, up to 7 cm inside the outline (measured Dec 13, 2026; the lead's ruling of that day: no line more than
    # 3 cm inside the outline may pass below 1.75 m). No label: a printed surface would be a part more.
    f = R['furn']('chem_cab')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    w = (zb - za) / 3
    for k in range(3):
        a, b = za + k * w + 0.008, za + (k + 1) * w - 0.008
        wb('metal', x0 + 0.025, 0.0, a, x1, 0.13, b, 'yX')                        # the plinth, flush with the doors
        wb('metal', x0 + 0.04, 0.13, a, x1, h, b, 'yX')                           # the carcass
        m = (a + b) / 2
        for c, d, hz in ((a + 0.015, m - 0.004, m - 0.07), (m + 0.004, b - 0.015, m + 0.045)):
            wb('metal', x0 + 0.025, 0.13, c, x0 + 0.04, h - 0.03, d, 'X')         # a door
            wb('metal', x0, 0.95, hz, x0 + 0.025, 1.15, hz + 0.025, 'X')          # its handle
    for k in (1, 2):                                                              # the joint between two cabinets, closed
        wb('metal', x0 + 0.05, 0.0, za + k * w - 0.008, x0 + 0.06, h, za + k * w + 0.008, 'XyYzZ')

    # ---- the sink and the kiln (the map's `kiln`: 2.3 m long, 1.1 m deep, 1.3 m high, its back to the south
    # wall), in the room's painted metal. The kiln stands at the east end: a box on four feet with a door proud of
    # its front, a bar handle and a box for its switch on the door's side. The sink at the west end: a deep basin
    # on four legs with a splash plate behind it to the map's height, and a tap from the plate over the basin.
    f = R['furn']('kiln')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    ka, kb, kz = x1 - 1.15, x1 - 0.05, za + 0.10                                  # the kiln's west and east side, its front
    wb('metal', ka, 0.12, kz, kb, h, zb - 0.05, 'yZ')                             # its body
    for lx in (ka + 0.04, kb - 0.12):
        for lz in (kz + 0.04, zb - 0.17):
            wb('metal', lx, 0.0, lz, lx + 0.08, 0.12, lz + 0.08, 'yY')            # a foot
    wb('metal', ka + 0.12, 0.30, kz - 0.05, kb - 0.22, h - 0.12, kz, 'Z')         # the door
    wb('metal', ka + 0.16, 0.62, kz - 0.09, ka + 0.19, 0.98, kz - 0.05, 'Z')      # its handle
    wb('metal', kb - 0.17, 0.80, kz - 0.04, kb - 0.03, 1.05, kz, 'Z')             # the switch box
    sa, sb, sz, rim, deep, t = x0, x0 + 1.00, za + 0.42, 0.86, 0.30, 0.03         # the sink: west, east, front, rim, depth, wall
    lo, ia, ib, ic, id_ = rim - deep - t, sa + t, sb - t, sz + t, zb - 0.08       # its foot; the inside: west, east, north, south
    wb('metal', sa, lo, sz, sb, rim, zb - 0.05, 'YZ')                             # the basin from outside

    def face(pts, want):
        """A flat face, textured by its place in the room."""
        how = 2 if want[0] else 1 if want[1] else 0
        S.quad('metal', pts, [((q[0], q[1]), (q[0], q[2]), (q[2], q[1]))[how] for q in pts], want)
    face([(sa, rim, sz), (sb, rim, sz), (sb, rim, ic), (sa, rim, ic)], (0, 1, 0))                 # the rim: north
    face([(sa, rim, ic), (ia, rim, ic), (ia, rim, id_), (sa, rim, id_)], (0, 1, 0))               # west
    face([(ib, rim, ic), (sb, rim, ic), (sb, rim, id_), (ib, rim, id_)], (0, 1, 0))               # east
    face([(ia, lo + t, ic), (ia, lo + t, id_), (ia, rim, id_), (ia, rim, ic)], (1, 0, 0))         # the inside: west
    face([(ib, lo + t, ic), (ib, lo + t, id_), (ib, rim, id_), (ib, rim, ic)], (-1, 0, 0))        # east
    face([(ia, lo + t, ic), (ib, lo + t, ic), (ib, rim, ic), (ia, rim, ic)], (0, 0, 1))           # north
    face([(ia, lo + t, id_), (ib, lo + t, id_), (ib, rim, id_), (ia, rim, id_)], (0, 0, -1))      # south
    face([(ia, lo + t, ic), (ib, lo + t, ic), (ib, lo + t, id_), (ia, lo + t, id_)], (0, 1, 0))   # its floor
    for lx in (sa + 0.02, sb - 0.07):
        for lz in (sz + 0.02, zb - 0.12):
            wb('metal', lx, 0.0, lz, lx + 0.05, lo, lz + 0.05, 'yY')              # a leg
    wb('metal', sa, rim, id_, sb, h, zb - 0.05, 'yZ')                             # the splash plate
    xm = (sa + sb) / 2
    tube('metal', (xm, 1.08, zb - 0.08), (xm, 1.08, zb - 0.24), 0.014, 8, 'b')    # the tap: out from the plate
    tube('metal', (xm, 1.08, zb - 0.24), (xm, 0.98, zb - 0.24), 0.014, 8, 'ab')   # and down

    # ---- the figure under a dust sheet (the map's `work_figure`: a circle 0.4 m in radius, 2.0 m high), in the
    # wall's plaster. The piece stops sight in the game's rules over its whole circle, so it is closed to that
    # circle from the floor up to 1.76 m (ruled by the lead Dec 13, 2026: the outline whole by the plainest means
    # until the hanging cloth is ruled): a drum of 16 sides. Above that the cloth closes over a head.
    f = R['furn']('work_figure')
    r, h = f['r'], f['h']
    drape('plaster', f['cx'], f['cy'],
          [(0.0, r, r, 0.0), (0.88, r, r, 0.0), (1.76, r, r, 0.0), (1.84, r * 0.62, r * 0.62, 0.0),
           (1.92, r * 0.36, r * 0.36, 0.0), (1.985, r * 0.17, r * 0.17, 0.0), (h, 0.0, 0.0, 0.0)], 16, 4, 1.0)

    # ---- the spray booth (the map's `spray_booth`, 'Spray booth with a strip curtain': 2.2 m wide, 1.95 m deep,
    # 2.4 m high, its back to the south wall and its west side to the west wall), in the room's painted metal: no
    # part more. It is the hiding spot H5 and it stops sight in the game's rules over its whole outline, so it is
    # one closed body on that outline from the floor to 2.12 m, not hollow (ruled by the lead Dec 13, 2026). Its
    # front, to the north, is the strip curtain between two posts: ten strips 0.2 m wide that hang from a rail at
    # 2.04 m, each turned a little so that its outer edge stands in the outline's plane and its inner edge 1.4 cm
    # behind it, lapping from the middle outward; they lie flat at the rail. Its east side has two pressed panels,
    # 1.2 cm deep. Over the body a low hood is drawn in to 2.28 m, and on it stands the stub of the exhaust duct, a
    # collar of 8 sides to the map's height. No duct to the ceiling: that would stand above the map's height of the
    # piece. The strips are the painted metal as all of it is: they read as slats, not as clear plastic.
    # The player's eyes stand inside this body in the hide (31.3, 1.62, 8.9 m, src/game/things.js), where a face is
    # drawn only if it looks toward them. So every face of the booth looks away from that place: the step between
    # two strips looks outward from the middle, the panels' edges are slopes, the hood and the collar stand round
    # the place. Nothing of the booth is drawn in the view from inside, as with the plain solid before.
    f = R['furn']('spray_booth')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    body, rail, full = 2.12, 2.04, 1.94                     # the body's top; the rail's foot; where the strips hang free
    post, lap, n = 0.10, 0.014, 10                          # a post's width; how deep a strip's inner edge lies; strips
    xm = (x0 + x1) / 2
    sw = (x1 - x0 - 2 * post) / n                           # a strip's width

    def fq(pts, want, lay):
        """A face of the booth, textured by its place in the room; lay: where it lies in its patch of the light."""
        how = 2 if abs(want[0]) > 0.7 else 1 if abs(want[1]) > 0.7 else 0
        S.quad('metal', pts, [((q[0], q[1]), (q[0], q[2]), (q[2], q[1]))[how] for q in pts], want, lay=lay)

    S.patch()                                               # the front: one patch of the light, flat as it stands
    front = lambda pts: fq(pts, (0, 0, -1), [(q[0], q[1]) for q in pts])
    front([(x0, 0.0, za), (x0 + post, 0.0, za), (x0 + post, rail, za), (x0, rail, za)])             # the west post
    front([(x1 - post, 0.0, za), (x1, 0.0, za), (x1, rail, za), (x1 - post, rail, za)])             # the east post
    front([(x0, rail, za), (x1, rail, za), (x1, body, za), (x0, body, za)])                         # the rail
    for i in range(n):
        a, b = x0 + post + i * sw, x0 + post + (i + 1) * sw
        west = b <= xm + 1e-6                               # a strip west of the middle: its outer edge is its west one
        da, db = (0.0, lap) if west else (lap, 0.0)         # how deep its west and its east edge lie
        front([(a, 0.0, za + da), (b, 0.0, za + db), (b, full, za + db), (a, full, za + da)])       # the strip
        front([(a, full, za + da), (b, full, za + db), (b, rail, za), (a, rail, za)])               # flat at the rail
        e = b if west else a                                # its inner edge; the next strip's outer edge stands there
        if (west and i < n // 2 - 1) or (not west and i > n // 2):
            out = (-1, 0, 0) if west else (1, 0, 0)         # the step to the next strip looks outward from the middle
            fq([(e, 0.0, za), (e, 0.0, za + lap), (e, full, za + lap), (e, full, za)], out, [(e, 0.0), (e, 0.0), (e, full), (e, full)])
            fq([(e, full, za + lap), (e, full, za), (e, rail, za), (e, rail, za)], out, [(e, full), (e, full), (e, rail), (e, rail)])
    S.done()

    S.patch()                                               # the east side: two pressed panels
    east = lambda pts: fq(pts, (1, 0, 0), [(q[2], q[1]) for q in pts])
    deep, slope, rim = 0.012, 0.04, 0.07                    # a panel's depth; its sloped edge's width; the frame round it
    zm = (za + zb) / 2
    cuts = []
    for a, b in ((za + rim, zm - rim / 2), (zm + rim / 2, zb - rim)):
        lo, hi = rim, rail - rim
        o = [(x1, lo, a), (x1, lo, b), (x1, hi, b), (x1, hi, a)]                                   # the panel's rim
        q = [(x1 - deep, lo + slope, a + slope), (x1 - deep, lo + slope, b - slope), (x1 - deep, hi - slope, b - slope), (x1 - deep, hi - slope, a + slope)]
        east(q)                                                                                     # its field
        for k in range(4):
            east([o[k], o[(k + 1) % 4], q[(k + 1) % 4], q[k]])                                      # its sloped edges
        cuts.append((a, b, lo, hi))
    (a0, b0, lo, hi), (a1, b1, _, _) = cuts
    east([(x1, 0.0, za), (x1, 0.0, zb), (x1, lo, zb), (x1, lo, za)])                                # the frame: foot
    east([(x1, hi, za), (x1, hi, zb), (x1, body, zb), (x1, body, za)])                              # head
    east([(x1, lo, za), (x1, lo, a0), (x1, hi, a0), (x1, hi, za)])                                  # north stile
    east([(x1, lo, b0), (x1, lo, a1), (x1, hi, a1), (x1, hi, b0)])                                  # middle stile
    east([(x1, lo, b1), (x1, lo, zb), (x1, hi, zb), (x1, hi, b1)])                                  # south stile
    S.done()
    wb('metal', x0, 0.0, za, x1, body, zb, 'yYzX')                                # the west side and the back, plain
    ins, top = 0.30, 2.28                                                         # the hood: drawn in by this much, to this height
    ring0 = [(x0, body, za), (x1, body, za), (x1, body, zb), (x0, body, zb)]
    ring1 = [(x0 + ins, top, za + ins), (x1 - ins, top, za + ins), (x1 - ins, top, zb - ins), (x0 + ins, top, zb - ins)]
    for k, want in enumerate(((0, 1, -1), (1, 1, 0), (0, 1, 1), (-1, 1, 0))):
        j = (k + 1) % 4
        pts = [ring0[k], ring0[j], ring1[j], ring1[k]]
        S.quad('metal', pts, [(q[2], q[1]) if k % 2 else (q[0], q[1]) for q in pts], want)
    S.quad('metal', ring1, [(q[0], q[2]) for q in ring1], (0, 1, 0))                               # the hood's top
    hide = next(q for q in R['M']['hides'] if q.get('obj') == 'spray_booth')
    tube('metal', (hide['x'], top, hide['y']), (hide['x'], h, hide['y']), 0.24, 8, 'b')            # the duct's stub, over the hide's place

    # ---- the control box of the climate panel (fault J3; see the head of this file), where the night's fault box
    # stood: 0.34 m wide, 0.44 m high, from the wall to 17 cm off it, in the panel's opening, 3 cm clear of it all
    # round. The reset and the dial that stand on its front are loose shapes (LOOSE). This is the last piece of the
    # room: every piece before it wears its scan where it wore it.
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J3')
    assert abs(j['wx'] - CP[0]) < 1e-9 and abs(j['wy'] - CP[1]) < 1e-9 and j['y'] > j['wy'], 'the control box (and the loose reset and dial, LOOSE) is placed by the numbers at the head of this file, and the map says otherwise'
    S.box('metal', CP[0] - 0.17, 1.03, CP[1], CP[0] + 0.17, 1.47, CP[1] + CP_FRONT, 'z')
