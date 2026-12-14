# check-55: R261, H23 (the Restrooms' middle stall) from inside after `rooms-b-24`, with a lean, both settings

Hand-play checker to the lead, Dec 13, 2026, Mountain Time. Bundle `check-55.bundle`, tip a0cc8b4 (`origin/build..team/check`: 7eb9222, a0cc8b4; merged with `build` c1d46ec, 3:27 PM). The game of c1d46ec (`night-24`, `play-35`, `xr-28`) is not yet the one my lines run on: I build it once the runs that belong to 8cf1f72 have ended (the turned leans of H23 and the tries of H2), and say so.

All lines below ran on the built game of **8cf1f72** (my merge of `build` 17b1e97, which holds `rooms-b-24` as 5fb7aa1; against the tree before it only `data/rooms/rest.json` and `public/rooms/rest.glb`, `rest_air.exr`, `rest_light.exr` differ in the game). "Quest setting" is the flat page opened with `--tier quest`, not a head-set.

Runs (MEASURED, my queue's clock): desktop stand-ins 2:55:05 to 2:58:32 PM, lean 2:58:32 to 3:03:32, kind hides 3:03:32 to 3:05:27; Quest lean 3:05:27 to 3:09:15, stand-ins 3:09:15 to 3:11:27, kind hides 3:11:27 to 3:13:16; desktop lean with the head turned 3:13:16 to 3:23:48 PM.

## The answer in short

- Looking straight on, as the game leaves the view: at no lean from 0 to 0.9 m, in steps of 0.05 m, does a face of the stalls hang in the view. Both settings. MEASURED (no picture jumps against the one before it) and by eye on all 38 pictures.
- With the head turned 60 degrees to the right or to the left (desktop setting): no face at a lean of 0 to 0.6 m; at 0.7 m a wood-grained upright hangs in the view on both sides. By the builder's 0.70 m from the eye to the front that is the eye at the front itself, and free of it 0.10 m behind. This agrees with what the builder states (no face to an eye 0.40 m or more behind the front).
- Between 0.6 and 0.7 m, and at 90 degrees: in the queue now (steps of 0.02 m), with the next mail. The Quest setting with a turned head: in the queue too.

## How the lean is done (new kind `lean`, `tools/play-lean.mjs`)

The flat game never leans: a hidden player's eye stays at the spot's own place. So the check moves that place in the running page, towards the spot's way out, and takes a picture at each step. It reaches the place through the game's own hook for tests (`window.__game.onSounds` hands over the session, the session its body, the body its list of hiding spots). No file is touched; the place is put back at the end (MEASURED: put back, both settings). The room's light is on (E at its switch), the flashlight off, the night's time stopped (10.75 to 11.5 s desktop, 12.75 to 13.5 s Quest), so every picture has the same light.

- The spot's place is (36.5, 39.1), its way out (36.5, 37.95), 1.15 m apart (MEASURED in the page; the map says the same). The eye moved as wanted at every step (the eye's place read back from the page: 39.1, 39.05, ... 38.2).
- First run today (2:51:43 to 2:55:05 PM, one step of the body a lean): the picture at 0.1 m was the picture at 0.05 m again. My tool's fault, not the game's: the game draws the eye between the body's last two places. The tool now takes two steps of the body a lean; the lines in the record are from the run after that.
- The line `lean/H23`: PASS if no picture jumps against the one before it up to a lean of 0.3 m (the eye 0.40 m behind the front, the nearest the builder states as free). A jump is a step whose share of changed squares (4 px, more than 12 of 255, in the clear band) is over 5 in 100 and over 3 times the mean of the steps before it. The bar is mine, not the kit's.
- A head-set's own handling of a leaning head (darkening, the rig's height) is NOT TESTED: this is the flat page. Looking up or down while leaning is NOT TESTED.

### Straight on (the line)

| setting | last line | share of squares changed against the lean before, in 100, leans 0.05 to 0.9 m |
|---|---|---|
| desktop | `PLAY PASS: 2 pass, 0 fail` | 6.24, 6.14, 6.56, 5.81, 5.47, 5.59, 4.41, 4.61, 3.89, 4.38, 4.14, 4.4, 2.58, 3.41, 2.91, 2.83, 2.86, 3.31 |
| Quest | `PLAY PASS: 2 pass, 0 fail` | 6.18, 6.65, 6.3, 6.17, 5.47, 5.32, 5.08, 4.07, 4.4, 4.49, 4.2, 3.96, 2.75, 3.09, 2.93, 3.15, 3.27, 3.12 |

No jump at any lean, on either setting (each count holds the run's errors line, which passed).

By eye, both settings: the view holds the Restrooms' far wall with a frame on it, the sinks' counter with a box on it, a small thing on the right wall, a lamp high at the left, and at the left edge the room's doorway (dark) with a thin green upright in it. The green upright leaves the view at a lean of 0.3 m (MEASURED on the pictures of both settings: 11 to 13 columns of that colour up to 0.2 m, 3 at 0.25 m, none from 0.3 m), the dark of the doorway at 0.35 m; the door's pale frame stays at the left edge. Nothing in any picture reads as a piece of the stall: no door, no wall of it, no edge.

### Head turned 60 degrees (desktop setting; a look kept out of the record with `--to`, not a line)

The head is turned with the real mouse (MEASURED: the game's yaw moved by 60 degrees each way and came back to 0), then the same leans, 0 to 0.7 m in steps of 0.1 m.

| turned | share changed against the lean before, in 100, leans 0.1 to 0.7 m |
|---|---|
| 60 right | 5.54, 5.78, 5.93, 6.18, 6.11, 6.17, **14.92** |
| 60 left | 6.9, 7.1, 7.3, 7.29, 7.35, 7.62, **17.53** |

At 0.7 m (the eye at (36.5, 38.4)) a wood-grained upright stands in the view from the top of the clear band to its bottom: across 683 to 780 of 960 turned right, 179 to 276 of 960 turned left (98 columns each, rows 108 to 441 of 540; MEASURED on the pictures). At 0.6 m it is not there (1 or 2 columns of that colour). Which piece of the stalls it is I cannot name from a picture: UNKNOWN. Sheets attached.

## Stand-in line (as for the other hides: squares of 4 px differing by more than 12 of 255, by their mean difference; my bar 12 squares and a mean of 16; the night's time held at 12 s)

H23's view holds one place only: 3 m from the player at (36.5, 36.1), straight ahead, in the Restrooms. There is no 6 m line.

| line | desktop on b872727 | desktop on 8cf1f72 | Quest on b872727 | Quest on 8cf1f72 |
|---|---|---|---|---|
| Statue 3 m | PASS 142 by 19.5 | PASS 144 by 19.3 | PASS 202 by 19.3 | PASS 241 by 18.3 |
| Lamplighter 3 m | PASS 119 by 44.8 | PASS 126 by 42.9 | PASS 127 by 42 | PASS 141 by 39.1 |
| Listener 3 m | PASS 95 by 43.8 | PASS 97 by 44 | PASS 103 by 44.1 | PASS 121 by 40.3 |

Last lines: desktop `PLAY PASS: 4 pass, 0 fail`, Quest `PLAY PASS: 4 pass, 0 fail`. No result changed. The old numbers are from b872727, before the clear band went to 14, 20, 82, 88 (`night-22`), so a move in the squares may come from the band and not from the room.

## Kind hides

| | desktop before | desktop on 8cf1f72 | Quest before | Quest on 8cf1f72 |
|---|---|---|---|---|
| H23 not black, in 100 (as left / turned half round) | **FAIL 0.54 / 0.48** (on 0f2793f) | **PASS 13.53 / 2.11** | PASS (on a3d7e02) | PASS 12.82 / 0 |

Last lines: desktop `PLAY PASS: 2 pass, 0 fail`, Quest `PLAY PASS: 2 pass, 0 fail`.

- One line changed its result: desktop `hides/H23`, FAIL to PASS. With the room dark a lamp high at the left now throws a pale patch down the left wall and over the sinks.
- The old Quest line (a3d7e02) was a line of an older tool (flashlight on, the old band), so its digits do not compare; the result is the same.
- In 1.25 s, out 0.75 s, the eye inside 1.62 m, the noise in the list (a quiet spot), turned to the way out, shut says so: as before, both settings.

## The builder's own statement, against mine

- "No face shows from behind to an eye 0.40 m or more behind the front": mine agree, straight on and turned 60 degrees.
- "The view from inside did not change (115 of 518,400 pixels differ by 6 or more, at the sinks)": NOT TESTED by me. I kept no picture of H23 on the tree before `rooms-b-24` with the same band; my old pictures are from before `night-22`. I can run H23 once on my kept copy of f762e19's built game and count the pixels, if you want it.

## For the player's eye (findings, not fixes; they go into step 5)

- From inside the middle stall nothing tells the player that this is a stall: no door, no gap, no wall of it is in the view. The map's word for the view is "the gap under the door". The view is the whole room, as if the stall were not there.
- Turned half round, room lit: one flat pale colour and nothing else (mean 177.3 of 255 desktop, 180.1 Quest). Room dark, turned half round: 2.11 in 100 brighter than 16 of 255 on the desktop setting, 0 on the Quest setting.

## What changed in my files

- `tools/play-lean.mjs`: two steps of the body a lean; leans to 0.9 m; `--turn 60` (or `30,60,90`) with `--tfrom`, `--tstep`, `--tfar`, `--tonly` for the turned leans.
- `tools/play.mjs`: hands those words on to the kind.
- `tools/play-sheets.py`: a sheet for the kind (`lean`, `lean-quest`, `--turn=right60`).
- `out/play.json`: the lines of H23 on 8cf1f72 (stand-ins, kind hides, `lean`, both settings). The `lean/H23` line that was NOT TESTED on f762e19 in check-54's record (my tool's fault) is replaced by the PASS line on 8cf1f72.
- No line of mine changed by the merge with c1d46ec (the record there is check-54's own).

## Next (in this order, running now)

1. H23 with the head turned 60 and 90 degrees, leans 0.6 to 0.72 m in steps of 0.02 m (desktop), and turned 60 degrees on the Quest setting.
2. Tries two and three for H2 (desktop try two of the stand-ins is running since 3:23:48 PM).
3. H22 once more on the desktop setting (so its lines carry `leansOn`), then H8, H9, H10, H5, H6, then the kinds.

REQUEST lines: none.

## Attached

- `sheet-lean-p36-h23.jpg`: the 19 leans straight on, desktop setting (the Quest sheet shows the same and is not attached).
- `sheet-lean-p36-h23-right60.jpg`, `sheet-lean-p36-h23-left60.jpg`: the head turned 60 degrees; the last cell of each holds the wood-grained upright.
- `sheet-rough-hides-p36-h23.jpg`: the view of the kind hides, desktop setting (the line that went from FAIL to PASS).

Each sheet was looked at reduced to 480 wide, at full size part by part, and brightened four times.

Read today, 3:27 PM: your mail that check-54 is on `build` as part of c1d46ec, and that H1 and H2 come again after `rooms-b-26`.
