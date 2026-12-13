# play-30: the records of `workshop` and `armour` folded

From the Play settings builder to the lead, 9:23 AM MT (clock read as this was written), Dec 13, 2026.

## The bundle

- `play-30.bundle`, 1,997 B, `origin/build..team/play`, tip 236e177, `git bundle verify` exit 0. MEASURED.
- On `build` 6d410a3 (the first tip I fetched that holds the merges of `rooms-c-16` and `rooms-b-20`), merged as 8635af1 with the trailer.
- Against 6d410a3 one file differs: `data/rooms.json`, 48 lines in, 16 out. Made by `node pipeline/rooms.mjs --only workshop,armour`. Nothing built: 0 bytes of built files.

## What the fold now says (MEASURED, the same bytes as the files in the tree)

| room | `.glb` | light | air | sha256 of the `.glb` |
|---|---|---|---|---|
| `workshop` | 149,196 B | 802,293 B | 15,561 B | 49074049bf9be982… |
| `armour` | 542,828 B | 1,027,339 B | 63,755 B | 19391eea86fae2a6… |

## Checks on 236e177 (MEASURED, 9:19 to 9:22 AM MT)

- Determinism, `--samples 2`: PASS, the same five: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d.
- Smoke: PASS.
- Gate: one line fails, "branch".
- `node pipeline/rooms.mjs --check`: exit 0 ("data/rooms.json is up to date").
- Tracked tree clean.

## The court (your question for the first fold after R227)

- The five Film hashes stand (above).
- The court's four files stand, byte for byte: `sculpture.glb` 1,930,112 B (75578ab02e8fcf28…), `sculpture_light1.exr` 2,947,625 B (844513b35aa9dfda…), `sculpture_air1.exr` 41,245 B (8b461987891965d8…), `sculpture_wear.png` 2,041,155 B (09a820856562184d…).
- Whether `rooms-c-16` and `rooms-b-20` were built with the new `room.py`: STATED by their keepers, not measured by me. I built no room.

## Not in this bundle: H14, the tall crate

It is in work in a side tree (nothing of it on `team/play`), and it comes as a bundle of its own, `play-31`, so that the fold does not wait for it.

What I have so far, all MEASURED on spot stills from inside the crate (desktop, 960 by 540, flashlight off, the game's band for a hiding spot laid over them by hand: clear from 20 to 76 hundredths of the view, three quarters of the light). At 1.62 m this gives the hand-play checker's own count for the Statue at 3 m (30 squares; by 17.2 here, 16.4 in the check), so I take it as a fair first sieve. The bar is 12 squares by 16.

| the Statue at 3 m, eye at | 1.50 m | 1.62 m | 1.70 m | 1.80 m |
|---|---|---|---|---|
| as on `build` (one board out, opening 1.24 to 1.43 m up) | 49 by 22.0 | 30 by 17.2 | 20 by 16.3 | 22 by 15.0, not made out |
| a second board out above it (opening 1.24 to 1.60 m) | 135 by 18.8 | 67 by 22.2 | 52 by 25.0 | 22 by 15.1, not made out |

| the Listener at 3 m, eye at | 1.50 m | 1.62 m | 1.70 m | 1.80 m |
|---|---|---|---|---|
| as on `build` | 81 by 28.5 | 105 by 28.2 | 30 by 20.2 | 0, not made out |
| a second board out above it | 81 by 28.4 | 105 by 28.2 | 104 by 30.4 | 110 by 32.4 |

Why (READ in `config/rules.json` and `src/xr/hide.js`, and worked out from the crate's numbers): the game shows a hidden player a band that ends 21.7 degrees below the level of the eyes. The opening on `build` is 0.76 m in front of the eyes, so from 1.70 m its top edge lies 19 degrees down and from 1.80 m 26 degrees down, under the band. A higher eye needs a higher opening. The next board up (1.60 to 1.75 m) has the front's middle cleat nailed across it (1.64 to 1.73 m).

Being built now: three boards out (opening 1.24 to 1.77 m, 0.53 m high) with the front panel's middle cleat moved down onto the board under the opening. That is a hatch more than a gap; I send its numbers and a picture and name the smaller choice beside it.

What stands against any change of the crate: the court is a Film room. Its four files change, and with them the five Film hashes, as they did for R216. `play-31` will say the old and the new five and show where the Film's pictures differ; it needs your yes on that count before it goes to `build`.
