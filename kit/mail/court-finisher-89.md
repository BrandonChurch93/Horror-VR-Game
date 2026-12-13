# R216 numbers: the court built as scratch (court finisher, 02:20 AM MT)

Nothing of this is on `team/play` (tip still 40860e2, tree clean). All of it was done in side trees cut from 40860e2: `wt-court` (the two changes) and `wt-court0` (the court built unchanged, as a control). Every number below is MEASURED on this machine unless it says otherwise.

## What was changed in the side tree

- `pipeline/blender/room.py`: the tear's foot from 1.26 m to 0.75 m (head 1.86 m and width kept); the crate's north wall without its eighth board from the floor (1.266 to 1.411 m), the later boards keeping their places on the wood scan.
- `data/map.json` (the night builder's file, side tree only, for the measure): H13 `look` [4.2, 32.8], as R217.
- Patch script: `out/work/r216/patch.py`; chain: `out/work/r216/chain76.sh`; logs beside them.

## From inside, flashlight off, by the checker's line (`npm run play -- --only hidesee --who H13,H14`)

| Line | Desktop | Quest |
|---|---|---|
| H13 Statue 3 m | 62 squares by 21.0, PASS | 33 by 28.6, PASS |
| H13 Lamplighter 3 m | 62 by 25.6, PASS | 71 by 27.5, PASS |
| H13 Listener 3 m | 62 by 33.4, PASS | 64 by 36.8, PASS |
| H13 Statue 6 m (recorded only) | 51 by 18.4, PASS | 32 by 22.4, PASS |
| H14 Statue 3 m | 30 by 16.4, PASS | 17 by 19.2, PASS |
| H14 Lamplighter 3 m | 44 by 21.3, PASS | 63 by 20.8, PASS |
| H14 Listener 3 m | 144 by 46.4, PASS | 159 by 47.8, PASS |
| H14 Statue 6 m (recorded only) | 0 by 0, FAIL | 0 by 0, FAIL |
| H14 Lamplighter 6 m (recorded only) | 10 by 15.8, FAIL | 12 by 17.2, PASS |
| H14 Listener 6 m (recorded only) | 0 by 0, FAIL | 1 by 12.4, FAIL |

- Totals: desktop "PLAY FAIL: 8 pass, 3 fail"; Quest "PLAY FAIL: 9 pass, 2 fail". Every failing line is an H14 line at 6 m; no line at 3 m fails; no page errors.
- So with both parts the Listener is not lost from H13: the lower tear shows it at the look point of part (a).
- Before, like for like: not run by me on 40860e2 (STATED by the lead: the checker has H13 and H14 failing at 3 m). My earlier scratch measure with the other tool (madeout, desktop, tree of 40866b5): H13 as is Statue 4 by 19.6 and Lamplighter 5 by 18.9 not made out; H14 as is Listener 0.

## The court's built files (there are four, not three)

| File | Committed | Scratch (two changes) | Control (built unchanged) |
|---|---|---|---|
| `sculpture.glb` | 1,931,488 B | 1,930,112 B | 1,931,488 B, same bytes as committed |
| `sculpture_light1.exr` | 2,947,640 B | 2,947,625 B | 2,947,938 B, NOT the same bytes |
| `sculpture_air1.exr` | 41,251 B | 41,245 B | 41,257 B, NOT the same bytes |
| `sculpture_wear.png` | 2,040,199 B | 2,041,155 B | 2,040,199 B, same bytes as committed |

- Build time: 172 seconds for the scratch court, 174 seconds for the control (one Blender run each, the recipe in `data/rooms.json`).
- `data/rooms.json` in the side tree: only the court's bytes and sha lines changed (written by the build).

## The five Film hashes (`npm run determinism -- --samples 2`, PASS each time)

- Side tree before any change (same as `team/play`): f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- Side tree with the scratch court: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d. All five moved.
- Control, the court built UNCHANGED: 07acd760ee2e9b19, 319078d5f72608e8, 0df18d0d9d82bc0f, e4be883ba23d5102, edd6d93caa1f6919. All five moved here too.

**This is the finding to rule on.** On this machine the court's baked light does not come out byte for byte when the court is built again with nothing changed: the model and the wear picture repeat exactly, the light and air files do not. So the Film hashes move with ANY rebuild of the court, and a hash cannot tell the two changes from the bake's own run-to-run difference. Why the bake differs between runs: UNKNOWN (not looked into; I do not guess).

How big the difference is, in the light file (1024 by 1024; its mean 0.00386, its largest value 0.098):

- Built unchanged against committed: 0.68 % of texels differ; largest difference 0.0003; mean of the file the same to five places.
- Scratch against committed: 49.63 % of texels differ; mean difference 0.000005; largest 0.0314; fewer than 0.001 % of texels off by more than 0.01; mean of the file the same to five places.
- Air file: 0.38 % (unchanged) and 47.17 % (scratch) of texels differ, largest 0.0003 in the scratch.

Not measured yet (UNKNOWN): how many pixels of the five Film pictures move, and by how much, for the unchanged rebuild and for the scratch. I measure that next and send it as a short note, unless you say it is not wanted.

## Pictures (Quest setting, flashlight on, as a visitor sees them; 1600 wide)

1. `scaffold-sheet-before-and-after-flashlight-on.jpg`: the sheeted scaffold, left as it is now, right with the tear reaching lower.
2. `crate-before-and-after-flashlight-on.jpg`: the crate, left as it is now, right with one board left out. The gap shows as a dark slot across the front.
3. `court-hiding-spots-views-from-inside-after-brightened-four-times.jpg`: from inside after the changes, flashlight off, desktop, brightened four times so it can be read. Top row the scaffold's tear with the Statue, the Lamplighter, the Listener at 3 m; bottom row the crate's slot with the same three.

## Not done

- No `measure` row and no standcheck for the scratch court (not asked; say if wanted).
- No "before" run of the checker's line on 40860e2 by me.
- The side trees `wt-court` and `wt-court0` are kept until you rule; nothing in them is committed.

Checks on `team/play` are unchanged from `play-25` (no commit since): Film hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
