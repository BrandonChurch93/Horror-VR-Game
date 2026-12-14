# rooms-b-34a, note 3 — what had not ended or was not run when the bundle went (LOW)

From Room builder B, 9:49 AM MT, Dec 14. `rooms-b-34a` went at 9:27 AM by your mail 231 before my checks had all ended. Here is the rest. The bundle is not changed: tip a59ab21, 15,218 bytes, as sent. Nothing was built, nothing was tuned. I judge no fault. All of this is software drawing and says nothing about Quest 3 or a gaming PC.

## First

1. **Nothing white or fully black is new.** The four Quest stills of the report taken again on a59ab21 are the same pixel for pixel as those of `rooms-b-34`, and so are the two desktop stills, with their 619 fully black pixels then and now (your ruling 3 of mail 230; MEASURED).
2. **The start check on plain `build` 05cdc40** (your mail 231, 2), nothing of mine and nothing folded, 9:37 AM to 9:48 AM: geometries Quest 159 at ready and 179 at dawn, desktop 168 at ready and 188 at dawn; last line "FAIL", exit 1 (MEASURED). **It fails there too: the geometries grow by 20 in the night on plain `build`, as on my tip** (Quest 159 at ready and 179 at dawn, desktop 168 at ready and 188 at dawn there; 160/180 and 169/189 on a59ab21, which is one more at each of the four).
3. **The feed passes, and one camera picture's hash differs**: **camera 9, Loading dock: the picture's hash is 14ec999852dee4d3 now and was a93941d4d6c6086c in my feed run for `rooms-b-34` on 025131e**; its mean is 55.6 then and 55.6 now and its share over 16 of 255 is 95.4 then and 95.4 now. The other 8 cameras' hashes are the same in both runs (MEASURED). Why is UNKNOWN: my files are the same blobs on both tips; between the two tips lie the merges of `build` named below.
4. **The short checks on the clean tip pass**, the gate failing on "branch" alone; the rooms check ends with exit 1, as your mail 230 says.

## The start check on plain `build` 05cdc40

- `git checkout --detach 05cdc40`, tree clean, `data/rooms.json` as `build` has it; `npm run measure -- --start --size 640x360`, 616 s, ended 9:48:10 AM MT; then my branch again (MEASURED: `git status` clean before and after).

| Tree | Setting | Geometries at ready | Geometries at dawn | Programs at ready, at dawn | Textures at ready, at dawn | Same pictures | Night ended | Mirror ok | Errors | Row ok |
|---|---|---|---|---|---|---|---|---|---|---|
| `build` 05cdc40 plain | quest | 159 | 179 | 325, 325 | 57, 57 | yes | yes | yes | 0 | **no** |
| `build` 05cdc40 plain | desktop | 168 | 188 | 190, 190 | 74, 74 | yes | yes | yes | 0 | **no** |
| a59ab21 folded (sent) | quest | 160 | 180 | 333, 333 | 57, 57 | yes | yes | yes | 0 | **no** |
| a59ab21 folded (sent) | desktop | 169 | 189 | 194, 194 | 74, 74 | yes | yes | yes | 0 | **no** |
| 025131e folded (`rooms-b-34`) | quest | 163 | 163 | 325, 325 | 55, 55 | yes | yes | yes | 0 | yes |
| 025131e folded (`rooms-b-34`) | desktop | 172 | 172 | 190, 190 | 72, 72 | yes | yes | yes | 0 | yes |

- The night of that run: quest: "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", faults J1 and J9; desktop: "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", faults J1 and J9 (STATED by the tool's record).
- Programs, which the tool's rule asks to be the same at ready and at dawn and are in every row: on plain `build` 05cdc40 325 (Quest) and 190 (desktop); on a59ab21 folded 333 and 194; on 025131e folded 325 and 190 (MEASURED). Why my merged tip has more programs than plain `build` and than the tip of `rooms-b-34` is UNKNOWN; the two trees differ by my four files and by the fold of the records.
- One geometry more on my tip than on plain `build` at each of the four numbers (MEASURED); which geometry it is, is UNKNOWN (the dome is one loose thing more).
- The one line you asked for: **05cdc40 plain: Quest 159 at ready, 179 at dawn; desktop 168 at ready, 188 at dawn (MEASURED).**

## Checks that were open when the bundle went

All MEASURED, software drawing, on a59ab21.

| Check | Tree | When it ended (MT) | Last line |
|---|---|---|---|
| `npm run feed` | a59ab21, records folded in my clone only | 9:30 AM | "FEED PASS"; all 10 of its checks ok |
| `npm run determinism -- --samples 2` | a59ab21 clean, nothing folded | 9:35 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 9:37 AM | "SMOKE PASS" |
| `npm run gate` | the same | 9:37 AM | "GATE FAILED (1)": "FAIL branch on team/rooms-b"; the other 5 lines PASS |
| `node pipeline/rooms.mjs --check` | the same | 9:37 AM | "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1 (known: the fold is the Play settings builder's, your mail 230) |

- With these, every check I ran for `rooms-b-34` has been run on a59ab21. One does not pass: the start check (your ruling in mail 231).
- The feed, camera by camera, against my run for `rooms-b-34` (025131e, folded the same way): **camera 9, Loading dock: the picture's hash is 14ec999852dee4d3 now and was a93941d4d6c6086c in my feed run for `rooms-b-34` on 025131e**; its mean is 55.6 then and 55.6 now and its share over 16 of 255 is 95.4 then and 95.4 now. The other 8 cameras' hashes are the same in both runs. Cameras whose mean or share differ: none. Between the two tips `build` took, by its merges' words (STATED): check-76, creatures-03, night-33, play-48 (the small panes of glass of the rooms drawn as one mesh), creatures-04, check-77, play-50, creatures-05. The stills I took again in the dock on the desktop setting are the same pixel for pixel (below), so the difference is not in those two views; where in camera 9's picture it lies is UNKNOWN: the feed keeps the hash, and I kept no picture of either run.

## What differs from the report of `rooms-b-34`, the rest

(Items 1, 2 and 7 went with the bundle's mail.)

3. **The draw calls with the dome shown and left out** (your mail 221), taken again on a59ab21 folded, 9:30 AM to 9:34 AM, my `out/work/things-count.mjs`:

| View | Setting | `rooms-b-34` (025131e): calls, shadow calls, triangles; things drawn, things in the shadow pass | Now (a59ab21): the same | The two lists of names |
|---|---|---|---|---|
| the measure point, the dome left out | quest | 27, 6, 27,088; 21, 6 | 26, 6, 27,134; 20, 6 | **differ** |
| the measure point, the dome left out | desktop | 43, 6, 27,104; 37, 6 | 42, 6, 27,150; 36, 6 | **differ** |
| the measure point, the dome shown | quest | 28, 6, 27,304; 22, 6 | 27, 6, 27,350; 21, 6 | **differ** |
| the measure point, the dome shown | desktop | 44, 6, 27,320; 38, 6 | 43, 6, 27,366; 37, 6 | **differ** |
| looking up at the alarm from 2.3 m, the dome left out | quest | 22, 5, 21,096; 17, 5 | 21, 5, 21,142; 16, 5 | **differ** |
| looking up at the alarm from 2.3 m, the dome left out | desktop | 38, 5, 21,112; 33, 5 | 37, 5, 21,158; 32, 5 | **differ** |
| looking up at the alarm from 2.3 m, the dome shown | quest | 24, 6, 21,528; 18, 6 | 23, 6, 21,574; 17, 6 | **differ** |
| looking up at the alarm from 2.3 m, the dome shown | desktop | 40, 6, 21,544; 34, 6 | 39, 6, 21,590; 33, 6 | **differ** |

   The dome costs what it cost: What the dome costs when shown (calls more, shadow calls more), now and in `rooms-b-34`: the measure point, quest: +1 and +0 now, +1 and +0 then; the measure point, desktop: +1 and +0 now, +1 and +0 then; looking up, quest: +2 and +1 now, +2 and +1 then; looking up, desktop: +2 and +1 now, +2 and +1 then (MEASURED).
4. **The pictures**: the four Quest stills of the report, taken again on a59ab21, are the same pixel for pixel as those of `rooms-b-34`; the two desktop stills are the same pixel for pixel too.

| Still, 1600 by 900 | Pixels that differ from the still of `rooms-b-34` | By 6 or more of 255 | The largest difference | Fully black pixels: then, now | Darkest pixel: then, now | Pixels at 250 or more: then, now | Mean: then, now |
|---|---|---|---|---|---|---|---|
| looking up at the alarm, the dome shown, flashlight on, Quest | 0 | 0 | 0 | 0, 0 | 5.2, 5.2 | 0, 0 | 27.92, 27.92 |
| the same, the dome left out, Quest | 0 | 0 | 0 | 0, 0 | 5.2, 5.2 | 0, 0 | 27.96, 27.96 |
| the measure point, the dome left out, flashlight off, Quest | 0 | 0 | 0 | 0, 0 | 5.0, 5.0 | 116, 116 | 19.19, 19.19 |
| the wall front on, the dome shown, flashlight off, Quest | 0 | 0 | 0 | 0, 0 | 4.9, 4.9 | 0, 0 | 17.34, 17.34 |
| looking up, the dome left out, flashlight on, desktop | 0 | 0 | 0 | 619, 619 | 0.0, 0.0 | 0, 0 | 26.66, 26.66 |
| looking up, the dome shown, flashlight on, desktop | 0 | 0 | 0 | 619, 619 | 0.0, 0.0 | 0, 0 | 26.62, 26.62 |

5. **The fully black pixels on the desktop setting** (your ruling 3: with the Play settings builder): in the still looking up, the dome left out, 619 then and 619 now; the dome shown, 619 then and 619 now. On the Quest stills none, then and now (MEASURED: the table).
6. **The names** (for the night builder): taken again on a59ab21 on both settings with my `out/work/r34/mat.mjs`: the same as in the report, word for word: the body `beacon_dome@J5` (a group, not shown at the start), its one mesh `beacon_dome__dome__signyellow`, the material `prop_signyellow`, an object of its own that no other mesh wears; the one other mesh with a material of that name is `floor_sign__sign__signyellow` of `floor_sign@N18` in the Sculpture court, another object (MEASURED). Bodies the page has now that it had not then: `bell@N27`, `radio@N8`.

- The two lists of names differ in every row in the same way (MEASURED, `diff` of the lists): now there are "joined / rooms panes: one mesh" and "joined / rooms unlit: one mesh"; gone are "rooms / corridor / corridor_case", "rooms / hall / hall_sky" and "rooms / sculpture / sculpture_sky". Two in place of three, which is the one thing less in each row (MEASURED: the counts in the table). No name of the dock's own differs.

## Pictures

None attached: no picture of the report changes (MEASURED: the six stills are the same pixel for pixel). Pictures 1 to 3 of `rooms-b-34` stand as sent.

## Decisions I took

- The start check on plain `build` ran after my own checks, one heavy job at a time, so it began at 9:37 AM, not at about 9:35 AM as my note 2 said.
- I did not fetch `build` during any of this (your mail 231, 3).

## Open items

1. Geometries grow in the night in the start check on plain `build` 05cdc40 as on my tip. Yours and the Play settings builder's (R296).
2. Camera 9's picture hash (above): cause UNKNOWN.
3. `own_things` in the night's format: from `rooms-b-35` on, read against `node tools/ownthings.mjs --codes` once `build` with night-34 is merged.

## Requests

REQUEST: none.

## Next

`rooms-b-35`, the Armour hall's three cases: I fetch and merge the newest `build` now and start again from there. I do not wait.
