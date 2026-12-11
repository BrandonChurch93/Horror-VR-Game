# Paints an old plaster cast from the sheets pipeline/blender/statue.py baked from the full scan, and writes the
# three maps the game loads beside the model (src/world/casts.js):
#
#   python3 pipeline/casts/paint.py --id john_baptist [--seed 2]
#
#   <id>_albedo_<size>.jpg  the colour of the surface: aged plaster, grey grime shut in the folds, dust on what faces
#                           up, the yellowed remains of an old shellac coat, runs of water, a darker handled foot,
#                           chips that show whiter plaster, the seam lines of the piece mould, pin holes
#   <id>_normal_<size>.jpg  the relief of the full scan as an object-space normal (the model file's own axes: x, y up,
#                           z), with the seam ridges, the broken faces of the chips and a fine tooth added
#   <id>_orm_<size>.jpg     red: how open each point is at arm's length (for the room's soft light);
#                           green: roughness; blue: how open it is at a finger's width (the creases, for a lamp's light)
# at the film's size (the baked sheet, 2k) and at half of it for the Play settings (1k).
# Reads out/work/bake/<id>/bake.npz (an intermediate, not committed). Needs numpy, scipy and pillow.
# Nothing here is random: every pattern is a fixed function of a point's place on the figure and of --seed.
# What an old cast looks like was taken from cast collections' own accounts (the piece mould's net of raised seam
# lines, ingrained grey dirt, a degraded shellac coat, chips at edges and extremities, tide lines): see ASSETS.md.
import os, sys, json, hashlib, time
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
argv = sys.argv[1:]
opt = {argv[i][2:]: argv[i + 1] for i in range(0, len(argv) - 1, 2)}
ID = opt['id']
SEED = int(opt.get('seed', 1))
t0 = time.time()

# ---- the colours and amounts of an old cast (linear light, 0..1) ----
PLASTER = np.array([0.53, 0.522, 0.498])    # aged plaster: a light grey barely warm, not cream
FRESH = np.array([0.84, 0.83, 0.79])        # plaster newly broken open
GRIME = np.array([0.075, 0.066, 0.054])     # the dirt shut in the folds
DUST = np.array([0.27, 0.262, 0.245])       # the grey dust lying on what faces up
SHELLAC = np.array([0.93, 0.86, 0.73])      # what is left of an old shellac coat (multiplies)
RUN = np.array([0.80, 0.76, 0.69])          # a run of dirty water (multiplies)
HAND = np.array([0.78, 0.72, 0.64])         # where hands have been (multiplies)
ROUGH = 0.94
SEAM_CELL = 0.17        # metres: the size of a piece of the mould
SEAM_HALF = 0.0013      # metres: half the width of a seam ridge
SEAM_HIGH = 0.00045     # metres: its height
CHIP_CELL = 0.028       # metres: chips are looked for in cells of this size


def hash3(ix, iy, iz, seed):
    """A fixed number in 0..1 for each whole-number point."""
    h = (ix.astype(np.int64) * 0x8da6b343 + iy.astype(np.int64) * 0xd8163841 + iz.astype(np.int64) * 0xcb1ab31f + seed * 0x9e3779b9) & 0xffffffff
    h = h.astype(np.uint64)
    h ^= h >> np.uint64(16); h = (h * np.uint64(0x7feb352d)) & np.uint64(0xffffffff)
    h ^= h >> np.uint64(15); h = (h * np.uint64(0x846ca68b)) & np.uint64(0xffffffff)
    h ^= h >> np.uint64(16)
    return (h.astype(np.float64) / 4294967296.0).astype(np.float32)


def vnoise(P, freq, seed):
    """Smooth noise, 0..1, about 1/freq metres across."""
    q = P * freq
    i = np.floor(q).astype(np.int64)
    f = (q - i).astype(np.float32)
    u = f * f * (3 - 2 * f)
    acc = np.zeros(len(P), dtype=np.float32)
    for dx in (0, 1):
        wx = u[:, 0] if dx else 1 - u[:, 0]
        for dy in (0, 1):
            wy = u[:, 1] if dy else 1 - u[:, 1]
            for dz in (0, 1):
                wz = u[:, 2] if dz else 1 - u[:, 2]
                acc += wx * wy * wz * hash3(i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz, seed)
    return acc


def fbm(P, freq, seed, octaves=4):
    acc = np.zeros(len(P), dtype=np.float32); amp = 1.0; tot = 0.0
    for o in range(octaves):
        acc += amp * vnoise(P, freq * 2.03 ** o, seed + 17 * o)
        tot += amp; amp *= 0.5
    return acc / tot


def cells(P, cell, seed, jitter=0.9):
    """The two nearest points of a scattered set, one to a cell: distances (metres), the points, the nearest's number."""
    q = (P / cell).astype(np.float32)
    i = np.floor(q).astype(np.int64)
    n = len(P)
    d1 = np.full(n, 1e9, dtype=np.float32); d2 = np.full(n, 1e9, dtype=np.float32)
    s1 = np.zeros((n, 3), dtype=np.float32); s2 = np.zeros((n, 3), dtype=np.float32)
    k1 = np.zeros(n, dtype=np.float32)
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for dz in (-1, 0, 1):
                cx, cy, cz = i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz
                s = np.stack([cx + 0.5 + jitter * (hash3(cx, cy, cz, seed) - 0.5),
                              cy + 0.5 + jitter * (hash3(cx, cy, cz, seed + 1) - 0.5),
                              cz + 0.5 + jitter * (hash3(cx, cy, cz, seed + 2) - 0.5)], 1).astype(np.float32)
                d = ((q - s) ** 2).sum(1)
                near = d < d1
                mid = (~near) & (d < d2)
                d2 = np.where(near, d1, np.where(mid, d, d2)); s2 = np.where(near[:, None], s1, np.where(mid[:, None], s, s2))
                d1 = np.where(near, d, d1); s1 = np.where(near[:, None], s, s1)
                k1 = np.where(near, hash3(cx, cy, cz, seed + 3), k1)
    return np.sqrt(d1) * cell, np.sqrt(d2) * cell, s1 * cell, s2 * cell, k1


def step(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def lerp(a, b, t):
    return a + (b - a) * t


B = np.load(os.path.join(ROOT, 'out', 'work', 'bake', ID, 'bake.npz'))
used = B['used']
SIZE = used.shape[0]
got = B['got'] & used
# a pixel of the game model that no ray from the scan reached takes its values from the nearest one that was reached
if (used & ~got).any():
    idx = ndimage.distance_transform_edt(~got, return_distances=False, return_indices=True)
    fill = lambda a: a[idx[0], idx[1]]
else:
    fill = lambda a: a
m = used
P = (B['lo'] + B['place'] * (B['hi'] - B['lo']))[m].astype(np.float64)        # metres; z up, the figure's front toward -y
N = fill(B['normal'].astype(np.float32))[m] * 2 - 1
N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-6)
ao_w = np.clip(fill(B['ao_wide'].astype(np.float32))[m], 0, 1)
ao_t = np.clip(fill(B['ao_tight'].astype(np.float32))[m], 0, 1)
tf = fill(B['turn_hi'].astype(np.float32))[m] - 0.5      # the full scan: [:,0] millimetres, [:,1] half a centimetre
tl = B['turn_low'].astype(np.float32)[m] - 0.5           # the game model: [:,0] a centimetre, [:,1] two
n = len(P)
top = float(P[:, 2].max())
print(f'PAINT {ID}: {n} pixels in use of {SIZE * SIZE} ({100 * n / SIZE / SIZE:.1f} %), {int((used & ~got).sum())} filled from neighbours')
for name, a in (('ao_wide', ao_w), ('ao_tight', ao_t), ('turn fine', tf[:, 0]), ('turn 5mm', tf[:, 1]), ('turn 1cm', tl[:, 0]), ('turn 2cm', tl[:, 1])):
    print('  ', name, ' '.join(f'{q:.3f}' for q in np.percentile(a, [1, 10, 50, 90, 99])))

hollow_f = np.clip((tf[:, 0] - 0.008) / 0.07, 0, 1)        # a fine crease: a cut between two locks of hair, the line of a lip
hollow_m = np.clip((tf[:, 1] - 0.008) / 0.05, 0, 1)        # a crease half a centimetre across
edge_f = np.clip((-tf[:, 1] - 0.025) / 0.05, 0, 1)         # a fine edge: a curl of hair, a knuckle, the lip of a fold
edge_b = np.clip((-tl[:, 1] - 0.06) / 0.08, 0, 1)          # a broad edge: a nose, a finger, the corner of the base (a leg's round is under 0.06)
up = step(0.25, 0.85, N[:, 2])
z = P[:, 2]

n1 = fbm(P, 7.0, SEED * 101 + 1)
n2 = fbm(P, 31.0, SEED * 101 + 2)
n3 = fbm(P, 2.3, SEED * 101 + 3)
n4 = fbm(P, 110.0, SEED * 101 + 4, 3)
rough = np.full(n, ROUGH, dtype=np.float32)

# aged plaster, never one flat tone
col = PLASTER[None, :] * (0.84 + 0.30 * n1 + 0.10 * (n2 - 0.5))[:, None]

# what is left of the shellac: in patches, rubbed away on the edges, kept in the hollows
sh = step(0.52, 0.68, n3 + 0.10 * (n2 - 0.5)) * (1 - 0.85 * np.maximum(edge_b, edge_f)) * (0.55 + 0.45 * n1)
col *= lerp(1.0, SHELLAC[None, :], (0.55 * sh)[:, None])
rough -= 0.16 * sh

# runs of dirty water down the upright faces
ang = np.stack([P[:, 0] * 46.0, P[:, 1] * 46.0, z * 2.6], 1)
run = step(0.60, 0.80, vnoise(ang, 1.0, SEED * 101 + 5) * 0.75 + 0.25 * vnoise(ang, 2.7, SEED * 101 + 6)) * (1 - up) * step(0.2, 0.6, n3 * 0.5 + n1 * 0.5)
col *= lerp(1.0, RUN[None, :], (0.75 * run)[:, None])

# the foot: darker, handled, splashed by the mop
foot = step(0.34 * top, 0.02 * top, z)
col *= (1 - 0.24 * foot * (0.55 + 0.45 * n1))[:, None]
scuff = step(0.035, 0.0, z) * (0.5 + 0.5 * n2)
col *= (1 - 0.35 * scuff)[:, None]

# where hands have been: the broad edges within reach, a little darker and smoother
hand = edge_b * step(0.55 * top, 0.15 * top, z) * step(0.35, 0.65, n1)
col *= lerp(1.0, HAND[None, :], (0.6 * hand)[:, None])
rough -= 0.22 * hand

# the grime shut in the folds: where the surface is shut in at a finger's width, and in every fine crease
shut = (1 - ao_t) * 1.25 + (1 - ao_w) * 0.30 + hollow_f * 0.80 + hollow_m * 0.55 + (n2 - 0.5) * 0.30 + (n1 - 0.5) * 0.15
grime = step(0.18, 0.92, shut)
col = lerp(col, GRIME[None, :] * (0.8 + 0.4 * n4)[:, None], (0.88 * grime)[:, None])
# and what stands proud is rubbed paler: the lip of every fold and lock, cleaner than the hollow beside it
proud = edge_f * (1 - grime) * (0.6 + 0.4 * n2)
col = lerp(col, PLASTER[None, :] * 1.22, (0.40 * proud)[:, None])
rough += 0.04 * grime

# the dust on what faces up, thickest where nothing brushes it off
dust = up * (0.45 + 0.55 * n2) * (0.7 + 0.3 * (1 - ao_w))
col = lerp(col, DUST[None, :] * (0.85 + 0.3 * n4)[:, None], (0.72 * dust)[:, None])
rough += 0.06 * dust

# the seam lines of the piece mould: a net of thin raised ridges, with dirt caught against each side, rubbed away in places
warp = np.stack([fbm(P, 5.0, SEED * 101 + 20, 2), fbm(P, 5.0, SEED * 101 + 21, 2), fbm(P, 5.0, SEED * 101 + 22, 2)], 1) - 0.5
Pw = P + 0.07 * warp
d1, d2, s1, s2, _ = cells(Pw, SEAM_CELL, SEED * 101 + 30)
gap = np.linalg.norm(s1 - s2, axis=1)
dist = (d2 * d2 - d1 * d1) / np.maximum(2 * gap, 1e-6)          # how far from the border between two pieces
toward = (s1 - s2) / np.maximum(gap, 1e-6)[:, None]             # the way that distance grows
# the main parting line of the mother mould runs round the figure where front meets back
part = Pw[:, 1] - (0.02 + 0.05 * (fbm(P * np.array([0.0, 0.0, 1.0]), 3.0, SEED * 101 + 31, 2) - 0.5))
nearer = np.abs(part) < dist
dist = np.where(nearer, np.abs(part), dist)
toward = np.where(nearer[:, None], np.sign(part)[:, None] * np.array([[0.0, 1.0, 0.0]]), toward)
kept = step(0.36, 0.56, fbm(P, 3.1, SEED * 101 + 32, 3)) * (1 - 0.7 * hand)
ridge = np.exp(-(dist / SEAM_HALF) ** 2) * kept
shoulder = np.exp(-(dist / (SEAM_HALF * 3.2)) ** 2) * kept
col *= (1 - 0.30 * (shoulder - ridge) * (0.6 + 0.4 * n2))[:, None]
col = lerp(col, PLASTER[None, :] * 1.12, (0.35 * ridge)[:, None])
slope = (-2 * dist / SEAM_HALF ** 2) * np.exp(-(dist / SEAM_HALF) ** 2) * SEAM_HIGH * kept    # the ridge's slope across the line
grad = toward * slope[:, None]

# chips: at edges and at whatever sticks out, most of all round the base; whiter plaster, a broken face
c1, _, cs, _, ck = cells(P, CHIP_CELL, SEED * 101 + 40)
low_down = step(0.14, 0.0, z)
there = np.maximum(edge_b, 0.8 * edge_f) + 0.5 * low_down * np.maximum(edge_b, edge_f)
size = (0.0025 + 0.0055 * ((ck * 7.31) % 1.0)) * (0.7 + 0.6 * np.minimum(there, 1.0))
ragged = c1 + 0.0016 * (n4 - 0.5)
chip = step(1.0, 0.8, ragged / size) * step(0.45, 0.7, there) * (ck < (0.30 + 0.4 * low_down)).astype(np.float32)
for k in range(3):       # a chip is a broken flake, not a round spot: three flat cuts through each
    cut = np.stack([hash3(np.floor(cs[:, 0] * 9973), np.floor(cs[:, 1] * 9973), np.floor(cs[:, 2] * 9973), SEED + 70 + 3 * k + j) for j in range(3)], 1) - 0.5
    cut /= np.maximum(np.linalg.norm(cut, axis=1, keepdims=True), 1e-6)
    off = ((P - cs) * cut).sum(1)
    chip *= step(0.55, 0.35, off / size)
age = 0.45 + 0.55 * ((ck * 3.77) % 1.0)                     # an old chip has greyed again; a new one is white
col = lerp(col, FRESH[None, :] * (0.9 + 0.2 * n4)[:, None] * lerp(0.62, 1.0, age)[:, None], (chip * 0.92)[:, None])
rough = lerp(rough, 0.97, chip)
tilt = np.stack([hash3(np.floor(cs[:, 0] * 9973), np.floor(cs[:, 1] * 9973), np.floor(cs[:, 2] * 9973), SEED + 50 + k) for k in range(3)], 1) - 0.5

# pin holes: the small air bubbles of poured plaster, each a dark point
pc = np.floor(P / 0.0014)
pin = (hash3(pc[:, 0], pc[:, 1], pc[:, 2], SEED * 101 + 60) < 0.006).astype(np.float32) * (1 - chip)
col *= (1 - 0.5 * pin)[:, None]

# the relief: the scan's own, with the seam ridges, the chips' broken faces and a fine tooth
tooth = np.stack([hash3(pc[:, 0], pc[:, 1], pc[:, 2], SEED * 101 + 61 + k) for k in range(3)], 1) - 0.5
Nn = N - (grad - N * (grad * N).sum(1, keepdims=True))
Nn = Nn + (0.75 * chip)[:, None] * tilt + 0.05 * tooth + (0.10 * chip)[:, None] * tooth
Nn /= np.maximum(np.linalg.norm(Nn, axis=1, keepdims=True), 1e-6)

# how open each point is: to the room (red) and to a lamp (blue)
cavity = np.clip(ao_t * (1 - 0.5 * hollow_f), 0, 1)

col = np.clip(col, 0.0, 1.0)
print(f'PAINT {ID}: mean colour {col.mean(0).round(3).tolist()}, grime {grime.mean():.3f}, dust {dust.mean():.3f}, shellac {sh.mean():.3f}, seams {ridge.mean():.4f}, chips {chip.mean():.4f}, {time.time() - t0:.0f} s')


def srgb(x):
    return np.where(x <= 0.0031308, x * 12.92, 1.055 * np.power(np.maximum(x, 1e-9), 1 / 2.4) - 0.055)


def spread(vals):
    """Lays the painted pixels on the sheet and gives every unused pixel the value of the nearest used one, so no
    edge of an unwrapped piece shows when the sheet is read smaller or at a slant."""
    img = np.zeros((SIZE, SIZE, vals.shape[1]), dtype=np.float32)
    img[m] = vals
    idx = ndimage.distance_transform_edt(~m, return_distances=False, return_indices=True)
    return img[idx[0], idx[1]]


def half(img):
    return img.reshape(SIZE // 2, 2, SIZE // 2, 2, -1).mean((1, 3))


albedo = spread(col.astype(np.float32))
normal = spread(np.stack([Nn[:, 0], Nn[:, 2], -Nn[:, 1]], 1).astype(np.float32))     # the model file's axes: x, y up, z
orm = spread(np.stack([ao_w, np.clip(rough, 0.3, 1.0), cavity], 1).astype(np.float32))
out_dir = os.path.join(ROOT, 'public', 'statues')
maps = {}
for res, f in (('2k', lambda a: a), ('1k', half)):
    a, nm, o = f(albedo), f(normal), f(orm)
    nm = nm / np.maximum(np.linalg.norm(nm, axis=2, keepdims=True), 1e-6)
    files = {
        'albedo': (np.round(srgb(a) * 255), 90),
        'normal': (np.round((nm * 0.5 + 0.5) * 255), 92),
        'orm': (np.round(o * 255), 88),
    }
    maps[res] = {}
    for kind, (px, q) in files.items():
        name = f'{ID}_{kind}_{res}.jpg'
        Image.fromarray(np.clip(px, 0, 255).astype(np.uint8), 'RGB').save(os.path.join(out_dir, name), quality=q, subsampling=0, optimize=True)
        data = open(os.path.join(out_dir, name), 'rb').read()
        maps[res][kind] = {'file': 'statues/' + name, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()}
        print(f'PAINT {ID}: {name} {len(data)} bytes')

# the index lists the maps beside the model (statue.py writes the rest of the entry)
index_path = os.path.join(ROOT, 'data', 'statues.json')
index = json.load(open(index_path))
if ID in index:
    index[ID]['maps'] = maps
    index[ID]['maps_recipe'] = {'tool': 'Python ' + sys.version.split()[0] + ', numpy ' + np.__version__, 'command': f'python3 pipeline/casts/paint.py --id {ID} --seed {SEED}',
                                'inputs': ['pipeline/casts/paint.py', f'out/work/bake/{ID}/bake.npz (baked from the scan by pipeline/blender/statue.py)']}
    json.dump(dict(sorted(index.items())), open(index_path, 'w'), indent=1, ensure_ascii=False)
print(f'PAINT {ID}: done in {time.time() - t0:.0f} s')
