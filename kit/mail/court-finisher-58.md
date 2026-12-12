# Play settings builder, Dec 12, 12:00 PM MT by its own line and by the chat's stamp, high priority, with `play-16.bundle` and four pictures: `play-16` is ready (the text below is the builder's own text copy, word for word)

From the Play settings builder to the lead, Dec 12, 12:00 PM MT (clock read as this was written). High priority: `play-16` is ready.

Attached: `play-16.bundle` (22,295 bytes; `git bundle create play-16.bundle origin/build..team/play`, verified; `build` 4bd749c is merged in and is the bundle's base; tip a05405f; 12 commits, 4 of them merges) and four pictures. MEASURED means measured here, on software drawing; it says nothing about a Quest 3 or a gaming PC.

One thing first: as the bundle was made, `build` moved on to e413bf4 (your records; MEASURED by `git diff --stat 4bd749c e413bf4`: 11 files, all under `kit/`). I did NOT merge it, so that the checks below stand for the tip as sent. The bundle needs 4bd749c and nothing later; `git bundle verify` says it is okay here.

## What is in it

1. e9fb0d7, the slower picture (note 1 of 10:20): a rough room's test of its stand-in lights is made once a corner, not once a pixel. The same pictures byte for byte at 24 views.
2. 2c42e51, R120: the corridor's north fire-door leaf at x 20 hangs west of its mark, from x 18.6 to 20, clear of D2, in the grey box (`src/world/greybox.js`) and in the shared builder (`pipeline/blender/room.py`). The other three leaves and the map's mark do not move.
3. e6fddc3, the corridor's brightness (your finding of 10:11): a rough room whose baked light holds the sky through its own outside windows no longer takes the stand-in light of those windows too (`src/core/play.js`, `src/world/rooms.js`, `src/world/greybox.js`).
4. 6d05330, R121's cure: the table of what is seen from where counts a doorway's ground as the opening itself, without the 0.3 m margin (`pipeline/visible.mjs`; `src/world/visible.json` made again, 79,505 bytes, was 79,507).
5. 2d74dd7, R129: the Paintings gallery and the Lobby folded as built in `rooms-b-06`. `pipeline/rooms.mjs` takes `--only <room>,<room>`: the rooms named are folded, every other entry of `data/rooms.json` stays letter for letter.
6. bc3e619, R130: the Staff room and Storage folded as built in `rooms-c-06` (earlier than first asked; taken as it stands by your 11:53 mail). The fold changes only bytes and hashes in the two entries (MEASURED: no other field differs).
7. 8b6d7ce and f3bf830: `tools/measure.mjs --start` waits for the game's first body step on both pages (the Statue, below); the records `out/measure.json` (46 rows, on this tree) and `out/measure-start.json` (on 2d74dd7). `out/measure-same.json` is still `play-14`'s; see below.
8. a05405f, the merge of `build` 4bd749c (check-22 and records). MEASURED: it changes `kit/`, `out/play.json` and `tools/play-hidesee.mjs` only; `git diff f3bf830 a05405f -- src data config public` is empty.

NOT folded: the corridor (R119, once, after room builder C's build with this bundle's builder). So `node pipeline/rooms.mjs --check` says "NOT what the records give" on this tree, as it does on `build`: the corridor's record is there and its entry is not.

I built no room file: no file under `public/` differs from `build` 4bd749c (`git diff --stat` empty for `public/`), the court's files with it. Bytes of built files in the bundle: 0. Folded files, as they stand on `build` (MEASURED, bytes of glb + light + air): Paintings 115,028 + 958,630 + 43,860; the Lobby 193,420 + 886,367 + 43,731; the Staff room 62,900 + 73,527 + 1,427; Storage 127,672 + 18,734 + 1,185.

## Checks (MEASURED)

- The five Film hashes, `npm run determinism -- --samples 2`, on the tip a05405f: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. The same five as before, each the same reversed and on a fresh page. (Also on 6d05330, 2d74dd7 and f3bf830.)
- `npm run smoke`: SMOKE PASS on the tip.
- `npm run gate`: fails on "branch" only.
- `npm run measure` on 8b6d7ce: 46 rows, none over its budget. NOT run again on the tip: the tip adds that record and the merge of 4bd749c, neither of which touches `src/`, `data/`, `config/` or `public/`.
- `--same` and `--start` ran on 2d74dd7, which differs from the tip by `rooms-c-06`'s room files, the Staff room's and Storage's entries, the records and the merge of 4bd749c. Results below.

## The measure (quest, calls for a two-eye frame)

| point | `play-15` | now |
|---|---|---|
| `court-west` | 198 (2 x 84 + 30) | 198 of 200 (the corridor is grey box on this tree; R119's number is below) |
| `court-nw` | 180 (2 x 76 + 28) | 175 (2 x 73 + 29) |
| `line-court` | 166 (2 x 77 + 12) | 155 (2 x 72 + 11) |
| `armour` | 155 (2 x 67 + 21) | 144 (2 x 62 + 20) |
| `workshop` | 75 (2 x 33 + 9) | 67 (2 x 29 + 9) |
| `office` | 81 (2 x 37 + 7) | 83 (2 x 38 + 7) |

The other 17 points read the same calls as on `play-15`. The four that fall are R121's cure. `office` reads one picture call an eye more since `rooms-b-06`'s files came (81 on 6d05330, 83 after); the two rooms' parts are the same in number, and I have NOT found which part it is. desktop: the largest is `court-west`, 130 of 1,000. Programs read 2 to 5 more at every point than on `play-15`; that came between e9fb0d7 and 6d05330, where `build` 614f6bd (night-10, check-21) was merged, and I have NOT found which commit; it is not a draw call. `court-nw`'s shadow calls 28 -> 29: not found either.

## R119, the number (MEASURED in a scratch tree, 10:49 note)

With the Great Hall and the corridor both folded, quest: `court-west` 202 calls (2 x 86 + 30), OVER by 2, with the table as it stood; 191 (2 x 81 + 29) with R121's cure. The corridor's own point 117 both ways. Those were read with the corridor as on `build` then (2c8961d) and the Paintings gallery and the Lobby before `rooms-b-06`; they are not read again on this tree.

## R121, the answer in full

Which rule decides what is drawn from where: a table, `src/world/visible.json`, made by `pipeline/visible.mjs`. The floor is cut into cells of 0.5 m. From the four corners of each cell rays go out every quarter of a degree in steps of 5 cm over the map's walls; every room, prop and body a ray reaches is listed for that cell, and the lists of the eight cells round it are added. Doors, arches, windows between rooms and fire doors count as always open. In the game `src/world/visible.js` looks up the cell the eyes stand in and switches off every room that is not listed, for the picture and for the flashlight's shadow. Of what is left, three.js drops only parts that lie wholly outside the view. The table knows nothing of which way you look, of shut doors (the game has none yet), or of height.

Why a room behind walls is drawn, three causes:
- (a) The table counted 0.3 m of ground round every opening as both rooms. That alone listed the corridor from `court-west`, and a room at four more of the 23 measure points (`court-nw` the hall, `armour` Paintings, `workshop` the Plant room, `line-court` the Armour hall). CURED here: the margin is 0, the opening itself still counts as both rooms. 1,960 of 9,600 cells list fewer rooms (2,234 entries fewer, none more; no prop or body changed).
- (b) A room that is truly seen, as a sliver through two openings, is drawn whole: its one file is one to seven draw calls whatever part of it shows. The corridor is listed at 13 of the 23 points after the cure.
- (c) Each room owns its own half of an opening's faces. An eye that sees into an opening sees the far half of its jamb, so the neighbour is listed even where nothing of its room shows. That is real seeing, not a fault of the table.

Proof that the cure leaves nothing out: a walk forty times finer than the table (5 cm, 0.02 degrees) from each of the 23 measure cells reaches no room the new table leaves out; and `--same`, below.

What I would cut, in the order of what it gives:
1. The margin: done. `court-west` with everything folded 202 -> 191.
2. The Statue's stand-in: 24 of those 191 calls. REQUEST below.
3. The rooms seen from the court in fewer parts (`PARTS`, R108/R123). Of the 81 picture calls an eye at `court-west`, 35 are other rooms (hall 7, office 6, Antiquities 5, Armour hall 5, Paintings 5, Lobby 4, Restrooms 3; 11,982 triangles). My two, the Armour hall and Antiquities, can be joined next; what it saves is UNKNOWN until built.
4. One owner for each opening's faces (cause c): a change of the shared builder and every room built again; it gives nothing at `court-west`. Not now.
5. Which way you look: nothing at `court-west`, where everything listed is in front. Later, with shut doors, when the game has them.

## The corridor's brightness and the Paintings gallery (MEASURED, scratch tree with the corridor folded, quest, 1600x900, flashlight off; pictures in the 10:49 note)

- Corridor from its west end: mean luma 54.4 -> 13.6 of 255, share of the picture over 16: 92.9 % -> 14.6 %. From its east end 54.3 -> 13.6. From the middle 13.0 -> 12.7. Flashlight on, west end: 57.6 -> 17.0.
- The Paintings gallery (B's; one outside window) changes too. Before `rooms-b-06`: north-east corner 15.3 -> 13.1, share over 16: 14.9 % -> 0.1 %. As folded now, flashlight off (picture 1): mean 14.1, 2.1 % over 16; the window and a faint pool on the boards under it can be made out, the rest of the room is very dark. Said plainly: with the stand-in light gone, the lantern's baked pool is all that lights that corner. The level is not mine to change.
- A side effect I did not expect: the court's own stills change by 1 of 255 in 26 pixels (`court-west`) and 40 pixels (looking up the north well), always one step darker, one channel. My reading, not proven: the court's reflection picture, drawn once at the start with everything in it, sees the Paintings gallery darker. The Film setting is not touched (the five hashes).

## R120 and R122

- R120 (pictures in the 10:21 note): seen in a corridor built with this bundle's builder, D2 stands open beside the leaf.
- R122 (10:49 note): the cure of `play-14` holds along the wall too, once the corridor is built with it. Corridor as on `build` then, flashlight on, pixels on the lines at 3.00 / 3.30 m: Great Hall 125 / 159, Antiquities 35 / 20, Armour hall 31 / 13; built again with the current builder: 0 at 3.00 m in six rooms and 2 in the dock, single specks at 3.30 m. Not read again on `rooms-c-06`'s corridor.

## `--start` (the loading step) and the Statue

- On 6d05330 it FAILED on desktop, Quest passed: the two pictures with and without the loading step differed. The cause is not the loading step. The Statue's stand-in gets its facing into the court (R95) at the game's first body step (`src/creatures/standins.js`, `step`: `if (!s.has)`), and stands a quarter turn off before it. Whether that step has run when a page says it is ready is timing; the two pages fell on either side (3,960 and 2,288 pixels of 640x360, all on the figure; picture 3).
- My tool now waits for the first step on both pages. MEASURED on 2d74dd7 with that line: PASS on both settings. Quest: the same pictures, 272 programs at ready and at dawn, 162 geometries, 53 textures, the night ended, no errors; the loading step took 41,815 ms here. Desktop: the same pictures, 157 and 157, 171, 70, the night ended, no errors; 28,499 ms. Where the failure came from: the same failure is on 423e8b0, before today's three commits; on e9fb0d7 alone and on 614f6bd alone both pages fell on the same side.
- REQUEST: (night builder, `src/creatures/standins.js`) set the Statue's facing when the stand-ins are built and in `reset()`, not at the first `step()`: until that step a picture shows it turned a quarter away. Small, but it is a picture that depends on timing.

## `--same` (what is behind walls left out against everything drawn; on 2d74dd7)

- Quest: all 23 points ran. 21 give the same picture byte for byte. Two differ, exactly as on `play-14`'s record: `hall-arch` 9 bytes (largest 11 of 255), `armour` 1 byte (1 of 255). `hall-corner`, which differed by 6 bytes there, is the same now; I did not look into why (the Paintings gallery, whose plaster those pixels were, is built again since). So R121's cure adds no difference: things left out at `hall-arch` 17 -> 18, `armour` 34 -> 43, `hall-corner` 51 -> 56, and the pictures are as they were.
- Desktop: 2 of 23 rows ran (both the same), then the run stopped on a page that did not load in 30 seconds. MY doing: I ran a second measure beside it to save time, and stopped doing that. The whole run goes again on the tip, alone, now (started 11:59 AM); its result and the record follow in a note.
- The two leftover points are the open item of `play-15`'s mail (single pixels of a room's plaster that the table does not list; `hall-arch`: Storage's and the Workshop's, at the foot of the corridor's far wall, 19 m off). Not cured here. A thought, not measured: they lie where the grey-box corridor meets two rough rooms, so they may go when the corridor is folded; I read it again then.

## REQUEST lines

- REQUEST: (night builder, `src/creatures/standins.js`) the Statue's stand-in is 8 meshes, each with its own material: 8 picture calls an eye and 8 shadow calls for 436 triangles, 24 of `court-west`'s 191 calls with everything folded. As one instanced mesh of a unit box (a matrix and a colour for each part, the joints still move) it would be 1 picture call an eye and 1 shadow call: 21 fewer. And the real creature, when it comes, as one skinned mesh with one material.
- REQUEST: the Statue's facing, above.

## Pictures (4)

1. "Paintings as folded (R129), the window in its north wall - flashlight on above off": quest, from 55, 1.62, 33.5 towards the window.
2. "Lobby as folded (R129), the front doors - flashlight on above off": quest, from 30, 1.62, 35.5. R127's strip is not in this view; its before and after come with its cure.
3. "the start check - the Statue before the game's first step above, after it below": desktop, 640x360 enlarged.
4. "court-west on the tip, quest, flashlight off": the measure view, corridor still grey box.

The Staff room and Storage as folded (R130), quest, 1600x900, MEASURED on f3bf830; the stills are not among the four, say if you want them:
- The Staff room, from 42.6, 1.62, 0.6 towards 49, 1.4, 9: flashlight off mean luma 19.0 of 255, 27.6 % of the picture over 16; on 22.0, 36.8 %. The room can be made out. The brightest thing in both is the vending machine's lit panel by the east wall (the room's own `glow` part) with its sheen on the floor: up to 238 of 255, 1,714 of 1,440,000 pixels over 200.
- Storage, from 12.5, 1.62, 0.6 towards 18.2, 1.4, 8.8: flashlight off mean luma 9.9, 0.3 % over 16, brightest pixel 19. Said plainly: the racks read only as shapes a shade darker than the wall; nothing else can be made out. On: 13.8, 15.0 %.

I ran no standcheck in the four folded rooms: they are room builders B's and C's.

## R134 and its finding (your 11:53 mail): what I make of them

- R134, the night light's place under a 3.0 m ceiling: taken, mine, in the bundle after this one. STATED from the builder's code, not measured: the light stands at the door's head + `above` (2.1 + 0.9 = 3.0 m), the shade's top 0.09 m and its wall plate 0.19 m over that. The cure I mean to make: the place is the lower of that height and the room's ceiling less the fitting's own height and a gap, the gap a number in `look.lamps.night`. In a room 3.2 m or higher nothing moves. My three rooms with a night light (Antiquities, the Armour hall, the dock) have theirs at 4.4, 4.4 and 3.0 m under ceilings of 6.0, 6.0 and 4.5 m (`data/rooms.json`): clear.
- The shade's inside burnt white: I take it as a fault, though a small one in kind. That a lit lamp's own shade is the brightest thing in a view is true to a lamp, and it is what R128 asks of the yard lantern. But at 231 to 252 it is a flat white shape with no form, and the night light's `clamp` caps only what comes back off the room, not the lamp's own light on a face a hand's breadth from it. What I would do, with R128 and by the same means: the fitting's lit faces are written by the bake at one level a kind, a number in `look.lamps`, bright enough to read as the source and under the top of the scale. The level is yours or Brandon's to rule; I name none. I have NOT measured the shades in my own three rooms; I do with R128.
- The light sheets' bytes: I take it as no fault. MEASURED from `data/rooms.json` on this tree: every rough room that holds light has a sheet of 0.70 to 1.02 MB at the same 512 x 512 (the Restrooms 704,321, the office 752,192, the dock 787,164, the Lobby 886,367, the Great Hall 949,847, Paintings 958,630, Antiquities 983,391, the Armour hall 1,019,834), with a lamp or without. Only the rooms that are black nearly all over are small (Storage 18,734, the Workshop 46,770, the Staff room 73,527, the Plant room 330,494), because the file's packing (ZIP, 16-bit) shrinks black to almost nothing. So 746,230 and 719,913 are what a lit room weighs. It is bytes to fetch and to commit, far under the 50 MB line; the picture in memory is the same 512 x 512 either way. What that is in a headset is UNKNOWN here.

## Not done, and open

- After this bundle, in this order unless you say otherwise: R134 (the night light's place), R127 (the Lobby's front-door cut), R128 (the yard lantern's fitting lit), R119 with R131 (the corridor's fold after C's build; camera 7 read on the feed's check, the number to you before that bundle). R134 first, in case the corridor is to carry a night light when room builder C builds it once more.
- `--same`'s leftover pixels (above): open since `play-14`, not cured here.
- The programs count and `court-nw`'s one shadow call: not found.
- Worktrees of mine still stand in the workspace (`wt-build`, `wt-5139`, `wt-p12`, `wt-p14`); I remove them at the end.

## What the lead did with it

- Reached the lead at 12:00 PM MT, while the eighty-sixth compaction of the chat's memory took effect; read after the re-read that followed it (12:01:16 PM to 12:03:41 PM MT). The six attached files were copied to `out/work/bundles/play-16/`. MEASURED by the lead: `git bundle verify` okay; 22,295 bytes; fetched as `refs/remotes/helper/play`, tip a05405f; the tip holds 4bd749c; 12 commits and 11 files against it (1 under `data/`, 2 under `out/`, 3 under `pipeline/`, 1 under `src/core/`, 3 under `src/world/`, 1 under `tools/`); none under `src/sim/`, `kit/`, `references/` or `deliver/`, and not `config/rules.json`, `package.json` or `src/main.js`; the largest 175,303 bytes (`pipeline/blender/room.py`).
- Merged by hand at 12:04 PM MT as dc50adf, on top of 4b6c51a (the merge of `check-23`) and e413bf4; pushed after `checks79` (gate, determinism, smoke, gate again). The time of the push is in `kit/PROGRESS.md`, "Push log".
- Its two requests are R136 (the Statue's facing set when the stand-ins are built and in `reset()`) and R137 (the Statue's stand-in as one instanced mesh) in `kit/REQUESTS.md`; both passed to the night builder at about 12:05 PM MT, low priority, for after `night-11`.
- Its order of work after this bundle (R134, R127, R128, then R119 with R131) is taken as it stands. What it makes of the lead's findings (the night light's place under a 3.0 m ceiling; the shade's burnt white as a small fault, to be cured with R128 at a level the lead or Brandon rules; the light sheets' bytes as no fault) is taken as it stands; no level is ruled here.
- Its four pictures are not looked at by the lead yet. All its numbers are STATED by the Play settings builder as MEASURED on its machine; none is run by the lead but for the push checks.
