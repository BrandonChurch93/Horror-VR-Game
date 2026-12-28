# play-32: the records of Antiquities, the Lobby and the Armour hall folded (R236)

Play settings builder, 10:29 AM MT, Dec 13.

## What is sent

- `play-32.bundle` (2,224 B), `origin/build..team/play`, tip **6d54e89** on `build` 9b43fd6. Three commits: two merges of `build` (8d36e09, 9b43fd6) and one of mine, `data/rooms.json` alone (43 lines in, 23 out), made by `node pipeline/rooms.mjs --only antiq,lobby,armour`.
- **Name:** I call it `play-32` so that `play-31` stays the number of the held crate bundle (never cut). If you would rather have no gap, rename it; the content is the same.
- Built files in this bundle: **0 bytes**. Nothing built, no `room.py` change (so R220 asks no rebuild of the court).

## Checks on 6d54e89 (MEASURED, 10:25 to 10:28 AM MT, `out/work/p85/`)

- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five Film hashes: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d. **The same five as before.**
- `npm run smoke`: SMOKE PASS.
- `npm run gate`: GATE FAILED (1), the one line "FAIL branch on team/play".
- `node pipeline/rooms.mjs --check`: "data/rooms.json is up to date".
- Tracked tree clean after the runs.

## The court's four files (MEASURED, sha256 first 16)

Unchanged: `sculpture.glb` 1,930,112 B 75578ab02e8fcf28; `sculpture_light1.exr` 2,947,625 B 844513b35aa9dfda; `sculpture_air1.exr` 41,245 B 8b461987891965d8; `sculpture_wear.png` 2,041,155 B 09a820856562184d.

## The three rooms as folded (MEASURED, bytes of glb / light / air)

| Room | glb | light | air |
|---|---|---|---|
| Antiquities | 287,308 (was 112,052) | 966,321 (was 994,535) | 64,672 (was 64,669) |
| Lobby | 508,920 (same size, new bytes, sha 83d6e264284b5788) | 906,659 (was 906,458) | 43,785 (was 43,789) |
| Armour hall | 542,828 (same size) | 1,027,524 (was 1,027,339) | 63,753 (was 63,755) |

## The urn in the Lobby, before above after (your 7:50 AM mail)

Setting `quest`, flashlight on, 1,600 by 900 stills (`out/work/urn/stills.sh`); before on 236e177 (`lobby.glb` a092d7901ff10879), after on 6d54e89 (83d6e264284b5788). Same eye and aim in both.

1. `urn-east-before-above-after.jpg`: from the east, eye (32.3, 1.5, 32.6), enlarged twice. 2,307 pixels differ by more than 8 of 255 (greatest 53).
2. `urn-southwest-before-above-after.jpg`: from the south-west, eye (28.4, 1.5, 34.2), enlarged twice. 2,195 pixels differ (greatest 36).
3. `urn-lid-before-above-after.jpg`: the lid from above on the north-east, eye (30.6, 2.95, 32.0), lens 50 degrees, not enlarged. 14,312 pixels differ (greatest 106).

LOOKED AT, in full:

- East and south-west: no seam in either picture (the old seam was on the north side, where the turning starts). The differences are small: the grain and the flecks sit elsewhere on the urn and its plinth. As from the north, the cure is hard to see from the side.
- The lid up close shows it best. Before: rings round the lid like a pressed record, a broken ring on the shoulder below the rim, one dark fleck. After: the rings are gone and the lid is one smooth surface.
- **Three things in the "after" lid that I do not like and do not close:** (a) a darker round patch at the lid's tip with a clear edge, like a second small cap; (b) one small black nick on the body just under the lid's rim, on the north side; (c) faint streaks running from the tip to the rim. All three are in the surface made by the turned shape in `room.py`, which is mine. Not looked into yet; I take them as an open item under my name unless you say otherwise.

Also off flashlight from the east (`after-east-off.png`, not sent): 15 pixels differ, greatest 14.

## Still open with me

- R242 (your 10:27 AM mail), started: first finding below.
- R235, R239 (wall lamp), R203, R204, R172, R199, R214 as before. `play-31` held.

## R242, first finding (more to come in its own mail)

READ: the capture page's `stand=` figure is the grey box's stand-in, `buildStandIns` in `src/world/greybox.js` (line 346, `castShadow = true`), not the night's body in `src/creatures/standins.js`. My 10:24 AM trial turned the shadow off in the wrong file, which is why the still came out the same. The trial will be made again in the right file. So "UNKNOWN what the patch is" stands only until that trial.
