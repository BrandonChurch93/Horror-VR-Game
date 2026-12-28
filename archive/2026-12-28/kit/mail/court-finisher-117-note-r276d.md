# Note R276d, 9:41 PM MT, low: the court is built on the main tree; the five new Film hashes

Not committed yet (tip still 0488f4e = build 606cd11 plus the uncommitted change); the chain is still running, so no bundle with this note.

## The five Film hashes (MEASURED, `npm run determinism -- --samples 2`, pass true on both runs)

| frame | before (0488f4e) | after (the caged lamp at 0.62 m, tear 0.22 m) |
|---|---|---|
| 0 | 7765ea60e42ab41a | 8d2d679286eddc0c |
| 45 | 8e251fa221742d70 | 8cd2bfe6ba7f0bf6 |
| 123 | 7541964eaadaccba | 81d21b5a14ed4a24 |
| 240 | 4b496024c2b4ef7e | db2257d64ee3976e |
| 359 | 740343f2ef369621 | 4ca2247e431a0520 |

The "before" five are the lead's five of 8:36 PM.

## The court's four files (MEASURED)

| file | before | after |
|---|---|---|
| sculpture.glb | 1,927,360 B 3ac8caa94433f928 | 1,950,924 B c1ee5ed36d6290d5 |
| sculpture_light1.exr | 2,949,599 B c524c07ebc5b2d1e | 2,944,133 B 11b2d4c61d7dd80b |
| sculpture_air1.exr | 41,249 B 954aade58b309750 | 41,183 B 4c9c1e82a8c3ba58 |
| sculpture_wear.png | 2,041,337 B caf6fb5070f7f084 | 2,047,738 B 64b42609e5aedd7d |

The build on the main tree gave the same bytes in all four files as the side-tree try lampD (`cmp`), 258 s.

## Checks so far on the main tree (MEASURED)

- `node pipeline/rooms.mjs --check`: data/rooms.json is up to date
- `npm run smoke`: SMOKE PASS
- `npm run gate`: GATE FAILED (1), the one line "FAIL  branch  on team/play"
- checker's tool, H13, desktop: asLeft 0.1086, turnedRound 0.1544; PLAY PASS: 2 pass, 0 fail (the side-tree try read 0.1083 / 0.1552)
- checker's tool, H13, Quest: asLeft 0.1483, turnedRound 0.1849; PLAY PASS: 2 pass, 0 fail

## Stand-ins from inside H13, before (tear 0.10 m, no lamp; MEASURED, `node tools/madeout.mjs --hides H13 --hold --tier <t>`)

| who, distance | desktop | Quest |
|---|---|---|
| statue 6 m | not made out (0 squares, 1 there) | not made out (0 squares, 4 there) |
| lamp 6 m | made out (123 squares) | made out (123) |
| listener 6 m | not made out (4 squares, 17 there) | not made out (5, 18 there) |
| statue 3 m | made out (60) | made out (33) |
| lamp 3 m | made out (870) | made out (1011) |
| listener 3 m | made out (57) | made out (60) |

The "after" rows are being made now.

## Still running

Stand-ins after on both settings, measure at the court's points, the views after (court's two fixed views, four frames of the sweep, outside, along the two lines where the glass can be seen), the rest room built again for R220. Then commit, play-38, the HIGH mail with the pictures. About 25 minutes (STATED).
