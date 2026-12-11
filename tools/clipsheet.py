# Sheets of frames in a row from the round's clip, and a flicker measure.
# python3 tools/clipsheet.py out/clip/room-sculpture-r01 [out/work/clip]   (second argument: where the two sheets go, <prefix>_sheetA.png and <prefix>_sheetB.png)
import sys, glob, os
import numpy as np
from PIL import Image
d = sys.argv[1]
pre = sys.argv[2] if len(sys.argv) > 2 else 'out/work/clip'
fs = sorted(glob.glob(os.path.join(d, 'f*.png')))
print('frames', len(fs))
lum = []
small = []
for f in fs:
    im = Image.open(f).convert('RGB')
    a = np.asarray(im).astype(np.float32)
    l = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    lum.append(l)
means = np.array([float(l.mean()) for l in lum])
dif = np.array([float(np.abs(lum[i + 1] - lum[i]).mean()) for i in range(len(lum) - 1)])
print('mean luminance: min %.1f max %.1f' % (means.min(), means.max()))
print('frame to frame mean change: median %.2f, 95th %.2f, max %.2f at step %d' % (np.median(dif), np.percentile(dif, 95), dif.max(), int(dif.argmax())))
# second difference: a pop is a frame unlike both neighbours
pop = np.array([float(np.abs(lum[i] - 0.5 * (lum[i - 1] + lum[i + 1])).mean()) for i in range(1, len(lum) - 1)])
print('unlike both neighbours: median %.2f, max %.2f at frame index %d' % (np.median(pop), pop.max(), int(pop.argmax()) + 1))
print('worst five:', [(int(i) + 1, round(float(pop[i]), 2)) for i in np.argsort(pop)[-5:][::-1]])
# sheet A: 16 frames across the whole clip; sheet B: 12 consecutive frames from the middle
def sheet(idx, cols, name, w=400):
    ims = [Image.open(fs[i]).convert('RGB') for i in idx]
    h = round(ims[0].height * w / ims[0].width)
    rows = (len(ims) + cols - 1) // cols
    out = Image.new('RGB', (cols * w, rows * h), (0, 0, 0))
    for k, im in enumerate(ims):
        out.paste(im.resize((w, h), Image.LANCZOS), ((k % cols) * w, (k // cols) * h))
    out.save(name)
    print(name, out.size, 'frames', [os.path.basename(fs[i])[1:6] for i in idx])
n = len(fs)
sheet([round(i * (n - 1) / 15) for i in range(16)], 4, pre + '_sheetA.png')
m = n // 2
sheet(list(range(m - 6, m + 6)), 4, pre + '_sheetB.png')
