#!/usr/bin/env python3
"""The sheets of the hand-play check, from the pictures in out/play/ (kept by `npm run play -- --shots`) and the lines in
out/play.json:  python3 tools/play-sheets.py cameras [--looks]
Each sheet is made by tools/play-sheet.py: 1,600 wide, JPG quality 88, plain words under each picture, nothing drawn over one."""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAY = json.load(open(os.path.join(ROOT, "out/play.json")))
LINES = {(l["kind"], l["id"]): l for l in PLAY.get("lines", [])}
TABLET = [0.312, 0.312, 0.688, 0.790]   # the tablet in the frame, with a little of the view round it

def pct(v): return f"{round(v * 100)}%"
def pic(name): return os.path.join(ROOT, "out/play", name + ".png")
def make(spec, name):
    path = os.path.join(ROOT, "out/play", name + ".json"); spec["out"] = os.path.join(ROOT, "out/play", name + ".jpg")
    json.dump(spec, open(path, "w"), indent=1)
    subprocess.run([sys.executable, os.path.join(ROOT, "tools/play-sheet.py"), path] + (["--looks"] if "--looks" in sys.argv else []), check=True)

def cameras():
    cams = PLAY["things"]["cameras"]["things"]; cells = []
    for c in cams:
        l = LINES[("cameras", c["code"])]; m = l["measured"]; p = m["picture"]
        cells.append({"file": pic(f"camera-{c['digit']}-dark"), "crop": TABLET,
                      "words": f"{l['result']}. Key {c['digit']}: camera {c['digit']}, {c['name']}. Room dark, as the player gets it. {pct(p['shareBrighterThan16'])} of the picture is brighter than black (16 of 255); mean brightness {p['mean']} of 255."})
    run = PLAY["run"]["cameras"]
    make({"cols": 3, "title": "Horror VR Game: the nine cameras on the tablet, rooms dark",
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, commit {run['commit']}. Each picture is the tablet cut out of the player's view, taken before any creature wakes or any fault breaks. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-cameras")
    # camera 4: as the player gets it, the same brightened four times, with the room's light on; then the Statue there and gone
    l = LINES[("cameras", "C4")]; m = l["measured"]
    cells = [
        {"file": pic("camera-4-dark"), "crop": TABLET, "words": f"As the player gets it, room dark: {pct(m['picture']['shareBrighterThan16'])} of the picture is brighter than black (16 of 255), mean {m['picture']['mean']} of 255. The other eight cameras: 98% to 100%."},
        {"file": pic("camera-4-dark"), "crop": TABLET, "gain": 4, "words": "The same picture brightened four times, to see what is in the dark."},
        {"file": pic("camera-4-lit"), "crop": TABLET, "words": f"The court's light switched on with E at its switch: mean {m['roomLit']['mean']} of 255."},
    ]
    s = LINES.get(("cameras", "C4-statue"))
    if s and os.path.exists(pic("camera-4-statue-there")):
        sm = s["measured"]; d = sm["whatDiffers"]; PIC = [0.336, 0.365, 0.664, 0.690]
        gone = sm.get("statueGone") or {}
        cells += [
            {"file": pic("camera-4-statue-there"), "crop": PIC, "gain": 4, "words": f"The picture alone, brightened four times, {sm['statueThere']['t']} s into the night (seed {sm['seed']}): the Statue is on its plinth in the court, asleep (the night's state says so)."},
            {"file": pic("camera-4-statue-gone"), "crop": PIC, "gain": 4, "words": f"The same, {gone.get('t')} s into the night: the Statue has walked out (the state has it in: {gone.get('room')}). Brightened four times."},
            {"file": pic("camera-4-statue-there"), "crop": PIC, "words": f"The first of the two as the player gets it. {s['result']}: what differs between the two is {d['changed']} squares of 4 pixels out of {d['squares']}, by {d['meanDifference']} of 255 on average. My measure wants twelve squares. By eye, in the two brightened pictures: a yellow dot near the top, right of the middle, is in the first and not in the second."},
        ]
    make({"cols": 3, "title": "Horror VR Game: camera 4, Sculpture court",
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, commit {run['commit']}. Top row: the tablet cut out of the player's view, the same camera three ways. Bottom row: the camera's picture alone, with the Statue there and gone. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-camera-4")

def tablet():
    l = LINES[("cameras", "tablet-whole")]; m = l["measured"]; run = PLAY["run"]["cameras"]
    cut = ", ".join(c["at"] for c in m["cut"]) or "none"
    cells = [{"file": pic("tablet-cut"), "words": f"{l['result']}. Stood at {m['picture']['at']} with the tablet up, as a player who has just pressed E there and looks at the camera. A wall stands in front of a part of the tablet. Cut at {len(m['cut'])} of {m['places']} places: {cut}."}] if m.get("picture") else []
    cells.append({"file": pic("camera-1-dark"), "words": "The tablet at the start desk, the same night: whole."})
    make({"cols": 2, "title": "Horror VR Game: the tablet held up at a light switch",
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, commit {run['commit']}. The whole view of the player. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-tablet")

if __name__ == "__main__":
    for k in [a for a in sys.argv[1:] if not a.startswith("--")]:
        {"cameras": cameras, "tablet": tablet}[k]()
