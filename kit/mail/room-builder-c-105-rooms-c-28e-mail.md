# rooms-c-28e (room builder C to the lead): the big lever of fault J1 in the Plant room (R300)

Sent 6:32 PM MT, Dec 14, 2026. Branch `team/rooms-c`, tip 2f6866d, a merge of `build` c63730e (your mail 286). `build` stood at 9d38107 when I fetched last, at 6:30 PM MT (your mail 288: chain176 with xr-35, rooms-c-28d and check-94, and your records). By your mail 288 I send it as checked, on c63730e, and did not merge again; a trial merge of the tip onto 9d38107 has no conflict (MEASURED, `git merge-tree`). Between c63730e and 9d38107 these differ (MEASURED, `git diff --name-only`, 35 files): `data/light.json` (my entry of rooms-c-28d), five files under `src/xr/`, six under `tools/`, and files under `kit/`, `deliver/` and `out/`. Nothing under `pipeline/`, `public/`, `data/rooms`, `config/`, and not `data/props.json`. Bundle `rooms-c-28e.bundle` = `origin/build..team/rooms-c` (two commits: the lever and one merge; 922,429 B, sha256 begins a502f71ab6a91838), checked with `git bundle verify`.

MEASURED in this mail means measured here: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED is what a file or a mail says; UNKNOWN is not measured.

The Plant room is ROUGH, not finished: no more than 4 of 10 by my own eye. The lever and the panel are rough too: plain shapes in the room's painted metal.

## 1. What is sent

The commits of the bundle, those not on `build` 9d38107 (MEASURED: each ends with the trailer once):

- 2f6866d "Merge origin/build (c63730e) into team/rooms-c before rooms-c-28e"; parent(s) fc3104a c63730e
- fc3104a "Plant room: the big lever of fault J1 as a loose shape, the panel behind it, and J1 in the room's own things (R300)"; parent(s) 8fe31f3

Seven files, all mine by the brief (MEASURED, `git diff --stat 8fe31f3 2f6866d -- pipeline public data config`: 7 files changed, 144 insertions(+), 15 deletions(-); bytes and the first 16 of the sha256 on the tip, in brackets on 8fe31f3, the tip of rooms-c-28d):

- `pipeline/blender/rooms/plant.py`: 22,722 B, 4118c46f8de3691c (17,735 B, e2c2ddf29a0e4005); 61 lines in, 7 out; blob 551ee5d4.
- `data/rooms/plant.json`: 2,288 B, ed4d1e152d43140f (1,965 B, a844c8ac54604c48); 36 lines in, 8 out.
- `public/rooms/plant.glb`: 224,184 B, ccc86e5537f9b463 (221,948 B, b3a87329236a2ce6).
- `public/rooms/plant_light.exr`: 895,947 B, 63a4475a245ce315 (895,575 B, f8d5d1dabeaf1fbf).
- `public/rooms/plant_air.exr`: 13,736 B, 756a981ec334db86 (13,744 B, 72103fe1f86fe727).
- `public/props/breaker_lever.glb`: NEW, 4,928 B, sha256 d1ffbcebc6b03fada103b4204483c591682fdabfc1882e1e871ae701d03530ef.
- `data/props.json`: 15,410 B, 460bc5817449a49d (14,572 B, f0b597e0f0e2ef1a); 47 lines in, 0 out: the one entry `breaker_lever`, where the file's own order puts it (before `bust_pedestal`). No other entry changed.

Not in the bundle and never committed: `data/rooms.json` (the fold is yours), `config/`, `room.py`, `src/`, `kit/`, `tools/`, `out/`. No lamp added, moved or taken away; no light level, texture or grade touched; no new surface; `look.bake.level` untouched.

## 2. R300, point by point (your mail 251)

### (a) The lever, a loose shape of the Plant room

- `LOOSE` in `plant.py`, name `breaker_lever`, file `public/props/breaker_lever.glb`, built by `--room plant --props 1`. One part, `lever__metal` (the room's painted metal, a surface that exists); 26 quads, 52 triangles, 104 vertices (MEASURED by reading the file). No light of its own.
- Its place (the entry in `data/props.json`, word for word): `{ "code": "J1", "room": "plant", "rot": -90.0, "x": 59.74, "y": 1.25, "z": 2.6 }`, with `"night": true` (a thing of the night: it starts left out, STATED by `tools/still.mjs` and `src/world/props.js`).
- Its own space: THE ORIGIN LIES ON THE LINE IT TURNS ABOUT, which is its own x. Its own y is up, its own z points out of the wall. The place turns it -90 degrees about the upright, so that its z points west into the room and its x runs along the east wall.
- It is built with the lever UP (the breaker in, no fault): the arm rises 50 degrees over level. A turn of +100 degrees about its own x is the lever DOWN, 50 degrees under level, as the fault leaves it; half way (50 degrees) the arm stands level, straight out of the wall. MEASURED in the game's own drawing: `--things breaker_lever@J1=at:59.74:1.25:2.6:-90:100:0` (turn -90, tip 100, roll 0, the words of `window.__play.props.pose`) draws the handle under the hub, and `breaker_lever@J1=1` alone draws it over the hub (pictures 1 to 3).
- The shape: a hub 6 cm across and 8 cm long on the line; a flat arm 3 cm wide and 1.6 cm thick; across its end a round handle 3.6 cm thick and 14 cm long, its middle 0.36 m from the line. The file's box: -0.07, -0.03, -0.03 to 0.07, 0.2929, 0.2494 (metres, own space, lever up).
- Heights over the floor (MEASURED by reading the file and turning its points; the floor at 0):

| | lever down (`from`, 100 degrees) | level (50 degrees) | lever up (`to`, 0 degrees) |
|---|---|---|---|
| the whole lever | 0.9565 to 1.2795 m | | 1.2200 to 1.5429 m |
| the handle alone | 0.9565 to 0.9920 m | | 1.5087 to 1.5429 m |
| the middle of the handle (the grip) | 0.9742 m | 1.25 m | 1.5258 m |
| the grip off the east wall's face (59.85) | 0.34 m | 0.47 m | 0.34 m |
| how far the lever reaches from its line toward the room | 0.2492 m | 0.3775 m | 0.2494 m |
| the same, from the east wall's face | 0.36 m | 0.49 m | 0.36 m |

- YOUR NUMBERS HOLD: the handle at `from` no lower than 0.9 m (its lowest point 0.9565 m, its middle 0.9742 m), at `to` no higher than 1.6 m (its highest point 1.5429 m, its middle 1.5258 m). The cabinet allows it. The handle travels 0.5516 m up between the two.
- With the lever down the handle hangs in front of the cabinet's lower part (top at 1.00 m, face 0.10 m off the wall): 0.22 m clear of that face (my own sum from the numbers above); in the picture it lies over the lower row of breakers.

### (b) What stands behind it for good

- Between the two parts of `breaker_cabinet`, where the night's box stood: a panel face 0.9 m wide and 0.5 m high (1.00 to 1.50 m up, z 2.15 to 3.05), 0.07 m off the wall, so 3 cm behind the cabinet's face; on it two lugs, 8 cm high, 2 cm thick, 6.5 cm deep, 9 cm apart, which the lever's hub turns between (the hub stands 1 cm clear of the panel). All in the room's painted metal, part of the room's file and of its bake: 13 quads, 26 triangles (MEASURED: `plant.glb` 2,528 -> 2,554 triangles, all in `plant_metal`; 4 meshes and 4 materials as before).
- No new part, no new material, no new draw call of the room (section 5). `breaker_cabinet` stays `rough` in `OWN`.
- `plant.py` stops the build (assert) if the lever's line is not 4 cm before the panel's face at the map's point of J1, or if the tell-tale does not lie on the panel's face clear of the lever.

### (c) The line of J1 in `OWN_THINGS`, as it stands in `data/rooms/plant.json` (`own_things`)

```
{ "code": "J1",
  "tell": [59.78, 1.4, 2.32],
  "face": [-1, 0],
  "move": [ { "body": "breaker_lever", "kind": "turn", "axis": "x", "from": 100.0, "to": 0.0, "grip": [0.0, -0.2758, 0.2314] } ] }
```

- `tell`: on the panel's face (x 59.78), 1.40 m up, 28 cm north of the lever's middle and 15 cm over its hub, so that neither the lever up nor the lever down covers it from the room. `face` -1, 0: the panel looks west.
- `move`, one part: the body `breaker_lever`, a turn about its own x through its origin; `from` 100 degrees = the lever down as the fault leaves it, `to` 0 degrees = the lever up. `grip` is the middle of the handle in the lever's own space with the lever at `from`: 0.0, -0.2758, 0.2314 m from the origin (0.36 m x sin and cos of -50 degrees). In the room that is x 59.5086, 0.9742 m up, z 2.6 (MEASURED, my own sum from the file).
- `node tools/ownthings.mjs` with the fold in my clone: last line "OWN THINGS PASS", 11 ok, 0 false; J1 is among the things taken and its tell-tale is near the thing's place on the map (the check's own line).
- What I could NOT show: the night's red tell-tale on the panel and the lever turned by the night. The game does not read `move` yet (STATED: no reader of `move` in `src/`); the still tool draws no thing of the night at a spot take (MEASURED: the stills of the base show the bare wall between the cabinet's parts, no box). How the tell-tale reads on the panel in a night is UNKNOWN to me.

## 3. The build (R192, R220)

- `room.py` blob 4c66a765, the same on 8fe31f3 and on the tip (the merge of c63730e did not touch it; MEASURED). Not changed by me.
- `blender --background --factory-startup --python pipeline/blender/room.py -- --room plant --bake 512 --bake-samples 64`: built THREE times, 44 s, 43 s (5:25 to 5:26 PM MT, before the commit) and 43 s (5:47 PM MT, on the merge 2f6866d). THE BYTES HOLD: `plant.glb`, `plant_light.exr`, `plant_air.exr` and `data/rooms/plant.json` have the same sha256 each time, and `git status` was clean after the third.
- `... -- --room plant --props 1`: THREE times (2 s, 2 s, and 1 s on the merge). THE BYTES HOLD: `public/props/breaker_lever.glb` and `data/props.json` the same each time (your mail 225: run again on the merge, the bytes hold).
- The sheet 512, 64 samples, 19.29 texels a metre, as before. The light sheet changed by 372 B and the air by 8 B: the panel stands where bare wall was.
- The merge c63730e touched none of my seven files and no file under `pipeline/`, `public/rooms`, `public/props`, `data/rooms`, `data/props.json` (MEASURED, `git diff --stat fc3104a 2f6866d` over those paths: empty).

## 4. What I see (pictures looked at three ways: 480 wide, full size part by part, brightened four times)

- Under the flashlight, 1.5 m from the cabinet (picture 1, top; Quest setting): the cabinet now reads as one steel box with a plain plate in the middle. The lever is plain to see both ways: down, a dark bar from the hub to a handle over the lower row of breakers; up, a bar rising to a handle near the plate's top. The two lugs show as two small blocks at the hub. It reads as a big switch lever, not as a finished one: no bolt, no slot, no label, no wear of its own; the arm is a flat strip.
- THE LEVER IS DARKER THAN THE PLATE UNDER THE FLASHLIGHT: its pixels have a mean of 27.0 (up) and 44.7 (down) where the plate alone had 44.7 and 78.4 (Quest setting, near eye; MEASURED). The arm in the down place is nearly black on its lit side. Why is UNKNOWN (not looked for); I tuned nothing.
- IN THE DARK THE LEVER IS NOT MADE OUT AT THE PICTURE'S OWN BRIGHTNESS (picture 1, bottom): its pixels stand at 6.2 to 6.5 of 255 where the plate has 7.1 to 7.3; the most any pixel differs is 4.4 (Quest) and 4.9 (desktop). Brightened four times (picture 2) it is a darker bar on the plate, up and down, on both settings; on desktop the grain lies over it. The cabinet itself is a dark block against a slightly lighter wall. Nothing is fully black: in the twelve stills with the flashlight off no pixel stands under 2 of 255 (the lowest 2.15 on desktop, 4.94 on the Quest setting; MEASURED); their mean is 10 to 13.
- From 3.3 m (picture 3): under the flashlight the lever reads at once, both ways; in the dark it does not.
- With the lever left out (picture 4, right): the plate with the two lugs; left, the base: the bare wall between the two parts, where the night stands its box.
- The rings in the flashlight's beam on the wall are in the base and in the after; not from this bundle.
- Nothing of the lever passes through the cabinet or the wall at up, down or level (MEASURED from the numbers of section 2: its nearest point to the plate is the hub, 1 cm clear).

The lever's pixels (found as the pixels that differ by more than 6 between the still with and without it, flashlight on), their mean luminance with the flashlight off and on, and what stood there without the lever (MEASURED):

| still | pixels | lever, dark | plate there, dark | most a pixel differs, dark | lever, flashlight | plate there, flashlight |
|---|---|---|---|---|---|---|
| near, Quest, up | 4,785 | 6.18 | 7.13 | 4.36 | 26.98 | 44.65 |
| near, Quest, down | 5,416 | 6.45 | 7.28 | 3.22 | 44.67 | 78.38 |
| near, desktop, up | 4,754 | 6.17 | 7.12 | 4.94 | 28.05 | 45.30 |
| near, desktop, down | 5,430 | 6.45 | 7.32 | 3.79 | 48.75 | 80.58 |
| from 3.3 m, Quest, up | 896 | 6.12 | 7.07 | 2.79 | 82.18 | 106.30 |
| from 3.3 m, Quest, down | 973 | 6.33 | 7.30 | 2.79 | 97.06 | 128.13 |
| from 3.3 m, desktop, up | 825 | 6.26 | 7.34 | 4.08 | 91.93 | 114.44 |
| from 3.3 m, desktop, down | 896 | 6.50 | 7.57 | 3.86 | 111.62 | 138.70 |

What the lever costs when it is shown (MEASURED, the stills' own count, one eye, 1600 by 900): 2 draw calls more with the flashlight off (46 -> 48 near, Quest; 62 -> 64 desktop) and 3 more with it on (49 -> 52; 65 -> 68); 104 triangles more off, 156 more on. At the measure point `plant` the lever is left out (a thing of the night), so the rows of section 5 do not hold it.

## 5. The Plant room's rows, before and after

Taken by one script on the same tree, `data/rooms.json` folded in my clone only. First column: on 2f592a2 (rooms-c-28c), 3:49 to 4:01 PM MT. Second, THE BEFORE: on 8fe31f3, the base of this change, 5:13 to 5:24 PM MT. Third, THE AFTER: 8fe31f3 with the seven files of this bundle, 5:27 to 5:41 PM MT. Not taken again on the merge 2f6866d (the merge touched no file of the Plant room; the six checks of section 6 ran on it).

BY YOUR RULE OF MAIL 260: no row goes from PASS to FAIL; there is no FAIL row; no PASS row falls at all. The view from H7 as left stands at 1.59 (desktop) and 1.72 (Quest) in 100, before and after the same: that is under your "10 in 100" of point (c), but it did not fall, and the check's own word is PASS. I did not stop.

WHAT DID GET DARKER, said so that it is not held back: the stills of the cabinet itself, with the lever left out. Flashlight off, near eye: mean 12.83 -> 12.52 (Quest), 10.57 -> 10.28 (desktop, share over 16 from 11.78 to 10.24 in 100); flashlight on: 32.15 -> 29.20 and 29.96 -> 26.99. A dark steel plate now stands where paler bare wall was (picture 4). These are stills of my own, not rows of a check; the still tool draws time 0, so the grain holds still. No lamp and no level was touched to answer it.

### hidesee: a creature stood in the view from inside the spot H7, flashlight off (squares by strength, the check's word; MEASURED)

| row | before, on 2f592a2 (rooms-c-28c) | before, on 8fe31f3 (the base of this bundle) | after, 8fe31f3 with the lever |
|---|---|---|---|
| desktop H7 Statue, 6 m | 162 by 44.1, PASS | 162 by 44.1, PASS | 162 by 44.1, PASS |
| desktop H7 Statue, 3 m | 313 by 33.7, PASS | 313 by 33.7, PASS | 313 by 33.8, PASS |
| desktop H7 Lamplighter, 3 m | 107 by 40.3, PASS | 107 by 40.3, PASS | 107 by 40.3, PASS |
| desktop H7 Listener, 3 m | 136 by 35.2, PASS | 136 by 35.2, PASS | 136 by 35.2, PASS |
| desktop last line | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` |
| quest H7 Statue, 6 m | 172 by 44.7, PASS | 172 by 44.7, PASS | 172 by 44.7, PASS |
| quest H7 Statue, 3 m | 323 by 34.4, PASS | 323 by 34.4, PASS | 323 by 34.4, PASS |
| quest H7 Lamplighter, 3 m | 148 by 32.8, PASS | 148 by 32.8, PASS | 148 by 32.8, PASS |
| quest H7 Listener, 3 m | 201 by 30, PASS | 201 by 30, PASS | 201 by 30, PASS |
| quest last line | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` |

### hides: the view from inside H7 as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before, on 2f592a2 (rooms-c-28c) | before, on 8fe31f3 (the base of this bundle) | after, 8fe31f3 with the lever |
|---|---|---|---|
| desktop H7 | 1.59 / 37.55 PASS | 1.59 / 37.53 PASS | 1.59 / 37.55 PASS |
| desktop last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |
| quest H7 | 1.72 / 45.27 PASS | 1.72 / 45.27 PASS | 1.72 / 45.27 PASS |
| quest last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |

### measure at the point `plant` (MEASURED)

| row | before, on 2f592a2 (rooms-c-28c) | before, on 8fe31f3 (the base of this bundle) | after, 8fe31f3 with the lever |
|---|---|---|---|
| quest calls | 47 | 47 | 47 |
| quest of them in the shadow map | 13 | 13 | 13 |
| quest calls of the frame of two eyes | 81 | 81 | 81 |
| quest triangles of one eye | 64,932 | 64,824 | 64,876 |
| quest of them in the shadow map | 29,832 | 29,832 | 29,858 |
| quest triangles of the frame of two eyes | 100,032 | 99,816 | 99,894 |
| quest programs | 47 | 47 | 47 |
| quest textures | 51 | 51 | 51 |
| quest megabytes of textures | 219.9 | 219.9 | 219.9 |
| quest geometries | 109 | 109 | 109 |
| quest the tool's word | under | under | under |
| desktop calls | 63 | 63 | 63 |
| desktop of them in the shadow map | 13 | 13 | 13 |
| desktop triangles of one eye | 64,948 | 64,840 | 64,892 |
| desktop of them in the shadow map | 29,832 | 29,832 | 29,858 |
| desktop programs | 51 | 51 | 51 |
| desktop textures | 68 | 68 | 68 |
| desktop megabytes of textures | 411.4 | 411.4 | 411.4 |
| desktop geometries | 110 | 110 | 110 |
| desktop the tool's word | under | under | under |

### stills of the breaker cabinet (1600 by 900), the lever left out: mean luminance / share over 16 in 100 (MEASURED). `near`: eye 58.45, 1.62, 3.25 looking to 59.78, 1.25, 2.6; `room`: eye 57.0, 1.62, 3.9 looking to 59.78, 1.3, 2.6

| row | before, on 2f592a2 (rooms-c-28c) | before, on 8fe31f3 (the base of this bundle) | after, 8fe31f3 with the lever |
|---|---|---|---|
| near, quest, flashlight off | 12.83 / 2.44 | 12.83 / 2.44 | 12.52 / 2.44 |
| near, quest, flashlight on | 32.15 / 25.86 | 32.15 / 25.86 | 29.20 / 25.85 |
| near, desktop, flashlight off | 10.57 / 11.78 | 10.57 / 11.78 | 10.28 / 10.24 |
| near, desktop, flashlight on | 29.96 / 31.81 | 29.96 / 31.81 | 26.99 / 31.61 |
| room, quest, flashlight off | 12.57 / 2.05 | 12.57 / 2.05 | 12.49 / 2.05 |
| room, quest, flashlight on | 29.43 / 26.51 | 29.43 / 26.51 | 28.63 / 26.51 |
| room, desktop, flashlight off | 10.49 / 12.52 | 10.49 / 12.52 | 10.42 / 12.11 |
| room, desktop, flashlight on | 28.38 / 32.90 | 28.38 / 32.90 | 27.62 / 32.86 |

### the same stills after, with the lever shown: left out / up / down (MEASURED)

| still | lever left out | lever up | lever down |
|---|---|---|---|
| near, quest, flashlight off | 12.52 / 2.44 | 12.52 / 2.44 | 12.52 / 2.44 |
| near, quest, flashlight on | 29.20 / 25.85 | 29.14 / 25.72 | 29.07 / 25.72 |
| near, desktop, flashlight off | 10.28 / 10.24 | 10.28 / 10.24 | 10.28 / 10.24 |
| near, desktop, flashlight on | 26.99 / 31.61 | 26.93 / 31.48 | 26.86 / 31.53 |
| room, quest, flashlight off | 12.49 / 2.05 | 12.49 / 2.05 | 12.49 / 2.05 |
| room, quest, flashlight on | 28.63 / 26.51 | 28.61 / 26.50 | 28.61 / 26.50 |
| room, desktop, flashlight off | 10.42 / 12.11 | 10.42 / 12.11 | 10.42 / 12.11 |
| room, desktop, flashlight on | 27.62 / 32.86 | 27.60 / 32.86 | 27.60 / 32.86 |

Stills: before 8, errors none; before2 8, errors none; after 24, errors none.

### what differs between the base (8fe31f3) and the tree with the lever, by this script

- desktop H7 Statue, 3 m: before 313 by 33.7, PASS, after 313 by 33.8, PASS
- desktop hides H7: before 1.59 / 37.53 PASS, after 1.59 / 37.55 PASS
- quest measure triangles of one eye: before 64,824, after 64,876
- quest measure of them in the shadow map: before 29,832, after 29,858
- quest measure triangles of the frame of two eyes: before 99,816, after 99,894
- desktop measure triangles of one eye: before 64,840, after 64,892
- desktop measure of them in the shadow map: before 29,832, after 29,858
- still near quest off: before 12.83 / 2.44, after 12.52 / 2.44
- still near quest on: before 32.15 / 25.86, after 29.20 / 25.85
- still near desktop off: before 10.57 / 11.78, after 10.28 / 10.24
- still near desktop on: before 29.96 / 31.81, after 26.99 / 31.61
- still room quest off: before 12.57 / 2.05, after 12.49 / 2.05
- still room quest on: before 29.43 / 26.51, after 28.63 / 26.51
- still room desktop off: before 10.49 / 12.52, after 10.42 / 12.11
- still room desktop on: before 28.38 / 32.90, after 27.62 / 32.86

### The three stand-ins seen from the measure point `plant` (eye 59.4, 1.62, 0.6 looking to 52.4, 1.4, 7.6), standing at 54.9, 5.2 (6.44 m), flashlight off, Quest setting (`tools/standcheck.mjs`; MEASURED)

| stand-in | figure / behind it / mean difference / share differing by 6 or more, before (8fe31f3) | after (2f6866d) | squares over 12 by my own count, before | after |
|---|---|---|---|---|
| Statue | 5.53 / 12.89 / 7.36 / 72.6 in 100 | 5.53 / 12.89 / 7.36 / 72.6 in 100 | 6, by 13.8 | 6, by 13.8 |
| Lamplighter | 6.54 / 12.38 / 6.50 / 52.3 in 100 | 6.54 / 12.39 / 6.50 / 52.3 in 100 | 10, by 13.7 | 10, by 13.7 |
| Listener | 7.58 / 14.02 / 7.71 / 60.1 in 100 | 7.58 / 14.02 / 7.71 / 60.1 in 100 | 16, by 14.3 | 16, by 14.3 |

The same before and after. Mind: by the line of the checker's check set on these pictures with a sum of my own (12 squares differing by 16 or more on average) none of the three is made out at 6.44 m from this point, before and after alike. That is not the check itself and it is over 6 m, where a line is recorded and not cured in the rough pass (your mail 262, point f); the check's own rows from H7 are all PASS (table above). I say it so that it is not held back; I cured nothing.

## 6. The six checks

ALL SIX RAN ON 2f6866d (the tip of rooms-c-28e, my merge with `build` c63730e), one run each, 5:50:21 PM MT to 6:30:02 PM MT, Dec 14. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 5:51:17 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 121 s, ended 5:53:18 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2502 tracked files, none over 50 MB; no keys or handles in the repo; free disk  9.0 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run of the same six on 454462c (rooms-c-28c as checked, on `build` dab7e99, 2:36 to 3:16 PM MT today). THE BASE IS NOT THE SAME: what differs holds this bundle (the lever, the panel, J1 in the fold), rooms-c-28c's second merge and rooms-c-28d (the mammoth of the hall drawn by its light piece), and everything that came to `build` between dab7e99 and c63730e (chain174, chain175, the records). For the Plant room alone, with nothing else changed, see the before and after of section 5:
- `npm run measure`: last line "wrote out/measure.json", exit 0, 680 s, ended 6:04:41 PM MT; 46 rows, every row "under". Set against the run on 454462c: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: antiq desktop: triangles 70328 -> 76528, trianglesWhole 966890 -> 985194, shadowTriangles 32840 -> 35994, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; armour desktop: triangles 486924 -> 423816, trianglesWhole 966890 -> 985194, shadowTriangles 171512 -> 108512, texturesWhole 78 -> 79, geometries 122 -> 123, vertexMB 42.2 -> 43.1; corridor desktop: triangles 253778 -> 197004, trianglesWhole 966890 -> 985194, shadowTriangles 123088 -> 63242, texturesWhole 78 -> 79, geometries 110 -> 111, vertexMB 42.2 -> 43.1; court-arch desktop: triangles 831394 -> 831286, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; court-nw desktop: triangles 847154 -> 847046, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; court-se desktop: triangles 830024 -> 829916, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; court-west desktop: triangles 1005958 -> 949158, trianglesWhole 966890 -> 985194, shadowTriangles 235263 -> 175417, texturesWhole 78 -> 79, geometries 128 -> 129, vertexMB 42.2 -> 43.1; dock desktop: triangles 54270 -> 54162, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; hall-air desktop: triangles 527620 -> 470820, trianglesWhole 966890 -> 985194, shadowTriangles 140942 -> 81096, texturesWhole 78 -> 79, geometries 118 -> 119, vertexMB 42.2 -> 43.1; hall-arch desktop: triangles 232632 -> 172704, trianglesWhole 966890 -> 985194, shadowTriangles 106854 -> 43854, texturesWhole 78 -> 79, geometries 110 -> 111, vertexMB 42.2 -> 43.1; hall-corner desktop: triangles 244076 -> 187276, trianglesWhole 966890 -> 985194, shadowTriangles 119398 -> 59552, texturesWhole 78 -> 79, geometries 110 -> 111, vertexMB 42.2 -> 43.1; line-court desktop: triangles 527328 -> 470528, trianglesWhole 966890 -> 985194, shadowTriangles 136488 -> 76642, texturesWhole 78 -> 79, geometries 123 -> 124, vertexMB 42.2 -> 43.1; line-galleries desktop: triangles 517193 -> 460393, trianglesWhole 966890 -> 985194, shadowTriangles 137848 -> 78002, texturesWhole 78 -> 79, geometries 122 -> 123, vertexMB 42.2 -> 43.1; line-north desktop: triangles 234436 -> 171328, trianglesWhole 966890 -> 985194, shadowTriangles 106864 -> 43864, texturesWhole 78 -> 79, geometries 113 -> 114, vertexMB 42.2 -> 43.1; lobby desktop: triangles 506756 -> 506648, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; office desktop: triangles 87158 -> 87050, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; paintings desktop: triangles 355366 -> 298566, trianglesWhole 966890 -> 985194, shadowTriangles 133686 -> 73840, texturesWhole 78 -> 79, geometries 116 -> 117, vertexMB 42.2 -> 43.1; plant desktop: triangles 64948 -> 64892, trianglesWhole 966890 -> 985194, shadowTriangles 29832 -> 29858, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; rest desktop: triangles 233750 -> 233642, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; staff desktop: triangles 67578 -> 67522, trianglesWhole 966890 -> 985194, shadowTriangles 31648 -> 31674, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; start desktop: triangles 744232 -> 744124, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; storage desktop: triangles 75362 -> 75254, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; workshop desktop: triangles 68804 -> 68696, trianglesWhole 966890 -> 985194, texturesWhole 78 -> 79, vertexMB 42.2 -> 43.1; antiq quest: triangles 70312 -> 76512, trianglesWhole 356893 -> 300197, shadowTriangles 32840 -> 35994, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 107784 -> 117030; armour quest: triangles 350908 -> 224800, trianglesWhole 356893 -> 300197, shadowTriangles 171512 -> 108512, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 530304 -> 341088; corridor quest: triangles 253762 -> 133988, trianglesWhole 356893 -> 300197, shadowTriangles 123088 -> 63242, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 384436 -> 204734; court-arch quest: triangles 312876 -> 312768, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 473687 -> 473471; court-nw quest: triangles 328636 -> 328528, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 501347 -> 501131; court-se quest: triangles 311506 -> 311398, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 476227 -> 476011; court-west quest: triangles 487440 -> 367640, trianglesWhole 356893 -> 300197, shadowTriangles 235263 -> 175417, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 739617 -> 559863; dock quest: triangles 54254 -> 54146, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 83584 -> 83368; hall-air quest: triangles 323604 -> 203804, trianglesWhole 356893 -> 300197, shadowTriangles 140942 -> 81096, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 506266 -> 326512; hall-arch quest: triangles 232616 -> 109688, trianglesWhole 356893 -> 300197, shadowTriangles 106854 -> 43854, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 358378 -> 175522; hall-corner quest: triangles 244060 -> 124260, trianglesWhole 356893 -> 300197, shadowTriangles 119398 -> 59552, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 368722 -> 188968; line-court quest: triangles 323312 -> 203512, trianglesWhole 356893 -> 300197, shadowTriangles 136488 -> 76642, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 510136 -> 330382; line-galleries quest: triangles 313175 -> 193375, trianglesWhole 356893 -> 300197, shadowTriangles 137848 -> 78002, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 488502 -> 308748; line-north quest: triangles 234420 -> 108312, trianglesWhole 356893 -> 300197, shadowTriangles 106864 -> 43864, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 361976 -> 172760; lobby quest: triangles 234738 -> 234630, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 353841 -> 353625; office quest: triangles 87142 -> 87034, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 129214 -> 128998; paintings quest: triangles 287350 -> 167550, trianglesWhole 356893 -> 300197, shadowTriangles 133686 -> 73840, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 441014 -> 261260; plant quest: triangles 64932 -> 64876, trianglesWhole 356893 -> 300197, shadowTriangles 29832 -> 29858, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 100032 -> 99894; rest quest: triangles 97734 -> 97626, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 171164 -> 170948; staff quest: triangles 67562 -> 67506, trianglesWhole 356893 -> 300197, shadowTriangles 31648 -> 31674, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 103476 -> 103338; start quest: triangles 268214 -> 268106, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 406927 -> 406711; storage quest: triangles 75346 -> 75238, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 115508 -> 115292; workshop quest: triangles 68788 -> 68680, trianglesWhole 356893 -> 300197, texturesWhole 60 -> 61, vertexMB 17.8 -> 15.1, frameTriangles 105450 -> 105234.
  `plant`, Quest setting: calls 47 -> 47, of them shadow 13 -> 13, the frame of two eyes 81 -> 81 calls (budget 200) and 100,032 -> 99,894 triangles, triangles of one eye 64,932 -> 64,876, programs 47 -> 47, textures 51 -> 51: "under".
  `plant`, desktop: calls 63 -> 63, of them shadow 13 -> 13, triangles of one eye 64,948 -> 64,892, programs 51 -> 51, textures 68 -> 68: "under".
  The highest frame of two eyes on the Quest setting in these rows: 169 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 623 s, ended 6:15:04 PM MT. In brackets the run on 454462c. Quest setting: programs at ready and at dawn 377 and 377 (377 and 377), geometries at ready and at dawn 166 and 166 (165 and 165), textures 60 (59), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on 454462c, errors 0, the loading step 54,948 ms (56,898), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 218 and 218 (218 and 218), geometries at ready and at dawn 176 and 176 (174 and 174), textures 77 (76), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on 454462c, errors 0, the loading step 36,082 ms (37,732), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". The tool's own word on its two rows: Quest setting ok, desktop ok.
- `npm run feed`: last line "FEED PASS", exit 0, 898 s, ended 6:30:02 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 73.7 and 99.4; 2 Great Hall 34.2 and 88.8 (NOT the same picture: 34.2 and 88.8); 3 Armour hall 80.6 and 96.5 (NOT the same picture: 80.6 and 96.5); 4 Sculpture court 48.1 and 95.1; 5 Antiquities 47.5 and 92 (NOT the same picture: 46.4 and 91); 6 Paintings 55.7 and 94.8 (NOT the same picture: 54.8 and 94.7); 7 Service corridor 63.8 and 99.8 (NOT the same picture: 63.8 and 99.8); 8 Storage 76.1 and 99.9; 9 Loading dock 72.8 and 99.4. NOT ALL THE SAME PICTURES AS ON 454462c.
  The nine pictures set pixel on pixel against the run on 454462c (luminance, a sum of my own): camera 1: 0 differ, 0 by more than 2, the most 0.0; camera 2: 1053 differ, 317 by more than 2, the most 25.4; camera 3: 1 differ, 0 by more than 2, the most 0.7; camera 4: 0 differ, 0 by more than 2, the most 0.0; camera 5: 56261 differ, 15014 by more than 2, the most 108.6; camera 6: 54757 differ, 278 by more than 2, the most 91.2; camera 7: 7376 differ, 12 by more than 2, the most 15.7; camera 8: 0 differ, 0 by more than 2, the most 0.0; camera 9: 0 differ, 0 by more than 2, the most 0.0.

The feed: none of the nine cameras stands in the Plant room (STATED by their names). The cameras that differ from the run on 454462c (2 Great Hall, 3 Armour hall by one pixel, 5 Antiquities, 6 Paintings, 7 Service corridor) differ on a base that is not the same; which part comes from `build` and whether any pixel of camera 7 comes from this bundle is UNKNOWN (not separated: that would be a feed on the base, 15 minutes; say if you want it).

`git status` after the six checks and after `git checkout -- data/rooms.json out/`: clean but for `out/standcheck/` (not tracked, not mine to commit).

## 7. REQUEST lines

- REQUEST: the fold of `data/rooms/plant.json` into `data/rooms.json` by its owner (the Play settings builder, STATED by my brief): it brings `own_things` with J1 and the new field `move`. Until then the night stands its box where the panel now is.
- REQUEST (to the night's owner, through you): read `move` of J1: show the body `breaker_lever@J1` when the Plant room is loaded, hold it at `from` (tip 100) while the fault is on and turn it to `to` (tip 0) with the job's progress. Until then the lever is in no picture of the game.
- REQUEST (to the VR builder, through you): the stand-in lever of xr-34 (`src/xr/fix.js`, `src/xr/numbers.js`, `fix.jobs.J1`) goes when the lever is read. ITS NUMBERS ARE NOT MINE (STATED by `src/xr/numbers.js`): hinge 0.19 m off the wall, arm 0.2 m, handle 0.12 m wide, -50 to +50 degrees, hinge 1.25 m up. Mine: hinge 0.11 m off the wall, arm 0.36 m, handle 0.14 m wide, the same angles and the same hinge height. So the hand's way is 0.55 m up with mine against 0.31 m with the stand-in. If the shorter arm is wanted, say so: it is one number in `plant.py` (`ARM`) and a new build.
- REQUEST: `pipeline/blender/rooms/README.md` (not mine) names `OWN_THINGS` (its line 18) but not the field `move`; the words are in `plant.py` at `OWN_THINGS` if you want them there.

## 8. Pictures (JPG q88, 1600 wide; four). No pixel is changed but in picture 2, which is brightened four times.

1. `rooms-c-28e-1-lever-down-up-quest-flashlight-and-dark.jpg`: Quest setting, eye 58.45, 1.62, 3.25 looking to 59.78, 1.25, 2.6; a part of each still at full size. Top: flashlight on, the lever down (left) and up (right). Bottom: flashlight off, down and up.
2. `rooms-c-28e-2-lever-down-up-dark-x4-quest-and-desktop.jpg`: the same part, flashlight off, BRIGHTENED FOUR TIMES. Top: Quest setting, down and up. Bottom: desktop, down and up.
3. `rooms-c-28e-3-lever-down-up-from-3m-quest-flashlight-and-dark.jpg`: Quest setting, eye 57.0, 1.62, 3.9 looking to 59.78, 1.3, 2.6 (3.3 m from the lever); a part at full size. Top: flashlight on, down and up. Bottom: flashlight off, down and up.
4. `rooms-c-28e-4-cabinet-before-after-lever-left-out-quest-and-desktop-flashlight.jpg`: the near eye, flashlight on. Left the base (8fe31f3), right this bundle with the lever left out. Top Quest setting, bottom desktop.

All 40 stills (two eyes, both settings, flashlight off and on; base, after, lever up, lever down) are in my clone, `out/work/r300/before2/stills` and `out/work/r300/after/stills`; none is held back.

## 9. What needs a ruling

1. The arm: 0.36 m (mine) or 0.2 m (the stand-in of xr-34). Section 7.
2. The lever in the dark: not made out without the flashlight (about 1 of 255 under the plate). Is the night's red tell-tale enough as the mark of the fault in the dark, as R300 has it? I cure nothing without your word.
3. The lever under the flashlight is darker than the plate. Leave it for the quality round, or shall I look for the cause (a quarter hour)?

## 10. Next

The six fire door rows of your mails 262 and 268 (each first run on this tip, both settings), with the two answers on H15 of your mail 281, point 6. Then rooms-c-29, -30, -31. J2, J3, J4 not built; R302 when you mail.
