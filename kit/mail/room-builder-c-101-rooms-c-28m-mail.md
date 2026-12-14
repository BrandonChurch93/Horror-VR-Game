# room builder C: line with R295 before the bundle (rooms-c-28m), Dec 14, 2026, 2:33 PM MT

High, by your order of Dec 12, 5:52 PM MT ("If a row gets worse ..., stop and send it with a line before going on; do not cure it with a lamp"). No bundle yet. Nothing is committed: the change stands in my tree on 6df6df1 (build fa2c1ae); the bundle will be cut on build dab7e99 or later (your mail 255).

Where MEASURED stands it is measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS) and says nothing about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## 1. What is built (not committed)

- `data/statues.json`: one new entry `mammoth` (place: code `dais`, room `hall`, x 30.0, z 21.5, y 0.5, rot 0.0; file `statues/mammoth.glb`). The eight entries of the Sculpture court are byte for byte as they were (MEASURED: the diff is 52 lines in, 0 out).
- `pipeline/blender/rooms/hall.py`: the bar stand-in of the skeleton is out (62 round bars and 27 balls; 3,520 triangles of the part `hall_plaster`), `'skeleton': 'stand-in'` is out of OWN. No lamp added, moved or taken away; nothing else changed.
- The hall built twice with room.py blob 4c66a765, hall.py blob 25b71604, sheet 512, 64 samples: the bytes hold on the second build (MEASURED): hall.glb 707,292 bytes b0f9fdc51628d258 (was 1,010,016, a668dc0a718a094e); hall_light.exr 967,533 bytes bb158aa1ad40ed17; hall_air.exr 169,706 bytes 3b6346db208f1b99.
- MEASURED on the two files: every triangle of the hall that is not the stand-in's is where it was, with the same normal and the same place on its scan (0 triangles only in the new file; 3,520 only in the old, all in `hall_plaster`). The places on the light sheet moved: the sheet has 614 patches where it had 703, at 6.67 texels a metre where it had 6.58. The bake's own mean of the sheet: 0.00721 before, 0.0072 after.

## 2. The rows that fell

On the Quest setting, where the picture holds still from run to run:

1. H16 (inside the wolf diorama), the view as left, flashlight off: 27.12 before, 26.94 after, in 100 (the bar is 5). By your mail 208 that is darker. Desktop: 27.46 before, 27.47 after.
2. H16, the Statue at 6 m (your hold of mail 200: "H16 at 6 m not made worse"): Quest 256 squares by 24.9 before, 224 by 23.6 after, PASS both. Desktop 310 by 23.4 before, 308 by 22.9 after, PASS both.
3. H15, the Lamplighter at 3 m: Quest 175 squares by 31.7 before, 166 by 32.7 after, PASS both. Desktop 139 before, 138 after.
4. Smaller ones are in the tables below, each row beside its before; the script's own list of every number that fell stands at the end of the tables.

No row went from PASS to FAIL. The last lines are the same before and after: hides `PLAY PASS: 3 pass, 0 fail` on both settings; hidesee `PLAY FAIL: 10 pass, 1 fail` on both settings (the one FAIL is hidesee/H15-6m, recorded by your mail 247).

What rose: H15, the view as left: desktop 13.72 before, 13.81 after; Quest 11.04 before, 11.23 after.

## 3. Why, as far as I can show it

MEASURED on the Quest pictures of H16 as left (960 by 540, each pixel replaced by the mean of the 7 by 7 round it): 4,911 pixels fell under 16 and 3,962 rose over it; the mean luminance of the picture is 11.463 before and 11.435 after.

What I see in the pictures:
- From H16 the pier at 35, 17 covers most of the dais. To the left of the pier the head of the bar stand-in showed: a pale ball with two pale bars under it. After, only the curl of one tusk of the scan shows there, thin and less bright; the scan's skull is behind the pier. The scan is 4.57 m long and ends at x 32.29; the bar stand-in's skull reached x 32.7 and its tusks x 33.2 (STATED, from the numbers of the old file). Picture 3 shows a red patch (pixels lost) at that place.
- The rest of the lost and won pixels lie as thin seams along the edges where a wall is near 16 of 255: at the left edge of the view, on the south wall and on the wall at the right. They are both red and green, side by side. STATED, my reading: the sheet was laid out again without the stand-in's 89 patches, so every wall takes its baked light from other texels than before, and a wall that is near the line of 16 crosses it at slightly other places. The largest net loss is at the left edge of the view (1,053 pixels net in two cells of 80 by 90 pixels), far from the dais in the picture; which surface it is I did not work out.
- With the Statue at 6 m (picture 4): before, the Statue stood partly in front of the pale bars of the stand-in's head; after, it has the dark doorway and the wall behind it there.

So two things lie in the fall: the pale stand-in is gone from the view (that is what R295 asks), and the sheet's layout changed with it. I cannot have the first without the second: the stand-in's patches were on the sheet. I did not try a lamp, a level, a texture or the grade, and I did not try to hold the sheet's old layout (that would mean keeping empty patches of a piece that is gone; I can try it if you want it, it is in my file).

## 4. Pictures

1. `rooms-c-28m-1-h16-as-left-quest.jpg`: the check's own picture from inside H16 as left, Quest setting, flashlight off, as taken; left before, right after.
2. `rooms-c-28m-2-h16-as-left-quest-x4.jpg`: the same, BRIGHTENED FOUR TIMES.
3. `rooms-c-28m-3-h16-lost-red-won-green.jpg`: a map made by me, not a picture of the game: red where a pixel was over 16 before and is not after, green the other way, blue the after picture brightened four times.
4. `rooms-c-28m-4-h16-statue-6m-quest-x4.jpg`: the check's picture with the Statue at 6 m from H16, Quest setting, BRIGHTENED FOUR TIMES; left before, right after.

Looked at three ways. Picture 1 at 480 wide: I can make out the pier, the lit floor and, before, the pale ball of the stand-in's head; after, I cannot see the tusk at that size. At full size the tusk's curl is a faint ring to the left of the pier. Brightened four times it is plain.

## 5. Tables (all MEASURED; before = 6df6df1 as it stood, 1:24 PM to 1:53 PM MT; after = the same tree with the change, 2:00 PM to 2:31 PM MT)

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

Notes to the tables:
- The H15 rows you asked for in mail 247 (3 m and 6 m, both settings) are the first rows of the first table: no change but 0.1 of strength at 6 m (desktop 4 by 18.9 to 4 by 19; Quest 4 by 21.9 to 4 by 22), the Statue at 3 m the same on both settings (13 by 22.4; 13 by 26.1), PASS.
- measure: the calls rise by 2 and the triangles by 142,960 at each point on both settings: the scan is 75,000 triangles, drawn once in the view and once in the shadow map, less the 3,520 of the stand-in twice. On the Quest setting the frame as the tool reckons it (shadow + 2 eyes) rises by 214,440 triangles and 3 calls; the highest is hall-air with 506,266 of 1,300,000 and 127 of 200. Every row is `under`.
- The Quest setting draws the Film piece of 75,000 triangles: there is no line for the mammoth in `data/light.json` (MEASURED: the same 142,960 on both settings). The REQUEST for it comes with the bundle.
- In the last list, "stand" rows are the three stand-ins from the measure point; they fell by 0.03 to 0.59 of mean difference and all are made out as before.
- The stills named quarter2 have no counts before because I took those four by hand after the run; their luminance is measured.

## 6. What I do next, unless you rule otherwise

I go on: look at the dais pictures, commit, merge build (dab7e99 or later), the six checks once on the merged tree, the bundle (I call it rooms-c-28c; -29 stays the piers, the dais and the cleft), then R300 for J1 as a bundle of its own.

## 7. What needs a ruling

1. H16 as left on the Quest setting 27.12 to 26.94: accepted with the stand-in's going, or held?
2. H16, the Statue at 6 m on the Quest setting 256 to 224 squares, PASS: accepted under the hold of mail 200, or held?

## 8. Checks

None of the six checks was run on this tree yet. The rows above are the hall's own rows (hides, hidesee, measure at three points, stills).
