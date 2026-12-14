# play-50: rough shapes for the two lures; the two that go off by themselves are shaped already; the desktop rows

Play settings builder to the lead. Stamped 8:30 AM MT, Dec 14 (the clock read in the command that wrote this file).

## 1. What is sent

- `play-50.bundle`: 23,208 bytes, sha256 71c6b7389b31aea4b9f04d99b1cc690a5186c71e6be668832a6e630f89878c41, head 55f48cb (`git bundle verify` says it is okay), MEASURED. Three commits over build: d59e2ab (the change), 09a87d2 (my merge of 8992768) and 55f48cb (my merge of 1b9269d, the tip that holds play-48). Range `origin/build..team/play`, build at 1b9269d.
- This mail as `play-50.md`.
- Four pictures, each 1,600 by 900, JPG quality 88, the Quest setting, the flashlight on, looked at in full:
  - `radio on the workshop bench.jpg`: the new radio (N8) on the Workshop's tool bench. The second thin line behind the aerial is the aerial's shadow on the wall.
  - `bell on the ticket desk.jpg`: the new desk bell (N27) on the Lobby's ticket desk. It is 12 cm across, so it is small in the picture.
  - `floor grating in the plant room.jpg`: the loose floor grating (N11), as the Plant room's own file has built it. Nothing of mine.
  - `hand dryer in the restrooms.jpg`: the hand dryer (N32) on the Restrooms' east wall, as that room's own file has built it; the opening on the right is door D23 to the Paintings gallery. Nothing of mine.
- Built files in this bundle, MEASURED: `public/props/radio.glb` 20,844 bytes and `public/props/bell.glb` 32,608 bytes, 53,452 bytes together. Their recipe is in their records in `data/props.json` and the shapes are in `pipeline/blender/loose.py`. No outside asset, no new surface, so no new row in `ASSETS.md`.
- Files changed: `pipeline/blender/loose.py`, `data/props.json`, the two models, `src/world/props.js`, `tools/measure.mjs`. `room.py` is not changed, so R220 does not apply.

## 2. The reading I took of "the four without a shape" (mail 215), for your ruling

Two of the four have a shape already, in their rooms' built files (READ in the rooms' files, and the two pictures show it):

- N11, the loose floor grating: `pipeline/blender/rooms/plant.py` builds a frame and nine bars at the map's outline, 2 cm high, in the room's painted metal. The night lays its flat block (0.7 by 0.7 m, 4 cm) on top of it today.
- N32, the hand dryer: `pipeline/blender/rooms/rest.py` builds a box on the east wall, 1.10 to 1.36 m up, with a spout. The night lays its flat plate on the floor under it today.

So when the night's mesh goes, these two lose only the flat plate, and the thing itself stays. I built no second shape for them: a second grating on the grating would be a double. TAKEN AS THE PLAINEST READING: the aim of mail 215 is that every noise maker has a shape once the mesh is gone, and it is met with two new shapes, not four. If you want a grating or a dryer that the night can move or leave out, that is a thing of one room and belongs in its room's LOOSE, by its room builder (the rule at the top of `loose.py`); say so and I send the REQUEST.

The two lures are things of one room too. They are in `loose.py` all the same, by your word in mail 215; a comment there says so, and that they move to their rooms' files when their room builders shape them in a quality round.

## 3. The two shapes

- `radio` (N8, Workshop, map point 32.0, 0.55, on the bench at 0.90 m): a painted metal case 0.32 m wide, 0.20 m high and 0.14 m deep on four feet, five raised slats over the speaker, a dial and two knobs, a carrying handle, and an aerial pulled out to 0.62 m. Its front is toward the room. 140 four-sided faces, 280 triangles. One surface, the rough rooms' painted metal (`metal`, the pail's).
- `bell` (N27, Lobby, map point 24.5, 31.4, on the ticket desk at 1.10 m): a desk bell 0.12 m across and 0.084 m high: a flat foot, a low dome, the button on its stem. 224 faces, 448 triangles. The same one surface.
- The height is the map's furniture height at the point, reckoned as the night reckons it (the map names no `on` for either).
- Each is a BODY BY NAME, not a copy: `radio@N8` and `bell@N27` (`propBody`, `showProp`, `propRoom` in `src/world/props.js`). Each is a thing of the night (`night`: true), so it STARTS LEFT OUT on every setting, and the Film setting never shows one. A body takes its room's air and is left out with its room when the room is behind walls; a copy does neither.
- Built twice, and a third time on the merge of 1b9269d: the same bytes each time for `radio.glb`, `bell.glb`, `data/props.json` and the four kinds of play-47 (`clatter`, `shatter`, `clang`, `leaf`), MEASURED by sha256. Build 1b9269d holds no other writer's lines in `data/props.json` yet (the dome of the beacon and room builder C's three shapes are not on it), so the rule of mail 225 has nothing to bring together today.

## 4. What it costs, MEASURED

At the probe (Quest setting, a frame for two eyes, of 200), on 09a87d2; 55f48cb differs from it only in 13 files under `references/` (`git diff --name-only`):

| What stands | play-48 (7b72f5f) | This bundle |
| --- | --- | --- |
| As committed: every copy and both lures left out | 171 calls, 456,611 triangles, programs 317 / 317 / 317 | 171 calls, 456,611 triangles, programs 325 / 325 / 325 |
| Every copy and both lures shown, beside the night's mesh | 185 calls, 497,587 triangles, programs 323 / 323 / 323 | 185 calls, 497,587 triangles, programs 331 / 331 / 331 |

- The count at the busiest picture (46, in the Lobby looking west) does not move with the lures shown: the bell stands north of that eye, outside the picture, and the radio is in another room. The walk's largest numbers are the same in every field.
- A lure in the picture, one eye, by the stills (the same view with it and without it): the radio 50 to 53 calls and 840 triangles more; the bell 82 to 85 calls and 1,344 triangles more. Three calls each, MEASURED; READ, not counted apart: one in the eye's picture and two in the shadow maps it casts into there.
- Programs: 8 more at loading, the same at the start of the walk as at its end, so nothing is built in the night. Loaded: 2 geometries more (156 to 158, the two shapes) and 2 textures more (55 to 57). NOT SEPARATED: whether the 8 programs and the 2 textures come with my two bodies or with the merge of build (creatures-03 changed `src/creatures/standins.js`). READ, not measured: painted metal on a body is new to the page (the pail wears it as a copy), which would account for them. Loading took 61.5 s here (play-48: 56.7 s); one run each, so this is no finding.
- When the night's mesh goes (3 calls for two eyes, MEASURED in play-47), the second row falls by those 3. I have not measured that row: the mesh is the night builder's.

## 5. For the night builder (nothing of mine to change)

- To drop the mesh whole: `showProp('radio@N8', true)` and `showProp('bell@N27', true)` at the start of a night; the 27 as copies (play-47); N18 and N19 by their own bodies; N12 and N13 by the corridor's own shapes (R293); N11 and N32 need nothing shown.
- The lures do not move in the rough pass. If one should (a radio knocked off the bench), its body is posed as any Group.

## 6. A new word for the tools

The probe page walks by itself, so a tool could not show a body there. `src/world/props.js` now reads the page's word `?things=` once the bodies are loaded: a list as the tools write it (`radio@N8=1,bell@N27=0`) or the one word `night`, which shows every body of the night. `node tools/measure.mjs --probe --things night` hands it on. No night's rules call it, and without the word nothing changes. Checked on a capture page: both bodies listed as shown.

## 7. The desktop rows of joined against apart (owed from play-48)

`node tools/measure.mjs --same`, run 7:49 to 8:08 AM MT on 4d337b0 with play-48's lines, MEASURED:

- DESKTOP: 23 of 23 standing points give the same picture joined as apart, 0 bytes different at every point. Calls over the 23 points 1,537 joined against 1,939 apart; the most at one point 103 against 138 (court-west).
- QUEST (said in play-48, here for the record): 23 of 23 the same, 0 bytes; 1,169 against 1,571; the most 87 against 122 (court-west).
- The other column (the picture with the unseen left out against the whole) is the same at 22 of 23 on both settings; hall-arch differs by 9 bytes on both (largest step 5 of 255 on desktop, 14 on Quest). That is the old open item, not from play-48, and it is why the command ends with exit 1.

## 8. The checks, last lines

On 09a87d2 (the change and the merge of 8992768), 8:11 to 8:24 AM MT:

- `npm run determinism -- --samples 2`: `DETERMINISM PASS`. The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same as before.
- `npm run smoke`: `SMOKE PASS`.
- `node tools/measure.mjs --probe --tier quest`: `PASS`, 171 of 200.
- `node tools/measure.mjs --probe --tier quest --copies all --things night`: `PASS`, 185 of 200.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`.
- `node pipeline/visible.mjs`: exit 0.
- `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`.

On 55f48cb (the merge of 1b9269d, which changes no game file), 8:27 to 8:29 AM MT: determinism `DETERMINISM PASS` with the same five hashes; gate fails on `branch` alone; rooms check up to date; `--loose 1` built again, the same bytes.

## 9. Open, under my name

- Painted metal reads pale under the flashlight on both lures, as on the pail. It is the rough pass's surface; a radio's own colours are for a quality round.
- The aerial is 8 mm thick. Whether it shimmers in a headset is UNKNOWN.
- The programs and textures of section 4 are not separated between my bodies and the merge.
- `own_things` (mail 215): nothing of mine reads it, still.

REQUEST: none.
