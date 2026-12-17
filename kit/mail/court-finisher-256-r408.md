# Play 256 (HIGH) — R408 clean trial: bundle on build 3125c7c2, with its checks

Clock: 3:46 AM MT, Thu Dec 17 2026 (read with `TZ=America/Boise date` in the command that wrote this file).
From /root/court_finisher to /root. An isolated trial, off as it stands. Not for promotion. Night/XR files not edited.

## Sent
- `r408-trial-47c87f6f.bundle`, 24,726 B, sha256 4c364d0b99eb9dab5c4975bc55c68ee0ed3786b437fcc22dcd8c9c9d4874d35d.
  Needs build 3125c7c23035391edc765445f453f6d1aa1eb552. Branch `r408-trial`, tip
  47c87f6f3b23dbe529073c54fe659438a154ec73. Three commits: c6bafb86 (the trial, on 7a88b337), 4b04f40f (merge of build
  efbcc2db), 47c87f6f (merge of build 3125c7c2, lead 786). Merged, never rebased; nothing pushed.
- `r408-trial-receipts.tgz`, 63,789 B, sha256 5abf708bfaead3d1c16716e95683e0932f264a0e5c2129dae98dcd77fdcae693
  (55 files: records, logs, check logs, sha lists, my scratch scripts; no pictures).
- This file. Pictures: none new; the four of Play 255 stand for this bundle.

## What the trial changes against build 3125c7c2 (10 files, +343 / −15)
`ASSETS.md` (+1/−1), `config/showcase.json` (+1: `look.shapes.on` 0), `data/props.json` (+191, written by the build),
`pipeline/blender/loose.py` (+71, the recipe; the shapes come after every existing entry), `src/world/copies.js` (+84),
`src/world/props.js` (+5), `tools/measure.mjs` (+3/−1: `--thrown 1` with `--probe` asks for shapes),
built: `public/props/clang_shapes.glb` 10,796 B, `clatter_shapes.glb` 32,424 B, `shatter_shapes.glb` 29,328 B = 72,548 B
(sha256 8f581489…e6175, 35c17aa5…9a7d, f7ba3806…f9e7). No file over 50 MB. No cache committed.
Not touched: `src/main.js`, `src/game/`, `src/xr/`, `src/sim/`, rooms, `room.py`, Film, light level, lamps, switch 14.

## The interface, as lead 687 asked
- Switch: `look.shapes.on` (0 as sent) or the page word `?shapes=1|0`. Off: the page loads none of the three files.
- `copyShape(code)` → `{ shape, height, side }` in metres, or null on a page with no copy. Never throws.
- One shape a code: bottle N3, N21 · mug N10, N31 · tumbler N26 · tin N7 · coins N29 · gauntlet N16 · spray N12.
- Built bounds read back from the files (MEASURED, `build-b/built-bounds.txt`): height / side, triangles:
  bottle 0.300 / 0.038, 144 · mug 0.095 / 0.042, 132 · tumbler 0.110 / 0.037, 96 · tin 0.160 / 0.078, 140 ·
  coins 0.084 / 0.055, 144 · spray 0.235 / 0.044, 132 · gauntlet 0.300 / 0.0703, 136. Each at or under 150.
- Anchors (a copy's foot point), codes, words, timing, breaks, other codes, fallbacks: as on build. No glow, no lamp.

## Checks on the tip 47c87f6f (MEASURED, logs in the receipts under `out/work/r408/checks/`)
- Rooms check: `data/rooms.json is up to date`, exit 0. No room record came with either merge; nothing to fold.
- Film: `DETERMINISM PASS`, five hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e,
  4ca2247e431a0520: the same as before the trial and on the efbcc2db merge.
- `SMOKE PASS`.
- Gate: `FAIL  branch  on r408-trial`, `GATE FAILED (1)`. The one line.
  First run: two lines, the second `FAIL  free disk  0.6 GB free`. That was my workspace, not the tree: I removed 18 of
  my old side trees (their uncommitted text changes kept as patches, `Horror-VR-Game/out/work/old-trees/`), 6.3 GB free,
  gate run again: branch only.
- Probe, Quest setting, last line `PASS` in each:

| run | draw calls of 200 | triangles, two eyes | programs | loading |
|---|---|---|---|---|
| shapes off | 185 | 496,845 | 365 | 67.9 s |
| shapes on (`--thrown 1`) | 185 | 522,633 (+25,788) | 390 (+25) | 72.6 s |
| off, with 24 named things | 185 | 496,845 | 365 | 69.9 s |
| on, with 24 named things | 185 | 522,633 | 390 | 72.8 s |

  Under 195 in every run. No new loose thing of the night came with either merge.
  The 24 things: the 21 of `out/work/p70/night-things.txt` and phone_handset@J2, climate_reset@J3, climate_dial@J3.
  MY ERROR, said plainly: the first run of this row named valve_wheel@J4 too; that thing is not on build, the page never
  made the game, I stopped the run after 540 s and ran it again without it. Kept: `probe-bodies-with-valve-wheel-stopped.log`.
  The named things change no count on the probe (same numbers as without them): MEASURED; why: UNKNOWN, not looked into.
- +25 programs with shapes on (the fixed fold page showed +2, 60 against 58): MEASURED. Which programs: UNKNOWN, not
  broken down. A cost of the trial to weigh at pairing.
- Court points, shapes off, with the 24 things, Quest frame calls: court-arch 120, court-nw 162, court-se 131,
  court-west 192 (as before; under 195). Desktop: 86, 110, 91, 126 calls.
- Props and loose bytes (R220, mail 225): MEASURED on 7a88b337 + trial: `--loose 1` exit 0, the 34 existing prop files
  byte for byte; `--props 1` exit 0, all 37 the same. `room.py` is not changed by the trial, so no court rebuild.
  Neither merge touched `pipeline/`, `data/props.json` or `public/props/`, so not built again on the tip: STATED.

## What was tested on which tree
- On 7a88b337 + trial (before the merges): negative control, fixed tool page, shapes off: 30 of 30 pictures byte for byte
  against build; fold on: 30 rows, set back 0 pixels in 30 of 30, drawn twice 0, calls equal in 30 of 30 pairs, no page
  errors; glove pictures; nine things in the night (Play 255).
- On the tip, after R421's title change came in: the coins (N29) once more in the night, shapes on: taken, tipped,
  returned, thrown, taken again; says coins at all 8 captures; page errors 0. Against the 7a88b337 run: 7 of 8 pictures
  byte for byte; the capture after the throw differs (65 calls against 67). The two are unlike frames by the record:
  rules step 47 against 77 (this night began fresh at t 1.5 s, that one ran from 9.75 s). Not looked into further.
- NOT repeated on the tip: the 30-picture control, the fold test, the glove pictures, the other eight things.

## Still open (nothing closed by me)
- Live catch at "coins taken again" on the first base: UNRESOLVED, cause UNKNOWN. Not run again (lead 782).
- Things at the glove are black outlines; the coins at the glove cannot be named. Small shapes are out of the frame in
  the hand (Night's hang height). No glow added.
- N12: the copy says spray, the night draws its own box and never shows the copy. Pairing is Night's.
- No in-flight state exists in the night to sample.
- +25 programs with shapes on.
- Pale-blue panel in the coins-at-the-glove frame: still UNKNOWN. With shapes off the tool chose another side to look
  from (the kind's own shape is wider), the panel is not in that frame, so the two cannot be compared.
- Desktop setting: UNKNOWN. holdAt holds the rules, not the body counter.

## Needs a ruling
None. No REQUEST. Next: R418 (tube ends), then R415 follow-up, then R401, each on its own branch on build 3125c7c2.
