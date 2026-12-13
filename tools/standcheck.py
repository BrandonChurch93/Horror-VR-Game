# What the box can count that is not the figure (R242, MEASURED Dec 13): the part of the moon shadow of the capture page's own stand-in that falls
#   inside the box; in the worst case found up to 8.5% of the counted pixels and about 1 of 255 in the mean. A whole-picture count with stand= is not valid.
#   The recipe that counts only inside the stand-in's own projected outline is not built in: the Play settings builder's scratch out/work/r242/outline.py (not committed), told in the R242 mail of Dec 13, 11:00 AM MT.
# The measuring half of tools/standcheck.mjs (which draws the pictures and calls this). Each call prints one line of JSON.
#   means <empty.png> <boxes>                      mean luminance (0 to 255) of the empty picture over each box
#   shown <empty-bright.png> <with-bright.png> <box>   share of the box the figure fills (pixels that differ by 3 of 255 or more at 15 times the exposure)
#   measure <empty.png> <with.png> <empty-bright.png> <with-bright.png> <box> <out.jpg> <title>
# Luminance is 0.2126 R + 0.7152 G + 0.0722 B of the picture's own 8-bit values (what a screen is sent).
import sys, json
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W = np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
def rgb(f): return np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
def lum(a): return a @ W
def clip(box, shape):
    x0, y0, x1, y1 = box
    return max(0, x0), max(0, y0), min(shape[1], x1 + 1), min(shape[0], y1 + 1)
def mask_of(empty_b, with_b, box):
    x0, y0, x1, y1 = clip(box, empty_b.shape)
    m = np.zeros(empty_b.shape[:2], dtype=bool)
    m[y0:y1, x0:x1] = np.abs(with_b[y0:y1, x0:x1] - empty_b[y0:y1, x0:x1]).max(axis=2) >= 3
    return m, max(1, (x1 - x0) * (y1 - y0))

cmd = sys.argv[1]
if cmd == 'means':
    l = lum(rgb(sys.argv[2])); out = []
    for b in json.loads(sys.argv[3]):
        x0, y0, x1, y1 = clip(b, l.shape); out.append(round(float(l[y0:y1, x0:x1].mean()), 3))
    print(json.dumps(out))
elif cmd == 'shown':
    m, area = mask_of(rgb(sys.argv[2]), rgb(sys.argv[3]), json.loads(sys.argv[4]))
    print(json.dumps({'share': round(float(m.sum()) / area, 3)}))
elif cmd == 'measure':
    e, w, eb, wb = (rgb(f) for f in sys.argv[2:6])
    box = json.loads(sys.argv[6]); out, title = sys.argv[7], sys.argv[8]
    m, area = mask_of(eb, wb, box)
    le, lw = lum(e), lum(w)
    d = np.abs(lw - le)[m] if m.any() else np.zeros(1, dtype=np.float32)
    dc = np.abs(w - e).max(axis=2)[m] if m.any() else np.zeros(1, dtype=np.float32)
    res = {
        'figurePixels': int(m.sum()),
        'shareOfBoxFilled': round(float(m.sum()) / area, 3),
        'figureMeanLuminance': round(float(lw[m].mean()), 2) if m.any() else None,
        'behindItMeanLuminance': round(float(le[m].mean()), 2) if m.any() else None,
        'meanDifference': round(float(d.mean()), 2),
        'medianDifference': round(float(np.median(d)), 2),
        # the two shares are by luminance, the same measure as the mean and the median (request R94). Until Dec 12
        # they were counted on the colour channel that differs most, which reads higher: those are kept under
        # their own names.
        'shareOfFigureDifferingBy2OrMore': round(float((d >= 2).mean()), 3),
        'shareOfFigureDifferingBy6OrMore': round(float((d >= 6).mean()), 3),
        'inTheColourChannelThatDiffersMost': {'shareBy2OrMore': round(float((dc >= 2).mean()), 3), 'shareBy6OrMore': round(float((dc >= 6).mean()), 3),
                                              'meanDifference': round(float(dc.mean()), 2)},
        'shareOfFrameUnder2of255Empty': round(float((le < 2).mean()), 4),
        'shareOfFrameUnder2of255WithFigure': round(float((lw < 2).mean()), 4),
        'picture': out,
    }
    # the picture: empty beside with the figure, as drawn above and brightened four times below, 1600 wide
    cw = 800; ch = round(cw * e.shape[0] / e.shape[1]); top = 30; s = cw / e.shape[1]
    font = ImageFont.load_default()
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/dejavu/DejaVuSans.ttf', 'C:/Windows/Fonts/arial.ttf'):
        try: font = ImageFont.truetype(f, 17); break
        except OSError: pass
    sh = Image.new('RGB', (2 * cw, top + 2 * ch), (0, 0, 0)); dr = ImageDraw.Draw(sh)
    dr.text((8, 5), 'Horror VR Game - ' + title, fill=(255, 255, 255), font=font)
    x0, y0, x1, y1 = [v * s for v in box]
    for col, a in enumerate((e, w)):
        for row, g in enumerate((1, 4)):
            im = Image.fromarray(np.clip(a * g, 0, 255).astype(np.uint8)).resize((cw, ch), Image.LANCZOS)
            ox, oy = col * cw, top + row * ch
            sh.paste(im, (ox, oy))
            for cx, cy, sx, sy in ((x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)):   # ticks at the corners of the figure's box
                dr.line([ox + cx - 6 * sx, oy + cy - 6 * sy, ox + cx + 8 * sx, oy + cy - 6 * sy], fill=(255, 255, 255))
                dr.line([ox + cx - 6 * sx, oy + cy - 6 * sy, ox + cx - 6 * sx, oy + cy + 8 * sy], fill=(255, 255, 255))
            lab = ('empty' if col == 0 else 'with the figure') + (', as drawn' if g == 1 else ', brightened four times')
            dr.rectangle([ox, oy, ox + dr.textlength(lab, font=font) + 10, oy + 24], fill=(0, 0, 0)); dr.text((ox + 5, oy + 3), lab, fill=(255, 255, 255), font=font)
    sh.save(out, quality=88)
    print(json.dumps(res))
elif cmd == 'beside':
    # a core of the body against the strips beside it, in one picture of live play
    a = rgb(sys.argv[2]); l = lum(a)
    core = json.loads(sys.argv[3]); sides = json.loads(sys.argv[4]); whole = json.loads(sys.argv[5]); out, title = sys.argv[6], sys.argv[7]
    def part(b):
        x0, y0, x1, y1 = clip(b, l.shape); return l[y0:y1, x0:x1].ravel()
    body = part(core); beside = np.concatenate([part(b) for b in sides]); wide = part(json.loads(sys.argv[8]))
    res = {
        'bodyPixels': int(body.size), 'besidePixels': int(beside.size),
        'bodyMeanLuminance': round(float(body.mean()), 2) if body.size else None,
        'besideMeanLuminance': round(float(beside.mean()), 2) if beside.size else None,
        'difference': round(float(abs(body.mean() - beside.mean())), 2) if body.size and beside.size else None,
        'bodyMedian': round(float(np.median(body)), 2) if body.size else None,
        'besideMedian': round(float(np.median(beside)), 2) if beside.size else None,
        # the edges: the lightest twentieth of the body's full width at the trunk against the lightest twentieth beside it
        'bodyWideP95': round(float(np.percentile(wide, 95)), 2) if wide.size else None,
        'besideP95': round(float(np.percentile(beside, 95)), 2) if beside.size else None,
        'edgeDifference': round(float(np.percentile(wide, 95) - np.percentile(beside, 95)), 2) if wide.size and beside.size else None,
        'frameMeanLuminance': round(float(l.mean()), 2),
        'picture': out,
    }
    x0, y0, x1, y1 = clip(whole, l.shape)
    crop = Image.fromarray(a[y0:y1, x0:x1].astype(np.uint8))
    k = max(1, min(6, 520 // max(1, crop.size[1])))
    big = crop.resize((crop.size[0] * k, crop.size[1] * k), Image.NEAREST)
    lit = Image.fromarray(np.clip(a[y0:y1, x0:x1] * 4, 0, 255).astype(np.uint8)).resize(big.size, Image.NEAREST)
    font = ImageFont.load_default()
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', '/usr/share/fonts/dejavu/DejaVuSans.ttf', 'C:/Windows/Fonts/arial.ttf'):
        try: font = ImageFont.truetype(f, 15); break
        except OSError: pass
    top = 46; wide = max(2 * big.size[0] + 10, 900)
    sh = Image.new('RGB', (wide, top + big.size[1]), (0, 0, 0)); dr = ImageDraw.Draw(sh)
    dr.text((6, 4), 'Horror VR Game - ' + title, fill=(255, 255, 255), font=font)
    dr.text((6, 24), 'left: as drawn. right: four times brighter. body %s, beside it %s, difference %s of 255. white: the core measured; grey: the strips beside it' % (res['bodyMeanLuminance'], res['besideMeanLuminance'], res['difference']), fill=(200, 200, 200), font=font)
    for col, im in enumerate((big, lit)):
        ox = col * (big.size[0] + 10); sh.paste(im, (ox, top))
        for b, colr in [(core, (255, 255, 255))] + [(s, (120, 120, 120)) for s in sides]:
            bx0, by0, bx1, by1 = clip(b, l.shape)
            dr.rectangle([ox + (bx0 - x0) * k, top + (by0 - y0) * k, ox + (bx1 - x0) * k, top + (by1 - y0) * k], outline=colr)
    sh.save(out, quality=92)
    print(json.dumps(res))
