# rooms-b-28 — Antiquities: the doorway of the case that stands open, fault J7, as a rough piece in the wall cases' oak (R191) (HIGH: one room)

From Room builder B, 8:32 PM MT, Dec 13. Your order of 11:39 AM, item (5), and your word of 7:11 PM ("Next as you say: J7 (Antiquities) with rooms-b-28, then J5"); your mails of 7:38 PM and 8:12 PM are answered in the first lines (the order). The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; nothing in a check, a floor or a wall was changed to make up for anything; I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- THE FIVE FILM HASHES ARE NOT THE OLD FIVE ON `build` ITSELF. MEASURED, `npm run determinism -- --samples 2`, software drawing: on `build` 606cd11, checked out clean with nothing of mine on it, 8:14 PM: "DETERMINISM PASS" with the five hashes 4b496024c2b4ef7e, 740343f2ef369621, 7541964eaadaccba, 7765ea60e42ab41a, 8e251fa221742d70. On the tip that is sent (ec1cc9e, clean), 8:28 PM: "DETERMINISM PASS" with the same five. So this bundle does not change what `build` gives. But they are not the five that have stood until now (b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d): those I MEASURED last on 69b0501 (my merge of `build` 0ecb2c6, records folded) at 7:18 PM. I first saw the other five at 8:02 PM on fbdb909, my merge of `build` 557bf1e. `build`'s own record `out/determinism.json`, as committed at 606cd11, still names the old five (MEASURED, read from the commit). Your mails of 7:38 PM and 8:12 PM do not name new hashes.
- What lies between, MEASURED (`git diff --name-only 69b0501 fbdb909`, 123 files): of built rooms, the Sculpture court's four files (`sculpture.glb`, `sculpture_air1.exr`, `sculpture_light1.exr`, `sculpture_wear.png`) and the Workshop's; `pipeline/blender/room.py`; `data/rooms.json`; the rest is `kit/` and `deliver/`. Which of these moves the hashes is UNKNOWN: I did not measure it, and I did not measure 557bf1e alone. The court is built for the Film setting, so I read it as the court built again by play-36; that is a reading, not a measure.
- The rule says a bundle that changes the five is not sent. This one does not change them against `build` (MEASURED above), so I send it, and say this first so that you can rule on it. Nothing of mine is in the court's files or in `room.py`.
- This is the second of the three rough pieces at the faults (your order of 11:39 AM, item (5), by R191; one room a bundle): Antiquities, fault J7, "A case stands open".
- What is made: in the wall cases' north bay, where the map has the fault, the front has a doorway 0.60 m wide with no glass in it, from the base to the top rail, between a stile and a post of the carcass's oak. The wall cases are a piece I shape myself; it stays inside the map's outline and height. No draw call, no part and no material more; the glass is three panes as before, the north one narrower.
- What is not made: the door's leaf and its key. The leaf is swung shut, so by R191 it is the game's, and I made nothing for it: no hinge, no lock, no leaf standing open. So the case "stands open" only in that a bay has no glass; nothing in the room shows a door that was opened.
- The game's own box for the fault stands in that doorway (STATED by the map and `src/game/things.js`: 13 cm clear at each side, 3 cm under the shelf, 15 cm over the base's top, half of it in front of the case's face). The still tool draws no game things and neither hide of the room looks at the cases, so my stills show the doorway empty; picture 2 has the game's own view of it, taken after the long checks (see there).
- With the flashlight on, front on from 3 m: the doorway is a bright oak back with black bars round it (the flashlight's shadow of the stile, the post and the rail on the case's back). It is not paler than before: pixels over 200 of 255 in that still 6,947 before, 6,584 after.
- With the flashlight off the doorway can hardly be told from the bay as it was: front on from 3 m and from 4.4 m no pixel differs by more than 3 of 255 (still tool); brightened four times it is a faintly darker upright. In the game's own view the game's box with its red band is what shows there.
- From inside the hides: neither H17 nor H18 sees the wall cases. Their views still differ a little, at the night lights' pools (the light sheet is laid out anew by the build): H17 815 pixels by 6 or more of 255 (the largest 45, at the upper edge of the pool under the west wall's night light), H18 144 (the largest 16).
- The order. Your mail of 8:12 PM puts the try for H2 first, then R277 (the views from H11, H19 and H20), then J7 and J5. J7 was built and committed (024455f, 7:17 PM) and had passed its long checks (7:54 PM) before that mail came; all it still needed was the merge of 606cd11 and the short checks, so I send it now rather than hold a finished bundle back (your mail of 7:38 PM left that call to me: "ahead of J7 too if J7 is not yet half built"). From here your order holds: the light for the view from under the van (H2) is next, `rooms-b-29`, a bundle of its own; then R277; then J5.

## What is in the bundle

- `rooms-b-28.bundle`, 1,007,206 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` ec1cc9e.
- `build` in my clone at the cut: 606cd11 (fetched at 8:13 PM MT, Dec 13). The bundle needs f85893c, 0ecb2c6, 606cd11 and 557bf1e (STATED by `git bundle verify`).
- 4 commits, each with the trailer once (MEASURED, counted in each message):
  - 024455f "Antiquities: the doorway of the case that stands open, fault J7, as a rough piece in the wall cases' oak (R191) (rough)": Antiquities: `antiq.py`, the record and the three built files (the doorway of the case that stands open, fault J7, in the wall cases' oak).
  - 69b0501 "Merge origin/build 0ecb2c6 into team/rooms-b before the checks of rooms-b-28": a merge of `build` 0ecb2c6 (three records under `out/` and `tools/xrhides.mjs`; no room file, `room.py` the same blob); the long checks ran on this one.
  - fbdb909 "Merge origin/build 557bf1e into team/rooms-b before rooms-b-28": a merge of `build` 557bf1e (play-36: the Sculpture court's built files, the Workshop's files, `pipeline/blender/room.py` as the blob ee13185, `data/rooms.json`, `kit/`, `deliver/`; MEASURED: `git diff --name-only 69b0501 fbdb909` names 123 files, none of my rooms').
  - ec1cc9e "Merge origin/build 606cd11 into team/rooms-b before rooms-b-28": a merge of `build` 606cd11 (MEASURED: against 557bf1e it changes `data/rooms.json` and files under `kit/mail` and `deliver/` only; `room.py` the same blob); the tip that is sent.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/antiq.json`, `pipeline/blender/rooms/antiq.py`, `public/rooms/antiq.glb`, `public/rooms/antiq_air.exr`, `public/rooms/antiq_light.exr` (MEASURED).
- Antiquities' five files: `pipeline/blender/rooms/antiq.py` (blob 826e5f9e60076602a90a3c3ca02ef57c8b38f9cb), the record `data/rooms/antiq.json`, `public/rooms/antiq.glb`, `antiq_light.exr`, `antiq_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built at 7:12 PM with the `room.py` that `build` had then (blob 1d7874ce73cc8d67b911087d92f89771d7118463) and built again at 8:03 PM with the one `build` has now (blob ee13185dc3d9fecaf330556ab5af453c099d2727, MEASURED on the tip): the bytes of the three built files and the record are the same both times (see R220 below).

## What was built

Antiquities, fault J7 ("A case stands open, alarm chirping"; "Swing the case door shut and turn the key"; STATED by `data/map.json`, `jobs`). The fault's place is the map's: x 59.2 (the wall cases' front), z 23.2. The game stands its box there, 0.34 by 0.44 by 0.34 m with its middle 1.25 m up (so 1.03 to 1.47 m, x 59.03 to 59.37, z 23.03 to 23.37), and a band round it at 1.37 m (STATED by `src/game/things.js` on the tree I built on; read, not changed).

Sizes are those my file sets (STATED by `pipeline/blender/rooms/antiq.py`, `wall_cases(R, f)`; the piece's outline is the map's: x 59.2 to 59.85, z 21.6 to 27.6, 2.2 m high):

- The doorway: z 22.90 to 23.50 (0.60 m wide, the fault in its middle), from the base's top at 0.88 m to the top rail at 2.14 m (1.26 m high), with no glass in it. Behind it the bay is as it was: the oak back, the shelf at 1.50 m.
- On its north side a stile: 4 cm wide, the front 3 cm of the carcass only, from the base to the top rail. North of it the bay's glass, now 1.22 m wide (z 21.64 to 22.86) in place of the whole bay (1.95 m).
- On its south side a post: the front 3 cm from the doorway to the bay's upright (8.7 cm) and the upright itself (4 cm): 12.7 cm of oak at the front.
- The room's record names it in `own`: `open_case_doorway_J7`, `rough`.
- The file stops the build if the fault is not on the wall cases' front or if the doorway does not lie in the north bay.

Nothing else of the room is changed in the file: the same furniture, the same three lamps' places, the same mouldings. The light sheet is laid out anew by the builder (306 patches, 10.84 texels a metre; STATED by the build's line), so texels of other pieces differ by a little; where a night light's pool has a sharp edge that shows (see "The hides").

Rough, 4 of 10 at most; not called finished.

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before and after (seeded lines through each piece's outline below 1.75 m; glass counts as open; your measure of 11:39 AM).

| Piece | Lines cast | Before: pass from 2 mm; more than 3 cm inside | After: pass from 2 mm; more than 3 cm inside | Deepest |
|---|---|---|---|---|
| `wall_cases` (the piece that is changed) | 13,711 | 0; 0 | 0; 0 | none |
| `colossus` (not changed) | 20,000 | 218; 0 | 218; 0 | 1.3 mm (all 218 within 2 mm of the outline) |
| the other ten pieces that stop sight (`tomb0` to `tomb5`, `shrine`, `sarcophagus`, `relief`, `lamassu`) | 13,140 to 16,248 each | 0; 0 | 0; 0 | none |

- The room's sum, the tool's last line both times: "SUM of lines that pass, antiq: 218; of them more than 3 cm inside an outline: 0".
- The doorway lets no line through the wall cases: behind it stand the oak back, the ends and the top as before (a line that enters at the doorway meets the back).

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (f85893c with the records folded in my clone only (the tip of `rooms-b-27`; Antiquities' files there are the ones `build` has)). After = the files that are sent. Bytes of the built files:

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/antiq.glb` | 287,308 | 298,832 | +11,524 |
| `public/rooms/antiq_light.exr` | 966,321 | 964,717 | -1,604 |
| `public/rooms/antiq_air.exr` | 64,672 | 64,678 | +6 |
| the three together | 1,318,301 | 1,328,227 | +9,926 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| Antiquities' measure point (eye 43.8, 1.62, 13.8) | 34, 7, 47,176 | 34, 7, 47,444 | 27 and 7, 27 and 7; the two lists of names are the same | none |

- No draw call more and no shadow call more at the room's measure point; the list of things drawn is the same before and after. No part and no material more.
- Triangles in the file: `antiq_wood` 628 to 762 (+134); the other four parts as they were (`case` 36, `floor` 40, `metal` 286, `plaster` 2,294); the file's sum 3,284 to 3,418 (MEASURED in the two `.glb`). In the frame at the measure point: +268 (the part is in the picture and in the shadow pass).
- The light sheet stays 512 texels a side.
- Build time (MEASURED, 512 texels, 64 samples): 73 s.
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## Brightness

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255). Before on f85893c with the records folded in my clone only (the tip of `rooms-b-27`; Antiquities' files there are the ones `build` has), after on the files that are sent.

In Antiquities' south-west part (eye 44.0, 1.62, 28.0, aimed at 49.8, 1.0, 27.0; the stand-in at 49.8, 27.0, 5.89 m off):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.69 | 12.75 | 7.07 | 0.976 | 0.747 |
| Statue | after | 5.69 | 12.75 | 7.07 | 0.976 | 0.747 |
| Lamplighter | before | 15.58 | 10.88 | 6.57 | 0.774 | 0.595 |
| Lamplighter | after | 15.58 | 10.88 | 6.57 | 0.774 | 0.595 |
| Listener | before | 16.9 | 9.8 | 8.37 | 0.811 | 0.636 |
| Listener | after | 16.9 | 9.8 | 8.37 | 0.811 | 0.636 |

- The three stand-ins' numbers are the same before and after to the digits given. I tuned nothing.
- The place is the room's open floor south-west of the cases; the wall cases are not behind the stand-in from that eye.

- Never fully black: the darkest pixel of the three flashlight-off stills (the doorway front on from 3 m, the three bays from 4.4 m, the measure point) is 5.0 of 255 before and 5.0 after, and no pixel of them is under 2 (MEASURED). The darkest pixel of the game's own views from inside H17 and H18 is 0 of 255, before and after: the game's own black above and below the clear band, not the room.
- White marks: I looked for them on the pictures that are sent (each at 480 wide, at full size part by part, and brightened four times) and counted the pixels over 200 of 255 in every still of both trees (MEASURED). Flashlight on: front on from 3 m 6,947 before, 6,584 after (the highest 243, 244); from 1.2 m 809 before, 995 after (the highest 227, 237): the oak back of the bay in the flashlight's middle, now without the glass in front of it; from 4.4 m and at the slant none, before and after. Flashlight off: none in the two stills of the cases; from the measure point 540 before, 551 after, all at the night lights' lit faces and the pale edge beside the one over D14 (not new; yours for the quality rounds; the eleven more come with the sheet's new layout). In the game's own views from H17 and H18, not new and not mine: the night lights' lit faces and pools; in H17's view a small white shape high beside the doorway at the left and a white dot on the far wall; in H18's view a white dot left of the lit wall and a small orange square beyond the doorway (the game's, as I take them).

## The hides

MEASURED, the game's own view from inside (live play, Quest setting, 960 by 540, flashlight off, my `out/work/hideview2.mjs`), before against after, pixel by pixel; the two captures of a hide were not taken at the same instant of the night, so a few pixels may differ for that alone.

- **H17 (the upright sarcophagus)**: its own piece is not changed. Its view does not reach the wall cases. 815 pixels differ by 6 or more of 255, the largest difference 45: 741 of them at the upper edge of the pool under the night light on the west wall, top left of the view (the pool's edge lies a little otherwise on the light sheet laid out anew), the other 74 scattered. The share of the picture over 16 of 255: 0.1337 before, 0.1326 after. Named so that the hand-play checker can measure it again if you want it.
- **H18 (the gilded shrine in the tomb)**: its own piece is not changed. Its view does not reach the wall cases. 144 pixels differ by 6 or more, the largest 16, in two patches: at the pool under the chamber's night light and on the floor to the right of it; 0.0726 before, 0.0723 after. Named for the same.
- No hide's own piece, outline or opening is changed by this bundle.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 69b0501 with the records folded in my clone only | 7:18 PM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 7:20 PM | "SMOKE PASS" |
| `npm run measure` | the same | 7:31 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 7:40 PM | "PASS" (both settings) |
| `npm run feed` | the same | 7:54 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip ec1cc9e, the one sent (nothing folded) | 8:28 PM | "DETERMINISM PASS", five OTHER hashes, the ones `build` 606cd11 itself gives (see the first lines of this mail): 4b496024c2b4ef7e, 740343f2ef369621, 7541964eaadaccba, 7765ea60e42ab41a, 8e251fa221742d70 |
| `npm run smoke` | the same | 8:30 PM | "SMOKE PASS" |
| `npm run gate` | the same | 8:30 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1554 tracked files, none over 50 MB |
| `npm run measure -- --start --size 640x360` | 7850cc7, the same tree as the tip ec1cc9e (MEASURED: one tree object, f83e88aa8ed4; only the merge's message differs, see the notes) with the records folded in my clone only | 8:26 PM | "PASS" (both settings) |
| `node pipeline/rooms.mjs --check` | 7850cc7 clean, the same tree as the tip (nothing folded) | 8:17 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on 69b0501, 7:17 to 7:54 PM, with the records folded in my clone only; 69b0501 is my merge of `build` 0ecb2c6 onto the room's commit 024455f. After them `build` moved twice: I fetched 557bf1e at 7:56 PM and merged it (fbdb909), and after your mail of 8:12 PM I fetched 606cd11 at 8:13 PM and merged it. The short checks (determinism, smoke, gate) ran on the clean tip that is sent, ec1cc9e.
- What lies between 69b0501 and the tip is named in the table of commits above and in the first lines of this mail. `npm run measure` and `npm run feed` are MEASURED on 69b0501 only, as your word of 2:23 PM allows ("my chain checks the merged tree"): the Sculpture court's and the Workshop's new files and the fold of 606cd11 are not in those two runs, so rows that see those rooms may differ on the tip (not measured by me).
- A run of the start check on fbdb909 was stopped by hand at 8:13 PM when your mail named 606cd11; it gave no result and none is used.
- My mistake, said plainly: I first made that last merge as 7850cc7 without the trailer in its message. The fill of this mail caught it; I amended the message only (8:27 PM), which gives ec1cc9e with the same tree (MEASURED: `git rev-parse 7850cc7^{tree}` and `ec1cc9e^{tree}` are one object) and the same two parents. 7850cc7 is not in the bundle. On 7850cc7 clean I had already run the short checks (8:15 to 8:17 PM: "DETERMINISM PASS" with the same new five hashes, "SMOKE PASS", gate failing on "branch" only), `node pipeline/rooms.mjs --check`, and the start check with the records folded ("PASS", 8:26 PM). I ran the short checks again on ec1cc9e itself (the table); the start check and `rooms.mjs --check` I did not run again: same tree.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of Antiquities; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside the hides, the line count, the list of things drawn, the standcheck numbers): f85893c with the records folded in my clone only, 7:08 to 7:12 PM. The build: 7:12 to 7:13 PM on f85893c. After (the same five): 7:13 to 7:17 PM on f85893c with the room's five files in place and not yet committed, the records folded in my clone only; those files are byte for byte the ones committed in 024455f at 7:17 PM (the `.glb`'s sha256 and the bytes of the three built files are checked again by the fill of this mail).
- Between f85893c and 024455f lie only Antiquities' five files (MEASURED: `git diff --name-only f85893c 024455f`).
- The Film setting: this bundle does not change it against `build`, but `build` 606cd11 itself gives five other hashes than the five that stood until now. See the first lines of this mail. On 69b0501 (the long checks) the old five; on 606cd11 clean and on the tip ec1cc9e clean the new five.
- R220: `room.py` on `build` is a new blob, ee13185dc3d9fecaf330556ab5af453c099d2727 (before: 1d7874ce73cc8d67b911087d92f89771d7118463; it came with `build` 557bf1e and is the same on 606cd11, MEASURED). I built all eight of my rooms again in place with it on fbdb909 (8:02 to 8:12 PM; Antiquities with the `antiq.py` of this bundle, the seven others as `build` has them): the bytes of every built file HOLD and every record is the same (MEASURED, sha256 and size before and after; `git diff` of the record empty). The tree was put back after it. What differs in `room.py` (MEASURED, `git diff`): five lines in `crate()`, which runs only when a room is not rough; none of my rooms runs it.

| Room | Built again | Seconds | `.glb` sha256 (first 16), bytes | light sheet, bytes | air sheet, bytes | Holds |
|---|---|---|---|---|---|---|
| Antiquities | 8:03 PM | 75 | 14d65b17b9cfccd0, 298,832 | 964,717 | 64,678 | yes, the record too |
| Loading dock | 8:04 PM | 40 | e5a81b675cb6c730, 322,892 | 841,064 | 19,889 | yes, the record too |
| Restrooms | 8:04 PM | 36 | 42bb8d6c63807357, 91,000 | 670,507 | 4,624 | yes, the record too |
| Security office | 8:05 PM | 33 | 431eba533aa6fa60, 249,308 | 781,199 | 4,698 | yes, the record too |
| Lobby | 8:06 PM | 49 | 915d5ac21032bd60, 522,680 | 934,623 | 43,819 | yes, the record too |
| Armour hall | 8:07 PM | 90 | 6ba9d0c3fc0029b0, 557,964 | 1,026,647 | 63,778 | yes, the record too |
| Great Hall | 8:09 PM | 133 | b4723440a3524461, 945,688 | 973,630 | 169,616 | yes, the record too |
| Paintings | 8:12 PM | 147 | 5ef65632e04b9844, 308,372 | 955,373 | 43,471 | yes, the record too |

## Measure rows

MEASURED, `npm run measure`, two trees: after = 69b0501 folded (with the records folded in my clone only; the tip that is sent is two merges of `build` further, see "Checks"); before = 5a69e40 folded, my last measure (6:31 PM, for `rooms-b-27`). Between the two lie Antiquities' five files and two merges of `build` (dd7fb4c, 0ecb2c6): `git diff --name-only 5a69e40 69b0501` names 23 files (MEASURED).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `antiq`, quest, before | 34 | 7 | 47,176 | 61 | 73,048 | 33 | 49 | 219.8 | 13.8 |
| `antiq`, quest, after | 34 | 7 | 47,444 | 61 | 73,450 | 33 | 49 | 219.8 | 13.9 |
| `antiq`, desktop, before | 50 | 7 | 47,192 | (one eye) | (one eye) | 37 | 66 | 411.3 | 38.2 |
| `antiq`, desktop, after | 50 | 7 | 47,460 | (one eye) | (one eye) | 37 | 66 | 411.3 | 38.2 |
| `start`, quest, before | 57 | 14 | 244,652 | 100 | 373,265 | 39 | 53 | 235.9 | 13.8 |
| `start`, quest, after | 57 | 14 | 244,652 | 100 | 373,265 | 39 | 53 | 235.9 | 13.9 |
| `start`, desktop, before | 73 | 14 | 720,670 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |
| `start`, desktop, after | 73 | 14 | 720,670 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-27`: none.
- Fields that differ in any row between the two measures: frameTriangles (15 rows), shadowTriangles (26 rows), triangles (30 rows), trianglesWhole (46 rows), vertexMB (23 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, storage desktop, dock quest, hall-air quest, rest quest, storage quest. The `antiq` rows there: quest 34 calls, 7 shadow; desktop 50 calls, 7 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on 69b0501 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-27` on 5a69e40 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35, 89.3 | 35, 89.3 |
| 3 Armour hall | 74.9, 96.7 | 74.9, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47.4, 91.9 | 47.2, 91.7 |
| 6 Paintings | 47, 94.3 | 47, 94.3 |
| 7 Service corridor | 63, 99.7 | 62.8, 99.7 |
| 8 Storage | 68.8, 99.8 | 76.1, 99.9 |
| 9 Loading dock | 51.8, 96.7 | 51.8, 96.7 |

- Camera 5 looks into Antiquities (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 5 Antiquities, 7 Service corridor, 8 Storage.
- Between the two runs lie: Antiquities' five files of this bundle and two merges of `build`: dd7fb4c (the Plant room's and Storage's files of room builder C, records, the hand-play checker's tools) and 0ecb2c6 (records, `tools/xrhides.mjs`); MEASURED: `git diff --name-only 5a69e40 69b0501` names 23 files.

## The pictures (two; each looked at 480 wide, full size part by part, and brightened four times)

Two pictures, JPG, quality 88, 1600 wide. Stills: `tools/still.mjs`, 1600 by 900, Quest setting, 75 degrees, no game things, software drawing. The game's own view: `out/work/gameview.mjs` (the player stood at a place with the game's own `put`) and `out/work/hideview2.mjs` (from inside a hide), 960 by 540, live play, Quest setting; both are mine and not committed. Before = f85893c folded (the files as `build` has them); after = the files that are sent (see "Checks" and "Which tree" for the trees). The game's own view of the doorway was taken at 7:55 PM on 69b0501 folded, after the long checks had ended.

1. `rooms-b-28-1-antiq-J7-open-case.jpg`: six cells, flashlight on, as drawn. First row: the wall cases' north bay front on from 3 m (eye 56.2, 1.62, 23.2, aimed at 59.2, 1.4, 23.2), before and after. Second row, after: the doorway from 1.2 m (eye 58.0, 1.62, 23.2, aimed at 59.3, 1.35, 23.2); along the cases' front at a slant from 2.5 m (eye 57.9, 1.62, 25.2, aimed at 59.3, 1.4, 23.1). Third row: the three bays from 4.4 m (eye 55.2, 1.62, 23.6, aimed at 59.5, 1.3, 24.6), before and after.
   What is wrong in it, said plainly: the doorway is an upright slot with black bars round it (the flashlight's shadow of the stile, the post and the rail on the case's back), and nothing says "door": no leaf, no hinge, no lock. The game's box is not in these stills (the still tool draws no game things), so the doorway is empty here. From 1.2 m the post's inside is black and the shelf is a thin dark line. At a slant the doorway is a dark gap between the two glazed parts. From 4.4 m it sits at the left edge of the flashlight and is easy to miss. At 480 wide it is a small upright slot. Brightened four times nothing new shows; the flashlight's middle is burnt out to white on the oak back in every cell, before and after.
2. `rooms-b-28-2-antiq-J7-in-the-game-and-in-the-dark.jpg`: six cells. First row, after: the game's own view standing 2 m in front of the doorway (at 57.2, 23.2, facing 59.2, 23.2; seed 16), flashlight on as drawn, and flashlight off brightened four times. Second row: the bay front on from 3 m (still tool), flashlight off, brightened four times, before and after. Third row: the game's own view from inside H17 (the upright sarcophagus; seed 8), flashlight off, brightened four times, before and after.
   What is wrong in it: the game's box is a plain pale block with a red band that hangs in the doorway under the shelf and stands half out of the case's front; it rests on nothing. With the flashlight off (brightened) the box and its band are what one sees; the doorway behind it is only a faintly darker upright, and as drawn (not brightened) it is next to nothing. The white dot over the box is the game's own mark at the middle of the view. In the third row the white shape at the top left is the lit inside of the night light's shade and the white mark right of it is the game's camera; both were there before. The pool under that light has a slightly different upper edge after; I cannot see the difference with my eye at this size, the count finds it (741 pixels by 6 or more).

## Decisions I took

- The order: see the first lines of this mail (J7 was finished before your mail of 8:12 PM came, so it is sent now; then H2 as `rooms-b-29`, then R277, then J5).
- One room a bundle (the brief; your word of 7:11 PM).
- What "the case that stands open" means in the room, the plainest reading I took: the game swings a leaf shut, so the leaf is the game's (R191; your standing ruling that door leaves are not room pieces). What never changes is the doorway the leaf closes: a bay front with no glass, a stile and a post. I made that and nothing that moves.
- Where: the map puts the fault at z 23.2 on the cases' front, which is in the north bay; the doorway is 0.60 m wide with the fault in its middle, so the game's box (0.34 m) has 13 cm at each side. The width is my pick.
- The piece stays inside the map's outline and height (your standing ruling for a piece I shape myself); its sides, back and top are closed as before, so no line passes it.
- All in `wood`, the carcass's oak (your word of 10:12 AM: no new part, no new material). The glass stays three panes in the `case` part.
- I merged `build` 0ecb2c6 before the long checks so that they ran on a tree with it; 557bf1e and 606cd11 came after them and are merged on top (merge, never rebase).
- Nothing tuned: no lamp, no surface, no check.
- The five hashes: I measured them on `build` itself before sending, because the rule is that a bundle that changes them is not sent. It does not change them; `build` itself gives other ones than before (first lines).

## Open items

- Nothing in the room shows that a door was opened: no leaf, no hinge, no lock, no key. If the game draws no leaf either, a player sees a bay without glass and the game's box in it. Whether that reads as "a case stands open" is Brandon's to judge; a leaf standing open would have to be the game's, or yours to rule as a room piece.
- The game's box hangs in the doorway 15 cm over the base's top and half in front of the case's face (STATED by the sizes); it does not sit on anything.
- With the flashlight off the doorway can hardly be told from the glazed bays (no pixel differs by more than 3 of 255 from 3 m; brightened four times it is a faintly darker upright). What shows there in the dark is the game's box.
- The doorway is narrow (0.60 m) beside the bay's glass and has black bars round it in the flashlight (shadow on the case's back).
- The cases are empty, as before (nothing on show in them).
- The pool under the west wall's night light has a slightly different upper edge than before, seen from H17 (the sheet laid out anew; 741 pixels by 6 or more).
- The fold of the new record into `data/rooms.json` is the Play settings builder's (R225); until it is made Antiquities draws on `build` as before.
- Carried, unchanged, from `rooms-b-26` and `rooms-b-27`: everything under their "Open items".

## Requests

- No new REQUEST.
- Standing, not new: the Play settings builder folds the new record into `data/rooms.json` (R225); until then `node pipeline/rooms.mjs --check` says the file is not up to date.
- H17's and H18's views changed a little (see "The hides"); they are named there for the hand-play checker.

## Next

By your mails of 7:38 PM and 8:12 PM: the third and last try at the view from under the delivery van (H2), a light on the dock's floor where that view looks, as `rooms-b-29`, a bundle of its own, with the checker's line on both settings before and after, the three stand-ins at 3 m and 6 m, the view from the crate (H1) and the dock from its measure point. Then R277: the views from inside H11 (the sentry box, Armour hall), H19 and H20 (the curtained alcove and the confessional, Paintings), the shape of my piece first, at most one small cold night light a spot, one try each. Then the Loading dock's roller door alarm (J5: hoist button, siren, beacon). I do not wait.
