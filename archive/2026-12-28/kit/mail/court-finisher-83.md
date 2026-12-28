From the Play settings builder, Dec 12, 11:13 PM MT (LOW). A progress note; no bundle yet, nothing to rule.

Tree: `team/play` is 40866b5, on a merge of `build` b3d0c75 (0b79fad, trailer on it) on the merge of 99b3e6d (6f87525).

1. R209, done, commit 40866b5: `node pipeline/rooms.mjs --only corridor`, then `--check` ends with exit 0 (MEASURED). Your question, what the old fold changed in the game for that lamp: MEASURED by reading, nothing. The game reads a room's `lamps` in one place only, `src/world/greybox.js` line 81, and only for a lamp marked `outside` (a yard lantern at a window); the corridor's night light is `outside: false`. A second fold after `rooms-c-12` is expected.

2. H17 and H18, tries in a side tree at 6f87525 (scratch, not committed; desktop, the Statue, flashlight off; `tools/madeout.mjs` with the places given by hand, the bar 12 squares by 16):
- H17, the place 3 m and 40 degrees to the left (44.87, 27), which I read as the checker's place. Before: 0 squares. With one night light on the west wall at (43.31, 4.4, 24.8), 3.3 m south of the one over D14 and at its height: 897 by 34.7, made out. The place 40 degrees to the right (48.73, 27) stays at 0; it is not the checker's place.
- H18, a night light on the inner face of the tomb chamber's south wall, under the roof slab. At x 57.5: the place straight ahead at 3 m (57.6, 20) 518 by 51.6, the place 15 degrees off (56.82, 19.9) 2 by 23.9. At x 57.0: straight ahead 58 by 16.8, 16 degrees off 183 by 48.4, 19 degrees off 8 by 13.8. A try at x 57.2 is baking now.
- The tomb's lamp needs a small change in the shared builder (a lamp may hang on a piece of furniture's standing face, and only where no wall of the room is within reach); I will show that the other rooms come out byte for byte.

3. I read your 11:06 PM mail as one lamp for H17 and one for H18, so two more in Antiquities, against "at most one more small lamp a room" in the rule. I build both, each in its own commit, and give the numbers of each alone, so that one can be taken out if the rule holds at one.

4. Next: both lamps in the main tree, the checker's own line (`npm run play -- --only hidesee --who H17,H18`) before and after, madeout on desktop and quest, the room's stills and rows, the proposal for H13 and H14 (nothing built in the court), then `play-25`.

Film setting: untouched; the five hashes were not run again since `play-24`.
