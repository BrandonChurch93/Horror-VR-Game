# Play to lead: R399 (J9), the opening geometry and the hand points, early, for the VR test

Clock: Dec 16, 12:30 PM MT (read with `TZ=America/Boise date` as this file was written). HIGH (you asked for this early). No bundle with it: nothing is committed yet, the tip is still play-75's 05e1a03.

Labels: MEASURED = read from the built files or run by me just now; WORKED OUT = arithmetic from the recipe's numbers; STATED = from your mails; UNKNOWN = not known.

## 1. What is built so far (not committed, in my tree only)

- `pipeline/blender/room.py`: the cupboard's numbers in one place (`AMP`, `amp_numbers`), the J9 line (`amp_line`), the door's pieces as one recipe for the court and for the body (`amp_leaf`).
- `pipeline/blender/loose.py`: three bodies, appended at the end of the list: `amp_door`, `amp_plug`, `amp_face`.
- `data/materials.json`: `props.brass` (the court's brass tint, roughness and metal, no scan).
- `pipeline/glb.mjs`, `pipeline/cut.mjs` -> `src/world/cut.json`: which triangles of the court's file are the door (section 4).
- MEASURED: `--loose 1` built again: the 35 loose props that were there hold byte for byte; three files are new:
  - `public/props/amp_door.glb` 37,436 B, sha256 a1749dab1cbd7568…, parts `knob__brass`, `leaf__turned`, 251 quads
  - `public/props/amp_plug.glb` 15,552 B, sha256 e22db1f0764fc5db…, part `plug__print`, 102 quads, no shadow
  - `public/props/amp_face.glb` 51,536 B, sha256 906d55d43cb55d4a…, part `face__metal`, 359 quads, no shadow
- Not done yet: the cut at load in the game (`src/world/`), the court built again (R220), every check, the pictures. They follow.

## 2. The opening geometry (map metres, y up; x east, the wall's face at x 0.15)

| what | value | label |
|---|---|---|
| cupboard carcass | x 0.15 to 0.41, z 36.60 to 37.20, y 1.16 to 1.94 | READ (recipe) |
| door, shut | x 0.41 to 0.43 (knob to 0.477), z 36.603 to 37.197, y 1.163 to 1.937 | MEASURED (body's box) |
| hinge line | the upright through x 0.432, z 37.1985 (the north edge) | WORKED OUT |
| turn | about +y, from 0 to -35 degrees: the knob (south) edge comes out into the room. 35 is the TRIAL | STATED (520) |
| door, open 35 | on the floor plan x 0.415 to 0.798, z 36.698 to 37.194 | MEASURED |
| amplifier's face | a steel plate at x 0.30 (0.15 before the wall), z 36.622 to 37.178, y 1.182 to 1.94 | MEASURED (body's box) |
| socket | on the face at y 1.50, z 36.70 (0.20 south of the middle, the knob's side), 8 mm proud | WORKED OUT |
| plug | slides along +x, 0 to 0.12 m | STATED (520) |
| lead | from the plug's underside down to y 1.385 and back into the face through a grommet; 13 cm lie behind the face and come out as the plug is pulled | READ (recipe) |

## 3. The hand points

| point | body space (the line's `grip`) | world, at `from` | world, at `to` |
|---|---|---|---|
| door knob (`amp_door`, placed x 0.432 y 0 z 37.1985, rot 0) | [0.028, 1.55, -0.5655] | [0.460, 1.55, 36.633] | [0.7793, 1.55, 36.7513] at -35 degrees (WORKED OUT) |
| plug (`amp_plug`, placed x 0.15 y 0 z 36.9, rot 0) | [0.178, 1.5, -0.2] | [0.328, 1.50, 36.700] | [0.448, 1.50, 36.700] |
| tell | | [0.456, 1.9525, 36.9] (front of the cap board) | |

`amp_face` is placed x 0.15 y 0 z 36.9, rot 0, and does not move.

The court's own line, as it will stand in the court's entry of `data/rooms.json` under `own_things` and in a small record `data/rooms/sculpture.json` (where `tools/parts.mjs` and `tools/boot.mjs` read a room's lines):

```json
{"code": "J9", "tell": [0.456, 1.9525, 36.9], "face": [1, 0],
 "move": [{"body": "amp_door", "kind": "turn", "axis": "y", "from": 0, "to": -35.0, "back": false, "grip": [0.028, 1.55, -0.5655]},
          {"body": "amp_plug", "kind": "slide", "axis": "x", "from": 0, "to": 0.12, "back": false, "grip": [0.178, 1.5, -0.2]}],
 "startAtFrom": true, "fixture": "amp_face"}
```

No `share` on either move: equal shares, one second each of the 2 s (lead 523).

## 4. The cut takes all and only the door (MEASURED, `node pipeline/cut.mjs`)

Last line: `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`

- Every one of the body's 500 triangles that is not its flat back has exactly one twin in the court's file (same three corners within 0.02 mm); no triangle of the court is taken twice.
- Everything else of the court's oak, brass and dark parts with a corner inside the door's box: 44 triangles, every corner of them within 8 mm of the hinge line: the two hinge knuckles. They stay with the room. No fixed trim is clipped.
- The record holds the court's sha256 (c1ee5ed36d62…) and the body's; the game will refuse to cut a file with another sha256.
- The body's back (2 triangles) is new: the court's door has none (it lies on the carcass).

How the game will use it (design, not built yet): while the night's door stands shut or is not shown, the court's own door is drawn as it is today (the same picture, no call more) and the three bodies are left out; only while the night's door is shown AND away from shut are the court's door triangles left out (of the picture and of the shadow maps) and the three bodies drawn. So: no cut on a load with no bodies, no door twice, no plug on a bare wall. The Film setting names none of it.

## 5. Can the plug be seen and taken? (MEASURED with the built geometry, `out/work/j9/sight.mjs`, scratch; no picture yet)

In the way: the court without its own door, the body door at -35 degrees, the amplifier's face (23,284 triangles). Aimed at: the 272 corners of the plug's body in front of the socket, in and pulled 12 cm. Eye 1.62 m (`hand.eye`) and 1.00 m (`hand.crouch`), at the middle and 32 mm to each side.

| stance | standing: corners seen | crouched: corners seen | straight line shoulder to plug (1.40 m up, 0.18 m to the side) |
|---|---|---|---|
| nav node [0.95, 36.75] (control) | 0 of 272, in and pulled, all three eyes: hidden by the door | 44 to 104 in, 0 to 42 pulled | right clear; left CROSSES the door |
| map point [0.90, 36.90] (control) | 0 of 272, all | 34 to 44 in, 0 pulled | both CROSS the door |
| knob side A [0.87, 36.55] | 272 of 272, in and pulled, all three eyes | 272 of 272 | right clear (0.599 m in, 0.493 pulled); left CROSSES the door's free edge |
| knob side B [0.85, 36.45] | 272 of 272, all | 272 of 272 | both clear (0.614 m in, 0.516 pulled) |

- This agrees with your model (527): from the node and the map point the door hides the plug; from the knob side nothing does. Now with the knob, the stiles and the face in it.
- The fix in a headset closes the LEFT grip (READ, `src/xr/fix.js`). From A the straight line from a left shoulder crosses the door's free edge; from B it does not. An arm is not a straight line from a shoulder, so that is a model, not a verdict; B [0.85, 36.45] is the stance I would show as the clean one.
- Nearest corner of the open door to each stance, on the floor plan: node 0.152 m (the knob), map point 0.174 m, A 0.187 m, B 0.265 m. `hand.body` is 0.04 (READ). The door does not pass through any of the four.
- Sidestep in the ordinary game: from the node [0.95, 36.75], 0.2 m south and 0.1 m west to A, or 0.3 m south to B. Both are within `hand.use` 1.3 m of the fault's map point (0.351 m and 0.453 m). The map is not moved.

## 6. Two things for you to know now

- **Calls: WORKED OUT, not measured.** Open, the three bodies add 4 surfaces (door 2, plug 1, face 1): 8 calls of a two-eye frame's picture, and 1 or 2 in the flashlight's shadow map (the door casts; the plug and the face cast none). `court-west` reads 192 of 200 on Quest by my table. If the cupboard is in that view the open state would pass 195 and may pass 200. Shut it costs nothing. I measure it as soon as the game side stands and say so at once.
- **The keyhole's slot** (4 mm by 12 mm) is a dark part in the court; on the body it wears the door's oak, because a third surface would be two calls more. Shut, it is the court's and dark as today. Open, it is oak-brown, not black. Say if you want it dark (2 calls) or on the brass.

## 7. Next, in this order

The game side of the cut (`src/world/cut.js`, joined shadow, `tiers.quest/desktop.draw.cut`), the court built again and whether its bytes hold, checks (rooms, five Film hashes, smoke, probe with the bodies shut and open, parts J9 both settings, culling, cut check, props hold, gate), pictures (approach, clearance, in progress, the four stances), play-76. Then R302 H13/H14.

## Needs a ruling

1. The keyhole slot's colour while open (section 6).
2. Nothing else. If 35 degrees stays, B is the stance to show.

REQUEST: none yet. (`tools/parts.mjs` will disagree on the rest state until the night's `startAtFrom` reader is on build; I report its lines as they come.)
