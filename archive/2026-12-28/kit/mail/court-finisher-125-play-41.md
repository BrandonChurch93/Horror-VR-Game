# play-41: the fold of the Workshop (asked 12:50 AM MT, Dec 14)

Tip b941ae3 on team/play, on build 0f85955. Bundle `play-41.bundle`: 1,684 bytes, sha256 5de948266e43554a5ac647153e9ee046261018203041cae8df0312b0691927fe, `git bundle verify`: okay. It needs 0f85955 and 5f29e59 (both on build).

## Commits in the bundle

- 1c22b17: merge of build 0f85955 into team/play (trailer on it).
- b941ae3: `data/rooms.json` only, 18 lines in, 8 out, written by `node pipeline/rooms.mjs`. No built file, no other file. Built bytes new in this bundle: 0.

## What the fold changed (MEASURED, entry by entry against 1c22b17)

The Workshop's entry and no other:

- file: 161,240 to 164,508 B, sha256 16bd7b84 to e8e9c5bf
- light: 805,265 to 852,068 B, sha256 b8065785 to 318f0d80, made for e8e9c5bf
- air: 15,587 to 15,981 B, sha256 5b0cfac1 to d6f847df, made for e8e9c5bf
- lamps: one to two; the new one at [30.31, 3, 7], kind night, fitting true, outside false

Before the fold the rooms check ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## The six checks on the folded tree (MEASURED; the files of b941ae3, run on 1c22b17 + the fold before the commit)

1. `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date` (again after the commit)
2. `npm run determinism -- --samples 2`: `DETERMINISM PASS`; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as the lead's.
3. `npm run smoke`: `SMOKE PASS` (with the night builder's new check in it)
4. `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
5. `npm run measure -- --point workshop`: Quest 39 calls one eye, 70 for the two-eye frame of 200, "under"; desktop 55 calls, "under".
6. Three Quest stills of the Workshop, no errors (below).

Tree clean after the run (tracked `out/` files restored).

## Does a pixel move with the fold? No (MEASURED)

Three Quest stills, 1,600 x 900, no creatures, before the fold (1c22b17) and after, sha256 of each file:

| View | before the fold | after the fold |
|---|---|---|
| the measure point (north-west corner, corner to corner), flashlight off | c525daed929356b4 | c525daed929356b4 |
| the same, flashlight on | eaf61546061121a0 | eaf61546061121a0 |
| from the east side (40.5, 1.62, 3.5) toward the west wall and its two lights, flashlight off | 64ae089f9798ce25 | 64ae089f9798ce25 |

As with the dock and the corridor: the game loads the Workshop's file and its two sheets by name, so rooms-c-23 is already drawn on 0f85955. The checker's rows for H5 measured on 0f85955 are rows of the same picture as on the fold.

## Draw calls of the Workshop on the Quest setting (MEASURED)

The measure point `workshop`:

| Tree | one eye | two-eye frame of 200 | triangles one eye | triangles two eyes |
|---|---|---|---|---|
| build 32afd8d (before rooms-c-23), in a side tree | 39 | 70 | 47,006 | 72,740 |
| 1c22b17 (0f85955 merged, before the fold) | 39 | 70 | 47,082 | 72,854 |
| the fold (b941ae3's files) | 39 | 70 | 47,082 | 72,854 |

No draw call more; 76 triangles more for one eye and 114 for two (the file's 38 triangles drawn twice in the one-eye count: the picture and the shadow pass; STATED as the likely reason, not traced). Desktop 55 calls in all three.

My three stills (calls, triangles), 32afd8d / before the fold / after the fold:

- measure point, flashlight off: 97, 232,859 / 97, 232,935 / 97, 232,935
- measure point, flashlight on: 108, 267,423 / 108, 267,537 / 108, 267,537
- from the east side, flashlight off: 103, 339,202 / 103, 339,278 / 103, 339,278

Room builder C said 94 and 105 at the measure point; mine are 97 and 108 at 1,600 x 900 with no creatures. As for the corridor, the difference is in how the still is asked: mine do not move with rooms-c-23. UNKNOWN which argument differs; not looked into.

## The probe's walk

The walk does not pass the Workshop (STATED from `config/measure.json` and `data/map.json`: the walk's points lie between z 21.55 and 37.55; the Workshop lies between z 0 and 10, north of the corridor, two rooms from the walk). The probe on Quest was started on the fold at about 12:58 AM MT all the same; its line follows in a low note.

## Pictures (two, looked at in full; 1,600 px wide, JPG 88)

- `workshop-from-corner-before-after.jpg`: the Workshop from its measure point, flashlight off, Quest setting. Left: build 32afd8d, one night light. Right: now. Top row as drawn, bottom row brightened four times. The front of the spray booth, dark before, is lit from above and reads as a body with its streaks; the floor before it is lit further. The two fittings show as two white slanting strokes at the right edge (the same look as the corridor's, for the same open item).
- `workshop-west-wall-before-after.jpg`: from the east side toward the west wall. The second light is a small bright point left of the first, behind the bench with the box. As drawn this view is very dark; that is the room's level, not touched.

## R220

No `room.py` in this bundle; nothing built.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239; R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; outline recipe for standcheck; R270 set aside; R272 deferred; two lamps in Antiquities, H17, H18, hall-arch 9 bytes; Statue at 6 m from H14. For the court's quality round: glass in the film's sweep and the paler inside through the openings (narrow shield the candidate; model: 15 to 60 degrees gives desktop 5.1 / 14.8, Quest 9.1 / 21.2, STATED, good to about 3 in 100); the cage's wires read white (no cure by shape found yet).
