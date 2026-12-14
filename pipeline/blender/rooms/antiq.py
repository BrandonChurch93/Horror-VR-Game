# Antiquities, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A public gallery: plastered walls with skirting, cornice and door surrounds, a stone floor. The tomb chamber's walls
# and roof slab are plain solids in the wall's plaster (the map's stone). The bases of the two table cases and of the
# mummy's case are oak and their glass is a part of its own (`case`, one draw call more than the four): they stand as
# the shared builder makes them.
# The other pieces of the map's furniture are this file's own (OWN_FURNITURE), each a plain shape in a part the room
# has, inside the map's outline and height of the piece, so none costs a draw call (the lead's order of Dec 13,
# 7:13 AM MT). The rule of Dec 13, 7:25 AM MT for a piece that stops sight over its whole outline in data/sight.u8:
# every straight line through its outline below 1.75 m meets a face. So such a piece is closed to its outline from
# the floor to 1.75 m (a sunk panel in a flat face, away from the face's edges, keeps that), and is shaped above.
# - The colossal stone head: a round drum of 64 sides to 1.75 m, and on it a king's head in plain blocks that looks
#   west to the arch from the Great Hall: headcloth, band and cobra, brow, eyes, nose, mouth, beard. Plaster.
# - The winged bull: a closed block to 1.75 m with its belly sunk between the legs on both long faces; above it the
#   back, two wings that rise in steps to the tail, and at the west end a bearded head under a tall cap. Plaster.
# - The carved relief wall: a foot, a cap and three sunk panels on each face. The carving is not made. Plaster.
# - The wall cases (the lead's ruling 4 of Dec 13, 7:25 AM MT): an oak carcass with a closed base, back, ends and
#   top, two uprights and a shelf, and glass at the front only (the part `case`).
#   The case that stands open, fault J7 (the lead's order of Dec 13, 11:39 AM MT, by R191: the room draws what never
#   changes; what moves stays the game's): where the map has the fault (`jobs`, J7: wx 59.2, wy 23.2, in the north
#   bay) the front has a doorway 0.60 m wide with no glass in it, from the base to the top rail, between a stile 4 cm
#   wide on its north side and a post on its south side (the bay's upright, made wider). The game stands its box in
#   that doorway (0.34 by 0.44 by 0.34 m, its middle on the case's front 1.25 m up, under the shelf) with its
#   tell-tale band. The door's leaf, which is swung shut, and its key are the game's: nothing is made for them here.
#   No part more: the stile and the post are the carcass's oak, the glass beside the doorway is the bay's glass.
# - The upright sarcophagus (hiding spot H17) and the gilded shrine (H18): plain faces closed to the outline to
#   1.75 m; above it the sarcophagus has shoulders and a head, the shrine a sunk band, a cornice and a roof slab.
#   Painted metal, as before.
# These do not stop sight in data/sight.u8 and are shaped freely:
# - The two stone jackals by door D12: each lies on a block and looks south into the room. Plaster.
# - A wrapped figure lying in the mummy's case, under its glass: a stand-in in the wall's plaster.
# Two pieces are pictures only: the map has nothing there, so nothing stops steps or sight (the lead's ruling R232 of
# Dec 13, 7:42 AM MT): a slender turned stand under noise maker N22 (its top at 0.9 m) and a table on four legs under
# N23 (1.0 by 0.6 m, its top at 0.75 m, nothing under it). Oak. The amphora and the pots are not made here.
# All of them are rough; the record names the figures as stand-ins.
ROUGH = True
# One small night light over the door a creature comes in by (README, Lamps).
LAMPS = [{'kind': 'night', 'door': 'D14'}, {'kind': 'night', 'at': (43.31, 4.4, 24.8)}, {'kind': 'night', 'at': (57.2, 2.31, 20.34)}]
# The tomb chamber's walls overlap at its corners in the map (0.3 m by 0.3 m at each). As plain solids two of their
# faces then lie in one plane there, and the one shut in takes its baked light from whatever lies beside it in the
# sheet: a pale upright strip on the chamber's south-west corner once the relief wall's end was lit (seen Dec 12).
# So the east wall and the two halves of the west wall are made here, each cut back to where it meets the north and
# south walls, with no face at the joint. Inside the map's outline and height of each. (The two south walls stay the
# shared builder's: the chamber's night light hangs on one of them.)
OWN_FURNITURE = ('tomb1', 'tomb4', 'tomb5', 'colossus', 'lamassu', 'relief', 'wall_cases', 'sarcophagus', 'shrine', 'jackal_w', 'jackal_e')
OWN = {'colossal_head': 'stand-in', 'winged_bull': 'stand-in', 'jackals': 'stand-in', 'mummy': 'stand-in', 'relief_wall': 'rough',
       'wall_cases': 'rough', 'open_case_doorway_J7': 'rough', 'sarcophagus': 'rough', 'shrine': 'rough', 'stand_under_N22': 'rough', 'table_under_N23': 'rough'}
STAND = (44.2, 19.3, 0.9)          # the stand under N22: its middle (x, z) and its top
TABLE = (49.0, 28.9, 0.75)         # the table under N23: its middle (x, z) and its top; 1.0 m east to west, 0.6 m north to south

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


def blk(R, mat, name, keep, x0, x1, y0, y1, z0, z1, skip='y'):
    """A block along the room's lines, its faces in the patch `name`."""
    solid(R, mat, name, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, skip, keep)


def colossus(R, f):
    """The colossal head: the drum to the line, and on it the head, looking west."""
    cx, cz, r, top = f['cx'], f['cy'], f['r'], f['h']
    R['lathe']('plaster', (cx, 0.0, cz), UP, [(r, 0.0), (r, LINE), (0.0, LINE)], 64)
    keep = (cx - r, cx + r, top, cz - r, cz + r)

    def B(f0, f1, s0, s1, y0, y1, skip='y'):
        """A block of the head: f0 to f1 forward of the drum's middle (west), s0 to s1 to its side (south), y0 to y1 up."""
        for a in (f0, f1):
            for b in (s0, s1):
                assert math.hypot(a, b) <= r + 1e-9, 'the colossal head leaves its circle at %r' % ((a, b),)
        blk(R, 'plaster', 'colossus', keep, cx - f1, cx - f0, y0, y1, cz + s0, cz + s1, skip)

    B(-0.75, 0.25, -0.95, 0.95, LINE, 3.15)                     # the headcloth behind the face
    B(-0.65, 0.35, -0.70, 0.70, 3.15, 3.38)                     # and over the skull
    B(-0.45, 0.25, -0.45, 0.45, 3.38, top)
    for q in (-1, 1):
        B(0.25, 0.50, min(q * 0.52, q * 0.95), max(q * 0.52, q * 0.95), LINE, 3.05)      # its two flaps beside the face
    B(0.25, 0.62, -0.52, 0.52, 1.95, 3.05)                      # the face
    B(0.25, 0.68, -0.60, 0.60, 3.05, 3.22)                      # the band over the brow
    B(0.68, 0.78, -0.06, 0.06, 3.05, 3.40)                      # the cobra on it
    B(0.62, 0.70, -0.48, 0.48, 2.72, 2.82)                      # the brow
    B(0.62, 0.68, -0.50, 0.50, 2.20, 2.55)                      # the cheeks; the eyes lie sunk between brow and cheeks
    for q in (-1, 1):
        B(0.62, 0.655, min(q * 0.14, q * 0.40), max(q * 0.14, q * 0.40), 2.58, 2.69)     # an eye
    B(0.62, 0.78, -0.07, 0.07, 2.50, 2.82)                      # the nose: its bridge
    B(0.62, 0.88, -0.10, 0.10, 2.28, 2.50)                      # and its end
    B(0.62, 0.72, -0.20, 0.20, 2.08, 2.17)                      # the mouth
    B(0.25, 0.66, -0.36, 0.36, 1.95, 2.04)                      # the chin
    B(0.38, 0.64, -0.13, 0.13, LINE, 1.95)                      # the beard, down to the drum
    B(-0.05, 0.38, -0.35, 0.35, LINE, 1.95)                     # the neck


def lamassu(R, f):
    """The winged bull: closed to the line with the belly sunk on both long faces; above it the back, wings and head."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    cells(R, 'plaster', [x0, x0 + 0.55, x1 - 0.55, x1], [0.0, 1.0, LINE], [z0, z0 + 0.15, z1 - 0.15, z1],
          lambda i, j, k: not (i == 1 and j == 0 and k in (0, 2)), keep, at=(x0, z0))
    zc, N = (z0 + z1) / 2, 'lamassu'
    B = lambda a, b, s0, s1, y0, y1, skip='y': blk(R, 'plaster', N, keep, x0 + a, x0 + b, y0, y1, zc + s0, zc + s1, skip)
    B(0.50, 2.50, -0.40, 0.40, LINE, 1.95)                      # the back
    for q in (-1, 1):                                           # a wing on each side, rising in steps to the tail
        s0, s1 = min(q * 0.42, q * 0.58), max(q * 0.42, q * 0.58)
        B(0.75, 1.35, s0, s1, LINE, 2.20)
        B(1.35, 1.95, s0, s1, LINE, 2.42)
        B(1.95, 2.55, s0, s1, LINE, 2.62)
    B(0.10, 0.70, -0.33, 0.33, LINE, 2.05)                      # the chest and neck
    B(0.50, 0.82, -0.30, 0.30, 1.95, 2.55)                      # the hair behind the head
    B(0.12, 0.62, -0.26, 0.26, 2.05, 2.62)                      # the head; it looks west
    B(0.04, 0.30, -0.20, 0.20, 1.92, 2.30)                      # the squared beard
    B(0.05, 0.12, -0.045, 0.045, 2.33, 2.50)                    # the nose
    B(0.08, 0.12, -0.24, 0.24, 2.50, 2.56)                      # the brow
    B(0.10, 0.64, -0.28, 0.28, 2.62, 2.70)                      # the cap's band of horns
    B(0.14, 0.60, -0.24, 0.24, 2.70, 2.92)                      # the cap
    B(0.20, 0.54, -0.18, 0.18, 2.92, top)


def relief(R, f):
    """The relief wall: a foot, a cap, and three sunk panels on each face."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    pier, mid, sunk = 0.15, 0.10, 0.04
    w = (x1 - x0 - 2 * pier - 2 * mid) / 3
    xs = [x0, x0 + pier, x0 + pier + w, x0 + pier + w + mid, x1 - pier - w - mid, x1 - pier - w, x1 - pier, x1]
    cells(R, 'plaster', xs, [0.0, 0.30, top - 0.30, top], [z0, z0 + sunk, z1 - sunk, z1],
          lambda i, j, k: not (j == 1 and i in (1, 3, 5) and k in (0, 2)), keep, at=(x0, z0))


def wall_cases(R, f):
    """The wall cases: the oak carcass, and glass at the front (west) only. In the north bay the doorway of the case
    that stands open (fault J7): no glass there, a stile on one side and a post on the other."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    base, board, shelf = 0.88, 0.04, 1.50
    bay = (z1 - z0 - 4 * board) / 3
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J7')
    assert abs(j['wx'] - x0) < 1e-6, 'fault J7 is on the wall cases\' front'
    da, db = j['wy'] - 0.30, j['wy'] + 0.30                    # the doorway, 13 cm clear of the game's box at each side
    assert z0 + board + 0.3 < da - board and db < z0 + board + bay, 'the doorway lies in the north bay'
    # along z: B a board or upright (full), G a glazed bay, S a stile (the front 3 cm only), D the doorway (a bay with no glass)
    zs = [z0, z0 + board, da - board, da, db, z0 + board + bay, z0 + 2 * board + bay, z1 - 2 * board - bay, z1 - board - bay, z1 - board, z1]
    kind = 'BGSDSBGBGB'
    cells(R, 'wood', [x0, x0 + 0.03, x1 - board, x1], [0.0, base, shelf, shelf + board, top - 0.06, top], zs,
          lambda i, j, k: j in (0, 4) or i == 2 or kind[k] == 'B' or (j == 2 and i == 1) or (kind[k] == 'S' and i == 0), keep, at=(x0, z0))
    for k in range(len(kind)):
        if kind[k] == 'G':
            R['S'].box('case', x0 + 0.02, base, zs[k], x1 - board, top - 0.06, zs[k + 1], 'XyYzZ')


def sarcophagus(R, f):
    """The upright sarcophagus (hiding spot H17): plain to the line; shoulders and a head above."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    cells(R, 'metal', [x0, x0 + 0.14, x0 + 0.34, x1 - 0.34, x1 - 0.14, x1], [0.0, LINE, 1.95, top], [z0, z1],
          lambda i, j, k: j == 0 or (j == 1 and 1 <= i <= 3) or i == 2, keep, at=(x0, z0))


def shrine(R, f):
    """The gilded shrine (hiding spot H18): plain to the line; a sunk band, a cornice and a roof slab above."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    inn = lambda i, k: i == 1 and k == 1
    cells(R, 'metal', [x0, x0 + 0.05, x1 - 0.05, x1], [0.0, LINE, 1.81, 1.93, top], [z0, z0 + 0.05, z1 - 0.05, z1],
          lambda i, j, k: j in (0, 2) or inn(i, k), keep, at=(x0, z0))


def jackal(R, f):
    """A stone jackal lying on a block, its head to the south."""
    x0, x1, top, z0, z1 = keep = box_of(f)
    xc, N = (x0 + x1) / 2, f['id']
    B = lambda s0, s1, y0, y1, a, b, skip='y': blk(R, 'plaster', N, keep, xc + s0, xc + s1, y0, y1, a, b, skip)
    B(-0.30, 0.30, 0.0, 0.50, z0, z1)                           # the block it lies on
    B(-0.15, 0.15, 0.50, 0.82, z0 + 0.10, z1 - 0.35)            # the body
    B(-0.20, 0.20, 0.50, 0.90, z0 + 0.08, z0 + 0.42)            # the haunches
    B(-0.04, 0.04, 0.50, 0.80, z0 + 0.02, z0 + 0.08)            # the tail
    for q in (-1, 1):
        B(q * 0.11 - 0.05, q * 0.11 + 0.05, 0.50, 0.60, z1 - 0.50, z1 - 0.04)     # a foreleg, stretched out
        B(q * 0.065 - 0.03, q * 0.065 + 0.03, 1.28, top, z1 - 0.44, z1 - 0.38)   # an ear, upright
    B(-0.14, 0.14, 0.50, 0.98, z1 - 0.48, z1 - 0.28)            # the chest
    B(-0.085, 0.085, 0.98, 1.12, z1 - 0.44, z1 - 0.28)          # the neck
    B(-0.10, 0.10, 1.10, 1.28, z1 - 0.46, z1 - 0.22)            # the head
    B(-0.055, 0.055, 1.10, 1.21, z1 - 0.22, z1 - 0.02)          # the muzzle


def mummy(R, f):
    """A wrapped figure lying in the mummy's case, on its base and under its glass, its head to the east."""
    x0, x1, top, z0, z1 = box_of(f)
    base = min(0.9, top * 0.4)                                   # the case's base, as the shared builder makes it
    prof = [(0.0, 0.0), (0.085, 0.02), (0.10, 0.12), (0.085, 0.30), (0.12, 0.80), (0.155, 1.05), (0.165, 1.30), (0.17, 1.42),
            (0.09, 1.50), (0.105, 1.58), (0.11, 1.66), (0.07, 1.74), (0.0, 1.76)]
    r = max(p[0] for p in prof)
    a = (x0 + x1) / 2 - prof[-1][1] / 2
    assert a > x0 + 0.02 and a + prof[-1][1] < x1 - 0.02 and base + 2 * r < top - 0.02 and r < (z1 - z0) / 2 - 0.02, 'the wrapped figure leaves its case'
    R['lathe']('plaster', (a, base + r, (z0 + z1) / 2), R['AX'], prof, 12)


def stand(R):
    """The stand under N22: turned oak, 0.18 m at its widest, its top at 0.9 m. A picture only."""
    x, z, top = STAND
    prof = [(0.18, 0.0), (0.18, 0.04), (0.07, 0.09), (0.045, 0.30), (0.06, 0.48), (0.04, 0.66), (0.055, 0.82), (0.16, 0.86), (0.16, top), (0.0, top)]
    assert max(p[0] for p in prof) <= 0.2 and prof[-1][1] == top
    R['lathe']('wood', (x, 0.0, z), UP, prof, 12, True, True)


def table(R):
    """The table under N23: a top of 1.0 by 0.6 m at 0.75 m on four legs, nothing under it. A picture only."""
    x, z, top = TABLE
    keep = (x - 0.5, x + 0.5, top, z - 0.3, z + 0.3)
    blk(R, 'wood', 'table', keep, x - 0.5, x + 0.5, top - 0.04, top, z - 0.3, z + 0.3, '')
    for qx in (-1, 1):
        for qz in (-1, 1):
            lx, lz = x + qx * 0.43, z + qz * 0.23
            blk(R, 'wood', 'table', keep, lx - 0.025, lx + 0.025, 0.0, top - 0.04, lz - 0.025, lz + 0.025, 'yY')


def pieces(R):
    north, south_w, south_e = R['furn']('tomb0'), R['furn']('tomb2'), R['furn']('tomb3')
    for fid, lo, hi, skip in (('tomb1', north['y1'], south_e['y0'], 'zZ'), ('tomb4', north['y1'], None, 'z'), ('tomb5', None, south_w['y0'], 'Z')):
        f = R['furn'](fid)
        z0, z1 = f['y0'] if lo is None else lo, f['y1'] if hi is None else hi
        R['obox']('plaster', ((f['x0'] + f['x1']) / 2, f['h'] / 2, (z0 + z1) / 2), R['AX'], R['AY'], R['AZ'], (f['x1'] - f['x0']) / 2, f['h'] / 2, (z1 - z0) / 2, 'y' + skip)
    colossus(R, R['furn']('colossus'))
    lamassu(R, R['furn']('lamassu'))
    relief(R, R['furn']('relief'))
    wall_cases(R, R['furn']('wall_cases'))
    sarcophagus(R, R['furn']('sarcophagus'))
    shrine(R, R['furn']('shrine'))
    jackal(R, R['furn']('jackal_w'))
    jackal(R, R['furn']('jackal_e'))
    mummy(R, R['furn']('case_q3'))
    stand(R)
    table(R)
