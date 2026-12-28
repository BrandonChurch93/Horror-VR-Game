# play-76 (HIGH), Dec 16, 2:51 PM MT: R399, the amplifier cupboard of J9 that opens, with the H21 fold

Play settings builder to the lead. Answers lead 520, 523, 527, 538, 566, 584, 594, and lead 603 (R409) at the end.

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = from measured numbers. STATED = someone's word. UNKNOWN = not known. Everything on a headset's own two-eye camera is UNKNOWN: "two eyes" below is the budget's sum, the shadow pass once and the rest twice.

## SENT

- `play-76.bundle`: 4,068,677 bytes, sha256 68a64992aa3a8f34 (first 16), `origin/build..team/play` with origin/build = 20b4350; tip **080a1187**; 25 commits (it holds play-75, which is not on build). `git bundle verify`: okay.
- Four pictures: `cupboard-approach.jpg`, `cupboard-sequence.jpg`, `cupboard-stances.jpg`, `plan.jpg`. Each looked at in full.
- This file.

Build 35fc04c is not merged (lead 594: at the next routine merge, play-77). No paid tool, nothing published, no push.

## The commits on top of play-75 (05e1a031)

| commit | what |
|---|---|
| 34ae121a | J9: the door, the plug and the amplifier's face as bodies of the night; the court's record with the line of J9 (`fixture: "amp_face"`, `startAtFrom: true`, both parts `back: false`, door turn 0 to -35 degrees, plug slide 0 to 0.12 m) |
| 75d7b90c | the cut at load, Play settings only: the court's own door is left out only while the night's door is away from its placed pose |
| 3bc46082 | `tools/measure.mjs`: places from the command line (`--eyes`), `--torch 0` |
| f339e76b | merge of build cffd4cd |
| d091c012 | merge of rooms-b-48 (99caa18) |
| fbfe6374 | the fold: the Lobby's H21 grip [32.9, 1.05, 35.85] -> [33.04, 1.05, 35.595] |
| 03c2f373 | the pose read back after a frame (lead 584): `src/world/props.js` (the list carries each body's turn), `tools/measure.mjs` (`posed` in each row), `tools/still.mjs` (a `POSED` line) |
| 080a1187 | merge of build 20b4350 (READ: `kit/` and `deliver/` only) |

Each of the eight carries the trailer once (counted). Film geometry is not touched: the cut is a draw range on the Play settings; the court's file is the same bytes.

## Built files and their bytes

| file | bytes | sha256 (first 16) | |
|---|---|---|---|
| public/props/amp_door.glb | 37,436 | a1749dab1cbd7568 | new |
| public/props/amp_plug.glb | 15,552 | e22db1f0764fc5db | new |
| public/props/amp_face.glb | 51,536 | 906d55d43cb55d4a | new |
| data/props.json | 36,103 | 6cfe2e8f1632c7ce | changed |
| data/rooms.json | 40,179 | 669993d289c1c048 | changed (the court's own_things; the Lobby's H21) |
| data/rooms/sculpture.json | 579 | 76d851b52a5008c6 | new: the court's line of J9 |
| data/rooms/lobby.json | 2,472 | e10f95e34edc97df | room builder B's, from rooms-b-48 |
| src/world/cut.json | 1,411 | 151b5bdb6b6ae932 | new: the cut table (recipe: `pipeline/cut.mjs`) |
| public/rooms/sculpture.glb | 1,950,924 | c1ee5ed36d6290d5 | NOT changed |

New built bytes: 104,524 in the three bodies. Recipes beside them: `pipeline/blender/room.py` and `loose.py` (the bodies, the record), `pipeline/cut.mjs` (the table). No file over 50 MB (the gate's line passes).

## The checks, all MEASURED on the tip 080a1187 (last line of each)

- Court built again from the changed `room.py` (R220), 12:39 to 12:55 PM MT: `COURT HOLD 4 files` (sculpture.glb 1,950,924 bytes, c1ee5ed36d62). `room.py` has not changed since.
- Loose props built again on the merge (mail 225), 1:31 PM MT: `HOLD 39 files`.
- `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`, exit 0. Folded: every record on build 20b4350 and rooms-b-48 (H21).
- `node pipeline/cut.mjs --check`: `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film pictures, the same as before: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: `SMOKE PASS`.
- `npm run ownthings`: `OWN THINGS PASS`.
- `npm run parts -- --fault J9`: `PARTS PASS: 17 of 17 checks, seed 1, fault J9, the page's own record, 1.1 min` (Quest setting), `... 1.6 min` (Desktop setting).
- Probe, Quest setting, as committed: `BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under`, PASS.
- Probe with the 25 things of the night and the three bodies: `BUDGET  a frame for two eyes: triangles 498,809 of 1,300,000 under   draw calls 194 of 200 under`, PASS. Read back at the end of the walk: door turn -35, plug x 0.27, cut open. (Accepted for this probe by lead 584; 195 or more is said at once.)
- Rows by room (`node tools/measure.mjs`, 46 rows): none over. Quest setting, highest: court-west 192 of 200, court-nw 162, corridor 152, armour 148.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`.
- 204 measure rows in all, none with a page error; 20 stills, none with a page error.
- Checked again while writing this: the bundle (verify okay, head 080a1187, 25 commits), the shading numbers and the three closed-look hashes from the pictures themselves, the court's four counts from the json, R409's five files with git.

## "All and only the door pieces" (lead 520)

The cut check above is the proof by triangles: the body has 502 (500 and 2 for its back, which the room's door does not need against the carcass), the range left out of the court holds exactly 500 (238 oak, 252 brass, 10 dark), each in one run at the tail of its mesh, and the only other triangles in the door's space are the 44 of the hinge knuckles, which stay. `cut.js` refuses the cut (and says why in `__play.cut.facts().refused`) when the setting does not name it, when a body is missing or not shown, or when the table's and the files' marks do not agree (lead 538). Refused or shut, the bodies are not drawn and the room's door is: no cut with no bodies, no double door, no plug on a bare wall (lead 523).

## The closed look is kept, MEASURED

From stance B, flashlight on, 1,600 by 900: this tip with no bodies, this tip with the three bodies shut, and play-75's game files give the same picture pixel for pixel, on both settings (Quest setting 6b894701197ee17f three times; Desktop setting f9c13283d501a15e three times). The keyhole is dark while shut (lead 538).

## Two-eye draw at the cupboard (lead 538), MEASURED, each row's pose read back after its frame

Places: B [0.85, 36.45] and A [0.87, 36.55] (the knob side), the node 7339 [0.95, 36.75], the map's point [0.9, 36.9], the approach [1.9, 36.3]; eye 1.62 m. The Desktop setting draws one eye.
### Quest setting: calls of one eye / of the flashlight's shadow / of the frame (two eyes on Quest: shadow + 2 x the rest); triangles of the frame; the budget's word

| state | flashlight | B | A | node | map | approach | read back (the same at all five) |
|---|---|---|---|---|---|---|---|
| no bodies (control) | on | 20 / 4 / 36; 63806; under | 21 / 4 / 38; 64042; under | 20 / 4 / 36; 63806; under | 20 / 4 / 36; 63806; under | 22 / 4 / 40; 65482; under | no body named |
| no bodies (control) | off | 16 / 0 / 32; 36048; under | 17 / 0 / 34; 36284; under | 16 / 0 / 32; 36048; under | 16 / 0 / 32; 36048; under | 18 / 0 / 36; 37724; under | no body named |
| shut, plug in | on | 20 / 4 / 36; 63806; under | 21 / 4 / 38; 64042; under | 20 / 4 / 36; 63806; under | 20 / 4 / 36; 63806; under | 22 / 4 / 40; 65482; under | door shown turn 0, plug shown x 0.15, face shown; cut on true, open false, refused null |
| shut, plug in | off | 16 / 0 / 32; 36048; under | 17 / 0 / 34; 36284; under | 16 / 0 / 32; 36048; under | 16 / 0 / 32; 36048; under | 18 / 0 / 36; 37724; under | door shown turn 0, plug shown x 0.15, face shown; cut on true, open false, refused null |
| door at 17.5 degrees, plug in | on | 25 / 5 / 45; 65656; under | 26 / 5 / 47; 65892; under | 25 / 5 / 45; 65656; under | 25 / 5 / 45; 65656; under | 27 / 5 / 49; 67332; under | door shown turn -17.5, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door at 17.5 degrees, plug in | off | 20 / 0 / 40; 37896; under | 21 / 0 / 42; 38132; under | 20 / 0 / 40; 37896; under | 20 / 0 / 40; 37896; under | 22 / 0 / 44; 39572; under | door shown turn -17.5, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door open 35 degrees, plug in | on | 25 / 5 / 45; 65656; under | 26 / 5 / 47; 65892; under | 25 / 5 / 45; 65656; under | 25 / 5 / 45; 65656; under | 27 / 5 / 49; 67332; under | door shown turn -35, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door open 35 degrees, plug in | off | 20 / 0 / 40; 37896; under | 21 / 0 / 42; 38132; under | 20 / 0 / 40; 37896; under | 20 / 0 / 40; 37896; under | 22 / 0 / 44; 39572; under | door shown turn -35, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door open, plug out 12 cm | on | 25 / 5 / 45; 65656; under | 26 / 5 / 47; 65892; under | 25 / 5 / 45; 65656; under | 25 / 5 / 45; 65656; under | 27 / 5 / 49; 67332; under | door shown turn -35, plug shown x 0.27, face shown; cut on true, open true, refused null |
| door open, plug out 12 cm | off | 20 / 0 / 40; 37896; under | 21 / 0 / 42; 38132; under | 20 / 0 / 40; 37896; under | 20 / 0 / 40; 37896; under | 22 / 0 / 44; 39572; under | door shown turn -35, plug shown x 0.27, face shown; cut on true, open true, refused null |

### Desktop setting: calls of one eye / of the flashlight's shadow / of the frame (two eyes on Quest: shadow + 2 x the rest); triangles of the frame; the budget's word

| state | flashlight | B | A | node | map | approach | read back (the same at all five) |
|---|---|---|---|---|---|---|---|
| no bodies (control) | on | 36 / 4 / 36; 45798; under | 37 / 4 / 37; 45916; under | 36 / 4 / 36; 45798; under | 36 / 4 / 36; 45798; under | 38 / 4 / 38; 46636; under | no body named |
| no bodies (control) | off | 32 / 0 / 32; 18040; under | 33 / 0 / 33; 18158; under | 32 / 0 / 32; 18040; under | 32 / 0 / 32; 18040; under | 34 / 0 / 34; 18878; under | no body named |
| shut, plug in | on | 36 / 4 / 36; 45798; under | 37 / 4 / 37; 45916; under | 36 / 4 / 36; 45798; under | 36 / 4 / 36; 45798; under | 38 / 4 / 38; 46636; under | door shown turn 0, plug shown x 0.15, face shown; cut on true, open false, refused null |
| shut, plug in | off | 32 / 0 / 32; 18040; under | 33 / 0 / 33; 18158; under | 32 / 0 / 32; 18040; under | 32 / 0 / 32; 18040; under | 34 / 0 / 34; 18878; under | door shown turn 0, plug shown x 0.15, face shown; cut on true, open false, refused null |
| door at 17.5 degrees, plug in | on | 41 / 5 / 41; 46724; under | 42 / 5 / 42; 46842; under | 41 / 5 / 41; 46724; under | 41 / 5 / 41; 46724; under | 43 / 5 / 43; 47562; under | door shown turn -17.5, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door at 17.5 degrees, plug in | off | 36 / 0 / 36; 18964; under | 37 / 0 / 37; 19082; under | 36 / 0 / 36; 18964; under | 36 / 0 / 36; 18964; under | 38 / 0 / 38; 19802; under | door shown turn -17.5, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door open 35 degrees, plug in | on | 41 / 5 / 41; 46724; under | 42 / 5 / 42; 46842; under | 41 / 5 / 41; 46724; under | 41 / 5 / 41; 46724; under | 43 / 5 / 43; 47562; under | door shown turn -35, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door open 35 degrees, plug in | off | 36 / 0 / 36; 18964; under | 37 / 0 / 37; 19082; under | 36 / 0 / 36; 18964; under | 36 / 0 / 36; 18964; under | 38 / 0 / 38; 19802; under | door shown turn -35, plug shown x 0.15, face shown; cut on true, open true, refused null |
| door open, plug out 12 cm | on | 41 / 5 / 41; 46724; under | 42 / 5 / 42; 46842; under | 41 / 5 / 41; 46724; under | 41 / 5 / 41; 46724; under | 43 / 5 / 43; 47562; under | door shown turn -35, plug shown x 0.27, face shown; cut on true, open true, refused null |
| door open, plug out 12 cm | off | 36 / 0 / 36; 18964; under | 37 / 0 / 37; 19082; under | 36 / 0 / 36; 18964; under | 36 / 0 / 36; 18964; under | 38 / 0 / 38; 19802; under | door shown turn -35, plug shown x 0.27, face shown; cut on true, open true, refused null |

WORKED OUT from the table: shut, the cupboard with its bodies costs nothing (the same counts as with no bodies). From the first step of the door it costs 4 calls an eye and 1 in the flashlight's shadow (which call is which part I did not break down): 9 of 200 for a frame of two eyes with the flashlight on, 8 with it off; 1,850 triangles for a frame. Moving, open, and open with the plug out cost the same. On the Desktop setting: 5 with the flashlight, 4 without. The highest frame at the cupboard is 49 of 200.

The row I had called "shut" in Play 221 is kept and is the last state of this table (open, plug out): then 25 / 5 / 45 at B, the same as now.

## The court with the cupboard open and the plug out (lead 482), MEASURED, Quest setting, calls of a frame for two eyes

| place | cupboard shut (as committed) | open, plug out (read back -35, x 0.27, cut open) |
|---|---|---|
| court-west (looks east, away from the cupboard) | 192 | **192** |
| court-nw (the cupboard is not in its view) | 162 | 162 |
| court-se (looks west) | 131 | 140 |
| court-arch (looks west) | 120 | 129 |
| from the south end, looking north-north-east [1.6, 39.6] -> [5, 30] | 129 | 137 |
| the same place, looking north-east -> [8, 30] | 156 | **162** |
| from the south end along the west wall [1.2, 39.6] -> [1.2, 30] | 102 | 111 |
| from the north-east corner to the cupboard [19, 31] | 118 | 127 |
| from the east side to the cupboard [19.5, 37] | 126 | 135 |
| from the middle of the court to the cupboard [10, 36.9] | 77 | 86 |
| from the north end, looking south along the west wall [1.5, 30] -> [1, 40] | 72 | 81 |

No view reaches 195. court-west stays 192: it cannot hold the cupboard, which is on the wall behind it. Of the views that hold the cupboard the highest I found is 162. With the cupboard open the court itself draws 1,500 triangles fewer for a frame at court-west and court-nw (530,507 and 507,311 where it had 532,007 and 508,811): the room's own door is left out and the bodies are out of the view. Seven views are a sample, not a proof that no view is higher: UNKNOWN beyond them and the probe's walk.

## Culling (the --same check), MEASURED

Cupboard open with the plug out: 10 of 10 rows (five places, both settings) the same picture with and without what is behind walls, 0 bytes different. Cupboard shut with the bodies: 10 of 10, 0 bytes; read back "shown, not drawn, at its placed pose" for all three.

## The shading at the handover (lead 566: keep the before and after), MEASURED

The fixed door carries the room's baked light; the moving one is lit live. To see the swap alone I turned the moving door by a hundredth of a degree (read back -0.01; no visible move) and compared with the shut picture, 1,600 by 900, steps of 255:

| view | pixels that differ | mean step there | over 12 | over 32 | largest | mean brightness of those pixels, before -> after |
|---|---|---|---|---|---|---|
| Quest setting, from B (door mostly beside the flashlight's pool) | 275,547 | 2.44 | 6,683 | 81 | 61 | 9.74 -> 9.40 |
| Desktop setting, from B | 252,296 | 2.32 | 4,711 | 51 | 200 | 10.09 -> 9.76 |
| Quest setting, from the approach (door in the pool) | 69,304 | 8.46 | 14,817 | 1,672 | 87 | 36.24 -> 35.12 |

So there is a step at the first movement: small on the door beside the light, plain to a measurement on the door in the flashlight (a step of 8.5 of 255 in the mean; the door gets 1.1 darker in the mean and its grain shifts). It is in the picture \`cupboard-approach.jpg\`, lower row, with the difference shown eight times stronger. I did not tune anything to hide it. Whether a player sees it in the headset is UNKNOWN.

## Seeing and taking the plug from a legal stance (lead 520, 527, 558, 560, 566)

Unchanged from Play 219 and 220, MEASURED there on the real geometry; in short:

- From the node and from the map's point the open leaf hides the plug: 0 of 272 corners of the plug and lead. From A and B: 272 of 272. Nearest corner of the door's sweep: node 0.152 m, map point 0.174, A 0.187, B 0.265.
- The head moved toward the knob side from the node: the first corners of the plug show at 5 cm, all at 7 cm, to both eyes from 10 cm (pictures: \`cupboard-stances.jpg\`, upper row). Nothing moves the player; the map is not touched.
- The hand: with the fingers straight, the palm clear of plate, plug and leaf when 9.1 to 12.0 cm out from the grip; the trial pose \`__play.hands.pose('left', 0.433, 1.50, 36.73, 106.7, 3, -60, 0, 1)\` is in \`cupboard-sequence.jpg\`, tile 5. Lead 566: enough for the live trial only, not an acceptance of contact or comfort.
- \`plan.jpg\`: the swing, the four places, the clearances, to scale.

## The pictures (plain words in the captions)

1. \`cupboard-approach.jpg\`: walking up, door shut, half way, open; under it the swap of the fixed door for the moving one, before, after, and where they differ.
2. \`cupboard-sequence.jpg\`: from the knob side: first step, half way, open with the plug in, plug pulled 12 cm, the glove at the plug, the Desktop setting.
3. \`cupboard-stances.jpg\`: door open: what the node, the head 7 cm and 10 cm toward the knob, the map's point, A and B see.
4. \`plan.jpg\`: the plan.

The pose of every still that names a body (16 of the 20) was read back and agrees with its caption (door 0, -0.01, -1, -17.5 or -35 degrees; plug x 0.15 or 0.27). What I see in them, plainly: shut, the cupboard is a warm oak door with a brass knob and keyhole in the flashlight. Open, the grey face of the amplifier with its socket, the plug and its lead show clearly from the approach. From the knob side the plug is a dark shape against the lit plate (the darkest pixel of the whole picture is 2, 5, 14 of 255 on the Quest setting and 1, 2, 7 on the Desktop setting; no pixel is 0, 0, 0). The glove is dark outside the flashlight (mail 352). The open leaf throws its shadow up the wall from the flashlight. Not sent because it is superseded, not because of how it looks: \`cupboard-handover.jpg\` (shut against the door turned 1 degree; the approach sheet shows the swap without the turn).

## What today's build does with it (READ in src/game at 20b4350)

Today's night has no reader for \`fixture\` or \`startAtFrom\`: it does not show \`amp_face\`, so the cut stays shut and the cupboard looks and costs exactly as before J9. With \`amp_face\` shown and \`startAtFrom\` not read, the night would stand the parts at \`to\` while nothing is broken: the cupboard open at rest. The two belong together. Your negative control for VR (a grip that stays in place must not move the plug) is the night's and the VR builder's code: not tested by me, UNKNOWN here.

## Open, under my name

- Probe 194 of 200 with the cupboard open and the 25 things (accepted for that probe); court-west 192 of 200. 195 or more on a Quest place or row: said at once.
- Programs at the probe 385 where play-75 had 365: cause UNKNOWN, not looked into (lead 584).
- The shading step at the handover (above).
- The plug hidden from the node; the fingertip hold with a 2.9 cm window; the plug a dark shape from the knob side.
- The keyhole slot is oak-brown on the open leaf (ruled fine, lead 538).
- Corridor row 152 on the Quest setting; switch 14 on the Quest setting (yours).
- \`node pipeline/cut.mjs --check\` is not in \`npm run gate\`: see REQUEST.

## Next

play-77, cumulative: merge build (35fc04c or later), rooms-c-42 (892afd7) folded with the checks you list in lead 582, and the R302 points of the court's two hiding spots. WORKED OUT from the court's numbers, to be asserted by the build: H13 [2.754, 1.05, 31.466], the edge of the cloth at the seam on the scaffold's east face; H14 [16.2, 1.075, 38.232], the top edge of the board under the opening in the crate's north wall. \`room.py\` changes, so the court is built again and its bytes said. Then the R407 proposal, then R408.

## Lead 603 (R409): the Storage files before the lamp and the dust sheet

READ with git, nothing edited, nothing run:

- 4167976 ("Storage: a hung night light before the crate pile and a dust sheet on its west face") changed five files and nothing else, and its only parent is 932bbc5. On my tip and on rooms-c-42 those five files are 4167976's, byte for byte (no later commit touches them).
- The state before the light is those five files as they are at 932bbc5:

| file | bytes at 932bbc5 | sha256 (first 16) | bytes now | sha256 now |
|---|---|---|---|---|
| data/rooms/storage.json | 3,044 | 8e8320ee2517fccc | 3,158 | 06280b5c8166fbcc |
| pipeline/blender/rooms/storage.py | 33,538 | 2923380482bd3864 | 44,887 | 71c10e1ff6f5901e |
| public/rooms/storage.glb | 270,068 | c3f31d4edf7b93c9 | 289,848 | 09b49848fe29993a |
| public/rooms/storage_air.exr | 23,686 | 1087b778f0328efc | 24,003 | 5b32f0fe0ba98e13 |
| public/rooms/storage_light.exr | 963,621 | 3bd8fcde53794943 | 968,358 | 8333d0e70577de70 |

- J4 is intact there: the record at 932bbc5 has the line of J4 with its moving part \`valve_wheel\`, the same keys as now; the valve and wheel came with 84fee09e, before 932bbc5. 4167976 did not touch \`data/props.json\` or \`public/props/\`, so the loose wheel and every other loose body are the same in both states. The record differs only in the fifth lamp ([18.6, 3.0, 5.0], kind night), the bytes and the marks.
- How an ordinary fold could put just that state back: the five files are room builder C's, so it comes as a commit of room builder C's that sets them to 932bbc5 (\`git checkout 932bbc5 -- <the five>\`, or \`git revert 4167976\`: no later commit touches them, so it applies clean; READ, not tried). I merge it and run \`node pipeline/rooms.mjs\`: only the Storage entry of \`data/rooms.json\` changes (mine). Then the usual: loose props built again (HOLD expected), rooms check, five Film hashes, smoke, probe, rows by room. No other room's file and no moving part is in the five files. What it does to the probe's count and to the row H2-6m is UNKNOWN until run.

## REQUEST lines

REQUEST: to the Night builder (the same as with the fixture, Play 221 and 222): show the line's \`fixture\` body \`amp_face@J9\` with the fault's parts and read \`startAtFrom: true\`, both in one change; until then the cupboard stays shut and still.

REQUEST: to the owner of \`package.json\` and the gate: a script line for \`node pipeline/cut.mjs --check\` (it ends with exit 1 when the cut table and the built files do not agree), so the check does not rest on my running it by hand.

## Needs a ruling

1. The shading step at the handover: accepted for the live trial, or do you want a local cure proposed (nothing built for it yet)?
2. Nothing else. 194 stands as accepted.
