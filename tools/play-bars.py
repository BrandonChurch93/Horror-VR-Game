#!/usr/bin/env python3
"""Hand-play check, a measure of its own asked by the lead (Dec 12, 5:48 AM MT): in the view from inside a hiding spot with the
room dark, how much of the share brighter than 16 of 255 is the hide's own green mark (its two bars) and how much is the room.
A pixel is "brighter than 16" by the same rule as tools/play-lib.mjs read(): Rec. 709 brightness over 16. A pixel is "green" when
its green value is over 1.25 times its red and over 1.25 times its blue and at least 8 over both. That rule for green is mine.
What is over 16 and not green is split by where it lies: outside the hide's band of view (its outer edges as the config gives them, read at each run;
there the screen holds only the prompt's words) and inside it (the room, and the dot in the middle).
Use: python3 tools/play-bars.py [codes] [--tag=-quest] [--dir=out/play]   prints one line a picture, and JSON with --json."""
import sys, os, json
from PIL import Image
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
arg = lambda k, d: next((a.split("=", 1)[1] for a in sys.argv if a.startswith(k + "=")), d)
DIR = os.path.join(ROOT, arg("--dir", "out/play")); TAG = arg("--tag", "")
def band():   # Dec 13: read from the config each time, not written here (it stood at 0.38 to 0.62 and the band has moved since)
    def find(o):
        if isinstance(o, dict):
            h = o.get("hide")
            if isinstance(h, dict) and isinstance(h.get("band"), list) and len(h["band"]) == 4: return h["band"]
            for v in o.values():
                r = find(v)
                if r: return r
        return None
    b = find(json.load(open(os.path.join(ROOT, "config", "rules.json"))))
    if not b: sys.exit("play-bars: no hide band of four numbers in config/rules.json")
    return (b[0] / 100, b[3] / 100)
BAND = band()   # the hide's band of view, top and bottom as parts of the height (the config's hide band, its outer edges)
codes = next((a.split(",") for a in sys.argv[1:] if not a.startswith("--")), ["H7", "H11", "H13", "H14", "H18"])
out = []
for c in codes:
    for way, name in (("as left", f"hide-{c}-dark{TAG}.png"), ("turned half round", f"hide-{c}-dark-out{TAG}.png")):
        p = os.path.join(DIR, name)
        if not os.path.exists(p): out.append({"spot": c, "view": way, "picture": name, "missing": True}); continue
        im = Image.open(p).convert("RGB"); w, h = im.size; n = w * h; over = green = outside = 0; box = [w, h, -1, -1]; px = im.load()
        for y in range(h):
            inband = BAND[0] * h <= y < BAND[1] * h
            for x in range(w):
                r, g, b = px[x, y]
                if 0.2126 * r + 0.7152 * g + 0.0722 * b > 16:
                    over += 1
                    if g > 1.25 * r and g > 1.25 * b and g - r >= 8 and g - b >= 8:
                        green += 1; box = [min(box[0], x), min(box[1], y), max(box[2], x), max(box[3], y)]
                    elif not inband: outside += 1
        out.append({"spot": c, "view": way, "picture": name, "size": [w, h], "in100BrighterThan16": round(100 * over / n, 2), "in100Green": round(100 * green / n, 2),
                    "in100OutsideTheBandNotGreen": round(100 * outside / n, 2), "in100InTheBandNotGreen": round(100 * (over - green - outside) / n, 2), "greenBox": box if green else None})
if "--json" in sys.argv: print(json.dumps(out, indent=1))
else:
    for o in out: print(o["spot"], o["view"], "missing" if o.get("missing") else f'over 16: {o["in100BrighterThan16"]} in 100; green: {o["in100Green"]}; outside the band, not green (the words): {o["in100OutsideTheBandNotGreen"]}; in the band, not green: {o["in100InTheBandNotGreen"]}; green box {o["greenBox"]}')
