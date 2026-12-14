# play-39: the fold of the Loading dock (asked 10:52 PM MT)

Tip a255581 on team/play, on build a5a9fa5. Bundle `play-39.bundle`: 1,737 bytes, sha256 71388bab6682a43e7cc16e9f772b811637fc022595820abe89d8a581ac1b1989, `git bundle verify`: okay. It needs a5a9fa5 and fe4581a (both on build).

## Commits in the bundle

- 79ffafc: merge of build a5a9fa5 into team/play (trailer on it).
- a255581: `data/rooms.json` only, 19 lines in, 8 out, written by `node pipeline/rooms.mjs`. No built file, no other file. Built bytes new in this bundle: 0.

## What the fold changed (MEASURED, entry by entry against 79ffafc)

The dock's entry and no other:

- file: 322,892 to 326,320 B, sha256 e5a81b67 to c806b14a
- light: 841,064 to 861,351 B, sha256 2111c4f5 to 57de0dbb, made for c806b14a
- air: 19,889 to 19,991 B, sha256 b11d4fd3 to 0a3d595c, made for c806b14a
- lamps: two to three; the new one at [5.2, 3.4, 7.3], kind night, fitting false, outside false
- own: gains `hung_light_shade: rough`

Before the fold `node pipeline/rooms.mjs --check` ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## The six checks on the folded tree (MEASURED; files as in a255581, run before the commit on 79ffafc + the fold)

1. `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`
2. `npm run determinism -- --samples 2`: `DETERMINISM PASS`; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as the lead's.
3. `npm run smoke`: `SMOKE PASS`
4. `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
5. `npm run measure -- --point dock`: Quest 27 calls one eye, 48 for the two-eye frame of 200, "under"; desktop 43 calls, "under".
6. A Quest still of the dock (eye 11.2, 1.62, 9.2 toward 3.5, 2.2, 6.6, flashlight off, no creatures): 47 calls, no errors.

Tree clean after the run (tracked `out/` files restored).

## Draw calls of the dock on the Quest setting (MEASURED, the measure point `dock`)

| Tree | one eye | two-eye frame of 200 | triangles one eye | triangles two eyes |
|---|---|---|---|---|
| build a7436de (before rooms-b-29), in a side tree | 27 | 48 | 25,276 | 40,110 |
| 79ffafc (a5a9fa5 merged, before the fold) | 27 | 48 | 25,356 | 40,230 |
| the fold (a255581's files) | 27 | 48 | 25,356 | 40,230 |

The hung light costs no draw call at this point: 80 triangles for one eye, 120 for two. Desktop: 43 calls in all three; 25,292 triangles before the light, 25,372 after.

## One thing the lead should know: the fold changes no pixel here

MEASURED: the Quest still of the dock is the same picture before and after the fold (sha256 3278844d8a6e3888 both times), and the measure rows are the same. The third light was already drawn on a5a9fa5 before the fold: the game loads `rooms/dock.glb` and its two sheets by name, and rooms-b-29 had put the new files under the same names.

STATED (from reading `src/`, not from a run of every view): the only place the game's code reads a room's `lamps` is `src/world/greybox.js` line 82, for a lantern hung outside a window; none of the dock's three is outside. So the fold brings the list's records into line (bytes, sha256, lamps, own) and makes the rooms check pass; it should not move H2 or H1 for the hand-play checker. MEASURED by a search: no file under `tools/` and no `pipeline/*.mjs` holds the word `lamps`, so no checking tool reads it from the list either.

## Picture (looked at in full)

`loading-dock-before-after.jpg`, 1,600 px wide, JPG 88: the Loading dock from its measure point looking down the lane south of the van, flashlight off, Quest setting. Left: build a7436de, two night lights. Right: now, the third light hung over the lane. Top row as drawn, bottom row brightened four times to show what is there. The van's side, the lane's floor and the door wall take the new light; the square shade on its stem is seen under the ceiling.

## R220

No `room.py` in this bundle; nothing built.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239; R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; outline recipe for standcheck; R270 set aside; R272 deferred; two lamps in Antiquities, H17, H18, hall-arch 9 bytes; Statue at 6 m from H14. For the court's quality round: glass in the film's sweep and the paler inside through the openings (narrow shield the candidate; model: 15 to 60 degrees gives desktop 5.1 / 14.8, Quest 9.1 / 21.2, STATED, good to about 3 in 100); the cage's wires read white (no cure by shape found yet).
