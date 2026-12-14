#!/usr/bin/env python3
"""The sheet of the trial mesh.

    python3 references/drafts/phase4/trial-mesh-statue/sheet.py

Above: the raw mesh from front, side, back and three-quarter (views/raw-*.jpg, made by render.py). Below: the three
kept views of the Statue's picture set. Under each picture its name. 1,600 wide, JPG quality 88. The pictures are
only made smaller; none is cut, turned or changed.
"""
import glob, os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
SET = os.path.join(HERE, '..', 'statue')
W, GAP, LABEL = 1600, 16, 34
BG, INK = (24, 24, 24), (232, 232, 232)
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)


def row(paths, labels):
    ims = [Image.open(p).convert('RGB') for p in paths]
    h = (W - GAP * (len(ims) + 1)) / sum(i.width / i.height for i in ims)
    return [(i.resize((round(i.width * h / i.height), round(h)), Image.LANCZOS), l) for i, l in zip(ims, labels)]


names = ('front', 'side', 'back', 'three-quarter')
top = row([os.path.join(HERE, 'views', f'raw-{n}.jpg') for n in names], [f'raw mesh, {n}' for n in names])
kept = ('S22-front-t1', 'S22-side-t2', 'S22-back-t2')
low = row([os.path.join(SET, k + '.png') for k in kept], kept)
H = GAP * 3 + LABEL * 2 + top[0][0].height + low[0][0].height
sheet = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(sheet)
y = GAP
for r in (top, low):
    x = (W - sum(i.width for i, _ in r) - GAP * (len(r) - 1)) // 2
    for im, label in r:
        sheet.paste(im, (x, y))
        d.text((x + (im.width - d.textlength(label, font=FONT)) / 2, y + im.height + 6), label, font=FONT, fill=INK)
        x += im.width + GAP
    y += r[0][0].height + LABEL + GAP
for old in glob.glob(os.path.join(HERE, 'Horror VR Game - Phase 4 Statue trial mesh TripoSR - *.jpg')): os.remove(old)
out = os.path.join(HERE, f'Horror VR Game - Phase 4 Statue trial mesh TripoSR - {W}x{H}.jpg')
sheet.save(out, 'JPEG', quality=88)
print(out, sheet.size, os.path.getsize(out), 'bytes; upper row', top[0][0].size, 'lower row', low[0][0].size)
