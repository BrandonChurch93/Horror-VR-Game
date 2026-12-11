# Makes the two tiling pictures the wear shader lays over a room's surfaces (src/world/wear.js).
#   public/tex/grime/grime_1k.png   red    broad blotches (uneven tone, damp patches)
#                                   green  specks and flecks
#                                   blue   streaks that run down the picture (drips)
#   public/tex/grime/marks_1k.png   red    hairline cracks: a few long wandering lines with short branches
#                                   green  flakes: ragged islands where the top coat has come away
#                                   blue   scuffs: short strokes, most of them lying along the picture
# Neither picture has an alpha channel (a browser may spoil colour where alpha is zero).
# Nothing here is random from run to run: the generator is seeded, and the same command gives the same files.
#   python3 pipeline/assets/grime.py [--dir public/tex/grime] [--sheet out/work/grime_sheet.png]
import sys, os, hashlib, math
import numpy as np
from PIL import Image, ImageDraw

N = 1024
SEED = 18710
args = dict(zip(sys.argv[1::2], sys.argv[2::2]))
out_dir = args.get('--dir', 'public/tex/grime')
rng = np.random.default_rng(SEED)
fx = np.fft.fftfreq(N)[None, :] * N
fy = np.fft.fftfreq(N)[:, None] * N


def spec(beta, kx=1.0, ky=1.0, lo=0.0):
    """Tiling noise whose strength falls with frequency as f^-beta. kx, ky stretch it; lo drops the slowest waves."""
    f = np.sqrt((fx * kx) ** 2 + (fy * ky) ** 2)
    f[0, 0] = 1.0
    amp = f ** (-beta / 2.0)
    amp[0, 0] = 0.0
    if lo:
        amp[np.sqrt(fx ** 2 + fy ** 2) < lo] = 0.0
    ph = rng.uniform(0.0, 2.0 * np.pi, (N, N))
    return np.real(np.fft.ifft2(amp * np.exp(1j * ph)))


def unit(x, p0=1.0, p1=99.0):
    a, b = np.percentile(x, [p0, p1])
    return np.clip((x - a) / (b - a), 0.0, 1.0)


def blur(x, sigma):
    g = np.exp(-2.0 * (np.pi * sigma / N) ** 2 * (fx ** 2 + fy ** 2))
    return np.real(np.fft.ifft2(np.fft.fft2(x) * g))


def strokes(paths, scale=4):
    """Draws wandering lines, each a list of (x, y, width in px), on a tile that wraps at its edges."""
    S = N * scale
    im = Image.new('L', (S, S), 0)
    dr = ImageDraw.Draw(im)
    for pts in paths:
        for (x0, y0, w0), (x1, y1, w1) in zip(pts[:-1], pts[1:]):
            w = max(1, int(round(0.5 * (w0 + w1) * scale)))
            for ox in (-N, 0, N):
                for oy in (-N, 0, N):
                    a = ((x0 + ox) * scale, (y0 + oy) * scale)
                    b = ((x1 + ox) * scale, (y1 + oy) * scale)
                    if max(a[0], b[0]) < -8 or min(a[0], b[0]) > S + 8 or max(a[1], b[1]) < -8 or min(a[1], b[1]) > S + 8:
                        continue
                    dr.line([a, b], fill=255, width=w)
    return np.asarray(im.resize((N, N), Image.LANCZOS), np.float64) / 255.0


# ---- grime: blotches, specks, streaks
# red: a broad cloud with a finer one inside it
blotch = unit(0.72 * unit(spec(3.2, lo=1.5)) + 0.28 * unit(spec(2.2, lo=4.0)))

# green: specks (the top 1.1 percent of a fine noise, softened by under a pixel), thinned out in places,
# and a scatter of larger flecks two to four pixels across
fine = spec(0.5)
dots = blur((fine > np.percentile(fine, 98.9)).astype(float), 0.75)
dots = np.clip(dots * 2.4, 0.0, 1.0) * unit(spec(2.0, lo=3.0)) ** 0.6
mid = spec(1.0, lo=24.0)
fleck = blur((mid > np.percentile(mid, 99.72)).astype(float), 1.1)
fleck = np.clip(fleck * 2.0, 0.0, 1.0) * unit(spec(2.0, lo=3.0)) ** 0.8
speck = np.clip(np.maximum(dots, fleck), 0.0, 1.0)

# blue: streaks down the picture; slow along y, quick along x, gathered into runs. The runs' gate has no wave
# longer than a third of the tile, so neither half of the tile is the heavier one.
streak = unit(spec(2.3, kx=1.0, ky=16.0, lo=2.0)) ** 2.6
runs = unit(spec(2.4, kx=1.0, ky=3.0, lo=3.0))
streak = unit(streak * (0.25 + 0.75 * runs), 0.0, 99.7)

# ---- marks: cracks, flakes, scuffs
# red: cracks. Each starts at a point, wanders, kinks now and then, thins toward its end and may throw a branch.
paths = []


def crack(x, y, heading, length, width, depth=0):
    pts = [(x, y, width)]
    n = int(length / 5.0)
    for i in range(n):
        heading += rng.normal(0.0, 0.16)
        if rng.uniform() < 0.07:
            heading += rng.choice([-1.0, 1.0]) * rng.uniform(0.5, 1.1)          # a kink
            if depth < 2 and rng.uniform() < 0.55:
                crack(x, y, heading + rng.choice([-1.0, 1.0]) * rng.uniform(0.7, 1.3), length * rng.uniform(0.2, 0.45),
                      width * (1.0 - i / n) * 0.7, depth + 1)
        x += 5.0 * math.cos(heading)
        y += 5.0 * math.sin(heading)
        pts.append((x, y, max(0.28, width * (1.0 - 0.8 * (i + 1) / n))))
    paths.append(pts)


for k in range(11):
    # most cracks run nearer upright than level, as cracks in a wall do
    crack(rng.uniform(0, N), rng.uniform(0, N), math.pi / 2 + rng.normal(0.0, 0.55) + (math.pi if rng.uniform() < 0.5 else 0.0),
          rng.uniform(260.0, 760.0), rng.uniform(0.9, 1.7))
cracks = np.clip(strokes(paths) * 1.35, 0.0, 1.0)

# green: flakes. Ragged islands (a mid-size cloud cut at a level, its edge roughened by a fine one), found only
# inside broader patches, so whole stretches of the tile have none
body = unit(spec(2.6, lo=5.0)) + 0.16 * (unit(spec(1.2, lo=40.0)) - 0.5)
patch = unit(spec(3.0, lo=2.0))
flake = np.clip((body - 0.70) * 22.0, 0.0, 1.0) * np.clip((patch - 0.52) * 6.0, 0.0, 1.0)
flake = np.clip(blur(flake, 0.6), 0.0, 1.0)

# blue: scuffs. Short strokes, a little curved, most lying within 20 degrees of level, in a few loose bands
paths = []
for k in range(190):
    x, y = rng.uniform(0, N), rng.uniform(0, N)
    heading = rng.normal(0.0, 0.32) + (math.pi if rng.uniform() < 0.5 else 0.0)
    bend = rng.normal(0.0, 0.012)
    width = rng.uniform(0.5, 1.6)
    n = int(rng.uniform(6, 34))
    pts = [(x, y, width * 0.4)]
    for i in range(n):
        heading += bend
        x += 4.0 * math.cos(heading)
        y += 4.0 * math.sin(heading)
        pts.append((x, y, width * (0.4 + 0.6 * math.sin(math.pi * (i + 1) / (n + 1)))))
    paths.append(pts)
scuff = np.clip(blur(strokes(paths), 0.7) * 1.5, 0.0, 1.0) * (0.35 + 0.65 * unit(spec(2.4, lo=2.0)))


def save(name, chans):
    img8 = np.round(np.clip(np.stack(chans, axis=-1), 0.0, 1.0) * 255.0).astype(np.uint8)
    path = os.path.join(out_dir, name)
    Image.fromarray(img8, 'RGB').save(path, optimize=False, compress_level=9)
    h = hashlib.sha256(open(path, 'rb').read()).hexdigest()
    print(path, os.path.getsize(path), 'bytes', 'sha256', h[:16], 'means', [round(float(img8[..., c].mean()) / 255.0, 3) for c in range(3)])
    return img8


os.makedirs(out_dir, exist_ok=True)
a = save('grime_1k.png', [blotch, speck, streak])
b = save('marks_1k.png', [cracks, flake, scuff])
if '--sheet' in args:
    s = Image.new('L', (N * 3, N * 2))
    for c in range(3):
        s.paste(Image.fromarray(a[..., c], 'L'), (c * N, 0))
        s.paste(Image.fromarray(b[..., c], 'L'), (c * N, N))
    s.resize((1536, 1024), Image.LANCZOS).save(args['--sheet'])
