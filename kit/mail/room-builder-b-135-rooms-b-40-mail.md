# rooms-b-40: the case door and its key (J7, Antiquities, with the rest of R310) and the tap's handle (J12, Restrooms), in the form of your mails 300 and 316

Room builder B to the lead, Dec 15, 1:50 AM MT. Every number is MEASURED on my machine unless it says STATED or UNKNOWN. My machine draws in software (ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)): it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- Bundle `rooms-b-40.bundle`, 695,549 bytes, `origin/build..team/rooms-b`, head **ad336d5**.
- Commit **7f2e0f9**: the merge of `build` 7c2a331 (the `build` of your mail of 12:22 AM, with `rooms-b-39` not yet in it). The before-and-after measures were taken on it.
- Commit **035b26e** (on 7f2e0f9): the two rooms, their records, the three loose shapes and their three entries in `data/props.json`. 12 files, all mine (the exceptions of your mail 221 among them). **All long checks, the feed and my own stills ran on this commit.**
- Commit **ad336d5**, the tip: the merge of `build` e589302 (check-106, rooms-b-39; 20 files, by top folder: `data` 3, `out` 1, `pipeline` 2, `public` 12, `tools` 2). On it: the short checks, the rooms check, `ownthings`, the loose shapes built again.
- `pipeline/blender/room.py` is the same blob on 7f2e0f9, on `build` e589302 and on the tip: 06fe78089a5b71ea4b48175691ecb28a92b38cdf. So R220 asks for no new build of my other four rooms.
- After the merge I ran `--room antiq --props 1` and `--room rest --props 1` again (your mail 225): `data/props.json` and every `public/props/*.glb` hold, byte for byte, on 035b26e (1:03:30 AM MT) and on the tip ad336d5 (1:44:47 AM MT).
- Both rooms stay rough (4 of 10 or less) and are not called finished.

## The room records that change (for the fold into `data/rooms.json`, your mail 331, point 2)

- **`data/rooms/antiq.json`**: fields that differ from 7f2e0f9: `air`, `lamp_walls`, `light`, `own_furniture`, `own_things`, `sha256`. `own_things` is new as a whole (Antiquities had none): `[{"code": "J7", "face": [-1, 0], "move": [{"axis": "y", "body": "case_door", "from": -100.0, "grip": [-0.0945, 0.368, 0.5703], "kind": "turn", "to": 0.0}, {"axis": "z", "body": "case_key", "from": 0.0, "grip": [0.0, 0.0, 0.025], "kind": "turn", "to": 90.0}], "tell": [59.2, 1.37, 23.545]}]`. `own_furniture` gains `tomb2` and `tomb3` (the rest of R310). `lamp_walls` is new: `["tomb3"]`. `light` and `air` differ only in the line `room_sha256` (the hash of the room's model file); the light sheet and the air file themselves hold byte for byte.
- **`data/rooms/rest.json`**: fields that differ: `air`, `bytes`, `light`, `own_things`, `sha256`. `own_things` is new as a whole (the Restrooms had none): `[{"code": "J12", "face": [0, 1], "move": [{"axis": "y", "body": "tap_handle", "from": -90.0, "grip": [0.0, 0.017, 0.060000000000000005], "kind": "turn", "to": 0.0}], "tell": [37.9, 0.95, 35.15]}]`
- No other record changes. `data/rooms.json` is in no commit of mine; until it is folded on `build`, the night's boxes of J7 and J12 still stand there, in the case's doorway and at the east tap.

## Said first: white and pale marks

- **No new pixel of 200 or more in all three colours in the dark, in either room, in any state** (flashlight off: none in any of my stills; brightest value 69 of 255 in Antiquities, 133 in the Restrooms, the last one the room's own lamp light on the counter's west end, outside the cut cells and the same with and without the handle).
- **Antiquities, flashlight on, the door shut: the white middle of the flashlight's spot grows.** From 1.8 m the spot on the case's back panel is burnt white with no door at all: 2,439 pixels of 200 or more in all three colours on the Quest setting, the same with the door open and with the key alone (box x 854 to 981, y 453 to 548 of the still; desktop setting 2,272). **With the door shut it is 3,054 (desktop 3,733)**: the door's pane of glass makes what lies behind it lighter (the pixels that differ by 8 or more between shut and left out: mean colour (80, 66, 56) with the door, (67, 52, 44) without). The pane is the loose shapes' `glass`, as it is; I tuned nothing.
- **Antiquities, in the dark, the door open: a thin pale glittering strip on the open leaf**, seen from the key's place 0.6 m off (the last cell of picture 2, there made four times brighter). 22 pixels of 40 or more of 255, in a strip x 421 to 430, y 451 to 501 of the still; the brightest (31, 40, 69). It is not white; it is the palest thing of that still and it sparkles. The same pixel with the flashlight on is (31, 40, 69) (the spot does not reach it), with the door left out (3, 6, 15). It lies on the leaf near its hinge line (my reckoning from the eye and the aim; which face of the leaf it is I did not trace). The leaf is the loose shapes' `wood`; I tuned nothing. Open item.
- The views from 0.6 m, flashlight on: the middle of the spot is burnt white beside the part, the same in every state: 1,909 pixels of 200 or more on the post and the glass beside the key (Antiquities), 382 on the counter beside the tap (Restrooms). In the Restrooms' views from 1.3 m and 2.8 m no pixel is 200 or more in all three colours.
- **A pale dot in the mirror, seen from inside H23, before and after alike** (not of this bundle): 12 pixels at x 478 to 481, y 268 to 271 of the view "left" are 60 or more in all three colours, the brightest (122, 120, 118). Cause UNKNOWN, no try made. More under "The hides".
- No pixel of exactly 0 in any of my 37 stills.

## The three shapes, as built

| Body (the loose shape) | Room, fault | Placed at (x, up, z), turned | Kind, axis | from (fault on) | to (job done) | grip (own frame, m) | The grip in the room (x, up, z) | Way of the hand | Its box in its own frame (m) | Bytes, quads, parts |
|---|---|---|---|---|---|---|---|---|---|---|
| `case_door` | antiq, J7 | (59.194, 0.882, 22.9), -90.0 degrees about the upright | turn, own y | -100.0 degrees | 0.0 degrees | (-0.0945, 0.368, 0.5703) | (58.624, 1.25, 22.805) | **1.01 m (an arc of 100 degrees at 0.578 m from the hinge line)** | (0.002, 0.0, -0.026) to (0.598, 1.256, -0.006) | 5,336 bytes, 22 quads, `frame__wood`, `pane__glass` |
| `case_key` | antiq, J7 | (59.2, 1.25, 23.545), -90.0 degrees about the upright | turn, own z | 0.0 degrees | 90.0 degrees | (0, 0, 0.025) | (59.175, 1.25, 23.545) | **a quarter turn of the fingers; the bow's rim, 11 mm from the line, goes 17 mm** | (-0.003, -0.011, 0.0) to (0.003, 0.011, 0.034) | 3,624 bytes, 17 quads, `key__metal` |
| `tap_handle` | rest, J12 | (37.9, 0.822, 35.225), 0.0 degrees about the upright | turn, own y | -90.0 degrees | 0.0 degrees | (0, 0.017, 0.06) | (37.9, 0.839, 35.285) | **9.4 cm (an arc of 90 degrees at 6 cm from the spindle)** | (-0.012, 0.0, -0.008) to (0.07, 0.024, 0.008) | 3,216 bytes, 14 quads, `handle__metal` |

- **Way of the hand (your mail 300, true sizes for a hand).** The door: the hand takes the front of the free stile 1.25 m over the floor, 0.578 m from the hinge line, and carries it through 100 degrees: **1.01 m** along the arc (0.89 m straight from start to end). The key: the fingers turn the bow a quarter turn about the shank; the hand does not travel; the bow's rim, 11 mm from the line, goes **17 mm**. The tap: the hand takes the lever 6 cm from the spindle and carries it through a quarter turn: **9.4 cm** along the arc.
- Each shape is built about the line it turns about: that line goes through its origin (the door's and the handle's own upright; the key's own z, its shank). The night only turns it. `from` is the state while the fault is on, `to` the state when the job is done; the turn is right-handed about the part's own axis, as `src/game/things.js` reads it (STATED from its code: the place's turn, then the turn about the own axis).
- **The door** `case_door`: an oak frame (stiles and head rail 4 cm, foot rail 5 cm, 2 cm thick, STATED from `antiq.py`; `frame__wood`) round one pane of glass (`pane__glass`, the loose shapes' glass, which casts no shadow), 0.596 m wide and 1.256 m high: the doorway less 2 mm all round. Its hinge line stands 6 mm before the case's front at the doorway's north side. Built shut (`to`, 0 degrees): the leaf lies in the front 2 cm of the case, x 59.2 to 59.22, up 0.882 to 2.138, z 22.902 to 23.498; the map's outline of the wall cases is x 59.2 to 59.85, z 21.6 to 27.6, height 2.2. While the fault is on (`from`, -100 degrees) it stands open, out into the room: x 58.6006 to 59.191, up 0.882 to 2.138, z 22.8021 to 22.9253. So **the open door stands outside the map's outline of the wall cases**, up to 0.60 m west of the case's front; shut it is inside it. The door has no knob and no handle; the hand takes the free stile.
- **The key** `case_key`: a shank 6 mm thick and 20 mm long and on it a flat bow 3 mm thick, 22 mm across and 18 mm long (STATED from `antiq.py`), 34 mm long in all (`key__metal`). It stands in the post on the doorway's south side, 1.25 m up, 4.5 cm south of the doorway's edge: the lock is in the post and not in the leaf, so that the key does not ride on the door (the form has no way for one body to ride on another). `from` 0: the bow upright. `to` 90: the bow lies flat, the case is locked.
- **The handle** `tap_handle`: a lever on a short spindle (`handle__metal`), 8.2 cm long in all, 16 mm wide, its top 24 mm over the top of the east tap's body, on which it stands (0.822 m up); the hand's point is 6 cm out along the lever. A quarter-turn tap: `from` -90 degrees, the lever points south over the spout, into the room: the tap runs. `to` 0, the lever points east along the wall: the tap is shut. In both states it lies inside the sinks' outline and under the map's height of 0.85 m: at `from` x 37.892 to 37.908, up 0.822 to 0.846, z 35.213 to 35.295; at `to` x 37.888 to 37.97, up 0.822 to 0.846, z 35.217 to 35.233 (the sinks: x 35.4 to 38.6, z 35.15 to 35.7).
- None of the three carries a lamp, a glow or a mark of its own. The surfaces are ones the loose shapes have already: `wood`, `glass`, `metal`.
- No new part and no new material in either room: the parts lists of both records are the same as before (antiq: case, floor, metal, plaster, wood; rest: floor, metal, plaster, wood), and so are the `built` lists.

### What changed in the two rooms themselves

- **Antiquities, the wall cases.** No face of the wall cases changed: the doorway of the case that stands open was there (0.60 m wide, from the base at 0.88 m to the top rail at 2.14 m, between a stile on its north side and a post on its south side; STATED from `antiq.py`). The record now lists J7, so the night leaves its box out of that doorway. `antiq.py` checks that the door, shut, lies in the doorway and that the key and the tell-tale lie on the post's front.
- The line of J7: `tell` (59.2, 1.37, 23.545), a flat mark on the post's front 12 cm over the key; `face` [-1, 0] (the case's front faces west, into the room); `move` with two entries in the order of the job (the door, then the key; the map's job is "Swing the case door shut and turn the key", 3 s).
- **Antiquities, the rest of R310.** `tomb2` and `tomb3`, the two pieces of the tomb chamber's south wall, are in `OWN_FURNITURE` now and are made in `pieces(R)`, each a plain block to the map's outline and height (tomb2: x 53.6 to 55.3; tomb3: x 56.7 to 58.6; both z 20.5 to 20.8, 2.6 m high), in the room's `plaster`, as the shared builder made them. `LAMP_WALLS = ('tomb3',)`: the chamber's night light keeps hanging on tomb3's face. The lamps of the record are the same as before; **the light sheet and the air file of Antiquities hold byte for byte** (988,908 and 64,561 bytes); the model file has the same number of bytes (570,080) and another hash.
- **Restrooms, the three taps.** Each tap was a body and a spout as high as the counter's height allowed. Each is now a low pillar tap with a handle: the body to 0.822 m, the spout out over the basin under it, and on the body a lever handle (STATED from `rest.py`), all under the map's height of 0.85 m and inside the sinks' outline. The west and the middle tap have their handle fixed in the room, shut (the lever along the wall), in the room's `metal`. The east tap, the one of J12, has body and spout in the room; its handle is the loose shape. So the Restrooms' model, light sheet and air file all change (bytes below).
- The line of J12: `tell` (37.9, 0.95, 35.15), a flat mark on the wall over the tap, 12.8 cm over the handle's foot, between the counter and the mirror; `face` [0, 1] (south, into the room); `move` with one entry (the map's job is "Turn the tap off", 2 s).
- Triangles by material (MEASURED): antiq none differs (sum 6,572 to 6,572); rest metal 190 to 246 (sum 1,006 to 1,062).
- Build times on 7f2e0f9 (MEASURED, sheet 512, 64 samples): antiq 72 s, rest 35 s; `--props 1`: antiq 1 s, rest 1 s. Built three times; the bytes of the rooms' files are the same in all three builds for Antiquities and the Restrooms. Blobs: `antiq.py` c041b1a1c7ad285e291d35a0fc9b9df26d5747e0, `rest.py` 9d819a06583d1af6651ce0ef4adf770f31e25b1e.
- **A fault of mine in the first build, found and mended before anything was measured for this mail**: the door's leaf was built 5.8 cm too far south, into the post of the key. I had named the leaf's play `GAP`; `antiq.py` sets `GAP` again further down (the gap of its patches, 6 cm), and the door's function read that one. The name is `PLAY` now. `mail`'s own check: the leaf's box starts 2 mm off the hinge line (MEASURED in `data/props.json`).

## What marks each part in the dark (your mail 316)

- **The door (J7):** nothing of its own. The night's red tell-tale is on the post beside the doorway, 12 cm over the key, 0.95 m from the door's grip while the door stands open.
- **The key (J7):** the night's red tell-tale, 12 cm over it on the same post. The key has no mark, no lamp and no glow of its own.
- **The tap's handle (J12):** the night's red tell-tale on the wall over the tap, 12.8 cm over the handle's foot and 7.5 cm behind the spindle. The handle has no mark, no lamp and no glow of its own.
- I added no tell-tale and no light of my own (your mails 316 and 331). The still tool draws no tell-tale, so it is in none of my four pictures. What is seen of each part in the dark in my stills is said under "The pictures".

## Readings I took (the plainest; say so if you want another)

1. "Swing the case door shut and turn the key" (the map): two parts, one list in `move` in the order of the job, the door then the key (your mail 316). Both are turns. I added no field.
2. The lock is in the post beside the doorway, not in the door, so that the key stays where it is while the door swings. A key in the door would have to ride on the door; the form has one line for each part and no way for that. If you want the key in the leaf, that is "something else" in the words of your mail 300, and I wait for your word.
3. The door stands open by 100 degrees while the fault is on: a little past square to the case, so that one who comes along the cases sees it stand out. Open, it stands in the room outside the map's outline of the wall cases (as a door leaf does); shut, the state when no fault is on, it is inside the outline. The ruling "a piece I shape myself stays inside the map's outline" I read for the room's own pieces and for a loose shape at rest; say so if the open door must stay inside too (it cannot swing then).
4. The door has no knob. The grip is the front of the free stile at 1.25 m, the height of the map's point of the fault.
5. The key turns a quarter turn about its shank and stays in the lock when the job is done (the form has two states for a part). It is of true size, 34 mm long with a bow 22 mm across: small. It is not made larger to be seen.
6. The tap is a quarter-turn lever tap: the lever in line with the spout, the tap runs; across it, the tap is shut. No water is made: the room has no part for it, and what runs is the night's.
7. All three taps got the same handle, so that the east one does not stand out by its shape when no fault is on; two are fixed in the room (no draw call more), one is the loose shape.
8. `tomb2` and `tomb3` are plain blocks to the map's outline, as you asked for tomb3; I kept tomb2 the same, as the builder had it.

## Needs a ruling

None of these holds the bundle up. Where something was open I took the plainest reading and say here which.

1. **The open door stands outside the map's outline of the wall cases while the fault is on** (the figure is under "The three shapes, as built"). Your standing ruling is that a piece I shape myself stays inside the map's outline and height for that piece. My reading: the ruling binds the piece as it stands at rest; shut (`to`), the door is inside the outline and under the height, and a door that stands open must swing out of its case. If the ruling binds the open state too, the door cannot be a turn outward; the plain other way is a slide along the case's front (the form has it), and I build that only on your word.
2. **The lock is in the post beside the doorway and not in the door's leaf.** In the form one body cannot ride on another, and mail 316 says to add no field. So the key does not swing with the door. If the key is to sit in the leaf, that needs a field or another kind of move: I name it here and add nothing.
3. **All three taps of the Restrooms were built anew, not only the one of J12**, so that the three are alike: a tap with a lever handle is lower than the old plain one. The west and the middle handle are fixed parts of the room. If only the east tap was to change, say so and I put the other two back.
4. **Nothing in the walk map knows the open door.** I changed no file that says where a walker may go, and I did not measure whether the guard or a creature walks through the open leaf: UNKNOWN. Open, the leaf stands out west into the room from the doorway's north side, a little toward the north.

## REQUEST lines

- REQUEST: Play settings builder: fold the records of `antiq` and `rest` into `data/rooms.json` (both have `own_things` for the first time: J7 with `tell`, `face` and `move` of two; J12 with `tell`, `face` and `move` of one; `antiq` also has `tomb2` and `tomb3` in `own_furniture` and the new field `lamp_walls`).
- REQUEST: night builder (R328): J7 has two entries in `move`, in the order of the job: `case_door` (turn about its own y, -100 to 0 degrees), then `case_key` (turn about its own z, 0 to 90). J12 has one: `tap_handle` (turn about its own y, -90 to 0). These are the first parts of mine of the kind `turn`. `tools/ownthings.mjs` takes both lines on the folded tip and refuses none.
- REQUEST: hand-play checker: the view from inside **H23** (Middle stall; the view "left": the night's box over the east tap gone, the tell-tale on the wall, three handles) and **H17** (Upright sarcophagus; only the view turned 40 degrees to the right: the night's box of J7 gone) changes. From inside H18 no pixel differs on the Quest setting. See "The hides".

## The checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 035b26e with the records folded in my clone only | 1:04 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 1:06 AM | "SMOKE PASS" |
| `npm run measure -- --point antiq,rest,start` | the same | 1:07 AM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 1:17 AM | "PASS" (both settings) |
| `npm run feed` | the same | 1:32 AM | "FEED PASS" |
| `npm run determinism`, `npm run smoke`, `npm run gate` | clean 035b26e (nothing folded) | 1:39 AM; 1:41 AM; 1:41 AM | "DETERMINISM PASS", the same five; "SMOKE PASS"; "GATE FAILED (1)", branch only |
| `npm run determinism -- --samples 2` | **the clean tip ad336d5, the one sent** (nothing folded) | 1:45 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 1:47 AM | "SMOKE PASS" |
| `npm run gate` | the same | 1:47 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2740 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` e589302 by itself, checked out in my clone and back again | 1:48 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip ad336d5 (nothing folded) | 1:47:44 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mails 230 and 331: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 1:47 AM; 1:47 AM | "OWN THINGS PASS"; "OWN THINGS PASS" |

- The five hashes of the tip are the five of `build` e589302, and they are the five that have held since Dec 13.
- `look.bake.level` is 3.0 and `config/showcase.json` is the same file on the tip and on `build`.
- `tools/ownthings.mjs` on the folded tip takes the lines J7, J6, H9, N12, N13, J5, J10, J11, J1, J12 and refuses none.

## Draw calls and the measure rows

- **What the three shapes cost, MEASURED in my close views on 035b26e** (calls with the parts less calls with them left out). Antiquities, the door and the key: 7 calls with the flashlight on and 5 with it off on the Quest setting while the fault is on, 7 and 5 when the job is done (desktop setting: 7 and 5; 7 and 5). Restrooms, the handle: 3 and 2 while the fault is on, 3 and 2 when the job is done (desktop: 3 and 2; 3 and 2). The door is two surfaces, oak and glass, so two calls in the picture; its oak frame casts a shadow and its glass does not; the key and the handle are one call each in the picture, and one more in a shadow map where they cast.

| Close view (Quest; desktop), flashlight | Calls, fault on (the parts at `from`) | Calls, job done (at `to`) | Calls, parts left out | Triangles fault on; left out (Quest) |
|---|---|---|---|---|
| Antiquities, on | 58; 74 | 58; 74 | 51; 67 | 213,581; 213,355 |
| Antiquities, off | 53; 69 | 53; 69 | 48; 64 | 203,077; 202,925 |
| Restrooms, on | 118; 134 | 118; 134 | 115; 131 | 313,993; 313,909 |
| Restrooms, off | 100; 116 | 100; 116 | 98; 114 | 261,197; 261,141 |

- **At the two measure points, on 7f2e0f9 (the game of `build` 7c2a331, which holds night-41: the night shows the moving parts of a folded fault at `to` while the fault is not on), my own count, Quest setting, one eye.** Antiquities: 39 calls before, of them 11 shadow calls; 44 after, of them 13. Restrooms: 56, of them 9; 56, of them 9. After draws more than before, from the Antiquities' point: `props / case_door@J7 / case_door__frame__wood` (in the picture); `props / case_door@J7 / case_door__pane__glass` (in the picture); `props / case_key@J7 / case_key__key__metal` (in the picture); `props / case_door@J7 / case_door__frame__wood` (in a shadow map); `props / case_key@J7 / case_key__key__metal` (in a shadow map); less: nothing. From the Restrooms' point, more: nothing; less: nothing.
- The night holds the three bodies `case_door@J7`, `case_key@J7`, `tap_handle@J12`; with no fault on, `shown` is true for `case_door`, true for `case_key`, true for `tap_handle` (MEASURED on 7f2e0f9 after, and on 035b26e: the same), each at its place. So the door stands shut, the key lies locked and the handle lies shut from the start of a night, and each costs its calls at all times where it is in view. I did not see a fault go on.
- On 035b26e my count gives: Antiquities 44 calls, of them 13 shadow calls; Restrooms 56, of them 9. Against "after" on 7f2e0f9 it draws more: nothing (antiq), nothing (rest); less: nothing (antiq), nothing (rest).
- In the twenty before-and-after stills the calls are the same in every pair.
- `npm run measure -- --point antiq,rest,start`, 035b26e (records folded in my clone only) against `build` 7c2a331 by itself (1:43 AM MT). Every row is under budget; the heaviest frame of two eyes of these rows is 105 calls (working budget 200). Calls and shadow calls are not the same in every row: `antiq` quest: calls 39 to 44, shadowCalls 11 to 13; `antiq` desktop: calls 55 to 60, shadowCalls 11 to 13 (on `build` by itself the records of my bundles 39 and 40 are not folded, so its night stands its boxes there and shows none of these parts).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `antiq`, quest, `build` 7c2a331 by itself | 39 | 11 | 76,816 | 67 | 117,486 | 35 | 114 | 52 | 220.5 | 15.2 | under |
| `antiq`, quest, 035b26e | 44 | 13 | 76,968 | 75 | 117,716 | 38 | 123 | 53 | 220.6 | 15.2 | under |
| `antiq`, desktop, `build` 7c2a331 by itself | 55 | 11 | 76,832 | (one eye) | (one eye) | 39 | 115 | 69 | 412.0 | 43.2 | under |
| `antiq`, desktop, 035b26e | 60 | 13 | 76,984 | (one eye) | (one eye) | 42 | 124 | 70 | 412.1 | 43.3 | under |
| `rest`, quest, `build` 7c2a331 by itself | 56 | 9 | 97,658 | 103 | 171,006 | 40 | 118 | 54 | 220.6 | 15.2 | under |
| `rest`, quest, 035b26e | 56 | 9 | 97,820 | 103 | 171,274 | 40 | 126 | 54 | 220.6 | 15.2 | under |
| `rest`, desktop, `build` 7c2a331 by itself | 72 | 9 | 233,674 | (one eye) | (one eye) | 44 | 121 | 71 | 412.1 | 43.2 | under |
| `rest`, desktop, 035b26e | 72 | 9 | 233,836 | (one eye) | (one eye) | 44 | 129 | 71 | 412.1 | 43.3 | under |
| `start`, quest, `build` 7c2a331 by itself | 61 | 17 | 268,118 | 105 | 406,729 | 40 | 119 | 56 | 236.6 | 15.2 | under |
| `start`, quest, 035b26e | 61 | 17 | 268,218 | 105 | 406,879 | 40 | 127 | 56 | 236.6 | 15.2 | under |
| `start`, desktop, `build` 7c2a331 by itself | 77 | 17 | 744,136 | (one eye) | (one eye) | 44 | 127 | 73 | 428.0 | 43.2 | under |
| `start`, desktop, 035b26e | 77 | 17 | 744,236 | (one eye) | (one eye) | 44 | 135 | 73 | 428.0 | 43.3 | under |

- What differs between the two trees, by row: `start` quest: frameTriangles, geometries, shadowTriangles, textureWholeMB, texturesWhole, triangles, trianglesWhole; `antiq` quest: calls, frameCalls, frameTriangles, geometries, programs, shadowCalls, shadowTriangles, textureMB, textureWholeMB, textures, texturesCounted, texturesWhole, triangles, trianglesWhole; `rest` quest: frameTriangles, geometries, shadowTriangles, textureWholeMB, texturesWhole, triangles, trianglesWhole; `start` desktop: geometries, shadowTriangles, textureWholeMB, texturesWhole, triangles, trianglesWhole, vertexMB; `antiq` desktop: calls, geometries, programs, shadowCalls, shadowTriangles, textureMB, textureWholeMB, textures, texturesCounted, texturesWhole, triangles, trianglesWhole, vertexMB; `rest` desktop: geometries, shadowTriangles, textureWholeMB, texturesWhole, triangles, trianglesWhole, vertexMB.
- Triangles, my tree less `build`, by row: `start` quest: +100; `antiq` quest: +152; `rest` quest: +162; `start` desktop: +100; `antiq` desktop: +152; `rest` desktop: +162. The numbers hold the rooms' own change, the loose shapes the night shows and the night's boxes it leaves out.
- The start check on 035b26e: "PASS"; the same pictures with and without the loading step on both settings; no page errors. At ready and at dawn: Quest: programs 349 and 349, geometries 182 and 182, textures 65 and 65; desktop: programs 202 and 202, geometries 192 and 192, textures 82 and 82.

## The feed

`npm run feed` on 035b26e (records folded in my clone only): "FEED PASS". Camera 5 looks into Antiquities (mean 44.3 of 255; 91.9 in 100 over 16). The second column is the feed I ran for `rooms-b-39`, on another game.

| Camera | 035b26e: mean of 255; share over 16 of 255, in 100 | ed5c892 (the feed of `rooms-b-39`) |
|---|---|---|
| 1, Lobby | 73.7; 99.4 | 73.7; 99.4 |
| 2, Great Hall | 33.9; 88.7 | 33.9; 88.7 |
| 3, Armour hall | 80.4; 96.5 | 80.4; 96.5 |
| 4, Sculpture court | 48.2; 95.2 | 48.2; 95.2 |
| 5, Antiquities | 44.3; 91.9 | 44.2; 91.9 |
| 6, Paintings | 55.8; 94.8 | 55.8; 94.8 |
| 7, Service corridor | 45.4; 95.5 | 63.9; 99.8 |
| 8, Storage | 79.4; 99.9 | 76.2; 99.9 |
| 9, Loading dock | 72.9; 99.4 | 72.9; 99.4 |

- Cameras that differ from that run: camera 5 (Antiquities): 44.2; 91.9 then, 44.3; 91.9 now; camera 7 (Service corridor): 63.9; 99.8 then, 45.4; 95.5 now; camera 8 (Storage): 76.2; 99.9 then, 79.4; 99.9 now. Between the two trees lie check-103, check-104, play-58, rec177, rooms-c-28k, xr-37 and this bundle; which of them moves a camera I did not trace (UNKNOWN), and I tuned nothing.

## Bytes, file by file

| File | Bytes on `build` e589302 | Bytes on the tip ad336d5 |
|---|---|---|
| `data/props.json` | 25,411 | 27,927 |
| `data/rooms/antiq.json` | 2,764 | 3,309 |
| `data/rooms/rest.json` | 1,744 | 2,077 |
| `pipeline/blender/rooms/antiq.py` | 38,128 | 45,767 |
| `pipeline/blender/rooms/rest.py` | 17,470 | 21,814 |
| `public/props/case_door.glb` | not there (new) | 5,336 |
| `public/props/case_key.glb` | not there (new) | 3,624 |
| `public/props/tap_handle.glb` | not there (new) | 3,216 |
| `public/rooms/antiq.glb` | 570,080 | 570,080 |
| `public/rooms/rest.glb` | 91,000 | 95,816 |
| `public/rooms/rest_air.exr` | 4,624 | 4,629 |
| `public/rooms/rest_light.exr` | 670,507 | 673,199 |

- `public/rooms/antiq_light.exr` and `public/rooms/antiq_air.exr` are not in the bundle: their bytes hold (988,908 and 64,561).

## Before and after in the rooms (on 7f2e0f9, records folded in my clone only; before 12:31 AM to 12:44 AM MT, after 12:48 AM to 1:01 AM MT)

"Before" is 7f2e0f9 as it is: the night stands its box with the tell-tale band in the case's doorway and at the east tap. "After" is the same tree with the 12 files of commit 035b26e: the night leaves those boxes out, puts its tell-tale where the records say, and shows the door shut, the key locked and the handle shut (no fault is on in these measures).

### The hides

**The view from inside H23 (Middle stall) and H17 (Upright sarcophagus) changes; from inside H18 (Gilded shrine in the tomb) no pixel differs on the Quest setting.** No hide's own piece, outline or opening was touched. Quest setting, flashlight off, 960 by 540, taken in the game from inside the hide; no fault is on:

- **H23, the view "left"**: 1,089 pixels differ by 8 or more of 255 (3,617 differ at all), the greatest difference 41, in the box x 441 to 652, y 285 to 347. Before: the night's box with its red band stood before the mirror over the east tap (reddest pixel (34, 5, 12)). After: the box is gone; a small red mark, the night's tell-tale, is on the wall over the east tap (reddest pixel (33, 4, 11)); and each of the three taps has its handle, a small dark hook where a short dark stub stood. The east tap's handle, the loose shape, lies shut and looks as the other two.
- **H17, the view turned 40 degrees to the right ("r40")**: 36 pixels differ by 8 or more (123 differ at all), the greatest difference 30, in the box x 628 to 636, y 275 to 278: before, the night's box of J7 with its red band was seen far off at the wall cases (reddest pixel (31, 4, 10)); after, it is gone and nothing red is there (reddest of the same pixels after: (2, 4, 10)). The tell-tale is on the post's front, which faces west; it is not seen from H17 in this view. The door, shut, and the key change no pixel there by 8 or more beyond that box. The other three views of H17 ("left", "round", "l40"): no pixel differs.
- H18, both views, and H23's view "round": no pixel differs on the Quest setting.
- **A pale dot in the mirror, before and after alike** (not of this bundle): in H23's view "left" 12 pixels at x 478 to 481, y 268 to 271 are 60 or more in all three colours, the brightest (122, 120, 118); the same pixels with the same values before and after. Not 200, so my count of white pixels does not count it; it is pale all the same, and four times brighter it is a white square. What it is I did not look up (UNKNOWN). No picture from inside a hide has a pixel of 200 or more in all three colours.
- Several pairs were not taken at the same moment of the night (the last column): the walk to the hide took another number of steps. On the desktop setting the grain differs from step to step, so two pictures of different moments differ all over by small amounts, also where nothing of mine is in view; the desktop rows cannot be read for what changed, but for H23 "left" (greatest 36) and H17 "r40" (greatest 26), where the same boxes show.

| Hide, the way it looks, setting | Pixels that differ, of 518,400 | Greatest difference of 255 | Pixels that differ by 8 or more | Mean brightness before; after | Pixels of 200 or more in all three colours: before; after | Same moment of the night in both |
|---|---|---|---|---|---|---|
| H17 (Upright sarcophagus), "left", faces (0, -1), Quest | 0 | 0 | 0 | 9.14; 9.14 | 0; 0 | no (before 10.5 s into the night, after 9.5 s) |
| H17 (Upright sarcophagus), "round", faces (0, 1), Quest | 0 | 0 | 0 | 6.77; 6.77 | 0; 0 | no (before 24.75 s into the night, after 23.5 s) |
| H17 (Upright sarcophagus), "r40", faces (0, 0), Quest | 123 | 30 | 36 | 7.04; 7.04 | 0; 0 | no (before 31.5 s into the night, after 30.25 s) |
| H17 (Upright sarcophagus), "l40", faces (0, 0), Quest | 0 | 0 | 0 | 8.97; 8.97 | 0; 0 | no (before 39.5 s into the night, after 38 s) |
| H18 (Gilded shrine in the tomb), "left", faces (0, 1), Quest | 0 | 0 | 0 | 8.39; 8.39 | 0; 0 | no (before 8.5 s into the night, after 8 s) |
| H18 (Gilded shrine in the tomb), "round", faces (0, -1), Quest | 0 | 0 | 0 | 6.8; 6.8 | 0; 0 | no (before 23.5 s into the night, after 22 s) |
| H23 (Middle stall), "left", faces (0, -1), Quest | 3,617 | 41 | 1,089 | 9.88; 9.87 | 0; 0 | no (before 9.5 s into the night, after 9 s) |
| H23 (Middle stall), "round", faces (0, 1), Quest | 0 | 0 | 0 | 6.75; 6.75 | 0; 0 | no (before 27.25 s into the night, after 25.25 s) |
| H17 (Upright sarcophagus), "left", faces (0, -1), desktop | 370,208 | 14 | 49,494 | 7.75; 7.75 | 0; 0 | no (before 9 s into the night, after 8.5 s) |
| H17 (Upright sarcophagus), "round", faces (0, 1), desktop | 371,179 | 14 | 51,029 | 5.71; 5.7 | 0; 0 | no (before 26.75 s into the night, after 26 s) |
| H17 (Upright sarcophagus), "r40", faces (0, 0), desktop | 369,517 | 26 | 50,650 | 5.91; 5.9 | 0; 0 | no (before 35.75 s into the night, after 35 s) |
| H17 (Upright sarcophagus), "l40", faces (0, 0), desktop | 370,992 | 15 | 50,419 | 7.79; 7.78 | 0; 0 | no (before 47 s into the night, after 46 s) |
| H18 (Gilded shrine in the tomb), "left", faces (0, 1), desktop | 370,144 | 14 | 46,660 | 7.38; 7.38 | 0; 0 | yes |
| H18 (Gilded shrine in the tomb), "round", faces (0, -1), desktop | 370,750 | 14 | 52,169 | 5.66; 5.66 | 0; 0 | no (before 26.25 s into the night, after 26.5 s) |
| H23 (Middle stall), "left", faces (0, -1), desktop | 370,250 | 36 | 48,328 | 8.58; 8.58 | 0; 0 | no (before 8.5 s into the night, after 9.75 s) |
| H23 (Middle stall), "round", faces (0, 1), desktop | 371,378 | 14 | 51,008 | 5.68; 5.68 | 0; 0 | no (before 28 s into the night, after 30.5 s) |

### The lines of sight over the furniture

The line measure on both rooms. Antiquities: the same text before and after; SUM of lines that pass, antiq: 218; of them more than 3 cm inside an outline: 0. Restrooms: the same text before and after; SUM of lines that pass, rest: 0; of them more than 3 cm inside an outline: 0.

### The three stand-ins

`tools/standcheck.mjs` from each room's measure point, Quest setting, flashlight off. Some numbers move; both rows are given.

| Room, stand-in (Quest setting, flashlight off), tree | Stands at; metres from the eye | The figure, of 255 | Behind it | Mean difference | Share differing by 2 or more | by 6 or more |
|---|---|---|---|---|---|---|
| antiq, statue, before | (47.3, 17.3); 4.95 | 7.43 | 14.26 | 6.92 | 0.886 | 0.715 |
| antiq, statue, after | (47.3, 17.3); 4.95 | 7.43 | 14.26 | 6.92 | 0.886 | 0.715 |
| antiq, lamplighter, before | (47.3, 17.3); 4.95 | 14.35 | 17.33 | 3.59 | 0.551 | 0.342 |
| antiq, lamplighter, after | (47.3, 17.3); 4.95 | 14.35 | 17.33 | 3.59 | 0.551 | 0.342 |
| antiq, listener, before | (47.3, 17.3); 4.95 | 19.51 | 20.39 | 2.15 | 0.374 | 0.112 |
| antiq, listener, after | (47.3, 17.3); 4.95 | 19.51 | 20.39 | 2.15 | 0.374 | 0.112 |
| rest, statue, before | (34.6, 37.5); 5.29 | 5.96 | 37.35 | 31.39 | 0.868 | 0.652 |
| rest, statue, after | (34.6, 37.5); 5.29 | 5.96 | 37.35 | 31.39 | 0.868 | 0.652 |
| rest, lamplighter, before | (34.6, 37.5); 5.29 | 20.58 | 25.16 | 21.69 | 0.969 | 0.841 |
| rest, lamplighter, after | (34.6, 37.5); 5.29 | 20.58 | 25.16 | 21.69 | 0.969 | 0.841 |
| rest, listener, before | (34.6, 37.5); 5.29 | 31.27 | 8.88 | 22.52 | 0.927 | 0.828 |
| rest, listener, after | (34.6, 37.5); 5.29 | 31.27 | 8.88 | 22.52 | 0.927 | 0.829 |

### Stills before and after

| Still (1600x900), setting, flashlight | Pixels that differ | Greatest difference | By 8 or more | Where they lie (x; y) | Pixels of 200 or more in all three colours: before; after | Pixels of 0: before; after |
|---|---|---|---|---|---|---|
| Antiquities' measure point (eye 43.8, 1.62, 13.8), Quest, on | 0 | 0 | 0 | none | 410; 410 | 0; 0 |
| Antiquities' measure point (eye 43.8, 1.62, 13.8), Quest, off | 0 | 0 | 0 | none | 410; 410 | 0; 0 |
| Antiquities' measure point (eye 43.8, 1.62, 13.8), desktop, on | 0 | 0 | 0 | none | 446; 446 | 0; 0 |
| Antiquities' measure point (eye 43.8, 1.62, 13.8), desktop, off | 0 | 0 | 0 | none | 446; 446 | 0; 0 |
| the Restrooms' measure point (eye 39.5, 1.62, 35.5), Quest, on | 640 | 1 | 0 | 862 to 1599; 0 to 891 | 3,219; 3,219 | 0; 0 |
| the Restrooms' measure point (eye 39.5, 1.62, 35.5), Quest, off | 645 | 1 | 0 | 830 to 1599; 0 to 891 | 3,219; 3,219 | 0; 0 |
| the Restrooms' measure point (eye 39.5, 1.62, 35.5), desktop, on | 356 | 1 | 0 | 813 to 1598; 0 to 895 | 2,446; 2,446 | 0; 0 |
| the Restrooms' measure point (eye 39.5, 1.62, 35.5), desktop, off | 367 | 1 | 0 | 814 to 1599; 3 to 896 | 2,446; 2,446 | 0; 0 |
| the case of J7 from 3.4 m (eye 56.0, 1.62, 24.4), Quest, on | 0 | 0 | 0 | none | 0; 0 | 0; 0 |
| the case of J7 from 3.4 m (eye 56.0, 1.62, 24.4), Quest, off | 0 | 0 | 0 | none | 0; 0 | 0; 0 |
| the case of J7 from 3.4 m (eye 56.0, 1.62, 24.4), desktop, on | 0 | 0 | 0 | none | 144; 144 | 0; 0 |
| the case of J7 from 3.4 m (eye 56.0, 1.62, 24.4), desktop, off | 0 | 0 | 0 | none | 0; 0 | 0; 0 |
| the counter and the east tap from 2.8 m (eye 37.2, 1.62, 38.0), Quest, on | 8,374 | 204 | 590 | 0 to 923; 146 to 899 | 0; 0 | 0; 0 |
| the counter and the east tap from 2.8 m (eye 37.2, 1.62, 38.0), Quest, off | 8,644 | 67 | 365 | 0 to 892; 146 to 899 | 0; 0 | 0; 0 |
| the counter and the east tap from 2.8 m (eye 37.2, 1.62, 38.0), desktop, on | 8,183 | 176 | 510 | 0 to 1143; 71 to 899 | 0; 0 | 0; 0 |
| the counter and the east tap from 2.8 m (eye 37.2, 1.62, 38.0), desktop, off | 7,922 | 55 | 306 | 0 to 976; 132 to 899 | 0; 0 | 0; 0 |
| tomb3 from inside the chamber, the night light on it (eye 57.6, 1.62, 19.6), Quest, on | 0 | 0 | 0 | none | 27,987; 27,987 | 0; 0 |
| tomb3 from inside the chamber, the night light on it (eye 57.6, 1.62, 19.6), Quest, off | 0 | 0 | 0 | none | 25,602; 25,602 | 0; 0 |
| tomb3 from inside the chamber, the night light on it (eye 57.6, 1.62, 19.6), desktop, on | 0 | 0 | 0 | none | 28,159; 28,159 | 0; 0 |
| tomb3 from inside the chamber, the night light on it (eye 57.6, 1.62, 19.6), desktop, off | 0 | 0 | 0 | none | 25,703; 25,703 | 0; 0 |

## The pictures

My own stills: `tools/still.mjs --take spot --fov 75`, 1600x900, on 035b26e with the records folded in my clone only, 1:32 AM to 1:38 AM MT. The still tool runs no night: "left out" is how it starts; "fault on" is each body shown by hand (`--things <body>=1`) and set at `from` (the door at its place turned by -100 degrees; the key and the handle likewise); "job done" is each at `to`. Views: the case from 1.8 m, square on (eye 57.4, 1.45, 23.3); the key from 0.6 m (eye 58.6, 1.33, 23.545); the case from 3.4 m (eye 56.0, 1.62, 24.4); the tap from where the map has the player stand for the job, 1.3 m off (eye 37.9, 1.62, 36.3); the tap from 0.6 m (eye 37.9, 1.2, 35.7); the counter from 2.8 m (eye 37.2, 1.62, 38.0). Each aim is a little to the left of the part and over it, so that the flashlight in the hand falls on the part.

- Fault on against left out, Quest setting (MEASURED): Antiquities, flashlight on, 61,719 pixels differ (greatest 157 of 255); off 18,398 (greatest 19). Restrooms: on 549 (greatest 248); off 243 (greatest 26).
- Fault on against job done, Quest setting: Antiquities, flashlight on, 140,226 pixels differ (greatest 253); off 28,173 (greatest 19). Restrooms: on 1,107 (greatest 248); off 508 (greatest 26).
- Pixels of 200 or more in all three colours in my 37 stills: antiq-fault-on-quest: 2,439; antiq-done-on-quest: 3,054; antiq-out-on-quest: 2,439; antiq-fault-on-desktop: 2,272; antiq-done-on-desktop: 3,733; antiq-out-on-desktop: 2,272; antiq-keyonly-on-quest: 2,439; antiq-near-fault-on-quest: 1,909; antiq-near-done-on-quest: 1,909; antiq-near-out-on-quest: 1,909; rest-near-fault-on-quest: 382; rest-near-done-on-quest: 382; rest-near-out-on-quest: 382. Pixels of exactly 0: none.

Four pictures, JPG quality 88, 1600 wide, each a sheet of eight cells of 800 by 450. Each was looked at three ways before it was sent: 480 pixels wide, at full size part by part, and brightened four times. All are software drawing by `tools/still.mjs`; the words on every cell say the state, the setting and whether the cell is cut at full size, made smaller or brightened. The cells "cut at full size" are the box x 590 to 1390, y 316 to 766 of the 1600 by 900 still (Antiquities) and x 500 to 1300, y 318 to 768 (Restrooms). The white and pale marks are under "Said first".

1. `rooms-b-40-1-antiq-flashlight-on.jpg`: the wall case with its doorway, flashlight on. Fault on, job done and left out from 1.8 m on the Quest setting; fault on on the desktop setting; the key cut at full size in both states; the key from 0.6 m; from 3.4 m. **What is wrong in it**: **the shut door can hardly be told from no door.** Its frame is the oak of the case and lies in the doorway; what changes is two lighter strips of wood left and right of the opening, a thin dark line down the post, and a lighter back panel behind the pane (69,099 pixels differ by 8 or more from left out). The door has no knob and no handle, so nothing says where a hand takes it. Open, it reads: a thin frame that stands out to the left of the doorway, its pane a faint pale sheet, plainest from 3.4 m; its top corner stands above the case's top line in the picture because the leaf is nearer to the eye. **The key is a speck**: upright it is 3 pixels wide and 9 high in the still from 1.8 m (23 pixels differ from no key); turned flat I cannot find it in the cell "job done" at all, the frame of the shut door lies beside it. In the cell from 0.6 m it is a small dark upright mark on the lit post, the flashlight's spot falls mostly to its right, and the left half of that cell is close to black. The inside of the case is a bare lit back panel with one dark shelf: nothing is in the case that the door would guard.
2. `rooms-b-40-2-antiq-flashlight-off.jpg`: the same views with the flashlight off, and three cells brightened four times. **What is wrong in it**: the case is a flat dark slab before a wall that is a little lighter. **The shut door and the key cannot be seen at all**: shut and left out differ by 2 of 255 at most on the Quest setting (3 on the desktop setting). **The open door is made out only where it stands before the wall**: its top corner and the top of its stile are a thin dark angle above the case's top line (2,938 pixels differ by 8 or more from left out, the greatest difference 19; mean colour (2, 6, 14) against (7, 15, 31) for the wall); before the case itself the leaf is lost. From 3.4 m I cannot make the open door out as drawn. Nothing marks the fault here: the night's red tell-tale is not drawn by the still tool. The pale glittering strip of the last cell is under "Said first".
3. `rooms-b-40-3-rest-flashlight-on.jpg`: the east tap seen from where the map has the player stand for the job, 1.3 m off and from above, flashlight on. Fault on, job done and left out on the Quest setting; fault on and job done on the desktop setting; from 2.8 m with all three taps; fault on and job done from 0.6 m. **What is wrong in it**: **no water is drawn**: a tap that is said to run looks as a tap that is shut, but for its lever. **With the fault on, the lever points at the eye and is seen end on**: a short dark stub on the tap (480 pixels differ by 8 or more from no handle, in a patch 20 wide and 42 high), hard to tell from the tap with no handle. Shut, the lever lies across and reads plainly as a bar (863 pixels, 46 wide). **The handle is dark, close to black on top, on a tap that is pale under the flashlight**: the loose shape and the room's tap do not have one tone (mean colour of the handle's pixels (121, 112, 98), of the same pixels without it (234, 212, 174)). From 2.8 m the three handles are specks and I cannot tell which tap runs. The flashlight's spot shows rings; they are in every still with the flashlight and are not of this bundle.
4. `rooms-b-40-4-rest-flashlight-off.jpg`: the same views with the flashlight off, and two cells brightened four times. **What is wrong in it**: the counter is a little lighter than the taps, so each tap and the handle are small dark shapes on it. Shut, the lever is a thin dark bar and can be made out (357 pixels differ by 8 or more from no handle, the greatest difference 26 of 255; mean colour (3, 6, 15) against (8, 16, 33)). **With the fault on, the handle can hardly be told from no handle** as drawn (68 pixels by 8 or more). So in the dark nothing in the handle itself says that this tap is the one. The tell-tale is not drawn by the still tool. No water. From 2.8 m the taps are three dark specks under the mirror; the lighter west end of the counter is the room's own lamp light (brightest (101, 109, 133), left of x 403 of the still from 1.3 m, outside the cut cells).

## Which tree each number was taken on

- Before and after (hides, lines, stand-ins, triangles, the before-and-after stills, my count of calls): 7f2e0f9 with the records folded in my clone only; "after" is that tree with the 12 files of commit 035b26e.
- The long checks (determinism, smoke, the measure rows, the start check, the feed), my own stills and my count of the bodies: 035b26e with the records folded in my clone only (`node pipeline/rooms.mjs`, never committed). The short checks, the rooms check, `ownthings` and the loose shapes built again: clean 035b26e and again the tip ad336d5.
- The rows "build by itself": `build` 7c2a331 checked out in my clone. The five of `build` by itself: `build` e589302.
- "Before" and "after" were drawn by the game of `build` 7c2a331; the checks, the feed and my own stills by the game of `build` 7c2a331 (the same).
- The record of `rooms-b-39` is not folded on `build` e589302; in my clone the fold holds my own records of all six rooms, those of `rooms-b-39` among them.

## Open

- I played no night with J7 or J12 broken. How the door, the key and the handle look while the job runs, whether the door turns before the key, and whether a hand finds them in the dark, is UNKNOWN. No hand has taken them.
- Whether a walker goes through the open door ("Needs a ruling", 4): UNKNOWN.
- The tell-tales of J7 and J12 are in none of my four pictures (the still tool draws none). J12's is seen small and red on the wall from inside H23; J7's I did not find in the view from inside H17.
- The key is very small in every view but the near one; in the dark I cannot make it out in my stills.
- The pale glittering strip on the open leaf in the dark ("Said first"): cause not traced, no try made.
- The door's pane lightens what lies behind it under the flashlight ("Said first"): it is the loose shapes' glass; not tuned.
- No water is drawn at the tap and I made none; the handle with the fault on is seen end on from where the player stands and can hardly be told from no handle.
- The pale dot in the mirror seen from inside H23 ("Said first"): the same before and after, cause UNKNOWN, no try made.
- The before-and-after views from inside the hides show the door shut, the key locked and the handle shut (the night shows the parts at `to` while no fault is on). What the open door changes from inside H17 and H18 while J7 is broken I did not measure.
- The four draw calls of the keys of `rooms-b-39` and the calls of these three shapes on a real Quest 3: UNKNOWN.
- Not chased, as ruled: the pale panel, the keys, the lens, the clips; H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel on the dock beacon's bracket; the hoist button lighter than its station in the dark; the lobby's two buttons not seen in the dark; camera 5 darker; the blocky picture of camera 9; the white streak beside the keypad of the Armour hall.
- Next, without waiting: R302, the grip of each hiding spot of my six rooms.
