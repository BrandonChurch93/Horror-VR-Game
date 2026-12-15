# The Restrooms, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# A small service room off the lobby, 6 m by 5 m under a 3 m ceiling, with no window: a tiled floor, plain plaster
# walls with a skirting and a frame round each of its two doors (to the lobby, to the Paintings gallery), and no cornice.
# Its solids stand for: the row of three stalls along the south wall and the counter of sinks under the mirror along
# the north wall. Both are this file's own pieces (OWN_FURNITURE).
# The stalls (the lead's orders of Dec 13, 7:13 AM and 11:39 AM MT; the middle stall is hiding spot H23): one body
# of the room's wood, closed to the map's outline (the lead's rule of Dec 13, 7:25 AM MT for a piece that stops
# sight: every straight line through its outline below 1.75 m meets a face), with what a row of stalls shows from
# outside as a relief no deeper than 2.8 cm: an upright at each end and between two stalls and a head rail, in the
# plane of the outline; three doors 0.72 m wide, 0.15 to 1.95 m up, 1.2 cm behind them, each with a latch plate;
# under the doors, between the uprights' feet, the front 2.8 cm back, which stands for the gap under the doors.
# The game puts the eye of H23 inside this body, and a face is drawn only from its front side: so no face of the
# front has its front side turned to an eye in the middle stall (see stalls()). Nothing opens: the door the player
# shuts, the partitions and the pans inside are later.
# The counter is this file's own piece (OWN_FURNITURE, the lead's order of Dec 12, 3:27 PM MT): the map's block of
# the sinks with three basins sunk into its top (in the wall's plaster, for stone) and a tap of dark metal behind
# each, inside the map's outline and under the map's height of it. Along the wall the counter has a low upstand, 4.5 cm
# thick, from the counter's top (0.78 m) to the map's height of the sinks (0.85 m), in the same plaster (request R364,
# see TELL below). The east basin stands where the map has fault J12,
# the tap left running, which a player has to find and turn off: its handle is a loose shape (see OWN_THINGS and
# LOOSE below). The taps are the room's one part of metal; with it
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
OWN_FURNITURE = ('sinks', 'stalls')

# Fault J12, the tap left running: its handle (the lead's form mail on request R300, Dec 14). Each of the three taps
# is a low pillar tap: a body, a spout out over the basin, and on the body a handle, a lever 7 cm long on a short
# spindle, a quarter-turn tap: the lever across the spout, along the wall, the tap runs; the lever over the spout, the
# tap is shut. (Until request R364 it was the other way round. From 1 m before the tap a lever that points at the eye
# is seen over its own tap and spout, with no lit thing behind it; a lever along the wall is seen from its side before
# the tell-tale.)
# The room has the west and the middle tap whole, shut. Of the east tap, the one of fault J12, it has the body and the
# spout; its handle is a loose shape (README, LOOSE and OWN_THINGS): a model of its own, public/props/tap_handle.glb,
# built by --room rest --props 1, no part of the room's file and of no bake. All of it stays inside the map's outline
# of the sinks and under the map's height of them (0.85 m), in both states. The water is not made: it is the game's.
J12X, SINK_BACK, SINK_H = 37.9, 35.15, 0.85    # the fault's point along the counter (x), the wall behind it (z), the map's height of the sinks (pieces checks all three)
TAP_Z = SINK_BACK + 0.075          # the taps stand this far off the wall
TAP_HEAD = SINK_H - 0.028          # the top of a tap's body: the handle's spindle stands on it
LEVER, SPINDLE = 0.07, 0.010       # the lever's length from the spindle's line, and the spindle's height under it
PIVOT = (J12X, TAP_HEAD, TAP_Z)    # the east tap's handle turns about the upright through this point
LEDGE = 0.045                      # the thickness of the counter's upstand along the wall (metres)
MARK = (0.12, 0.05, 0.012)         # the night's flat mark of a listed fault: along the wall, upright, off the wall (metres). The game's own numbers, read from src/game/things.js (MARK.fault) on Dec 15, 2026; pieces() holds the handle to them
# The night's red tell-tale: a flat mark on the face of the counter's upstand, right behind the east tap and its handle
# (request R364, the lead's mail 406 of Dec 15: the handle is to be found from 1 m with the fault on and the flashlight
# off, by the light of the tell-tale of its own fault; the mark glows and throws no light). Until then it lay on the
# wall 0.95 m up, over the tap, and nothing of the handle was seen before it. It stands 3 cm east of the tap's line,
# so that the whole lever, which points east while the fault is on, lies before it.
TELL = (J12X + 0.03, 0.82, SINK_BACK + LEDGE)
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J12. `tell` and `face`:
# where the tell-tale goes and the way the wall faces there (south, into the room). `move`: the one part the hand
# moves ("Turn the tap off"), a turn in degrees about the handle's own upright through its origin, right-handed. The
# handle is built as it stands while the fault is on (0: the lever points east, along the wall) and is shut at -90 (the
# lever points south, over the spout). `grip`: the point the hand takes, in the handle's own space with the handle at
# `from`: the lever's end, 6 cm from the spindle's line.
OWN_THINGS = ({'code': 'J12', 'tell': list(TELL), 'face': [0, 1],
               'move': [{'body': 'tap_handle', 'kind': 'turn', 'axis': 'y', 'from': 0.0, 'to': -90.0, 'grip': [round(LEVER - 0.01, 4), round(SPINDLE + 0.007, 4), 0.0]}]},)
# What the hand takes to get into hiding spot H23 (request R302 of the VR builder, kit/REQUESTS.md; the lead's
# mails 253 and 300): one point a spot, the field `grip`: [x, up, z] in map metres as `tell`, in the spot's line of
# OWN_THINGS. The room gives the place only: nothing is built for it, no piece changes and no built file changes.
# What the hand does there is the VR builder's, and how the night reads the field is the Play settings builder's fold.
# Here: the middle of the latch plate on the door of the middle stall, on the plate's face (stalls()).
GRIP_H23 = (36.705, 1.015, 38.407)
OWN_THINGS += ({'code': 'H23', 'grip': list(GRIP_H23)},)


def grip_is(a, b):
    return len(a) == len(b) and all(abs(p - q) < 1e-9 for p, q in zip(a, b))


def tap_handle(R, at=(0.0, 0.0, 0.0), mat='handle__print', shut=False):
    """The handle of a tap, about the line it turns about (its own upright through its origin, on the top of the tap's
    body): a spindle 14 mm thick and SPINDLE high, and on it a flat lever 16 mm wide and 14 mm high, LEVER from the
    line to its end. As a loose shape (LOOSE) it is the east tap's, built as it stands while the fault is on: the lever
    runs along +x (east, along the wall). One part, black: the loose shapes' surface `print` (data/materials.json,
    props), so that it is darker than the night's tell-tale behind it in both halves of the mark's blink (request
    R364). It carries no light. pieces() makes the same shape, fixed and shut (the lever along +z, over the spout), in
    the room's dark metal on the other two taps."""
    x, y, z = at
    R['tube'](mat, (x, y, z), (x, y + SPINDLE, z), 0.007, 8, '')
    if shut:
        R['S'].box(mat, x - 0.008, y + SPINDLE, z - 0.012, x + 0.008, y + SPINDLE + 0.014, z + LEVER)
    else:
        R['S'].box(mat, x - 0.012, y + SPINDLE, z - 0.008, x + LEVER, y + SPINDLE + 0.014, z + 0.008)


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of its origin, and its turn about the upright (none: the handle's own x points east).
# The handle is black and the other two taps' handles are the room's dark metal: under the flashlight the one the
# hand turns is told from the other two by its tone.
LOOSE = [{'name': 'tap_handle', 'make': tap_handle, 'place': [{'code': 'J12', 'x': PIVOT[0], 'z': PIVOT[2], 'rot': 0.0, 'y': PIVOT[1]}], 'stand_ins': []}]
OWN = {'sinks': 'rough', 'stalls': 'rough', 'mirror': 'stand-in', 'hand_dryer': 'rough'}

LINE = 1.75                # a piece that stops sight stays closed to its outline up to here (metres)
ROW, GAP = 1.2, 0.06       # a named patch is laid out in rows this long, with this much between two faces (metres)
LAID = {}                  # (patch, material) -> [where the next face goes along its row, the row's foot, the row's height, its number]


def place(name, mat, w, h):
    """Where the next flat piece (w by h metres) of a named patch lies in that patch."""
    c = LAID.setdefault((name, mat), [0.0, 0.0, 0.0, len(LAID)])
    if c[0] > 0.0 and c[0] + w > ROW:
        c[0], c[1], c[2] = 0.0, c[1] + c[2] + GAP, 0.0
    u, v = c[0], c[1]
    c[0] += w + GAP
    c[2] = max(c[2], h)
    return u, v, (0.37 * c[3], 0.61 * c[3])


def held(pts, keep, what):
    """Every corner lies inside keep = (x0, x1, top, z0, z1): the map's outline and height of the piece it belongs to."""
    for p in pts:
        assert keep[0] - 1e-9 <= p[0] <= keep[1] + 1e-9 and p[1] <= keep[2] + 1e-9 and keep[3] - 1e-9 <= p[2] <= keep[4] + 1e-9, '%s leaves its outline at %r' % (what, (p,))


def box_of(f):
    return (f['x0'], f['x1'], f['h'], f['y0'], f['y1'])


def stalls(R, f):
    """The row of three stalls in one body, closed to the outline; the room is north of it.

    Hiding spot H23 is the middle stall: the game puts the eye inside this body, behind its front, and a face is
    drawn only from its front side. So the front is shaped so that no face of it has its front side turned to an
    eye inside the middle stall (x within 0.3 m of the stall's middle, 1.0 to 1.8 m up, 0.4 m or more behind the
    front): a face that stands square to the front looks away from that eye, and a face that would look toward it
    is a slope instead, 1 in 7 across and 1 in 4 at a door's head (learnt at the lockers of hide H22).

    The front: the fixed parts (an upright at each end and between two stalls, a head rail over the doors) stand
    in the plane of the outline. A door to each stall, 0.72 m wide, 0.15 to 1.95 m up, lies 1.2 cm behind them.
    Under the doors and between the uprights' feet the front lies 2.8 cm back: it stands for the gap under the
    doors and the panels, which is closed here, as the rule for a piece that stops sight asks. A latch plate on
    each door, sloped all round. Nothing opens: the door the player shuts, the partitions and the pans are later."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    n, D, G, lo, hi, half, foot, K, ch = 3, 0.012, 0.028, 0.15, 1.95, 0.36, 0.08, 7.0, 0.048
    w = (x1 - x0) / n
    mid = n // 2
    assert G < 0.03 and hi >= LINE and h >= LINE and D < G
    doors = [(x0 + (i + 0.5) * w - half, x0 + (i + 0.5) * w + half) for i in range(n)]
    posts = [x0 + i * w for i in range(1, n)]
    eye = x0 + (mid + 0.5) * w                              # the middle of the stall the eye is in
    # the two profiles along the front, as runs (from x, depth there, to x, depth there), west to east
    cw = D * K
    B = []                                                  # at the doors' height: uprights 0, doors D
    at = x0
    for i, (l, r) in enumerate(doors):
        B.append((at, 0.0, l, 0.0))
        a, b = l, r
        if i <= mid:                                        # the door's west edge looks east, toward the eye: a slope
            B.append((l, 0.0, l + cw, D)); a = l + cw
        if i >= mid:                                        # the door's east edge looks west, toward the eye: a slope
            b = r - cw
        B.append((a, D, b, D))
        if i >= mid:
            B.append((b, D, r, 0.0))
        at = r
    B.append((at, 0.0, x1, 0.0))
    A = []                                                  # under the doors: feet 0, the gap G
    feet = [(x0, x0 + foot)] + [(p - foot / 2, p + foot / 2) for p in posts] + [(x1 - foot, x1)]
    for q, (a, b) in enumerate(feet):
        if q:
            pa = feet[q - 1][1]                             # the gap between the last foot and this one
            ga = min(pa + G * K, doors[q - 1][0]) if pa < eye else pa        # the last foot's east side looks toward the eye: a slope
            gb = max(a - G * K, doors[q - 1][1]) if a > eye else a           # this foot's west side looks toward the eye: a slope
            if ga > pa:
                A.append((pa, 0.0, ga, G))
            A.append((ga, G, gb, G))
            if gb < a:
                A.append((gb, G, a, 0.0))
        A.append((a, 0.0, b, 0.0))
    xs = sorted(set(round(v, 9) for run in A + B for v in (run[0], run[2])))
    assert all(xs[i + 1] - xs[i] > 0.004 for i in range(len(xs) - 1)), 'a sliver in the stalls\' front'
    rows = [(0.0, lo, 'A'), (lo, hi - ch, 'B'), (hi - ch, hi, 'H'), (hi, h, 'C')]
    ys = [r[0] for r in rows] + [h]

    def along(runs, i, x):
        m = (xs[i] + xs[i + 1]) / 2
        a, da, b, db = next(run for run in runs if run[0] - 1e-9 <= m <= run[2] + 1e-9)
        return da + (db - da) * (x - a) / (b - a)

    def depth(i, j, x, y):
        """How far behind the outline's front the surface of column i, row j lies at (x, y)."""
        kind = rows[j][2]
        if kind == 'C':
            return 0.0
        if kind == 'A':
            return along(A, i, x)
        b = along(B, i, x)
        return b if kind == 'B' else min(b, D * (hi - y) / ch)   # 'H': the door's head, a slope up to the head rail

    off = (0.19, 0.53)
    def add(pts, lay, want, patch='stalls front'):
        held(pts, keep, 'the stalls')
        tex = [(p[0] - x0 + (p[2] - z0) + off[0], p[1] + off[1]) for p in pts] if abs(want[1]) < 0.5 else [(p[0] - x0 + off[0], p[2] - z0 + off[1]) for p in pts]
        R['S'].quad('wood', pts, tex, want, lay=lay, patch=patch)

    front = lambda pts: [(p[0] - x0, p[1]) for p in pts]

    def step(A_, B_, C_, D_, want):
        """A face square to the front between two levels (A_, B_ on one, D_, C_ on the other): a quad, or a triangle
        where the levels meet at one end (written as the builder writes one: a quad with its last corner twice).
        It takes its light at its own line of the front's patch."""
        same = lambda p, q: abs(p[2] - q[2]) < 1e-9
        if same(A_, D_) and same(B_, C_):
            return
        assert (A_[2] - D_[2]) * (B_[2] - C_[2]) >= -1e-12, 'a step that crosses itself'
        pts = [A_, B_, C_, C_] if same(A_, D_) else [D_, A_, B_, B_] if same(B_, C_) else [A_, B_, C_, D_]
        add(pts, front(pts), want)

    nx, ny = len(xs) - 1, len(rows)
    P3 = lambda i, j, x, y: (x, y, z0 + depth(i, j, x, y))
    for i in range(nx):
        for j in range(ny):
            pts = [P3(i, j, xs[i], ys[j]), P3(i, j, xs[i + 1], ys[j]), P3(i, j, xs[i + 1], ys[j + 1]), P3(i, j, xs[i], ys[j + 1])]
            if abs(pts[0][2] + pts[2][2] - pts[1][2] - pts[3][2]) < 1e-9:
                add(pts, front(pts), (0.0, 0.0, -1.0))      # a flat or a slope
            else:                                           # where a door's sloped edge meets its sloped head: two slopes, mitred
                crease = [k for k in range(4) if abs(along(B, i, pts[k][0]) - D * (hi - pts[k][1]) / ch) < 1e-9]
                assert rows[j][2] == 'H' and crease in ([0, 2], [1, 3]), 'a face of the stalls\' front that is not flat'
                k = crease[0]
                for tri in ([pts[k], pts[(k + 1) % 4], pts[(k + 2) % 4]], [pts[k], pts[(k + 2) % 4], pts[(k + 3) % 4]]):
                    add(tri + [tri[2]], front(tri + [tri[2]]), (0.0, 0.0, -1.0))
            if i:                                           # between this column and the one west of it
                A_, B_ = P3(i - 1, j, xs[i], ys[j]), P3(i - 1, j, xs[i], ys[j + 1])
                D_, C_ = P3(i, j, xs[i], ys[j]), P3(i, j, xs[i], ys[j + 1])
                step(A_, B_, C_, D_, (-1.0 if A_[2] + B_[2] > C_[2] + D_[2] else 1.0, 0.0, 0.0))
            if j:                                           # between this row and the one under it
                A_, B_ = P3(i, j - 1, xs[i], ys[j]), P3(i, j - 1, xs[i + 1], ys[j])
                D_, C_ = P3(i, j, xs[i], ys[j]), P3(i, j, xs[i + 1], ys[j])
                step(A_, B_, C_, D_, (0.0, -1.0 if A_[2] + B_[2] > C_[2] + D_[2] else 1.0, 0.0))
    # the two ends, the top and the back, cut where the front is cut
    for x, sign in ((x0, -1.0), (x1, 1.0)):
        u, v, _ = place('stalls', 'wood', z1 - z0, h)
        for j in range(ny):
            pts = [(x, ys[j], z0), (x, ys[j], z1), (x, ys[j + 1], z1), (x, ys[j + 1], z0)]
            add(pts, [(u + p[2] - z0, v + p[1]) for p in pts], (sign, 0.0, 0.0), 'stalls')
    for a in range(0, nx, 12):                              # the top, in lengths that fit a row of the patch
        b = min(nx, a + 12)
        u, v, _ = place('stalls', 'wood', xs[b] - xs[a], z1 - z0)
        for i in range(a, b):
            pts = [(xs[i], h, z0), (xs[i + 1], h, z0), (xs[i + 1], h, z1), (xs[i], h, z1)]
            add(pts, [(u + p[0] - xs[a], v + p[2] - z0) for p in pts], (0.0, 1.0, 0.0), 'stalls')
    for a, b in ((x0, (x0 + x1) / 2), ((x0 + x1) / 2, x1)):  # the back, against the wall, in two
        u, v, _ = place('stalls', 'wood', b - a, h)
        pts = [(a, 0.0, z1), (b, 0.0, z1), (b, h, z1), (a, h, z1)]
        add(pts, [(u + p[0] - a, v + p[1]) for p in pts], (0.0, 0.0, 1.0), 'stalls')
    # a latch plate on each door, 5 mm proud of it, sloped all round (1 in 7)
    for l, r in doors:
        gx0, gx1, gy0, gy1, rise = r - 0.21, r - 0.10, 0.93, 1.10, 0.005
        c = rise * K
        u, v, _ = place('stalls', 'wood', gx1 - gx0, gy1 - gy0)
        zp, zt = z0 + D, z0 + D - rise
        o = [(gx0, gy0, zp), (gx1, gy0, zp), (gx1, gy1, zp), (gx0, gy1, zp)]
        t = [(gx0 + c, gy0 + c, zt), (gx1 - c, gy0 + c, zt), (gx1 - c, gy1 - c, zt), (gx0 + c, gy1 - c, zt)]
        if (l, r) == doors[mid]:                            # the grip of hiding spot H23 (OWN_THINGS, request R302)
            hd = next(q for q in R['M']['hides'] if q['code'] == 'H23')
            assert hd['obj'] == 'stalls' and l < hd['x'] < r and hd['ey'] < z0 < hd['y'], 'H23 is the middle stall, and its way in is from the north'
            assert grip_is(GRIP_H23, ((gx0 + gx1) / 2, (gy0 + gy1) / 2, zt)), 'the grip of H23 (OWN_THINGS) is the middle of the latch plate of the middle stall\'s door'
        lay = lambda pts: [(u + p[0] - gx0, v + p[1] - gy0) for p in pts]
        add(t, lay(t), (0.0, 0.0, -1.0), 'stalls')
        for q, want in enumerate(((0.0, -1.0, -K), (1.0, 0.0, -K), (0.0, 1.0, -K), (-1.0, 0.0, -K))):
            pts = [o[q], o[(q + 1) % 4], t[(q + 1) % 4], t[q]]
            add(pts, lay(pts), want, 'stalls')


def pieces(R):
    S, tube = R['S'], R['tube']
    f = R['furn']('sinks')                                  # the map's block: x0, y0, x1, y1 on the plan, and h
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    top, deep, M = h - 0.07, 0.10, 'plaster'               # the counter's top, 7 cm under the map's height; a basin 10 cm deep
    mid = (x0 + x1) / 2
    off = abs(next(q for q in R['M']['jobs'] if q['code'] == 'J12')['wx'] - mid)      # J12's tap is the east basin's
    assert abs(J12X - (mid + off)) < 1e-9 and abs(SINK_BACK - z0) < 1e-9 and abs(SINK_H - h) < 1e-9, \
        'the handle (LOOSE) and the tell-tale (OWN_THINGS) are placed by the map\'s point of fault J12 and by the map\'s block of the sinks'
    assert TAP_HEAD + SPINDLE + 0.014 <= h - 0.004 + 1e-9 and z0 + LEDGE + MARK[2] + 0.002 <= TAP_Z - 0.014 + 1e-9 and TAP_Z + LEVER < z1 and J12X + LEVER < x1, \
        'the handle stays inside the map\'s outline of the sinks and under their height, shut and open, and the tap stands clear of the tell-tale behind it'
    assert abs(TELL[2] - (z0 + LEDGE)) < 1e-9 and top + MARK[1] / 2 <= TELL[1] <= h - MARK[1] / 2 + 1e-9, \
        'the tell-tale (OWN_THINGS) lies on the face of the counter\'s upstand, between the counter\'s top and the map\'s height of the sinks'
    assert TELL[0] - MARK[0] / 2 + 0.01 <= J12X - 0.012 and J12X + LEVER + 0.01 <= TELL[0] + MARK[0] / 2 + 1e-9 and TELL[1] + MARK[1] / 2 >= TAP_HEAD + SPINDLE + 0.014 - 0.002, \
        'the handle, as it stands while the fault is on, lies before the tell-tale from end to end'
    xs = [x0] + [mid + k * off + s * 0.23 for k in (-1, 0, 1) for s in (-1, 1)] + [x1]  # the sides of three basins 46 cm wide
    zl = z0 + LEDGE                                         # the face of the upstand along the wall
    zs = [zl, z0 + 0.15, z1 - 0.10, z1]                     # the back strip with the taps, the basins, the front rim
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
        S.quad(M, [(a, top, zl), (b, top, zl), (b, h, zl), (a, h, zl)], [(a, top), (b, top), (b, h), (a, h)], (0, 0, 1), patch='sinks upstand')      # the upstand's face
        S.quad(M, flat(a, b, h, z0, zl), plan(a, b, z0, zl), UP, patch='sinks upstand top')                                                           # and its top
    for x, want in ((x0, (-1, 0, 0)), (x1, (1, 0, 0))):     # the counter's two ends
        for j in range(3):
            c, d = zs[j], zs[j + 1]
            S.quad(M, [(x, 0.0, c), (x, 0.0, d), (x, top, d), (x, top, c)], [(c, 0.0), (d, 0.0), (d, top), (c, top)], want, patch='sinks end %d' % want[0])
        for lo, hi in ((0.0, top), (top, h)):               # the upstand's end, in two pieces that meet at the counter's top
            S.quad(M, [(x, lo, z0), (x, lo, zl), (x, hi, zl), (x, hi, z0)], [(z0, lo), (zl, lo), (zl, hi), (z0, hi)], want, patch='sinks end %d' % want[0])
    for k in (-1, 0, 1):                                    # a tap behind each basin: a body, a spout and a handle, under the map's height
        x, z = mid + k * off, TAP_Z
        tube('iron', (x, top, z), (x, TAP_HEAD, z), 0.014, 8, 'b')
        tube('iron', (x, TAP_HEAD - 0.014, z), (x, TAP_HEAD - 0.027, z + 0.11), 0.011, 8, 'b')
        if k < 1:                                           # the east tap's handle is the loose shape tap_handle (fault J12)
            tap_handle(R, (x, TAP_HEAD, z), 'iron', shut=True)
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
    stalls(R, R['furn']('stalls'))
