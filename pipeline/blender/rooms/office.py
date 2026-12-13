# The Security office, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# Where the night starts: a small room, 6 m by 5 m under a 3 m ceiling, with a floor of boards, plain plaster walls
# with a skirting and a frame round each of its two doors (to the Sculpture court, to the lobby), and no cornice.
# Every piece of the map's furniture here is this file's own (OWN_FURNITURE), each a plain shape in a part the room
# has, inside the map's outline and height of the piece, so none costs a draw call (the lead's orders of Dec 13,
# 7:13 AM and 11:39 AM MT). All of them are rough.
# - The desk under the window onto the lobby (wood): a top, a pedestal of two drawers at each end, a kneehole between
#   them (0.41 m high, under the panel), a back. Under the top, across the front, runs the lit panel the shared builder gave the plain block (it
#   stands for the row of monitors, which would rise above the map's 0.75 m and are left for later): the same
#   width and height, in the room's part `glow`, on the one long face that looks into the room. The desk's front
#   is sunk 1 cm behind it, so that the panel stands in the plane of the map's outline (the builder's stood 1 cm
#   outside it). No lamp is added or changed by this: the panel gives no light in the bake, and the light at the
#   monitors is the game's own.
# - The lockers on the south wall (painted metal; the middle one is hiding spot H22): three lockers in one body that
#   is closed to the map's outline (the lead's rule of Dec 13, 7:25 AM MT for a piece that stops sight: every straight
#   line through its outline below 1.75 m meets a face). A door panel to each locker, 1 cm proud of the body's front,
#   each with two sets of louvres cut into it and a pull plate; the foot is set back 2.5 cm. No door opens: the door
#   that moves is later. The front is shaped so that none of it is drawn for an eye inside the middle locker (see
#   lockers()).
# - The shelf by the east wall (wood; the kettle and the mugs, which shatter, are the game's and stand on its top):
#   a low open shelf unit, two bays, one shelf across, a back.
# - The camera recorder rack beside the desk (painted metal; the lead's order of Dec 12, 4:59 PM MT: a rough
#   set-piece at each fault; J11, "The cameras drop out", is fixed at this rack).
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (the lead's ruling R133, Dec 12: one a room without a window, by a door) beside door D20, the door
# to the Sculpture court: the court is where the Statue wakes, and D20 is the one door of the two that lies in what
# hiding spot H22 looks at (the lockers look north; the door to the lobby lies far to the right of that view).
LAMPS = [{'kind': 'night', 'door': 'D20'}]
OWN_FURNITURE = ('desk', 'office_lockers', 'kettle', 'recorder')
OWN = {'desk': 'rough', 'lockers': 'rough', 'shelf': 'rough', 'recorder': 'rough'}

UP = (0.0, 1.0, 0.0)
LINE = 1.75                # a piece that stops sight stays closed to its outline up to here (metres)
ROW, GAP = 1.2, 0.06       # a named patch is laid out in rows this long, with this much between two faces (metres)
LAID = {}                  # (patch, material) -> [where the next face goes along its row, the row's foot, the row's height, its number]
THIN, WIDE = 0.12, 0.16    # a step of a grid narrower than THIN is laid out WIDE in the light sheet, so that a face on it has texels of its own (metres)
EDGE, INSET = 0.08, 0.05   # a block's face narrower than EDGE takes its light along a line INSET inside a roomier face of the block (metres)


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
    skip names the faces left out), but all its faces join the patch `name` of the light sheet.

    A face narrower than EDGE (a board's edge or end) would hold no texel of the sheet and would take the light of
    whatever lies beside it there: the end of one pallet board came out pale that way. Such a face is given no room
    of its own. It takes the light along a line a little inside a face of the same block that has room (the builder's
    own way for an eased edge): the face it meets at an edge, or, where only the face across from it has room, that
    face's middle line. A block whose faces are all narrow (a louvre bar) has its longest face (of two as long, the larger) laid out WIDE
    wide, and that one holds the others."""
    axes, half = (ax, ay, az), (hx, hy, hz)
    faces = []
    for a in range(3):
        b, d = (a + 1) % 3, (a + 2) % 3
        for sign, nm in ((-1, 'xyz'[a]), (1, 'XYZ'[a])):
            if nm in skip:
                continue
            s = [0, 0, 0]
            s[a] = sign
            pts, cs = [], []
            for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                s[b], s[d] = sb, sd
                cs.append(tuple(s))
                pts.append(tuple(c[q] + sum(axes[m][q] * s[m] * half[m] for m in range(3)) for q in range(3)))
            held(pts, keep, name)
            faces.append({'a': a, 'b': b, 'd': d, 'sign': sign, 'cs': cs, 'pts': pts, 'w': 2 * half[b], 'h': 2 * half[d],
                          'want': tuple(axes[a][q] * sign for q in range(3))})
    if not faces:
        return
    roomy = [f for f in faces if min(f['w'], f['h']) >= EDGE]
    if not roomy:
        roomy = [max(faces, key=lambda f: (max(f['w'], f['h']), f['w'] * f['h']))]     # the longest; of two as long, the larger
    for f in roomy:
        f['lw'], f['lh'] = (f['w'] if f['w'] >= EDGE else WIDE), (f['h'] if f['h'] >= EDGE else WIDE)
        f['u'], f['v'], f['off'] = place(name, mat, f['lw'], f['lh'])
    for f in faces:
        w, h = f['w'], f['h']
        real = [(0.0, 0.0), (w, 0.0), (w, h), (0.0, h)]
        if any(f is g for g in roomy):
            sheet = [(f['u'] + (sb + 1) / 2 * f['lw'], f['v'] + (sd + 1) / 2 * f['lh']) for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            g = f
        else:
            beside = [g for g in roomy if g['a'] != f['a']]
            g = max(beside, key=lambda g: (g['lw'] * g['lh'], g['sign'])) if beside else roomy[0]
            sheet = []
            for q in f['cs']:
                if g['a'] != f['a']:
                    # the line lies along the edge the two faces share, a little inside g
                    along = [(q[g['b']] + 1) / 2 * g['lw'], (q[g['d']] + 1) / 2 * g['lh']]
                    k = 0 if f['a'] == g['b'] else 1
                    size = (g['lw'], g['lh'])[k]
                    along[k] -= f['sign'] * min(INSET, 0.4 * size)
                elif g['lw'] >= g['lh']:
                    along = [(q[g['b']] + 1) / 2 * g['lw'], g['lh'] / 2]       # the middle line of the face across from it
                else:
                    along = [g['lw'] / 2, (q[g['d']] + 1) / 2 * g['lh']]
                sheet.append((g['u'] + along[0], g['v'] + along[1]))
        off = g['off']
        tex = [(p + g['u'] + off[0], q + g['v'] + off[1]) for p, q in real]
        R['S'].quad(mat, f['pts'], tex, f['want'], lay=sheet, patch=name)


def laid(cuts):
    """Where a grid's cuts lie in the light sheet (metres from the first). A step narrower than THIN is laid out WIDE
    wide, so that a face on it (the 2 cm edge of a sunk board) has texels of its own. Without this such a face holds
    no texel and takes whatever lies beside it in the sheet: at the first try one edge of a crate came out white."""
    out = [0.0]
    for i in range(len(cuts) - 1):
        w = cuts[i + 1] - cuts[i]
        out.append(out[-1] + (WIDE if w < THIN else w))
    return out


def cells(R, mat, xs, ys, zs, full, keep, at=(0.0, 0.0)):
    """A solid made of the cells of a grid (cuts xs, ys, zs; full(i, j, k) says whether a cell is filled): one face
    wherever a filled cell meets an empty one or the outside, none on the floor. Every face ends on the grid's lines,
    so no edge has another face's corner inside it. The faces of one plane lie together in one patch of the light
    sheet, as they lie in the plane, but for thin steps, which are laid out wider (laid)."""
    cuts = (xs, ys, zs)
    wide = tuple(laid(c) for c in cuts)   # where the cuts lie in the light sheet: a thin step is laid out wider than it is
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
                    pts, lay, sheet = [], [], []
                    for pp, qq in ((p, q), (p + 1, q), (p + 1, q + 1), (p, q + 1)):
                        c = [0.0, 0.0, 0.0]
                        c[a], c[b], c[d] = cuts[a][layer], cuts[b][pp], cuts[d][qq]
                        pts.append(tuple(c))
                        lay.append((cuts[b][pp] - cuts[b][0], cuts[d][qq] - cuts[d][0]))
                        sheet.append((wide[b][pp], wide[d][qq]))
                    want = [0.0, 0.0, 0.0]
                    want[a] = float(sign)
                    R['S'].quad(mat, pts, [(u + at[0], v + at[1]) for u, v in lay], tuple(want), lay=sheet)
                R['S'].done()


def blk(R, mat, name, keep, x0, x1, y0, y1, z0, z1, skip='y'):
    """A block along the room's lines, its faces in the patch `name`."""
    solid(R, mat, name, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, skip, keep)


def desk(R, f):
    """The desk: a top, two pedestals of two drawers, a kneehole, a back; the lit panel across its front under the top."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    lo, hi = h * 0.55, h * 0.95                             # the lit panel's foot and head, as the shared builder has them
    end, ped, back, sunk, foot, lip = 0.1, 1.1, 0.04, 0.01, 0.06, 0.02
    xs = [x0, x0 + lip, x0 + end, x0 + ped - end, x0 + ped, x1 - ped, x1 - ped + end, x1 - end, x1 - lip, x1]
    ys = [0.0, foot, 0.08, 0.225, 0.245, lo - 0.02, lo, hi, h]
    zs = [z0, z0 + back, z1 - 0.03, z1 - sunk, z1]
    drawers = ((0.08, 0.225), (0.245, lo - 0.02))

    def full(i, j, k):
        x, y, z = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2
        if y > hi:
            return True                                     # the top
        if x < x0 + lip or x > x1 - lip:
            return False                                    # the top stands over the two ends by a lip
        if y > lo:
            return z < z1 - sunk or x < x0 + end or x > x1 - end       # the front under the top, sunk behind the lit panel between the two ends
        if x0 + ped < x < x1 - ped:
            return z < z0 + back                            # the kneehole: only the back stands
        if y < foot:
            return z < z1 - 0.03                            # the pedestals' foot, set back
        if z > z1 - sunk:
            in_x = x0 + end < x < x0 + ped - end or x1 - ped + end < x < x1 - end
            return not (in_x and any(a < y < b for a, b in drawers))       # the drawer fronts, sunk between the rails
        return True

    cells(R, 'wood', xs, ys, zs, full, keep)
    for a in (x0 + ped / 2, x1 - ped / 2):                  # a pull on each drawer
        for c, d in drawers:
            m = (c + d) / 2
            blk(R, 'wood', 'desk', keep, a - 0.07, a + 0.07, m - 0.0125, m + 0.0125, z1 - sunk, z1, 'z')
    # the lit panel: the shared builder's (room.py, rough_furniture), on the long face that looks into the room, here in
    # the plane of the outline
    R['S'].box('glow', x0 + 0.1, lo, z0, x1 - 0.1, hi, z1, 'xXyYz')


def lockers(R, f):
    """Three lockers in one body, closed to the outline; the room is north of them.

    Hiding spot H22 is the middle locker: the game puts the eye inside this body, behind its front, and a face is
    drawn only from its front side. So the front is shaped so that no face of it has its front side turned to an
    eye inside the middle locker (x within the middle door, 1.0 to 1.8 m up, 0.25 m or more behind the front):
    a face that stands square to the front looks away from that eye, and a face that would look toward it is a
    slope instead, 1 in 4 or flatter (1 in 7 for the low louvres' sills). At the first try the doors were sunk
    between uprights and the louvres were bars: their edges hung as dark lines in the view from inside H22.

    The front: a door to each locker, a panel 1 cm proud of the body's front, 4 mm inside the outline; the edge of
    each outer door that lies next to the middle door is a slope. Across each door two sets of louvres: three low
    (a sill sloping in, a flat, a square head) and five at eye height (a flat-bottomed groove with sloped sides).
    A pull plate on each door, sloped all round, rises to the outline. The foot is set back 2.5 cm."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    n, P, G, V, foot, base, head = 3, 0.004, 0.008, 0.014, 0.025, 0.10, h - 0.06
    w = (x1 - x0) / n
    assert foot < 0.03 and V < 0.03 and h >= LINE and P < G < V
    mid = n // 2
    # the columns: ('V',) the body's front; ('P',) a door's flat; ('C', where the slope starts, where it ends at V)
    xs, cols = [x0], []
    for i in range(n):
        a = x0 + i * w
        l, r, c = a + 0.04, a + 0.56, 0.04
        cols.append(('V',)); xs.append(l)
        if i > mid:
            cols.append(('C', l + c, l)); xs.append(l + c)
        cols.append(('P',))
        if i < mid:
            xs.append(r - c); cols.append(('C', r - c, r))
        xs.append(r)
    cols.append(('V',)); xs.append(x1)
    # the rows: (foot, head, how far the louvre is cut into the door at the row's foot, and at its head)
    rows, y = [], base
    def row(to, g0=0.0, g1=0.0):
        nonlocal y
        rows.append((y, to, g0, g1)); y = to
    for b in (0.26, 0.31, 0.36):                            # the low louvres: a sill sloping in (1 in 7), a flat, a square head
        row(b); row(b + 0.028, 0.0, G - P); row(b + 0.036, G - P, G - P)
    for b in (1.44, 1.484, 1.528, 1.572, 1.616):            # the louvres at eye height: sloped (1 in 4), flat, sloped
        row(b); row(b + 0.016, 0.0, G - P); row(b + 0.024, G - P, G - P); row(b + 0.040, G - P, 0.0)
    row(head)
    rows.append((head, h, None, None))                      # over the doors: the body's front
    ys = [r[0] for r in rows] + [h]

    def depth(i, j, x, y):
        """How far behind the outline's front the surface of column i, row j lies at (x, y)."""
        col, (ya, yb, g0, g1) = cols[i], rows[j]
        if g0 is None or col[0] == 'V':
            return V
        if col[0] == 'C':
            return P + (V - P) * (x - col[1]) / (col[2] - col[1])
        return P + g0 + (g1 - g0) * (y - ya) / (yb - ya)

    off = (0.23, 0.41)
    def add(pts, lay, want, patch='lockers front'):
        held(pts, keep, 'the lockers')
        tex = [(p[0] - x0 + (p[2] - z0) + off[0], p[1] + off[1]) for p in pts] if abs(want[1]) < 0.5 else [(p[0] - x0 + off[0], p[2] - z0 + off[1]) for p in pts]
        R['S'].quad('metal', pts, tex, want, lay=lay, patch=patch)

    def step(A, B, C, D, want):
        """A face square to the front between two levels (A, B on one, D, C on the other): a quad, or a triangle
        where the levels meet at one end (written as the builder writes one: a quad with its last corner twice).
        It takes its light at its own line of the front's patch."""
        same = lambda p, q: abs(p[2] - q[2]) < 1e-9
        if same(A, D) and same(B, C):
            return
        assert (A[2] - D[2]) * (B[2] - C[2]) >= -1e-12, 'a step that crosses itself'
        pts = [A, B, C, C] if same(A, D) else [D, A, B, B] if same(B, C) else [A, B, C, D]
        add(pts, [(p[0] - x0, p[1]) for p in pts], want)

    nx, ny = len(cols), len(rows)
    P3 = lambda i, j, x, y: (x, y, z0 + depth(i, j, x, y))
    for i in range(nx):
        for j in range(ny):
            pts = [P3(i, j, xs[i], ys[j]), P3(i, j, xs[i + 1], ys[j]), P3(i, j, xs[i + 1], ys[j + 1]), P3(i, j, xs[i], ys[j + 1])]
            add(pts, [(p[0] - x0, p[1]) for p in pts], (0.0, 0.0, -1.0))
            if i:                                           # between this column and the one west of it
                A, B = P3(i - 1, j, xs[i], ys[j]), P3(i - 1, j, xs[i], ys[j + 1])
                D, C = P3(i, j, xs[i], ys[j]), P3(i, j, xs[i], ys[j + 1])
                step(A, B, C, D, (-1.0 if A[2] + B[2] > C[2] + D[2] else 1.0, 0.0, 0.0))
            if j:                                           # between this row and the one under it
                A, B = P3(i, j - 1, xs[i], ys[j]), P3(i, j - 1, xs[i + 1], ys[j])
                D, C = P3(i, j, xs[i], ys[j]), P3(i, j, xs[i + 1], ys[j])
                step(A, B, C, D, (0.0, -1.0 if A[2] + B[2] > C[2] + D[2] else 1.0, 0.0))
    # under the doors and the body's front, down to the foot's front: it takes its light at the front's lowest line
    zf, zv = z0 + foot, z0 + V
    for i in range(nx):
        pts = [P3(i, 0, xs[i], base), P3(i, 0, xs[i + 1], base), (xs[i + 1], base, zf), (xs[i], base, zf)]
        add(pts, [(p[0] - x0, base) for p in pts], (0.0, -1.0, 0.0))
    # the foot's front (laid out WIDE high), the two sides, the top and the back, cut where the front is cut
    u, v, _ = place('lockers', 'metal', x1 - x0, WIDE)
    for i in range(nx):
        pts = [(xs[i], 0.0, zf), (xs[i + 1], 0.0, zf), (xs[i + 1], base, zf), (xs[i], base, zf)]
        add(pts, [(u + p[0] - x0, v + p[1] / base * WIDE) for p in pts], (0.0, 0.0, -1.0), 'lockers')
    for x, sign in ((x0, -1.0), (x1, 1.0)):
        u, v, _ = place('lockers', 'metal', z1 - zv, h)
        lay = lambda pts: [(u + p[2] - zv, v + p[1]) for p in pts]
        side = lambda pts: add(pts, lay(pts), (sign, 0.0, 0.0), 'lockers')
        side([(x, 0.0, zf), (x, 0.0, z1), (x, base, z1), (x, base, zf)])                        # the foot's side
        side([(x, base, zv), (x, base, zf), (x, ys[1], z1), (x, ys[1], zv)])                    # the lowest strip, in two,
        side([(x, base, zf), (x, base, z1), (x, ys[1], z1), (x, ys[1], z1)])                    # so that it ends on the foot's corner
        for j in range(1, ny):
            side([(x, ys[j], zv), (x, ys[j], z1), (x, ys[j + 1], z1), (x, ys[j + 1], zv)])
    u, v, _ = place('lockers', 'metal', x1 - x0, z1 - zv)
    for i in range(nx):
        pts = [(xs[i], h, zv), (xs[i + 1], h, zv), (xs[i + 1], h, z1), (xs[i], h, z1)]
        add(pts, [(u + p[0] - x0, v + p[2] - zv) for p in pts], (0.0, 1.0, 0.0), 'lockers')
    u, v, _ = place('lockers', 'metal', x1 - x0, h)
    pts = [(x0, 0.0, z1), (x1, 0.0, z1), (x1, h, z1), (x0, h, z1)]
    add(pts, [(u + p[0] - x0, v + p[1]) for p in pts], (0.0, 0.0, 1.0), 'lockers')
    # a pull plate on each door: sloped all round (1 in 4.5), its flat in the plane of the outline
    for i in range(n):
        a = x0 + i * w
        gx0, gx1, gy0, gy1, c = a + 0.455, a + 0.505, 0.94, 1.10, 0.018
        u, v, _ = place('lockers', 'metal', gx1 - gx0, gy1 - gy0)
        zp = z0 + P
        o = [(gx0, gy0, zp), (gx1, gy0, zp), (gx1, gy1, zp), (gx0, gy1, zp)]
        t = [(gx0 + c, gy0 + c, z0), (gx1 - c, gy0 + c, z0), (gx1 - c, gy1 - c, z0), (gx0 + c, gy1 - c, z0)]
        lay = lambda pts: [(u + p[0] - gx0, v + p[1] - gy0) for p in pts]
        add(t, lay(t), (0.0, 0.0, -1.0), 'lockers')
        for q, want in enumerate(((0.0, -1.0, -4.5), (1.0, 0.0, -4.5), (0.0, 1.0, -4.5), (-1.0, 0.0, -4.5))):
            pts = [o[q], o[(q + 1) % 4], t[(q + 1) % 4], t[q]]
            add(pts, lay(pts), want, 'lockers')


def shelf(R, f):
    """A low open shelf unit: two bays, one shelf across, a back; the room is north of it."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    side, top, low, back, inn = 0.03, 0.04, 0.08, 0.03, 0.02
    xc, m = (x0 + x1) / 2, 0.465
    xs = [x0, x0 + side, xc - side / 2, xc + side / 2, x1 - side, x1]
    ys = [0.0, low, m - 0.015, m + 0.015, h - top, h]
    zs = [z0, z0 + inn, z1 - back, z1]

    def full(i, j, k):
        x, y, z = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2
        if y > h - top or x < x0 + side or x > x1 - side or z > z1 - back:
            return True                                     # the top, the two sides, the back
        if y < low or abs(x - xc) < side / 2 or abs(y - m) < 0.015:
            return z > z0 + inn                             # the foot, the upright between the bays and the shelf, set back from the front
        return False

    cells(R, 'wood', xs, ys, zs, full, keep)


# The camera recorder rack of fault J11, in the room's painted metal as the map's block was (no part more, no draw
# call more), inside the map's outline (25.0 to 25.8, 35.2 to 36.2) and height (2.0 m): a carcass whose front stands
# 6 cm inside the outline's front, a rail down each side of that front, and seven units between the rails, each with
# two grab handles: four under the bay of the recorder and three over it. The bay itself (1.00 to 1.50 m up) is left
# empty and bare: there the game stands its own fault box (0.34 by 0.44 by 0.34 m, its middle on the outline's front
# at 1.25 m) and its red tell-tale (`src/game/things.js`). The box's back 11 cm stand inside the carcass (its front
# face is at 36.14, the box reaches from 36.03 to 36.37), so the box looks let into the bay; no unit or handle
# comes nearer than 3 cm to it and nothing of this piece stands in front of it. In the film, which has no such box,
# the bay is a bare stretch of the carcass's front.
def recorder(R):
    f = R['furn']('recorder')
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    M = 'metal'
    blk = lambda a, y0, c, b, y1, d, skip='': R['obox'](M, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    face, proud = z1 - 0.06, z1 - 0.012                     # the carcass's front; the units' fronts; the handles end at z1
    blk(x0, 0.0, z0, x1, h, face, 'y')                      # the carcass
    for a in (x0, x1 - 0.05):                               # a rail down each side of the front
        blk(a, 0.0, face, a + 0.05, h, z1, 'yz')
    lo, hi = 1.25 - 0.22 - 0.03, 1.25 + 0.22 + 0.03         # the bay of the game's box, 3 cm clear of it: 1.00 to 1.50 m
    for u0, u1 in ((0.12, 0.30), (0.315, 0.495), (0.51, 0.69), (0.705, lo - 0.025), (hi, 1.59), (1.605, 1.785), (1.80, 1.93)):
        blk(x0 + 0.07, u0, face, x1 - 0.07, u1, proud, 'z')
        for a in (x0 + 0.10, x1 - 0.115):
            blk(a, u0 + 0.03, proud, a + 0.015, u1 - 0.03, z1, 'z')


def pieces(R):
    desk(R, R['furn']('desk'))
    lockers(R, R['furn']('office_lockers'))
    shelf(R, R['furn']('kettle'))
    recorder(R)
