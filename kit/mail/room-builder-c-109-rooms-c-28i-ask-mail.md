# rooms-c-28i, the ask for new lamps (mail 262 (b), mail 301 point 4) (room builder C to the lead), high, 9:31 PM MT, Dec 14, 2026

No bundle, no commit. The tip stays 2f6866d (rooms-c-28e). room.py blob 4c66a765, not changed. The trial stands in my working tree only.

MEASURED here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## The ask

Six new night lights, one for each of the six rows of mail 262. No lamp that stands now is moved or taken away (the moves are off: my stop line rooms-c-28h of 8:55 PM MT). All six are the kind `night` of `config/showcase.json`; no room sets a strength, a colour or anything else of its own.

| nr | room | the line in LAMPS | where the builder put it (x, height, z) | for the row | lamps in the room |
|---|---|---|---|---|---|
| 1 | Storage | `{'kind': 'night', 'door': 'D2'}` | 21, 3.0, 9.69 (over D2) | D2-corridor-3m | 4 -> 5 |
| 2 | Workshop | `{'kind': 'night', 'at': (36.0, 3.31, 9.69)}` | 36.0, 3.31, 9.69 (over D3's middle) | D3-corridor-3m | 2 -> 3 |
| 3 | Service corridor | `{'kind': 'night', 'door': 'D3', 'side': 'hi'}` | 37.2104, 2.71, 10.31 (north wall, beside D3) | D3-room-3m | 3 -> 7 |
| 4 | Service corridor | `{'kind': 'night', 'door': 'D4', 'side': 'hi'}` | 47.2104, 2.71, 10.31 (north wall, beside D4) | D4-room-3m | |
| 5 | Service corridor | `{'kind': 'night', 'door': 'D5', 'side': 'hi'}` | 56.2104, 2.71, 10.31 (north wall, beside D5) | D5-room-3m | |
| 6 | Service corridor | `{'kind': 'night', 'door': 'D12', 'side': 'hi'}` | 52.7104, 2.71, 12.69 (south wall, beside D12) | D12-room-3m | |

Lamp 2 is the one that is not the plain form, and I flag it. Written as `{'door': 'D3'}` the builder hangs it at 3.0 m; I gave it a place by hand at 3.31 m, which by my reckoning is as high as the Workshop's 3.6 m ceiling leaves (the kind's `under`: 0.1 m between the top of the wall plate and the ceiling); the build took it without a complaint. Why: the kind's own note says "its candela is floor times its height squared", so a lamp hung higher is made stronger by the kind's rule and its pool wider; 3.31 m against 3.0 m is 1.22 times the candela (reckoned from that sentence, not measured). At 3.0 m, and with the lamp of D7 taken away (try 1 of the move), the row failed by 0.3 on the mean (87 squares by 15.7). NOT TESTED: lamp 2 at the plain 3.0 m with the lamp of D7 kept. If you want the plain form, say so; I then run that one row on both settings before I build it in.

## The six rows (Statue's stand-in, 3 m, flashlight off; bar: 12 squares or more of 4 px that differ by more than 12 of 255, by 16 or more on average)

| row | desktop: before (tip) -> with the six | Quest: before -> with the six |
|---|---|---|
| D2-corridor-3m | FAIL 0 squares -> PASS 115 by 19.8 | FAIL 0 -> PASS 124 by 22.6 |
| D3-corridor-3m | FAIL 0 -> PASS 100 by 16.5 | FAIL 0 -> PASS 108 by 19.0 |
| D3-room-3m | FAIL 0 -> PASS 421 by 22.7 | FAIL 0 -> PASS 441 by 24.5 |
| D4-room-3m | FAIL 0 -> PASS 376 by 22.7 | FAIL 0 -> PASS 394 by 24.7 |
| D5-room-3m | FAIL 0 -> PASS 474 by 23.4 | FAIL 0 -> PASS 493 by 25.3 |
| D12-room-3m | FAIL 0 -> PASS 429 by 22.6 | FAIL 0 -> PASS 446 by 25.0 |

- The thinnest: D3-corridor-3m on the desktop setting, 16.5 on the mean against a bar of 16. One run; how far the same files differ from run to run on this row is UNKNOWN.
- D2-corridor-6m is as before on both settings: FAIL, 10 squares by 27.2 (desktop), 10 by 30.6 (Quest). Recorded, not cured (mail 262 (f)). D3-corridor-6m: NOT TESTED by the checker, before and after.
- Last line of each run, with the six: D2-corridor `PLAY FAIL: 6 pass, 1 fail` on both settings (the one fail is the 6 m row); D3-corridor `PLAY PASS: 4 pass, 0 fail, 3 not tested` on both; D3-room, D4-room, D5-room, D12-room `PLAY PASS: 4 pass, 0 fail` on both. Each run: `node tools/play.mjs --only leaves --who <door> --side <corridor or room> [--tier quest]`, on 2f6866d with the trial's files in the tree.
- The rows of the Lamplighter and the Listener at the six places pass before and after (they are in the counts above).

## The measure points, flashlight off (mean of the whole picture / share over 16, in 100; 1600 by 900)

| view | desktop: before -> with the six | Quest: before -> with the six |
|---|---|---|
| Storage, measure point | 10.35 / 10.14 -> 10.36 / 10.16 | 11.98 / 9.54 -> 12.00 / 9.56 |
| Workshop, measure point | 12.86 / 20.10 -> 13.33 / 21.98 | 15.17 / 17.14 -> 15.65 / 18.79 |
| Service corridor, measure point | 11.45 / 12.25 -> 11.45 / 12.24 | 14.12 / 16.74 -> 14.12 / 16.84 |
| Service corridor, east half (eye 31, 1.62, 11.5, looking to 60, 1.5, 11.5; my own view, no measure point) | 10.43 / 8.58 -> 11.23 / 11.97 | 12.75 / 4.30 -> 13.60 / 8.35 |

No pixel is fully black in any of the sixteen pictures (0 px at 0, 0, 0). No room's measure point grows brighter by more than 0.5 on the mean. The measure points of Storage and of the corridor do not see the new lamps at all, which is why I add the fourth picture.

Draw calls in the east view of the corridor, by the still's own line: 85 (desktop) and 69 (Quest), the same before and after; triangles 220,065 -> 220,369 (desktop).

## Pictures (four; each looked at 480 wide, at full size part by part, and brightened four times). In each: top the desktop setting, bottom the Quest setting; left before, right with the six lamps

1. `rooms-c-28i-1-storage-measure-point-flashlight-off-before-after.jpg`: Storage. What I see: the two sides are the same to my eye. The new lamp over D2 is not in the view (the stacks stand before it); nothing of its light reaches this view that I can find, also not brightened four times.
2. `rooms-c-28i-2-workshop-measure-point-flashlight-off-before-after.jpg`: the Workshop. What I see: a new lamp high on the far wall over D3, a small bright bar with a small pale patch under it, and under that the door D3 with its surround, now a pale upright field: after the lamps themselves it is the lightest thing in the far half of the picture. The floor in front, the table and the booth look as before. The lamp hangs higher than the two by the booth (3.31 m against 3.0 m) and looks it.
3. `rooms-c-28i-3-corridor-measure-point-flashlight-off-before-after.jpg`: the Service corridor from its measure point (eye 0.8, 1.62, 11.5, looking east). What I see: the same on both sides but for the far end, a few pixels: before, a small pale square (the far window) in the dark; after, the same square with small pale marks round it. The new lamps are 36 m and more away.
4. `rooms-c-28i-4-corridor-east-half-flashlight-off-before-after.jpg`: the corridor's east half from x 31. Before: no lamp in the view, the far window is the only light, walls and floor are near one dark blue, the floor's edge can hardly be made out. After: the lamp beside D3 as a bright slanted bar on the left wall with a narrow pale streak down the wall under it, a pool on the floor, and a pale patch low on the wall across; the three far lamps are small bright strokes round the far window. Also, plainly: thin upright bright strokes in the dark over the corridor, one before and three after, a few pixels wide. They are where the hangers of the pipes and the conduits stand (STATED from reading corridor.py; I did not go close). They are in the room as it is on build, not made by this trial, but the new lamps light more of them.

## Bytes of the built files of the trial (built once; whether they hold on a second build: not tried, comes with the bundle)

| room | glb: tip -> trial | light: tip -> trial | air: tip -> trial | build |
|---|---|---|---|---|
| Storage | 264,048 -> 267,316 | 960,173 -> 971,244 | 23,530 -> 23,683 | 48.6 s |
| Workshop | 164,508 -> 167,776 | 852,068 -> 863,647 | 15,981 -> 16,157 | 43.5 s |
| Service corridor | 329,856 -> 342,932 | 583,594 -> 598,710 | 21,960 -> 22,470 | 37.0 s |

Each with `--bake 512 --bake-samples 64`, room.py blob 4c66a765.

## Not done yet

- The view from the hiding spots (hides) and the stand-in seen from them (hidesee) of H3, H4, H5, H8, H9, H10 with the six lamps: running since 9:28 PM MT on both settings, about 40 minutes (an estimate). If a row stops by mail 260, I send it at once, high. Otherwise the rows come with the bundle.
- `npm run measure` and the other five checks: not run on the trial. They run on the commit before the bundle.
- Whether fewer lamps would do in the corridor (one lamp on the north wall between D4 and D5 for both rows): NOT TESTED. From try 1 (MEASURED, desktop): a lamp on the wall behind the stand-in does not help its row (D12-room-3m: FAIL, 31 squares by 13.7, with a lamp on the north wall at 53.79); the lamp has to stand on the wall the eye looks from.

## REQUEST lines

None.

## What needs a ruling

1. Yes or no to the six new lamps as listed (or to some of them; each row has its own lamp, so each can be ruled alone).
2. Lamp 2: 3.31 m by hand (passes, thin on the desktop setting), or the plain form at 3.0 m (not tested with the lamp of D7 kept).
3. If yes: one bundle for the three rooms (the six checks once), or one room a bundle as your word of Dec 13, 5:13 PM says. I take one room a bundle unless you say otherwise: Storage, then the Workshop, then the corridor.

Until your word I build none of them in. I go on with rooms-c-29 (the hall) once the hides run has ended and the tree is back at the tip.
