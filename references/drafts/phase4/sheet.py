#!/usr/bin/env python3
"""The sheet of one creature's picture set.

    python3 references/drafts/phase4/sheet.py <statue|lamplighter|listener> <kept view png> <kept view png> <kept view png>

Above: the three kept views (front, side, back) in a row. Below: the approved
pictures of that creature in a row. Under each picture its code. 1,600 wide,
at most 2,100 tall, JPG quality 88. The pictures are only made smaller; none is
cut, turned or changed.
"""
import glob, os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
CODE = {'statue': ('Statue', 'S22'), 'lamplighter': ('Lamplighter', 'M47'), 'listener': ('Listener', 'L7')}
W, GAP, LABEL, MAXH = 1600, 16, 34, 2100
BG, INK = (24, 24, 24), (232, 232, 232)
FONT = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)


def row(paths, height=None):
    """Pictures of one row at one height that together fill the width."""
    ims = [Image.open(p).convert('RGB') for p in paths]
    room = W - GAP * (len(ims) + 1)
    h = room / sum(i.width / i.height for i in ims)
    if height: h = min(h, height)
    return [(i.resize((round(i.width * h / i.height), round(h)), Image.LANCZOS), os.path.splitext(os.path.basename(p))[0]) for i, p in zip(ims, paths)]


def main():
    cre, kept = sys.argv[1], sys.argv[2:5]
    ver = sys.argv[5] if len(sys.argv) > 5 else ''  # 'v2' for a sheet made again: the first sheet stays
    name, code = CODE[cre]
    approved = sorted(glob.glob(os.path.join(ROOT, 'references', 'approved', 'creatures', code + '-*.png')))
    top = row([os.path.join(HERE, cre, k) for k in kept])
    low = row(approved)
    budget = MAXH - GAP * 3 - LABEL * 2
    if top[0][0].height + low[0][0].height > budget:          # make the upper row smaller, never the limit larger
        top = row([os.path.join(HERE, cre, k) for k in kept], budget - low[0][0].height)
    H = GAP * 3 + LABEL * 2 + top[0][0].height + low[0][0].height
    sheet = Image.new('RGB', (W, H), BG); d = ImageDraw.Draw(sheet)
    y = GAP
    for r in (top, low):
        used = sum(i.width for i, _ in r) + GAP * (len(r) - 1); x = (W - used) // 2
        for im, label in r:
            sheet.paste(im, (x, y))
            tw = d.textlength(label, font=FONT)
            d.text((x + (im.width - tw) / 2, y + im.height + 6), label, font=FONT, fill=INK)
            x += im.width + GAP
        y += r[0][0].height + LABEL + GAP
    if not ver:
        for old in glob.glob(os.path.join(HERE, cre, 'Horror VR Game - Phase 4 * picture set - *.jpg')): os.remove(old)
    out = os.path.join(HERE, cre, f'Horror VR Game - Phase 4 {name} picture set{(" " + ver) if ver else ""} - {W}x{H}.jpg')
    sheet.save(out, 'JPEG', quality=88)
    print(out, sheet.size, os.path.getsize(out), 'bytes; upper row', top[0][0].size, 'lower row', [i.size for i, _ in low])


main()
