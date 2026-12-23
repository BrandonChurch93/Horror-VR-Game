"""R601. Check the room builder's proposed slat on the source of the
installed game. No Blender import, checkout edit, write or bake.
Run from the project root with python3 tools/lib/slat-source.py.
--diff prints just the draft for a separate review, not installation.
"""
import sys, subprocess, hashlib, difflib, json
GAME = '5f2dfc410eb895698785cab0af681222b18d7a36'
def before(path):
    # The draft is for a known room generator only. Stop on any local change.
    subprocess.run(['git','diff','--quiet',GAME,'--',path],check=True)
    return subprocess.check_output(['git','show',GAME+':'+path]).decode()

assert sys.argv[1:] in ([], ['--diff']) and __debug__
BLOB = '0bc5e975e10ebb9e114adc84fd645a9c5c4d4a66'
base = before('pipeline/blender/room.py')
blob = lambda s: hashlib.sha1(b'blob %d\0' % len(s.encode()) + s.encode()).hexdigest()
assert blob(base) == BLOB
def once(s, old, new):
    assert s.count(old) == 1, old[:60]
    return s.replace(old, new)
new = once(base, """    n, gap = 19, 0.023
    bh = (hi - lo - (n - 1) * gap) / n
""", """    n, gap = 19, 0.023
    bh = (hi - lo - (n - 1) * gap) / n
    # The crate the bronze came in (H14; request R601, a DRAFT): over the way to look out, board 9 is a thin slat
    # and board 10 is left out, and the north face's middle rail is a thin batten on that slat, so that the eye
    # inside sees over the slat when it stands and under it when it leans. [the slat's foot and top, the batten's] (m).
    # Each is made as a piece of its own size, so its wood and its light are its own and nothing is squeezed.
    slat = SLAT.get(name)
""")
new = once(new, """        if i in (6, 7, 8):
            global planks
            planks += 1                                      # the boards after it keep their places on the scan
        else:
            plank(mat, ax, a, az, bx, a + bh, az + t, 0.003, 'xX', turn=True, show='z', sheet=xy('north', 'z'))
""", """        if i in (6, 7, 8) or (slat and i == 10):
            global planks
            planks += 1                                      # the boards after it keep their places on the scan
        elif slat and i == 9:
            plank(mat, ax, slat[0], az, bx, slat[1], az + t, 0.003, 'xX', turn=True, show='z', sheet=xy('north', 'z'))
        else:
            plank(mat, ax, a, az, bx, a + bh, az + t, 0.003, 'xX', turn=True, show='z', sheet=xy('north', 'z'))
""")
new = once(new, """    for y in rows:
        plank(mat, x0 + cw, y, z0, x1 - cw, y + cw, az, 0.003, 'ZxX', turn=True, show='z')
""", """    for y in rows:
        if slat and y == rows[1]:
            plank(mat, x0 + cw, slat[2], z0, x1 - cw, slat[3], az, 0.003, 'ZxX', turn=True, show='z')
        else:
            plank(mat, x0 + cw, y, z0, x1 - cw, y + cw, az, 0.003, 'ZxX', turn=True, show='z')
""")
new = once(new, "\n\ndef crate(mat, f):\n", "\n\nSLAT = {'crate_statue': (1.742, 1.790, 1.749, 1.783)}      # see crate()\n\n\ndef crate(mat, f):\n")
compile(new, 'room.py', 'exec')
d = list(difflib.unified_diff(base.splitlines(True), new.splitlines(True), 'a/pipeline/blender/room.py', 'b/pipeline/blender/room.py', n=3))
patch = 'diff --git a/pipeline/blender/room.py b/pipeline/blender/room.py\nindex %s..%s 100644\n' % (BLOB, blob(new)) + ''.join(d)
assert blob(new) == '53b2f709bb5d5a755b24ab9a7f5e53242904255a'
assert hashlib.sha256(patch.encode()).hexdigest() == 'fff93c17113afdc416f59ede27911a46dd7fc59cc26b23f0f51661dc9f5fbf64'
if sys.argv[1:]:
    sys.stdout.write(patch)
    sys.exit(0)
print('DRAFT: room.py %d bytes, blob %s; diff %d bytes, +%d -%d, sha256 %s' % (len(new.encode()), blob(new), len(patch.encode()),
      sum(l.startswith('+') and not l.startswith('+++') for l in d), sum(l.startswith('-') and not l.startswith('---') for l in d), hashlib.sha256(patch.encode()).hexdigest()))

def run(src, f):
    """crate() of a source with a stand-in plank(): every call as (its number on the scan, box, skip, show, the sheet's patch)."""
    i, j = src.index('\nSLAT = ') if '\nSLAT = ' in src else src.index('\ndef crate(mat, f):'), src.index('\nfor f in M[', src.index('\ndef crate(mat, f):'))
    calls, ns = [], {'planks': 0}
    def plank(mat, x0, y0, z0, x1, y1, z1, c=0.003, skip='', along=None, turn=False, show=None, sheet=None):
        ns['planks'] += 1
        calls.append((ns['planks'], tuple(round(v, 6) for v in (x0, y0, z0, x1, y1, z1)), skip, show, sheet(show, (x0, y0, z0)) if sheet else None))
    ns['plank'] = plank
    exec(src[i:j], ns)
    ns['crate']('boards', f)
    return calls, ns['planks']
MAP = json.loads(before('data/map.json'))
crates = [f for f in MAP['furn'] if f['kind'] == 'crate']
assert len(crates) == len(set(f['id'] for f in crates)) == 10
assert sum(f['id'] == 'crate_statue' for f in crates) == 1
for f in crates:
    a, na = run(base, f); b, nb = run(new, f)
    if f['id'] != 'crate_statue':
        assert a == b and na == nb
        print('%-15s %3d planks, the last number %3d: equal before and after' % (f['id'], len(a), na))
        continue
    A, B = {c[0]: c for c in a}, {c[0]: c for c in b}
    gone, changed = sorted(set(A) - set(B)), sorted(k for k in A if k in B and A[k] != B[k])
    assert na == nb and not set(B) - set(A), 'the count on the scan moved'
    print('%-15s %3d planks before, %3d after; the last number %d both (every other plank keeps its number, so its wood); gone %s; changed %s' % (f['id'], len(a), len(b), na, gone, changed))
    for k in gone:
        print('  gone    %s' % (A[k],))
    for k in changed:
        print('  before  %s\n  after   %s' % (A[k], B[k]))
    assert (len(a), len(b), na) == (118, 117, 121)
    assert len(gone) == 1 and len(changed) == 2
    g, (s, r) = A[gone[0]], [B[k] for k in changed]
    assert abs(g[1][1] - 1.769474) < 1e-5 and g[3] == 'z' and s[1] == (15.422, 1.742, 38.222, 16.978, 1.79, 38.242) and r[1] == (15.49, 1.749, 38.2, 16.91, 1.783, 38.222)
    print('  the slat and the batten are the boxes of the memory trial (board9-slat.mjs): x, y, z equal to 1e-6')
