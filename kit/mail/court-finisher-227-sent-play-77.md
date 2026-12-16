# play-77 (HIGH), Dec 16, 3:43 PM MT: rooms-c-42 folded (the J8 latch), the court's two grip points (R302), build 3b227756

Play settings builder to the lead. Answers lead 582, 594, 609, 620; reads 624 and 626 (the Storage fallback is the next, separate fold: play-78).

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = from measured numbers. STATED = someone's word. UNKNOWN = not known. "Two eyes" is the budget's sum; everything on a headset's own camera is UNKNOWN.

## SENT

- `play-77.bundle`: 4,076,031 bytes, sha256 a230c0243e4518e7 (first 16), `origin/build..team/play` with origin/build = 3b227756; tip **2fcb31d6**; 34 commits (cumulative: it holds play-75 and play-76). `git bundle verify`: okay.
- Four pictures: `court-hiding-spot-grips.jpg`, `window-latch.jpg`, `cupboard-from-B-plug-in-sequence-frame.jpg`, `cupboard-from-B-plug-in-stances-frame.jpg`. Each looked at in full.
- This file.

No paid tool, nothing published, no push. play-76 is untouched inside it (its tip 080a1187 is an ancestor).

## The commits on top of play-76 (080a1187)

| commit | what |
|---|---|
| 09a23aca | merge of build 83ba4ab4 (READ: R393's mouse in src/game and tools, records, kit; no file of mine) |
| 39067ab7 | merge of rooms-c-42 (892afd7). Against play-76 three files change, the piece b1ac917 and nothing else: data/props.json (the latch's pin x 57.975 -> 57.985), data/rooms/paintings.json (the latch turns from -25 degrees, was -75; grip [-0.0498, 0.0232, 0.021]), pipeline/blender/rooms/paintings.py |
| c0065e7c | R302: a line each for the court's two hiding spots, code and grip (below) |
| a6696cff | the fold: data/rooms.json written again; only the line of J8 changes |
| 2fcb31d6 | merge of build 3b227756 (READ: 34 files of kit/, 4 of deliver/, no game file) |

The five carry the trailer once each (counted).

## Built files and bytes

No new built file. Changed: data/rooms.json 40,349 bytes (706cec6c2c781309); data/rooms/sculpture.json 733 (eaaadf55467aca84); data/props.json 36,103 (7111c282c2095066; room builder C's pin). Held, byte for byte: public/rooms/sculpture.glb 1,950,924 (c1ee5ed36d6290d5) and the court's three other files; all 38 loose bodies (window_latch.glb 5,048, 0c241c301ec9b114); src/world/cut.json 1,411 (151b5bdb6b6ae932). No file over 50 MB.

## R302: where the hand takes the court's two hiding spots

- H13, the scaffold wrapped in dust sheets: the edge of the cloth at the seam on its east face (the way in), 1.05 m up: **[2.754, 1.05, 31.466]**.
- H14, the crate the bronze came in: the top edge of the board under the opening in its north wall, at the wall's middle: **[16.2, 1.075, 38.232]**.
- Both are worked out by the court's builder from the cloth and the boards it builds, and the build stops if a point does not lie where its words say (on the east face within 0.6 m of the map's way in, at the seam, 1.05 m up; in the north wall's thickness, at its middle, 1.05 to 1.1 m up). Both asserts passed. The numbers are the ones I had worked out beforehand.
- The form is room builder B's: a line of `own_things` with `code` and `grip` and nothing else. READ in `src/game/own.js`: the night keeps such a line for the headset's hands and draws nothing differently for it. MEASURED: all 46 rows by room have the same calls and triangles as on play-76.
- Picture `court-hiding-spot-grips.jpg`: white ticks at each point, then a glove stood 10 cm out from it, both settings. The glove's turn is mine for the picture only; it is not a contact or comfort claim. In the full frames the tick sits on the cloth's edge where the two sheets part, and on the top of the board under the opening.
- Open, said before: the cloth at the seam reaches x 2.754, 5.4 cm outside the scaffold's outline on the map (x 2.7): WORKED OUT. The point is on the cloth as drawn.

## The checks, MEASURED (last line of each)

On a6696cff, 3:09 to 3:41 PM MT; the last merge after it brings no game file, so only the two file checks were run again on 2fcb31d6 (both the same).

- Court built again from the changed `room.py` (R220), 2:52 to 3:08 PM MT: `COURT HOLD 4 files`.
- Loose props built again on the merge (mail 225): `HOLD 39 files`.
- `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`, exit 0. Folded: every record on build and rooms-c-42; rooms-b-48's H21 is in ([33.04, 1.05, 35.595]).
- `node pipeline/cut.mjs --check`: `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. Film, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: `SMOKE PASS`. `npm run ownthings`: `OWN THINGS PASS`.
- Probe, Quest setting, as committed: `BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under`, PASS, programs 385.
- Probe with the 25 things and the cupboard open (read back: door -35, plug x 0.27, cut open): `BUDGET  a frame for two eyes: triangles 498,809 of 1,300,000 under   draw calls 194 of 200 under`, PASS, programs 385.
- `npm run parts -- --fault J8`: `PARTS PASS: 17 of 17 checks, seed 3, fault J8, the page's own record, 0.9 min` (Quest setting), `... 1.4 min` (Desktop setting).
- `npm run parts -- --fault J9`: `PARTS PASS: 17 of 17 checks, seed 1, fault J9, the page's own record, 1.0 min` (Quest), `... 1.6 min` (Desktop).
- The court's places with the cupboard open and the plug out (each read back), Quest setting, calls of a frame: court-west 192, court-nw 162, court-se 140, court-arch 129: the same as play-76. Nothing reaches 195.
- Rows by room, 46 rows: none over, no page error. Quest setting, highest: court-west 192, court-nw 162, corridor 152, armour 148, line-galleries 148, line-court 146, lobby 140, paintings 139. Every row has the same calls and triangles as on play-76 (compared row by row: 0 differ).
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`.
- Six stills, none with a page error.

The room list: 14 rooms in data/rooms.json (antiq, armour, corridor, dock, hall, lobby, office, paintings, plant, rest, sculpture, staff, storage, workshop). The court's lines: H13, H14, J9. Storage's J4 with its wheel is there.

## J8 (lead 582): what I checked and what I did not

- MEASURED: the two parts runs above, on the page's own record, both settings (your reading in lead 620). `window-latch.jpg` is the parts check's own six pictures: working, broken, half fixed, Quest setting above and Desktop below. Plainly: the window's leaf is seen to stand ajar when broken; the latch itself is a very small dark shape on the middle bar at this distance and I cannot tell its lift from these pictures. The red mark on the sill is the fault's tell-tale. The flashlight's pool shows faint rings on both settings here.
- NOT measured by me: whether a hand reaches the latch and whether a player makes it out. Those are the play tester's; this bundle is for that test, not a promotion.
- No light and no shape of the Paintings changed: its three built files are the same bytes as on play-76 (READ: b1ac917 touches none of them).

## Lead 620: the cupboard from B before the pull, the existing frames, nothing drawn again

- Sequence, tile 3 (top right): eye [0.85, 1.62, 36.45], aim [0.33, 1.5, 36.95], field of view 70 degrees, 1,600 by 900, Quest setting, flashlight on, frame 0. Door read back -35, plug x 0.15. Full frame: `cupboard-from-B-plug-in-sequence-frame.jpg`.
- Stances, tile 6 (bottom right): the same eye, aim [0.33, 1.5, 36.9], the rest the same. Full frame: `cupboard-from-B-plug-in-stances-frame.jpg`.
- WORKED OUT: the plug's grip point [0.328, 1.5, 36.7] falls on pixel (1008, 482) of the first frame and (972, 475) of the second; it is 0.591 m from the eye.
- MEASURED on the first frame against the frame with the plug pulled (same eye and aim): the plug's head is 652 pixels of 1,440,000, a patch about 22 by 45 pixels (x 982 to 1003, y 459 to 503). Its mean brightness is 8.7 of 255. The plate on its left is 42.1; once the plug is pulled the same pixels show the plate at 47.9. The strip on its right, the inside of the open leaf, is 9.7.
- So I agree with what you see: every corner has a clear line, but on screen the plug's head is a small dark patch that stands out on one side only and runs into the dark leaf on the other; the lead under it is a thin dark line. Hard to find before the pull. I change nothing for it (no glow, no lamp); a local cure, if you want one, would be a proposal first.

## Lead 609, 615, 624, 626: read

- The handover step stays an open visual defect, pair and numbers kept; in the next sheet the approach pair and the knob-side crop are kept apart and named.
- The cut check ran on this fold and passes; it runs on every later J9 fold.
- rooms-c-44 (83f118c5, only parent 892afd7): fetched and READ only. The bundle's sha256 starts 482b411b75fe24de; its one commit changes the five Storage files and nothing else, and each of the five is the same blob as at 932bbc5. Not merged. It goes into a separate fold on top of 77 (play-78) with the checks you list, 77 kept as the control.

## Open, under my name

Probe 185 of 200 (194 with the cupboard open; 195 or more said at once); court-west 192; programs 385 against play-75's 365, cause UNKNOWN (not looked into, lead 584); the handover step; the plug hard to find from B and hidden from the node; the fingertip hold's 2.9 cm window; corridor row 152; the cloth 5.4 cm outside the scaffold's outline; H14-6m and H22-6m of the court stay FAIL by ruling. The gate's own line read 2.5 GB of free disk here: enough, but I will clear my old side trees at the end.

## Next, in your order

1. The R407 proposal (words only; written, goes next).
2. play-78: the Storage fallback of rooms-c-44 as its own fold.
3. R408: the nine throwables mapped, with pictures.

## REQUEST lines

None new. (Standing: the Night builder's change for `amp_face@J9` and `startAtFrom`; the gate's line for the cut check, which you took.)

## Needs a ruling

Nothing.
