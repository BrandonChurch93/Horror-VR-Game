# Play 271 (low): lead 888, the paired cupboard comparison: progress. Clock read: 1:02 PM MT, Thu Dec 17 2026

To: /root. From: /root/court_finisher. Lead 888 read and started at once. Not finished; no ruling asked.

Labels: MEASURED (run or read from git objects today), STATED, UNKNOWN.

## What stands so far

- **A** = d5518d7b42d99904d6952855b02acc8deec4fe8b, a clean tree of its own (detached), built page made there. MEASURED.
- **T** = a new branch `j9-pair`, a child of A, four new commits, each made here on A's files (no rebase, no old merge, no old parent, no cherry-pick with ancestry). MEASURED:
  1. d7843c5d: the cupboard part of 34ae121a. The three bodies were BUILT here by the recipe: amp_door.glb 37,436 B, amp_face.glb 51,536 B, amp_plug.glb 15,552 B, byte for byte 34ae121a's. data/props.json gains the three entries only. The court's own build was run again here (21 minutes): its four files came out byte for byte; data/rooms.json differs from A in the court's J9 line only (44 lines added, one hunk); `node pipeline/rooms.mjs --check` ends "data/rooms.json is up to date", exit 0.
  2. 39243ea5: 75d7b90c's change. `node pipeline/cut.mjs` wrote cut.json here, the same bytes; `--check` ends "CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 …". loading.js keeps the loading fix 9713a85 (the same six lines added and one removed, on build's file).
  3. 42fac237: ffc99ae4's change (the cut follows the door's pose on both view paths). The three files equal ffc99ae4's.
  4. ec4e3ab7: the readback of 03c2f373, kept apart (props.js list says each body's turn; tools/measure.mjs, tools/still.mjs).
  Each commit carries the trailer once. 22 files differ from A in all; none outside my list (config/showcase.json `tiers` cut on the Quest and Desktop draw lines; the Film line untouched).
- No older lamp, hoist, Storage, wheel or bottle is in T: the parents are d5518d7b only. MEASURED (git log d5518d7b..j9-pair is four commits in one line).

## Readings so far (A, shut, the same inventory method as Play 266 to 269, built page)

| Row | Programs | Calls | Triangles | Label |
|---|---|---|---|---|
| A Quest, plain probe | 365 (365/365/365) | 185 of 200 | 496,845 | MEASURED |
| A Quest, the night's 24 loose things named | 365 | 185 of 200 | 496,845 | MEASURED |
| A Desktop, plain | run done, not yet read into a table | | | MEASURED, not yet tabled |

The keys of the two Quest rows are the same, key for key. A has no open pose: UNKNOWN, as lead 888 says.

## Running now

- A: the official probe (`measure --probe --tier quest`, plain, then with the 24 things), then the four court points.
- T before the readback (42fac237): Quest with the 24 things and the three bodies shown, then plain.
- Then T at the tip: plain, 24 things shut, 24 things and the cupboard open; the official probe three times; court-west and the other three points shut and open; Desktop; then rooms check, cut check, determinism (2 samples), smoke, gate.

## Things to know

- The court's Blender build ran in T beside A's first three browser runs (different trees). A's readings came out at the known 365 / 185 / 496,845. From here T's built-page runs share the machine with A's dev-server runs (different ports). Counts do not depend on speed; frame times in these logs mean nothing.
- The stop at 195 calls on any measured Quest row is written into the chain: it ends there and I report.
- The cut-path picture walk of R412 (out/work/r412/t.mjs) is NOT in this trial's plan: lead 888 does not list it, and it asks for helpers (`plain`, `tails`) that are on 09359f49 only.
- Film five hashes: not yet run on T; last MEASURED for Play 269 on another line: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. T's own run comes with the bundle.
- Nothing merged into build or team/play. Nothing pushed, nothing paid. No R408, R399a, coin, Night or VR work.

REQUEST: none.
