# python3 tools/flicker.py out/clip/room-sculpture-r01
# Flicker with the grain averaged out: each frame is reduced to blocks of 20x20 px (48x27 blocks), then for each
# block the change from frame to frame and how far a frame lies from the mean of its two neighbours.
import sys, glob, os
import numpy as np
from PIL import Image
d = sys.argv[1]
fs = sorted(glob.glob(os.path.join(d, 'f*.png')))
B = 20
bl = []
for f in fs:
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32) @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    h, w = a.shape
    a = a[:h // B * B, :w // B * B].reshape(h // B, B, w // B, B).mean(axis=(1, 3))
    bl.append(a)
bl = np.stack(bl)
d1 = np.abs(bl[1:] - bl[:-1])
d2 = np.abs(bl[1:-1] - 0.5 * (bl[:-2] + bl[2:]))
print('blocks', bl.shape[1:], 'frames', bl.shape[0])
print('block change frame to frame: mean %.2f, 99th %.2f, max %.2f' % (d1.mean(), np.percentile(d1, 99), d1.max()))
print('block unlike both neighbours: mean %.2f, 99th %.2f, max %.2f' % (d2.mean(), np.percentile(d2, 99), d2.max()))
per = d2.reshape(d2.shape[0], -1).max(axis=1)
k = np.argsort(per)[-5:][::-1]
print('worst frames (index, name, largest block):', [(int(i) + 1, os.path.basename(fs[int(i) + 1])[1:6], round(float(per[i]), 1)) for i in k])
i = int(np.argmax(per)); y, x = np.unravel_index(int(np.argmax(d2[i])), d2[i].shape)
print('worst block at frame', os.path.basename(fs[i + 1])[1:6], 'x', int(x) * B, 'y', int(y) * B, 'values', [round(float(bl[i + j, y, x]), 1) for j in range(3)])
whole = bl.reshape(bl.shape[0], -1).mean(axis=1)
w2 = np.abs(whole[1:-1] - 0.5 * (whole[:-2] + whole[2:]))
print('whole frame level: min %.1f max %.1f; unlike both neighbours: mean %.3f max %.3f' % (whole.min(), whole.max(), w2.mean(), w2.max()))
