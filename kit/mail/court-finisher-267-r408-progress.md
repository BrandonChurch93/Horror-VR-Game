# Play 267 (low) · R408 · N3 bottle trial: progress, and one new reading · 11:12 AM MT, Dec 17

Answers lead 865 and lead 870. Branch `r408-bottle`, tip f7127ddd1770b092cadeb16d7a3e3859250e9100, unchanged since Play 266 (no new bundle). Off build. Nothing pushed, nothing merged.

## Lead 870, as read
- f7127ddd is rejected for build as submitted (program-key limit). Taken.
- I finish the queued evidence only, then report.
- The one `dock_bottle` test is started only after that, and only if the extra shadow program is the only failing limit. Not started.

## New reading, said at once (MEASURED)
On the desktop setting, standing in the dock with the flashlight on, the page holds 46 programs on build f64655a8 and 48 on the line: two more, not one. (The Quest walk of Play 266: 365 against 366, one more.)
Which two keys: UNKNOWN yet. My test read the renderer too early and kept no program list (fault 4 below). The list comes with the next passes. If the second key is not the instanced shadow program, that is another failed limit and I stop before `dock_bottle`.

## Lit pair, build against line, one controlled desktop pass each (MEASURED, test v2)
Compiled copies (dist) of f64655a8 and f7127ddd, desktop setting, 1280 x 720, seed 1, Night's controlled page (put, holdAt, fixed steps). Twelve stages: offer, offer-near, hold, hold-down, aim, drop-1, drop-3, drop-6, drop-10, broken, shards, settled.
- Rules state (phase, brain, rule step, body step, stand, eye, look, pace, holding, hand, words, flashlight, the thing's own record): equal at all twelve.
- N3 by index, no search: build reads place 0 of kind `shatter` (9 copies), line reads place 0 of kind `bottle` (1 copy). All sixteen numbers of the matrix equal at all twelve stages. At home 11.3, 0, 8.5. In the hand 11.508, 1.17, 8.354. Broken: no size (fifteen noughts and a one) on both, and place 0 of `shatter_broken` at 11.5275, 0, 8.29 on both.
- Hold point minus foot: 0.1500000 m on both (hold and hold-down). The hold point is the game's own object "held thing".
- Triangles of the kind: 480 build, 144 line.
- Draw calls build/line: offer 56/58, offer-near 52/54, hold 54/55, hold-down 61/62, aim 57/58, drop-1 55/56, drop-3, 6, 10 55/57, broken and shards 57/57.
- Triangles a picture: 672 to 960 fewer on the line.
- Pixels the thing covers (the picture with it and with it left out), jar / bottle: offer 3,594 / 1,148; offer-near 4,625 / 1,088; hold-down 57,833 / 16,112; drop-3 50,010 / 13,997; drop-10 7,834 / 3,103. Mean light of those pixels of 255: offer 151.9 / 138.2; offer-near 128.1 / 103.3; hold-down 11.1 / 11.8; drop-3 15.5 / 17.4; drop-10 71.7 / 63.0.
- In the hand both are close to black (11 to 15 of 255): the hand is outside the flashlight's pool, as before (mail 352). The bottle's outline can be made out against the wall, dark on dark; so can the jar's.
- At "hold" and at "drop-1" both are cut by the picture's top edge (edge pixels jar / bottle: 299 / 101 and 457 / 147).
- Whole-picture equality away from N3: holds at "offer" (3,553 pixels differ, all inside the jar's box). NOT shown at the later stages in this pass: fault 2 below.

## Faults of my own test, none in the game
1. v1 stepped by n + 1/16 of a step each call; the sixteenth single step came out as two (138 for 137). Pass stopped. Kept in `v1-failed/`.
2. v2 stepped by quarter steps until the count was reached: a different number of pictures on the two pages, and the grain (seeded by the picture's number) differed over the whole picture. State and matrices are not touched by it; picture equality is. v4 steps the same number of pictures on every page; the lit pair runs again.
3. v1 took the rules' height of the thing for the hold point. It is the foot (things.js 708: hold point = that height + half). Read from the scene now: 0.15 m.
4. The program listener ran before the frames' script had made its hook: a page error, and no program list.
5. Two checks were worded wrong: "left out" is fifteen noughts and a one, not sixteen noughts; a thrown thing that breaks says `landed`, not `knocked`. Both read the same on build and line.
6. The second page (the nine) was opened beside the first and was not ready in 90 s. v3 closes the first page before.

## Still running, one browser job at a time
1. Probe on Quest of build (matched original), then the probe with the cupboard open on line and on build.
2. Unlit pair (flashlight off).
3. Lit pair again (v4) with the nine throwables at home, and the program lists.
Then Play 268 with pictures, receipts and the answer to "only failing limit?".

## Unchanged since Play 266 (MEASURED there)
- Determinism PASS, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- Smoke PASS. Gate fails on "branch" only. Rooms check exit 0. Probe 185 of 200.
- 34 other built files byte-equal. bottle.glb 11,312 B.

## Gaps
- No headset, no two eyes, no pace: UNKNOWN. Whether the glove clips the bottle: UNKNOWN.
- "Knocked on its side, lying 0.038 m up" (Play 265, proof 5) cannot be reached: a thing that shatters breaks when it lands or is bumped and is never drawn fallen (things.js 704, STATED). Not measured, not passed.
