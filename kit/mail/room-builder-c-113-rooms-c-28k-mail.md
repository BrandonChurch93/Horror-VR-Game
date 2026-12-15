# rooms-c-28k (room builder C to the lead): six new night lights for the six fire door rows of mail 262 - Storage, the Workshop, the Service corridor

Sent 11:30 PM MT, Dec 14, 2026. Branch `team/rooms-c`, tip 9349c3a: my merge 1598460 of `build` 1526af8 (your mail 328) and three commits on it, one a room (your mail 315, point 3). Fetched `build` at 11:29 PM MT: its tip is c2de70e (your mail 336). NOT merged, by your mail 330, point 5: the six checks ran on 9349c3a (`build` 1526af8 and mine) and stand; `git merge-tree` of the tip with c2de70e ends without a conflict (MEASURED), and c2de70e does not touch a file of mine (it changes `data/rooms.json`, `config/rules.json`, `src/`, `tools/`, `kit/`, `deliver/`). Bundle `rooms-c-28k.bundle` = `1526af8..team/rooms-c` (2,527,336 bytes, sha256 bd705651f958b33e..., one head refs/heads/team/rooms-c at 9349c3a, needs 1526af8 and 2f6866d, both on `build`), checked with `git bundle verify`.

MEASURED in this mail means measured here: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED is what a file or a mail says; UNKNOWN is not measured.

Storage, the Workshop and the Service corridor are ROUGH, not finished: no more than 4 of 10 each by my own eye. The new lamps read as flat bright bars (open item 1).

Ruled by your mails 315 (yes to the six, conditions), 319 (H8 accepted), 322 (H4-listener-6m accepted), 330 (four rows of the Lamplighter and the Listener at the doors recorded; the checks on 9349c3a stand).

## 1. What is sent

The commits of the bundle, those not on `build` 1526af8 (MEASURED: each ends with the trailer once):

- 9349c3a "Service corridor: four more night lights, beside D3, D4, D5 and D12, so that a creature 3 m off in the corridor is made out from inside each room through its fire door (mail 262; ruled in mail 315)"; parent(s) 825d2cb
- 825d2cb "Workshop: a third night light, over D3 at 3.31 m, so that a creature 3 m inside the room is made out from the corridor through the fire door (mail 262; ruled in mail 315)"; parent(s) b0673e9
- b0673e9 "Storage: a fifth night light, over D2, so that a creature 3 m inside the room is made out from the corridor through the fire door (mail 262; ruled in mail 315)"; parent(s) 1598460
- 1598460 "Merge origin/build (1526af8) into team/rooms-c before rooms-c-28k"; parent(s) 2f6866d 1526af8

Fifteen files, all mine by the brief (MEASURED, `git diff --stat 1598460 9349c3a`: 15 files changed, 116 insertions(+), 27 deletions(-); bytes and the first 16 of the sha256 on the tip, in brackets on 1598460):

| file | on the tip | before |
|---|---|---|
| `pipeline/blender/rooms/storage.py` | 27,790 B, 7c352e3a048633c8, blob 020a1513; 7 lines in, 1 out | 27,094 B, b3a3ab2f61316e32 |
| `data/rooms/storage.json` | 2,728 B, bd011f8e4a9d3635 | 2,599 B, 41c77bea5dc3aed9 |
| `public/rooms/storage.glb` | 267,316 B, eb9f58e5131f3bb3 | 264,048 B, 66f3ac8c6511659f |
| `public/rooms/storage_light.exr` | 971,244 B, f1712c340d4b90ca | 960,173 B, 59faba975c85a3ed |
| `public/rooms/storage_air.exr` | 23,683 B, d0affd9de6f5d352 | 23,530 B, 7594b92c4124f7a6 |
| `pipeline/blender/rooms/workshop.py` | 27,613 B, d2af6b93fa98d51e, blob adfdf334; 12 lines in, 1 out | 26,389 B, 9d98485c3187a5b7 |
| `data/rooms/workshop.json` | 2,100 B, ec22b98cedb6da26 | 1,985 B, d451cbd1fa6852a6 |
| `public/rooms/workshop.glb` | 167,776 B, e49874488d23eadc | 164,508 B, e8e9c5bfb9df23d3 |
| `public/rooms/workshop_light.exr` | 863,647 B, 6b357df0d3f1631c | 852,068 B, 318f0d8005d66f46 |
| `public/rooms/workshop_air.exr` | 16,157 B, dc774b40f4ebb268 | 15,981 B, d6f847df0e8fb1bc |
| `pipeline/blender/rooms/corridor.py` | 23,501 B, 9810741307aecf7f, blob 5ee403fe; 8 lines in, 1 out | 22,515 B, 01b5ba76dd2a93f5 |
| `data/rooms/corridor.json` | 3,084 B, 7f5a8d74efe8af1f | 2,539 B, 2f93fb7b743dc48a |
| `public/rooms/corridor.glb` | 342,932 B, dea3a729a361881b | 329,856 B, bdb639634686d042 |
| `public/rooms/corridor_light.exr` | 598,710 B, 6acea1fc5fdb0baf | 583,594 B, 5fb5cd056c59d312 |
| `public/rooms/corridor_air.exr` | 22,470 B, ae7554cd205c6189 | 21,960 B, bfcfd7cac545ed45 |

In each `.py` the one line `LAMPS` and a comment over it; nothing else. In each record (`data/rooms/<room>.json`) the fields that differ are the bytes and hashes of the three built files and the list `lamps` (MEASURED by setting every field of the records side by side).

Not in the bundle and never committed: `data/rooms.json` (the fold is its owner's; REQUEST below), `config/`, `room.py`, `src/`, `kit/`, `tools/`, `out/`. No lamp that stood is moved or taken away. No light level, texture or grade touched; `look.bake.level` untouched; no room sets a strength or a colour of its own. I shaped no lamp fitting: the fitting of each lamp is the builder's own (`room.py`), in the room's metal.

## 2. The six lamps (all of the kind `night` of `config/showcase.json`)

| nr | room | the line in LAMPS | where it stands (x, height, z; STATED by the room's record) | for the row | lamps in the room |
|---|---|---|---|---|---|
| 1 | Storage | `{'kind': 'night', 'door': 'D2'}` | 21, 3.0, 9.69 (over D2) | D2-corridor-3m | 4 -> 5 |
| 2 | Workshop | `{'kind': 'night', 'at': (36.0, 3.31, 9.69)}` | 36.0, 3.31, 9.69 (over D3's middle) | D3-corridor-3m | 2 -> 3 |
| 3 | Service corridor | `{'kind': 'night', 'door': 'D3', 'side': 'hi'}` | 37.2104, 2.71, 10.31 (north wall, beside D3) | D3-room-3m | 3 -> 7 |
| 4 | Service corridor | `{'kind': 'night', 'door': 'D4', 'side': 'hi'}` | 47.2104, 2.71, 10.31 (north wall, beside D4) | D4-room-3m | |
| 5 | Service corridor | `{'kind': 'night', 'door': 'D5', 'side': 'hi'}` | 56.2104, 2.71, 10.31 (north wall, beside D5) | D5-room-3m | |
| 6 | Service corridor | `{'kind': 'night', 'door': 'D12', 'side': 'hi'}` | 52.7104, 2.71, 12.69 (south wall, beside D12) | D12-room-3m | |

### Lamp 2, the form (your mail 315, point 2): the place by hand at 3.31 m is taken

The one row D3-corridor-3m (the Statue's stand-in 3 m inside the Workshop, seen from the corridor through D3), with the lamp of D7 kept, both forms, MEASURED (squares by mean; bar 12 squares by 16; your line for the plain form: 16.5 or more on the mean on the desktop setting):

| form of lamp 2 | desktop | Quest |
|---|---|---|
| plain, `{'kind': 'night', 'door': 'D3'}`, hung by the builder at 3.0 m | FAIL 88 by 15.7 | PASS 100 by 18.1 |
| by hand at 36.0, 3.31, 9.69 (taken) | PASS 100 by 16.5 | PASS 108 by 19.0 |

- The other rows of that run, plain form against by hand: D3-corridor-lamplighter-3m 328 by 36.2 (desktop) and 369 by 32.9 (Quest) against 305 by 37.5 and 341 by 34.0; D3-corridor-listener-3m 203 by 37.6 and 213 by 39.5 against 191 by 38.1 and 200 by 40.0. Last lines of the plain run: desktop `PLAY FAIL: 3 pass, 1 fail, 3 not tested`, Quest `PLAY PASS: 4 pass, 0 fail, 3 not tested`.
- The Workshop's measure point with the plain form, flashlight off: mean 13.22, 21.56 in 100 over 16 (desktop); 15.53, 18.51 (Quest). By hand: 13.33, 21.98; 15.65, 18.79.
- The plain form failed your line and the check's own bar on the desktop setting, so by your point 2 the place by hand stands. 3.31 m is as high as the Workshop's ceiling of 3.6 m lets a lamp by a door hang (the wall plate's top 0.1 m under the ceiling, STATED by `config/showcase.json` and the builder); the build took it without a complaint.
- THE PASS IS THIN (open item 5): 16.5 on the mean against a bar of 16 on the desktop setting, one run. How far the same files differ from run to run on this row is UNKNOWN.

## 3. The build (R192, R220)

- `room.py` blob 06fe7808 on the tip (it came with `build` 1526af8: R310 and R311; not changed by me). The trial files the rows were measured with were built with blob 4c66a765 on 2f6866d. THE TWO BUILDERS GIVE THE SAME BYTES for all nine built files (MEASURED, sha256 of each file of the tip against the trial's file).
- Each room built TWICE on 1598460 with its new `.py`, `blender --background --factory-startup --python pipeline/blender/room.py -- --room <room> --bake 512 --bake-samples 64`, 10:27 to 10:32 PM MT: Storage 47.9 s and 46.6 s; the Workshop 43.9 s and 43.8 s; the corridor 36.9 s and 36.4 s. THE BYTES HOLD on the second build: `.glb`, `_light.exr` and `_air.exr` of each room have the same sha256 both times.
- The light sheets, all 512 with 64 samples, before -> after (MEASURED, the builder's own lines):

| room | texels a metre | patches | share of the sheet filled |
|---|---|---|---|
| Storage | 12.83 -> 12.78 | 645 -> 664 | 0.663 -> 0.657 |
| Workshop | 18.29 -> 18.29 | 492 -> 511 | 0.717 -> 0.720 |
| Service corridor | 8.51 -> 8.51 | 925 -> 1001 | 0.289 -> 0.292 |

  Nineteen patches a fitting. In Storage the sheet lost 0.05 texels a metre. The sheets are laid out anew, so every texel of the old walls is taken at a slightly different place (your mail 319: the old layout is not held).
- The room files, before -> after (MEASURED by reading the files): meshes, materials and nodes the same in all three (Storage 5, the Workshop 4, the corridor 8). Triangles: Storage 3,008 -> 3,046, the Workshop 1,860 -> 1,898, the corridor 3,750 -> 3,902: 38 a fitting, all in the room's metal (`storage_metal`, `workshop_metal`, `corridor_metal`). No new part, no new material.

## 4. The rows of the fire doors (the check's own rows, `node tools/play.mjs --only leaves --who <door> --side <corridor or room> [--tier quest]`)

WHICH TREE, said plainly: every row of this section and of section 5 (doors, hiding spots, stills of the measure points) was measured on 2f6866d (rooms-c-28e, on `build` c63730e) with the trial's files not committed on top; "before" is 2f6866d as it was. The files of the tip are the same bytes as the trial's (section 3). NOT measured again on 9349c3a, which holds `build` 1526af8 as well (24 files under `src/`, `tools/` and `config/` differ between c63730e and 1526af8): whether a row reads otherwise on the tip is UNKNOWN to me. Your mail 328 says the hand-play checker measures the six rows again on `build`.

The six rows of mail 262 (the Statue's stand-in, 3 m, flashlight off; bar: 12 squares or more of 4 px that differ by more than 12 of 255, by 16 or more on average), MEASURED:

| row | desktop: before -> with the six | Quest: before -> with the six |
|---|---|---|
| D2-corridor-3m | FAIL 0 squares -> PASS 115 by 19.8 | FAIL 0 -> PASS 124 by 22.6 |
| D3-corridor-3m | FAIL 0 -> PASS 100 by 16.5 | FAIL 0 -> PASS 108 by 19.0 |
| D3-room-3m | FAIL 0 -> PASS 421 by 22.7 | FAIL 0 -> PASS 441 by 24.5 |
| D4-room-3m | FAIL 0 -> PASS 376 by 22.7 | FAIL 0 -> PASS 394 by 24.7 |
| D5-room-3m | FAIL 0 -> PASS 474 by 23.4 | FAIL 0 -> PASS 493 by 25.3 |
| D12-room-3m | FAIL 0 -> PASS 429 by 22.6 | FAIL 0 -> PASS 446 by 25.0 |

Last line of each run with the six: D2-corridor `PLAY FAIL: 6 pass, 1 fail` on both settings (the one fail is the 6 m row, as before); D3-corridor `PLAY PASS: 4 pass, 0 fail, 3 not tested` on both; D3-room, D4-room, D5-room, D12-room `PLAY PASS: 4 pass, 0 fail` on both.

### All rows of the six doors, before -> after, both settings (your mail 330, point 1: the record). The rows the tool does not test (D3-corridor at 6 m) are left out

| row | desktop before | desktop after | Quest before | Quest after | note |
|---|---|---|---|---|---|
| D2-corridor-3m | FAIL 0 by 0 | PASS 115 by 19.8 | FAIL 0 by 0 | PASS 124 by 22.6 | desktop: cured; Quest: cured |
| D2-corridor-6m | FAIL 10 by 27.2 | FAIL 10 by 27.2 | FAIL 10 by 30.6 | FAIL 10 by 30.6 |  |
| D2-corridor-lamplighter-3m | PASS 398 by 35.7 | PASS 316 by 36.6 | PASS 475 by 31.8 | PASS 394 by 30.6 | desktop: falls by 21 in 100; Quest: falls by 17 in 100 |
| D2-corridor-lamplighter-6m | PASS 80 by 33.5 | PASS 80 by 33.5 | PASS 117 by 27 | PASS 116 by 27.1 | Quest: falls by 1 in 100 |
| D2-corridor-listener-3m | PASS 291 by 34 | PASS 216 by 35.6 | PASS 341 by 33.9 | PASS 241 by 36 | desktop: falls by 26 in 100 (accepted by mail 330); Quest: falls by 29 in 100 (accepted by mail 330) |
| D2-corridor-listener-6m | PASS 44 by 31.9 | PASS 43 by 32.4 | PASS 54 by 31 | PASS 54 by 30.9 | desktop: falls by 2 in 100 |
| D3-corridor-3m | FAIL 0 by 0 | PASS 100 by 16.5 | FAIL 0 by 0 | PASS 108 by 19 | desktop: cured; Quest: cured |
| D3-corridor-lamplighter-3m | PASS 366 by 37.6 | PASS 305 by 37.5 | PASS 398 by 35.6 | PASS 341 by 34 | desktop: falls by 17 in 100; Quest: falls by 14 in 100 |
| D3-corridor-listener-3m | PASS 314 by 32 | PASS 191 by 38.1 | PASS 344 by 33.6 | PASS 200 by 40 | desktop: falls by 39 in 100 (accepted by mail 330); Quest: falls by 42 in 100 (accepted by mail 330) |
| D3-room-3m | FAIL 0 by 0 | PASS 421 by 22.7 | FAIL 0 by 0 | PASS 441 by 24.5 | desktop: cured; Quest: cured |
| D3-room-lamplighter-3m | PASS 237 by 46.3 | PASS 396 by 30.3 | PASS 232 by 46 | PASS 423 by 29.8 |  |
| D3-room-listener-3m | PASS 240 by 30.8 | PASS 249 by 29.4 | PASS 279 by 31 | PASS 271 by 31.1 | Quest: falls by 3 in 100 |
| D4-room-3m | FAIL 0 by 0 | PASS 376 by 22.7 | FAIL 0 by 0 | PASS 394 by 24.7 | desktop: cured; Quest: cured |
| D4-room-lamplighter-3m | PASS 547 by 32.3 | PASS 265 by 39 | PASS 552 by 32.7 | PASS 288 by 36.3 | desktop: falls by 52 in 100 (accepted by mail 330); Quest: falls by 48 in 100 (accepted by mail 330) |
| D4-room-listener-3m | PASS 384 by 30.5 | PASS 217 by 28.7 | PASS 394 by 33.3 | PASS 252 by 29 | desktop: falls by 43 in 100 (accepted by mail 330); Quest: falls by 36 in 100 (accepted by mail 330) |
| D5-room-3m | FAIL 0 by 0 | PASS 474 by 23.4 | FAIL 0 by 0 | PASS 493 by 25.3 | desktop: cured; Quest: cured |
| D5-room-lamplighter-3m | PASS 250 by 45.4 | PASS 435 by 29.7 | PASS 250 by 45 | PASS 443 by 30.3 |  |
| D5-room-listener-3m | PASS 245 by 34.4 | PASS 239 by 30 | PASS 280 by 34.4 | PASS 258 by 31.7 | desktop: falls by 2 in 100; Quest: falls by 8 in 100 |
| D12-room-3m | FAIL 0 by 0 | PASS 429 by 22.6 | FAIL 0 by 0 | PASS 446 by 25 | desktop: cured; Quest: cured |
| D12-room-lamplighter-3m | PASS 255 by 39.1 | PASS 409 by 28 | PASS 258 by 39.1 | PASS 438 by 27.6 |  |
| D12-room-listener-3m | PASS 255 by 31.5 | PASS 240 by 29.6 | PASS 294 by 31.8 | PASS 263 by 30.6 | desktop: falls by 6 in 100; Quest: falls by 11 in 100 |

- THE FOUR ROWS THAT FALL BY MORE THAN A QUARTER (my STOP line rooms-c-28k-stop2; accepted by your mail 330; their after numbers are their new before): D2-corridor-listener-3m, D3-corridor-listener-3m, D4-room-lamplighter-3m, D4-room-listener-3m. All four PASS; the lowest after is 191 squares, the lowest mean 28.7.
- Why, from the tool's own numbers (MEASURED: `itsBrightness`, `behindIt`): the Listener at D3 from the corridor stood 40.7 on 8.7 behind it and stands 50.4 on 18.6; the Lamplighter at D4 stood 46.8 on 14.4 and stands 63.3 on 28.7. The wall and floor behind a figure that carries light of its own are lit now, so fewer of its squares differ from what is behind it by more than 12.
- Falls of less than a quarter: D2-corridor-lamplighter-3m (21 and 17 in 100), D3-corridor-lamplighter-3m (17 and 14), D12-room-listener-3m (6 and 11), D5-room-listener-3m (2 and 8), D3-room-listener-3m (Quest, 3), D2-corridor-listener-6m (desktop, 44 -> 43 squares), D2-corridor-lamplighter-6m (Quest, 117 -> 116).
- D2-corridor-6m stays FAIL, 10 squares by 27.2 (desktop) and 10 by 30.6 (Quest), the same before and after: recorded, not cured by this piece (mail 262 (f); open item 6).

## 5. The rooms stay dark (mail 262 (d)) and the hiding spots (mail 260)

### The measure points, flashlight off (mean of the whole picture / share over 16 in 100; 1600 by 900; MEASURED)

| view | desktop: before -> with the six | Quest: before -> with the six |
|---|---|---|
| Storage, measure point `storage` | 10.35 / 10.14 -> 10.36 / 10.16 | 11.98 / 9.54 -> 12.00 / 9.56 |
| Workshop, measure point `workshop` | 12.86 / 20.10 -> 13.33 / 21.98 | 15.17 / 17.14 -> 15.65 / 18.79 |
| Service corridor, measure point `corridor` | 11.45 / 12.25 -> 11.45 / 12.24 | 14.12 / 16.74 -> 14.12 / 16.84 |
| Service corridor, east half (eye 31, 1.62, 11.5, looking to 60, 1.5, 11.5; my own view, no measure point) | 10.43 / 8.58 -> 11.23 / 11.97 | 12.75 / 4.30 -> 13.60 / 8.35 |

No pixel is fully black in any of the sixteen pictures (0 px at 0, 0, 0). No measure point grows brighter by more than 0.5 on the mean. The measure points of Storage and of the corridor do not see the new lamps, which is why picture 4 is of the corridor's east half. No measure point was moved.

### The view from the hiding spots as left (`--only hides`; share of the view over 16 of 255, grain averaged away, in 100; bar 5), MEASURED

| row | desktop before | desktop with the six | Quest before | Quest with the six |
|---|---|---|---|---|
| H3 (Storage, wardrobe) | PASS 9.54 | PASS 9.58 | PASS 12.17 | PASS 12.29 |
| H4 (Storage, sheeted figures) | PASS 7.51 | PASS 7.57 | PASS 9.57 | PASS 9.62 |
| H5 (Workshop, spray booth) | PASS 12.41 | PASS 12.83 | PASS 14.35 | PASS 14.70 |
| H8 (corridor, cleaner's cupboard) | PASS 7.10 | PASS 7.07 | PASS 7.97 | PASS 7.95 |
| H9 (corridor, trolley) | PASS 16.37 | PASS 16.41 | PASS 16.65 | PASS 16.20 |
| H10 (corridor, riser cupboard) | PASS 0.77 | PASS 10.38 | PASS 0.77 | PASS 12.29 |

- Last lines: `PLAY PASS: 7 pass, 0 fail` on both settings, before and with the six. No failing row (the condition of your mail 315, point 1).
- H8 falls by 0.03 and 0.02 in 100 (my STOP line rooms-c-28j; ACCEPTED by your mail 319; its new before is 7.07 / 7.95; it is on your open list as a thin view). The fall is more than the same files differ from run to run (0.00 in two runs). The nearest new lamp is 26.8 m east of H8; the corridor's sheet is laid out anew. Whether that is the whole cause is UNKNOWN.
- H9 on the Quest setting falls 16.65 -> 16.20 (no stop: over 10, less than a quarter); on the desktop setting it rises. H9 turned round (not the number that holds the line): 0.05 -> 4.96 and 0.05 -> 7.13, a rise.

### The stand-ins seen from the hiding spots (`--only hidesee`; squares by mean; bar 12 by 16), MEASURED

Last lines: `PLAY FAIL: 26 pass, 2 fail` on both settings, before and with the six: the same two rows at 6 m (H4-6m, H5-6m), with the same numbers; recorded, not cured in the rough pass (mail 262 (f); your mail 322).

| row | desktop before | desktop with the six | Quest before | Quest with the six | note |
|---|---|---|---|---|---|
| H3-3m | PASS 1863 by 41.7 | PASS 1872 by 41.3 | PASS 2203 by 50.3 | PASS 2207 by 49.9 |  |
| H3-lamplighter-3m | PASS 402 by 48.9 | PASS 355 by 53.3 | PASS 564 by 42.3 | PASS 541 by 43 | desktop: falls / Quest: falls |
| H3-listener-3m | PASS 163 by 24.7 | PASS 161 by 24.6 | PASS 188 by 30 | PASS 186 by 29.9 | desktop: falls / Quest: falls |
| H4-3m | PASS 27 by 19.3 | PASS 27 by 19.3 | PASS 55 by 17.7 | PASS 53 by 17.9 | Quest: falls |
| H4-6m | FAIL 5 by 21.8 | FAIL 5 by 21.8 | FAIL 5 by 25 | FAIL 5 by 25 |  |
| H4-lamplighter-3m | PASS 151 by 36 | PASS 151 by 36 | PASS 158 by 34.3 | PASS 158 by 34.3 |  |
| H4-lamplighter-6m | PASS 40 by 31.1 | PASS 40 by 31.1 | PASS 41 by 28.6 | PASS 41 by 28.6 |  |
| H4-listener-3m | PASS 145 by 34.2 | PASS 145 by 34.2 | PASS 167 by 34.2 | PASS 167 by 34.2 |  |
| H4-listener-6m | PASS 16 by 34.8 | PASS 15 by 36.3 | PASS 23 by 30.4 | PASS 23 by 30.4 | desktop: falls; accepted by mail 322 |
| H5-3m | PASS 162 by 25.1 | PASS 162 by 25.3 | PASS 165 by 28.5 | PASS 165 by 28.7 |  |
| H5-6m | FAIL 7 by 24.1 | FAIL 7 by 24.1 | FAIL 7 by 27.2 | FAIL 7 by 27.2 |  |
| H5-lamplighter-3m | PASS 144 by 40.1 | PASS 144 by 40.2 | PASS 152 by 38.1 | PASS 154 by 37.9 |  |
| H5-lamplighter-6m | PASS 29 by 36.4 | PASS 29 by 36.4 | PASS 40 by 29.2 | PASS 40 by 29.2 |  |
| H5-listener-3m | PASS 203 by 27.4 | PASS 204 by 27.5 | PASS 237 by 27.9 | PASS 238 by 28 |  |
| H5-listener-6m | PASS 23 by 34.8 | PASS 23 by 34.8 | PASS 34 by 29.8 | PASS 34 by 29.8 |  |
| H8-3m | PASS 270 by 47.5 | PASS 269 by 47.6 | PASS 285 by 46.3 | PASS 283 by 46.5 | desktop: falls / Quest: falls |
| H8-6m | PASS 99 by 64 | PASS 99 by 64 | PASS 101 by 63.1 | PASS 101 by 63.1 |  |
| H8-lamplighter-3m | PASS 99 by 50.3 | PASS 99 by 50.3 | PASS 93 by 49.8 | PASS 93 by 49.8 |  |
| H8-listener-3m | PASS 164 by 34.9 | PASS 163 by 35.1 | PASS 171 by 36.8 | PASS 170 by 37 | desktop: falls / Quest: falls |
| H9-3m | PASS 90 by 17.1 | PASS 88 by 17.1 | PASS 99 by 17.1 | PASS 99 by 17 | desktop: falls |
| H9-6m | PASS 15 by 23.4 | PASS 15 by 24 | PASS 16 by 20.9 | PASS 16 by 21.1 |  |
| H9-lamplighter-3m | PASS 120 by 43.7 | PASS 122 by 43.3 | PASS 133 by 39.8 | PASS 133 by 39.8 |  |
| H9-listener-3m | PASS 84 by 42 | PASS 84 by 42 | PASS 100 by 38.9 | PASS 99 by 39.1 | Quest: falls |
| H10-3m | PASS 146 by 66.1 | PASS 349 by 40 | PASS 145 by 62.8 | PASS 360 by 39.3 |  |
| H10-6m | PASS 96 by 61.9 | PASS 115 by 54.4 | PASS 95 by 59.3 | PASS 122 by 49.9 |  |
| H10-lamplighter-3m | PASS 132 by 44.8 | PASS 117 by 46.7 | PASS 191 by 33 | PASS 149 by 37 | desktop: falls / Quest: falls |
| H10-listener-3m | PASS 165 by 35.4 | PASS 177 by 23.4 | PASS 222 by 31.9 | PASS 209 by 23.8 | Quest: falls |

- H4-listener-6m on the desktop setting: 16 by 34.8 -> 15 by 36.3 (my STOP line rooms-c-28k-stop; ACCEPTED by your mail 322; its new before is 15 by 36.3).
- No row goes from PASS to FAIL; no FAIL row is worse. The largest falls of the others: H10-lamplighter-3m 132 -> 117 (desktop) and 191 -> 149 (Quest, 22 in 100); H3-lamplighter-3m 402 -> 355 (desktop, 12 in 100); H10-listener-3m 222 -> 209 (Quest), its mean 35.4 -> 23.4 and 31.9 -> 23.8; H9-3m 90 -> 88 (desktop); H4-3m 55 -> 53 (Quest). H10-3m rises 146 -> 349 and 145 -> 360 while its mean falls 66.1 -> 40.0 and 62.8 -> 39.3.

### The three stand-ins seen from the measure point of the Workshop and of the corridor, and in Storage from the eye by D6, flashlight off, Quest setting (`tools/standcheck.mjs`; before = 1598460, after = 9349c3a, both with the fold in my clone only), MEASURED

Storage, NOT from its measure point: from the eye by D6 of my earlier mails (12.6, 1.62, 5 looking east to 30, 1.4, 5), the stand-in at 18.1, 5 (5.5 m):

| stand-in | figure / behind it / mean difference / share differing by 6 or more, before | after | squares over 12 by my own count, before | after |
|---|---|---|---|---|
| Statue | 5.42 / 8.31 / 2.89 / 18.8 in 100 | 5.43 / 8.31 / 2.89 / 18.8 in 100 | 0, by 0.0 (not made out) | 0, by 0.0 (not made out) |
| Lamplighter | 9.61 / 6.24 / 3.37 / 0.3 in 100 | 9.87 / 6.24 / 3.63 / 0.6 in 100 | 0, by 0.0 (not made out) | 0, by 0.0 (not made out) |
| Listener | 10.8 / 6.29 / 4.55 / 30.1 in 100 | 11.28 / 6.29 / 5.02 / 35.2 in 100 | 0, by 0.0 (not made out) | 0, by 0.0 (not made out) |

Workshop, measure point `workshop` (eye 30.4, 1.62, 1.4 looking to 36, 1.4, 9.7), the stand-in at 33, 6.3 (5.55 m):

| stand-in | figure / behind it / mean difference / share differing by 6 or more, before | after | squares over 12 by my own count, before | after |
|---|---|---|---|---|
| Statue | 6.14 / 14.4 / 8.26 / 81.7 in 100 | 6.39 / 16.96 / 10.57 / 87.8 in 100 | 23, by 16.9 | 56, by 21.3 |
| Lamplighter | 48.28 / 15.78 / 32.52 / 97.3 in 100 | 49.06 / 21.71 / 27.36 / 97.1 in 100 | 135, by 32.5 | 134, by 27.2 |
| Listener | 54.6 / 14.22 / 40.43 / 95.6 in 100 | 56.25 / 23.97 / 33.23 / 90.7 in 100 | 126, by 37.9 | 106, by 35.0 |

Service corridor, measure point `corridor` (eye 0.8, 1.62, 11.5 looking to 60, 1.5, 11.5), the stand-in at 6.8, 11.5 (6 m):

| stand-in | figure / behind it / mean difference / share differing by 6 or more, before | after | squares over 12 by my own count, before | after |
|---|---|---|---|---|
| Statue | 7.67 / 12.88 / 5.46 / 18.7 in 100 | 7.68 / 13.3 / 5.84 / 20.6 in 100 | 32, by 23.3 | 33, by 23.4 |
| Lamplighter | 48.22 / 17.32 / 30.98 / 97.3 in 100 | 48.32 / 17.58 / 30.83 / 97.2 in 100 | 105, by 32.0 | 106, by 31.7 |
| Listener | 51.61 / 16.29 / 35.49 / 96.5 in 100 | 51.62 / 16.27 / 35.52 / 96.5 in 100 | 98, by 34.7 | 98, by 34.8 |

Storage: from its measure point (eye 12.5, 1.62, 0.6 looking to 18.2, 1.4, 8.8) no stand-in can be shown: the place 18.1, 5 is hidden behind something (0 pixels of the figure, before and after), and the four darkest places the tool tries by itself (28, 3; 27.5, 3; 21, 3.5; 23.5, 4.5) are all hidden too (MEASURED, 11:25 PM MT). So Storage is given from the eye by D6, as in my first Storage mail. THERE NONE OF THE THREE IS MADE OUT at 5.5 m down the middle aisle, before and after alike (0 squares over 12; the Statue differs from what is behind it by 2.89 on the mean): what stands behind the figure reads the same before and after (8.31, 6.24, 6.29). It was so in my Storage mails before (0 squares); it is not a row of the check (the check's rows of Storage are in the tables above), and I cured nothing.

"Made out" here is the line of the hand-play checker (12 squares or more of 4 px that differ by more than 12 of 255, by 16 or more on average) set on standcheck's pair of pictures with a sum of my own: not the check itself, a still stand-in. Falls: workshop, lamplighter: squares fall 135 -> 134; workshop, listener: squares fall 126 -> 106.

## 6. What I see (four pictures; each looked at 480 wide, at full size part by part, and brightened four times). In each: top the desktop setting, bottom the Quest setting; left before, right with the six lamps. Drawn on 2f6866d with the trial's files (the same bytes as the tip's)

1. `rooms-c-28k-1-storage-measure-point-flashlight-off-before-after.jpg`: Storage. The two sides are the same to my eye. The new lamp over D2 is not in the view (the stacks stand before it); nothing of its light reaches this view that I can find, also not brightened four times.
2. `rooms-c-28k-2-workshop-measure-point-flashlight-off-before-after.jpg`: the Workshop. A new lamp high on the far wall over D3, a small bright bar with a small pale patch under it, and under that the door D3 with its surround, now a pale upright field: after the lamps themselves it is the lightest thing in the far half of the picture. The floor in front, the table and the booth look as before. The lamp hangs higher than the two by the booth (3.31 m against 3.0 m) and looks it.
3. `rooms-c-28k-3-corridor-measure-point-flashlight-off-and-camera-7-before-after.jpg`: top two rows, the Service corridor from its measure point, looking east. The same on both sides but for the far end, a few pixels: before, a small pale square (the far window) in the dark; after, the same square with small pale marks round it. The new lamps are 36 m and more away. BOTTOM ROW, NEW IN THIS MAIL: security camera 7 (Service corridor) as the tablet shows it, from `npm run feed`: left my run on 2f6866d, right my run on 9349c3a (320 by 178, drawn 2.5 times larger). THE CAMERA'S PICTURE IS DARKER (section 7). Before: walls and ceiling a washed pale blue with soft blotches, no lamp in the view. After: three of the new lamps as bright bars (one near on the right wall with a pale streak down the wall and the door under it, two further off), a paler floor under them, the walls a dark grey-blue, the ceiling near black-blue with grain. The doors, the green strip and the far end can be made out on both.
4. `rooms-c-28k-4-corridor-east-half-flashlight-off-before-after.jpg`: the corridor's east half from x 31. Before: no lamp in the view, the far window is the only light, walls and floor are near one dark blue, the floor's edge can hardly be made out. After: the lamp beside D3 as a bright slanted bar on the left wall with a narrow pale streak down the wall under it, a pool on the floor, and a pale patch with a dotted grain low on the wall across; the three far lamps are small bright strokes round the far window. Thin upright bright strokes in the dark over the corridor, one before and three after, a few pixels wide.

Draw calls in the east view of the corridor, by the still's own line: 85 (desktop) and 69 (Quest), the same before and after; triangles 220,065 -> 220,369 (desktop).

## 7. The six checks

ALL SIX RAN ON 9349c3a (the tip of rooms-c-28k, my merge with `build` 1526af8 and the three commits on it), one run each, 10:32:35 PM MT to 11:10:42 PM MT, Dec 14. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 55 s, ended 10:33:30 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 118 s, ended 10:35:28 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2649 tracked files, none over 50 MB; no keys or handles in the repo; free disk  8.6 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run of the same six on 2f6866d (the tip of rooms-c-28e, on `build` c63730e, 5:50 to 6:30 PM MT today). THE BASE IS NOT THE SAME: what differs holds this bundle (the six night lights) and everything that came to `build` between c63730e and 1526af8. The rows of the three rooms touched:
- `npm run measure`: last line "wrote out/measure.json", exit 0, 659 s, ended 10:46:30 PM MT; 46 rows, every row "under". Set against the run on 2f6866d: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: antiq desktop: triangles 76528 -> 76832, trianglesWhole 985194 -> 989170, shadowTriangles 35994 -> 36146, programs 45 -> 39, geometries 110 -> 111, vertexMB 43.1 -> 43.2; armour desktop: triangles 423816 -> 424170, trianglesWhole 985194 -> 989170, shadowTriangles 108512 -> 108670, programs 58 -> 52, geometries 123 -> 124, vertexMB 43.1 -> 43.2; corridor desktop: triangles 197004 -> 197752, trianglesWhole 985194 -> 989170, shadowTriangles 63242 -> 63616, programs 53 -> 46, geometries 111 -> 112, vertexMB 43.1 -> 43.2; court-arch desktop: triangles 831286 -> 831292, trianglesWhole 985194 -> 989170, shadowTriangles 152065 -> 152071, programs 54 -> 48, geometries 128 -> 129, vertexMB 43.1 -> 43.2; court-nw desktop: triangles 847046 -> 847058, trianglesWhole 985194 -> 989170, shadowTriangles 155925 -> 155931, programs 55 -> 49, geometries 128 -> 129, vertexMB 43.1 -> 43.2; court-se desktop: triangles 829916 -> 829922, trianglesWhole 985194 -> 989170, shadowTriangles 146785 -> 146791, programs 54 -> 48, geometries 128 -> 129, vertexMB 43.1 -> 43.2; court-west desktop: triangles 949158 -> 949170, trianglesWhole 985194 -> 989170, shadowTriangles 175417 -> 175423, programs 56 -> 50, geometries 129 -> 130, vertexMB 43.1 -> 43.2; dock desktop: triangles 54162 -> 54814, trianglesWhole 985194 -> 989170, shadowTriangles 24924 -> 25250, programs 46 -> 40, geometries 110 -> 111, vertexMB 43.1 -> 43.2; hall-air desktop: triangles 470820 -> 471136, trianglesWhole 985194 -> 989170, shadowTriangles 81096 -> 81254, programs 54 -> 48, geometries 119 -> 120, vertexMB 43.1 -> 43.2; hall-arch desktop: triangles 172704 -> 173020, trianglesWhole 985194 -> 989170, shadowTriangles 43854 -> 44012, programs 48 -> 42, geometries 111 -> 112, vertexMB 43.1 -> 43.2; hall-corner desktop: triangles 187276 -> 187592, trianglesWhole 985194 -> 989170, shadowTriangles 59552 -> 59710, programs 48 -> 42, geometries 111 -> 112, vertexMB 43.1 -> 43.2; line-court desktop: triangles 470528 -> 470540, trianglesWhole 985194 -> 989170, shadowTriangles 76642 -> 76648, programs 55 -> 49, geometries 124 -> 125, vertexMB 43.1 -> 43.2; line-galleries desktop: triangles 460393 -> 460697, trianglesWhole 985194 -> 989170, shadowTriangles 78002 -> 78154, programs 57 -> 51, geometries 123 -> 124, vertexMB 43.1 -> 43.2; line-north desktop: triangles 171328 -> 171644, trianglesWhole 985194 -> 989170, shadowTriangles 43864 -> 44022, programs 50 -> 44, geometries 114 -> 115, vertexMB 43.1 -> 43.2; lobby desktop: triangles 506648 -> 506660, trianglesWhole 985194 -> 989170, shadowTriangles 115635 -> 115641, programs 55 -> 49, geometries 124 -> 125, vertexMB 43.1 -> 43.2; office desktop: triangles 87050 -> 87062, trianglesWhole 985194 -> 989170, shadowTriangles 45070 -> 45076, programs 44 -> 38, geometries 111 -> 112, vertexMB 43.1 -> 43.2; paintings desktop: triangles 298566 -> 298578, trianglesWhole 985194 -> 989170, shadowTriangles 73840 -> 73846, programs 51 -> 45, geometries 117 -> 118, vertexMB 43.1 -> 43.2; plant desktop: triangles 64892 -> 65196, trianglesWhole 985194 -> 989170, shadowTriangles 29858 -> 30010, programs 51 -> 44, geometries 110 -> 111, vertexMB 43.1 -> 43.2; rest desktop: triangles 233642 -> 233654, trianglesWhole 985194 -> 989170, shadowTriangles 24304 -> 24310, programs 49 -> 43, geometries 116 -> 117, vertexMB 43.1 -> 43.2; staff desktop: triangles 67522 -> 67902, trianglesWhole 985194 -> 989170, shadowTriangles 31674 -> 31864, programs 46 -> 39, geometries 110 -> 111, vertexMB 43.1 -> 43.2; start desktop: triangles 744124 -> 744136, trianglesWhole 985194 -> 989170, shadowTriangles 129501 -> 129507, programs 50 -> 44, geometries 122 -> 123, vertexMB 43.1 -> 43.2; storage desktop: triangles 75254 -> 75992, trianglesWhole 985194 -> 989170, shadowTriangles 35184 -> 35548, programs 51 -> 45, geometries 110 -> 111, vertexMB 43.1 -> 43.2; workshop desktop: triangles 68696 -> 69152, trianglesWhole 985194 -> 989170, shadowTriangles 32126 -> 32354, programs 49 -> 42, geometries 110 -> 111, vertexMB 43.1 -> 43.2; antiq quest: triangles 76512 -> 76816, trianglesWhole 300197 -> 304173, shadowTriangles 35994 -> 36146, programs 41 -> 35, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 117030 -> 117486; armour quest: triangles 224800 -> 225154, trianglesWhole 300197 -> 304173, shadowTriangles 108512 -> 108670, programs 54 -> 48, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 341088 -> 341638; corridor quest: triangles 133988 -> 134736, trianglesWhole 300197 -> 304173, shadowTriangles 63242 -> 63616, programs 49 -> 42, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 204734 -> 205856; court-arch quest: triangles 312768 -> 312774, trianglesWhole 300197 -> 304173, shadowTriangles 152065 -> 152071, programs 50 -> 44, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 473471 -> 473477; court-nw quest: triangles 328528 -> 328540, trianglesWhole 300197 -> 304173, shadowTriangles 155925 -> 155931, programs 51 -> 45, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 501131 -> 501149; court-se quest: triangles 311398 -> 311404, trianglesWhole 300197 -> 304173, shadowTriangles 146785 -> 146791, programs 50 -> 44, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 476011 -> 476017; court-west quest: triangles 367640 -> 367652, trianglesWhole 300197 -> 304173, shadowTriangles 175417 -> 175423, programs 52 -> 46, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 559863 -> 559881; dock quest: triangles 54146 -> 54798, trianglesWhole 300197 -> 304173, shadowTriangles 24924 -> 25250, programs 42 -> 36, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 83368 -> 84346; hall-air quest: triangles 203804 -> 204120, trianglesWhole 300197 -> 304173, shadowTriangles 81096 -> 81254, programs 50 -> 44, geometries 114 -> 115, vertexMB 15.1 -> 15.2, frameTriangles 326512 -> 326986; hall-arch quest: triangles 109688 -> 110004, trianglesWhole 300197 -> 304173, shadowTriangles 43854 -> 44012, programs 44 -> 38, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 175522 -> 175996; hall-corner quest: triangles 124260 -> 124576, trianglesWhole 300197 -> 304173, shadowTriangles 59552 -> 59710, programs 44 -> 38, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 188968 -> 189442; line-court quest: triangles 203512 -> 203524, trianglesWhole 300197 -> 304173, shadowTriangles 76642 -> 76648, programs 51 -> 45, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 330382 -> 330400; line-galleries quest: triangles 193375 -> 193679, trianglesWhole 300197 -> 304173, shadowTriangles 78002 -> 78154, programs 53 -> 47, geometries 118 -> 119, vertexMB 15.1 -> 15.2, frameTriangles 308748 -> 309204; line-north quest: triangles 108312 -> 108628, trianglesWhole 300197 -> 304173, shadowTriangles 43864 -> 44022, programs 46 -> 40, geometries 112 -> 113, vertexMB 15.1 -> 15.2, frameTriangles 172760 -> 173234; lobby quest: triangles 234630 -> 234642, trianglesWhole 300197 -> 304173, shadowTriangles 115635 -> 115641, programs 51 -> 45, geometries 119 -> 120, vertexMB 15.1 -> 15.2, frameTriangles 353625 -> 353643; office quest: triangles 87034 -> 87046, trianglesWhole 300197 -> 304173, shadowTriangles 45070 -> 45076, programs 40 -> 34, geometries 110 -> 111, vertexMB 15.1 -> 15.2, frameTriangles 128998 -> 129016; paintings quest: triangles 167550 -> 167562, trianglesWhole 300197 -> 304173, shadowTriangles 73840 -> 73846, programs 47 -> 41, geometries 114 -> 115, vertexMB 15.1 -> 15.2, frameTriangles 261260 -> 261278; plant quest: triangles 64876 -> 65180, trianglesWhole 300197 -> 304173, shadowTriangles 29858 -> 30010, programs 47 -> 40, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 99894 -> 100350; rest quest: triangles 97626 -> 97638, trianglesWhole 300197 -> 304173, shadowTriangles 24304 -> 24310, programs 45 -> 39, geometries 113 -> 114, vertexMB 15.1 -> 15.2, frameTriangles 170948 -> 170966; staff quest: triangles 67506 -> 67886, trianglesWhole 300197 -> 304173, shadowTriangles 31674 -> 31864, programs 42 -> 35, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 103338 -> 103908; start quest: triangles 268106 -> 268118, trianglesWhole 300197 -> 304173, shadowTriangles 129501 -> 129507, programs 46 -> 40, geometries 114 -> 115, vertexMB 15.1 -> 15.2, frameTriangles 406711 -> 406729; storage quest: triangles 75238 -> 75976, trianglesWhole 300197 -> 304173, shadowTriangles 35184 -> 35548, programs 47 -> 41, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 115292 -> 116404; workshop quest: triangles 68680 -> 69136, trianglesWhole 300197 -> 304173, shadowTriangles 32126 -> 32354, programs 45 -> 38, geometries 109 -> 110, vertexMB 15.1 -> 15.2, frameTriangles 105234 -> 105918.
  `storage`, Quest setting: calls 56 -> 56, of them shadow 17 -> 17, the frame of two eyes 95 -> 95 calls (budget 200) and 115,292 -> 116,404 triangles, triangles of one eye 75,238 -> 75,976, programs 47 -> 41, textures 51 -> 51: "under".
  `workshop`, Quest setting: calls 47 -> 47, of them shadow 13 -> 13, the frame of two eyes 81 -> 81 calls (budget 200) and 105,234 -> 105,918 triangles, triangles of one eye 68,680 -> 69,136, programs 45 -> 38, textures 51 -> 51: "under".
  `corridor`, Quest setting: calls 78 -> 78, of them shadow 21 -> 21, the frame of two eyes 135 -> 135 calls (budget 200) and 204,734 -> 205,856 triangles, triangles of one eye 133,988 -> 134,736, programs 49 -> 42, textures 53 -> 53: "under".
  `storage`, desktop: calls 72 -> 72, of them shadow 17 -> 17, triangles of one eye 75,254 -> 75,992, programs 51 -> 45, textures 68 -> 68: "under".
  `workshop`, desktop: calls 63 -> 63, of them shadow 13 -> 13, triangles of one eye 68,696 -> 69,152, programs 49 -> 42, textures 68 -> 68: "under".
  `corridor`, desktop: calls 94 -> 94, of them shadow 21 -> 21, triangles of one eye 197,004 -> 197,752, programs 53 -> 46, textures 70 -> 70: "under".
  The highest frame of two eyes on the Quest setting in these rows: 169 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 589 s, ended 10:56:19 PM MT. In brackets the run on 2f6866d. Quest setting: programs at ready and at dawn 341 and 341 (377 and 377), geometries at ready and at dawn 171 and 171 (166 and 166), textures 60 (60), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on 2f6866d, errors 0, the loading step 53,098 ms (54,948), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 198 and 198 (218 and 218), geometries at ready and at dawn 181 and 181 (176 and 176), textures 77 (77), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on 2f6866d, errors 0, the loading step 33,349 ms (36,082), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". The tool's own word on its two rows: Quest setting ok, desktop ok.
- `npm run feed`: last line "FEED PASS", exit 0, 863 s, ended 11:10:42 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 73.7 and 99.4 (NOT the same picture: 73.7 and 99.4); 2 Great Hall 33.9 and 88.6 (NOT the same picture: 34.2 and 88.8); 3 Armour hall 80.6 and 96.5 (NOT the same picture: 80.6 and 96.5); 4 Sculpture court 48.1 and 95.1; 5 Antiquities 44.2 and 91.9 (NOT the same picture: 47.5 and 92); 6 Paintings 55.7 and 94.8 (NOT the same picture: 55.7 and 94.8); 7 Service corridor 45.4 and 95.4 (NOT the same picture: 63.8 and 99.8); 8 Storage 79.4 and 99.9 (NOT the same picture: 76.1 and 99.9); 9 Loading dock 72.8 and 99.4 (NOT the same picture: 72.8 and 99.4). NOT ALL THE SAME PICTURES AS ON 2f6866d.
  The nine pictures set pixel on pixel against the run on 2f6866d (luminance, a sum of my own): camera 1: 146 differ, 26 by more than 2, the most 12.8; camera 2: 2637 differ, 708 by more than 2, the most 69.7; camera 3: 112 differ, 0 by more than 2, the most 2.0; camera 4: 0 differ, 0 by more than 2, the most 0.0; camera 5: 30015 differ, 9019 by more than 2, the most 224.8; camera 6: 11684 differ, 21 by more than 2, the most 32.0; camera 7: 56960 differ, 56379 by more than 2, the most 188.4; camera 8: 27197 differ, 4964 by more than 2, the most 170.4; camera 9: 499 differ, 95 by more than 2, the most 25.3.

THE FEED'S CAMERA 7 (Service corridor) IS DARKER, said so that it is not held back (found when I set the checks' table, 11:11 PM MT; picture 3, bottom row). MEASURED on the check's own pictures, my run on 2f6866d -> my run on 9349c3a: mean 63.8 -> 45.4 of 255 (a fall of 29 in 100); share over 16: 99.8 -> 95.4 in 100 (the check's bar for a camera: half the picture; its line is `"ok": true` both times); the upper half of the picture 61.3 -> 33.9, the lower half 66.3 -> 56.8; 46,197 of 56,960 pixels darker by more than 2, 10,182 brighter by more than 2; brightest pixel 242 -> 253; no pixel under 2 before or after. Camera 8 (Storage) is a little brighter: 76.1 -> 79.4, the new lamp over D2 at its right edge.
- Why, STATED by `src/game/tablet.js` (R50, "the camera's own gain"): a camera picture whose mean is under `feed.level` is shown brighter by `feed.level` over its mean. Three of the new lamps stand in camera 7's view (picture 3). My reading, not measured apart: they raise the mean of the picture before the gain, so the gain lifts the rest less. `src/game/tablet.js` is the same on c63730e and 1526af8 (MEASURED, `git diff`).
- NOT SEPARATED: the base is not the same (`build` moved from c63730e to 1526af8 between the two runs). How much of the fall is the lamps' and how much `build`'s is UNKNOWN; it would take one feed on 1598460 (15 minutes). Say if you want it.
- It is not a row of mail 260 as I read it (the check's ten lines are all `"ok": true`, and no bar is neared), so I did not stop; I say it at the top of the mail instead. I tuned nothing.

`git status` after the six checks and after `git checkout -- data/rooms.json out/`: clean but for `out/standcheck/` (not tracked, not mine to commit).

## 8. Open items (recorded, not cured; your mails 315 point 4 and 330 point 3)

1. The lamps read as flat bright bars.
2. The pale patch with a dotted grain low on the south wall of the corridor across from the lamp beside D3 (picture 4).
3. The thin bright upright strokes in the corridor (picture 4). STATED from reading `corridor.py`: they are where the hangers of the pipes and the conduits stand. What they are is NOT MEASURED yet; I measure it with the corridor rows, when I am next in `corridor.py` for more than a lamp line. They were there before; the new lamps light more of them (one before, three after in picture 4).
4. Seven night lights in the corridor; whether fewer would do was not tested (yours for the quality round of the corridor).
5. The thin pass of D3-corridor-3m on the desktop setting: 100 by 16.5, bar 16; the plain form at 3.0 m: FAIL 88 by 15.7 (desktop), PASS 100 by 18.1 (Quest).
6. D2-corridor-6m stays FAIL at 10 squares on both settings (10 by 27.2 / 10 by 30.6).
7. The four rows of the Lamplighter and the Listener at the doors that fall by more than a quarter (section 4); new before: D2-corridor-listener-3m 216 by 35.6 / 241 by 36.0; D3-corridor-listener-3m 191 by 38.1 / 200 by 40.0; D4-room-lamplighter-3m 265 by 39.0 / 288 by 36.3; D4-room-listener-3m 217 by 28.7 / 252 by 29.0 (desktop / Quest).
8. H8, a thin view as left (7.07 / 7.95, bar 5), and H4-listener-6m on the desktop setting (15 by 36.3, bar 12): accepted, on your list.
9. H4-6m (5 by 21.8 / 5 by 25.0) and H5-6m (7 by 24.1 / 7 by 27.2): FAIL before and after, the same numbers; recorded.
10. Lamp 2 is written by hand (`'at'`), not in the builder's form for a door: if D3 or the Workshop's ceiling ever moves, the line does not follow.
11. The rows were measured on 2f6866d, not on the tip (section 4).
12. The feed's camera 7 (Service corridor) reads darker with three of the new lamps in its view: mean 63.8 -> 45.4, share over 16 99.8 -> 95.4 in 100, FEED PASS (section 7, picture 3). Not separated from what `build` brought.
13. The stand-ins of my own count (section 5, last tables): in the Workshop from its measure point the Listener falls from 126 squares by 37.9 to 106 by 35.0 and the Lamplighter's mean from 32.5 to 27.2 (the wall behind them is paler: 14.22 -> 23.97 and 15.78 -> 21.71), the Statue rises from 23 by 16.9 to 56 by 21.3; all three made out before and after. In Storage from the eye by D6 none of the three is made out at 5.5 m down the middle aisle, before and after alike (not new). From Storage's measure point no stand-in can be shown at all (every place tried is hidden).

## 9. REQUEST lines

- REQUEST: the fold of `data/rooms/storage.json`, `data/rooms/workshop.json` and `data/rooms/corridor.json` into `data/rooms.json` by its owner: it brings the lists `lamps` (5, 3 and 7) and the new bytes and hashes. On `build` 1526af8 `data/rooms.json` holds 4, 2 and 3 lamps and the old bytes (MEASURED). My checks and rows ran with the fold in my clone only.

## 10. What needs a ruling

1. The feed's camera 7 (section 7): is the darker camera picture taken as it stands, and do you want the feed run once on 1598460 to separate the lamps from `build`?

Nothing else. Next: rooms-c-29 (the hall: the cleft of the trunk, the piers, the dais), then -30, -31, the corridor rows, then J8.
