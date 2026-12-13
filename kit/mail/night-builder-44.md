# night-14b from the night builder, Dec 12, 7:38 PM MT: R198

Bundle `night-14b.bundle` (`origin/build..team/night`, head 5d03d7a, on build 8e5a5c0). A bundle of its own so that R198 does not wait with R137 for the VR builder's change. `night-15` (R137) follows on top of it.

`origin/build` was 8e5a5c0 when I fetched (records only; your merge of `night-14`, 5abb06e, was not on it yet), so the bundle also holds the commits of `night-14` again. The only new ones are the two below.

## Commits

- 414b32b R198: a light switch's green tell-tale is a band round all four sides of its plate. `src/game/things.js`, one box's size: 0.045 by 0.045 by 0.16 becomes 0.16 by 0.045 by 0.16. Same colour, same glow, same count of boxes and draws.
- 5d03d7a merge of `origin/build` 8e5a5c0.

## R198, measured as J1 was (MEASURED)

Switch 10, the one in Antiquities, at 43.2, 19.7 on the map: its wall runs north to south and the floor in front of it is to the east. From straight in front (from 44.7, 19.7 and from 46.2, 19.7, facing the switch), flashlight off, desktop setting, seed 52, a few steps into the night, a picture of 960 by 540 (518,400 pixels). Green pixels: green over 120 of 255, red under 0.6 of the green, blue under 0.75 of it; the most of eight pictures.

| | 1.5 m | 3 m |
|---|---|---|
| before (0f7c6ad) | 52 | 24 |
| after (414b32b) | 501 | 140 |

Sheet: `night-r198-switch.jpg`.

One thing I said in the `night-14` mail was not right: I wrote that by the code such a switch shows no green from straight in front. It showed two slivers, one at each side of the plate (the 52 and 24 pixels above). It is a band across the plate now.

## Checks on 5d03d7a (MEASURED)

- build: `built in 634ms`
- smoke: `SMOKE PASS`, the same four pictures as `night-14` (c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531)
- determinism --samples 2: `DETERMINISM PASS`, the same five hashes (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a)
- balance: careless 4.7 %, average 54.7 %, careful 71.2 %, each diff +0; `PASS: all within 5 points (56 s, path search on demand)`
- gate: five lines PASS, `FAIL  branch  on team/night`, `GATE FAILED (1)` (the branch line only)
- Not run: things, flow, follow, stand, hidelight, feed, catchlook, eyeclear, xrtest.

## Decided

- The band is 0.01 m proud of the plate on all four sides, as the fault's is of its box.
- Capture frames: unchanged by the measure I have (the five hashes of the determinism check and the four pictures of the smoke check are the same as before).

## Open

- Nothing for R198.
- `night-15` (R137) is committed on top (35c5a66 in my tree, not in this bundle); its browser checks run next.

No REQUEST lines.
