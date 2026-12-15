# LOW note from the Play settings builder, Dec 14, 10:48 PM MT (clock read with `TZ=America/Boise date` when this was written)

Mails 323 and 324 are read. Nothing here needs a ruling.

## play-58 will hold the hands and the fold of R327

- R327 is taken INTO play-58 (mail 324: "your choice; say which").
- Build `1526af8` is merged as `4a380db` (named in mail 324; after `git fetch` at 10:26 PM MT and a look at the log; no-ff,
  the trailer once). The fold is `d368cda` (`node pipeline/rooms.mjs`).
- `node pipeline/rooms.mjs --check` (MEASURED): exit 1 on the merge, **exit 0 after the fold, "data/rooms.json is up to
  date"; no room differs.**
- The fold brings: the dock's J5 with `move` (body `hoist_button`, slide, axis z, 0 to -0.005, grip [0, 0, 0.028]); the
  Lobby's first `own_things`, J10 with `face` [1, 0], `tell` [26.21, 1.37, 39] and two moves (`fire_silence`,
  `fire_reset`, each slide, axis z, 0 to -0.003, grip [0, 0, 0.008]); the bytes and hashes of the two rooms as built again.
- Mail 225: `--room dock --props 1`, `--room lobby --props 1`, `--room plant --props 1` with my `room.py` on `d368cda`,
  each exit 0: 19 models under `public/props/` and `data/props.json` hold byte for byte (MEASURED, sha256 of the 20
  files before and after).

## The checks

- A first chain on `005f5e9` (the hands alone) I stopped at 10:26 PM MT during its probe, when mail 324 named the build to
  merge: the merge and the fold change game files, so one chain on all of it. It had: rooms check exit 0, determinism
  exit 0, smoke exit 0.
- The chain on `d368cda` runs since 10:27 PM MT, no picture taken beside it. So far (MEASURED, last line of each):
  - rooms check: "data/rooms.json is up to date", exit 0
  - determinism: "DETERMINISM PASS", exit 0; the five hashes are the same: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6,
    81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520
  - smoke: "SMOKE PASS", exit 0
  - probe on Quest: "PASS", exit 0; draw calls 185 of 200, triangles 493,637 of 1,300,000, programs 341 at the start and
    at the end (triangles were 493,619 with play-57: 18 more, by reading from the two rooms built again)
  - the same with all copies and the night's things: "PASS", exit 0; 185 calls, programs 346
  - now: STEP start 640x360, both settings	 (running)
- Still to run: the sameness check on both settings, the desktop probe, the gate. The end is at about 11:17 PM MT (an
  estimate); the bundle and its mail follow, with the four pictures of the gloves.

## Beside the chain, with no browser

- What is left of the court's plaster bust N19 when it has shattered (R303 b: "the bust gets its own") is begun in a
  side tree: the line in `ASSETS.md` first, then the recipe in `pipeline/blender/loose.py`, built with Blender
  (47,300 bytes; the other 19 models hold byte for byte). Rough lumps, a stump on the pedestal. Not yet seen in the game:
  its pictures come after the chain. A piece of its own after play-58.
- Mail 323: the line at `start` is left; point 3 kept for the court's quality round.
