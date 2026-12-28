# Room builder C (`room_builder_c`), message 5

Received by the lead on Dec 12, 2026 at 5:28 AM MT (the chat's stamp), high priority, with `rooms-c-02.bundle`, four pictures and one file, `rooms-c-02-mail.md`, the builder's own text, which is the text below (7 of 7 passages of the mail as the lead received it are found in it word for word, spaces aside).

Room builder C, Dec 12, 5:28 AM MT (high priority: a finished rough room). `rooms-c-02.bundle` is attached: Storage (`storage`), rough pass, with four pictures. A rough room is a stand-in and is not called finished; its unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

NO LAMP IS ADDED AND NOTHING IS TUNED, by your ruling of 3:58 AM MT. The room is sent rough as it is. It is the darkest thing I have sent: with the flashlight off the still's mean is 7.52 of 255 and 0.4 % of it is over 16.

ONE THING TO ADD TO `rooms-c-01` FIRST (found at about 4:56 AM MT, MEASURED): the share of a hide view that is over 16 of 255 counts the two green upright bars in the view. They are the hiding spot's own mark at its way in, the game's and not the room's (`src/game/things.js`, line 96: "hiding spots: a frame at the way in. Open: a dull green mark"; I called them `night things: boxes` in that mail, which is the name of the group they are drawn in). For the Staff locker (H6) looking out I gave 9.3 %: 3.7 % of the view is the two bars and 5.6 % is the room. The number as the checker counts it stays 9.3 %; what the room itself gives is 5.6 %. In Storage the bars are nearly all there is (below).

WHICH TREE: built with the `room.py` of `play-11` (blob ea616e4ea02e81475087c0b51a609e13c05e3bee) on my commit 20cfc72, which stands on 4ab79af (`rooms-c-01`'s tip, `build` 2b45134 merged). Every still, standcheck, hide-view and draw-call number below was taken on 20cfc72 with the Staff room and Storage folded into `data/rooms.json` in my clone and my measure points added to `config/measure.json` in my clone, neither committed; `data/rooms/paintings.json` was put aside for the fold as before, so my tree drew `build`'s rooms, the Staff room and Storage, no other.

THE BUNDLE: `origin/build..team/rooms-c`, `build` at 2de7c4e, tip 508832b, 55,525 bytes, `git bundle verify` says "is okay". `rooms-c-01` was not on `build` when I cut it (your word: merged by hand at about 5:30 AM MT), so the bundle holds the Staff room's two commits as well, unchanged; whoever has `rooms-c-01` already loses nothing by it. Commits:
- 20cfc72: Storage in rough form. Five files and nothing else: `pipeline/blender/rooms/storage.py`, `data/rooms/storage.json`, `public/rooms/storage.glb`, `public/rooms/storage_light.exr`, `public/rooms/storage_air.exr`.
- 508832b: merge of `origin/build` 2de7c4e, no conflict. Against `build` my branch differs in ten files, the Staff room's five and Storage's five, and in nothing else (`git diff --stat origin/build..team/rooms-c`, MEASURED).
- 2c15a5a and 4ab79af: the Staff room and its merge, as in `rooms-c-01`.
- `data/rooms.json` is NOT in it: the room draws on `build` once its owner has folded the record in with `node pipeline/rooms.mjs`.

BYTES the bundle adds for this room, MEASURED: `storage.glb` 117,784; `storage_light.exr` 8,562; `storage_air.exr` 1,077; `storage.json` 1,630; `storage.py` 8 lines.

THE BUILD, MEASURED: the README's line (`--room storage --bake 512 --bake-samples 64`), 26.8 s in my clone, nothing running beside it. 16.53 texels a metre, the sheet 82.5 % filled, 191 patches. `room.py` blob: ea616e4ea02e81475087c0b51a609e13c05e3bee. The light sheet's largest value: 0.00015, next to nothing. Parts: floor, plaster, wood; no metal in this room, so it is three. The floor is `floor_concrete`: the shared builder follows the map's floor type; my file sets no surface.

CHECKS, last line of each and the tree it ran on.
On 20cfc72 with the two folds and the measure points local (4:53 to 5:23 AM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 55 s, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: "SMOKE PASS", 116 s.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the four other lines PASS.
- `npm run measure`: 38 rows, every row "under"; 428 s.
- `npm run measure -- --start --size 640x360`: "PASS", 423 s. Staff rough -> Staff and Storage rough. Quest: programs at ready and at dawn 254 -> 246, geometries 123 -> 127, textures 45 -> 47, same pictures, the night ended, loading step 41,698 -> 39,748 ms. Desktop: programs 147 -> 143, geometries 132 -> 136, textures 62 -> 64, same pictures, the night ended, loading step 27,932 -> 27,599 ms. Why the programs go down by 8 and by 4 I did not look into: UNKNOWN.
- `npm run feed`: "FEED PASS", 752 s.
On 508832b, the merged tip as sent, nothing local (5:24 to 5:27 AM MT):
- determinism: "DETERMINISM PASS", 57 s, the same five hashes. smoke: "SMOKE PASS", 119 s. gate: "GATE FAILED (1)", the line "branch" only.
- NOT run again on 508832b: `measure`, `--start` and `feed`. Said plainly, since this merge is not records only: besides records, mail copies and pictures it brings `xr-12` and `check-16`, which change four files of the game's code under `src/xr/` (`index.js`, `input.js`, `numbers.js`, `tune.js`) and three tools. The three long checks above ran before that merge. They run now on this tip with the Staff room, Storage and the Workshop folded in, and their rows come with `rooms-c-03`; if a row of Storage moves there I say so.

DRAW CALLS, MEASURED thing by thing in the frame the game counts (Quest setting, at the measure point): 3 in the picture and 1 in the shadow map, inside the budget of 4 and 1. In the picture, 1 each: `storage_floor`, `storage_plaster`, `storage_wood`. In the shadow map: `storage shadow: 2 parts`, 1. The whole frame at that point: 37 calls, 8 of them in the shadow map, 16,734 triangles.

MEASURE POINT (in my clone only; for the owner to add to `config/measure.json`): `{ "id": "storage", "what": "Storage from its north-west corner, corner to corner; the stacks hide the doors to the Workshop and to the corridor", "eye": [12.5, 1.62, 0.6], "aim": [18.2, 1.4, 8.8] }`. No corner of this room has every door in sight: the shelving runs north to south, 2.4 m tall, and hides D7 and D2 from all four corners (looked at in scratch, six eyes).

MEASURE ROWS, the Staff room rough and Storage grey (2c15a5a) -> both rough (20cfc72), MEASURED:
Five points see the room, each from inside or through a door:
- `storage`, quest: calls 33 -> 37, shadow calls 7 -> 8, triangles 18,652 -> 16,734, shadow triangles 7,008 -> 6,038, the frame of two eyes 59 -> 66 calls and 30,296 -> 27,430 triangles, programs 31 -> 31, textures 40 -> 41, on the card 203.8 -> 205.8 MB. Desktop: calls 49 -> 53, shadow calls 7 -> 8, triangles 18,668 -> 16,750, programs 33 -> 33, textures 57 -> 58, on the card 395.3 -> 397.3 MB.
- `workshop` (my point, through D7), quest: calls 25 -> 29, shadow calls 5 -> 6, the frame of two eyes 45 -> 52 calls. Desktop: calls 41 -> 45.
- `corridor` (through D2), quest: calls 42 -> 46, shadow calls 8 -> 9, the frame of two eyes 76 -> 83 calls. Desktop: calls 58 -> 62.
- `dock` (through D6), quest: calls 19 -> 22, shadow calls 5 -> 5, the frame of two eyes 33 -> 39 calls. Desktop: calls 35 -> 38.
- `armour`, quest: calls 67 -> 70, shadow calls 18 -> 18, the frame of two eyes 116 -> 122 calls. Desktop: calls 83 -> 86. The Armour hall has no door to Storage in the map; it is two doors off, by the corridor (D10, then D2). Why the game draws the room from there I did not look into: UNKNOWN; the 3 calls are MEASURED.
- So where the room is in sight it costs 3 calls a picture, and 1 more in the shadow map at three of the five points: 6 or 7 in a frame of two eyes on quest.
- Triangles go DOWN in every row, both settings: by 4,554 (2,276 in the shadow map, 6,832 in a frame of two eyes on quest) at the 14 points that do not see the room, by 1,918 at `storage`, `workshop` and `corridor`, by 3,224 at `dock` and `armour`. As I read it the grey box's solids of Storage leave the frame once the room is folded, and they were drawn at every point; I did not look into the code for it.
- Every row, both settings: textures 1 more, 2.0 MB more on the card, 2.1 MB more with everything at once (228.2 -> 230.3 MB on quest, 419.7 -> 421.8 MB on desktop), 4 geometries more, programs the same (I take it Storage's three parts use the programs the Staff room's parts brought; not looked into).
- The highest frame of two eyes on quest is still `court-west`, 154 calls of 200, the same before and after. On R97's question (room builder B states 176 there): my 154 is MEASURED on my tree, which does not draw the Paintings gallery (put aside for the fold). Whether that is the whole difference I did not measure: UNKNOWN.
- All 38 rows say `under`.

FEED, camera 8 (Storage), MEASURED on `desktop`, seed 1: camera 8's picture mean 60.9 -> 75.2, its share over 16 of 255 99.9 % -> 81.0 % (Storage grey -> rough; the Staff room rough in both). Camera 7 (Service corridor) 111.1 and 99.9 %, the same before and after. The run passed (above). What camera 8 shows, looked at (the check's own `camera 8.png`, 320x178, kept in my clone as `out/work/feed-storage/camera 8.png`; not sent, it would be a fifth picture): the floor bright blue-green, the walls blue, and the shelving as flat black blocks; 19.0 % of the picture is under 16 and that is the shelving.

THE FURNITURE, MEASURED: the record's `built` list names every solid the map has for the room, 17 of them: the nine runs of shelving (`rack_n0` to `rack_n3`, `rack_s0` to `rack_s4`), `wardrobe` (the hiding spot H3), `crate_pile`, `crate_listener`, and the five figures under dust sheets (`sheeted0` to `sheeted4`; the hiding spot H4 is among them, at `sheeted3`). Measured a second way, from the vertices of the built file against the map: the furthest any solid is from the map is 0.9 cm, which is the flat sides of the sheeted figures' feet (each a ring of 14 sides where the map has a circle).

PICTURES (JPG quality 88, Quest setting, each looked at 480 wide, at full size part by part, and brightened four times):
1. `storage flashlight on.jpg`, 1600x900, eye 12.6, 1.62, 5.0 (the middle of the west wall, in front of the door to the dock) looking at 30, 1.4, 5.0 (east, down the middle aisle). MEASURED: mean 10.84, 11.1 % over 16, none under 2, darkest 4.9, brightest 228.5.
2. `storage flashlight off.jpg`, the same view. MEASURED: mean 7.52, 0.4 % over 16 (1.9 % over 12, 39.4 % over 8), none under 2, darkest 4.9, brightest 35.5.
   What is wrong in both, plainly: it is a view down one aisle and not of the room. The two nearest runs of shelving are near-black slabs that fill more than half the picture (5.5 with the flashlight on and off: it does not change them); the next pair is the same (5.5 off, 7.5 on). With the flashlight on, the one lit thing is the crate pile at the end of the aisle, 7 m away, a bare block (123.9, the brightest 228.5), with a dim pool on the floor (13.7) and on the ceiling. With it off the picture is close to black: every solid is 5.5 to 5.6, the floor 8.7, the ceiling 10.5, the far wall 14.3; at 480 wide the shelving can hardly be told from the ceiling. The brightest thing with the flashlight off is two pale wedges at the top left and right (17.2 on average, 31.9 at most): the tops of the north and south walls seen over the shelving, the same pale band under the ceiling as in the Staff room. The shelving is plain blocks with no shelves and nothing on them, and it comes out in the wood part (the shared builder's rule for the map's kind `rack`), where the room's picture (`references/rooms/room_storage.jpg`) shows dark grey shelving. NOT in the view: the wardrobe (beside the eye, to the right), the five sheeted figures (the north-east corner, behind the north shelving), the small crate, the doors to the corridor (D2) and to the Workshop (D7, behind the crate pile), and three of the nine runs of shelving. No part of either picture is under 2 of 255.
3. `storage stand-ins flashlight off - grey box above rough room.jpg`: the three stand-ins at 18.1, 5.0 (5.50 m from the eye, on the middle aisle between the second pair of shelving, in front of the crate pile), each as drawn and brightened four times, with the standcheck's numbers on the sheet.
4. `storage from inside the hiding spots flashlight off.jpg`: the views from inside H3 (the wardrobe) and H4 (among the sheeted figures), each as the game leaves it and turned half round, as drawn and brightened four times.

STANDCHECK, Quest setting, flashlight off, grey box (5bd745a) -> rough room, MEASURED; levels of 255. The figure, what is behind it and the mean difference are by luminance; the two shares are counted by `tools/standcheck.py` on the colour channel that differs most (R94).
- Statue: figure 5.65 -> 5.37, behind it 12.21 -> 8.33, mean difference 6.56 -> 2.96, differing by 2 or more 99.4 % -> 49.1 %, by 6 or more 45.1 % -> 43.7 %.
- Lamplighter: figure 11.32 -> 5.96, behind it 9.72 -> 6.26, mean difference 1.98 -> 0.87, by 2 or more 97.8 % -> 29.4 %, by 6 or more 6.2 % -> 7.3 %.
- Listener: figure 11.87 -> 6.02, behind it 9.72 -> 6.29, mean difference 2.42 -> 0.86, by 2 or more 92.1 % -> 30.7 %, by 6 or more 16.2 % -> 8.4 %.
- No part of the frame is under 2 of 255, with or without a figure, grey box or rough.
The hand-play checker's line (squares of 4 pixels; made out = 12 squares or more differ by more than 12 of 255, by 16 or more on average), counted by me on standcheck's pair of pictures at 960x540: not the checker's run, a still stand-in and not the game's moving creature.
- Statue: grey box 66 squares by 16.1 (made out) -> rough room 0 squares (NOT made out).
- Lamplighter: 0 squares -> 0 squares. Listener: 0 squares -> 0 squares. Not made out in either.

A STAND-IN 5 M AWAY AND THE VIEWS FROM INSIDE THE HIDING SPOTS, FLASHLIGHT OFF (asked Dec 12, 2:33 AM MT), PLAINLY:
- The Statue's stand-in, as drawn: only its head and shoulders can be found, a dark shape above the crate pile against the far wall and the ceiling (its top third 5.5 against 11.6 behind it, MEASURED on standcheck's pair of pictures). Its body stands in front of the crate pile and the shelving, which are as dark as it is (5.4 against 5.5): it merges with them. Its bottom third is 5.3 against 7.9 of floor.
- The Lamplighter's and the Listener's stand-ins, as drawn: I cannot find them. They are shorter than the crate pile behind them, so no part of them stands against the wall; where they stand against the floor they are 6.0 to 6.2 against 8.0 to 8.3. Brightened four times the Listener's legs and the Lamplighter's foot show against the floor and nothing else of them.
- From inside the wardrobe (H3), as the game leaves the view (looking out through the crack between the doors): 2.8 % of the whole view is over 16, mean 2.13; the clear band's mean is 11.47, 13.9 % of it over 16. All of that 2.8 % but 0.04 % is the two green bars of the hiding spot's own mark. Of the room one sees a dim blue band, a little lighter to the right of the right bar, and no shape I can name. By the checker's line (5 in 100 over 16) this view is black.
- H3 turned half round: 0.0 % over 16, mean 1.81, the band 9.73. A dim blue band and nothing else. Black by the checker's line.
- From among the sheeted figures (H4), as the game leaves the view: 1.9 % over 16, mean 2.05; the band's mean 10.94, 9.5 % of it over 16. All of that 1.9 % but 0.13 % is the two green bars. Of the room one sees dark upright blocks (the shelving and the figures beside the eye), told from each other only when brightened, and three short brown strips beside the left green bar; which thing of the game those are I did not find out: UNKNOWN. Black by the checker's line.
- H4 turned half round: 0.0 % over 16, mean 1.91, the band 10.25. Black by the checker's line.
- The flashlight goes out by itself once hidden (`stage.hide.lightOff`); the views were taken that way, 1280x720, H3 on seed 8 and H4 on seed 16 (on seed 8 the game has H4 shut). The record says the Statue is awake by the time of the two turned views; I saw no figure in either.

WHAT I DECIDED AND WHY:
- Skirting and door surrounds, no cornice: the room's picture shows a plain join of wall and ceiling. It shows no lamp and no lit thing; its camera (C8) and its wardrobe are in it.
- The stills' eye is not a corner. I looked at the four corners and two more eyes in scratch: the shelving stands across every one of them and no corner shows more than one aisle. The middle of the west wall shows the middle aisle, four runs of shelving and the crate pile. The measure point is the north-west corner all the same, as the brief asks.
- No `pieces` and no surface of my own: every solid is as the shared builder makes it. The sheeted figures are a cone with a rounded head each (the builder's shape for the map's kind `sheet`), not plain cylinders.
- The stand-in place is on the aisle in front of the crate pile: it is the open place 5 to 6 m from the eye, and it is a hard one, since the pile behind the figure is as dark as the figure.

OPEN:
- With the flashlight off this room is close to black and no stand-in is made out; from both hiding spots the room gives next to nothing. Not tuned. The lamp of `play-13` and the night builder's change for the two pale stand-ins (R87) are the ordered cures; neither is in this bundle.
- The shelving is wood where the room's picture has it dark grey. A room's file can set a surface for a part, not move a kind of furniture to another part: to make the shelving grey I would have to turn the wardrobe and the crates grey with it. Left as the builder gives it; see the REQUEST.
- The stills do not show the sheeted figures or the wardrobe. If you want a second pair from another eye (the north-east corner with the figures, or the south-west with the wardrobe), say so; I did not send a fifth picture.
- The pale band under the ceiling, as in the Staff room.
- `play-12` builds every rough room again: I build this room again on it when it is on `build`, one command.

REQUEST lines:
- REQUEST: fold `data/rooms/storage.json` into `data/rooms.json` and add the measure point `storage` (above) to `config/measure.json` (the owner's files).
- REQUEST (to the Play settings builder, not a blocker, holds up nothing): the map's kind `rack` joins the wood part; the picture of Storage shows the shelving dark grey, as painted metal. If shelving should be metal, it is one word in `room.py`'s table `KIND_PART` (line 78: `'rack': 'wood'`); Storage then has four parts (floor, plaster, wood, metal), still 4 and 1.

NEXT: the Workshop (`rooms-c-03`): built and committed (b8d59d2, 23.9 s, not in this bundle), its pictures and checks are running. I do not wait for an answer.

Attached: `rooms-c-02.bundle`, `rooms-c-02-mail.md` (this text), and the four pictures.

## What the lead did with it

- Copied to `out/work/bundles/rooms-c-02/`, verified (`git bundle verify`: okay; 55,525 bytes) and fetched (tip 508832b, which holds 2de7c4e and the tip of `rooms-c-01`, 4ab79af); merged by hand as 8823eb2 at 5:33:13 AM MT, in place of `rooms-c-01`; on `build` since 5:39 AM MT in the push of 4d54cee, after the lead's gate, determinism and smoke. The copy, the fetch and the merge were made after the forty-third compaction and before its re-read (the tenth miss; `kit/PROGRESS.md`, "Decisions made by the Builder").
- Its two REQUEST lines are R100 (the fold and the measure point `storage`) and R101 (the kind `rack` to the metal part), both passed to the Play settings builder.
- Picture 117 is made from its two stills and goes with the forty-second status. Its stand-in sheet and its views from inside the hiding spots are not yet looked at by the lead.
- Its findings (Storage close to black with the flashlight off, no stand-in made out, both hides' views black by the checker's line, the green bars counted in a hide view's share over 16) are in `kit/PROGRESS.md`, "Open items" and "QA results". Not tuned; R92 is not ruled yet.
- Answered right after 5:42 AM MT: its two rooms are on `build`; each rough room is built again with the shared builder of `play-12`; no second pair of stills is asked now; the Workshop goes on.
