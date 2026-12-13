# rooms-b-20 — the Armour hall, rows A1 to A6: the cannon, the knight, eleven suits in niches, roofs on the sentry box and the tent. Lines that pass: 0. No draw call more, no part more, no lamp (HIGH: one room)

From Room builder B, 8:33 AM MT, Dec 13. Your orders of 7:13 AM, 7:25 AM and 7:42 AM, and your mail of 7:52 AM ("Merge it before `rooms-b-20`"). The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), made up for nothing, and I judge no fault.

## First: what you should know before you look

- The count of lines that pass, by your rule of 7:25 AM, is 0 for each of the 14 pieces of the Armour hall that stop sight over their whole outline (MEASURED on the built `armour.glb`). The count for one niche (`suit0`): 16,264 lines cast, 0 pass.
- This bundle's Armour hall was built with the `room.py` from before 21c6808. `build` moved to 21c6808 (the new `room.py`, R227) while my long checks ran; I merged it and send now. The room's turned pieces (helmets, the cannon's barrel, wheels) are therefore the old kind, and the room's files are not what the new `room.py` makes. I build it again in `rooms-b-21`, with the Lobby (R227) and Antiquities. More under "What is in the bundle".
- All eleven suits got a niche that opens toward where the player walks: the north row opens south onto the avenue, the south row opens north onto it, the five on the west wall open east into the room. None had to stay a closed pillar.
- No draw call more and no part more (MEASURED: 68 calls, 13 of them shadow, at the room's measure point on the Quest setting, before and after). It costs triangles: `armour.glb` goes from 1,106 to 6,254 (MEASURED), 5,148 more. That is one more number for your headset speed test, beside the Great Hall's 4,684 and the Lobby's 2,304.
- Hides H11 (the sentry box) and H12 (the campaign tent): what is seen from inside both has changed, so the hand-play checker should measure both again. Their own standing faces and openings are plain, as they were; what changed is the room's other pieces in the view (the knight, the cannon, the suits). Picture 4 shows both views before and after.
- What reads and what does not (my eyes, pictures 1 to 3): a suit in its niche reads as a pale armoured figure with a sword, blocky, from in front. The cannon reads. The knight does not read well: a small half rider on a large plain block; from the avenue the horse's head hides the rider; from the north the horse's neck and head are a heap of slanted blocks. From the avenue's end the niches show their closed sides and stand as dark pillars; the suits show only as you pass them.
- The avenue is darker than before with the flashlight on (the picture's mean 13.76 before, 12.42 after, of 255, MEASURED): dark oak niches stand where pale metal blocks stood. I made up for nothing.
- One thing differs from my table's row A2 ("legs and a frame"): I left the three cases as the shared builder makes them, a solid oak base under glass, because the room's picture (`references/rooms/room_armour.jpg`) has solid bases. They do not stop sight in the rules and are not counted.

## What is in the bundle

- `rooms-b-20.bundle`, 1,234,808 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` f79b58f.
- `build` in my clone at the cut: 21c6808 (fetched at 8:29 AM and again at 8:32 AM, the same). The bundle needs b48835f, d54c336, 6913cb7, 490be3f, 8c15751 and 21c6808 (STATED by `git bundle verify`).
- 6 commits, each with the trailer once (MEASURED, counted in each message):
  - 94cc410 "Merge build b48835f into team/rooms-b": a merge of `build`.
  - da55278 "Armour hall: the cannon, the knight, the suits in their niches, the roofs of the sentry box and the tent as plain shapes (rough)": this bundle's work, five files.
  - 8c7409f "Merge build 490be3f (rooms-c-15, rooms-b-18, check-45) into team/rooms-b before rooms-b-20": my merge of `build` 490be3f.
  - c57357f "Merge build 6913cb7 (records rec129) into team/rooms-b before rooms-b-20": my merge of `build` 6913cb7 (records only).
  - 96f8a8d "Merge build 8c15751 into team/rooms-b": my merge of `build` 8c15751.
  - f79b58f "Merge build 21c6808 into team/rooms-b": my merge of `build` 21c6808 (the new `room.py`, one line of `package.json`, records).
- The five files of da55278: `pipeline/blender/rooms/armour.py`, the record `data/rooms/armour.json`, `public/rooms/armour.glb`, `public/rooms/armour_light.exr`, `public/rooms/armour_air.exr`. `git diff --name-only origin/build team/rooms-b` names these five and nothing else (MEASURED).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- R220 and R227, and the reading I took: my three merges after the Armour hall's commit (8c7409f, c57357f, 96f8a8d) brought no new `pipeline/blender/room.py` (blob 564bf13493a8ca0ff968b6b0aabbd10a594290dd on 490be3f, 6913cb7 and 8c15751, MEASURED). The Armour hall was built with that blob, and the long checks ran with it. When they ended at 8:28 AM I fetched, and `build` had moved to 21c6808, which brings the new `room.py` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED; the cure of the turned pieces' seam, R227). I merged it, as the brief asks, and send this bundle now rather than hold the room back for a second build and 37 minutes of checks. So: the Armour hall's five files in this bundle are NOT what the `room.py` now on `build` makes. Its turned pieces (below) were made by the old `lathe()`.
- What I do next about it, without waiting: the first step of `rooms-b-21` is to build all eight of my rooms again with the new `room.py` and say for each whether its bytes hold (R220). `rooms-b-21` will then carry Antiquities, the Lobby built again with the urn's pictures you asked for (R227), and the Armour hall built again, since I build it anyway for R220 and its turned pieces (twelve helmets, the cannon's barrel, its wheels' rims and hubs) will have changed. If you would rather have those as separate bundles, say so; I go on meanwhile.

## What was built (all in `armour.py`, each piece inside the map's outline and height for it; the file stops the build if a corner leaves either)

STATED by my file unless marked. The record names the knight and the suits `stand-in`, the cannon, the sentry box and the tent `rough`.

- A1, the knight on horseback (`horse`, 3.0 by 2.2 m, 2.8 m high): a closed block of the room's painted metal from the floor to 1.75 m over the whole outline (your ruling 2). Above it: the horse's neck in two blocks, a mane, skull, muzzle and two ears at the east end; a saddle's two ends; the rider from the waist (body, shoulders, arms, a turned helmet with visor and crest); a shield on his left arm; a lance under his right, rising to the east and ending inside the outline. The horse below its neck is inside the block and is not made.
- A3, the cannon (`cannon`, 2.2 by 0.9 m, 1.0 m high; it does not stop sight in the rules, so it is shaped freely): a turned barrel of 16 sides in the painted metal, pointing east, on trunnions; a carriage of two cheeks, a trail down to the floor, two cross-pieces and an axle; two wheels of 0.46 m radius with eight spokes each, in the oak.
- A4, the eleven suits (`suit0` to `suit5`, `wsuit0` to `wsuit4`, each 0.7 by 0.7 m, 2.0 m high; your ruling 1): each niche is a back and two sides 4 cm thick from the floor to the top, a foot 0.10 m high and a head 4 cm thick, open on one side. In it a suit of plain blocks in the painted metal: feet, shins, knees, thighs, skirt, body, shoulders, arms, a turned helmet with a visor and a crest, hands on a sword that stands point down. The gaps between its legs and beside its arms are open.
- The niche is the room's `wood` part as it is (the same oak as the cases' bases). You said "dark oak"; I did not make it darker, because that would be tuning.
- A5, the sentry box (`sentry`, hide H11, 1.2 by 1.2 m, 2.4 m high): plain faces closed to the outline up to 2.05 m, a pitched roof above with its ridge north to south, oak.
- A6, the campaign tent (`tent`, hide H12, 3.2 by 3.2 m, 2.6 m high): plain faces closed to the outline up to 1.75 m, a pitched roof above with its ridge east to west, toward its flap. It is the wall's plaster, not cloth: the room has no cloth part and I add none.
- A2, the three cases (`case_a1`, `case_a2`, `case_a3`): left to the shared builder, as said above.
- Nothing here rings, falls, breaks or swings. I changed no file that says where the player can walk or what stops sight.

Left for later, and listed (none is in the bundle): what lies in the cases (swords, helmets); the panel and strobe of J6; the noise makers N15, N16 and N17; the light switch; the body of camera C3; the leaf of door D10; the rope and padlock of the sentry box and the lacing of the tent (the shut hides' own things); a cloth surface for the tent; the horse's body, legs and tail; any carving or heraldry.

## The lines (your rule of 7:25 AM)

MEASURED with my `out/work/lines.py armour` on the committed `armour.glb` (the same bytes on every tree named in this mail). What it does: for each piece of the map's furniture whose whole outline stops sight in `data/sight.u8`, it casts straight lines from a random point on one standing side of the outline, below 1.75 m, to a random point on another standing side below 1.75 m, or (a quarter of them) to a random point of the level plane at 1.75 m over the outline, each line drawn on 2 mm past the piece's own box; it counts the lines that meet no triangle. The parts `case` (glass) and `floor` are not counted as faces. Seeded, so it repeats.

A correction, said plainly: my first run of this measure (7:36 AM, the one behind my note `rooms-b-20a`) did count the floor and the glass as faces, because the built file names its parts `armour_floor` and `armour_case` and my script looked for `floor` and `case`. I found that between 8:01 and 8:04 AM while planning Antiquities, corrected the script and ran it again on the same `armour.glb` in those minutes. The table below is the corrected run. The counts are the same: 0 for every piece.

| Piece | Lines cast | Lines that pass |
|---|---|---|
| `horse` (the knight) | 16,126 | 0 |
| `suit0` (one niche) | 16,264 | 0 |
| `suit1` | 16,242 | 0 |
| `suit2` | 16,256 | 0 |
| `suit3` | 16,248 | 0 |
| `suit4` | 16,227 | 0 |
| `suit5` | 16,243 | 0 |
| `wsuit0` | 16,269 | 0 |
| `wsuit1` | 16,205 | 0 |
| `wsuit2` | 16,275 | 0 |
| `wsuit3` | 16,270 | 0 |
| `wsuit4` | 16,302 | 0 |
| `sentry` (H11) | 16,255 | 0 |
| `tent` (H12) | 16,197 | 0 |

- Sum of lines that pass: 0. This is a count over about 16,000 random lines a piece, not a proof; the shapes are such that it follows anyway (a closed block; a box with a back, two sides, a foot and a head and one open side).
- The cannon and the three cases do not stop sight over their whole outline in `data/sight.u8` and are not measured.

## What it costs

- Draw calls: none more, no part more (the room's five parts as before: `case`, `floor`, `metal`, `plaster`, `wood`). MEASURED on the Quest setting with my `things-count.mjs` on 8c7409f with the records folded in my clone only, first with `build`'s Armour hall files swapped in (before), then with this bundle's (after):

| Eye | Calls, before to after | Shadow calls, before to after | Triangles of that frame, before to after |
|---|---|---|---|
| The room's measure point (0.8, 1.62, 13.8 toward 17, 1.5, 30) | 68 to 68 | 13 to 13 | 160,456 to 170,752 |
| From the south-west (1.6, 1.62, 29.2 toward 9.0, 1.3, 20.5) | 55 to 55 | 8 to 8 | 76,346 to 86,642 |
| The avenue from the arch (16.5, 1.62, 21.5 toward 8.5, 1.4, 21.5) | 51 to 51 | 7 to 7 | 115,948 to 126,244 |

- Each frame carries 10,296 triangles more, twice the room's 5,148: the room's pieces are drawn once for the eye and once for the shadow (my reading of the number; the count is MEASURED).
- Triangles in `armour.glb` (MEASURED): 1,106 before; 6,254 after (`metal` 3,844, `wood` 1,506, `plaster` 834, `floor` 40, `case` 30).

| File (bytes MEASURED, `ls -l`; before is `build`) | Before | After | More |
|---|---|---|---|
| `armour.glb` | 99,684 | 542,828 | 443,144 |
| `armour_light.exr` | 1,019,956 | 1,027,339 | 7,383 |
| `armour_air.exr` | 63,776 | 63,755 | -21 |

- Baked light sheet (STATED by the builder's lines): 512 texels square, 11.8 texels a metre, 321 patches, filled 0.754. `edges_with_a_corner_inside`: found 7, left 0.
- Build time (MEASURED, wall clock here): 70 s. `room.py` blob 564bf13493a8ca0ff968b6b0aabbd10a594290dd; `armour.py` blob 20891b3efd144e6e794c3a09f393e30310c98309.
- Tries: the first build stopped at once because the lance left the outline (my file's own check); the second built; I then took one try on the horse's head (the neck in two, a mane, skull and muzzle, larger ears) and stopped there.

## Brightness

Stills of 1600 by 900, Quest setting, no game things; luminance, mean of all pixels, of 255, MEASURED. After: on 8c7409f with the records folded in my clone only. Before, first four rows: taken 7:10 to 7:12 AM on 94cc410 (my merge of `build` b48835f), the Armour hall as `build` has it; last three rows: on 8c7409f folded with `build`'s Armour hall files swapped in.

| View | Before | After |
|---|---|---|
| From the south-west, flashlight off | 11.90 | 11.85 |
| From the south-west, flashlight on | 13.71 | 13.55 |
| The avenue from the arch, flashlight off | 9.40 | 9.00 |
| The avenue from the arch, flashlight on | 13.76 | 12.42 |
| The knight from the avenue, 4 m, flashlight on | 20.47 | 18.63 |
| The knight from the north, 6.5 m, flashlight on | 16.10 | 15.12 |
| One suit from the avenue, 2 m, flashlight on | 18.09 | 14.95 |

- Every view is darker after, the suit's most: a pale block is now a dark niche with a figure in it. I made up for nothing.
- The darkest pixel is about 5 of 255 in every one of the 19 stills, and no pixel is under 2: nothing is fully black.
- Standcheck (the grey box's stand-ins, not `--live`; flashlight off, Quest setting; eye 16.2, 1.62, 13.8 looking toward 12, 1.0, 18; the figure at x 12, z 18, 5.94 m, the place `play-09` took; MEASURED on 8c7409f folded, before = `build`'s files swapped in; levels of 255):

| Figure | Figure's mean, before to after | Behind it, before to after | Mean difference, before to after | Share differing by 2 or more | Share differing by 6 or more |
|---|---|---|---|---|---|
| Statue | 6.71 to 6.74 | 9.27 to 10.29 | 2.55 to 3.55 | 0.751 to 0.806 | 0.083 to 0.235 |
| Lamplighter | 10.24 to 10.25 | 12.05 to 12.07 | 1.95 to 1.96 | 0.584 to 0.601 | 0 to 0 |
| Listener | 12.01 to 12.02 | 13.54 to 13.53 | 1.71 to 1.71 | 0.458 to 0.468 | 0 to 0 |

- Share of that frame under 2 of 255: 0, before and after. Low numbers, as they were; I cure nothing.

## Hides H11 and H12

- Views taken with my `out/work/hideview2.mjs` as a player gets them (Quest setting, flashlight off; H11 with seed 8, H12 with seed 16, the player inside in both), on 8c7409f folded, before = `build`'s files swapped in. They are in picture 4, brightened four times.
- H11 (the sentry box, looking into the room): the plain block of the knight is now a lower block with the rider, the horse's head and the lance over it; the cannon's block is now a cannon with its wheels. The view's frame and the box's faces are the same.
- H12 (the tent, looking out by its flap): the high plain blocks at the right are now lower dark shapes (niches from their closed sides) with the knight's lance and head over them. The view's frame is the same.
- Pixels of which any colour differs by 2 or more of 255 between before and after, of the view's 518,400 (960 by 540): 45,536 in H11's view, 26,147 in H12's (MEASURED). For scale: two "before" views of H12, taken on two different trees with the same Armour hall files, differ in 6 pixels (the largest difference 132).
- Whether either hide still hides as its row in the map says is the hand-play checker's to measure; I did not.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 96f8a8d with the records folded in my clone only | 7:53 AM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 7:55 AM | "SMOKE PASS" |
| `npm run measure` | the same | 8:05 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 8:14 AM | "PASS" (both settings) |
| `npm run feed` | the same | 8:28 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip f79b58f, the one sent (nothing folded) | 8:30 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 8:32 AM | "SMOKE PASS" |
| `npm run gate` | the same | 8:32 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1217 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 8:32 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the record, R225) |

- The long checks ran on 96f8a8d (my merge of `build` 8c15751), 7:53 to 8:28 AM. When they ended I fetched: `build` had moved to 21c6808. I merged it (f79b58f, the tip that is sent) and ran the short checks on that clean tip.
- What lies between 96f8a8d and f79b58f (MEASURED, `git diff --stat 8c15751 21c6808`): `pipeline/blender/room.py`, one line of `package.json` (the script name `xrhides`), records under `kit/` and two pictures under `deliver/`. None of the tools the five long checks run names `room.py` (MEASURED, `grep` over `tools/`: no hit); they draw the built files and do not run Blender. So I did not run the long checks a second time. That is my reading, STATED; the short checks on f79b58f are MEASURED.
- Before these I had started the long checks on c57357f (my merge of `build` 6913cb7) at 7:48 AM; your mail of 7:52 AM came four minutes in (determinism and smoke had passed, with the same five hashes), and I stopped them, merged 8c15751 and started again, because 8c15751 brings game code.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the Armour hall's new record; that file is not in the bundle and was put back before the short checks and the cut.
- The stills, the thing-by-thing counts, the standchecks and the hides' views were taken on 8c7409f folded (7:38 to 7:47 AM). f79b58f differs from 8c7409f in what `build` 6913cb7, 8c15751 and 21c6808 brought (records; `src/xr/`, two tools, `out/play.json`, the fold of `data/rooms.json`; and with 21c6808 the new `room.py`, one line of `package.json`, records under `kit/` and two pictures under `deliver/`); the Armour hall's five files are the same bytes (sha256 of `armour.glb` 19391eea86fae2a6 on both, MEASURED).
- The Film setting is not changed: the five hashes are the same on every tree named here.

## Measure rows

MEASURED, `npm run measure`, two trees: after = 96f8a8d folded (the tree sent, with the records folded in my clone only); before = d54c336 folded, my last measure (5:11 AM, for `rooms-b-18`). Between the two lie `build` up to 8c15751 (which holds other builders' rooms and game code) and the Armour hall's five files, so the before is not the Armour hall alone; for the Armour hall alone see "What it costs".

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `armour`, quest, before | 68 | 13 | 158,030 | 123 | 240,410 | 43 | 53 | 235.9 | 11.7 |
| `armour`, quest, after | 68 | 13 | 170,752 | 123 | 259,814 | 43 | 53 | 235.9 | 12.5 |
| `armour`, desktop, before | 84 | 13 | 294,046 | (one eye) | (one eye) | 47 | 70 | 427.4 | 36.0 |
| `armour`, desktop, after | 84 | 13 | 306,768 | (one eye) | (one eye) | 47 | 70 | 427.4 | 36.8 |
| `start`, quest, before | 57 | 14 | 240,428 | 100 | 366,929 | 38 | 53 | 235.9 | 11.7 |
| `start`, quest, after | 57 | 14 | 240,396 | 100 | 366,881 | 39 | 53 | 235.9 | 12.5 |
| `start`, desktop, before | 73 | 14 | 716,446 | (one eye) | (one eye) | 42 | 70 | 427.4 | 36.0 |
| `start`, desktop, after | 73 | 14 | 716,414 | (one eye) | (one eye) | 43 | 70 | 427.4 | 36.8 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-18`: dock desktop (calls 42 to 43, shadow 6 to 6); dock quest (calls 26 to 27, shadow 6 to 6, frame 46 to 48).
- Fields that differ in any row between the two measures: calls (2 rows), frameCalls (1 rows), frameTriangles (23 rows), programs (12 rows), shadowTriangles (44 rows), triangles (46 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, rest desktop, dock quest, rest quest. The `armour` rows there: quest 68 calls, 13 shadow; desktop 84 calls, 13 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

Camera 3 looks into the Armour hall. MEASURED, the lines of `npm run feed` on 96f8a8d folded: camera 3 Armour hall, mean 75.1, 96.7 % of the picture over 16 of 255. The check asks for half and passes. Before: `build`'s own record `out/feed.json` (STATED by that file; it names no commit) has camera 3 at 71.5 and 98.2; my last run (d54c336 folded, for `rooms-b-18`) had it at 75.4 and 99.7. All nine cameras on 96f8a8d folded, mean and share over 16: camera 1 Lobby 74.4 and 99.6; camera 2 Great Hall 32.3 and 85.2; camera 3 Armour hall 75.1 and 96.7; camera 4 Sculpture court 48.7 and 95.2; camera 5 Antiquities 47.5 and 92; camera 6 Paintings 45.5 and 94.2; camera 7 Service corridor 39.8 and 96.4; camera 8 Storage 74.8 and 99.9; camera 9 Loading dock 48.2 and 97.7. The feed moves from run to run with nothing of a room changed (the night's things are in it), so I cannot tell the Armour hall's own share from that.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: stills of `tools/still.mjs`, 1600 by 900, Quest setting, fov 75. After: on 8c7409f with the records folded in my clone only. Software drawing: it says nothing about a Quest 3 or a gaming PC.

1. `rooms-b-20-1-armour-hall-before-after.jpg`: before (taken 7:10 to 7:12 AM on 94cc410; you took these as the "before") and after. From the south-west, flashlight on as drawn and flashlight off brightened four times; down the avenue from the arch to the Great Hall, the same two ways. What is wrong: as drawn, both are very dark outside the flashlight's circle and little can be told at 480 wide; from the south-west the knight is a small pale shape on a block and the suits on the far side are dark upright boxes; down the avenue the niches show only their closed sides, so the avenue is two rows of dark pillars with the knight's block lit at its end, and it is darker than before; a small white mark at the top right edge of the south-west view and a ragged white mark high at the left of the avenue view are there before and after (neither is mine; what they are I have not found out: UNKNOWN).
2. `rooms-b-20-2-suits-and-cannon.jpg`: after only. One suit from the middle of the avenue at 2 m; the north row from the avenue's east end; a suit on the west wall; the cannon from 3 m; the suit and the cannon at full size. What is wrong: the suit is made of plain blocks with hard edges, its helmet is dark at its top, its arms are thin, the sword is a thin strip; the niche's inside is dark and plain; the neighbours outside the flashlight's circle are nearly black; in the row view only the nearest niche shows its figure, the others are dark boxes; the cannon's wheels are flat-rimmed and its barrel is one pale tube; the west wall's suit stands against a bare wall.
3. `rooms-b-20-3-knight-sentry-box-tent.jpg`: after only. The knight from the avenue at 4 m and from inside door D10 at 6.5 m, each whole and at full size; the sentry box; the tent. What is wrong: the knight is a small half figure on a large plain block that the flashlight lights flat and bright; from the avenue the horse's head stands in front of the rider and the lance, seen nearly end-on, looks like an upright pole; from the north the neck and head are a heap of slanted blocks and not plainly a horse, and the night light over the far door shows as a white patch at the rider's head; the sentry box and the tent are plain boxes with a pitched roof; the tent has the wall's plaster skin and hard edges and does not read as cloth.
4. `rooms-b-20-4-stand-ins-and-hides.jpg`: the standcheck's three figures before and after, as drawn and brightened four times, with their numbers; the views from inside H11 and H12, before and after, brightened four times. What is wrong: as drawn, the standcheck's frames are nearly one dark blue and the figures can hardly be found; brightened, the Statue shows as a dark figure against the far wall and the Lamplighter and the Listener can hardly be told from the cases behind them, before and after; in the hides' views the lower third is the game's own black band with "E: get out"; in H12's view two pale blocks lie on the floor and the doorway at the left is bright (the night's things, not mine).

## Decisions I took

- Each niche opens across the avenue (north row south, south row north) and not along it. So a player walking the avenue sees each suit as he passes it and sees pillars from the avenue's ends.
- The west wall's five niches open east, into the room.
- The suit's middle stands 27 cm behind the niche's mouth, so nothing of it leaves the outline.
- The knight's block is the room's painted metal, plain, with no plinth shaped on its faces.
- The sentry box's roof starts at 2.05 m and the tent's at 1.75 m; below that both are closed to the outline.
- The cases stay as the shared builder makes them (said above).
- The niche's oak is not made darker (said above).
- For the hides' views I took one seed each where the player is inside (H11 seed 8, H12 seed 16).

## Open items

- The knight reads poorly (pictures 3 and 1). The horse's body, legs and tail are not made; under your ruling 2 they are inside the block.
- From the avenue's ends the suits do not show; the avenue is darker than before.
- The tent is plaster, not cloth. The niches are the room's oak, not a darker one.
- H11 and H12 are to be measured again by the hand-play checker.
- 5,148 triangles more in the Armour hall, for the headset speed test.
- The Armour hall's files in this bundle were built with the `room.py` before 21c6808. Its turned pieces (helmets, barrel, wheels) have the seam of the old `lathe()`; whether a line shows on them I have not looked: UNKNOWN. I build the room again with the new `room.py` in `rooms-b-21` and say what changed.
- The fold of the Armour hall's record into `data/rooms.json` is not mine (R225); until then `build` draws the old blocks and `node pipeline/rooms.mjs --check` exits 1.
- Carried, unchanged: the line down the Lobby's pedestal (R227: the Lobby is built again in `rooms-b-21`, now that the new `room.py` is on `build`); the settee's arm end-on a stub; rows 9, 11, 14, 29, 33, 39 held (R226); the recorded places at about 5 m not cured.
- Software drawing here says nothing about the Quest 3 or a gaming PC; frame times there are UNKNOWN.

## Requests

None.

## Next

First the build of all eight rooms again with the new `room.py` (R220; about ten minutes). Then `rooms-b-21`: Antiquities, with the stand under N22 and the table under N23 as pictures only (R232), and with it the Lobby again (R227) and the Armour hall again. Then the Loading dock with the van (`rooms-b-22`, R231). I do not wait for an answer.
