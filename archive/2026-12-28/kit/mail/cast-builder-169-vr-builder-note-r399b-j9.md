# VR builder: J9 with the court's real door and plug (R399b, R403b)

Written 12:43 PM MT, Dec 16. Answers lead mails 524, 528, 539, 542, 547. Nothing here was run in a browser: Play's bodies are not in any build yet. Labels: READ (from the code), WORKED OUT (arithmetic on Play's note 219 and my table, script out/work/j9/geo.mjs), MEASURED (a file), UNKNOWN.

## What the hand needs from Play's bodies (READ in src/xr/fix.js, adopt())

The hand takes the night's own parts only when ALL of this holds; else my whole row stays (my small door and plug), never a mix.

1. The room's record line for J9 carries `move` with exactly the parts the night poses, in the order door, plug.
2. Each part's body is named `<body>@J9` by the night (amp_door@J9, amp_plug@J9), and its axis is the body's own x, y or z through the body's own origin. `from` and `to` are finite and differ.
3. The door: a `turn` whose grip is at least 0.12 m (`fix.wrist`) from that axis. Play's knob is 0.566 m from the hinge line (WORKED OUT): taken as a handle on an arc of 0.346 m.
4. The plug: a `slide`. On build 8edaeef a slide longer than 0.03 m (`fix.slack`) is NOT taken: the row would stay and my stand-ins would be drawn beside Play's bodies (the false proxy of mail 524). This part is mine. It is WRITTEN (commit b2cfdb5 on a side branch, not delivered, not run): a long slide becomes a handle on its own straight line, same grip (0.12 m), same hold (0.2 m), same slack (0.03 m). No tolerance changes. Per mail 547 the stand-ins go only when both real parts are taken.
5. The grip points are the night's (`grips()`), given in the part's own space at `from`. The hand closes within 0.12 m of that point and stays no more than 0.03 m behind it.

Nothing in the rules, the map or the fallback changes.

## Reach and sight, WORKED OUT on the floor plan

Distances from the body's middle (m). My model reproduces Play's knob and plug points.

| Stance | Knob shut | Knob open | Plug seated | Plug pulled | Nearest of the open leaf |
|---|---|---|---|---|---|
| node 7339 [0.95, 36.75] | 0.504 | 0.171 | 0.624 | 0.504 | 0.183 |
| map point [0.90, 36.90] | 0.515 | 0.192 | 0.606 | 0.494 | 0.214 |
| A [0.87, 36.55] | 0.418 | 0.221 | 0.562 | 0.448 | 0.187 |
| B [0.85, 36.45] | 0.431 | 0.310 | 0.579 | 0.473 | 0.265 |

Straight lines from a shoulder 0.18 m to each side of the middle to the seated plug, against the leaf's own box at 35 degrees:

- node: one side clears by 0.088 m, the other crosses the leaf; the middle line crosses.
- map point: both cross.
- A: one side clears by 0.237 m, the other crosses.
- B: 0.292 m and 0.065 m (0.058 m with the plug pulled). B is the only stance where both clear, and one of them by only about 6 cm.

Sight from the node: none into the cupboard at 35 degrees. The only gap is between the leaf's end and the jamb, and a line through it meets the amplifier's plane outside the carcass (z below 36.59). Swapping hinge and knob does not help: the line then crosses the leaf near its hinge. So a player at the default place opens the door and sees its outer face, 0.18 m from the body's middle at eye height.

Focus at B (READ, src/game/body.js findFocus): B is 0.832 m from the fault's wall point (limit 1.3 m), 0.316 m from node 7339 (limit 3 m, needs the game's own clear line), and looking at the knob or the plug from B faces the wall point well enough (0.72 and 0.99 against the 0.2 needed). The game's own focus decides it live; I do not place it.

## Beyond the shoulder lines: the glove (mail 547)

MEASURED (public/hands/left.glb, open hand, palm's middle at the origin): fingertips 0.123 m ahead, cuff 0.116 m behind, 0.068 m thick, 0.115 m across.

- Plug seated: its grip is 0.028 m in front of the amplifier's face plate and 0.082 m behind the carcass front, 0.10 m from the carcass side. WORKED OUT: an open glove with its palm on that point reaches 0.095 m through the plate. The closed glove: UNKNOWN until measured live.
- Knob: 0.03 m proud of the leaf's face. A palm on that point overlaps the face by about a centimetre (WORKED OUT, open glove).
- The live check counts every drawn point of both gloves against the boxes of amp_door, amp_face and the carcass in every picture, and reports the deepest overlap. A real controller has no shape in the game; what can pass through the door is the glove and the line the hand travels, and both are checked.

What I would ask Play to consider, through you (no numbers guessed; the live measure decides):

- Let the plug's grip stand further out from the plate, so a closed hand is in front of the plate, not in it.
- A side-on cue. From the default place nothing says "step to the side". Something of the plug that shows past the leaf's end from the node (its lead, a lit pilot lamp spilling on the inside of the leaf) would do it. A larger opening does not: 50 degrees puts the leaf's end 0.09 m from the body's middle.

## The shortest live end-to-end check (once the bodies and the night's reader are on one tip)

Fixture: Play's bodies with the court record folded, the night's `startAtFrom` reader, my long-slide commit. One run: `xrfix --only J9`, two nights, then once more with `--light left`. Expected 25 minutes a run.

Night 1 (the default place, then B):
1. At node 7339, as the game puts the body. Assert: prompt and board, real parts taken (`real`, `adopted`), none of mine drawn (`drawn: false`), door shut and plug seated. Picture 1: the default view.
2. Control: trigger held 1 s, a grip closed 0.3 m away: 0 s worked.
3. The knob taken and pulled along its arc. Glove points against the leaf every picture.
4. The grip opened at exactly 1.00 s worked: a true pause. One settling step, then the unheld plug's place against fully seated is read (R403b; 17.14 mm is the WORKED OUT figure from the 8edaeef formula; the door is at its end from 0.875 s). Count unchanged 2 s later.
5. Control at the node: the head-to-plug and both shoulder-to-plug lines cross the leaf (asserted). No plug attempt from here.
6. A deliberate stick sidestep to B and a look: the stick only, no teleport, nothing automatic. Assert the game still has J9 in focus. Picture 2.
7. The hand goes to the plug in small steps along a line that is checked against the leaf, the plate and the carcass at each step. Grip closed within 0.12 m. Pulled 0.12 m.
8. Fixed with exactly 2.0 s worked: eight rule steps with `use`, none while no hand held; door open, plug out; board cleared.

Night 2 (B throughout, parts back at rest: asserted shut and seated at the start):
9. Knob released part way: door stays at the worked-out angle (R391), retaken.
10. Handoff, then the plug released part way through its pull: stays where the count has it, retaken. Reported apart from step 4.
11. Stances A and the map point as adverse controls: lines cross, recorded, no attempt.

Pass lines: one for the fix (night 1), one for release and retake (night 2). The R391 expectation and every tolerance stay as they are.

## UNKNOWN

A door 0.18 m from the face in a headset; a real arm reaching 0.58 m to the plug from B, past a leaf 6 cm from the shoulder line; whether a player finds B without a cue; the closed glove against the plate; the real controller's ring near a real wall.
