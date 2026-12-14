# play-38: R276, the sheeted scaffold of the Sculpture court (H13), and the fold of Antiquities and Storage

Written 10:15 PM MT, Dec 13 (clock READ). Everything MEASURED below was run in my sandbox; the last chain on tip fe4581a.

## First lines (what the lead asked to see first)

1. **The five Film hashes change.** New (MEASURED on fe4581a, pass true, the same five on d5888b5 before the merge): frame 0 8d2d679286eddc0c, 45 8cd2bfe6ba7f0bf6, 123 81d21b5a14ed4a24, 240 db2257d64ee3976e, 359 4ca2247e431a0520. Before (0488f4e): 7765ea60e42ab41a, 8e251fa221742d70, 7541964eaadaccba, 4b496024c2b4ef7e, 740343f2ef369621.
2. **Condition 1, said plainly: the lamp shows from the court through the two openings of the sheet.**
   - The closed cloth does not change: the sheet is two skins and the court sees the outer one. In the two fixed views with the flashlight off no pixel is brighter by more than 33 (room view) and 39 (wide view) of 255, and those are along the edge of the wider tear.
   - The film's sweep holds the scaffold in each of the four frames I drew (0, 123, 240, 359). In frames 0 and 123 the glass is not seen. In frame 240 it is a point of 3 pixels (level 191) and in frame 359 a mark of 28 pixels, 4 wide and 9 high (level 226), at the foot of the way in, in a 1,600 by 900 frame. Both beside the Lamplighter's amber glow.
   - On the play settings, from 5 m with the flashlight off, the inside shows paler than before through the tear and through the way in, and the glass is a white point low in the way in. Along the two lines I worked out (3 m away, narrow view) the glass is 117 pixels over level 200 through the tear and 59 through the way in.
   - The floor under the hem: from 5 m no pixel of the floor is brighter by more than 5 of 255. At the foot of the way in, close, 609 pixels are brighter by more than 6, the largest by 32.
   - Whether that is a light with no reason to be there is the lead's to rule. What it is: a second cold light in the court, small, inside a builder's scaffold, that can be seen from the east and south-east of the scaffold and not from elsewhere.
3. **No stand-in is lost; two are gained.** Rows under "Stand-ins".
4. **No number changed.** The lamp is the night kind as it stands in the config; its glass is written at `look.lamps.yard.lens` (0.5), read from the config in `lamp_lens()`, as ruled at 8:42 PM MT.
5. **`data/rooms.json` holds the fold** asked at 10:04 PM MT: the court, antiq and storage, and no other entry.

## What is sent

- `play-38.bundle`, 5,060,463 B (sha256 aecbe7885517cd9a…), `origin/build..team/play` with origin/build at 042cec7; verifies.
- Tip **fe4581a**. Three commits, each with the trailer once: d5888b5 (R276), 087cc9f (merge of build 042cec7), fe4581a (the fold).
- Against build 042cec7 it changes six files: `pipeline/blender/room.py` (+61 −3), `data/rooms.json`, and the court's four built files.
- Built files in it, 6,983,978 B together: sculpture.glb 1,950,924 B (c1ee5ed36d6290d5), sculpture_light1.exr 2,944,133 B (11b2d4c61d7dd80b), sculpture_air1.exr 41,183 B (4c9c1e82a8c3ba58), sculpture_wear.png 2,047,738 B (64b42609e5aedd7d). Before: 1,927,360 / 2,949,599 / 41,249 / 2,041,337 B. Largest file 2.9 MB. Recipe: the court's entry in `data/rooms.json`, unchanged command.
- The build on the main tree gave the same bytes in all four files as the side-tree try of the same form (`cmp`).

## The form

- The tear in the east face: 0.22 m wide at its middle (was 0.10 m), same foot and head (0.75 to 1.86 m).
- One lamp of the night kind inside: the light at x 1.5, y 0.62, z 30.9, which is 0.6 m north of where the player stands and under both views. Strength by the kind's own rule (floor 0.063 times its height squared): 0.0242, an eighth of what it would be at 1.78 m. Colour #a9c0ff, radius 0.04, clamp 0.02, all read from `look.lamps.night`.
- Its body (`hung_lamp()`): a wire hook over the bearer under the deck (the tube at 1.948 m) and down 1.1 m, a grip, a round cap 0.09 m across, six wires to a foot ring, the glass inside them. It costs no draw call (steel and plaster the court has): the calls at the court's points are the same before and after.
- What I see in the picture of the body and do not like: the wires and the foot ring read white, as bright as the glass, because the light is 0.045 m from them. It reads as a glowing cage, not as dark wires before a glass. Not cured: a cure is a wider cage or a number, and both want a line first.

## H13 with the checker's tool (MEASURED, `npm run -s play -- --only hides --who H13 --dev --shots --tier <t>`, x 100, as left / turned)

| state | desktop | Quest |
|---|---|---|
| before, tip 0488f4e | 0.51 / 0.08, FAIL | 0.18 / 0.00, FAIL |
| shape alone (half the east face off, side tree) | 7.13 / 0.14 | 1.67 / 0.00 |
| bare try, lamp at 1.78 m (side tree) | 66.12 / 69.37 | 66.62 / 70.54 |
| the same with its body (side tree) | 64.80 / 68.79 | 65.83 / 70.18 |
| hung at 0.70 m (side tree) | 21.68 / 25.98 | 33.42 / 36.12 |
| **hung at 0.62 m, main tree d5888b5** | **10.86 / 15.44** | **14.83 / 18.49** |
| the same after the merge, fe4581a | 10.89 / 15.53 | 14.83 / 18.49 |

Last lines on fe4581a: desktop `PLAY PASS: 2 pass, 0 fail`; Quest `PLAY PASS: 2 pass, 0 fail`. The desktop reading moved by 0.03 to 0.09 between three runs of the same files (10.83, 10.86, 10.89): the grain. Made with the tool as it is; the count with the grain averaged away (check-59) is not in it.

## Stand-ins from inside H13 (MEASURED, `node tools/madeout.mjs --hides H13 --hold --tier <t>`, flashlight off; squares made out / squares there)

| who, distance | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| Statue 6 m | no, 0 / 1 | **yes, 13 / 82** | no, 0 / 4 | **yes, 16 / 52** |
| Lamplighter 6 m | yes, 123 / 179 | yes, 252 / 385 | yes, 123 / 209 | yes, 257 / 407 |
| Listener 6 m | no, 4 / 17 | **yes, 12 / 40** | no, 5 / 18 | **yes, 16 / 51** |
| Statue 3 m | yes, 60 / 245 | yes, 137 / 482 | yes, 33 / 211 | yes, 75 / 423 |
| Lamplighter 3 m | yes, 870 / 1576 | yes, 1019 / 1960 | yes, 1011 / 1799 | yes, 1114 / 2055 |
| Listener 3 m | yes, 57 / 91 | yes, 104 / 199 | yes, 60 / 96 | yes, 113 / 206 |

Run on d5888b5's files (before the merge; the merge does not touch the court).

## Checks on fe4581a (MEASURED)

- `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`
- `npm run determinism -- --samples 2`: pass true, the five new hashes above
- `npm run smoke`: `SMOKE PASS`
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/play`
- `npm run measure`, Quest, calls / two-eye calls of 200: antiq 34 / 61, storage 42 / 74, court-nw 83 / 146, all "under". Court points on d5888b5: start 57 / 100, court-arch 64 / 111, court-nw 83 / 146, court-se 66 / 115, court-west 95 / 168: the same as before the lamp.

## The fold (asked 10:04 PM MT)

Two entries beyond the court's, and no other: antiq (sha256 fd0db995 to 14d65b17, 287,308 to 298,832 B, its light and air, own gains open_case_doorway_J7: rough) and storage (74b106f9 to a957265d, 253,092 to 263,240 B, its light and air, own_furniture gains wardrobe, 15 to 16). Before the fold the check ended `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs`.

## R220

`room.py` changed, so the rest room was built again with it into another folder: rest.glb 91,000 B, rest_air.exr 4,624 B, rest_light.exr 670,507 B, all three the same bytes as on the branch (`cmp`): HOLDS. The court's bytes do not hold, by intent. Room builders who take this `room.py` should find their rooms' bytes holding; I built only rest.

## Pictures (12; four with this mail, the rest in two more)

With this mail:
- `court-room-view-before-after.jpg`: the court's room picture view, flashlight off, before and after, as drawn and brightened four times.
- `court-wide-view-before-after.jpg`: the wide view, the same way.
- `scaffold-from-outside-flashlight-off.jpg`: headset setting, 5 m from the scaffold, before and after, as drawn and brightened four times. The paler inside and the white point are in the way in, right of the tear.
- `lamp-glass-seen-from-the-court.jpg`: after, along the two lines where the glass shows.

In the second mail: `scaffold-cut-out-of-the-film-sweep.jpg` (frames 123, 240, 359 enlarged), `scaffold-cut-out-of-the-court-views.jpg` (room view, wide view, frame 0 enlarged), `scaffold-from-outside-flashlight-on.jpg` (the one asked with R276, both settings, before and after), `lamp-body-from-inside.jpg`.
In the third: the four whole frames of the sweep, before and after.
The view from inside on both settings went with the note of 9:08 PM MT.

## What needs a ruling

- Condition 1: whether the glass and the paler inside, seen through the tear and the way in, may stand. If not, one cure by shape that I have not built: a shield on the court side of the glass (a half-round back, as a hand lamp has), so that the glass is hidden from the east; the cloth of the east face then gets no direct light, and the line would have to be carried by the turned view. UNKNOWN whether it holds over 5 then: not modelled, not built.
- The white wires of the cage.

## Open items under my name (unchanged)

Urn lid's three flaws; R235 and R239; R203; R204; R172; R199 `holdAt`; R214; R243 not ruled; Quest probe 185 of 200 calls; outline recipe for standcheck; R270 set aside; R272 deferred; step 16 waits on the lead's runs; two lamps in Antiquities, H17, H18, hall-arch 9 bytes. The Statue at 6 m from H14 is as it was; from H13 it is now made out.
