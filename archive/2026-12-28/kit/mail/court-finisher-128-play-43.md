# play-43: the fold of the Staff room (asked 3:41 AM MT, Dec 14), and the answer to R282

Tip cfaf569 on team/play, on build 97d156f. Bundle `play-43.bundle`: 1,994 bytes, sha256 8c376b97de76e1cc95899877a06c63201fafc082cb3be93f42986f8a6bc9e688, `git bundle verify`: okay. It needs 97d156f and 0979dd2 (both on build).

## Commits in the bundle

- 4b26b48: merge of build 97d156f into team/play (trailer on it).
- cfaf569: `data/rooms.json` only, 7 lines in, 7 out, written by `node pipeline/rooms.mjs`. No built file, no other file. Built bytes new in this bundle: 0.

## What the fold changed (MEASURED, entry by entry against 4b26b48)

The Staff room's entry and no other:

- file: 124,244 to 124,416 B, sha256 6d6a4270 to 8923de26
- light: 791,769 to 790,498 B, sha256 7c98e85b to 54eddbf1, made for 8923de26
- air: 11,286 to 11,286 B, sha256 a4754128 to bff8bb7b, made for 8923de26
- lamps: unchanged, one (by D9)

Before the fold the rooms check ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## What the game on 97d156f does with the Staff room before the fold (MEASURED)

The new file with the old record. Three Quest stills on 97d156f before the fold have the same hashes as after the fold, and other hashes than the same three on edaa18e (the old look):

| View (1,600 x 900, no creatures) | edaa18e (old file) | 97d156f before the fold | after the fold |
|---|---|---|---|
| the measure point, flashlight off | 15227329da5345b0 | 7b636dd7410295cc | 7b636dd7410295cc |
| the same, flashlight on | 2df485ee0407323e | 6d7d1081116cf306 | 6d7d1081116cf306 |
| toward the lockers from (45.6, 1.62, 3.4), flashlight off | e27eff034eb19d87 | 4ee0ff6e4cced560 | 4ee0ff6e4cced560 |

No page error in any of the nine. So no pixel moves with the fold, and rows of H6 measured on 97d156f are rows of the picture play-43 leaves. The game loads the room's file and its two sheets by name; the record's bytes and sha256 are not asked by the page.

## The six checks on the folded tree (MEASURED; the files of cfaf569, run on 4b26b48 + the fold before the commit)

1. `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date` (again after the commit)
2. `npm run determinism -- --samples 2`: `DETERMINISM PASS`; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as the lead's.
3. `npm run smoke`: `SMOKE PASS`
4. `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
5. `npm run measure -- --point staff`: Quest 36 calls one eye, 64 of 200 for two eyes, "under"; desktop 52, "under".
6. Three Quest stills of the Staff room, no errors (above).

Tree clean after the run (tracked `out/` files restored).

## Draw calls of the Staff room on the Quest setting (MEASURED, the measure point `staff`)

| Tree | one eye | two-eye frame of 200 | triangles one eye | triangles two eyes |
|---|---|---|---|---|
| build edaa18e (before rooms-c-24), in a side tree | 36 | 64 | 45,866 | 70,900 |
| 4b26b48 (97d156f merged, before the fold) | 36 | 64 | 45,870 | 70,906 |
| the fold (cfaf569's files) | 36 | 64 | 45,870 | 70,906 |

No draw call more; 4 triangles more for one eye, 6 for two. Desktop 52 calls in all three. My stills (calls, triangles), edaa18e / before the fold / after: 71, 209,285 / 71, 209,289 / 71, 209,289; 80, 236,613 / 80, 236,619 / 80, 236,619; 43, 182,547 / 43, 182,551 / 43, 182,551.

## The probe's walk

The walk does not pass the Staff room (STATED from the map: it lies north of the corridor, between z 0 and 10; the walk between z 21.55 and 37.55). Run on Quest all the same (MEASURED, `npm run measure -- --probe --tier quest` on cfaf569, ended 3:52:48 AM MT): last line `PASS`; `MOST    297,058 triangles (with 86 draw calls) at picture 1   102 draw calls at picture 46`; `BUDGET  a frame for two eyes: triangles 453,793 of 1,300,000 under   draw calls 185 of 200 under`. The same line as on the last three folds.

## Picture (one, looked at in full; 1,600 px wide, JPG 88)

`staff-lockers-before-after.jpg`: toward the lockers (the dark body left of the middle) and the night light by the door D9, flashlight off, Quest setting. Left: build edaa18e. Right: now. Top row as drawn, bottom row brightened four times. Said plainly: I cannot make out the new door plate by eye in this view; the lockers' front is in the dark here. The two pictures do differ: 66,532 of 1,440,000 pixels, by at most 13 of 255 (MEASURED); from the measure point 19,974 pixels by at most 5.

## R282: R272 now (STATED from reading the files on Dec 13 and today; nothing built, nothing MEASURED)

1. What stands in the way: nothing in my files that I know of. Three things to settle with the ruling:
   (a) the order. `room.py` changes, so by R220 the court is built again and every room builder builds its rooms again to say their bytes hold. Room builder B is on rooms-b-31 now; the plain order is: rooms-b-31 and play-44 first, then R272, so step 8 is not held up by it.
   (b) the light on the piece. Out of the bake it has no place on the room's light sheet. It would take its soft light from the room's air lattice, as the creatures, the doors and the stand-ins do today (`src/world/air.js`), and the flashlight and stand-in lights as any body. That is the first thing to prove in a picture: whether such a piece reads beside baked furniture, or stands out flat. The missing shadow under it is as ruled (quality rounds).
   (c) who shows it and leaves it out. The loader gets one small function (by name: show, leave out). The night's state must reach it: either the night builder calls it from its own files, or one line in `src/main.js` (a HOOK commit with a REQUEST). The body is also one more unit for the table of things not drawn when unseen (`pipeline/visible.mjs`, mine).
2. What I would build first: the change in `room.py` (a piece marked in the room's file is left out of the joined body and of the bake and written as a mesh of its own, `<room>_<shape>__<part>`), the list `shapes` in the record (carried by the fold), the loader's part, and a trial piece in a side tree (a crate in a copy of the rest room's file, not committed), to show: rooms that mark no piece keep their bytes (the court and the rest room built again), the piece shown and left out by name, its light, and the draw calls on the Quest setting MEASURED both ways. My reading of Dec 13 was about 4 calls in a frame of two eyes when shown and none when left out; the probe stands at 185 of 200, and its walk passes neither Storage nor the corridor (UNKNOWN in which room its worst picture, 46, stands; I would say it with the bundle).
3. How long: about two to three hours to the bundle. STATED as an estimate, not a measure: the court's build is 258 s, a round of checks about 6 minutes, and the rule of three tries applies to the light on the piece.
4. After it. Room builder C: marks and shapes the four pieces in `storage.py` and `corridor.py`, builds those two rooms again (their bytes change) and says for its other three that their bytes hold. Room builder B: only R220, its rooms built again with the new `room.py`, bytes hold. Night builder: says by name which state of the night shows which piece and calls the function (or asks the hook), and takes its held table's rows for H9 and the Listener's crate again. The hand-play checker: H9 again. I fold the two rooms and give their Quest draw calls shown and left out.

## R220

No `room.py` in this bundle; nothing built.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239; R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; outline recipe for standcheck; R270 set aside; R272 ruled, not built (R282 above); two lamps in Antiquities, H17, H18, hall-arch 9 bytes; Statue at 6 m from H14. For the court's quality round: glass in the film's sweep and the paler inside through the openings (narrow shield the candidate; model: 15 to 60 degrees gives desktop 5.1 / 14.8, Quest 9.1 / 21.2, STATED, good to about 3 in 100); the cage's wires read white (no cure by shape found yet).
