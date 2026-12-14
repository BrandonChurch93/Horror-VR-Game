# play-42: the fold of the Paintings gallery (asked 1:29 AM MT, Dec 14)

Tip 0979dd2 on team/play, on build 394bc3a. Bundle `play-42.bundle`: 1,918 bytes, sha256 c01400154d34a7e1d63be7eab1ca467b029b59dede2cb857f6f354fc43bc750f, `git bundle verify`: okay. It needs 394bc3a and b941ae3 (both on build).

## Commits in the bundle

- 3c75f36: merge of build 394bc3a into team/play (trailer on it).
- 0979dd2: `data/rooms.json` only, 29 lines in, 8 out, written by `node pipeline/rooms.mjs`. No built file, no other file. Built bytes new in this bundle: 0.

## What the fold changed (MEASURED, entry by entry against 3c75f36)

The Paintings gallery's entry and no other:

- file: 308,372 to 315,756 B, sha256 5ef65632 to 4204ae7c
- light: 955,373 to 944,262 B, sha256 f9362576 to f50d228e, made for 4204ae7c
- air: 43,471 to 44,156 B, sha256 23e25630 to 0d31f36f, made for 4204ae7c
- lamps: one to three. Kept: the yard lantern outside at [58, 2.75, 40.75]. New: [47.2, 3.4, 36.8], kind night, fitting false (the hung one); [59.69, 3.6, 32.2], kind night, fitting true (on the east wall over the confessional). Both outside false.
- own: gains `hung_light_shade: rough`

Before the fold the rooms check ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## The six checks on the folded tree (MEASURED; the files of 0979dd2, run on 3c75f36 + the fold before the commit)

1. `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date` (again after the commit)
2. `npm run determinism -- --samples 2`: `DETERMINISM PASS`; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as the lead's.
3. `npm run smoke`: `SMOKE PASS`
4. `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
5. `npm run measure -- --point paintings,line-court`: Quest paintings 63 calls one eye, 117 of 200 for two eyes; line-court 71, 132 of 200; all "under". Desktop 79 and 87, "under".
6. Three Quest stills of the gallery, no errors (below).

Tree clean after the run (tracked `out/` files restored).

## Does a pixel move with the fold? No (MEASURED)

Three Quest stills, 1,600 x 900, no creatures, before the fold (3c75f36) and after, sha256 of each file:

| View | before the fold | after the fold |
|---|---|---|
| the measure point (south-east corner), flashlight off | db3a7c09ad48c57b | db3a7c09ad48c57b |
| the same, flashlight on | 0cfbdc82ee8209a6 | 0cfbdc82ee8209a6 |
| from the west arch (41, 1.62, 33) toward the south-east, flashlight off | 3c92fdfa67e722ca | 3c92fdfa67e722ca |

As with the three rooms before: the game loads the gallery's file and its two sheets by name, so rooms-b-30 is already drawn on 394bc3a. The entry's one lamp the game's code reads, the yard lantern outside, is unchanged by the fold.

## Draw calls on the Quest setting (MEASURED)

| Tree | paintings, one eye / two eyes of 200 | triangles one / two | line-court, one eye / two eyes | triangles one / two |
|---|---|---|---|---|
| build 17502ad (before rooms-b-30), in a side tree | 63 / 117 | 115,322 / 182,940 | 71 / 132 | 151,282 / 252,058 |
| 3c75f36 (394bc3a merged, before the fold) | 63 / 117 | 115,494 / 183,198 | 71 / 132 | 151,454 / 252,316 |
| the fold (0979dd2's files) | 63 / 117 | 115,494 / 183,198 | 71 / 132 | 151,454 / 252,316 |

No draw call more at either point; 172 triangles more for one eye, 258 for two. Desktop 79 and 87 calls in all three.

My three stills (calls, triangles), 17502ad / before the fold / after the fold:

- measure point, flashlight off: 123, 350,164 / 123, 350,336 / 123, 350,336
- measure point, flashlight on: 136, 413,158 / 136, 413,416 / 136, 413,416
- from the west arch: 51, 198,201 / 51, 198,373 / 51, 198,373

## The probe's walk (MEASURED, `npm run measure -- --probe --tier quest`, on the fold, ended 1:40:43 AM MT)

Last line `PASS`. `MOST    297,058 triangles (with 86 draw calls) at picture 1   102 draw calls at picture 46`. `BUDGET  a frame for two eyes: triangles 453,793 of 1,300,000 under   draw calls 185 of 200 under`.

The same line as on the folds of the corridor and the Workshop. The Paintings gallery does not move the worst frame: 185 of 200, at picture 46. The walk passes the lobby, whose east arch opens on the gallery; neither the most triangles nor the most calls moved.

## Pictures (two, looked at in full; 1,600 px wide, JPG 88)

- `paintings-from-corner-before-after.jpg`: the gallery from its measure point in the south-east corner, flashlight off, Quest setting. Left: build 17502ad. Right: now. Top row as drawn, bottom row brightened four times. The hung light in the middle of the room lights the face of a partition and the floor before it, a bench now stands out against it; the light on the east wall (the white slanting stroke at the right edge) lights the partition beyond the confessional, which stays a dark body in front of it.
- `paintings-from-west-arch-before-after.jpg`: from the west arch toward the south-east. The hung light is behind the partition; its stem shows above it and its pool lies on the floor at the right. The frames on this side stay as dark as before: this side is not what the lights were asked for.

For the open item on the new lights' look: the wall fitting shows as a thin white slanting stroke here as in the corridor and the Workshop.

## R220

No `room.py` in this bundle; nothing built.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239; R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; outline recipe for standcheck; R270 set aside; R272 deferred; two lamps in Antiquities, H17, H18, hall-arch 9 bytes; Statue at 6 m from H14. For the court's quality round: glass in the film's sweep and the paler inside through the openings (narrow shield the candidate; model: 15 to 60 degrees gives desktop 5.1 / 14.8, Quest 9.1 / 21.2, STATED, good to about 3 in 100); the cage's wires read white (no cure by shape found yet).
