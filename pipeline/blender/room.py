# Builds one finished room from data/map.json and exports it for the game.
#
#   blender --background --factory-startup --python pipeline/blender/room.py -- --room sculpture
#
# Working space is the game's: x across the building, y up, z = the map's y. Lengths are metres.
# A finished room owns its floor, its ceiling, the inner face of each of its walls and its half of every door
# reveal. The grey-box keeps the other half until the neighbour is finished too.
#
# State, Dec 11: shell only (floor, wall faces with openings and reveals, ceiling with skylight wells, skirting,
# dado rail, cornice), first UV set in metres. Still to come: door surrounds, glazing bars and glass, smooth
# shading on curved mouldings, scanned materials, the second UV set, the light bake, furniture.
import bpy, hashlib, json, math, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
opt = {'room': 'sculpture', 'out': os.path.join(ROOT, 'public', 'rooms')}
for i in range(0, len(argv) - 1, 2):
    opt[argv[i].lstrip('-')] = argv[i + 1]

for ob in list(bpy.data.objects):   # the start-up scene's cube, lamp and camera
    bpy.data.objects.remove(ob, do_unlink=True)

M = json.load(open(os.path.join(ROOT, 'data', 'map.json')))
RID = opt['room']
ROOM = next(r for r in M['rooms'] if r['id'] == RID)
T = M['wall']            # half the thickness of a wall
CEIL = ROOM['ceil']
WELL = 0.9               # depth of a skylight well above the ceiling


def inside(x, z):
    return any(x0 < x < x1 and z0 < z < z1 for x0, z0, x1, z1 in ROOM['rects'])


def runs():
    """Every straight stretch of this room's boundary: o ('h' runs along x, 'v' along z), at, lo, hi,
    side (+1 when the room lies on the larger side of the line), and how each end turns ('in' or 'out')."""
    xs, zs = set(), set()
    for x0, z0, x1, z1 in ROOM['rects']:
        xs.update((x0, x1)); zs.update((z0, z1))
    X, Z = sorted(xs), sorted(zs)
    out = []
    e = 0.01
    for o, lines, cuts in (('h', Z, X), ('v', X, Z)):
        for at in lines:
            cur = None
            for i in range(len(cuts) - 1):
                m = (cuts[i] + cuts[i + 1]) / 2
                a = inside(m, at - e) if o == 'h' else inside(at - e, m)
                b = inside(m, at + e) if o == 'h' else inside(at + e, m)
                if a == b:
                    cur = None
                    continue
                side = 1 if b else -1
                if cur and cur['side'] == side and cur['hi'] == cuts[i]:
                    cur['hi'] = cuts[i + 1]
                else:
                    cur = {'o': o, 'at': at, 'lo': cuts[i], 'hi': cuts[i + 1], 'side': side}
                    out.append(cur)
    for r in out:
        for end, s in (('lo', r['lo'] - e), ('hi', r['hi'] + e)):
            p = (s, r['at'] + r['side'] * e) if r['o'] == 'h' else (r['at'] + r['side'] * e, s)
            r[end + '_turn'] = 'out' if inside(*p) else 'in'
    return out


LIT = ('floor', 'wall', 'trim', 'reveal', 'ceiling', 'well')   # the parts that carry baked light


class Shell:
    """Collects quads by material. Every quad has its own four corners, so a hard edge stays hard.

    For the baked light each quad also belongs to a patch: a flat or unrolled piece whose first UVs (metres) do not
    overlap. A quad is its own patch unless it is added between patch() and done(), which makes one patch of a
    whole wall face, the ceiling, or a moulding run. pack() lays the patches out as the second UV set."""

    def __init__(self):
        self.parts = {}
        self.patches = []      # [material, [first corner index of each quad]]
        self.open = None

    def patch(self):
        self.open = {}

    def done(self):
        self.open = None

    def quad(self, mat, pts, uvs, want):
        a, b, c = pts[0], pts[1], pts[3]
        u = (b[0] - a[0], b[1] - a[1], b[2] - a[2]); v = (c[0] - a[0], c[1] - a[1], c[2] - a[2])
        n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
        if n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0:
            pts, uvs = pts[::-1], uvs[::-1]
        p = self.parts.setdefault(mat, {'v': [], 'uv': [], 'f': []})
        k = len(p['v'])
        p['v'] += pts; p['uv'] += uvs; p['f'].append((k, k + 1, k + 2, k + 3))
        if self.open is None:
            self.patches.append([mat, [k]])
        elif mat in self.open:
            self.open[mat][1].append(k)
        else:
            self.open[mat] = [mat, [k]]
            self.patches.append(self.open[mat])

    def pack(self, size=1024, pad=2, most=64.0):
        """The second UV set: every patch of a lit part gets its own rectangle in one square sheet, all at the same
        number of texels a metre (the most that fits, up to `most`). size and pad are in texels of the smallest
        sheet that will be baked; a larger bake keeps the same layout. Returns the facts of the layout."""
        boxes = []
        for mat, ks in self.patches:
            if mat not in LIT:
                continue
            uv = self.parts[mat]['uv']
            us = [uv[k + i][0] for k in ks for i in range(4)]; vs = [uv[k + i][1] for k in ks for i in range(4)]
            w, h = max(us) - min(us), max(vs) - min(vs)
            boxes.append({'mat': mat, 'ks': ks, 'u0': min(us), 'v0': min(vs), 'w': w, 'h': h, 'turn': h > w})
        boxes.sort(key=lambda b: (-max(b['w'], b['h']), -min(b['w'], b['h']), b['mat'], b['ks'][0]))

        def lay(d):
            # skyline packing: each patch goes where its top edge ends lowest, lying or standing
            sky = [[0, 0, size]]                                         # [x, height so far, width], left to right
            for b in boxes:
                lw, lh = max(b['w'], b['h']), min(b['w'], b['h'])
                long_px, short_px = max(2, math.ceil(lw * d)) + 2 * pad, max(2, math.ceil(lh * d)) + 2 * pad
                best = None
                for stand, (pw, ph) in ((False, (long_px, short_px)), (True, (short_px, long_px))):
                    for i in range(len(sky)):
                        x = sky[i][0]
                        if x + pw > size:
                            break
                        y, j, left = 0, i, pw
                        while left > 0:
                            y = max(y, sky[j][1]); left -= sky[j][2]; j += 1
                        if y + ph <= size and (best is None or (y + ph, x) < best[0]):
                            best = ((y + ph, x), x, y, pw, ph, stand)
                if best is None:
                    return False
                _, x, y, pw, ph, stand = best
                b['px'], b['stand'] = (x, y, pw, ph), stand
                # raise the skyline under the new patch
                out, x1, put = [], x + pw, False
                for sx, sy, sw in sky:
                    e = sx + sw
                    if e <= x or sx >= x1:
                        out.append([sx, sy, sw])
                        continue
                    if sx < x:
                        out.append([sx, sy, x - sx])
                    if not put:
                        out.append([x, y + ph, pw]); put = True
                    if e > x1:
                        out.append([x1, sy, e - x1])
                sky = out
            return True

        lo, hi = 1.0, most
        if not lay(lo):
            raise RuntimeError('the baked-light sheet is too small for this room')
        if lay(hi):
            lo = hi
        else:
            for _ in range(24):
                mid = (lo + hi) / 2
                if lay(mid):
                    lo = mid
                else:
                    hi = mid
            lay(lo)
        # no two patches may share a texel, and none may leave the sheet
        for i, b in enumerate(boxes):
            x, y, pw, ph = b['px']
            if x < 0 or y < 0 or x + pw > size or y + ph > size:
                raise RuntimeError('a patch of the baked-light sheet lies outside it')
            for c in boxes[:i]:
                cx, cy, cw, ch = c['px']
                if x < cx + cw and cx < x + pw and y < cy + ch and cy < y + ph:
                    raise RuntimeError('two patches of the baked-light sheet overlap')
        self.layout = [(b['mat'],) + b['px'] for b in boxes]
        used = 0
        for part in self.parts.values():
            part['lm'] = [(0.0, 0.0)] * len(part['v'])
        for b in boxes:
            x, y, pw, ph = b['px']
            iw, ih = pw - 2 * pad, ph - 2 * pad
            used += iw * ih
            part = self.parts[b['mat']]
            # the patch's own u runs across the sheet unless it was turned: turned when its long side is its v
            # and it lies, or its long side is its u and it stands
            turned = b['turn'] != b['stand']
            for k in b['ks']:
                for i in range(4):
                    u, v = part['uv'][k + i][0] - b['u0'], part['uv'][k + i][1] - b['v0']
                    fu, fv = (u / b['w'] if b['w'] > 0 else 0), (v / b['h'] if b['h'] > 0 else 0)
                    a, c = (fv, fu) if turned else (fu, fv)
                    part['lm'][k + i] = ((x + pad + a * iw) / size, (y + pad + c * ih) / size)
        return {'size': size, 'pad': pad, 'texels_per_m': round(lo, 2), 'patches': len(boxes), 'filled': round(used / (size * size), 3)}


    def box(self, mat, x0, y0, z0, x1, y1, z1, skip=''):
        """An axis-aligned block. skip: letters of faces to leave out, from 'x', 'X', 'y', 'Y', 'z', 'Z' (capital = the far side)."""
        dx, dy, dz = x1 - x0, y1 - y0, z1 - z0
        faces = {
            'x': ([(x0, y0, z0), (x0, y0, z1), (x0, y1, z1), (x0, y1, z0)], [(0, 0), (dz, 0), (dz, dy), (0, dy)], (-1, 0, 0)),
            'X': ([(x1, y0, z0), (x1, y0, z1), (x1, y1, z1), (x1, y1, z0)], [(0, 0), (dz, 0), (dz, dy), (0, dy)], (1, 0, 0)),
            'y': ([(x0, y0, z0), (x1, y0, z0), (x1, y0, z1), (x0, y0, z1)], [(0, 0), (dx, 0), (dx, dz), (0, dz)], (0, -1, 0)),
            'Y': ([(x0, y1, z0), (x1, y1, z0), (x1, y1, z1), (x0, y1, z1)], [(0, 0), (dx, 0), (dx, dz), (0, dz)], (0, 1, 0)),
            'z': ([(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0)], [(0, 0), (dx, 0), (dx, dy), (0, dy)], (0, 0, -1)),
            'Z': ([(x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)], [(0, 0), (dx, 0), (dx, dy), (0, dy)], (0, 0, 1)),
        }
        for k, (pts, uvs, want) in faces.items():
            if k not in skip:
                self.quad(mat, pts, uvs, want)


S = Shell()


def P(r, s, d, h):
    """A point on run r: s along it, d out from the wall face into the room, h up."""
    w = r['at'] + r['side'] * (T + d)
    return (s, h, w) if r['o'] == 'h' else (w, h, s)


def N(r, d=1.0, h=0.0, s=0.0):
    """A direction on run r: d into the room, h up, s along."""
    return (s, h, r['side'] * d) if r['o'] == 'h' else (r['side'] * d, h, s)


def ends(r, d=0.0):
    """Where a strip that stands d out from the wall face starts and stops, mitred into the corners."""
    lo = r['lo'] + (T + d if r['lo_turn'] == 'in' else -(T + d))
    hi = r['hi'] - (T + d if r['hi_turn'] == 'in' else -(T + d))
    return lo, hi


def openings(r):
    ops = []
    for d in M['doors']:
        if d['wall'] != r['o'] or abs((d['y'] if r['o'] == 'h' else d['x']) - r['at']) > 1e-6:
            continue
        c = d['x'] if r['o'] == 'h' else d['y']
        if r['lo'] < c < r['hi']:
            ops.append({'a': c - d['w'] / 2, 'b': c + d['w'] / 2, 'head': M['arch_h'] if d['kind'] == 'arch' else M['door_h'], 'd': d})
    return sorted(ops, key=lambda o: o['a'])


def wall_face(r, mat='wall'):
    lo, hi = ends(r)
    cur = lo
    def piece(s0, s1, h0, h1):
        if s1 - s0 < 1e-6 or h1 - h0 < 1e-6:
            return
        S.quad(mat, [P(r, s0, 0, h0), P(r, s1, 0, h0), P(r, s1, 0, h1), P(r, s0, 0, h1)], [(s0, h0), (s1, h0), (s1, h1), (s0, h1)], N(r))
    S.patch()      # the whole face of this run is one patch of the baked light; the reveals are their own
    for o in openings(r):
        piece(cur, o['a'], 0, CEIL)
        piece(o['a'], o['b'], o['head'], CEIL)
        cur = o['b']
    piece(cur, hi, 0, CEIL)
    S.done()
    for o in openings(r):
        # this room's half of the reveal: two jambs and the soffit, from the wall face back to the middle of the wall
        for s, sign in ((o['a'], 1), (o['b'], -1)):
            S.quad('reveal', [P(r, s, -T, 0), P(r, s, 0, 0), P(r, s, 0, o['head']), P(r, s, -T, o['head'])], [(0, 0), (T, 0), (T, o['head']), (0, o['head'])], N(r, 0, 0, sign))
        S.quad('reveal', [P(r, o['a'], -T, o['head']), P(r, o['b'], -T, o['head']), P(r, o['b'], 0, o['head']), P(r, o['a'], 0, o['head'])], [(o['a'], 0), (o['b'], 0), (o['b'], T), (o['a'], T)], N(r, 0, -1))


def strip(r, mat, profile, s0=None, s1=None, cap0=False, cap1=False):
    """Runs a moulding along run r. profile: (out, height) points from the bottom up, the room on the +out side.
    Ends left as None are mitred into the room's corners; given ends are cut square (and closed when capped)."""
    run = 0.0
    S.patch()      # the unrolled run is one patch of the baked light
    for (d0, h0), (d1, h1) in zip(profile, profile[1:]):
        a0, b0 = (s0, s0) if s0 is not None else (ends(r, d0)[0], ends(r, d1)[0])
        a1, b1 = (s1, s1) if s1 is not None else (ends(r, d0)[1], ends(r, d1)[1])
        ln = math.hypot(d1 - d0, h1 - h0)
        want = N(r, h1 - h0, -(d1 - d0))
        if ln < 1e-9 or a1 - a0 < 1e-6:
            continue
        S.quad(mat, [P(r, a0, d0, h0), P(r, a1, d0, h0), P(r, b1, d1, h1), P(r, b0, d1, h1)], [(a0, run), (a1, run), (b1, run + ln), (b0, run + ln)], want)
        run += ln
    S.done()
    for s, on, sign in ((s0, cap0, -1), (s1, cap1, 1)):
        if s is None or not on:
            continue
        # close the cut end with a fan of quads back to the wall face
        for (d0, h0), (d1, h1) in zip(profile, profile[1:]):
            if abs(h1 - h0) < 1e-9:
                continue
            S.quad(mat, [P(r, s, 0, h0), P(r, s, d0, h0), P(r, s, d1, h1), P(r, s, 0, h1)], [(0, h0), (d0, h0), (d1, h1), (0, h1)], N(r, 0, 0, sign))


def skirting():
    return [(0.06, 0.0), (0.06, 0.26), (0.045, 0.30), (0.02, 0.32), (0.0, 0.34)]


def dado():
    return [(0.0, 0.98), (0.03, 1.0), (0.045, 1.03), (0.045, 1.07), (0.02, 1.09), (0.0, 1.11)]


def cornice(top):
    p = [(0.0, top - 0.58), (0.03, top - 0.55), (0.03, top - 0.48), (0.06, top - 0.45)]
    for k in range(1, 9):   # the cove
        a = math.radians(90 * k / 8)
        p.append((0.30 - 0.24 * math.cos(a), top - 0.45 + 0.31 * math.sin(a)))
    return p + [(0.30, top - 0.12), (0.34, top - 0.10), (0.34, top - 0.05), (0.40, top - 0.03), (0.40, top)]


SURROUND = 0.28   # width kept clear beside an opening for its surround

for r in runs():
    wall_face(r)
    strip(r, 'trim', cornice(CEIL))
    cuts = [(o['a'] - SURROUND, o['b'] + SURROUND) for o in openings(r)]
    for prof in (skirting(), dado()):
        if not cuts:
            strip(r, 'trim', prof)
            continue
        strip(r, 'trim', prof, None, cuts[0][0], False, True)
        for (a0, b0), (a1, b1) in zip(cuts, cuts[1:]):
            strip(r, 'trim', prof, b0, a1, True, True)
        strip(r, 'trim', prof, cuts[-1][1], None, True, False)

def roof_openings(rid):
    return [m for m in M['moon'] if m['room'] == rid and (m['name'] == 'Skylight' or 'roof' in m['name'])]


def floor_and_ceiling(holes):
    """The floor and the ceiling, each as a grid of quads that share their corners (no edge ends in the middle of
    another, so no pinholes). Both stop at the wall faces: nothing lies inside a wall, where the light bake would
    find either pitch dark or open sky. Only the floor carries on through a doorway, to the middle of the wall.
    The ceiling is also left open at the roof openings."""
    rs = runs()

    def walls_at(x, z):
        """The runs whose wall the point (x, z) of the plan stands in, each with the point's place along it."""
        for r in rs:
            s, w = (x, z) if r['o'] == 'h' else (z, x)
            d = (w - r['at']) * r['side']
            lo = r['lo'] - (T if r['lo_turn'] == 'out' else 0)
            hi = r['hi'] + (T if r['hi_turn'] == 'out' else 0)
            if 0 < d < T and lo < s < hi:
                yield r, s

    def lines(doors):
        xs, zs = set(), set()
        for r in rs:
            across, along = (zs, xs) if r['o'] == 'h' else (xs, zs)
            across.add(r['at'] + r['side'] * T)
            if r['lo_turn'] == 'out':
                along.add(r['lo'] - T)
            if r['hi_turn'] == 'out':
                along.add(r['hi'] + T)
            if doors:
                for o in openings(r):
                    along.update((o['a'], o['b']))
        return xs, zs

    def grid(mat, y, want, xs, zs, keep):
        for x0, z0, x1, z1 in ROOM['rects']:
            gx = sorted({x0, x1, *[v for v in xs if x0 < v < x1]})
            gz = sorted({z0, z1, *[v for v in zs if z0 < v < z1]})
            S.patch()
            for i in range(len(gx) - 1):
                for j in range(len(gz) - 1):
                    if keep((gx[i] + gx[i + 1]) / 2, (gz[j] + gz[j + 1]) / 2):
                        a, b, c, d = gx[i], gx[i + 1], gz[j], gz[j + 1]
                        S.quad(mat, [(a, y, c), (b, y, c), (b, y, d), (a, y, d)], [(a, c), (b, c), (b, d), (a, d)], want)
            S.done()

    xs, zs = lines(True)
    grid('floor', 0, (0, 1, 0), xs, zs,
         lambda x, z: all(any(o['a'] < s < o['b'] for o in openings(r)) for r, s in walls_at(x, z)))
    xs, zs = lines(False)
    xs.update(v for h in holes for v in (h['x0'], h['x1']))
    zs.update(v for h in holes for v in (h['y0'], h['y1']))
    grid('ceiling', CEIL, (0, -1, 0), xs, zs,
         lambda x, z: not any(True for _ in walls_at(x, z)) and not any(h['x0'] < x < h['x1'] and h['y0'] < z < h['y1'] for h in holes))


holes = roof_openings(RID)
floor_and_ceiling(holes)
for h in holes:
    a, b, c, d = h['x0'], h['x1'], h['y0'], h['y1']
    top = CEIL + WELL
    for p0, p1, want in (((a, c), (b, c), (0, 0, 1)), ((b, c), (b, d), (-1, 0, 0)), ((b, d), (a, d), (0, 0, -1)), ((a, d), (a, c), (1, 0, 0))):
        ln = math.hypot(p1[0] - p0[0], p1[1] - p0[1])
        S.quad('well', [(p0[0], CEIL, p0[1]), (p1[0], CEIL, p1[1]), (p1[0], top, p1[1]), (p0[0], top, p0[1])], [(0, 0), (ln, 0), (ln, WELL), (0, WELL)], want)

# the glazing at the top of each well: an iron frame, heavier bars across the short way, lighter bars between.
# The bars are real, so the moon throws their grid on the floor.
PANE = 0.58
for h in holes:
    a, b, c, d = h['x0'], h['x1'], h['y0'], h['y1']
    top = CEIL + WELL
    S.box('iron', a, top - 0.14, c, b, top, c + 0.09, 'Yz')
    S.box('iron', a, top - 0.14, d - 0.09, b, top, d, 'YZ')
    S.box('iron', a, top - 0.14, c + 0.09, a + 0.09, top, d - 0.09, 'YxzZ')
    S.box('iron', b - 0.09, top - 0.14, c + 0.09, b, top, d - 0.09, 'YXzZ')
    long_x = (b - a) >= (d - c)
    u0, u1, v0, v1 = (a, b, c, d) if long_x else (c, d, a, b)     # u runs the long way
    nu, nv = max(2, round((u1 - u0) / PANE)), max(2, round((v1 - v0) / PANE))
    for k in range(1, nu):          # bars across the short way; every third one is a heavy rib
        u = u0 + (u1 - u0) * k / nu
        w, t = (0.045, 0.16) if k % 3 == 0 else (0.02, 0.07)
        if long_x:
            S.box('iron', u - w, top - t, c + 0.09, u + w, top, d - 0.09, 'YzZ')
        else:
            S.box('iron', a + 0.09, top - t, u - w, b - 0.09, top, u + w, 'YxX')
    for k in range(1, nv):          # light bars the long way
        v = v0 + (v1 - v0) * k / nv
        if long_x:
            S.box('iron', a + 0.09, top - 0.06, v - 0.018, b - 0.09, top, v + 0.018, 'YxX')
        else:
            S.box('iron', v - 0.018, top - 0.06, c + 0.09, v + 0.018, top, d - 0.09, 'YzZ')
    S.quad('glass', [(a, top - 0.02, c), (b, top - 0.02, c), (b, top - 0.02, d), (a, top - 0.02, d)], [(a, c), (b, c), (b, d), (a, d)], (0, -1, 0))

# the night sky seen through the glass: one plain sheet above the room, wide enough for the flattest view up a well.
# It casts no shadow in the game and ends the air above the roof.
if holes:
    x0 = min(r[0] for r in ROOM['rects']) - 14; z0 = min(r[1] for r in ROOM['rects']) - 14
    x1 = max(r[2] for r in ROOM['rects']) + 14; z1 = max(r[3] for r in ROOM['rects']) + 14
    y = CEIL + WELL + 2.5
    S.quad('sky', [(x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1)], [(0, 0), (1, 0), (1, 1), (0, 1)], (0, -1, 0))

# the second UV set, for the baked light
LAYOUT = S.pack(int(opt.get('sheet', 1024)), int(opt.get('pad', 2)))

# --layout out.png: a picture of that layout, one colour per part (a check of the build)
if opt.get('layout'):
    n = LAYOUT['size']
    tint = {'floor': (0.35, 0.45, 0.75), 'wall': (0.85, 0.75, 0.5), 'trim': (0.9, 0.9, 0.85), 'reveal': (0.8, 0.5, 0.3), 'ceiling': (0.5, 0.5, 0.55), 'well': (0.4, 0.7, 0.6)}
    px = [0.04, 0.04, 0.05, 1.0] * (n * n)
    for mat, x, y, pw, ph in S.layout:
        c = tint[mat]
        for yy in range(y + LAYOUT['pad'], y + ph - LAYOUT['pad']):
            row = yy * n
            for xx in range(x + LAYOUT['pad'], x + pw - LAYOUT['pad']):
                k = (row + xx) * 4
                px[k], px[k + 1], px[k + 2] = c
    img = bpy.data.images.new('layout', n, n)
    img.pixels.foreach_set(px)
    img.filepath_raw = os.path.abspath(opt['layout'])
    img.file_format = 'PNG'
    img.save()

# into Blender (x, y up, z) -> (x, -z, y), one object per material
COLOUR = {'floor': (0.30, 0.28, 0.25, 1), 'wall': (0.62, 0.58, 0.50, 1), 'trim': (0.70, 0.67, 0.60, 1), 'ceiling': (0.66, 0.63, 0.57, 1), 'reveal': (0.55, 0.52, 0.46, 1), 'well': (0.60, 0.58, 0.54, 1), 'iron': (0.05, 0.05, 0.05, 1), 'glass': (0.6, 0.7, 0.8, 1), 'sky': (0.05, 0.07, 0.12, 1)}
report = {'room': RID, 'parts': {}, 'light_sheet': LAYOUT}
for name, p in sorted(S.parts.items()):
    me = bpy.data.meshes.new(f'{RID}_{name}')
    me.from_pydata([(x, -z, y) for x, y, z in p['v']], [], p['f'])
    uv = me.uv_layers.new(name='UVMap')
    flat = []
    for lp in me.loops:
        flat += p['uv'][lp.vertex_index]
    uv.data.foreach_set('uv', flat)
    if name in LIT:
        lm = me.uv_layers.new(name='LM')
        flat = []
        for lp in me.loops:
            flat += p['lm'][lp.vertex_index]
        lm.data.foreach_set('uv', flat)
    me.validate(); me.update()
    mat = bpy.data.materials.new(f'{RID}_{name}')
    mat.use_nodes = True
    mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = COLOUR.get(name, (0.5, 0.5, 0.5, 1))
    me.materials.append(mat)
    ob = bpy.data.objects.new(f'{RID}_{name}', me)
    bpy.context.scene.collection.objects.link(ob)
    report['parts'][name] = {'quads': len(p['f']), 'corners': len(p['v'])}

os.makedirs(opt['out'], exist_ok=True)
path = os.path.join(opt['out'], f'{RID}.glb')
bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True, export_texcoords=True, export_normals=True, export_materials='EXPORT')
report['file'] = os.path.relpath(path, ROOT)
report['bytes'] = os.path.getsize(path)
report['sha256'] = hashlib.sha256(open(path, 'rb').read()).hexdigest()
# the game reads data/rooms.json to know which rooms are finished and where their files are
if os.path.abspath(opt['out']) == os.path.join(ROOT, 'public', 'rooms'):
    index_path = os.path.join(ROOT, 'data', 'rooms.json')
    index = json.load(open(index_path)) if os.path.exists(index_path) else {}
    was = index.get(RID, {})
    index[RID] = {'file': f'rooms/{RID}.glb', 'bytes': report['bytes'], 'sha256': report['sha256'], 'parts': sorted(S.parts)}
    if was.get('light', {}).get('room_sha256') == report['sha256']:     # the baked light still fits this file
        index[RID]['light'] = was['light']
    json.dump(index, open(index_path, 'w'), indent=1, sort_keys=True)
report['runs'] = [{k: r[k] for k in ('o', 'at', 'lo', 'hi', 'side', 'lo_turn', 'hi_turn')} for r in runs()]
print('ROOM ' + json.dumps(report))

# --preview out.png: a quick look at the shapes under one plain lamp (a check of the build, never a look)
if opt.get('preview'):
    from mathutils import Vector
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = int(opt.get('samples', 24))
    sc.cycles.use_denoising = True
    sc.render.resolution_x, sc.render.resolution_y = int(opt.get('w', 960)), int(opt.get('h', 540))
    sc.render.image_settings.file_format = 'PNG'
    sc.view_settings.view_transform = 'Standard'
    eye = [float(v) for v in opt.get('eye', '17.6,1.65,37.3').split(',')]
    aim = [float(v) for v in opt.get('aim', '6,2.6,33').split(',')]
    cam = bpy.data.cameras.new('cam')
    cam.lens_unit = 'FOV'
    cam.angle = math.radians(float(opt.get('fov', 80)))
    co = bpy.data.objects.new('cam', cam)
    co.location = (eye[0], -eye[2], eye[1])
    co.rotation_euler = (Vector((aim[0] - eye[0], -(aim[2] - eye[2]), aim[1] - eye[1]))).to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(co)
    sc.camera = co
    x0, z0, x1, z1 = ROOM['rects'][0]
    for i, (fx, fz, watts) in enumerate(((0.5, 0.5, 900), (0.85, 0.8, 500))):
        lamp = bpy.data.lights.new(f'lamp{i}', 'POINT')
        lamp.energy = watts
        lamp.shadow_soft_size = 0.3
        lo = bpy.data.objects.new(f'lamp{i}', lamp)
        lo.location = (x0 + (x1 - x0) * fx, -(z0 + (z1 - z0) * fz), CEIL * 0.55)
        sc.collection.objects.link(lo)
    sc.world = bpy.data.worlds.new('w')
    sc.world.use_nodes = True
    sc.world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.25, 0.35, 0.6, 1)
    sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.6
    for ob in bpy.data.objects:
        if ob.name.endswith('_glass') or ob.name.endswith('_sky'):
            ob.hide_render = True
    sc.render.filepath = os.path.abspath(opt['preview'])
    bpy.ops.render.render(write_still=True)
    print('PREVIEW ' + sc.render.filepath)


# ---------------------------------------------------------------------------------------------------------------
# --bake N [--bake-samples 64]: the light that does not move, baked into the second UV set, N x N texels.
#   Set one = the moon's bounce + the night sky through the roof openings (+ the room's small lamps, once it has any).
# The moon's direct light is not in it: the game draws that live, so a creature crossing a moon patch casts a shadow.
# The whole building stands around the room as bare faces, so light arrives through the same openings as in the game.
# MEASURED Dec 11 (Blender 4.5.3): a diffuse bake without colour gives irradiance / pi. A sun of strength 1 straight
# down gives 0.3183; a white sky of strength 1 gives 1.0. The game multiplies by pi.
if opt.get('bake'):
    import time
    import numpy as np
    from mathutils import Vector
    LOOK = json.load(open(os.path.join(ROOT, 'config', 'showcase.json')))['look']
    MATS = json.load(open(os.path.join(ROOT, 'data', 'materials.json')))
    n = int(opt['bake'])
    sc = bpy.context.scene
    for ob in list(bpy.data.objects):          # the export's objects are rebuilt below as one target and its blockers
        bpy.data.objects.remove(ob, do_unlink=True)

    def lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    def colour(hexa, gain=1.0):
        return tuple(lin(int(hexa[i:i + 2], 16) / 255) * gain for i in (1, 3, 5))

    def bare_building():
        """Every other room as bare faces: walls with their door openings, floor, ceiling with its roof openings."""
        global ROOM, RID, CEIL, S
        keep = (ROOM, RID, CEIL, S)
        S = Shell()
        try:
            for room in M['rooms']:
                if room['id'] == keep[1]:
                    continue
                ROOM, RID, CEIL = room, room['id'], room['ceil']
                for r in runs():
                    wall_face(r)
                floor_and_ceiling(roof_openings(RID))
            return S
        finally:
            ROOM, RID, CEIL, S = keep

    def join(name, shell, parts, lit):
        v, f, uv, lm, slot = [], [], [], [], []
        for i, part in enumerate(parts):
            q = shell.parts[part]
            k0 = len(v)
            v += [(x, -z, y) for x, y, z in q['v']]
            f += [tuple(k + k0 for k in face) for face in q['f']]
            uv += q['uv']; slot += [i] * len(q['f'])
            if lit:
                lm += q['lm']
        me = bpy.data.meshes.new(name)
        me.from_pydata(v, [], f)
        a = me.uv_layers.new(name='UVMap')
        a.data.foreach_set('uv', [c for lp in me.loops for c in uv[lp.vertex_index]])
        if lit:
            b = me.uv_layers.new(name='LM')
            b.data.foreach_set('uv', [c for lp in me.loops for c in lm[lp.vertex_index]])
            me.uv_layers.active = b
        me.polygons.foreach_set('material_index', slot)
        me.update()
        ob = bpy.data.objects.new(name, me)
        sc.collection.objects.link(ob)
        return ob

    def plain(name, rgb):
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        bsdf = mat.node_tree.nodes['Principled BSDF']
        bsdf.inputs['Base Color'].default_value = (*rgb, 1)
        bsdf.inputs['Roughness'].default_value = 1.0
        bsdf.inputs['Specular IOR Level'].default_value = 0.0
        return mat

    sheet = bpy.data.images.new('sheet', n, n, alpha=False, float_buffer=True)
    lit_parts = [k for k in LIT if k in S.parts]
    target = join('target', S, lit_parts, True)
    for part in lit_parts:
        spec = MATS['rooms'].get(RID, {}).get(part)
        mat = plain(f'lit_{part}', (0.5, 0.5, 0.5))
        nt = mat.node_tree
        if spec:        # the scanned colour, so the bounce carries the surface's own tint
            tex = nt.nodes.new('ShaderNodeTexImage')
            tex.image = bpy.data.images.load(os.path.join(ROOT, 'public', 'tex', spec['tex'], 'diff_1k.jpg'))
            uvn = nt.nodes.new('ShaderNodeUVMap'); uvn.uv_map = 'UVMap'
            mp = nt.nodes.new('ShaderNodeMapping')
            k = 1 / MATS['textures'][spec['tex']]['size']
            mp.inputs['Scale'].default_value = (k, k, 1)
            mul = nt.nodes.new('ShaderNodeMixRGB'); mul.blend_type = 'MULTIPLY'; mul.inputs['Fac'].default_value = 1.0
            mul.inputs['Color2'].default_value = (*colour(spec.get('tint', '#ffffff'), spec.get('gain', 1.0)), 1)
            nt.links.new(uvn.outputs['UV'], mp.inputs['Vector']); nt.links.new(mp.outputs['Vector'], tex.inputs['Vector'])
            nt.links.new(tex.outputs['Color'], mul.inputs['Color1'])
            nt.links.new(mul.outputs['Color'], nt.nodes['Principled BSDF'].inputs['Base Color'])
        node = nt.nodes.new('ShaderNodeTexImage')
        node.image = sheet
        for other in nt.nodes:
            other.select = False
        node.select = True
        nt.nodes.active = node
        target.data.materials.append(mat)

    blockers = 0
    if 'iron' in S.parts:
        join('iron', S, ['iron'], False).data.materials.append(plain('iron', (0.02, 0.022, 0.02))); blockers += 1
    rest = bare_building()
    join('building', rest, sorted(rest.parts), False).data.materials.append(plain('building', (0.42, 0.40, 0.36))); blockers += 1
    # the room's furniture as plain blocks at true size, until the built pieces replace them
    block = Shell()
    for f in M['furn']:
        if f['room'] == RID and f['shape'] == 'rect':
            block.box('block', f['x0'], 0, f['y0'], f['x1'], f['h'], f['y1'], 'y')
    if block.parts:
        join('furniture', block, ['block'], False).data.materials.append(plain('furniture', (0.45, 0.43, 0.40))); blockers += 1

    world = bpy.data.worlds.new('night')
    world.use_nodes = True
    sc.world = world
    bg = world.node_tree.nodes['Background']
    sky = LOOK['sky']
    bg.inputs['Color'].default_value = (*sky['radiance'], 1)
    lamp = bpy.data.lights.new('moon', 'SUN')
    lamp.energy = LOOK['moon']['lux']
    lamp.color = colour(LOOK['moon']['color'])
    lamp.angle = 0.02
    moon = bpy.data.objects.new('moon', lamp)
    dx, dy, dz = LOOK['moon']['dir']
    moon.rotation_euler = Vector((dx, -dz, dy)).to_track_quat('-Z', 'Y').to_euler()
    sc.collection.objects.link(moon)

    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.samples = int(opt.get('bake-samples', 64))
    sc.cycles.use_denoising = True
    sc.cycles.max_bounces = 8
    sc.cycles.diffuse_bounces = 6
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    for ob in bpy.data.objects:
        ob.select_set(False)
    target.select_set(True)
    bpy.context.view_layer.objects.active = target
    margin = max(1, LAYOUT['pad'] * n // LAYOUT['size'])

    def bake(passes, with_moon, sky_level):
        moon.hide_render = not with_moon
        bg.inputs['Strength'].default_value = sky_level
        t = time.time()
        bpy.ops.object.bake(type='DIFFUSE', pass_filter=passes, margin=margin, margin_type='EXTEND', use_clear=True)
        px = np.empty(n * n * 4, dtype=np.float32)
        sheet.pixels.foreach_get(px)
        return px.reshape(n, n, 4)[..., :3].copy(), round(time.time() - t, 1)

    bounce, t_bounce = bake({'INDIRECT'}, True, 0.0)
    skylight, t_sky = bake({'DIRECT', 'INDIRECT'}, False, sky['bake'])
    one = bounce + skylight

    def save(name, rgb):
        img = bpy.data.images.new(name, n, n, alpha=False, float_buffer=True)
        img.pixels.foreach_set(np.concatenate([rgb, np.ones((n, n, 1), dtype=np.float32)], axis=2).ravel())
        st = sc.render.image_settings
        st.file_format = 'OPEN_EXR'; st.color_mode = 'RGB'; st.color_depth = '16'; st.exr_codec = 'ZIP'
        out = os.path.join(opt['out'], f'{RID}_{name}.exr')
        img.save_render(out, scene=sc)
        return out

    path1 = save('light1', one)
    # which texels belong to a patch (for the report only)
    inside_px = np.zeros((n, n), dtype=bool)
    k = n / LAYOUT['size']
    for _, x, y, pw, ph in S.layout:
        inside_px[int((y + LAYOUT['pad']) * k):int((y + ph - LAYOUT['pad']) * k), int((x + LAYOUT['pad']) * k):int((x + pw - LAYOUT['pad']) * k)] = True
    def facts(a):
        lum = (a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722)[inside_px]
        return {'mean': round(float(lum.mean()), 5), 'p05': round(float(np.percentile(lum, 5)), 5), 'p50': round(float(np.percentile(lum, 50)), 5), 'p95': round(float(np.percentile(lum, 95)), 5), 'max': round(float(lum.max()), 5)}
    light = {
        'one': f'rooms/{RID}_light1.exr', 'size': n, 'samples': sc.cycles.samples, 'room_sha256': report['sha256'],
        'bytes': os.path.getsize(path1), 'sha256': hashlib.sha256(open(path1, 'rb').read()).hexdigest(),
    }
    print('BAKE ' + json.dumps({'room': RID, 'size': n, 'samples': sc.cycles.samples, 'blockers': blockers, 'seconds': {'moon_bounce': t_bounce, 'sky': t_sky},
                                'moon_bounce': facts(bounce), 'sky': facts(skylight), 'one': facts(one), 'file': os.path.relpath(path1, ROOT), 'bytes': light['bytes']}))
    if os.path.abspath(opt['out']) == os.path.join(ROOT, 'public', 'rooms'):
        index_path = os.path.join(ROOT, 'data', 'rooms.json')
        index = json.load(open(index_path))
        index[RID]['light'] = light
        json.dump(index, open(index_path, 'w'), indent=1, sort_keys=True)
    # --bake-look out.png: the sheet as a picture, brightened, to look over (a check, never used by the game)
    if opt.get('bake-look'):
        gain = float(opt.get('bake-gain', 12))
        v = np.clip(one * gain, 0, 1) ** (1 / 2.2)
        img = bpy.data.images.new('look', n, n, alpha=False)
        img.colorspace_settings.name = 'Non-Color'
        img.pixels.foreach_set(np.concatenate([v, np.ones((n, n, 1), dtype=np.float32)], axis=2).ravel())
        img.filepath_raw = os.path.abspath(opt['bake-look'])
        img.file_format = 'PNG'
        img.save()

