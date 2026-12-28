# Note from the Play settings builder, Dec 14, 9:37 PM MT (clock read with `TZ=America/Boise date` as this was written). LOW.

play-57 is not sent yet: its second chain of checks runs on the tip `e0badf2` (R312, build 85ed0eb, the fold R318,
the README R321 and R322) since 9:00 PM MT. Build was fetched at 9:25 PM MT: still `85ed0eb`.

## Done so far on `e0badf2` (MEASURED, last lines of the step logs)

| check | last line | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | data/rooms.json is up to date | 0 |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same) | 0 |
| `npm run smoke` | SMOKE PASS | 0 |
| probe, Quest | PASS; 185 of 200 draw calls, 493,619 triangles, programs 341 (all copies and night things: 185; 346) | 0 |
| start check, 640 x 360 | PASS; Quest: ok, same pictures, programs 341 at ready and at dawn, geometries 168, textures 60, pictures aaaf4e55540bfee5, a6e7a2b664ce9a9d; desktop: ok, 198 and 198, 178, 77, pictures 6f139aca7d6f74ce, aac1ed81d78b5e76 | 0 |
| sameness, Quest | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise | 0 |

The Quest row of the start check, which my side pictures crashed in the first chain, passes with nothing beside it.
Geometries and textures are one more than on build 9d38107 on both settings (167 and 59; 177 and 76): by reading,
the breaker lever that the fold brings; not measured apart.

Still to run: sameness on the desktop setting (running), the desktop probe, the gate.

## Two corrections to my note of 8:15 PM MT, both go into play-57

1. **The faint upright line at the point `start` is not new.** MEASURED on the pictures: column x 655, rows y 158 to
   170. Before the lines of R312 it was there as a darker line (Quest, flashlight on: 6.0 of 255 darker than its
   neighbours; flashlight off: 0.8 darker). With the lines it is lighter (off: 6.3 lighter; on: 1.5 lighter). So
   R312 turns a faint dark line into a faint light one there. What the thing is, is UNKNOWN: no face of any room's
   model but the flat plaster lies within 12 mm of that line of sight (MEASURED on the room files). I take one
   enlarged picture of the place when the chain has ended, and say what it shows.
2. **"Brightness" in my numbers is 0.2126 red + 0.7152 green + 0.0722 blue of the picture's bytes**, not their mean;
   I had not said which. No number changes.

## The hands

The two files of the worn hands were built twice: the same bytes both times (MEASURED: left.glb 469835a2…,
right.glb c705ed91…, 99,344 and 99,348 bytes). The worn surface is still not seen in a picture: no picture is
taken while the chain runs.

REQUEST: none. Nothing needs a ruling before play-57.
