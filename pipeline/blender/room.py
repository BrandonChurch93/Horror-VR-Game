# Builds one finished room from data/map.json and exports it for the game.
#
#   blender --background --factory-startup --python pipeline/blender/room.py -- --room sculpture
#   blender --background --factory-startup --python pipeline/blender/room.py -- --room sculpture --props 1
#       (the second builds only the room's loose props: one model file each in public/props/, listed in data/props.json)
#   blender --background --factory-startup --python pipeline/blender/room.py -- --loose 1
#       (the loose shapes that belong to no room, pipeline/blender/loose.py: the same files and the same list; no --room)
#   blender --background --factory-startup --python pipeline/blender/room.py -- --room sculpture --bake 1024 --wear 2048
#       (with the baked light and the wear sheet; --wear alone makes only the wear sheet and keeps the baked light)
#
# Working space is the game's: x across the building, y up, z = the map's y. Lengths are metres.
# A finished room owns its floor, its ceiling, the inner face of each of its walls and its half of every door
# reveal. The grey-box keeps the other half until the neighbour is finished too.
#
# State, Dec 11: the shell (floor, wall faces with openings and reveals, ceiling with skylight wells and glazing,
# skirting, dado rail, cornice with a smooth cove), door surrounds, framed wall panels, the stone pedestals (furniture
# that never moves is built here as a lit part of the room; its ids go to data/rooms.json as `built`), two UV sets,
# the light bake, the fixed furniture and wall fittings, the loose props, the wear sheet. Still to come: lamps, bevels.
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


def recipe(extra=''):
    """How a file of this builder is made again: written beside its hash in data/rooms.json and data/props.json."""
    own = os.path.join(ROOT, 'pipeline', 'blender', 'rooms', RID + '.py')
    return {'tool': 'Blender ' + bpy.app.version_string,
            'command': 'blender --background --factory-startup --python pipeline/blender/room.py -- --room ' + RID + extra,
            'inputs': ['pipeline/blender/room.py', 'data/map.json'] + ([f'pipeline/blender/rooms/{RID}.py', 'data/materials.json', 'config/showcase.json'] if os.path.exists(own) else [])}


def recipe_for(entry):
    """The command that makes a room's file again, with its baked light and its wear sheet when the entry holds them."""
    lit, wr = entry.get('light'), entry.get('wear')
    extra = f" --bake {lit['size']} --bake-samples {lit['samples']}" if lit and 'air' in entry else ''
    if entry.get('sheet'):          # a rough room built with a sheet that is not the usual 512
        extra = f" --sheet {entry['sheet']}" + extra
    if wr:
        extra += f" --wear {wr['size']} --wear-samples {wr['samples']} --wear-reach {wr['reach']} --wear-wide {wr.get('wide', 0.06)}"
    return recipe(extra)


ROOM = next(r for r in M['rooms'] if r['id'] == RID)
T = M['wall']            # half the thickness of a wall
CEIL = ROOM['ceil']
WELL = 0.9               # depth of a skylight well above the ceiling

# A room's own file, pipeline/blender/rooms/<room>.py, says what this builder makes of the room. What it may set:
#   ROUGH = True       the rough pass. The shell and the map's furniture as plain solids of the grey-box's size, in at
#                      most four surfaces (one mesh each: plaster, floor, wood, metal) that wear the court's scans
#                      (data/materials.json, "rough"), with the baked light and the air, and no wear sheet. What the
#                      build wrote goes to data/rooms/<room>.json and the light to <room>_light.exr, <room>_air.exr.
#   MOULDINGS = (...)  which of 'skirting', 'dado', 'cornice', 'surround', 'panels' the walls carry
#   SURFACES = {...}   which rough surface (data/materials.json, "rough") a part wears when it is not the usual one:
#                      {'wood': 'boards'} for a room of crates. The floor's follows the map's floor type.
#   PARTS = {...}      a part that joins another in this room, so that the two are one mesh and one draw call
#                      (request R108): {'iron': 'wood', 'glass': 'case'}. The joined part takes the surface of the
#                      part it joins, in the game and in the bake alike. Rough rooms only; a part joins a part that
#                      does not itself join another.
#   OWN_FURNITURE = (...)  ids of the map's furniture of this room that the room's file shapes itself (requests R160,
#                      R163): the builder leaves the plain solid of each out and still lists it in `built`, so the
#                      grey-box's block and the bake's stand-in block stay away, and the room's pieces(R) makes the
#                      piece, inside the map's outline and height of it (R['furn'](id) gives the map's entry).
#                      Rough rooms only. The record says the list (`own_furniture`).
#   LAMP_WALLS = (...) ids out of OWN_FURNITURE whose standing faces still count as a wall for a lamp (request R310):
#                      LAMP_WALLS = ('tomb3',). A lamp of the room that has no wall of the room near enough hangs its
#                      fitting on the nearest standing face of a plain rectangular piece (furniture_faces); a piece
#                      the room's file shapes itself is left out there unless it is named here. The face is the one
#                      of the map's outline of the piece, so the room's file keeps its piece plain and to that
#                      outline where the lamp hangs. A room that does not set it builds as before. Checked here:
#                      each id is named in OWN_FURNITURE and is a rectangle in the map. The record says the list
#                      (`lamp_walls`) when it is set.
#   def pieces(R)      the room's own pieces, added after the furniture; R is this file's names (R['S'].box(...), ...)
#   OWN = {...}        what the room's own pieces are, by a name for each and a word for what it is (request R170):
#                      {'wolves': 'stand-in', 'globe': 'rough'}. It goes into the room's record as it stands
#                      (`own`), so that whoever reads the record knows a piece made in pieces(R) from a finished
#                      one. Nothing in this builder or in the game reads it; it changes no built file.
#   SHAPES = (...)     names of pieces of this room that the game can show and leave out (request R272, ruled Dec 13:
#                      such a piece "stays out of the bake and stands as a body of its own beside the room"):
#                      SHAPES = ('crate',). pieces(R) makes each of them under part names that begin with its name
#                      and two underscores: R['S'].box('crate__wood', ...), R['plank']('crate__wood', ...). What
#                      stands behind the underscores is one of the room's four surfaces (plaster, floor, wood, metal,
#                      or a part that joins one: iron), and the piece wears that surface. Each such part is a mesh of
#                      its own in the room's file, <room>_<shape>__<part>, with no place on the room's light sheet;
#                      it is not in the bake, neither lit nor in the way of the light, so the room's baked light is
#                      the same with the piece and without it. The game lights it from the room's air and shows or
#                      leaves it out by name (src/world/rooms.js, showShape). A piece of the map's furniture made
#                      this way is named in OWN_FURNITURE as well, so no plain solid and no stand-in block of the
#                      bake stands in its place. Rough rooms only. The record says the list (`shapes`).
#   LOOSE = [...]      the loose shapes that belong to this room (request R286, ruled Dec 14): things the night shows,
#                      leaves out, turns, lays down or puts in the hand, each a model file of its own about its own
#                      foot point, built by `--room <room> --props 1` (the room's own file and its bake are not
#                      touched by it). What one entry holds is written at the loose props, further down.
#   OWN_THINGS = (...) the night's things of this room that the room's file shapes itself, whether in pieces(R) or
#                      in LOOSE, one line a thing in the night's own format (src/game/own.js; requests R286, R297):
#                      a bare code ('N7', 'H9', 'J5', 'C3', '<room> switch 1') or a record with a code and what the
#                      night needs with it ({'code': 'J2', 'tell': [x, up, z], 'face': [dx, dz]},
#                      {'code': 'fittings', 'under': 0.12}). The record says the list (`own_things`) as records: a
#                      bare code as {'code': ...}, a record as it is, in the order of the codes. Checked here: each
#                      code is one the map has in this room, none is a door (the night takes none) and none is
#                      there twice; the numbers are judged by tools/ownthings.mjs. Nothing in this builder reads
#                      the list and it changes no built file. Rough rooms only.
# The court has no such file yet: its own pieces are written further down, so its built files stay byte for byte.
OWN = {}
OWN_PATH = os.path.join(ROOT, 'pipeline', 'blender', 'rooms', RID + '.py')
if os.path.exists(OWN_PATH):
    exec(compile(open(OWN_PATH).read(), OWN_PATH, 'exec'), OWN)
# what the room's own pieces are (OWN in its file, request R170): into the record as it stands
OWN_SAYS = OWN.get('OWN')
if OWN_SAYS is not None:
    if not isinstance(OWN_SAYS, dict) or not OWN_SAYS or not all(isinstance(k, str) and k for k in OWN_SAYS):
        raise SystemExit('OWN: the file of %s gives %r; it is names with what each piece is, as {\'wolves\': \'stand-in\'}' % (RID, OWN_SAYS))
    try:
        json.dumps(OWN_SAYS, sort_keys=True, allow_nan=False)
    except (TypeError, ValueError) as err:
        raise SystemExit('OWN: what the file of %s gives cannot be written into its record (%s)' % (RID, err))
    if 'pieces' not in OWN:
        raise SystemExit('OWN names %s, and the room\'s file has no pieces(R) that makes them' % ', '.join(sorted(OWN_SAYS)))
ROUGH = bool(OWN.get('ROUGH')) or opt.get('rough') == '1'      # --rough 1: a try of a room that has no file yet (with --out elsewhere)
MOULD = tuple(OWN.get('MOULDINGS', ('skirting', 'cornice', 'surround') if ROUGH else ('skirting', 'dado', 'cornice', 'surround', 'panels')))
# the name of the rough surface each of the four parts wears
WEARS = {'plaster': 'plaster', 'floor': 'floor_' + ROOM['floor'], 'wood': 'wood', 'metal': 'metal', **OWN.get('SURFACES', {})} if ROUGH else {}
# the rough pass draws a room in four surfaces: the part a quad is asked for -> the part it joins
PART = {'wall': 'plaster', 'trim': 'plaster', 'reveal': 'plaster', 'ceiling': 'plaster', 'well': 'plaster', 'iron': 'metal'} if ROUGH else {}
JOINED = dict(OWN.get('PARTS', {})) if ROUGH else {}      # the room's own joins (R108), said in its record
for _from, _to in JOINED.items():
    if _to in JOINED or PART.get(_to, _to) != _to:
        raise SystemExit('PARTS: %r joins %r, which itself joins another part' % (_from, _to))
PART.update(JOINED)
for _from, _to in list(PART.items()):      # a part that joined a part which now joins another goes with it
    PART[_from] = PART.get(_to, _to)
# the pieces the game can show and leave out (SHAPES in the room's file, request R272), said in its record
SHAPES = tuple(OWN.get('SHAPES', ())) if ROUGH else ()
for _name in SHAPES:
    if not isinstance(_name, str) or not _name or '__' in _name or not all(c.islower() or c.isdigit() or c == '_' for c in _name) or _name[0] == '_' or _name[-1] == '_':
        raise SystemExit('SHAPES: %r is no name for a piece; small letters, digits and single underscores, as (\'crate\', \'trolley_h9\')' % (_name,))
if len(set(SHAPES)) != len(SHAPES):
    raise SystemExit('SHAPES names a piece twice: %s' % ', '.join(SHAPES))
if SHAPES and 'pieces' not in OWN:
    raise SystemExit('SHAPES names %s, and the room\'s file has no pieces(R) that makes them' % ', '.join(SHAPES))

# the night's things the room's file shapes itself (OWN_THINGS in its file, request R286), said in its record in the
# night's own format (src/game/own.js, ruled in mail 232 of the lead, request R297): one record a thing. A bare code
# becomes a record with that code; a record is passed through as it is, so that a room can give `tell`, `face`, `under`.
def _own_thing(t):
    if isinstance(t, str):
        return {'code': t}
    if isinstance(t, dict) and isinstance(t.get('code'), str):
        return dict(t)
    raise SystemExit('OWN_THINGS: %r is neither a code nor a record with a code' % (t,))
OWN_THINGS = tuple(_own_thing(t) for t in OWN.get('OWN_THINGS', ())) if ROUGH else ()
if OWN_THINGS:
    # the codes the night knows in this room (own.js, codesOf): its faults, cameras, noise makers and hiding spots by
    # their code, its switches as '<room> switch <n>' in the map's order, and 'fittings' for its ceiling fittings
    _has = sorted({str(t['code']) for name in ('noise', 'hides', 'jobs', 'cams') for t in M[name] if t.get('room') == RID and 'code' in t}
                  | {'%s switch %d' % (RID, n + 1) for n in range(len([w for w in M['switches'] if w.get('room') == RID]))} | {'fittings'})
    _doors = {d['code'] for d in M['doors']}
    _codes = [t['code'] for t in OWN_THINGS]
    for _code in _codes:
        if _code in _doors:
            raise SystemExit('OWN_THINGS: %r is a door, and the night takes no door from a room (a leaf is a copy the night turns; src/game/own.js)' % _code)
        if _code not in _has:
            raise SystemExit('OWN_THINGS: %r is no thing of the night in %s in data/map.json (it has: %s)' % (_code, RID, ', '.join(_has)))
    if len(set(_codes)) != len(_codes):
        raise SystemExit('OWN_THINGS names a thing twice: %s' % ', '.join(_codes))


def shape_of(mat):
    """(the piece, the part) of a part name written for a piece the game can show and leave out, '<shape>__<part>';
    (None, the name) for every other part. A room that names no such piece has none."""
    if SHAPES and '__' in mat:
        shape, part = mat.split('__', 1)
        if shape in SHAPES:
            return shape, part
    return None, mat


# which of them each kind of furniture (data/map.json, `furn`) is made of in a rough room
KIND_PART = {'metal': 'metal', 'armour': 'metal', 'gold': 'metal', 'grate': 'metal', 'rope': 'metal', 'rack': 'metal',
             'oak': 'wood', 'crate': 'wood', 'glass': 'wood',
             'stone': 'plaster', 'bone': 'plaster', 'sheet': 'plaster', 'fabric': 'plaster', 'wall': 'plaster'}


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


SET = '' if ROUGH else '1'      # the court's baked files are <room>_light1.exr, <room>_air1.exr; a rough room's have no number
# What the build wrote and where its files are. The court's entry stands in data/rooms.json; a rough room has a file
# of its own, data/rooms/<room>.json, and `node pipeline/rooms.mjs` folds those into data/rooms.json for the game,
# so two builders at two rooms never write the same file.
INDEX = os.path.join(ROOT, 'data', 'rooms', RID + '.json') if ROUGH else os.path.join(ROOT, 'data', 'rooms.json')


def index_read():
    if not os.path.exists(INDEX):
        return {}
    got = json.load(open(INDEX))
    return got if ROUGH else got.get(RID, {})


def index_write(entry):
    if ROUGH:
        os.makedirs(os.path.dirname(INDEX), exist_ok=True)
        json.dump(entry, open(INDEX, 'w'), indent=1, sort_keys=True)
        open(INDEX, 'a').write('\n')
        return
    index = json.load(open(INDEX)) if os.path.exists(INDEX) else {}
    index[RID] = entry
    json.dump(index, open(INDEX, 'w'), indent=1, sort_keys=True)


LIT = ('floor', 'wall', 'trim', 'reveal', 'ceiling', 'well', 'plinth', 'oak', 'boards', 'steel', 'cloth', 'brass', 'plaster', 'wood', 'metal')   # the parts that carry baked light
BUILT = []   # ids of the furniture this file holds: the grey-box and the bake's stand-in blocks leave these out


def unit(v):
    ln = math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]) or 1.0
    return (v[0] / ln, v[1] / ln, v[2] / ln)


class Shell:
    """Collects quads by material. Every quad has its own four corners, so a hard edge stays hard.

    For the baked light each quad also belongs to a patch: a flat or unrolled piece whose layout coordinates (metres;
    the first UVs unless a quad names its own) do not overlap. A quad is its own patch unless it is added between
    patch() and done(), which makes one patch of a whole wall face, the ceiling, or a moulding run. pack() lays
    the patches out as the second UV set."""

    def __init__(self):
        self.parts = {}
        self.patches = []      # [material, [first corner index of each quad]]
        self.open = None
        self.named = {}        # (name, material) -> a patch that quads from anywhere may join
        self.kind = {}         # (part, first corner index) -> the name the quad was added under (close_edges)
        self.written = {}      # (part, first corner index) -> a lamp's number: a quad of that lamp's lens (lantern)
        self.rounds = []       # patches that go once round a turned piece: their two ends in u are neighbours (lathe)
        self.wrap = {}         # id of such a patch -> where it lies in the sheet (pack)

    def patch(self):
        self.open = {}

    def done(self):
        self.open = None

    def quad(self, mat, pts, uvs, want, ns=None, lay=None, patch=None, kind=None, write=None):
        """ns: a normal for each corner, for a curved surface; left out, the quad is flat.
        lay: where the quad lies in its patch of the light sheet (metres), when that is not its first UVs. A quad
        whose lay has no area (an eased edge) takes the light at that line of its patch.
        patch: the name of a patch to join, whatever is open: every board of a boarded wall lies in one patch.
        write: the number of the lamp (in LAMPS) whose lens this quad is. Such a quad does not stand in the bake;
        its texels of the light sheet are written with the lamp's own colour at look.lamps.<kind>.lens."""
        kind = kind or mat
        shape, part = shape_of(mat)
        if shape is None:
            mat = PART.get(mat, mat)
        else:           # a piece the game can show and leave out (R272): a part of its own, of the surface its part joins
            if write is not None:
                raise SystemExit('SHAPES: %s cannot carry a lamp\'s lens; a lens is written into the room\'s light sheet' % shape)
            mat = shape + '__' + PART.get(part, part)
        a, b, c = pts[0], pts[1], pts[3]
        u = (b[0] - a[0], b[1] - a[1], b[2] - a[2]); v = (c[0] - a[0], c[1] - a[1], c[2] - a[2])
        n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
        if n[0] * want[0] + n[1] * want[1] + n[2] * want[2] < 0:
            pts, uvs = pts[::-1], uvs[::-1]
            n = (-n[0], -n[1], -n[2])
            ns = ns[::-1] if ns else None
            lay = lay[::-1] if lay else None
        ln = math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2])
        if ln < 1e-12:
            n, ln = want, math.sqrt(want[0] ** 2 + want[1] ** 2 + want[2] ** 2) or 1.0
        flat = (n[0] / ln, n[1] / ln, n[2] / ln)
        p = self.parts.setdefault(mat, {'v': [], 'uv': [], 'f': [], 'n': [], 'lay': []})
        k = len(p['v'])
        self.kind[(mat, k)] = kind
        if write is not None:
            self.written[(mat, k)] = write
        p['v'] += pts; p['uv'] += uvs; p['f'].append((k, k + 1, k + 2, k + 3))
        p['n'] += [unit(q) for q in ns] if ns else [flat] * 4
        p['lay'] += lay if lay else uvs
        if patch is not None:
            slot = self.named.get((patch, mat))
            if slot is None:
                slot = self.named[(patch, mat)] = [mat, []]
                self.patches.append(slot)
            slot[1].append(k)
        elif self.open is None:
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
        for slot in self.patches:
            mat, ks = slot
            if mat not in LIT:
                continue
            uv = self.parts[mat]['lay']
            us = [uv[k + i][0] for k in ks for i in range(4)]; vs = [uv[k + i][1] for k in ks for i in range(4)]
            w, h = max(us) - min(us), max(vs) - min(vs)
            boxes.append({'mat': mat, 'ks': ks, 'u0': min(us), 'v0': min(vs), 'w': w, 'h': h, 'turn': h > w, 'slot': slot})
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
        self.where = {id(b['slot']): b['px'] for b in boxes}      # each patch's rectangle, pad and all (sheet_guard)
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
            if any(b['slot'] is q for q in self.rounds):
                # (the sheet's axis the girth runs along: 1 = across, 0 = up; its first texel and count; the same of the other axis)
                self.wrap[id(b['slot'])] = (0, y + pad, ih, x + pad, iw) if turned else (1, x + pad, iw, y + pad, ih)
            for k in b['ks']:
                for i in range(4):
                    u, v = part['lay'][k + i][0] - b['u0'], part['lay'][k + i][1] - b['v0']
                    fu, fv = (u / b['w'] if b['w'] > 0 else 0), (v / b['h'] if b['h'] > 0 else 0)
                    a, c = (fv, fu) if turned else (fu, fv)
                    part['lm'][k + i] = ((x + pad + a * iw) / size, (y + pad + c * ih) / size)
        return {'size': size, 'pad': pad, 'texels_per_m': round(lo, 2), 'patches': len(boxes), 'filled': round(used / (size * size), 3)}


    def box(self, mat, x0, y0, z0, x1, y1, z1, skip='', kind=None):
        """An axis-aligned block. skip: letters of faces to leave out, from 'x', 'X', 'y', 'Y', 'z', 'Z' (capital = the far side).
        kind: the name its faces are counted under, when that is not mat (a lamp's fitting, see FITTING)."""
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
                self.quad(mat, pts, uvs, want, kind=kind)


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
            arch = d['kind'] == 'arch'
            ops.append({'a': c - d['w'] / 2, 'b': c + d['w'] / 2, 'head': M['arch_h'] if arch else M['door_h'], 'd': d,
                        'arch': arch, 'sur': SURROUND if arch else SURROUND_DOOR})
    return sorted(ops, key=lambda o: o['a'])


WINDOW_SILL, WINDOW_HEAD = 1.0, 2.2      # a window between two rooms, as the grey-box cuts it (src/world/greybox.js)
# a window in an outside wall, by the way its wall runs, and the glass of the front doors: the heights the grey-box
# gives its pale panes there (src/world/greybox.js)
OUTSIDE_WINDOW = {'v': (1.0, 2.4), 'h': (1.2, 2.6)}
EXIT_GLASS = (0.9, 2.9)
ROOF = 0.3        # how far over a rough room's ceiling its second, unseen cover lies (wall_face)
OWN_ID = RID      # the room this run builds: RID itself moves from room to room while the bare building is made


def windows(r):
    """The windows in run r, for a room of the rough pass only (the court's files were built and judged without, and
    none is in sight of it). Three kinds, all from the map's wallmarks:
      between two rooms   kind 'window' with a room on both sides: cut, and glazed by window_fitting
      in an outside wall  kind 'window' with a room on one side only ('out'): cut through the whole wall (ruled
                          Dec 12, request R92) and glazed by window_fitting, so that a lantern hung outside over
                          its head is seen through the glass (LAMPS). The night sky behind it is the grey-box's
                          pale pane, which src/world/greybox.js stands out from the wall for a room whose record
                          says `windows_through`.
      the front doors     kind 'exit' ('out', 'leaf'): the two panes of glass in the doors, cut so that the bake lets
                          the sky in where the game shows glass. The doors themselves are still the grey-box's and
                          stand in front of the cut, so nothing is fitted here and the cut has no reveal. What
                          keeps the moon that comes in at the cut out of the wall's body is in wall_face (the
                          skin, request R127).
    The bare building of a bake holds every room's cuts, so a room is baked in the building as it stands: what
    the sky sends through the corridor's window reaches the rooms off the corridor through their doorways."""
    if not ROUGH:
        return []
    ops = []
    for w in M['wallmarks']:
        if w['kind'] not in ('window', 'exit'):
            continue
        along = (w['x0'], w['x1']) if r['o'] == 'h' else (w['y0'], w['y1'])
        across = (w['y0'], w['y1']) if r['o'] == 'h' else (w['x0'], w['x1'])
        if abs(across[0] - r['at']) > 1e-6 or abs(across[1] - r['at']) > 1e-6 or not (r['lo'] < along[0] < along[1] < r['hi']):
            continue
        m, e = (along[0] + along[1]) / 2, 0.01
        both = [any(x0 < x < x1 and z0 < z < z1 for room in M['rooms'] for x0, z0, x1, z1 in room['rects'])
                for x, z in (((m, r['at'] - e), (m, r['at'] + e)) if r['o'] == 'h' else ((r['at'] - e, m), (r['at'] + e, m)))]
        if w['kind'] == 'window' and all(both):
            ops.append({'a': along[0], 'b': along[1], 'sill': WINDOW_SILL, 'head': WINDOW_HEAD, 'win': w})
        elif any(both) and not all(both):
            if w['kind'] == 'window':
                sill, head = OUTSIDE_WINDOW[r['o']]
                ops.append({'a': along[0], 'b': along[1], 'sill': sill, 'head': head, 'win': w, 'out': True})
            else:
                sill, head = EXIT_GLASS
                ops.append({'a': along[0] + 0.2, 'b': m - 0.1, 'sill': sill, 'head': head, 'win': w, 'out': True, 'leaf': True})
                ops.append({'a': m + 0.1, 'b': along[1] - 0.2, 'sill': sill, 'head': head, 'win': w, 'out': True, 'leaf': True})
    return ops


def wall_levels():
    """The heights at which every piece of wall in a rough room is cut: the floor, the ceiling, and the sill and the
    head of every opening in the room, whichever wall it is in."""
    hs = {0.0, float(CEIL)}
    for r in runs():
        for o in openings(r) + windows(r):
            hs.update((o.get('sill', 0), o['head']))
    return sorted(h for h in hs if 0 <= h <= CEIL)


def wall_face(r, mat='wall'):
    lo, hi = ends(r)
    cur = lo
    cut = sorted(openings(r) + windows(r), key=lambda o: o['a'])
    # In a rough room every piece of this face is cut again at the height of every sill and head in the room, and
    # the floor and the ceiling have a line at every opening's sides (floor_and_ceiling), so that no edge has another
    # piece's corner inside it. Before, the edge of a plain stretch of wall (floor to ceiling in one) met the jamb
    # and the piece over the door at a point inside itself, and a card may leave single pixels open along such an
    # edge: a dotted line down a door frame (request R85). The court's walls are left as they were built and judged.
    levels = wall_levels() if ROUGH else None

    def bands(h0, h1):
        if levels is None:
            return [(h0, h1)]
        hs = [h0] + [h for h in levels if h0 + 1e-6 < h < h1 - 1e-6] + [h1]
        return list(zip(hs, hs[1:]))

    plain = []      # the face's pieces before they are cut in bands: (s0, s1, h0, h1)

    def piece(s0, s1, h0, h1):
        if s1 - s0 < 1e-6 or h1 - h0 < 1e-6:
            return
        plain.append((s0, s1, h0, h1))
        for a, b in bands(h0, h1):
            S.quad(mat, [P(r, s0, 0, a), P(r, s1, 0, a), P(r, s1, 0, b), P(r, s0, 0, b)], [(s0, a), (s1, a), (s1, b), (s0, b)], N(r))
    S.patch()      # the whole face of this run is one patch of the baked light; the reveals are their own
    for o in cut:
        piece(cur, o['a'], 0, CEIL)
        piece(o['a'], o['b'], 0, o.get('sill', 0))
        piece(o['a'], o['b'], o['head'], CEIL)
        cur = o['b']
    piece(cur, hi, 0, CEIL)
    if ROUGH:
        # What is never seen and keeps the moon out. The moon is one light with one shadow sheet for the whole
        # building, 2 to 4 cm a texel and softened over a few texels, and a surface throws a shadow only when it
        # faces away from the moon. So a wall that faces the moon throws none, and the 30 cm of wall beside the
        # ceiling's edge stood open to the sky from above: a band of moonlight ran along the top of such a wall
        # (the Restrooms' west wall, request R85; gone with the moon's light at 0, MEASURED). And at the foot of an
        # outside wall that the moon stands behind, the softened lookups reached past the wall's face into the open.
        #   the lid     the wall's whole thickness closed at the ceiling's height, facing down
        #   the skin    an outside wall's outer face, with the same cuts as the inner one, facing the room
        #   the roof    the lid and the ceiling once more, ROOF higher (the ceiling's is made in floor_and_ceiling).
        #               The moon's shadow is read with a small step towards the light (its bias, some centimetres
        #               at this light's range), so what lies that close under the piece that shades it counts as
        #               lit: the top few centimetres of a wall that faces the moon, right under the ceiling, stayed
        #               a bright line (MEASURED Dec 12 in the Restrooms: 31 to 38 of 255 over 5 rows beside 15).
        #               Under a second cover 30 cm higher they are in shadow.
        # All lie in this face's patch of the light sheet on a line without area: they take no texels.
        top = [(lo, CEIL), (hi, CEIL), (hi, CEIL), (lo, CEIL)]
        s0, s1 = r['lo'] - T, r['hi'] + T
        # Where a taller room stands across the wall, its wall face rises past this ceiling, and a lid that ran to
        # that face ended exactly in its plane: a row of single pale pixels in the taller room (request R104, the
        # Staff room's lid seen from the Workshop). There the lid and the roof stop at the middle of the wall, 15 cm
        # behind that face; the taller room's own lid and roof stand over the rest.
        tall = [q for room in M['rooms'] if room['id'] != RID and room['ceil'] > CEIL + 1e-6 for q in room['rects']]

        def under_taller(sa, sb, da, db):
            x, _, z = P(r, (sa + sb) / 2, (da + db) / 2, 0)
            return any(x0 < x < x1 and z0 < z < z1 for x0, z0, x1, z1 in tall)

        cuts_s = sorted({s0, s1, lo, hi, *[v for q in tall for v in ((q[0], q[2]) if r['o'] == 'h' else (q[1], q[3])) if s0 < v < s1]})
        cells = [(sa, sb, da, db) for sa, sb in zip(cuts_s, cuts_s[1:]) for da, db in ((-T, 0), (-2 * T, -T))]
        if not any(under_taller(*c) for c in cells):
            strips = [(s0, s1, -2 * T, 0)]
        else:
            strips = []
            for da, db in ((-T, 0), (-2 * T, -T)):
                for sa, sb in zip(cuts_s, cuts_s[1:]):
                    if under_taller(sa, sb, da, db):
                        continue
                    if strips and strips[-1][2] == da and abs(strips[-1][1] - sa) < 1e-9:
                        strips[-1] = (strips[-1][0], sb, da, db)
                    else:
                        strips.append((sa, sb, da, db))
        for h in (CEIL, CEIL + ROOF):
            for sa, sb, da, db in strips:
                S.quad(mat, [P(r, sa, db, h), P(r, sb, db, h), P(r, sb, da, h), P(r, sa, da, h)], [(sa, -db), (sb, -db), (sb, -da), (sa, -da)], N(r, 0, -1), lay=top, kind='jacket')
        # Where a lower room stands across the wall, this wall is one face thick over that room's roof, and its body
        # stood open towards it: the moon came in over the lower roof and down the body, and where two walls of
        # this room meet there, past the end of the face that shades the corner: a pale upright strip beside the
        # corner on the other wall, when that one looks towards the moon (request R138: the Lobby's west wall
        # beside the Security office, and two corners of the Great Hall over the roofs beside it, MEASURED Dec 12).
        # So the wall's body is closed there as an outside wall's is: its far face from the lower room's ceiling up
        # to this room's, facing this room. Never seen: the lower room's ceiling is under it and this wall's own
        # face in front of it. (The lower room's lid and roof still stop at the wall's middle, request R104.)
        low = [(q, room['ceil']) for room in M['rooms'] if room['id'] != RID and room['ceil'] < CEIL - 1e-6 for q in room['rects']]
        back = []
        marks = sorted({s0, s1, *[v for q, _ in low for v in ((q[0], q[2]) if r['o'] == 'h' else (q[1], q[3])) if s0 < v < s1]})
        for sa, sb in zip(marks, marks[1:]):
            x, _, z = P(r, (sa + sb) / 2, -3 * T, 0)
            under = [c for (x0, z0, x1, z1), c in low if x0 < x < x1 and z0 < z < z1]
            if not under:
                continue
            if back and abs(back[-1][1] - sa) < 1e-9 and back[-1][2] == under[0]:
                back[-1] = (back[-1][0], sb, under[0])
            else:
                back.append((sa, sb, under[0]))
        for sa, sb, h0 in back:
            S.quad(mat, [P(r, sa, -2 * T, h0), P(r, sb, -2 * T, h0), P(r, sb, -2 * T, CEIL), P(r, sa, -2 * T, CEIL)], [(sa, h0), (sb, h0), (sb, CEIL), (sa, CEIL)], N(r), lay=top, kind='jacket')
        if r['at'] in (0, M['W'] if r['o'] == 'v' else M['H']):
            for a, b, h0, h1 in plain:
                a, b = (s0 if a == lo else a), (s1 if b == hi else b)
                S.quad(mat, [P(r, a, -2 * T, h0), P(r, b, -2 * T, h0), P(r, b, -2 * T, h1), P(r, a, -2 * T, h1)], [(a, h0), (b, h0), (b, h1), (a, h1)], N(r), lay=top, kind='jacket')
            # The skin has the inner face's cuts, so the moon comes in at a cut right through this wall (a window,
            # the front doors' glass). What of it goes on sideways or downward inside the wall meets the reveal
            # from its front, and the reveal throws no shadow that way; it went on to the back of the wall's inside
            # face, and whatever stands a few centimetres in front of that face (the skirting, a board) had only
            # the face itself to shade it: a pale speckled strip on the skirting beside the Lobby's front doors
            # (request R127). So the wall's body is closed round each such cut, 1 cm behind the reveal and facing
            # away from the cut: these throw the shadow.
            g = 0.01
            for o in cut:
                if not o.get('out'):
                    continue
                sill, head = o.get('sill', 0) - g, o['head'] + g
                for s, sign in ((o['a'] - g, -1), (o['b'] + g, 1)):
                    S.quad(mat, [P(r, s, -2 * T, sill), P(r, s, 0, sill), P(r, s, 0, head), P(r, s, -2 * T, head)], [(0, sill), (2 * T, sill), (2 * T, head), (0, head)], N(r, 0, 0, sign), lay=top, kind='jacket')
                for h, up in ((sill, -1), (head, 1)):
                    S.quad(mat, [P(r, o['a'] - g, -2 * T, h), P(r, o['b'] + g, -2 * T, h), P(r, o['b'] + g, 0, h), P(r, o['a'] - g, 0, h)], [(o['a'], 0), (o['b'], 0), (o['b'], 2 * T), (o['a'], 2 * T)], N(r, 0, up), lay=top, kind='jacket')
    S.done()
    for o in cut:
        if o.get('leaf'):      # the glass of the front doors: the grey-box's door stands in front, no reveal is seen
            continue
        # this room's half of the reveal: two jambs and the soffit, from the wall face back to the middle of the wall
        # (and under a window its sill)
        sill = o.get('sill', 0)
        D = 2 * T if o.get('out') else T      # a window in an outside wall is cut right through, so that what stands outside is seen
        for s, sign in ((o['a'], 1), (o['b'], -1)):
            hs = [a for a, b in bands(sill, o['head'])] + [o['head']]
            if len(hs) == 2:
                S.quad('reveal', [P(r, s, -D, sill), P(r, s, 0, sill), P(r, s, 0, o['head']), P(r, s, -D, o['head'])], [(0, sill), (D, sill), (D, o['head']), (0, o['head'])], N(r, 0, 0, sign))
                continue
            # A jamb whose edge at the wall face is cut by a level: a fan of triangles from its far corner at the
            # sill (each written as a quad with its last corner twice), so that its edge in the middle of the
            # wall, which the room on the other side shares, stays in one piece.
            far0, far1 = P(r, s, -D, sill), P(r, s, -D, o['head'])
            S.patch()
            for a, b in zip(hs, hs[1:]):
                S.quad('reveal', [far0, P(r, s, 0, a), P(r, s, 0, b), P(r, s, 0, b)], [(0, sill), (D, a), (D, b), (D, b)], N(r, 0, 0, sign))
            S.quad('reveal', [far0, P(r, s, 0, o['head']), far1, far1], [(0, sill), (D, o['head']), (0, o['head']), (0, o['head'])], N(r, 0, 0, sign))
            S.done()
        S.quad('reveal', [P(r, o['a'], -D, o['head']), P(r, o['b'], -D, o['head']), P(r, o['b'], 0, o['head']), P(r, o['a'], 0, o['head'])], [(o['a'], 0), (o['b'], 0), (o['b'], D), (o['a'], D)], N(r, 0, -1))
        if sill:
            S.quad('reveal', [P(r, o['a'], -D, sill), P(r, o['b'], -D, sill), P(r, o['b'], 0, sill), P(r, o['a'], 0, sill)], [(o['a'], 0), (o['b'], 0), (o['b'], D), (o['a'], D)], N(r, 0, 1))


def window_fitting(r, o):
    """What a window holds on this room's side: its pane (the part `case`, 2 cm on this side of the middle of the
    wall; between two rooms the two rooms' panes are the two faces of one sheet of glass 4 cm thick, as the grey-box
    draws it; in an outside wall the grey-box's pale pane of night sky stands behind it in the middle of the wall)
    and a board under and over the opening, 3 cm proud of the wall, as the grey-box's."""
    if o.get('leaf'):
        return
    a, b, sill, head = o['a'], o['b'], o['sill'], o['head']
    g = -T + 0.02
    S.quad('case', [P(r, a, g, sill), P(r, b, g, sill), P(r, b, g, head), P(r, a, g, head)], [(a, sill), (b, sill), (b, head), (a, head)], N(r))
    d = 0.03
    for h0, h1 in ((sill - 0.06, sill + 0.02), (head - 0.02, head + 0.06)):
        s0, s1 = a - 0.06, b + 0.06
        block(r, 'wood', s0, s1, d, h0, h1)
        S.quad('wood', [P(r, s0, 0, h0), P(r, s1, 0, h0), P(r, s1, d, h0), P(r, s0, d, h0)], [(s0, 0), (s1, 0), (s1, d), (s0, d)], N(r, 0, -1))
        # the board's own depth into the opening, level with the reveal: the sill's top and the head's underside
        hh, up = (h1, 1) if h0 < sill else (h0, -1)
        S.quad('wood', [P(r, a, -T, hh), P(r, b, -T, hh), P(r, b, 0, hh), P(r, a, 0, hh)], [(a, 0), (b, 0), (b, T), (a, T)], N(r, 0, up))


def strip(r, mat, profile, s0=None, s1=None, cap0=False, cap1=False, smooth=()):
    """Runs a moulding along run r. profile: (out, height) points from the bottom up, the room on the +out side.
    Ends left as None are mitred into the room's corners; given ends are cut square (and closed when capped).
    smooth: the profile points (by index) the surface bends round without an edge, as on a cove."""
    run = 0.0
    face = [unit(N(r, h1 - h0, -(d1 - d0))) if math.hypot(d1 - d0, h1 - h0) > 1e-9 else None for (d0, h0), (d1, h1) in zip(profile, profile[1:])]
    def at(i, k):      # the normal at profile point i as seen from segment k
        if i in smooth and 0 < i < len(profile) - 1 and face[i - 1] and face[i]:
            return unit(tuple(face[i - 1][m] + face[i][m] for m in range(3)))
        return face[k]
    S.patch()      # the unrolled run is one patch of the baked light
    for k, ((d0, h0), (d1, h1)) in enumerate(zip(profile, profile[1:])):
        a0, b0 = (s0, s0) if s0 is not None else (ends(r, d0)[0], ends(r, d1)[0])
        a1, b1 = (s1, s1) if s1 is not None else (ends(r, d0)[1], ends(r, d1)[1])
        ln = math.hypot(d1 - d0, h1 - h0)
        want = N(r, h1 - h0, -(d1 - d0))
        if ln < 1e-9 or a1 - a0 < 1e-6:
            continue
        n0, n1 = at(k, k), at(k + 1, k)
        S.quad(mat, [P(r, a0, d0, h0), P(r, a1, d0, h0), P(r, b1, d1, h1), P(r, b0, d1, h1)], [(a0, run), (a1, run), (b1, run + ln), (b0, run + ln)], want,
               [n0, n0, n1, n1] if smooth else None)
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


SURROUND = 0.28        # width of the surround of an arch; skirting and dado stop against it


FIRE_LEAF, FIRE_CLEAR = 1.4, 0.2


def fire_leaf(w, z):
    """Where a fire door's leaf, held open, lies along the wall at z: FIRE_LEAF m east of the map's mark, or west of
    it when a door of that wall (its opening and FIRE_CLEAR m each side) would stand behind it: the leaf at x 20 on
    the corridor's north wall covered 1.1 m of D2's opening (request R120). The same rule, with the same two
    numbers, as src/world/greybox.js (fireLeaf), which draws the leaf."""
    def hit(a, b):
        return any(d['wall'] == 'h' and d['y'] == z and a < d['x'] + d['w'] / 2 + FIRE_CLEAR and b > d['x'] - d['w'] / 2 - FIRE_CLEAR
                   for d in M['doors'])
    x = w['x0']
    return (x - FIRE_LEAF, x) if hit(x, x + FIRE_LEAF) and not hit(x - FIRE_LEAF, x) else (x, x + FIRE_LEAF)


def slabs(r):
    """The stretches of run r where the grey-box stands a flat door against the wall on this room's side: the dock's
    roller door, the front doors, the corridor's fire doors held open (src/world/greybox.js, the map's wallmarks).
    Each is a slab 6 cm thick on the wall face, and the skirting stands 6 cm out too: its front lay in the plane of
    the slab's front and the two flickered in stripes at the slab's foot (request R107, the Lobby's front doors).
    So the skirting stops at such a slab, as it would at a door's frame, and its end is left open there: the
    slab's side covers the whole of it, and a closing face would lie in the plane of that side. Rough rooms only."""
    if not ROUGH:
        return []
    out = []
    for w in M['wallmarks']:
        if w['kind'] in ('roller', 'exit'):
            o = 'v' if w['x0'] == w['x1'] else 'h'
            at = w['x0'] if o == 'v' else w['y0']
            spans = [(o, at, 1 if at < 1e-6 else -1, *((w['y0'], w['y1']) if o == 'v' else (w['x0'], w['x1'])))]
        elif w['kind'] == 'firedoor':
            spans = [('h', w['y0'], 1, *fire_leaf(w, w['y0'])), ('h', w['y1'], -1, *fire_leaf(w, w['y1']))]
        else:
            continue
        lo, hi = ends(r)
        out += [(max(a, lo), min(b, hi)) for o, at, side, a, b in spans
                if r['o'] == o and abs(r['at'] - at) < 1e-6 and r['side'] == side and max(a, lo) < min(b, hi)]
    return out


def stops(r, ops, sur):
    """Where the skirting and the dado of run r stop: at every opening (and its surround), with a closed end, and
    at every flat door of the grey-box (slabs), with an open one. (from, to, closed at from, closed at to), in
    order along the run; stretches that touch or lie over one another are one stop."""
    out = []
    for a, b, cap in sorted([(o['a'] - o['sur'] * sur, o['b'] + o['sur'] * sur, True) for o in ops] + [(a, b, False) for a, b in slabs(r)]):
        if out and a <= out[-1][1] + 1e-6:
            if b > out[-1][1]:
                out[-1] = (out[-1][0], b, out[-1][2], cap)
        else:
            out.append((a, b, cap, cap))
    return out
SURROUND_DOOR = 0.20   # and of a door
COVE = set(range(4, 11))   # the points of the cornice profile that lie inside its cove


def ring(r, mat, s0, s1, h0, h1, profile, sides='lbrt'):
    """A moulding laid on the wall of run r round the rectangle s0..s1, h0..h1: mitred where two sides meet, cut
    square where a side has no neighbour. profile: (t, d) points across the moulding, t in from the rectangle's
    edge, d out from the wall face. One patch of the baked light: the sides lie end to end in the first UV set."""
    S.patch()
    start = 0.0
    for side in sides:
        if side == 'b':
            length, pt, nrm = s1 - s0, (lambda w, t, d: P(r, s0 + w, d, h0 + t)), (lambda nt, nd: N(r, nd, nt, 0))
        elif side == 't':
            length, pt, nrm = s1 - s0, (lambda w, t, d: P(r, s0 + w, d, h1 - t)), (lambda nt, nd: N(r, nd, -nt, 0))
        elif side == 'l':
            length, pt, nrm = h1 - h0, (lambda w, t, d: P(r, s0 + t, d, h0 + w)), (lambda nt, nd: N(r, nd, 0, nt))
        else:
            length, pt, nrm = h1 - h0, (lambda w, t, d: P(r, s1 - t, d, h0 + w)), (lambda nt, nd: N(r, nd, 0, -nt))
        lo_n, hi_n = ('l', 'r') if side in 'bt' else ('b', 't')
        m0, m1 = (1.0 if lo_n in sides else 0.0), (1.0 if hi_n in sides else 0.0)
        run = 0.0
        for (t0, d0), (t1, d1) in zip(profile, profile[1:]):
            ln = math.hypot(t1 - t0, d1 - d0)
            if ln < 1e-9:
                continue
            a0, a1, b0, b1 = m0 * t0, length - m1 * t0, m0 * t1, length - m1 * t1
            S.quad(mat, [pt(a0, t0, d0), pt(a1, t0, d0), pt(b1, t1, d1), pt(b0, t1, d1)],
                   [(start + a0, run), (start + a1, run), (start + b1, run + ln), (start + b0, run + ln)], nrm(-(d1 - d0), t1 - t0))
            run += ln
        start += length + 0.05
    S.done()


def block(r, mat, s0, s1, d, h0, h1):
    """A plain block standing d out from the wall face of run r: its front, two sides and top."""
    S.quad(mat, [P(r, s0, d, h0), P(r, s1, d, h0), P(r, s1, d, h1), P(r, s0, d, h1)], [(s0, h0), (s1, h0), (s1, h1), (s0, h1)], N(r))
    for s, sign in ((s0, -1), (s1, 1)):
        S.quad(mat, [P(r, s, 0, h0), P(r, s, d, h0), P(r, s, d, h1), P(r, s, 0, h1)], [(0, h0), (d, h0), (d, h1), (0, h1)], N(r, 0, 0, sign))
    S.quad(mat, [P(r, s0, 0, h1), P(r, s1, 0, h1), P(r, s1, d, h1), P(r, s0, d, h1)], [(s0, 0), (s1, 0), (s1, d), (s0, d)], N(r, 0, 1))


def architrave(w):
    """The moulding round an opening, w wide: from its outer edge in to the opening."""
    k = w / 0.28
    return [(0.0, 0.0), (0.0, 0.058), (0.018 * k, 0.074), (0.046 * k, 0.074), (0.06 * k, 0.054), (0.125 * k, 0.054),
            (0.135 * k, 0.042), (w - 0.014, 0.042), (w, 0.03), (w, 0.0)]


def panel_mould():
    """The small moulding that frames a wall panel: from its outer edge in."""
    return [(0.0, 0.0), (0.006, 0.016), (0.022, 0.026), (0.04, 0.026), (0.055, 0.013), (0.075, 0.009), (0.075, 0.0)]


def surround(r, o):
    """An opening's surround: plinth blocks, the moulded architrave, and over it a plain frieze under a small cornice."""
    w, top = o['sur'], o['head'] + o['sur']
    foot = 0.38
    block(r, 'trim', o['a'] - w, o['a'], 0.085, 0, foot)
    block(r, 'trim', o['b'], o['b'] + w, 0.085, 0, foot)
    ring(r, 'trim', o['a'] - w, o['b'] + w, foot, top, architrave(w), 'ltr')
    k = 1.0 if o['arch'] else 0.72                    # a door's is smaller
    y1 = top + 0.22 * k
    strip(r, 'trim', [(0.042, top), (0.042, y1)], o['a'] - w, o['b'] + w, True, True)
    cap = [(0.0, 0.0), (0.042, 0.0), (0.07, 0.03), (0.07, 0.06), (0.11, 0.10), (0.15, 0.12), (0.15, 0.17), (0.0, 0.20)]
    strip(r, 'trim', [(d if d < 0.05 else 0.042 + (d - 0.042) * k, y1 + h * k) for d, h in cap], o['a'] - w - 0.07 * k, o['b'] + w + 0.07 * k, True, True)


def panels(r, lo, hi):
    """Framed panels on a plain stretch of wall, lo to hi along run r: tall ones between dado and cornice, low ones
    between skirting and dado, in the same bays."""
    edge, gap = 0.32, 0.34
    room = hi - lo - 2 * edge
    if room < 0.6:
        return
    n = max(1, round(room / 3.0))
    w = (room - (n - 1) * gap) / n
    for i in range(n):
        a = lo + edge + i * (w + gap)
        ring(r, 'trim', a, a + w, 1.11 + 0.24, CEIL - 0.58 - 0.26, panel_mould())
        ring(r, 'trim', a, a + w, 0.34 + 0.12, 0.98 - 0.10, panel_mould())


for r in runs():
    wall_face(r)
    if 'cornice' in MOULD:
        strip(r, 'trim', cornice(CEIL), smooth=COVE)
    ops = openings(r)
    sur = 1 if 'surround' in MOULD else 0      # without surrounds the skirting runs up to the opening itself
    cuts = stops(r, ops, sur)
    for prof in [p for k, p in (('skirting', skirting()), ('dado', dado())) if k in MOULD]:
        if not cuts:
            strip(r, 'trim', prof)
            continue
        if cuts[0][0] > ends(r)[0] + 1e-6:
            strip(r, 'trim', prof, None, cuts[0][0], False, cuts[0][2])
        for c0, c1 in zip(cuts, cuts[1:]):
            strip(r, 'trim', prof, c0[1], c1[0], c0[3], c1[2])
        if cuts[-1][1] < ends(r)[1] - 1e-6:
            strip(r, 'trim', prof, cuts[-1][1], None, cuts[-1][3], False)
    for o in (ops if 'surround' in MOULD else []):
        surround(r, o)
    for o in windows(r):
        window_fitting(r, o)
    lo, hi = ends(r)
    bays = [lo] + [v for c in cuts for v in c[:2]] + [hi]
    for a, b in (zip(bays[0::2], bays[1::2]) if 'panels' in MOULD else []):
        panels(r, a, b)

def pedestal(mat, x0, z0, x1, z1, profile):
    """A square pedestal on the footprint x0..x1, z0..z1. profile: (inset, height) points from the floor up, swept
    round the four sides with mitred corners; the top is flat. Two patches of the baked light: the sides unrolled
    end to end, and the top."""
    S.patch()
    start = 0.0
    for (ox, oz), length, at in (((0, -1), x1 - x0, lambda w, i: (x0 + w, z0 + i)), ((1, 0), z1 - z0, lambda w, i: (x1 - i, z0 + w)),
                                 ((0, 1), x1 - x0, lambda w, i: (x1 - w, z1 - i)), ((-1, 0), z1 - z0, lambda w, i: (x0 + i, z1 - w))):
        run = 0.0
        for (i0, h0), (i1, h1) in zip(profile, profile[1:]):
            ln = math.hypot(i1 - i0, h1 - h0)
            if ln < 1e-9:
                continue
            (ax, az), (bx, bz), (cx, cz), (dx, dz) = at(i0, i0), at(length - i0, i0), at(length - i1, i1), at(i1, i1)
            S.quad(mat, [(ax, h0, az), (bx, h0, bz), (cx, h1, cz), (dx, h1, dz)],
                   [(start + i0, run), (start + length - i0, run), (start + length - i1, run + ln), (start + i1, run + ln)],
                   (ox * (h1 - h0), i1 - i0, oz * (h1 - h0)))
            run += ln
        start += length + 0.05
    S.done()
    i, top = profile[-1]
    S.quad(mat, [(x0 + i, top, z0 + i), (x1 - i, top, z0 + i), (x1 - i, top, z1 - i), (x0 + i, top, z1 - i)],
           [(x0 + i, z0 + i), (x1 - i, z0 + i), (x1 - i, z1 - i), (x0 + i, z1 - i)], (0, 1, 0))


def pedestal_profile(h):
    """A stone pedestal h high: a base course and moulding, a plain die set in, a moulded cap out to the footprint."""
    k = min(1.0, h / 0.9)
    base = [(0.0, 0.0), (0.0, 0.14 * k), (0.018, 0.158 * k), (0.018, 0.185 * k), (0.045, 0.225 * k), (0.065, 0.235 * k)]
    cap = [(0.065, h - 0.155 * k), (0.045, h - 0.135 * k), (0.045, h - 0.105 * k), (0.018, h - 0.075 * k), (0.0, h - 0.06 * k), (0.0, h)]
    return base + cap


# the stone pedestals of the room: one under each statue (0.9 m, the height the stand-in figures stand at) and the
# low one the new bronze was set on
for f in M['furn']:
    if not ROUGH and f['room'] == RID and f['shape'] == 'rect' and f['kind'] == 'stone' and 'plinth' in f['id']:
        h = 0.9 if f['id'].startswith('plinth') else f['h']
        pedestal('plinth', f['x0'], f['y0'], f['x1'], f['y1'], pedestal_profile(h))
        BUILT.append(f['id'])


def mix(*k):
    """A number from 0 to 1 that is always the same for the same whole numbers: every board starts at its own place
    on a scan, and the file still comes out the same on every build."""
    h = 2166136261
    for v in k:
        h = ((h ^ (int(v) & 0xffffffff)) * 16777619) & 0xffffffff
    h ^= h >> 15; h = (h * 2246822519) & 0xffffffff; h ^= h >> 13
    return h / 4294967296.0


FACES = {'x': (0, 0), 'X': (0, 1), 'y': (1, 0), 'Y': (1, 1), 'z': (2, 0), 'Z': (2, 1)}
FACE_AT = {v: k for k, v in FACES.items()}
planks = 0


# a scan of boards laid side by side (old_planks_02: boards along v): the clean width of each scanned board, as
# fractions of the scan's width, between its tongue-and-groove lines (read off the picture's dark columns)
SCAN_BOARDS = [(0.027, 0.145), (0.169, 0.296), (0.318, 0.437), (0.461, 0.579), (0.602, 0.722), (0.745, 0.873), (0.896, 1.003)]
SCAN_SIZE = json.load(open(os.path.join(ROOT, 'data', 'materials.json')))['textures'].get('old_planks_02', {}).get('size', 1.3)
# A turned piece of a rough room goes round (R227): its patch of the light sheet is joined where its two ends meet,
# and its scan goes a whole number of times round its widest girth. The court's pieces and loose props are left.
ROUND = ROUGH
SCANS = {}


def scan_size(mat):
    """How many metres one repeat of the scan on a rough room's part is; None when the part wears no scan."""
    all_ = SCANS or SCANS.update(json.load(open(os.path.join(ROOT, 'data', 'materials.json')))) or SCANS
    mat = shape_of(mat)[1]      # a piece the game can show and leave out wears the surface of the part behind its name
    spec = all_['rough'].get(WEARS.get(PART.get(mat, mat)))
    if not spec or spec.get('plain'):
        return None
    return all_['textures'].get(spec['tex'], {}).get('size')


def plank(mat, x0, y0, z0, x1, y1, z1, c=0.003, skip='', along=None, turn=False, show=None, sheet=None):
    """A piece of timber: a block along the axes whose edges are eased (a chamfer c wide, shaded round), the grain
    along its longest side unless `along` names an axis (0, 1 or 2). skip: faces left out, as for Shell.box(); an
    edge is eased only where both its faces are built, so a rail runs square into the leg it meets.
    Texture: the four long faces unrolled round the length, the eased edges carrying the grain round the corner;
    every plank starts at its own place on the scan.
    Baked light: one patch a face; an eased edge takes the light at the rim of the larger face beside it.
    turn: the scan's grain runs along v (a scan of boards side by side), so the two texture axes change places.
    show: a long face (letter) that must lie inside one scanned board of such a scan, clear of its joint lines.
    sheet: a function (face letter, point) -> (patch name, place in that patch), for timber that shares patches
    of the light sheet with its neighbours (the boards of a boarded wall); a face it lays on a line takes the
    light along that line."""
    global planks
    planks += 1
    lo, hi = (x0, y0, z0), (x1, y1, z1)
    size = [hi[i] - lo[i] for i in range(3)]
    L = along if along is not None else max(range(3), key=lambda i: (size[i], -i))
    pa, qa = [i for i in range(3) if i != L]
    dp, dq = size[pa], size[qa]
    girth = 2 * (dp + dq)
    at = (4.0 * mix(planks, 1), 4.0 * mix(planks, 2))
    built = {FACES[k]: k not in skip for k in FACES}
    order = 'YxXzZy'

    def rank(face):                      # the face an eased edge takes its light from: the larger, then the upper
        b, d = [i for i in range(3) if i != face[0]]
        return (-size[b] * size[d], order.index(FACE_AT[face]))

    def end(axis, side, inset=False):    # the block's end on an axis, or the line an eased edge leaves it at
        e = hi[axis] if side else lo[axis]
        if not inset:
            return e
        return e - c if side else e + c

    def span(axis):                      # where a face stops short of the two ends of an axis
        return (lo[axis] + (c if built[(axis, 0)] else 0.0), hi[axis] - (c if built[(axis, 1)] else 0.0))

    def normal(face):
        n = [0.0, 0.0, 0.0]
        n[face[0]] = 1.0 if face[1] else -1.0
        return tuple(n)

    def point(**at_axis):
        return tuple(at_axis['a%d' % i] for i in range(3))

    def wrap(face, pt):                  # texture place of a point on a long face: along the grain, round the girth
        a, s = face
        if a == qa:
            v = (pt[pa] - lo[pa]) if s else dp + dq + (hi[pa] - pt[pa])
        else:
            v = dp + (hi[qa] - pt[qa]) if s else 2 * dp + dq + (pt[qa] - lo[qa])
        return (pt[L] - lo[L] + at[0], v + at[1])

    def cap(pt):                         # texture place of a point on an end: the lines of the scan along its longer side
        u, v = pt[pa] - lo[pa], pt[qa] - lo[qa]
        return ((u if dp >= dq else v) + at[0] + 0.37, (v if dp >= dq else u) + at[1] + 0.61)

    def lay(face, pt):                   # place of a point in a face's own patch of the light sheet
        if sheet:
            return sheet(FACE_AT[face], pt)[1]
        b, d = [i for i in range(3) if i != face[0]]
        return (pt[b] - lo[b], pt[d] - lo[d])

    def near(v, ref):                    # the same place round the girth, taken on the turn nearest to ref
        while v - ref > girth / 2:
            v -= girth
        while ref - v > girth / 2:
            v += girth
        return v

    if show:                             # lay the shown face inside one scanned board
        face = FACES[show]
        across = next(i for i in range(3) if i != face[0] and i != L)
        at = (at[0], 0.0)
        g = []
        for e in (lo[across], hi[across]):
            q = [lo[0], lo[1], lo[2]]
            q[face[0]] = hi[face[0]] if face[1] else lo[face[0]]
            q[across] = e
            g.append(wrap(face, tuple(q))[1])
        g0, width = min(g), abs(g[1] - g[0])
        fits = [(a * SCAN_SIZE, b * SCAN_SIZE) for a, b in SCAN_BOARDS if (b - a) * SCAN_SIZE >= width + 0.004]
        if fits:
            a, b = fits[int(mix(planks, 3) * len(fits)) % len(fits)]
            at = (at[0], a + 0.002 + (b - a - width - 0.004) * mix(planks, 4) - g0)
        else:
            at = (at[0], 4.0 * mix(planks, 2))

    mine = {face: [] for face in built if built[face]}      # face -> its quads: (points, uvs, want, normals, lay)

    for face in mine:
        a, s = face
        b, d = [i for i in range(3) if i != a]
        (b0, b1), (d0, d1) = span(b), span(d)
        e = end(a, s)
        pts = [point(**{'a%d' % a: e, 'a%d' % b: bb, 'a%d' % d: dd}) for bb, dd in ((b0, d0), (b1, d0), (b1, d1), (b0, d1))]
        uvs = [cap(q) if a == L else wrap(face, q) for q in pts]
        mine[face].append((pts, uvs, normal(face), None, [lay(face, q) for q in pts]))

    faces = sorted(mine)
    for i, F in enumerate(faces):                           # the eased edge between each two faces that meet
        for G in faces[i + 1:]:
            if F[0] == G[0]:
                continue
            a, b = F[0], G[0]
            d = 3 - a - b
            d0, d1 = span(d)
            A = [point(**{'a%d' % a: end(a, F[1]), 'a%d' % b: end(b, G[1], True), 'a%d' % d: dd}) for dd in (d0, d1)]
            B = [point(**{'a%d' % a: end(a, F[1], True), 'a%d' % b: end(b, G[1]), 'a%d' % d: dd}) for dd in (d0, d1)]
            if d == L:
                ua, ub = [wrap(F, q) for q in A], [wrap(G, q) for q in B]
                ub = [(u, near(v, ua[0][1])) for u, v in ub]
            elif a == L:                                    # F is an end: the grain of G carries on round the edge
                ub = [wrap(G, q) for q in B]
                ua = [(q[L] - lo[L] + at[0], t[1]) for q, t in zip(A, ub)]
            else:
                ua = [wrap(F, q) for q in A]
                ub = [(q[L] - lo[L] + at[0], t[1]) for q, t in zip(B, ua)]
            own = min((F, G), key=rank)
            edge = A if own == F else B
            flat = [lay(own, q) for q in edge]
            mine[own].append(([A[0], A[1], B[1], B[0]], [ua[0], ua[1], ub[1], ub[0]],
                              tuple(x + y for x, y in zip(normal(F), normal(G))),
                              [normal(F), normal(F), normal(G), normal(G)], [flat[0], flat[1], flat[1], flat[0]]))

    for sx in (0, 1):                                       # the small three-sided face where three eased edges meet
        for sy in (0, 1):
            for sz in (0, 1):
                three = [(0, sx), (1, sy), (2, sz)]
                if not all(built[f] for f in three):
                    continue
                pts = []
                for f in three:
                    pts.append(tuple(end(i, three[i][1], i != f[0]) for i in range(3)))
                uvs = [None, None, None]
                long_ones = [i for i in range(3) if i != L]
                first = wrap(three[long_ones[0]], pts[long_ones[0]])
                second = wrap(three[long_ones[1]], pts[long_ones[1]])
                second = (second[0], near(second[1], first[1]))
                uvs[long_ones[0]], uvs[long_ones[1]] = first, second
                uvs[L] = (pts[L][L] - lo[L] + at[0], (first[1] + second[1]) / 2)
                own = min(three, key=rank)
                spot = lay(own, pts[own[0]])
                mine[own].append((pts + [pts[2]], uvs + [uvs[2]], tuple(1.0 if side else -1.0 for _, side in three),
                                  [normal(f) for f in three] + [normal(three[2])], [spot] * 4))

    for face in faces:
        name = sheet(FACE_AT[face], lo)[0] if sheet else None
        if not sheet:
            S.patch()
        for pts, uvs, want, ns, flat in mine[face]:
            if turn:
                uvs = [(v, u) for u, v in uvs]
            S.quad(mat, pts, uvs, want, ns, flat, name)
        if not sheet:
            S.done()


def bench(mat, f):
    """A long gallery bench: a seat of three boards on six square legs, a rail under the seat between the legs, and
    low stretchers in an H. Joiner's work, so the rails run square into the legs and every free edge is eased."""
    x0, z0, x1, z1, top = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    thick, leg, rail = 0.045, 0.07, 0.026
    under = top - thick
    gap = 0.009
    board = (z1 - z0 - 2 * gap) / 3
    for i in range(3):
        a = z0 + i * (board + gap)
        plank(mat, x0, under, a, x1, top, a + board, 0.004)
    xs = [x0 + 0.05, (x0 + x1) / 2 - leg / 2, x1 - 0.05 - leg]
    zs = [z0 + 0.045, z1 - 0.045 - leg]
    for x in xs:
        for z in zs:
            plank(mat, x, 0.0, z, x + leg, under, z + leg, 0.004, 'yY')
    lo, hi = under - 0.105, under                                  # the rails under the seat
    for z in zs:
        zc = z + leg / 2
        for xa, xb in zip(xs, xs[1:]):
            plank(mat, xa + leg, lo, zc - rail / 2, xb, hi, zc + rail / 2, 0.0025, 'xXY')
    for x in xs:
        xc = x + leg / 2
        plank(mat, xc - rail / 2, lo, zs[0] + leg, xc + rail / 2, hi, zs[1], 0.0025, 'zZY')
        plank(mat, xc - rail / 2, 0.12, zs[0] + leg, xc + rail / 2, 0.165, zs[1], 0.0025, 'zZ')      # low stretcher
    zc = (z0 + z1) / 2
    for xa, xb in zip(xs, xs[1:]):                                 # the long stretcher down the middle
        plank(mat, xa + leg / 2 + rail / 2, 0.125, zc - rail / 2, xb + leg / 2 - rail / 2, 0.16, zc + rail / 2, 0.0025, 'xX')


for f in M['furn']:
    if not ROUGH and f['room'] == RID and f['shape'] == 'rect' and f['kind'] == 'oak' and f['id'].startswith('bench'):
        bench('oak', f)
        BUILT.append(f['id'])


def crate(mat, f):
    """A tall shipping crate of rough boards: slatted walls with a finger's gap between the boards, a frame of cleats
    nailed on outside, a boarded lid with three cleats, a boarded floor on three skids, a post in each inside corner.
    Baked light: the boards of a wall share two patches, its outside and its inside (a board's thin edges take the
    inside's light along their own line); the cleats, skids and posts have a patch a face."""
    x0, z0, x1, z1, top = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    name = f['id']
    cl, cw, t, skid, post = 0.022, 0.09, 0.02, 0.09, 0.06
    ax, bx, az, bz = x0 + cl, x1 - cl, z0 + cl, z1 - cl      # the outer faces of the boards: the cleats reach the footprint
    lo, hi = skid, top - cl - t                              # the wall boards run from the skids to under the lid
    n, gap = 19, 0.023
    bh = (hi - lo - (n - 1) * gap) / n

    def xy(wall, out):
        return lambda face, pt: ((name, wall, face == out), (pt[0] - ax, pt[1] - lo))

    def zy(wall, out):
        return lambda face, pt: ((name, wall, face == out), (pt[2] - az, pt[1] - lo))

    def xz(part, out):
        return lambda face, pt: ((name, part, face == out), (pt[0] - ax, pt[2] - az))

    for i in range(n):
        a = lo + i * (bh + gap)
        # Three boards of the north wall left out, 1.07 to 1.58 m: the way to look out, for the eye of 1.48 m of the
        # hiding spot in it (H14, request R273). With one board out (1.24 to 1.43 m) the dark court filled too little
        # of the view from inside: MEASURED Dec 13 with the hand-play checker's line, 4.1 in 100 on the desktop
        # setting and 2.2 on the Quest setting where 5 are wanted; with these three, 10.9 and 6.6.
        if i in (6, 7, 8):
            global planks
            planks += 1                                      # the boards after it keep their places on the scan
        else:
            plank(mat, ax, a, az, bx, a + bh, az + t, 0.003, 'xX', turn=True, show='z', sheet=xy('north', 'z'))
        plank(mat, ax, a, bz - t, bx, a + bh, bz, 0.003, 'xX', turn=True, show='Z', sheet=xy('south', 'Z'))
        plank(mat, ax, a, az + t, ax + t, a + bh, bz - t, 0.003, 'zZ', turn=True, show='x', sheet=zy('west', 'x'))
        plank(mat, bx - t, a, az + t, bx, a + bh, bz - t, 0.003, 'zZ', turn=True, show='X', sheet=zy('east', 'X'))
    m, g = 10, 0.012                                         # the lid: boards along x
    bw = (bz - az - (m - 1) * g) / m
    for i in range(m):
        a = az + i * (bw + g)
        plank(mat, ax, hi, a, bx, hi + t, a + bw, 0.003, '', turn=True, show='Y', sheet=xz('lid', 'Y'))
    g = 0.006                                                # the floor inside, on the skids: only its top shows
    bw = (bz - az - 2 * t - (m - 1) * g) / m
    for i in range(m):
        a = az + t + i * (bw + g)
        plank(mat, ax + t, skid, a, bx - t, skid + 0.025, a + bw, 0.003, 'xXyzZ', turn=True, show='Y', sheet=xz('floor', 'Y'))
    for x in (ax + 0.03, (x0 + x1) / 2 - skid / 2, bx - 0.03 - skid):
        plank(mat, x, 0.0, az, x + skid, skid, bz, 0.005, 'yYZ', turn=True)
    up = top - cl                                            # the cleats stop under the lid's own
    rows = (lo, (lo + up - cw) / 2, up - cw)
    for x in (x0, x1 - cw):                                  # north face: the front panel
        plank(mat, x, lo, z0, x + cw, up, az, 0.003, 'Zy', turn=True, show='z')
    for y in rows:
        plank(mat, x0 + cw, y, z0, x1 - cw, y + cw, az, 0.003, 'ZxX', turn=True, show='z')
    for xa, xb, back, front in ((x0, ax, 'X', 'x'), (bx, x1, 'x', 'X')):      # west and east faces
        plank(mat, xa, lo, az, xb, up, az + cw, 0.003, back + 'yz', turn=True, show=front)
        plank(mat, xa, lo, bz - cw, xb, up, bz, 0.003, back + 'y', turn=True, show=front)
        for y in rows:
            plank(mat, xa, y, az + cw, xb, y + cw, bz - cw, 0.003, back + 'zZ', turn=True, show=front)
    for x in (ax, (x0 + x1) / 2 - cw / 2, bx - cw):          # the lid's cleats, across its boards
        plank(mat, x, up, az, x + cw, top, bz, 0.003, 'y', turn=True, show='Y')
    for x, sx in ((ax + t, 'x'), (bx - t - post, 'X')):      # a post in each inside corner
        for z, sz in ((az + t, 'z'), (bz - t - post, 'Z')):
            plank(mat, x, skid + 0.025, z, x + post, hi, z + post, 0.003, sx + sz + 'yY', turn=True)


for f in M['furn']:
    if not ROUGH and f['room'] == RID and f['shape'] == 'rect' and f['kind'] == 'crate':
        crate('boards', f)
        BUILT.append(f['id'])


tubes = 0


def tube(mat, a, b, r=0.024, sides=8, caps='ab'):
    """A round steel tube from a to b, shaded round. Texture and baked light: the tube unrolled (round the girth,
    along the length), one patch a tube; a closed end takes the light at the rim it closes."""
    global tubes
    tubes += 1
    d = (b[0] - a[0], b[1] - a[1], b[2] - a[2])
    L = math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2])
    w = unit(d)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = unit((w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]))
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    girth = 2 * math.pi * r
    ring = []
    for i in range(sides + 1):
        t = 2 * math.pi * (i % sides) / sides
        c, sn = math.cos(t), math.sin(t)
        ring.append((u[0] * c + v[0] * sn, u[1] * c + v[1] * sn, u[2] * c + v[2] * sn))
    at = (3.0 * mix(tubes, 11), 3.0 * mix(tubes, 12))      # every tube starts at its own place on the scan
    S.patch()
    for i in range(sides):
        n0, n1 = ring[i], ring[i + 1]
        g0, g1 = girth * i / sides, girth * (i + 1) / sides
        pts = [tuple(a[k] + r * n0[k] for k in range(3)), tuple(a[k] + r * n1[k] for k in range(3)),
               tuple(b[k] + r * n1[k] for k in range(3)), tuple(b[k] + r * n0[k] for k in range(3))]
        lay = [(g0, 0.0), (g1, 0.0), (g1, L), (g0, L)]
        S.quad(mat, pts, [(g + at[0], h + at[1]) for g, h in lay], (n0[0] + n1[0], n0[1] + n1[1], n0[2] + n1[2]),
               ns=[n0, n1, n1, n0], lay=lay)
    for end, pt, out, h in (('a', a, (-w[0], -w[1], -w[2]), 0.0), ('b', b, w, L)):
        if end in caps and sides == 8:
            rim = [tuple(pt[k] + r * ring[i][k] for k in range(3)) for i in range(sides)]
            flat = [(r * math.cos(2 * math.pi * i / sides) + at[0], r * math.sin(2 * math.pi * i / sides) + at[1]) for i in range(sides)]
            for q in ((0, 1, 2, 3), (0, 3, 4, 7), (4, 5, 6, 7)):
                S.quad(mat, [rim[j] for j in q], [flat[j] for j in q], out, lay=[(0.0, h), (girth, h), (girth, h), (0.0, h)])
    S.done()


HUNG = []      # the lamps a finished room's own furniture hangs (the court's scaffold): each as a line of LAMPS, with 'hung': the height of the tube it hangs from


def sheets(mat, x0, z0, x1, z1, top, seam_z, rip_z, rip=(1.26, 1.86, 0.10), R=0.05):
    """Dust sheets wrapped once round a frame whose outer faces are the rectangle x0..x1, z0..z1 of the plan: hung
    from `top`, falling in folds that deepen toward an uneven hem just clear of the floor. The wrap starts and ends
    on the east face at seam_z, where its two edges part toward the floor (the way in), and has one upright tear on
    the east face at rip_z (rip: its foot, its head, its width at the middle).
    The cloth is two skins a few millimetres apart, an outside and an inside, because a surface is drawn from its
    front only. Baked light: each skin is one patch, the sheet unrolled."""
    q = math.pi * R / 2
    e1, e2, nx, nz = seam_z - (z0 + R), (z1 - R) - seam_z, x1 - x0 - 2 * R, z1 - z0 - 2 * R
    total = e1 + q + nx + q + nz + q + nx + q + e2

    def path(s):
        """The place on the plan s metres along the wrap, and the way out from the frame there."""
        s = min(max(s, 0.0), total)
        if s <= e1:
            return (x1, seam_z - s), (1.0, 0.0)
        s -= e1
        if s <= q:
            t = s / R
            return (x1 - R + R * math.cos(t), z0 + R - R * math.sin(t)), (math.cos(t), -math.sin(t))
        s -= q
        if s <= nx:
            return (x1 - R - s, z0), (0.0, -1.0)
        s -= nx
        if s <= q:
            t = s / R
            return (x0 + R - R * math.sin(t), z0 + R - R * math.cos(t)), (-math.sin(t), -math.cos(t))
        s -= q
        if s <= nz:
            return (x0, z0 + R + s), (-1.0, 0.0)
        s -= nz
        if s <= q:
            t = s / R
            return (x0 + R - R * math.cos(t), z1 - R + R * math.sin(t)), (-math.cos(t), math.sin(t))
        s -= q
        if s <= nx:
            return (x0 + R + s, z1), (0.0, 1.0)
        s -= nx
        if s <= q:
            t = s / R
            return (x1 - R + R * math.sin(t), z1 - R + R * math.cos(t)), (math.sin(t), math.cos(t))
        s -= q
        return (x1, z1 - R - s), (1.0, 0.0)

    cols, rows = max(8, round(total / 0.06)), 22
    ds = total / cols
    jr = round((total - (rip_z - seam_z)) / ds)
    s_rip = jr * ds
    rip_lo, rip_hi, rip_w = rip
    folds = ((0.95, 1.0, 0.3), (0.43, 0.6, 2.1), (0.236, 0.35, 4.4), (0.151, 0.25, 1.2))      # each: its width in metres, its share, where it starts
    deep, share = 0.04, sum(f[1] for f in folds)

    def hem(s):
        return 0.13 + 0.05 * math.sin(2 * math.pi * s / 2.9 + 1.0) + 0.035 * math.sin(2 * math.pi * s / 1.07 + 4.0)

    def at(s, t, side=0):
        """A point of the sheet: s metres along the wrap, t from 0 at the rail to 1 at the hem. side: which of the
        two quads at a tear is asking (-1 the one before it, 1 the one after)."""
        hang = top - 0.035 * math.sin(math.pi * s / 0.78) ** 2      # tied to the rail every 0.78 m, sagging between
        y = hang - t * (hang - hem(s))
        part = 0.012 + 0.05 * t * t                          # the seam's two edges part toward the floor
        sh = 0.0
        if s < 0.4:
            sh += part * (1 - s / 0.4)
        if s > total - 0.4:
            sh -= part * (1 - (total - s) / 0.4)
        if rip_lo < y < rip_hi and abs(s - s_rip) < 0.3:
            w = 0.5 * rip_w * math.sin(math.pi * (y - rip_lo) / (rip_hi - rip_lo)) ** 0.8
            after = s > s_rip + 1e-9 or (abs(s - s_rip) <= 1e-9 and side > 0)
            sh += (w if after else -w) * (1 - abs(s - s_rip) / 0.3)
        (px, pz), (ox, oz) = path(s + sh)
        e = min(1.0, t / 0.45)
        depth = deep * (0.18 + 0.82 * e * e * (3 - 2 * e))
        d = share
        for width, part_of, start in folds:
            d += part_of * math.sin(2 * math.pi * s / width + start + 0.8 * math.sin(1.7 * y + start))
        d = 0.006 + depth * d                                # never inside the frame
        return (px + ox * d, y, pz + oz * d), (ox, oz)

    def normal(s, t, side):
        e = 0.004
        if abs(s - s_rip) <= 1e-9 and side:
            a0, a1 = (at(s, t, side)[0], at(s + e, t)[0]) if side > 0 else (at(s - e, t)[0], at(s, t, side)[0])
        else:
            a0, a1 = at(max(s - e, 0.0), t)[0], at(min(s + e, total), t)[0]
        b0 = at(s, max(t - 0.01, 0.0), side)[0]
        b1, (ox, oz) = at(s, min(t + 0.01, 1.0), side)
        du = (a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]); dv = (b1[0] - b0[0], b1[1] - b0[1], b1[2] - b0[2])
        n = unit((du[1] * dv[2] - du[2] * dv[1], du[2] * dv[0] - du[0] * dv[2], du[0] * dv[1] - du[1] * dv[0]))
        return n if n[0] * ox + n[2] * oz > 0 else (-n[0], -n[1], -n[2])

    grid = {}

    def corner(j, i, side):
        k = (j, i, side)
        if k not in grid:
            s, t = j * ds, i / rows
            grid[k] = (at(s, t, side)[0], normal(s, t, side), s, t)
        return grid[k]

    drop = top - 0.13
    for skin, thick, face in ((0, 0.0, 1.0), (1, 0.004, -1.0)):
        S.patch()
        for j in range(cols):
            sa, sb = (1 if j == jr else 0), (-1 if j + 1 == jr else 0)
            for i in range(rows):
                pts, ns, uvs, lay = [], [], [], []
                for jj, ii, sd in ((j, i, sa), (j + 1, i, sb), (j + 1, i + 1, sb), (j, i + 1, sa)):
                    p, n, s, t = corner(jj, ii, sd)
                    pts.append((p[0] - n[0] * thick, p[1] - n[1] * thick, p[2] - n[2] * thick))
                    ns.append((n[0] * face, n[1] * face, n[2] * face))
                    uvs.append((s + 1.7 * skin, p[1]))
                    lay.append((s, (1 - t) * drop))
                want = (sum(n[0] for n in ns), sum(n[1] for n in ns), sum(n[2] for n in ns))
                S.quad(mat, pts, uvs, want, ns=ns, lay=lay)
        S.done()
    return {'metres_round': round(total, 3), 'columns': cols, 'rows': rows, 'tear_at': round(s_rip, 3)}


def scaffold(f):
    """A tube scaffold wrapped in dust sheets: four standards on base plates, rails at three heights (the ones
    along x clamped outside the standards, the ones along z resting on them), braces inside three faces, a deck of
    boards on the middle rails, a coupler block at every joint. The sheets hang from the top rails; the standards
    stand clear above them."""
    x0, z0, x1, z1, top = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    r, off, inset, over = 0.024, 0.048, 0.172, 0.05
    sx, sz = (x0 + inset, x1 - inset), (z0 + inset, z1 - inset)
    levels = (0.95, 1.90, 2.78)
    for x in sx:
        for z in sz:
            S.box('steel', x - 0.075, 0.0, z - 0.075, x + 0.075, 0.008, z + 0.075, 'y')
            tube('steel', (x, 0.008, z), (x, top, z), caps='b')
    for y in levels:
        for z, o in ((sz[0], -off), (sz[1], off)):           # along x, outside the standards
            tube('steel', (sx[0] - over, y, z + o), (sx[1] + over, y, z + o))
            for x in sx:
                S.box('steel', x - 0.034, y - 0.034, min(z, z + o) - 0.012, x + 0.034, y + 0.034, max(z, z + o) + 0.012)
        for x, o in ((sx[0], -off), (sx[1], off)):           # along z, resting on those
            tube('steel', (x + o, y + off, sz[0] - over), (x + o, y + off, sz[1] + over))
            for z in sz:
                S.box('steel', min(x, x + o) - 0.012, y + off - 0.034, z - 0.034, max(x, x + o) + 0.012, y + off + 0.034, z + 0.034)
    lo, hi = 0.12, levels[1] - 0.06                          # braces, inside the south, north and west faces
    tube('steel', (sx[0] + 0.15, lo, sz[1] - off), (sx[1] - 0.15, hi, sz[1] - off))
    tube('steel', (sx[1] - 0.15, lo, sz[0] + off), (sx[0] + 0.15, hi, sz[0] + off))
    tube('steel', (sx[0] + off, lo, sz[0] + 0.15), (sx[0] + off, hi, sz[1] - 0.15))
    mid = (x0 + x1) / 2                                      # a third bearer under the middle of the deck
    tube('steel', (mid, levels[1] + off, sz[0] - 0.07), (mid, levels[1] + off, sz[1] + 0.07))
    deck = levels[1] + off + r                               # the boards lie on the bearers, between the standards
    n, gap = 13, 0.009
    za, zb = sz[0] + 0.03, sz[1] - 0.03
    bw = (zb - za - (n - 1) * gap) / n
    for i in range(n):
        a = za + i * (bw + gap)
        plank('boards', sx[0] - 0.066, deck, a, sx[1] + 0.066, deck + 0.038, a + bw, 0.003, '', turn=True, show='y')
    # The scaffold's own lamp (request R276: from inside, the view through the tear was black by the hand-play
    # checker's line, and no opening in the sheet could cure it on the headset setting: with the whole south half
    # of the east face off the line read 1.67 in 100 there, MEASURED Dec 13). A caged hand lamp on a long wire hook
    # over the bearer under the deck, 0.6 m north of where a player stands inside and under the view both as the
    # game leaves it and turned half round. Its light is the night kind's (look.lamps.night: its colour, its radius,
    # its clamp, and its strength by that kind's own rule from its height); its body is made in hung_lamp().
    # It hangs low because that rule makes it weaker the lower it hangs, and the hide is to stay dark, the court
    # through the tear the brightest thing in the view (the lead, Dec 13). The checker's line in 100, as left /
    # turned, desktop then headset, MEASURED Dec 13 in a side tree: at 1.78 m 64.80 / 68.79 and 65.83 / 70.18;
    # at 0.70 m 21.68 / 25.98 and 33.42 / 36.12; at 0.62 m 10.83 / 15.52 and 14.83 / 18.49. The bar is 5.
    HUNG.append({'kind': 'night', 'at': (mid, 0.62, (z0 + z1) / 2 - 0.6), 'hung': levels[1] + off})
    edge = off + r + 0.006                                   # the sheets lie just outside the outermost tubes
    return sheets('cloth', sx[0] - edge, sz[0] - edge, sx[1] + edge, sz[1] + edge, levels[2] + r + 0.006,
                  seam_z=(z0 + z1) / 2, rip_z=(z0 + z1) / 2 + 0.58, rip=(0.75, 1.86, 0.22))


SCAFFOLD = None
for f in M['furn']:
    if not ROUGH and f['room'] == RID and f['shape'] == 'rect' and f['kind'] == 'sheet':
        SCAFFOLD = scaffold(f)
        BUILT.append(f['id'])


lathes = 0
blocks = 0


def lathe(mat, o, w, profile, sides=12, smooth=True, turn=False):
    """A turned piece: the profile [(r, h), ...] swept round the axis w through the point o (r out from the axis, h
    along it). With r drawn across and h up, the outside lies to the right of the profile as it is walked: up the
    side of a knob, then in over its top. A point on the axis closes the piece with a cap.
    smooth: the shading runs round a bend of the profile gentler than about 40 degrees; a sharper bend stays an edge.
    Texture and baked light: the piece unrolled (round the girth, along the profile), one patch a piece.
    turn: the scan's grain runs along the profile instead of round the girth (a turned wooden post).
    In a rough room (ROUND) the patch is laid out by angle, as wide as the widest girth at every height, so that its
    two ends are the same line of the piece all the way; pack() and the bake join them. The scan goes a whole number
    of times round. A part of the profile that ends on the axis (a cap) wears the scan flat, as seen along the axis."""
    global lathes
    lathes += 1
    w = unit(w)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = unit((w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]))
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    ring = []
    for i in range(sides + 1):
        t = 2 * math.pi * (i % sides) / sides
        c, sn = math.cos(t), math.sin(t)
        ring.append((u[0] * c + v[0] * sn, u[1] * c + v[1] * sn, u[2] * c + v[2] * sn))
    segs = []
    for (r0, h0), (r1, h1) in zip(profile, profile[1:]):
        ln = math.hypot(r1 - r0, h1 - h0)
        segs.append(((h1 - h0) / ln, -(r1 - r0) / ln, ln) if ln > 1e-9 else None)

    def bend(i, k):
        """The normal (out from the axis, along it) at profile point i, for the segment k that ends or starts there."""
        own = segs[k]
        j = i - 1 if k == i else i
        if smooth and 0 <= j < len(segs) and segs[j] and own[0] * segs[j][0] + own[1] * segs[j][1] > 0.766:
            a, b = own[0] + segs[j][0], own[1] + segs[j][1]
            ln = math.hypot(a, b)
            return (a / ln, b / ln)
        return (own[0], own[1])

    at = (3.0 * mix(lathes, 21), 3.0 * mix(lathes, 22))      # every piece starts at its own place on the scan
    g = 2 * math.pi / sides
    run = 0.0
    wide = max(r for r, _ in profile)
    if ROUND:
        size = scan_size(mat)
        times = max(1, round(g * wide * sides / size)) * size / (g * wide * sides) if size else 1.0
    S.patch()
    for k, ((r0, h0), (r1, h1)) in enumerate(zip(profile, profile[1:])):
        if segs[k] is None:
            continue
        ln = segs[k][2]
        na, nb = bend(k, k), bend(k + 1, k)
        for i in range(sides):
            d0, d1 = ring[i], ring[i + 1]
            pt = lambda r, h, d: tuple(o[q] + w[q] * h + d[q] * r for q in range(3))
            nv = lambda n, d: (d[0] * n[0] + w[0] * n[1], d[1] * n[0] + w[1] * n[1], d[2] * n[0] + w[2] * n[1])
            pts = [pt(r0, h0, d0), pt(r0, h0, d1), pt(r1, h1, d1), pt(r1, h1, d0)]
            ns = [nv(na, d0), nv(na, d1), nv(nb, d1), nv(nb, d0)]
            lay = [(g * r0 * i, run), (g * r0 * (i + 1), run), (g * r1 * (i + 1), run + ln), (g * r1 * i, run + ln)]
            uvs = [(b + at[0], a + at[1]) if turn else (a + at[0], b + at[1]) for a, b in lay]
            if ROUND:
                # by angle; a corner on the axis lies at the middle of its side, so no texel is given to a face without area
                across = lambda r, j: g * wide * (j if r > 1e-9 else i + 0.5)
                lay = [(across(r0, i), run), (across(r0, i + 1), run), (across(r1, i + 1), run + ln), (across(r1, i), run + ln)]
                if r0 < 1e-9 or r1 < 1e-9:      # a cap: the scan flat, measured down the slope from the axis
                    spoke = lambda r, j: ((ln * math.cos(g * j), ln * math.sin(g * j)) if r > 1e-9 else (0.0, 0.0))
                    flat = [spoke(r0, i), spoke(r0, i + 1), spoke(r1, i + 1), spoke(r1, i)]
                else:
                    flat = [(a * times, b) for a, b in lay]
                uvs = [(b + at[0], a + at[1]) if turn else (a + at[0], b + at[1]) for a, b in flat]
            want = nv((segs[k][0], segs[k][1]), unit((d0[0] + d1[0], d0[1] + d1[1], d0[2] + d1[2])))
            if r0 < 1e-9:      # a cap from the axis: the quad starts at a corner off the axis, so its facing can be told
                pts, ns, lay, uvs = (x[3:] + x[:3] for x in (pts, ns, lay, uvs))
            S.quad(mat, pts, uvs, want, ns=ns, lay=lay)
        run += ln
    if ROUND:
        S.rounds += list(S.open.values())
    S.done()


def ball(mat, c, r, sides=8, rows=4):
    lathe(mat, (c[0], c[1], c[2]), (0.0, 1.0, 0.0),
          [(r * math.sin(math.pi * i / rows), -r * math.cos(math.pi * i / rows)) for i in range(rows + 1)], sides)


def obox(mat, c, ax, ay, az, hx, hy, hz, skip=''):
    """A block at any angle: its middle c, its three axes (at right angles) and half its size along each.
    skip: faces left out, named on the block's own axes as for Shell.box(). One patch of the baked light a face."""
    global blocks
    blocks += 1
    axes, half = (unit(ax), unit(ay), unit(az)), (hx, hy, hz)
    at = (3.0 * mix(blocks, 31), 3.0 * mix(blocks, 32))
    for a in range(3):
        b, d = (a + 1) % 3, (a + 2) % 3
        for sign, name in ((-1, 'xyz'[a]), (1, 'XYZ'[a])):
            if name in skip:
                continue
            s = [0, 0, 0]
            s[a] = sign
            pts = []
            for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                s[b], s[d] = sb, sd
                pts.append(tuple(c[q] + sum(axes[m][q] * s[m] * half[m] for m in range(3)) for q in range(3)))
            lay = [(0.0, 0.0), (2 * half[b], 0.0), (2 * half[b], 2 * half[d]), (0.0, 2 * half[d])]
            S.quad(mat, pts, [(p + at[0], q + at[1]) for p, q in lay], tuple(axes[a][q] * sign for q in range(3)), lay=lay)


AX, AY, AZ = (1.0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0)


# The fault at the amplifier cupboard, J9: the court's own line of the night's things (`own_things`, src/game/own.js),
# for the WARNING ALONE (request R454, lead 959 and lead 962 of Dec 19, 2026). The night stood its plain box and band
# at the map's wall point, inside the cupboard's solid oak, where no eye sees it. With this line the night leaves that
# box out and draws its flat mark (red, blinking, green when the fault is fixed) at `tell`, looking out along `face`:
# ON THE WALL ITSELF, beside the cupboard on its lock side, on the plain band between the top of the dado rail and the
# foot of the tall wall panel's frame. The wall's flat face is behind all of the mark; no moulding is under it.
# Nothing is built for it and nothing moves: this file builds the same room with the line and without it. The cupboard
# stays the stand-in it is: no door, plug or amplifier of the night's is said here, and this line is no claim of one.
# NOT ON THE DOOR, and on no part of the cupboard (lead 962): a door that is later cut out of the cupboard and hung, on
# either side, takes nothing of the mark with it and leaves nothing of it behind. The mark stands north of the cap
# board's end, so outside the box a cut door is taken from (the door, its knob and its hinge knuckles), and outside
# the room the headset's small stand-in door turns through (src/xr/numbers.js, read Dec 19, 2026: 0.3 m wide, hinged
# 0.15 m south of the map's point, 0.33 m off the wall, turning out into the room).
# Why the wall and not wood: no fixed wood that looks into the room has a flat 12 cm by 5 cm (the cap board's front is
# 2.5 cm high, the flat of the wall panel's frame 1.8 cm, the flat of the dado rail 4 cm; the carcass's fronts lie
# behind the door and its sides look along the wall).
# TO BE LOOKED AT AGAIN when a full door is hung: a leaf as wide as the cupboard, hinged on its far side and standing
# part open, can come between the mark and an eye that stands straight before the cupboard.
AMP_MARK = (0.12, 0.05, 0.012)   # the night's flat mark of a listed fault: along the wall, upright, off the wall (metres). The game's own numbers (src/game/things.js, MARK.fault), read Dec 19, 2026
AMP_MARK_UNDER = 0.035           # the middle of the mark stands this far under the foot of the tall wall panel's frame (metres): its top edge 1 cm under
AMP_MARK_ASIDE = 0.23            # and this far north of the cupboard's lock side (metres): its near edge 17 cm from the oak
AMP_PANEL_FOOT = 1.11 + 0.24     # the foot of the tall wall panels' frames, as panels() builds them (the same sum)


def amp_side(zc, w=0.60):
    """The north end of the cupboard's cap board, as amp_cupboard builds it (the same sum; amp_cupboard holds itself
    to it): the cupboard's own oak ends here on the lock side."""
    return zc - w / 2 - 0.015


def amp_warning(code, x0, zc, w=0.60):
    """The court's own line of the fault at the amplifier cupboard: where the night's mark goes and the way it looks
    (see above). The mark's back lies on the wall's face x0, inside the plain band, clear of the dado, the wall
    panel's frame and all of the cupboard, and no farther from the map's point than the night lets its own line go."""
    edge = 0.005
    lo, hi = max(h for _, h in dado()), AMP_PANEL_FOOT
    tell = [round(x0, 4), round(hi - AMP_MARK_UNDER, 4), round(zc - w / 2 - AMP_MARK_ASIDE, 4)]
    assert 'dado' in MOULD and 'panels' in MOULD, 'the band the mark of fault %s stands on lies between the dado and the wall panels' % code
    assert lo + edge <= tell[1] - AMP_MARK[1] / 2 and tell[1] + AMP_MARK[1] / 2 <= hi - edge, \
        'the night\'s mark of fault %s lies inside the plain band of the wall, clear of the dado and of the wall panel\'s frame' % code
    assert tell[2] + AMP_MARK[0] / 2 <= amp_side(zc, w) - 0.10, \
        'the night\'s mark of fault %s stands clear of the cupboard, its door and the room a door turns through' % code
    assert abs(tell[2] - zc) <= 0.6, 'the night\'s mark of fault %s stays within 0.6 m of the map\'s point (tools/ownthings.mjs)' % code
    return {'code': code, 'tell': tell, 'face': [1, 0]}


def amp_cupboard(x0, zc, y0=1.16, w=0.60, h=0.78, d=0.26):
    """The amplifier cupboard on the west wall (its back on the wall face x0, its middle at zc): a dark oak carcass
    under a cap board, a frame-and-panel door laid over its front, a brass knob and keyhole on the lock side and two
    brass hinge knuckles on the other. Built shut: the door becomes a moving piece when the jobs are built.
    From its top a steel conduit climbs the wall to the horn loudspeaker of the public address."""
    za, zb, y1, xf = zc - w / 2, zc + w / 2, y0 + h, x0 + d
    side, t, gap = 0.022, 0.020, 0.003
    plank('oak', x0, y0, za, xf, y1, za + side, 0.003, 'xY')
    plank('oak', x0, y0, zb - side, xf, y1, zb, 0.003, 'xY')
    plank('oak', x0, y0, za + side, xf, y0 + side, zb - side, 0.003, 'xzZ')                 # the bottom board
    plank('oak', x0, y1, za - 0.015, xf + t + 0.025, y1 + 0.025, zb + 0.015, 0.004, 'x')    # the cap board
    assert amp_side(zc, w) == za - 0.015, 'the cap board ends where the fault\'s own line takes the cupboard to end (amp_side, amp_warning)'
    da, db, dy0, dy1 = za + gap, zb - gap, y0 + gap, y1 - gap                               # the door
    stile, rail = 0.06, 0.07
    plank('oak', xf, dy0, da, xf + t, dy1, da + stile, 0.003, 'x')
    plank('oak', xf, dy0, db - stile, xf + t, dy1, db, 0.003, 'x')
    plank('oak', xf, dy0, da + stile, xf + t, dy0 + rail, db - stile, 0.003, 'x')
    plank('oak', xf, dy1 - rail, da + stile, xf + t, dy1, db - stile, 0.003, 'x')
    bw = (db - da - 2 * stile) / 3
    for i in range(3):                                                                      # the panel: three boards set back
        plank('oak', xf, dy0 + rail, da + stile + i * bw, xf + 0.011, dy1 - rail, da + stile + (i + 1) * bw, 0.002, 'x')
    zk, yk = da + stile / 2, (y0 + y1) / 2
    lathe('brass', (xf + t, yk, zk), AX, [(0.017, 0.0), (0.017, 0.003), (0.008, 0.007), (0.007, 0.020), (0.015, 0.027), (0.019, 0.034), (0.017, 0.041), (0.009, 0.046), (0.0, 0.047)])
    lathe('brass', (xf + t, yk - 0.085, zk), AX, [(0.012, 0.0), (0.012, 0.0015), (0.0105, 0.0026), (0.0, 0.0026)], 10)
    obox('dark', (xf + t + 0.0029, yk - 0.087, zk), AX, AY, AZ, 0.0004, 0.006, 0.0018, 'x')
    for ya in (dy0 + 0.09, dy1 - 0.09 - 0.065):
        lathe('brass', (xf + t + 0.002, ya, db + 0.0015), AY, [(0.0, 0.0), (0.0055, 0.0), (0.0055, 0.065), (0.0, 0.065)], 8)
    # the conduit up the plain strip between the wall panels, held by saddle clips, to a junction box
    xc, zt, top = x0 + 0.0155, za + 0.06, 3.60
    tube('steel', (xc, y1 + 0.025, zt), (xc, top - 0.07, zt), 0.0125, 8, '')
    for ya in (2.30, 2.90, 3.42):
        obox('steel', (x0 + 0.016, ya, zt), AX, AY, AZ, 0.016, 0.009, 0.021, 'x')
    obox('steel', (x0 + 0.0225, top, zt), AX, AY, AZ, 0.0225, 0.07, 0.045, 'x')
    # the horn: a short arm and a swivel, the driver can, the neck, and the bell flaring out and down the room
    tube('steel', (x0 + 0.045, top, zt), (x0 + 0.105, top, zt), 0.011, 8, '')
    obox('steel', (x0 + 0.112, top, zt), AX, AY, AZ, 0.016, 0.022, 0.022)
    tilt = math.radians(20)
    lathe('steel', (x0 + 0.122, top, zt), (math.cos(tilt), -math.sin(tilt), 0.0),
          [(0.0, 0.0), (0.040, 0.0), (0.046, 0.006), (0.046, 0.058), (0.036, 0.068), (0.024, 0.082), (0.026, 0.100), (0.036, 0.125),
           (0.055, 0.155), (0.085, 0.185), (0.120, 0.208), (0.140, 0.220), (0.144, 0.226), (0.140, 0.224), (0.100, 0.200),
           (0.060, 0.170), (0.030, 0.140), (0.0, 0.130)], 16)


def light_switch(xw, z, y=1.38, top=5.45):
    """An old round switch on the east wall (face xw): an oak pattress, a brass dome with its small lever, and the
    steel conduit that feeds it from the cornice."""
    out = (-1.0, 0.0, 0.0)
    lathe('oak', (xw, y, z), out, [(0.052, 0.0), (0.052, 0.013), (0.047, 0.018), (0.0, 0.018)], 14)
    lathe('brass', (xw - 0.018, y, z), out, [(0.036, 0.0), (0.036, 0.003), (0.033, 0.011), (0.026, 0.018), (0.015, 0.023), (0.0, 0.025)], 14)
    lathe('brass', (xw - 0.041, y, z), (-0.8, -0.6, 0.0), [(0.0032, 0.0), (0.0032, 0.014), (0.0058, 0.018), (0.0058, 0.022), (0.0, 0.025)], 8)
    tube('steel', (xw - 0.0135, y + 0.05, z), (xw - 0.0135, top, z), 0.010, 8, '')
    for ya in (2.0, 2.9, 3.8, 4.7):
        obox('steel', (xw - 0.013, ya, z), AX, AY, AZ, 0.013, 0.008, 0.017, 'X')


def security_camera(cam, wall_z, pitch=25.0):
    """A box camera on a bracket from the north wall (face wall_z): its lens at the map's camera point, looking
    along the map's direction and down. Steel housing and sunshield, a dark lens barrel, a red lamp on the front
    and the cable back to the wall."""
    a, b = math.radians(cam['dir']), math.radians(pitch)
    f = (math.cos(a) * math.cos(b), -math.sin(b), math.sin(a) * math.cos(b))
    rt = unit((-f[2], 0.0, f[0]))
    up = (rt[1] * f[2] - rt[2] * f[1], rt[2] * f[0] - rt[0] * f[2], rt[0] * f[1] - rt[1] * f[0])
    at = lambda p, df=0.0, du=0.0, dr=0.0: tuple(p[q] + f[q] * df + up[q] * du + rt[q] * dr for q in range(3))
    lens = (cam['x'], cam['h'], cam['y'])
    front = at(lens, -0.05)
    mid = at(front, -0.13)
    obox('steel', mid, f, up, rt, 0.13, 0.0375, 0.0425)
    obox('steel', at(mid, 0.03, 0.0375 + 0.0035), f, up, rt, 0.155, 0.0035, 0.048)
    lathe('dark', at(front, -0.002), f, [(0.027, 0.0), (0.027, 0.036), (0.031, 0.039), (0.031, 0.052), (0.025, 0.052), (0.023, 0.044), (0.0, 0.044)])
    obox('led', at(front, 0.0008, -0.022, 0.028), f, up, rt, 0.0008, 0.0045, 0.0045, 'x')
    top = at(mid, -0.02, 0.0375)
    elbow = (top[0], 5.25, top[2])
    ball('steel', top, 0.017)
    tube('steel', top, elbow, 0.010, 8, '')
    ball('steel', elbow, 0.014)
    tube('steel', elbow, (top[0], 5.25, wall_z), 0.010, 8, '')
    obox('steel', (top[0], 5.25, wall_z + 0.004), AX, AY, AZ, 0.05, 0.05, 0.004, 'z')
    rear = at(mid, -0.13)
    sag = (rear[0] + 0.012, rear[1] + 0.02, rear[2] - 0.07)
    wall = (rear[0] + 0.02, 5.33, wall_z + 0.005)
    tube('dark', rear, sag, 0.004, 6, '')
    tube('dark', sag, wall, 0.004, 6, '')
    tube('dark', wall, (wall[0], 5.44, wall[2]), 0.004, 6, '')


# The rough pass: the map's furniture of this room as plain solids where the grey-box's stand and of its sizes
# (src/world/greybox.js), since the hiding places, the creatures and the sight table rest on those places. They join
# the room's four surfaces and take its baked light. What cannot join them is a part of its own, and so one more
# draw call for the room: the see-through upper part of a glass case (`case`), a lit panel (`glow`).
def rough_furniture(f):
    part = KIND_PART.get(f['kind'], 'plaster')
    if f['shape'] == 'circle':
        o, r, h = (f['cx'], 0.0, f['cy']), f['r'], f['h']
        if f['kind'] == 'sheet':        # something under a dust sheet: a cone and a rounded head
            lathe(part, o, AY, [(r, 0.0), (r * 0.5, h * 0.86)], 14)
            lathe(part, (o[0], h * 0.88, o[2]), AY, [(r * 0.52 * math.sin(math.pi * i / 4), -h * 0.12 * math.cos(math.pi * i / 4)) for i in range(5)], 14)
        else:
            lathe(part, o, AY, [(r, 0.0), (r, h), (0.0, h)], 20, smooth=True)
        return
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    block = lambda mat, a, y0, c, b, y1, d, skip='y': obox(mat, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), AX, AY, AZ, (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    if f.get('roof'):                   # a slab on posts: something to hide under
        block('plaster', x0, h, z0, x1, h + 0.28, z1, '')
    elif f['kind'] == 'grate':
        block(part, x0, 0.0, z0, x1, 0.025, z1)
    elif f['kind'] == 'glass':          # a case: a wooden base and the glass above it
        base = min(0.9, h * 0.4)
        block(part, x0, 0.0, z0, x1, base, z1)
        S.box('case', x0 + 0.02, base, z0 + 0.02, x1 - 0.02, h, z1 - 0.02, 'y')
    elif f['kind'] == 'rope':           # four posts
        for px, pz in ((x0, z0), (x1, z0), (x0, z1), (x1, z1)):
            lathe(part, (px, 0.0, pz), AY, [(0.05, 0.0), (0.03, h), (0.0, h)], 8)
    elif f['id'].startswith('plinth'):  # the pedestal under a statue; the figure on it stays the grey-box's until its scan comes
        block(part, x0, 0.0, z0, x1, 0.9, z1)
    else:
        block(part, x0, 0.0, z0, x1, h, z1)
        if f.get('glow'):
            # a lit panel on each of the two long faces that looks into the room; a face that stands against a wall
            # has none (the Staff room's vending machine: its 1.4 m front, not its two narrow ends; request R91).
            # src/world/greybox.js places it by the same rule.
            cx, cz = (x0 + x1) / 2, (z0 + z1) / 2
            if z1 - z0 > x1 - x0:
                skip = 'yYzZ' + ('' if inside(x0 - 0.3, cz) else 'x') + ('' if inside(x1 + 0.3, cz) else 'X')
                S.box('glow', x0 - 0.01, h * 0.55, z0 + 0.1, x1 + 0.01, h * 0.95, z1 - 0.1, skip)
            else:
                skip = 'xXyY' + ('' if inside(cx, z0 - 0.3) else 'z') + ('' if inside(cx, z1 + 0.3) else 'Z')
                S.box('glow', x0 + 0.1, h * 0.55, z0 - 0.01, x1 - 0.1, h * 0.95, z1 + 0.01, skip)


def furn(fid):
    """The map's entry of a piece of furniture of this room (its outline x0, y0, x1, y1 or cx, cy, r, and its height h),
    for a room's file that shapes the piece itself (OWN_FURNITURE)."""
    return next(f for f in M['furn'] if f['room'] == RID and f['id'] == fid)


if ROUGH:
    # the pieces the room's file shapes itself (OWN_FURNITURE, requests R160, R163): no plain solid, still in `built`
    OWN_FURNITURE = tuple(OWN.get('OWN_FURNITURE', ()))
    _ids = [f['id'] for f in M['furn'] if f['room'] == RID]
    for _id in OWN_FURNITURE:
        if _id not in _ids:
            raise SystemExit('OWN_FURNITURE: %r is not a piece of furniture of %s in data/map.json (it has: %s)' % (_id, RID, ', '.join(_ids)))
    if OWN_FURNITURE and 'pieces' not in OWN:
        raise SystemExit('OWN_FURNITURE names %s, and the room\'s file has no pieces(R) to make them' % ', '.join(OWN_FURNITURE))
    # the pieces among them that still count as a wall for a lamp (LAMP_WALLS, request R310)
    LAMP_WALLS = tuple(OWN.get('LAMP_WALLS', ()))
    for _id in LAMP_WALLS:
        if _id not in OWN_FURNITURE:
            raise SystemExit('LAMP_WALLS: %r is not named in OWN_FURNITURE of %s (a piece the builder makes itself is a wall for a lamp already)' % (_id, RID))
        if furn(_id).get('shape') != 'rect':
            raise SystemExit('LAMP_WALLS: %r is no rectangle in data/map.json; a lamp hangs on a plain standing face' % (_id,))
    for f in M['furn']:
        if f['room'] == RID:
            if f['id'] not in OWN_FURNITURE:
                rough_furniture(f)
            BUILT.append(f['id'])
    if 'pieces' in OWN:
        OWN['pieces'](globals())
    # the pieces the game can show and leave out (R272): each is made, and each of its parts wears a surface of the room
    SHAPE_PARTS = {name: sorted(k.split('__', 1)[1] for k in S.parts if shape_of(k)[0] == name) for name in SHAPES}
    for _name, _parts in SHAPE_PARTS.items():
        if not _parts:
            raise SystemExit('SHAPES names %s, and pieces(R) made no part of it (a part of it is written as %s__wood)' % (_name, _name))
        for _part in _parts:
            if _part not in WEARS:
                raise SystemExit('SHAPES: the part %s__%s wears no surface of a rough room (it may be: %s, or a part that joins one)' % (_name, _part, ', '.join(sorted(WEARS))))

# The room's small lamps (ruled Dec 12, request R92): a room's own file names them,
# LAMPS = [{'kind': ..., 'at': (x, y, z)}], and a try into another folder may add some with
# --lamp kind:x,y,z;kind:x,y,z. A lamp that stands outside the building gets a fitting one can see through the
# glass: a plain hooded lantern on a bracket from the wall's outer face. The hood is what keeps its light a pool:
# its rim hangs HOOD[1] under the light, so nothing leaves it flatter than atan(HOOD[1] / HOOD[0]) under level.

SCOOP = (0.12, 0.09, 0.45, 0.09)      # an inside lamp's shade: half its width, how far its rim hangs under the light on the room's side and on the wall's side, how far its top stands over it
SCOOP_PLATE = (0.04, 0.06, 0.1)       # its wall plate: how far it stands past the shade to each side, under its wall side and over its top


def lamp_place(l):
    """Where a lamp of the room's file stands: its own 'at', or over the middle of the door it names ('door': a
    door's code on the map), look.lamps.<kind>.above over the door's head and .off out from this room's wall face.

    Under a low ceiling (request R134: over a 2.1 m door in a room 3.0 m high the light stood at the ceiling's
    height and its shade's top over the ceiling) the light stands lower: so low that its wall plate's top stays
    look.lamps.<kind>.under below the ceiling. Where the door has a surround it then stands BESIDE the door and
    not over it, its plate look.lamps.<kind>.beside clear of the surround: lowered over the door, the shade would
    stand in the surround's cap, with the cap's top a hand's breadth under the light. The side is the room's
    file's ('side': 'lo' or 'hi' along the wall), or else the side with more wall; the other side when the plate
    does not fit between the surround and the next opening or the corner."""
    if 'at' in l:
        return tuple(float(v) for v in l['at'])
    d = next(d for d in M['doors'] if d['code'] == l['door'])
    spec = json.load(open(os.path.join(ROOT, 'config', 'showcase.json')))['look']['lamps'][l['kind']]
    for r in runs():
        along, across = (d['x'], d['y']) if r['o'] == 'h' else (d['y'], d['x'])
        if (r['o'] == 'h') == (d['wall'] == 'h') and abs(across - r['at']) < 1e-6 and r['lo'] < along < r['hi']:
            high = (M['arch_h'] if d['kind'] == 'arch' else M['door_h']) + spec['above']
            fits = CEIL - spec['under'] - SCOOP[3] - SCOOP_PLATE[2]
            if high <= fits + 1e-9:
                return tuple(round(v, 4) for v in P(r, along, spec['off'], high))
            if 'surround' not in MOULD:
                return tuple(round(v, 4) for v in P(r, along, spec['off'], fits))
            ops = openings(r)
            o = next(o for o in ops if o['d'] is d)
            half = SCOOP[0] + SCOOP_PLATE[0]
            reach = lambda q: q['sur'] + 0.07 * (1.0 if q['arch'] else 0.72)      # a surround's cap, past the opening (surround)
            lo, hi = ends(r)
            spots = {'lo': o['a'] - reach(o) - spec['beside'] - half, 'hi': o['b'] + reach(o) + spec['beside'] + half}
            taken = [(q['a'] - reach(q), q['b'] + reach(q)) for q in ops] + [(q['a'] - 0.06, q['b'] + 0.06) for q in windows(r)]
            free = {k: s - half >= lo and s + half <= hi and not any(a < s + half and b > s - half for a, b in taken) for k, s in spots.items()}
            order = [l['side'], 'hi' if l['side'] == 'lo' else 'lo'] if 'side' in l else (['lo', 'hi'] if o['a'] - lo >= hi - o['b'] else ['hi', 'lo'])
            for k in order:
                if free[k]:
                    return tuple(round(v, 4) for v in P(r, spots[k], spec['off'], fits))
            raise SystemExit(f"lamp: no place beside door {l['door']} under this room's ceiling")
    raise SystemExit(f"lamp: door {l['door']} is not in a wall of this room")


LAMPS = [{'kind': l['kind'], 'at': lamp_place(l), **({'door': l['door']} if 'door' in l else {})} for l in OWN.get('LAMPS', [])] if ROUGH else list(HUNG)
TRY_LAMPS = [k for k in ('lamp', 'lamp-color', 'lamp-candela', 'lamp-back-samples', 'lamp-clamp', 'lamp-lens') if k in opt]
if TRY_LAMPS and os.path.abspath(opt['out']) == os.path.join(ROOT, 'public', 'rooms'):
    raise SystemExit('--' + TRY_LAMPS[0] + " is for a try into another folder (--out): a built room's lamps stand in its own file (LAMPS)")
for word in filter(None, opt.get('lamp', '').split(';')):
    kind_, at_ = word.split(':')      # kind:x,y,z, or kind:<a door's code> (with /lo or /hi for the side beside it)
    if ',' in at_:
        LAMPS.append({'kind': kind_, 'at': tuple(float(v) for v in at_.split(','))})
    else:
        door_, _, side_ = at_.partition('/')
        l_ = {'kind': kind_, 'door': door_, **({'side': side_} if side_ else {})}
        LAMPS.append({'kind': kind_, 'at': lamp_place(l_), 'door': door_})
HOOD = (0.12, 0.09, 0.09)      # half its width, how far its rim hangs under the light, how far its top stands over it
LENS = (0.05, 0.10, 0.5)       # a lantern's lens: half its width, how far it hangs under the hood's rim, the side of its square on the light sheet


def lamp_lens(l):
    """What a lamp's lens is written with on the light sheet (the sheet's own units; 0: the kind has no lens).
    --lamp-lens is for a try into another folder."""
    if 'lamp-lens' in opt:
        return float(opt['lamp-lens'])
    kinds = json.load(open(os.path.join(ROOT, 'config', 'showcase.json')))['look']['lamps']
    if 'hung' in l and 'lens' not in kinds[l['kind']]:
        return float(kinds['yard']['lens'])      # a hung lamp's glass, where its kind has no lens of its own: the yard lantern's, the one lens number there is (R276)
    return float(kinds[l['kind']].get('lens', 0.0))


# A lamp's fitting (the shade, its plate and stub, a hood and its bracket) is counted under this name whatever it is
# made of. In a room with no part of metal it is made of the room's plaster, and until Dec 12 it was then counted as
# 'wall': close_edges() took its faces for the room's skin and made them again as fans (request R187: the Restrooms
# in plaster only, 18 edges with a corner inside found, 4 left, 94 triangles more, MEASURED by room builder B).
FITTING = 'fitting'


def furniture_faces(high):
    """The standing faces of this room's plain rectangular furniture that reach up to `high`, written as runs() writes
    a wall (request R178: the night light inside the tomb chamber of Antiquities hangs on the chamber's own wall; no
    wall of the room stands near it). A slab on posts, a glass case and a piece the room's file shapes itself have no
    such face, unless the room's file names the piece in LAMP_WALLS (request R310)."""
    out = []
    for f in M['furn']:
        if f['room'] != RID or f.get('shape') != 'rect' or f.get('roof') or f['kind'] in ('glass', 'grate', 'rope') \
                or (f['id'] in OWN.get('OWN_FURNITURE', ()) and f['id'] not in OWN.get('LAMP_WALLS', ())) \
                or f['id'].startswith('plinth') or f['h'] < high:
            continue
        out += [{'o': 'h', 'at': f['y1'] - T, 'side': 1, 'lo': f['x0'], 'hi': f['x1']}, {'o': 'h', 'at': f['y0'] + T, 'side': -1, 'lo': f['x0'], 'hi': f['x1']},
                {'o': 'v', 'at': f['x1'] - T, 'side': 1, 'lo': f['y0'], 'hi': f['y1']}, {'o': 'v', 'at': f['x0'] + T, 'side': -1, 'lo': f['y0'], 'hi': f['y1']}]
    return out


def wall_lamp(l):
    """The fitting of a lamp inside the room: a scoop shade on a plate on the nearest wall, open downward and to
    the room. Its side toward the wall hangs low, so that the wall close under the lamp is not lit from a hand's
    breadth away (which would be the brightest thing in the room) and the light falls as a pool in front of the
    wall. Each face is there twice, outside and inside, so that the shade keeps the light in the bake."""
    x, y, z = l['at']
    w, rim, back, top = SCOOP

    def nearest(faces):
        best = None
        for r in faces:
            s, d = (x, r['side'] * (z - r['at']) - T) if r['o'] == 'h' else (z, r['side'] * (x - r['at']) - T)
            if r['lo'] <= s <= r['hi'] and d > 0 and (best is None or d < best[0]):
                best = (d, s, r)
        return best if best and w + 0.02 <= best[0] <= 0.5 else None

    # a wall of the room first; a piece of furniture's standing face only where no wall of the room is near enough
    best = nearest(runs()) or nearest(furniture_faces(y + top + SCOOP_PLATE[2]))
    if not best:
        return False                     # no wall near enough, or too near for a shade: a bare point
    d0, s0, r = best
    mat = 'iron' if 'metal' in S.parts else 'wall'
    e = 0.006

    def face(pts, want, inner):          # pts: (s, d, h) corners; the face, and the same again just inside it facing back
        for q, n in ((pts, want), (inner, tuple(-v for v in want))):
            a_, b_, c_ = q[0], q[1], q[3]
            du = math.dist(a_, b_); dv = math.dist(a_, c_)
            S.quad(mat, [P(r, *c) for c in q], [(0, 0), (du, 0), (du, dv), (0, dv)], N(r, n[1], n[2], n[0]), kind=FITTING)

    lo_r, lo_w, hi = y - rim, y - back, y + top
    # The inside is a box of its own, e inside the outer one on every side and under its top. Until Dec 12 each inner
    # face was as large as its outer one, so its edges lay in the planes of the outer faces beside it: along those
    # lines the lit inside and the dark outside stood at one depth, and the inside won single pixels (request R164:
    # a dotted pale line along the top of the shade and down its corners).
    hin, wi = hi - 0.015, w - e

    def low(d):                          # the height of a cheek's lower edge, d out from the wall
        return lo_w + (lo_r - lo_w) * (d - (d0 - w)) / (2 * w)

    # the top, the side to the room, the side to the wall, and the two cheeks (their lower edge runs from the one rim to the other)
    face([(s0 - w, d0 - w, hi), (s0 + w, d0 - w, hi), (s0 + w, d0 + w, hi), (s0 - w, d0 + w, hi)], (0, 0, 1),
         [(s0 - wi, d0 - wi, hin), (s0 + wi, d0 - wi, hin), (s0 + wi, d0 + wi, hin), (s0 - wi, d0 + wi, hin)])
    face([(s0 - w, d0 + w, lo_r), (s0 + w, d0 + w, lo_r), (s0 + w, d0 + w, hi), (s0 - w, d0 + w, hi)], (0, 1, 0),
         [(s0 - wi, d0 + wi, lo_r), (s0 + wi, d0 + wi, lo_r), (s0 + wi, d0 + wi, hin), (s0 - wi, d0 + wi, hin)])
    face([(s0 - w, d0 - w, lo_w), (s0 + w, d0 - w, lo_w), (s0 + w, d0 - w, hi), (s0 - w, d0 - w, hi)], (0, -1, 0),
         [(s0 - wi, d0 - wi, lo_w), (s0 + wi, d0 - wi, lo_w), (s0 + wi, d0 - wi, hin), (s0 - wi, d0 - wi, hin)])
    for sg in (-1, 1):
        S_ = s0 + sg * w
        face([(S_, d0 - w, lo_w), (S_, d0 + w, lo_r), (S_, d0 + w, hi), (S_, d0 - w, hi)], (sg, 0, 0),
             [(S_ - sg * e, d0 - wi, low(d0 - wi)), (S_ - sg * e, d0 + wi, low(d0 + wi)), (S_ - sg * e, d0 + wi, hin), (S_ - sg * e, d0 - wi, hin)])
    # the plate on the wall, and the stub that carries the shade. Each has four narrow sides: (s, s, h0, h1) is one that
    # stands, (s0, s1, h, h) one that lies. (Until Dec 12 the two that stand had no area: their corners were written
    # in pairs at one point, so the plate and the stub were open at both sides.)
    def sides(rows, d_a, d_b):
        for sa, sb, ha, hb, n in rows:
            long = (hb - ha) if sa == sb else (sb - sa)
            S.quad(mat, [P(r, sa, d_a, ha), P(r, sb, d_a, hb), P(r, sb, d_b, hb), P(r, sa, d_b, ha)],
                   [(0, 0), (long, 0), (long, d_b - d_a), (0, d_b - d_a)], N(r, 0, n[2], n[0]), kind=FITTING)

    a0, a1, b0, b1 = s0 - w - SCOOP_PLATE[0], s0 + w + SCOOP_PLATE[0], lo_w - SCOOP_PLATE[1], hi + SCOOP_PLATE[2]
    S.quad(mat, [P(r, a0, 0.02, b0), P(r, a1, 0.02, b0), P(r, a1, 0.02, b1), P(r, a0, 0.02, b1)], [(0, 0), (a1 - a0, 0), (a1 - a0, b1 - b0), (0, b1 - b0)], N(r), kind=FITTING)
    sides(((a0, a0, b0, b1, (-1, 0, 0)), (a1, a1, b0, b1, (1, 0, 0)), (a0, a1, b0, b0, (0, 0, -1)), (a0, a1, b1, b1, (0, 0, 1))), 0.0, 0.02)
    if d0 - w > 0.02 + 1e-6:
        sides(((s0 - 0.03, s0 - 0.03, hi - 0.06, hi, (-1, 0, 0)), (s0 + 0.03, s0 + 0.03, hi - 0.06, hi, (1, 0, 0)),
               (s0 - 0.03, s0 + 0.03, hi - 0.06, hi - 0.06, (0, 0, -1)), (s0 - 0.03, s0 + 0.03, hi, hi, (0, 0, 1))), 0.02, d0 - w)
    return 'inside'


CAGE = (0.045, 0.062, 0.068, 0.022)      # a hung lamp's cage: its half width, how far its cap stands over the light, how far its foot ring hangs under it, half the width of its glass


def hung_lamp(l):
    """The body of a lamp that hangs from a tube along z at the height l['hung'] (the court's scaffold, request R276):
    a caged hand lamp. A hook of rod over the tube, a grip, a round cap, six wires down to a foot ring, and inside
    them the glass. The foot is a ring and not a plate, so that the floor under the lamp is not in its shadow.
    The glass is made as a lantern's lens is (request R128): five quads of the room's plaster left out of the bake,
    whose texels of the light sheet are written with the lamp's own colour, on one square of the sheet LENS[2] m a
    side. It costs no draw call: steel and plaster are parts the court has."""
    x, y, z = l['at']
    w, cap, foot, g = CAGE
    yb, rod = l['hung'], 0.004
    top = y + cap + 0.012 + 0.09                              # the grip's head
    # the hook: up from the grip, out to one side under the tube, up past it, back over its top
    reach = 0.024 + rod + 0.002
    way = [(x, top - 0.004, z), (x, yb - reach, z), (x + reach, yb - reach, z), (x + reach, yb + reach, z), (x - 0.014, yb + reach, z)]
    for a, b in zip(way, way[1:]):
        tube('steel', a, b, r=rod)
    tube('steel', (x, y + cap + 0.012, z), (x, top, z), r=0.017)                    # the grip
    tube('steel', (x, y + cap, z), (x, y + cap + 0.012, z), r=w)                     # the cap
    ring = [(x + (w - 0.003) * math.cos(math.pi * i / 3), z + (w - 0.003) * math.sin(math.pi * i / 3)) for i in range(6)]
    for i, (rx, rz) in enumerate(ring):
        tube('steel', (rx, y - foot, rz), (rx, y + cap, rz), r=0.0025, sides=4, caps='')          # a wire
        nx_, nz_ = ring[(i + 1) % 6]
        tube('steel', (rx, y - foot, rz), (nx_, y - foot, nz_), r=0.003, sides=4)                  # the foot ring, piece by piece
    lay = LENS[2]
    la = [(0, 0), (lay, 0), (lay, lay), (0, lay)]
    b0, b1 = y - foot + 0.006, y + cap
    n_ = LAMPS.index(l)
    for (xa, za), (xb, zb), want in (((x - g, z - g), (x + g, z - g), (0, 0, -1)), ((x + g, z - g), (x + g, z + g), (1, 0, 0)),
                                    ((x + g, z + g), (x - g, z + g), (0, 0, 1)), ((x - g, z + g), (x - g, z - g), (-1, 0, 0))):
        S.quad('wall', [(xa, b0, za), (xb, b0, zb), (xb, b1, zb), (xa, b1, za)], [(0, 0), (2 * g, 0), (2 * g, b1 - b0), (0, b1 - b0)], want,
               lay=la, patch=f'lens{n_}', kind='lens', write=n_)
    S.quad('wall', [(x - g, b0, z - g), (x + g, b0, z - g), (x + g, b0, z + g), (x - g, b0, z + g)], [(0, 0), (2 * g, 0), (2 * g, 2 * g), (0, 2 * g)], (0, -1, 0),
           lay=la, patch=f'lens{n_}', kind='lens', write=n_)
    return 'inside'


def lantern(l):
    if 'hung' in l:
        return hung_lamp(l)
    x, y, z = l['at']
    w, rim, top = HOOD
    out = [(-x, 'x', -1), (x - M['W'], 'x', 1), (-z, 'z', -1), (z - M['H'], 'z', 1)]
    far, axis, sign = max(out)
    if far < 0:
        return wall_lamp(l)              # inside the building
    if far < T + w:
        return False                     # too near the wall for a hood: a bare point
    mat = 'iron' if 'metal' in S.parts else 'wall'
    S.box(mat, x - w, y - rim, z - w, x + w, y + top, z + w, 'y', kind=FITTING)
    e, y0, y1 = 0.006, y - rim, y + top - 0.015
    for X, want in ((x - w + e, (1, 0, 0)), (x + w - e, (-1, 0, 0))):
        S.quad(mat, [(X, y0, z - w), (X, y0, z + w), (X, y1, z + w), (X, y1, z - w)], [(0, 0), (2 * w, 0), (2 * w, y1 - y0), (0, y1 - y0)], want, kind=FITTING)
    for Z, want in ((z - w + e, (0, 0, 1)), (z + w - e, (0, 0, -1))):
        S.quad(mat, [(x - w, y0, Z), (x + w, y0, Z), (x + w, y1, Z), (x - w, y1, Z)], [(0, 0), (2 * w, 0), (2 * w, y1 - y0), (0, y1 - y0)], want, kind=FITTING)
    S.quad(mat, [(x - w, y1, z - w), (x + w, y1, z - w), (x + w, y1, z + w), (x - w, y1, z + w)], [(0, 0), (2 * w, 0), (2 * w, 2 * w), (0, 2 * w)], (0, -1, 0), kind=FITTING)
    if lamp_lens(l) > 0:
        # The lens (request R128): a small glass under the hood's mouth, so that the pool on the floor has a source
        # a player can see through the window; the hood alone showed as a small dark box. Nothing of it is live
        # and it costs no draw call: it is five quads of the room's plaster, left out of the bake (the lamp's light
        # passes where it hangs), whose texels of the light sheet are written with the lamp's colour at
        # look.lamps.<kind>.lens. All five lie on one square of the sheet, LENS[2] m a side, so that the square
        # holds whole texels at any size of sheet.
        lw, drop, lay = LENS
        la = [(0, 0), (lay, 0), (lay, lay), (0, lay)]
        b0, b1 = y - rim - drop, y - rim + 0.02
        n_ = LAMPS.index(l)
        for (xa, za), (xb, zb), want in (((x - lw, z - lw), (x + lw, z - lw), (0, 0, -1)), ((x + lw, z - lw), (x + lw, z + lw), (1, 0, 0)),
                                        ((x + lw, z + lw), (x - lw, z + lw), (0, 0, 1)), ((x - lw, z + lw), (x - lw, z - lw), (-1, 0, 0))):
            S.quad('wall', [(xa, b0, za), (xb, b0, zb), (xb, b1, zb), (xa, b1, za)], [(0, 0), (2 * lw, 0), (2 * lw, b1 - b0), (0, b1 - b0)], want,
                   lay=la, patch=f'lens{n_}', kind='lens', write=n_)
        S.quad('wall', [(x - lw, b0, z - lw), (x + lw, b0, z - lw), (x + lw, b0, z + lw), (x - lw, b0, z + lw)], [(0, 0), (2 * lw, 0), (2 * lw, 2 * lw), (0, 2 * lw)], (0, -1, 0),
               lay=la, patch=f'lens{n_}', kind='lens', write=n_)
    # the bracket: an arm from the wall's outer face to over the hood, and a plate on the wall
    face = (0 if sign < 0 else (M['W'] if axis == 'x' else M['H'])) + sign * T
    a0, a1 = sorted((face, x if axis == 'x' else z))
    if axis == 'x':
        S.box(mat, a0, y + top, z - 0.02, a1, y + top + 0.04, z + 0.02, 'xX', kind=FITTING)
        S.box(mat, min(face, face + sign * 0.02), y - 0.1, z - 0.06, max(face, face + sign * 0.02), y + top + 0.14, z + 0.06, 'x' if sign > 0 else 'X', kind=FITTING)
    else:
        S.box(mat, x - 0.02, y + top, a0, x + 0.02, y + top + 0.04, a1, 'zZ', kind=FITTING)
        S.box(mat, x - 0.06, y - 0.1, min(face, face + sign * 0.02), x + 0.06, y + top + 0.14, max(face, face + sign * 0.02), 'z' if sign > 0 else 'Z', kind=FITTING)
    return 'outside'


LANTERNS = [lantern(l) for l in LAMPS]

PROPS = []      # the fixed fittings this file holds, for the report
COURT_THINGS = []   # the court's own lines of the night's things (own_things): the warning of the fault at the amplifier cupboard (R454)
if RID == 'sculpture':
    job = next(j for j in M['jobs'] if j['room'] == RID)
    amp_cupboard(job['wx'], job['wy'])
    COURT_THINGS.append(amp_warning(job['code'], job['wx'], job['wy']))
    PROPS.append('amp cupboard, conduit and horn (' + job['code'] + ')')
    for sw in M['switches']:
        if sw['room'] == RID:
            # the map's point lies on the edge of the arch's surround: the switch is drawn 14 cm along, in the
            # middle of the plain strip between the surround and the first wall panel
            light_switch(ROOM['rects'][0][2] - T, 34.44)
            PROPS.append('light switch')
    for cam in M['cams']:
        if cam['room'] == RID:
            security_camera(cam, ROOM['rects'][0][1] + T)
            PROPS.append('security camera ' + cam['code'])


# ---------------------------------------------------------------------------------------------------------------
# --props 1 [--props-out public/props] [--props-look DIR]: the room's loose props, the things that can be knocked
# over, carried or broken. Each is a model file of its own, built about its own foot point on the floor (x and z
# across, y up) from the same primitives as the room. The game stands it at its map point (data/props.json) and
# lights it from the room's air lattice. A part is named <piece>__<surface>: a piece is what moves as one body.
# The room's own file is not written in this mode.

def clear_tube(mat, a, b, r, sides=8, caps='ab'):
    """A wooden pole on a scan of boards laid side by side: the tube is started at a place on the scan where its
    whole girth lies inside one scanned board, clear of the joint lines."""
    global tubes
    girth = 2 * math.pi * r
    while True:
        u = (3.0 * mix(tubes + 1, 11)) % SCAN_SIZE / SCAN_SIZE
        if any(lo + 0.01 <= u and u + girth / SCAN_SIZE <= hi - 0.01 for lo, hi in SCAN_BOARDS):
            break
        tubes += 1
    tube(mat, a, b, r, sides, caps)


def slab(mat, at, outline, t, k=1.0, shift=(0.0, 0.0)):
    """A flat plate t thick. outline: four (u, v) corners, anticlockwise seen from the front; at(u, v, w) gives
    the point u across, v up the plate and w out from its back. k: how many metres of the scan lie on a metre."""
    f = [at(u, v, t) for u, v in outline]
    b = [at(u, v, 0.0) for u, v in outline]
    o, p = at(0.0, 0.0, 0.0), at(0.0, 0.0, 1.0)
    n = unit((p[0] - o[0], p[1] - o[1], p[2] - o[2]))
    uv = [((u + shift[0]) * k, (v + shift[1]) * k) for u, v in outline]
    S.quad(mat, f, uv, n)
    S.quad(mat, b, [(-(u + shift[0]) * k + 0.61, (v + shift[1]) * k + 0.37) for u, v in outline], (-n[0], -n[1], -n[2]))
    for i in range(4):
        j = (i + 1) % 4
        e = (f[j][0] - f[i][0], f[j][1] - f[i][1], f[j][2] - f[i][2])
        ln = math.sqrt(e[0] ** 2 + e[1] ** 2 + e[2] ** 2)
        out = (e[1] * n[2] - e[2] * n[1], e[2] * n[0] - e[0] * n[2], e[0] * n[1] - e[1] * n[0])
        S.quad(mat, [b[i], b[j], f[j], f[i]], [(uv[i][0], uv[i][1]), (uv[i][0] + ln * k, uv[i][1]), (uv[i][0] + ln * k, uv[i][1] + t * k), (uv[i][0], uv[i][1] + t * k)], out)


def stroke(mat, at, a, b, wide, w):
    """A printed line from a to b (u, v on a plate), `wide` across, lying w out from the plate's back."""
    d = (b[0] - a[0], b[1] - a[1])
    ln = math.hypot(d[0], d[1])
    px, py = -d[1] / ln * wide / 2, d[0] / ln * wide / 2
    o, p = at(0.0, 0.0, 0.0), at(0.0, 0.0, 1.0)
    pts = [(a[0] - px, a[1] - py), (b[0] - px, b[1] - py), (b[0] + px, b[1] + py), (a[0] + px, a[1] + py)]
    S.quad(mat, [at(u, v, w) for u, v in pts], pts, (p[0] - o[0], p[1] - o[1], p[2] - o[2]))


def printed(mat, at, pts, w):
    o, p = at(0.0, 0.0, 0.0), at(0.0, 0.0, 1.0)
    S.quad(mat, [at(u, v, w) for u, v in pts], pts, (p[0] - o[0], p[1] - o[1], p[2] - o[2]))


def cord(mat, pts, r, sides=6):
    """A limp round cord through the points pts, shaded round. One ring stands at every point, turned to the bend
    there, and the frame is carried along without twisting, so the cord has no gap at a bend. Its far end is closed.
    Texture: the cord unrolled (round the girth, along the length), each cord at its own place on the scan."""
    global tubes
    tubes += 1
    n = len(pts)
    w = unit(tuple(pts[1][k] - pts[0][k] for k in range(3)))
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = unit((w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]))
    rings, run, L = [], [], 0.0
    for i in range(n):
        a, b = pts[max(i - 1, 0)], pts[min(i + 1, n - 1)]
        w = unit(tuple(b[k] - a[k] for k in range(3)))
        dot = u[0] * w[0] + u[1] * w[1] + u[2] * w[2]
        u = unit((u[0] - dot * w[0], u[1] - dot * w[1], u[2] - dot * w[2]))
        v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
        if i:
            L += math.sqrt(sum((pts[i][k] - pts[i - 1][k]) ** 2 for k in range(3)))
        run.append(L)
        ring = []
        for j in range(sides + 1):
            t = 2 * math.pi * (j % sides) / sides
            c, sn = math.cos(t), math.sin(t)
            ring.append((u[0] * c + v[0] * sn, u[1] * c + v[1] * sn, u[2] * c + v[2] * sn))
        rings.append(ring)
    girth = 2 * math.pi * r
    at = (3.0 * mix(tubes, 11), 3.0 * mix(tubes, 12))
    S.patch()
    for i in range(n - 1):
        for j in range(sides):
            m0, m1, m2, m3 = rings[i][j], rings[i][j + 1], rings[i + 1][j + 1], rings[i + 1][j]
            g0, g1 = girth * j / sides, girth * (j + 1) / sides
            q = [tuple(pts[i][k] + r * m0[k] for k in range(3)), tuple(pts[i][k] + r * m1[k] for k in range(3)),
                 tuple(pts[i + 1][k] + r * m2[k] for k in range(3)), tuple(pts[i + 1][k] + r * m3[k] for k in range(3))]
            lay = [(g0, run[i]), (g1, run[i]), (g1, run[i + 1]), (g0, run[i + 1])]
            S.quad(mat, q, [(g + at[0], h + at[1]) for g, h in lay], (m0[0] + m1[0], m0[1] + m1[1], m0[2] + m1[2]),
                   ns=[m0, m1, m2, m3], lay=lay)
    # the far end: a blunt tip, drawn in to a third of the girth
    tip = tuple(pts[-1][k] + 0.6 * r * w[k] for k in range(3))
    for j in range(sides):
        m0, m1 = rings[-1][j], rings[-1][j + 1]
        g0, g1 = girth * j / sides, girth * (j + 1) / sides
        q = [tuple(pts[-1][k] + r * m0[k] for k in range(3)), tuple(pts[-1][k] + r * m1[k] for k in range(3)),
             tuple(tip[k] + 0.3 * r * m1[k] for k in range(3)), tuple(tip[k] + 0.3 * r * m0[k] for k in range(3))]
        lay = [(g0, L), (g1, L), (g1, L + r), (g0, L + r)]
        e0 = unit((m0[0] + w[0], m0[1] + w[1], m0[2] + w[2])); e1 = unit((m1[0] + w[0], m1[1] + w[1], m1[2] + w[2]))
        S.quad(mat, q, [(g + at[0], h + at[1]) for g, h in lay], (m0[0] + m1[0] + w[0], m0[1] + m1[1] + w[1], m0[2] + m1[2] + w[2]),
               ns=[m0, m1, e1, e0], lay=lay)
    S.done()


def smooth_path(pts, cuts=2):
    """The points pts joined by a smooth curve (Catmull-Rom), with `cuts` pieces to every span."""
    out = []
    n = len(pts)
    for i in range(n - 1):
        p0, p1, p2, p3 = pts[max(i - 1, 0)], pts[i], pts[i + 1], pts[min(i + 2, n - 1)]
        for c in range(cuts):
            t = c / cuts
            out.append(tuple(0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t
                                    + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t) for k in range(3)))
    out.append(pts[-1])
    return out


def prop_mop_bucket():
    """Noise maker N18, first half: a galvanised mop bucket, its wire handle fallen against its side, a cone
    wringer hooked inside its rim, grey water in the bottom, and a string mop standing in the wringer.
    Pieces: bucket, mop."""
    g = 'bucket__galv'
    rb, rt, h = 0.115, 0.155, 0.300
    rad = lambda y: rb + (rt - rb) * y / h
    wall = [(0.0, 0.010), (rb - 0.016, 0.010), (rb - 0.008, 0.0), (rb, 0.0), (rb + 0.002, 0.006)]
    for y in (0.105, 0.195):                                   # two pressed ribs
        wall += [(rad(y - 0.009), y - 0.009), (rad(y) + 0.0035, y - 0.003), (rad(y) + 0.0035, y + 0.003), (rad(y + 0.009), y + 0.009)]
    wall += [(rad(0.292), 0.292), (rt + 0.006, 0.296), (rt + 0.007, 0.302), (rt + 0.004, 0.307), (rt - 0.001, 0.307),    # the rolled rim
             (rt - 0.0035, 0.300), (rb + 0.0005, 0.014), (0.0, 0.014)]                                                    # and down the inside
    lathe(g, (0.0, 0.0, 0.0), AY, wall, 24)
    lathe('bucket__water', (0.0, 0.0, 0.0), AY, [(rad(0.085) - 0.002, 0.085), (0.0, 0.085)], 24)
    # the ears and the wire handle, fallen toward -z until its wooden grip rests on the wall
    ye, R, fall = 0.276, 0.168, math.radians(112)
    for sx in (-1, 1):
        obox(g, (sx * (rad(ye) + 0.004), ye - 0.004, 0.0), AX, AY, AZ, 0.004, 0.022, 0.013)
    arc = lambda phi: (R * math.cos(phi), ye + R * math.sin(phi) * math.cos(fall), -R * math.sin(phi) * math.sin(fall))
    n = 16
    for i in range(n):
        tube(g, arc(math.pi * i / n), arc(math.pi * (i + 1) / n), 0.0032, 6, '')
    half = 0.046 / R
    clear_tube('bucket__mopwood', arc(math.pi / 2 - half), arc(math.pi / 2 + half), 0.011, 8, 'ab')
    # the cone wringer, hung inside the rim on the +z side by two straps
    zc = 0.075
    lathe(g, (0.0, 0.0, zc), AY, [(0.040, 0.185), (0.070, 0.322), (0.074, 0.326), (0.074, 0.330), (0.069, 0.330), (0.0685, 0.322), (0.0385, 0.185)], 20)
    for sx in (-1, 1):       # the bucket is round: at x = 0.052 its rim lies at z = 0.153
        obox(g, (sx * 0.052, 0.3095, 0.1385), AX, AY, AZ, 0.009, 0.0015, 0.0215)
        obox(g, (sx * 0.052, 0.296, 0.1585), AX, AY, AZ, 0.009, 0.015, 0.0015)
    # the mop: its head pressed into the cone, the handle leaning a little
    H0 = (0.0, 0.300, zc)
    d = unit((math.sin(math.radians(3)), math.cos(math.radians(11)), math.sin(math.radians(11))))
    on = lambda s: (H0[0] + d[0] * s, H0[1] + d[1] * s, H0[2] + d[2] * s)
    lathe('mop__mophead', on(-0.100), d, [(0.0, 0.0), (0.030, 0.004), (0.048, 0.030), (0.060, 0.075), (0.064, 0.105), (0.058, 0.128), (0.040, 0.140), (0.0, 0.143)], 12)
    lathe('mop__galv', on(0.036), d, [(0.0, 0.0), (0.030, 0.0), (0.030, 0.012), (0.018, 0.030), (0.016, 0.075), (0.0125, 0.078)], 10)
    clear_tube('mop__mopwood', on(0.105), on(1.25), 0.0125, 8, 'b')
    # the head's cords: a heap from the socket out over the cone's lip. Those toward the near wall go on over the
    # bucket's rim and hang down its outside; the rest hang into the bucket along the cone, clear of the water
    C = (0.0, 0.330, zc)
    T = on(0.034)
    rim_out = lambda b: -zc * math.cos(b) + math.sqrt(0.170 ** 2 - (zc * math.sin(b)) ** 2)
    N = 46
    for k in range(N):
        a = 2 * math.pi * (k + 0.8 * (mix(k, 71) - 0.5)) / N
        if a > math.pi:
            a -= 2 * math.pi
        outside = abs(a) < math.radians(50)
        rs = 0.0050 + 0.0017 * mix(k, 74)
        sway = math.radians(12.0) * (mix(k, 75) - 0.5)
        lift = 0.005 * mix(k, 76)
        drop = 0.045 + 0.125 * mix(k, 72) ** 1.5

        def at(rho, y, t, o=C):
            b = a + sway * t
            return (o[0] + rho * math.sin(b), y, o[2] + rho * math.cos(b))

        pts = [at(0.020, T[1] + 0.002, 0.0, T), at(0.046, T[1] + 0.014 + lift, 0.1, T), at(0.0745, C[1] + rs + 0.001 + 0.4 * lift, 0.25)]
        if outside:
            ro = lambda t: rim_out(a + sway * t) + rs
            pts += [at(ro(0.45) - 0.003, 0.309 + rs, 0.45), at(ro(0.6) + 0.002, 0.286, 0.6),
                    at(ro(0.8) + 0.003, 0.286 - 0.5 * drop, 0.8), at(ro(1.0) + 0.002, 0.286 - drop, 1.0)]
        else:
            lean = lambda y: 0.0835 - 0.27 * (0.318 - y)
            y1 = max(0.286 - drop, 0.112)
            pts += [at(0.0835, 0.318, 0.45), at(lean(0.286), 0.286, 0.6), at(lean(0.5 * (0.286 + y1)), 0.5 * (0.286 + y1), 0.8),
                    at(lean(y1), y1, 1.0)]
        cord('mop__mophead', smooth_path(pts, 2), rs, 6)


def prop_floor_sign():
    """Noise maker N18, second half: a yellow folding floor sign, two leaves hinged along the top, with the
    slipping-figure warning printed on both outer faces and no words. One piece."""
    y, pr = 'sign__signyellow', 'sign__print'
    L, lean, t = 0.64, math.radians(13), 0.006
    hw = lambda v: 0.150 - 0.030 * v / L
    for s in (1, -1):
        ev = (0.0, math.cos(lean), -s * math.sin(lean))
        nn = (0.0, math.sin(lean), s * math.cos(lean))
        foot = (0.0, 0.0, s * L * math.sin(lean))
        at = lambda u, v, w, ev=ev, nn=nn, foot=foot, s=s: (foot[0] + s * u, foot[1] + v * ev[1] + w * nn[1], foot[2] + v * ev[2] + w * nn[2])
        sh = (0.4 + 0.9 * s, 0.2)
        slab(y, at, [(-hw(0.0), 0.0), (-0.085, 0.0), (-0.085, 0.09), (-hw(0.09), 0.09)], t, 3.0, sh)       # two feet
        slab(y, at, [(0.085, 0.0), (hw(0.0), 0.0), (hw(0.09), 0.09), (0.085, 0.09)], t, 3.0, sh)
        slab(y, at, [(-hw(0.09), 0.09), (hw(0.09), 0.09), (hw(L), L), (-hw(L), L)], t, 3.0, sh)             # the panel
        # the warning triangle and the slipping figure, printed 0.8 mm proud of the face
        w = t + 0.0008
        vc, side, band = 0.365, 0.21, 0.016
        ht = side * math.sqrt(3) / 2
        G = (0.0, vc + 0.125 - ht * 2 / 3)
        outer = [(0.0, vc + 0.125), (-side / 2, vc + 0.125 - ht), (side / 2, vc + 0.125 - ht)]
        k = 1 - band / (side / (2 * math.sqrt(3)))
        inner = [(G[0] + (p[0] - G[0]) * k, G[1] + (p[1] - G[1]) * k) for p in outer]
        for i in range(3):
            j = (i + 1) % 3
            printed(pr, at, [outer[i], outer[j], inner[j], inner[i]], w)
        o = (0.0, vc - 0.012)
        mm = lambda a, b: (o[0] + a / 1000.0, o[1] + b / 1000.0)
        ring = [mm(-16 + 7.5 * math.cos(math.pi * i / 6), 27 + 7.5 * math.sin(math.pi * i / 6)) for i in range(12)]   # the head
        for q in ((0, 1, 2, 3), (0, 3, 4, 11), (11, 4, 5, 10), (10, 5, 6, 9), (9, 6, 7, 8)):
            printed(pr, at, [ring[i] for i in q], w)
        stroke(pr, at, mm(-12, 18), mm(4, -4), 0.0085, w)      # the body, falling back
        stroke(pr, at, mm(4, -4), mm(27, -13), 0.0062, w)      # one leg kicked out
        stroke(pr, at, mm(27, -13), mm(33, -6), 0.0055, w)
        stroke(pr, at, mm(4, -4), mm(21, -24), 0.0062, w)      # the other sliding away
        stroke(pr, at, mm(-9, 13), mm(-27, 5), 0.0052, w)      # arms thrown out
        stroke(pr, at, mm(-9, 13), mm(9, 21), 0.0052, w)
    top = L * math.cos(lean)
    tube(y, (-0.118, top + 0.001, 0.0), (0.118, top + 0.001, 0.0), 0.0085, 8, 'ab')


def prop_bust_pedestal():
    """Noise maker N19: a thin turned pedestal in dark wood, 1.10 m tall, that carries a plaster bust. The bust is
    a model of its own, a scanned cast made ready by pipeline/blender/statue.py (`plaster_bust`), and stands on the top.
    Pieces: pedestal."""
    turned = [(0.0, 0.0), (0.158, 0.0), (0.160, 0.004), (0.160, 0.028), (0.152, 0.036), (0.128, 0.044), (0.098, 0.056), (0.078, 0.076),
              (0.070, 0.100), (0.070, 0.108), (0.084, 0.114), (0.088, 0.122), (0.084, 0.130), (0.070, 0.136), (0.062, 0.150),
              (0.066, 0.185), (0.074, 0.225), (0.076, 0.265), (0.072, 0.320), (0.062, 0.420), (0.050, 0.540), (0.040, 0.660),
              (0.036, 0.750), (0.036, 0.770), (0.048, 0.776), (0.052, 0.786), (0.048, 0.796), (0.038, 0.802), (0.036, 0.830),
              (0.040, 0.900), (0.052, 0.960), (0.078, 1.010), (0.112, 1.040), (0.126, 1.050), (0.126, 1.058), (0.138, 1.062),
              (0.140, 1.066), (0.140, 1.094), (0.136, 1.100), (0.0, 1.100)]
    lathe('pedestal__turned', (0.0, 0.0, 0.0), AY, turned, 20, turn=True)


# where each loose prop stands: x, z on the map and a turn about the upright (degrees, anticlockwise seen from above)
LOOSE = {
    'sculpture': [
        ('mop_bucket', prop_mop_bucket, [{'code': 'N18', 'x': 11.05, 'z': 30.95, 'rot': 35.0}], []),
        ('floor_sign', prop_floor_sign, [{'code': 'N18', 'x': 10.55, 'z': 31.50, 'rot': -12.0}], []),
        ('bust_pedestal', prop_bust_pedestal, [{'code': 'N19', 'x': 18.4, 'z': 34.8, 'rot': -90.0}], []),
    ],
}

# Loose shapes from two more places (request R286, ruled Dec 14), built exactly as the court's above:
#   - a rough room's own file sets LOOSE = [...] for the things that belong to that room (--room <room> --props 1);
#   - pipeline/blender/loose.py, the file of no room, sets the same list for the shapes that belong to no room: one a
#     kind of thing that stands in many rooms (--loose 1; no --room with it, so no room's numbers reach its files).
# One entry of such a list:
#   {'name': 'tin',                the model's name: public/props/tin.glb, and its entry in data/props.json
#    'make': tin,                  def tin(R): builds it with this file's names (R['S'], R['obox'], R['tube'], ...) about
#                                  its own foot point: x and z across, y up, standing on y = 0. A part is named
#                                  <piece>__<surface>; a surface is one of data/materials.json "props" or, for a plain
#                                  thing of the rough pass, one of its "rough" surfaces (wood, metal, plaster, boards)
#    'place': [{'code': 'N7', 'room': 'storage', 'x': 3.2, 'z': 4.0, 'rot': 90.0}],
#                                  where it stands: the map's code of the thing it is, the room, the map point, the turn
#                                  about the upright (degrees), and 'y' for what it stands on. In a room's file `room`
#                                  may be left out. No place at all: the model is built and listed, and nothing stands.
#    'foot': 'hinge',              left out: the foot point is the thing's own middle on the floor. 'hinge': a door leaf,
#                                  built about its hinge line at the floor: the hinge line is the upright through
#                                  (0, 0), the leaf runs from there along +x and lies evenly on both sides of z = 0, so
#                                  one shape serves either hand. The build stops if the shape does not stand so.
#    'stand_ins': [],              pieces that only stand in for something still to come (left out as a rule)
#    'copies': True}               left out: every place is a body by name (src/world/props.js). True: the shape is a
#                                  kind that stands in many places and is drawn as copies of one mesh a surface, each
#                                  lit by the air at its own place (src/world/copies.js): a kind of noise maker, the
#                                  leaf of a fire door. Its record says `copies`: true. Such a shape may stand more than
#                                  once under one code (the two leaves of one door), and a place of a leaf says 'swing':
#                                  1 or -1, the way round the upright (anticlockwise seen from above is 1) that opens it
#                                  toward the side it stands open on.
# pipeline/blender/loose.py is handed the map as MAP (data/map.json), so that it places a kind where the map has the things.
# Every such model is listed with `night`: true: the night's rules show it, leave it out and move it by its code
# (src/world/props.js), so it has no unit of its own in the table of what is seen (pipeline/visible.mjs).
LOOSE_FILE = os.path.join(ROOT, 'pipeline', 'blender', 'loose.py')


def loose_entries():
    """The loose shapes this run builds: [(name, make, places, stand_ins, foot, of the night, the recipe)]."""
    if opt.get('loose'):
        if '--room' in argv:
            raise SystemExit('--loose 1 builds the shapes that belong to no room: leave --room out')
        own, where = {'MAP': M}, 'pipeline/blender/loose.py'
        exec(compile(open(LOOSE_FILE).read(), LOOSE_FILE, 'exec'), own)
        how = {'tool': 'Blender ' + bpy.app.version_string,
               'command': 'blender --background --factory-startup --python pipeline/blender/room.py -- --loose 1',
               'inputs': ['pipeline/blender/room.py', where]}
        entries = own.get('LOOSE', [])
    elif RID in LOOSE:
        return [(pid, (lambda R, make=make: make()), places, stand_ins, None, False, False, recipe(' --props 1')) for pid, make, places, stand_ins in LOOSE[RID]]
    else:
        where, how, entries = 'pipeline/blender/rooms/%s.py' % RID, recipe(' --props 1'), OWN.get('LOOSE', [])
    rooms = [r['id'] for r in M['rooms']]
    out = []
    for e in entries:
        if not isinstance(e, dict) or set(e) - {'name', 'make', 'place', 'foot', 'stand_ins', 'copies'} or not {'name', 'make'} <= set(e):
            raise SystemExit('LOOSE in %s: an entry is {name, make, place, foot, stand_ins, copies}; this one is %r' % (where, e))
        name = e['name']
        if not isinstance(name, str) or not name or '__' in name or not all(c.islower() or c.isdigit() or c == '_' for c in name) or name[0] == '_' or name[-1] == '_':
            raise SystemExit('LOOSE in %s: %r is no name for a model; small letters, digits and single underscores' % (where, name))
        if name in [o[0] for o in out] or any(name == pid for lst in LOOSE.values() for pid, *_ in lst):
            raise SystemExit('LOOSE in %s: the name %s is taken' % (where, name))
        if not callable(e['make']):
            raise SystemExit('LOOSE in %s: the make of %s is no function' % (where, name))
        if e.get('foot') not in (None, 'hinge'):
            raise SystemExit('LOOSE in %s: the foot of %s is %r; it is left out or \'hinge\'' % (where, name, e.get('foot')))
        if e.get('copies') not in (None, True):
            raise SystemExit('LOOSE in %s: the copies of %s is %r; it is left out or True' % (where, name, e.get('copies')))
        places = []
        for pl in e.get('place', []):
            pl = dict(pl) if isinstance(pl, dict) else {}
            if not opt.get('loose'):
                pl.setdefault('room', RID)
            if set(pl) - {'code', 'room', 'x', 'y', 'z', 'rot', 'swing'} or not {'code', 'room', 'x', 'z'} <= set(pl) or not isinstance(pl['code'], str) or not pl['code'] \
                    or any(isinstance(pl[k], bool) or not isinstance(pl[k], (int, float)) or pl[k] != pl[k] for k in ('x', 'y', 'z', 'rot') if k in pl):
                raise SystemExit('LOOSE in %s: a place of %s is {code, room, x, z, rot, y} with numbers; this one is %r' % (where, name, pl))
            if 'swing' in pl and (pl['swing'] not in (1, -1) or e.get('foot') != 'hinge' or not e.get('copies')):
                raise SystemExit('LOOSE in %s: the swing of a place is 1 or -1, on a leaf (foot: hinge) that is drawn as copies; %s has %r' % (where, name, pl))
            if pl['room'] not in rooms:
                raise SystemExit('LOOSE in %s: %s stands in %r, which is no room of data/map.json' % (where, name, pl['room']))
            places.append(pl)
        if not e.get('copies') and len({pl['code'] for pl in places}) != len(places):
            raise SystemExit('LOOSE in %s: %s stands twice under one code' % (where, name))
        out.append((name, e['make'], places, list(e.get('stand_ins', [])), e.get('foot'), True, bool(e.get('copies')), how))
    return out


if opt.get('props') or opt.get('loose'):
    PROP_COLOUR = {'galv': (0.42, 0.44, 0.45, 1), 'water': (0.03, 0.03, 0.03, 1), 'mopwood': (0.45, 0.36, 0.25, 1), 'mophead': (0.42, 0.40, 0.36, 1),
                   'signyellow': (0.75, 0.55, 0.04, 1), 'print': (0.01, 0.01, 0.01, 1), 'turned': (0.16, 0.09, 0.05, 1), 'standin': (0.5, 0.5, 0.5, 1),
                   'wood': (0.20, 0.13, 0.08, 1), 'boards': (0.36, 0.28, 0.20, 1), 'metal': (0.30, 0.33, 0.30, 1), 'plaster': (0.62, 0.58, 0.50, 1)}
    PROP_COLOUR.update({'crock': (0.55, 0.50, 0.40, 1), 'glass': (0.35, 0.42, 0.47, 1)})
    out_dir = os.path.abspath(opt.get('props-out', os.path.join(ROOT, 'public', 'props')))
    os.makedirs(out_dir, exist_ok=True)
    index_path = os.path.join(ROOT, 'data', 'props.json')
    index = json.load(open(index_path)) if os.path.exists(index_path) else {}
    ROOM_SHELL = S
    ROUND = False
    for n, (pid, make, places, stand_ins, foot, night, copies, how) in enumerate(loose_entries()):
        S = Shell()
        planks = tubes = lathes = blocks = 5000 + 1000 * n      # a prop's file does not depend on what the room holds
        make(globals())
        if not S.parts or any(len(k.split('__')) != 2 or not all(k.split('__')) for k in S.parts):
            raise SystemExit('the loose shape %s: every part is named <piece>__<surface>; it has %s' % (pid, ', '.join(sorted(S.parts)) or 'no part'))
        made = []
        for name, p in sorted(S.parts.items()):
            me = bpy.data.meshes.new(f'{pid}__{name}')
            me.from_pydata([(x, -z, y) for x, y, z in p['v']], [], p['f'])
            uv = me.uv_layers.new(name='UVMap')
            flat = []
            for lp in me.loops:
                flat += p['uv'][lp.vertex_index]
            uv.data.foreach_set('uv', flat)
            me.validate(); me.update()
            if len(me.polygons) != len(p['f']):
                raise RuntimeError(f'Blender dropped faces of the prop part {pid} {name}')
            me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
            me.normals_split_custom_set_from_vertices([(x, -z, y) for x, y, z in p['n']])
            me.update()
            mat = bpy.data.materials.new(f'{pid}__{name}')
            mat.use_nodes = True
            mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = PROP_COLOUR.get(name.split('__')[1], (0.5, 0.5, 0.5, 1))
            me.materials.append(mat)
            ob = bpy.data.objects.new(f'{pid}__{name}', me)
            bpy.context.scene.collection.objects.link(ob)
            made.append(ob)
        path = os.path.join(out_dir, f'{pid}.glb')
        bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', export_yup=True, export_apply=True, export_texcoords=True, export_normals=True, export_materials='EXPORT')
        every = [q for p in S.parts.values() for q in p['v']]
        lo = [round(min(q[i] for q in every), 4) for i in range(3)]
        hi = [round(max(q[i] for q in every), 4) for i in range(3)]
        fact = {'file': f'props/{pid}.glb', 'bytes': os.path.getsize(path), 'sha256': hashlib.sha256(open(path, 'rb').read()).hexdigest(),
                'pieces': sorted({k.split('__')[0] for k in S.parts}), 'parts': sorted(S.parts), 'quads': sum(len(p['f']) for p in S.parts.values()),
                'box': [lo, hi], 'stand_ins': stand_ins, 'place': [dict(pl, room=pl.get('room', RID)) for pl in places], 'recipe': how}
        if night:       # a thing of the night's rules, shown, left out and moved by its code (request R286)
            fact['night'] = True
        if copies:      # a kind: drawn as copies of one mesh a surface, not as a body for each place (src/world/copies.js)
            fact['copies'] = True
        if foot == 'hinge':
            # a door leaf about its hinge line at the floor: on the floor, from the hinge line along +x, evenly on both sides of z = 0
            if lo[1] < -1e-4 or lo[0] < -0.06 or hi[0] < 0.3 or abs(lo[2] + hi[2]) > 1e-3 or hi[2] - lo[2] > 0.2:
                raise SystemExit('the loose shape %s is no leaf about its hinge line at the floor: its box is %s to %s' % (pid, lo, hi))
            fact['foot'] = 'hinge'
        if out_dir == os.path.join(ROOT, 'public', 'props'):
            index[pid] = fact
        print('PROP ' + json.dumps(dict(fact, id=pid)))
        # --props-look DIR: the prop alone under a plain lamp (a check of the shapes, never a look)
        if opt.get('props-look'):
            from mathutils import Vector
            sc = bpy.context.scene
            sc.render.engine = 'CYCLES'
            sc.cycles.device = 'CPU'
            sc.cycles.samples = int(opt.get('samples', 24))
            sc.cycles.use_denoising = True
            sc.render.resolution_x, sc.render.resolution_y = int(opt.get('w', 720)), int(opt.get('h', 900))
            sc.render.image_settings.file_format = 'PNG'
            sc.view_settings.view_transform = 'Standard'
            mid = [(lo[i] + hi[i]) / 2 for i in range(3)]
            span = max(hi[i] - lo[i] for i in range(3))
            turnv = math.radians(float(opt.get('look-turn', 35)))
            eye = (mid[0] + math.sin(turnv) * span * 1.7, mid[1] + span * float(opt.get('look-up', 0.55)), mid[2] + math.cos(turnv) * span * 1.7)
            cam = bpy.data.cameras.new('cam'); cam.lens_unit = 'FOV'; cam.angle = math.radians(40)
            co = bpy.data.objects.new('cam', cam)
            co.location = (eye[0], -eye[2], eye[1])
            co.rotation_euler = (Vector((mid[0] - eye[0], -(mid[2] - eye[2]), mid[1] - eye[1]))).to_track_quat('-Z', 'Y').to_euler()
            sc.collection.objects.link(co); sc.camera = co
            extra = [co]
            for i, (px, py, pz, watts) in enumerate(((1.2, 2.0, 1.6, 260), (-1.5, 1.2, 0.4, 90))):
                lamp = bpy.data.lights.new(f'lamp{i}', 'POINT'); lamp.energy = watts; lamp.shadow_soft_size = 0.15
                lo_ = bpy.data.objects.new(f'lamp{i}', lamp); lo_.location = (px, -pz, py)
                sc.collection.objects.link(lo_); extra.append(lo_)
            gm = bpy.data.meshes.new('ground'); gm.from_pydata([(-4, -4, 0), (4, -4, 0), (4, 4, 0), (-4, 4, 0)], [], [(0, 1, 2, 3)])
            go = bpy.data.objects.new('ground', gm); sc.collection.objects.link(go); extra.append(go)
            if sc.world is None:
                sc.world = bpy.data.worlds.new('w')
            sc.world.use_nodes = True
            sc.world.node_tree.nodes['Background'].inputs['Color'].default_value = (0.25, 0.3, 0.4, 1)
            sc.world.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.5
            os.makedirs(os.path.abspath(opt['props-look']), exist_ok=True)
            sc.render.filepath = os.path.join(os.path.abspath(opt['props-look']), f'{pid}.png')
            bpy.ops.render.render(write_still=True)
            for ob in extra:
                bpy.data.objects.remove(ob, do_unlink=True)
        for ob in made:
            me = ob.data
            bpy.data.objects.remove(ob, do_unlink=True)
            bpy.data.meshes.remove(me)
    if out_dir == os.path.join(ROOT, 'public', 'props'):
        json.dump(index, open(index_path, 'w'), indent=1, sort_keys=True)
    S = ROOM_SHELL
    sys.stdout.flush()
    sys.exit(0)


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
            if doors or ROUGH:      # (a rough room's ceiling has these lines too, and both have a window's: wall_face)
                for o in openings(r) + windows(r):
                    along.update((o['a'], o['b']))
        return xs, zs

    def grid(mat, y, want, xs, zs, keep):
        S.patch()       # one piece of the baked-light sheet for the whole room, so its smoothing has no seams
        for x0, z0, x1, z1 in ROOM['rects']:
            gx = sorted({x0, x1, *[v for v in xs if x0 < v < x1]})
            gz = sorted({z0, z1, *[v for v in zs if z0 < v < z1]})
            for i in range(len(gx) - 1):
                for j in range(len(gz) - 1):
                    if keep((gx[i] + gx[i + 1]) / 2, (gz[j] + gz[j + 1]) / 2):
                        a, b, c, d = gx[i], gx[i + 1], gz[j], gz[j + 1]
                        S.quad(mat, [(a, y, c), (b, y, c), (b, y, d), (a, y, d)], [(a, c), (b, c), (b, d), (a, d)], want)
                        if ROUGH and mat == 'ceiling':      # the roof: never seen, it keeps the moon off the walls' tops (wall_face)
                            S.quad(mat, [(a, y + ROOF, c), (b, y + ROOF, c), (b, y + ROOF, d), (a, y + ROOF, d)], [(a, c), (b, c), (b, d), (a, d)], want,
                                   lay=[(a, c), (b, c), (b, c), (a, c)], kind='jacket')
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
# (a rough room's sheet is 512 texels a side unless --sheet says otherwise: its bake holds soft light only, and a sheet
# of 1024 is 8 MB on the graphics card for each room, MEASURED Dec 11 with the dock; one of 512 is 2 MB)
def close_edges():
    """A rough room's walls, reveals, floor and ceiling as one skin without a pinhole: where a corner of one piece
    lies inside the edge of another (the foot of a wall where a line of the floor's grid ends, a soffit over a
    line, a jamb), that other piece is made again as a fan of triangles round its middle that has the corner in
    its edge. Each triangle is written as a quad with its last corner twice, in the same patch of the light sheet,
    so the layout of the sheet does not change. Returns (edges found with a corner inside, left after the cure).
    A card may leave single pixels open along an edge that another piece's corner lies inside (request R85)."""
    skin = [(mat, k) for (mat, k), kind in sorted(S.kind.items()) if kind in ('wall', 'reveal', 'floor', 'ceiling', 'well')]
    key = lambda q: (round(q[0], 4), round(q[1], 4), round(q[2], 4))

    def inside_edges():
        pts = sorted({key(S.parts[mat]['v'][k + i]) for mat, k in skin for i in range(4)})
        found = {}
        for mat, k in skin:
            v = S.parts[mat]['v']
            for i in range(4):
                a, b = v[k + i], v[k + (i + 1) % 4]
                ab = (b[0] - a[0], b[1] - a[1], b[2] - a[2]); ll = ab[0] * ab[0] + ab[1] * ab[1] + ab[2] * ab[2]
                if ll < 1e-10:
                    continue
                lo = [min(a[j], b[j]) - 1e-5 for j in range(3)]; hi = [max(a[j], b[j]) + 1e-5 for j in range(3)]
                ts = []
                for q in pts:
                    if not (lo[0] <= q[0] <= hi[0] and lo[1] <= q[1] <= hi[1] and lo[2] <= q[2] <= hi[2]):
                        continue
                    aq = (q[0] - a[0], q[1] - a[1], q[2] - a[2])
                    t = (aq[0] * ab[0] + aq[1] * ab[1] + aq[2] * ab[2]) / ll
                    if not 1e-4 < t * math.sqrt(ll) < math.sqrt(ll) - 1e-4:
                        continue
                    off = [aq[j] - t * ab[j] for j in range(3)]
                    if off[0] * off[0] + off[1] * off[1] + off[2] * off[2] < 1e-9:
                        ts.append(t)
                if ts:
                    found.setdefault((mat, k), {})[i] = sorted(set(round(t, 7) for t in ts))
        return found

    found = inside_edges()
    slot = {}
    for entry in S.patches:
        for k in entry[1]:
            slot[(entry[0], k)] = entry
    mixed = lambda a, b, t: tuple(a[j] + (b[j] - a[j]) * t for j in range(len(a)))
    for (mat, k), cuts in sorted(found.items()):
        p = S.parts[mat]
        ring = []       # the piece's outline with the corners that lie in its edges: (place, uv, lay)
        for i in range(4):
            j = (i + 1) % 4
            if key(p['v'][k + i]) == key(p['v'][k + j]):
                continue
            for t in [0.0] + cuts.get(i, []):
                ring.append((mixed(p['v'][k + i], p['v'][k + j], t), mixed(p['uv'][k + i], p['uv'][k + j], t), mixed(p['lay'][k + i], p['lay'][k + j], t)))
        own = [i for i in range(4) if key(p['v'][k + i]) != key(p['v'][k + (i + 1) % 4])]
        mid = tuple(tuple(sum(p[w][k + i][j] for i in own) / len(own) for j in range(len(p[w][k]))) for w in ('v', 'uv', 'lay'))
        n = p['n'][k]
        for m in range(len(ring)):
            a, b = ring[m], ring[(m + 1) % len(ring)]
            if m == 0:
                at = k
            else:
                at = len(p['v'])
                p['v'] += [None] * 4; p['uv'] += [None] * 4; p['lay'] += [None] * 4; p['n'] += [n] * 4
                p['f'].append((at, at + 1, at + 2, at + 3))
                slot[(mat, k)][1].append(at)
                S.kind[(mat, at)] = S.kind[(mat, k)]
            for w, c in (('v', 0), ('uv', 1), ('lay', 2)):
                p[w][at:at + 4] = [mid[c], a[c], b[c], b[c]]
            p['n'][at:at + 4] = [n] * 4
    skin = [(mat, k) for (mat, k), kind in sorted(S.kind.items()) if kind in ('wall', 'reveal', 'floor', 'ceiling', 'well')]
    return sum(len(c) for c in found.values()), sum(len(c) for c in inside_edges().values())


EDGES = close_edges() if ROUGH else None      # the court's shell is left as it was built and judged
LAYOUT = S.pack(int(opt.get('sheet', 512 if ROUGH else 1024)), int(opt.get('pad', 2)))

# A count for the ROOM line, which changes no built byte (request R311, step 1): the faces that are too narrow in the
# light sheet to hold a texel of their own, and the faces and patches that lie close to a lamp's fitting there. Such
# a face takes its light from what lies nearest in the sheet, and the inside of a fitting is the brightest thing in
# it (Antiquities, Dec 14, 2026: a rail a third of a texel wide read a night light's fitting four texels away).
GUARD_NEAR = 3.0        # texels: closer than this to a fitting's patch counts as near it
GUARD_BAR = 3.0         # the sheet's own units: a texel over this is a lamp's fitting or lens (the BAKE line's count)


def sheet_faces():
    """Every quad of a lit part as it lies in the sheet, in texels of the layout's own size: (part, first corner
    index, its four corners, its box x0, y0, x1, y1, its area, its width: the least distance between two parallel
    lines that hold it, whether it is a quad of a lamp's fitting or lens)."""
    n = LAYOUT['size']
    out = []
    for mat, ks in S.patches:
        if mat not in LIT:
            continue
        lm = S.parts[mat]['lm']
        for k in ks:
            q = [(lm[k + i][0] * n, lm[k + i][1] * n) for i in range(4)]
            area = abs(sum(q[i][0] * q[(i + 1) % 4][1] - q[(i + 1) % 4][0] * q[i][1] for i in range(4))) / 2
            wide = None
            for i in range(4):
                (ax, ay), (bx, by) = q[i], q[(i + 1) % 4]
                ln = math.hypot(bx - ax, by - ay)
                if ln < 1e-9:
                    continue
                far = max(abs((bx - ax) * (py - ay) - (by - ay) * (px - ax)) / ln for px, py in q)
                wide = far if wide is None else min(wide, far)
            fit = S.kind.get((mat, k)) == FITTING or (mat, k) in S.written
            out.append((mat, k, q, (min(c[0] for c in q), min(c[1] for c in q), max(c[0] for c in q), max(c[1] for c in q)), area, wide or 0.0, fit))
    return out


def sheet_guard():
    n = LAYOUT['size']
    faces = sheet_faces()
    # the rectangles of the patches that hold a quad of a fitting or a lens, pad and all: the bake fills the pad
    # round a patch from the patch itself, so a fitting's light reaches to the edge of its rectangle
    fitting = set()
    for slot in S.patches:
        mat, ks = slot
        if mat in LIT and any(S.kind.get((mat, k)) == FITTING or (mat, k) in S.written for k in ks):
            fitting.add(id(slot))
    rects = [S.where[i] for i in sorted(fitting, key=lambda i: S.where[i])]

    def gap(box):       # from a box (x0, y0, x1, y1) to the nearest fitting's rectangle, in texels; None with no fitting
        best = None
        for x, y, pw, ph in rects:
            dx = max(x - box[2], box[0] - (x + pw), 0.0); dy = max(y - box[3], box[1] - (y + ph), 0.0)
            d = math.hypot(dx, dy)
            best = d if best is None else min(best, d)
        return best

    def holds_a_middle(q, box):
        x0, x1 = max(0, int(math.floor(box[0]))), min(n, int(math.ceil(box[2])))
        y0, y1 = max(0, int(math.floor(box[1]))), min(n, int(math.ceil(box[3])))
        for yy in range(y0, y1):
            for xx in range(x0, x1):
                X, Y = xx + 0.5, yy + 0.5
                left = right = True
                for i in range(4):
                    (ax, ay), (bx, by) = q[i], q[(i + 1) % 4]
                    cr = (bx - ax) * (Y - ay) - (by - ay) * (X - ax)
                    left = left and cr >= -1e-7; right = right and cr <= 1e-7
                if left or right:
                    return True
        return False

    count = {'faces': 0, 'on_a_line': 0, 'no_texel_middle': 0, 'narrower_than_a_texel': 0, 'narrower_than_two_texels': 0,
             'narrow_near_a_fitting': 0, 'faces_near_a_fitting': 0}
    by_part, nearest = {}, None
    for mat, k, q, box, area, wide, fit in faces:
        if fit:
            continue
        count['faces'] += 1
        mine = by_part.setdefault(mat, {'no_texel_middle': 0, 'narrow_near_a_fitting': 0})
        line = area < 1e-9                      # laid on a line of its patch on purpose (an eased edge): no texel is meant
        count['on_a_line'] += line
        if not line:
            if not holds_a_middle(q, box):
                count['no_texel_middle'] += 1; mine['no_texel_middle'] += 1
            count['narrower_than_a_texel'] += wide < 1.0
            count['narrower_than_two_texels'] += wide < 2.0
        d = gap(box)
        if d is not None:
            near = d < GUARD_NEAR
            count['faces_near_a_fitting'] += near
            if wide < 2.0:
                nearest = d if nearest is None else min(nearest, d)
                if near:
                    count['narrow_near_a_fitting'] += 1; mine['narrow_near_a_fitting'] += 1
    patches_near = 0
    for slot in S.patches:
        if slot[0] in LIT and id(slot) not in fitting and rects:
            x, y, pw, ph = S.where[id(slot)]
            patches_near += gap((x + LAYOUT['pad'], y + LAYOUT['pad'], x + pw - LAYOUT['pad'], y + ph - LAYOUT['pad'])) < GUARD_NEAR
    return {'near': GUARD_NEAR, **{key: int(v) for key, v in count.items()}, 'fitting_patches': len(rects), 'patches_near_a_fitting': int(patches_near),
            'nearest_narrow_face_to_a_fitting': None if nearest is None else round(nearest, 2),
            'by_part': {m: v for m, v in sorted(by_part.items()) if v['no_texel_middle'] or v['narrow_near_a_fitting']}}


GUARD = sheet_guard()

# --layout out.png: a picture of that layout, one colour per part (a check of the build)
if opt.get('layout'):
    n = LAYOUT['size']
    tint = {'floor': (0.35, 0.45, 0.75), 'wall': (0.85, 0.75, 0.5), 'trim': (0.9, 0.9, 0.85), 'reveal': (0.8, 0.5, 0.3), 'ceiling': (0.5, 0.5, 0.55), 'well': (0.4, 0.7, 0.6)}
    px = [0.04, 0.04, 0.05, 1.0] * (n * n)
    for mat, x, y, pw, ph in S.layout:
        c = tint.get(mat, (0.75, 0.6, 0.75))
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
COLOUR = {'floor': (0.30, 0.28, 0.25, 1), 'wall': (0.62, 0.58, 0.50, 1), 'trim': (0.70, 0.67, 0.60, 1), 'ceiling': (0.66, 0.63, 0.57, 1), 'reveal': (0.55, 0.52, 0.46, 1), 'well': (0.60, 0.58, 0.54, 1), 'iron': (0.05, 0.05, 0.05, 1), 'glass': (0.6, 0.7, 0.8, 1), 'sky': (0.05, 0.07, 0.12, 1),
          'plinth': (0.62, 0.62, 0.60, 1), 'oak': (0.16, 0.09, 0.05, 1), 'boards': (0.42, 0.36, 0.29, 1), 'steel': (0.20, 0.20, 0.19, 1), 'cloth': (0.60, 0.57, 0.50, 1),
          'brass': (0.39, 0.25, 0.07, 1), 'dark': (0.01, 0.01, 0.01, 1), 'led': (0.9, 0.04, 0.02, 1)}
report = {'room': RID, 'parts': {}, 'light_sheet': LAYOUT, 'sheet_guard': GUARD, 'props': PROPS}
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
    if len(me.polygons) != len(p['f']):
        raise RuntimeError(f'Blender dropped faces of the part {name}')
    # every corner carries its own normal: flat faces stay flat, coves and other curved runs shade smoothly
    me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    me.normals_split_custom_set_from_vertices([(x, -z, y) for x, y, z in p['n']])
    me.update()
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
    was = index_read()
    entry = {'file': f'rooms/{RID}.glb', 'bytes': report['bytes'], 'sha256': report['sha256'], 'parts': sorted(S.parts), 'built': sorted(BUILT)}
    if ROUGH:       # a rough room: which rough surface (data/materials.json, "rough") each of its parts wears; no wear
        entry['rough'] = True
        entry['surfaces'] = {part: WEARS[part] for part in sorted(set(S.parts) | {q for parts in SHAPE_PARTS.values() for q in parts}) if part in WEARS}
        if JOINED:      # the room's own joins of parts (PARTS in its file, request R108)
            entry['joined'] = JOINED
        if OWN_FURNITURE:   # the pieces of the map's furniture the room's file shapes itself (requests R160, R163)
            entry['own_furniture'] = sorted(OWN_FURNITURE)
        if LAMP_WALLS:      # those of them that still count as a wall for a lamp (request R310)
            entry['lamp_walls'] = sorted(LAMP_WALLS)
        if LAYOUT['size'] != 512:
            entry['sheet'] = LAYOUT['size']
        if SHAPE_PARTS:     # the pieces the game can show and leave out, each with its parts (request R272)
            entry['shapes'] = SHAPE_PARTS
        if OWN_THINGS:      # the night's things the room's file shapes itself (requests R286, R297): records, by their codes
            entry['own_things'] = sorted(OWN_THINGS, key=lambda t: t['code'])
    if COURT_THINGS:    # the court's own lines of the night's things, in the night's form (request R454): records, by their codes
        entry['own_things'] = sorted(COURT_THINGS, key=lambda t: t['code'])
    if OWN_SAYS:    # what the room's own pieces are, as its file says it (request R170)
        entry['own'] = OWN_SAYS
    for kept in ('light', 'air', 'wear'):                                # baked light and wear that still fit this file
        if was.get(kept, {}).get('room_sha256') == report['sha256']:
            entry[kept] = was[kept]
    # what the game's wear shader needs to know of the room's shape: the heights of the skirting's top, the dado
    # rail's foot, the cornice's foot and the ceiling, and the floor from wall face to wall face (x0, z0, x1, z1)
    entry['shape'] = {
        'skirt': max(h for _, h in skirting()), 'dado': min(h for _, h in dado()),
        'cornice': round(min(h for _, h in cornice(CEIL)), 4), 'ceil': CEIL,
        'box': [round(min(r[0] for r in ROOM['rects']) + T, 4), round(min(r[1] for r in ROOM['rects']) + T, 4),
                round(max(r[2] for r in ROOM['rects']) - T, 4), round(max(r[3] for r in ROOM['rects']) - T, 4)]}
    if ROUGH:
        # The roof over a rough room (what is never seen and keeps the moon out) stands this far above its ceiling.
        # The game leaves a room out when it is behind walls, but never a part that rises above its room's ceiling
        # (src/world/visible.js): this much it lets pass, since that roof faces down and is seen from nowhere.
        entry['cover'] = ROOF
        cut = sum(1 for r in runs() for o in windows(r) if o.get('out') and not o.get('leaf'))
        if cut:     # windows cut through its outside walls: there the grey-box stands the night sky out from the wall
            entry['outside_windows'] = cut      # (a record with this alone was cut to the wall's middle: the sky stands there)
            entry['windows_through'] = True
        if LAMPS:   # where its lamps stand; one that hangs outside takes the place of the grey-box's stand-in light at its window
            entry['lamps'] = [{'kind': l['kind'], 'at': [round(v, 4) for v in l['at']], **({'door': l['door']} if 'door' in l else {}), 'outside': hung == 'outside', 'fitting': bool(hung)} for l, hung in zip(LAMPS, LANTERNS)]
    # the command that makes the room file again, and with it the baked light, the air and the wear sheet when kept
    entry['recipe'] = recipe_for(entry)
    index_write(entry)
if EDGES:
    report['edges_with_a_corner_inside'] = {'found': EDGES[0], 'left': EDGES[1]}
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
if opt.get('bake') or opt.get('wear'):
    import time
    import numpy as np
    from mathutils import Vector
    LOOK = json.load(open(os.path.join(ROOT, 'config', 'showcase.json')))['look']
    MATS = json.load(open(os.path.join(ROOT, 'data', 'materials.json')))
    n = int(opt.get('bake') or LAYOUT['size'])      # with --wear alone the light sheet is not baked
    sc = bpy.context.scene
    for ob in list(bpy.data.objects):          # the export's objects are rebuilt below as one target and its blockers
        bpy.data.objects.remove(ob, do_unlink=True)

    def lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4

    def colour(hexa, gain=1.0):
        return tuple(lin(int(hexa[i:i + 2], 16) / 255) * gain for i in (1, 3, 5))

    def outside_cuts():
        """Every cut in an outside wall of the building, as (run, cut, whether it is this room's own)."""
        global ROOM, RID, CEIL
        keep = (ROOM, RID, CEIL)
        got = []
        try:
            for room in M['rooms']:
                ROOM, RID, CEIL = room, room['id'], room['ceil']
                got += [(r, o, RID == OWN_ID) for r in runs() for o in windows(r) if o.get('out')]
            return got
        finally:
            ROOM, RID, CEIL = keep

    def bare_building():
        """Every other room as bare faces: walls with their door openings, floor, ceiling with its roof openings.
        Where an outside wall is cut for a window, the rest of the wall's thickness stands round the cut (a room's
        own file ends in the middle of the wall, and the glass of the front doors at the wall's face), so no more
        of the sky and of the moon comes in than a wall 30 cm thick lets through; and the ground lies outside, in
        the same bare grey as every other surface here, so the sky does not shine up from below."""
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
        finally:
            ROOM, RID, CEIL = keep[:3]
        try:
            cuts = outside_cuts()
            for r, o, own in cuts:
                d0 = 0.0 if o.get('leaf') else -T      # from where the room's own faces end, out to the wall's outer face
                if own and not o.get('leaf'):
                    continue                           # the room's own reveal runs through the wall
                a, b, sill, head = o['a'], o['b'], o['sill'], o['head']
                for s in (a, b):
                    S.quad('wall', [P(r, s, -2 * T, sill), P(r, s, d0, sill), P(r, s, d0, head), P(r, s, -2 * T, head)], [(0, sill), (T, sill), (T, head), (0, head)], N(r, 0, 0, 1))
                for h in (sill, head):
                    S.quad('wall', [P(r, a, -2 * T, h), P(r, b, -2 * T, h), P(r, b, d0, h), P(r, a, d0, h)], [(a, 0), (b, 0), (b, T), (a, T)], N(r, 0, 1))
            if cuts:
                g = 200.0
                S.quad('floor', [(-g, -0.02, -g), (M['W'] + g, -0.02, -g), (M['W'] + g, -0.02, M['H'] + g), (-g, -0.02, M['H'] + g)], [(0, 0), (1, 0), (1, 1), (0, 1)], (0, 1, 0))
            return S
        finally:
            S = keep[3]

    def join(name, shell, parts, lit):
        v, f, uv, lm, slot = [], [], [], [], []
        for i, part in enumerate(parts):
            q = shell.parts[part]
            k0 = len(v)
            v += [(x, -z, y) for x, y, z in q['v']]
            faces = [face for face in q['f'] if not (lit and (part, face[0]) in shell.written)]      # a lens does not stand in the bake
            f += [tuple(k + k0 for k in face) for face in faces]
            uv += q['uv']; slot += [i] * len(faces)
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

    sheet = bpy.data.images.new('sheet', n, n, alpha=True, float_buffer=True)
    sheet_nodes = []      # the picture node each lit material bakes into
    lit_parts = [k for k in LIT if k in S.parts]
    target = join('target', S, lit_parts, True)
    for part in lit_parts:
        spec = MATS['rough'][WEARS[part]] if ROUGH else MATS['rooms'].get(RID, {}).get(part)
        mat = plain(f'lit_{part}', (0.5, 0.5, 0.5))
        nt = mat.node_tree
        if spec and spec.get('plain'):      # no scanned colour: the tint alone
            nt.nodes['Principled BSDF'].inputs['Base Color'].default_value = (*colour(spec.get('tint', '#ffffff'), spec.get('gain', 1.0)), 1)
        elif spec:      # the scanned colour, so the bounce carries the surface's own tint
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
        sheet_nodes.append(node)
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
            if f['id'] in BUILT:
                if f['id'].startswith('plinth'):      # the figure still stands on its built pedestal as a stand-in
                    cx, cz = (f['x0'] + f['x1']) / 2, (f['y0'] + f['y1']) / 2
                    block.box('block', cx - 0.25, 0.9, cz - 0.14, cx + 0.25, f['h'], cz + 0.14, 'y')
                continue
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
    # a portal at each of this room's roof openings tells the renderer where the sky comes in, so far fewer rays
    # are wasted on the ceiling. A portal adds no light of its own.
    portals = []
    if opt.get('bake-portals', '1') != '0':
        for h in roof_openings(RID):
            pl = bpy.data.lights.new('portal', 'AREA')
            pl.shape = 'RECTANGLE'; pl.size = h['x1'] - h['x0']; pl.size_y = h['y1'] - h['y0']
            pl.cycles.is_portal = True
            po = bpy.data.objects.new('portal', pl)
            po.location = ((h['x0'] + h['x1']) / 2, -(h['y0'] + h['y1']) / 2, CEIL + WELL - 0.01)
            sc.collection.objects.link(po)
            portals.append(po)
        # and one at each window in this room's outside walls and each pane of its front doors, upright in the
        # wall's outer face and looking into the room
        for r, o, own in outside_cuts():
            if not own:
                continue
            pl = bpy.data.lights.new('portal', 'AREA')
            pl.shape = 'RECTANGLE'; pl.size = o['b'] - o['a']; pl.size_y = o['head'] - o['sill']
            pl.cycles.is_portal = True
            po = bpy.data.objects.new('portal', pl)
            x, y, z = P(r, (o['a'] + o['b']) / 2, -2 * T + 0.01, (o['sill'] + o['head']) / 2)
            nx, ny, nz = N(r)
            po.location = (x, -z, y)
            po.rotation_euler = Vector((-nx, nz, -ny)).to_track_quat('Z', 'Y').to_euler()      # a lamp shines along its own -Z
            sc.collection.objects.link(po)
            portals.append(po)

    # The room's small lamps (LAMPS, above). A kind's colour and strength are in config/showcase.json,
    # look.lamps: candela in the units of the flashlight's (look.torch), so at d metres straight on it gives
    # candela / d^2 of what the moon gives at look.moon.lux 1. A lamp is a bare point here: it is baked into the
    # light sheet and the air as a third pass, with its shadows, and nothing of it is live in the game.
    # What comes back off the room from a lamp (its bounce) is grainy at the bake's own number of paths: single
    # bright hits stand on the sheet as pale blotches. Two cures, each a kind's own in look.lamps:
    #   back: the bounce is counted with that many paths a texel (the yard lantern: 512 in place of 64 cleared the
    #     blotched wall beside the Paintings gallery's window, MEASURED Dec 12; the bounce took 88.0 s in place of 11.1).
    #   clamp: a cap on any one path, in the bake's own units (the floor in the middle of a pool sends about 0.01).
    #     For a lamp in a shade on a wall: the shade's inside is lit from a hand's breadth away and is hundreds of
    #     times brighter than the pool, a ceiling texel finds that small patch with one path in thousands, and more
    #     paths do not cure that. Capped, the shade's glow onto the room is given up, which is little light. It
    #     also takes a little of the pool's own bounce (the yard's pool read 35.6 of 255 with it, 37.7 without).
    # A room with lamps of several kinds takes the largest back and the smallest clamp. --lamp-back-samples and
    # --lamp-clamp (0 = none) are for a try into another folder.
    kinds = [LOOK['lamps'][l['kind']] for l in LAMPS]
    LAMP_BACK = int(opt['lamp-back-samples']) if 'lamp-back-samples' in opt else max([int(k.get('back', 0)) for k in kinds] or [0])
    LAMP_CLAMP = float(opt['lamp-clamp']) if 'lamp-clamp' in opt else min([float(k['clamp']) for k in kinds if k.get('clamp')] or [0.0])
    lamps = []
    for l in LAMPS:
        spec = dict(LOOK['lamps'][l['kind']])
        if opt.get('lamp-color'):       # a try of another colour or strength, never a built file's
            spec['color'] = '#' + opt['lamp-color'].lstrip('#')
        if opt.get('lamp-candela'):
            spec['candela'] = float(opt['lamp-candela'])
        if 'candela' not in spec:       # a kind that says how much light falls on the floor straight under it instead
            spec['candela'] = spec['floor'] * l['at'][1] ** 2
        pl = bpy.data.lights.new('lamp', 'POINT')
        pl.energy = spec['candela'] * 4 * math.pi ** 2      # Blender's point lamp of P watts shines P / (4 pi^2) a steradian
        pl.color = colour(spec['color'])
        pl.shadow_soft_size = spec.get('radius', 0.04)
        po = bpy.data.objects.new('lamp', pl)
        x, y, z = l['at']
        po.location = (x, -z, y)
        po.hide_render = True
        sc.collection.objects.link(po)
        lamps.append(po)

    sc.render.engine = 'CYCLES'
    sc.cycles.device = 'CPU'
    sc.cycles.seed = int(opt.get('bake-seed', 0))
    sc.cycles.use_denoising = False
    sc.cycles.use_adaptive_sampling = False
    # the night is dim: with the usual cut-off most light samples would be thrown away at random, which is grain
    sc.cycles.light_sampling_threshold = float(opt.get('bake-threshold', 0.0))
    sc.cycles.max_bounces = 8
    sc.cycles.diffuse_bounces = 6
    sc.cycles.caustics_reflective = False
    sc.cycles.caustics_refractive = False
    for ob in bpy.data.objects:
        ob.select_set(False)
    target.select_set(True)
    bpy.context.view_layer.objects.active = target
    samples = int(opt.get('bake-samples', 64))

    def bake(passes, with_moon, sky_level, count, image=None, with_lamps=False):
        image = image or sheet
        moon.hide_render = not with_moon
        for po in lamps:
            po.hide_render = not with_lamps
        for po in portals:
            po.hide_render = sky_level <= 0
        bg.inputs['Strength'].default_value = sky_level
        sc.cycles.samples = count
        t = time.time()
        bpy.ops.object.bake(type='DIFFUSE', pass_filter=passes, margin=0, use_clear=True)
        w, h = image.size
        px = np.empty(w * h * 4, dtype=np.float32)
        image.pixels.foreach_get(px)
        px = px.reshape(h, w, 4)
        return px[..., :3].copy(), px[..., 3] > 0, round(time.time() - t, 1)

    def wear_inside(image):
        """Every mesh wears the glow-on-the-back material, baking into `image`. Returns what they wore before."""
        n_img.image = image
        worn = {}
        for ob in bpy.data.objects:
            if ob.type == 'MESH':
                worn[ob.name] = list(ob.data.materials)
                for i in range(len(ob.data.materials)):
                    ob.data.materials[i] = inner
        return worn

    def wear_again(worn):
        for ob in bpy.data.objects:
            if ob.type == 'MESH':
                for i, mat in enumerate(worn[ob.name]):
                    ob.data.materials[i] = mat

    # Which texels are shut inside something (under a block, behind a moulding, inside a wall)? Every surface is
    # made to glow on its back only: a texel that sees glow is looking at the inside of a solid.
    inner = bpy.data.materials.new('inside')
    inner.use_nodes = True
    nt = inner.node_tree
    for nd in list(nt.nodes):
        nt.nodes.remove(nd)
    n_out = nt.nodes.new('ShaderNodeOutputMaterial'); n_mix = nt.nodes.new('ShaderNodeMixShader')
    n_geo = nt.nodes.new('ShaderNodeNewGeometry'); n_dif = nt.nodes.new('ShaderNodeBsdfDiffuse'); n_em = nt.nodes.new('ShaderNodeEmission')
    n_dif.inputs['Color'].default_value = (1, 1, 1, 1)
    n_em.inputs['Color'].default_value = (1, 1, 1, 1); n_em.inputs['Strength'].default_value = 1.0
    nt.links.new(n_geo.outputs['Backfacing'], n_mix.inputs['Fac'])
    nt.links.new(n_dif.outputs['BSDF'], n_mix.inputs[1]); nt.links.new(n_em.outputs['Emission'], n_mix.inputs[2])
    nt.links.new(n_mix.outputs['Shader'], n_out.inputs['Surface'])
    n_img = nt.nodes.new('ShaderNodeTexImage'); n_img.image = sheet
    for other in nt.nodes:
        other.select = False
    n_img.select = True
    nt.nodes.active = n_img
    inner.cycles.emission_sampling = 'NONE'

    def sheet_pieces(n):
        """Which piece of the sheet each texel belongs to (-1: none), by the texel's centre, and the box of each piece
        (y0, y1, x0, x1), for a sheet n texels a side on the room's one layout."""
        label = np.full((n, n), -1, dtype=np.int32)
        crops = []
        for mat, ks in S.patches:
            if mat not in LIT:
                continue
            lm = S.parts[mat]['lm']
            pid = len(crops)
            box = [n, 0, n, 0]
            for k in ks:
                q = np.array(lm[k:k + 4], dtype=np.float64) * n
                x0, x1 = max(0, int(math.floor(q[:, 0].min()))), min(n, int(math.ceil(q[:, 0].max())))
                y0, y1 = max(0, int(math.floor(q[:, 1].min()))), min(n, int(math.ceil(q[:, 1].max())))
                if x1 <= x0 or y1 <= y0:
                    continue
                X, Y = np.meshgrid(np.arange(x0, x1) + 0.5, np.arange(y0, y1) + 0.5)
                left = np.ones(X.shape, dtype=bool); right = np.ones(X.shape, dtype=bool)
                for i in range(4):
                    (ax, ay), (bx, by) = q[i], q[(i + 1) % 4]
                    cr = (bx - ax) * (Y - ay) - (by - ay) * (X - ax)
                    left &= cr >= -1e-7; right &= cr <= 1e-7
                label[y0:y1, x0:x1][left | right] = pid
                box = [min(box[0], y0), max(box[1], y1), min(box[2], x0), max(box[3], x1)]
            crops.append(box)
        return label, crops

    if opt.get('bake'):
        bounce, wrote, t_bounce = bake({'INDIRECT'}, True, 0.0, samples)
        skylight, _, t_sky = bake({'DIRECT', 'INDIRECT'}, False, sky['bake'], samples)
        if lamps:
            # a lamp's own light keeps its edges (the shape of a window on the floor); what comes back off the
            # room is smoothed as the moon's bounce is
            lamplight, _, t_lamps = bake({'DIRECT'}, False, 0.0, samples, with_lamps=True)
            sc.cycles.sample_clamp_indirect = LAMP_CLAMP
            lampback, _, t_back = bake({'INDIRECT'}, False, 0.0, LAMP_BACK or samples, with_lamps=True)
            sc.cycles.sample_clamp_indirect = 0.0
            t_lamps = round(t_lamps + t_back, 1)
        worn = wear_inside(sheet)
        shut, _, t_shut = bake({'DIRECT'}, False, 0.0, 32)
        shut = shut[..., 0]
        wear_again(worn)

        label, crops = sheet_pieces(n)

        # How much of each texel is out in the open. A texel partly under something is put right by dividing by
        # the part that is open; one mostly shut in has no say and is filled from its neighbours.
        open_part = np.where((label >= 0) & wrote, np.clip(1.0 - shut, 0.0, 1.0), 0.0).astype(np.float32)
        open_part[open_part < 0.5] = 0.0
        tpm = LAYOUT['texels_per_m'] * n / LAYOUT['size']

        # a patch that goes round a turned piece (R227): pid -> (the girth's axis, its first texel and one past its last,
        # the same of the other axis), in texels of this sheet
        joined = {}
        for pid, slot in enumerate([q for q in S.patches if q[0] in LIT]):
            if id(slot) in S.wrap:
                ax, a0, an, b0, bn = S.wrap[id(slot)]
                if any((q * n) % LAYOUT['size'] for q in (a0, an, b0, bn, LAYOUT['pad'])):
                    print('NOT JOINED: a turned piece, since this bake is not a whole multiple of the sheet')
                    continue
                k = n // LAYOUT['size']
                joined[pid] = (ax, a0 * k, (a0 + an) * k, b0 * k, (b0 + bn) * k)

        def blur(a, taps, axis, wrap=False):
            r = len(taps) // 2
            pad = [(0, 0)] * a.ndim
            pad[axis] = (r, r)
            wide = np.pad(a, pad, mode='wrap') if wrap else np.pad(a, pad)
            out = np.zeros_like(a)
            for i, t in enumerate(taps):
                sl = [slice(None)] * a.ndim
                sl[axis] = slice(i, i + a.shape[axis])
                out += t * wide[tuple(sl)]
            return out

        def spread(val, have, want, rounds, wrap=None):
            """Texels that are wanted and have no value take the mean of their neighbours that have, a ring at a time.
            wrap: the axis along which the first and the last texel are neighbours (a patch that goes round)."""
            def ringed(a):
                if wrap is None:
                    return np.pad(a, ((1, 1), (1, 1)) + ((0, 0),) * (a.ndim - 2))
                first = [(0, 0)] * a.ndim; then = [(0, 0)] * a.ndim
                first[wrap] = (1, 1); then[1 - wrap] = (1, 1)
                return np.pad(np.pad(a, first, mode='wrap'), then)
            for _ in range(rounds):
                todo = want & ~have
                if not todo.any():
                    break
                acc = np.zeros_like(val); cnt = np.zeros(have.shape, dtype=np.float32)
                hv = ringed(have.astype(np.float32)); vv = ringed(val * have[..., None])
                h, w = have.shape
                for dy in (0, 1, 2):
                    for dx in (0, 1, 2):
                        if dy == 1 and dx == 1:
                            continue
                        cnt += hv[dy:dy + h, dx:dx + w]; acc += vv[dy:dy + h, dx:dx + w]
                new = todo & (cnt > 0)
                if not new.any():
                    break
                val[new] = acc[new] / cnt[new][:, None]
                have = have | new
            return val, have

        def soften(rgb, sigma_m):
            """One pass of light, smoothed inside each piece of the sheet (never across two), counting only what is in
            the open. Returns the smoothed pass and which texels now hold a value."""
            sg = max(0.3, sigma_m * tpm)
            r = max(1, int(math.ceil(sg * 2.5)))
            taps = np.exp(-0.5 * (np.arange(-r, r + 1) / sg) ** 2).astype(np.float32)
            out = np.zeros_like(rgb); have = np.zeros((n, n), dtype=bool)
            for pid, (y0, y1, x0, x1) in enumerate(crops):
                if y1 <= y0:
                    continue
                ax = None
                if pid in joined:      # the whole turn and nothing past it, so that its two ends are neighbours
                    ax, a0, a1, b0, b1 = joined[pid]
                    y0, y1, x0, x1 = (a0, a1, b0, b1) if ax == 0 else (b0, b1, a0, a1)
                mine = label[y0:y1, x0:x1] == pid
                w = np.where(mine, open_part[y0:y1, x0:x1], 0.0)
                v = rgb[y0:y1, x0:x1] * (w > 0)[..., None]         # a texel's light over its open part, times that part
                sw = blur(blur(w, taps, 0, ax == 0), taps, 1, ax == 1)
                sv = blur(blur(v, taps, 0, ax == 0), taps, 1, ax == 1)
                got = mine & (sw > 1e-4)
                val = np.zeros_like(v)
                val[got] = sv[got] / sw[got][:, None]
                val, got = spread(val, got, mine, max(y1 - y0, x1 - x0), ax)
                out[y0:y1, x0:x1][got] = val[got]
                have[y0:y1, x0:x1] |= got
            return out, have

        soft_bounce, have = soften(bounce, float(opt.get('bake-soft-bounce', 0.15)))
        soft_sky, _ = soften(skylight, float(opt.get('bake-soft-sky', 0.06)))
        one = soft_bounce + soft_sky
        if lamps:
            soft_lamps, _ = soften(lamplight, float(opt.get('bake-soft-lamps', 0.04)))
            soft_back, _ = soften(lampback, float(opt.get('bake-soft-bounce', 0.15)))
            one = one + soft_lamps + soft_back
        # a lamp's lens: its square of the sheet is written, not baked (request R128)
        pid_of = {}
        for pid, (mat, ks) in enumerate([q for q in S.patches if q[0] in LIT]):
            for k in ks:
                pid_of[(mat, k)] = pid
        for pid, li in sorted({(pid_of[q], li) for q, li in S.written.items()}):
            spec = LOOK['lamps'][LAMPS[li]['kind']]
            y0, y1, x0, x1 = crops[pid]
            mine = (label[y0:y1, x0:x1] == pid) | (label[y0:y1, x0:x1] == -1)
            rgb = np.array(colour('#' + opt['lamp-color'].lstrip('#') if opt.get('lamp-color') else spec['color'], lamp_lens(LAMPS[li])), dtype=np.float32)
            one[y0:y1, x0:x1][mine] = rgb
            have[y0:y1, x0:x1] |= mine
        # past each end of a patch that goes round: what lies at the other end, so that a blend across the seam reads
        # the same two texels from both sides (R227)
        for pid, (ax, a0, a1, b0, b1) in sorted(joined.items()):
            p = LAYOUT['pad'] * n // LAYOUT['size']
            for to, frm in ((slice(a0 - p, a0), slice(a1 - p, a1)), (slice(a1, a1 + p), slice(a0, a0 + p))):
                to, frm = ((to, slice(b0, b1)), (frm, slice(b0, b1))) if ax == 0 else ((slice(b0, b1), to), (slice(b0, b1), frm))
                one[to] = one[frm]; have[to] = have[frm]
        # past the edge of each piece, so that a blend with the next texel never reaches into black
        one, _ = spread(one, have, np.ones((n, n), dtype=bool), 4 * max(1, n // LAYOUT['size']) + 2)

        def save(name, rgb):
            img = bpy.data.images.new(name, n, n, alpha=False, float_buffer=True)
            img.pixels.foreach_set(np.concatenate([rgb, np.ones((n, n, 1), dtype=np.float32)], axis=2).ravel())
            st = sc.render.image_settings
            st.file_format = 'OPEN_EXR'; st.color_mode = 'RGB'; st.color_depth = '16'; st.exr_codec = 'ZIP'
            out = os.path.join(opt['out'], f'{RID}_{name}.exr')
            img.save_render(out, scene=sc)
            return out

        path1 = save('light' + SET, one)
        seen = open_part > 0

        def lum(a):
            return a[..., 0] * 0.2126 + a[..., 1] * 0.7152 + a[..., 2] * 0.0722

        def facts(a):
            v = lum(a)[seen]
            return {'mean': round(float(v.mean()), 5), 'p05': round(float(np.percentile(v, 5)), 5), 'p50': round(float(np.percentile(v, 50)), 5), 'p95': round(float(np.percentile(v, 95)), 5), 'max': round(float(v.max()), 5)}

        def grain(raw, soft):
            """How far a raw texel sits from the smoothed light, as a share of it (the middle texel's figure)."""
            a, b = lum(raw)[seen], lum(soft)[seen]
            ok = b > 1e-6
            return round(float(np.median(np.abs(a[ok] - b[ok]) / b[ok])), 3)

        light = {
            'one': f'rooms/{RID}_light{SET}.exr', 'size': n, 'samples': samples, 'room_sha256': report['sha256'],
            'bytes': os.path.getsize(path1), 'sha256': hashlib.sha256(open(path1, 'rb').read()).hexdigest(),
        }

        # The light in the room's air, for whatever has no place on the sheet: anything that moves, and stand-ins.
        # A lattice of points about a metre apart, each holding the light that arrives from six sides (the same
        # two passes as the sheet). Baked as tiny cubes, one texel a face. Row = (side * nz + k) * ny + j, column = i,
        # so the file is the game's 3D texture as it stands: nx wide, ny high, six slabs of nz deep.
        X0 = min(r[0] for r in ROOM['rects']); Z0 = min(r[1] for r in ROOM['rects'])
        X1 = max(r[2] for r in ROOM['rects']); Z1 = max(r[3] for r in ROOM['rects'])
        foot = 0.25
        nx, nz = max(1, round((X1 - X0) / 1.0)), max(1, round((Z1 - Z0) / 1.0))
        ny = max(2, round((CEIL - 2 * foot) / 0.9) + 1)
        dy = (CEIL - 2 * foot) / (ny - 1)
        SIDES = (((1, 0, 0), (0, 1, 0), (0, 0, 1)), ((-1, 0, 0), (0, 0, 1), (0, 1, 0)),
                 ((0, 1, 0), (0, 0, 1), (1, 0, 0)), ((0, -1, 0), (1, 0, 0), (0, 0, 1)),
                 ((0, 0, 1), (1, 0, 0), (0, 1, 0)), ((0, 0, -1), (0, 1, 0), (1, 0, 0)))      # facing, and two edges
        pw, ph = nx, 6 * nz * ny
        e = 0.01
        pv, pf, puv = [], [], []
        for f, (N3, A3, B3) in enumerate(SIDES):
            for k in range(nz):
                for j in range(ny):
                    for i in range(nx):
                        c = (X0 + (i + 0.5) * (X1 - X0) / nx, foot + j * dy, Z0 + (k + 0.5) * (Z1 - Z0) / nz)
                        row = (f * nz + k) * ny + j
                        k0 = len(pv)
                        for sa, sb in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                            x, y, z = (c[m] + e * (N3[m] + sa * A3[m] + sb * B3[m]) for m in range(3))
                            pv.append((x, -z, y))
                            puv.append(((i + 0.5 + 0.4 * sa) / pw, (row + 0.5 + 0.4 * sb) / ph))
                        pf.append((k0, k0 + 1, k0 + 2, k0 + 3))
        pme = bpy.data.meshes.new('air')
        pme.from_pydata(pv, [], pf)
        layer = pme.uv_layers.new(name='UVMap')
        layer.data.foreach_set('uv', [c for lp in pme.loops for c in puv[lp.vertex_index]])
        pme.update()
        for f, (N3, _, _) in enumerate(SIDES):          # each little face must look outward
            got = pme.polygons[f * nz * ny * nx].normal
            if got.x * N3[0] + got.y * -N3[2] + got.z * N3[1] < 0.99:
                raise RuntimeError('a face of the air lattice looks the wrong way')
        air_ob = bpy.data.objects.new('air', pme)
        sc.collection.objects.link(air_ob)
        air_img = bpy.data.images.new('air', pw, ph, alpha=True, float_buffer=True)
        air_mat = plain('air', (1.0, 1.0, 1.0))
        a_node = air_mat.node_tree.nodes.new('ShaderNodeTexImage')
        a_node.image = air_img
        for other in air_mat.node_tree.nodes:
            other.select = False
        a_node.select = True
        air_mat.node_tree.nodes.active = a_node
        pme.materials.append(air_mat)
        target.select_set(False)
        air_ob.select_set(True)
        bpy.context.view_layer.objects.active = air_ob
        a_bounce, a_wrote, ta1 = bake({'INDIRECT'}, True, 0.0, samples * 32, air_img)
        a_sky, _, ta2 = bake({'DIRECT', 'INDIRECT'}, False, sky['bake'], samples * 8, air_img)
        if lamps:
            sc.cycles.sample_clamp_indirect = LAMP_CLAMP
            a_lamps, _, ta4 = bake({'DIRECT', 'INDIRECT'}, False, 0.0, samples * 8, air_img, with_lamps=True)
            sc.cycles.sample_clamp_indirect = 0.0
            a_sky = a_sky + a_lamps
        worn = wear_inside(air_img)
        a_shut, _, ta3 = bake({'DIRECT'}, False, 0.0, 64, air_img)
        wear_again(worn)
        air = (a_bounce + a_sky).reshape(6, nz, ny, nx, 3)
        a_ok = (a_wrote & (a_shut[..., 0] < 0.5)).reshape(6, nz, ny, nx)
        shut_in = int((~a_ok).sum())
        for f in range(6):          # a point shut inside something takes the mean of its neighbours in the open
            val, ok = air[f], a_ok[f].copy()
            for _ in range(nx + ny + nz):
                if ok.all():
                    break
                acc = np.zeros_like(val); cnt = np.zeros(ok.shape, dtype=np.float32)
                v = val * ok[..., None]; o = ok.astype(np.float32)
                for ax in range(3):
                    for sh in (1, -1):
                        vs, os_ = np.roll(v, sh, axis=ax), np.roll(o, sh, axis=ax)
                        edge = [slice(None)] * 3
                        edge[ax] = 0 if sh == 1 else -1
                        vs[tuple(edge)] = 0; os_[tuple(edge)] = 0
                        acc += vs; cnt += os_
                new = ~ok & (cnt > 0)
                if not new.any():
                    break
                val[new] = acc[new] / cnt[new][:, None]
                ok |= new
        air_flat = air.reshape(ph, pw, 3)
        img = bpy.data.images.new('air_out', pw, ph, alpha=False, float_buffer=True)
        img.pixels.foreach_set(np.concatenate([air_flat, np.ones((ph, pw, 1), dtype=np.float32)], axis=2).ravel())
        st = sc.render.image_settings
        st.file_format = 'OPEN_EXR'; st.color_mode = 'RGB'; st.color_depth = '16'; st.exr_codec = 'ZIP'
        path_air = os.path.join(opt['out'], f'{RID}_air{SET}.exr')
        img.save_render(path_air, scene=sc)
        air_lum = lum(air)
        air_facts = {
            'one': f'rooms/{RID}_air{SET}.exr', 'cells': [nx, ny, nz], 'min': [X0, round(foot - dy / 2, 5), Z0],
            'size': [X1 - X0, round(ny * dy, 5), Z1 - Z0], 'room_sha256': report['sha256'],
            'bytes': os.path.getsize(path_air), 'sha256': hashlib.sha256(open(path_air, 'rb').read()).hexdigest(),
        }
        print('AIR ' + json.dumps({'room': RID, 'cells': [nx, ny, nz], 'points': nx * ny * nz, 'shut_in_faces': shut_in,
                                   'seconds': {'moon_bounce': ta1, 'sky': ta2, 'shut': ta3},
                                   'by_side': {name: round(float(air_lum[f].mean()), 5) for f, name in enumerate(('east', 'west', 'up', 'down', 'south', 'north'))},
                                   'file': os.path.relpath(path_air, ROOT), 'bytes': air_facts['bytes']}))
        # Request R311, step 1, with the baked light itself (it changes no built byte): the texels with a channel over
        # GUARD_BAR, how many of them lie outside every fitting's patch (the fill of the sheet carries a fitting's
        # light past its patch), and the faces that have such a texel within GUARD_NEAR texels of their box in the
        # sheet: all of them, and those narrower than two texels. Measured as room builder B measures a built room
        # from outside (its sheethot.py, Dec 14, 2026), but by quads, as this builder holds them, where that script
        # counts the triangles of the built file; a lamp's own fitting and lens are left out here.
        up = n / LAYOUT['size']
        hot = one.max(axis=2) > GUARD_BAR
        own = np.zeros((n, n), dtype=bool)
        for slot in S.patches:
            if slot[0] in LIT and any(S.kind.get((slot[0], k)) == FITTING or (slot[0], k) in S.written for k in slot[1]):
                x, y, pw, ph = S.where[id(slot)]
                own[int(y * up):int(math.ceil((y + ph) * up)), int(x * up):int(math.ceil((x + pw) * up))] = True
        hy, hx = np.nonzero(hot)
        near_all, near_narrow, nearest, hot_parts = 0, 0, None, {}
        if len(hx):
            for mat, k, q, box, area, wide, fit in sheet_faces():
                if fit:
                    continue
                x0, x1 = max(0, int(math.floor(box[0] * up))), min(n - 1, int(math.ceil(box[2] * up)))
                y0, y1 = max(0, int(math.floor(box[1] * up))), min(n - 1, int(math.ceil(box[3] * up)))
                d = float(np.hypot(np.maximum(np.maximum(x0 - hx, hx - x1), 0), np.maximum(np.maximum(y0 - hy, hy - y1), 0)).min())
                thin = min(box[2] - box[0], box[3] - box[1]) * up < 2.0
                if thin:
                    nearest = d if nearest is None else min(nearest, d)
                if d <= GUARD_NEAR:
                    near_all += 1
                    if thin:
                        near_narrow += 1; hot_parts[mat] = hot_parts.get(mat, 0) + 1
        guard_baked = {'bar': GUARD_BAR, 'near': GUARD_NEAR, 'texels_over_the_bar': int(hot.sum()), 'of_them_outside_a_fitting': int((hot & ~own).sum()),
                       'faces_near_one': near_all, 'narrow_faces_near_one': near_narrow, 'nearest_narrow_face': None if nearest is None else round(nearest, 2),
                       'narrow_by_part': dict(sorted(hot_parts.items()))}
        print('BAKE ' + json.dumps({
            'room': RID, 'size': n, 'samples': samples, 'blockers': blockers, 'portals': len(portals), 'texels_per_m': round(tpm, 2), 'sheet_guard': guard_baked,
            'seconds': {'moon_bounce': t_bounce, 'sky': t_sky, 'shut': t_shut},
            'texels': {'in_pieces': int((label >= 0).sum()), 'written': int(wrote.sum()), 'both': int(((label >= 0) & wrote).sum()), 'in_the_open': int(seen.sum())},
            'grain': {'moon_bounce': grain(bounce, soft_bounce), 'sky': grain(skylight, soft_sky)},
            'moon_bounce': facts(soft_bounce), 'sky': facts(soft_sky), 'one': facts(one), 'file': os.path.relpath(path1, ROOT), 'bytes': light['bytes'],
            **({'lamps': {'count': len(lamps), 'clamp': LAMP_CLAMP, 'back_samples': LAMP_BACK or samples, 'seconds': t_lamps, 'back_seconds': t_back, 'air_seconds': ta4, 'light': facts(soft_lamps), 'back': facts(soft_back), 'grain': {'light': grain(lamplight, soft_lamps), 'back': grain(lampback, soft_back)}}} if lamps else {})}))
        if os.path.abspath(opt['out']) == os.path.join(ROOT, 'public', 'rooms'):
            entry = index_read()
            entry['light'] = light
            entry['air'] = air_facts
            entry['recipe'] = recipe_for(entry)
            index_write(entry)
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

    # --wear N [--wear-samples 48] [--wear-reach 0.35] [--wear-wide 0.06]: the wear sheet, N x N texels on the light
    #   sheet's layout. Red: how open a place is at short range (255 = out in the open, 0 = shut in). Dirt gathers
    #   where it is low: in corners, along mouldings, under rails, round the foot of whatever stands on the floor.
    #   Green: the same spread over --wear-wide metres inside each piece: how near a place is to somewhere shut in.
    #   Blue is kept for marks placed from the map (255 = none yet).
    # The figures' stand-in blocks are left out: the scans stand on other footprints.
    if opt.get('wear'):
        import struct, zlib
        nw = int(opt['wear'])
        reach = float(opt.get('wear-reach', 0.35))
        wsamples = int(opt.get('wear-samples', 48))
        for ob in bpy.data.objects:
            if ob.type == 'MESH':
                ob.hide_render = ob.name in ('furniture', 'air')
            ob.select_set(False)
        target.select_set(True)
        bpy.context.view_layer.objects.active = target
        wsheet = bpy.data.images.new('wear', nw, nw, alpha=True, float_buffer=True)
        for node in sheet_nodes:
            node.image = wsheet

        def read_wsheet():
            px = np.empty(nw * nw * 4, dtype=np.float32)
            wsheet.pixels.foreach_get(px)
            return px.reshape(nw, nw, 4)

        # which texels the room's faces cover: every face glows once, so a covered texel comes out lit
        # (the bake itself marks nothing: it leaves every texel opaque, covered or not)
        cover = bpy.data.materials.new('cover')
        cover.use_nodes = True
        ct = cover.node_tree
        for nd in list(ct.nodes):
            ct.nodes.remove(nd)
        c_out = ct.nodes.new('ShaderNodeOutputMaterial')
        c_em = ct.nodes.new('ShaderNodeEmission')
        c_em.inputs['Color'].default_value = (1, 1, 1, 1)
        c_em.inputs['Strength'].default_value = 1.0
        ct.links.new(c_em.outputs['Emission'], c_out.inputs['Surface'])
        c_img = ct.nodes.new('ShaderNodeTexImage')
        c_img.image = wsheet
        for other in ct.nodes:
            other.select = False
        c_img.select = True
        ct.nodes.active = c_img
        before = list(target.data.materials)
        for i in range(len(before)):
            target.data.materials[i] = cover
        sc.cycles.samples = 1
        bpy.ops.object.bake(type='EMIT', margin=0, use_clear=True)
        got = read_wsheet()[..., 0] > 0.5
        for i, mat in enumerate(before):
            target.data.materials[i] = mat

        sc.world.light_settings.distance = reach
        sc.cycles.samples = wsamples
        t = time.time()
        bpy.ops.object.bake(type='AO', margin=0, use_clear=True)
        t_ao = round(time.time() - t, 1)
        ao = np.clip(read_wsheet()[..., 0], 0.0, 1.0)

        def wblur(a, taps):
            r = len(taps) // 2
            out = a
            for axis in (0, 1):
                pad = [(0, 0), (0, 0)]
                pad[axis] = (r, r)
                wide = np.pad(out, pad)
                acc = np.zeros_like(a)
                for i, tap in enumerate(taps):
                    sl = [slice(None), slice(None)]
                    sl[axis] = slice(i, i + a.shape[axis])
                    acc += tap * wide[tuple(sl)]
                out = acc
            return out

        # the grain of the bake is taken out over about a texel, counting covered texels only
        sg = float(opt.get('wear-soft', 0.8))
        r = max(1, int(math.ceil(sg * 2.5)))
        taps = np.exp(-0.5 * (np.arange(-r, r + 1) / sg) ** 2).astype(np.float32)
        gf = got.astype(np.float32)
        den = wblur(gf, taps)
        val = np.where(got, wblur(ao * gf, taps) / np.maximum(den, 1e-6), 0.0).astype(np.float32)

        # the same, spread wide: how near a place is to somewhere shut in. Dirt does not stop at the crease itself, it
        # thins out over a hand's width. Smoothed inside each piece of the sheet only (never across two), so the dark
        # under one piece's moulding never leaks onto the piece packed beside it.
        wide_m = float(opt.get('wear-wide', 0.06))
        tpm_w = LAYOUT['texels_per_m'] * nw / LAYOUT['size']
        sgw = max(0.5, wide_m * tpm_w)
        rw = max(1, int(math.ceil(sgw * 2.5)))
        taps_w = np.exp(-0.5 * (np.arange(-rw, rw + 1) / sgw) ** 2).astype(np.float32)
        label_w, crops_w = sheet_pieces(nw)
        wide = val.copy()
        for pid, (y0, y1, x0, x1) in enumerate(crops_w):
            if y1 <= y0:
                continue
            mine = (label_w[y0:y1, x0:x1] == pid) & got[y0:y1, x0:x1]
            mf = mine.astype(np.float32)
            sw = wblur(mf, taps_w)
            sv = wblur(val[y0:y1, x0:x1] * mf, taps_w)
            ok = mine & (sw > 1e-4)
            wide[y0:y1, x0:x1][ok] = sv[ok] / sw[ok]
        val = np.stack([val, wide], axis=-1)

        # past the edge of each piece, so that a blend with the next texel never reaches into nothing
        have = got.copy()
        for _ in range(4 * max(1, nw // LAYOUT['size']) + 2):
            hv = np.pad(have.astype(np.float32), 1)
            vv = np.pad(val * have[..., None], ((1, 1), (1, 1), (0, 0)))
            cnt = np.zeros((nw, nw), dtype=np.float32)
            acc = np.zeros_like(val)
            for dy in (0, 1, 2):
                for dx in (0, 1, 2):
                    if dy == 1 and dx == 1:
                        continue
                    cnt += hv[dy:dy + nw, dx:dx + nw]
                    acc += vv[dy:dy + nw, dx:dx + nw]
            new = ~have & (cnt > 0)
            if not new.any():
                break
            val[new] = acc[new] / cnt[new][:, None]
            have |= new
        val[~have] = 1.0

        # written as a plain 8-bit RGB picture, top row first (Blender counts rows from the bottom). red: how open a
        # place is at short range; green: the same spread wide; blue: kept for placed marks
        rgb8 = np.full((nw, nw, 3), 255, dtype=np.uint8)
        rgb8[..., :2] = np.clip(np.round(val * 255.0), 0, 255).astype(np.uint8)
        rows = np.flipud(rgb8).reshape(nw, nw * 3)
        up = rows.astype(np.int16)
        up[1:] -= rows[:-1].astype(np.int16)
        raw = np.concatenate([np.full((nw, 1), 2, dtype=np.uint8), (up & 255).astype(np.uint8)], axis=1).tobytes()

        def chunk(tag, data):
            return struct.pack('>I', len(data)) + tag + data + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)

        path_w = os.path.join(opt['out'], f'{RID}_wear.png')
        with open(path_w, 'wb') as fh:
            fh.write(b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', nw, nw, 8, 2, 0, 0, 0))
                     + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))
        seen_w = val[..., 0][got]
        near_w = val[..., 1][got]
        wear_facts = {
            'file': f'rooms/{RID}_wear.png', 'size': nw, 'samples': wsamples, 'reach': reach, 'wide': wide_m, 'room_sha256': report['sha256'],
            'bytes': os.path.getsize(path_w), 'sha256': hashlib.sha256(open(path_w, 'rb').read()).hexdigest(),
        }
        print('WEAR ' + json.dumps({
            'room': RID, 'size': nw, 'samples': wsamples, 'reach': reach, 'seconds': t_ao, 'texels_covered': int(got.sum()), 'share_covered': round(float(got.mean()), 4),
            'open': {'mean': round(float(seen_w.mean()), 4), 'p05': round(float(np.percentile(seen_w, 5)), 4),
                     'p50': round(float(np.percentile(seen_w, 50)), 4), 'under_half': round(float((seen_w < 0.5).mean()), 4),
                     'raw_mean': round(float(ao[got].mean()), 4)},
            'wide_m': wide_m, 'near': {'mean': round(float(near_w.mean()), 4), 'under_09': round(float((near_w < 0.9).mean()), 4)},
            'pieces': len(crops_w), 'covered_with_no_piece': int((got & (label_w < 0)).sum()),
            'file': os.path.relpath(path_w, ROOT), 'bytes': wear_facts['bytes'], 'sha256': wear_facts['sha256'][:16]}))
        if os.path.abspath(opt['out']) == os.path.join(ROOT, 'public', 'rooms'):
            index_path = os.path.join(ROOT, 'data', 'rooms.json')
            index = json.load(open(index_path))
            index[RID]['wear'] = wear_facts
            index[RID]['recipe'] = recipe_for(index[RID])
            json.dump(index, open(index_path, 'w'), indent=1, sort_keys=True)
