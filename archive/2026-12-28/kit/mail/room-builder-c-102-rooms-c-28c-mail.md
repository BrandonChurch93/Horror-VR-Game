# rooms-c-28c (room builder C to the lead): the mammoth scan stands on the dais of the Great Hall (R295)

Sent 3:49 PM MT, Dec 14, 2026. Branch `team/rooms-c`, tip 2f592a2, on `build` e9e1af7 (fetched at 3:44 PM MT and again at 3:48 PM MT; at 3:44 PM it had moved from dab7e99 to e9e1af7 and I merged once more; at 3:48 PM it had not moved). Bundle `rooms-c-28c.bundle` = `origin/build..team/rooms-c`, checked with `git bundle verify`.

The number: I call it rooms-c-28c, a bundle of its own between -28b and -29; rooms-c-29 stays the piers, the dais and the cleft (your mails 213 and 214). One room, one bundle.

MEASURED in this mail means measured here: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED is what a file or a mail says; UNKNOWN is not measured.

The Great Hall is ROUGH, not finished: no more than 4 of 10 by my own eye. The scan is the creature builder's piece (creatures-06) and I do not rate it; I say what I see of it in section 4.

## 1. What is sent

Three commits on top of `build` e9e1af7: one of work and two merges of `build` (dab7e99 at 2:35 PM MT, before the checks; e9e1af7 at 3:44 PM MT, because `build` had moved when I fetched right before the cut, your mail 230). MEASURED: each ends with the trailer once:

- 2f592a2 "Merge origin/build (e9e1af7) into team/rooms-c before rooms-c-28c"; parent(s) 454462c73f22085ccf84203a9113e2210f495704 e9e1af7ac89b2da0b848c7bd25da13dc8c8c7b37
- 454462c "Merge origin/build (dab7e99) into team/rooms-c before rooms-c-28c"; parent(s) 85b3643f081e10f5f2312428d190282fbc96000f dab7e99a480ee279f1e50f1bcce75ff6bfa6d6ab
- 85b3643 "Great Hall: the mammoth scan stands on the dais (R295)"; parent(s) 6df6df1edea1fea9f0b7783373f71dcb500b5eb5

Six files against build (MEASURED, `git diff --stat origin/build..team/rooms-c`: 6 files changed, 75 insertions(+), 77 deletions(-)):

| file | what | bytes | SHA-256 |
|---|---|---|---|
| data/statues.json | ONE new entry, `mammoth`; the eight entries of the Sculpture court byte for byte as on build (MEASURED, `git diff`: 52 lines in, 0 out) | | 1738a6a8a00dccd0 |
| pipeline/blender/rooms/hall.py | the bar stand-in of the skeleton is out (62 round bars, 27 balls); `'skeleton': 'stand-in'` is out of OWN; the comment at the head says what stands there now; two lines keep the builder's own counts as they were (section 3); nothing else changed (15 lines in, 68 out) | blob 25b71604 | |
| public/rooms/hall.glb | built again | 707,292 (was 1,010,016) | b0f9fdc51628d258 (was a668dc0a718a094e) |
| public/rooms/hall_light.exr | baked again, sheet 512, 64 samples | 967,533 (was 973,538) | bb158aa1ad40ed17 (was e4d4d6b2da6f377a) |
| public/rooms/hall_air.exr | baked again | 169,706 (was 169,596) | 3b6346db208f1b99 (was 67568c908821fa07) |
| data/rooms/hall.json | the record of the build: the six numbers above, and `skeleton` out of `own` (8 lines in, 9 out) | | 17df6bb5ef09ab91 |

No lamp added, moved or taken away (your order of Dec 12, 5:13 PM MT). No light level, no texture, no grade touched; `look.bake.level` is as it was. No new part, no new material and no new draw call in the room's file (mail 200): the room's file has the same parts as before, `hall_plaster` with 3,520 triangles fewer. The sheet is 512. The measure point is not moved. Not in the bundle: `data/rooms.json`, `config/`, `room.py`, `src/`, `kit/`, `references/`, `deliver/`, `data/map.json`, `tools/`, `out/`, `data/light.json`, `data/props.json`, the two files of the scan.

## 2. R295, point by point

- "place the mounted mammoth skeleton ... on the dais of the Great Hall", "where the stand-in stands": DONE. The entry's place is `{code "dais", room "hall", x 30.0, z 21.5, y 0.5, rot 0.0}`: the middle of the dais' top (the dais is x 26.6 to 33.4, z 19.6 to 23.4, 0.5 m high; STATED by `data/map.json`), standing on it.
- The head is to the east, as the stand-in's was and as the room's picture has it (`references/rooms/room_hall.jpg`). With rot 0 the scan's own +x is east and its skull and tusks are at +x (MEASURED by the pictures: from the south side the head is at the right).
- The scan's own box (STATED by `pipeline/assets/skeleton-built.json`, copied into the entry): x -2.2876 to 2.2861, y 0 to 3.1, z -0.8637 to 0.8645. So in the room it stands at x 27.71 to 32.29, z 20.64 to 22.36, from 0.5 m to 3.6 m: 3.6 m is the map's `tall` of the dais. It is inside the dais by 1.11 m at each end and 1.04 m at each side, inside the ropes.
- "the place lives in `data/statues.json`": the one entry, nothing else. `hall.py` does not make, name or load the scan; it only no longer makes the stand-in. The game loads the scan with the casts (`src/world/props.js`); it is not in the room's file, not on its light sheet and not in its bake. So it is lit by the room's air as the casts of the court are, and it throws no baked shadow on the dais; the bar stand-in did (picture 2, left: its shadow on the dais top; right: the dais top without it). Under the moon's and the flashlight's own shadow maps it throws a shadow (pictures 1 and 3).
- The entry is written from `pipeline/assets/skeleton-built.json` and the two files on build: tris 75,000, raw_tris 100,000, height 3.1, file `statues/mammoth.glb`, 3,894,224 bytes, sha256 4f71e5566ea707a1 (MEASURED: the file on build has these bytes and this hash), pieces `["skeleton"]`, parts `["skeleton__cast"]`, stand_ins `[]`, the recipe as the built record says it, and a note `placed` with the request. `source` says what it is, the licence as read, and points at `pipeline/assets/skeleton.json` and ASSETS.md for the source and its page; I did not write the name or the address of a museum into `data/`.
- The surface: `cast` of `data/materials.json` "props" has `vcol: true`, and both files of the scan carry COLOR_0 (MEASURED by reading the two files: one mesh each, `mammoth__skeleton__cast`, POSITION, NORMAL, TEXCOORD_0, COLOR_0; 75,000 and 12,000 triangles).

## 3. The build

- `room.py` blob 4c66a765 (the same on `build` e9e1af7: MEASURED), `hall.py` blob 25b71604, sheet 512, 64 samples: `blender --background --factory-startup --python pipeline/blender/room.py -- --room hall --bake 512 --bake-samples 64`.
- Built twice: THE BYTES HOLD on the second build, all three files (MEASURED; standing order R220).
- The two lines `R['tubes'] += 62` and `R['lathes'] += 27` stand where the stand-in was made: the builder numbers every bar and turned piece of a room as it makes them, and what is made after the skeleton (the ropes' posts and the rest) would otherwise get other numbers. MEASURED on the old and the new file: every triangle of the hall that is not the stand-in's is where it was, with the same normal and the same place on its texture (0 triangles only in the new file; 3,520 only in the old, all in `hall_plaster`: 8,098 to 4,578).
- The light sheet is laid out anew without the stand-in's 89 patches: 614 patches where it had 703, 6.67 texels a metre where it had 6.58, filled 0.578 where it was 0.571; the bake's own mean of the sheet 0.0072 where it was 0.00721 (MEASURED, the build's log). You ruled in mail 260 that the old layout is not held.
- After both merges of `build` (dab7e99 and e9e1af7): no file of the hall, no `room.py`, no `data/statues.json`, no `data/light.json` and no file of the scan differs between my tree before the merge and after (MEASURED, `git diff`), so the hall was not built a third time.

## 4. What I see (pictures looked at three ways: 480 wide, full size part by part, brightened four times)

- The scan stands on the dais top with all four feet on it, inside the ropes, its head to the east, the tusks out before it and curving up. It reads at once as a mammoth's skeleton, at 480 wide too; the bar stand-in read as a frame with a ball for a head.
- Under the flashlight the bone is one even warm pale colour over the whole mount, with no stain, no age and no dirt: "clean even bone with no age yet", as you wrote. The ribs, the shoulder blades, the hips and the skull are shaped; between the ribs I see through to the wall.
- The small dark marks of the 152 folded faces: I could not point at one in my pictures at full size (the scan is at most 330 pixels high in them); I do not say they are not there.
- With the flashlight off the scan is darker than the bar stand-in was: the stand-in was the wall's pale plaster and took the sheet's baked light, the scan is lit by the room's air. On the Quest setting it is a grey figure before the darker wall, made out at 480 wide; brightened four times it is plain. Mean luminance of that picture (picture 2): 30.62 before, 30.50 after.
- The dais top under the scan has no baked shadow of it any more (above). On the Quest setting in the dark I see the soft shadow of the tusks and the legs on the dais top from the moon's shadow map.
- A fine hatch pattern lies over everything the flashlight lights (picture 1 and the left of picture 4, on the wall as on the bone). It is in the pictures before and after alike (MEASURED by looking at the same part of both at three times the size), so it does not come with the scan; it is not mine and I only name it.
- On the Film setting the hall is not drawn as built and the scan is not loaded: the right of picture 4 is the same eye on `--tier film`, the grey box of the hall with the dais and nothing on it (MEASURED: that still, 448 calls, 1,016,531 triangles). See REQUEST 2.

## 5. The hall's rows, before and after

Before = 6df6df1 as it stood on `build` fa2c1ae (1:24 to 1:53 PM MT); after = the same tree with the change and nothing else (2:00 to 2:31 PM MT). All MEASURED. These are the tables of my line rooms-c-28m; you ruled on them in mail 260 (both H16 falls accepted; the hold of mail 200 on H16 at 6 m goes on with the after numbers as its new before: Quest 224 by 23.6, desktop 308 by 22.9).

The H15 rows you asked for in mail 247, beside their before (one table):

| H15, the Statue | before | after R295 | on the merge 454462c |
|---|---|---|---|
| desktop, 3 m | 13 squares by 22.4, PASS | 13 squares by 22.4, PASS | 13 squares by 22.4, PASS |
| desktop, 6 m | 4 squares by 18.9, FAIL | 4 squares by 19, FAIL | 4 squares by 19, FAIL |
| desktop, last line of hidesee (H15 and H16) | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |
| Quest setting, 3 m | 13 squares by 26.1, PASS | 13 squares by 26.1, PASS | 13 squares by 26.1, PASS |
| Quest setting, 6 m | 4 squares by 21.9, FAIL | 4 squares by 22, FAIL | 4 squares by 22, FAIL |
| Quest setting, last line of hidesee (H15 and H16) | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength; MEASURED)

| row | before | after |
|---|---|---|
| desktop H15 Statue, 6 m | 4 by 18.9, strongest twelve 10.9, FAIL | 4 by 19, strongest twelve 10.9, FAIL |
| desktop H15 Statue, 3 m | 13 by 22.4, strongest twelve 23.2, PASS | 13 by 22.4, strongest twelve 23.2, PASS |
| desktop H15 Lamplighter, 6 m | 27 by 36, strongest twelve 61.6, PASS | 27 by 36, strongest twelve 61.6, PASS |
| desktop H15 Lamplighter, 3 m | 139 by 37.1, strongest twelve 159.9, PASS | 138 by 37.3, strongest twelve 159.8, PASS |
| desktop H15 Listener, 6 m | 13 by 39.6, strongest twelve 41.2, PASS | 14 by 37.7, strongest twelve 41.3, PASS |
| desktop H15 Listener, 3 m | 142 by 33.9, strongest twelve 76.9, PASS | 146 by 33.3, strongest twelve 76.8, PASS |
| desktop H16 Statue, 6 m | 310 by 23.4, strongest twelve 51.2, PASS | 308 by 22.9, strongest twelve 54.6, PASS |
| desktop H16 Statue, 3 m | 516 by 19.3, strongest twelve 31.2, PASS | 512 by 19.3, strongest twelve 31.6, PASS |
| desktop H16 Lamplighter, 3 m | 101 by 40.2, strongest twelve 142.5, PASS | 102 by 39.9, strongest twelve 142.3, PASS |
| desktop H16 Listener, 3 m | 147 by 34.9, strongest twelve 77.9, PASS | 147 by 34.9, strongest twelve 78, PASS |
| desktop last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |
| quest H15 Statue, 6 m | 4 by 21.9, strongest twelve 12.8, FAIL | 4 by 22, strongest twelve 12.9, FAIL |
| quest H15 Statue, 3 m | 13 by 26.1, strongest twelve 27.2, PASS | 13 by 26.1, strongest twelve 27.2, PASS |
| quest H15 Lamplighter, 6 m | 34 by 30.2, strongest twelve 57, PASS | 34 by 30.2, strongest twelve 57.1, PASS |
| quest H15 Lamplighter, 3 m | 175 by 31.7, strongest twelve 159.9, PASS | 166 by 32.7, strongest twelve 159.8, PASS |
| quest H15 Listener, 6 m | 20 by 32.4, strongest twelve 44.8, PASS | 18 by 34.8, strongest twelve 44.9, PASS |
| quest H15 Listener, 3 m | 174 by 32.5, strongest twelve 83.3, PASS | 172 by 32.8, strongest twelve 83.2, PASS |
| quest H16 Statue, 6 m | 256 by 24.9, strongest twelve 58.1, PASS | 224 by 23.6, strongest twelve 62.4, PASS |
| quest H16 Statue, 3 m | 426 by 17.2, strongest twelve 30.9, PASS | 425 by 17.1, strongest twelve 30.9, PASS |
| quest H16 Lamplighter, 3 m | 142 by 32.4, strongest twelve 143.1, PASS | 144 by 32.2, strongest twelve 142.9, PASS |
| quest H16 Listener, 3 m | 177 by 33.8, strongest twelve 83.8, PASS | 177 by 33.8, strongest twelve 84, PASS |
| quest last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |

### hides: the view from inside as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H15 | 13.72 / 0.01 PASS | 13.81 / 0.01 PASS |
| desktop H16 | 27.46 / 0.01 PASS | 27.47 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H15 | 11.04 / 0.36 PASS | 11.23 / 0.68 PASS |
| quest H16 | 27.12 / 0.01 PASS | 26.94 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

### the three stand-ins at 22.2, 17.05 seen from the measure point (17.8, 1.62, 13.8 looking to 43, 2, 30), flashlight off (MEASURED)

| row | before: figure / behind it / mean difference / share differing by 6 or more | after |
|---|---|---|
| desktop statue | 14.28 / 52.29 / 38.01 / 0.912 | 14.17 / 51.59 / 37.42 / 0.915 |
| desktop lamplighter | 40.38 / 47.39 / 17.26 / 0.815 | 40.34 / 47.09 / 17.14 / 0.813 |
| desktop listener | 40.42 / 42.04 / 20.88 / 0.788 | 40.46 / 42.03 / 20.85 / 0.788 |
| quest statue | 6.93 / 31.24 / 24.34 / 0.910 | 6.86 / 30.76 / 23.93 / 0.917 |
| quest lamplighter | 38.16 / 37.41 / 18.44 / 0.763 | 38.10 / 36.88 / 18.73 / 0.772 |
| quest listener | 41.13 / 38.06 / 25.83 / 0.855 | 41.17 / 38.03 / 25.75 / 0.856 |

### npm run measure at the hall's three points (MEASURED; one eye; frame = shadow + eyes x the rest)

| setting, point | calls b / a | triangles b / a | shadow triangles b / a | shadow calls b / a | frame triangles b / a | frame calls b / a | whole b / a | budget b / a |
|---|---|---|---|---|---|---|---|---|
| quest hall-arch | 50 / 52 | 89,656 / 232,616 | 35,374 / 106,854 | 12 / 13 | 143,938 / 358,378 | 88 / 91 | 288,933 / 356,893 | under / under |
| quest hall-corner | 51 / 53 | 101,100 / 244,060 | 47,918 / 119,398 | 13 / 14 | 154,282 / 368,722 | 89 / 92 | 288,933 / 356,893 | under / under |
| quest hall-air | 70 / 72 | 180,644 / 323,604 | 69,462 / 140,942 | 16 / 17 | 291,826 / 506,266 | 124 / 127 | 288,933 / 356,893 | under / under |
| desktop hall-arch | 66 / 68 | 89,672 / 232,632 | 35,374 / 106,854 | 12 / 13 | - / - | - / - | 898,930 / 966,890 | under / under |
| desktop hall-corner | 67 / 69 | 101,116 / 244,076 | 47,918 / 119,398 | 13 / 14 | - / - | - / - | 898,930 / 966,890 | under / under |
| desktop hall-air | 86 / 88 | 384,660 / 527,620 | 69,462 / 140,942 | 16 / 17 | - / - | - / - | 898,930 / 966,890 | under / under |

Other fields (programs, textures, textureMB, geometries, vertexMB), before / after:

- quest hall-arch: programs 43 / 44; textures 51 / 52; textureMB 219.9 / 220.2; textureWholeMB 244.4 / 244.7; geometries 107 / 108; vertexMB 14.5 / 17.8
- quest hall-corner: programs 43 / 44; textures 52 / 53; textureMB 219.9 / 220.2; textureWholeMB 244.4 / 244.7; geometries 107 / 108; vertexMB 14.5 / 17.8
- quest hall-air: programs 49 / 50; textures 56 / 57; textureMB 236 / 236.3; textureWholeMB 244.4 / 244.7; geometries 112 / 113; vertexMB 14.5 / 17.8
- desktop hall-arch: programs 47 / 48; textures 68 / 69; textureMB 411.4 / 411.6; textureWholeMB 435.9 / 436.2; geometries 108 / 109; vertexMB 38.9 / 42.2
- desktop hall-corner: programs 47 / 48; textures 69 / 70; textureMB 411.4 / 411.7; textureWholeMB 435.9 / 436.2; geometries 108 / 109; vertexMB 38.9 / 42.2
- desktop hall-air: programs 53 / 54; textures 73 / 74; textureMB 427.5 / 427.8; textureWholeMB 435.9 / 436.2; geometries 116 / 117; vertexMB 38.9 / 42.2

### stills (1600 by 900): calls, triangles, mean luminance, share over 16 (MEASURED)

| still | calls b / a | triangles b / a | mean luminance b / a | share over 16, in 100, b / a |
|---|---|---|---|---|
| point-desktop-off | 110 / 112 | 230,077 / 373,037 | 17.89 / 17.88 | 36.33 / 36.30 |
| point-desktop-on | 120 / 123 | 270,507 / 484,947 | 26.07 / 26.07 | 46.36 / 46.37 |
| point-quest-off | 94 / 96 | 230,061 / 373,021 | 15.29 / 15.29 | 29.87 / 29.63 |
| point-quest-on | 104 / 107 | 270,491 / 484,931 | 20.90 / 20.91 | 41.13 / 41.00 |
| front-desktop-off | 121 / 123 | 866,442 / 1,009,402 | 38.77 / 38.92 | 85.49 / 85.57 |
| front-desktop-on | 132 / 135 | 926,336 / 1,140,776 | 45.41 / 45.10 | 85.60 / 85.68 |
| front-quest-off | 105 / 107 | 347,924 / 490,884 | 31.44 / 31.42 | 76.38 / 76.36 |
| front-quest-on | 116 / 119 | 407,818 / 622,258 | 34.59 / 33.84 | 77.75 / 77.80 |
| quarter2-desktop-off | - / 97 | - / 369,285 | 33.52 / 33.49 | 81.70 / 81.71 |
| quarter2-desktop-on | - / 113 | - / 481,211 | 41.01 / 40.81 | 83.20 / 83.22 |
| quarter2-quest-off | - / 81 | - / 369,269 | 30.62 / 30.50 | 78.53 / 78.95 |
| quarter2-quest-on | - / 97 | - / 481,195 | 34.44 / 34.08 | 80.09 / 80.32 |
| side-desktop-off | 99 / 101 | 227,633 / 370,593 | 31.92 / 31.76 | 81.54 / 81.50 |
| side-desktop-on | 111 / 114 | 256,369 / 470,809 | 39.71 / 39.49 | 84.28 / 84.20 |
| side-quest-off | 83 / 85 | 227,617 / 370,577 | 27.00 / 26.80 | 68.38 / 68.57 |
| side-quest-on | 95 / 98 | 256,353 / 470,793 | 30.98 / 30.70 | 68.93 / 69.11 |

### rows that fell (by this script: fewer squares, PASS to FAIL, a lower share as left, a lower mean difference of a stand-in, a lower mean of a still from the measure point)

- desktop | H15-lamplighter, 3 m | 139 by 37.1, strongest twelve 159.9, PASS | 138 by 37.3, strongest twelve 159.8, PASS
- desktop | H16, 6 m | 310 by 23.4, strongest twelve 51.2, PASS | 308 by 22.9, strongest twelve 54.6, PASS
- desktop | H16, 3 m | 516 by 19.3, strongest twelve 31.2, PASS | 512 by 19.3, strongest twelve 31.6, PASS
- quest | H15-lamplighter, 3 m | 175 by 31.7, strongest twelve 159.9, PASS | 166 by 32.7, strongest twelve 159.8, PASS
- quest | H15-listener, 6 m | 20 by 32.4, strongest twelve 44.8, PASS | 18 by 34.8, strongest twelve 44.9, PASS
- quest | H15-listener, 3 m | 174 by 32.5, strongest twelve 83.3, PASS | 172 by 32.8, strongest twelve 83.2, PASS
- quest | H16, 6 m | 256 by 24.9, strongest twelve 58.1, PASS | 224 by 23.6, strongest twelve 62.4, PASS
- quest | H16, 3 m | 426 by 17.2, strongest twelve 30.9, PASS | 425 by 17.1, strongest twelve 30.9, PASS
- quest | hides H16, as left / turned round | 27.12 / 0.01 PASS | 26.94 / 0.01 PASS
- desktop | stand statue | 14.28 / 52.29 / 38.01 / 0.912 | 14.17 / 51.59 / 37.42 / 0.915
- desktop | stand lamplighter | 40.38 / 47.39 / 17.26 / 0.815 | 40.34 / 47.09 / 17.14 / 0.813
- desktop | stand listener | 40.42 / 42.04 / 20.88 / 0.788 | 40.46 / 42.03 / 20.85 / 0.788
- quest | stand statue | 6.93 / 31.24 / 24.34 / 0.910 | 6.86 / 30.76 / 23.93 / 0.917
- quest | stand listener | 41.13 / 38.06 / 25.83 / 0.855 | 41.17 / 38.03 / 25.75 / 0.856
- still | point-desktop-off.png | 17.89 | 17.88
- still | point-desktop-on.png | 26.07 | 26.07

The same rows once more on my first merge, 454462c (with `build` dab7e99; 3:16 to 3:41 PM MT; not run a third time on the tip, see section 6 for what the second merge brought), because `build` brought changes of the night's between my after and the bundle (the dome of the Loading dock, the glass of the fire door leaves):

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after | merge 454462c |
|---|---|---|---|
| desktop H15 Statue, 6 m | 4 by 18.9, FAIL | 4 by 19, FAIL | 4 by 19, FAIL |
| desktop H15 Statue, 3 m | 13 by 22.4, PASS | 13 by 22.4, PASS | 13 by 22.4, PASS |
| desktop H15 Lamplighter, 6 m | 27 by 36, PASS | 27 by 36, PASS | 27 by 36, PASS |
| desktop H15 Lamplighter, 3 m | 139 by 37.1, PASS | 138 by 37.3, PASS | 138 by 37.3, PASS |
| desktop H15 Listener, 6 m | 13 by 39.6, PASS | 14 by 37.7, PASS | 14 by 37.7, PASS |
| desktop H15 Listener, 3 m | 142 by 33.9, PASS | 146 by 33.3, PASS | 146 by 33.3, PASS |
| desktop H16 Statue, 6 m | 310 by 23.4, PASS | 308 by 22.9, PASS | 308 by 22.9, PASS |
| desktop H16 Statue, 3 m | 516 by 19.3, PASS | 512 by 19.3, PASS | 512 by 19.3, PASS |
| desktop H16 Lamplighter, 3 m | 101 by 40.2, PASS | 102 by 39.9, PASS | 102 by 39.9, PASS |
| desktop H16 Listener, 3 m | 147 by 34.9, PASS | 147 by 34.9, PASS | 147 by 34.9, PASS |
| desktop last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |
| quest H15 Statue, 6 m | 4 by 21.9, FAIL | 4 by 22, FAIL | 4 by 22, FAIL |
| quest H15 Statue, 3 m | 13 by 26.1, PASS | 13 by 26.1, PASS | 13 by 26.1, PASS |
| quest H15 Lamplighter, 6 m | 34 by 30.2, PASS | 34 by 30.2, PASS | 34 by 30.2, PASS |
| quest H15 Lamplighter, 3 m | 175 by 31.7, PASS | 166 by 32.7, PASS | 166 by 32.7, PASS |
| quest H15 Listener, 6 m | 20 by 32.4, PASS | 18 by 34.8, PASS | 18 by 34.8, PASS |
| quest H15 Listener, 3 m | 174 by 32.5, PASS | 172 by 32.8, PASS | 172 by 32.8, PASS |
| quest H16 Statue, 6 m | 256 by 24.9, PASS | 224 by 23.6, PASS | 224 by 23.6, PASS |
| quest H16 Statue, 3 m | 426 by 17.2, PASS | 425 by 17.1, PASS | 425 by 17.1, PASS |
| quest H16 Lamplighter, 3 m | 142 by 32.4, PASS | 144 by 32.2, PASS | 144 by 32.2, PASS |
| quest H16 Listener, 3 m | 177 by 33.8, PASS | 177 by 33.8, PASS | 177 by 33.8, PASS |
| quest last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |

### hides: the view from inside as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after | merge 454462c |
|---|---|---|---|
| desktop H15 | 13.72 / 0.01 PASS | 13.81 / 0.01 PASS | 13.81 / 0.01 PASS |
| desktop H16 | 27.46 / 0.01 PASS | 27.47 / 0.01 PASS | 27.47 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H15 | 11.04 / 0.36 PASS | 11.23 / 0.68 PASS | 11.23 / 0.68 PASS |
| quest H16 | 27.12 / 0.01 PASS | 26.94 / 0.01 PASS | 26.94 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

### the three stand-ins at 22.2, 17.05 seen from the measure point (17.8, 1.62, 13.8 looking to 43, 2, 30), flashlight off: figure / behind it / mean difference / share differing by 6 or more (MEASURED)

| row | before | after | merge 454462c |
|---|---|---|---|
| desktop statue | 14.28 / 52.29 / 38.01 / 0.912 | 14.17 / 51.59 / 37.42 / 0.915 | 14.17 / 51.59 / 37.42 / 0.915 |
| desktop lamplighter | 40.38 / 47.39 / 17.26 / 0.815 | 40.34 / 47.09 / 17.14 / 0.813 | 40.34 / 47.09 / 17.14 / 0.813 |
| desktop listener | 40.42 / 42.04 / 20.88 / 0.788 | 40.46 / 42.03 / 20.85 / 0.788 | 40.46 / 42.03 / 20.85 / 0.788 |
| quest statue | 6.93 / 31.24 / 24.34 / 0.910 | 6.86 / 30.76 / 23.93 / 0.917 | 6.86 / 30.76 / 23.93 / 0.917 |
| quest lamplighter | 38.16 / 37.41 / 18.44 / 0.763 | 38.10 / 36.88 / 18.73 / 0.772 | 38.10 / 36.88 / 18.73 / 0.772 |
| quest listener | 41.13 / 38.06 / 25.83 / 0.855 | 41.17 / 38.03 / 25.75 / 0.856 | 41.17 / 38.03 / 25.75 / 0.856 |

### stills from the measure point (1600 by 900): mean luminance / share over 16 in 100 (MEASURED)

| still | before | after | merge 454462c |
|---|---|---|---|
| point-desktop-off | 17.89 / 36.33 | 17.88 / 36.30 | 17.88 / 36.30 |
| point-desktop-on | 26.07 / 46.36 | 26.07 / 46.37 | 26.07 / 46.37 |
| point-quest-off | 15.29 / 29.87 | 15.29 / 29.63 | 15.29 / 29.63 |
| point-quest-on | 20.90 / 41.13 | 20.91 / 41.00 | 20.91 / 41.00 |

### what differs between "after" (6df6df1 with the change, build fa2c1ae) and the merge 454462c (build dab7e99), by this script

- nothing: every row of these four tables is the same

By your rule of mail 260, point 4: no row went from PASS to FAIL, no FAIL row got worse, no PASS row fell by more than a quarter of its before. Two things said so that nothing is left out: (1) H15 Statue at 6 m is the FAIL you recorded in mail 247, 4 squares before and after, not worse. (2) One PASS row stands under 24 squares after a fall: Quest setting, H15, the Listener at 6 m, 20 squares by 32.4 -> 18 by 34.8 (fewer squares, each stronger; its bar is 12). It was among the moved rows of my line rooms-c-28m, which you accepted in mail 260, point 3, in the same mail that set the rule, and it stands the same on the merge, so I did not stop on it a second time; it is in section 9 in case you read point 4 (c) otherwise. The hold of mail 200 on H16 at 6 m: Quest setting 224 by 23.6 and desktop 308 by 22.9 on the merge, the new before as you set it, not lower.

## 6. The six checks

ON WHICH TREE EACH CHECK RAN (MEASURED). All six ran on 454462c, my first merge (with `build` dab7e99), 2:36 to 3:16 PM MT; they are the list below. When I fetched right before the cut, at 3:44 PM MT, `build` stood at e9e1af7, so I merged once more (2f592a2, the tip of this bundle). Between 454462c and 2f592a2 these differ and nothing else (MEASURED, `git diff --name-only`): files under `kit/`, `references/`, `deliver/` and `out/` (among them `out/play.json`), `tools/play-eye.py` and `tools/play-leaves.mjs` (the kind leaves of the hand-play check). No file under `src/`, `public/`, `data/`, `config/` or `pipeline/`, and no `package.json`. On 2f592a2, the tree clean, I ran the first three again, 3:44:52 to 3:47:48 PM MT:
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s; the same five hashes (4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e).
- `npm run smoke`: last line "SMOKE PASS", exit 0, 117 s.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its one FAIL line "FAIL  branch  on team/rooms-c"; approved pictures 23 of 23 hashes match; 2418 tracked files, none over 50 MB.
The three long ones (measure, the start, the feed) and the rows of section 5 were NOT run again on 2f592a2: by the list above nothing they draw from differs. Say if you want them run on the tip itself; that is 37 minutes for the three and 27 for the rows.

ALL SIX RAN ON 454462c (the merged tree of rooms-c-28c, on `build` dab7e99), one run each, 2:36:01 PM MT to 3:16:09 PM MT, Dec 14. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 2:36:58 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 126 s, ended 2:39:04 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2387 tracked files, none over 50 MB; no keys or handles in the repo; free disk  9.4 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run of the same six on 1349e23 (rooms-c-28b as checked, on `build` 88e4839, 12:19 to 12:58 PM MT today). THE BASE IS NOT THE SAME: what differs holds this bundle (the scan on the dais, the bar stand-in gone) and everything that came to `build` between 88e4839 and dab7e99 (among it the dome of the Loading dock and the glass of the fire door leaves, by the night builder). For the hall alone, with nothing else changed, see the before and after of section 5:
- `npm run measure`: last line "wrote out/measure.json", exit 0, 700 s, ended 2:50:46 PM MT; 46 rows, every row "under". Set against the run on 1349e23: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: antiq desktop: triangles 72696 -> 70328, calls 52 -> 55, trianglesWhole 895350 -> 966890, shadowTriangles 34056 -> 32840, shadowCalls 10 -> 11, programs 44 -> 45, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; armour desktop: triangles 335712 -> 486924, calls 89 -> 94, trianglesWhole 895350 -> 966890, shadowTriangles 95938 -> 171512, shadowCalls 17 -> 19, programs 56 -> 58, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 427.8, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 118 -> 122, vertexMB 38.7 -> 42.2; corridor desktop: triangles 102566 -> 253778, calls 89 -> 94, trianglesWhole 895350 -> 966890, shadowTriangles 47514 -> 123088, shadowCalls 19 -> 21, programs 51 -> 53, textures 69 -> 70, texturesCounted 67 -> 68, textureMB 411.4 -> 411.7, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; court-arch desktop: triangles 830182 -> 831394, calls 83 -> 86, trianglesWhole 895350 -> 966890, shadowTriangles 151491 -> 152065, shadowCalls 19 -> 20, programs 53 -> 54, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 124 -> 128, vertexMB 38.7 -> 42.2; court-nw desktop: triangles 845942 -> 847154, calls 98 -> 101, trianglesWhole 895350 -> 966890, shadowTriangles 155351 -> 155925, shadowCalls 23 -> 24, programs 54 -> 55, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 124 -> 128, vertexMB 38.7 -> 42.2; court-se desktop: triangles 825292 -> 830024, calls 85 -> 88, trianglesWhole 895350 -> 966890, shadowTriangles 142691 -> 146785, shadowCalls 19 -> 20, programs 53 -> 54, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 124 -> 128, vertexMB 38.7 -> 42.2; court-west desktop: triangles 854746 -> 1005958, calls 109 -> 114, trianglesWhole 895350 -> 966890, shadowTriangles 159689 -> 235263, shadowCalls 25 -> 27, programs 54 -> 56, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 427.8, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 124 -> 128, vertexMB 38.7 -> 42.2; dock desktop: triangles 49382 -> 54270, calls 47 -> 51, trianglesWhole 895350 -> 966890, shadowTriangles 22620 -> 24924, shadowCalls 9 -> 10, programs 44 -> 46, textures 68 -> 69, texturesCounted 66 -> 67, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; hall-air desktop: triangles 376408 -> 527620, calls 83 -> 88, trianglesWhole 895350 -> 966890, shadowTriangles 65368 -> 140942, shadowCalls 15 -> 17, programs 52 -> 54, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 427.8, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 114 -> 118, vertexMB 38.7 -> 42.2; hall-arch desktop: triangles 83210 -> 232632, calls 63 -> 68, trianglesWhole 895350 -> 966890, shadowTriangles 33070 -> 106854, shadowCalls 11 -> 13, programs 46 -> 48, textures 68 -> 69, texturesCounted 66 -> 67, textureMB 411.4 -> 411.6, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; hall-corner desktop: triangles 92864 -> 244076, calls 64 -> 69, trianglesWhole 895350 -> 966890, shadowTriangles 43824 -> 119398, shadowCalls 12 -> 14, programs 46 -> 48, textures 69 -> 70, texturesCounted 67 -> 68, textureMB 411.4 -> 411.7, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; line-court desktop: triangles 379696 -> 527328, calls 87 -> 92, trianglesWhole 895350 -> 966890, shadowTriangles 62704 -> 136488, shadowCalls 13 -> 15, programs 53 -> 55, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 427.8, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 119 -> 123, vertexMB 38.7 -> 42.2; line-galleries desktop: triangles 365981 -> 517193, calls 87 -> 92, trianglesWhole 895350 -> 966890, shadowTriangles 62274 -> 137848, shadowCalls 14 -> 16, programs 55 -> 57, textures 72 -> 73, texturesCounted 70 -> 71, textureMB 427.4 -> 427.7, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 118 -> 122, vertexMB 38.7 -> 42.2; line-north desktop: triangles 86804 -> 234436, calls 74 -> 79, trianglesWhole 895350 -> 966890, shadowTriangles 33080 -> 106864, shadowCalls 12 -> 14, programs 48 -> 50, textures 69 -> 70, texturesCounted 67 -> 68, textureMB 411.4 -> 411.7, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 109 -> 113, vertexMB 38.7 -> 42.2; lobby desktop: triangles 509124 -> 506756, calls 87 -> 90, trianglesWhole 895350 -> 966890, shadowTriangles 116851 -> 115635, shadowCalls 19 -> 20, programs 54 -> 55, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 120 -> 124, vertexMB 38.7 -> 42.2; office desktop: triangles 86006 -> 87158, calls 59 -> 62, trianglesWhole 895350 -> 966890, shadowTriangles 42766 -> 45070, shadowCalls 8 -> 9, programs 43 -> 44, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 107 -> 111, vertexMB 38.7 -> 42.2; paintings desktop: triangles 207734 -> 355366, calls 78 -> 83, trianglesWhole 895350 -> 966890, shadowTriangles 59902 -> 133686, shadowCalls 12 -> 14, programs 49 -> 51, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 427.8, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 112 -> 116, vertexMB 38.7 -> 42.2; plant desktop: triangles 67316 -> 64948, calls 60 -> 63, trianglesWhole 895350 -> 966890, shadowTriangles 31048 -> 29832, shadowCalls 12 -> 13, programs 50 -> 51, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; rest desktop: triangles 232598 -> 233750, calls 67 -> 70, trianglesWhole 895350 -> 966890, shadowTriangles 22000 -> 24304, shadowCalls 8 -> 9, programs 48 -> 49, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 112 -> 116, vertexMB 38.7 -> 42.2; staff desktop: triangles 69946 -> 67578, calls 55 -> 58, trianglesWhole 895350 -> 966890, shadowTriangles 32864 -> 31648, shadowCalls 11 -> 12, programs 45 -> 46, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; start desktop: triangles 743080 -> 744232, calls 74 -> 77, trianglesWhole 895350 -> 966890, shadowTriangles 127197 -> 129501, shadowCalls 16 -> 17, programs 49 -> 50, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 118 -> 122, vertexMB 38.7 -> 42.2; storage desktop: triangles 77730 -> 75362, calls 69 -> 72, trianglesWhole 895350 -> 966890, shadowTriangles 36400 -> 35184, shadowCalls 16 -> 17, programs 50 -> 51, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; workshop desktop: triangles 71172 -> 68804, calls 60 -> 63, trianglesWhole 895350 -> 966890, shadowTriangles 33342 -> 32126, shadowCalls 12 -> 13, programs 48 -> 49, texturesWhole 77 -> 78, textureWholeMB 435.9 -> 436.2, geometries 106 -> 110, vertexMB 38.7 -> 42.2; antiq quest: triangles 72680 -> 70312, calls 36 -> 39, trianglesWhole 285353 -> 356893, shadowTriangles 34056 -> 32840, shadowCalls 10 -> 11, programs 40 -> 41, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 111304 -> 107784, frameCalls 62 -> 67; armour quest: triangles 199696 -> 350908, calls 73 -> 78, trianglesWhole 285353 -> 356893, shadowTriangles 95938 -> 171512, shadowCalls 17 -> 19, programs 52 -> 54, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.3, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 303454 -> 530304, frameCalls 129 -> 137; corridor quest: triangles 102550 -> 253762, calls 73 -> 78, trianglesWhole 285353 -> 356893, shadowTriangles 47514 -> 123088, shadowCalls 19 -> 21, programs 47 -> 49, textures 52 -> 53, texturesCounted 50 -> 51, textureMB 219.9 -> 220.2, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 157586 -> 384436, frameCalls 127 -> 135; court-arch quest: triangles 311664 -> 312876, calls 67 -> 70, trianglesWhole 285353 -> 356893, shadowTriangles 151491 -> 152065, shadowCalls 19 -> 20, programs 49 -> 50, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 471837 -> 473687, frameCalls 115 -> 120; court-nw quest: triangles 327424 -> 328636, calls 82 -> 85, trianglesWhole 285353 -> 356893, shadowTriangles 155351 -> 155925, shadowCalls 23 -> 24, programs 50 -> 51, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 499497 -> 501347, frameCalls 141 -> 146; court-se quest: triangles 306774 -> 311506, calls 69 -> 72, trianglesWhole 285353 -> 356893, shadowTriangles 142691 -> 146785, shadowCalls 19 -> 20, programs 49 -> 50, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 470857 -> 476227, frameCalls 119 -> 124; court-west quest: triangles 336228 -> 487440, calls 93 -> 98, trianglesWhole 285353 -> 356893, shadowTriangles 159689 -> 235263, shadowCalls 25 -> 27, programs 50 -> 52, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.3, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 512767 -> 739617, frameCalls 161 -> 169; dock quest: triangles 49366 -> 54254, calls 31 -> 35, trianglesWhole 285353 -> 356893, shadowTriangles 22620 -> 24924, shadowCalls 9 -> 10, programs 40 -> 42, textures 51 -> 52, texturesCounted 49 -> 50, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 76112 -> 83584, frameCalls 53 -> 60; hall-air quest: triangles 172392 -> 323604, calls 67 -> 72, trianglesWhole 285353 -> 356893, shadowTriangles 65368 -> 140942, shadowCalls 15 -> 17, programs 48 -> 50, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.3, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 110 -> 114, vertexMB 14.3 -> 17.8, frameTriangles 279416 -> 506266, frameCalls 119 -> 127; hall-arch quest: triangles 83194 -> 232616, calls 47 -> 52, trianglesWhole 285353 -> 356893, shadowTriangles 33070 -> 106854, shadowCalls 11 -> 13, programs 42 -> 44, textures 51 -> 52, texturesCounted 49 -> 50, textureMB 219.9 -> 220.2, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 133318 -> 358378, frameCalls 83 -> 91; hall-corner quest: triangles 92848 -> 244060, calls 48 -> 53, trianglesWhole 285353 -> 356893, shadowTriangles 43824 -> 119398, shadowCalls 12 -> 14, programs 42 -> 44, textures 52 -> 53, texturesCounted 50 -> 51, textureMB 219.9 -> 220.2, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 141872 -> 368722, frameCalls 84 -> 92; line-court quest: triangles 175680 -> 323312, calls 71 -> 76, trianglesWhole 285353 -> 356893, shadowTriangles 62704 -> 136488, shadowCalls 13 -> 15, programs 49 -> 51, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.3, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 288656 -> 510136, frameCalls 129 -> 137; line-galleries quest: triangles 161963 -> 313175, calls 71 -> 76, trianglesWhole 285353 -> 356893, shadowTriangles 62274 -> 137848, shadowCalls 14 -> 16, programs 51 -> 53, textures 55 -> 56, texturesCounted 53 -> 54, textureMB 235.9 -> 236.2, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 114 -> 118, vertexMB 14.3 -> 17.8, frameTriangles 261652 -> 488502, frameCalls 128 -> 136; line-north quest: triangles 86788 -> 234420, calls 58 -> 63, trianglesWhole 285353 -> 356893, shadowTriangles 33080 -> 106864, shadowCalls 12 -> 14, programs 44 -> 46, textures 52 -> 53, texturesCounted 50 -> 51, textureMB 219.9 -> 220.2, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 108 -> 112, vertexMB 14.3 -> 17.8, frameTriangles 140496 -> 361976, frameCalls 104 -> 112; lobby quest: triangles 237106 -> 234738, calls 71 -> 74, trianglesWhole 285353 -> 356893, shadowTriangles 116851 -> 115635, shadowCalls 19 -> 20, programs 50 -> 51, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 115 -> 119, vertexMB 14.3 -> 17.8, frameTriangles 357361 -> 353841, frameCalls 123 -> 128; office quest: triangles 85990 -> 87142, calls 43 -> 46, trianglesWhole 285353 -> 356893, shadowTriangles 42766 -> 45070, shadowCalls 8 -> 9, programs 39 -> 40, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 106 -> 110, vertexMB 14.3 -> 17.8, frameCalls 78 -> 83; paintings quest: triangles 139718 -> 287350, calls 62 -> 67, trianglesWhole 285353 -> 356893, shadowTriangles 59902 -> 133686, shadowCalls 12 -> 14, programs 45 -> 47, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.3, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 110 -> 114, vertexMB 14.3 -> 17.8, frameTriangles 219534 -> 441014, frameCalls 112 -> 120; plant quest: triangles 67300 -> 64932, calls 44 -> 47, trianglesWhole 285353 -> 356893, shadowTriangles 31048 -> 29832, shadowCalls 12 -> 13, programs 46 -> 47, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 103552 -> 100032, frameCalls 76 -> 81; rest quest: triangles 96582 -> 97734, calls 51 -> 54, trianglesWhole 285353 -> 356893, shadowTriangles 22000 -> 24304, shadowCalls 8 -> 9, programs 44 -> 45, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 109 -> 113, vertexMB 14.3 -> 17.8, frameCalls 94 -> 99; staff quest: triangles 69930 -> 67562, calls 39 -> 42, trianglesWhole 285353 -> 356893, shadowTriangles 32864 -> 31648, shadowCalls 11 -> 12, programs 41 -> 42, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 106996 -> 103476, frameCalls 67 -> 72; start quest: triangles 267062 -> 268214, calls 58 -> 61, trianglesWhole 285353 -> 356893, shadowTriangles 127197 -> 129501, shadowCalls 16 -> 17, programs 45 -> 46, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 110 -> 114, vertexMB 14.3 -> 17.8, frameCalls 100 -> 105; storage quest: triangles 77714 -> 75346, calls 53 -> 56, trianglesWhole 285353 -> 356893, shadowTriangles 36400 -> 35184, shadowCalls 16 -> 17, programs 46 -> 47, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 119028 -> 115508, frameCalls 90 -> 95; workshop quest: triangles 71156 -> 68788, calls 44 -> 47, trianglesWhole 285353 -> 356893, shadowTriangles 33342 -> 32126, shadowCalls 12 -> 13, programs 44 -> 45, texturesWhole 59 -> 60, textureWholeMB 244.4 -> 244.7, geometries 105 -> 109, vertexMB 14.3 -> 17.8, frameTriangles 108970 -> 105450, frameCalls 76 -> 81.
  `hall-arch`, Quest setting: calls 47 -> 52, of them shadow 11 -> 13, the frame of two eyes 83 -> 91 calls (budget 200) and 133,318 -> 358,378 triangles, triangles of one eye 83,194 -> 232,616, programs 42 -> 44, textures 51 -> 52: "under".
  `hall-corner`, Quest setting: calls 48 -> 53, of them shadow 12 -> 14, the frame of two eyes 84 -> 92 calls (budget 200) and 141,872 -> 368,722 triangles, triangles of one eye 92,848 -> 244,060, programs 42 -> 44, textures 52 -> 53: "under".
  `hall-air`, Quest setting: calls 67 -> 72, of them shadow 15 -> 17, the frame of two eyes 119 -> 127 calls (budget 200) and 279,416 -> 506,266 triangles, triangles of one eye 172,392 -> 323,604, programs 48 -> 50, textures 56 -> 57: "under".
  `hall-arch`, desktop: calls 63 -> 68, of them shadow 11 -> 13, triangles of one eye 83,210 -> 232,632, programs 46 -> 48, textures 68 -> 69: "under".
  `hall-corner`, desktop: calls 64 -> 69, of them shadow 12 -> 14, triangles of one eye 92,864 -> 244,076, programs 46 -> 48, textures 69 -> 70: "under".
  `hall-air`, desktop: calls 83 -> 88, of them shadow 15 -> 17, triangles of one eye 376,408 -> 527,620, programs 52 -> 54, textures 73 -> 74: "under".
  The highest frame of two eyes on the Quest setting in these rows: 169 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 633 s, ended 3:01:19 PM MT. In brackets the run on 1349e23. Quest setting: programs at ready and at dawn 377 and 377 (369 and 369), geometries at ready and at dawn 165 and 165 (164 and 164), textures 59 (58), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of 1349e23 (['5f83ec2b6291c80e', '15599ae5862c2bb4'] against ['a09cf872be216c80', 'cef5b449469c4c0f']), errors 0, the loading step 56,898 ms (54,448), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 218 and 218 (214 and 214), geometries at ready and at dawn 174 and 174 (173 and 173), textures 76 (75), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of 1349e23 (['6ec9141b11daf390', '6210dd1c48158bac'] against ['b93405918e39b2a7', 'faf6c88adae3fb17']), errors 0, the loading step 37,732 ms (37,199), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". The tool's own word on its two rows: Quest setting ok, desktop ok.
- `npm run feed`: last line "FEED PASS", exit 0, 890 s, ended 3:16:09 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 73.7 and 99.4 (NOT the same picture: 73.7 and 99.4); 2 Great Hall 34.2 and 88.8 (NOT the same picture: 34.7 and 89.3); 3 Armour hall 80.6 and 96.5 (NOT the same picture: 78.8 and 96.3); 4 Sculpture court 48.1 and 95.1 (NOT the same picture: 48.1 and 95.1); 5 Antiquities 46.4 and 91 (NOT the same picture: 46.4 and 91); 6 Paintings 54.8 and 94.7 (NOT the same picture: 54.8 and 94.7); 7 Service corridor 63.8 and 99.8 (NOT the same picture: 63.5 and 99.8); 8 Storage 76.1 and 99.9; 9 Loading dock 72.8 and 99.4 (NOT the same picture: 72.9 and 99.4). NOT ALL THE SAME PICTURES AS ON 1349e23.
  The nine pictures set pixel on pixel against the run on 1349e23 (luminance, a sum of my own): camera 1: 901 differ, 410 by more than 2, the most 9.8; camera 2: 50799 differ, 9532 by more than 2, the most 91.3; camera 3: 56347 differ, 39694 by more than 2, the most 147.0; camera 4: 19 differ, 0 by more than 2, the most 0.7; camera 5: 456 differ, 166 by more than 2, the most 21.9; camera 6: 100 differ, 13 by more than 2, the most 4.9; camera 7: 27992 differ, 1366 by more than 2, the most 95.4; camera 8: 0 differ, 0 by more than 2, the most 0.0; camera 9: 482 differ, 80 by more than 2, the most 87.4.

## 7. REQUEST lines

REQUEST 1 (the Play settings builder or the creature builder, as you rule): a line `mammoth` in `data/light.json` that points at the Play piece `statues/mammoth_play.glb` (12,000 triangles, 623,516 bytes, sha256 b142f421fad5d4b4fea6b054f5dc6c0a9bc9d99637561d0c154a6b4ee145e7c7; on build). Today there is none, so the Quest setting draws the Film piece of 75,000 triangles, in the view and in the shadow map (STATED by `src/world/props.js`, lines 137 and 138: `lightCopies` takes the copy only where `data/light.json` has a line; MEASURED: at each of the hall's three measure points the triangles of one eye rise by the same 142,960 on the Quest setting and on desktop = 71,480 in the view and 71,480 in the shadow map, which is 75,000 less the stand-in's 3,520, twice). Every row is still `under`: the highest frame on the Quest setting among the hall's three points is hall-air with 506,266 of 1,300,000 triangles and 127 of 200 calls. The scan is counted outside the hall as well, wherever the hall is drawn: MEASURED in the check of section 6, set against my run on 1349e23 (NOT the same base, so the step holds the night's changes too), the triangles of one eye rise by 147,632 to 151,212 at ten points on both settings (armour, corridor, court-west, hall-air, hall-arch, hall-corner, line-court, line-galleries, line-north, paintings) and by 4,888 at most at the other thirteen. The highest frame of all on the Quest setting is court-west: 512,767 -> 739,617 of 1,300,000 triangles and 161 -> 169 of 200 calls, `under`. A TRIAL IN MY CLONE ONLY, not committed and put back: with a line `mammoth` in `data/light.json` that names `statues/mammoth_play.glb`, MEASURED on my first merge 454462c, 3:41 to 3:43 PM MT (the numbers with the stand-in are those of 6df6df1 on build fa2c1ae, the before of section 5): Quest setting hall-arch: triangles of one eye 89,656 with the stand-in, 232,616 with the scan as sent, 106,616 with the line (the frame 143,938, 358,378 and 169,378), `under`; Quest setting hall-corner: triangles of one eye 101,100 with the stand-in, 244,060 with the scan as sent, 118,060 with the line (the frame 154,282, 368,722 and 179,722), `under`; Quest setting hall-air: triangles of one eye 180,644 with the stand-in, 323,604 with the scan as sent, 197,604 with the line (the frame 291,826, 506,266 and 317,266), `under`; desktop hall-arch: triangles of one eye 89,672 with the stand-in, 232,632 with the scan as sent, 169,632 with the line, `under`; desktop hall-corner: triangles of one eye 101,116 with the stand-in, 244,076 with the scan as sent, 181,076 with the line, `under`; desktop hall-air: triangles of one eye 384,660 with the stand-in, 527,620 with the scan as sent, 464,620 with the line, `under`. Four stills of the dais with that line (Quest setting and desktop, flashlight off and on): errors none; I looked at them: at 480 wide the Play piece reads as the same mammoth skeleton, in the same place, as the Film piece; at full size its ribs are coarser (they run together into broader bands, fewer gaps between them) and the outline of skull, tusks and legs is the same; brightened four times nothing else differs. Set pixel on pixel against the after stills of the same eye (luminance, differing by more than 6 of 255): Quest setting 11,991 pixels with the flashlight off and 18,842 with it on, all inside the box of the mammoth (x 610 to 1064, y 269 to 615 of 1600 by 900); desktop 332 and 836, in its shadow and on its bones; mean luminance of the whole still 30.50 -> 30.51 (Quest setting, off), 34.08 -> 34.02 (Quest setting, on), 33.49 -> 33.49 and 40.81 -> 40.81 (desktop). So with the line the Quest setting comes to 16,960 triangles of one eye over the stand-in at each of the three points, not 142,960 (MEASURED). The desktop falls by 63,000 with the line as well; STATED by `src/world/props.js`, lines 129 to 138: where a light copy exists the desktop draws its shadow maps from the copy (12,000 in place of 75,000). The trial stills are in my clone (`out/work/r295/trial`), not among the four pictures. `data/light.json` is not mine and I did not commit a line. One more thing for whoever writes it: a bare run of `pipeline/blender/lightcopy.py` (no `--ids`) takes every entry of `data/statues.json` (its line 21, `sorted(FULL)`), so it would now thin the mammoth as well, to 0.15 of 75,000 = 11,250, into `light/statues/mammoth.glb`, beside the Play piece that exists.

REQUEST 2 (a ruling, nothing to build by me): the scan is loaded only on a setting that draws the Great Hall as built. `src/main.js` line 69 keeps a scan only where every room of its places is among the rooms drawn as built, and `roomsOf` (`src/world/rooms.js` line 70) leaves a rough room out on the Film setting. The hall is rough, so the Film setting shows the grey box's dais with nothing on it (MEASURED: picture 4, right). That is the rule as built and as it serves the court; I only say it so that nobody looks for the mammoth in a Film picture before the hall is finished.

REQUEST 3 (a note, nothing asked unless you want it): `pipeline/blender/rooms/README.md`, line 16, and `pipeline/blender/room.py`, line 77, still give `'skeleton': 'stand-in'` as the example of an OWN line. Neither file is mine. The example is no longer true of `hall.py`.

Nothing else is needed outside my files for the scan to show in a second room (your mail 235): the entry alone does it. MEASURED by the pictures on desktop and on the Quest setting; STATED by reading for the rest:
- `src/world/visible.js`: a prop that `data/visible.json` does not name goes with its room, so the scan is hidden and shown with the hall without a new run of `pipeline/visible.mjs`. A unit of its own is possible later (26 of 32 bits are taken).
- The grey box, the night's things and the stand-in check need no change: `dais` is no code of a night's thing, and the entry's `stand_ins` is empty.

## 8. Pictures (JPG q88, 1600 wide; four)

1. `rooms-c-28c-1-dais-side-desktop-flashlight-before-after.jpg`: the dais from the south (eye 30.0, 1.62, 27.6), desktop, flashlight on; left before, right after.
2. `rooms-c-28c-2-dais-quest-dark-before-after.jpg`: the dais from the south-east (eye 33.6, 1.62, 26.4), Quest setting, flashlight off, as taken; left before, right after.
3. `rooms-c-28c-3-dais-quest-dark-before-after-x4.jpg`: the same, BRIGHTENED FOUR TIMES.
4. `rooms-c-28c-4-scan-full-size-and-film-setting.jpg`: left, a part at full size of the still from the east (eye 36.9, 1.62, 22.9), desktop, flashlight on; right, the eye of picture 2 on the Film setting, flashlight on, the whole still made smaller: the grey box, no scan.

Mean luminance of the stills, before and after: picture 1's still 39.71 and 39.49; picture 2's 30.62 and 30.50; the still of picture 4, left: 45.41 before and 45.10 after (MEASURED).

Every still of the dais I took, before and after, is in my clone (`out/work/r295/before/stills`, `out/work/r295/after/stills`: three eyes, both settings, flashlight on and off); none is held back because of how it looks, four is the most a mail takes. Say if you want the others.

## 9. What needs a ruling

1. REQUEST 1: who writes the line in `data/light.json`.
2. Only if you read mail 260, point 4 (c), otherwise than I did: the Quest setting's H15 row of the Listener at 6 m (20 squares by 32.4 -> 18 by 34.8, PASS, under 24 squares after a fall), listed in rooms-c-28m and accepted there; section 5.
3. Nothing else. The two H16 rows are ruled (mail 260).

## 10. Next

R300, the lever of J1 in the Plant room, as a bundle of its own (your mails 251 and 255); then rooms-c-29, -30, -31; after -30 and -31 the H15 rows once more (mail 247, point 3).

