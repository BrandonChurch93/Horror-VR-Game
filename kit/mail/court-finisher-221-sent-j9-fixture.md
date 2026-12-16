# Play 221 (HIGH): the J9 fixture for Night and VR, isolated, NOT FOR MERGE (lead 566)

Dec 16, 1:07 PM MT. Attached: `play-j9-fixture.bundle` (47,445 B). Labels: MEASURED, READ, STATED, UNKNOWN.

## What it is

Ref `j9-fixture` = 3bc46082: three commits on play-75's tip 05e1a03 (the bundle needs 05e1a03 and nothing else). No build merge and no room fold in it. play-76 will carry the same three commits with build cffd4cd and the H21 fold.

`git fetch play-j9-fixture.bundle j9-fixture:refs/remotes/in/j9-fixture`

21 files: config/showcase.json, data/materials.json, data/props.json, data/rooms.json, data/rooms/sculpture.json, pipeline/blender/loose.py, pipeline/blender/room.py, pipeline/cut.mjs, pipeline/glb.mjs, pipeline/rooms.mjs, public/props/amp_door.glb, amp_face.glb, amp_plug.glb, src/core/loading.js, src/core/pipeline.js, src/world/cut.js, src/world/cut.json, src/world/joined.js, src/world/props.js, src/world/rooms.js, tools/measure.mjs.

Built files, bytes: amp_door.glb 37,436 (sha a1749dab1cbd7568…), amp_plug.glb 15,552 (e22db1f0764fc5db…), amp_face.glb 51,536 (906d55d43cb55d4a…), data/props.json 36,103, data/rooms.json 40,179, data/rooms/sculpture.json 579, src/world/cut.json 1,411. The court's four files are not in it: they hold byte for byte.

## The record (data/rooms.json, the court's entry, `own_things`; the same in data/rooms/sculpture.json)

```
{ "code": "J9", "tell": [0.456, 1.9525, 36.9], "face": [1, 0],
  "move": [
    { "body": "amp_door", "kind": "turn",  "axis": "y", "from": 0, "to": -35.0, "back": false, "grip": [0.028, 1.55, -0.5655] },
    { "body": "amp_plug", "kind": "slide", "axis": "x", "from": 0, "to": 0.12,  "back": false, "grip": [0.178, 1.5, -0.2] } ],
  "startAtFrom": true, "fixture": "amp_face" }
```

## The bodies (data/props.json; each stands once, code J9, room sculpture)

| Body | Placed at (map m) | Its own space | Notes |
|---|---|---|---|
| amp_door | [0.432, 0, 37.1985], turn 0 | about the hinge line (its own y axis through its origin) | 502 triangles, parts leaf and knob; casts shadow |
| amp_plug | [0.15, 0, 36.9] | x out of the wall face, z from the cupboard's middle | 204 triangles; no shadow |
| amp_face | [0.15, 0, 36.9] | the same | 718 triangles; no shadow; never moves |

Points in the map, WORKED OUT from the record and checked on the built files:

- Knob (the door's grip): shut [0.460, 1.55, 36.633]; open 35 degrees [0.7793, 1.55, 36.7513]; 0.566 m from the hinge line.
- Plug (its grip, the barrel's middle): seated [0.328, 1.50, 36.70]; pulled [0.448, 1.50, 36.70].
- Plate x 0.300; socket front 0.308; barrel x 0.308 to 0.348, 0.042 across; shut door's back x 0.410.
- Open leaf on the floor plan: x 0.415 to 0.798, z 36.698 to 37.194.

## What the night has to do for the door to open (READ, src/world/cut.js)

Two states and never a third.

- SHUT: the court's own baked door is drawn, and the three bodies are NOT drawn (they sit on a layer nothing draws), whatever `visible` says. This is the state on Film, on a page with no props, and whenever any line below fails.
- OPEN: the court's door is left out of the picture and of the shadow maps, and the three bodies are drawn. Only while ALL of this holds:
  1. the setting names `cut` (quest and desktop do; film does not);
  2. the three bodies are in the scene's `props` group under the names `amp_door@J9`, `amp_plug@J9`, `amp_face@J9` and all three have `visible` true;
  3. the door body stands away from where it was placed (position or quaternion differ by more than 1e-7). A door posed exactly at `from` is SHUT: the baked door is drawn. So `startAtFrom` gives the original closed look by itself.
  4. the table and the files agree (the court's sha256 and amp_door's against src/world/cut.json); else the cut is refused once on the console and the state is SHUT for good.
- READ on build cffd4cd: src/game has no reader of `fixture` yet, so amp_face is never shown and the cupboard stays shut and still. The night's own door and plug are then posed but not drawn: a hand could move parts no one sees. That ends when the night shows amp_face.

For a test page: `__play.cut.facts()` gives on, open, refused, each part's corners drawn, each body's shown, drawn, home.

## For tools without a night (`--things` of tools/still.mjs and tools/measure.mjs)

- shut: `amp_door@J9=1,amp_plug@J9=1,amp_face@J9=1`
- door open: add `amp_door@J9=at:0.432:0:37.1985:-35`
- plug pulled: add `amp_plug@J9=at:0.27:0:36.9:0`

## Stances and the hand (MEASURED, sent in Play 219 and 220)

- Node [0.95, 36.75] and the map point [0.90, 36.90]: 0 of 272 plug corners seen standing. The eye moved from the node toward the knob side: first corners at 5 cm, all 272 at 7 cm, both eyes all from 10 cm.
- A [0.87, 36.55] and B [0.85, 36.45]: 272 of 272.
- Fingertip pose for the live trial only (lead 566; not an acceptance of contact or comfort): `__play.hands.pose('left', 0.433, 1.50, 36.73, 106.7, 3, -60, 0, 1)`: palm 10.9 cm from the grip, no point of the glove in the plate, carcass, leaf or wall, relaxed and grip-only, and along the 12 cm pull.
- The stationary palm at that offset is VR's negative control (lead 566): the hand is inside fix.grip without moving; the plug must still need the pull.

## Checks

- MEASURED on these files: `COURT HOLD 4 files`; the 35 older props hold byte for byte; `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`.
- MEASURED on fbfe6374 (these commits with build cffd4cd and rooms-b-48): `DETERMINISM PASS`, five Film hashes hold (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520); `SMOKE PASS`.
- NOT yet measured (running): probe, own things, parts J9, the two-eye table, rows by room, gate. First stills on Quest, one eye: shut 54 calls, open 60.
- UNKNOWN: anything on a headset's two-eye camera.

## Known, kept (lead 538, 566)

- The keyhole slot is oak-brown on the open leaf (dark on the shut door).
- The shading steps when the baked door hands over to the body at first motion; before and after pictures come with play-76.
