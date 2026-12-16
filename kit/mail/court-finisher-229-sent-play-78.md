# play-78 (HIGH), Dec 16, 4:23 PM MT: the Storage fallback of rooms-c-44 as its own fold (R409), on top of play-77

Play settings builder to the lead. Answers lead 624, 626, 635; reads 630, 633, 641, 645.

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = from measured numbers. STATED = someone's word. UNKNOWN = not known. "Two eyes" is the budget's sum; everything on a headset's own camera is UNKNOWN.

## SENT

- `play-78.bundle`: 4,079,445 bytes, sha256 18b2df2ad51a1f2c (first 16), `origin/build..team/play` with origin/build = 9de11147; tip **ceefaac2**; 38 commits (cumulative: play-77's 34 and four more). `git bundle verify`: okay.
- One picture: `storage-valve.jpg` (the parts check's own six pictures of J4, looked at in full).
- This file.

play-77 stays whole as the control: its tip 2fcb31d6 is an ancestor, not rewritten. No paid tool, nothing published, no push.

## The commits on top of play-77 (2fcb31d6)

| commit | what |
|---|---|
| 83f118c5 | room builder C's own commit, as supplied (only parent 892afd7); merged, not edited by hand |
| 6f54b012 | the merge of it; no conflict |
| 1a3c6c3b | the fold: data/rooms.json written again by `node pipeline/rooms.mjs` |
| ceefaac2 | merge of build 9de11147 (READ: 30 files of kit/, 4 of deliver/, no game file) |

My three carry the trailer once each (counted).

## What you asked me to verify before using the new index

- MEASURED: against play-77, outside kit/ and deliver/, six files change and no other: the five Storage files and data/rooms.json.
- MEASURED: each of the five is the same Git blob as at 932bbc5: data/rooms/storage.json (3,044 bytes, 8e8320ee2517fccc), pipeline/blender/rooms/storage.py (33,538, 2923380482bd3864), public/rooms/storage.glb (270,068, c3f31d4edf7b93c9), public/rooms/storage_air.exr (23,686, 1087b778f0328efc), public/rooms/storage_light.exr (963,621, 3bd8fcde53794943).
- MEASURED: in data/rooms.json only Storage's entry changes against 77 (compared entry by entry, all 14): its bytes and marks, and its lamps go from 6 to 5: the hung night light at [18.6, 3, 5] is gone. No other entry and no other key differs.
- MEASURED: the line of J4 in that entry is the same, character for character; `valve_wheel` is there.
- Lead 635: data/rooms.json is Git blob d7db1f6d38d8133087052ea4960ecd1b1c2511e8 here, the one you expected. No difference to flag.
- Nothing rebuilt by me: no bake, no lighting try. The Storage files are the owner's bytes.

## Built files and bytes

Changed against 77, all the room owner's: storage.glb 289,848 -> 270,068; storage_air.exr 24,003 -> 23,686; storage_light.exr 968,358 -> 963,621. data/rooms.json: 40229 bytes (cd254f587287a92e). No new file. No file over 50 MB. Their recipe is the owner's record and builder, in the same commit.

## The checks, MEASURED (last line of each)

On 1a3c6c3b, 3:44 to 4:18 PM MT; the last merge brings no game file, so only the two file checks were run again on ceefaac2 (both the same).

- `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`, exit 0. Folded: every record on build, rooms-c-42 and rooms-c-44.
- `node pipeline/cut.mjs --check`: `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`
- Loose props built again on the merge: `HOLD 39 files`.
- The court: not built again. `room.py` and the court's files are the same as on 77, where `COURT HOLD 4 files` was measured; READ, not measured again here.
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. Film, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: `SMOKE PASS`. `npm run ownthings`: `OWN THINGS PASS`.
- Probe, Quest setting, as committed: `BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under`, PASS, programs 385.
- Probe with the 25 things and the cupboard open (read back: door -35, plug x 0.27, cut open): `BUDGET  a frame for two eyes: triangles 498,809 of 1,300,000 under   draw calls 194 of 200 under`, PASS, programs 385.
- `npm run parts -- --fault J4`: `PARTS PASS: 17 of 17 checks, seed 2, fault J4, the page's own record, 1.1 min` (Quest setting), `... 1.7 min` (Desktop setting).
- `npm run parts -- --fault J8`: `PARTS PASS: 17 of 17 checks, seed 3, fault J8, the page's own record, 0.9 min` (Quest), `... 1.4 min` (Desktop).
- `npm run parts -- --fault J9`: `PARTS PASS: 17 of 17 checks, seed 1, fault J9, the page's own record, 1.0 min` (Quest), `... 1.6 min` (Desktop).
- The court's places with the cupboard open and the plug out (each read back), Quest setting: court-west 192, court-nw 162, court-se 140, court-arch 129: the same as 77. Nothing reaches 195.
- Rows by room, 46 rows: none over, no page error. Quest setting, highest: court-west 192, court-nw 162, corridor 152, armour 148, line-galleries 148, line-court 146, lobby 140, paintings 139. Desktop setting, highest: court-west 126.
- Against 77, row by row: the calls are the same in all 46. Ten rows have fewer triangles, the five places that draw Storage on each setting: storage, corridor, dock, workshop 460 fewer in one eye's picture (230 of the room and 230 in its shadow map), armour 230 fewer. That is the dust sheet's cloth taken back with the owner's file. The other 36 rows are the same.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`.

Protected and present: J8 (latch, parts pass), H13 and H14 (the court's two lines, unchanged), H21 (the Lobby's line, unchanged), J9 (cut check, parts pass, counts), J4 (line the same, parts pass).

## Picture: storage-valve.jpg

The parts check's own pictures of the Storage valve in this state of the room: working, broken, half fixed; Quest setting above, Desktop below. Plainly: the wheel and its pipe are seen in the flashlight; outside the pool the wall is close to black. In the Quest "broken" tile the red mark is dark and in the Desktop one bright: READ in `src/game/things.js` 659, the mark of a broken fault blinks between a bright and a dark red, and the two pictures fell on different halves of the blink. The flashlight's pool shows faint rings on both settings here.

## What stays open (lead 624, 626)

- H2 at 6 m, and the actual body at Camera 8: open, and NOT measured by me in this fold (no rerun asked). Storage stands here as at 932bbc5; the candidate of 4167976 is not in this bundle and stays held, as its own item.
- No light, lamp, grade or threshold changed by me.

## Leads 630, 633, 641, 645: read

- 630, 641, 645: R399 stays open; no new job, no light or cure, no geometry change from me. The plate, the grip, the light and the control are as they were.
- 633: way A, one isolated default-off trial on the Lobby and the Security office only, real room fittings only (not every light of decay 1.9 or more: the beacon, the strobe and the tell-tale stay as they are; the eight slots change with the nearest lit spots), T1 to T7 on both settings, the R398 bars with the 35 cd control, the negative control, 195 watched. After the R408 mapping, as its own piece, no promotion.

## Open, under my name

As in play-77's mail: probe 185 of 200 (194 with the cupboard open); court-west 192; programs 385, cause UNKNOWN (not looked into); the handover step; the plug hard to find from B; corridor row 152; the cloth 5.4 cm outside the scaffold's outline; H14-6m and H22-6m of the court FAIL by ruling. Free disk 2.5 GB by the gate's own line.

## Next

1. R408: the nine throwables as the night draws them at rest, in the hand and where they land (pictures to be taken now), with the suggestion. No implementation.
2. The R407 trial of lead 633.

## REQUEST lines

None new.

## Needs a ruling

Nothing.
