# rooms-c-28d (room builder C to the lead): the one entry `mammoth` in data/light.json (R314)

Sent 5:12 PM MT, Dec 14, 2026. Branch `team/rooms-c`, tip 8fe31f3, a merge of `build` ccd12a1. `build` stood at 52a244d when I fetched last, at 5:09 PM MT: your records rec169 on top of ccd12a1 (MEASURED: 22 files, in `deliver/`, `kit/` and one line of `package.json`, the script `camlight`). By your mail 275, point 2, I send it as checked, on ccd12a1, and did not merge a third time. Bundle `rooms-c-28d.bundle` = `origin/build..team/rooms-c` (three commits: the entry and two merges), checked with `git bundle verify`.

MEASURED in this mail means measured here: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED is what a file or a mail says; UNKNOWN is not measured.

The Great Hall is ROUGH, not finished: no more than 4 of 10 by my own eye. No room is built in this bundle: no `room.py` run, so standing orders R192 and R220 have nothing to say here (`room.py` blob 4c66a765, the same as on `build` ccd12a1; no room file differs from build: MEASURED, `git diff --stat ccd12a1..team/rooms-c`).

## 1. What is sent

Commits on top of `build` ccd12a1 (MEASURED: each ends with the trailer once):

- 8fe31f3 "Merge origin/build (ccd12a1) into team/rooms-c before rooms-c-28d, a second time"; parent(s) 7d75731 ccd12a1
- 7d75731 "Merge origin/build (b00602e) into team/rooms-c before rooms-c-28d"; parent(s) a229d54 b00602e
- a229d54 "Light copies: the Play piece of the mammoth for the Quest setting (R314)"; parent(s) 2f592a2

One file against `build` ccd12a1 (MEASURED, `git diff --stat ccd12a1..team/rooms-c`: 1 file changed, 21 insertions(+)): `data/light.json`, sha256 e90627029c477052 (was 9b16cfda289135c5), 21 lines in, 0 out. The eight entries of the Sculpture court are byte for byte as on build; the new entry stands where the file's own order (keys sorted, as `pipeline/blender/lightcopy.py` writes it) puts it, between `john_baptist` and `niobid`. Nothing else in the file changed. The piece is not moved and not copied: `public/statues/mammoth_play.glb` is the creature builder's file as it is on build. No lamp, no light level, no texture, no grade, no room file, no `src/`.

The entry, word for word:

```
 "mammoth": {
  "file": "statues/mammoth_play.glb",
  "tris": 12000,
  "bytes": 623516,
  "sha256": "b142f421fad5d4b4fea6b054f5dc6c0a9bc9d99637561d0c154a6b4ee145e7c7",
  "from": {
   "file": "assets/src/statues/mammoth.glb",
   "tris": 100000,
   "sha256": "9633d983babfddbe7379c8e03394e3670ab36c337242709ebbdccea2beb8e530"
  },
  "share": 0.12,
  "recipe": {
   "tool": "Blender 4.5.3 LTS",
   "command": "blender --background --factory-startup --python pipeline/blender/skeleton.py",
   "inputs": [
    "pipeline/blender/skeleton.py",
    "pipeline/assets/skeleton.json",
    "assets/src/statues/mammoth.glb (sha256 9633d983babfddbe7379c8e03394e3670ab36c337242709ebbdccea2beb8e530)"
   ]
  }
 }
```

Field by field:
- `file`, `tris`, `bytes`, `sha256`: STATED by `pipeline/assets/skeleton-built.json` (`copies.play`) and MEASURED on the file on build: 623,516 bytes, sha256 b142f421fad5d4b4fea6b054f5dc6c0a9bc9d99637561d0c154a6b4ee145e7c7; 12,000 triangles (MEASURED by reading the file for rooms-c-28c).
- `recipe`: the recipe of `pipeline/assets/skeleton-built.json`, copied whole and unchanged (tool, command, inputs). That is the record the creature builder committed with the piece (creatures-06, commit 58607bf). I invented none.
- `from`: A POINT FOR YOUR EYE. In the eight other entries `from` is the model the copy was thinned from, which is also the model it stands in for. For this piece the two are not the same: `pipeline/blender/skeleton.py` thins BOTH copies from the scan (its line 128: `mod.ratio = tris / raw`), not the Play piece from the Film piece (STATED by the script and by the record: `scan.tris` 100,000, `copies.play.from_scan_mm`). So I wrote what it was made from: the scan, by the path, the triangles and the hash the record gives (`assets/src/statues/mammoth.glb`, 100,000, 9633d983...). Mind: that path is under the repo's root, not under `public/` as the other entries' `from.file`, and the scan is not a tracked file (it is fetched by `pipeline/assets/smithsonian.mjs`). My trial of rooms-c-28c had the Film piece there (`statues/mammoth.glb`, 75,000, 4f71e556...); that would say "made from the Film piece", which is not true. If you want `from` to name the model it stands in for, say so: three values.
- `share`: 0.12 = 12,000 of 100,000, the ratio the script hands to Decimate (STATED by line 128 and the two numbers of the record). You did not list it among the fields; it is true of the piece, so it is there as in the other entries. Say if it should go.
- No code reads anything but `file`: `src/world/props.js`, lines 137 to 141 (STATED by reading; `tools/measure.mjs` and `tools/hidelight.mjs` name other files, not this one).

A bare run of `pipeline/blender/lightcopy.py` (no `--ids`) would still overwrite this entry with a thinned Film piece (its line 21, `sorted(FULL)`), as said in rooms-c-28c. Not mine to change.

## 2. The triangles of one eye, before and after (what you asked for)

Two pairs, both MEASURED with `npm run measure -- --point hall-corner,hall-arch,hall-air --detail`, `data/rooms.json` folded in my clone only.

PAIR ONE, THE ONE THAT COUNTS: `build` ccd12a1 as it stands (it holds rooms-c-28c) against the tip that is sent, 8fe31f3. The two trees differ by the entry and by nothing else. Before: 5:05 to 5:06 PM MT, with the `data/light.json` of ccd12a1 put into the tree for the run and put back after. After: 4:53 to 4:54 PM MT.

| setting, point | triangles of one eye, build ccd12a1 | the tip | the fall | of them in the shadow map, before | after | the frame of two eyes, before | after | calls, and calls of the frame, before | after | geometries before and after | the tool's word before and after |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Quest setting, hall-arch | 235,662 | 109,662 | 126,000 | 106,854 | 43,854 | 364,470 | 175,470 | 52 and 91 | 52 and 91 | 109 and 109 | `under` and `under` |
| Quest setting, hall-corner | 250,260 | 124,260 | 126,000 | 122,552 | 59,552 | 377,968 | 188,968 | 53 and 92 | 53 and 92 | 109 and 109 | `under` and `under` |
| Quest setting, hall-air | 329,804 | 203,804 | 126,000 | 144,096 | 81,096 | 515,512 | 326,512 | 72 and 127 | 72 and 127 | 114 and 114 | `under` and `under` |
| desktop, hall-arch | 235,678 | 172,678 | 63,000 | 106,854 | 43,854 | no such row | no such row | 68 and no such row | 68 and no such row | 110 and 111 | `under` and `under` |
| desktop, hall-corner | 250,276 | 187,276 | 63,000 | 122,552 | 59,552 | no such row | no such row | 69 and no such row | 69 and no such row | 110 and 111 | `under` and `under` |
| desktop, hall-air | 533,820 | 470,820 | 63,000 | 144,096 | 81,096 | no such row | no such row | 88 and no such row | 88 and no such row | 118 and 119 | `under` and `under` |

PAIR TWO, taken first (4:02 to 4:08 PM MT): the tip of rooms-c-28c, 2f592a2 (on `build` e9e1af7), as it stood against the same tree with the entry.

| setting, point | triangles of one eye, before | after | the fall | of them in the shadow map, before | after | the frame of two eyes, before | after | calls, and calls of the frame, before | after | geometries before and after | the tool's word before and after |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Quest setting, hall-arch | 232,616 | 106,616 | 126,000 | 106,854 | 43,854 | 358,378 | 169,378 | 52 and 91 | 52 and 91 | 109 and 109 | `under` and `under` |
| Quest setting, hall-corner | 244,060 | 118,060 | 126,000 | 119,398 | 56,398 | 368,722 | 179,722 | 53 and 92 | 53 and 92 | 109 and 109 | `under` and `under` |
| Quest setting, hall-air | 323,604 | 197,604 | 126,000 | 140,942 | 77,942 | 506,266 | 317,266 | 72 and 127 | 72 and 127 | 114 and 114 | `under` and `under` |
| desktop, hall-arch | 232,632 | 169,632 | 63,000 | 106,854 | 43,854 | no such row | no such row | 68 and no such row | 68 and no such row | 110 and 111 | `under` and `under` |
| desktop, hall-corner | 244,076 | 181,076 | 63,000 | 119,398 | 56,398 | no such row | no such row | 69 and no such row | 69 and no such row | 110 and 111 | `under` and `under` |
| desktop, hall-air | 527,620 | 464,620 | 63,000 | 140,942 | 77,942 | no such row | no such row | 88 and no such row | 88 and no such row | 118 and 119 | `under` and `under` |

What the two pairs say (MEASURED): on the Quest setting each of the three points falls by 126,000 triangles of one eye, in both pairs. That is twice 63,000 (75,000 less 12,000): the piece is drawn once in the view and once in the shadow map (the shadow column falls by 63,000), and the frame of two eyes falls by 189,000. On desktop each point falls by 63,000: the view still draws the Film piece, the shadow maps are drawn from the copy (STATED by `src/world/props.js`, lines 129 to 131), and desktop holds one geometry more, the copy beside the piece. No call moves. Every row says `under` before and after.

Between the pairs: `build` ccd12a1 stands 3,046 triangles of one eye over the tip of rooms-c-28c at `hall-arch` and 6,200 at `hall-corner` and `hall-air`, on both settings, with the entry and without it alike. That came with chain174, so it is others' work; which commit, UNKNOWN, not looked for. On my first merge (7d75731, `build` b00602e) the three points measured the same as the 'after' of pair two, field for field. With the bar stand-in, before the scan (6df6df1 on `build` fa2c1ae), the Quest setting had 89,656, 101,100 and 180,644 at the three points; the tip has 109,662, 124,260 and 203,804.

## 3. What I see (pictures looked at three ways: 480 wide, full size part by part, brightened four times)

- Quest setting, flashlight on, from the south (picture 1, full size): the Play piece is the same mammoth in the same place and size. Its ribs are fewer and broader, with wider gaps; the tail's small bones run together; the shoulder blade and the skull have flatter faces. Tusks, legs and outline are as before. At 480 wide both read as the same mammoth skeleton; looking for it, the rib cage of the Play piece is the coarser one.
- Quest setting, flashlight off (pictures 2 and 3): a dim figure that still reads as a skeleton with tusks, as before; the rib cage looks a little more solid. Brightened four times: nothing else differs, no hole, no black face, no part missing.
- Desktop (picture 4): the piece drawn is the Film piece as before; only its shadow is now thrown by the Play piece (STATED by `src/world/props.js`, lines 129 to 131: with `shadowCopies` the copy is what the shadow maps are drawn from). I can not see the difference in the shadow at any of the three sizes; the numbers below find it.
- The fine hatch on the wall behind the mammoth under the flashlight (picture 4, both halves) is there before and after; it is not from this bundle (said in rooms-c-28c).

Stills set pixel on pixel, before against after (1600 by 900; luminance; pixels differing by more than 6 of 255; MEASURED):

- Quest setting, flashlight off, from the south-east: mean 30.50 -> 30.51, share over 16 of 255 78.95 -> 78.96 in 100; 11,991 pixels differ, all inside x 610 to 1064, y 269 to 615 (the mammoth and its shadow); the most 80.7.
- Quest setting, flashlight on, from the south-east: mean 34.08 -> 34.02, share over 16 of 255 80.32 -> 80.32 in 100; 18,842 pixels differ, all inside x 610 to 1063, y 269 to 615 (the mammoth and its shadow); the most 118.4.
- Quest setting, flashlight on, from the south: mean 30.68 -> 30.63, share over 16 of 255 69.05 -> 69.05 in 100; 17,358 pixels differ, all inside x 532 to 1064, y 284 to 619 (the mammoth and its shadow); the most 117.5.
- desktop, flashlight off, from the south-east: mean 33.49 -> 33.49, share over 16 of 255 81.71 -> 81.71 in 100; 332 pixels differ, all inside x 613 to 1021, y 322 to 647 (the mammoth and its shadow); the most 18.1.
- desktop, flashlight on, from the south-east: mean 40.81 -> 40.81, share over 16 of 255 83.22 -> 83.22 in 100; 836 pixels differ, all inside x 613 to 1056, y 257 to 645 (the mammoth and its shadow); the most 82.3.
- desktop, flashlight on, from the south: mean 39.17 -> 39.18, share over 16 of 255 83.52 -> 83.52 in 100; 1,004 pixels differ, all inside x 536 to 1050, y 277 to 621 (the mammoth and its shadow); the most 67.4.
- The twelve stills: errors none.

A note so that nobody sets these stills beside those of rooms-c-28c: the "before" here is the tip of rooms-c-28c on `build` e9e1af7, the stills of rooms-c-28c were taken on `build` fa2c1ae. The still from the south on desktop with the flashlight on has a mean of 39.17 here and had 39.49 there, with the same hall files. Cause UNKNOWN (not looked for); between the two lie commits of others on build.

## 4. The hall's rows with the entry

The entry changes what the Quest setting draws on the dais and what throws the shadow on desktop, so I ran the hall's rows again (mail 200; your rule of mail 260, point 4). First column: with the bar stand-in (6df6df1 on build fa2c1ae). Second: rooms-c-28c as checked (454462c). Third: the tree with the entry (2f592a2 with the entry, 4:08 to 4:33 PM MT; NOT run again on either merge). All MEASURED.

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | with the stand-in (before R295) | rooms-c-28c (454462c) | with the entry (R314) |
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
| quest H16 Statue, 6 m | 256 by 24.9, PASS | 224 by 23.6, PASS | 225 by 23.7, PASS |
| quest H16 Statue, 3 m | 426 by 17.2, PASS | 425 by 17.1, PASS | 425 by 17.1, PASS |
| quest H16 Lamplighter, 3 m | 142 by 32.4, PASS | 144 by 32.2, PASS | 144 by 32.2, PASS |
| quest H16 Listener, 3 m | 177 by 33.8, PASS | 177 by 33.8, PASS | 177 by 33.8, PASS |
| quest last line | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` | `PLAY FAIL: 10 pass, 1 fail` |

### hides: the view from inside as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | with the stand-in (before R295) | rooms-c-28c (454462c) | with the entry (R314) |
|---|---|---|---|
| desktop H15 | 13.72 / 0.01 PASS | 13.81 / 0.01 PASS | 13.81 / 0.01 PASS |
| desktop H16 | 27.46 / 0.01 PASS | 27.47 / 0.01 PASS | 27.47 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H15 | 11.04 / 0.36 PASS | 11.23 / 0.68 PASS | 11.24 / 0.68 PASS |
| quest H16 | 27.12 / 0.01 PASS | 26.94 / 0.01 PASS | 26.94 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

### the three stand-ins at 22.2, 17.05 seen from the measure point (17.8, 1.62, 13.8 looking to 43, 2, 30), flashlight off: figure / behind it / mean difference / share differing by 6 or more (MEASURED)

| row | with the stand-in (before R295) | rooms-c-28c (454462c) | with the entry (R314) |
|---|---|---|---|
| desktop statue | 14.28 / 52.29 / 38.01 / 0.912 | 14.17 / 51.59 / 37.42 / 0.915 | 14.20 / 51.60 / 37.40 / 0.914 |
| desktop lamplighter | 40.38 / 47.39 / 17.26 / 0.815 | 40.34 / 47.09 / 17.14 / 0.813 | 40.35 / 47.10 / 17.13 / 0.812 |
| desktop listener | 40.42 / 42.04 / 20.88 / 0.788 | 40.46 / 42.03 / 20.85 / 0.788 | 40.46 / 42.03 / 20.85 / 0.788 |
| quest statue | 6.93 / 31.24 / 24.34 / 0.910 | 6.86 / 30.76 / 23.93 / 0.917 | 6.87 / 30.90 / 24.07 / 0.917 |
| quest lamplighter | 38.16 / 37.41 / 18.44 / 0.763 | 38.10 / 36.88 / 18.73 / 0.772 | 38.10 / 36.88 / 18.72 / 0.772 |
| quest listener | 41.13 / 38.06 / 25.83 / 0.855 | 41.17 / 38.03 / 25.75 / 0.856 | 41.17 / 38.03 / 25.75 / 0.856 |

### stills from the measure point (1600 by 900): mean luminance / share over 16 in 100 (MEASURED)

| still | with the stand-in (before R295) | rooms-c-28c (454462c) | with the entry (R314) |
|---|---|---|---|
| point-desktop-off | 17.89 / 36.33 | 17.88 / 36.30 | 17.88 / 36.30 |
| point-desktop-on | 26.07 / 46.36 | 26.07 / 46.37 | 26.07 / 46.37 |
| point-quest-off | 15.29 / 29.87 | 15.29 / 29.63 | 15.29 / 29.63 |
| point-quest-on | 20.90 / 41.13 | 20.91 / 41.00 | 20.91 / 41.00 |

### what differs between rooms-c-28c (454462c, no entry) and the tree with the entry, by this script

- quest H16 Statue, 6 m: 28c 224 by 23.6, PASS, with the entry 225 by 23.7, PASS
- quest hides H15: 28c 11.23 / 0.68 PASS, with the entry 11.24 / 0.68 PASS
- desktop stand-in statue: 28c 14.17 / 51.59 / 37.42 / 0.915, with the entry 14.20 / 51.60 / 37.40 / 0.914
- desktop stand-in lamplighter: 28c 40.34 / 47.09 / 17.14 / 0.813, with the entry 40.35 / 47.10 / 17.13 / 0.812
- quest stand-in statue: 28c 6.86 / 30.76 / 23.93 / 0.917, with the entry 6.87 / 30.90 / 24.07 / 0.917
- quest stand-in lamplighter: 28c 38.10 / 36.88 / 18.73 / 0.772, with the entry 38.10 / 36.88 / 18.72 / 0.772

By your rule of mail 260, point 4: no row goes from PASS to FAIL, no FAIL row gets worse, no PASS row falls by a quarter or stands under twice its bar after a fall. Nothing to stop on. Every row that moved against rooms-c-28c, beside its before: Quest H16 Statue 6 m 224 by 23.6 -> 225 by 23.7, PASS (the hold of mail 200 with the before of mail 260: not made worse); Quest hides H15 as left 11.23 -> 11.24; from the measure point, desktop statue 14.17 / 51.59 / 37.42 / 0.915 -> 14.20 / 51.60 / 37.40 / 0.914 (the mean difference falls by 0.02), desktop lamplighter 40.34 / 47.09 / 17.14 / 0.813 -> 40.35 / 47.10 / 17.13 / 0.812 (falls by 0.01), Quest statue 6.86 / 30.76 / 23.93 / 0.917 -> 6.87 / 30.90 / 24.07 / 0.917, Quest lamplighter mean difference 18.73 -> 18.72 (falls by 0.01). Whether falls of 0.01 and 0.02 are more than the same files differ from run to run (your mail 208) is UNKNOWN: I did not run the same tree twice for this. Unchanged: H15 Statue 6 m FAIL as recorded (4 by 19 desktop, 4 by 22 Quest setting); H15 Statue 3 m PASS, 13 squares on both settings, one over the bar of 12; Quest H15 Listener 6 m 18 by 34.8 PASS. These rows were not run again on ccd12a1; what chain174 brought to the hall (the red light of camera 2 among it, STATED by your merge line of night-38) is not in them.

## 4b. The pale dot of your mail 280 (picture 321)

It is a speck of the dust in the flashlight beam, not a piece, not a join and not a pixel of the dais. How I know (MEASURED, 5:07 to 5:09 PM MT, on the tip, desktop, flashlight on):
- In my full still of that view (eye 30.0, 1.62, 27.6; aim 30.0, 2.0, 21.5; 1600 by 900) it is a block of 2 by 2 pixels at x 884 to 885, y 724 to 725: luminance 179, 153, 202, 181 against 86 to 88 as the highest in a ring 3 to 4 pixels round each. The same four pixels in the before and the after still of this bundle.
- The same view with the eye and the aim moved 0.3 m east: the dot moves 146 pixels west (to x 738 to 739, same height). At 70 degrees of view on 900 pixels (STATED by `src/world/views.js`: the take's `fov`) that is a point 1.32 m in front of the eye. The front face of the dais is 4.2 m in front of the eye (STATED by `data/map.json`: the dais ends at 23.4); a mark on it would move 46 pixels. So the dot hangs in the air between me and the dais.
- `src/world/dust.js` draws exactly that: pale warm points up to 6 pixels wide, lit only inside the flashlight's cone, each at a place worked out from the time alone; the take `spot` always draws time 0 (STATED by `src/world/views.js`, line 44), so the speck stands at the same pixel in every still of that view, before and after. Not proven by switching the dust off: `tools/still.mjs` has no word for that.
- On the Quest setting, same view: no such dot (MEASURED: on the front face of the dais, x 420 to 1320 and y 675 to 740 of the still, no pixel stands more than 2 over the highest of its ring, where the dot on desktop stands 114 over; round the place of the dot the face runs 68 to 84). The Quest setting draws 400 specks, desktop 1,500 (STATED by `config/showcase.json`, `dust`); what a Quest setting shows of dust at other places I did not look for.
- A second speck stands in the same desktop still at x 863, y 531 (192 against 152), higher in the picture; it moves 128 pixels with the same step, so it is 1.5 m from the eye.
- Owner: not mine. The dust is `src/world/dust.js` and the number of specks is `config/showcase.json`; who owns them now is UNKNOWN to me. I cured nothing. Whether a speck that near the eye should be that bright is a question of the look, not of the hall. The three stills are in my clone, `out/work/dot/`; no picture of them is attached because this mail has its four.

## 5. The checks

Your mail 271 names three checks for this bundle: determinism, smoke and the start check. I ran those three and the gate, TWICE, one run each time. All MEASURED here.

SECOND RUN, ON THE TIP THAT IS SENT, 8fe31f3 (a merge of `build` ccd12a1, which holds rooms-c-28c and the rest of chain174), 4:49:47 PM MT to 5:04:51 PM MT, Dec 14. The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 4:50:44 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE OF BUILD, all five (the same as in rooms-c-28c).
- `npm run smoke`: last line "SMOKE PASS", exit 0, 124 s, ended 4:52:48 PM MT.
- `npm run gate` (not asked for; run with them): last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2464 tracked files, none over 50 MB; no keys or handles in the repo; free disk  9.2 GB free; configs  showcase.json and rules.json read).
- `npm run measure -- --start --size 640x360` (with `data/rooms.json` folded in my clone only; that one file changed, not committed; `out/` put back before): last line "PASS", exit 0, 631 s, ended 5:04:51 PM MT. In brackets the first run, on 7d75731.
  Quest setting: programs at ready and at dawn 377 and 377 (377 and 377), geometries at ready and at dawn 165 and 165 (165 and 165), textures 59 (59), the same pictures with and without the loading step: yes, its two pictures THE SAME HASHES (5f83ec2b6291c80e and 15599ae5862c2bb4), errors 0, error lines 0, the loading step 60,631 ms (57,048), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word on the row: ok.
  desktop: programs at ready and at dawn 218 and 218 (218 and 218), geometries at ready and at dawn 175 and 175 (175 and 175), textures 76 (76), the same pictures with and without the loading step: yes, its two pictures THE SAME HASHES (6ec9141b11daf390 and 6210dd1c48158bac), errors 0, error lines 0, the loading step 36,749 ms (37,849), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word on the row: ok.

FIRST RUN, ON 7d75731 (the merge of `build` b00602e, which did not yet hold rooms-c-28c), 4:33:45 PM MT to 4:48:40 PM MT. I fetched again right before the cut (your mail 230), build had moved to ccd12a1, so I merged once more and ran all of it again; this run is here for the record:
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 4:34:42 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE OF BUILD, all five (the same as in rooms-c-28c).
- `npm run smoke`: last line "SMOKE PASS", exit 0, 124 s, ended 4:36:46 PM MT.
- `npm run gate` (not asked for; run with them): last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2453 tracked files, none over 50 MB; no keys or handles in the repo; free disk  9.2 GB free; configs  showcase.json and rules.json read).
- `npm run measure -- --start --size 640x360` (with `data/rooms.json` folded in my clone only; that one file changed, not committed; `out/` put back before): last line "PASS", exit 0, 626 s, ended 4:48:40 PM MT. In brackets my run of rooms-c-28c on 454462c, without the entry.
  Quest setting: programs at ready and at dawn 377 and 377 (377 and 377), geometries at ready and at dawn 165 and 165 (165 and 165), textures 59 (59), the same pictures with and without the loading step: yes, its two pictures THE SAME HASHES (5f83ec2b6291c80e and 15599ae5862c2bb4), errors 0, error lines 0, the loading step 57,048 ms (56,898), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word on the row: ok.
  desktop: programs at ready and at dawn 218 and 218 (218 and 218), geometries at ready and at dawn 175 and 175 (174 and 174), textures 76 (76), the same pictures with and without the loading step: yes, its two pictures THE SAME HASHES (6ec9141b11daf390 and 6210dd1c48158bac), errors 0, error lines 0, the loading step 37,849 ms (37,732), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word on the row: ok.

What moved in the start check from rooms-c-28c (454462c) over the first run to the second: desktop geometries 174 -> 175 -> 175. THE BASE IS NOT THE SAME between any two of the three (others' commits on build lie between), so no step is this entry's alone by this check. The one more geometry on desktop is the copy that desktop now loads for the shadow maps: MEASURED at the three points of the hall, where `build` ccd12a1 and the tip differ by the entry alone and desktop goes from 110, 110 and 118 geometries to 111, 111 and 119 (section 2); on the Quest setting the number of geometries does not move.

NOT RUN FOR THIS BUNDLE, said plainly: the full `npm run measure` (its 46 rows) and `npm run feed`. Your mail names three checks; of `measure` I ran the three points of the hall only (section 2), before, after and on each of the two merges. The entry changes which file one piece is drawn from on the Quest setting and what throws its shadow on desktop; no room is built. If you want the two long checks on this tip too, say so and I run them (about 27 minutes).

## 6. Pictures (JPG q88, 1600 wide; four)

1. `rooms-c-28d-1-quest-flashlight-full-size-before-after.jpg`: Quest setting, flashlight on, from the south (eye 30.0, 1.62, 27.6), a part at full size; left the Film piece (before), right the Play piece (after).
2. `rooms-c-28d-2-quest-dark-before-after.jpg`: Quest setting, flashlight off, from the south-east (eye 33.6, 1.62, 26.4), as taken, the whole still made smaller; left before, right after.
3. `rooms-c-28d-3-quest-dark-before-after-x4.jpg`: the same, BRIGHTENED FOUR TIMES.
4. `rooms-c-28d-4-desktop-flashlight-full-size-before-after.jpg`: desktop, flashlight on, the eye of picture 2, a part at full size; left before, right after (the shadow from the Play piece).

All twelve stills (two eyes, both settings, before and after) are in my clone, `out/work/r314/before` and `out/work/r314/after`; none is held back.

## 7. REQUEST lines

None.

## 8. What needs a ruling

1. `from` in the entry: the scan (as written, what it was made from) or the Film piece (what it stands in for). Section 1.
2. `share` 0.12: kept or struck. Section 1.
3. Not a ruling, an offer: the hall's rows, the full measure and the feed were not run on this tip. Say so if you want any of them there before the lever.

## 9. Next

The lever of J1 in the Plant room (R300) as rooms-c-28e, on `build` 52a244d or later; its before rows are taken (3:49 to 4:01 PM MT, on 2f592a2). Then the six fire door rows of your mails 262 and 268; then rooms-c-29, -30, -31.

