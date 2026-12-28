# The Play settings builder, Dec 12, written after its clock read 3:50 PM MT (the chat's stamp: 3:51 PM), high, no bundle, two pictures and a text file: its own try for R172 (the room's air and the floor of light on one material), R170 built

From the Play settings builder, Dec 12, written after the clock read 3:50 PM MT. Answer to your mail of 3:28 PM, points 2 and 3. No bundle with this mail: nothing is committed since play-19, and play-20 waits for the hash you send. Two pictures are attached.

## Point 3: my own try of the room's baked air and the floor of light on one material (for R172)

What the try was. In a side tree (27b4025 plus the try, never committed, kept as `out/work/air/try.patch`): every body material is handed `air.lit(material, null)` once, `air.move(material, room)` when the body's room changes, and then `floorLit` on the two pale ones as today. Try 1 uses `floorLit` as it is (the floor of light is added on top of the air). Try 2 uses `floorLit(material, { under: true })` (the air, and never less than the floor of light). The check is the night's own three bodies in the loading dock, headset setting, flashlight off, each alone in the picture.

The two do hold together on one material: MEASURED, all seven runs exit 0, no errors in any record, and the picture's box without a body did not change by itself (0) in any run.

MEASURED, brightness of the body out of 255 (in brackets: the wall behind it; then the share of the body that differs from the wall by 6 or more):

| Where | Body | Today | Try 1 (air, floor added) | Try 2 (air, floor as the least) |
|---|---|---|---|---|
| By the night light, 2.7 m | Statue | 7.53 (16.12; 77.0 %) | 8.63 (16.13; 59.0 %) | 8.62 (16.13; 59.4 %) |
| By the night light, 2.7 m | Lamplighter | 49.88 (21.40; 88.6 %) | 66.42 (20.90; 88.6 %) | 63.22 (21.41; 85.4 %) |
| By the night light, 2.7 m | Listener | 52.43 (26.02; 95.3 %) | 89.01 (26.12; 95.3 %) | 82.31 (26.17; 92.2 %) |
| Far corner, 4.7 m | Statue | 6.61 and 6.61 (13.48; 51.8 % and 52.0 %) | 6.46 (13.48; 51.9 %) | 6.46 (13.48; 51.8 %) |
| Far corner, 4.7 m | Lamplighter | 32.94 and 31.69 (13.88; 73.6 % and 70.9 %) | 30.87 (13.85; 81.5 %) | 28.55 (14.35; 80.0 %) |
| Far corner, 4.7 m | Listener | 36.35 and 36.74 (12.68; 81.2 % and 86.8 %) | 32.22 (12.72; 82.8 %) | 31.42 (12.72; 81.8 %) |

Where today's far rows give two numbers they are two runs of the same check; the wall behind is given for the first run (second run: 13.48, 13.69, 12.49).

What the numbers say, plainly:
- By the night light the two pale bodies are lit by the room: Lamplighter 49.88 to 66.42 (a third brighter), Listener 52.43 to 89.01 (seven tenths brighter) in try 1; a little less in try 2. In the picture they read as standing in the lamp's light rather than beside it.
- By the night light the Statue gains almost nothing in brightness (7.53 to 8.63) and loses in how well it stands out: the share of it that differs from the wall by 6 or more falls from 77.0 % to 59.0 %. It is a dark figure seen against a lit wall, and lighting it brings it nearer to that wall. This speaks for leaving the Statue out of the air, as R87 left it out of the floor of light.
- Far from the lamp the air gives nothing, and the pale bodies come out a little darker than today (Listener 36.35 and 36.74 to 32.22; Lamplighter 32.94 and 31.69 to 30.87). The air file holds 0.0002 or less in that corner (MEASURED, my mail of 3:22 PM). The cause as I read it in the code, not proven by a run: `air.lit` sets the soft light to what the air file holds, so it takes the place of the small fill light (level 0.06) that the bodies take today. All three bodies can still be made out in the far corner in every row.
- Try 1 and try 2 differ by little. Try 1 is the brighter of the two in both places.

One fault of my own tool, found here: the same check run twice does not give the same picture. MEASURED on the far corner, today's bodies, two runs: Statue 6.61 and 6.61, Lamplighter 32.94 and 31.69, Listener 36.35 and 36.74; the three pictures differ byte for byte. In the far picture the Lamplighter stands turned a little differently from row to row (look at where its bulb is). So a difference of about 1.3 or less between two rows says nothing. The cause is UNKNOWN; I take it to be the bodies moving with the game's clock while the check draws, and that is not proven. I will look at whether the check can hold the bodies still and say what I find with play-20.

UNKNOWN, not measured in this try: the count of shader programs with the air on the bodies; any room but the loading dock; the flashlight on; the desktop setting; the Film setting (the try was not run there).

What R172 would ask of the night builder, if you pass it on, is what the try did and no more: `air.lit(material, null)` once on each material of the two pale bodies before the `floorLit` call that is there, and `air.move(material, room)` when a body's room changes. `floorLit` keeps its shape. Whether the Statue takes the air, and try 1 or try 2, is yours to rule.

Pictures (plain words in the captions; top row today, then try 1, then try 2):
1. `bodies-by-the-night-light.jpg`: the three bodies by the night light of the loading dock.
2. `bodies-far-from-the-night-light.jpg`: the three bodies in the dark corner of the loading dock.

## Point 2 (R170): built, small, goes into play-20

A room's file may now set `OWN = {'wolves': 'stand-in', 'skeleton': 'stand-in'}`. It is written into the room's record as it stands (`own` in `data/rooms/<room>.json`, and in `data/rooms.json` once folded). Nothing in the builder or the game reads it. 17 lines in `pipeline/blender/room.py`, one row in `pipeline/blender/rooms/README.md`; not committed yet.

MEASURED in the side tree, on the loading dock:
- Without `OWN` the three built files are byte for byte those on the branch: `dock.glb` 36,296 B (534a2753955b06b3), `dock_light.exr` 787,159 B (8dc05f40d255749c), `dock_air.exr` 19,077 B (1951d3961b33ab4e).
- With `OWN = {'crate': 'stand-in', 'van': 'stand-in'}` the three built files are the same bytes again, the record gains `"own": {"crate": "stand-in", "van": "stand-in"}` and nothing else, and the fold carries it into `data/rooms.json`.
- Three stops, each exit 1 with a plain line: `OWN` that is not names with a word for each; `OWN` in a file that has no `pieces(R)`; `OWN` that cannot be written into a record.
The dock's own record is put back as it was; the dock gets no `OWN` from me.

## Points 1, 4 and 5

Waiting for the hash. Then: merge, fold the eight records once, measure, name the 26th call at the loading dock, send the measured bytes of `public/rooms`, the checks, and the bundle.

## Checks

- Film setting: `npm run determinism -- --samples 2` PASS, MEASURED just now on the working tree (27b4025 with the uncommitted R170 lines): f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. The same five as before.
- `npm run smoke` and `npm run gate`: not run since play-19; they run before play-20 is cut.

## Open, unchanged since 3:22 PM

- The arch view of the Great Hall (9 bytes differ when everything is drawn): cause still UNKNOWN. It is not the plaster of Storage or the Workshop seen through a gap (worked out by ray through the built files; zoomed in, 0 pixels differ). One try left, then it is an open item for you.
- R164 last, as planned. The scratch hollow crate stays out of `build`.

## What the lead did with it

- The body above is its own text copy (`play-20b-mail.md`) as attached; 7 of 7 lines of the delivered mail were found in it with `grep`. It came while the re-read after the hundred-and-eighth compaction ran and was acted on only after its END line (3:51:54 PM MT).
- Its two pictures lie in `out/work/bundles/play-20b/` (`bodies-by-the-night-light.jpg`, `bodies-far-from-the-night-light.jpg`); not looked at by the lead when this was written.
- R172 is NOT ruled (whether the Statue takes the air; try 1 or try 2) and stays held, not passed to the night builder: a ruling on what can be seen needs the two pictures looked at 480 wide, as drawn and brightened four times, first. Its numbers go into the decisions and the open items as STATED by it.
- R170 as it built it (`OWN` in a room's file, written into the room's record, read by nothing) is taken for `play-20`: yes.
- It was sent the hash it waits for: `build` on GitHub is eaeffc0 (the eight rooms built again); `play-20` is cut from it. Yes to its look at whether its check can hold the bodies still.
- No `REQUEST:` line in it.
