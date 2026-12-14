# rooms-b-34 — the Loading dock: the dome of the beacon of fault J5 as a loose thing, the body `beacon_dome@J5`, which starts left out (HIGH: one room)

From Room builder B, 8:37 AM MT, Dec 14. Your mails 211 (ruling 1 c), 216, 217 and 221: "the dome of the beacon as a bundle of its own, a loose thing of the Loading dock by those rows, a body that starts left out" (211); "Your branch goes without the light of H17" (217); "In the mail of rooms-b-34 give the draw calls with the dome shown and left out" and "Merge 13c5506 before your bundle" (221). Your mail 225: the glow is the night builder's, "send rooms-b-34 as it is"; the names of the body and of its material and who shares the material are under "The dome's names and its material"; `build` 0c3ed80: "No need to merge it for rooms-b-34". The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; no lamp and no surface of the room was changed; nothing was tuned. I judge no fault.

## First: what you should know before you look

1. **The number.** This is `rooms-b-34`, the dome, and it goes before the Armour hall's cases: your mail 217 gave the word for it and the night builder waits on it (R292). The Armour hall's three cases become `rooms-b-35`, Antiquities' seven pieces `rooms-b-36`. `rooms-b-33` stays the number of the bundle that was never sent (the light of H17, your mail 216).
2. **Files beyond my five** (your mail 221, reading 1): `public/props/beacon_dome.glb`, new, 16,384 bytes, and one entry more in `data/props.json`, `beacon_dome`, written by the builder (`--room dock --props 1`). The seven entries that were there are the same, entry by entry (MEASURED).
3. **For the night builder (R292).** The dome's commit is **415f1dd**. The body is `beacon_dome@J5`. `OWN_THINGS = ('J5',)` in `dock.py`; the room's record says `"own_things": ["J5"]`. The model's one part is `dome__signyellow`; in the page the mesh is named `props / beacon_dome@J5 / beacon_dome__dome__signyellow` (MEASURED). It stands at (0.9, 2.52, 7.7), turned 0: on the top of the bracket's base, with the game's beacon light (0.9, 2.6, 7.7) inside it, 8 cm over its foot. It has no light and no glow of its own (your reading 4), and its surface is `signyellow` of `data/materials.json`, "props" (reading 3). `"night": true`.
4. **What Brandon sees first when the dome is shown, and it is wrong: with the fault's light on, the dome is a black shape in front of a wall washed amber.** MEASURED in a test (picture 2): the game's own view, live play, Quest setting, 2.2 m from the wall, flashlight off, the game's own beacon light held at 10, its full strength (the game runs it between 1 and 10 while J5 is broken, STATED by `src/game/things.js`). The 581 pixels of the dome have a mean of 26.6 of 255 with the light at 10 and 18.2 with it at 0; the same pixels with the dome left out, the wall behind lit by that light: 166.1. Why (STATED, by the shape): the light is a point inside a closed shape whose outer faces look away from it, and it casts no shadow (MEASURED in the page: no shadow, reach 16, fall-off 2), so it lights the wall through the dome and not the dome. For the dome to read as a lit lamp its surface would have to glow with the light, and that changes with the night: by R191 it is the game's. I gave it no light, no glow and no new surface, and I changed nothing after seeing this. **Ruled in your mail 225: the glow is the night builder's, which has these numbers and drives it when it shows the dome (R292). I changed nothing in the dome, before or after that word.**
5. **In the dark, with no fault, the dome is the one piece of the alarm that is not a dark shape:** a small dull yellow spot on the blue of the wall. MEASURED, flashlight off, stills: its pixels have a mean of 18.6 of 255 front on from 3 m (the same pixels with the dome left out: 11.7), 22.5 from 5.5 m (13.6), 20.2 from the measure point (12.0); its brightest pixel is 48.1. It is a body and takes its soft light from the room's air (your ruling of Dec 11, 11:48 PM); the bracket, the siren and the station are baked into the room's `metal`. Nothing tuned.
6. **In the flashlight it is an opaque yellow cap, like a painted thing, not like a lens of glass** (picture 1). It is narrower than the base it stands on (9.6 cm on a top of 10 cm and a foot of 14 cm). The yellow sheet's mottle shows on it and a thin dark line of that sheet crosses its front low down. Its collar is hard to tell from the lens. It is small: 8 by 10 pixels of 1600 by 900 from the measure point, 19 wide from 5.5 m. No pixel of it is over 200 of 255 in any still (its brightest 192.4, through the long lens); it adds no white mark.
7. **It starts left out** (MEASURED three ways): the page's own list of the night's bodies says `shown: false` for it on both settings; with it left out the list of things drawn at the measure point is the same as before, name for name, with the same calls and triangles; and eight stills before against after differ in no pixel.
8. **Draw calls, shown and left out** (your mail 221; MEASURED, the frame the game counts, my `out/work/things-count.mjs`). Left out: no call more (Quest, the measure point: 27 calls, 6 of them shadow calls, before and after). Shown: **one call more in the picture, and one shadow call more where the flashlight throws its shadow**: at the measure point 27 to 28 calls, shadow 6 to 6 (Quest) and 43 to 44, 6 to 6 (desktop); looking up at it from 2.3 m 22 to 24, shadow 5 to 6 (Quest) and 38 to 40, 5 to 6 (desktop). 216 triangles each time it is drawn. The table is under "What it costs".
9. **The room's three built files hold their bytes**: the dome is in none of them and in no bake. Only the record differs, by `own_things`.
10. **The hides: no view changes.** The dome is left out as the game starts, and H1 and H2 never had the alarm in view. Quest: no pixel differs in six views. None is named for the hand-play checker. The hides H1 and H2 are not in `OWN_THINGS`: they are furniture of the map and stand in `own_furniture` as before; say if you want them named there too.
11. **The light of H17 is off the branch and R220 was run twice** (your mail 216): six rooms hold, each time; Antiquities is `build`'s bytes. See "R220".
12. **A slip of mine, mended here.** In `dock.py` of `rooms-b-32` the words of `alarm(R)` point to "the top of this file" for the roller door alarm, and the top had no such paragraph. It has it now, with the dome's. Words only: no built byte moves by it (the three files hold).
13. `node pipeline/rooms.mjs --check` ends with exit 1 on the clean tip, where `build` 13c5506 ends with exit 0 (STATED by your mail 221): the dock's record has `own_things` and `data/rooms.json` has not yet (MEASURED: folded here, `data/rooms.json` differs from `build`'s in the Loading dock alone, by those three lines). The fold is the Play settings builder's.
14. The five Film hashes are the five of `build`: on the long checks' tree with the records folded and on the clean tip.

## The dome's names and its material (your mail 225)

MEASURED in the page (my `out/work/r34/mat.mjs`, live play, both settings, the same on both; on the tip 025131e with the records folded in my clone only, 8:29 AM) and in the records; what the game's files do is STATED by `src/world/props.js` and `src/world/materials.js`.

- **The body: `beacon_dome@J5`** (a group under `props`; `prop` "beacon_dome", `code` "J5", `room` "dock", `night` true; not shown as the game starts). It has one mesh, **`beacon_dome__dome__signyellow`** (piece `dome`, part `signyellow`, casts a shadow).
- **The material: `prop_signyellow`**, the name the game gives the surface `signyellow` of `data/materials.json`, "props" (`tex` concrete_wall_006, `tint` #f0c61c, `gain` 4.2, `wear` 0.45, `rough` 0.5, `normal` 0.15; STATED by that file). In the page it is a MeshStandardMaterial with no glow of its own (emissive 000000, no glow picture).
- **In the Loading dock nothing shares it.** The game makes one material object for each surface in each room (STATED by `props.js`: "one material for each surface in each room"). MEASURED: the dome's mesh is the only mesh of the whole page that wears the dock's object; the dome is the only body the page has in the dock (of 12 bodies); the room's own file `dock.glb` has no material of that name (its materials: `dock_floor`, `dock_metal`, `dock_plaster`, `dock_wood`); the two kinds of copies that stand in the dock (`clang`, `shatter`) have no part of that surface (STATED by `data/props.json`).
- **Outside the dock one thing shares the name and the record, not the object: the wet-floor sign of the Sculpture court**, `floor_sign__sign__signyellow` (body `floor_sign@N18`). The page has two materials named `prop_signyellow`: the dock's, worn by the dome alone, and the Sculpture court's, worn by the sign alone (MEASURED: two objects, two meshes, no other mesh of the page with that name or surface).
- What follows from that (STATED by the files, not tried): a change to the dock's material object touches the dome alone. A change to the record `signyellow` in `data/materials.json`, or one made to every material found by the name `prop_signyellow`, would touch the sign too. And a body with a part of that surface that the night moves into the dock (`propRoom`) would wear the dock's object with the dome; on the tip no file under `src/` calls `propRoom` but `props.js` itself (MEASURED, a search of the tip's files; `build` 0c3ed80 I did not look at: UNKNOWN).
- I did not rebuild and changed nothing for this. If you want the dome on a surface of its own name, that is a new material, which I may not add (your word of Dec 13, 10:12 AM); yours to rule.

## What is in the bundle

- `rooms-b-34.bundle`, 11,229 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 025131e.
- `build` in my clone at the cut: 13c5506 (fetched at 7:47 AM, Dec 14 MT). The bundle needs 8d5ef64 and 13c5506 (STATED by `git bundle verify`).
- 2 commits, each with the trailer once (MEASURED, counted in each message):
  - 415f1dd "Loading dock: the dome of the beacon of J5 as a loose thing the night shows": the dome: `dock.py`, the record `data/rooms/dock.json`, one entry more in `data/props.json` and the new `public/props/beacon_dome.glb`.
  - 025131e "Merge remote-tracking branch 'origin/build' (13c5506) into team/rooms-b": a merge of `build` 13c5506 (fetched 7:47 AM; against 8d5ef64 it changes `data/rooms.json`, `out/play.json`, `tools/play-sheets.py`: check-75 and play-49, the fold of the Loading dock of `rooms-b-32` and of the Great Hall); the long checks ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 4 files: `data/props.json`, `data/rooms/dock.json`, `pipeline/blender/rooms/dock.py`, `public/props/beacon_dome.glb` (MEASURED).
- Of the room's five files two are in it: `pipeline/blender/rooms/dock.py` (blob a331fc126e8a8bd03af5be52d918b15adfc5d602) and the record `data/rooms/dock.json`. The three built files `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr` are not in it: they hold their bytes (see "What it costs").
- **Beyond my five files, by the README's row `LOOSE` and your mail 221 (reading 1):** `public/props/beacon_dome.glb` (new) and `data/props.json` (one entry more, written by the builder). See "First".
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/materials.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob 84eb4831c09b2d12f761bb2c935a9b2610e01bc7 (MEASURED); see "R220".

## What was built

The Loading dock, the dome of the beacon of fault J5 ("The roller door alarm goes off", STATED by `data/map.json`). Sizes are those my file sets (STATED by `pipeline/blender/rooms/dock.py`, `beacon_dome(R)`; the box MEASURED by the builder and written into `data/props.json`: [-0.048, 0.0, -0.048] to [0.048, 0.15, 0.048] m):

- One turned shape of twelve sides about the middle of its foot, closed above and below: a collar 9.6 cm across and 1.2 cm high; on it a lens 8.8 cm across, upright to 9 cm and rounded over to 15 cm.
- One part, `dome__signyellow`: the yellow of the Sculpture court's wet-floor sign, the one amber surface `data/materials.json` has under "props". No surface is new.
- 108 four-sided faces (STATED by the builder's line), 216 triangles and 432 vertices in the file (MEASURED), one mesh, one material, no picture in the file; 16,384 bytes; built twice, the same bytes both times (sha256 7d1d477381a2c409…).
- Where: `BEACON = (0.9, 2.52, 7.7)`, the map's point of fault J5 and the top of the bracket's base. `alarm(R)` stops the build if the base's top is not there. The base is 10 cm across at its top, so the dome's foot leaves 2 mm of it free all round.
- `LOOSE` has the one entry, `place` with the map's code `J5`, turned 0, no stand-in. `OWN_THINGS = ('J5',)`.
- The game's beacon light hangs at (0.9, 2.6, 7.7) (STATED by `src/game/things.js`; MEASURED in the page): inside the dome, 8 cm over its foot, 7 cm under its top.
- It is no furniture of the map: it stops no sight, no path and no hand. It stands 2.52 to 2.67 m up.

Nothing else is changed in `dock.py` but words: the paragraph on the roller door alarm at the top (see "First", item 12) and the dome's. `pieces(R)` is as it was, and the room's three built files hold their bytes.

Rough, 4 of 10 at most; not called finished.

## The lines (your measure of Dec 13, 11:39 AM)

MEASURED with my `out/work/lines.py` on the room's built file as it is sent, which is byte for byte the file `build` has: the tool's output is the same, line for line, as for `rooms-b-32` (MEASURED by comparing the two outputs). The dome is no furniture of the map and has no outline there; it stands 2.52 m up, over the 1.75 m the measure asks about.

- `van`: 15,615 lines cast, 125 pass (all of them side to side, none to the level plane at 1.75 m), all 125 more than 3 cm inside the outline, none between 2 mm and 3 cm, the deepest 1.05 m: the lines under the van's sill, as since `rooms-b-26` (your ruling R266 a).
- `crate_tall`, `crate_b`, `crate_hide`: 16,199 to 16,264 lines each, 0 pass.
- The tool's last line: "SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125".

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (8d5ef64 with the records folded in my clone only (`build` itself, as you named it in mail 217)). After = the files that are sent.

| File | Before (as `build` has it), bytes | After (sent), bytes | Change |
|---|---|---|---|
| `public/rooms/dock.glb` | 357,624 | 357,624 | the same bytes (sha256 3d6d897d… both times) |
| `public/rooms/dock_light.exr` | 866,347 | 866,347 | the same bytes (sha256 74206203… both times) |
| `public/rooms/dock_air.exr` | 19,988 | 19,988 | the same bytes (sha256 c8ea5d4a… both times) |
| `data/rooms/dock.json` | 2,264 | 2,292 | +28; the record: `own_things` alone is new |
| `data/props.json` | 9,822 | 10,652 | +830; one entry more, `beacon_dome`; the seven entries that were there are the same (MEASURED, entry by entry) |
| `public/props/beacon_dome.glb` | (not there) | 16,384 | new: 216 triangles, 432 vertices, one mesh, one material, no picture in it (MEASURED in the file) |

| View, setting | The dome left out (as the game starts it): calls, shadow calls, triangles | The dome shown: calls, shadow calls, triangles | Names drawn more with the dome shown (and how many times) |
|---|---|---|---|
| the Loading dock's measure point (eye 11.2, 1.62, 9.2, aimed at 0, 1.5, 0), 10.4 m from the dome, quest | 27, 6, 27,088 | 28, 6, 27,304 | props / beacon_dome@J5 / beacon_dome__dome__signyellow (1) |
| the Loading dock's measure point (eye 11.2, 1.62, 9.2, aimed at 0, 1.5, 0), 10.4 m from the dome, desktop | 43, 6, 27,104 | 44, 6, 27,320 | props / beacon_dome@J5 / beacon_dome__dome__signyellow (1) |
| looking up at the dome from 2.3 m (eye 2.2, 1.62, 9.0, aimed at 0.3, 2.5, 7.7), quest | 22, 5, 21,096 | 24, 6, 21,528 | props / beacon_dome@J5 / beacon_dome__dome__signyellow (1) |
| looking up at the dome from 2.3 m (eye 2.2, 1.62, 9.0, aimed at 0.3, 2.5, 7.7), desktop | 38, 5, 21,112 | 40, 6, 21,544 | props / beacon_dome@J5 / beacon_dome__dome__signyellow (1) |

- **Left out (as the game starts it): no draw call, no shadow call and no triangle more**, on both settings; the list of things drawn at the measure point is the same before and after, name for name (MEASURED, in the frame the game counts).
- **Shown: one call more in the picture; one shadow call more when the dome is within the flashlight's shadow** (looking up at it from 2.3 m: yes; from the measure point, 10.4 m off: no). 216 triangles each time. One material object more in the page, `prop_signyellow` for the dock, made as the game loads whether the dome is shown or not (STATED by `src/world/props.js`); it is of the same record and pictures as the Sculpture court's wet-floor sign's. With the dome left out the counts of programs, of textures and of MB of textures are the same in all 46 rows of the measure as in my measure for `rooms-b-32` (MEASURED); with it shown I took no such count: UNKNOWN.
- The room's own count is not touched: its parts and materials as they were; the three built files the same bytes; the light sheet 512 texels a side.
- The still tool's own frame counts more than the game's: in the stills the dome is drawn 2 times with the flashlight off and 3 times with it on (MEASURED by the triangles: +432 and +648; calls +2 and +3, front on from 3 m and from 5.5 m). The still tool's line names a reflection picture for the Sculpture court (`"mirror": {"rooms": ["sculpture"]}`, STATED by that line) that the game's frame at these views does not draw (its passes: one shadow map, one scene); I take that for the one more, a reading, not measured apart.
- The bundle adds 16,384 bytes of built files: the dome's model. `data/props.json` grows by 830 bytes, the record by 28.
- Build time (MEASURED): the dome 2 s (`--room dock --props 1`); the room once more with the changed `dock.py`, 512 texels and 64 samples, 41 s (done 7:34 AM, on 8d5ef64 with `room.py` 84eb4831).
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## Brightness

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255). Before on 8d5ef64 with the records folded in my clone only (`build` itself, as you named it in mail 217), after on the files that are sent; the dome left out, as the game starts it.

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

- Never fully black: the darkest pixel of the three flashlight-off stills (the fault's place front on from 3 m, the roller door's south end from 5.5 m, the measure point) is 4.9 of 255 before and 4.9 after, with the dome left out, and 4.9 with it shown; no pixel of them is under 2 (MEASURED). The dome's own darkest pixel in them is 6.2. In the test with the game's light the darkest pixel is 6.0 (light at 0) and 6.1 (light at 10). The darkest pixel of the game's own views from inside H1 and H2 is 0 of 255, before and after: the game's own black above and below the clear band, not the room. **Fully black pixels, not of this bundle, which I say because the rule is Brandon's:** on the desktop setting the still looking up from 2.3 m, flashlight on, has 619 pixels at 0, 0, 0, **with the dome left out and with it shown alike, in the same places** (MEASURED on the tip, records folded, 8:28 AM; 128,799 and 128,808 pixels under 2 of 255). They lie alone or in twos and threes (612 groups, the largest 3 pixels) scattered over the dark wall in the right part of the frame (x 1264 to 1599; that part's mean 8.7 of 255, the mean round the black pixels 7.3); none is on the dome. The same view on the Quest setting has none (its darkest pixel 5.2, no pixel under 2). I take them for the desktop setting's grain on a dark wall (a reading). The room's three built files are `build`'s bytes, so I take it that `build` shows the same; I did not take that still on `build` itself: UNKNOWN. See "Open items".
- White marks: I looked for them on the pictures that are sent (each at 480 wide, at full size part by part, and brightened four times) and counted the pixels over 200 of 255 in every still (MEASURED, luminance). **The dome adds none: no pixel of the dome is over 200 in any still**, flashlight on or off (its brightest: 192.4 through the long lens, 159.0 looking up from 2.3 m, 92.7 front on from 3 m; flashlight off 48.1). The counts with the dome left out and shown are the same in every view where the wall behind it is not itself over 200: front on from 3 m 16,462 and 16,462 (flashlight on), from 5.5 m 362 and 362, looking up 11,063 and 11,063; flashlight off none in the two stills of the wall; from the measure point 1,026 and 1,026, of them 116 and 116 at 250 or more: the night lights' lit faces and the hung light's mouth, the white wedge at the top of picture 3's lower cells, not new (the open items of `rooms-b-29`, yours for the quality rounds). Through the long lens the count falls from 104,687 to 100,900: the dome stands in front of lit wall. Before against after, with the dome left out, every count is the same. **In the test with the game's light held at 10** (not my light, and there before this bundle): 90,225 of 518,400 pixels have a colour at 250 or more and 59,294 a luminance over 200, the wall washed amber round the beacon (picture 2); with the light at 0 none. In the game's own views from inside H1 and H2: 94 pixels over 200 in every one, before and after: the game's words, not the room.

## The dome with the fault's light (a test of the shape; the showing is the night builder's, R292)

A test of the shape, not the game as it is: the night's rules are not changed and nothing of this is in the bundle. My `out/work/r34/lit.mjs` opens the game in live play (Quest setting, 960 by 540, seed 16), stands the player 2.2 m from the wall facing the fault (at 2.4, 7.7), finds the game's own beacon light in the page and holds its strength for the picture; the dome is shown and left out with the page's own `props.show`. MEASURED in the page: the light is at (0.9, 2.6, 7.7), reach 16, fall-off 2, no shadow, strength 0 with no fault. STATED by `src/game/things.js`: while J5 is broken its strength is 10 × (0.55 + 0.45 × sin(6.3 t)), so between 1 and 10. No fault was broken in the test (MEASURED: the page's list of faults empty in all four pictures).

| Picture (flashlight off) | The 581 pixels of the dome: mean of 255 | Their brightest | Their mean colour (red, green, blue) | The whole picture: mean | Pixels with a colour at 250 or more |
|---|---|---|---|---|---|
| Dome left out, light at 0 | 7.0 (the base and the wall behind) | 8.7 | [2.9, 7.1, 18.0] | 20.7 | 0 |
| Dome shown, light at 0 | 18.2 | 45.7 | [18.6, 18.4, 15.0] | 20.7 | 0 |
| Dome shown, light held at 10 | 26.6 | 162.9 | [29.7, 26.7, 17.0] | 126.6 | 90,225 |
| Dome left out, light held at 10 | 166.1 (the base and the lit wall behind) | 202.0 | [230.7, 160.6, 30.5] | 126.8 | 90,485 |

- **With the light at 10 the dome stays dark** (26.6 against 18.2 with the light at 0) **while the wall behind it stands at 166.1.** 28 of its 581 pixels are over 100 of 255: a short broken pale line across it, low down. The dome is a black shape in front of the lit wall (picture 2).
- With the dome shown and left out, the light at 10, the two pictures differ in 613 pixels, all of them inside the dome's own box (MEASURED): nothing but the dome's own pixels changes, and the dome throws no shadow in that light.
- With the flashlight on (the same four pictures taken again) the dome's numbers are the same to the last place (7.0, 18.2, 26.6, 166.1): I take it that the flashlight's cone does not reach the dome from there (a reading).
- What I did not try: the light at 1 (the low end of its run), the desktop setting, the dome while the fault is in fact broken, the headset. UNKNOWN.

## The hides

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, the room's light off, my `out/work/hideview3.mjs`; H1 with seed 8, H2 with seed 16), before against after, the dome left out as the game starts it. The count is my reading of your count of Dec 13, 10:19 PM (`out/work/r29/newcount.py`: each pixel by the mean of the 7 by 7 round it, over 16 of 255, without the words and the bars, in 100 of the picture); it is mine, not the checker's tool.

| Hide, view | Quest: my count before, after | Desktop: my count before, after | Quest: pixels that differ by 6 or more of 255; the largest difference | Desktop: pixels that differ by 6 or more |
|---|---|---|---|---|
| H1, as the game leaves it | 12.61, 12.61 | 11.22, 11.22 | 0, 0 | 175,937 |
| H1, half round | 0.01, 0.01 | 0.01, 0.01 | 0, 0 | 197,739 |
| H2, as the game leaves it | 8.19, 8.19 | 5.96, 5.98 | 0, 0 | 189,758 |
| H2, turned south | 26.46, 26.46 | 21.35, 21.36 | 0, 0 | 156,412 |
| H2, turned north | 0.01, 0.01 | 0.01, 0.01 | 0, 0 | 201,048 |
| H2, half round | 4.05, 4.05 | 0.62, 0.65 | 0, 0 | 198,608 |

- On the Quest setting the pictures of the two sides are the same, pixel for pixel, in all six views. On the desktop setting about one pixel in three differs by 6 or more, by 22 at most, over the whole band, in every view alike: I take that for the setting's grain, which is not the same in two runs (a reading, not measured apart, as in `rooms-b-32`); the count moves by 0.03 at most.
- One more thing in the desktop view of H1 as the game leaves it: 13 pixels at 450 to 459, 169 to 172 are red before (191 of 255) and dark after. I take it for a small red lamp of the game that blinks: the two runs took their picture at 8 s and 7.75 s of the game's clock (MEASURED in the runs' lines). A reading; it is not at the alarm and not of the room's file, whose bytes are the same on both sides.
- **H1 (the crate with a loose side)** and **H2 (under the delivery van)**: the dome is left out when the game starts, and neither hide has the alarm in its view, as the game leaves it or turned. No hide's own piece, outline or opening is changed by this bundle. **No hide is named for the hand-play checker.** With the dome shown I took no view from inside a hide: UNKNOWN, and for the checker once the night shows it.
- Not new, and not changed by this bundle: H2 on the desktop setting stands at 5.98 by my count (the bar 5), 8.19 on the Quest setting.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 025131e with the records folded in my clone only | 7:49 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 7:51 AM | "SMOKE PASS" |
| `npm run measure` | the same | 8:02 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 8:12 AM | "PASS" (both settings) |
| `npm run feed` | the same | 8:27 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 025131e, the one sent (nothing folded) | 8:33 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 8:35 AM | "SMOKE PASS" |
| `npm run gate` | the same | 8:35 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1985 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip 025131e (nothing folded) | 7:47 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on 025131e, the tip that is sent, 7:49 AM to 8:27 AM, with the records folded in my clone only. The short checks (determinism, smoke, gate) ran on the same tip with nothing folded, 8:33 AM to 8:35 AM.
- `build` moved while the long checks ran: 0c3ed80 since 8:08:28 AM (chain162: creatures-03, check-76, night-33; no file of mine in it), STATED by your mail 225, which says "No need to merge it for rooms-b-34". I did not merge it and did not fetch it: `build` in my clone is 13c5506, the bundle is cut against that, and nothing here was run on 0c3ed80. The five my tip holds are the five of 13c5506, the build it is merged with.
- `data/props.json` (your mail 225): my tip has `build` 13c5506's seven entries and the dome's; no line of another builder's is in it, and none had reached `build` 13c5506. I ran `--props 1` on 8d5ef64 (twice, the same bytes); between 8d5ef64 and 13c5506 neither `room.py` nor `data/props.json` nor anything under `public/props/` changed (MEASURED: `git diff --name-only`).
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of the Loading dock; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside the hides, the list of things drawn, the standcheck numbers): 8d5ef64 with the records folded in my clone only, 7:26 AM to 7:34 AM. The dome's build and the room's build: on 8d5ef64, done at 7:34 AM. After (the same, the dome left out as the game starts it): 7:34 AM to 7:42 AM on 8d5ef64 with the four changed files in place and not yet committed, the records folded in my clone only. The dome shown (stills with the tools' own `--things beacon_dome@J5=1`, the lists of things drawn with it shown, the game's own view at the fault): the same tree, until 7:46 AM. The test with the game's light held: on the merged tip 025131e with the records folded in my clone only, 7:47:22 AM to 7:48:33 AM. Those four files are byte for byte the ones committed in 415f1dd at 7:46 AM (their sha256 is checked again on the tip by the script that writes this mail).
- Between 8d5ef64 and 415f1dd lie only those four files (MEASURED: `git diff --name-only`).
- After the commit I merged `build` as I found it: 025131e (`build` 13c5506, 7:47 AM). What lies between is said under "Checks".
- The line measure: on the tip's `dock.glb`, which is `build`'s file (the same blob, MEASURED).
- Taken again on the tip that is sent, 025131e with the records folded in my clone only, after the long checks (8:27 AM to 8:29 AM): four of the stills (looking up from 2.3 m with the dome shown and left out, flashlight on; the measure point with the dome left out, flashlight off; front on from 3 m with the dome shown, flashlight off). Each is pixel for pixel the still taken before the commit and the merge (MEASURED: 0 pixels differ in each). So the pictures and their numbers stand for the tip. The two desktop stills of "Brightness" and the names of "The dome's names and its material" were taken in that same run.

## R220: the new `room.py`, room by room, and the light of H17 off the branch

**The light of H17 (your mail 216).** It is off my branch, the second of the two ways you named: 28417a4 was never sent, and I left it and its merge 61723c6 off the branch. MEASURED on the tip that is sent: 28417a4 is no ancestor of it (`git merge-base --is-ancestor`, exit 1); neither commit is among `origin/build..team/rooms-b`; Antiquities' five files on the tip are the blobs `build` 13c5506 has (`antiq.py`, the record, `antiq.glb`, `antiq_light.exr`, `antiq_air.exr`), and `git diff --name-only origin/build team/rooms-b` names no file of Antiquities. The two commits stay in my clone only, under a local name, and go in no bundle.

**R220.** `build` brought a new `pipeline/blender/room.py` twice since `rooms-b-32`: blob 51891ca9 on ce4fd62 (play-46; the one before was b42db208) and blob 84eb4831 on 8d5ef64 (play-47), which is the blob on the tip that is sent. I built my six rooms again in place with each, every room from its committed file, 512 texels and 64 samples (my `out/work/r220.sh`): on ce4fd62 from 7:05 AM to 7:10 AM, on 8d5ef64 from 7:19 AM to 7:24 AM, each time before anything else was built. MEASURED, sha256 and bytes of the three built files before and after each build, and `git diff` of the record. The table is the run on 8d5ef64; the run on ce4fd62 gave the same sums and bytes, file for file (MEASURED: the two logs compared).

| Room | Build | `.glb`: sha256, bytes | `_light.exr` | `_air.exr` | Bytes |
|---|---|---|---|---|---|
| `dock` | 43 s | 3d6d897d…, 357,624 | 74206203…, 866,347 | c8ea5d4a…, 19,988 | hold; the record the same |
| `rest` | 37 s | 42bb8d6c…, 91,000 | ac62b973…, 670,507 | e697e322…, 4,624 | hold; the record the same |
| `office` | 34 s | 431eba53…, 249,308 | d9c5dcbb…, 781,199 | b09701cc…, 4,698 | hold; the record the same |
| `lobby` | 47 s | 915d5ac2…, 522,680 | d64ac963…, 934,623 | 848cb9ca…, 43,819 | hold; the record the same |
| `armour` | 75 s | 5466ebb8…, 564,500 | e0578875…, 1,025,525 | da404bec…, 63,864 | hold; the record the same |
| `antiq` | 75 s | 14d65b17…, 298,832 | 53640800…, 964,717 | 1460bcbb…, 64,678 | hold; the record the same |

- **The Loading dock holds. The Restrooms hold. The Security office holds. The Lobby holds. The Armour hall holds. Antiquities holds**, and what Antiquities holds is `build`'s bytes, without the light of H17 (its `.glb` 14d65b17…, 298,832 bytes).
- After the dome's own build the Loading dock was built once more with the changed `dock.py` (7:34 AM, 41 s): its three built files hold their bytes again (see "What it costs"); only the record differs.
- The Great Hall and the Paintings gallery are room builder C's; I did not build them.
- `room.py`, `data/map.json`, `data/materials.json` and `config/showcase.json` are the same blobs on the tip as on 8d5ef64 (MEASURED), so the run stands for the tip.

## Measure rows

MEASURED, `npm run measure`, two trees: after = 025131e folded (with the records folded in my clone only; it is the tip that is sent); before = 6067339 folded, my last measure (4:57 AM to 5:34 AM, Dec 14, for `rooms-b-32`). Between the two lie the dome's four files and what `build` took between (see "Feed").

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, before | 27 | 6 | 27,088 | 48 | 42,828 | 32 | 49 | 219.8 | 14.0 |
| `dock`, quest, after | 27 | 6 | 27,088 | 48 | 42,828 | 32 | 49 | 219.8 | 14.2 |
| `dock`, desktop, before | 43 | 6 | 27,104 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.4 |
| `dock`, desktop, after | 43 | 6 | 27,104 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.6 |
| `start`, quest, before | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.0 |
| `start`, quest, after | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.2 |
| `start`, desktop, before | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.4 |
| `start`, desktop, after | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.6 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-32`: none.
- Fields that differ in any row between the two measures: frameTriangles (20 rows), shadowTriangles (36 rows), triangles (40 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, hall-corner desktop, rest desktop, storage desktop, dock quest, hall-air quest, hall-corner quest, rest quest, storage quest. The `dock` rows there: quest 26 calls, 6 shadow; desktop 42 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on 025131e folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-32` on 6067339 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35.1, 89.3 | 35.1, 89.4 |
| 3 Armour hall | 79.2, 96.9 | 79.2, 96.9 |
| 4 Sculpture court | 48.6, 95.2 | 48.6, 95.2 |
| 5 Antiquities | 47.2, 91.7 | 47.2, 91.7 |
| 6 Paintings | 54.7, 95.4 | 54.7, 95.4 |
| 7 Service corridor | 62.8, 99.7 | 62.8, 99.7 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 55.6, 95.4 | 55.6, 95.4 |

- Camera 9 looks into the Loading dock (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 2 Great Hall.
- Between the two runs lie: the dome's four files of this bundle and what `build` took between: play-46 and play-47 (bodies by name, the copies, the rows `LOOSE` and `OWN_THINGS`: `room.py` twice, `pipeline/blender/loose.py`, files under `src/world/` and four built props), the Great Hall's files of `rooms-c-27` (not mine), play-49 (the fold of the Loading dock of `rooms-b-32` and of the Great Hall into `data/rooms.json`), tools of the hand-play checker, and records; MEASURED: `git diff --name-only 6067339 025131e` names 107 files, of them 3 under `public/rooms/` (the Great Hall's three), 5 under `public/props/` (the dome and four not mine), 7 under `src/`, 6 under `tools/` and 6 under `pipeline/`. (The Loading dock of `rooms-b-32` is folded on `build` now; its new record with `own_things` was folded in my run, in my clone only.)

## The pictures (three; each looked at 480 wide, at full size part by part, and brightened four times)

Three pictures, JPG, quality 88, 1600 wide. Stills: `tools/still.mjs`, 1600 by 900, Quest setting, 75 degrees unless said, no game thing in them but the dome where it is shown (the tool's own `--things beacon_dome@J5=1`), software drawing. Left out = the files that are sent, the dome left out as the game starts it; those stills are pixel for pixel the ones taken before (MEASURED). The test with the light: my `out/work/r34/lit.mjs`, live play, Quest setting, 960 by 540 (see "The dome with the fault's light").

1. `rooms-b-34-1-dock-beacon-dome-left-out-and-shown.jpg`: six cells. First row: the alarm from 2.3 m at a slant, looking up (eye 2.2, 1.62, 9.0), flashlight on, as drawn: left out, shown. Second row: the base through a long lens (eye 1.9, 1.62, 8.3, 30 degrees), flashlight on, as drawn: left out, shown. Third row, shown: the roller door's south end and the alarm from 5.5 m (eye 5.2, 1.62, 8.9), flashlight on as drawn, and flashlight off brightened four times.
   What is wrong in it, said plainly: the dome is a plain yellow cap, opaque like a painted thing; nothing in it says glass or lamp, and it does not glow. It is narrower than the base, so it stands on it like a thimble on a jar. Through the long lens its skin is bumpy (the sheet's mottle), a thin dark line crosses its front low down, its outline has a small notch at the upper right where two flat sides meet, and the collar at its foot reads only as a slight widening. The base under it shows its twelve flat sides and two rust dots; the horn beside it is grey and faceted; the black shadows of horn and dome on the wall are hard-edged. Looking up from 2.3 m the dome is a small yellow mark at the end of the arm, the brightest colour on that wall. From 5.5 m it is 19 pixels wide. With the flashlight off, brightened four times, it is a small dull yellow spot while the rest of the alarm is a dark shape; the wall at the left edge of that cell is pale (the wall beside D1, known) and the roller door's slab is a flat bright face (the game's). At 480 wide the dome is hardly seen in the first and third rows. Brightened four times the flashlight's middle burns out to white in every cell with the flashlight on, left out and shown alike; the dome turns a flat pure yellow, not white.
2. `rooms-b-34-2-dock-beacon-dome-with-the-faults-light-held-on.jpg`: six cells, the test. First row: the game's own view 2.2 m from the wall, flashlight off, the game's beacon light held at 10, as drawn: the dome left out, the dome shown. Second row: 160 by 90 pixels of those two pictures round the beacon, enlarged, as drawn. Third row: the same pixels with the light at 0 (no fault), brightened four times: left out, shown.
   What is wrong in it: **with the light on the dome is a black bullet in front of a wall washed amber**, with a short broken pale line across it; nothing about it looks lit. The wall round the beacon is burnt out to a flat yellow (the game's light, 0.75 m from the wall); the base, the arm and the siren are black from below with the dome left out too. The game's box with its red band sits under my button station and the two read as one stack (known, open since `rooms-b-32`). In the third row the pixels are coarse (a small part of the view, enlarged); with the dome shown and the light at 0 the dome is a dull yellow shape, lit from the left, on a dark siren and bracket. At 480 wide the first row shows an amber wall with a black mark at the top. Brightened four times the first two rows burn out to white and yellow.
3. `rooms-b-34-3-dock-beacon-dome-front-on-and-from-the-measure-point.jpg`: six cells. First row, shown: the wall at the fault front on from 3 m (eye 3.2, 1.62, 7.7), flashlight on as drawn, and flashlight off brightened four times. Second row: 350 by 200 pixels of the view from the room's measure point (eye 11.2, 1.62, 9.2), flashlight on, enlarged, as drawn: left out, shown. Third row: the same pixels, flashlight off, brightened four times: left out, shown.
   What is wrong in it: front on the dome is a small orange-yellow blob on top of a dark clot (the bracket points at the eye), under the siren's dark round blob; the button station is the flat pale rectangle in the flashlight's middle (known). From the measure point the flashlight does not reach the alarm: the second row is nearly all dark, the alarm a dark stick figure, the dome 8 by 10 pixels of dull yellow. **A white wedge stands at the top edge of the four lower cells**: the mouth of the room's hung night light (known, not of this bundle; 116 pixels at 250 or more in the whole still, left out and shown alike). The pixels of the lower rows are coarse (a small part of the view, enlarged). The roller door's slab is a flat bright face (the game's). At 480 wide the dome cannot be made out in the lower rows as drawn. Brightened four times the lower wall and the slab burn out to white in the first and third rows.

## Decisions I took

- The dome goes first, as `rooms-b-34` (your mail 217; the night builder waits on it); the cases and the seven pieces move one number on. One room a bundle.
- The four readings of my note 1, which you took in mail 221: the two files beyond my five; the body `beacon_dome@J5` and `OWN_THINGS = ('J5',)`; `signyellow` and no new surface; on the bracket's base with the game's light inside, no light of its own.
- The shape: a closed lens on a low collar, 9.6 cm across and 15 cm high, twelve sides like the base. My pick; the map says only "an amber beacon". One try: I built it once, looked, and kept it.
- The dome's foot on the base's top (2.52 m), not round the base and not over the light's point: so the base is not changed and the room's built file keeps its bytes.
- H1 and H2 are not put in `OWN_THINGS`: the README's row names "a hiding spot" among what may stand there, but mine are furniture of the map and are named in `own_furniture` already; I took the plainest reading (what this file shapes of the night's things beyond the furniture) and say it. Yours to turn.
- I held the game's own light for one test picture and changed no rule of the night for it; the test's script is mine and is not in the bundle. After seeing the dome black in that light I changed nothing: one try, and a glow is the game's (R191).
- The paragraph on the alarm at the top of `dock.py` goes in this bundle, not in one of its own: it is words in a file this bundle changes anyway.
- I merged `build` 13c5506 as you wrote (mail 221) and ran the long checks on that merge. `build` 0c3ed80 (8:08:28 AM, STATED by your mail 225: "No need to merge it for rooms-b-34") is not merged and not fetched: in my clone `build` is 13c5506, and the bundle is cut against it. `room.py`, the map, the materials and `config/showcase.json` are the same blobs there as on 8d5ef64, so I did not run R220 a third time.
- Nothing tuned: no lamp, no surface, no check.

## Open items

1. **Shown with the fault's light on, the dome is black** (the test, "First", item 4). Ruled in your mail 225: the glow that follows the light is the night builder's. Until the night drives it, a dome shown in a night is a black cap where the lamp should be.
2. **In the dark it is a dull yellow spot**, paler than the wall behind it, while the rest of the alarm is dark (item 5).
3. It is an opaque yellow cap, not a lens: no glass, no rim of metal, no cage, no screws; narrower than its base; the sheet's dark line on its front.
4. It does not turn. The sound's own note speaks of "the click of a turning beacon" (STATED by `src/audio/takes.js`); a part that turns would be the game's.
5. **Single fully black pixels on the desktop setting, with and without the dome** (619 of them in one still looking up from 2.3 m, flashlight on; none on the Quest setting; see "Brightness"). Not of this bundle as far as I can measure; said because "never fully black" is Brandon's rule. Yours to rule or to pass on; I tuned nothing.
6. With the dome shown: no view from inside a hide, no standcheck, no measure row and no feed were taken (the checks run the game as it starts, with the dome left out). UNKNOWN.
7. The dome with the fault in fact broken (the light running between 1 and 10, the siren's sound): not taken. UNKNOWN.
8. The fold of the dock's record with `own_things` into `data/rooms.json` is the Play settings builder's (R225); until then the rooms check ends with exit 1 on a tree with this bundle.
9. Carried, unchanged, yours for the quality rounds (mail 211, ruling 2): the flat pale button station, the buttons that do not show front on, the station and the game's box reading as one stack; the dock's open items of `rooms-b-29` (the white mouth of the hung light's shade, the paler wall beside D1); H2 on the desktop setting at 5.98 by my count (the bar 5).

## Requests

- REQUEST: none.
- Standing, not new: the Play settings builder folds the Loading dock's record, which now has `own_things`, into `data/rooms.json` (R225); until then `node pipeline/rooms.mjs --check` ends with exit 1 on a tree with this bundle.
- For the night builder (R292), not a request of mine: the dome's commit is 415f1dd; the body's and the material's names as the page has them are under "The dome's names and its material"; the test with the light under "First", item 4.

## Next

The Armour hall's three cases as `rooms-b-35` (each as my own piece inside the map's outline and height, your mail 208), then Antiquities' seven pieces as `rooms-b-36`. I do not wait.
