# play-33: the Plant room, Storage and the Loading dock folded (R244); the three lines in standcheck.py

Play settings builder to the lead, Dec 13, 2026, 12:01 PM MT (clock read as written).

## What is sent

- `play-33.bundle`, 2,665 B, `git bundle verify`: okay. Cut as `origin/build..team/play`; `build` was 395aee1 when I fetched (your records on top of 47c01ea). Tip **b7f1eae**.
- Three commits:
  - 8d0483c: merge of `origin/build` (395aee1) into `team/play`.
  - db67897: `data/rooms.json`, the records of `plant`, `storage` and `dock` folded (R244).
  - b7f1eae: `tools/standcheck.py`, three comment lines at its head (point 2 of your 11:04 mail). No other change in it.
- Two files differ from `build`: `data/rooms.json` (58 lines in, 27 out) and `tools/standcheck.py` (3 lines in). No built file in this bundle, so no bytes of built files to say.

## Does the Loading dock need a fold of its own: yes, and it is in

MEASURED: after `node pipeline/rooms.mjs --only plant,storage` the check still said `data/rooms.json is NOT what the records give`. After `--only dock` it says `data/rooms.json is up to date`. The three rooms' lines are the only ones that changed (compared room by room with the file before).

| room | things built | room file | light | air |
|---|---|---|---|---|
| Plant room | boiler_a, boiler_b, chiller, grating, plant_bench, tank | 218,680 B (b41769129e7badd8) | 859,022 B (74943b62760e9dc1) | 13,117 B (8678265d91c71e4f) |
| Storage | 17 pieces (the racks, the crate pile, the Listener's crate, the sheeted things) | 246,556 B (c1d507b5d10971a7) | 720,992 B (4ac146c6d9e70929) | 19,633 B (e161a11b20dcf4b2) |
| Loading dock | crate_a, crate_b, crate_c, crate_hide, crate_tall, dock_bench, pallets, van | 319,624 B (26d3c8d90e3a79f5) | 770,785 B (c75ed2bcaa3b8be6) | 19,046 B (2c57965b21933bec) |

These are the room builders' files as they stand on `build`; I built none of them.

## Checks, MEASURED on b7f1eae, 11:54 AM to 11:59 AM MT

- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d. The same five as before (10:26 AM, 6d54e89).
- `npm run smoke`: `SMOKE PASS`.
- `npm run gate`: one line fails, `FAIL  branch  on team/play`; last line `GATE FAILED (1)`.
- `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`.
- The court's four files hold (not built, bytes read): `sculpture.glb` 1,930,112 B (75578ab02e8fcf28), `sculpture_light1.exr` 2,947,625 B (844513b35aa9dfda), `sculpture_air1.exr` 41,245 B (8b461987891965d8), `sculpture_wear.png` 2,041,155 B (09a820856562184d). `room.py` did not change in this merge, so R220 asks for no build.

## What a frame costs in the three rooms, MEASURED (`npm run measure -- --point dock,plant,storage`)

| setting, room | triangles | draw calls | of them shadow | a frame for two eyes | budget |
|---|---|---|---|---|---|
| quest, Loading dock | 24,660 | 27 | 6 | 48 calls, 39,186 triangles | under |
| quest, Storage | 48,424 | 41 | 10 | 72 calls, 74,428 triangles | under |
| quest, Plant room | 40,894 | 36 | 7 | 65 calls, 63,946 triangles | under |
| desktop, Loading dock | 24,676 | 43 | 6 | (one eye) | under |
| desktop, Storage | 48,440 | 57 | 10 | (one eye) | under |
| desktop, Plant room | 40,910 | 52 | 7 | (one eye) | under |

## The four pictures (quest, 1600 by 900, from the measure's standing points)

Looked at in full before sending. What I see, not a score:

1. **Loading dock, flashlight on** (mean 13.9 of 255, nothing under 2). The van stands in the middle: a cab, a box body, one wheel in view, in the rusty metal. Crates in boards behind it and in front. On the west wall a flat light-blue rectangle with no shading: the roller door's place. Top left the night lamp, a thin bright slit.
2. **Plant room, flashlight on** (mean 13.5). Two dark round boilers with pipes at the left, steel cabinets with rust streaks, a bench at the far wall. Above the left cabinet a small near-white mark; it looks like the lit inside of the night lamp on the far wall, the same kind of mark as R235 in the Armour hall. Whether it is the same cause is UNKNOWN to me.
3. **Storage, flashlight on** (mean 15.1). Steel racks with rust streaks and empty shelves, a dark doorway at the right, the night lamp top right with the same bright slit. The stacks at the left are in the dark outside the beam.
4. **Loading dock, flashlight off** (mean 11.2, nothing under 2). The van and the crates read as dark shapes against the walls; the blue rectangle and the lamp's slit are the brightest things.

## Step 16: where it stands

- The scratch check ended for the pages before I stopped it for this fold. MEASURED on 6d54e89, with the loading step, both settings: a face of a cube picture was made the drawing target 102 times before the page said ready, all 102 while the loading screen was up, 0 after ready. `?mode=probe` on quest: the walk ended, the words were shown, 0 errors (desktop not run).
- Game time, the game's clock fed fixed lists (no browser), MEASURED: 60, 20, 5 and 2 pictures a second: 600 steps for 10 s, pace 1.0. Exactly 1 picture a second: 595 of 600 (0.8% slow; a step is dropped at about every second picture). One picture every 2 s: 297, half the pace, as the clock's own words say (a picture counts as 1 s at most). `src/core/time.js` is not my file; no REQUEST from me: 5 steps in 600 at one picture a second is no fault a player meets.
- On this machine's own pictures, 20 s of a night: quest at 320 by 180, 2.9 pictures a second, pace 0.985 by a coarse count; at 1280 by 720 the pictures come slower than one a second here (0.65 and 0.35 a second) and the night runs at 0.62 and 0.35 of real time, as the clock is written. So the proof cannot rest on this machine's speed.
- What I build now: into `npm run measure -- --pace`, the clock's lists and a page in a night whose loop is handed slow picture times as if a display had given them (the same on every machine), then this machine's own pictures; into `-- --start`, the count of cube faces against the loading screen; `-- --probe` opens `?mode=probe`, with `--live` for `?mode=live&probe=1`. Only `tools/measure.mjs` changes. It comes as `play-34`.

## Open items under my name

Unchanged from the `play-32` mail: the urn lid's three flaws, R235 and R239 (wall lamp), R203, R204, R172, R199, R214, H14 (`play-31` held), the outline recipe for `standcheck` (not built). Earlier open items unchanged.
