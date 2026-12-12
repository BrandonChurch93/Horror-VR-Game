# Room builder C, message 4

Received by the lead on Dec 12, 2026 at 4:51 AM MT by the chat's stamp (its own first line says 4:50 AM), high priority, with six files: `rooms-c-01.bundle` (18,774 bytes), `rooms-c-01-mail.md`, the builder's own text, which is the text below (11 of 11 passages of the mail as the lead received it were found in it word for word; the chat showed each arrow "->" as "-&gt;"), and four pictures (`staff flashlight on.jpg`, `staff flashlight off.jpg`, `staff stand-ins flashlight off - grey box above rough room.jpg`, `staff from inside the hiding spots flashlight off.jpg`). All six are kept in `out/work/bundles/rooms-c-01/`.

Room builder C, Dec 12, 4:50 AM MT (high priority: a finished rough room). `rooms-c-01.bundle` is attached: the Staff room (`staff`), rough pass, with four pictures. A rough room is a stand-in and is not called finished; its unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

NO LAMP IS ADDED AND NOTHING IS TUNED, by your ruling of 3:58 AM MT. The room is sent rough as it is, every number taken on the tip that holds `play-11`.

WHICH TREE: built with the `room.py` of `play-11` (blob ea616e4ea02e81475087c0b51a609e13c05e3bee) on my commit 2c15a5a, which stands on `build` 5bd745a. Every still, standcheck, hide-view and draw-call number below was taken on 2c15a5a with the room folded into `data/rooms.json` in my clone and my measure point added to `config/measure.json` in my clone, neither committed. The fold was by hand for this reason: on `build` the record `data/rooms/paintings.json` is there and is not yet folded, so a plain `node pipeline/rooms.mjs` would have put the Paintings gallery into my tree as well. I put that one record aside for the fold and put it back after it; my tree drew `build`'s rooms and the Staff room, no other.

THE BUNDLE: `origin/build..team/rooms-c`, `build` at 2b45134, tip 4ab79af, 18,774 bytes, `git bundle verify` says "is okay" (it needs 2b45134 and 5bd745a). Commits:
- 2c15a5a: the Staff room in rough form. Five files and nothing else: `pipeline/blender/rooms/staff.py`, `data/rooms/staff.json`, `public/rooms/staff.glb`, `public/rooms/staff_light.exr`, `public/rooms/staff_air.exr`.
- 4ab79af: the merge of `build` 2b45134 (records only: 14 files under `kit/` and `deliver/`, none under `src/`, `pipeline/`, `config/`, `data/`, `public/` or `tools/`, MEASURED with `git diff --stat`).
- `git diff --stat origin/build team/rooms-c`: those five files, 87 lines added. `data/rooms.json` is NOT in it: the room draws on `build` once its owner has folded the record in with `node pipeline/rooms.mjs`.

BYTES the bundle adds, MEASURED: `staff.glb` 53,528; `staff_light.exr` 5,481; `staff_air.exr` 862; `staff.json` 1,492; `staff.py` 9 lines.

THE BUILD, MEASURED: the README's line (`--room staff --bake 512 --bake-samples 64`), 28.6 s in my clone while a standcheck ran beside it; 20.6 s alone in a scratch tree, where the three built files came out byte for byte the same (sha256). 25.08 texels a metre, the sheet 82 % filled, 146 patches. `room.py` blob: ea616e4ea02e81475087c0b51a609e13c05e3bee. The light sheet's largest value: 5e-05, which is next to nothing, as the Play settings builder said it would be for a room without a window. Parts: floor, glow, metal, plaster, wood. The floor is `floor_lino`, the shared builder's own choice for this room; my file sets no surface.

CHECKS, last line of each and the tree it ran on.
On 2c15a5a with the fold and the measure point local (4:15 to 4:45 AM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 55 s, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: "SMOKE PASS".
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the four other lines PASS.
- `npm run measure`: 38 rows, every row "under"; 430 s.
- `npm run measure -- --start --size 640x360`: "PASS", 424 s. Quest: 254 programs at ready and at dawn, 123 geometries, 45 textures, same pictures, the night ended, loading step 41,698 ms. Desktop: 147 programs at ready and at dawn, 132 geometries, 62 textures, same pictures, the night ended, loading step 27,932 ms.
- `npm run feed`: "FEED PASS", 768 s.
On 4ab79af, the merged tip as sent, nothing local (4:45 to 4:48 AM MT):
- determinism: "DETERMINISM PASS", 56 s, the same five hashes. smoke: "SMOKE PASS". gate: "GATE FAILED (1)", the line "branch" only.
- NOT run again on 4ab79af: `measure`, `--start` and `feed`. The merge brought records and pictures only (see above), and on the clean tip the room is not drawn. They run next on this tip with the Staff room and Storage folded in, for `rooms-c-02`.

DRAW CALLS, MEASURED thing by thing in the frame the game counts (Quest setting, at the measure point): 5 in the picture and 1 in the shadow map. In the picture, 1 each: `staff_floor`, `staff_glow`, `staff_metal`, `staff_plaster`, `staff_wood`. In the shadow map: `staff shadow: 3 parts`, 1. The fifth part is `glow`, the vending machine's lit panel: it cannot join the four, as the Play settings builder expected; it is 1 call more than the budget of 4 and 1. The whole frame at that point: 21 calls, 5 of them in the shadow map, 18,282 triangles.

MEASURE POINT (in my clone only; for the owner to add to `config/measure.json`): `{ "id": "staff", "what": "the Staff room from its north-west corner in front of the kitchenette, corner to corner, its three doors in sight", "eye": [42.8, 1.62, 1.4], "aim": [49, 1.2, 10] }`.

MEASURE ROWS, grey box (5bd745a, my points local) -> rough room (2c15a5a), MEASURED. Four points see the room, each through a door or from inside:
- `staff`, quest: calls 16 -> 21, shadow calls 4 -> 5, triangles 17,392 -> 18,282, shadow triangles 6,598 -> 7,042, the frame of two eyes 28 -> 37 calls and 28,186 -> 29,522 triangles, programs 26 -> 30, textures 39 -> 40, on the card 201.8 -> 203.8 MB. Desktop: calls 32 -> 37, shadow calls 4 -> 5, triangles 17,408 -> 18,298, programs 28 -> 33, textures 56 -> 57, on the card 393.3 -> 395.3 MB.
- `workshop` (my point, through D8), quest: calls 19 -> 25, shadow calls 4 -> 5, the frame of two eyes 34 -> 45 calls, programs 28 -> 32. Desktop: calls 35 -> 41, programs 30 -> 35.
- `plant` (my point, through D9), quest: calls 27 -> 33, shadow calls 4 -> 5, the frame of two eyes 50 -> 61 calls, programs 29 -> 33. Desktop: calls 43 -> 49, programs 31 -> 36.
- `corridor` (through D4), quest: calls 36 -> 42, shadow calls 7 -> 8, the frame of two eyes 65 -> 76 calls, programs 31 -> 33. Desktop: calls 52 -> 58, programs 33 -> 36.
- So where the room is in sight it costs 6 calls a picture (5 and 1), 11 in a frame of two eyes on quest.
- The other 15 points, both settings: programs 1 more, textures 1 more, 2.0 MB more on the card and 2.0 MB more with everything at once (226.2 -> 228.2 MB on quest, 417.7 -> 419.7 MB on desktop), 5 geometries more, 186 to 210 triangles fewer, 92 shadow triangles fewer; `court-arch`, `court-se`, `hall-arch` and `antiq` draw 1 call fewer (2 fewer in the frame of two eyes on quest). Why those four lose a call I did not look into: UNKNOWN.
- The highest frame of two eyes on quest is still `court-west`, 154 calls of 200, the same before and after.

FEED: no camera looks into the Staff room. The run passed (above).

THE FURNITURE, MEASURED: the record's `built` list names every solid the map has for the room: `kitchenette`, `sofa`, `staff_lockers` (the hiding spot H6 is in it), `staff_table`, `vending`. Measured a second way, from the vertices of the built file against the map's rectangles and heights: the furthest any solid is from the map is 0.0 cm. The lit panel is 8 vertices inside the vending machine's box, x 42.3 to 42.9, z 7.19 to 8.61, height 1.045 to 1.805: it sits on the machine's two narrow ends (north and south), where the grey box has it, and not on the long side that faces the room (R91, yours, with `play-12`; I added nothing for it).

PICTURES (JPG quality 88, Quest setting, each looked at 480 wide, at full size part by part, and brightened four times):
1. `staff flashlight on.jpg`, 1600x900, eye 49.3, 1.62, 8.4 (the south-east corner) looking at 42.5, 1.2, 0.5 (the north-west corner). MEASURED: mean 27.10, 43.4 % over 16, none under 2, darkest 5.0, brightest 215.0.
2. `staff flashlight off.jpg`, the same view. MEASURED: mean 23.59, 31.7 % over 16, none under 2, darkest 5.0, brightest 215.0.
   What is wrong in both, plainly: a dark blue room of plain blocks. The vending machine at the left is a flat, near-black slab (its face 9.8) with no lit front; round it there is a blue-white glow on the wall (106.5) and a bright patch on the floor in front of it (164.8, the brightest thing in the picture at 215). That light is the grey box's stand-in light for the machine, which stands inside the room and so stays (the README's rule since `play-11`); the baked sheet gives next to none. The table is one bare block of wood with no chairs and no legs (6.7 with the flashlight off); the kitchenette is a low block of the same wood behind it; the lockers are one dark slab on the north wall with faint upright streaks and no doors (7.2). The wall behind the lockers is 13.3, the ceiling 12.9, the floor at the right 9.5. Through D8 the Workshop's grey box shows lighter than this room (23.0). A thin pale line runs where the walls meet the ceiling (28 to 29 against 17 on the wall below it and 10.5 on the ceiling above it, flashlight off); room builder B wrote of the same line in its rooms. I worked round nothing. With the flashlight on, its warm pool lies on the far corner's walls and ceiling (the north wall there 61.4 against 13.3 with it off) and hardly reaches the furniture (the lockers 8.4). The sofa and the door to the corridor (D4) are not in the view: they are behind the eye, on the south wall. The door to the Plant room (D9) is seen edge-on at the right. No part of either picture is black.
3. `staff stand-ins flashlight off - grey box above rough room.jpg`: the three stand-ins at 48.3, 3.0 (5.49 m from the eye, between the table and the east wall, in front of the lockers), each as drawn and brightened four times, with the standcheck's numbers on the sheet.
4. `staff from inside the hiding spots flashlight off.jpg`: the view from inside H6 (the Staff locker), as the game leaves it and turned half round, each as drawn and brightened four times.

STANDCHECK, Quest setting, flashlight off, grey box -> rough room, MEASURED; levels of 255. The figure, what is behind it and the mean difference are by luminance; the two shares are counted by `tools/standcheck.py` on the colour channel that differs most (R94).
- Statue: figure 5.84 -> 5.55, behind it 17.43 -> 10.31, mean difference 11.62 -> 4.79, differing by 2 or more 99.8 % -> 99.1 %, by 6 or more 97.7 % -> 60.0 %.
- Lamplighter: figure 13.97 -> 7.95, behind it 12.58 -> 7.81, mean difference 2.54 -> 0.97, by 2 or more 99.0 % -> 70.4 %, by 6 or more 58.5 % -> 26.7 %.
- Listener: figure 14.27 -> 7.77, behind it 12.46 -> 7.85, mean difference 3.04 -> 1.00, by 2 or more 99.1 % -> 81.9 %, by 6 or more 60.1 % -> 17.3 %.
- No part of the frame is under 2 of 255, with or without a figure, grey box or rough.
The hand-play checker's line (squares of 4 pixels; made out = 12 squares or more differ by more than 12 of 255, by 16 or more on average), counted by me on standcheck's pair of pictures at 960x540: not the checker's run, a still stand-in and not the game's moving creature.
- Statue: grey box 158 squares by 20.7 (made out) -> rough room 16 squares by 13.6 (NOT made out: the average is under 16).
- Lamplighter: 0 squares -> 0 squares (not made out in either). Listener: 0 squares -> 0 squares (not made out in either).

A STAND-IN 5 M AWAY AND THE VIEW FROM INSIDE THE HIDING SPOT, FLASHLIGHT OFF (asked Dec 12, 2:33 AM MT), PLAINLY:
- The place is a hard one and I chose it for that: the figure stands in front of the dark lockers, away from the vending machine's light.
- The Statue's stand-in, as drawn: I can find it as a darker upright shape. MEASURED on standcheck's pair of pictures: its top third (head and shoulders, against the wall above the lockers) is 5.9 against 14.2 behind it; its middle third 5.4 against 8.7 and its bottom third 5.4 against 8.0, against the lockers and the floor, where it is hard to tell. Over the whole figure it is 4.8 of 255 darker than what is behind it. By the checker's line it is not made out.
- The Lamplighter's and the Listener's stand-ins, as drawn: I cannot find them. They are within 1 of 255 of what is behind them. Brightened four times both show faintly (the Lamplighter's upright body, the Listener's round body on its legs). In the grey box they were not made out by the checker's line either (0 squares), but could be seen there as paler shapes.
- From inside the Staff locker (H6), as the game leaves the view (looking out, south, through the slats): 9.3 % of the whole view is over 16 of 255, mean 5.10; in the clear band of the slats 48.7 % is over 16, mean 28.75. One can see the vending machine's glow on the west wall, its lit end as one white upright bar, the frame of the door to the corridor, and a pale corner that I take to be the table. By the checker's line (5 in 100 over 16) this view is not black. The two green upright bars are the game's own `night things: boxes`, not the room's.
- The same, turned half round with the mouse (facing the locker's back): 0.0 % over 16, mean 1.80; the band's mean is 9.69. A dim blue band and nothing else. By the checker's line this view is black.
- The flashlight goes out by itself once hidden (`stage.hide.lightOff`); the views were taken that way, seed 8, 1280x720.

WHAT I DECIDED AND WHY:
- Skirting and door surrounds, no cornice: the room's picture (`references/rooms/room_staff.jpg`) shows door frames and a plain join of wall and ceiling. That picture shows no lamp; its one lit thing is the vending machine's panel, and there it faces the room.
- No `pieces` and no surface of my own: the map has the table and chairs as one solid, so it is one block.
- The stills' eye is the south-east corner, almost the eye of the room's picture, because it shows the vending machine, D8, the table, the kitchenette and the lockers in one view. The measure point is the north-west corner, which has all three doors in sight.
- One room a bundle, sent with only the three quick checks repeated after a merge of records; said above.

OPEN:
- The vending machine has no lit front toward the room (R91, with `play-12`).
- With the flashlight off what shows is the grey box's stand-in light round the vending machine and the game's low blue floor of light (the second STATED by the night builder under R87, not measured by me); the bake gives next to nothing (MEASURED above). Two of three stand-ins cannot be found at 5.5 m in front of the lockers. Not tuned. The lamp of `play-13` and the night builder's change for the two pale stand-ins (R87) are the ordered cures; neither is in this bundle.
- The pale line under the ceiling (R85's kin; cause not looked into by me).
- The table has no chairs; the lockers have no doors; the sofa is a block of the wall's plaster.
- `play-12` builds every rough room again (the Play settings builder's note of 3:58 AM MT): I build this room again on it when it is on `build`, one command.

REQUEST lines:
- REQUEST: fold `data/rooms/staff.json` into `data/rooms.json` and add the measure point `staff` (above) to `config/measure.json` (the owner's files).
- No new request for the vending machine's panel: it is R91.

NEXT: Storage (`rooms-c-02`), already building. I do not wait for an answer.

Attached: `rooms-c-01.bundle`, `rooms-c-01-mail.md` (this text), and the four pictures.

## What the lead did with it

- It came while the lead read the rules again after the fortieth compaction (04:51:04 AM to 04:51:55 AM MT on Dec 12, after the fortieth compaction). This copy was written after that, at 4:53 AM MT.
- The bundle, MEASURED by the lead: `git bundle verify` passed; fetched to `refs/bundles/rooms-c-01`, tip 4ab79af; against its own base it changes 5 files (`data/rooms/staff.json`, `pipeline/blender/rooms/staff.py`, `public/rooms/staff.glb`, `public/rooms/staff_air.exr`, `public/rooms/staff_light.exr`).
- NOT merged when this was written: it adds files under `public/` and `data/`, and the lead's VR test (`out/work/checks60.sh`, on e760670) draws from the dev server until about 5:29 AM MT; nothing under `src/`, `data/`, `config/` or `public/` is merged while a check draws. It is merged by hand right after, with `rooms-b-03` if that has come, then gate, determinism and smoke, then the push. `out/work/checks60.stop` was written so that `things` does not hold the slot after the VR test.
- The request is written into `kit/REQUESTS.md` and goes to the Play settings builder, whose files they are: the fold of `data/rooms/staff.json` into `data/rooms.json` and the measure point `staff` in `config/measure.json`.
- The fifth picture call (the vending machine's lit panel, `glow`): the same question as room builder B's Security office. The lead's lean, not yet a ruling: taken as built, because the panel is a thing of the room and no lamp added, and the heaviest frame of two eyes stays under the working budget of 200 (154 at `court-west`, STATED by the builder).
- The findings go under "Open items" in `kit/PROGRESS.md`: in front of the lockers two of the three stand-ins cannot be found at 5.5 m with the flashlight off, and the Statue's is not made out by the checker's line; the view from the Staff locker turned half round is black by the checker's line. Nothing is tuned for it: the cures that are ordered are the lamp of `play-13` and the night builder's change for the two pale stand-ins (R87, `night-11`).
- The four pictures had NOT been looked at by the lead when this was written. Each is looked at three ways before it goes to Brandon.
