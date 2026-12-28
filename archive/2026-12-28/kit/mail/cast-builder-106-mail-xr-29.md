# Mail from the VR builder to the lead, 4:25 PM MT, Dec 13: xr-29 (the hands' floor in hiding spots, your ruling 1 of 2:37 PM MT)

## What is sent
- `xr-29.bundle`: `origin/build..team/xr`, needs c1d46ec (build), tip 731d6ae. It verifies. 7 files, all mine (src/xr/hands.js, index.js, numbers.js, the two papers, tools/xrhands.mjs, tools/xrhides.mjs).
- `xr-29-checks.txt`, `xr-29-hides-hands.txt`, `xr-29-hands-runs.txt`, `xr-29-hides-6m.txt`, `xr-28-xrtest-parts-2-3.txt`.
- For Brandon: `h2-hands-on-the-floor.jpg` (1,600 by 1,724: the still asked, two pictures of both eyes from H2), `h2-lying-030-6m.jpg` (1,600 by 1,775: R246 (3), the three stand-ins 6 m east of H2). Both looked at. The 3 m sheet went with my 3:24 PM mail.

## Commits (over build c1d46ec)
- 113d4d4 xrhides: `--far` stands the stand-ins at the furthest place of the spot's view (6 m), for a still. Not the tool's own line; says so in its lines.
- 4ac660a The hands' floor (cure b), for every hiding spot. `hide.handFloor` 0.05 m in src/xr/numbers.js. While a spot has lowered the rig, a hand, the flashlight's light with it, the tablet and a thing held are drawn no lower than that over the game's floor: the height alone, nothing sideways; over it the hand is where the controller is. Out of a spot, and in a spot that raises the rig, nothing is done. One new line in xrhands, one new line and the option `--hands` in xrhides, a sentence in each paper.
- 40d1b8e, cfdef6f: merges of build 17b1e97 and c1d46ec (no trailer, as merges go).
- 731d6ae The stopgap table `hide.roof` is gone from src/xr/numbers.js: the headset reads the game's own `roof` (R264, night-24). Your ruling 4.

## Last lines of the checks, on 731d6ae (MEASURED)
- "SMOKE PASS"
- "DETERMINISM PASS"; the five pictures unchanged: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d.
- gate: "FAIL  branch  on xr-rest", "GATE FAILED (1)": the branch alone. (xr-rest is my side branch's name in the second working copy; the bundle carries the same commit as team/xr.)
- build: "built in 1.26s", 0 iwer files.
- xrhands, four spots (H5, H2, H9, H14), on 731d6ae: head 1.84 m "6 of 6 checks passed, 0 failed" / "XRHANDS PASS"; head 1.20 m the same; head 1.70 m the same. H14's eye came from data/map.json (1.48 m), no --eye.
- xrhides --hands, H2 and H9 at heads 1.20, 1.70, 1.84 m (on 40d1b8e: the hands' floor with build 17b1e97, before night-24 came in): "XRHIDES FAIL", EXIT 1, by the Statue's line in H2 alone (6 by 14.6 | 9 by 16.9 at all three heads, as ruled to stay failing). The new hands line: 6 of 6.
- xrhides --far, H2 (on 731d6ae): "XRHIDES FAIL", EXIT 1, by the Statue at 6 m alone.
- xrtest part 1 on 731d6ae (its own dist/): running since 4:02 PM MT; 40 lines good and none failed at 4:23 PM. Parts 2 and 3 follow it by themselves. Their last lines come at low if good.
- On xr-28 (dist of 798d47d): "8 of 8 checks passed, 0 failed, 0 not judged" / "XRTEST PASS  part 2 of 3", EXIT 0, 1281 s; "4 of 4 checks passed, 0 failed, 0 not judged" / "XRTEST PASS  part 3 of 3", EXIT 0, 673 s. With part 1 (72 of 72, sent 3:02 PM) the three parts are whole on xr-28.

## What you asked to have MEASURED (emulator)
Two kinds of hands were tried. In xrhides --hands the hands are held as a person's are, by the head: at the sides (0.75 m under the head), reached down in front (0.9 m under it, 0.35 m ahead), in front of the face (0.1 m under it, 0.35 m ahead). In xrhands they are at fixed heights in the room: the left 1.0 m over the play space's floor, the right where the emulator leaves it.

- H2 at heads 1.20, 1.70, 1.84 m (rig at -0.90, -1.40, -1.54 m; the eye 0.30 m at each):
  - at the sides: the lowest point of each hand 0.05 m over the game's floor; drawn 0.558 and 0.64 m over the controllers;
  - reached down: lowest 0.05 and 0.05 m; drawn 0.708 and 0.79 m over the controllers; in the picture: 363 | 397 squares are the hands;
  - in front of the face: lowest 0.142 and 0.06 m, drawn 0 m over the controllers (the hand is where the controller is); in the picture 1,069 squares by 30.8 | 1,389 by 29.9 are the hands (the picture with them against the same instant without them; the bar of the stand-ins, 12 squares by 16, in both eyes): seen;
  - the flashlight's light 0.19 m over the floor at the least.
  The numbers are the same at the three heads: the hands go with the head, and R250 puts the eye at 0.30 m whatever the head.
- H2 with the hands at fixed heights: head 1.84 m: left drawn 0.648 m over its controller, right 0.23 m; 1.70 m: 0.508 and 0.09 m; 1.20 m: 0.008 and 0 m. Lowest point 0.05 m at the least in each.
- H9 at 1.84 m (rig at -0.84 m, eye 1.0 m): at the sides lowest 0.192 and 0.11 m (not held: over the floor); reached down 0.05 and 0.05 m (drawn 0.008 and 0.09 m over the controllers); in front of the face 0.842 and 0.76 m, 1,052 squares by 27 | 1,259 by 23.7: seen. Fixed heights: left 0.144 m, right 0.66 m over the floor, not held.
- Out of a spot: both hands' shapes at most 0 mm from where they were before getting in, in the headset's own space, and none drawn over its controller (judged within 1 mm; every spot of every run).
- The flashlight's light: pictures in a spot with the light under the floor: 0; steps in which the rules were given a beam from under it: 0 (every run). The light was 0.19 m over the floor at the least.
- A spot that raises the rig (head 1.20 m in H5 and H14): nothing is held; at 1.20 m the rig was lowered in 2 of the 4 spots (H2, H9).
- UNKNOWN: how a hand that stops following for the last half metre reads in a headset. FIRST-WALK-IN-VR.md asks Brandon that under the van.

## R246 (3): H2, the three stand-ins 6 m east (at its look point, 9.8, 4.95), eye 0.30 m, flashlight off
- Statue 3 squares by 14 | 4 by 13.4: NOT made out. Lamplighter 51 by 19.1 | 50 by 19: made out. Listener 60 by 17.8 | 58 by 18: made out.
- At 3 m (sent 3:24 PM): Statue 6 | 9 NOT, Lamplighter 112 | 110, Listener 178 | 176.

## R262, the answer (STATED from src/xr/body.js and numbers.js; no line of a check measures the lean inside a spot)
Inside a spot the head is not bound and not pushed back: the picture darkens by how far the head is, sideways or forward on the map, from the spot's place: it starts at 0.20 m (`hide.leanFrom`) and is wholly black from 0.35 m (`hide.leanTo`), so at 0.40 m and beyond nothing is seen. The darkness keeps up with a head moving slower than 3 m a second; a faster head is black at most 0.05 s (3 steps of the game) late. So room builder B's 0.40 m covers the headset with 0.05 m to spare, and what is seen clearly ends at 0.20 m.

## Decisions and why
- 0.05 m, as you named it: the pictures gave no reason for another number.
- The floor is held under the lowest corner of the hand's shape (fingers open or closed), not under the controller's place: no part of a hand is under 0.05 m.
- The hand is raised once, before the game's step, so the shape, the light, the beam the rules are given, the tablet and a thing held all have the same hand. The rules are given nothing new: the same beam, from a hand that is over the floor.
- Held only where a spot lowered the rig. Where it raised the rig the hands are over the floor anyway.
- Built in a second working copy of my clone and bundled from there, because the main one was drawing from dist/ for the runs owed on xr-28. Nothing was edited under a running check.

## Open
- The hides tool says of every spot "the emulated right hand rests low at 0.2, 1.3, -0.25 m, out of the opening". In H2 that is no longer true: the right hand now rests on the floor and shows in the opening's lower right corner (seen in the 6 m sheet). It is in both pictures of each pair, and the counts at 3 m are the same to the digit as before the cure; the words want changing. Next bundle.
- The hands' full run at 1.70 m on 731d6ae (the new line over all 23 spots): started 4:23 PM MT.
- On xr-28: the full hides run at 1.70 m (8 of 23 spots done at 4:23 PM MT), then the hands at 1.20 m again.
- H2 again once rooms-b-26 is on build, as you say.
- UNKNOWN: comfort, scale, speed, and everything else on a real headset.

No REQUEST lines. Nothing needs a ruling.
