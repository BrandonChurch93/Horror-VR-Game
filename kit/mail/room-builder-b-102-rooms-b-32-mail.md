# rooms-b-32 — the Loading dock: the roller door alarm of fault J5 as rough pieces in the room's metal (the hoist's button station, the siren, the bracket under the game's beacon), by R191 (HIGH: one room)

From Room builder B, 6:07 AM MT, Dec 14. Your order of Dec 13, 11:39 AM, item (5) ("rough pieces at fault J5: hoist button, siren, beacon", by R191) and your mail of Dec 14, 3:52 AM ("rooms-b-31 goes on as you plan"; then J5 as `rooms-b-32`). Your mail 208 (5:26 AM MT by its stamp) is answered in it: R220 room by room, R289 in words, your rulings taken. The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; no lamp and no surface was changed; nothing in a check, a floor or a wall was changed to make up for anything; I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- This is the third and last of the three rough pieces at the faults (your order of Dec 13, 11:39 AM, item (5), by R191; one room a bundle): the Loading dock, fault J5, "The roller door alarm goes off"; "Hold the hoist button until the door is down"; "A siren and an amber beacon" (STATED by `data/map.json`, `jobs`).
- What is made, on the west wall 0.7 m south of the roller door, where the map has the fault: **the hoist's button station** over the game's box, **a conduit** from it up the wall, **the siren** (a horn on a back plate, 3.05 m up) and **a bracket** 2.44 m up that reaches 0.75 m into the room and carries the beacon's base, under the place where the game hangs its amber light. All of it joins the room's `metal`: no draw call, no part and no material more (MEASURED below).
- What is not made: nothing sounds, lights or turns. **The beacon has no lamp on it: a base with nothing on top.** The game's amber light is a bare point 8 cm over that base (STATED by `src/game/things.js`); a dome that glows would change with the night, so by R191 it is the game's, and as a part of the room it would be a call more. So when the alarm runs, an amber light shines from over an empty base.
- **What Brandon sees first, I think: front on in the flashlight the button station is a flat pale rectangle**, the palest thing on that wall (from 3 m 2,357 pixels of it are over 200 of 255, the highest 236; the wall behind it reaches 222), and front on its two buttons do not show. At a slant they show (picture 1). With the flashlight off all of it is a dark shape on the wall, darker than the wall. I tuned nothing for it (your word of Dec 13, 7:11 PM).
- From inside the hides nothing changes: neither the crate (H1) nor the van (H2) has the alarm in its view. MEASURED on the Quest setting, pixel by pixel, in six views: no pixel differs by 6 or more of 255 (the largest difference 3). My count of the hides line is the same before and after on both settings: H1 12.61 to 12.61 (Quest), 11.21 to 11.21 (desktop); H2 8.19 to 8.19, 5.97 to 5.97. No hide is named for the hand-play checker.
- From the room's measure point, 11 m off, flashlight off, the alarm is a thin dark shape left of the roller door (picture 2, brightened four times). The three stand-ins there give the same numbers before and after.
- R220, your mail 208, item 3: `build` brought a new `room.py` (blob b42db208, with play-45, R272). I built my six rooms again with it, twice: on my first merge and, after your mail, on my merge of `build` 340d72c (17ef3d5 and one commit more, the records rec156). The tip that is sent is two merges further (`build` 9e0df6c and then 7a870e8, check-70 and check-71: `out/play.json` alone, both times). **All six hold their bytes, room by room** (see "R220"). The Great Hall and the Paintings gallery are room builder C's and I did not build them.
- R289, your mail 208, item 4: **nothing of mine that is not on the map stands or hangs where the open leaves of D10 and D12 will be** (MEASURED on the built files; see "R289"). What is there is the shared builder's: the skirting and the doors' surrounds.
- Your rulings of mail 208 are taken: no light is moved in the Armour hall (item 1); the night light for H17 goes alone as `rooms-b-33`, the three cases as `rooms-b-34`, the seven pieces as `rooms-b-35` (item 2).
- R272 (a piece the game can show and leave out, `SHAPES`): I did not use it here. These pieces never change, and such a piece is a mesh of its own beside the room and stays out of the bake (STATED by `room.py`), which I take for a call more (your word of Dec 13, 10:12 AM: no new part). If the beacon's dome is wanted as such a piece, for the game to show while the alarm runs, that is yours to rule and the game's to call.
- The five Film hashes are the five of your mail of Dec 13, 10:30 PM: on the long checks' tree with the records folded and on the tip that is sent, clean.

## What is in the bundle

- `rooms-b-32.bundle`, 901,565 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 93d87e0.
- `build` in my clone at the cut: 7a870e8 (fetched at 6:07 AM, Dec 14 MT). The bundle needs e750803, 09ac392, 7a870e8, 9e0df6c and 340d72c (STATED by `git bundle verify`).
- 5 commits, each with the trailer once (MEASURED, counted in each message):
  - 067a28e "Loading dock, rough: the roller door alarm of fault J5 as rough pieces in the room's metal (the hoist's button station, its conduit, the siren, the bracket under the game's beacon), by R191; built on room.py eed09c6; the five files of the Loading dock only": the Loading dock with the roller door alarm of fault J5: `dock.py`, the record and the three built files.
  - 6067339 "Merge build 09ac392 into team/rooms-b": a merge of `build` 09ac392 (fetched 4:50 AM; it holds `rooms-b-31`, play-45 with the new `room.py` and its changes under `src/world/`, night-32, check-67, check-68 and records; no file of my rooms but the Armour hall's five, which are my own of `rooms-b-31`); the long checks ran on this one.
  - 88569cf "Merge build 340d72c into team/rooms-b (rooms-b-32): the fold of the Armour hall of rooms-b-31, check-69, records; no file of the Loading dock": a merge of `build` 340d72c (fetched 5:35 AM; against 09ac392 it changes `data/rooms.json` (play-44: the fold of the Armour hall of `rooms-b-31`) and records under `deliver/`, `kit/` and `out/`; no file under `src/`, `tools/`, `pipeline/` or `public/`); R220 ran on this one.
  - cee735d "Merge build 9e0df6c into team/rooms-b (rooms-b-32): check-70 (out/play.json alone); no file of the Loading dock": a merge of `build` 9e0df6c (fetched 5:51 AM; check-70: `out/play.json` alone).
  - 93d87e0 "Merge build 7a870e8 into team/rooms-b (rooms-b-32): check-71 (out/play.json alone); no file of the Loading dock": a merge of `build` 7a870e8 (fetched 5:59 AM; check-71: `out/play.json` alone); the tip that is sent.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/dock.json`, `pipeline/blender/rooms/dock.py`, `public/rooms/dock.glb`, `public/rooms/dock_air.exr`, `public/rooms/dock_light.exr` (MEASURED).
- The room's five files: `pipeline/blender/rooms/dock.py` (blob 1a23c7217ddc4a5aa5f4019e14db654b339cf4c6), the record `data/rooms/dock.json`, `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob b42db208249bd4036f180fc411309d856021cea0 (MEASURED); new with `build` 09ac392, the same on 17ef3d5 and 340d72c (see "R220").

## What was built

The Loading dock, fault J5. The fault's place is the map's: on the west wall's face (x 0.15), z 7.7, 0.7 m south of the roller door's south end (the door: z 3 to 7); the place a player stands for it and the game's beacon light: (0.9, 7.7) (STATED by `data/map.json`, `jobs`, and `src/game/things.js`: the light hangs at (0.9, 2.6, 7.7)). The game stands its box at the fault, 0.34 by 0.44 by 0.34 m with its middle on the wall's face 1.25 m up (so 1.03 to 1.47 m), and a band round it at 1.37 m (STATED by `src/game/things.js` on the tip; read, not changed).

Sizes are those my file sets (STATED by `pipeline/blender/rooms/dock.py`, `alarm(R)`):

- The button station: a case 0.22 m wide, 0.36 m high (1.50 to 1.86 m up) and 9 cm deep, 3 cm clear over the game's box. On its front two round buttons, 8 cm across and 2.5 cm proud, at 1.61 and 1.75 m (ten-sided).
- The conduit: 2.4 cm thick, 2 cm off the wall, from the station's top up to the siren's plate (1.86 to 2.93 m), 7 cm north of the fault's middle.
- The siren: a back plate 0.22 m wide and 0.24 m high (2.93 to 3.17 m), 3 cm thick; on it a horn with its mouth to the room, 28 cm long, 10 cm across at the neck and 26 cm at the mouth (sixteen-sided), the mouth hollow 8 cm deep.
- The beacon's bracket: an arm 3.2 cm thick, 2.44 m up, from the wall 0.75 m into the room (to x 0.9); a stay 2.4 cm thick under it, from the wall at 2.12 m to the arm 0.45 m out; at the arm's end a round base, 14 cm across for 5 cm and 10 cm across for 5 cm more, its top 2.52 m up: 8 cm under the game's light.
- The room's record names them in `own`: `hoist_buttons_J5`, `siren_J5`, `beacon_bracket_J5`, each `rough`.
- The file stops the build if the fault is not on the west wall's face or if its beacon is not in the room.
- None of it is furniture of the map: it stops no sight, no path and no hand in the game (the game reads the map, not the built file). The lowest of it is 1.50 m up; the bracket and the siren hang over 2.1 m.

Nothing else of the room is changed in the file: the same furniture, the same three lamps, the same mouldings. `alarm(R)` is the last thing `pieces(R)` makes. The light sheet is laid out anew by the builder, so texels of other pieces differ by a little.

Rough, 4 of 10 at most; not called finished.

## The lines (your measure of Dec 13, 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before and after: the tool's output is the same, line for line (MEASURED by `diff`). The alarm's pieces are no furniture of the map and have no outline there; the lowest of them is 1.50 m up.

- `van`: 15,615 lines cast, 125 pass (all of them side to side, none to the level plane at 1.75 m), all 125 more than 3 cm inside the outline, none between 2 mm and 3 cm, the deepest 1.05 m: the lines under the van's sill, as since `rooms-b-26` (your ruling R266 a). Before and after the same.
- `crate_tall`, `crate_b`, `crate_hide`: 16,199 to 16,264 lines each, 0 pass, before and after.
- The tool's last line both times: "SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125" (the 125 under the van, as since `rooms-b-26`).

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (e750803 with the records folded in my clone only (the tip of `rooms-b-31`; the Loading dock's files there are the ones `build` has)). After = the files that are sent. Bytes of the built files:

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/dock.glb` | 326,320 | 357,624 | +31,304 |
| `public/rooms/dock_light.exr` | 861,351 | 866,347 | +4,996 |
| `public/rooms/dock_air.exr` | 19,991 | 19,988 | -3 |
| the three together | 1,207,662 | 1,243,959 | +36,297 |

| Part of `dock.glb` | Triangles before | After |
|---|---|---|
| `dock_floor` | 22 | 22 |
| `dock_metal` | 1,414 | 1,778 |
| `dock_plaster` | 230 | 230 |
| `dock_wood` | 2,076 | 2,076 |
| all | 3,742 | 4,106 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| the Loading dock's measure point (eye 11.2, 1.62, 9.2, aimed at 0, 1.5, 0) | 27, 6, 26,360 | 27, 6, 27,088 | 21 and 6, 21 and 6; the two lists of names are the same | none |

- No draw call more and no shadow call more at the room's measure point; the list of things drawn is the same before and after (MEASURED, my `out/work/things-count.mjs`, in the frame the game counts). No part and no material more.
- Triangles in the file: `dock_metal` 1,414 to 1,778 (+364); the other three parts as they were; the file's sum 3,742 to 4,106 (MEASURED in the two `.glb`). In the frame at the measure point: +728 (the part is in the picture and in the shadow pass).
- The light sheet stays 512 texels a side.
- Build time (MEASURED, 512 texels, 64 samples): 42 s (4:41 AM to 4:42 AM, on e750803 with `room.py` eed09c67). Built twice more with the new `room.py` (b42db208): the same bytes (see "R220").
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## Brightness

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255). Before on e750803 with the records folded in my clone only (the tip of `rooms-b-31`; the Loading dock's files there are the ones `build` has), after on the files that are sent.

At the Loading dock's measure point (eye 11.2, 1.62, 9.2, aimed at 7.6, 1.0, 4.9; the stand-in at 7.6, 4.9, 5.61 m off):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 6 | 9.58 | 3.57 | 0.725 | 0.163 |
| Statue | after | 6 | 9.58 | 3.57 | 0.725 | 0.163 |
| Lamplighter | before | 49.25 | 9.34 | 39.91 | 1 | 0.998 |
| Lamplighter | after | 49.25 | 9.34 | 39.91 | 1 | 0.998 |
| Listener | before | 54.96 | 8.86 | 46.1 | 0.998 | 0.989 |
| Listener | after | 54.96 | 8.86 | 46.1 | 0.998 | 0.989 |

- The three stand-ins give the same numbers before and after, to the last place the tool prints. I tuned nothing.
- As before, and not new: the Statue at this place is darker than what is behind it (6 against 9.58 of 255) and differs from it by 6 or more in 0.163 of its pixels; the Lamplighter and the Listener in 0.998 and 0.989.

- Never fully black: the darkest pixel of the three flashlight-off stills (the fault's place front on from 3 m, the roller door's south end from 5.5 m, the measure point) is 4.9 of 255 before and 4.9 after, and no pixel of them is under 2 (MEASURED). The darkest pixel of the game's own views from inside H1 and H2 is 0 of 255, before and after: the game's own black above and below the clear band, not the room.
- White marks: I looked for them on the pictures that are sent (each at 480 wide, at full size part by part, and brightened four times) and counted the pixels over 200 of 255 in every still of both trees (MEASURED). Flashlight on: front on from 3 m 16,948 before, 16,462 after (the highest 224, 236): the wall in the flashlight's middle, and after it the button station's front, which is paler than the wall (2,357 of its pixels over 200, the highest 236); from 1.2 m 26,255 before, 24,272 after (the highest 235, 235); looking up from 2.3 m 13,917 before, 11,063 after; from 5.5 m 362 before and 362 after (the highest 201 both times: the roller door's slab, the game's). Flashlight off: none in the two stills of the wall, before and after (the highest 53 and 53 front on, 118 and 118 from 5.5 m); from the measure point 1,026 before and 1,026 after, of them 115 and 116 at 250 or more: the night lights' lit faces and the hung light's mouth, not new (the open items of `rooms-b-29`, yours for the quality rounds). In the game's own views from inside H1 and H2: 94 pixels over 200 in every one of them, before and after: the game's words, not the room.

## The hides

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, the room's light off, my `out/work/hideview3.mjs`; H1 with seed 8, H2 with seed 16), before against after. The count is my reading of your count of Dec 13, 10:19 PM (`out/work/r29/newcount.py`: each pixel by the mean of the 7 by 7 round it, over 16 of 255, without the words and the bars, in 100 of the picture); it is mine, not the checker's tool.

| Hide, view | Quest: my count before, after | Desktop: my count before, after | Quest: pixels that differ by 6 or more of 255; the largest difference | Desktop: pixels that differ by 6 or more |
|---|---|---|---|---|
| H1, as the game leaves it | 12.61, 12.61 | 11.21, 11.21 | 0, 2 | 176,066 |
| H1, half round | 0.01, 0.01 | 0.01, 0.01 | 0, 0 | 197,004 |
| H2, as the game leaves it | 8.19, 8.19 | 5.97, 5.97 | 0, 1 | 189,845 |
| H2, turned south | 26.46, 26.46 | 21.31, 21.31 | 0, 3 | 156,508 |
| H2, turned north | 0.01, 0.01 | 0.01, 0.01 | 0, 0 | 200,493 |
| H2, half round | 4.05, 4.05 | 0.63, 0.61 | 0, 1 | 198,594 |

- On the Quest setting the pictures of the two sides are the same but for single pixels (none by 6 or more). On the desktop setting about one pixel in three differs by 6 or more, by 21 at most, over the whole band, in every view alike: I take that for the setting's grain, which is not the same in two runs (a reading, not measured apart); the count, which takes the mean of 7 by 7, is the same.
- **H1 (the crate with a loose side)** and **H2 (under the delivery van)**: neither has the alarm in its view, as the game leaves it or turned (H1 half round; H2 south, north and half round). No hide's own piece, outline or opening is changed by this bundle. No hide is named for the hand-play checker.
- Not new, and not changed by this bundle: H2 on the desktop setting stands at 5.97 by my count (the bar 5).

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 6067339 with the records folded in my clone only | 4:57 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 4:59 AM | "SMOKE PASS" |
| `npm run measure` | the same | 5:10 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 5:19 AM | "PASS" (both settings) |
| `npm run feed` | the same | 5:34 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 93d87e0, the one sent (nothing folded) | 6:01 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 6:03 AM | "SMOKE PASS" |
| `npm run gate` | the same | 6:03 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1940 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip 93d87e0 (nothing folded) | 6:07 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on 6067339, 4:57 AM to 5:34 AM, with the records folded in my clone only. 6067339 is my first merge (of `build` 09ac392, at 4:50 AM); it holds the commit whose built files are sent and play-45.
- While they ran your mail 208 came (it names `build` 17ef3d5). When they had ended I fetched (5:35 AM, Dec 14): `build` was 340d72c, one commit past 17ef3d5 (the records rec156; between 09ac392 and it lie check-69, play-44 with the fold of the Armour hall, and rec156: MEASURED, `git log --first-parent`). I merged that one, the newest, as the brief asks (5:36:04 AM; 88569cf). Against 6067339 it changes 36 files: `data/rooms.json` and records under `deliver/`, `kit/` and `out/`; none under `src/`, `tools/`, `pipeline/`, `public/` or `config/` (MEASURED: `git diff --name-only 6067339 88569cf`). On that merge I built my six rooms again (R220, see below) and ran the short checks (5:46 to 5:49 AM: the same last lines, the five hold).
- Before the cut I fetched once more (5:51 AM, Dec 14): `build` was 9e0df6c (check-70: `out/play.json` alone, MEASURED). I merged it (5:52 AM; cee735d) and ran the short checks on it, clean (5:52 to 5:55 AM: "DETERMINISM PASS" with the five, "SMOKE PASS", "GATE FAILED (1)" by "branch" only, as I read them at 5:59 AM; the next run wrote over that log, so I hold no file of that run).
- At 5:59 AM I fetched again: `build` was 7a870e8 (check-71: `out/play.json` alone, MEASURED). I merged it (6:00 AM; the tip that is sent) and ran the short checks (determinism, smoke, gate) and `node pipeline/rooms.mjs --check` again on that clean tip.
- I did not run `npm run measure` and `npm run feed` again on the tip (your word of Dec 13, 2:23 PM).
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of the Loading dock; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside the hides, the line count, the list of things drawn, the standcheck numbers): e750803 with the records folded in my clone only, 4:34 AM to 4:41 AM. The build: 4:41 AM to 4:42 AM on e750803. After (the same): 4:42 AM to 4:49 AM on e750803 with the dock's five files in place and not yet committed, the records folded in my clone only; those files are byte for byte the ones committed in 067a28e at 4:50 AM (the `.glb`'s sha256 and the bytes of the three built files are checked again by the fill of this mail).
- Between e750803 and 067a28e lie only the Loading dock's five files (MEASURED: `git diff --name-only e750803 067a28e`).
- The stills and views of both sides were taken on e750803, a tree without play-45. After the long checks I took three of the stills again on 6067339, which has play-45, with the records folded (5:35 AM): the fault's place front on with the flashlight on and off, and the measure point with the flashlight off. MEASURED pixel by pixel against the after side: no pixel differs in any of the three. The game's own view at the fault (picture 2) was taken on 6067339 folded at 5:35 AM.
- Between 6067339 and the tip 93d87e0 lie no file under `src/`, `tools/`, `pipeline/` or `public/` (MEASURED: `git diff --name-only`); `data/rooms.json` differs on `build` (the fold of the Armour hall) and is not in the bundle.

## R220: the new `room.py`, room by room

Your mail 208, item 3. `build` 09ac392 brought a new `pipeline/blender/room.py`: blob b42db208249bd4036f180fc411309d856021cea0 (play-45, R272: a rough room's file may name pieces in `SHAPES`); the one before was eed09c677170ba539de3014b5c406f03029fe99f. `build` 17ef3d5 and 340d72c hold the same blob (MEASURED). I built my six rooms again in place with it, each from its committed file, 512 texels and 64 samples (my `out/work/r220.sh`), twice: on my first merge 6067339 (4:51 AM to 4:56 AM) and, after your mail, on my second merge 88569cf, which holds `build` 340d72c (5:36 AM to 5:41 AM). The tip that is sent, 93d87e0, differs from that tree in `out/play.json` alone (MEASURED: `git diff --name-only`; `build` 9e0df6c and then 7a870e8, check-70 and check-71), so every file the builder reads and every room file is the same on it (MEASURED by their blobs). The table is the second run; the first gave the same sums and bytes, file for file (MEASURED: the two logs compared). MEASURED, sha256 and bytes of the three built files before and after each build, and `git diff` of the record:

| Room | Build | `.glb`: sha256, bytes | `_light.exr` | `_air.exr` | Bytes |
|---|---|---|---|---|---|
| `dock` | 43 s | 3d6d897d440dbb9a…, 357,624 | 7420620316f34932…, 866,347 | c8ea5d4a4f3c127c…, 19,988 | hold; the record the same |
| `rest` | 36 s | 42bb8d6c63807357…, 91,000 | ac62b973e6e5fcc3…, 670,507 | e697e3229cd4ba2b…, 4,624 | hold; the record the same |
| `office` | 33 s | 431eba533aa6fa60…, 249,308 | d9c5dcbbf5679e48…, 781,199 | b09701cc220240bd…, 4,698 | hold; the record the same |
| `lobby` | 46 s | 915d5ac21032bd60…, 522,680 | d64ac9632f978c46…, 934,623 | 848cb9ca36dc7752…, 43,819 | hold; the record the same |
| `armour` | 75 s | 5466ebb8765226a3…, 564,500 | e057887567bb35ad…, 1,025,525 | da404becfa38652b…, 63,864 | hold; the record the same |
| `antiq` | 74 s | 14d65b17b9cfccd0…, 298,832 | 536408003f304499…, 964,717 | 1460bcbbece6f8d4…, 64,678 | hold; the record the same |

- **The Restrooms hold. The Security office holds. The Lobby holds. The Armour hall holds. Antiquities holds. The Loading dock holds.** So the Loading dock's files of this bundle, built with the old builder (eed09c67), are also what the new one gives.
- The Great Hall and the Paintings gallery are room builder C's (your mails of 3:41 and 3:52 AM); I did not build them.
- None of my rooms names a piece in `SHAPES`.

## R289: the fire doors' leaves at D10 and D12

Your mail 208, item 4, words only. MEASURED on the built files as they are committed (my `out/work/r32/r289.py`: every triangle of `armour.glb` and `antiq.glb` whose box meets the place of a leaf, counted by part), and read from my two room files and the map.

**Nothing of mine that is not on the map stands or hangs in those places: no panel, no conduit, no night light, no plinth, no stand.**

- **D10, the Armour hall** (the leaves flat against the north wall, x 7.1 to 7.8 and 9.2 to 9.9, to 2.1 m up; I took a slab 8 cm deep in front of the wall's face, z 13.15 to 13.23). In it lie triangles of `armour_plaster` only (36 west of the opening, 35 east), none of `wood`, `metal` or `case`. They are the shared builder's: the skirting, to 0.38 m up, and the door's surround, 0.20 m wide either side of the opening (x 7.6 to 7.8 and 9.2 to 9.4) and over it; **the surround stands 8.5 cm out of the wall's face** (its corners reach z 13.235). So a leaf that lies flat against the wall lies on or in the surround for its first 0.20 m and over the skirting below; that is the shared builder's moulding, not a piece of mine, and I say it only because it is there.
  - Mine in that room and not on the map: the panel, conduit and sensor of fault J6 on the west wall at z 23.3; three night lights (over the arch D15 on the south wall; on the west wall at x 0.31, z 15.2, 3.4 m up; on the south wall at x 11.0). The nearest of them to a leaf is 7.1 m off. None is on the north wall.
  - Mine by shape and on the map: the sentry box (x 0.3 to 1.5) and the sword case `case_a2` (x 11.0 to 13.8, z from 15.6): neither reaches the leaves.
- **D12, Antiquities** (the leaves at 90 degrees from each jamb, x 50.8 and 52.2, 0.7 m into the room; I took a slab 4 cm either side of each leaf's line, z 13.15 to 13.85, to 2.1 m up). In it lie triangles of `antiq_plaster` only (12 and 12): the skirting and the surround at the jamb, the shared builder's, the surround again 8.5 cm out of the wall. No `wood`, `metal` or `case`.
  - The two stone jackals are on the map (x 49.8 to 50.4 and 52.6 to 53.2, z 13.3 to 14.5) and I shaped them inside those outlines (the file stops the build if a corner leaves them): 0.40 m lies between each leaf's line and its jackal, the whole 0.7 m of the leaf.
  - Mine in that room and not on the map: the stand under N22 (at x 44.2, z 19.3), the table under N23 (x 49.0, z 28.9), the doorway of fault J7 in the wall cases (east wall), three night lights (over the arch D14; on the west wall at z 24.8; at x 57.2, z 20.34). The nearest night light is 8.9 m from the door's middle. None is on the north wall.
- Not measured: the leaves themselves (I have no file of them) and how the game draws them; whether a leaf at 90 degrees is in the view from a hide of mine is the hand-play checker's to measure when the leaves are there.

## Measure rows

MEASURED, `npm run measure`, two trees: after = 6067339 folded (with the records folded in my clone only; the tip that is sent is two merges of `build` further, see "Checks"); before = d6f3ab5 folded, my last measure (2:48 AM, Dec 14, for `rooms-b-31`). Between the two trees lie the Loading dock's five files of this bundle and what `build` took between: play-45 (R272: the new `room.py`, five files under `src/` and tools), the Staff room's files (not mine), `data/rooms.json`, tools of the hand-play checker and records (MEASURED: `git diff --name-only d6f3ab5 6067339` names 164 files).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, before | 27 | 6 | 26,360 | 48 | 41,736 | 32 | 49 | 219.8 | 14.0 |
| `dock`, quest, after | 27 | 6 | 27,088 | 48 | 42,828 | 32 | 49 | 219.8 | 14.0 |
| `dock`, desktop, before | 43 | 6 | 26,376 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.4 |
| `dock`, desktop, after | 43 | 6 | 27,104 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.4 |
| `start`, quest, before | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.0 |
| `start`, quest, after | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.0 |
| `start`, desktop, before | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.4 |
| `start`, desktop, after | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.4 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-31`: none.
- Fields that differ in any row between the two measures: frameTriangles (6 rows), shadowTriangles (12 rows), triangles (12 rows), trianglesWhole (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, hall-corner desktop, rest desktop, storage desktop, dock quest, hall-air quest, hall-corner quest, rest quest, storage quest. The `dock` rows there: quest 26 calls, 6 shadow; desktop 42 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on 6067339 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-31` on d6f3ab5 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35.1, 89.3 | 35.1, 89.3 |
| 3 Armour hall | 79.2, 96.9 | 79.2, 96.9 |
| 4 Sculpture court | 48.6, 95.2 | 48.6, 95.2 |
| 5 Antiquities | 47.2, 91.7 | 47.2, 91.7 |
| 6 Paintings | 54.7, 95.4 | 54.7, 95.4 |
| 7 Service corridor | 62.8, 99.7 | 62.8, 99.7 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 55.7, 95.4 | 55.6, 95.4 |

- Camera 9 looks into the Loading dock (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 9 Loading dock.
- Between the two runs lie: the Loading dock's five files of this bundle and what `build` took between: play-45 (R272: the new `room.py` and 5 files under `src/`), the Staff room's files (not mine), `data/rooms.json`, tools of the hand-play checker and of the night builder, and records; MEASURED: `git diff --name-only d6f3ab5 6067339` names 164 files, of them 6 under `public/rooms/`, 5 under `src/` and 9 under `tools/`. (The Loading dock is not folded into `data/rooms.json` on `build`; in my run it was, in my clone only.)

## The pictures (two; each looked at 480 wide, at full size part by part, and brightened four times)

Two pictures, JPG, quality 88, 1600 wide. Stills: `tools/still.mjs`, 1600 by 900, Quest setting, 75 degrees, no game things, software drawing. The game's own view: my `out/work/gameview.mjs` (the player stood at a place with the game's own `put`), 960 by 540, live play, Quest setting; mine and not committed. Before = e750803 folded (the files as `build` has them); after = the files that are sent (see "Which tree" above).

1. `rooms-b-32-1-dock-J5-roller-door-alarm-button-station-siren-bracket.jpg`: six cells. First row: the west wall at the fault front on from 3 m (eye 3.2, 1.62, 7.7), flashlight on, as drawn, before and after. Second row, after, flashlight on: the button station from 1.2 m at a slant (eye 1.3, 1.62, 8.1); from 2.3 m at a slant, looking up (eye 2.2, 1.62, 9.0). Third row, after: the roller door's south end and the alarm from 5.5 m (eye 5.2, 1.62, 8.9), flashlight on as drawn, and flashlight off brightened four times.
   What is wrong in it, said plainly: front on the button station is a small flat pale rectangle in the flashlight's middle and its two buttons do not show; the bracket points at the eye there and reads as a dark clot with a spike under it (its stay), not as a bracket; the siren is a dark round blob at the top of the flashlight's circle. From 1.2 m the station is a plain grey box with two flat discs and nothing written on it; a rust dot with an orange rim sits at its right edge; the conduit is a black line. Looking up, the horn reads as a horn, the arm and its stay are two thin bars with hard black shadows on the wall, and the beacon's base is an empty cap with its round shadow behind it: nothing stands on it. From 5.5 m the alarm is small beside the roller door's slab, which is a flat pale face in the flashlight (the game's); the wall at the left edge of that cell is pale (the wall beside D1, known). At 480 wide the alarm is a few dark marks left of the slab. Brightened four times the flashlight's middle burns out to white in every cell, before and after, and the station's front with it; with the flashlight off the pieces are flat dark shapes without any shading of their own.
2. `rooms-b-32-2-dock-J5-in-the-game-with-its-box-and-in-the-dark.jpg`: six cells. First row, after: the game's own view standing 2.2 m from the wall (at 2.4, 7.7, facing the fault; seed 16), flashlight off and flashlight on, as drawn. Second row: the wall at the fault front on from 3 m (still tool), flashlight off, brightened four times, before and after. Third row: 350 by 200 pixels of the view from the room's measure point (eye 11.2, 1.62, 9.2; 11 m off), flashlight off, brightened four times, before and after.
   What is wrong in it: the game's box (a plain block with a red band) sits right under my station, and the two read as one stack, the station narrower than the box; with the flashlight on both are pale and flat. With the flashlight off the station is a black rectangle over the band and the bracket's stay hangs into the view from above like a spike. The white dot is the game's own mark at the middle of the view. In the second row the alarm is a dark outline on a wall that is itself uneven (paler low down, as before). In the third row the pixels are coarse (a small part of the view, enlarged); the alarm is a dark stick figure left of the roller door's slab, which is a flat bright face (the game's). At 480 wide the game's view shows little but the red band. Brightened four times the lower wall and the slab burn out to white in the second and third rows, before and after.

## Decisions I took

- One room a bundle (the brief): this is the third of the three bundles for the three faults.
- What "rough pieces at the fault" means for J5, the plainest reading I took (your item (5) names them: the hoist button, the siren, the beacon): a button station for the hoist, a siren, and for the beacon its bracket and base. The beacon's lamp lights, so it is the game's (R191) and I made no dome for it.
- The station stands over the game's box, not round it or in its place: the box and its band are the game's and show whether the fault is broken; I cover none of it. 3 cm clear (1.47 to 1.50 m), as at J6 in the Armour hall.
- The bracket's base stands under the game's light, its top 8 cm below it, so that the light does not sit inside a piece of the room.
- The siren at 3.05 m and the bracket at 2.44 m: over a head, under the ceiling (4.5 m, STATED by the map), south of the roller door (3.6 m high, STATED by `src/game/things.js` as I read it on Dec 13); the heights are my pick.
- All in `metal`, by your word of Dec 13, 10:12 AM (no new part, no new material). No `SHAPES` (R272): see "First".
- `alarm(R)` is called last in `pieces(R)`, so that the other pieces come first on the light sheet as before.
- I merged `build` 09ac392 as I found it at my fetch of 4:50 AM, before the long checks, so that they ran on a tree with play-45 in it. After them I fetched again (5:35 AM): `build` was 340d72c, one commit past the 17ef3d5 your mail 208 names; I merged that one, the newest, as the brief asks. Before the cut I fetched once more (5:51 AM): `build` was 9e0df6c (check-70, `out/play.json` alone); I merged it too and ran the short checks again. At 5:59 AM `build` had moved once more (7a870e8: check-71, `out/play.json` alone); I merged that too and ran the short checks a third time, on the tip that is sent.
- Nothing tuned: no lamp, no surface, no check. The station's paleness in the flashlight is left as it is and said.

## Open items

1. **The button station is a flat pale rectangle in the flashlight front on** (2,357 pixels over 200 of 255 from 3 m, the highest 236); front on its buttons do not show. For the quality rounds, or yours to say now.
2. **The beacon has no lamp**: an empty base under the game's bare amber light. When the alarm runs the light comes from the air over the base.
3. The station has no label, no arrows, no cable to the door; its buttons are ten-sided discs. The conduit has no clips. The siren has no grille and is one plain horn. The bracket is two round bars that run into the wall with no foot plate.
4. A rust mark of the metal's sheet (a dark dot with an orange rim) falls on the station's front at its right edge, at the lower button's height (seen from 1.2 m; picture 1). It is the surface's own picture, not a piece; I did not move the station for it.
5. The station sits 3 cm over the game's box; from far off the two read as one thing.
6. Whether the hand reaches the game's box under the station as before I did not try by hand: the station is 9 cm deep against the box's 17 cm, and no room piece stops a hand or a body (my reading of the game, STATED).
7. With the alarm running (the beacon's light on, the siren's sound) I took no picture: UNKNOWN how the pieces look in the amber light.
8. The fold of the Loading dock's new record into `data/rooms.json` is the Play settings builder's (R225); until it is made the dock draws on `build` as before and `node pipeline/rooms.mjs --check` ends with exit 1 on a tree with this bundle.
9. Carried, unchanged: the dock's open items of `rooms-b-29` (the flat white mouth of the hung light's shade, the paler wall beside D1, whether a hung bay light belongs); H2 on the desktop setting at 5.97 by my count.

## Requests

- No new REQUEST.
- Standing, not new: the Play settings builder folds the Loading dock's new record into `data/rooms.json` (R225); until then `node pipeline/rooms.mjs --check` says the file is not up to date.
- Yours to rule, if you want it: the beacon's dome as a piece the game shows while the alarm runs (R272); I build nothing for it before you say.

## Next

By your mail 208: the night light for H17 in Antiquities, alone, as `rooms-b-33` (of the builder's kind, on the south wall east of the sarcophagus at about x 48.7, 3.4 m up; one try; the Statue stand-in at plus 40 degrees from H17 at 3 m on both settings before and after, the minus side and the view as left, the stand-ins that are made out today, and Antiquities from its measure point with the flashlight off before and after). Then the Armour hall's three cases as `rooms-b-34` (each as my own piece: a base with a foot, a frame round the glass, stand-in swords and helmets inside, in parts the room has; no new part, no new material), then the seven pieces of Antiquities as `rooms-b-35`. I do not wait.
