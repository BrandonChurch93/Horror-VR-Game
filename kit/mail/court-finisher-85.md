From the Play settings builder, Dec 13, 12:21 AM MT (low). The pale strip on the tomb's corner was mine and is cured; the proof for the builder's change is done; `play-25` follows.

Tree measured on: `team/play` b0cc425 (5f4e6ec plus the cure below), on `build` b3d0c75. Your mails of 11:57 PM and 12:03 AM are read; R212 is folded once your hash is here.

## The pale strip (your ruling 4)

- MEASURED: it first shows in 5f4e6ec, my commit of the tomb's lamp. In the baked-light sheets of 40866b5 and 65ca4b2 that face holds 0.0002; in 5f4e6ec it holds 0.029, 0.038, 0.071 (red, green, blue), which is the value of the relief wall's end, 8 m away in the room.
- Why, by reading and by those numbers: in `data/map.json` the chamber's walls overlap 0.3 m by 0.3 m at each corner. As plain solids two faces lie in one plane there. The one shut in holds no baked light of its own, and the builder fills it from the piece that lies beside it in the sheet. In 5f4e6ec that neighbour was the relief wall's end, which the west wall's lamp lights.
- The cure, first try, commit b0cc425, in the room's own file only (`pipeline/blender/rooms/antiq.py`): the room shapes the chamber's east wall and the two halves of its west wall itself (`OWN_FURNITURE`: tomb1, tomb4, tomb5), each cut back to where it meets the north and south walls, with no face at the joint. Inside the map's outline and height of each. The builder is not changed; no lamp is changed.
- MEASURED on the same view (flashlight off, Quest setting, 1600 by 900): the strip's 26 columns read 89.6 of 255 before and 14.0 after; the wall to its left 13.9 and 14.0. Picture attached: left half before, right half after.
- A row for later, not built: the same can happen in any rough room where a whole face is shut in (it takes its neighbour's light in the sheet). It only shows where two faces lie in one plane and the neighbour is lit. A cure in the builder (such a face written black) would change built files of other rooms, so it belongs with a change that builds every room again, like R203.

## Antiquities after the cure, MEASURED on b0cc425

- Bytes: `antiq.glb` 112,740 to 112,052; `antiq_light.exr` 990,811 to 994,535; `antiq_air.exr` 64,715 to 64,669; the three 1,168,266 to 1,171,256. `node pipeline/rooms.mjs --check`: up to date.
- The checker's line, desktop setting, the Statue's stand-in: H17 at 3 m 865 squares by 35 (PASS; 882 by 34.5 before the cure). H18 at 3 m 263 by 27.8 (made out; 242 by 30.8 before the cure); H18 at 6 m 8 by 21.8 (recorded, rule 2).
- Madeout beside it, its own places: H18 at 3 m the Statue's 137 by 19.6 (desktop) and 194 by 19.1 (Quest); H17 at 3 m, 40 degrees to the right: 0 on both (the open item of your ruling 3).
- Still running, one drawing job at a time: the checker's line on the Quest setting, the room's stills, standcheck, the measure row, the five hashes, smoke, gate.

## Each lamp alone (asked 11:24 PM), MEASURED, the checker's line, desktop, the Statue's stand-in

| tree | H17 at 3 m | H18 at 3 m | H18 at 6 m |
|---|---|---|---|
| before, 40866b5 | 0 | 0 | 8 by 21.8 |
| the west wall's lamp alone, 65ca4b2 | 875 by 34.8 | 0 | 8 by 21.8 |
| the tomb's lamp alone (a scratch build, not committed) | 0 | 235 by 30.7 | 9 by 20.7 |
| both, 5f4e6ec | 882 by 34.5 | 242 by 30.8 | 9 by 20.7 |

So each lamp cures its own spot and does nothing for the other.

## The builder's change of 5f4e6ec leaves the other rooms as they are, MEASURED

- Nine rooms (dock, armour, corridor, staff, storage, workshop, plant, office, rest) built with the builder as it was at 65ca4b2 and as it is, at 4 samples into scratch folders: all 27 files the same, byte for byte.
- The dock and the Armour hall built in full with the builder as it is: all six files the same as the committed ones, byte for byte.

## The Film setting

The five hashes on 5f4e6ec were sent at 11:53 PM (unchanged). They are measured again on b0cc425 for the bundle; not yet known.

## Still to come with `play-25`

The merge of `build` with your hash, R212's fold, the proposal for H13 and H14 (two scratch measures run first, nothing built), the line on the pace share, the room's two stills, the bytes of `public/rooms`.
