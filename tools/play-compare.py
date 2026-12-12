#!/usr/bin/env python3
"""Two folders of pictures with the same names (a build before and after a change): python3 tools/play-compare.py before after [part]
For each name in both: how many squares of 4 pixels differ by more than 12 of 255, in the part of the frame given
(default: the tablet's camera picture), and the box round them. The same measure as `differ` in tools/play-lib.mjs."""
import sys, os, json
from PIL import Image
import numpy as np
A, B = sys.argv[1], sys.argv[2]
part = json.loads(sys.argv[3]) if len(sys.argv) > 3 else [0.336, 0.365, 0.664, 0.690]
def grid(f):
    a = np.asarray(Image.open(f).convert("RGB")).astype(float); l = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    H, W = l.shape; x0, y0, x1, y1 = round(part[0] * W), round(part[1] * H), round(part[2] * W), round(part[3] * H)
    c = l[y0:y1, x0:x1]; h, w = c.shape; h -= h % 4; w -= w % 4
    return c[:h, :w].reshape(h // 4, 4, w // 4, 4).mean((1, 3))
out = []
for n in sorted(os.listdir(A)):
    if not n.endswith(".png") or not os.path.exists(os.path.join(B, n)): continue
    a, b = grid(os.path.join(A, n)), grid(os.path.join(B, n))
    if a.shape != b.shape: out.append({"name": n, "note": "not the same size"}); continue
    d = np.abs(a - b); m = d > 12; ys, xs = np.nonzero(m)
    out.append({"name": n, "squares": int(m.size), "differ": int(m.sum()), "share": round(float(m.mean()), 4), "meanDifferenceOfAll": round(float(d.mean()), 1),
                "box": [round(float(xs.min() / m.shape[1]), 3), round(float(ys.min() / m.shape[0]), 3), round(float((xs.max() + 1) / m.shape[1]), 3), round(float((ys.max() + 1) / m.shape[0]), 3)] if m.any() else None})
for o in out: print(json.dumps(o))
