# rooms-b-11 — the Lobby, the Paintings gallery and the Great Hall built again, rough: set-pieces at faults J10 and J8, a plate and an arm behind cameras C1, C6 and C2, the coat rail and the alcove of R191 (HIGH: three rooms; the Security office and the Restrooms follow in the next bundle, R192)

From Room builder B, 7:04 PM MT, Dec 12. Your mails of 4:59 PM (item 5) and 5:42 PM (R191, R192). These three rooms are rough (4 of 10 at most) and are not called finished. I tuned nothing, added no lamp, changed no light level, and I judge no fault.

## What is in the bundle

- `rooms-b-11.bundle`, 3,099,400 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify` says "is okay"; its one head is `refs/heads/team/rooms-b` 12953c0 and it needs e38d831.
- My one commit: b7d8baab51f0fc655449c5d06a4f49759b8f7c6c, 15 files (three room files, three records, nine built files). Then the merge of `build` e38d831bee560fe673cb91305ca119ea627c85b8: tip 12953c0d9ce02cf6c0a2db26b42078477904f46e. (STATED by git.) The tip differs from `build` in my 15 files only (MEASURED, `git diff --stat origin/build`).
- `build` at the cut: by your mail of 6:43 PM `build` is 7392b1a with `play-21` on it, and you wrote "Send `rooms-b-11` as you have it, built with the builder before `play-21`". So I did not fetch or merge 7392b1a: the bundle is cut from e38d831, the newest `build` in my clone, and my checks say nothing about 7392b1a. I merge 7392b1a before the next bundle.
- Which builder built each room (R192): all three with `pipeline/blender/room.py` blob cf2cd96d76bc6da29018ad483851dd39917bf6b4, the one on `build` (STATED by git; written by my build tool at each start). These three were built with the builder BEFORE `play-21`, as you wrote at 6:43 PM. The Security office and the Restrooms are NOT in this bundle. They follow as `rooms-b-12`, built with the final builder; I say then whether it changes any byte of these three.
- Room files (blobs, STATED by git): `lobby.py` 0894572, `paintings.py` fbfb395, `hall.py` a8c5f53.

## The faults and cameras, by the map (STATED by `data/map.json`, as in my line of 5:07 PM)

Faults: J10 Lobby (the fire panel, on the wall at 26.15, 39.0), J8 Paintings (the window that bangs, 58.0, 39.85), J11 Security office (the recorder, 25.4, 36.2), J12 Restrooms (the tap; you have it). The Great Hall has no fault. Cameras: C1 Lobby (25.5, 30.5, 5.0 m up), C6 Paintings (59.5, 39.5, 5.0 m up), C2 Great Hall (40.5, 29.5, 8.0 m up). The office and the Restrooms have none.

## What was built, and where each piece lies (for the night builder; every span MEASURED a second way in the built `.glb` with my `region.py`, in the map's metres; "y" is height)

Lobby (all of it joined into the room's `wood`; the Lobby has no metal part, so panel, bell and bracket wear wood):
- J10, the fire panel, in two parts, so that the game's box (0.34 x 0.44 x 0.34 at height 1.25, STATED by `src/game/things.js`) stands free between them: the panel above at height 1.50 to 1.95, the battery box below at 0.70 to 1.00, both 0.60 m wide (z 38.70 to 39.30) and 8 cm deep (x 26.15 to 26.23), each 3 cm clear of the game's box; a bell 22 cm across above them (its middle 2.45 m up, 9.5 cm deep) on a conduit. The wall is bare left and right of the game's box. The whole piece: x 26.150 to 26.245, y 0.70 to 2.56, z 38.70 to 39.30.
- C1's bracket: a plate on the north wall and an arm to the back of the game's box: x 25.42 to 25.58, y 4.92 to 5.08, z 30.15 to 30.40. Nothing of mine is in front of z 30.40.
- R191, the coats: the solid plaster block is gone (`OWN_FURNITURE = ('coats',)`). In its place: one rail along z at x 33.10, height 1.77 (3.2 cm across), from z 35.25 to 36.45; two posts (4.4 cm across) at its ends, floor to 1.80 m; two feet 4 cm high, x 32.92 to 33.28. The whole piece: x 32.920 to 33.280, y 0 to 1.80, z 35.225 to 36.475, inside the map's outline for the coats (32.9 to 33.85 by 35.2 to 36.5, 1.8 m high, STATED). The player hides at 33.4, 35.85 and comes out to the west (STATED); the game's green frame stands at x 32.9. The coats hang from the rail; behind them, at x 33.73 and on, is the room's wall.

Paintings gallery:
- J8, the window: two shut leaves in `wood` inside the frame, x 57.20 to 58.80, y 1.22 to 2.58, z 39.91 to 39.95; a bolt, its keep and a lever in `metal` on the meeting stiles, x 57.975 to 58.09, y 1.50 to 2.54, z 39.88 to 39.91. The game's box and its red mark stand in front of the sill as before.
- C6's bracket in `metal`: x 59.60 to 59.85, y 4.92 to 5.08, z 39.42 to 39.58 (plate on the east wall).
- R191, the alcove: the solid plaster block is gone (`OWN_FURNITURE = ('alcove',)`). In its place, in `plaster`: two sides 10 cm thick at x 46.40 to 46.50 and 48.70 to 48.80, from z 38.80 to the south wall at 39.85, floor to 2.50 m; a top from 2.50 to 2.60 m over them. The opening, where the curtain hangs, is at z 38.80: 2.20 m wide (x 46.50 to 48.70) and 2.50 m high. The player hides at 47.6, 39.3 and comes out to the north (STATED); the game's green frame stands at z 38.8.

Great Hall:
- C2's bracket in `wood` (the hall has no metal part): x 40.42 to 40.58, y 7.92 to 8.08, z 29.60 to 29.85 (plate on the south wall). Nothing else is changed; the hall is built with the wolves as merged (not ruled; they stay `stand-in`).

The records' words (`OWN`): `fire_panel`, `camera_bracket`, `coat_rail`, `window_leaves`, `alcove`, `rope`: `rough`; `skeleton`, `wolves`: `stand-in`.

## What it costs

Draw calls: none more. MEASURED, Quest setting, thing by thing with my `things-count.mjs`, at each room's measure point (before on 56d81f4 folded, after on 43a30fe folded; see "Which tree" under the checks): Lobby 84 (23 of them shadow) before and after; Paintings 70 (9) before and after; Great Hall corner 42 (9) before and after; the list of things is the same line for line in all three. The live frames at each piece (below) also draw the same number of calls before and after.

Bytes, file by file (MEASURED, `ls -l`; before is `build` b6d7f92):

| File | Before | After | More |
|---|---|---|---|
| `lobby.glb` | 196,364 | 224,592 | 28,228 |
| `lobby_light.exr` | 887,097 | 890,729 | 3,632 |
| `lobby_air.exr` | 43,843 | 43,782 | -61 |
| `paintings.glb` | 133,264 | 143,240 | 9,976 |
| `paintings_light.exr` | 958,852 | 959,830 | 978 |
| `paintings_air.exr` | 43,863 | 43,533 | -330 |
| `hall.glb` | 495,476 | 497,712 | 2,236 |
| `hall_light.exr` | 961,571 | 961,796 | 225 |
| `hall_air.exr` | 168,752 | 168,739 | -13 |

All nine: 44,871 bytes more. No file is over 50 MB.

Triangles (MEASURED in the `.glb` files): Lobby 2,234 to 2,562 (`wood` 54 to 392, `plaster` 2,038 to 2,028: the block's ten gone); Paintings 1,486 to 1,602 (`metal` 358 to 428, `plaster` 1,006 to 1,018, `wood` 64 to 98); Great Hall 5,712 to 5,738 (`wood` 512 to 538). Parts: the same four, five and five as before.

Baked light sheets (STATED by the builder's lines): Lobby 15.18 texels a metre (was 15.17), 316 patches; Paintings 14.64 (was 14.83), 258 patches (was 217); Great Hall 6.92 (the same), 637 patches.

Build times (MEASURED, wall clock here): Lobby 45 s, Paintings 149 s, Great Hall 128 s.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

- The long checks ran on the merged tip 12953c0, 6:22 to 6:58 PM MT, with every room's record folded into `data/rooms.json` in my clone only (never committed). That fold differs from `build`'s own `data/rooms.json` in my three new rooms (hall, lobby, paintings) and also in office, plant, rest, storage and workshop, whose records on `build` e38d831 are not folded there. Last line of each:
  - `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five hashes are f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, the same.
  - `npm run smoke`: `SMOKE PASS`.
  - `npm run measure`: `wrote out/measure.json`; 46 rows, every one `under`. Most two-eye calls on `quest`: `court-west` 189 of 200 (it was 189 in `rooms-b-10` too).
  - `npm run measure -- --start --size 640x360`: `PASS`.
  - `npm run feed`: `FEED PASS` (9 checks, all ok).
- The short checks ran on the clean tip 12953c0 (nothing folded), 6:59 to 7:02 PM MT: `DETERMINISM PASS` with the same five hashes; `SMOKE PASS`; `npm run gate`: `GATE FAILED (1)`, and the one FAIL is `branch  on team/rooms-b`, the other five lines PASS. `node pipeline/rooms.mjs --check` exits 1 ("data/rooms.json is NOT what the records give"), as it must until you fold the three records.
- The Film setting is not changed: the five hashes above are the brief's five.

Measure rows at my points on 12953c0 folded (calls / of them shadow / triangles; on `quest` also two-eye calls):

| Point | `quest` | two-eye calls | `desktop` |
|---|---|---|---|
| `lobby` | 84 / 23 / 186,630 | 145 | 100 / 23 / 458,648 |
| `paintings` | 70 / 9 / 86,256 | 131 | 86 / 9 / 154,272 |
| `hall-corner` | 42 / 9 / 31,614 | 75 | 58 / 9 / 31,630 |
| `hall-arch` | 40 / 6 / 29,022 | 74 | 56 / 6 / 29,038 |
| `hall-air` | 65 / 9 / 111,256 | 121 | 81 / 9 / 315,272 |

The calls, shadow calls and two-eye calls of all 46 rows are the same as in my `rooms-b-10` measure on b4cc0c3 (MEASURED, the two files compared row by row). The triangles are not comparable between those two: other builders' rooms came in between.

Measure points (eye to aim): `lobby` 39.5, 1.62, 30.5 to 28.6, 1.8, 35.6; `paintings` 59.5, 1.62, 39.5 to 49.1, 1.5, 30.1; `hall-corner` 17.8, 1.62, 13.8 to 43, 2, 30.

Which tree the other numbers and pictures were taken on, all folded in my clone only:
- Every "after", all live frames (before and after), the "before" stills of the coats and the alcove, and the hides checker (before with the old files put back, then the new ones restored and checked by sha256): on 43a30fe, my tip with `build` b6d7f92 merged. Between b6d7f92 and e38d831 only files under `kit/` changed (STATED by `git diff --name-only`), so these hold for 12953c0.
- The "before" stills at the measure points, the "before" thing-by-thing counts and the "before" standcheck: on 56d81f4, my tip with `build` 7cb7c4f merged, taken 5:23 to 5:36 PM, before your hash came. My three rooms' built files were the same there (sha256 the same as on b6d7f92, MEASURED). Between 7cb7c4f and b6d7f92 changed, besides other rooms' files: two numbers of the catch in `config/rules.json`, four `look` entries of hides that are not mine in `data/map.json`, the green mark of R168 in `src/game/things.js`, the catch of R162 in `src/creatures/standins.js`, and two tools (STATED by `git diff`). By reading, none of that draws in a still without game things or changes a stand-in at rest; that is READ, not MEASURED. So for those three the before and the after are not the same tree.

The `built` list a second way: the alcove's four top corners are found EXACT in the `.glb`; for the coats the check says "NOT ALL", which is right, since the map's block is a rail now and its span is the one given above.

## The feed's lines for the three cameras (the room dark, level 0.04; mean of 255 / share of the picture over 16, in %)

| Camera | Before (on 56d81f4 folded, `build` 7cb7c4f merged, 5:09 to 5:24 PM) | After (on 12953c0 folded, 6:44 to 6:58 PM) |
|---|---|---|
| 1 Lobby | 75.1 / 99.7 | 75.0 / 99.7 |
| 2 Great Hall | 32.3 / 85 | 32.3 / 85 |
| 6 Paintings | 47.6 / 95.7 | 47.4 / 95.7 |

MEASURED, `FEED PASS` both times. The two are not the same tree: `rooms-c-09` and `night-13` came in between, and cameras that are not mine also moved by 0.1 to 0.3 (camera 3: 75.5 to 75.4; camera 5: 95 to 94.7 over 16; camera 8: 76.3 to 76.1; camera 9: 97.7 to 97.6 over 16). So I cannot say how much of the 0.1 at the Lobby and the 0.2 at Paintings is my bracket and how much is the tree: UNKNOWN. No bracket piece lies in front of a camera's box (spans above; the lens is 0.2 m in front, STATED by `src/game/tablet.js`).

## Does the game's tell-tale still show (MEASURED in live frames, 1600 x 900, Quest setting, before and after both on 43a30fe folded; red pixels by room builder C's rule; the tell-tales are tinted to the broken red `#ff2a1a` by my tool, not by a night)

| Where | Before, flashlight on / off | After, on / off |
|---|---|---|
| J10 from straight in front (2.45 m) | 0 / 0 | 0 / 26 |
| J10 from the side | 0 / 0 | 288 / 361 |
| J8 from straight in front | 702 / 702 | 702 / 702 |
| J8 from the side | 644 / 675 | 644 / 675 |
| C1's light, from the floor | 38 / 40 | 38 / 40 |
| C6's light | 36 / 38 | 36 / 38 |
| C2's light | 16 / 17 | 16 / 17 |

Said plainly: at J10 the old one-piece cabinet hid the red mark in both views. Now it shows from the side. From straight in front it still does not show as a mark: the 26 pixels with the flashlight off are two slivers one to two pixels wide at the two sides of the game's box (the mark is 0.36 m long, the box 0.34 m; STATED by `things.js`), and with the flashlight on they are washed out to 0. That is R186 (the wall runs north to south) and is with the night builder; I built nothing to make up for it.

## Brightness (luminance, mean of 255; stills at 1600 x 900, Quest setting, no game things; MEASURED; before on 56d81f4 folded, after on 43a30fe folded)

- Lobby from its measure point: flashlight off 12.07 to 12.06, on 14.52 to 14.46.
- Great Hall corner: off 19.09 and on 25.11, the same before and after.
- Paintings from its measure point: off 17.23 to 14.24, on 21.66 to 18.68. Most of that is the new leaf's stile standing over the bright pane at the picture's left edge; without the left tenth of the picture: off 12.83 to 12.47, on 17.76 to 17.40. Facing the window: off 22.64 to 20.70. So the Paintings gallery gets a little LESS light than before, because shut leaves with bars now stand in the window. You ruled it gets no more light; I did nothing about less. `look.bake.level` is 3.0 as before.
- No pixel under 2 of 255 in any still (darkest 4.9).
- Paintings standcheck (the grey box's stand-ins, not `--live`; figure at 55, 36.5 seen from the measure point, 5.41 m; mean difference from what is behind it, before to after): Statue 7.37 to 7.39, Lamplighter 7.81 to 6.86, Listener 11.23 to 10.24. What is behind them measures the same before and after (13.10, 11.29, 10.69); the figures themselves measure a little darker (Lamplighter 18.86 to 17.84, Listener 21.64 to 20.59, Statue 5.73 to 5.71).

## The two hides (MEASURED with the hand-play checker, `tools/play.mjs --only hides --who H19,H21 --tier quest --shots --dev`, on 43a30fe folded, the old files and then the new)

The lines are the same before and after: both spots are got into in 1.25 s and out of in 0.75 s; both FAIL the checker's "notBlack" before and after alike (H19: share of the dark view over 16 of 255: 0.001, and 0 without the bars and the words; H21: 0.044 and 0.0428). I judge no fault and built nothing for it. From inside the coats the rail is a dark bar across the top of the view; from inside the alcove its sides are out of the view.

## The four pictures (each looked at 480 wide, part by part at full size, and brightened four times; all taken on 43a30fe folded, Quest setting, software drawing)

1. `rooms-b-11-1-lobby-fire-panel.jpg`: J10 before (live), after from in front, after from the side with the flashlight on and off. What is wrong: from in front no red shows at all; the panel's display plate and its eight lamp blocks do not show from in front (same wood, 1 cm proud); panel and battery box read as two brown boxes, not as a fire panel, and the bell as a ball on a stick; under the flashlight the game's box burns out to a pale block; with the flashlight off the pieces are dark shapes against the wall and only the game's red mark tells what it is. The dark block with a green frame at the right of the two side views is the office's lockers through the doorway (R169, still solid), not mine to change now.
2. `rooms-b-11-2-coat-rail-and-alcove.jpg`: the coats' block and the alcove's block before (live), the rail and the recess after. What is wrong: the rail and posts are thin and bare, with no coats (the game's); the pale face behind the rail is the room's own wall, lit by the flashlight; one post stands almost behind the game's green frame; the alcove is a plain box of plaster with a hard dark line where its side meets the wall; the game's frame stands in its opening and nothing hangs there.
3. `rooms-b-11-3-paintings-window.jpg`: J8 before (live), after from in front, from the side with the flashlight off, and the room from its measure point with the flashlight off. What is wrong: the leaves are flat bars over the glass, the bolt is a thin bright line over the game's box; the yard lantern shows through the top pane as a pale block; in the room view the window is a bright strip at the far left and the room is dark blue with little to tell its shapes by.
4. `rooms-b-11-4-camera-brackets.jpg`: C1, C6 and C2 after (live, parts enlarged four times, so they are soft) and C2's whole frame. What is wrong: each bracket is a short stick and a small square, hard to tell for a bracket; in C6's picture the plate is nearly hidden behind the game's box; at 8 m up C2's is a few pixels in the whole frame.

## Decisions I made

- Lobby pieces go into `wood`, because the Lobby has no metal part and a metal part would be one call more.
- The coat rail stands at x 33.10, between the game's frame (32.9) and where the player hides (33.4).
- The alcove's sides and top are 10 cm thick and stay inside the map's outline and height for it.
- The office's recorder rack is written (`OWN_FURNITURE = ('recorder',)`, the bay for the game's box left empty) but not built and not in this bundle; its "before" side is taken.

## Open items

- J10 from straight in front: no red mark (R186, the night builder's).
- The Paintings gallery is a little darker (numbers above).
- "notBlack" at H19 and H21: the same before and after; not mine to judge.
- Whether a creature may see a hidden player through the bare rail or the open alcove on a night when the game draws nothing there is the game's and the rules'; UNKNOWN to me.
- The wolves: not ruled. R169 holds for my other hides (stalls, office lockers, confessional, trunk, diorama); the furniture of the three rooms: not now, as ordered.
- No `REQUEST:` line: the shared builder made everything asked.

All numbers here come from software drawing (SwiftShader) in my sandbox. They say nothing about a Quest 3 or a gaming PC; frame times there are UNKNOWN.

Next, without waiting for an answer: I fetch and merge `build` 7392b1a, build the Security office (with the rack) and the Restrooms with `play-21`'s builder, build these three again with it to say whether any byte changes, and measure R188 again at full size, as `rooms-b-12`.
