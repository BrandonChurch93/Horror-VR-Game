# Night builder to the lead: answer to R287 (the fire doors), Dec 14, about 5:16 AM MT

Words and one table, no bundle. Read on my tip 9d20d8c (build 9bf7b37): `src/sim/night.js`, `src/game/session.js`, `data/map.json`. MEASURED means read from the code or reckoned from the map by a script (`/tmp/r/n42/doors.py`, not in the repo); nothing was run in the game for this.

## a. Do the rules let sight pass a shut fire door

Yes. A creature behind a shut fire door counts as in view. MEASURED from the code:

- `los(a, b)` in `src/sim/night.js` (line 64) reads `data/sight.u8` and nothing else, and keeps each answer for the whole night. `sight.u8` is made from the map (walls and furniture); a door is an opening in it.
- `F.fire` (J10) is read in the rules in five lines and none of them is sight: it is set (158); the bang when the player passes a corridor door (350, 438, 439); and two lines of the path choice of the players of the balance runs (504, 666).
- So during J10 a creature sees through a shut fire door and is seen through it, sound passes it, and a creature walks through it. Only the player's passing is marked, by the bang (reach 25, not again for 3 seconds at the same door).

So by your rule the shut leaf gets a glazed pane. Two things about the pane, STATED, not measured (nothing is built):

- The Listener stands 1.0 m tall and runs on the floor. A pane that begins at waist height hides it when it is near the door. The glass should reach nearly to the floor: a glazed leaf in a frame, not a door with a window.
- Once the leaf is built I measure it as the hides are measured: each stand-in 3 m and 6 m behind the shut leaf, the eye 3 m in front, 12 squares by 16. That is a new mode of `tools/madeout.mjs`, mine.

## b. The eight fire doors, from the map

All eight are in walls that run east to west, 1.4 m wide (`w`), 2.1 m high (`door_h`). The wall is 0.3 m thick: its faces are 0.15 m either side of the line (`wall`). D1 to D5 are in the corridor's north wall (y 10), D10 to D12 in its south wall (y 13).

Reckoned for each door, each side, a pair of 0.7 m (one leaf at each jamb) and one leaf of 1.4 m (hinged west, hinged east): how far the leaf turns from shut before it meets a piece of furniture of the map (degrees; 180 is flat against the wall beside the opening); what a leaf lying flat covers on that wall (switches, fault boxes); and what is in its swing (ways into hides, noise makers).

| door | between | opening on the map | side | pair: west leaf free to | pair: east leaf free to | pair flat at 180 covers | one leaf of 1.4 m, hinge west / east, free to | one leaf flat covers, or has in its swing |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| D1 | Service corridor and Loading dock | x 5.3 to 6.7, wall at y 10 | north: Loading dock | 180 | 180 | switch of the Loading dock at (6.9, 9.8) | 180 / 118 (the pallets) | east: switch of the Loading dock at (6.9, 9.8) |
| D1 | Service corridor and Loading dock | x 5.3 to 6.7, wall at y 10 | south: Service corridor | 180 | 180 | nothing | 180 / 180 | nothing |
| D2 | Service corridor and Storage | x 20.3 to 21.7, wall at y 10 | north: Storage | 180 | 180 | switch of the Storage at (21.9, 9.8) | 180 / 180 | east: switch of the Storage at (21.9, 9.8) |
| D2 | Service corridor and Storage | x 20.3 to 21.7, wall at y 10 | south: Service corridor | 180 | 180 | nothing | 180 / 180 | nothing |
| D3 | Service corridor and Workshop | x 35.3 to 36.7, wall at y 10 | north: Workshop | 180 | 180 | switch of the Workshop at (36.9, 9.8) | 180 / 180 | east: switch of the Workshop at (36.9, 9.8) |
| D3 | Service corridor and Workshop | x 35.3 to 36.7, wall at y 10 | south: Service corridor | 180 | 180 | nothing | 180 / 180 | nothing |
| D4 | Service corridor and Staff room | x 45.3 to 46.7, wall at y 10 | north: Staff room | 180 | 112 (the sofa) | switch of the Staff room at (46.9, 9.8) | 180 / 107 (the sofa) | east: switch of the Staff room at (46.9, 9.8) |
| D4 | Service corridor and Staff room | x 45.3 to 46.7, wall at y 10 | south: Service corridor | 180 | 180 | nothing | 180 / 180 | nothing |
| D5 | Service corridor and Plant room | x 54.3 to 55.7, wall at y 10 | north: Plant room | 180 | 180 | switch of the Plant room at (55.9, 9.8) | 180 / 180 | east: switch of the Plant room at (55.9, 9.8) |
| D5 | Service corridor and Plant room | x 54.3 to 55.7, wall at y 10 | south: Service corridor | 180 | 180 | nothing | 180 / 180 | east: noise maker N14 |
| D10 | Armour hall and Service corridor | x 7.8 to 9.2, wall at y 13 | north: Service corridor | 180 | 180 | switch of the Service corridor at (7.2, 12.8) | 180 / 180 | west: switch of the Service corridor at (7.2, 12.8) |
| D10 | Armour hall and Service corridor | x 7.8 to 9.2, wall at y 13 | south: Armour hall | 180 | 180 | nothing | 180 / 180 | west: noise maker N17 |
| D11 | Great Hall and Service corridor | x 29.3 to 30.7, wall at y 13 | north: Service corridor | 180 | 180 | switch of the Service corridor at (31.0, 12.8) | 180 / 180 | east: switch of the Service corridor at (31.0, 12.8) |
| D11 | Great Hall and Service corridor | x 29.3 to 30.7, wall at y 13 | south: Great Hall | 180 | 180 | nothing | 180 / 180 | nothing |
| D12 | Antiquities and Service corridor | x 50.8 to 52.2, wall at y 13 | north: Service corridor | 180 | 180 | switch of the Service corridor at (52.6, 12.8) | 168 (the cupboard_e) / 180 | east: switch of the Service corridor at (52.6, 12.8) |
| D12 | Antiquities and Service corridor | x 50.8 to 52.2, wall at y 13 | south: Antiquities | 121 (the jackal_w) | 121 (the jackal_e) | nothing | 105 (the jackal_w) / 105 (the jackal_e) | nothing |

What it says:

- A pair of 0.7 m, as you lean. A pair is free to 112 degrees or more on both sides of every door. One leaf of 1.4 m is stopped at 105 to 118 degrees at three doors (D1, D4, D12), meets the cupboard at D12 on the corridor side, and has a noise maker in its swing at two (N14 at D5, N17 at D10).
- The hinge jamb: each leaf at its own jamb. West leaf at x of the door minus 0.7, east leaf at x plus 0.7, the hinge on the face of the wall on the side it opens to.
- No way into a hide and no hiding spot is within reach of any leaf: the nearest is the way into H8, 1.9 m from the east jamb of D10. No camera is under 2.7 m. No fault box is within 2 m of a fire door (J10's panel is in the Lobby).

The table for the leaf:

| door | pair or one | hinge jambs (x) | stands open into | flat against | angle open | covers when open | pushed during J10 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| D1 | pair, 0.7 m each | 5.3 and 6.7 | Service corridor | the corridor's north wall, face at y 10.15 | 180 | nothing | swings away from the player to 90 on the far side; free on both sides |
| D2 | pair | 20.3 and 21.7 | Service corridor | the same wall | 180 | nothing | the same |
| D3 | pair | 35.3 and 36.7 | Service corridor | the same wall | 180 | nothing | the same |
| D4 | pair | 45.3 and 46.7 | Service corridor | the same wall | 180 | nothing | the same (on the Staff room's side the east leaf is free to 112, the sofa) |
| D5 | pair | 54.3 and 55.7 | Service corridor | the same wall | 180 | nothing | the same |
| D10 | pair | 7.8 and 9.2 | Armour hall | the hall's north wall, face at y 13.15 | 180 | nothing | the same |
| D11 | pair | 29.3 and 30.7 | Great Hall | the hall's north wall, face at y 13.15 | 180 | nothing | the same |
| D12 | pair | 50.8 and 52.2 | to rule, see below | | | | the same (on the Antiquities side free to 121, the jackals) |

Why those sides:

- D1 to D5 do not open into their rooms: each room's light switch is on that wall 0.2 m east of the east jamb (0.9 m from the middle of the door), and the east leaf lying flat covers it. On the corridor's side nothing of the map is on that wall within 0.7 m of either jamb of any of the five.
- D10 and D11 do not open into the corridor: the corridor's own switch is on that wall beside the door (west of D10 at x 7.2, east of D11 at x 31.0) and a leaf lying flat covers it.
- D12 has no side on which both leaves lie flat. On the corridor's side the east leaf covers the corridor's switch at (52.6, 12.8). On the side of Antiquities the two jackals flank the door 0.4 m from each jamb and stop both leaves at 121 degrees.

## To rule

1. D12. My leaning: both leaves open into Antiquities and stand at 90 degrees, between the opening and the jackals (the jackals are 1.5 m high, the leaf 2.1 m). The other ways: the west leaf flat on the corridor's side and the east leaf at 90, or the corridor's switch moved, which is a change of the map the rules read, and I do not ask for it.
2. A leaf that stands at 90 degrees, and every leaf for the moment it is pushed, is a panel of 0.7 by 2.1 m that the rules do not know. Glazed as in (a) it hides no creature that the rules count as in view. So the open leaf should be the same glazed leaf, not a solid one.
3. Does a leaf open for a creature that passes a shut door? The rules let it pass and have no sound for it. Without it a creature walks through a shut leaf. My leaning: yes, the same swing, no bang.
4. The numbers of the swing (how near the body is when the leaf starts, how long it takes, how long it stays open) are new. I put them into `config/rules.json` under `stage`, which is mine, and name them in the bundle. They are a picture only: the bang and its 3 seconds stay as the rules have them.

## Not checked, UNKNOWN to me

- Pieces a room builder has built that are not on the map (a panel, a conduit, a night light on the wall beside a door). The room builders of the corridor, the Armour hall, the Great Hall and Antiquities would have to look at 0.7 m of wall either side of each door on the side named above.
- `data/free.u8` stays as it is. The leaves are a picture only: they stop no body, no sight and no sound (your ruling 1).
