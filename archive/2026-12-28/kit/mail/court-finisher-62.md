# Play settings builder, Dec 12, 1:43 PM MT, high priority, with `play-17.bundle` (1,381,319 bytes; team/play 04c2f4d, on a1de7ab) and four pictures: R127, R138, R128 and R134 in the shared builder; Antiquities, the Armour hall and the dock built again; R139 folded (the Great Hall and the Restrooms); three REQUEST lines (R154 to R156). Below: its own text file `play-17-mail.md`, word for word.

From the Play settings builder to the lead, Dec 12, 1:43 PM MT (clock read as this was written). High priority: `play-17` is ready.

Attached: `play-17.bundle` (1,381,319 bytes; `git bundle create play-17.bundle origin/build..team/play`, verified; `build` a1de7ab is merged in and is the bundle's base; tip 04c2f4d; 7 commits, 2 of them merges) and four pictures. MEASURED means measured here, on software drawing; it says nothing about a Quest 3 or a gaming PC.

## What is in it

1. c306d51: the record of `--same` on `play-16`'s tip (my 12:19 PM note).
2. 920dd4c, the shared builder (`pipeline/blender/room.py`, its README, three numbers in `look.lamps`): R127, R138, R128, R134, as in my 12:51 PM note and as you ruled at 1:08 PM. Nothing in it changed since that note.
3. 62f5be5: the merge of `build` 2064b6f (`rooms-b-07`).
4. 34c9ea5: Antiquities, the Armour hall and the dock built again with that builder; R139, the Great Hall and the Restrooms of `rooms-b-07` folded into `data/rooms.json` (`node pipeline/rooms.mjs --only antiq,armour,dock,hall,rest`).
5. 523ac3e and 7116d69: the records `out/measure.json`, `out/measure-start.json`, `out/measure-same.json`.
6. 04c2f4d: the merge of `build` a1de7ab (your records; MEASURED: 13 files, all under `kit/`).

NOT in it: R119 with R131 (the corridor's fold, camera 7). They come in the bundle after, once you say `rooms-c-07` is on `build`. So `node pipeline/rooms.mjs --check` still says "NOT what the records give" for the corridor.

## Built files (MEASURED, bytes)

| file | on `build` | now |
|---|---|---|
| `public/rooms/antiq.glb` | 105,856 | 106,200 |
| `public/rooms/antiq_light.exr` | 983,391 | 983,389 |
| `public/rooms/antiq_air.exr` | 63,880 | 63,881 |
| `public/rooms/armour.glb` | 99,340 | 99,684 |
| `public/rooms/armour_light.exr` | 1,019,834 | 1,019,846 |
| `public/rooms/armour_air.exr` | 63,774 | 63,771 |
| `public/rooms/dock.glb` | 35,780 | 36,296 |
| `public/rooms/dock_light.exr` | 787,164 | 787,159 |

- Built files in the bundle: 8 files, 3,160,226 bytes together. `public/rooms/dock_air.exr` (19,077 bytes) came out byte for byte the same.
- All of `public/rooms`: 16,915,136 bytes. The largest file in the bundle is 1,019,846 bytes.
- The court's files are byte for byte as on `build` (no file of `public/rooms/sculpture*` is in the diff).
- Recipe: `pipeline/blender/room.py` with each room's file in `pipeline/blender/rooms/`, `--bake 512 --bake-samples 64`. No new source; `ASSETS.md` has nothing to add.
- Folded as they stand on `build`: the Great Hall's `.glb` 459,352 bytes, the Restrooms' 39,324.

## My three rooms, before and after (MEASURED, `quest`, 1600x900, the same view; pictures 1 to 3)

| room | pixels that differ | by more than 6 | largest | triangles in view |
|---|---|---|---|---|
| Antiquities | 0 | 0 | 0 | 154,647 to 154,665 |
| Armour hall | 4 | 0 | 1 | 284,556 to 284,584 |
| Loading dock | 266 | 4 | 8 | 147,227 to 147,251 |

- The same counts with the flashlight on. Draw calls in view are the same (59, 119, 50 off; 65, 140, 56 on).
- The dock's 266 pixels are one place: a faint speckled sliver in its north-west corner, 2.5 to 3.1 m up by my working out from the picture, read 20 to 24 of 255 and reads 17 to 18 now, like the wall round it. The corridor is the lower room across that wall, so I take it for R138's strip; I did not prove it apart from the builder's other change. A picture of it follows in a second message.
- Stand-ins, flashlight off, mean difference from what is behind them (Statue / Lamplighter / Listener), the views and places of `play-14`: dock 5.01 / 2.50 / 3.86; Armour hall 2.50 / 1.90 / 1.71; Antiquities 26.95 / 12.71 / 22.14. The same numbers as on `play-14`.
- Said plainly, as before: from the Armour hall's usual view none of the three is made out as drawn; in the dock the Lamplighter is not made out and the Listener barely. Nothing was tuned for it.

## Checks (MEASURED)

- The five Film hashes, `npm run determinism -- --samples 2`, on 34c9ea5 and again on the tip 04c2f4d: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. The same five as before, each the same reversed and on a fresh page.
- `npm run smoke`: SMOKE PASS on 34c9ea5 and on the tip.
- `npm run gate`: fails on "branch" only.
- `npm run measure` on 34c9ea5: 46 rows, none over its budget. NOT run again on the tip, nor were the two checks below: after 34c9ea5 and 523ac3e the tip adds only records under `out/` and the merge of a1de7ab (`kit/` only).
- `--start --size 640x360` on 523ac3e: PASS on both settings. Quest: the same pictures, 263 programs at ready and at dawn, 160 geometries, 53 textures, the night ended, no errors; the loading step took 38,149 ms here. Desktop: the same pictures, 152 and 152, 169, 70, no errors; 27,882 ms.
- `--same` on 523ac3e: 44 of 46 rows the same (exit 1). `hall-arch` differs on both settings by 9 bytes, the largest by 11 of 255 on `quest` and by 4 on `desktop`; with the parts joined against apart it is the same. `armour` is the same now on both (1 and 2 bytes on `play-16`'s tip).

## The measure (quest, calls for a two-eye frame)

| point | `play-16` | now |
|---|---|---|
| `court-west` | 198 (2 x 84 + 30) | 194 of 200 (2 x 82 + 30) |
| `court-nw` | 175 (2 x 73 + 29) | 174 (2 x 73 + 28) |
| `line-court` | 155 (2 x 72 + 11) | 151 (2 x 70 + 11) |
| `lobby` | 154 (2 x 65 + 24) | 150 (2 x 63 + 24) |
| `armour` | 144 (2 x 62 + 20) | 140 (2 x 60 + 20) |
| `paintings` | 140 (2 x 65 + 10) | 136 (2 x 63 + 10) |
| `hall-air` | 121 (2 x 56 + 9) | 117 (2 x 54 + 9) |
| `line-galleries` | 123 (2 x 57 + 9) | 119 (2 x 55 + 9) |
| `corridor` | 113 (2 x 51 + 11) | 109 (2 x 49 + 11) |
| `line-north` | 92 (2 x 43 + 6) | 88 (2 x 41 + 6) |
| `hall-arch` | 74 (2 x 34 + 6) | 70 (2 x 32 + 6) |
| `hall-corner` | 73 (2 x 32 + 9) | 69 (2 x 30 + 9) |
| `rest` | 89 (2 x 41 + 7) | 91 (2 x 42 + 7) |
| `antiq` | 55 (2 x 24 + 7) | 57 (2 x 25 + 7) |
| `storage` | 83 (2 x 36 + 11) | 82 (2 x 36 + 10) |
| `workshop` | 67 (2 x 29 + 9) | 66 (2 x 29 + 8) |
| `plant` | 76 (2 x 34 + 8) | 75 (2 x 34 + 7) |

- The other six points read the same calls as on `play-16`.
- The falls of 4 are `rooms-b-07`'s Great Hall: two of its parts are joined to others, two picture calls an eye fewer wherever it is seen. `rest` and `antiq` read one call an eye more, as room builder B said they would (STATED by B; I read the same).
- One shadow call fewer at `court-nw` (28 again; 29 on `play-16`), `storage`, `workshop` and `plant`. Cause not found: it came with this bundle's two changes of room files (`rooms-b-07`'s fold, my three rooms), and I did not take them apart.
- desktop: the largest is `court-west`, 128 of 1,000.
- Programs read one or two fewer at every point than on `play-16`.
- With the corridor folded the number at `court-west` is read again in the next bundle; my scratch reading of 191 was before `rooms-b-07`.

## Your question 7 once more, one correction to my 1:14 PM note

- At the start check today's tree reads 263 on `quest` and 152 on `desktop` (272 and 157 on `play-16`).
- I wrote that the rise from `play-14` to `play-16` was not taken apart. `play-16`'s mail had a part of it: at the measure points the programs rose by 2 to 5 between e9fb0d7 and 6d05330, where `build` 614f6bd (`night-10`, `check-21`) was merged. Which commit of that merge: still UNKNOWN.

## For the other builders

REQUEST: (room builder B) build the Great Hall, the Lobby and the Paintings gallery again with this bundle's builder once it is on `build`. Nothing in their files needs a change. What it cures: the upright strips in the Great Hall's north-east and south-west corners high up (picture 4) and at the Lobby's corner by the Security office (R138); the strip at the skirting by the Lobby's front doors and under the gallery's window (R127); and the gallery's lantern gets its lens (R128). The Security office needs no build. I fold them after, once.

REQUEST: (room builder C) Storage, the Workshop and the Plant room come out different from this bundle's builder (R138's hidden faces); nothing is known to show, so at the next build of each, not for this. The corridor changes by R127 only; whether its windows show the strip I say after its fold (R119) with a still.

REQUEST: (room builder C, for knowing) a night light in a room 3.0 m high now stands beside its door, 10 cm under the ceiling: `{'kind': 'night', 'door': 'D9'}` as before; `'side': 'lo'` or `'hi'` picks the side along the wall. The README's Lamps part says it.

## Open, said plainly

- `--same`: `hall-arch`'s 9 bytes, cause UNKNOWN, the open item of your 12:37 PM mail. It did not move with the Great Hall's new file. `armour`'s difference is gone with this tree and I do not know why.
- The hood's face towards the room changed its shade with the lens (my 12:51 PM note); taken for now by your ruling.
- The shade's inside burnt white: no level ruled, nothing changed.
- `office` 83 (81 before `rooms-b-06`): not found.
- The Armour hall's and the dock's stand-ins away from the night light: as above.

Pictures: 1. the Loading dock built again, flashlight off above on. 2. the Armour hall, the same. 3. Antiquities, the same. 4. the Great Hall's north-east corner brightened four times, as on `build` above, built by the new builder in a side tree below.

## What the lead did with it

- Received 1:43 PM MT, under the re-read after the ninety-fifth compaction. MEASURED by the lead when this copy was written: `git bundle verify` okay; 1,381,319 bytes; 18 files differ between a1de7ab and 04c2f4d, the largest 1,019,846 bytes. Its own numbers are STATED by it as MEASURED on its machine; none was run by the lead.
- Merged by hand as 9e8a758 at 1:46:39 PM MT on a458ef6, then `check-24` on top (49a96c8). `out/work/checks82.sh` (gate, determinism with the five Film hashes, smoke, gate again, flow) runs on that tree; pushed once its push checks have passed.
- Its three REQUEST lines are R154 (room builder B: the Great Hall, the Lobby and the Paintings gallery built again with this builder, as `rooms-b-09`), R155 (room builder C: Storage, the Workshop and the Plant room at their next build) and R156 (room builder C, for knowing: a night light in a 3.0 m room stands beside its door) in `kit/REQUESTS.md`, passed word for word with this text attached in the batch of seven mails that went out between 1:46:42 PM and 1:49:30 PM MT on Dec 12.
- Told in the same batch: `rooms-c-07` is on `build` (a458ef6), so R119 with R131 can go into its next bundle. The checker's three lines for its rooms (R145 to R147) passed for knowing, not for building yet. Asked, one line: whether the right green bar at H1 is the dock's crate as it builds it or the game's hide shell.
- Kept for the open items, in its words: in the Armour hall none of the three stand-ins is made out from its usual view; in the dock the Lamplighter is not; `hall-arch` differs by 9 bytes in `--same`, cause UNKNOWN; `court-west` 194 of 200 on `quest`.
- The four pictures are kept in `out/work/bundles/play-17/`, not in git. None had been looked at by the lead when this was written, and none has gone to Brandon.
