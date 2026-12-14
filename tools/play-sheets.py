#!/usr/bin/env python3
"""The sheets of the hand-play check, from the pictures in out/play/ (kept by `npm run play -- --shots`) and the lines in
out/play.json:  python3 tools/play-sheets.py cameras [--looks]
Each sheet is made by tools/play-sheet.py: 1,600 wide, JPG quality 88, plain words under each picture, nothing drawn over one."""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAY = json.load(open(os.path.join(ROOT, "out/play.json")))
LINES = {(l["kind"], l["id"]): l for l in PLAY.get("lines", []) if l.get("setting", "desktop") == "desktop"}
BY = {(l["kind"], l["id"], l.get("setting", "desktop")): l for l in PLAY.get("lines", [])}   # the same lines by Play setting
TABLET = [0.312, 0.312, 0.688, 0.790]   # the tablet in the frame, with a little of the view round it

def pct(v): return f"{round(v * 100)}%"
def pic(name): return os.path.join(ROOT, "out/play", name + ".png")
def make(spec, name):
    path = os.path.join(ROOT, "out/play", name + ".json"); spec["out"] = os.path.join(ROOT, "out/play", name + ".jpg")
    json.dump(spec, open(path, "w"), indent=1)
    subprocess.run([sys.executable, os.path.join(ROOT, "tools/play-sheet.py"), path] + (["--looks"] if "--looks" in sys.argv else []), check=True)

def cameras(setting="desktop"):
    tag = "" if setting == "desktop" else "-" + setting; sayset = "" if setting == "desktop" else f" ({setting} setting)"
    LINES = {(k[0], k[1]): l for k, l in BY.items() if k[2] == setting}
    cams = PLAY["things"]["cameras"]["things"]; cells = []
    for c in cams:
        l = LINES[("cameras", c["code"])]; m = l["measured"]; p = m["picture"]
        cells.append({"file": pic(f"camera-{c['digit']}-dark{tag}"), "crop": TABLET,
                      "words": f"{l['result']}. Key {c['digit']}: camera {c['digit']}, {c['name']}. Room dark, as the player gets it. {pct(p['shareBrighterThan16'])} of the picture is brighter than black (16 of 255); mean brightness {p['mean']} of 255."})
    run = PLAY["run"]["cameras" + ("" if setting == "desktop" else "@" + setting)]; commit = run.get("commit") or LINES[("cameras", "C1")].get("commit")
    make({"cols": 3, "title": "Horror VR Game: the nine cameras on the tablet, rooms dark" + sayset,
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, commit {commit}. Each picture is the tablet cut out of the player's view, taken before any creature wakes or any fault breaks. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-cameras" + tag)
    # camera 4: as the player gets it, the same brightened four times, with the room's light on; then the Statue there and gone
    l = LINES[("cameras", "C4")]; m = l["measured"]
    dim = m['picture']['mean'] < 30
    others = [LINES[("cameras", c["code"])]["measured"]["picture"]["shareBrighterThan16"] for c in PLAY["things"]["cameras"]["things"] if c["code"] != "C4"]
    cells = [
        {"file": pic("camera-4-dark" + tag), "crop": TABLET, "words": f"{l['result']}. As the player gets it, room dark: {pct(m['picture']['shareBrighterThan16'])} of the picture is brighter than black (16 of 255), mean {m['picture']['mean']} of 255. The other eight cameras: {pct(min(others))} to {pct(max(others))}."},
    ] + ([{"file": pic("camera-4-dark" + tag), "crop": TABLET, "gain": 4, "words": "The same picture brightened four times, to see what is in the dark."}] if dim else []) + [
        {"file": pic("camera-4-lit" + tag), "crop": TABLET, "words": f"The court's light switched on with E at its switch: mean {m['roomLit']['mean']} of 255."},
    ]
    s = LINES.get(("cameras", "C4-statue"))
    if s and os.path.exists(pic("camera-4-statue-there" + tag)):
        sm = s["measured"]; d = sm["whatDiffers"]; PIC = [0.336, 0.365, 0.664, 0.690]
        gone = sm.get("statueGone") or {}; g = {"gain": 4} if dim else {}; how = ", brightened four times" if dim else ", as the player gets it"
        # the part of the camera's picture round what differs, to look at closely: the measured box with room round it
        bx = d.get("box") or [0.4, 0.1, 0.9, 0.6]; cx = (bx[0] + bx[2]) / 2; cy = (bx[1] + bx[3]) / 2
        px0 = max(0, min(0.7, cx - 0.15)); py0 = max(0, min(0.5, cy - 0.25))
        NEAR = [PIC[0] + px0 * (PIC[2] - PIC[0]), PIC[1] + py0 * (PIC[3] - PIC[1]), PIC[0] + (px0 + 0.3) * (PIC[2] - PIC[0]), PIC[1] + (py0 + 0.5) * (PIC[3] - PIC[1])]
        cells += [
            {"file": pic("camera-4-statue-there" + tag), "crop": PIC, **g, "words": f"{s['result']}. The camera's picture alone{how}, {sm['statueThere']['t']} s into the night (seed {sm['seed']}): the Statue is on its plinth in the court, asleep (the night's state says so)."},
            {"file": pic("camera-4-statue-gone" + tag), "crop": PIC, **g, "words": f"The same, {gone.get('t')} s into the night: the Statue has walked out (the state has it in: {gone.get('room')}). What differs between the two is {d['changed']} squares of 4 pixels out of {d['squares']}, by {d['meanDifference']} of 255 on average. My measure wants twelve squares."},
            {"file": pic("camera-4-statue-there" + tag), "crop": NEAR, **g, "words": "The part of the first picture where the two differ, made larger: the Statue there."},
            {"file": pic("camera-4-statue-gone" + tag), "crop": NEAR, **g, "words": "The same part of the second picture: the Statue gone."},
        ]
    make({"cols": 3, "title": "Horror VR Game: camera 4, Sculpture court" + sayset,
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, commit {commit}. First, the tablet cut out of the player's view; then the camera's picture alone, with the Statue there and gone; then the part where the two differ, made larger. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-camera-4" + tag)

def tablet():
    l = LINES[("cameras", "tablet-whole")]; m = l["measured"]; run = PLAY["run"]["cameras"]
    cut = ", ".join(c["at"] for c in m["cut"]) or "none"
    cells = [{"file": pic("tablet-cut"), "words": f"{l['result']}. Stood at {m['picture']['at']} with the tablet up, as a player who has just pressed E there and looks at the camera. A wall stands in front of a part of the tablet. Cut at {len(m['cut'])} of {m['places']} places: {cut}."}] if m.get("picture") else []
    cells.append({"file": pic("camera-1-dark"), "words": "The tablet at the start desk, the same night: whole."})
    make({"cols": 2, "title": "Horror VR Game: the tablet held up at a light switch",
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, commit {run['commit']}. The whole view of the player. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-tablet")

def second_words(l):
    """The second answer beside a made-out line (the lead's rulings of Dec 14, 1:38 and 2:00 AM MT), in the words the hiding
    spots' sheets use; nothing where the run did not give it."""
    s = (l.get("measured") or {}).get("second")
    if not s or s.get("strongest12") is None: return ""
    return f" The 12 squares that differ most: {s['strongest12']} in the mean (the twelfth {s['twelfth']}); {s['sixteenOrMore']} square{'' if s['sixteenOrMore'] == 1 else 's'} by 16 or more; second answer {s['answer']}" + (", OTHER THAN THE LINE." if s.get("differsFromTheLine") else ".")
def standins(setting="desktop"):
    """The three creatures with the flashlight off, from six metres: room dark as the player gets it, the same brightened four
    times, and the room lit. One sheet a Play setting."""
    tag = "" if setting == "desktop" else "-" + setting
    names = {"statue": "The Statue", "lamp": "The Lamplighter", "listener": "The Listener"}; cells = []
    MID = [0.25, 0.2, 0.75, 0.86]   # was to 0.95; cut at 0.86 (floor only below) so that the sheet with the second answer in its words stays under 2,100 tall
    run = PLAY["run"]["standins" + ("" if setting == "desktop" else "@" + setting)]
    for c in ["statue", "lamp", "listener"]:
        d = BY.get(("standins", c + "-dark", setting)); l = BY.get(("standins", c + "-lit", setting))
        if not d or not l: continue
        fd = pic(f"standin-{c}-dark-there{tag}"); fl = pic(f"standin-statue-dark-there-lit{tag}" if c == "statue" else f"standin-{c}-lit-there{tag}")
        def num(x):
            w = x["measured"].get("differs")
            return f"{w['changed']} squares of {w['squares']} differ from the same view without it, by {w['meanDifference']} of 255 on average" if w else "no pair of pictures: " + str(x["measured"].get("note", "the creature was not in the room for the picture"))
        if os.path.exists(fd):
            cells.append({"file": fd, "crop": MID, "words": f"{d['result']}. {names[c]}, room dark, flashlight off, from {d['measured'].get('metresOff')} m, as the player gets it (seed {d['measured'].get('seed')}). {num(d)}.{second_words(d)}"})
            cells.append({"file": fd, "crop": MID, "gain": 4, "words": "The same picture brightened four times, to see what is in the dark."})
        if os.path.exists(fl):
            cells.append({"file": fl, "crop": MID, "words": f"{l['result']}. {names[c]}, the room's light switched on with E, flashlight off. {num(l)}.{second_words(l)}"})
    make({"cols": 3, "title": f"Horror VR Game: the three creatures with the flashlight off ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, commit {run['commit']}. Each picture is the middle of the player's own view (the middle half of its width, from 20 to 86 in 100 of its height), the creature about six metres off. The Statue: a seed in which it wakes first, nothing set; the other two: speeds set to a centimetre a second by the test-only setting, so that each stands where it woke. Squares are of 4 pixels and count where they differ by more than 12 of 255. My measure wants twelve squares, by 16 or more on average; the second answer, beside the line and not changing it, wants the 12 squares that differ most to differ by 16 or more in the mean. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-standins" + tag)

def hides(setting="desktop"):
    """The view from inside the hiding spots. Sheet 1: one spot of each of the four kinds, the whole view of the player, room
    dark and room lit, each as the game leaves the view on getting in and turned half round with the mouse. Sheet 2: all 23,
    the band of the view only, room lit, both directions."""
    tag = "" if setting == "desktop" else "-" + setting
    run = PLAY["run"]["hides" + ("" if setting == "desktop" else "@" + setting)]
    spots = PLAY["things"]["hides"]["things"]; kinds = []
    for h in spots:
        if h["kindName"] not in [k["kindName"] for k in kinds]: kinds.append(h)
    def ran_on():
        c = sorted({l.get("commit", "?") for (k, _, st), l in BY.items() if k == "hides" and st == setting and l.get("commit")})
        return ("commit " if len(c) == 1 else "commits ") + " and ".join(c)
    def n100(v): return f"{round(v * 100)} in 100" if v >= 0.05 or v == 0 else f"{round(v * 100, 1)} in 100"
    cells = []
    for h in kinds:
        l = BY.get(("hides", h["code"], setting))
        if not l or not isinstance(l["measured"].get("view"), dict): continue
        v = l["measured"]["view"]; d = v["dark"]; t = v["lit"]
        head = f"{l['result']}. {h['code']}, {h['name']} ({h['kindName']})."
        cells += [
            {"file": pic(f"hide-{h['code']}-dark{tag}"), "words": f"{head} Room dark, as the game leaves the view on getting in. The band is {pct(v['band']['shareOfTheFrame'])} of the frame; its mean brightness is {d['asLeft']['inTheBand']['mean']} of 255."},
            {"file": pic(f"hide-{h['code']}-dark-out{tag}"), "words": f"Room dark, turned half round with the mouse. Mean brightness in the band {d['turnedRound']['inTheBand']['mean']} of 255."},
            {"file": pic(f"hide-{h['code']}-lit{tag}"), "words": f"The room's light on, as the game leaves the view. {n100(t['asLeft']['inTheBand']['edges'])} squares differ from the one beside{' (one flat wall)' if t['asLeft']['inTheBand']['edges'] < 0.02 else ''}."},
            {"file": pic(f"hide-{h['code']}-lit-out{tag}"), "words": f"The room's light on, turned half round. {n100(t['turnedRound']['inTheBand']['edges'])} squares differ from the one beside{' (one flat wall)' if t['turnedRound']['inTheBand']['edges'] < 0.02 else ''}."},
        ]
    make({"cols": 4, "size": 18, "title": f"Horror VR Game: the view from inside a hiding spot, one of each kind ({setting} setting)",
          "note": f"Hand-play check, seeds {run['seeds'][0]} and {run['seeds'][1]}, 960 by 540, {ran_on()}. The whole view of the player, flashlight on. The words 'E: get out' are the game's. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-hides" + tag)
    # the spots whose view is left facing one flat wall: as left beside turned half round, room lit (the band only); then
    # three of them with the room dark, turned to the room, as the player gets it beside the same brightened four times
    BAND = [0, 0.37, 1, 0.63]; cells = []; walls = []
    for h in spots:
        l = BY.get(("hides", h["code"], setting))
        if not l or not isinstance(l["measured"].get("view"), dict): continue
        t = l["measured"]["view"]["lit"]
        if t["asLeft"]["inTheBand"]["edges"] >= 0.02: continue
        walls.append(h)
        cells += [
            {"file": pic(f"hide-{h['code']}-lit{tag}"), "crop": BAND, "words": f"{h['code']} {h['name']} ({h['kindName']}), as the game leaves the view on getting in: {n100(t['asLeft']['inTheBand']['edges'])} squares differ from the one beside."},
            {"file": pic(f"hide-{h['code']}-lit-out{tag}"), "crop": BAND, "words": f"{h['code']} turned half round with the mouse: {n100(t['turnedRound']['inTheBand']['edges'])} squares differ. The line for {h['code']}: {l['result']}."},
        ]
    while len(cells) % 4: cells.append({"blank": True, "words": ""})
    for h in [w for w in walls if w["code"] in ("H1", "H18")][:2]:
        dk = BY[("hides", h["code"], setting)]["measured"]["view"]["dark"]
        for way, name, words in (("asLeft", f"hide-{h['code']}-dark{tag}", "as the game leaves the view on getting in"), ("turnedRound", f"hide-{h['code']}-dark-out{tag}", "turned half round to the room")):
            cells += [
                {"file": pic(name), "words": f"{h['code']} {h['name']}, room dark, flashlight on, {words}: the whole view as the player gets it, nothing brightened. In the band the mean brightness is {dk[way]['inTheBand']['mean']} of 255; {n100(dk[way]['wholeView']['shareBrighterThan16'])} of the whole view is brighter than 16."},
                {"file": pic(name), "gain": 4, "words": "The same picture brightened four times, to see what is in the dark."},
            ]
    make({"cols": 4, "size": 17, "title": f"Horror VR Game: hiding spots whose view is left facing a wall ({setting} setting)",
          "note": f"Hand-play check, seeds {run['seeds'][0]} and {run['seeds'][1]}, 960 by 540, {ran_on()}. {len(walls)} of 23 spots, room's light on, the band of the view only (from inside, the rest of the frame is black). Left of each pair: as the game leaves the view. Right: turned half round. 'Squares differ': of the 8-pixel squares in the band, how many in 100 differ from the one beside by more than 8 of 255; under 2 is counted as one flat wall (my measure). Below: two of them with the room dark, flashlight on, each beside the same picture brightened four times. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-hides-walls" + tag)

def switches(setting="desktop"):
    """The 16 light switches: stood at each, the picture before E and the picture after the state says the room is lit."""
    tag = "" if setting == "desktop" else "-" + setting
    run = PLAY["run"]["switches" + ("" if setting == "desktop" else "@" + setting)]
    cells = []; commits = set()
    for n in range(1, 17):
        l = BY.get(("switches", f"S{n}", setting))
        if not l or not isinstance(l["measured"].get("picture"), dict) or not os.path.exists(pic(f"switch-{n}-lit{tag}")): continue
        m = l["measured"]; p = m["picture"]; commits.add(l.get("commit", "?"))
        room = l["what"].split(":")[0].split(", ", 1)[1]
        cells += [
            {"file": pic(f"switch-{n}-dark{tag}"), "words": f"{l['result']}. Switch {n}, {room}, before E. The game's words: '{p['before']['prompt']}'. Mean brightness {p['before']['mean']} of 255."},
            {"file": pic(f"switch-{n}-lit{tag}"), "words": f"After E: mean {p['after']['mean']} of 255. Dark again after {m['heldSeconds']} s, lit again after {m['cooledSeconds']} s more. The game's words now: '{p['after']['prompt']}'."},
        ]
    make({"cols": 6, "size": 15, "title": f"Horror VR Game: the 16 light switches, before and after E ({setting} setting)",
          "note": f"Hand-play check, seed {run['seed']}, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. The player is stood at each switch; left, the view before E; right, the view once the state says the room is lit. The words at the foot of each picture are the game's. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-switches" + tag)

def catch(setting="desktop", way="seen"):
    """The frames of a catch in a row, one creature a band of rows: each lit frame the check took, then the black, then the title."""
    tag = "" if setting == "desktop" else "-" + setting
    NAMES = [("statue", "the Statue"), ("lamp", "the Lamplighter"), ("listener", "the Listener")]
    cells = []; commits = set(); ends = []
    for cid, name in NAMES:
        l = BY.get(("catch", f"{cid}-{way}", setting))
        if not l or not l["measured"].get("frames"): continue
        m = l["measured"]; commits.add(l.get("commit", "?")); lit = [(i, f) for i, f in enumerate(m["frames"]) if not f["black"]]
        for k, (i, f) in enumerate(lit):
            head = f"{l['result']}. {name[0].upper() + name[1:]}, seed {m['seed']}. " if k == 0 else ""
            cells.append({"file": pic(f"catch-{cid}-{way}-{i:02d}{tag}"), "words": f"{head}{f['since']:.2f} s into the catch: it covers {pct(f['covers'])} of the frame. Mean brightness {f['brightness']} of 255."})
        dark = [(i, f) for i, f in enumerate(m["frames"]) if f["black"]]; ends = []
        if dark:
            i, f = dark[0]; ends.append({"file": pic(f"catch-{cid}-{way}-{i:02d}{tag}"), "words": f"{name[0].upper() + name[1:]}: the black, {f['since']:.2f} s into the catch. {pct(f['shareBrighterThan16'])} of the picture is brighter than 16 of 255."})
        t = m.get("title") or {}
        ends.append({"file": pic(f"catch-{cid}-{way}-title{tag}"), "words": f"Then the title. Its line on the night, the game's words: '{t.get('lineOnTheNight')}'. Read from the picture: {'yes' if t.get('readFromThePicture') is True else t.get('readFromThePicture')}."})
        cells += ends                                    # each creature's band of rows ends in its black and its title
        while len(cells) % 6: cells.append({"blank": True})
    run = PLAY["run"].get("catch" + ("" if setting == "desktop" else "@" + setting), {})
    how = "the player faces the creature" if way == "seen" else "the player's back is to the creature (a catch from out of view)"
    make({"cols": 6, "size": 14, "title": f"Horror VR Game: the frames of a catch in a row ({setting} setting, {how})",
          "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. Nobody here can watch video: the check stops the game's clock in the picture the catch begins in and steps it on 0.15 s a frame. Each frame was drawn twice, once with the creature left out; the squares that differ are what it covers. 'Fills the view' is held to half the frame or more at its most: that measure is the check's own, not the kit's. Nothing is drawn over a picture.",
          "cells": cells}, f"sheet-catch-{way}" + tag)

def meets(setting="desktop"):
    """The twelve faults as the player meets them: from back, and stood at it with the game's words for E."""
    tag = "" if setting == "desktop" else "-" + setting
    cells = []; commits = set()
    for n in range(1, 13):
        l = BY.get(("meets", f"meet-J{n}", setting))
        if not l or not isinstance(l["measured"].get("atIt"), dict): continue
        m = l["measured"]; commits.add(l.get("commit", "?")); at = m["atIt"]; fb = m.get("fromBack")
        what = l["what"].split(": ", 1)[1].split(": met once")[0]
        if isinstance(fb, dict) and os.path.exists(pic(f"fault-J{n}-back{tag}")):
            cells.append({"file": pic(f"fault-J{n}-back{tag}"), "words": f"{l['result']}. {what}, seed {m['seed']}, broken at {m['broke']['at']} s. From {fb['metresFromTheFault']} m off. Mean brightness {fb['brightness']} of 255."})
        else:
            cells.append({"file": pic(f"fault-J{n}-at{tag}"), "words": f"{l['result']}. {what}. No picture from back: {fb}."})
        cells.append({"file": pic(f"fault-J{n}-at{tag}"), "words": f"Stood at it, {at['metresFromTheFault']} m off. The game's words: '{at['prompt']}'. Read from the picture: {'yes' if at['readsIt'] is True else 'NO' if at['readsIt'] is False else at['readsIt']}. Mean brightness {at['brightness']} of 255."})
    make({"cols": 6, "size": 15, "title": f"Horror VR Game: the twelve faults as the player meets them ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. Each fault in the night in which it breaks first. Left, the player stood back from it, facing it; right, stood where the game stands a player at it. The words at the foot of each picture are the game's. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-faults" + tag)

def dock(setting="desktop", where="dock"):
    """The three creatures in a rough room (the loading dock, the first; the Armour hall, the second), flashlight off, five
    metres off: as the player gets it, the same brightened four times, and with the flashlight on. One sheet a room and a
    Play setting."""
    tag = "" if setting == "desktop" else "-" + setting
    room = {"dock": "the loading dock", "armour": "the Armour hall", "antiq": "Antiquities"}[where]
    names = {"statue": "The Statue", "lamp": "The Lamplighter", "listener": "The Listener"}; rows = [[], [], []]
    run = PLAY["run"][where + ("" if setting == "desktop" else "@" + setting)]
    # --from=file: lines of a run kept out of the record with --to take the place of the record's (said in the words)
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    over = {l["id"]: l for l in json.load(open(os.path.join(ROOT, src)))["lines"] if l["kind"] == where and l.get("setting", "desktop") == setting} if src else {}
    for c in ["statue", "lamp", "listener"]:
        l = over.get(c) or BY.get((where, c, setting))
        if not l or not os.path.exists(pic(f"{where}-{c}{tag}")): continue
        m = l["measured"]; o = m.get("off") or {}; d = o.get("differs") or {}; f2 = (o.get("fainter") or {}).get("moreThan2") or {}; on = m.get("on") or {}; dn = on.get("differs") or {}
        rows[0].append({"file": pic(f"{where}-{c}{tag}"), "words": f"{l['result']}. {names[c]} in {room}, flashlight off, {o.get('metresFromThePlayer')} m from the player, as the player gets it (seed {m.get('seed')}){', seen from in front' if (m.get('lookedFrom') or {}).get('degreesOffTheLineToWhereThePlayerStood') is not None else ''}. {d.get('changed')} squares of 4 pixels out of {d.get('squares')} differ by more than 12 of 255 from the same instant with it left out, by {d.get('meanDifference')} on average; {f2.get('squares')} by more than 2.{second_words(l)}"})
        rows[1].append({"file": pic(f"{where}-{c}{tag}"), "gain": 4, "words": f"The same picture brightened four times, to see what is in the dark. Its own squares {f2.get('itsBrightness')} of 255, what is behind them {f2.get('behindIt')} (the squares that differ by more than 2)."})
        if os.path.exists(pic(f"{where}-{c}-flashlight{tag}")):
            rows[2].append({"file": pic(f"{where}-{c}-flashlight{tag}"), "words": f"The same place with the flashlight on (given, held to nothing): {dn.get('changed')} squares differ by more than 12, by {dn.get('meanDifference')} on average."})
    extra = []; commits = sorted({(over.get(c) or BY.get((where, c, setting)) or {}).get("commit", "?") for c in ["statue", "lamp", "listener"]})
    side = {"armour": "the run of 2:08 AM MT on 4e01970), 5 m off, flashlight off. 20 squares differ by more than 12, by 17.4 on average (451 by more than 2): its own 11.2 of 255, behind them 23.5. That would pass my measure, barely.",
            "dock": "the run of 2:04 AM MT on 4e01970), 5 m off, flashlight off. 191 squares differ by more than 12, by 21.3 on average: its own 8.9 of 255, behind them 30.2. That passes my measure too.",
            "antiq": "the run of 3:01 AM MT on c8e0266, kept out of the record), stood where the line stops it and looked at from another side, so that a wall of the room and not the arch is behind its body; 5 m off, flashlight off. 14 squares differ by more than 12, by 16.8 on average (375 by more than 2): its own 11 of 255, behind them 26. That passes my measure by two squares, and not by its body: counted again from the two pictures, all of those squares but one lie where its hands cross the edge of the arch; against the wall its body differs by more than 2 and nowhere by more than 12."}
    if where in side and setting == "desktop" and os.path.exists(pic(f"{where}-statue-side")):
        # the Statue seen from the side (the runs of 2:04 and 2:08 AM MT, Dec 12, on 4e01970, before the line was changed to look
        # at it from in front): the picture was written over by the later runs; this is the copy kept of it, and its numbers
        # are that run's (out/work/play-after-run-dock-desktop-4.json and -armour-desktop-3.json, not in the record any more)
        w1 = f"For contrast, not the line: the Statue in the same room seen from the side, arms showing ({side[where]}"
        extra = [{"file": pic(f"{where}-statue-side"), "words": w1}, {"file": pic(f"{where}-statue-side"), "gain": 4, "words": "The side view brightened four times."}]
    if extra:
        # the side look goes on a small sheet of its own (with it the room's sheet would be over 2,100 tall: Antiquities
        # from the first, the dock and the Armour hall since the second answer is in the words)
        cells = extra[:1] + [{"file": pic(f"{where}-statue-side"), "gain": 4, "words": "The same picture brightened four times: a dark figure walking, seen from the side; the pale opening behind its hands is the arch to the Great Hall." if where == "antiq" else "The same picture brightened four times."}]
        make({"cols": 2, "title": f"Horror VR Game: the Statue in {room} seen from the side, flashlight off (desktop setting)",
              "note": f"Hand-play check, 960 by 540, commit {'c8e0266' if where == 'antiq' else '4e01970 (an old game; the copy kept of that run)'}. A look beside the line, held to nothing and kept out of the record. The player's own view, whole. Nothing is drawn over a picture.",
              "cells": cells}, f"sheet-{where}-statue-side")
        extra = []
    rows[2] += extra
    make({"cols": 3, "title": f"Horror VR Game: the three creatures in {room}, flashlight off ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, commit {" and ".join(commits)}. The player's own view, whole, the creature five metres off; its speeds set to a centimetre a second by the test-only setting so that it stands for the picture. My measure wants twelve squares, by 16 or more on average; the second answer, beside the line and not changing it, wants the 12 squares that differ most to differ by 16 or more in the mean. Nothing is drawn over a picture.",
          "cells": rows[0] + rows[1] + rows[2]}, f"sheet-{where}" + tag)

def bars(path):
    """In 100 of the whole picture: brighter than 16 of 255 and green (the hide's own two bars). The rule for green is the
    check's own, the same as in tools/play-bars.py: green over 1.25 times red and blue and 8 or more over both."""
    from PIL import Image
    im = Image.open(path).convert("RGB"); n = im.size[0] * im.size[1]
    return round(100 * sum(1 for r, g, b in im.getdata() if 0.2126 * r + 0.7152 * g + 0.0722 * b > 16 and g > 1.25 * r and g > 1.25 * b and g - r >= 8 and g - b >= 8) / n, 1)

def both(l, a, b):
    """The words for the two counts of a hide's dark view: with and without the spot's own green bars and the words (the
    lead's ruling of Dec 12, 8:17 AM MT). Lines measured before the ruling have the one count."""
    bc = l["measured"].get("notBlackBothCounts"); sa = a["wholeView"].get("split"); sb = b["wholeView"].get("split")
    if not bc or not sa or not sb: return "; my measure wants 5 in 100 in one of the two."
    if bc.get("holdsTheLine") == "withTheGrainAveragedAway":   # since the lead's ruling of Dec 13, 9:57 PM MT
        g = bc["withTheGrainAveragedAway"]
        return (f". The line's number, with the grain averaged away (the mean of the 7 by 7), without the spot's own two green bars and the words: {round(g['asLeft'] * 100, 2)} in 100 ({round(g['turnedRound'] * 100, 2)} turned half round); the bar is 5 in 100 in one of the two"
                + ("; this is ON THE BAR (within 0.1 of it), which is not a pass" if g.get("onTheBar") else "")
                + f". Beside it, not the line's number: the picture as drawn, grain and all, gives {round(sa['withoutTheBarsAndTheWords'] * 100, 2)} ({round(sb['withoutTheBarsAndTheWords'] * 100, 2)}).")
    held = "without them" if bc["holdsTheLine"] == "withoutTheBarsAndTheWords" else "with them"
    return f". Without the spot's own two green bars and the words: {round(sa['withoutTheBarsAndTheWords'] * 100, 1)} in 100 ({round(sb['withoutTheBarsAndTheWords'] * 100, 1)} turned half round). My measure wants 5 in 100 in one of the two; this line is held to the count {held}."

def rough(setting="desktop"):
    """The view from inside the hiding spots of the two rough rooms (H1, H2 in the loading dock; H11, H12 in the Armour hall),
    room dark: as the player gets it, the same brightened four times, and with the room's light on. The lines are read from
    the file given with --from (a run kept out of the record with --to), or from the record."""
    tag = "" if setting == "desktop" else "-" + setting
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    data = json.load(open(os.path.join(ROOT, src))) if src else PLAY; lines = data["lines"]
    by = {l["id"]: l for l in lines if l["kind"] == "hides" and l.get("setting", "desktop") == setting}
    names = {h["code"]: h for h in PLAY["things"]["hides"]["things"]}; rows = [[], [], []]; commits = set()
    # --codes=H17,H18: other spots (Antiquities, the fourth rough room, play-10); the sheet is then named after them
    codes = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--codes=")), ["H1", "H2", "H11", "H12"])
    for c in codes:
        l = by.get(c)
        if not l or not isinstance(l["measured"].get("view"), dict) or not os.path.exists(pic(f"hide-{c}-dark{tag}")): continue
        v = l["measured"]["view"]; d = v["dark"]; t = v["lit"]; h = names[c]; commits.add(l.get("commit") or data.get("commit", "?"))
        a = d["asLeft"]; b = d["turnedRound"]
        rows[0].append({"file": pic(f"hide-{c}-dark{tag}"), "words": f"{l['result']}. {c}, {h['name']} ({h['kindName']}, {h['room']}). Room dark, {'flashlight on' if d.get('flashlight', True) else 'flashlight off (the game puts it out once hidden)'}, the view as the game leaves it on getting in. {round(a['wholeView']['shareBrighterThan16'] * 100, 1)} in 100 of the whole view is brighter than 16 of 255 ({round(b['wholeView']['shareBrighterThan16'] * 100, 1)} in 100 turned half round){both(l, a, b)} Of the first, {bars(pic(f"hide-{c}-dark{tag}"))} in 100 is the spot's own two green bars (my rule for green)."})
        rows[1].append({"file": pic(f"hide-{c}-dark{tag}"), "gain": 4, "words": f"{c}: the same picture brightened four times, to see what is in the dark."})
        rows[2].append({"file": pic(f"hide-{c}-lit{tag}"), "words": f"The room's light on, the same direction. Mean brightness in the band {t['asLeft']['inTheBand']['mean']} of 255."})
    if "--six" in sys.argv:   # six spots of three rough rooms: three across, as the player gets it and brightened four times; no row with the light on
        across = 3 if len(rows[0]) >= 3 else max(1, len(rows[0]))   # one or two spots: that many across, so that each brightened picture lies under its own
        cells = rows[0][:3] + rows[1][:3] + rows[0][3:] + rows[1][3:]
        # --of="..." and --called=...: the same sheet for other rough rooms (Dec 12, 7:40 AM MT: Storage, the Paintings gallery, the Staff room, the Security office)
        of = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--of=")), "the three rough rooms"); called = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--called=")), "six")
        make({"cols": across, "title": f"Horror VR Game: the view from inside the hiding spots of {of}, room dark ({setting} setting)",
              "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. The whole view of the player; a night of its own for each spot, no creature awake. Under each picture is the same picture brightened four times. The words 'E: get out' are the game's. Nothing is drawn over a picture.",
              "cells": cells}, "sheet-rough-hides-" + called + tag)
        return
    if "--round" in sys.argv:   # --round: two spots, each with the view as left and turned half round, dark, brightened four times and with the room's light on (R247, Dec 13: H1 and H2 on the new dock)
        of = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--of=")), " and ".join(codes)); called = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--called=")), "round")
        cells = [[], [], []]
        for c in codes:
            l = by.get(c)
            if not l or not isinstance(l["measured"].get("view"), dict): continue
            v = l["measured"]["view"]; h = names[c]; bc = l["measured"].get("notBlackBothCounts", {}); grain = bc.get("holdsTheLine") == "withTheGrainAveragedAway"
            nb = bc.get("withTheGrainAveragedAway", {}) if grain else bc.get("withoutTheBarsAndTheWords", {})
            drawn = bc.get("sideNumbersOfThePictureAsDrawnWithItsGrainNotTheLine", {}).get("withoutTheBarsAndTheWords", {})
            for way, suffix, said in (("asLeft", "", "as the game leaves it on getting in"), ("turnedRound", "-out", "turned half round")):
                share = nb.get(way); d = v["dark"][way]; t = v["lit"][way]
                cells[0].append({"file": pic(f"hide-{c}-dark{suffix}{tag}"), "words": f"{l['result'] + '. ' if way == 'asLeft' else ''}{c}, {h['name']} ({h['kindName']}, {h['room']}), {said}. Room dark, flashlight off. {round(share * 100, 2 if grain else 1) if share is not None else '?'} in 100 of the view is brighter than 16 of 255{' with the grain averaged away (the mean of the 7 by 7): the number of the line' if grain else ''} (my bar for not black: 5 in 100, in one of the two{'; within 0.1 of it is ON THE BAR, not a pass' if grain else ''}).{' Beside it, not the number of the line: ' + str(round(drawn[way] * 100, 2)) + ' in the picture as drawn, grain and all.' if grain and drawn.get(way) is not None else ''}"})
                cells[1].append({"file": pic(f"hide-{c}-dark{suffix}{tag}"), "gain": 4, "words": "The same picture brightened four times, to see what is in the dark."})
                cells[2].append({"file": pic(f"hide-{c}-lit{suffix}{tag}"), "words": f"The room's light on, the same direction. Mean brightness in the band {t['inTheBand']['mean']} of 255."})
        make({"cols": len(cells[0]) or 1, "title": f"Horror VR Game: the view from inside {of}, as left and turned half round ({setting} setting)",
              "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. The whole view of the player; a night of its own for each spot, no creature awake. The words 'E: get out' are the game's. Nothing is drawn over a picture.",
              "cells": cells[0] + cells[1] + cells[2]}, "sheet-rough-hides-" + called + tag)
        return
    make({"cols": len(rows[0]) or 1, "title": f"Horror VR Game: the view from inside the hiding spots {"of the two rough rooms" if codes[0] == "H1" else " and ".join(codes) + " of a rough room"}, room dark ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. The whole view of the player; a night of its own for each spot, no creature awake. The words 'E: get out' are the game's. Nothing is drawn over a picture.",
          "cells": rows[0] + rows[1] + rows[2]}, "sheet-rough-hides" + ("" if codes[0] == "H1" else "-" + "-".join(codes)) + tag)

def dawn(setting="desktop"):
    """Dawn: the frames of the dawn in a row (0.5 s a frame), then the title with its line."""
    tag = "" if setting == "desktop" else "-" + setting
    l = BY.get(("dawn", "win", setting)); m = l["measured"]; cells = []
    for i, f in enumerate(m.get("frames", [])):
        if not os.path.exists(pic(f"dawn-{i:02d}{tag}")): continue
        ch = f.get("chain") or {}
        cells.append({"file": pic(f"dawn-{i:02d}{tag}"), "words": (f"{l['result']}. " if i == 0 else "") + f"{f['seconds']:.1f} s into the dawn. Mean brightness {f['brightness']} of 255." + (f" The game's closing words: '{f['closingWords']}'." if f.get("closingWords") else "") + (f" The chain is {'drawn' if ch.get('visible') else 'not drawn'}." if ch else "")})
    t = m.get("title") or {}
    cells.append({"file": pic(f"dawn-title{tag}"), "words": f"Then the title. Its line on the night, the game's words: '{t.get('lineOnTheNight')}'. Read from the picture: {'yes' if t.get('readFromThePicture') is True else t.get('readFromThePicture')}."})
    make({"cols": 4, "size": 16, "title": f"Horror VR Game: dawn ({setting} setting)",
          "note": f"Hand-play check, seed {m.get('seed')}, 960 by 540, commit {l.get('commit', '?')}. The walking was the night builder's scripted player ({m.get('player')}, speed {m.get('speed')}), not a person's keys. The check stops the game's clock in the picture the dawn begins in and steps it on 0.5 s a frame. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-dawn" + tag)

def faults(setting="desktop"):
    """The twelve faults as the player meets them: the player's whole view, stood at the fault by the tests' own `put`, the
    game's prompt in the picture. The lines are read from the file given with --from (a run kept out of the record), or from
    the record; the pictures are kept by `--only faults --look full --shots`."""
    from PIL import Image
    tag = "" if setting == "desktop" else "-" + setting
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    data = json.load(open(os.path.join(ROOT, src))) if src else PLAY
    by = {l["id"]: l for l in data["lines"] if l["kind"] == "faults" and l.get("setting", "desktop") == setting}
    cells = []; commits = set(); looks = set(); sizes = set()
    for f in PLAY["things"]["faults"]["things"]:
        l = by.get(f["code"]); name = f"fault-{f['code']}-at{tag}"
        if not l or not os.path.exists(pic(name)): continue
        m = l["measured"]; commits.add(l.get("commit") or data.get("commit", "?")); looks.add((m.get("pictureAtTheFault") or {}).get("look", "?"))
        im = Image.open(pic(name)); sizes.add("%d by %d" % im.size)
        g = im.convert("L"); h = g.histogram(); n = sum(h)
        mean = round(sum(i * c for i, c in enumerate(h)) / n, 1); share = round(sum(h[17:]) / n * 100)
        cells.append({"file": pic(name), "words": f"{l['result']}. {f['code']}, {f['what']} ({f['place']}), seed {m.get('seed')}. The game's prompt: '{m.get('prompt')}'. {share} in 100 of the view is brighter than 16 of 255; mean brightness {mean} of 255."})
    make({"cols": 4, "size": 16, "title": f"Horror VR Game: the twelve faults as the player meets them ({setting} setting)",
          "note": f"Hand-play check, {' and '.join(sorted(sizes))}, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}, drawn {' and '.join(sorted(looks))}{' (the quick way of the check: the finished rooms and the air are left out, so the walls are bare; not what a player gets)' if 'quick' in looks else ''}. The player's whole view, stood at the fault by the tests' own put and facing it, before E is held; the fault is broken. PASS or FAIL is the fault's line in the check (starts, effect, the hold, the job sheet), not a mark for the picture. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-faults" + tag)

def hidesee(setting="desktop"):
    """Ruling of Dec 12, 8:17 AM MT: from inside a hide, flashlight off, a creature in the view can be made out. One row a
    spot: the view with the creature 3 m off as the player gets it (cut to the middle third of the picture's height, where
    the hide's opening is), and the same brightened four times. The lines are read from the file given with --from, or from
    the record; --codes=H11,H22 picks the spots, --called=name names the sheet, --of="..." says whose rooms they are."""
    tag = "" if setting == "desktop" else "-" + setting
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    data = json.load(open(os.path.join(ROOT, src))) if src else PLAY
    by = {l["id"]: l for l in data["lines"] if l["kind"] == "hidesee" and l.get("setting", "desktop") == setting}
    names = {h["code"]: h for h in PLAY["things"]["hides"]["things"]}
    codes = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--codes=")), [c for c in by if c != "errors"])
    called = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--called=")), "all"); of = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--of=")), None)
    who = {"statue": "The Statue", "lamp": "The Lamplighter", "listener": "The Listener"}
    cells = []; commits = set(); CUT = [0, 0.33, 1, 0.67]; anystood = False
    for c in codes:
        l = by.get(c); m = (l or {}).get("measured") or {}; at = m.get("at") or {}
        keys = sorted((k for k in at if at[k].get("differs")), key=lambda k: float(k[:-1])); near = at[keys[0]] if keys else None; stood = bool(m.get("stoodBy")); anystood = anystood or stood
        if not l or not near or not near.get("differs"): continue
        h = names[c.split("-")[0]]; commits.add(l.get("commit") or data.get("commit", "?")); name = who[m.get("creature", "statue")]
        f = os.path.join(ROOT, near["pictures"][0])
        if not os.path.exists(f): continue
        def said(A):
            d = A["differs"]
            return f"{A['metresFromThePlayer']} m off, {round(A['degreesOffTheMiddleOfTheView'])} degrees from the middle of the view: {d['changed']} squares differ by more than 12 of 255 with it and without it" + (f", by {d['meanDifference']} on average (it {A['itsBrightness']}, behind it {A['behindIt']} of 255)" if d["changed"] else "") + f" ({A['fainter']['moreThan2']['squares']} by more than 2)"
        both = [said(at[k]) for k in reversed(keys)]
        box = (near["fainter"]["moreThan2"].get("box") or None)
        where = f" {name} is between {round(box[0] * 100)} and {round(box[2] * 100)} in 100 of the width from the left." if box else ""
        cells.append({"file": f, "crop": CUT, "words": f"{l['result']}. {h['code']}, {h['name']} ({h['kindName']}, {h['room']}), seed {m['seed']}. {name} {near['metresFromThePlayer']} m from the hidden player, {'stood there facing the spot' if stood else 'coming to the spot'}; flashlight off, room dark. As the player gets it. " + " ".join(f"At {b}." for b in both) + " Made out means 12 squares or more, by 16 or more."})
        cells.append({"file": f, "crop": CUT, "gain": 4, "words": "The same picture brightened four times." + where + " The two green bars are the game's."})
    if not cells: print("no pictures for", codes); return
    make({"cols": 2, "title": f"Horror VR Game: a creature seen from inside a hiding spot, flashlight off{' (' + of + ')' if of else ''} ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. Each picture is the middle third of the player's whole view (the rest is the black of the hiding spot). {'The creature is stood in the view by the check, with the test-only stand of the game, facing the spot' if anystood else 'The creature is not stood by the check: it is led to the spot by sight and comes on by its own rules'}; the clock is stopped for the picture. The measure and its bar are the check's own, not the kit's. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-hidesee-" + called + tag)

def hidestood(setting="desktop"):
    """The stood run of `hidesee` (since night-11, R111), one cell a line: the view with the creature at the nearest place as
    the player gets it (the middle third of the picture's height, where the hide's opening is) and, straight under it in the
    same picture file, the same brightened four times; nothing is drawn over either. --codes=H1,H2-listener picks the lines,
    --called=name names the sheet, --of="..." says whose rooms they are, --at=6m takes that place instead of the nearest."""
    from PIL import Image
    tag = "" if setting == "desktop" else "-" + setting
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    data = json.load(open(os.path.join(ROOT, src))) if src else PLAY
    by = {l["id"]: l for l in data["lines"] if l["kind"] == "hidesee" and l.get("setting", "desktop") == setting}
    names = {h["code"]: h for h in PLAY["things"]["hides"]["things"]}
    codes = next((a.split("=", 1)[1].split(",") for a in sys.argv if a.startswith("--codes=")), [c for c in by if c != "errors"])
    called = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--called=")), "all"); of = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--of=")), None)
    want = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--at=")), None)
    who = {"statue": "The Statue", "lamp": "The Lamplighter", "listener": "The Listener"}
    cells = []; commits = set(); posts = False; held = set(); bands = set(); seconds = set()
    two = any(c.partition("@")[0].endswith(("-3m", "-6m")) or "-at-" in c for c in codes)   # the lines since Dec 12, 10:54 PM MT: a line a place
    pics = next((os.path.join(ROOT, a.split("=", 1)[1]) for a in sys.argv if a.startswith("--pics=")), None)   # --pics=folder: copies of the record's pictures kept there
    for c in codes:
        # a look at a place given by hand (play.mjs --at, ids Hn-at-3m@15): the id holds an @ of its own
        c, _, pick = (c, "", "") if "-at-" in c else c.partition("@"); pick = pick or want
        l = by.get(c); m = (l or {}).get("measured") or {}; at = m.get("at") or {}
        if l and m.get("thePostsOfItsFrame"): posts = True
        if l: held.add((m.get("theNightsTimeIsHeldAt") or {}).get("t"))
        keys = sorted((k for k in at if at[k].get("differs")), key=lambda k: float(k.split("m")[0]))
        if not l or not keys: continue
        k = pick if pick in keys else keys[0]; A = at[k]
        f = os.path.join(pics, os.path.basename(A["pictures"][0])) if pics else os.path.join(ROOT, A["pictures"][0])
        if not os.path.exists(f): continue
        h = names[c.split("-")[0]]; commits.add(l.get("commit") or data.get("commit", "?")); name = who[m.get("creature", "statue")]
        band = (A.get("pictureShare") or {}).get("bandInHundredths") or [33, 67]; band = [min(band[0], 33), max(band[1], 67)]; bands.add(tuple(band))
        im = Image.open(f).convert("RGB"); w, hh = im.size; cut = im.crop((0, round(band[0] / 100 * hh), w, round(band[1] / 100 * hh)))
        st = Image.new("RGB", (w, cut.height * 2 + 6), (255, 255, 255)); st.paste(cut, (0, 0)); st.paste(cut.point(lambda v: min(255, v * 4)), (0, cut.height + 6))
        sf = os.path.join(ROOT, "out/play", f"stack-{c}-{k}{tag}.png"); st.save(sf)
        def second(d):
            # the second answer beside the line (the lead's ruling of Dec 14, 1:38 AM MT); only where the run gave the numbers
            if d.get("strongest12") is None: return ""
            ok2 = d["changed"] >= 12 and d["strongest12"] >= 16; ok1 = d["changed"] >= 12 and d["meanDifference"] >= 16
            seconds.add(True)
            return f"; the 12 squares that differ most: {d['strongest12']} in the mean (the twelfth {d['twelfth']}); {d['sixteenOrMore']} square{'' if d['sixteenOrMore'] == 1 else 's'} by 16 or more; second answer {'PASS' if ok2 else 'FAIL'}" + ("" if ok1 == ok2 else ", OTHER THAN THE LINE")
        def said(q, B):
            d = B["differs"]; deg = B.get("degreesFromTheMiddle") or 0
            side = "" if not deg else f", {abs(deg)} degrees to the {'right' if deg > 0 else 'left'} of the middle"
            if B.get("nothingOfItInThePicture"): what = "no square differs, not even by over 2 of 255 (it is out of the picture, or as dark as what is behind it)"
            elif d["changed"]: what = f"{d['changed']} square{'' if d['changed'] == 1 else 's'} by {d['meanDifference']} (it {B['itsBrightness']}, behind it {B['behindIt']} of 255)" + second(d)
            else: what = f"0 squares (over 2 of 255: {B['fainter']['moreThan2']['squares']} by {B['fainter']['moreThan2']['meanDifference']})"
            return f"at {B['metresFromThePlayer']} m{side}: {what}" + ("" if B.get("fair") else ", not counted" + (" (behind a post of the green frame)" if B.get("behindAPost") else ""))
        rest = [said(q, at[q]) for q in reversed(keys) if q != k]
        box = A["fainter"]["moreThan2"].get("box")
        where = f" It is {round(box[0] * 100)} to {round(box[2] * 100)} in 100 of the width from the left." if box else ""
        look = "-at-" in c   # a look, not a line of the rule: the words say what the bar would give
        cells.append({"file": sf, "words": f"{('A look at a place given by hand, not a line of the rule; by the bar: ' + l['result']) if look else l['result']}. {h['code']}, {h['name']} ({h['room']}). {name}, shown {said(k, A)}.{where}" + (f" Also {'; '.join(rest)}." if rest else "")})
    if not cells: print("no pictures for", codes); return
    frame = "The green bars are the game's own frame." if posts else "The check found no post of the hiding spot's own green frame in these views; other green marks of the game may show."
    when = f" at {next(iter(held))} s of the night" if len(held) == 1 and None not in held else ""
    make({"cols": 2, "title": f"Horror VR Game: a creature stood in the view of a hiding spot, flashlight off{' (' + of + ')' if of else ''} ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))}. In each cell the upper picture is {'the middle third' if bands == {(33, 67)} else 'the part from ' + ' and '.join(f'{x[0]} to {x[1]} in 100' for x in sorted(bands)) + ' of the height'} of the hidden player's view as the player gets it (the rest is the black of the hiding spot); the lower one is the same brightened four times. The creature is stood by the check (the game's test-only stand), facing the spot, clock stopped{when}. Measure (the checker's, not the kit's): the picture with it and the same instant without it, in squares of 4 pixels that differ by more than 12 of 255. PASS: 12 squares or more, by 16 or more on average, {'at the place shown (a line a place: the nearest place, 3 m or the one place the view holds, and the place at 6 m)' if two else 'at every place tried'}. {'The second answer, beside the line and not changing it: 12 squares or more, and the 12 squares that differ most differ by 16 or more in the mean. ' if seconds else ''}{frame}",
          "cells": cells}, "sheet-hidestood-" + called + tag)

def lean(setting="desktop"):
    """The kind `lean` (R261, Dec 13): the view from inside one hiding spot with the eye moved towards the way out, a picture
    a lean, the room's light on. Each cell is the part of the picture from 12 to 90 in 100 of its height (the clear band and
    a little of the black round it). --codes=H23 picks the spot, --every=2 takes every second lean, --called=name names the
    sheet, --pics=folder takes copies of the pictures kept there, --from=file reads the line from a copy of the record,
    --turn=right60 takes the leans with the head turned, --part=62,76 shows only that part of the width, larger."""
    tag = "" if setting == "desktop" else "-" + setting
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    data = json.load(open(os.path.join(ROOT, src))) if src else PLAY
    code = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--codes=")), "H23")
    every = int(next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--every=")), 1))
    called = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--called=")), code.lower())
    pics = next((os.path.join(ROOT, a.split("=", 1)[1]) for a in sys.argv if a.startswith("--pics=")), None)
    l = next((x for x in data["lines"] if x["kind"] == "lean" and x["id"] == code and x.get("setting", "desktop") == setting), None)
    m = (l or {}).get("measured") or {}
    if not l or not m.get("leans"): print("no lean line for", code, setting); return
    h = {x["code"]: x for x in PLAY["things"]["hides"]["things"]}[code]; cells = []
    turn = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--turn=")), None)   # --turn=right60: the leans with the head turned (the tool's --turn), that side
    T = next((S for S in (m.get("turned") or {}).get("sides", []) if turn and S["side"].endswith(turn.rstrip("0123456789")) and str(S.get("degrees", (m["turned"]["degreesWanted"]))) == turn.lstrip("abcdefghijklmnopqrstuvwxyz")), None)
    if turn and not T: print("no turned leans", turn); return
    part = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--part=")), None)   # --part=62,76: only that part of the width, in 100 from the left, so that a thin line can be seen
    px = [float(v) / 100 for v in part.split(",")] if part else [0, 1]
    for i, A in enumerate(T["leans"] if T else m["leans"]):
        if i % every: continue
        f = A["picture"] + tag + ".png"; f = os.path.join(pics, os.path.basename(f)) if pics else os.path.join(ROOT, f)
        if not os.path.exists(f): continue
        ch = A.get("changedAgainstTheLast")
        cells.append({"file": f, "crop": [px[0], 0.12, px[1], 0.90], "words": f"Lean {A['lean']} m: the eye at ({A['eyeAt'][0]}, {A['eyeAt'][1]}). Light {'on' if A.get('roomLit') else 'OFF'}. " + (("The spot's own place." if not A['lean'] else "The first picture of this row of leans.") if ch is None else f"Changed against the lean before: {round(ch * 100, 2)} in 100 of the squares.")})
    if not cells: print("no pictures for", code); return
    j = m.get("jumps") or []
    side = f" and turned {turn.lstrip('abcdefghijklmnopqrstuvwxyz')} degrees to the {turn.rstrip('0123456789')}" if T else ""
    said = (f"The head turned with the real mouse by {T['yawMovedDegrees']} degrees of the game's yaw; these pictures are a look, not a line: no PASS or FAIL is given to them." if T else f"{l['result']}: {'no picture jumps against the one before it' if not j else 'a jump at ' + ', '.join(str(x) for x in j) + ' m'} up to {m.get('statedFreeToMetres')} m (the bar is the checker's, not the kit's).")
    make({"cols": 4, "size": 18, "title": f"Horror VR Game: {code}, {h['name']} ({h['room']}), from inside with the head leant forward{side} ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, commit {l.get('commit') or data.get('commit')}. {said} The flat game never leans: the check moves the spot's place in the running page towards its way out ({m['wayOutAt'][0]}, {m['wayOutAt'][1]}), {(m["turned"].get("stepMetres", 0.1) if T else m.get("stepMetres"))} m a step, and puts it back; no file is touched. The room's light is on, the flashlight off. Each cell is the part from 12 to 90 in 100 of the picture's height{(' and from ' + part.replace(',', ' to ') + ' in 100 of its width from the left, shown larger') if part else ''}. Nothing is drawn over a picture.",
          "cells": cells}, f"sheet-lean-{called}{'-' + turn if T else ''}{'-part' if part else ''}{tag}")

def turned(setting="desktop"):
    """The inside of a hiding spot with the head turned (R269, Dec 13): the pictures the kind `lean` takes with --turn at
    one lean (a look kept in a file with --to), one cell a turn: straight on, then each side by its degrees, then, if it is
    there, the half turn of the kind hides. --codes=H16 picks the spot, --from=file the look, --pics=folder copies of the
    pictures, --called=name names the sheet, --half=folder where hide-<code>-lit-out is kept; --dark for a look made with
    the lean tool's --dark; --before=file,folder puts an earlier look of the same spot first on the same sheet."""
    tag = "" if setting == "desktop" else "-" + setting
    arg = lambda k: next((a.split("=", 1)[1] for a in sys.argv if a.startswith(f"--{k}=")), None)
    code = arg("codes") or "H16"; called = arg("called") or code.lower(); dark = "--dark" in sys.argv
    h = {x["code"]: x for x in PLAY["things"]["hides"]["things"]}[code]
    def cellsOf(src, pics, half, lead):
        data = json.load(open(os.path.join(ROOT, src))) if src else PLAY
        pics = os.path.join(ROOT, pics) if pics else None; half = os.path.join(ROOT, half) if half else pics
        l = next((x for x in data["lines"] if x["kind"] == "lean" and x["id"] == code and x.get("setting", "desktop") == setting), None)
        m = (l or {}).get("measured") or {}; T = m.get("turned") or {}; cells = []
        if not l or not T.get("sides"): print("no turned look for", code, setting, src); return [], None
        def where(A): f = A["picture"] + tag + ".png"; return os.path.join(pics, os.path.basename(f)) if pics else os.path.join(ROOT, f)
        A = m["leans"][0]
        if os.path.exists(where(A)): cells.append({"file": where(A), "crop": [0, 0.12, 1, 0.90], "words": f"{lead}Straight on, as the game leaves the view on getting in. Light {'on' if A.get('roomLit') else 'OFF'}."})
        for S in sorted(T["sides"], key=lambda S: (S["side"].endswith("left"), S["degrees"])):
            A = S["leans"][0]
            if not os.path.exists(where(A)): continue
            cells.append({"file": where(A), "crop": [0, 0.12, 1, 0.90], "words": f"{lead}Turned {S['degrees']} degrees to the {S['side'].split()[-1]} (the game's yaw moved by {S['yawMovedDegrees']}). Light {'on' if A.get('roomLit') else 'OFF'}. Brighter than 16 of 255: {round((A.get('brighterThan16OfTheView') or 0) * 100, 1)} in 100 of the view."})
        hf = os.path.join(half or os.path.join(ROOT, "out/play"), f"hide-{code}-{'dark' if dark else 'lit'}-out{tag}.png")
        if os.path.exists(hf): cells.append({"file": hf, "crop": [0, 0.12, 1, 0.90], "words": f"{lead}Turned half round (the picture of the kind hides, the room's light {'off' if dark else 'on'})."})
        return cells, (l.get("commit") or data.get("commit"))
    bf = arg("before"); cells = []; was = None
    if bf:
        f, _, d = bf.partition(","); cells, was = cellsOf(f, d or None, None, "BEFORE. ")
    now, commit = cellsOf(arg("from"), arg("pics"), arg("half"), "AFTER. " if bf else ""); cells += now
    if not cells: print("no pictures for", code); return
    if dark:   # under each dark picture the same brightened four times, in the same file: nothing drawn over either
        from PIL import Image
        for n, c in enumerate(cells):
            im = Image.open(c["file"]).convert("RGB"); W, H = im.size; im = im.crop((0, int(H * 0.12), W, int(H * 0.90)))
            two = Image.new("RGB", (W, im.size[1] * 2 + 6), (255, 255, 255)); two.paste(im, (0, 0)); two.paste(im.point(lambda v: min(255, v * 4)), (0, im.size[1] + 6))
            f = os.path.join(ROOT, "out/work", f"two-{n}-" + os.path.basename(c["file"])); two.save(f); c["file"] = f; c.pop("crop", None)
    make({"cols": 4, "size": 18, "title": f"Horror VR Game: {code}, {h['name']} ({h['room']}), from inside with the head turned ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, {f'BEFORE on commit {was}, AFTER on commit {commit}' if bf else f'commit {commit}'}. The head is turned with the real mouse; these pictures are a look, not a line: no PASS or FAIL is given to them. The room's light is {'OFF (the night as the player mostly has it)' if dark else 'on'}, the flashlight off. Each cell is the part from 12 to 90 in 100 of the picture's height{', and under it the same brightened four times' if dark else ''}. Nothing is drawn over a picture.",
          "cells": cells}, f"sheet-turned-{called}{'-dark' if dark else ''}{tag}")

def title(setting="desktop"):
    """The title: before anything is pressed, the first view of the night after the click, and the title as it comes back
    after a catch and after dawn (those two pictures are the ones of the catch and dawn sheets). The flow's lines are read
    from the file given with --from (a run with --shots kept out of the record with --to), or from the record."""
    tag = "" if setting == "desktop" else "-" + setting
    src = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--from=")), None)
    data = json.load(open(os.path.join(ROOT, src))) if src else PLAY
    fl = {l["id"]: l for l in data["lines"] if l["kind"] == "flow" and l.get("setting", "desktop") == setting}
    t, st = fl.get("title"), fl.get("start"); cells = []; commits = set()
    def com(l): return l.get("commit") or data.get("commit", "?")
    if t and os.path.exists(pic("flow-title" + tag)):
        m = t["measured"]; commits.add(com(t))
        cells.append({"file": pic("flow-title" + tag), "words": f"{t['result']}. The title, before anything is pressed. The name Horror VR Game is on it: {'yes' if m.get('name') else 'no'}. The line that says how to start: {'yes' if m.get('startLine') else 'no'}. Keys listed: {m.get('keysListed')}."})
    if st and os.path.exists(pic("flow-start" + tag)):
        m = st["measured"]; commits.add(com(st))
        cells.append({"file": pic("flow-start" + tag), "words": f"{st['result']}. After one click: the night. The player is at {m.get('at')}, the desk is at {m.get('desk')} ({m.get('room')}); the game's clock says {m.get('clock')}; flashlight {'on' if m.get('flashlightNow') else 'off'}; the mouse is held by the game: {'yes' if m.get('pointerLock') else 'no'}."})
    c = BY.get(("catch", "statue-seen", setting)) or BY.get(("catch", "statue", setting))
    if c and os.path.exists(pic("catch-statue-seen-title" + tag)):
        tt = (c.get("measured") or {}).get("title") or {}; commits.add(com(c))
        cells.append({"file": pic("catch-statue-seen-title" + tag), "words": f"The title as it comes back after a catch by the Statue. Its line on the night, the game's words: '{tt.get('lineOnTheNight')}'. Read from the picture: {'yes' if tt.get('readFromThePicture') is True else tt.get('readFromThePicture')}."})
    d = BY.get(("dawn", "win", setting))
    if d and os.path.exists(pic("dawn-title" + tag)):
        tt = (d.get("measured") or {}).get("title") or {}; commits.add(com(d))
        cells.append({"file": pic("dawn-title" + tag), "words": f"The title as it comes back after dawn. Its line on the night, the game's words: '{tt.get('lineOnTheNight')}'. Read from the picture: {'yes' if tt.get('readFromThePicture') is True else tt.get('readFromThePicture')}."})
    if not cells: print("no pictures for the title sheet"); return
    make({"cols": 2, "title": f"Horror VR Game: the title ({setting} setting)",
          "note": f"Hand-play check, 960 by 540, {'commit' if len(commits) == 1 else 'commits'} {' and '.join(sorted(commits))} (the pictures of the title after a catch and after dawn are those of the catch and dawn sheets, taken on the commits of their lines). The whole view of the player. Nothing is drawn over a picture.",
          "cells": cells}, "sheet-title" + tag)

def lamp(setting="desktop"):
    """A look, not a line (asked by the lead, Dec 13, 10:30 PM MT): the lamp inside the sheeted scaffold of the Sculpture court
    (H13) from the court, flashlight off, from 5 m and from the far side. Read from out/work/lamp-<setting>.json, which
    tools/play-lamp.mjs writes. Each picture as the player gets it, and the same brightened four times."""
    tag = "" if setting == "desktop" else "-" + setting
    aside = "-aside" if "--aside" in sys.argv else ""
    path = os.path.join(ROOT, "out/work", f"lamp-{setting}{aside}.json")
    if not os.path.exists(path): print("no look at the lamp on this setting yet"); return
    d = json.load(open(path)); top = []; low = []
    com = next((a.split("=", 1)[1] for a in sys.argv if a.startswith("--commit=")), "?")
    for p in d["pictures"]:
        if not p.get("file") or not os.path.exists(os.path.join(ROOT, p["file"])): continue
        m = p["measured"]; b = m["brighterThan200"]; c = m["brighterThan128"]
        dot = lambda m: (f" (without the game's own dot in the middle: {m['withoutTheGamesOwnDotInTheMiddle']['brightest']}, at {m['withoutTheGamesOwnDotInTheMiddle']['brightestAt'][0]} across and {m['withoutTheGamesOwnDotInTheMiddle']['brightestAt'][1]} down)" if m.get('withoutTheGamesOwnDotInTheMiddle') else '')
        box = lambda q: f"{q['points']} point{'' if q['points'] == 1 else 's'}" + (f" (a box {q['box'][2] - q['box'][0] + 1} wide and {q['box'][3] - q['box'][1] + 1} high, its middle {round((q['box'][0] + q['box'][2]) / 2)} across and {round((q['box'][1] + q['box'][3]) / 2)} down)" if q["points"] else "")
        top.append({"file": os.path.join(ROOT, p["file"]), "words": f"Stood at {p['stoodAt'][0]}, {p['stoodAt'][1]}: {p['said']}, {p['metresFromTheSpot']} m from it, facing {p.get('facing', 'the spot')}. Flashlight {'on' if p['flashlight'] else 'off'}, the court's light {'on' if p['roomLit'] else 'off'}, the night at {p['t']} s. Brightest point {m['brightest']} of 255{dot(m)}. Brighter than 200: {box(b)}. Brighter than 128: {box(c)}. Of the whole picture {round(m['shareBrighterThan16'] * 100, 1)} in 100 is brighter than 16."})
        low.append({"file": os.path.join(ROOT, p["file"]), "gain": 4, "words": "The same picture brightened four times, to see what is in the dark."})
    if not top: print("no pictures of the lamp"); return
    make({"cols": len(top), "title": f"Horror VR Game: the lamp in the sheeted scaffold (H13) seen from the Sculpture court, flashlight off ({setting} setting)",
          "note": f"Hand-play check, a look and not a line of the record. 960 by 540, commit {com}, night {d['seed']}. The whole view of the player, stood with the tests' own put; no creature awake. The picture is {d['pictures'][0]['measured']['size'][0]} points across and {d['pictures'][0]['measured']['size'][1]} down. Nothing is drawn over a picture.",
          "cells": top + low}, "sheet-lamp" + aside + tag)

if __name__ == "__main__":
    for k in [a for a in sys.argv[1:] if not a.startswith("--")]:
        {"lamp": lamp, "lamp-quest": lambda: lamp("quest"), "title": title, "title-quest": lambda: title("quest"), "turned": turned, "turned-quest": lambda: turned("quest"), "lean": lean, "lean-quest": lambda: lean("quest"), "hidesee": hidesee, "hidesee-quest": lambda: hidesee("quest"), "hidestood": hidestood, "hidestood-quest": lambda: hidestood("quest"), "rough": rough, "rough-quest": lambda: rough("quest"), "dock": dock, "dock-quest": lambda: dock("quest"), "armour": lambda: dock("desktop", "armour"), "armour-quest": lambda: dock("quest", "armour"), "antiq": lambda: dock("desktop", "antiq"), "antiq-quest": lambda: dock("quest", "antiq"), "cameras": cameras, "cameras-quest": lambda: cameras("quest"), "faults": faults, "faults-quest": lambda: faults("quest"), "tablet": tablet, "standins": standins, "standins-quest": lambda: standins("quest"), "hides": hides, "hides-quest": lambda: hides("quest"), "switches": switches, "switches-quest": lambda: switches("quest"), "catch": catch, "catch-unseen": lambda: catch("desktop", "unseen"), "catch-quest": lambda: catch("quest"), "catch-unseen-quest": lambda: catch("quest", "unseen"), "meets": meets, "meets-quest": lambda: meets("quest"), "dawn": dawn, "dawn-quest": lambda: dawn("quest")}[k]()
