# rooms-b-35 — the Armour hall: the three glass cases as the room's own pieces (two sword cases with eight swords, one helmet case with four helmets), inside the map's outline and height (HIGH: one room)

From Room builder B, 11:33 AM MT, Dec 14. Your mail 208: the three cases of the Armour hall "each as my own piece inside the map's outline and height", and your word of Dec 13, 10:12 AM: "no new part and no new material". The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; no lamp was added, moved or changed; nothing was tuned. I judge no fault.

## First: what you should know before you look

1. **White marks.** No pixel of the cases, the swords or the helmets is at 250 or more of 255 in any still (MEASURED). But the helmets are pale: in the flashlight's beam from 1.2 m the brightest pixel of the still goes from 145 to 226 of 255, 2,096 pixels stand over 150 where none did, and 146 of them are at 200 or more, all on the nearest helmet (x 910 to 921, y 507 to 524 of 1600 by 900). From the north at 2.7 m the kettle hat is the palest thing in the case: 156 pixels at 200 or more, the brightest 225 (before: none, 170). They read as plaster, not as steel. I did not change the surface (your word of Dec 13, 7:11 PM: tune no surface); they wear the room's painted `metal`, as the suits do.
2. The pixels at 250 or more that there are, are not the cases': the lens of the room's night light on the south wall (11.0, 2.8, 29.69), seen in the helmet case's view from the north: 40 before, 45 after, all within x 114 to 128, y 154 to 164; the brightest 252 both times. And a thin pale line of about eight pixels at the very top edge of that still (x 358 to 361, y 0 to 4), by its place the lower edge of the night light over the arch D15 cut by the picture's edge: 164 of 255 before, 216 after, 2 pixels at 200 or more after. I changed no light (the record's `lamps` are the same before and after, MEASURED); the builder lays the light sheet out anew at each build. Why that edge is paler now: UNKNOWN beyond that.
3. **Never fully black:** on the Quest setting no still and no view from inside a hide has a fully black pixel in the room (stills: the darkest 5.0 of 255 before, 4.9 after). On the desktop setting the game's views from inside the hides hold single fully black pixels, before and after alike (in five of the seven views, 33 to 144 before and 34 to 145 after in the middle of the clear band; see "Brightness"). That is the thing you passed to the Play settings builder in mail 230; not of this bundle as far as I can measure; I tuned nothing.
4. **The views from inside H11 (the sentry box) and H12 (the campaign tent) change**: a case is seen in each. Named here so that the hand-play checker measures them again (your word of Dec 13, 7:13 AM). By my count both stay far over the bar of 5 on both settings; the lowest is H12 on the desktop setting, 10.96 before and 10.95 after.
5. With the flashlight off the swords and the helmets are hardly told: dark shapes on a dark deck. Brightened four times I can make out the helmets as dark lumps and cannot make out the swords of `case_a2` at all.
6. The stills at the cases are a little darker in the mean after than before (for one, `case_a1` with the flashlight off: 14.33 to 14.11 of 255; the measure point: 12.50 to 12.46). Nothing was made up for it.
7. The start check ends "FAIL" on this tree, as it does on `build` 5d5c694 without anything of mine (your mail 234, item 3: not mine; the joins of play-48). The numbers are under "Checks".
8. `node pipeline/rooms.mjs --check` ends with exit 1 on this tree (known, your mail 230: the fold of the Loading dock's record waits). And with the records folded `node tools/ownthings.mjs` still says "OWN THINGS FAIL" for the Loading dock's line `"own_things": ["J5"]` (my note 1 of 9:50 AM; your ruling in mail 234: change nothing until `room.py` writes the format). Nothing of the dock is changed in this bundle.

## What is in the bundle

- `rooms-b-35.bundle`, 1,161,863 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` c457c46.
- `build` in my clone at the cut: 5d5c694 (fetched at 11:32 AM, Dec 14 MT). The bundle needs 8d5ef64, 13c5506, d967d0d, 05cdc40 and 5d5c694 (STATED by `git bundle verify`).
- 6 commits, each with the trailer once (MEASURED, counted in each message):
  - 415f1dd "Loading dock: the dome of the beacon of J5 as a loose thing the night shows": the dome, as in `rooms-b-34`, not changed: `dock.py`, the record `data/rooms/dock.json`, the entry in `data/props.json` and `public/props/beacon_dome.glb`.
  - 025131e "Merge remote-tracking branch 'origin/build' (13c5506) into team/rooms-b": the merge of `build` 13c5506, the tip of `rooms-b-34`.
  - b2eee0c "Merge remote-tracking branch 'origin/build' (d967d0d) into team/rooms-b": a merge of `build` d967d0d that I made at 8:39 AM for the Armour hall's work, before your mail 230; nothing of mine is in it.
  - a59ab21 "Merge remote-tracking branch 'origin/build' (05cdc40) into team/rooms-b": the merge of `build` 05cdc40 (your mail 230), with `data/props.json` resolved as said under "`data/props.json` and the built props"; the long checks ran on this one.
  - c105aa3 "Merge build 5d5c694 into team/rooms-b (for the Armour hall's three cases)": a merge of `build` 5d5c694 (check-78: the record and four tools of the hand-play checker; fetched 9:49 AM); both sides of the Armour hall were taken on this one.
  - c457c46 "Armour hall: the three glass cases as the room's own pieces, rough": the Armour hall: `armour.py`, the record `data/rooms/armour.json` and the three built files; the long checks ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 9 files: `data/props.json`, `data/rooms/armour.json`, `data/rooms/dock.json`, `pipeline/blender/rooms/armour.py`, `pipeline/blender/rooms/dock.py`, `public/props/beacon_dome.glb`, `public/rooms/armour.glb`, `public/rooms/armour_air.exr`, `public/rooms/armour_light.exr` (MEASURED).
- `rooms-b-34a` (tip a59ab21) is not on `build` 5d5c694, so this bundle carries its four commits under its own two, and the diff names the dome's four files too: `pipeline/blender/rooms/dock.py`, `data/rooms/dock.json`, `public/props/beacon_dome.glb` and `data/props.json` are the same blobs on the tip as on a59ab21 (MEASURED: `git rev-parse`). Nothing of the Loading dock is changed here. When `rooms-b-34a` is merged first, this bundle adds the Armour hall's five files and no other.
- The room's five files: `pipeline/blender/rooms/armour.py` (blob cfdc663e5028f211d204f3139dc410f362cce659), the record `data/rooms/armour.json`, `public/rooms/armour.glb`, `armour_light.exr`, `armour_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/materials.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob 84eb4831c09b2d12f761bb2c935a9b2610e01bc7 (MEASURED); see "The builder and my other rooms".

## What was built

The Armour hall's three glass cases, each now a piece the room's file shapes itself (`OWN_FURNITURE`), inside the map's outline and height of the piece. The map has them as `case_a1` "Sword case" (x 3.2 to 6.0, z 16.4 to 17.3), `case_a2` "Sword case" (x 11.0 to 13.8, z 15.6 to 16.5) and `case_a3` "Helmet case" (x 3.2 to 6.0, z 25.8 to 26.7), each 2.8 by 0.9 m and 1.0 m high, kind `glass` (STATED by `data/map.json`); they do not stop sight (`data/sight.u8`, as I measured for the table of `rooms-b-19b`).

Before, the shared builder made each as an oak block to 0.40 m with a glass box on it to 1.0 m and nothing inside. Now (sizes STATED by `pipeline/blender/rooms/armour.py`, `case(R, f, show)`):

- A foot 8 cm high, set back 4 cm all round; on it the body, to the outline, up to the deck at 0.40 m (the height where the shared builder's block ended).
- On the deck a frame of oak: four corner posts and one post at the middle of each long side, 3.5 cm square; a rail 3 cm high round the deck and round the top; a bar across the top and the deck at the middle. So each case has two bays.
- The glass: four standing panes and a lid, through the middle of the posts and rails, from the deck to 1.5 cm under the top. It is the room's part `case`, as the cases' glass was: no part and no material more.
- In each bay of a sword case two swords lie flat along the case on two oak rests each, a long one (blade 0.86 m, 1.05 m in all) and a short one (blade 0.62 m, 0.81 m in all), 0.19 m either side of the case's middle line, point against point with the swords of the other bay: a pommel, a grip, a guard 18 cm across, a flat blade 4.4 cm wide and 1 cm thick with a point 12 cm long. Eight swords in the two cases.
- In each bay of the helmet case two helmets stand on turned oak stands 13 cm high, looking north into the hall: four in all, of three plain kinds: a helmet with a visor and a crest, as the suits wear (two of them, at the two ends); a kettle hat with a brim 30 cm across; a flat-topped helm with a cross on its face.
- Swords and helmets are stand-ins in the room's painted `metal`; the rests, the stands and the frame are the room's `wood`. The record names them in `own`: `sword_cases` and `helmet_case` (`rough`), `swords_in_the_cases` and `helmets_in_the_case` (`stand-in`).
- The file stops the build if a corner of any of it leaves the piece's outline or height.

Nothing else of the room is changed in the file: the same other furniture, the same three night lights, the same mouldings, the panel and sensor of fault J6 as they were. The light sheet is laid out anew by the builder, so texels of other pieces differ by a little.

Rough, 4 of 10 at most; not called finished.

## The lines (your measure of Dec 13, 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before and after: the tool's output is the same, line for line (MEASURED by `diff`).

- The 14 pieces of the Armour hall that stop sight (the knight on horseback, the eleven suits, the sentry box, the campaign tent): about 16,200 lines cast at each, **0 pass**, before and after; so none more than 3 cm inside an outline, none between 2 mm and 3 cm.
- The three cases do not stop sight on the map (`data/sight.u8`): the measure casts no line at them, before or after. They are see-through by the map's own word (kind `glass`) and stay so: glass over a deck at 0.40 m.
- The tool's last line both times: "SUM of lines that pass, armour: 0; of them more than 3 cm inside an outline: 0".

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (c105aa3 with the records folded in my clone only (my merge of `build` 5d5c694 into the tip of `rooms-b-34a`: `build` and the dome's four files of `rooms-b-34a`, nothing else)). After = the files that are sent.

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/armour.glb` | 564,500 | 718,460 | +153,960 |
| `public/rooms/armour_light.exr` | 1,025,525 | 1,011,276 | -14,249 |
| `public/rooms/armour_air.exr` | 63,864 | 63,847 | -17 |
| the three together | 1,653,889 | 1,793,583 | +139,694 |

| Part of `armour.glb` | Triangles before | After | Change |
|---|---|---|---|
| `armour_case` | 30 | 30 | +0 |
| `armour_floor` | 40 | 40 | +0 |
| `armour_metal` | 4,096 | 4,740 | +644 |
| `armour_plaster` | 834 | 834 | +0 |
| `armour_wood` | 1,506 | 2,652 | +1,146 |
| all | 6,506 | 8,296 | +1,790 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| the Armour hall's measure point (eye 0.8, 1.62, 13.8, aimed at 17, 1.5, 30) | 63, 13, 176,226 | 63, 13, 179,806 | 50 and 13, 50 and 13; the two lists of names are the same | none |
| the helmet case from the north (eye 4.6, 1.62, 23.5, aimed at 4.6, 0.8, 26.25) | 48, 7, 117,033 | 48, 7, 120,613 | 41 and 7, 41 and 7; the two lists of names are the same | none |

- No draw call more and no shadow call more at the room's measure point or at the helmet case; the lists of things drawn are the same before and after (MEASURED, my `out/work/things-count.mjs`, in the frame the game counts). No part and no material more: the file's parts are the same 5 before and after.
- Triangles in the file: `armour_metal` 4,096 to 4,740 (+644); `armour_wood` 1,506 to 2,652 (+1,146); the others as they were; the file's sum 6,506 to 8,296 (MEASURED in the two `.glb`). In the frame at the measure point: +3,580; at the helmet case: +3,580.
- The light sheet stays 512 texels a side.
- Build time (MEASURED, 512 texels, 64 samples): 76 s (10:19 AM to 10:20 AM, on c105aa3 with `room.py` 84eb4831).
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## The hides: H11 (the sentry box) and H12 (the campaign tent)

**The view from inside H11 and from inside H12 changes with this bundle.** Neither hide's own piece is touched: the sentry box and the tent keep their outline and their opening; the lines that shape them in `armour.py` are not among the changed ones (MEASURED: `git diff`).

- H11, as the game leaves the view: the sword case `case_a1` lies at the left edge. Before it was a dark block under a pale slab (the glass lid seen flat); after it is a dark frame with a pale lid, and one sees through between the posts. Far off, left of the middle, the helmet case `case_a3` shows as a low frame.
- H11 turned 30 degrees to the right: the helmet case is at the left edge, far off: before a pale line (its lid), after a low frame with small dark shapes on its deck (the helmets).
- H12, as the game leaves the view: the helmet case stands in the middle of the picture, 10 m off, seen end on: before a pale box, after a darker, framed box, smaller to the eye.
- By my count (the table below) no view moves by more than 0.32 in 100: H11 as left on Quest, 19.18 to 18.86. All views that were over the bar of 5 stay far over it; the two views turned half round were under it and stay under it (they look at the hide's own back, as in `rooms-b-31`).
- White in the views: no pixel at 250 or more in the clear band, before or after, on either setting (MEASURED). Pixels over 150 on Quest: 42 and 43 from H11, 558 and 562 from H12 (the lens of the night light, as in `rooms-b-31`).
- One thing in the pixel table is not the cases': a small red light on the west wall is lit in the after pictures turned 30 and 45 degrees (2 pixels at x 290, y 170 to 171; 6 pixels at x 147 to 149, y 149 to 150) and dark in the before pictures. Those are the largest differences there (180 and 183 of 255); without them the largest are 66 and 46. The game's clock stood at other times in the two runs (30 degrees: 29.75 s before, 28.75 s after; 45 degrees: 37.75 s and 36.25 s; MEASURED in my tool's lines), and in the view as left it is lit in both. So I read it as a light of the game's that blinks; which thing it is: UNKNOWN to me. Nothing in the room's file lights.
- On the desktop setting every view differs over 174,560 to 197,750 pixels by 6 or more, the two views turned half round too, where the Quest pictures are the same pixel for pixel or nearly (0 pixels by 6 or more). That is the desktop setting's grain, not the room (my reading: it is in views where nothing of the room changed).

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, my `out/work/hideview3.mjs`; H11 seed 8, H12 seed 16), counted with my `out/work/r29/newcount.py` as in `rooms-b-31` (your count of Dec 13, 10:19 PM: each pixel of the clear band by the mean of the 7 by 7 round it, over 16 of 255, of the whole picture, in 100; the bar is 5 in 100, within 0.1 of it no pass). It is my reading of your words, not the checker's tool.

| View from inside, flashlight off | Desktop: before | Desktop: after | Quest: before | Quest: after | Brightest pixel of the band, Quest: before, after | Pixels over 150 of 255, Quest: before, after |
|---|---|---|---|---|---|---|
| H11 (the sentry box), as the game leaves the view | 13.25 | 13.22 | 19.18 | 18.86 | 176, 176 | 42, 43 |
| H11, turned half round | 0.01 | 0.01 | 0.12 | 0.18 | 120, 120 | 0, 0 |
| H11, turned 30 degrees to the right | 10.11 | 10.02 | 11.11 | 11.06 | 129, 129 | 0, 0 |
| H11, turned 45 degrees to the right | 10.40 | 10.26 | 11.33 | 11.30 | 126, 126 | 0, 0 |
| H11, turned 60 degrees to the right | 11.90 | 11.71 | 13.82 | 13.77 | 120, 120 | 0, 0 |
| H12 (the campaign tent), as the game leaves the view | 10.96 | 10.95 | 11.61 | 11.58 | 189, 189 | 558, 562 |
| H12, turned half round | 0.01 | 0.01 | 0.01 | 0.01 | 120, 120 | 0, 0 |

The same views, pixel by pixel, before against after:

| Hide, view | Quest: pixels that differ by 6 or more of 255; the largest difference; the box they lie in (x, y of 960 by 540) | Desktop: pixels that differ by 6 or more; the largest difference |
|---|---|---|
| H11, as the game leaves it | 2,645; 38; x 0 to 636, y 96 to 462 | 174,560; 185 |
| H11, half round | 0; 5; none | 197,750; 20 |
| H11, 30 degrees to the right | 1,315; 180; x 9 to 444, y 103 to 329 | 178,873; 42 |
| H11, 45 degrees to the right | 28; 183; x 142 to 345, y 99 to 151 | 178,394; 191 |
| H11, 60 degrees to the right | 0; 4; none | 175,420; 21 |
| H12, as the game leaves it | 1,091; 38; x 274 to 799, y 116 to 456 | 182,310; 189 |
| H12, half round | 0; 0; none | 197,607; 20 |

## The three stand-ins, at 6 m and at 3 m, from inside H11 and H12

MEASURED with `tools/madeout.mjs --hides H11,H12 --who statue,lamp,listener --at 6,3 --hold` on both settings (the night held; the places are the tool's own).

The tool's line (STATED by its record): "squares >= 12 and by >= 16". Its second answer: "squares >= 12 and strongest12 >= 16". A cell reads: squares that count (squares that differ at all) by the mean, the line's answer; the strongest twelve (the twelfth), the second answer.

| Hide | Stand-in | Distance: place, degrees off the view's middle | Desktop before | Desktop after | Quest before | Quest after |
|---|---|---|---|---|---|---|
| H11 | Statue | 6 m: (2.95, 19.54), -20 degrees | 26 (241) by 15.7, **NO**; 18.2 (14.9), yes | 26 (230) by 15.7, **NO**; 18.2 (14.9), yes | 14 (246) by 18.1, yes; 19 (12.4), yes | 15 (244) by 17.7, yes; 19 (12.4), yes |
| H11 | Statue | 6 m: (-1.15, 19.54), 20 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H11 | Lamplighter | 6 m: (2.95, 19.54), -20 degrees | 1275 (1981) by 31.6, yes; 85.6 (62), yes | 1282 (1990) by 31.6, yes; 85.9 (62), yes | 1336 (2102) by 35.4, yes; 89 (70.6), yes | 1346 (2103) by 35.4, yes; 89 (70.5), yes |
| H11 | Lamplighter | 6 m: (-1.15, 19.54), 20 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H11 | Listener | 6 m: (2.95, 19.54), -20 degrees | 81 (124) by 22.6, yes; 50.8 (31.4), yes | 81 (124) by 22.6, yes; 50.8 (31.4), yes | 90 (127) by 25.6, yes; 58.1 (36.6), yes | 90 (127) by 25.6, yes; 58.1 (36.6), yes |
| H11 | Listener | 6 m: (-1.15, 19.54), 20 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H11 | Statue | 3 m: (1.68, 16.8), -15 degrees | 145 (847) by 17.8, yes; 29.4 (21.5), yes | 148 (838) by 17.7, yes; 29.4 (21.5), yes | 162 (954) by 20.2, yes; 34.8 (25.3), yes | 164 (949) by 20.1, yes; 34.8 (25.3), yes |
| H11 | Statue | 3 m: (0.12, 16.8), 15 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H11 | Lamplighter | 3 m: (1.68, 16.8), -15 degrees | 1180 (2475) by 27.7, yes; 163.1 (162.1), yes | 1182 (2472) by 27.7, yes; 163.2 (162.1), yes | 1269 (2548) by 29.4, yes; 166.6 (165.3), yes | 1273 (2542) by 29.4, yes; 166.6 (165.3), yes |
| H11 | Lamplighter | 3 m: (0.12, 16.8), 15 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H11 | Listener | 3 m: (1.68, 16.8), -15 degrees | 372 (455) by 29.5, yes; 82 (78.9), yes | 372 (455) by 29.4, yes; 82 (78.9), yes | 385 (469) by 32.5, yes; 90.2 (86.4), yes | 385 (469) by 32.5, yes; 90.2 (86.4), yes |
| H11 | Listener | 3 m: (0.12, 16.8), 15 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H12 | Statue | 6 m: (8.6, 28), 0 degrees | 20 (163) by 19.2, yes; 22.2 (16.8), yes | 20 (162) by 19.1, yes; 22.2 (16.8), yes | 25 (177) by 20.4, yes; 25.7 (20.1), yes | 25 (177) by 20.4, yes; 25.7 (20.1), yes |
| H12 | Lamplighter | 6 m: (8.6, 28), 0 degrees | 1289 (3025) by 24.1, yes; 76.8 (48.2), yes | 1289 (3025) by 24.1, yes; 77 (48.2), yes | 1434 (3194) by 24.7, yes; 74.8 (51.2), yes | 1429 (3184) by 24.7, yes; 74.9 (51.5), yes |
| H12 | Listener | 6 m: (8.6, 28), 0 degrees | 19 (83) by 40.9, yes; 54.2 (34.7), yes | 19 (83) by 40.9, yes; 54.2 (34.3), yes | 26 (86) by 36.2, yes; 59.1 (38.6), yes | 26 (86) by 36.2, yes; 59.1 (38.4), yes |
| H12 | Statue | 3 m: (11.6, 28), 0 degrees | 203 (976) by 23.5, yes; 38.5 (34.9), yes | 202 (977) by 23.5, yes; 38.5 (34.9), yes | 216 (999) by 26.5, yes; 44.5 (40.1), yes | 215 (998) by 26.6, yes; 44.4 (40.3), yes |
| H12 | Lamplighter | 3 m: (11.6, 28), 0 degrees | 193 (1062) by 37.3, yes; 159.9 (158.2), yes | 198 (1059) by 36.8, yes; 159.9 (158.2), yes | 235 (1017) by 33.1, yes; 160.4 (157.4), yes | 233 (1012) by 33.5, yes; 160.4 (157.4), yes |
| H12 | Listener | 3 m: (11.6, 28), 0 degrees | 221 (404) by 24, yes; 53.7 (50.7), yes | 217 (403) by 24.2, yes; 53.5 (50.3), yes | 242 (407) by 25.3, yes; 56.9 (53.1), yes | 241 (408) by 25.4, yes; 56.6 (52.8), yes |

- Answers that are the same before and after: 72. Lost (made out before, not after): none. Won: none.
- The places are the tool's own; the night is held at the tool's step; before and after were taken one after the other with nothing else changed.

### The three stand-ins 5 m off in the room (the place of the room-by-room check)

MEASURED with `tools/madeout.mjs --only armour --hold` on both settings: the stand-in at (8.5, 19.5), the eye at (3.5, 19.5), 5 m, flashlight off. A cell: squares by the mean, the line's answer; the strongest twelve (the twelfth), the second answer; the figure's own mean brightness and that of what is behind it, of 255.

| Stand-in, 5 m off | Desktop before | Desktop after | Quest before | Quest after |
|---|---|---|---|---|
| Statue | 28 by 32.9, yes; 44.8 (38.7), yes; figure 10.9, behind 12.9 | 24 by 36.5, yes; 46.3 (39.7), yes; figure 10.71, behind 12.94 | 36 by 17.7, yes; 24.9 (15.1), yes; figure 10.24, behind 11.02 | 36 by 17.7, yes; 24.9 (15.1), yes; figure 10.24, behind 11.02 |
| Lamplighter | 3198 by 37.5, yes; 201.7 (193.8), yes; figure 49.31, behind 9.08 | 3300 by 39, yes; 204.1 (198.3), yes; figure 49.73, behind 8.87 | 3844 by 38.6, yes; 209.1 (204), yes; figure 50.59, behind 9.02 | 3840 by 38.6, yes; 209.1 (204), yes; figure 50.57, behind 9.02 |
| Listener | 94 by 26.3, yes; 73.1 (46.8), yes; figure 24.34, behind 8.15 | 98 by 28.6, yes; 81.6 (60.4), yes; figure 29.43, behind 8.29 | 102 by 29.7, yes; 86.9 (55.9), yes; figure 26.41, behind 7.51 | 102 by 29.7, yes; 86.9 (55.9), yes; figure 26.41, behind 7.51 |

- Lost at 5 m: none. Won: none.

### A stand-in behind a case

The stand-in at (12, 18), seen from (16.2, 1.62, 13.8) aimed at (12, 1.0, 18): the sword case `case_a2` stands between the eye and the stand-in's feet. Quest setting, flashlight off, luminance of 255:

| Stand-in | Tree | Figure | Behind it | Mean difference | Median difference | Differs by 6 or more | Pixels of the figure |
|---|---|---|---|---|---|---|---|
| Statue | before | 6.75 | 10.28 | 3.53 | 2.08 | 0.235 | 4302 |
| Statue | after | 6.44 | 10.02 | 3.57 | 2.08 | 0.241 | 4207 |
| Lamplighter | before | 10.33 | 12.05 | 1.87 | 2 | 0 | 1825 |
| Lamplighter | after | 9.5 | 11.23 | 1.88 | 2 | 0 | 1684 |
| Listener | before | 12.13 | 13.55 | 1.62 | 1.86 | 0 | 1554 |
| Listener | after | 11.07 | 12.43 | 1.57 | 1.79 | 0 | 1270 |

- The figure's mean difference from what is behind it is nearly the same before and after for all three (Statue 3.53 and 3.57; Lamplighter 1.87 and 1.88; Listener 1.62 and 1.57).
- Fewer pixels of each figure are seen after: Statue 4,302 to 4,207; Lamplighter 1,825 to 1,684; Listener 1,554 to 1,270. The case's body, frame and swords now stand before the feet and legs where glass over a block stood. The cases do not stop sight on the map and were not made to (glass counts as open, your word of Dec 13, 7:25 AM).
- I judge no fault.

## Brightness

`npm run measure` holds no brightness. So the room is MEASURED on stills: `tools/still.mjs`, Quest setting, 1600 by 900, 75 degrees, no game things, luminance of 255, the whole picture.

| Still, Quest setting, 1600 by 900 | Mean of 255: before, after | Share over 16 of 255, in 100: before, after | Share under 2, in 100: before, after | Darkest pixel: before, after | Brightest: before, after | Pixels over 150: before, after | Pixels at 250 or more: before, after | The tenth, the middle, the ninetieth pixel in a hundred by brightness: before; after | The darkest and the brightest of twelve fields (4 by 3), their means: before; after |
|---|---|---|---|---|---|---|---|---|---|
| The measure point (eye 0.8, 1.62, 13.8 aimed at 17, 1.5, 30), flashlight off | 12.50, **12.46** | 10.68, **10.64** | 0.00, 0.00 | 5.0, 5.0 | 233, 233 | 156, 161 | 0, 0 | 7.7, 10.9, 16.7; 7.7, 10.9, 16.7 | 8.3 and 20.6; 8.3 and 20.7 |
| The measure point, flashlight on | 12.86, **12.76** | 12.09, **11.83** | 0.00, 0.00 | 5.0, 5.0 | 233, 233 | 156, 161 | 0, 0 | 7.8, 10.9, 18.3; 7.8, 10.9, 17.9 | 8.3 and 21.2; 8.3 and 21.2 |
| The sword case `case_a1` from the south, 2.4 m off (eye 4.6, 1.62, 19.3 aimed at 4.6, 0.7, 16.85), flashlight off | 14.33, **14.11** | 14.65, **13.96** | 0.00, 0.00 | 5.0, 5.0 | 191, 192 | 3870, 3893 | 0, 0 | 6.9, 12.2, 21.9; 6.1, 11.8, 20.9 | 9.1 and 29.7; 9.1 and 29.7 |
| The sword case `case_a1`, flashlight on | 20.62, **19.96** | 30.26, **29.48** | 0.00, 0.00 | 5.0, 5.0 | 191, 193 | 3870, 4190 | 0, 0 | 7.4, 13.6, 45.7; 7.3, 13.6, 43.1 | 9.1 and 45.5; 9.1 and 41.5 |
| The sword case `case_a2` from the south, 2.3 m off (eye 12.4, 1.62, 18.4 aimed at 12.4, 0.7, 16.05), flashlight off | 12.38, **12.20** | 4.72, **4.33** | 0.00, 0.00 | 5.0, 5.0 | 77, 77 | 0, 0 | 0, 0 | 7.9, 12.8, 14.7; 7.8, 12.6, 14.7 | 8.9 and 16.0; 8.9 and 14.9 |
| The sword case `case_a2`, flashlight on | 19.24, **18.49** | 21.73, **21.01** | 0.00, 0.00 | 5.0, 5.0 | 171, 197 | 2257, 2112 | 0, 0 | 8.2, 13.6, 41.8; 8.2, 13.5, 39.3 | 9.5 and 51.1; 9.5 and 46.6 |
| The helmet case `case_a3` from the north, 2.7 m off (eye 4.6, 1.62, 23.5 aimed at 4.6, 0.8, 26.25), flashlight off | 14.60, **14.38** | 15.99, **15.32** | 0.00, 0.00 | 5.0, 5.0 | 252, 252 | 1480, 1574 | 40, 45 | 6.9, 13.3, 25.0; 6.7, 13.1, 24.1 | 8.4 and 30.8; 8.5 and 30.8 |
| The helmet case `case_a3`, flashlight on | 21.20, **20.66** | 32.67, **32.03** | 0.00, 0.00 | 5.0, 5.0 | 252, 252 | 3822, 4597 | 40, 45 | 7.9, 14.3, 44.3; 7.9, 14.3, 42.6 | 8.9 and 46.6; 8.9 and 44.2 |
| The helmets from 1.2 m (eye 5.3, 1.45, 25.1 aimed at 4.2, 1.0, 26.25), flashlight on | 19.72, **18.42** | 28.03, **25.49** | 0.00, 0.00 | 5.0, 4.9 | 145, 226 | 0, 2096 | 0, 0 | 7.0, 13.7, 39.3; 6.7, 13.7, 36.1 | 8.6 and 42.8; 8.6 and 38.6 |
| The swords from 1.4 m (eye 4.0, 1.45, 18.2 aimed at 5.0, 0.9, 16.85), flashlight on | 19.85, **18.60** | 30.78, **27.80** | 0.00, 0.00 | 4.9, 4.9 | 143, 184 | 0, 274 | 0, 0 | 8.2, 13.7, 40.5; 8.1, 13.6, 37.2 | 8.9 and 41.9; 8.9 and 35.0 |

The measure point with the flashlight off, cut into twelve fields (four across, three down), the mean brightness of each, of 255 (MEASURED):

| | Left | | | Right |
|---|---|---|---|---|
| Before, top | 12.0 | 10.6 | 10.6 | 12.2 |
| Before, middle | 12.8 | 11.0 | 12.4 | 12.4 |
| Before, bottom | 10.9 | 16.1 | 20.6 | 8.3 |
| After, top | 12.0 | 10.6 | 10.6 | 12.2 |
| After, middle | 12.7 | 10.8 | 12.2 | 12.3 |
| After, bottom | 11.0 | 16.2 | 20.7 | 8.3 |

- At the room's measure point nothing moves that the eye would tell: the mean 12.50 to 12.46, the twelve fields within 0.2 of where they were.
- At each case the mean falls a little, flashlight off and on: `case_a1` 14.33 to 14.11 and 20.62 to 19.96; `case_a2` 12.38 to 12.20 and 19.24 to 18.49; `case_a3` 14.60 to 14.38 and 21.20 to 20.66; close to, with the flashlight on, 19.72 to 18.42 (helmets) and 19.85 to 18.60 (swords). In the view of `case_a2` with the flashlight off the share over 16 falls from 4.72 to 4.33 in 100. What I see in the pictures: before, the shared builder's glass box was a pale sheet as wide as the outline; now a dark frame and a body stand there and the lid is the pale part. I made up for none of it.
- The brightest pixel rises where the flashlight meets a helmet or a sword: 145 to 226 (helmets from 1.2 m), 143 to 184 (swords from 1.4 m), 171 to 197 (`case_a2` from the south). None reaches 250.
- The views from inside the hides, the middle of the clear band (rows 25 to 60 in 100 of the picture, well inside the slit), fully black pixels, MEASURED: on Quest none in any of the seven views, before or after. On the desktop setting, before and after: H11 as left 83 and 82; turned 30 degrees 33 and 34; 45 degrees 45 and 42; 60 degrees 115 and 107; half round 0 and 0; H12 as left 144 and 145; half round 0 and 0. Single pixels, before and after alike. (The black bars above and below the band are the hide's slit, the game's.)
- Stills on the desktop setting were not taken for this bundle: UNKNOWN there.

- Never fully black: the darkest pixel of the four flashlight-off stills (the measure point and the three cases) is 5.0 of 255 before and 5.0 after; the share of pixels under 2 of 255 is 0.0 in 100 at most before and 0.0 after (MEASURED).
- White marks: MEASURED, pixels at 250 or more of 255 in each still, before and after: The measure point, flashlight off: 0, 0 (the brightest 233, 233); The measure point, flashlight on: 0, 0 (the brightest 233, 233); The sword case `case_a1` from the south, 2.4 m off, flashlight off: 0, 0 (the brightest 191, 192); The sword case `case_a1`, flashlight on: 0, 0 (the brightest 191, 193); The sword case `case_a2` from the south, 2.3 m off, flashlight off: 0, 0 (the brightest 77, 77); The sword case `case_a2`, flashlight on: 0, 0 (the brightest 171, 197); The helmet case `case_a3` from the north, 2.7 m off, flashlight off: 40, 45 (the brightest 252, 252); The helmet case `case_a3`, flashlight on: 40, 45 (the brightest 252, 252); The helmets from 1.2 m, flashlight on: 0, 0 (the brightest 145, 226); The swords from 1.4 m, flashlight on: 0, 0 (the brightest 143, 184).

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | c457c46 with the records folded in my clone only | 10:51 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 10:53 AM | "SMOKE PASS" |
| `npm run measure` | the same | 11:03 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 11:13 AM | "FAIL" (exit 1), as on `build` without anything of mine; not mine by your mail 234, item 3; the numbers are under the table |
| `npm run feed` | the same | 11:28 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip c457c46, the one sent (nothing folded) | 11:30 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 11:32 AM | "SMOKE PASS" |
| `npm run gate` | the same | 11:32 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2184 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip c457c46 (nothing folded) | 11:32:18 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks ran on c457c46, the tip that is sent, 10:51 AM to 11:28 AM, with the records folded in my clone only. The short checks ran on the clean tip c457c46, 11:30 AM to 11:32 AM.
- **The start check ends "FAIL"** (exit 1). Its counts of geometries, MEASURED on c457c46 folded: 160 and 180 (Quest, at ready and at dawn), 169 and 189 (desktop). On a59ab21 folded (the tip of `rooms-b-34a`): 160 and 180 (Quest, at ready and at dawn), 169 and 189 (desktop). On plain `build` 05cdc40 with nothing of mine (my run of 9:48 AM): 159 and 179 (Quest, at ready and at dawn), 168 and 188 (desktop). On `build` 5d5c694, MEASURED by you (mail 234): Quest 159 and 179, desktop 168 and 188, "FAIL". So each count grows by 20 between ready and dawn with and without my work (the joins of play-48, R296, STATED by your mail 234), and the Armour hall's cases add no geometry to the four counts against `rooms-b-34a`. Programs at ready (the same at dawn): 333 and 194 here, 333 and 194 on a59ab21 folded, 325 and 190 on plain 05cdc40. The two pictures of each setting have other hashes than in my run on a59ab21. Not mine to cure (mail 234, item 3); I changed nothing for it.
- `node pipeline/rooms.mjs --check` on the clean tip: exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold of the Loading dock's record with `own_things` is the Play settings builder's, R225; and the Armour hall's new record is not folded either, as with every bundle of mine).
- `node tools/ownthings.mjs` on the tip with the records folded in my clone only (11:32 AM): "OWN THINGS FAIL"; the one line it refuses is the Loading dock's `"own_things": ["J5"]` ("the line has no code"). On the clean tip (11:32 AM) it says "OWN THINGS PASS" (`data/rooms.json` there is `build`'s). Your ruling of mail 234 stands: I change nothing in the dock until `room.py` writes the format (R297, play-51). The Armour hall names nothing in `OWN_THINGS`.
- `build` in my clone is 5d5c694, fetched last at 11:32 AM, Dec 14 MT, right before the cut; it had not moved since my merge c105aa3.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of the Armour hall; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside the hides, the stand-ins from inside and at 5 m, the line count, the lists of things drawn, the standcheck numbers): c105aa3 with the records folded in my clone only, 9:51 AM to 10:19 AM. The build: 10:19 AM to 10:20 AM on c105aa3. After (the same): 10:20 AM to 10:48 AM on c105aa3 with the Armour hall's five files in place and not yet committed, the records folded in my clone only; those files are byte for byte the ones committed in c457c46 at 10:49 AM (the `.glb`'s sha256 and the bytes of the three built files are checked again by the fill of this mail).
- Between c105aa3 and c457c46 lie only the Armour hall's five files (MEASURED: `git diff --name-only c105aa3 c457c46`).
- Both sides were taken with the game and the tools of `build` 5d5c694 (it holds play-48: on the two Play settings the rooms' small panes of glass are drawn as one mesh, STATED by its merge's words; so calls counted here are not to be set beside those of my mails before it).

## The builder and my other rooms (R220; your mail 225 on `data/props.json`)

- `pipeline/blender/room.py` on the tip is blob 84eb4831c09b2d12f761bb2c935a9b2610e01bc7, the blob `rooms-b-34` and `rooms-b-34a` were built and sent with (MEASURED: `git rev-parse` on a59ab21 and on the tip). No new `room.py` came with `build` 5d5c694, so R220 asks for no rebuild, and I built none of my other rooms again.
- `data/map.json`, `data/materials.json`, `pipeline/blender/loose.py` and `data/props.json` are the same blobs on the tip as on a59ab21, the tip of `rooms-b-34a` (MEASURED). `config/showcase.json` is the same blob too; `look.bake.level` is 3.0 (MEASURED).
- The five files of each of my other five rooms (Loading dock, Restrooms, Security office, Lobby, Antiquities) are the same blobs on the tip as on a59ab21 (MEASURED).
- `data/props.json` (your mail 225): no line of another builder's has reached `build` 5d5c694 since `rooms-b-34a` was merged with it: its blob there is the one of `build` 05cdc40 (MEASURED), and the file on the tip is the one of `rooms-b-34a` (the ten entries in the order of the names). So `--props 1` was not run again; `public/props/beacon_dome.glb` on the tip is 16,384 bytes, sha256 7d1d477381a2c409… (MEASURED).
- The Great Hall and the Paintings gallery are room builder C's; I did not touch them.
- The Armour hall's file names no piece in `SHAPES`, `LOOSE` or `OWN_THINGS`.

## Measure rows

MEASURED, `npm run measure`, two trees: after = c457c46 folded (with the records folded in my clone only; it is the tip that is sent); before = a59ab21 folded, my last measure (8:54 AM to 9:04 AM, Dec 14, for `rooms-b-34a`). Between the two lie the Armour hall's five files and what `build` took from 05cdc40 to 5d5c694 (the record and tools of the hand-play checker; no file of the game).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `armour`, quest, before | 63 | 13 | 176,226 | 113 | 268,244 | 42 | 53 | 235.9 | 14.3 |
| `armour`, quest, after | 63 | 13 | 179,806 | 113 | 273,614 | 42 | 53 | 235.9 | 14.5 |
| `armour`, desktop, before | 79 | 13 | 312,242 | (one eye) | (one eye) | 46 | 70 | 427.4 | 38.7 |
| `armour`, desktop, after | 79 | 13 | 315,822 | (one eye) | (one eye) | 46 | 70 | 427.4 | 38.9 |
| `start`, quest, before | 54 | 14 | 245,230 | 94 | 374,179 | 38 | 53 | 235.9 | 14.3 |
| `start`, quest, after | 54 | 14 | 245,230 | 94 | 374,179 | 38 | 53 | 235.9 | 14.5 |
| `start`, desktop, before | 70 | 14 | 721,248 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.7 |
| `start`, desktop, after | 70 | 14 | 721,248 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.9 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-34a`: none.
- Fields that differ in any row between the two measures: frameTriangles (10 rows), shadowTriangles (18 rows), triangles (20 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: antiq desktop, armour desktop, corridor desktop, court-arch desktop, court-nw desktop, court-se desktop, court-west desktop, hall-air desktop, hall-arch desktop, hall-corner desktop, line-court desktop, line-galleries desktop, line-north desktop, lobby desktop, office desktop, paintings desktop, plant desktop, staff desktop, start desktop, storage desktop, workshop desktop, antiq quest, armour quest, corridor quest, court-arch quest, court-nw quest, court-se quest, court-west quest, hall-air quest, hall-arch quest, hall-corner quest, line-court quest, line-galleries quest, line-north quest, lobby quest, office quest, paintings quest, plant quest, staff quest, start quest, storage quest, workshop quest. The `armour` rows there: quest 68 calls, 13 shadow; desktop 84 calls, 13 shadow.
- The heaviest frames of two eyes: `court-west` 152, `court-nw` 132, `line-court` 120, `lobby` 114 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on c457c46 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-34a` on a59ab21 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35.1, 89.4 | 35.1, 89.4 |
| 3 Armour hall | 79.2, 96.9 | 81.1, 97 |
| 4 Sculpture court | 48.6, 95.2 | 48.6, 95.2 |
| 5 Antiquities | 47.2, 91.7 | 47.2, 91.7 |
| 6 Paintings | 54.7, 95.4 | 54.7, 95.4 |
| 7 Service corridor | 62.8, 99.7 | 62.8, 99.7 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 55.6, 95.4 | 55.6, 95.4 |

- Camera 3 looks into the Armour hall (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 3 Armour hall.
- Between the two runs lie: the Armour hall's five files of this bundle and what `build` took between 05cdc40 and 5d5c694 (MEASURED: `git diff --name-only 05cdc40 5d5c694` names `ASSETS.md`, `data/lampspots.json`, `deliver/Horror`, `VR`, `Game`, `-`, `282`, `-`, `A`, `trial`, `3D`, `model`, `of`, `the`, `Statue`, `made`, `by`, `the`, `free`, `fallback`, `TripoSR`, `from`, `its`, `front`, `view`, `alone`, `seen`, `from`, `four`, `sides`, `above`, `and`, `the`, `three`, `views`, `of`, `its`, `picture`, `set`, `below`, `a`, `trial`, `that`, `is`, `not`, `the`, `creature`, `-`, `1600x1559.jpg`, `deliver/Horror`, `VR`, `Game`, `-`, `283`, `-`, `Two`, `new`, `rough`, `things`, `that`, `lure`, `a`, `creature`, `with`, `the`, `radio`, `on`, `the`, `Workshop`, `bench`, `and`, `the`, `bell`, `on`, `the`, `Lobby`, `ticket`, `desk`, `above`, `and`, `the`, `floor`, `grating`, `and`, `the`, `hand`, `dryer`, `their`, `rooms`, `already`, `had`, `below`, `-`, `1600x900.jpg`, `deliver/Horror`, `VR`, `Game`, `-`, `284`, `-`, `The`, `new`, `beacon`, `dome`, `of`, `the`, `roller`, `door`, `alarm`, `in`, `the`, `Loading`, `dock`, `left`, `out`, `and`, `shown`, `under`, `the`, `flashlight`, `where`, `it`, `is`, `a`, `plain`, `yellow`, `cap`, `then`, `through`, `a`, `long`, `lens`, `then`, `from`, `5.5`, `m`, `with`, `the`, `flashlight`, `on`, `and`, `off`, `-`, `1600x1602.jpg`, `deliver/Horror`, `VR`, `Game`, `-`, `285`, `-`, `The`, `mounted`, `mammoth`, `skeleton`, `for`, `the`, `Great`, `Hall`, `built`, `from`, `a`, `museum`, `scan`, `on`, `a`, `plain`, `grey`, `study`, `ground`, `under`, `one`, `lamp`, `where`, `the`, `bone`, `is`, `clean`, `and`, `even`, `with`, `small`, `dark`, `marks`, `and`, `the`, `game`, `does`, `not`, `load`, `it`, `yet`, `-`, `1600x1200.jpg`, `kit/CLOCK.json`, `kit/PROGRESS.md`, `kit/mail/cast-builder-128-creature-builder-mail-creatures-05.md`, `kit/mail/cast-builder-128.md`, `kit/mail/cast-builder-129-creature-builder-mail-creatures-06.md`, `kit/mail/cast-builder-129.md`, `kit/mail/court-finisher-139-play-50a.md`, `kit/mail/court-finisher-139.md`, `kit/mail/hand-play-checker-135-check-78.md`, `kit/mail/hand-play-checker-135.md`, `kit/mail/lead-228-play-settings-builder.md`, `kit/mail/lead-229-room-builder-c.md`, `kit/mail/lead-230-creature-builder.md`, `kit/mail/lead-230-hand-play-checker.md`, `kit/mail/lead-230-night-builder.md`, `kit/mail/lead-230-play-settings-builder.md`, `kit/mail/lead-230-room-builder-b.md`, `kit/mail/lead-230-room-builder-c.md`, `kit/mail/night-builder-85-night-34-bundle-mail.md`, `kit/mail/night-builder-85.md`, `kit/mail/room-builder-b-106-rooms-b-34-mail.md`, `kit/mail/room-builder-b-106.md`, `kit/mail/room-builder-b-107-rooms-b-34a-note1-mail.md`, `kit/mail/room-builder-b-107.md`, `kit/mail/room-builder-c-93-rooms-c-28-line-mail.md`, `kit/mail/room-builder-c-93.md`, `kit/mail/room-builder-c-94-rooms-c-28-note-mail.md`, `kit/mail/room-builder-c-94.md`, `out/determinism.json`, `out/play.json`, `pipeline/assets/skeleton-built.json`, `pipeline/assets/skeleton-source/README.md`, `pipeline/assets/skeleton-source/document.json`, `pipeline/assets/skeleton-source/files.json`, `pipeline/assets/skeleton-source/info.txt`, `pipeline/assets/skeleton.json`, `pipeline/assets/smithsonian.mjs`, `pipeline/blender/skeleton.py`, `public/statues/mammoth.glb`, `public/statues/mammoth_play.glb`, `src/capture/interface.js`, `src/game/game.js`, `src/game/own.js`, `src/game/things.js`, `src/main.js`, `tools/ownthings.mjs`, `tools/play-eye.py`, `tools/play-faults.mjs`, `tools/play-lib.mjs`, `tools/play.mjs`: the record and tools of the hand-play checker, no file of the game).

## The pictures (four; each looked at 480 wide, at full size part by part, and brightened four times)

Four pictures, JPG, quality 88, 1600 wide, six cells each with words under each cell. Pictures 1 to 3 are stills of `tools/still.mjs` (1600 by 900, Quest setting, 75 degrees, no game things, software drawing); picture 4 is the game's own view from inside the hides (live play, Quest setting, 960 by 540, flashlight off, my `out/work/hideview3.mjs`). Before = the files as `build` has them; after = the files that are sent. Trees: see "Checks". Each was looked at 480 wide, at full size cell by cell, and brightened four times (pictures 3 and 4 are made of cells already brightened four times; their stills were looked at as drawn too).

1. `rooms-b-35-1-armour-the-three-cases-before-and-after.jpg`. Rows: the sword case `case_a1` from the south, before and after; the helmet case `case_a3` from the north, before and after; the sword case `case_a2` from the south, after, flashlight on as drawn and flashlight off brightened four times.
   What is wrong in it, said plainly: from 2.4 m the swords are thin pale lines, two to a bay; one could take them for strips. The frame is thin (3.5 cm posts) and dark; only the middle post, in the beam, shows its orange-brown wood. The helmets are four small pale lumps, the third (the kettle hat) nearly white: plaster, not steel. The glass shows as a pale blue sheen on the lid and the near pane, as the shared builder's glass did. In the last cell (flashlight off, brightened) the case is a dark frame under a bright blue lid and I cannot make out the swords. The white mark top left in the second row is the lens of the room's night light, before and after alike. At 480 wide the cases read as glass boxes and what lies in them as dots and scratches. Brightened four times the flashlight's middle burns out to white in every cell with the flashlight on, before and after alike; the helmets burn out with it.
2. `rooms-b-35-2-armour-helmets-and-swords-close.jpg`. Rows: the helmet case from 1.2 m at a slant, before and after; the four helmets and the swords of `case_a1`, each 800 by 450 pixels of the stills of picture 1, as drawn; the sword case `case_a1` from 1.4 m at a slant, before and after.
   What is wrong in it: the helmets are blocky and flat-lit: the first and the last are the same shape (a helmet with a visor slit and a crest), the second is a box with a cross slit, the third a bell with a brim; no rivets, no straps, no dents, one grey-white all over. The kettle hat is near white. The stands under them are hardly seen, so the helmets seem to sit on the deck. From the side at 1.2 m the nearest helmet is a white shape with a dark notch and reads as a lump of plaster; the second is cut by a post. The swords are flat pale blades with block guards, each on two small blocks; no edge, no fuller, no wear. The middle post throws a doubled dark shadow on the far pane and the wall. In the before cells the shared builder's glass box is a pale slab wider than its block. At 480 wide the swords in the last row are two pale ticks. Brightened four times the beam's middle is white in all six cells.
3. `rooms-b-35-3-armour-measure-point-and-flashlight-off.jpg`. Rows, all with the flashlight off and brightened four times, before and after: the room from its measure point; `case_a1` from the south; `case_a3` from the north.
   What is wrong in it: from the measure point the three cases are small; after, they are dark frames with pale lids where pale slabs lay. With the flashlight off the swords are faint lines and the helmets dark lumps, hard to tell from the deck: without the flashlight the cases look nearly empty. The pale wedge at the top left of the second row and the white fitting with its pool in the third row are the room's night lights, before and after alike (they burn out to white when brightened). As drawn (not in the picture) these stills are very dark: the mean 12 to 15 of 255.
4. `rooms-b-35-4-armour-from-inside-H11-and-H12.jpg`. Rows, each brightened four times, before and after: from inside H11 as the game leaves the view; from inside H11 turned 30 degrees to the right; from inside H12 as the game leaves the view.
   What is wrong in it: the black bars are the hide's slit and the words "E: get out" are the game's. From H11 the sword case at the left edge was a dark block under a pale slab and is a frame with a pale lid one sees through. In the second row the helmet case far off at the left shows small dark shapes on its deck; a tiny red light on the wall left of the pillar is lit after and dark before (the game's, see "The hides"). From H12 the helmet case in the middle was a pale box and is a darker, framed one. The large pale pools are the night lights of `rooms-b-31`, before and after alike, burnt out to white by the brightening; the two white boxes on the floor and the orange thing in the doorway are the game's. As drawn (not in the picture) these views are dark; on the desktop setting the same views were taken and counted and are not among the four.

## Decisions I took

- What lies in the cases: the map names them "Sword case" (twice) and "Helmet case" and says no more. I put two swords in each bay of a sword case (eight) and two helmets in each bay of the helmet case (four). My pick; yours to turn.
- The cases stay see-through: a body to 0.40 m (where the shared builder's block ended), glass above it to the map's height of 1.0 m. The map has them as kind `glass` and they do not stop sight in `data/sight.u8`; so your line measure casts no line at them (glass counts as open).
- No part and no material more (your word of Dec 13, 10:12 AM): the glass is the room's part `case`, as before; frame, rests and stands join `wood`; swords and helmets join `metal`. So no draw call more (MEASURED).
- The helmets look north, into the hall. From the south one sees their backs.
- Swords and helmets are named `stand-in` in the record, the cases `rough`.
- One try: built once, looked at, kept. I did not go back to make the helmets darker or the swords thicker: your word is to tune no surface, and the room is rough.
- No light was added, moved or changed; `look.bake.level` is 3.0.
- The Loading dock's `own_things` line is left as it is (your mail 234); the dome's four files in this bundle are those of `rooms-b-34a`, byte for byte.
- I did not wait for play-51 with this bundle. When you send its hash I build the Loading dock again and send that as `rooms-b-34b`.
- Desktop stills were not taken (the Quest setting only, as in my bundles before); the views from inside the hides and the stand-ins were taken on both settings.

## Open items

1. **The helmets read as plaster**: pale grey-white, the kettle hat near white in the beam (226 of 255 at 1.2 m; no pixel at 250). Blocky, one flat colour, no detail.
2. **The swords are thin flat pale shapes**; from 2.4 m they are lines.
3. With the flashlight off the cases look nearly empty.
4. The frames are thin and dark; the stands under the helmets are hardly seen.
5. The glass is the pale blue sheen the shared builder's glass had; the lid is the brightest part of each case with the flashlight off.
6. H11 and H12: their views change; the hand-play checker's own count on this tree: UNKNOWN (mine is in the table).
7. The red light that is lit in one run and dark in the other (from H11 turned 30 and 45 degrees): the game's by my reading; which thing: UNKNOWN.
8. The thin pale line at the top edge of the helmet case's still (the night light over D15, by its place): 164 to 216 of 255; why: UNKNOWN beyond the light sheet's new layout.
9. Desktop stills: not taken, UNKNOWN. Fully black single pixels in the desktop views from inside the hides, before and after alike (yours, mail 230).
10. The start check "FAIL" (not mine, mail 234); the rooms check's exit 1 and the Loading dock's `own_things` line (waits for play-51, mail 234).
11. Carried, unchanged, not chased (your word of Dec 13, 7:11 PM): the pale panel, the keys and the lens of fault J6; the hard edge of the pool at H11 and the large lens at H12 (`rooms-b-31`).
12. The Quest 3 and the gaming PC: nothing here says anything about them (software drawing).

## Requests

- REQUEST: none new.
- Standing (R297, your mail 234): the hash of `build` with play-51, so that I build the Loading dock again with the new `room.py` and say whether the bytes hold.
- For the hand-play checker, not a request of mine: H11 and H12 are the hides whose view this bundle changes.

## Next

The seven pieces of Antiquities (`case_q1`, `case_q2`, `case_q3`, `tomb0`, `tomb2`, `tomb3`, `tomb_roof`) as `rooms-b-36`, each as my own piece inside the map's outline and height (your mail 208). I do not wait.
