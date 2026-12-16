# rooms-b-47 (HIGH), Room builder B: the Loading dock, piece 477-1 (the hoist button of J5 under the flashlight)

Written 11:02 PM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- `rooms-b-47.bundle`: `git bundle create rooms-b-47.bundle origin/build..team/rooms-b`, verified with `git bundle verify`. `origin/build` in my clone is 507d42a, which holds neither `rooms-b-45` nor `rooms-b-46` yet, so the bundle holds eight commits: the six of `rooms-b-46` as sent (the last of them 7e76ee0) and two new ones. Each has the trailer once.
- The bundle: 2,808,955 bytes, sha256 80df61af4582a6f6f4c4b8c6ee053127a80bd14675107e396c02dfe437fe6e23 (MEASURED); `git rev-list --count origin/build..team/rooms-b` gives 8.
- **7826abe** (8:48 PM): my merge of `build` 507d42a on top of `rooms-b-46`. "Before" in this mail is this tree; the three tries were built and measured on it.
- **5a326c7**, the tip (9:47 PM): "Loading dock: the hoist button of fault J5 gets a dark cap (piece 477-1)". The six checks, the after rows and the after pictures are of this tip.
- **Which build it holds: 507d42a.** When I looked last (11:02 PM MT, a fetch that moves nothing in my clone) `build` on GitHub was 507d42a, the build the tip holds.
- The tip against `build` 507d42a: twelve files. Three are this piece's: `pipeline/blender/rooms/dock.py` (also in `rooms-b-45`), `public/props/hoist_button.glb` and `data/props.json` (the one entry `hoist_button`; your mail 221 lets a loose thing's file and its one entry be mine). The other nine are the rooms' files of `rooms-b-45` (the dock) and `rooms-b-46` (the Lobby), untouched by the merge and by this piece.
- The bytes of the built files the bundle carries, file by file, on `build` 507d42a then and on the tip now (MEASURED, `git cat-file -s`): `public/props/hoist_button.glb` 9,692 then, 9,696 now; `public/rooms/dock.glb` 369,320 then, 374,652 now; `public/rooms/dock_air.exr` 19,993 then, 20,010 now; `public/rooms/dock_light.exr` 866,198 then, 871,690 now; `public/rooms/lobby.glb` 523,196 then, 526,464 now; `public/rooms/lobby_air.exr` 43,807 then, 43,770 now; `public/rooms/lobby_light.exr` 934,076 then, 934,586 now. Only the first is of this piece; no file is over 50 MB.
- `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf on `build` 507d42a and on the tip. `look.bake.level` is 3.0 and `config/showcase.json` is the build's. `data/materials.json` is the build's: no new material. No new part: the button is one part as before.

## 477-1, what was changed

One word in the dock's file: the loose button's one part is `button__turned` where it was `button__metal`. `turned` is a surface that exists in `data/materials.json` under "props" ({"tex": "wood_table_worn", "tint": "#89aaff", "gain": 2.0, "rough": 0.45, "normal": 1.0}); until now it was worn by `bust_pedestal`. It is new to the dock. The comments of the file say why.

- What it is in the room: an old push button with a dark cap (dark turned wood, or what an old dark cap of a button looks like) on the painted metal station. Under the flashlight the cap is darker than the plate behind it where the metal button was a little lighter than the plate over most of its face.
- **Place, travel, box and grip do not change.** `BUTTON = (0.24, 1.25, 7.7)` (x, height, z of the line it slides along at the station's face), `SEAT, HEAD, WAY = 0.006, 0.028, 0.005` (metres), the entry's box [[-0.02, -0.02, 0.001], [0.02, 0.02, 0.028]] and its place [{"code": "J5", "room": "dock", "rot": 90.0, "x": 0.24, "y": 1.25, "z": 7.7}] are as they were; the room's record still says for J5: {"axis": "z", "body": "hoist_button", "from": 0.0, "grip": [0.0, 0.0, 0.028], "kind": "slide", "to": -0.005}. The shape is the same lathe, point for point. Nothing for the VR builder or the night builder to follow.
- The file: `public/props/hoist_button.glb` 9,696 bytes, sha256 eb99924414a64f1dc951474c510a2520b879044e8eb486dc9c987db1fe12e65f (before: 9,692 bytes, 5fd58961799a14284998b09d4bdbd21681ebfa85ecf9fdd300ffaad48bc5fa49). Built twice with `--room dock --props 1`: the second build changed no file (`out/work/r47/apply.log`). Of the 32 files under `public/props` only this one differs from 7826abe, and of `data/props.json` only the entry `hoist_button`, in three fields: `bytes` 9692 then, 9696 now; `parts` ["button__metal"] then, ["button__turned"] now; `sha256` 5fd58961799a1428… then, eb99924414a64f1d… now. Your mail 225: the other loose shapes' bytes hold.
- **No room record changes.** I built the dock again with the changed file (`--room dock --bake 512 --bake-samples 64`; 41 s on four threads, read off my terminal and written in my log): `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr` and `data/rooms/dock.json` came out byte for byte as `rooms-b-45` sent them (`out/work/r47/dock-before.sha` and `dock-after.sha` are the same).
- No light of its own, no glow: the surface has none (`turned` above), and the picture with the button is never lighter than the same picture without it (the table of the whole pictures below).
- **The upper button of the station is the room's own (baked, the room's metal) and stays as it was.** So the two buttons of the station now differ in look: the upper pale metal, the lower dark. Said plainly because Brandon will see it (picture 3).
- Draw calls: one part, as before: one call in the picture and one in the shadow map. My own counter of one live frame from 1 m before the station (`out/work/things-count.mjs`, Quest setting; no night runs in that page, and it draws the button) lists the button once in the picture and once in the shadow map, as `1  props / hoist_button@J5 / hoist_button__button__metal` before and as `1  props / hoist_button@J5 / hoist_button__button__turned` after; the frame had 25 calls in the picture and 7 in the shadow map before, 25 and 7 after.

## 477-1, the rows (the hand-play checker's own check, run by me)

`npm run play -- --only buttons --who J5`, kept out of the record with `--to`, the records folded in my clone only. The bar, as your mail 477 has it and as the row says: half of its own pixels or more differ by more than 12 of 255 from the same picture without the button, and those differ by 16 or more in the mean; brightness alone. Its own pixels are those that differ by more than 2. Both halves of the blink count and the worse half decides.

**How I read "5 in 100 to spare"**, the plainest reading: the count is at least 1.05 times half of its own pixels (rounded up), and the mean is at least 16.8. If you read it another way, the numbers are all here. "x of y by m" = x pixels over 12, of y of its own, differing by m in the mean. The worse half is the one with the smaller share of its own pixels.

Flashlight on (the row `J5-hoist-lit-1m`; the stand of the job is the checker's second place beside the row, the player at [0.9, 7.7], the eyes 0.76 m from the button):

| Tree | Setting | 1 m, the worse half | 1 m, the other half | Stand of the job (0.76 m), the worse half | Stand, the other half |
|---|---|---|---|---|---|
| Before: the button in the room's metal (7826abe) | Quest | 96 of 150 by 18.0: passes with 5 in 100 to spare | 109 of 153 by 20.0 | 164 of 283 by 15.1: FAIL | 238 of 295 by 20.4 |
| Before: the button in the room's metal (7826abe) | desktop | 86 of 147 by 16.3: passes, with less than 5 in 100 to spare | 97 of 150 by 18.2 | 125 of 280 by 14.4: FAIL | 226 of 295 by 18.8 |
| Try A: the whole button in the beacon's yellow paint (`signyellow`); not kept | Quest | 157 of 157 by 117.4: passes with 5 in 100 to spare | 157 of 157 by 119.2 | 303 of 303 by 146.7: passes with 5 in 100 to spare | 303 of 303 by 147.7 |
| Try A: the whole button in the beacon's yellow paint (`signyellow`); not kept | desktop | 160 of 760 by 122.9: FAIL | 157 of 452 by 120.7 | 396 of 2024 by 121.2: FAIL | 303 of 1155 by 150.7 |
| Try B: a domed head, still the room's metal; not kept | Quest | 72 of 134 by 19.5: passes with 5 in 100 to spare | 97 of 138 by 24.4 | 150 of 244 by 23.3: passes with 5 in 100 to spare | 196 of 254 by 30.0 |
| Try B: a domed head, still the room's metal; not kept | desktop | 56 of 132 by 18.9: FAIL | 92 of 138 by 22.0 | 145 of 243 by 21.7: passes with 5 in 100 to spare | 184 of 254 by 28.5 |
| Try C: the shape as it was, in the dark turned wood (`turned`), built on 7826abe before the commit | Quest | 157 of 157 by 43.7: passes with 5 in 100 to spare | 157 of 157 by 47.5 | 288 of 302 by 31.0: passes with 5 in 100 to spare | 292 of 303 by 37.0 |
| Try C: the shape as it was, in the dark turned wood (`turned`), built on 7826abe before the commit | desktop | 151 of 157 by 39.6: passes with 5 in 100 to spare | 155 of 157 by 41.6 | 285 of 302 by 28.9: passes with 5 in 100 to spare | 288 of 302 by 34.1 |
| **After: the commit 5a326c7** (the same bytes as try C) | Quest | 157 of 157 by 43.7: passes with 5 in 100 to spare | 157 of 157 by 47.5 | 288 of 302 by 31.0: passes with 5 in 100 to spare | 292 of 303 by 37.0 |
| **After: the commit 5a326c7** (the same bytes as try C) | desktop | 151 of 157 by 39.6: passes with 5 in 100 to spare | 155 of 157 by 41.6 | 285 of 302 by 28.9: passes with 5 in 100 to spare | 288 of 302 by 34.1 |

Flashlight off (the row `J5-hoist-dark-1m`):

| Tree | Setting | 1 m, the worse half | 1 m, the other half | Stand of the job (0.76 m), the worse half | Stand, the other half |
|---|---|---|---|---|---|
| Before: the button in the room's metal (7826abe) | Quest | 132 of 153 by 29.4: passes with 5 in 100 to spare | 136 of 150 by 31.0 | 272 of 295 by 30.5: passes with 5 in 100 to spare | 275 of 283 by 32.5 |
| Before: the button in the room's metal (7826abe) | desktop | 121 of 150 by 28.2: passes with 5 in 100 to spare | 125 of 147 by 29.6 | 261 of 295 by 29.0: passes with 5 in 100 to spare | 267 of 280 by 30.5 |
| Try A: the whole button in the beacon's yellow paint (`signyellow`); not kept | Quest | 157 of 157 by 139.3: passes with 5 in 100 to spare | 157 of 157 by 146.6 | 303 of 303 by 146.7: passes with 5 in 100 to spare | 303 of 303 by 154.4 |
| Try A: the whole button in the beacon's yellow paint (`signyellow`); not kept | desktop | 300 of 760 by 91.5: FAIL | 322 of 452 by 82.9 | 632 of 2024 by 88.4: FAIL | 685 of 1155 by 79.6 |
| Try B: a domed head, still the room's metal; not kept | Quest | 121 of 138 by 41.1: passes with 5 in 100 to spare | 126 of 134 by 43.6 | 230 of 254 by 43.1: passes with 5 in 100 to spare | 239 of 244 by 45.3 |
| Try B: a domed head, still the room's metal; not kept | desktop | 114 of 138 by 39.4: passes with 5 in 100 to spare | 117 of 132 by 41.7 | 220 of 254 by 41.2: passes with 5 in 100 to spare | 226 of 243 by 43.3 |
| Try C: the shape as it was, in the dark turned wood (`turned`), built on 7826abe before the commit | Quest | 147 of 157 by 31.9: passes with 5 in 100 to spare | 150 of 157 by 36.7 | 280 of 303 by 34.0: passes with 5 in 100 to spare | 284 of 302 by 39.2 |
| Try C: the shape as it was, in the dark turned wood (`turned`), built on 7826abe before the commit | desktop | 136 of 157 by 30.1: passes with 5 in 100 to spare | 141 of 157 by 33.7 | 276 of 302 by 31.4: passes with 5 in 100 to spare | 282 of 302 by 35.4 |
| **After: the commit 5a326c7** (the same bytes as try C) | Quest | 147 of 157 by 31.9: passes with 5 in 100 to spare | 150 of 157 by 36.7 | 280 of 303 by 34.0: passes with 5 in 100 to spare | 284 of 302 by 39.2 |
| **After: the commit 5a326c7** (the same bytes as try C) | desktop | 136 of 157 by 30.1: passes with 5 in 100 to spare | 141 of 157 by 33.7 | 276 of 302 by 31.4: passes with 5 in 100 to spare | 282 of 302 by 35.4 |

- **Quest, flashlight on, 1 m, the worse half: 96 of 150 by 18.0 then, 157 of 157 by 43.7: passes with 5 in 100 to spare now. From the stand of the job (0.76 m): 164 of 283 by 15.1: FAIL then, 288 of 302 by 31.0: passes with 5 in 100 to spare now.**
- Quest, flashlight off, 1 m, the worse half: 132 of 153 by 29.4: passes with 5 in 100 to spare then, 147 of 157 by 31.9: passes with 5 in 100 to spare now; from the stand: 272 of 295 by 30.5: passes with 5 in 100 to spare then, 280 of 303 by 34.0: passes with 5 in 100 to spare now.
- **desktop, flashlight on, 1 m, the worse half: 86 of 147 by 16.3 then, 151 of 157 by 39.6: passes with 5 in 100 to spare now. From the stand of the job (0.76 m): 125 of 280 by 14.4: FAIL then, 285 of 302 by 28.9: passes with 5 in 100 to spare now.**
- desktop, flashlight off, 1 m, the worse half: 121 of 150 by 28.2: passes with 5 in 100 to spare then, 136 of 157 by 30.1: passes with 5 in 100 to spare now; from the stand: 261 of 295 by 29.0: passes with 5 in 100 to spare then, 276 of 302 by 31.4: passes with 5 in 100 to spare now.
- **Your question about the stand of the job (0.76 m):** the change that passes at 1 m passes there too, in both halves, on both settings, with more than 5 in 100 to spare. Before, the worse half failed there on both settings (the table).
- Every one of the sixteen cells of the after rows (two settings, flashlight on and off, 1 m and stand, two halves) passes with 5 in 100 to spare by my reading; none is on the bar. The rows of the commit read the same as try C's to the digit (the same bytes).
- The checker's second count, the button's own pixels beside the game's aiming dot alone (the dot is 4 by 4 pixels in the middle of the picture and lies on the button), after, of the tip:
  Quest, J5-hoist-dark-1m, this half: 131 pixels over 12, by 33.2 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 152 pixels over 12, by 44.7 (the greatest of red, green, blue).
  Quest, J5-hoist-dark-1m, the bright half: 134 pixels over 12, by 38.2 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 154 pixels over 12, by 50 (the greatest of red, green, blue).
  Quest, J5-hoist-lit-1m, this half: 141 pixels over 12, by 45.7 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 157 pixels over 12, by 46.6 (the greatest of red, green, blue).
  Quest, J5-hoist-lit-1m, the first picture: 141 pixels over 12, by 49.6 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 157 pixels over 12, by 51.9 (the greatest of red, green, blue).
  desktop, J5-hoist-dark-1m, this half: 120 pixels over 12, by 31.6 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 150 pixels over 12, by 38.7 (the greatest of red, green, blue).
  desktop, J5-hoist-dark-1m, the bright half: 125 pixels over 12, by 35.2 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 152 pixels over 12, by 42.4 (the greatest of red, green, blue).
  desktop, J5-hoist-lit-1m, this half: 135 pixels over 12, by 41.6 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 155 pixels over 12, by 41 (the greatest of red, green, blue).
  desktop, J5-hoist-lit-1m, the dim half: 139 pixels over 12, by 43.5 of its 141 pixels beside the dot; made out: yes. Colour beside brightness: 156 pixels over 12, by 44.4 (the greatest of red, green, blue).

### What the button reads, and that nothing is lighter

My own count of the checker's two pictures of each instant (with the button; the same instant with it left out), 960 by 540, brightness alone. It gives the checker's counts to the digit. "Lighter" and "darker" are the button's pixels that differ by more than 12 from the plate behind, each way.

| Tree, setting, 1 m | Picture | Its own pixels | Lighter than behind by more than 12 | Darker by more than 12 | The button, mean of 255 | Behind it | The button's brightest pixel | Whole picture, mean: with the button | without it | Pixels of 250 and more: with; without |
|---|---|---|---|---|---|---|---|---|---|---|
| Before (7826abe), Quest | flashlight on, first picture | 153 | 92 | 17 | 102.7 | 92.8 | 163.0 | 96.187 | 96.184 | 0; 0 |
| Before (7826abe), Quest | flashlight on, second picture | 150 | 77 | 19 | 90.1 | 83.9 | 158.2 | 70.870 | 70.868 | 0; 0 |
| Before (7826abe), Quest | flashlight off, first picture | 155 | 115 | 17 | 89.6 | 69.2 | 152.9 | 121.404 | 121.398 | 0; 0 |
| Before (7826abe), Quest | flashlight off, second picture | 155 | 115 | 21 | 100.4 | 79.2 | 161.3 | 132.404 | 132.397 | 0; 0 |
| Before (7826abe), desktop | flashlight on, first picture | 150 | 87 | 10 | 106.5 | 97.0 | 164.0 | 82.553 | 82.551 | 0; 0 |
| Before (7826abe), desktop | flashlight on, second picture | 147 | 72 | 14 | 93.8 | 87.8 | 159.2 | 60.344 | 60.342 | 0; 0 |
| Before (7826abe), desktop | flashlight off, first picture | 154 | 114 | 7 | 91.5 | 71.8 | 154.0 | 105.224 | 105.218 | 0; 0 |
| Before (7826abe), desktop | flashlight off, second picture | 154 | 114 | 11 | 102.7 | 82.1 | 160.3 | 116.003 | 115.997 | 0; 0 |
| Try A, yellow, Quest | flashlight on, first picture | 157 | 157 | 0 | 211.9 | 92.7 | 226.5 | 96.220 | 96.184 | 0; 0 |
| Try A, yellow, Quest | flashlight on, second picture | 157 | 157 | 0 | 200.9 | 83.6 | 215.6 | 70.904 | 70.868 | 0; 0 |
| Try A, yellow, Quest | flashlight off, first picture | 157 | 157 | 0 | 215.7 | 69.1 | 233.4 | 121.442 | 121.398 | 0; 0 |
| Try A, yellow, Quest | flashlight off, second picture | 157 | 157 | 0 | 218.4 | 79.1 | 235.6 | 132.440 | 132.397 | 0; 0 |
| Try A, yellow, desktop | flashlight on, first picture | 760 | 160 | 0 | 129.7 | 100.7 | 226.9 | 82.603 | 82.551 | 0; 0 |
| Try A, yellow, desktop | flashlight on, second picture | 452 | 157 | 0 | 132.3 | 88.2 | 216.5 | 60.387 | 60.342 | 0; 0 |
| Try A, yellow, desktop | flashlight off, first picture | 1883 | 300 | 0 | 91.8 | 73.8 | 233.7 | 105.302 | 105.218 | 0; 0 |
| Try A, yellow, desktop | flashlight off, second picture | 2019 | 322 | 0 | 101.9 | 85.2 | 235.4 | 116.080 | 115.997 | 0; 0 |
| Try B, dome, Quest | flashlight on, first picture | 138 | 66 | 31 | 99.8 | 93.0 | 176.2 | 96.186 | 96.184 | 0; 0 |
| Try B, dome, Quest | flashlight on, second picture | 134 | 49 | 23 | 87.8 | 83.9 | 168.6 | 70.869 | 70.868 | 0; 0 |
| Try B, dome, Quest | flashlight off, first picture | 138 | 83 | 38 | 86.3 | 69.8 | 185.5 | 121.402 | 121.398 | 0; 0 |
| Try B, dome, Quest | flashlight off, second picture | 141 | 84 | 42 | 95.0 | 79.6 | 192.1 | 132.402 | 132.397 | 0; 0 |
| Try B, dome, desktop | flashlight on, first picture | 138 | 64 | 28 | 103.4 | 97.0 | 176.2 | 82.552 | 82.551 | 0; 0 |
| Try B, dome, desktop | flashlight on, second picture | 132 | 40 | 16 | 91.3 | 87.7 | 167.5 | 60.343 | 60.342 | 0; 0 |
| Try B, dome, desktop | flashlight off, first picture | 139 | 83 | 31 | 88.0 | 72.2 | 184.2 | 105.223 | 105.218 | 0; 0 |
| Try B, dome, desktop | flashlight off, second picture | 141 | 83 | 34 | 97.9 | 82.5 | 190.1 | 116.001 | 115.997 | 0; 0 |
| After (5a326c7), Quest | flashlight on, first picture | 157 | 0 | 157 | 45.2 | 92.7 | 131.5 | 96.170 | 96.184 | 0; 0 |
| After (5a326c7), Quest | flashlight on, second picture | 157 | 0 | 157 | 39.9 | 83.6 | 129.9 | 70.855 | 70.868 | 0; 0 |
| After (5a326c7), Quest | flashlight off, first picture | 157 | 0 | 147 | 38.9 | 69.1 | 125.5 | 121.389 | 121.398 | 0; 0 |
| After (5a326c7), Quest | flashlight off, second picture | 157 | 1 | 149 | 44.0 | 79.1 | 127.8 | 132.387 | 132.397 | 0; 0 |
| After (5a326c7), desktop | flashlight on, first picture | 157 | 0 | 155 | 55.5 | 96.7 | 136.5 | 82.538 | 82.551 | 0; 0 |
| After (5a326c7), desktop | flashlight on, second picture | 157 | 0 | 151 | 48.8 | 87.3 | 134.8 | 60.330 | 60.342 | 0; 0 |
| After (5a326c7), desktop | flashlight off, first picture | 157 | 0 | 136 | 44.5 | 71.6 | 130.5 | 105.210 | 105.218 | 0; 0 |
| After (5a326c7), desktop | flashlight off, second picture | 157 | 0 | 141 | 50.9 | 82.0 | 133.7 | 115.987 | 115.997 | 0; 0 |

- After, in all eight pictures the picture with the button is darker than the one without it, by 0.008 to 0.014 of 255 in the mean of the whole picture; the button's brightest pixel is 136.5 of 255 at the most; no pixel of 250 or more is added (the last column). So the button adds no light and no white mark of its own.
- From the stand of the job, after: the button reads 29.3 and 23.1; 34.8 and 27.9 of 255 against 65.2 and 53.1; 67.7 and 55.7 behind it (flashlight on, both pictures, Quest then desktop).
- **The dock from its measure point, flashlight off** (eye 11.2, 1.62, 9.2, aim 0, 1.5, 0; my own stills, `tools/still.mjs`, 1600 by 900): Quest mean 19.52 then, 19.52 now, brightest 251.7 then, 251.7 now, pixels of 250 and more 120 then, 120 now; desktop mean 15.67 then, 15.67 now, brightest 253.9 then, 253.9 now, pixels of 250 and more 231 then, 231 now. The stills do not draw the loose button (the night leaves it out until the fault), and no file of the room changed, so they cannot differ; they are here because your mail asks that nothing make the dock lighter from its measure point.

## The hides (H1, H2)

The button is drawn only while the fault J5 is on. The dock's hides are H1 (the crate) and H2 (under the delivery van). I asked the checker's own tool for its look from inside each with the fault on (`--at`, a look, never a line of the record):

- H2, Quest setting: the player could not get in. The checker put the player at the way in and pressed E; the prompt there read "Under the delivery van: boarded up underneath"; after 61 quarter seconds the game still had the player outside (`hiddenIn` null). No view was taken.
- H2, desktop setting: the player could not get in. The checker put the player at the way in and pressed E; the prompt there read "Under the delivery van: boarded up underneath"; after 61 quarter seconds the game still had the player outside (`hiddenIn` null). No view was taken.
- H1, desktop setting, the fault on, flashlight off, from inside (the player hidden in H1, 6 quarter seconds to get in): picture a: 0 pixels of 518,400 differ by more than 2 of 255 with and without the button, 0 by more than 12; picture b: 0 pixels of 518,400 differ by more than 2 of 255 with and without the button, 0 by more than 12.

- **H1: the button is not in the view from inside in the pictures taken; its view does not change by this count.**
- **H2: UNKNOWN whether the button is in its view while J5 is on: the look could not be taken in the night the checker uses for J5 (above). I name it as a hide whose view may change, so that the hand-play checker measures it again in a night where it is open.**
- With the fault off nothing of this bundle is drawn, so no hide's view changes then. My own views from inside H1 and H2 before (`out/work/hideview3.mjs`) do not hold the fault and so do not show the button; I did not take them again.

## The checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 5a326c7 with the records folded in my clone only | 10:25 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 10:27 PM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 10:30 PM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 10:40 PM | "PASS" (both settings) |
| `npm run feed` | the same | 10:55 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 5a326c7, the one sent** (nothing folded) | 10:56 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 10:58 PM | "SMOKE PASS" |
| `npm run gate` | the same | 10:58 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 3334 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 507d42a by itself, checked out in my clone and back again | 10:59 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 5a326c7 (nothing folded) | 10:58:51 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 10:58:51 PM; 10:58:51 PM | "OWN THINGS PASS"; "OWN THINGS PASS" |
| `npm run play -- --only buttons --who J5 --at H2 --tier quest` (the hand-play checker's; kept out of the record with `--to`) | 5a326c7 with the records folded in my clone only | 9:55 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only buttons --who J5 --at H2 --tier desktop` (the hand-play checker's; kept out of the record with `--to`) | 5a326c7 with the records folded in my clone only | 10:06 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only buttons --who J5 --at H1 --tier desktop` (the hand-play checker's; kept out of the record with `--to`) | 5a326c7 with the records folded in my clone only | 10:14 PM | "PLAY PASS: 2 pass, 0 fail" |
| `npm run play -- --only faults --who J5,J5-pull --tier quest` (the hand-play checker's; kept out of the record with `--to`) | 5a326c7 with the records folded in my clone only | 10:18 PM | "PLAY PASS: 3 pass, 0 fail" |
| `npm run play -- --only faults --who J5,J5-pull --tier desktop` (the hand-play checker's; kept out of the record with `--to`) | 5a326c7 with the records folded in my clone only | 10:23 PM | "PLAY PASS: 3 pass, 0 fail" |

- The five hashes of the tip are the five of `build` 507d42a, measured on that build by itself in my clone. The Film setting is not changed.
- The checker's rows of the faults J5 and J5-pull pass on both settings after (the last two lines of the table).

## Measure rows

The dock's point before and after:

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dock`, Quest, 7826abe (before: my merge of `build` 507d42a) | 34 | 9 | 51,042 | 59 | 78,772 | 37 | 118 | 53 | 220.5 | 15.5 | under |
| `dock`, Quest, **the tip 5a326c7** (after) | 34 | 9 | 51,042 | 59 | 78,772 | 37 | 118 | 53 | 220.5 | 15.5 | under |
| `dock`, desktop, 7826abe (before: my merge of `build` 507d42a) | 50 | 9 | 51,058 | (one eye) | (one eye) | 41 | 119 | 70 | 412.0 | 43.6 | under |
| `dock`, desktop, **the tip 5a326c7** (after) | 50 | 9 | 51,058 | (one eye) | (one eye) | 41 | 119 | 70 | 412.0 | 43.6 | under |

- What differs between the two: Quest: nothing; desktop: nothing.
- Programs, textures and megabytes with the fault ON (the button drawn in the game's night): UNKNOWN, I did not measure them. The measure rows are taken with the fault off.

All seven points, `rooms-b-46` against the tip:

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dock`, Quest, `rooms-b-46` (7e76ee0) | 34 | 9 | 51,042 | 59 | 78,772 | 37 | 117 | 53 | 220.5 | 15.5 | under |
| `dock`, Quest, the tip 5a326c7 | 34 | 9 | 51,042 | 59 | 78,772 | 37 | 118 | 53 | 220.5 | 15.5 | under |
| `dock`, desktop, `rooms-b-46` (7e76ee0) | 50 | 9 | 51,058 | (one eye) | (one eye) | 41 | 118 | 70 | 412.0 | 43.6 | under |
| `dock`, desktop, the tip 5a326c7 | 50 | 9 | 51,058 | (one eye) | (one eye) | 41 | 119 | 70 | 412.0 | 43.6 | under |
| `armour`, Quest, `rooms-b-46` (7e76ee0) | 84 | 20 | 204,318 | 148 | 310,404 | 48 | 131 | 58 | 236.7 | 15.5 | under |
| `armour`, Quest, the tip 5a326c7 | 84 | 20 | 204,318 | 148 | 310,404 | 48 | 132 | 58 | 236.7 | 15.5 | under |
| `armour`, desktop, `rooms-b-46` (7e76ee0) | 100 | 20 | 340,334 | (one eye) | (one eye) | 52 | 134 | 75 | 428.2 | 43.6 | under |
| `armour`, desktop, the tip 5a326c7 | 100 | 20 | 340,334 | (one eye) | (one eye) | 52 | 135 | 75 | 428.2 | 43.6 | under |
| `antiq`, Quest, `rooms-b-46` (7e76ee0) | 49 | 14 | 81,914 | 84 | 125,140 | 39 | 123 | 54 | 220.7 | 15.5 | under |
| `antiq`, Quest, the tip 5a326c7 | 49 | 14 | 81,914 | 84 | 125,140 | 39 | 124 | 54 | 220.7 | 15.5 | under |
| `antiq`, desktop, `rooms-b-46` (7e76ee0) | 65 | 14 | 81,930 | (one eye) | (one eye) | 43 | 124 | 71 | 412.1 | 43.6 | under |
| `antiq`, desktop, the tip 5a326c7 | 65 | 14 | 81,930 | (one eye) | (one eye) | 43 | 125 | 71 | 412.1 | 43.6 | under |
| `rest`, Quest, `rooms-b-46` (7e76ee0) | 56 | 9 | 101,094 | 103 | 176,974 | 40 | 121 | 54 | 220.6 | 15.5 | under |
| `rest`, Quest, the tip 5a326c7 | 56 | 9 | 101,094 | 103 | 176,974 | 40 | 122 | 54 | 220.6 | 15.5 | under |
| `rest`, desktop, `rooms-b-46` (7e76ee0) | 72 | 9 | 237,110 | (one eye) | (one eye) | 44 | 124 | 71 | 412.1 | 43.6 | under |
| `rest`, desktop, the tip 5a326c7 | 72 | 9 | 237,110 | (one eye) | (one eye) | 44 | 125 | 71 | 412.1 | 43.6 | under |
| `office`, Quest, `rooms-b-46` (7e76ee0) | 48 | 9 | 88,762 | 87 | 132,360 | 35 | 118 | 53 | 220.6 | 15.5 | under |
| `office`, Quest, the tip 5a326c7 | 48 | 9 | 88,762 | 87 | 132,360 | 35 | 119 | 53 | 220.6 | 15.5 | under |
| `office`, desktop, `rooms-b-46` (7e76ee0) | 64 | 9 | 88,778 | (one eye) | (one eye) | 39 | 119 | 70 | 412.0 | 43.6 | under |
| `office`, desktop, the tip 5a326c7 | 64 | 9 | 88,778 | (one eye) | (one eye) | 39 | 120 | 70 | 412.0 | 43.6 | under |
| `lobby`, Quest, `rooms-b-46` (7e76ee0) | 81 | 22 | 239,304 | 140 | 360,459 | 47 | 130 | 59 | 236.6 | 15.5 | under |
| `lobby`, Quest, the tip 5a326c7 | 81 | 22 | 239,304 | 140 | 360,459 | 47 | 131 | 59 | 236.6 | 15.5 | under |
| `lobby`, desktop, `rooms-b-46` (7e76ee0) | 97 | 22 | 511,322 | (one eye) | (one eye) | 51 | 135 | 76 | 428.1 | 43.6 | under |
| `lobby`, desktop, the tip 5a326c7 | 97 | 22 | 511,322 | (one eye) | (one eye) | 51 | 136 | 76 | 428.1 | 43.6 | under |
| `start`, Quest, `rooms-b-46` (7e76ee0) | 61 | 17 | 268,948 | 105 | 408,301 | 40 | 122 | 56 | 236.6 | 15.5 | under |
| `start`, Quest, the tip 5a326c7 | 61 | 17 | 268,948 | 105 | 408,301 | 40 | 123 | 56 | 236.6 | 15.5 | under |
| `start`, desktop, `rooms-b-46` (7e76ee0) | 77 | 17 | 744,966 | (one eye) | (one eye) | 44 | 130 | 73 | 428.0 | 43.6 | under |
| `start`, desktop, the tip 5a326c7 | 77 | 17 | 744,966 | (one eye) | (one eye) | 44 | 131 | 73 | 428.0 | 43.6 | under |

- Every row is under its budget. The heaviest frame of two eyes on Quest: 148 calls, at `armour` (budget 200).
- Against `rooms-b-46` (7e76ee0, which held `build` 52b4663) every one of the fourteen rows differs in the same three numbers and in no other: the geometries one more (the table), the textures of the whole game one more (Quest 68 then, 69 now; desktop 86 then, 87 now), the triangles of the whole game more (Quest 310,701 then, 310,793 now; desktop 995,698 then, 995,790 now). **They came with `build` 507d42a, not with this piece:** the dock's rows on 7826abe, before the change, hold them already and are the tip's rows number for number (the first table).
- `npm run measure -- --start --size 640x360` on the tip: Quest: programs 365 at ready and 365 at dawn, geometries 190 and 190, textures 67 and 67; desktop: programs 210 at ready and 210 at dawn, geometries 200 and 200, textures 84 and 84. With `rooms-b-46`: Quest: programs 365 and 365, geometries 189 and 189, textures 66 and 66; desktop: programs 210 and 210, geometries 199 and 199, textures 83 and 83. I did not run this check on 7826abe, so whether its one geometry and one texture more came with the build as well is UNKNOWN by measure; I read them as the same ones as in the rows.

## The feed

| Camera | The tip 5a326c7: mean of 255; share over 16 of 255, in 100; picture | 7e76ee0 (the feed of `rooms-b-46`) |
|---|---|---|
| 1, Lobby | 74.7; 99.4; 900070c0a02ff716 | 74.7; 99.4; 900070c0a02ff716 |
| 2, Great Hall | 35.7; 89.6; 46c6da3740045267 | 35.7; 89.6; 46c6da3740045267 |
| 3, Armour hall | 80.4; 96.5; be56673f0b392c8f | 80.4; 96.5; be56673f0b392c8f |
| 4, Sculpture court | 48.2; 95.2; 707a1cf1a53259f6 | 48.2; 95.2; 707a1cf1a53259f6 |
| 5, Antiquities | 44.3; 91.9; 13c908aacd371090 | 44.3; 91.9; 13c908aacd371090 |
| 6, Paintings | 55.8; 94.8; 4ecbd084860df6f0 | 55.8; 94.8; 4ecbd084860df6f0 |
| 7, Service corridor | 45.4; 95.5; 3a4c558d13949e4f | 45.4; 95.5; 3a4c558d13949e4f |
| 8, Storage | 79.4; 99.9; 4ad7c6646fed4d90 | 79.4; 99.9; 4ad7c6646fed4d90 |
| 9, Loading dock | 72.8; 99.4; 2afadf8d3bf6d81b | 72.8; 99.4; 2afadf8d3bf6d81b |

- Camera 9 (Loading dock) looks into the dock: mean 72.8 and 99.4 in 100 over 16 with `rooms-b-46`; 72.8 and 99.4 now; its picture is the same. Pictures that differ from the feed of `rooms-b-46`: none.

## The three tries

All three on 7826abe, the checker's rows on both settings, the numbers in the two tables above.

- **Try A: the whole button in the beacon dome's yellow paint (`signyellow`), the shape as it was. Not kept.** I took it first as "a worn painted cap" in a surface the dock already draws. On the desktop setting every row fails: the disc is flat and bright (the button 129.7 and 132.3 of 255 with the flashlight on) and the setting's glow round it counts as the button's own pixels, 760 of them at 1 m, of which 160 differ by more than 12. On Quest it passes, but it reads as a bright flat mark. A pale surface under the flashlight is the kind of white mark Brandon sees first; I dropped every pale surface with it.
- **Try B: the head's top made the cap of a ball (it rises 1.2 cm over its 4 cm), still the room's metal. Not kept.** By eye it reads best of the three as a real knob: a lit top and a dark underside. But the middle band of the dome reads like the plate behind it, so the count falls while the mean rises: desktop, flashlight on, the worse half 56 of 132 by 18.9: FAIL. From the stand it passes. If a domed head is wanted with the dark cap, the two can be joined; I did not measure that (three tries).
- **Try C: the shape as it was, the one part in `turned`. Kept.** The least change I found that passes: one word, no new shape, no new material, no change of place or travel.
- Not tried: `print` (near black, the surface of the keys and of the tap handle), which would pass by more and read as a flat black disc; a raised collar or a worn pale patch on the plate (both are the room's baked metal: they change the dock's built files and its bake, and a pale patch under the flashlight is a pale mark).

## The pictures

Four JPGs, quality 88, 1600 wide. All four are cut from the hand-play checker's own pictures of the rows (960 by 540, kept with `--shots`), none from my own stills, because my stills do not draw the loose button. Before = 7826abe, after = the tip 5a326c7, tries A and B = 7826abe with the try built. I looked at each at 480 wide, at full size half by half, and brightened four times. The small tiles are the middle 100 by 100 pixels of the checker's picture, enlarged four times without smoothing; the label strip stands over each tile, not on it. The counts in the labels are my own count of the pair of pictures and equal the checker's. "Second picture" is the other half of the blink of the fault's mark.

White marks first: pixels of 250 and more in the sheets as sent: picture 1: 0; picture 2: 0; picture 3: 0; picture 4: 0. None of the four holds a white mark that the button adds. In picture 3 the flashlight's pool beside the station is a large flat pale patch with rings round it; it is the game's flashlight on the dock's wall, not of this bundle, and it is in the before picture too.

1. `rooms-b-47-1-one-metre-flashlight-on.jpg`: 1 m, flashlight on, both pictures of the pair, desktop then Quest; before above, after below.
   - Before: the button is a pale ring on a plate of nearly the same shade; its top rim catches the orange of the beacon, its lower rim is a thin dark line. It is hard to find.
   - After: a dark red-brown disc on the plate. It is flat: no shading across the face, no grain to be seen at this size, a stepped rim (twelve sides, and the pixels of a 960 wide picture).
   - The pale square in the middle of the button is the game's aiming dot. The orange blob to the right of the button is in the before pictures too and is not of this bundle.
   - The upper button (top edge of each tile) is only a faint ring in every tile, before and after: under the flashlight it reads hardly at all. It is the room's and I did not touch it.
   - The plate is blotchy and its left edge is a hard brown bar (the station's side). Brightened four times everything but the cap burns out to white.
2. `rooms-b-47-2-stand-flashlight-on.jpg`: the same from the stand of the job (0.76 m).
   - Before: a pale knob with an orange-lit top rim; in the second picture of each pair the whole view is darker and the button nearly the plate's shade (the rows that failed).
   - After: a dark knob, in the second picture of each pair close to black (the numbers are in the table "What the button reads": it is not at 0). Its top rim is a little lighter than its face; the seat shows as a slightly darker ring round it.
   - The second picture on the desktop setting is grainy over the whole plate, before and after alike.
3. `rooms-b-47-3-whole-pictures-quest.jpg`: the checker's whole pictures on the Quest setting from 1 m, flashlight on (above) and off (below), before (left) and after (right), made smaller to 800 by 450 each. A label bar is drawn on each.
   - After, the lower button is a small dark dot on the station; before, it can hardly be told from the plate. **The upper button stays a faint ring, so the two buttons now differ.**
   - With the fault on the whole wall is bright orange from the beacon, brightest at the top; the flashlight's pool lies to the right of and under the station, not on the button, a flat pale disc with rings; the right fifth of the picture is a flat pale lilac slab with no pattern (something near the eye; I did not look into what). The line of words is the game's own prompt. None of these is of this bundle; I say them because they are what one sees first.
   - Brightened four times nearly all of the picture burns out; the cap is the one dark thing left on the station.
4. `rooms-b-47-4-three-tries.jpg`: the three tries, 1 m, flashlight on, desktop then Quest: A above, B in the middle, C (the commit) below.
   - A: a flat bright yellow disc with no shading at all, the brightest thing in the tile; on the desktop setting the first picture counts a glow round it as its own pixels (the label). It looks like a sticker, not like an old button. Not kept.
   - B: a knob with a lit top and a dark lower edge, the middle of it the shade of the plate. Not kept (the count on the desktop setting).
   - C: as picture 1, after.

## Open

- **The two buttons of the station now differ in look**: the upper one (door up) is the room's own baked metal and is as it was; the lower one (the loose one, door down) has the dark cap. I did not touch the upper one: it is part of the room's file and of its bake, and darkening it changes the dock's built files. Picture 3 shows the two side by side.
- **The cap is not metal.** Your mail asks that the station stay "an old thing in the room's metal". The station, its plate, the seat and the upper button are the room's metal as before; the cap alone wears the props' dark turned wood, the surface of the court's bust pedestal. I took a dark cap on an old push button as in keeping; whether it is, is yours and Brandon's to say.
- **Under the flashlight the cap reads dark red-brown**, with the beacon alone a dark dot on the orange-lit plate. It shows no grain at this size: by eye it is a flat dark disc from 1 m (picture 1), and from the stand of the job a dark knob with a slightly lighter rim at the top (picture 2).
- **The button has twelve sides** (the lathe as it was): from the stand of the job its rim is a polygon. Not changed by this piece.
- **The game's aiming dot lies on the button** from 1 m and from the stand: the pale square in the middle of the cap in every picture is the dot, not a mark of the button. The checker counts beside it as well (the lines under the rows).
- **Try B's domed head** read best by eye as a knob and failed on the count on the desktop setting. A domed head with the dark cap was not measured (three tries).
- **With the fault on**: programs, textures and megabytes on the card are UNKNOWN (the measure rows are taken with the fault off). `turned` is a surface with a scan of its own; whether the game has it loaded before the fault in every night, I did not measure.
- **The views from inside H1 and H2 with the fault on**: see "The hides". What I could not take is UNKNOWN and named.
- Not chased, by your word: the pale panel, the keys, the lens, the clips. Carried open items, unchanged: H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel at the dock beacon's bracket; camera 5 darker; camera 9 blocky; the Armour keypad's streak; of `rooms-b-43`: the white pixels at the key "enter", the Security office's pale slab; of `rooms-b-44`: the door leaf of J7 in the dark, the 0.25 m at the case door; of `rooms-b-45`: the bench lamp's plain hood, pale bar of lens and hard-edged wedge; of `rooms-b-46`: the lens as a white mark, the light near the switch S13, the shade in plaster, two night lights in one view (the rulings I asked for there stand open); H2-6m (room builder C); the two rows of H22; 462-1 (the Play settings builder's 485-1).
- Draw calls, frame times and the look on a real Quest 3 or a gaming PC: UNKNOWN. All of this is software drawing.
- I judge no fault.

## Next

Nothing is waiting with me after this piece. I stop here and wait for your word.
