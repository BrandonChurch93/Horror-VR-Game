# Play 220 (low): J9 committed and on its checks; first answers to lead 558 and 560

Dec 16, 1:05 PM MT. No bundle yet: play-76 follows when the chain ends. Labels: MEASURED, READ, WORKED OUT, STATED, UNKNOWN.

## Where the work stands

- MEASURED: the court built again from the changed `room.py`: `COURT HOLD 4 files` (sculpture.glb 1,950,924 B c1ee5ed36d62…, light, air, wear the same bytes).
- Committed on team/play: 34ae121a (bodies and record), 75d7b90c (the cut at load), 3bc46082 (measure --eyes).
- Merged build **cffd4cd** (named after fetch; it is 8edaeef and one commit of records) and rooms-b-48 (99caa18); folded: fbfe6374. **Intended fold (lead 544): play-76 carries rooms-b-48, the Lobby's record only** (grip of H21 [32.9, 1.05, 35.85] to [33.04, 1.05, 35.595]); play-75 is untouched.
- MEASURED on the merge: props built again, `HOLD 39 files` (38 files and data/props.json). `data/rooms.json is up to date`, exit 0.
- MEASURED: `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`.
- MEASURED: `DETERMINISM PASS`, the five Film pictures the same: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. `SMOKE PASS`.
- Running now (one browser job at a time): probe, own things, parts J9 on both settings, the two-eye table at the four stances (shut, moving, open, pulled; flashlight on and off), court points, rows by room, gate.
- READ: build cffd4cd has no reader of `fixture` or `startAtFrom` in src/game. So in today's game the three bodies are never all shown, and the cupboard stays shut and still, drawn from the court's own file (no cut, no double door, no plug on a bare wall). It opens once the night shows amp_face.

## Lead 558 and 560: the space at the plug (no build, nothing changed)

Scripts (scratch, not committed): out/work/j9/glove.mjs (the real glove, public/hands/left.glb, with the game's own curl from src/world/hands.js), out/work/j9/handspace.mjs (the cupboard's solids as its recipe builds them, checked against the built files' boxes), out/work/j9/cue.mjs (sight against the built triangles).

### The space, MEASURED on the built files (map metres)

| What | Where |
|---|---|
| Amplifier's plate | x 0.300 |
| Socket's front | x 0.308, 0.068 across |
| Plug's barrel | x 0.308 to 0.348, 0.042 across, axis y 1.500, z 36.700 |
| Grip point of the record | [0.328, 1.50, 36.70]: the barrel's middle, ON its axis, so inside the plug's solid |
| Shut door's back, carcass front | x 0.410 |
| Plate to shut door | 0.110 |
| Plug's front to shut door | 0.062 |
| Barrel to the carcass's inner side on the knob side (z 36.622) | 0.057 (axis 0.078) |
| Barrel to the other side | 0.457 |
| Meter's bezel | 0.053 above the barrel's top and 0.079 to the hinge side of it |

The glove (hand's frame: fingers along -z, palm's middle at the origin), MEASURED: relaxed 0.1189 ahead of the palm's middle, grip only 0.1114, trigger and grip 0.0564; cuff 0.116 behind; relaxed 0.074 thick, grip only 0.096 thick.

### The control (your figures, 560), MEASURED again here

Palm on the grip point, fingers straight at the plate: relaxed 976 of 1,362 points in the plate, deepest 90.9 mm; grip only 763, 83.4 mm; trigger and grip 703, 28.4 mm. The same as yours.

### What clears: the hand held back, fingertips on the plug (offset contact, no change of point or limits)

READ (src/xr/fix.js): the grip closes with the hand within 0.12 m of the night's grip point. So the palm's middle may stand out from the plug.

MEASURED, fingers straight at the plate, thumb up, the palm's middle d out from the grip along the fingers' line (points of the glove in the plate, carcass, leaf or wall):

| d | relaxed | grip only | grip only, along the 12 cm pull |
|---|---|---|---|
| 0 cm | 976 (90.9 mm deep) | 763 (83.4 mm) | 1,641 |
| 6 cm | 407 (30.9 mm) | 98 (23.4 mm) | 108 |
| 8 cm | 169 (10.9 mm) | 38 (3.4 mm) | 0 |
| 9 cm | 72 (0.9 mm) | 0 | 0 |
| 10 cm | 0 | 0 | 0 |
| 12 cm | 0 | 0 | 0 |

So straight on, the glove is clear when the palm's middle is 9.1 to 12.0 cm out from the grip point: a window 2.9 cm deep, at the very edge of fix.grip. At 10 cm the grip-only fingertips are on the plug's front (2 points within 4 mm); at 12 cm they are 9 mm short of it.

MEASURED, the search near the line from the left shoulder at B (588 turns of the hand within about 30 degrees of that line, places 1.5 cm apart inside the 12 cm): **58,331** places and turns with no point of the glove in the plate, the carcass, the open leaf or the wall, relaxed and grip-only, and grip-only along the whole 12 cm pull. By the palm's distance from the grip: 6 cm 263, 8 cm 3,457, 10 cm 27,716, 12 cm 26,895. Of them **1,451** have the glove on the plug (8 points or more within 4 mm) with no point deeper than 3 mm in it. One, for VR's script (`__play.hands.pose` order: x, y, z, ry, rx, rz, index, rest):

- left, 0.433, 1.50, 36.73, 106.7, 3, -60, index 0, rest 1: palm 10.9 cm from the grip, fingers 10.5 degrees off the shoulder's line, 52 points of the glove within 4 mm of the plug, none in a solid. Without the trigger.

A coarser search over every direction (3,168 turns, places 2 cm apart) for a hand coming more from the side: the nearest clear palm is 6 cm from the grip with the fingers no more than 30 degrees off the shoulder's line, 4 cm at 45 degrees (fingers up and across the plug), 2.8 cm at 60 degrees, and on the grip itself only with the wrist bent toward 90 degrees (the hand flat along the plate). So a side approach helps only with a wrist bent further than a natural reach. UNKNOWN in a headset.

### What this means, plainly

- A clean take exists today, with the record's point, 0.12 m grip, 0.03 m slack and the 35-degree door as they are. It is a fingertip hold: the hand stops about 10 cm short of the grip point.
- It is narrow: 2.9 cm deep straight on. A player who pushes the hand further in puts fingertips through the plate. The game does not stop that; it is a matter of the picture only.
- A palm ON the record's point can never be clean: the point is inside the plug.

### What would widen it on real geometry (WORKED OUT, nothing built; each needs your word)

1. The plate set back in the fixture alone (amp_face, plug and socket; not the court's file, not the door, not the grip point, not the travel). Every centimetre the plate goes back adds a centimetre to the window. At 5 cm back the window straight on is 4.1 to 12 cm. Cost: the socket then stands on a neck 5 cm long; how that looks is UNKNOWN until built.
2. The grip point moved out along the plug's own way, to 1 cm in front of the plug's front (x 0.358): window 6.1 to 12 cm. This is "changing the point", so only if you say so.

Not proposed: a longer plug alone (your 560), the trigger, a wider swing.

## Lead 558: can a player at the node find the knob-side step?

MEASURED from the node [0.95, 36.75], standing (eye 1.62 m), door open 35 degrees, against the built triangles:

- Of the inside, nothing: the amplifier's face 0 of 1,436 corners, the plug and its lead 0 of 408, the leaf's back 0 of 406, the carcass's inner side by the plug 0 of 140. So neither the lead nor the socket can be the cue from the node without moving them out of the cupboard.
- What is seen: the leaf's free edge (42 of 42 sample points) and a sliver of the front edge of the carcass side (14 of 84).
- **The step is small.** With the eye moved from the node toward the knob side: at 5 cm the first corners of the plug show (72 of 272; the eye on that side all 272), at 7 cm all 272, and from 10 cm on both eyes see all of it. A lean of the head does it in a headset; on the page a sidestep of 10 cm.
- From A: the face 1,232 of 1,436, plug and lead 372 of 408. From B: 1,114 and 372, and the whole back of the leaf.

A local cue with no call and no light, possible but not built: a brass plate down the leaf's free edge (the lock's own edge plate), in the door's own brass part. It is the one surface of the opening a player at the node sees in full. It marks where the door ends; whether a player reads it as "go round this edge" is UNKNOWN. It would be on the shut door too (seen from the knob side as a 2 cm brass edge), so it changes the closed look slightly and needs the court built again: your ruling, not started.

## Needs a ruling

1. The hand: is the fingertip hold (as measured, nothing changed) enough for VR's live check, or do you want 1 (plate back) or 2 (point out) built for a wider window?
2. The cue: the brass edge plate, or nothing (the 7 cm lean)?

## Open, under my name

As in play-75's mail, and: J9 two-eye counts, parts J9 and pictures (in the chain, next mail); keyhole slot oak-brown while open (ruled fine); a step in shading when the baked door hands over to the body at first motion (to be pictured).
