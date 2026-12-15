# rooms-b-41 (HIGH), Room builder B: R302, the grip of each hiding spot of my six rooms

Written 3:33 AM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- `rooms-b-41.bundle`: `git bundle create rooms-b-41.bundle origin/build..team/rooms-b`, verified with `git bundle verify`.
- Tip **3c9f1c6** = my commit 16a8dce ("Rooms B: the grip of each hiding spot of the six rooms (request R302)", 2:12 AM) merged with `build` c55ea50 (four merges of `build`, in this order: build 60e947a as 65d9352, build ec7db9e as 8fafcd5, build 79a0f9b as 29c5a78, build c55ea50 as 3c9f1c6, the tip; the long checks ran on 65d9352). Every commit carries the trailer once.
- Files of mine that differ from `build` c55ea50 (twelve, and no other file): the six room files `pipeline/blender/rooms/<room>.py` and the six records `data/rooms/<room>.json` of `rest`, `office`, `lobby`, `armour`, `antiq`, `dock`.
- **Nothing built changes.** Every `.glb`, `_light.exr` and `_air.exr` of the six rooms came out of the build with the bytes it had (table below). No piece, no outline, no opening, no part, no material, no lamp. `look.bake.level` is 3.0 and `config/showcase.json` is the build's. `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf, the same on `build` c55ea50, on my commit's parent and on the tip, so no build under R220 was due; I built the six all the same, because their room files changed.
- **No view from inside a hide changes** (no built file changes), so I name no hide for the hand-play checker to measure again.

## Records that change (for the fold)

All six: `data/rooms/antiq.json`, `data/rooms/armour.json`, `data/rooms/dock.json`, `data/rooms/lobby.json`, `data/rooms/office.json`, `data/rooms/rest.json`. In each only `own_things` changes: one new line a hiding spot, `{"code": "Hnn", "grip": [x, up, z]}`. Every other line of `own_things` and every other field of the record is as it was (checked by the mail's script against the records of ad336d5).

- REQUEST: Play settings builder: fold the six records into `data/rooms.json` (`antiq` and `rest` again, after R346), and let `ownThings()` of `src/game/own.js` keep the field `grip` of a hiding spot's line. STATED from reading `src/game/own.js` on build c55ea50: a hiding spot is taken by its code alone and only `{code, kind}` is kept, so `grip` is dropped today; `src/game/things.js` reads the list only for switches, faults, cameras and noise makers, so a hiding spot's line changes nothing the night draws.
- REQUEST: VR builder (R302 is its request): take `grip` of each of these nine spots in place of the stand-in edge of `src/xr/way.js`.

## The nine grips

The form is the one of R302 and of your mail 251: a field `grip`: [x, up, z] in the spot's line of `OWN_THINGS`, in map metres as `tell` is written (x east, up from the floor, z south). My six rooms had no line for a hiding spot until now, so each spot gets a line of its own with its code and `grip` and no other field (mail 316: no field that no numbered request asks for).

| Spot (the map's name), room | `grip`: [x, up, z] | What is there | Kind, posture (the map) | Metres from the map's way in | Metres off the line way in to spot | The piece, its outline on the map (x0, z0, x1, z1; height) |
|---|---|---|---|---|---|---|
| H23 (Middle stall), Restrooms | [36.705, 1.015, 38.407] | latch plate of the middle stall's door | shut, stand | 0.501 | 0.205 | `stalls`: 34.6, 38.4, 38.4, 39.85; 2.1 m |
| H22 (Office locker), Security office | [21.38, 1.02, 39.15] | pull plate of the middle locker's door | shut, stand | 0.485 | 0.18 | `office_lockers`: 20.3, 39.15, 22.1, 39.85; 1.9 m |
| H21 (Cloakroom rail), Lobby | [32.9, 1.05, 35.85] | coats' west side, no cloth built | soft, stand | 0.5 | 0 | `coats`: 32.9, 35.2, 33.85, 36.5; 1.8 m |
| H11 (Sentry box), Armour hall | [0.9, 1.05, 14.5] | plain south face, no door built | shut, stand | 0.55 | 0 | `sentry`: 0.3, 13.3, 1.5, 14.5; 2.4 m |
| H12 (Campaign tent), Armour hall | [13, 1.05, 28] | plain west face, no flap built | soft, stand | 0.5 | 0 | `tent`: 13, 26.4, 16.2, 29.6; 2.6 m |
| H17 (Upright sarcophagus), Antiquities | [46.8, 1.05, 28.8] | plain north face, no lid built | shut, stand | 0.5 | 0 | `sarcophagus`: 46.2, 28.8, 47.4, 29.85; 2.1 m |
| H18 (Gilded shrine in the tomb), Antiquities | [57.6, 1.05, 17.6] | plain south face, no door built | shut, stand | 0.5 | 0 | `shrine`: 57, 16.4, 58.2, 17.6; 2 m |
| H1 (Crate with a loose side), Loading dock | [10.9, 1.05, 1.8] | rail across the crate's south side | shut, stand | 0.55 | 0 | `crate_hide`: 10.2, 0.4, 11.6, 1.8; 2.1 m |
| H2 (Under the delivery van), Loading dock | [3.8, 0.5, 6] | lower edge of the van's sill | under, lie | 0.45 | 0 | `van`: 1.2, 3.9, 6.4, 6; 2.3 m |

The reading I took, spot by spot. Each room file stops the build if the grip does not lie where it says (an `assert` against the map and the built piece), so the numbers above are MEASURED by the build itself:

- H23 and H22 have a built thing for the hand: the latch plate of the middle stall's door and the pull plate of the middle locker's door. The grip is the middle of the plate's face. Both plates sit near the door's edge, so the grips lie 0.205 m and 0.18 m to the side of the line from the way in to the spot.
- H1 has the rail across the crate's south side (the side the map's way in is on): the grip is on its front, 1.05 m up. H2 is the spot one gets under: the grip is on the lower edge of the van's sill on its south flank, between the wheels, 0.5 m up, the edge one ducks under.
- H21: the cloth of the coats is the game's dress and no shape of mine; the room has the rail, its posts and the two end boards. The grip is on the west side of the map's outline of the coats (the open side, the way in), between the posts, 1.05 m up.
- H11, H12, H17 and H18 have **no built edge**: the sentry box, the tent, the sarcophagus and the shrine show a plain face to the way in (no door, no flap, no lid). The grip is a point on that face, on the line from the way in to the spot, 1.05 m up. That height is the VR builder's own for a spot one stands in (`way.high` 1.05 in `src/xr/numbers.js`, STATED), so the hand finds the grip where its stand-in edge is today. I built nothing there: a hide's own piece keeps its outline and its opening.

## The build

The six rooms built again on ad336d5 with the six room files of this bundle, 1:57 AM to 2:03 AM MT, 300 s in all, one after the other (`--bake 512 --bake-samples 64`):

| Room | Built in (s), ended (MT) | `.glb`: bytes, sha256 (first 16) | `_light.exr` | `_air.exr` | Record `data/rooms/<room>.json`: bytes on `build` c55ea50, on the tip | The room file `rooms/<room>.py`: bytes on `build`, on the tip |
|---|---|---|---|---|---|---|
| Restrooms | 38; 1:58 AM | 95,816, c79370627c63f21a: holds | 673,199, e67395810e340720: holds | 4,629, 375191d635e614cc: holds | 2,077, 2,156 | 21,814, 23,076 |
| Security office | 33; 1:59 AM | 253,608, 1599f7f7622d56a3: holds | 785,952, 41c31edc32aa8928: holds | 4,697, e242d11e9a6c8d30: holds | 2,254, 2,330 | 30,658, 31,931 |
| Lobby | 46; 1:59 AM | 523,196, b7d8315d32de00af: holds | 934,076, 8f8a190b1b0e7a18: holds | 43,807, 3753d1414f29d148: holds | 2,267, 2,342 | 28,563, 30,751 |
| Armour hall | 72; 2:01 AM | 715,880, b9b980d43a392f9c: holds | 1,007,985, 5a272aae41e41230: holds | 63,795, 4c82aad87877c381: holds | 3,419, 3,566 | 36,182, 38,445 |
| Antiquities | 72; 2:02 AM | 570,080, 167edeb6cedce7ad: holds | 988,908, e8055b520d0b3cc7: holds | 64,561, 9f94dcc1bb06c0be: holds | 3,309, 3,457 | 45,767, 48,044 |
| Loading dock | 39; 2:03 AM | 369,320, 7fc9b3fc959c3257: holds | 866,198, 0d83ce2b57700567: holds | 19,993, 203aa4e04ddeaf0b: holds | 2,502, 2,644 | 34,461, 36,827 |

The loose shapes of the six rooms built again (`--props 1`) on the merged tree: "PROPS HOLD on 65d9352 2:47:50 AM (30 files)"; and again on the tip: "PROPS HOLD on 3c9f1c6 3:27:15 AM (30 files)". `data/props.json` and every `public/props/*.glb` hold.

## The six checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 65d9352 with the records folded in my clone only | 2:13 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 2:15 AM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 2:19 AM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 2:29 AM | "PASS" (both settings) |
| `npm run feed` | the same | 2:43 AM | "FEED PASS" |
| `npm run determinism`, `npm run smoke`, `npm run gate` | clean 65d9352 (nothing folded) | 2:48 AM; 2:50 AM; 2:50 AM | "DETERMINISM PASS", the same five; "SMOKE PASS"; "GATE FAILED (1)", branch only |
| `npm run determinism -- --samples 2` | **the clean tip 3c9f1c6, the one sent** (nothing folded) | 3:28 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 3:30 AM | "SMOKE PASS" |
| `npm run gate` | the same | 3:30 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2867 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` c55ea50 by itself, checked out in my clone and back again | 3:31 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 3c9f1c6 (nothing folded) | 3:30:15 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mails 230 and 331: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 3:30 AM; 3:30 AM | "OWN THINGS PASS"; "OWN THINGS PASS" |

The five Film hashes of the tip are the five of `build` c55ea50 by itself and the five of the brief.

`build` moved from 60e947a to c55ea50 after the long checks had run on 65d9352. What came with it (149 files): `data/props.json`, `data/rooms.json`, `data/rooms/antiq.json`, `data/rooms/rest.json`, `out/hides-held.json`, `out/hides-held.md`, `out/play.json`, `package.json`, `pipeline/blender/rooms/README.md`, `pipeline/blender/rooms/antiq.py`, `pipeline/blender/rooms/rest.py`, `public/props/case_door.glb`, `public/props/case_key.glb`, `public/props/tap_handle.glb`, `public/rooms/antiq.glb`, `public/rooms/rest.glb`, `public/rooms/rest_air.exr`, `public/rooms/rest_light.exr`, `tools/play-eye.py` and 130 files of the records under `kit/` and `deliver/`. The files of the game among them that are rooms' files are my own of `rooms-b-40`, which my tip held already. Between 65d9352 and 3c9f1c6 my tree differs in `data/rooms.json`, `out/hides-held.json`, `out/hides-held.md`, `out/play.json`, `package.json`, `pipeline/blender/rooms/README.md`, `tools/play-eye.py` and in 130 files of the records under `kit/` and `deliver/` only. `data/rooms.json` came with it (the fold of other builders' bundles, not in my commit); the long checks had run with the records folded in my clone only, and the folded file is byte for byte the same on 65d9352 and on 29c5a78 (sha256 d0dbf31771b429d4…, taken 3:10:56 AM MT), and no file under `data/`, `src/`, `public/`, `config/` or `pipeline/` differs between 29c5a78 and the tip 3c9f1c6, so the tree the long checks ran on and the tip, each folded, hold the same files of the game. In `package.json` the one line `"xrset": "node tools/xrset.mjs"` came, a new script name and nothing the game loads. No other file of the game differs (`out/hides-held.json`, `out/hides-held.md`, `out/play.json`, `pipeline/blender/rooms/README.md`, `tools/play-eye.py` are records, a tool and the rooms' README), so the long checks were not run again; the short checks, the loose shapes, the rooms check, ownthings and build's own five were run on the tip; the three stand-ins on the tree named with them.

## Measure rows

`npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` on 65d9352 with the records folded in my clone only. Beside each row the last row I have of the same point from an earlier bundle (the build of that time by itself), to show what moved. All fourteen rows are "under". The heaviest frame of two eyes is 151 calls (`armour`, Quest setting). Draw calls of one eye at each room's own point, Quest and desktop setting: Restrooms 56 and 72; Security office 48 and 64; Lobby 81 and 97; Armour hall 86 and 102; Antiquities 44 and 60; Loading dock 36 and 52.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rest`, quest, my last row of it, 7c2a331 | 56 | 9 | 97,658 | 103 | 171,006 | 40 | 118 | 54 | 220.6 | 15.2 | under |
| `rest`, quest, 65d9352 | 56 | 9 | 98,436 | 103 | 172,506 | 40 | 126 | 54 | 220.6 | 15.3 | under |
| `rest`, desktop, my last row of it, 7c2a331 | 72 | 9 | 233,674 | (one eye) | (one eye) | 44 | 121 | 71 | 412.1 | 43.2 | under |
| `rest`, desktop, 65d9352 | 72 | 9 | 234,452 | (one eye) | (one eye) | 44 | 129 | 71 | 412.1 | 43.4 | under |
| `office`, quest, my last row of it, ff48d18 | 46 | 9 | 87,046 | 83 | 129,016 | 34 | 112 | 52 | 220.5 | 15.1 | under |
| `office`, quest, 65d9352 | 48 | 9 | 87,838 | 87 | 130,550 | 35 | 123 | 53 | 220.6 | 15.3 | under |
| `office`, desktop, my last row of it, ff48d18 | 62 | 9 | 87,062 | (one eye) | (one eye) | 38 | 113 | 69 | 412.0 | 43.2 | under |
| `office`, desktop, 65d9352 | 64 | 9 | 87,854 | (one eye) | (one eye) | 39 | 124 | 70 | 412.0 | 43.4 | under |
| `lobby`, quest, my last row of it, 85ed0eb | 74 | 20 | 234,630 | 128 | 353,625 | 45 | 120 | 56 | 236.0 | 15.1 | under |
| `lobby`, quest, 65d9352 | 81 | 23 | 236,174 | 139 | 355,955 | 45 | 132 | 59 | 236.6 | 15.3 | under |
| `lobby`, desktop, my last row of it, 85ed0eb | 90 | 20 | 506,648 | (one eye) | (one eye) | 49 | 125 | 73 | 427.5 | 43.2 | under |
| `lobby`, desktop, 65d9352 | 97 | 23 | 508,192 | (one eye) | (one eye) | 49 | 137 | 76 | 428.1 | 43.4 | under |
| `armour`, quest, my last row of it, ff48d18 | 78 | 19 | 224,812 | 137 | 341,106 | 48 | 121 | 58 | 236.9 | 15.1 | under |
| `armour`, quest, 65d9352 | 86 | 21 | 226,406 | 151 | 343,536 | 48 | 132 | 59 | 237.0 | 15.3 | under |
| `armour`, desktop, my last row of it, ff48d18 | 94 | 19 | 423,828 | (one eye) | (one eye) | 52 | 125 | 75 | 428.4 | 43.2 | under |
| `armour`, desktop, 65d9352 | 102 | 21 | 425,422 | (one eye) | (one eye) | 52 | 136 | 76 | 428.5 | 43.4 | under |
| `antiq`, quest, my last row of it, 7c2a331 | 39 | 11 | 76,816 | 67 | 117,486 | 35 | 114 | 52 | 220.5 | 15.2 | under |
| `antiq`, quest, 65d9352 | 44 | 13 | 78,200 | 75 | 119,564 | 38 | 123 | 53 | 220.6 | 15.3 | under |
| `antiq`, desktop, my last row of it, 7c2a331 | 55 | 11 | 76,832 | (one eye) | (one eye) | 39 | 115 | 69 | 412.0 | 43.2 | under |
| `antiq`, desktop, 65d9352 | 60 | 13 | 78,216 | (one eye) | (one eye) | 42 | 124 | 70 | 412.1 | 43.4 | under |
| `dock`, quest, my last row of it, 85ed0eb | 35 | 10 | 54,146 | 60 | 83,368 | 36 | 110 | 52 | 219.9 | 15.1 | under |
| `dock`, quest, 65d9352 | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 122 | 53 | 220.5 | 15.3 | under |
| `dock`, desktop, my last row of it, 85ed0eb | 51 | 10 | 54,162 | (one eye) | (one eye) | 40 | 111 | 69 | 411.4 | 43.2 | under |
| `dock`, desktop, 65d9352 | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 123 | 70 | 412.0 | 43.4 | under |
| `start`, quest, my last row of it, 7c2a331 | 61 | 17 | 268,118 | 105 | 406,729 | 40 | 119 | 56 | 236.6 | 15.2 | under |
| `start`, quest, 65d9352 | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 127 | 56 | 236.6 | 15.3 | under |
| `start`, desktop, my last row of it, 7c2a331 | 77 | 17 | 744,136 | (one eye) | (one eye) | 44 | 127 | 73 | 428.0 | 43.2 | under |
| `start`, desktop, 65d9352 | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 135 | 73 | 428.0 | 43.4 | under |

What differs from the earlier rows: `rest`, quest, against 7c2a331: frameTriangles 171006 then, 172506 now; geometries 118 then, 126 now; shadowTriangles 24310 then, 24366 now; textureWholeMB 248.3 then, 248.5 now; texturesWhole 63 then, 67 now; triangles 97658 then, 98436 now; trianglesWhole 304177 then, 306695 now; vertexMB 15.2 then, 15.3 now / `rest`, desktop, against 7c2a331: geometries 121 then, 129 now; shadowTriangles 24310 then, 24366 now; textureWholeMB 439.8 then, 440 now; texturesWhole 81 then, 85 now; triangles 233674 then, 234452 now; trianglesWhole 989174 then, 991692 now; vertexMB 43.2 then, 43.4 now / `office`, quest, against ff48d18: calls 46 then, 48 now; frameCalls 83 then, 87 now; frameTriangles 129016 then, 130550 now; geometries 112 then, 123 now; programs 34 then, 35 now; shadowTriangles 45076 then, 45126 now; textureMB 220.5 then, 220.6 now; textureWholeMB 245.3 then, 248.5 now; textures 52 then, 53 now; texturesCounted 50 then, 51 now; texturesWhole 62 then, 67 now; triangles 87046 then, 87838 now; trianglesWhole 303719 then, 306695 now; vertexMB 15.1 then, 15.3 now / `office`, desktop, against ff48d18: calls 62 then, 64 now; geometries 113 then, 124 now; programs 38 then, 39 now; shadowTriangles 45076 then, 45126 now; textureWholeMB 436.8 then, 440 now; textures 69 then, 70 now; texturesCounted 67 then, 68 now; texturesWhole 80 then, 85 now; triangles 87062 then, 87854 now; trianglesWhole 988716 then, 991692 now; vertexMB 43.2 then, 43.4 now / `lobby`, quest, against 85ed0eb: calls 74 then, 81 now; frameCalls 128 then, 139 now; frameTriangles 353625 then, 355955 now; geometries 120 then, 132 now; shadowCalls 20 then, 23 now; shadowTriangles 115635 then, 116393 now; textureMB 236 then, 236.6 now; textureWholeMB 244.7 then, 248.5 now; textures 56 then, 59 now; texturesCounted 54 then, 57 now; texturesWhole 61 then, 67 now; triangles 234630 then, 236174 now; trianglesWhole 303293 then, 306695 now; vertexMB 15.1 then, 15.3 now / `lobby`, desktop, against 85ed0eb: calls 90 then, 97 now; geometries 125 then, 137 now; shadowCalls 20 then, 23 now; shadowTriangles 115635 then, 116393 now; textureMB 427.5 then, 428.1 now; textureWholeMB 436.2 then, 440 now; textures 73 then, 76 now; texturesCounted 71 then, 74 now; texturesWhole 79 then, 85 now; triangles 506648 then, 508192 now; trianglesWhole 988290 then, 991692 now; vertexMB 43.2 then, 43.4 now / `armour`, quest, against ff48d18: calls 78 then, 86 now; frameCalls 137 then, 151 now; frameTriangles 341106 then, 343536 now; geometries 121 then, 132 now; shadowCalls 19 then, 21 now; shadowTriangles 108518 then, 109276 now; textureMB 236.9 then, 237 now; textureWholeMB 245.3 then, 248.5 now; textures 58 then, 59 now; texturesCounted 56 then, 57 now; texturesWhole 62 then, 67 now; triangles 224812 then, 226406 now; trianglesWhole 303719 then, 306695 now; vertexMB 15.1 then, 15.3 now / `armour`, desktop, against ff48d18: calls 94 then, 102 now; geometries 125 then, 136 now; shadowCalls 19 then, 21 now; shadowTriangles 108518 then, 109276 now; textureMB 428.4 then, 428.5 now; textureWholeMB 436.8 then, 440 now; textures 75 then, 76 now; texturesCounted 73 then, 74 now; texturesWhole 80 then, 85 now; triangles 423828 then, 425422 now; trianglesWhole 988716 then, 991692 now; vertexMB 43.2 then, 43.4 now / `antiq`, quest, against 7c2a331: calls 39 then, 44 now; frameCalls 67 then, 75 now; frameTriangles 117486 then, 119564 now; geometries 114 then, 123 now; programs 35 then, 38 now; shadowCalls 11 then, 13 now; shadowTriangles 36146 then, 36836 now; textureMB 220.5 then, 220.6 now; textureWholeMB 248.3 then, 248.5 now; textures 52 then, 53 now; texturesCounted 50 then, 51 now; texturesWhole 63 then, 67 now; triangles 76816 then, 78200 now; trianglesWhole 304177 then, 306695 now; vertexMB 15.2 then, 15.3 now / `antiq`, desktop, against 7c2a331: calls 55 then, 60 now; geometries 115 then, 124 now; programs 39 then, 42 now; shadowCalls 11 then, 13 now; shadowTriangles 36146 then, 36836 now; textureMB 412 then, 412.1 now; textureWholeMB 439.8 then, 440 now; textures 69 then, 70 now; texturesCounted 67 then, 68 now; texturesWhole 81 then, 85 now; triangles 76832 then, 78216 now; trianglesWhole 989174 then, 991692 now; vertexMB 43.2 then, 43.4 now / `dock`, quest, against 85ed0eb: calls 35 then, 36 now; frameCalls 60 then, 62 now; frameTriangles 83368 then, 84586 now; geometries 110 then, 122 now; programs 36 then, 37 now; shadowTriangles 24924 then, 25250 now; textureMB 219.9 then, 220.5 now; textureWholeMB 244.7 then, 248.5 now; textures 52 then, 53 now; texturesCounted 50 then, 51 now; texturesWhole 61 then, 67 now; triangles 54146 then, 54918 now; trianglesWhole 303293 then, 306695 now; vertexMB 15.1 then, 15.3 now / `dock`, desktop, against 85ed0eb: calls 51 then, 52 now; geometries 111 then, 123 now; programs 40 then, 41 now; shadowTriangles 24924 then, 25250 now; textureMB 411.4 then, 412 now; textureWholeMB 436.2 then, 440 now; textures 69 then, 70 now; texturesCounted 67 then, 68 now; texturesWhole 79 then, 85 now; triangles 54162 then, 54934 now; trianglesWhole 988290 then, 991692 now; vertexMB 43.2 then, 43.4 now / `start`, quest, against 7c2a331: frameTriangles 406729 then, 408111 now; geometries 119 then, 127 now; shadowTriangles 129507 then, 129557 now; textureWholeMB 248.3 then, 248.5 now; texturesWhole 63 then, 67 now; triangles 268118 then, 268834 now; trianglesWhole 304177 then, 306695 now; vertexMB 15.2 then, 15.3 now / `start`, desktop, against 7c2a331: geometries 127 then, 135 now; shadowTriangles 129507 then, 129557 now; textureWholeMB 439.8 then, 440 now; texturesWhole 81 then, 85 now; triangles 744136 then, 744852 now; trianglesWhole 989174 then, 991692 now; vertexMB 43.2 then, 43.4 now. This bundle changes no built file, so what moved came with the builds between.

Start check (`npm run measure -- --start --size 640x360`) on 65d9352: "PASS" on both settings, no error line, the same pictures; at ready and at dawn: Quest: programs 357 and 357, geometries 183 and 183, textures 65 and 65; desktop: programs 206 and 206, geometries 193 and 193, textures 82 and 82.

## The feed

`npm run feed` on 65d9352: "FEED PASS".

| Camera | 65d9352: mean of 255; share over 16 of 255, in 100 | 035b26e (the feed of `rooms-b-40`) |
|---|---|---|
| 1, Lobby | 73.8; 99.4 | 73.7; 99.4 |
| 2, Great Hall | 34.2; 88.6 | 33.9; 88.7 |
| 3, Armour hall | 80.4; 96.5 | 80.4; 96.5 |
| 4, Sculpture court | 48.2; 95.2 | 48.2; 95.2 |
| 5, Antiquities | 44.3; 91.9 | 44.3; 91.9 |
| 6, Paintings | 55.8; 94.8 | 55.8; 94.8 |
| 7, Service corridor | 45.4; 95.5 | 45.4; 95.5 |
| 8, Storage | 79.4; 99.9 | 79.4; 99.9 |
| 9, Loading dock | 72.9; 99.4 | 72.9; 99.4 |

Against the feed of `rooms-b-40`: camera 1 (Lobby): 73.7; 99.4 then, 73.8; 99.4 now; camera 2 (Great Hall): 33.9; 88.7 then, 34.2; 88.6 now.

## Lines of sight, triangles, stand-ins

The line measure on every room the bundle touches (`out/work/lines.py`, my own tool), on the tip's `.glb`:

- Restrooms: "SUM of lines that pass, rest: 0; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-40`, the last bundle that touched the room. Triangles: 95816 bytes {'rest_floor': 10, 'rest_metal': 246, 'rest_plaster': 484, 'rest_wood': 322} sum 1062.
- Security office: "SUM of lines that pass, office: 24; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-39`, the last bundle that touched the room. Triangles: 253608 bytes {'office_case': 2, 'office_floor': 22, 'office_glow': 2, 'office_metal': 1452, 'office_plaster': 506, 'office_wood': 894} sum 2878.
- Lobby: "SUM of lines that pass, lobby: 1809; of them more than 3 cm inside an outline: 1357". The whole text is the same as in `rooms-b-38`, the last bundle that touched the room. Triangles: 523196 bytes {'lobby_case': 2, 'lobby_floor': 140, 'lobby_plaster': 4332, 'lobby_wood': 1560} sum 6034.
- Armour hall: "SUM of lines that pass, armour: 0; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-39`, the last bundle that touched the room. Triangles: 715880 bytes {'armour_case': 30, 'armour_floor': 40, 'armour_metal': 4710, 'armour_plaster': 834, 'armour_wood': 2652} sum 8266.
- Antiquities: "SUM of lines that pass, antiq: 218; of them more than 3 cm inside an outline: 0". The whole text is the same as in `rooms-b-40`, the last bundle that touched the room. Triangles: 570080 bytes {'antiq_case': 36, 'antiq_floor': 40, 'antiq_metal': 286, 'antiq_plaster': 4666, 'antiq_wood': 1544} sum 6572.
- Loading dock: "SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125". The whole text is the same as in `rooms-b-38`, the last bundle that touched the room. Triangles: 369320 bytes {'dock_floor': 22, 'dock_metal': 1914, 'dock_plaster': 230, 'dock_wood': 2076} sum 4242.

`tools/standcheck.mjs`, the three stand-ins at the place I used before in each room, Quest setting, flashlight off, on my tree 29c5a78 with the records folded in my clone only (3:25:43 AM MT). The tip 3c9f1c6, merged after that, differs from 29c5a78 in 130 files of the records under `kit/` and `deliver/` and in the one script line of `package.json` only, so these were not taken again.

| Room, stand-in (Quest setting, flashlight off) | Stands at; metres from the eye | The figure, of 255 | Behind it | Mean difference | Share differing by 2 or more | by 6 or more | Against my last run of the same place |
|---|---|---|---|---|---|---|---|
| Restrooms, statue | (34.6, 37.5); 5.29 | 5.96 | 37.35 | 31.39 | 0.868 | 0.652 | the same (`r40`) |
| Restrooms, lamplighter | (34.6, 37.5); 5.29 | 20.58 | 25.16 | 21.69 | 0.969 | 0.841 | the same (`r40`) |
| Restrooms, listener | (34.6, 37.5); 5.29 | 31.27 | 8.88 | 22.52 | 0.927 | 0.829 | the same (`r40`) |
| Security office, statue | (25.3, 38.5); 5.59 | 5.55 | 13.41 | 7.86 | 0.983 | 0.874 | the same (`r39`) |
| Security office, lamplighter | (25.3, 38.5); 5.59 | 8.98 | 13.61 | 4.84 | 0.858 | 0.14 | the same (`r39`) |
| Security office, listener | (25.3, 38.5); 5.59 | 9.65 | 14.07 | 5.03 | 0.944 | 0.298 | the same (`r39`) |
| Lobby, statue | (34.5, 32.5); 5.39 | 5.56 | 12.22 | 6.67 | 0.953 | 0.689 | the same (`r38`) |
| Lobby, lamplighter | (34.5, 32.5); 5.39 | 5.8 | 9.08 | 3.28 | 0.811 | 0.18 | the same (`r38`) |
| Lobby, listener | (34.5, 32.5); 5.39 | 5.79 | 8.03 | 2.24 | 0.682 | 0.014 | the same (`r38`) |
| Armour hall, statue | (12, 18); 5.94 | 6.44 | 10.02 | 3.57 | 0.814 | 0.241 | the same (`r39`) |
| Armour hall, lamplighter | (12, 18); 5.94 | 9.5 | 11.23 | 1.89 | 0.576 | 0 | the same (`r39`) |
| Armour hall, listener | (12, 18); 5.94 | 11.07 | 12.41 | 1.56 | 0.398 | 0 | the same (`r39`) |
| Antiquities, statue | (47.3, 17.3); 4.95 | 7.43 | 14.26 | 6.92 | 0.886 | 0.715 | the same (`r40`) |
| Antiquities, lamplighter | (47.3, 17.3); 4.95 | 14.35 | 17.33 | 3.59 | 0.551 | 0.342 | the same (`r40`) |
| Antiquities, listener | (47.3, 17.3); 4.95 | 19.51 | 20.39 | 2.15 | 0.374 | 0.112 | the same (`r40`) |
| Loading dock, statue | (7.6, 4.9); 5.61 | 6 | 9.58 | 3.57 | 0.725 | 0.163 | the same (`r38`) |
| Loading dock, lamplighter | (7.6, 4.9); 5.61 | 49.25 | 9.34 | 39.91 | 1 | 0.998 | the same (`r38`) |
| Loading dock, listener | (7.6, 4.9); 5.61 | 54.96 | 8.86 | 46.1 | 0.998 | 0.989 | the same (`r38`) |

What differs from my last run of the same place: nothing.

## Stills before and after

One view of each of the nine spots from outside: the eye 1.62 m up, 1.7 m from the grip on the side of the way in (1.15 m at H11; 1.6 m at H17, where a piece of furniture stands in the way), the aim the grip itself, `tools/still.mjs --take spot --fov 75`, 1600 by 900, Quest setting with the flashlight on and off and desktop setting with it on: 27 stills. "Before" is ad336d5 with its own records, "after" the same tree with the twelve files of this bundle; the records folded in my clone only. The still tool draws none of the night's things (no green mark of the way in, no cloth, no boards).

- Before against after: **all 27 pairs differ in 0 pixels**.
- The same 27 views taken again on the merged tree 65d9352 (2:43 AM to 2:47 AM MT): these differ from the "after" stills: H12-on-quest (23139 px, greatest 35), H12-off-quest (23139 px, greatest 35), H12-on-desktop (17573 px, greatest 27).
- Why H12 differs, and what I did about it. The pixels that differ lie at the left edge of the view only (columns 0 to 267 of 1600 on the Quest setting, 0 to 518 on the desktop setting), where one looks past the tent through the opening into the Great Hall; the pictures of this mail are cut to columns 400 to 1200, so the cut shows none of them, and the four pictures made from the tip stills are byte for byte the four I looked at. The "after" stills stand on `build` e589302, the tip stills on `build` 60e947a, and between the two came `rooms-c-29` with a new `public/rooms/hall.glb` and its two light files (the Great Hall is room builder C's; no file of mine differs between the two trees). That reading is STATED. To have it MEASURED I took the three views of H12 once more on `build` c55ea50 by itself and on my tree 29c5a78 (3:25:55 AM to 3:26:52 AM MT, records folded in my clone only): Quest setting, flashlight on: `build` by itself against my tree **0 pixels differ**, my tree against the still taken on 65d9352 0 (greatest 0), my tree against the "after" still 23139 (greatest 35); Quest setting, flashlight off: `build` by itself against my tree **0 pixels differ**, my tree against the still taken on 65d9352 0 (greatest 0), my tree against the "after" still 23139 (greatest 35); desktop setting, flashlight on: `build` by itself against my tree **0 pixels differ**, my tree against the still taken on 65d9352 0 (greatest 0), my tree against the "after" still 17573 (greatest 27). The tip 3c9f1c6, merged after that, differs from 29c5a78 in 130 files of the records under `kit/` and `deliver/` and in the one script line of `package.json` only, so these were not taken again. So this bundle changes no pixel of H12's view either.
- Pixels of 200 or more in all three colours: none in any still. Pixels of exactly 0: none. The darkest pixel's brightest colour: 13 of 255 on the Quest setting, 7 on the desktop setting.
- A colour reaches 255 under the flashlight (Quest setting) at: H22, H12, H1.

| Spot, setting, flashlight | Mean of 255 | Share over 16 of 255, in 100 | Brightest value | Darkest pixel (its brightest colour) | At the grip, 21 by 21 pixels: mean red, green, blue | Pixels that differ before and after |
|---|---|---|---|---|---|---|
| H23, Quest, on | 13.33 | 16.09 | 220 | 13 | 90, 59, 40 | 0 |
| H23, Quest, off | 8.4 | 4.75 | 84 | 13 | 3, 6, 14 | 0 |
| H23, desktop, on | 13.62 | 18.23 | 216 | 7 | 96, 65, 45 | 0 |
| H22, Quest, on | 21.92 | 20.8 | 255 | 13 | 161, 140, 110 | 0 |
| H22, Quest, off | 11.47 | 2.65 | 40 | 13 | 3, 7, 18 | 0 |
| H22, desktop, on | 20.67 | 24.98 | 255 | 7 | 162, 141, 111 | 0 |
| H21, Quest, on | 21.55 | 14.65 | 252 | 13 | 238, 211, 166 | 0 |
| H21, Quest, off | 11.17 | 1.73 | 81 | 13 | 7, 14, 29 | 0 |
| H21, desktop, on | 21.3 | 21.76 | 253 | 7 | 238, 211, 166 | 0 |
| H11, Quest, on | 25.07 | 66.54 | 200 | 13 | 55, 32, 27 | 0 |
| H11, Quest, off | 21.48 | 54.99 | 135 | 13 | 6, 8, 16 | 0 |
| H11, desktop, on | 20.92 | 55.71 | 199 | 7 | 57, 34, 28 | 0 |
| H12, Quest, on | 33.39 | 40.33 | 255 | 13 | 229, 202, 157 | 0 |
| H12, Quest, off | 17.02 | 34.71 | 99 | 13 | 23, 26, 37 | 0 |
| H12, desktop, on | 31.07 | 43.0 | 255 | 7 | 228, 201, 156 | 0 |
| H17, Quest, on | 22.1 | 19.37 | 245 | 13 | 160, 142, 112 | 0 |
| H17, Quest, off | 11.22 | 1.51 | 52 | 13 | 4, 8, 19 | 0 |
| H17, desktop, on | 21.01 | 23.97 | 241 | 7 | 160, 143, 112 | 0 |
| H18, Quest, on | 26.1 | 38.27 | 244 | 13 | 162, 144, 115 | 0 |
| H18, Quest, off | 14.88 | 19.75 | 61 | 13 | 3, 7, 19 | 0 |
| H18, desktop, on | 23.62 | 37.47 | 242 | 7 | 163, 145, 115 | 0 |
| H1, Quest, on | 24.25 | 24.44 | 255 | 13 | 207, 173, 125 | 0 |
| H1, Quest, off | 11.55 | 5.46 | 43 | 13 | 4, 9, 20 | 0 |
| H1, desktop, on | 22.82 | 25.04 | 255 | 7 | 207, 173, 125 | 0 |
| H2, Quest, on | 38.65 | 82.62 | 217 | 13 | 158, 133, 101 | 0 |
| H2, Quest, off | 29.91 | 80.03 | 135 | 13 | 10, 15, 28 | 0 |
| H2, desktop, on | 33.34 | 72.01 | 220 | 7 | 162, 138, 106 | 0 |

## The pictures

Four pictures, each a sheet of my own stills taken on the merged tree 65d9352 with the records folded in my clone only (pixel for pixel the "after" stills, see above), Quest setting, upper row flashlight on, lower row flashlight off. A cell is the middle 800 by 900 pixels of a still of 1600 by 900 (made smaller in picture 1, which has three spots). **The thin amber ring is drawn on the picture by me, round the grip; it is not in the game**, and neither are the two lines of words in each cell. JPG, quality 88, 1600 wide. I looked at each three ways (480 wide, at full size part by part, brightened four times). What is wrong in them, pale marks first:

1. `rooms-b-41-1-rest-office-lobby.jpg` (H23, H22, H21).
   - H22, flashlight on: the middle of the flashlight's disc on the locker door is burnt out to a pale patch (red reaches 255); brightened four times it is a white disc that takes a third of the door.
   - H23 and H22, flashlight on: the upper slope of the plate is a small pale wedge at the top of the ring; the flat face of the plate is hardly told from the door, so what one sees of "what the hand takes" is that wedge and little more. On H23's door two pale upright strips stand at the top of the disc (the door's edges catching the light).
   - H21, flashlight on: the wall behind the rail is one flat cream panel in the light; the rail has no coats and no cloth in a still (they are the game's), so the ring sits on empty air between the two end boards.
   - Flashlight off: the doors of H23 and H22 are nearly not made out, the plates not at all; only my ring shows where the grip is. Brightened four times the door's outline and the floor show, the plates still not. At H21 a pale blue patch lies on the floor at the right edge.
2. `rooms-b-41-2-armour.jpg` (H11, H12).
   - H11: small pale specks on the wood of the sentry box (one just right of the ring with the flashlight on, two more higher up when brightened); the skirting at the lower left is a pale band when brightened. The face is plain: there is nothing at the ring to take.
   - H12, flashlight on: the tent's face is one cream disc with rings in it; brightened four times it is burnt white. Flashlight off: the face is blotchy, soft grey patches with blocky edges when brightened (the baked light on it is coarse). No flap, no seam, nothing at the ring.
3. `rooms-b-41-3-antiq.jpg` (H17, H18).
   - Flashlight on: a cream disc with rings on each face; rust-coloured streaks and dots on both, so that the sarcophagus and the gilded shrine read as worn painted metal, not stone or gold. At H18 the near wall at the right edge is a blurred pale smear.
   - Both are stepped flat blocks with a plain face: no lid, no door, nothing at the ring.
   - Flashlight off: both are very dark; the outline is only just made out, the face not.
4. `rooms-b-41-4-dock.jpg` (H1, H2).
   - H1, flashlight on: a thin dark line runs across the crate just over the ring: the upper edge of the rail. Apart from that line the rail is not told from the boards. Flashlight off: the crate is very dark and the line is not seen.
   - H2: the ring sits on the lower edge of the van's flank; the wheels are cut by the picture's edges. Flashlight on: the floor under the edge burns out white when brightened; rust streaks on the flank. Flashlight off: under the van is a black band; the edge itself is made out against it.

## For your word (holds nothing up)

1. H11, H12, H17 and H18 have no built edge. The grip is a point on a plain face, at the VR builder's own height for a spot one stands in. Whether these four should get a shape for the hand (a door's edge, a tent flap, a lid's rim) is yours: it would change a hide's own piece, which I keep as it is until you say.
2. H21: the grip is on the open west side of the coats' outline, where the game hangs its cloth. If the cloth's edge is to be the grip, its place is the game's and not in my record.
3. H23 and H22: the grips lie 0.205 m and 0.18 m off the line from the way in to the spot, because the plates are near the doors' edges. The VR builder's own stand-in stands 0.18 m to the side at a shut spot (`way.aside`, STATED from `src/xr/numbers.js`).
4. H2: the grip is 0.5 m up, the lower edge of the sill as built. The VR builder's lowest edge outside is 0.4 m (`way.least`, STATED).
5. I gave each spot one grip. A spot with a second way of taking it (the other stalls and lockers have plates too, but the map's spot is the middle one) has none.

## Next: R349, the two buttons of J10 in the dark

Your R349 (the two buttons of J10 not found with the flashlight off; found by the light of the fault's own tell-tale, no new lamp, the room's level unchanged). I judged it not small, so it comes now, after this bundle, as `rooms-b-42`. Nothing of it is in this bundle. The reading I take, so that you can stop me:

- STATED from reading `src/game/things.js` on this build: the night's tell-tale of a listed fault is a flat mark 12 cm wide, 5 cm high and 1.2 cm thick that glows red and blinks; it is no lamp and throws no light on the plate or on the buttons. So "by the light of the tell-tale" can only mean: seen **against** it.
- So I move the tell-tale down to the buttons' height and bring the two buttons together in front of it (7 cm apart in place of 20), with caps long enough to stand before the mark's face. Each cap is then a dark square on the glowing mark. No lamp, no glow of my own, no new part; the room's `.glb` and bake are not touched (the plate stays as built); the two loose shapes, their places in `data/props.json` and the Lobby's record (`tell`, `move`) change.
- The hand-play checker's line (`tools/play-buttons.mjs`) compares by brightness at one instant, 1 s after the break. The mark blinks between a bright and a dim red; in which half that instant falls I will measure. If it is the dim half the line may still fail though a player sees the squares at every bright half; I will give both rows as they come out and not tune for the line.
- Before and after as rows in the mail, by `npm run play -- --only buttons --who J10` on both settings, kept out of the record.

## Open items

- No hand has taken any of the nine grips. Whether a real hand finds them, in the light or in the dark, is UNKNOWN.
- Until the fold and until `ownThings()` keeps `grip`, the game drops the field: nothing a player meets changes with this bundle alone.
- With the flashlight off the plates of H23 and H22 are not made out in my stills (pictures, 1). I add no tell-tale of my own (mail 316).
- The night's own things at the hides (the green mark of the way in, the cloth of H21, the boards of a shut night) are in none of my stills: the still tool draws none.
- I played no night; how the grip sits against the night's green mark at each spot is UNKNOWN.
- Calls on a real Quest 3: UNKNOWN.
- Not chased, as ruled: the pale panel, the keys, the lens, the clips; H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel on the dock beacon's bracket; the hoist button lighter than its station in the dark; camera 5 darker; the blocky picture of camera 9; the white streak beside the keypad of the Armour hall; and of `rooms-b-40`: the pale strip on the open case leaf in the dark, the pane that lightens the flashlight's burnt spot, the shut door and the key not seen in the dark, the tap handle end on, no water, the pale dot in H23's mirror.

