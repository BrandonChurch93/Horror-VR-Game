# The Armour hall, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A public gallery: plastered walls with skirting, cornice and door surrounds, a stone floor, as the room's picture
# has it (references/rooms/room_armour.jpg).
# The other pieces of the map's furniture are this file's own (OWN_FURNITURE), each a plain shape in a part the room
# has, inside the map's outline and height of the piece, so none costs a draw call (the lead's order of Dec 13,
# 7:13 AM MT):
# - The cannon (it does not stop sight in data/sight.u8, so it is shaped freely): a turned barrel in the painted
#   metal that points east, on a carriage of two cheeks, a trail and two spoked wheels in the oak.
# The rest stop sight over their whole outline in data/sight.u8. The rule of Dec 13 for such a piece: it stays closed
# to its outline from the floor up to 1.75 m; only what is above that, and its faces, are shaped.
# - The knight on horseback: a closed block to 1.75 m. On it, above the line: the horse's neck, head and ears at the
#   east end, the saddle, the rider from the waist (body, shoulders, arms, helmet with a crest), a shield on his left
#   arm and a lance under his right. The horse below its neck is inside the block and is not made.
# - The eleven suits of armour (the lead's ruling of Dec 13, 7:25 AM MT): each stands in a niche of oak the size of
#   its outline: a back and two cheeks 4 cm thick from the floor to the top, a foot 0.10 m high and a head, open on
#   ONE side (towards the avenue; on the west wall, into the room), so that no straight line through the outline
#   passes without meeting a face. In the niche stands a suit of plain blocks in the painted metal (feet, legs,
#   knees, skirt, body, shoulders, arms, a turned helmet with a visor and a crest), with the gaps between its legs
#   and beside its arms open, its hands on a sword that stands point down. From the other three sides it is a pillar.
# - The sentry box (hiding spot H11) and the campaign tent (H12): closed to the outline to 2.05 m and 1.75 m, with a
#   pitched roof above (the box's ridge runs north to south, the tent's east to west, towards its flap). Their
#   standing faces are left plain, so that nothing changes in what is seen from inside either. The box is oak; the
#   tent is the wall's plaster, not cloth.
# - The three cases (the two sword cases and the helmet case; the map's kind `glass`, 1.0 m high; they do not stop
#   sight): each a table case of oak inside its outline and height. A foot 8 cm high set back 4 cm, a body to the
#   outline up to the deck at 0.40 m (where the shared builder's base ended), and on the deck a frame: four corner
#   posts and one post at the middle of each long side, 3.5 cm square, with a rail 3 cm high round the deck and round
#   the top and a bar across at the middle, so that each case has two bays. The glass is the room's part `case`, as
#   it was (the one draw call more than the four that the room had already): four standing panes and a lid, through
#   the middle of the posts and rails. In each bay of a sword case lie two swords on oak rests, a long one and a short
#   one, point against point; in each bay of the helmet case stand two helmets on turned oak stands, four in all of
#   three plain kinds (a helmet with a visor and a crest, as the suits wear; a kettle hat with a brim; a flat-topped
#   helm with a cross on its face), looking north into the hall. Swords and helmets are stand-ins in the painted
#   metal. No part and no material more.
# All of them are rough; the suits, the knight, the swords and the helmets are named in the record as stand-ins.
# The motion sensor of fault J6 and the wall panel it is reset at (the lead's order of Dec 13, 11:39 AM MT, by R191:
# the room draws what never changes, in rough form and joined into a part it has; what moves, lights or changes with
# the night stays the game's). On the west wall where the map has the fault (`jobs`, J6: wx 0.15, wy 23.3), between
# two of the wall's suits. The record now lists J6 (OWN_THINGS below), so the night leaves its box out, and the
# panel stands where the box stood: a case 0.40 m wide and 6 cm deep from 1.06 to 1.56 m, a plate for its display
# near its top, and under it a keypad, its middle 1.25 m up (the height of the map's point of the
# fault): a low plate 14 by 7 cm, 4 mm proud of the case, and on it twelve keys in two rows of six, each key
# 16 mm square, 20 mm from middle to middle along a row and 24 mm from row to row (request R357: all twelve stand
# before the night's tell-tale, which is 12 by 5 cm; until then they stood under it, in four rows of three, 22 mm
# from middle to middle). From the case a conduit runs up the wall to the sensor, 3.10 m up: a
# small box with a lens block that looks into the room. All of it joins `metal`, so it costs no draw call. Nothing
# of it lights or flashes: the strobe is the game's light under the ceiling at the hall's middle, and nothing is
# made for it here.
# The four keys the hand presses (request R300, the lead's mail 300 of Dec 14, 2026: the moving part of a fault for
# good; the map's job is 'Key in the reset on the wall panel', 4 seconds). Of the twelve keys eight are the room's
# and do not move. Four are loose shapes (README, LOOSE and OWN_THINGS), each a model of its own, built by
# --room armour --props 1: reset_key_1 (top row, first from the left of one who faces the panel), reset_key_5 (top row,
# fifth), reset_key_9 (bottom row, third) and reset_key_enter (bottom row, last), pressed in that order: the rows
# stand for 1 2 3 4 5 6 and 7 8 9 0, a spare key, enter. The names are this
# file's: a key carries no figure. The game holds them as the bodies reset_key_1@J6 and so on, which start left out;
# where one is left out the room has the bare keypad plate. They are no part of the room's file and of no bake, and
# they have no lamp and no glow. A key's own space: its origin lies on the line it slides along, which is its own
# z, at the face of the keypad plate; y is up; z is out of the wall. Its place turns it +90 degrees about the
# upright, so that its z points east into the room. It is built OUT, as it stands while the fault is on: a cap whose
# face leans forward and looks down: its bottom edge is 20 mm before the keypad plate and its top edge 32 mm. Pressed home it has slid 2 mm along its own z toward the wall (the true way
# of a keypad's key). The night's red tell-tale is a flat mark on the keypad plate's face, at the keypad's middle and
# behind the keys (request R357, the lead's mail 390 of Dec 15, 2026: the four keys are to be found from 1 m while
# the fault is on, with the flashlight off and with it on). The mark glows and throws no light (MARK below), so a
# key can only be seen AGAINST it, as the two buttons of the Lobby's fire panel are since request R349: the mark is
# 12 mm thick and every key's face stands 8 mm or more before the mark's, so that a key is a dark square on the red in the
# dark, and under the flashlight too: the four keys the hand presses are black (the loose shapes' surface `print`, the
# black of the wet-floor sign's print), since a grey cap was as bright as the mark's bright half there, and their faces
# lean forward by about 37 degrees (LOW, HIGH below), since a flat black face that looks at the flashlight shone back
# about as bright as the mark's dim half. The other eight keys are the room's painted metal, as the plate is, flat,
# their faces 20 mm before the plate. Until R357 the mark was on the case's face, 12 cm over the
# middle of the keypad, and the keys' faces 5 mm before their plate. The twelve keys hide about half of the mark.
ROUGH = True
# One small night light over the door a creature comes in by (README, Lamps).
# A second, on the west wall between the sentry box and the first suit of armour south of it, 3.4 m up, for the view
# from inside the sentry box (hiding spot H11; the lead's request R277, Dec 13, 8:12 PM MT: with the flashlight off
# 5 in 100 of the view brighter than 16 of 255 on both Play settings; one small night light, cold, never even).
# MEASURED Dec 14 (the view as the game leaves it, flashlight off, each pixel by the mean of the 7 by 7 round it, the
# share over 16 of 255): 0.61 to 13.02 in 100 on the desktop setting, 0.85 to 18.76 on the Quest setting.
# A third, on the south wall between the arch D15 and the campaign tent, 2.8 m up, for the view from inside the
# tent (hiding spot H12; the lead's request R279 and ruling of Dec 13, 11:18 PM MT). Nothing of the tent is in its
# own view, so its shape cannot open more.
# MEASURED Dec 14 (counted as above), with the light for H11 already in: 4.99 to 10.96 in 100 on the desktop setting,
# 5.90 to 11.61 on the Quest setting.
LAMPS = [{'kind': 'night', 'door': 'D15'},
         {'kind': 'night', 'at': (0.31, 3.4, 15.2)},
         {'kind': 'night', 'at': (11.0, 2.8, 29.69)}]
SUITS = {'suit0': 'Z', 'suit1': 'Z', 'suit2': 'Z', 'suit3': 'z', 'suit4': 'z', 'suit5': 'z',
         'wsuit0': 'X', 'wsuit1': 'X', 'wsuit2': 'X', 'wsuit3': 'X', 'wsuit4': 'X'}      # the face each niche opens in
CASES = {'case_a1': 'swords', 'case_a2': 'swords', 'case_a3': 'helmets'}                 # what lies in each case
OWN_FURNITURE = ('cannon', 'horse', 'sentry', 'tent') + tuple(SUITS) + tuple(CASES)
CASE, PAD = 0.06, 0.064             # how far the faces of the panel's case and of its keypad plate stand off the wall
KEY, OUT, WAY = 0.008, 0.020, 0.002  # half the width of a key, how far its face stands before the keypad plate with the key out, and how far the key goes in (metres)
LOW, HIGH = 0.020, 0.032           # a key the hand presses (LOOSE): how far the bottom edge and the top edge of its leaning face stand before the keypad plate (metres)
PITCH, RISE = 0.020, 0.024          # from one key's middle to the next along a row, and from one row's middle to the next (metres)
ROWS, COLS = 2, 6                   # the keypad: two rows of six keys
PANEL = (0.15, 23.3)                # the map's wall point of fault J6 (x, z); sensor() stops if the map says otherwise
KEY_AT = lambda row, col: (round(PANEL[0] + PAD, 4), round(1.25 + RISE * ((ROWS - 1) / 2 - row), 4), round(PANEL[1] + PITCH * ((COLS - 1) / 2 - col), 4))   # the middle of a key on the keypad plate's face: rows from the top, columns from the left of one who faces the panel (the south)
KEYS = {'reset_key_1': (0, 0), 'reset_key_5': (0, 4), 'reset_key_9': (1, 2), 'reset_key_enter': (1, 5)}    # the four keys the hand presses, in the order of the job: (row, column)
TELL = (round(PANEL[0] + PAD, 4), 1.25, PANEL[1])    # the night's red tell-tale: a flat mark on the keypad plate's face, at the keypad's middle and behind the keys (R357)
MARK = (0.12, 0.05, 0.012)          # the night's flat mark of a listed fault: along the wall, upright, off the wall (metres). The game's own numbers, read from src/game/things.js (MARK.fault) on Dec 15, 2026; sensor() holds the keys to them
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J6. `tell` and `face` as
# for any listed fault; `move` is the field of R300, one entry a key: the body that moves, how (a slide along the
# body's own z), where it is while the fault is on (`from`: out, as built) and when the job is done (`to`: pressed
# home, 2 mm toward the wall), in metres, and the point the hand takes, in metres from the origin in the key's own
# space with the key at `from`: the middle of the key's face. In the order of the job.
OWN_THINGS = ({'code': 'J6', 'tell': list(TELL), 'face': [1, 0],
               'move': [{'body': name, 'kind': 'slide', 'axis': 'z', 'from': 0.0, 'to': -WAY, 'grip': [0.0, 0.0, round((LOW + HIGH) / 2, 4)]} for name in KEYS]},)
# What the hand takes to get into the hiding spots H11 and H12 (request R302 of the VR builder, kit/REQUESTS.md; the lead's
# mails 253 and 300): one point a spot, the field `grip`: [x, up, z] in map metres as `tell`, in the spot's line of
# OWN_THINGS. The room gives the place only: nothing is built for it, no piece changes and no built file changes.
# What the hand does there is the VR builder's, and how the night reads the field is the Play settings builder's fold.
# Here the sentry box and the tent have plain faces: no door and no flap is built. So each point is where the line
# from the spot's way in to the spot meets the face of its piece (the map's outline): the box's south face, and
# the tent's west face under the ridge.
# GRIP_UP: the height of a grip on a plain face: where the stand-in edge of the VR builder stands today
# (src/xr/numbers.js, way.high).
GRIP_UP = 1.05
GRIP_H11 = (0.9, GRIP_UP, 14.5)
GRIP_H12 = (13.0, GRIP_UP, 28.0)
OWN_THINGS += ({'code': 'H11', 'grip': list(GRIP_H11)}, {'code': 'H12', 'grip': list(GRIP_H12)})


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
OWN = {'cannon': 'rough', 'knight': 'stand-in', 'suits': 'stand-in', 'sentry_box': 'rough', 'tent': 'rough',
       'reset_panel_J6': 'rough', 'motion_sensor_J6': 'rough',
       'sword_cases': 'rough', 'helmet_case': 'rough', 'swords_in_the_cases': 'stand-in', 'helmets_in_the_case': 'stand-in'}

import math
UP = (0.0, 1.0, 0.0)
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


def solid(R, mat, name, c, ax, ay, az, hx, hy, hz, skip='', keep=None):
    """A block at any angle, as the builder's obox (middle c, three axes at right angles, half its size along each;
    skip names the faces left out), but all its faces join the patch `name` of the light sheet."""
    axes, half = (ax, ay, az), (hx, hy, hz)
    for a in range(3):
        b, d = (a + 1) % 3, (a + 2) % 3
        for sign, nm in ((-1, 'xyz'[a]), (1, 'XYZ'[a])):
            if nm in skip:
                continue
            s = [0, 0, 0]
            s[a] = sign
            pts = []
            for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                s[b], s[d] = sb, sd
                pts.append(tuple(c[q] + sum(axes[m][q] * s[m] * half[m] for m in range(3)) for q in range(3)))
            held(pts, keep, name)
            w, h = 2 * half[b], 2 * half[d]
            u, v, off = place(name, mat, w, h)
            lay = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
            R['S'].quad(mat, pts, [(p + off[0], q + off[1]) for p, q in lay], tuple(axes[a][q] * sign for q in range(3)), lay=lay, patch=name)


def rod(R, mat, name, a, b, r, sides=6, caps='', keep=None):
    """A bar from a to b, round (six sides or more, shaded round) or square (four), unrolled into the patch `name`.
    caps: 'a', 'b': that end is closed; a closed end takes the light at its rim."""
    d = (b[0] - a[0], b[1] - a[1], b[2] - a[2])
    L = math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2])
    w = (d[0] / L, d[1] / L, d[2] / L)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = (w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0])
    n = math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2])
    u = (u[0] / n, u[1] / n, u[2] / n)
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    ring = []
    for i in range(sides + 1):
        t = 2 * math.pi * ((i % sides) + (0.5 if sides == 4 else 0.0)) / sides
        cs, sn = math.cos(t), math.sin(t)
        ring.append((u[0] * cs + v[0] * sn, u[1] * cs + v[1] * sn, u[2] * cs + v[2] * sn))
    g = 2 * math.pi * r / sides
    cu, cv, off = place(name, mat, g * sides, L)
    tex = lambda lay: [(p + off[0], q + off[1]) for p, q in lay]
    pt = lambda e, q: (e[0] + q[0] * r, e[1] + q[1] * r, e[2] + q[2] * r)
    for i in range(sides):
        d0, d1 = ring[i], ring[i + 1]
        pts = [pt(a, d0), pt(a, d1), pt(b, d1), pt(b, d0)]
        held(pts, keep, name)
        lay = [(cu + g * i, cv), (cu + g * (i + 1), cv), (cu + g * (i + 1), cv + L), (cu + g * i, cv + L)]
        R['S'].quad(mat, pts, tex(lay), (d0[0] + d1[0], d0[1] + d1[1], d0[2] + d1[2]), ns=[d0, d1, d1, d0] if sides > 4 else None, lay=lay, patch=name)
    for end, e, out, at in (('a', a, (-w[0], -w[1], -w[2]), cv), ('b', b, w, cv + L)):
        if end in caps:
            for i in range(sides):
                lay = [(cu + g * i, at), (cu + g * (i + 1), at), (cu + g * (i + 0.5), at), (cu + g * (i + 0.5), at)]
                R['S'].quad(mat, [pt(e, ring[i]), pt(e, ring[i + 1]), e, e], tex(lay), out, lay=lay, patch=name)


def cells(R, mat, xs, ys, zs, full, keep, at=(0.0, 0.0)):
    """A solid made of the cells of a grid (cuts xs, ys, zs; full(i, j, k) says whether a cell is filled): one face
    wherever a filled cell meets an empty one or the outside, none on the floor. Every face ends on the grid's lines,
    so no edge has another face's corner inside it. The faces of one plane lie together in one patch of the light
    sheet, as they lie in the plane."""
    cuts = (xs, ys, zs)
    n = [len(c) - 1 for c in cuts]
    held([(xs[0], 0.0, zs[0]), (xs[-1], ys[-1], zs[-1])], keep, 'a grid')
    is_full = lambda c: all(0 <= c[q] < n[q] for q in range(3)) and full(*c)
    flat = ((2, 1), (0, 2), (0, 1))       # the two axes a face is laid out along: (z, y) for a face across x, (x, z) for a top, (x, y) across z
    for a in range(3):
        b, d = flat[a]
        for sign in (-1, 1):
            for layer in range(n[a] + 1):
                if a == 1 and sign < 0 and layer == 0:
                    continue
                faces = []
                for p in range(n[b]):
                    for q in range(n[d]):
                        inn, out = [0, 0, 0], [0, 0, 0]
                        inn[b] = out[b] = p
                        inn[d] = out[d] = q
                        inn[a], out[a] = (layer - 1, layer) if sign > 0 else (layer, layer - 1)
                        if is_full(inn) and not is_full(out):
                            faces.append((p, q))
                if not faces:
                    continue
                R['S'].patch()
                for p, q in faces:
                    pts, lay = [], []
                    for pp, qq in ((p, q), (p + 1, q), (p + 1, q + 1), (p, q + 1)):
                        c = [0.0, 0.0, 0.0]
                        c[a], c[b], c[d] = cuts[a][layer], cuts[b][pp], cuts[d][qq]
                        pts.append(tuple(c))
                        lay.append((cuts[b][pp] - cuts[b][0], cuts[d][qq] - cuts[d][0]))
                    want = [0.0, 0.0, 0.0]
                    want[a] = float(sign)
                    R['S'].quad(mat, pts, [(u + at[0], v + at[1]) for u, v in lay], tuple(want), lay=lay)
                R['S'].done()


def tri(R, mat, a, b, c, want, lay):
    """A three-cornered face (a gable), its own patch of the light sheet."""
    R['S'].quad(mat, [a, b, c, c], lay + [lay[2]], want, lay=lay + [lay[2]])


def pitched(R, mat, f, eaves, along):
    """A hut closed to its outline: standing faces from the floor to the eaves, and over them a roof of two slopes up
    to the map's height, its ridge along x or z on the middle line, with a gable at each end."""
    x0, x1, top, z0, z1 = box_of(f)
    R['obox'](mat, ((x0 + x1) / 2, eaves / 2, (z0 + z1) / 2), R['AX'], R['AY'], R['AZ'], (x1 - x0) / 2, eaves / 2, (z1 - z0) / 2, 'yY')
    S = R['S']
    if along == 'z':
        xm, run, rise = (x0 + x1) / 2, z1 - z0, math.hypot((x1 - x0) / 2, top - eaves)
        for xe, sx in ((x0, -1.0), (x1, 1.0)):
            S.quad(mat, [(xe, eaves, z0), (xe, eaves, z1), (xm, top, z1), (xm, top, z0)], [(0, 0), (run, 0), (run, rise), (0, rise)], (sx * (top - eaves), (x1 - x0) / 2, 0.0))
        for ze, sz in ((z0, -1.0), (z1, 1.0)):
            tri(R, mat, (x0, eaves, ze), (x1, eaves, ze), (xm, top, ze), (0.0, 0.0, sz), [(0, 0), (x1 - x0, 0), ((x1 - x0) / 2, top - eaves)])
    else:
        zm, run, rise = (z0 + z1) / 2, x1 - x0, math.hypot((z1 - z0) / 2, top - eaves)
        for ze, sz in ((z0, -1.0), (z1, 1.0)):
            S.quad(mat, [(x0, eaves, ze), (x1, eaves, ze), (x1, top, zm), (x0, top, zm)], [(0, 0), (run, 0), (run, rise), (0, rise)], (0.0, (z1 - z0) / 2, sz * (top - eaves)))
        for xe, sx in ((x0, -1.0), (x1, 1.0)):
            tri(R, mat, (xe, eaves, z0), (xe, eaves, z1), (xe, top, zm), (sx, 0.0, 0.0), [(0, 0), (z1 - z0, 0), ((z1 - z0) / 2, top - eaves)])


def suit(R, f, face):
    """One suit of armour: the pillar with its niche, and the figure in the niche (see the head of this file)."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    wall, foot, head, front = 0.04, 0.10, 0.04, 0.27             # the niche's boards; how far behind its mouth the suit's middle stands
    ys = [0.0, foot, top - head, top]
    if face == 'Z':
        xs, zs, hole = [x0, x0 + wall, x1 - wall, x1], [z0, z0 + wall, z1], (1, 1, 1)
        o, s, F = ((x0 + x1) / 2, foot, z1 - front), (1.0, 0.0, 0.0), (0.0, 0.0, 1.0)
    elif face == 'z':
        xs, zs, hole = [x0, x0 + wall, x1 - wall, x1], [z0, z1 - wall, z1], (1, 1, 0)
        o, s, F = ((x0 + x1) / 2, foot, z0 + front), (-1.0, 0.0, 0.0), (0.0, 0.0, -1.0)
    else:
        xs, zs, hole = [x0, x0 + wall, x1], [z0, z0 + wall, z1 - wall, z1], (1, 1, 1)
        o, s, F = (x1 - front, foot, (z0 + z1) / 2), (0.0, 0.0, -1.0), (1.0, 0.0, 0.0)
    cells(R, 'wood', xs, ys, zs, lambda i, j, k: (i, j, k) != hole, keep, at=(x0, z0))
    name = f['id']
    P = lambda u, y, d: (o[0] + u * s[0] + d * F[0], o[1] + y, o[2] + u * s[2] + d * F[2])
    B = lambda u, y0, y1, d, hu, hd, skip='yz': solid(R, 'metal', name, P(u, (y0 + y1) / 2, d), s, UP, F, hu, (y1 - y0) / 2, hd, skip, keep)
    for q in (-1, 1):
        B(q * 0.095, 0.00, 0.07, 0.03, 0.050, 0.120)             # foot
        B(q * 0.095, 0.07, 0.46, 0.00, 0.050, 0.055, 'yYz')      # shin
        B(q * 0.095, 0.46, 0.56, 0.01, 0.062, 0.070)             # knee
        B(q * 0.095, 0.56, 0.88, 0.00, 0.064, 0.064, 'yYz')      # thigh
        B(q * 0.235, 1.36, 1.47, 0.00, 0.070, 0.085)             # shoulder
        B(q * 0.235, 1.09, 1.36, 0.00, 0.045, 0.050, 'yYz')      # upper arm
        B(q * 0.235, 1.00, 1.09, 0.00, 0.055, 0.060)             # elbow
        rod(R, 'metal', name, P(q * 0.235, 1.03, 0.02), P(q * 0.045, 0.93, 0.115), 0.042, 4, 'b', keep)    # forearm, to the sword's grip
    B(0.0, 0.86, 1.04, 0.00, 0.175, 0.095)                       # skirt
    B(0.0, 1.04, 1.42, 0.00, 0.185, 0.105, 'yz')                 # body
    B(0.0, 1.42, 1.50, 0.00, 0.070, 0.060, 'yYz')                # neck
    R['lathe']('metal', P(0.0, 1.50, 0.0), UP, [(0.085, 0.0), (0.105, 0.08), (0.105, 0.17), (0.07, 0.25), (0.0, 0.27)], 8)     # helmet
    B(0.0, 1.60, 1.645, 0.085, 0.070, 0.030)                     # visor
    B(0.0, 1.76, 1.82, 0.00, 0.012, 0.090, 'y')                  # crest
    B(0.0, 0.00, 0.86, 0.135, 0.022, 0.006, 'y')                 # the sword: blade,
    B(0.0, 0.86, 0.885, 0.135, 0.110, 0.012, '')                 # guard,
    B(0.0, 0.885, 1.01, 0.135, 0.016, 0.012, 'yY')               # grip
    B(0.0, 1.01, 1.045, 0.135, 0.028, 0.020, '')                 # and pommel


def knight(R, f):
    """The knight on horseback: the closed block to the line, and on it what stands above the line."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    R['obox']('metal', ((x0 + x1) / 2, LINE / 2, (z0 + z1) / 2), R['AX'], R['AY'], R['AZ'], (x1 - x0) / 2, LINE / 2, (z1 - z0) / 2, 'y')
    zc, M, N = (z0 + z1) / 2, 'metal', 'knight'
    X = lambda t: x0 + t                                         # lengths along the horse, from its tail's end; it looks east
    unit = lambda v: tuple(q / math.sqrt(sum(p * p for p in v)) for q in v)

    def slant(a, b, deep, wide, skip=''):
        """A block from a to b in the upright plane along the horse: `deep` in that plane, `wide` across it."""
        u = unit((b[0] - a[0], b[1] - a[1], 0.0))
        v = (-u[1], u[0], 0.0)
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        solid(R, M, N, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]), u, v, (0.0, 0.0, 1.0), L / 2, deep / 2, wide / 2, skip, keep)

    blk = lambda cx, y0, y1, cz, hx, hz, skip='y': solid(R, M, N, (cx, (y0 + y1) / 2, cz), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), hx, (y1 - y0) / 2, hz, skip, keep)
    # the horse: neck up from the withers, head down and forward from the poll, two ears
    slant((X(1.80), LINE - 0.05, zc), (X(2.12), 1.98, zc), 0.44, 0.24)       # the neck, thick at the withers
    slant((X(2.08), 1.94, zc), (X(2.40), 2.18, zc), 0.32, 0.20)             # and thinner to the poll
    slant((X(1.74), 1.96, zc), (X(2.24), 2.34, zc), 0.07, 0.04)             # the mane's crest along its back
    slant((X(2.34), 2.22, zc), (X(2.56), 2.05, zc), 0.26, 0.19)             # the skull
    slant((X(2.54), 2.07, zc), (X(2.78), 1.88, zc), 0.17, 0.15)             # the muzzle
    for q in (-1, 1):
        blk(X(2.34), 2.28, 2.41, zc + q * 0.065, 0.025, 0.025)              # an ear
    # the saddle's two ends, and the rider from the waist
    blk(X(1.12), LINE, LINE + 0.14, zc, 0.04, 0.16)
    blk(X(1.62), LINE, LINE + 0.10, zc, 0.04, 0.12)
    rx = X(1.36)
    blk(rx, LINE, 2.30, zc, 0.12, 0.20)                          # body
    blk(rx, 2.30, 2.37, zc, 0.065, 0.065, 'yY')                  # neck
    R['lathe'](M, (rx, 2.37, zc), UP, [(0.09, 0.0), (0.112, 0.08), (0.112, 0.17), (0.075, 0.25), (0.0, 0.27)], 8)        # helmet
    blk(rx + 0.09, 2.47, 2.515, zc, 0.03, 0.07)                  # visor
    blk(rx - 0.02, 2.63, 2.74, zc, 0.10, 0.012)                  # crest
    for q in (-1, 1):
        blk(rx, 2.22, 2.33, zc + q * 0.255, 0.085, 0.075)        # shoulder
    # his right arm (south) holds the lance under it; the lance rises to the east and ends inside the outline
    lance = lambda x: 1.82 + (x - X(0.30)) * 0.35
    rod(R, M, N, (rx, 2.24, zc + 0.265), (rx - 0.03, 1.99, zc + 0.30), 0.05, 4, '', keep)
    rod(R, M, N, (rx - 0.03, 1.99, zc + 0.30), (rx + 0.26, lance(rx + 0.26) - 0.03, zc + 0.31), 0.045, 4, 'b', keep)
    rod(R, M, N, (X(0.30), lance(X(0.30)), zc + 0.33), (X(2.92), lance(X(2.92)), zc + 0.33), 0.022, 6, 'ab', keep)
    # his left arm (north) carries the shield
    rod(R, M, N, (rx, 2.24, zc - 0.265), (rx + 0.04, 2.00, zc - 0.31), 0.05, 4, '', keep)
    rod(R, M, N, (rx + 0.04, 2.00, zc - 0.31), (rx + 0.28, 2.02, zc - 0.27), 0.045, 4, 'b', keep)
    blk(rx + 0.06, 1.80, 2.26, zc - 0.385, 0.19, 0.018, '')      # shield


def cannon(R, f):
    """The cannon: barrel (metal), carriage and wheels (wood). It points east."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    zc, W, N = (z0 + z1) / 2, 'wood', 'cannon'
    ax, ay, rw = x0 + 1.15, 0.46, 0.46                           # the axle, and the wheels' radius
    for q in (-1, 1):
        zw = zc + q * ((z1 - z0) / 2 - 0.045)
        o = (ax, ay, zw)
        R['lathe'](W, o, R['AZ'], [(rw - 0.07, -0.035), (rw, -0.035), (rw, 0.035), (rw - 0.07, 0.035), (rw - 0.07, -0.035)], 16, False)     # the rim
        R['lathe'](W, o, R['AZ'], [(0.0, -0.045), (0.075, -0.045), (0.075, 0.045), (0.0, 0.045)], 8, False)                              # the hub
        for i in range(8):
            t = 2 * math.pi * (i + 0.5) / 8
            c, s = math.cos(t), math.sin(t)
            rod(R, W, N, (ax + 0.07 * c, ay + 0.07 * s, zw), (ax + (rw - 0.06) * c, ay + (rw - 0.06) * s, zw), 0.02, 4, '', keep)
        # a cheek of the carriage: the block that carries the barrel, and the trail from it down to the floor behind
        zk = zc + q * 0.19
        solid(R, W, N, (ax + 0.10, 0.56, zk), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), 0.26, 0.14, 0.03, '', keep)
        a, b = (ax - 0.05, 0.50), (x0 + 0.14, 0.11)
        L = math.hypot(b[0] - a[0], b[1] - a[1])
        u = ((b[0] - a[0]) / L, (b[1] - a[1]) / L, 0.0)
        solid(R, W, N, ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, zk), u, (-u[1], u[0], 0.0), (0.0, 0.0, 1.0), L / 2 + 0.06, 0.085, 0.03, '', keep)
    rod(R, W, N, (ax, ay, z0 + 0.01), (ax, ay, z1 - 0.01), 0.04, 6, 'ab', keep)                    # the axle
    solid(R, W, N, (x0 + 0.20, 0.12, zc), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), 0.06, 0.05, 0.16, 'zZ', keep)    # the trail's cross-piece
    solid(R, W, N, (ax - 0.30, 0.42, zc), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), 0.05, 0.05, 0.16, 'zZ', keep)    # the cross-piece under the breech
    rod(R, 'metal', N, (ax + 0.10, 0.74, zc - 0.22), (ax + 0.10, 0.74, zc + 0.22), 0.04, 6, 'ab', keep)        # the trunnions
    w = (1.0, 0.07, 0.0)
    n = math.hypot(w[0], w[1])
    w = (w[0] / n, w[1] / n, 0.0)
    back = (ax + 0.10 - 0.80 * w[0], 0.74 - 0.80 * w[1], zc)     # the breech's face; the barrel is 1.66 m from there to the muzzle
    R['lathe']('metal', back, w, [(0.0, -0.11), (0.045, -0.095), (0.05, -0.06), (0.03, -0.03), (0.13, 0.0), (0.15, 0.04), (0.15, 0.12),
                                  (0.135, 0.14), (0.108, 1.46), (0.13, 1.50), (0.13, 1.62), (0.10, 1.66), (0.0, 1.66)], 16)


def sensor(R):
    """The wall panel of fault J6 where the game's box stood, with its keypad, and the motion sensor above it (see the
    top of this file). Of the twelve keys the four of KEYS are loose shapes (reset_key below); the room has the other
    eight."""
    M = 'metal'
    blk = lambda a, y0, c, b, y1, d, skip='x': R['obox'](M, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J6')
    x, z = j['wx'], j['wy']
    assert abs(x - (min(r[0] for r in R['ROOM']['rects']) + R['T'])) < 1e-6, 'fault J6 is on the west wall\'s face'
    assert abs(x - PANEL[0]) < 1e-9 and abs(z - PANEL[1]) < 1e-9, 'the keys (LOOSE) and the tell-tale (OWN_THINGS) are placed by the map\'s wall point of fault J6'
    for f in (R['furn'](k) for k in SUITS):
        assert not (f['x0'] < x + 0.2 and f['y0'] - 0.1 < z + 0.2 and z - 0.2 < f['y1'] + 0.1), 'the panel is clear of the suits'
    lo, hi = 1.06, 1.56                                        # the panel's case, where the game's box stood (1.03 to 1.47 m)
    blk(x, lo, z - 0.20, x + CASE, hi, z + 0.20)               # the panel's case
    blk(x + CASE, 1.44, z - 0.15, x + CASE + 0.01, 1.53, z + 0.15)   # its display plate
    blk(x + CASE, 1.25 - 0.035, z - 0.07, x + PAD, 1.25 + 0.035, z + 0.07)      # the keypad plate, 1 cm wider than the tell-tale all round
    loose = set(KEYS.values())
    for row in range(ROWS):                                    # twelve keys, of them eight the room's
        for col in range(COLS):
            if (row, col) in loose:
                continue
            kx, ky, kz = KEY_AT(row, col)
            blk(kx, ky - KEY, kz - KEY, kx + OUT, ky + KEY, kz + KEY)
    assert ROWS * COLS == 12 and loose <= {(r, c) for r in range(ROWS) for c in range(COLS)} and len(loose) == 4, 'the four keys (LOOSE) are four of the keypad\'s twelve'
    assert abs(TELL[0] - (x + PAD)) < 1e-9 and abs(TELL[2] - z) < 1e-9 and abs(TELL[1] - 1.25) < 1e-9 and MARK[0] / 2 + 0.01 <= 0.07 + 1e-9 and MARK[1] / 2 + 0.01 <= 0.035 + 1e-9, \
        'the tell-tale (OWN_THINGS) lies on the keypad plate\'s face, at the map\'s point of fault J6 and at its height, the plate 1 cm wider than it all round'
    assert all(abs(KEY_AT(r, c)[2] - TELL[2]) + KEY + 0.002 <= MARK[0] / 2 + 1e-9 and abs(KEY_AT(r, c)[1] - TELL[1]) + KEY + 0.004 <= MARK[1] / 2 + 1e-9 for r in range(ROWS) for c in range(COLS)) and OUT - WAY > MARK[2] + 0.004 and LOW - WAY > MARK[2] + 0.004 and LOW == OUT < HIGH, \
        'every key stands before the tell-tale, inside its outline, and pressed home its face is still more than 4 mm before the mark\'s (R357)'
    R['tube'](M, (x + 0.02, hi, z), (x + 0.02, 3.10, z), 0.012, 8, '')        # the conduit
    blk(x, 3.10, z - 0.09, x + 0.10, 3.28, z + 0.09)           # the sensor
    blk(x + 0.10, 3.12, z - 0.055, x + 0.125, 3.21, z + 0.055) # its lens


def reset_key(R):
    """A key of the reset panel the hand presses (fault J6), a loose shape about the line it slides along (its own z
    through its origin, out of the wall), built out: a cap 16 mm wide and 16 mm high whose face leans forward and looks
    down: the bottom edge of the face stands 20 mm before the keypad plate and the top edge 32 mm (LOW, HIGH), so the
    face is 8 mm or more before the face of the night's tell-tale. The top and the bottom of the cap are level; behind,
    the cap ends inside the panel's case. One part, black: the loose shapes' surface `print` (data/materials.json,
    props). Black, so that it is darker than the mark in both halves of its blink; leaning, so that the flashlight of
    one who stands before the panel does not shine back from the face. It carries no light."""
    lean, deep = HIGH - LOW, 0.035                              # the top edge stands this much farther out than the bottom edge; the cap's length along z
    up = (0.0, 2 * KEY, lean)                                   # from the bottom edge of the face to its top edge
    half = math.hypot(up[1], up[2]) / 2
    R['obox']('key__print', (0.0, 0.0, (LOW + HIGH) / 2 - deep / 2), R['AX'], up, R['AZ'], KEY, half, deep / 2, 'z')
    assert HIGH - deep < -0.001 and LOW - deep > -(CASE - 0.01), 'behind, the cap ends inside the keypad plate and inside the case of the panel'



# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of the line it slides along, and its turn about the upright.
LOOSE = [{'name': name, 'make': reset_key, 'place': [{'code': 'J6', 'x': KEY_AT(*rc)[0], 'z': KEY_AT(*rc)[2], 'rot': 90.0, 'y': KEY_AT(*rc)[1]}], 'stand_ins': []} for name, rc in KEYS.items()]


def flat(R, mat, name, pts, want, w, h, three=False):
    """One flat face (four corners, or three with the last given twice) in the patch `name`, w by h metres there."""
    u, v, off = place(name, mat, w, h)
    lay = [(u, v), (u + w, v), (u + w / 2, v + h), (u + w / 2, v + h)] if three else [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
    R['S'].quad(mat, pts, [(p + off[0], q + off[1]) for p, q in lay], want, lay=lay, patch=name)


def sword(R, name, keep, x, y, z, d, blade, deck):
    """A sword lying flat along x on two oak rests, its pommel's end at x and its point towards d (1 east, -1 west);
    the blade's underside at y. A stand-in in the painted metal: pommel, grip, guard, a flat blade and its point."""
    def B(mat, a, b, y0, y1, hz, skip):
        a, b = x + d * a, x + d * b
        solid(R, mat, name, ((a + b) / 2, (y0 + y1) / 2, z), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), abs(b - a) / 2, (y1 - y0) / 2, hz, skip, keep)
    near, far = ('x', 'X') if d > 0 else ('X', 'x')              # the face towards the pommel, the face towards the point
    thick, half, tip = 0.010, 0.022, 0.12
    B('metal', 0.000, 0.035, y - 0.008, y + 0.020, 0.024, 'y')                 # pommel
    B('metal', 0.035, 0.165, y - 0.003, y + 0.015, 0.013, 'y' + near + far)    # grip
    B('metal', 0.165, 0.190, y - 0.005, y + 0.017, 0.090, 'y')                 # guard
    a, b = 0.190 + blade - tip, 0.190 + blade
    B('metal', 0.190, a, y, y + thick, half, 'y' + near + far)                 # blade
    xa, xb = x + d * a, x + d * b
    held([(xb, y + thick, z)], keep, name)
    run = math.hypot(tip, half)
    flat(R, 'metal', name, [(xa, y + thick, z - half), (xa, y + thick, z + half), (xb, y + thick, z), (xb, y + thick, z)], UP, 2 * half, tip, True)    # the point, from above
    for q in (-1.0, 1.0):                                                      # and its two edges
        flat(R, 'metal', name, [(xa, y, z + q * half), (xb, y, z), (xb, y + thick, z), (xa, y + thick, z + q * half)], (d * half, 0.0, q * tip), run, thick)
    for t in (0.190 + 0.10, a - 0.10):                                         # two rests under the blade
        B('wood', t - 0.015, t + 0.015, deck, y, 0.040, 'yY')


def helmet(R, name, keep, x, y, z, kind):
    """A helmet on a turned oak stand whose foot is at (x, y, z); it looks north (to -z). A stand-in in the painted metal."""
    s, F = (-1.0, 0.0, 0.0), (0.0, 0.0, -1.0)
    P = lambda u, h, e: (x + u * s[0] + e * F[0], y + h, z + u * s[2] + e * F[2])
    B = lambda h0, h1, e, hu, he, skip='': solid(R, 'metal', name, P(0.0, (h0 + h1) / 2, e), s, UP, F, hu, (h1 - h0) / 2, he, skip, keep)
    R['lathe']('wood', (x, y, z), UP, [(0.075, 0.0), (0.075, 0.015), (0.022, 0.035), (0.022, 0.13), (0.0, 0.13)], 8, True, True)
    b = 0.09                                                                   # the helmet's rim, over the stand's foot
    if kind == 'visor':                # as the suits wear: a round skull, a visor, a crest
        prof = [(0.085, 0.0), (0.105, 0.08), (0.105, 0.17), (0.07, 0.25), (0.0, 0.27)]
        R['lathe']('metal', (x, y + b, z), UP, prof, 8)
        B(b + 0.10, b + 0.145, 0.085, 0.070, 0.030)
        B(b + 0.26, b + 0.32, 0.0, 0.012, 0.090, 'y')
        reach, high = 0.115, b + 0.32
    elif kind == 'kettle':             # a kettle hat: a wide brim under a round crown
        prof = [(0.150, 0.0), (0.150, 0.012), (0.100, 0.05), (0.100, 0.13), (0.065, 0.21), (0.0, 0.235)]
        R['lathe']('metal', (x, y + b, z), UP, prof, 10)
        reach, high = 0.150, b + 0.235
    else:                              # a flat-topped helm with a cross on its face: the bar down it and the bar across at the eyes
        prof = [(0.100, 0.0), (0.105, 0.20), (0.085, 0.27), (0.0, 0.275)]
        R['lathe']('metal', (x, y + b, z), UP, prof, 8)
        B(b + 0.03, b + 0.25, 0.100, 0.009, 0.012, 'z')
        B(b + 0.165, b + 0.185, 0.100, 0.065, 0.012, 'z')
        reach, high = 0.112, b + 0.275
    held([(x - reach, y + high, z - reach), (x + reach, y + high, z + reach)], keep, name)


def case(R, f, show):
    """A table case: the oak foot, body and frame, the glass, and what lies in it (see the head of this file)."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    name, xm, zm = f['id'], (x0 + x1) / 2, (z0 + z1) / 2
    deck = min(0.9, top * 0.4)                                   # the deck: where the shared builder's base ended and its glass began
    foot, back, post, rail = 0.08, 0.04, 0.035, 0.03
    cells(R, 'wood', [x0, x0 + back, x1 - back, x1], [0.0, foot, deck], [z0, z0 + back, z1 - back, z1],
          lambda i, j, k: j == 1 or (i == 1 and k == 1), keep, at=(x0, z0))
    xs = [x0, x0 + post, xm - post / 2, xm + post / 2, x1 - post, x1]
    cells(R, 'wood', xs, [deck, deck + rail, top - rail, top], [z0, z0 + post, z1 - post, z1],
          lambda i, j, k: (i in (0, 2, 4)) + (j in (0, 2)) + (k in (0, 2)) >= 2, keep, at=(x0, z0))
    g = post / 2
    R['S'].box('case', x0 + g, deck, z0 + g, x1 - g, top - rail / 2, z1 - g, 'y')
    inner = (x0 + post, x1 - post, top - rail, z0 + post, z1 - post)            # inside the frame, under the top rail
    for n, (a, b) in enumerate(((xs[1], xs[2]), (xs[3], xs[4]))):               # the two bays
        if show == 'swords':
            y, edge = deck + rail + 0.01, 0.07                   # the blades lie just over the deck's rail
            for q, blade in ((-1, 0.86), (1, 0.62)):
                d = q if n == 0 else -q
                sword(R, name, inner, (a + edge) if d > 0 else (b - edge), y, zm + q * 0.19, d, blade, deck)
        else:
            for m, t in enumerate((0.28, 0.72)):
                helmet(R, name, inner, a + t * (b - a), deck, zm, ('visor', 'kettle', 'helm', 'visor')[2 * n + m])


def pieces(R):
    sensor(R)
    for fid, face in SUITS.items():
        suit(R, R['furn'](fid), face)
    knight(R, R['furn']('horse'))
    cannon(R, R['furn']('cannon'))
    pitched(R, 'wood', R['furn']('sentry'), 2.05, 'z')
    pitched(R, 'plaster', R['furn']('tent'), LINE, 'x')
    assert grip_is(GRIP_H11, grip_face(R, 'H11', 'sentry', GRIP_UP)) and grip_is(GRIP_H12, grip_face(R, 'H12', 'tent', GRIP_UP)) and GRIP_UP < LINE, \
        'the grips of H11 and H12 (OWN_THINGS) lie on the standing faces of the sentry box and the tent, where the way in meets them'
    for fid, show in CASES.items():
        case(R, R['furn'](fid), show)
