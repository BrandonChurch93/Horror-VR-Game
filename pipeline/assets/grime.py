# Makes public/tex/grime/grime_1k.png: one tiling picture holding four kinds of dirt, one in each channel.
#   red    broad blotches (uneven tone, damp patches)
#   green  specks, and the thin wandering edges old water stains leave
#   blue   streaks that run down the picture (drips)
#   alpha  hairline cracks
# The game's wear shader lays it over a surface at two sizes and lets the room's wear sheet say where each shows.
# Nothing here is random from run to run: the generator is seeded, and the same command gives the same file.
#   python3 pipeline/assets/grime.py [--out public/tex/grime/grime_1k.png] [--sheet out/work/grime_sheet.png]
import sys, os, hashlib
import numpy as np
from PIL import Image

N = 1024
SEED = 18710
args = dict(zip(sys.argv[1::2], sys.argv[2::2]))
out = args.get('--out', 'public/tex/grime/grime_1k.png')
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
        amp[f < lo] = 0.0
    ph = rng.uniform(0.0, 2.0 * np.pi, (N, N))
    return np.real(np.fft.ifft2(amp * np.exp(1j * ph)))


def unit(x, p0=1.0, p1=99.0):
    a, b = np.percentile(x, [p0, p1])
    return np.clip((x - a) / (b - a), 0.0, 1.0)


def blur(x, sigma):
    g = np.exp(-2.0 * (np.pi * sigma / N) ** 2 * (fx ** 2 + fy ** 2))
    return np.real(np.fft.ifft2(np.fft.fft2(x) * g))


# red: blotches, a broad cloud with a finer one inside it
blotch = unit(0.72 * unit(spec(3.2, lo=1.5)) + 0.28 * unit(spec(2.2, lo=4.0)))

# green: specks (the top 1.1 percent of a fine noise, softened by under a pixel) and tide lines (where a second
# cloud crosses three levels), broken up so no line runs unbroken across the tile
fine = spec(0.5)
dots = blur((fine > np.percentile(fine, 98.9)).astype(float), 0.75)
dots = np.clip(dots * 2.4, 0.0, 1.0) * unit(spec(2.0, lo=3.0)) ** 0.6
cloud = unit(spec(3.0, lo=2.0))
gate = unit(spec(2.4, lo=3.0))
tide = np.zeros((N, N))
for level, width in ((0.34, 0.006), (0.52, 0.0045), (0.71, 0.006)):
    tide = np.maximum(tide, np.clip(1.0 - np.abs(cloud - level) / width, 0.0, 1.0))
tide = blur(tide, 0.6) * np.clip((gate - 0.35) * 3.0, 0.0, 1.0)
speck = np.clip(np.maximum(dots, 0.7 * tide), 0.0, 1.0)

# blue: streaks down the picture; slow along y, quick along x, and gathered into runs
streak = unit(spec(2.3, kx=1.0, ky=16.0)) ** 2.6
streak = unit(streak * (0.35 + 0.65 * unit(spec(2.6, kx=1.0, ky=3.0, lo=1.0))), 0.0, 99.7)

# alpha: hairline cracks, the borders between scattered points on a warped plane
M = 150
px = rng.uniform(0, N, M)
py = rng.uniform(0, N, M)
wx = 14.0 * (unit(spec(3.0, lo=2.0)) - 0.5)
wy = 14.0 * (unit(spec(3.0, lo=2.0)) - 0.5)
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
qx = (xx + wx).astype(np.float32)
qy = (yy + wy).astype(np.float32)
d1 = np.full((N, N), 1e9, np.float32)
d2 = np.full((N, N), 1e9, np.float32)
for k in range(M):
    dx = np.abs(qx - px[k]); dx = np.minimum(dx, N - dx)
    dy = np.abs(qy - py[k]); dy = np.minimum(dy, N - dy)
    d = np.sqrt(dx * dx + dy * dy)
    near = d < d1
    d2 = np.where(near, d1, np.minimum(d2, d))
    d1 = np.where(near, d, d1)
width = 0.25 + 2.3 * unit(spec(2.6, lo=2.0)) ** 2.2          # most borders are too thin to show; a few open up
keep = np.clip((unit(spec(2.8, lo=1.5)) - 0.42) * 5.0, 0.0, 1.0)   # and whole stretches of the tile have none
crack = np.clip(1.0 - (d2 - d1) / (2.0 * width), 0.0, 1.0) ** 1.5 * keep

img = np.stack([blotch, speck, streak, crack], axis=-1)
img8 = np.round(np.clip(img, 0.0, 1.0) * 255.0).astype(np.uint8)
os.makedirs(os.path.dirname(out), exist_ok=True)
Image.fromarray(img8, 'RGBA').save(out, optimize=False, compress_level=9)
h = hashlib.sha256(open(out, 'rb').read()).hexdigest()
print(out, os.path.getsize(out), 'bytes', 'sha256', h[:16], 'means', [round(float(img8[..., c].mean()) / 255.0, 3) for c in range(4)])
if '--sheet' in args:
    s = Image.new('L', (N * 2, N * 2))
    for c in range(4):
        s.paste(Image.fromarray(img8[..., c], 'L'), ((c % 2) * N, (c // 2) * N))
    s.resize((1400, 1400), Image.LANCZOS).save(args['--sheet'])
