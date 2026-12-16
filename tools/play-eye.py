#!/usr/bin/env python3
"""Hand-play check, step 5 (the player's eye): sheets that go with out/work/players-eye.md.

python3 tools/play-eye.py hides [quest]    the view from inside all 23 hiding spots, as the game leaves it, room dark
python3 tools/play-eye.py across [quest]   the rows where a stand-in 6 m off is not made out: as the player gets it, and x4
python3 tools/play-eye.py told             what the game tells the player: title, tablet, job sheet, a fault, a switch, a hide
Add --looks for the three ways a sheet is looked at. The pictures are the newest in out/play/ (each made by the run that
gave the record its row for that thing); the numbers and the game of each are read from out/play.json. Nothing is measured
here and nothing is drawn over a picture."""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAY = json.load(open(os.path.join(ROOT, "out/play.json")))
# the check's own commit at which a game was built -> the commit of `build` whose game files it has
GAME = {'027ecce': 'cc2004d', '9ba698e': '507d42a', '461fa26': '52b4663', 'cc44f98': '8e52e6b', '4c5769b': '624d9f7', '9abc131': '6a7d364', 'a56f95f': 'c2de70e', '661610f': '7c2a331', 'b3320c7': 'e589302', 'b7c48a8': '60e947a', 'cb762d9': '3d4b3ac', '8bab7b6': '08ce7c5', '3af34f1': '57a3e01', '3a597e3': 'a2d4bb0', '3159230': '27ce6f6', '7bf9ce1': '64c827a', 'ad12804': '618d7ff', '795728a': 'e4b5888', '26fb32a': '6ada3e8', 'a93697b': 'd736321', '6497669': '0dc5b6d', '5ad38e2': 'c55ea50', 'f47b4ef': 'ec7db9e', '14ab8ff': '1526af8', 'b35e903': 'dffdb48', '7a02dae': '1bbcb54', 'cf4edca': '3eb2020', 'bb6b356': '5722dee', '2ac1927': 'da924fe', '2bcb3d3': 'ccd12a1', '2fe0816': 'f289b74', '651dde4': 'dab7e99', '48651f9': 'fa2c1ae', '03620fb': '6cc0bb9', 'd76849b': '88e4839', '2ac490a': '5d5c694', '905c656': '05cdc40', 'a0154ac': 'd967d0d', '3fb8fba': '8992768', '65d4b3b': '13c5506', '25e0a0a': '8d5ef64', '45f8a0b': '37055d7', '184041d': '2cbb1f1', 'ba9cc62': '17ef3d5', 'fc994ca': '9bf7b37', '34b0fa0': 'a823942', 'c5498f2': 'a0e6cb4',
        '75c29f2': '32afd8d', '5d65f25': '0f85955', '6ddf78d': '17502ad', '8956b3a': '394bc3a', '327e68a': 'a5a9fa5', '3dbdd21': 'a7436de',
        '7c191de': '557bf1e', '3858dbf': 'dd7fb4c', '1e219f6': '9b43fd6', '14353d0': '3ff8be3', '5ecb4ee': 'c1d46ec', '2aef701': '0dc9b7d'}
ROOMS = {'dock': 'Loading dock', 'storage': 'Storage', 'workshop': 'Workshop', 'staff': 'Staff room', 'plant': 'Plant room', 'corridor': 'Service corridor',
         'armour': 'Armour hall', 'sculpture': 'Sculpture court', 'hall': 'Great Hall', 'antiq': 'Antiquities', 'paintings': 'Paintings', 'lobby': 'Lobby',
         'office': 'Security office', 'rest': 'Restrooms'}
WHO = {'statue': 'the Statue', 'lamplighter': 'the Lamplighter', 'listener': 'the Listener'}
def game(l): c = l.get("commit") or "?"; return GAME.get(c, c)
def pic(name): return os.path.join(ROOT, "out/play", name + ".png")
def arg(k): return next((a.split("=", 1)[1] for a in sys.argv if a.startswith(f"--{k}=")), None)
def make(spec, name):
    spec["out"] = os.path.join(ROOT, "out/play", name + ".jpg"); path = os.path.join(ROOT, "out/play", name + ".json")
    json.dump(spec, open(path, "w"), indent=1)
    subprocess.run([sys.executable, os.path.join(ROOT, "tools/play-sheet.py"), path] + (["--looks"] if "--looks" in sys.argv else []), check=True)
def lines(kind, setting): return [l for l in PLAY["lines"] if l["kind"] == kind and l.get("setting", "desktop") == setting]
def num(v): return f"{round(v * 100, 2):g}"

def hides(setting):
    tag = "" if setting == "desktop" else "-" + setting
    by = {l["id"]: l for l in lines("hides", setting)}; names = {h["code"]: h for h in PLAY["things"]["hides"]["things"]}; cells = []; looks = {}
    # --also=file,file: runs kept out of the record with --to (looks). Where a later look made the picture now in out/play/,
    # the words give the look's numbers and game and say that it is not the record's row.
    for f in (arg("also") or "").split(","):
        if not f: continue
        d = json.load(open(os.path.join(ROOT, f)))
        for l in d["lines"]:
            if l["kind"] == "hides" and l.get("setting", "desktop") == setting and l["id"] in names and (not arg("alsoonly") or l["id"] in arg("alsoonly").split(",")): looks[l["id"]] = dict(l, commit=l.get("commit") or d.get("commit"))   # --alsoonly=H3,H23: the looks count for these spots only (the others have a newer row and picture)
    for n in range(1, 24):
        c = f"H{n}"; l = by.get(c); h = names[c]
        if not l or not os.path.exists(pic(f"hide-{c}-dark{tag}")): cells.append({"blank": True}); continue
        w = l["measured"]["notBlackBothCounts"]["withTheGrainAveragedAway"]; k = looks.get(c)
        if k:
            v = k["measured"]["notBlackBothCounts"]["withTheGrainAveragedAway"]
            words = f"{c} {h['name']}, {ROOMS[h['room']]}. Lit {num(v['asLeft'])}, turned {num(v['turnedRound'])}: a look, game {game(k)} (the record's row: {num(w['asLeft'])}, game {game(l)})."
        else:
            words = f"{c} {h['name']}, {ROOMS[h['room']]}. Lit {num(w['asLeft'])}, turned {num(w['turnedRound'])}. Game {game(l)}."
        cells.append({"file": pic(f"hide-{c}-dark{tag}"), "words": words})
    make({"cols": 4, "size": 17, "title": f"Horror VR Game, the player's eye: the view from inside each of the 23 hiding spots ({setting} setting)",
          "note": "Hand-play check, 960 by 540 each. Room dark, the flashlight out (the game puts it out once hidden), no creature awake; the picture is the view as the game leaves it on getting in. 'Lit' is how much of that view in 100 is over 16 of 255 (grain averaged away, without the game's bars and words); 'turned' the same with the view turned half round. The line asks 5 in the better of the two; every row is PASS. A 'look' is a run kept out of the record. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-eye-hides" + tag)

def across(setting):
    tag = "" if setting == "desktop" else "-" + setting
    fails = [l for l in lines("hidesee", setting) if l["result"] == "FAIL"]
    fails.sort(key=lambda l: (0 if len(l["id"].split("-")) == 2 else 1, int(l["id"].split("-")[0][1:])))
    names = {h["code"]: h for h in PLAY["things"]["hides"]["things"]}; a = []; b = []
    for l in fails:
        code = l["id"].split("-")[0]; who = WHO[l["measured"].get("creature", "statue")]; h = names[code]
        if not os.path.exists(pic(f"hidesee-{l['id']}{tag}")): continue
        d = next(iter(l["measured"]["at"].values()))["differs"]; sec = (l["measured"].get("second") or {}).get("answer")
        a.append({"file": pic(f"hidesee-{l['id']}{tag}"), "words": f"FAIL. {code} {h['name']}, {ROOMS[h['room']]}: {who} 6 m off. {d['changed']} squares by {d['meanDifference']}{'; second answer ' + sec if sec else ''}. Game {game(l)}."})
        b.append({"file": pic(f"hidesee-{l['id']}{tag}"), "gain": 4, "words": f"{code}: the same, brightened four times."})
    cells = []
    for i in range(0, len(a), 4): cells += a[i:i + 4] + [{"blank": True}] * (4 - len(a[i:i + 4])) + b[i:i + 4] + [{"blank": True}] * (4 - len(b[i:i + 4]))
    make({"cols": 4, "size": 17, "title": f"Horror VR Game, the player's eye: a creature across the room that is not made out from a hiding spot ({setting} setting)",
          "note": "Hand-play check, 960 by 540 each. The player is hidden, the flashlight out, the room dark, the night held at 12 s; the creature's stand-in is stood 6 m off in the view by the game's test-only stand. 'Squares' are squares of 4 pixels that differ by more than 12 of 255 between the picture with it and without it; the line asks 12 squares by 16 on average. These rows are recorded, not cured (the lead, Dec 12). Under each row of pictures: the same pictures brightened four times. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-eye-across" + tag)

def told():
    def one(name, words):
        if not os.path.exists(pic(name)): return {"blank": True}
        from PIL import Image
        return {"file": pic(name), "words": words + " %d by %d." % Image.open(pic(name)).size}
    cells = [
        one("flow-title", "1. The title, before the first click."),
        one("flow-start", "2. The first view of the night, after the click."),
        one("flow-tablet-up", "3. Tab: the tablet, held up in the night (camera 1, nothing broken yet)."),
        one("fault-J1-sheet-open", "4. The tablet with a fault open: the job sheet's line is the last line on it."),
        one("fault-J1-at", "5. At that fault (J1, the Plant room), before E is held."),
        one("fault-J1-sheet-done", "6. The tablet once the fault is fixed."),
        one("prompt-S1-dark", "7. At a light switch (switch 1, the Loading dock), room dark."),
        one("hide-H20-dark", "8. Inside a hiding spot (H20, the confessional), room dark: the game's words at the foot."),
        one("dawn-title", "9. The title after dawn, with its line on the night."),
    ]
    make({"cols": 3, "size": 20, "title": "Horror VR Game, the player's eye: what the game tells the player (desktop setting)",
          "note": "Hand-play check, the player's whole view, each picture drawn as a player gets it (the full look); its size in pixels under it (the tablet's pictures 4 and 6 are taken in a larger window so that its words can be read). All words in the pictures are the game's. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-eye-told")

if __name__ == "__main__":
    kinds = [a for a in sys.argv[1:] if not a.startswith("--")]; setting = "quest" if "quest" in kinds else "desktop"
    for k in kinds:
        if k == "hides": hides(setting)
        elif k == "across": across(setting)
        elif k == "told": told()
