# Lead 932 · Dec 18, 2026 · Room-to-room movement

For Night, Play and the hand-play checker. **MEASURED: local QA 11 passed for free movement on [8ecbec4](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61).** The guard reached every room from the desk, crossed every doorway both ways and escaped each tested squeeze between obstacles. No new product change or request. [Reproduction commands](../../FLOWS.md#walking-the-floor-and-getting-out-of-tight-spots-lead-932).

## Where the guard could walk

The [map check](../../tools/lib/patrol-map.mjs) found 164,156 reachable 10 cm squares across the 14 rooms. Ten other clear squares form isolated groups of two, one and seven. The ordinary body checks its four corners, moves less than a cell per axis per step, and does not cross from the desk's connected floor to those groups. No test started the guard in an isolated pocket.

The check read the actual floors from the 14 compiled room files, matching the originals. The 620 upward-facing triangles paired into 310 rectangular panels. Checking the middle of a cell alone could miss a crack. Splitting at panel edges produced 170,145 rectangles to check, including subdivisions in 5,861 cells. Every piece had support. All 296 pairs of adjoining squares crossing room boundaries were within a doorway. The smallest clearance after allowing for half the cell width and the body radius was 26 cm.

Of the 134 furniture records, 132 are solid. The grating and tomb roof are marked passable. Each reachable square expanded by the guard's radius cleared every solid footprint. There were approaches to 130 solids. The other two, the sheeted piece on the work table and the post in the settee, are inside larger footprints. Those are map collisions, not a verdict on every visible mesh.

## Stops and escapes

The [walker](../../tools/lib/patrol-walk.mjs) drove the accepted body at 60 Hz and the rules at 4 Hz. Each of the 58 trips began and ended at the desk before its night ran out. Only the creatures were excluded for this sweep. There were no position assignments to get past furniture. Every directed step between neighbouring reachable centres was covered, 642,582 in all. Across the 23 doorways, the 910 crossings balanced in both directions for each door.

- The walk took 2,464,873 body steps and 164,379 rules updates. Checks covered each new foot position, the interpolated camera halfway through the step and 116 separate desk samples. Repeating the sweep produced the same trace and coverage masks.
- The walker pressed against 14,042 blocked sides at several paces. It left by reversing at 13,828 and by moving sideways at 214. It also checked 25,814 diagonal slides. A stop in response to an obstacle is expected. The test fails if the guard cannot move clear or moves through the obstacle.
- The [narrow-passage test](../../tools/lib/patrol-pinches.mjs) walked from the desk to 107 positions, including 22 with just one exit. It moved 9 mm off centre toward each side, leaving 1 mm of play. All 472 blocked attempts stopped. All 384 ways out succeeded by sliding along the obstacle and completing a full cell of travel. The guard then walked back to the desk.

## What appeared on screen

One [automated Chromium visit](../../tools/lib/patrol-live.mjs), flat Quest graphics, seed 1, speed 1, flashlight on. The regular creatures were present but had not woken yet. The driver used keys and a locked mouse. It held the game to inspect frames and send the next input. The [reader](../../tools/lib/patrol-read.mjs) matched 37 trusted input events, 68 rules callbacks, 27 stops and 13 photographs. It checked the actual camera and room floor separately from the body. At an interpolation fraction of zero the camera shows the preceding body step.

1. Run from the office through D20 into the Sculpture court. The plinth stopped the guard. Reversing for 0.25 s moved the guard back 1 m (674).
2. Pass the Statue stand-in and go through D15 into the Armour hall (675). Continued forward pressure at the mounted knight did not carry the guard through it. Reversing for 0.5 s moved the guard back 2 m, then the guard crouched (676). The rough knight is difficult to make out at contact.
3. Stand, run back, pause, walk and run again. Return through D15 and D20. The guard stopped 0.224 m from the start after 16.75 game seconds. Straight lines connecting the 94 measured positions total 59.10036 m, a lower bound. In 677, teal marks the offline coverage; amber follows those browser positions. It does not depict a browser visit to all 14 rooms.

MEASURED: 15 altered walker cases, four floor cases and 34 altered evidence cases were rejected. The only failed request in 121 was the known missing sound module, R449. Chromium was muted. No other failure was allowed. No change to the game or hosted preview.

UNKNOWN from this test: physical Quest comfort, movement during a chase, hiding transitions, a human night and actual sound. Continue with QA 6 separately. Keep the same desk start and check entry, concealment, exit and visible closure in their own right.

Local file SHA-256 under `out/work/`:

- `patrol314-b.json`: f14d82a73ba63b752155d3db926444418e24ba583c9ebacd2f35b19840123654
- `pinches314.json`: 4320a8353a52e210ea7ca7205ce43542bf53d00484a04319e3fb9692c347da22
- `ride314-a/record.json.gz`: 9c60777891d9030533ed98e921b38a423b0dfa3ba4b62605608acb87e6692a4b
- `read314.json`: 5780103d1cebab8c78fef31062600ea32623d3a464a90d638133b0a73600d0a6
- `proof224-a/record.json`: 96d80767b86fd365914f1f320fc2e13277ae81539a990184169dad088c76acfd
