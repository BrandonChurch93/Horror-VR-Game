# The Lobby, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# The museum's entrance hall under a 6 m ceiling: 20 m by 5 m across the front of the building, with a bay 8 m wide
# and 5 m deep running south to the front doors between the Security office and the Restrooms. A stone floor, plaster
# walls with a skirting, a cornice and a frame round each arch and door.
# Its furniture, all rough and all this file's own shapes (OWN_FURNITURE; the lead's order of Dec 12, 10:54 PM MT:
# the next rows of the table of what the kit names and the rough rooms do not hold): the round settee with a seat
# and a back, the urn on its pedestal at its middle, the ticket desk with a top and a panelled front, the bench on
# legs, and the cloakroom rail (a hiding spot). Each stands inside the map's outline and height of it.
ROUGH = True


# The fire panel of fault J10 (the lead's orders of Dec 12, 1:48 PM and 4:59 PM MT: a rough set-piece at each fault,
# shaped so that the game's own fault box and its red tell-tale still show), on the bay's west wall where the map has
# the fault (`jobs`, J10: wx 26.15, wy 39.0). The game stands its box there, 0.34 by 0.44 by 0.34 m with its middle on
# the wall's face 1.25 m up, and a tell-tale that lies along the wall and shows 1 cm at each side of that box, 5 cm
# off the wall (`src/game/things.js`). So the panel was in TWO parts with the wall bare between them, left and right
# of the box: the panel itself over the box (1.50 to 1.95 m: a plate for its display and a row of eight zone lamps,
# all blocks) and its battery box under it (0.70 to 1.00 m), each 0.6 m wide and 8 cm deep, 3 cm clear of the box.
# Over them the fire bell that rings in the lobby while the fault lasts: a gong 22 cm across, 2.45 m up, and a
# conduit from the panel up to it. All of it joins `wood`, so it costs no draw call and wears the room's wood; the
# Lobby has no `metal` part. Nothing lights, rings or moves: those are the game's.
# The two buttons of the fire panel (request R300, the lead's mail 300 of Dec 14, 2026: the moving part of a fault
# for good, in the form of the trial J1 of the plant room; the map's job is 'Hold silence, then reset'). The record
# now lists J10 (OWN_THINGS below), so the night leaves its box out, and where the box stood the room has the
# panel's control plate: the wall between the panel and the battery box is closed by a plate 0.6 m wide, 6 cm off
# the wall and so 2 cm behind the faces of the two parts, from 1.00 to 1.50 m. On it the two buttons, 1.25 m up (the
# height of the map's point of the fault) and 7 cm apart (20 until R349, below): `silence` to the left of one who faces the panel (the
# south one), `reset` to the right. Each is a loose shape (README, LOOSE and OWN_THINGS): a model of its own,
# public/props/fire_silence.glb and public/props/fire_reset.glb, built by --room lobby --props 1, which the game
# holds as the bodies fire_silence@J10 and fire_reset@J10 and which start left out. They are no part of the room's
# file and of no bake, and they have no lamp and no glow. A button's own space: its origin lies on the line it
# slides along, which is its own z, at the face of the control plate; y is up; z is out of the wall. Its place
# turns it +90 degrees about the upright, so that its z points east into the room. It is built OUT, as it stands
# while the fault is on: a square cap 2.4 cm wide whose face is 2 cm before the plate (8 mm until R349). Pressed home it has slid
# 3 mm along its own z toward the wall (the true way of a panel's push button). The night's red tell-tale is a flat
# mark on the control plate, behind the two buttons (12 cm over them until R349).
# The two buttons in the dark (request R349, the lead's mail of Dec 15, 2026, from the hand-play checker's check-108:
# with the flashlight off the two buttons were not found; they are to be found while the fault is on by the light of
# the fault's own tell-tale, with no new lamp and the room's level unchanged). The night's tell-tale of a listed
# fault is a flat mark that glows and throws no light (MARK below), so a button can only be seen AGAINST it. So the
# tell-tale now lies at the buttons' own height, behind them, and the buttons stand together in front of it: 7 cm
# apart in place of 20 (3.5 cm to each side of the map's point of the fault), each cap wholly before the mark with
# 1.3 cm of the mark showing round its three outer sides, and long enough to stand 8 mm before the mark's face (5 mm
# pressed home). A cap is then a dark square on the glowing mark. Still no lamp and no glow of the room's or of a
# button's; the control plate and the panel are as they were, so the room's file and bake hold.
# The bracket of camera C1 (the same order): a plate on the north wall and an arm from it to the BACK of the box the
# game draws for the camera (0.2 by 0.14 by 0.2 m at 25.5, 5.0, 30.5; `src/game/things.js`), 3 cm over the box's
# middle so that it stays clear of the camera's red light. Nothing of it is in front of the box or of the feed's lens
# (20 cm in front of the box, `src/game/tablet.js`). It joins `wood` too.
# The cloakroom rail of hiding spot H21 (the lead's ruling R191, Dec 12, 5:42 PM MT: the room leaves the solid block
# of the map's piece `coats` out and builds what never changes, the rail with its posts; the coats, and what shuts the
# hide on a night when it is shut, are the game's). Inside the map's outline (32.9 to 33.85, 35.2 to 36.5) and height
# (1.8 m): the way in is from the west, so the rail runs north to south 20 cm inside the outline's west side (x 33.10),
# 1.77 m up, 1.2 m long, between two posts 5 cm inside the outline's ends (z 35.25 and 36.45), each on a foot bar that
# lies east to west on the floor. The hidden player stands 30 cm east of the rail's line (33.4, 35.85), between the
# posts; nothing of the piece is nearer than 0.33 m to an eye 1.62 m up there. It joins `wood`.
# The cloakroom's two ends (the lead's ruling R255, Dec 13, 1:30 PM MT: the ends never change with the night, so they
# are the room's): a plain board of `wood` at the north end and at the south end of the map's outline, each from the
# east wall (the outline's east side) to x 32.96, from the floor to 1.75 m, 2 cm thick, inside the outline. They stop
# the lines that passed through the ends of the piece; the west side stays open (the way in, and the look-out of H21).
# Each board stands 0.5 cm clear of the nearer post's foot bar and 0.8 cm clear of the post.
# The round settee (the map's `settee`: a circle 1.1 m across the half, 1.0 m high; row 17 of the table), shaped so
# that it reads as a seat (the lead's word of Dec 13, 12:38 AM MT: as one turned shape it read as a plinth under the
# urn). A frame in `wood`: eight turned feet 15 cm tall, a rail round the seat's foot, a cap round the top of the
# back. On it, in `plaster` for cloth: eight seat cushions side by side in a ring, each 23 cm thick and half a metre
# deep with a rounded front and its two ends drawn in, so that a seam shows between two cushions; eight back cushions
# over them that lean in to the cap; and four low padded arms, 20 cm wide, that lie on every second seam, so that the
# ring is four seats for two. The floor shows under the rail between the feet. Its top ends where the pedestal begins.
# The urn on its pedestal (the map's `settee_post`: 0.35 m across the half, 2.4 m high; row 16), in `plaster`, for
# stone (the lead's ruling of Dec 13, 11:53 AM MT): the pedestal is a twelve-sided plinth closed to the map's circle
# from the floor to 1.75 m (its corners on the circle, its flats 1.2 cm inside it at their middle), so that it stops
# sight as the map says. Its lower metre stands inside the settee. Above the settee each flat has a panel sunk
# 1.5 cm (0.12 m wide, 1.14 to 1.61 m up); the bands left standing under and over the panels are its foot and its
# cap: nothing may stand prouder than the circle, and nothing may lie deeper than 3 cm inside it. On the plinth's
# top, the urn as before but lower (a foot, a body, a neck, a lip and a lid), 2.40 m at its tip.
# The ticket desk (the map's `ticket_desk`: 3.8 by 0.8 m, 1.1 m high; row 18), in `wood`: a carcass on a plinth, a
# top 6 cm thick over the whole outline at the map's height (the game stands its bell N27 on it), five raised panels
# and a skirting board on the south face, where a visitor stands. The staff's side, to the north, is a plain face
# under the top's overhang. The bell stays the game's.
# The bench (the map's `bench_l`: 2.8 by 0.55 m, 0.5 m high; row 22), in `wood`: a seat board at the map's height on
# three board legs with a rail between them.
OWN_FURNITURE = ('coats', 'settee', 'settee_post', 'ticket_desk', 'bench_l')
PLATE = 0.06                       # how far the control plate's face stands off the wall (the panel's face: 0.08)
BUTTONS = {'fire_silence': (26.21, 1.25, 39.035), 'fire_reset': (26.21, 1.25, 38.965)}     # where the line each button slides along meets the control plate's face (x, height, z); pieces() stops if the map or the plate say otherwise
CAP, OUT, WAY = 0.012, 0.020, 0.003     # half the width of a button's cap, how far its face stands before the plate with the button out, and how far the button goes in (metres)
TELL = (26.21, 1.25, 39.0)         # the night's red tell-tale: a flat mark on the control plate's face, at the buttons' height and behind the two of them (R349)
MARK = (0.12, 0.05, 0.012)         # the night's flat mark of a listed fault: along the wall, upright, off the wall (metres). The game's own numbers, read from src/game/things.js (MARK.fault) on Dec 15, 2026; pieces() holds the buttons to them
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J10. `tell` and `face`
# as for any listed fault; `move` is the field of R300, one entry a button: the body that moves, how (a slide along
# the body's own z), where it is while the fault is on (`from`: out, as built) and when the job is done (`to`:
# pressed home, 3 mm toward the wall), in metres, and the point the hand takes, in metres from the origin in the
# button's own space with the button at `from`: the middle of the cap's face. In the order of the job: silence first.
OWN_THINGS = ({'code': 'J10', 'tell': list(TELL), 'face': [1, 0],
               'move': [{'body': name, 'kind': 'slide', 'axis': 'z', 'from': 0.0, 'to': -WAY, 'grip': [0.0, 0.0, OUT]} for name in ('fire_silence', 'fire_reset')]},)
# What the hand takes to get into hiding spot H21 (request R302 of the VR builder, kit/REQUESTS.md; the lead's
# mails 253 and 300): one point a spot, the field `grip`: [x, up, z] in map metres as `tell`, in the spot's line of
# OWN_THINGS. The room gives the place only: nothing is built for it, no piece changes and no built file changes.
# What the hand does there is the VR builder's, and how the night reads the field is the Play settings builder's fold.
# Here the room has the rail and its posts only; the coats are the game's (R191) and are not built. The point was
# first where the line from the spot's way in to the spot meets the west side of the map's outline of `coats`
# (32.9, 35.85): that is the middle of the gap the game leaves between the coats, 0.29 m from the nearer coat, so the
# hand was asked to take hold of nothing (MEASURED Dec 16; the lead's mail 500). By the lead's mail 503 (request
# R395) it is the nearer coat's front edge on a night the spot is open: the corner of that coat that faces the way
# in and the gap. The coat is the game's and its place is the game's (src/game/things.js, `dressOf`: the rail 0.2 m
# in from the piece's face, a gap of 0.5 m about the spot's line, the first coat's middle 0.08 m beyond the gap's side,
# the coat 0.15 m along the rail and 0.12 m through, from 0.08 m under the piece's top down 1.15 m); the numbers below say that place again and nothing here reads the
# game, so a coat that is moved there leaves this point behind. On a night the spot is shut the rail is empty and
# nothing hangs at the point.
# GRIP_UP: the height of a grip on a plain face: where the stand-in edge of the VR builder stands today
# (src/xr/numbers.js, way.high).
GRIP_UP = 1.05
COAT_GAP, COAT_OFF, COAT_ALONG, COAT_THROUGH, COAT_LONG, COAT_UNDER = 0.5, 0.08, 0.15, 0.12, 1.15, 0.08      # the game's coat (dressOf)
GRIP_H21 = (33.04, GRIP_UP, 35.595)
OWN_THINGS += ({'code': 'H21', 'grip': list(GRIP_H21)},)


def grip_face(R, code, piece, up):
    """Where the straight line from a hiding spot's way in to the spot meets the map's outline of the spot's piece,
    `up` m over the floor (request R302)."""
    h, f = next(q for q in R['M']['hides'] if q['code'] == code), R['furn'](piece)
    assert h['obj'] == piece and (h['ex'] == h['x']) != (h['ey'] == h['y']), 'the way into %s runs along the map\'s x or y' % code
    if h['ex'] == h['x']:
        assert f['x0'] < h['x'] < f['x1'] and not f['y0'] <= h['ey'] <= f['y1'], 'the way into %s is outside its piece' % code
        return (h['x'], up, f['y1'] if h['ey'] > f['y1'] else f['y0'])
    assert f['y0'] < h['y'] < f['y1'] and not f['x0'] <= h['ex'] <= f['x1'], 'the way into %s is outside its piece' % code
    return (f['x1'] if h['ex'] > f['x1'] else f['x0'], up, h['y'])


def grip_is(a, b):
    return len(a) == len(b) and all(abs(p - q) < 1e-9 for p, q in zip(a, b))
OWN = {'fire_panel': 'rough', 'camera_bracket': 'rough', 'coat_rail': 'rough', 'coat_ends': 'rough', 'settee': 'rough', 'urn': 'rough',
       'ticket_desk': 'rough', 'bench': 'rough'}


import math
ROW, GAP = 3.0, 0.15       # a named patch is laid out in rows this long, with this much between two pieces (metres)
LAID = {}                  # (patch, material) -> [where the next piece goes along its row, the row's foot, the row's height, its number]


def place(name, mat, w, h):
    """Where the next flat piece (w by h metres) of a named patch lies in that patch."""
    c = LAID.setdefault((name, mat), [0.0, 0.0, 0.0, len(LAID)])
    if c[0] > 0.0 and c[0] + w > ROW:
        c[0], c[1], c[2] = 0.0, c[1] + c[2] + GAP, 0.0
    u, v = c[0], c[1]
    c[0] += w + GAP
    c[2] = max(c[2], h)
    return u, v, (0.37 * c[3], 0.61 * c[3])


def pad(R, mat, name, grid, inside, keep):
    """A cushion's skin: a grid of points (grid[i][k]: i along it, k across it) drawn as one rounded surface, shaded
    round over the whole of it and with an edge at its ends, laid flat into the patch `name` of the light sheet.
    inside: a point inside the cushion, so that the skin faces away from it.
    keep = (cx, cz, r, top): every corner lies inside the map's circle and under its height."""
    n, m = len(grid), len(grid[0])
    sub = lambda a, b: (a[0] - b[0], a[1] - b[1], a[2] - b[2])
    dist = lambda a, b: math.sqrt(sum((a[q] - b[q]) ** 2 for q in range(3)))
    for row in grid:
        for p in row:
            assert math.hypot(p[0] - keep[0], p[2] - keep[1]) <= keep[2] and -1e-9 <= p[1] <= keep[3], '%s leaves its outline at %r' % (name, (p,))

    def normal(i, k):
        a = sub(grid[min(i + 1, n - 1)][k], grid[max(i - 1, 0)][k])
        b = sub(grid[i][min(k + 1, m - 1)], grid[i][max(k - 1, 0)])
        c = (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
        ln = math.sqrt(c[0] * c[0] + c[1] * c[1] + c[2] * c[2])
        return (c[0] / ln, c[1] / ln, c[2] / ln)

    mid = grid[n // 2][m // 2]
    c = normal(n // 2, m // 2)
    sign = 1.0 if sum(c[q] * (mid[q] - inside[q]) for q in range(3)) > 0 else -1.0
    ns = [[tuple(sign * x for x in normal(i, k)) for k in range(m)] for i in range(n)]
    along = [0.0]
    for i in range(1, n):
        along.append(along[-1] + max(dist(grid[i][k], grid[i - 1][k]) for k in range(m)))
    across = [0.0]
    for k in range(1, m):
        across.append(across[-1] + max(dist(grid[i][k], grid[i][k - 1]) for i in range(n)))
    cu, cv, off = place(name, mat, along[-1], across[-1])
    for i in range(n - 1):
        for k in range(m - 1):
            idx = ((i, k), (i + 1, k), (i + 1, k + 1), (i, k + 1))
            lay = [(cu + along[a], cv + across[b]) for a, b in idx]
            want = tuple(sum(ns[a][b][q] for a, b in idx) for q in range(3))
            R['S'].quad(mat, [grid[a][b] for a, b in idx], [(u + off[0], v + off[1]) for u, v in lay], want,
                        ns=[ns[a][b] for a, b in idx], lay=lay, patch=name)


def plinth(R, g, seat):
    """The urn's pedestal as a twelve-sided plinth closed to the map's circle up to LINE, and the urn on it (the head
    of this file). g: the map's circle and height; seat: the settee's top, under which the plinth is plain."""
    cx, cz, q, top = g['cx'], g['cy'], g['r'], g['h']
    assert q >= 0.35 and top >= 2.4 and seat < LINE - 0.5, 'the plinth is made for the map\'s circle of 0.35 m and height of 2.4 m'
    P, sides, sunk, half, lo, hi = 'plaster', 12, 0.015, 0.06, seat + 0.14, LINE - 0.14
    keep = lambda p: math.hypot(p[0] - cx, p[2] - cz) <= q + 1e-9 and -1e-9 <= p[1] <= top + 1e-9      # inside the map's circle and height
    for i in range(sides):
        t0, t1 = 2 * math.pi * i / sides, 2 * math.pi * (i + 1) / sides
        tm = (t0 + t1) / 2
        n = (math.cos(tm), 0.0, math.sin(tm))                # out of this flat
        a, b = (cx + q * math.cos(t0), cz + q * math.sin(t0)), (cx + q * math.cos(t1), cz + q * math.sin(t1))
        wide = math.hypot(b[0] - a[0], b[1] - a[1])
        fr = [0.0, 0.5 - half / wide, 0.5 + half / wide, 1.0]
        ys = [0.0, lo, hi, LINE]
        pt = lambda f, y, d=0.0: (a[0] + (b[0] - a[0]) * f - n[0] * d, y, a[1] + (b[1] - a[1]) * f - n[2] * d)
        # seen from outside with the height up, a runs to b from right to left or left to right; the face() below
        # takes its facing from `want`, so the order round the face does not matter
        for c in range(3):
            for r in range(3):
                if (c, r) != (1, 1):
                    face(R, P, 'plinth', [pt(fr[c], ys[r]), pt(fr[c + 1], ys[r]), pt(fr[c + 1], ys[r + 1]), pt(fr[c], ys[r + 1])], n, keep)
        face(R, P, 'plinth', [pt(fr[1], lo, sunk), pt(fr[2], lo, sunk), pt(fr[2], hi, sunk), pt(fr[1], hi, sunk)], n, keep)        # the panel
        s = ((b[0] - a[0]) / wide, 0.0, (b[1] - a[1]) / wide)   # along the flat, from a to b
        face(R, P, 'plinth', [pt(fr[1], lo, sunk), pt(fr[1], lo), pt(fr[1], hi), pt(fr[1], hi, sunk)], s, keep)                    # its four sides
        face(R, P, 'plinth', [pt(fr[2], lo, sunk), pt(fr[2], lo), pt(fr[2], hi), pt(fr[2], hi, sunk)], (-s[0], 0.0, -s[2]), keep)
        face(R, P, 'plinth', [pt(fr[1], lo, sunk), pt(fr[2], lo, sunk), pt(fr[2], lo), pt(fr[1], lo)], (0.0, 1.0, 0.0), keep)
        face(R, P, 'plinth', [pt(fr[1], hi, sunk), pt(fr[2], hi, sunk), pt(fr[2], hi), pt(fr[1], hi)], (0.0, -1.0, 0.0), keep)
    # the plinth's top: twelve-sided as the plinth is (the builder's lathe starts its ring where this one does)
    R['lathe'](P, (cx, LINE, cz), R['AY'], [(q, 0.0), (0.13, 0.0)], sides, False)
    k = (top - LINE) / 0.80                                   # the urn as it was (0.80 m tall), now this much lower
    urn = [(0.13, 0.60), (0.13, 0.63), (0.07, 0.68), (0.07, 0.72), (0.20, 0.80), (0.30, 0.94), (q - 0.02, 1.08),                   # its foot and body
           (0.27, 1.19), (0.15, 1.25), (0.14, 1.29), (0.21, 1.33), (0.21, 1.35), (0.07, 1.38), (0.0, 1.40)]                         # shoulder, neck, lip, lid
    R['lathe'](P, (cx, LINE, cz), R['AY'], [(r, (y - 0.60) * k) for r, y in urn], 16)


def settee(R, f, q):
    """The round settee as a seat (the head of this file). f: the map's circle and height; q: the pedestal's radius."""
    cx, cz, r, h = f['cx'], f['cy'], f['r'], f['h']
    assert r >= 1.1 and h >= 1.0 and q <= 0.36, 'the settee is made for the map\'s circle of 1.1 m and height of 1.0 m'
    W, P = 'wood', 'plaster'
    keep = (cx, cz, r, h)
    at = lambda t, rad, y: (cx + rad * math.cos(t), y, cz + rad * math.sin(t))
    seats, step = 8, math.pi / 4
    for i in range(seats):                                   # the feet, one under the middle of each cushion
        t = (i + 0.5) * step
        R['lathe'](W, at(t, r - 0.13, 0.0), R['AY'], [(0.030, 0.0), (0.030, 0.02), (0.050, 0.05), (0.050, 0.08), (0.034, 0.11), (0.060, 0.15)], 8, True, True)
    R['lathe'](W, (cx, 0.0, cz), R['AY'], [(r - 0.05, 0.15), (r - 0.05, 0.22), (r - 0.12, 0.245)], 32, True, True)      # the rail round the seat's foot
    R['lathe'](W, (cx, 0.0, cz), R['AY'], [(0.43, h - 0.10), (0.50, h - 0.055), (0.50, h - 0.025), (0.46, h), (q - 0.03, h)], 32)       # the cap of the back
    ss = (0.0, 0.04, 0.12, 0.30, 0.50, 0.70, 0.88, 0.96, 1.0)      # where a cushion's cross-sections stand along it
    drawn = lambda s: max(0.0, 1.0 - min(s, 1.0 - s) / 0.14) ** 2  # how far a cushion is drawn in there: 1 at its ends
    for i in range(seats):
        t0 = i * step
        seat, back = [], []
        for s in ss:
            t, d = t0 + s * step, drawn(s)
            ro, top = r - 0.02 - 0.030 * d, 0.47 - 0.035 * d
            seat.append([at(t, a, y) for a, y in ((ro - 0.06, 0.20), (ro, 0.275), (ro, top - 0.05), (ro - 0.02, top - 0.015),
                                                  (ro - 0.07, top), (0.80, top + 0.004 * (1.0 - d)), (0.56, top))])
            b = 0.035 * (1.0 - d)
            back.append([at(t, a, y) for a, y in ((0.585 + 0.3 * b, 0.42), (0.570 + b, 0.56), (0.535 + b, 0.70), (0.500 + b, 0.84),
                                                  (0.470 + 0.5 * b, h - 0.08), (0.44, h - 0.05))])
        tm = t0 + 0.5 * step
        pad(R, P, 'settee seat', seat, at(tm, 0.82, 0.33), keep)
        pad(R, P, 'settee back', back, at(tm, 0.30, 0.70), keep)
    # An arm on every second seam: a low bolster 20 cm wide whose flat-round top lies 15 cm over the seat at the back
    # and 11 cm at the front (the lead's word of Dec 13, after 4:24 AM MT: wider and lower; as a roll 11 cm wide and
    # up to 22 cm over the seat it read as a peg when seen end-on). Its front is drawn in a little, as a cushion's is.
    arm = ((0.50, 0.100, 0.565), (0.68, 0.100, 0.562), (0.88, 0.100, 0.545), (0.975, 0.097, 0.533), (1.005, 0.082, 0.524))
    rise, foot_y, turns = 0.055, 0.42, 6                     # (out from the middle, half its width, where its round top springs)
    for i in range(0, seats, 2):
        t = i * step
        out, side = (math.cos(t), 0.0, math.sin(t)), (-math.sin(t), 0.0, math.cos(t))
        spot = lambda rad, w_, y: (cx + out[0] * rad + side[0] * w_, y, cz + out[2] * rad + side[2] * w_)
        over = [(math.cos(math.pi * j / turns), math.sin(math.pi * j / turns)) for j in range(turns + 1)]   # round over the top
        grid = ([[spot(rad, hw, foot_y) for rad, hw, y in arm]]
                + [[spot(rad, hw * c, y + rise * sn) for rad, hw, y in arm] for c, sn in over]
                + [[spot(rad, -hw, foot_y) for rad, hw, y in arm]])
        pad(R, P, 'settee arms', grid, (cx + out[0] * 0.74, 0.50, cz + out[2] * 0.74), keep)
        rad, hw, y = arm[-1]                                 # its front end: a flat face under the round top
        face = [[spot(rad, hw * c, y + rise * sn) for c, sn in over], [spot(rad, hw * c, foot_y) for c, sn in over]]
        flat(R, P, 'settee arms', face, out, keep)


def flat(R, mat, name, grid, want, keep):
    """A flat face between two rows of points (grid[0][j] over grid[1][j]), in the patch `name`."""
    dist = lambda a, b: math.sqrt(sum((a[q] - b[q]) ** 2 for q in range(3)))
    w = sum(dist(grid[1][j], grid[1][j + 1]) for j in range(len(grid[1]) - 1))
    hgt = max(dist(a, b) for a, b in zip(grid[0], grid[1]))
    cu, cv, off = place(name, mat, w, hgt)
    run = 0.0
    for j in range(len(grid[0]) - 1):
        g = dist(grid[1][j], grid[1][j + 1])
        pts = [grid[1][j], grid[1][j + 1], grid[0][j + 1], grid[0][j]]
        for p in pts:
            assert math.hypot(p[0] - keep[0], p[2] - keep[1]) <= keep[2] and p[1] <= keep[3], '%s leaves its outline at %r' % (name, (p,))
        lay = [(cu + run, cv), (cu + run + g, cv), (cu + run + g, cv + dist(grid[0][j + 1], grid[1][j + 1])), (cu + run, cv + dist(grid[0][j], grid[1][j]))]
        R['S'].quad(mat, pts, [(u + off[0], v + off[1]) for u, v in lay], want, lay=lay, patch=name)
        run += g


THIN, WIDE = 0.12, 0.16    # a face narrower than THIN is laid out WIDE in the light sheet, so that it has texels of its own (metres)
LINE = 1.75                # a piece that stops sight stays closed to its outline up to here (metres)


def face(R, mat, name, pts, want, ok):
    """A flat four-cornered face (pts: round it, the first side along its foot) in the patch `name`. A side shorter
    than THIN is laid out WIDE in the light sheet. ok(p) says whether a corner lies inside its piece's outline and
    height."""
    dist = lambda a, b: math.sqrt(sum((a[q] - b[q]) ** 2 for q in range(3)))
    for p in pts:
        assert ok(p), '%s leaves its outline at %r' % (name, (p,))
    w, hgt = dist(pts[0], pts[1]), dist(pts[0], pts[3])
    lw, lh = (WIDE if w < THIN else w), (WIDE if hgt < THIN else hgt)
    cu, cv, off = place(name, mat, lw, lh)
    lay = [(cu, cv), (cu + lw, cv), (cu + lw, cv + lh), (cu, cv + lh)]
    tex = [(off[0], off[1]), (w + off[0], off[1]), (w + off[0], hgt + off[1]), (off[0], hgt + off[1])]
    R['S'].quad(mat, pts, tex, want, lay=lay, patch=name)


def ends(R, f, rx, za, zb):
    """The cloakroom's two ends (R255; the head of this file). f: the map's piece `coats`; rx: the rail's line;
    za, zb: where its two posts stand."""
    x0, x1, z0, z1 = f['x0'] + 0.06, f['x1'], f['y0'], f['y1']
    t, top, post, bar = 0.02, LINE, 0.022, 0.025
    assert abs(x1 - (max(r[2] for r in R['ROOM']['rects'] if r[1] <= z0 and z1 <= r[3]) - R['T'])) < 1e-6, 'the east wall stands at the outline\'s east side'
    assert abs(x0 - 32.96) < 1e-6 and top <= f['h'] and x0 < rx - post
    assert za - bar - (z0 + t) > 0.004 and (z1 - t) - (zb + bar) > 0.004, 'a board stands clear of the post\'s foot bar'
    ok = lambda p: f['x0'] - 1e-9 <= p[0] <= f['x1'] + 1e-9 and z0 - 1e-9 <= p[2] <= z1 + 1e-9 and -1e-9 <= p[1] <= f['h'] + 1e-9
    for k, (a, b) in enumerate(((z0, z0 + t), (z1 - t, z1))):            # the board between z = a and z = b
        name = 'coat end %d' % k
        face(R, 'wood', name, [(x1, 0.0, a), (x0, 0.0, a), (x0, top, a), (x1, top, a)], (0.0, 0.0, -1.0), ok)      # its north face
        face(R, 'wood', name, [(x0, 0.0, b), (x1, 0.0, b), (x1, top, b), (x0, top, b)], (0.0, 0.0, 1.0), ok)       # its south face
        face(R, 'wood', name, [(x0, 0.0, a), (x0, 0.0, b), (x0, top, b), (x0, top, a)], (-1.0, 0.0, 0.0), ok)      # its west edge
        face(R, 'wood', name, [(x0, top, a), (x0, top, b), (x1, top, b), (x1, top, a)], (0.0, 1.0, 0.0), ok)       # its top


def panel_button(R):
    """A push button of the fire panel (fault J10), a loose shape about the line it slides along (its own z through its
    origin, out of the wall), built out: a square cap 2.4 cm wide that starts 4 mm behind the control plate's face
    and ends 2 cm before it, 8 mm before the face of the night's tell-tale (R349). One part, the painted metal of the rough rooms. It carries no light."""
    R['obox']('cap__metal', (0.0, 0.0, (OUT - 0.004) / 2), R['AX'], R['AY'], R['AZ'], CAP, CAP, (OUT + 0.004) / 2, 'z')


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of the line it slides along, and its turn about the upright.
LOOSE = [{'name': name, 'make': panel_button, 'place': [{'code': 'J10', 'x': at[0], 'z': at[2], 'rot': 90.0, 'y': at[1]}], 'stand_ins': []} for name, at in BUTTONS.items()]


def pieces(R):
    tube, T = R['tube'], R['T']
    W = 'wood'
    blk = lambda a, y0, c, b, y1, d, skip='': R['obox'](W, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J10')
    x, z = j['wx'], j['wy']
    lo, hi = 1.25 - 0.22 - 0.03, 1.25 + 0.22 + 0.03         # 3 cm clear under and over the game's box: 1.00 and 1.50 m
    blk(x, hi, z - 0.30, x + 0.08, 1.95, z + 0.30, 'x')     # the panel, over the box
    blk(x + 0.08, hi + 0.06, z - 0.22, x + 0.09, hi + 0.22, z + 0.22, 'x')      # its display plate
    for i in range(8):                                      # a row of eight zone lamps
        c = z - 0.21 + 0.06 * i
        blk(x + 0.08, 1.80, c - 0.015, x + 0.095, 1.84, c + 0.015, 'x')
    blk(x, 0.70, z - 0.30, x + 0.08, lo, z + 0.30, 'x')     # the battery box, under the box
    # the control plate between the two, where the game's box stood (R300); its top and foot lie against the two parts
    # and are left out, as is the back of every block of the panel
    plate = x + PLATE
    blk(x, lo, z - 0.30, plate, hi, z + 0.30, 'xyY')
    assert all(max(abs(p - q) for p, q in zip(BUTTONS[n], (plate, 1.25, z + d))) < 1e-9 for n, d in (('fire_silence', 0.035), ('fire_reset', -0.035))), 'the two buttons (LOOSE) slide along lines through the control plate\'s face, 3.5 cm to each side of the map\'s point of fault J10 and at its height'
    assert abs(TELL[0] - plate) < 1e-9 and abs(TELL[2] - z) < 1e-9 and abs(TELL[1] - 1.25) < 1e-9 and lo + 0.06 < TELL[1] - MARK[1] / 2 and TELL[1] + MARK[1] / 2 < hi - 0.06, \
        'the tell-tale (OWN_THINGS) lies on the control plate\'s face at the buttons\' height, behind them, clear of the panel and of the battery box'
    assert all(abs(at[2] - TELL[2]) + CAP + 0.01 < MARK[0] / 2 + 1e-9 and CAP + 0.01 < MARK[1] / 2 + 1e-9 for at in BUTTONS.values()) and OUT - WAY > MARK[2] + 0.004, \
        'each cap lies wholly before the night\'s tell-tale, with 1 cm or more of the mark round its outer sides, and stands before the mark\'s face pressed home too (R349)'
    bell = 2.45                                             # the fire bell: a gong on the wall, and the conduit up to it
    R['lathe'](W, (x, bell, z), R['AX'], [(0.11, 0.0), (0.11, 0.05), (0.085, 0.085), (0.0, 0.095)], 16)
    tube(W, (x + 0.02, 1.95, z), (x + 0.02, bell - 0.11, z), 0.012, 8, '')
    # camera C1's bracket on the north wall
    c = next(q for q in R['M']['cams'] if q['code'] == 'C1')
    wall = min(r[1] for r in R['ROOM']['rects']) + T        # the north wall's face
    blk(c['x'] - 0.08, c['h'] - 0.08, wall, c['x'] + 0.08, c['h'] + 0.08, wall + 0.015, 'z')
    tube(W, (c['x'], c['h'] + 0.03, wall + 0.015), (c['x'], c['h'] + 0.03, c['y'] - 0.10), 0.02, 8, '')
    # the cloakroom rail of hiding spot H21 (R191)
    f, hd = R['furn']('coats'), next(q for q in R['M']['hides'] if q['code'] == 'H21')
    assert hd['ex'] < f['x0'], 'the way into the coats is from the west'
    rx, za, zb, h = f['x0'] + 0.20, f['y0'] + 0.05, f['y1'] - 0.05, f['h']
    for pz in (za, zb):
        R['lathe'](W, (rx, 0.0, pz), R['AY'], [(0.022, 0.0), (0.022, h - 0.012), (0.0, h)], 8)        # a post
        blk(rx - 0.18, 0.0, pz - 0.025, rx + 0.18, 0.04, pz + 0.025, 'y')                               # its foot
    tube(W, (rx, 1.77, za), (rx, 1.77, zb), 0.016, 8, '')                                              # the rail
    # the nearer coat's front edge (R395): on the coat's face toward the way in, at its side toward the gap
    face = grip_face(R, 'H21', 'coats', GRIP_UP)                                                       # where the spot's line meets the piece's west side
    edge = (rx - COAT_THROUGH / 2, GRIP_UP, face[2] - COAT_GAP / 2 - COAT_OFF + COAT_ALONG / 2)
    assert grip_is(GRIP_H21, edge) and za < GRIP_H21[2] < zb and h - COAT_UNDER - COAT_LONG < GRIP_UP < h - COAT_UNDER \
        and f['x0'] < GRIP_H21[0] < f['x1'] and f['y0'] < GRIP_H21[2] < f['y1'], \
        'the grip of H21 (OWN_THINGS) lies on the front edge of the nearer coat as the game hangs it: inside the map\'s outline of the coats, between the posts, under the rail and within the coat\'s length'
    ends(R, f, rx, za, zb)                                                                             # its two ends (R255)
    # the round settee (row 17) and the urn on its pedestal (row 16)
    P = 'plaster'
    f, g = R['furn']('settee'), R['furn']('settee_post')
    assert abs(f['cx'] - g['cx']) < 1e-6 and abs(f['cy'] - g['cy']) < 1e-6, 'the urn stands at the settee\'s middle'
    r, h, q = f['r'], f['h'], g['r']
    settee(R, f, q)
    plinth(R, g, h)
    # the ticket desk (row 18): the visitor's side is the south face
    f = R['furn']('ticket_desk')
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    assert wall < z0 < z1 and x1 - x0 > z1 - z0, 'the ticket desk lies along the north wall'
    blk(x0 + 0.07, 0.0, z0 + 0.14, x1 - 0.07, 0.10, z1 - 0.09, 'yY')                # the plinth
    blk(x0 + 0.04, 0.10, z0 + 0.12, x1 - 0.04, h - 0.06, z1 - 0.06, 'Y')            # the carcass
    blk(x0, h - 0.06, z0, x1, h, z1)                                                 # the top, over the whole outline
    n, stile = 5, 0.10
    w = (x1 - x0 - 0.08 - stile * (n + 1)) / n
    for i in range(n):                                                               # five raised panels on the visitor's side
        a = x0 + 0.04 + stile + i * (w + stile)
        blk(a, 0.30, z1 - 0.06, a + w, h - 0.16, z1 - 0.03, 'z')
    blk(x0 + 0.04, 0.10, z1 - 0.06, x1 - 0.04, 0.22, z1 - 0.02, 'z')               # the skirting board under them
    # the bench (row 22): a seat board on three board legs, a rail between them
    f = R['furn']('bench_l')
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    assert x1 - x0 > z1 - z0, 'the bench lies east to west'
    blk(x0, h - 0.06, z0, x1, h, z1)
    legs = (x0 + 0.20, (x0 + x1) / 2 - 0.03, x1 - 0.26)
    for a in legs:
        blk(a, 0.0, z0 + 0.05, a + 0.06, h - 0.06, z1 - 0.05, 'yY')
    zm = (z0 + z1) / 2
    for a, b in zip(legs, legs[1:]):
        blk(a + 0.06, 0.14, zm - 0.02, b, 0.24, zm + 0.02, 'xX')
