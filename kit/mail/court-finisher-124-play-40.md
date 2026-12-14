# play-40: the fold of the Service corridor (asked 11:29 PM MT)

Tip 5f29e59 on team/play, on build b31e082. Bundle `play-40.bundle`: 1,849 bytes, sha256 5f1694fe9894f487b54d2b29607de8f555bb28357dec9a605837093115d2923f, `git bundle verify`: okay. It needs b31e082 and a255581 (both on build).

## Commits in the bundle

- 72cf76d: merge of build b31e082 into team/play (trailer on it).
- 5f29e59: `data/rooms.json` only, 33 lines in, 9 out, written by `node pipeline/rooms.mjs`. No built file, no other file. Built bytes new in this bundle: 0.

## What the fold changed (MEASURED, entry by entry against 72cf76d)

The corridor's entry and no other:

- file: 284,724 to 327,900 B, sha256 0a866884 to 4c5ab2e5
- light: 584,796 to 595,258 B, sha256 9fc3ba75 to 22dcf24f, made for 4c5ab2e5
- air: 21,660 to 21,989 B, sha256 a797b2c1 to cad913d5, made for 4c5ab2e5
- lamps: one to three; new at [7.2896, 2.71, 12.69] by D10 and [28.7896, 2.71, 12.69] by D11, both kind night, fitting true, outside false
- own_furniture: gains `cupboard_e` and `cupboard_w`

`built` (the furniture the game leaves out of the grey box) did not change. Before the fold the rooms check ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## The six checks on the folded tree (MEASURED; the files of 5f29e59, run on 72cf76d + the fold before the commit)

1. `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date` (again after the commit)
2. `npm run determinism -- --samples 2`: `DETERMINISM PASS`; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as the lead's.
3. `npm run smoke`: `SMOKE PASS`
4. `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
5. `npm run measure -- --point corridor`: Quest 62 calls one eye, 113 for the two-eye frame of 200, "under"; desktop 78 calls, "under".
6. Three Quest stills of the corridor, no errors (below).

Tree clean after the run (tracked `out/` files restored).

## Does a pixel move with the fold? No (MEASURED)

Three Quest stills, 1,600 x 900, no creatures, before the fold (72cf76d) and after (the fold), sha256 of each file:

| View | before the fold | after the fold |
|---|---|---|
| from the west end along the whole corridor (the measure point), flashlight off | 69a4e463a59806c5 | 69a4e463a59806c5 |
| the same, flashlight on | a20d04c8ec8d3e28 | a20d04c8ec8d3e28 |
| from the middle (18, 1.62, 11.5) looking west past the west cupboard, flashlight off | 2bf71032b19d90a5 | 2bf71032b19d90a5 |

As with the dock: the game loads the corridor's file and its two sheets by name, so rooms-c-22 is already drawn on b31e082. STATED from the code: `lamps` is read only for a lantern outside a window (`src/world/greybox.js` line 82) and `own_furniture` is read nowhere under `src/` or `tools/` (MEASURED by a search).

## Draw calls of the corridor on the Quest setting (MEASURED)

The measure point `corridor`:

| Tree | one eye | two-eye frame of 200 | triangles one eye | triangles two eyes |
|---|---|---|---|---|
| build 2bfaecc (before rooms-c-22), in a side tree | 62 | 113 | 75,906 | 117,620 |
| 72cf76d (b31e082 merged, before the fold) | 62 | 113 | 76,910 | 119,126 |
| the fold (5f29e59's files) | 62 | 113 | 76,910 | 119,126 |

No draw call more; 1,004 triangles more for one eye and 1,506 for two, as room builder C stated. Desktop 78 calls in all three.

My three stills (calls, triangles), 2bfaecc / before the fold / after the fold:

- west end, flashlight off: 109, 243,079 / 109, 244,083 / 109, 244,083
- west end, flashlight on: 121, 286,225 / 121, 287,731 / 121, 287,731
- middle looking west: 67, 233,460 / 67, 234,464 / 67, 234,464

Room builder C said 110 and 123 at the measure point; mine are 109 and 121 at 1,600 x 900 with no creatures. The difference is in how the still is asked, not in the room: mine are the same before and after rooms-c-22. UNKNOWN which of its arguments differs; not looked into.

## The probe's walk (MEASURED, `npm run measure -- --probe --tier quest`, on the fold)

Last line `PASS`. `BUDGET  a frame for two eyes: triangles 453,793 of 1,300,000 under   draw calls 185 of 200 under`. `MOST 297,058 triangles (with 86 draw calls) at picture 1   102 draw calls at picture 46`. The worst frame stays 185 of 200, at the same picture as before (46).

The walk does not pass through the corridor (STATED from `config/measure.json`: office, court, armour, Great Hall, lobby, court, office; its points lie between z 21.55 and 37.55, the corridor between z 10 and 13). It passes the two rooms whose doors D10 and D11 open on the corridor. The last record I hold from before is c1374c9: 185 of 200, triangles 450,983; the 2,810 triangles more since then are not all the corridor's (the court's lamp and the dock's light came between). UNKNOWN how many of them are the corridor's.

## Pictures (two, looked at in full; 1,600 px wide, JPG 88)

- `corridor-from-west-end-before-after.jpg`: the corridor from its west end, flashlight off, Quest setting. Left: build 2bfaecc, one night light. Right: now. Top row as drawn, bottom row brightened four times. The new light by the door D10 is the near one on the right wall, with its pool on the floor and the door wall; the corridor behind it reads further.
- `corridor-looking-west-before-after.jpg`: from the middle looking west, the same way. The new light by D10 shows as a small bright stroke left of the end window, with its pool on the floor. The cupboard reads as a dark body in both; its new front is not made out in this view.

Said plainly: as drawn, both views are still very dark away from the lights; that is the room's level, not touched.

## The lead's offer to hold rooms for one bundle

No need to hold them. A fold takes about ten minutes with the six checks and moves no pixel (MEASURED twice now, dock and corridor), so one room a bundle is as good as several. If two rooms are on build when I start, I fold both in one bundle and say so. Since the fold moves no pixel, the hand-play checker need not wait for it to measure a room builder's bundle.

## R220

No `room.py` in this bundle; nothing built.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239; R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; outline recipe for standcheck; R270 set aside; R272 deferred; two lamps in Antiquities, H17, H18, hall-arch 9 bytes; Statue at 6 m from H14. For the court's quality round: glass in the film's sweep and the paler inside through the openings (narrow shield the candidate; model: 15 to 60 degrees gives desktop 5.1 / 14.8, Quest 9.1 / 21.2, STATED, good to about 3 in 100); the cage's wires read white (no cure by shape found yet).
