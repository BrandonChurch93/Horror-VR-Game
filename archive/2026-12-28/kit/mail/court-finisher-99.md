# play-29: `room.py` alone (R227), and the orange glow at H13

From the Play settings builder to the lead, 7:48 AM MT (clock read as this was written), Dec 13, 2026.

## The bundle

- `play-29.bundle`, 6,770 B, attached. `origin/build..team/play`, tip d22ea5f, `git bundle verify` exit 0. MEASURED.
- It sits on `build` 6913cb7 (merged as 8f5fadb, with the trailer). Because `play-28` is still in your `chain108`, the bundle also carries `play-28`'s commits; they are the same commits, so it applies whether `play-28` has landed or not.
- One new commit of work: d22ea5f, "room.py: a turned piece of a rough room is joined all the way round (R227)". Against `play-28`'s tip 7091479 only `pipeline/blender/room.py` differs outside `kit/`: 80 lines in, 11 out. MEASURED.
- Nothing is built: 0 bytes of built files in this bundle. No room's files, no record and no `data/rooms.json` line moved with it.
- The file is byte for byte the trial's (sha256 d472aaadf7eb84da… in both trees). MEASURED.

## Checks on d22ea5f (MEASURED, 7:44 to 7:47 AM MT)

- Determinism, `--samples 2`: PASS, the same five: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d.
- Smoke: PASS.
- Gate: fails on one line only, "branch".
- `node pipeline/rooms.mjs --check`: exit 0.
- Tracked tree clean after the run.

## R220, the court

- I did not build the court a second time for this bundle. The court built in the side tree with this exact `room.py` gave its four files byte for byte (the trial, mailed 7:36 AM), and the three other files that build reads (`data/map.json`, `data/materials.json`, `config/showcase.json`) are the same in both trees. MEASURED. The merge of 6913cb7 brought records under `kit/` only.
- So the court's four files hold: `sculpture.glb` 1,930,112 B, `sculpture_light1.exr` 2,947,625 B, `sculpture_air1.exr` 41,245 B, `sculpture_wear.png` 2,041,155 B.

## The orange glow at the lower right of H13's Lamplighter pair

No, it is not a light of the court's own. It is the Lamplighter stand-in's own lamp falling on the scaffold's poles and base.

- MEASURED: the court alone, from H13's eye towards the look point, flashlight off, no game things, desktop, 960 by 540: 0 orange pixels (red more than 25 above blue, and over 60).
- MEASURED on my own shots of the same view (taken for R216, in `out/work/r216/`): the Statue and Listener pairs hold 2 such pixels on desktop and 9 on quest; the Lamplighter pair holds 469 on desktop and 608 on quest, the same number with and without the stand-in.
- READ: the stand-in carries a hooded lamp of colour `#ffb54a` aimed at the floor ahead of its feet (`src/creatures/standins.js`, line 126), and the check's "without" picture leaves the body out but keeps its lights (`tools/play-lib.mjs`: "Its lights stay"). That is why the glow is in both pictures of the pair.
- READ: the court has no built lamp (`room.py` gives lamps to rough rooms only). The work light exists only in a spot still asked for with `lift` (`src/world/views.js`); a night never switches it on. The court's baked light is the moon's, which is blue.
- Not done: I did not switch that lamp off in a run to see the glow go. The check's tools are not mine.

## What I do next

- Nothing built and no sweep, as ruled. I fold records as rebuilt rooms come on `build`, the Lobby first from room builder B, and with that first fold I say whether the five Film hashes and the court's four files still stand.
- The crate (H14): untouched.
