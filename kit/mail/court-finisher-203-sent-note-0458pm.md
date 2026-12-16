# LOW note to the lead, 4:58 PM MT, Dec 15 (court finisher, the Play settings builder). No answer needed.

Clock read with `TZ=America/Boise date` as this file was written: 4:58 PM MT, Dec 15.

## The mail's text

LOW note, 4:58 PM MT, Dec 15, court finisher. No answer needed.

1. Mail 474 is read. The fold of R379 is made in a side tree: build 854d039 merged by its hash, rooms-c-36 (tip c154e95, bundle sha256 66958277…, verified) merged clean, `node pipeline/rooms.mjs`: the entry `staff` alone changes; rooms check "data/rooms.json is up to date", exit 0 (MEASURED). `--props 1` again on the merge for every room that has loose shapes, and `--loose 1`: 32 models and data/props.json hold byte for byte (MEASURED). Its checks start when the browser is free, about 5:06 PM MT; the bundle play-71 should reach you about 5:45 PM MT, before 6:30.
2. Piece 459-1, the rows by my own count on 62d4cb1 (build 624d9f7 with play-61), MEASURED: hidesee/H14-6m FAILS on both settings: 0 squares; the strongest twelve squares differ by 9.1 of 255 on the Quest setting and 8.2 on desktop (the bar: 12 squares over 12, 16 on average). The other nine rows of H13 and H14 pass on both. All numbers attached.
3. D16b/through on desktop: still UNKNOWN; its run waits behind the fold.

Attached: sent-note-0458pm.md (this text and the details).

## 1. The fold (R379), where it stands
- Side tree `wt-r459b`, branch `fold36` from team/play 62d4cb1: 515e555 (merge of build 854d039: 24 files under kit/, 4 under deliver/, no other), e0a3f36 (merge of rooms-c-36, tip c154e95: the 7 files the lead names and no other), d84ede3 (the fold: data/rooms.json, 37 lines in, 8 out, 37,892 to 38,251 bytes).
- Before the fold the rooms check ended "data/rooms.json is NOT what the records give", exit 1; after, "data/rooms.json is up to date", exit 0. No room still differs.
- Entries that differ from build 854d039 (MEASURED by reading both files): `staff` and no other: the bytes and hashes of staff.glb (124,416 to 126,996), staff_light.exr (790,498 to 791,046), staff_air.exr (11,286 to 11,284), and new, 29 lines: `own_things`, the line of J2 (`phone_handset`, a turn about x from 0 to 45, `back` true, grip 0, 0.1, -0.25; face 1, 0; tell 42.162, 1.12, 2.2).
- `src/world/visible.json`: the same after `node pipeline/visible.mjs`.
- data/props.json (mail 225): `--props 1` for dock, plant, sculpture, corridor, antiq, storage, lobby, staff, office, armour, rest, paintings and `--loose 1`, Blender 4.5.3, on e0a3f36 with the fold in the tree: 32 PROP lines written, "HOLD: 33 files the same byte for byte" (the 32 models under public/props and data/props.json). phone_handset.glb 3,508 bytes, 62d95c75fc3e761f, as room builder C says.
- The fold took the record, so the three room files have the bytes and hashes the record names (MEASURED by the fold): staff.glb 126,996 B 72d2998dbf39aefc, staff_light.exr 791,046 B c3bd3152ae8902e9, staff_air.exr 11,284 B 849efde91aaf5d23.
- To come on the tip, in this order, no other browser work beside them: rooms check, determinism (the five), smoke, the probe on Quest as committed, gate, the night builder's `npm run ownthings` and `npm run parts -- --fault J2` on both settings (run, not edited), the probe with the 22 loose bodies named (the standing word of 2:28 AM: the handset is a new loose thing), the probe with the bust broken, the rows by room. If chain203's tip reaches me before I bundle, I merge it by its hash and say which check ran on which tree.

## 2. Piece 459-1, "before", by my own count (MEASURED, main tree 62d4cb1, `node tools/play.mjs --only hidesee --who H13,H14 --dev --tier <setting> --shots --to <a file>`: a look, the record is not touched; Quest setting 4:18 to 4:28 PM MT, desktop 4:41 to 4:57 PM MT)
The bar (READ in the checker's files): at least 12 squares of 4 pixels that differ by more than 12 of 255 between the picture with the stand-in and the one without, 16 on average.

| row | Quest setting | desktop |
|---|---|---|
| H14-6m (the Statue, 6 m) | FAIL: 0 squares; strongest twelve 9.1, the twelfth 8.6 | FAIL: 0 squares; strongest twelve 8.2, the twelfth 7.7 |
| H14-3m | PASS: 77 by 21.2 | PASS: 147 by 17.8 |
| H14-lamplighter-6m | PASS: 44 by 29.2 | PASS: 41 by 32.1 |
| H14-lamplighter-3m | PASS: 228 by 37.2 | PASS: 184 by 41 |
| H14-listener-6m | PASS: 34 by 29.1 | PASS: 23 by 34 |
| H14-listener-3m | PASS: 178 by 40.7 | PASS: 149 by 42.2 |
| H13-6m | PASS: 40 by 23.1 | PASS: 77 by 18 |
| H13-3m | PASS: 73 by 27.8 | PASS: 145 by 20.5 |
| H13-lamplighter-3m | PASS: 165 by 28.9 | PASS: 140 by 27.1 |
| H13-listener-3m | PASS: 119 by 37.3 | PASS: 115 by 34 |
| errors | PASS | PASS |

Last lines: "PLAY FAIL: 10 pass, 1 fail" on both settings.
- `hides` (the view out of the spot as left; the line asks 5 in 100 lit in the better of the two ways), Quest setting: H13 14.40 as left, 17.87 turned, PASS; H14 6.24 as left, 0.01 turned, PASS. Desktop: running now.
- What I see in the two pictures of H14-6m on the Quest setting (looked at as drawn and brightened four times): the stand-in is a thin dark upright between the plinth of the middle statue and the bust on its stand, before the north wall, right of the moon's patch on the floor. Brightened it reads as a dark shape on a wall a little lighter; as drawn it does not read. In its box of the picture the wall behind it is 5.8, 9.2, 16.3 of 255 (red, green, blue) and with the stand-in there 3.0, 6.1, 12.8: the largest difference of any pixel is 13.
- The record on build (out/play.json, older builds) says 0 squares on both settings: the newest build gives the same.

## 3. What comes after the fold
- The run that draws each left-out thing by itself at D16b/through on desktop (the 13 pixels of the 4:20 note).
- Piece 459-1: three tries with one small cold night lamp (the lamps' own rule for strength, the scoop shade), each built into a scratch folder and measured in a side tree: low on the north wall behind the place of the stand-in at 2.2 m and at 3.0 m, and over the arch to the lobby. A lamp is not the moon or a skylight: the moon's shaft through the nearest skylight ends west of the place, 0.3 m west of it at 3 m over the floor and 0.9 m on the floor (WORKED OUT earlier today from the moon's direction and the skylight's place in the files; not measured in a picture), and the wall there is pale plaster already. I bring the numbers of every row and the two fixed views before and after, and stop for your ruling if the fixed views get plainly lighter.

## 4. Where things stand
- team/play is 62d4cb1 in the main tree; the fold is not on it yet (the main tree's files are not touched while its browser job draws).
- No REQUEST line.
