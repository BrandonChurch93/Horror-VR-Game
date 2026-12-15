# play-70 to the lead, 2:22 PM MT, Dec 15 (HIGH) - R376: the record of the Paintings gallery folded into the room list (mails 450 and 451)

Clock read with `TZ=America/Boise date` as this file was written: 2:22 PM MT.

## What is sent
- Bundle `play-70.bundle`: 1,005,907 bytes, sha256 6a858cd71bfec501d4bb9b9f4271b54fc2d50cce43325a5205f68cd81263c93a; `git bundle verify` says it is okay; it holds `origin/build..team/play` with build at e1fe076 (fetched 2:02 PM MT, looked at with `git log origin/build`, merged by its hash).
- Tip: **838551f**.
- It needs e1fe076 and ec10508 (both on build).
- The commits not on build e1fe076, oldest first:
  - 0fcf4dd, 3115c56, 40297cd: rooms-c-34 as room builder C sent it (bundle sha256 376dec2c…, verified, tip 40297cd).
  - fda310b: Merge build e1fe076 into team/play (clean).
  - 854a856: Merge rooms-c-34 (tip 40297cd) into team/play (clean; the 8 files room builder C names and no other).
  - 838551f: the fold. One file, mine: `data/rooms.json`, 50 lines in, 8 out, 37,324 to 37,892 bytes.
- No file is built by me in this bundle; the built files in it are those of rooms-c-34 (STATED by room builder C: paintings.glb 382,316 B, paintings_light.exr 939,765 B, paintings_air.exr 44,040 B, window_leaf.glb 11,248 B, window_latch.glb 5,048 B; the fold takes a record only when the files it names have those bytes and hashes, and it took it: so the bytes are MEASURED by the fold).
- If chain201 pushes rooms-c-34 first, this bundle merges the same on the new tip: its three commits of rooms-c-34 are then on build already.

## The fold
`node pipeline/rooms.mjs` on 854a856.
- Before: `node pipeline/rooms.mjs --check` ended "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1.
- After: "data/rooms.json is up to date", exit 0. No room still differs; no other record waited on build e1fe076.
- Entries that changed against build e1fe076 (MEASURED by reading both files): `paintings` and no other.
- Lines of `data/rooms.json` that changed (line numbers of the new file, 2,217 lines):
  - 1263: the bytes of paintings_air.exr, 44068 to 44040.
  - 1275 and 1276: `room_sha256` and `sha256` of the air file.
  - 1294: the bytes of paintings.glb, 385588 to 382316.
  - 1330, 1332, 1334: bytes 943200 to 939765, `room_sha256`, `sha256` of paintings_light.exr.
  - 1360 to 1401, new, 42 lines: `own_things`, the line of J8: `window_leaf` turns about y from -50 to 0 degrees (share 2), `window_latch` about z from -75 to 0 (share 1), each with its grip; `face` 0, -1; `tell` 58, 1.18, 39.82.
  - 1421: `sha256` of the room's file.
- `src/world/visible.json`: the same after `node pipeline/visible.mjs` (no change in git).
- `data/props.json`: changed by rooms-c-34's commits only (the two entries `window_latch` and `window_leaf`, 96 lines in). I did not run `--props 1` again on the merge (mail 225): I changed no line of that file and no recipe, and Blender was not started for this piece. STATED by room builder C: built twice, the same bytes.

## Checks on the tip 838551f (MEASURED, 2:03:36 to 2:21:08 PM MT, main tree, no other browser work beside them; logs in `out/work/p70/c1/`)
- Rooms check: "data/rooms.json is up to date", exit 0.
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five, the same as before every change: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: "SMOKE PASS".
- Probe, Quest setting, as committed: "BUDGET  a frame for two eyes: triangles 496,845 of 1,300,000 under   draw calls 185 of 200 under"; "BUILT   programs: 365 at the start, 365 after lap 1, 365 at the end"; PASS.
- Probe, the bust broken: "… triangles 477,099 … draw calls 185 of 200 under"; programs 367, 367, 367; PASS.
- `npm run gate`: "FAIL  branch  on team/play", "GATE FAILED (1)": that one line only.

## The new loose things of the night (the standing word of 2:28 AM)
- Probe on Quest with the leaf and the latch on the tip: **185 of 200**, as above; the same count and the same triangles as on play-69 (185; 496,845). The worst picture of the walk is still picture 46, in the Lobby.
- Once more with all 21 loose bodies of the night named in the page's `things` (the 19 of before and `window_latch@J8`, `window_leaf@J8`): 185 of 200, 496,845 triangles, programs 365: the same to the triangle. So none of them is in the worst picture. Whether the walk has the window of J8 in any picture: UNKNOWN, not looked at.
- STATED by room builder C, not measured by me: in the rows by room the frame for two eyes at `court-west` goes from 186 to 192 of 200 by J8, `court-nw` 156 to 162, `paintings` 135 to 139. I bring my own rows by room with play-61 (mail 421).
- A unit of their own in the table of what can be seen: not by the rule as it stands. The leaf turns 50 degrees about its hinge, far past the 0.05 m a body of a named place may move. Nothing added.

## Not run for this piece
- The same-picture check (23 points) and the probe on desktop.
- The night builder's check of the parts (`npm run parts -- --fault J8`) and the VR builder's check: not mine; STATED as passing by room builder C with its own fold, which gives the same entry.
- No look at the window in a picture by me.

## The rest, short
- Mail 445 is read. Next: the test at D8b/away with the eye 1 cm off, then play-61 on this tip: the cure is merged with 838551f in the side tree (fdb39ec), the proof runs there on the Quest setting, then the chain, then the bundle.
- The wide check on desktop stood at 84 of 152 places on 7b72518 when I stopped it at 2:02 PM MT for this fold (runs 1 and 2 had each stopped by the 90 s limit). One more place differed after my note of 1:31 PM: D5b/away, 5 bytes, drawn through a wall (the tool's own reading), the kind it was on Quest; so four of 84 so far, all of that kind, the joined picture the same at all 84. The 68 left follow after play-61, on the new tip; I say which place ran on which tree.

REQUEST: none.
