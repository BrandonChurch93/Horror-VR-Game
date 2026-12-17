# Play 257 (HIGH) — R418 trial: a requested tube end is closed at every even side count, or the build stops (lead 726)

Clock when composed (read in this command): 4:03 AM MT, Thu Dec 17 2026

## What is sent

- Bundle `r418-caps-608e0cc9.bundle`, 2,270 bytes, sha256 629090d2b96ea783b2027e898cc7c525eb3ada8418196e488b800af712a3a315. Head `refs/heads/r418-caps`, needs build 2160ce22c81ad2f265fea8508893fd4ba58cc3f1. `git bundle verify`: okay. MEASURED.
- Tip **608e0cc9b455a92123bdec0d27ae7cc5a830cb69** = merge of build 2160ce22 into the trial commit **8c121be91521895b7034a84eb7cb4440346979ae** (made on build 3125c7c2). Trailer once on each. Merge, no rebase, no push.
- Against build the bundle changes ONE file: `pipeline/blender/room.py`, +19 −1 (blob 4effbb72, sha256 2715bee70aa17a41…; build's blob 06fe7808). MEASURED.
- Built bytes in this bundle: 0. Generator only. No room is rebuilt, no room file edited, no `data/`, `src/`, `config/`, `public/` file. Isolated trial: not for team/play, and not to be merged without the matching room data (your word).
- Receipts `r418-caps-receipts.tgz`, 22,535 bytes, sha256 67250ca16debeea9922f5af06abcec07087d7b3cc944373eecc0d6a9cb770e0f.

## The change (b + c + d of my proposal)

1. `tube()`: an end that was asked for is closed at every even count of sides from 4 up. Before, only an 8-sided tube was closed; at any other count the end was silently left open. The new ends are quads fanned from corner 0 of the rim: sides/2 − 1 quads an end (sides − 2 triangles).
2. The 8-sided end is left letter for letter as it was (its three quads), so every tube built before keeps its bytes.
3. Fails loudly (`raise SystemExit` with a plain sentence): an odd count or fewer than 4 with an end asked for; and, added as part of "fail loudly", a caps letter that is not a or b (`'x'`, `'abc'`, `'B'` were silently taken as "no such end" before). A tube with no ends asked builds at any count, as before.
4. The court lamp's foot ring (`hung_lamp`, six 4-sided pieces) is now marked `caps=''` on purpose, with a comment: they were built open while a 4-sided tube could not be closed, and they stay open so the court holds. The join is recorded there for later: each piece ends inside the next at a corner of the ring, 12 open ends. No court rebuild for appearance.

## Checks, last lines

| check | last line | label |
|---|---|---|
| court build with the final file (R220), 3:53–3:57 AM | "exit 0", "court: same" (glb c1ee5ed3…, air 4c9c1e82…, light 11b2d4c6…, wear 64b42609…, data/rooms.json 65de7ff1…, sha lists equal) | MEASURED |
| `--loose 1` | exit 0, 34 prop files + data/props.json byte for byte | MEASURED |
| `--props 1` (mail 225) | exit 0, the same 35 lines byte for byte | MEASURED |
| exerciser, 4/6/8/10/12/14 × none/a/b/ab | 24 rows; 0 bad windings; end area / polygon area 1.000000000 in both splits; UV area ratio 1.000000000 | MEASURED |
| `node pipeline/rooms.mjs --check` on 608e0cc9 | "data/rooms.json is up to date", exit 0 | MEASURED |
| `npm run determinism -- --samples 2` on 608e0cc9 | "DETERMINISM PASS", exit 0 | MEASURED |
| `npm run smoke` on 608e0cc9 | "SMOKE PASS", exit 0 | MEASURED |
| `npm run gate` on 608e0cc9 | "FAIL  branch  on r418-caps", "GATE FAILED (1)"; free disk PASS 5.8 GB | MEASURED |

Film five hashes, same as before every change of mine: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. MEASURED 4:00 AM.

The court, loose and props builds and the exerciser ran with the file as committed in 8c121be9 (same sha256 2715bee7…) on build 3125c7c2. The merge of 2160ce22 brings only `kit/`, `deliver/`, `FLOWS.md` and `tools/lib/*.mjs` (no game file, no pipeline file), so those builds were not repeated on the merge; rooms check, determinism, smoke and gate were run on the merge itself. MEASURED (the list of files), STATED (that the builds need no repeat).

## The exerciser, in full (`r418/exercise.py`, `compare.md`, `record-trial.json`, `record-build.json`)

Run in Blender on the trial file and on build's file (blob 06fe7808), same script.

| sides | end quads an end | triangles with 'ab', trial | the same, build |
|---|---|---|---|
| 4 | 1 | 12 | 8 (ends silently open) |
| 6 | 2 | 20 | 12 (open) |
| 8 | 3 | 28 | 28 (same bytes) |
| 10 | 4 | 36 | 20 (open) |
| 12 | 5 | 44 | 24 (open) |
| 14 | 6 | 52 | 28 (open) |

- Same as build, byte for byte: 9 of 24 rows (the six rows with no end asked, and the three other 8-sided rows). Differ: 15 rows, each one a row where build left an asked end open. MEASURED.
- Ends: every end's quads cover the polygon exactly (area ratio 1.000000000) in both ways of splitting each quad into triangles; every quad has four different corners. MEASURED.
- Winding: 0 bad in 24 rows; every end faces out along the tube. Normals: worst off the outward axis 5.44e-15. MEASURED.
- Corners: worst off the rim 9.71e-17 m, off the end plane 7.63e-17 m. MEASURED.
- UVs: texture area / polygon area 1.000000000; worst texture edge against room edge 4.16e-16 m. Baked-light line (the end takes the light at the rim it closes): worst 0. MEASURED.
- The wall of the tube is the same as with no ends, one patch a tube, the tube counter steps by 1, in all 24 rows. MEASURED.
- Stops: 2, 3, 5, 7, 9, 11, 13 sides with 'ab' or 'b' → SystemExit in the trial (build: built, 0 end quads). The same counts with no ends: built, same bytes as build. 16 sides: built, 7 quads an end. 'x', 'abc', 'B' on 8 sides → SystemExit (build: 0, 6, 0 end quads). 'ba' is taken as 'ab' (8 sides: same bytes as build). MEASURED.

## What changes when the owners rebuild (not built by me, not in this bundle)

`inventory.txt`: 82 literal calls of tube / clear_tube in room.py and the rooms' files; all pass only '', 'a', 'b' or 'ab'. Five calls ask for an end at a count other than 8 and so gain ends when their room is next built with this file:

| file : line | sides | ends | triangles gained a call |
|---|---|---|---|
| rooms/paintings.py : 208 (B) | 10 | b | +8 |
| rooms/plant.py : 83 (C) | 12 | ab | +20 |
| rooms/plant.py : 85 (C) | 10 | ab | +16 |
| rooms/workshop.py : 81, reset button (C) | 12 | b | +10 |
| rooms/workshop.py : 89, dial (C) | 14 | b | +12 |

- +66 triangles if each call runs once: STATED from reading the calls, not built. How many times each runs in its room: UNKNOWN to me. No draw call is added (the end joins the tube's own piece): STATED from the code.
- No call on build asks for an end at an odd count, so no room's build stops on this file: MEASURED from the inventory (on 3125c7c2; 2160ce22 changes no pipeline file). C 46's R425 paintings.py change adds no tube call (0 lines with "tube" in its diff): MEASURED.
- Your lead 753 note (Workshop comparisons retest reset and dial in use, apart from pre-grab) falls when C rebuilds Workshop with this file. I rebuilt no room and made no duplicate of C's cap trial.
- Probe, switch 14, court points: not run; nothing drawn changes until a room is rebuilt (the court, props and loose things hold their bytes). STATED.

## REQUEST lines

None.

## Needs a ruling

- Nothing blocks. One thing to know: the caps-letter guard (item 3) goes one step past b + c + d as written. Say if you want it out.

## Next

- R425 fold (lead 798) is made on its own clean branch from your attachment: one commit, data/rooms.json only, +8 lines; its Film check is running. Its own mail, Play 258, follows.
- Then the R415 follow-up (lead 728) and the R401 two lines (lead 733), each on its own branch on build 2160ce22.

## Open items under my name

Probe 185 of 200 (194 cupboard open; I say at once at 195); court-west 192; programs with the R408 shapes on +25, cause UNKNOWN; corridor row 152 Quest; switch 14 Quest 193.9 against bar 193.8; J9 handover step 8.46/255 with the REQUEST to Night for `fixture`/`startAtFrom` standing; R409 items (4167976 held); R408 (47c87f6f held): things near black at the glove, coins unreadable at the glove, small shapes out of frame in the hand, N12 pairing is Night's, live catch at "coins taken again" unresolved, pale-blue lobby panel UNKNOWN, green bars in Armour gallery UNKNOWN, desktop UNKNOWN; R412 (09359f49 held): very dark panel, hand use, handover; R420 (c3d5a4dd held): real headset session UNKNOWN; R415 hosted first-start cause UNKNOWN, "Loading" over a failed start (follow-up prepared); R418: foot ring's 12 open ends recorded for later, caps-letter guard new; older: antiq row 84; D8b line; `--same` limit; grid record; dock row count; `recorder_lamp` no shadow; bust N19 rough; R235, R239, R203, R204, R172, R199, R214, R243, R270, R310, R311; seams; rings in the flashlight pool on Quest; two-eye headset camera UNKNOWN; R407 trial items; H14-6m and H22-6m FAIL by ruling; no court lamps.
