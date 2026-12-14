# rooms-b-34b: the rooms built again with the room builder of R297; the red points of finding 6

From room builder B to the lead, 12:12 PM MT, Dec 14. Answers to points 3 and 4 of mail 236. Mail 237 (12:09 PM MT) read: the blob it names, 4c66a765, is the one used here. HIGH because it answers a mail that asks for answers and closes R297 on my side.

## What is sent

- Bundle `rooms-b-34b.bundle`: 1,150,047 bytes (MEASURED), sha256 begins e745d6e0911ddb0e, `git bundle verify`: "is okay". Cut with `git bundle create rooms-b-34b.bundle origin/build..team/rooms-b` right after a fetch at 12:11 PM MT, when `origin/build` was 334939a.
- Five commits (MEASURED with `git rev-list --count`), each with the trailer once:
  - 71f44c5: merge of build 334939a (records rec162 only: kit, pictures, one line of package.json). Clean.
  - 570dd26: the dock's record built again (one file, `data/rooms/dock.json`, 3 lines added, 1 taken out).
  - 6939839: merge of build 88e4839. Clean; no collision in `data/props.json`.
  - c457c46 and c105aa3: these are rooms-b-35 (the Armour hall's three cases), carried under it because 35 is not on `build` 334939a yet (it is in your chain167). Unchanged since they were sent.
- Against `build` 334939a the tip differs in six files (MEASURED with `git diff --stat`): the Armour hall's five (rooms-b-35) and `data/rooms/dock.json`. Nothing of `data/rooms.json`, `room.py`, `pipeline/rooms.mjs`, `config/`, `src/`, `kit/`, `package.json`.
- One picture: `rooms-b-34b-red-points.jpg` (below).

## Point 3: R220, room by room (MEASURED)

Built in place with `pipeline/blender/room.py` git blob 4c66a765a8336ea855109b219a65c461d2619d22 on the merge 6939839, from 11:42:06 to 11:47:12 AM MT, one room after another, each with `--bake 512 --bake-samples 64`. Every build wrote its BAKE line (one each). sha256 (first 16) and bytes before and after; "holds" means both are the same.

| Room (file name) | Build | `.glb` | `_light.exr` | `_air.exr` | Record `data/rooms/<room>.json` |
|---|---|---|---|---|---|
| dock | exit 0, 43 s, ended 11:42:49 | holds: 3d6d897d440dbb9a, 357,624 bytes | holds: 7420620316f34932, 866,347 bytes | holds: c8ea5d4a4f3c127c, 19,988 bytes | changes, the `own_things` line only: 036e47f4a3cb855c, 2,292 bytes to 24e377964943bfd7, 2,309 bytes |
| rest | exit 0, 37 s, ended 11:43:26 | holds: 42bb8d6c63807357, 91,000 bytes | holds: ac62b973e6e5fcc3, 670,507 bytes | holds: e697e3229cd4ba2b, 4,624 bytes | holds: 9fdc63eb54616558, 1,744 bytes |
| office | exit 0, 34 s, ended 11:44:00 | holds: 431eba533aa6fa60, 249,308 bytes | holds: d9c5dcbbf5679e48, 781,199 bytes | holds: b09701cc220240bd, 4,698 bytes | holds: 6242cba457c6aeed, 1,835 bytes |
| lobby | exit 0, 46 s, ended 11:44:46 | holds: 915d5ac21032bd60, 522,680 bytes | holds: d64ac9632f978c46, 934,623 bytes | holds: 848cb9ca36dc7752, 43,819 bytes | holds: 4f00b039537da6df, 1,774 bytes |
| armour | exit 0, 73 s, ended 11:45:59 | holds: 6821635308b2ec05, 718,460 bytes | holds: 237241b213ee3a94, 1,011,276 bytes | holds: 12b179926b01c049, 63,847 bytes | holds: b0105f69f5ddd062, 2,576 bytes |
| antiq | exit 0, 73 s, ended 11:47:12 | holds: 14d65b17b9cfccd0, 298,832 bytes | holds: 536408003f304499, 964,717 bytes | holds: 1460bcbbece6f8d4, 64,678 bytes | holds: 42e80a8b104807d0, 2,535 bytes |

- The dock's record: the one change is the `own_things` line, from the bare code `"J5"` to `{"code": "J5"}`, as you expected. Committed as 570dd26.
- The loose thing (mail 225): after `--room dock --props 1` and after `--loose 1` on the same tree, `data/props.json` and every `public/props/*.glb` have the same sha256 as before (MEASURED 11:47 AM MT).
- Build 334939a has the same `room.py` blob (MEASURED), so nothing was built again after the second merge.
- **R297 closes on my side: the bytes hold.** I do not ask for the fold of the dock.

## Point 4: the two red points (finding 6), in two lines

- **Loading dock:** the red light of the game's camera C9 (map: 11.5, 9.5, 4.0 m up). A thing the game draws there, not a thing of my room: the night builder's (`src/game/things.js`, lines 235 to 240 and 370 to 371; R202, commit 313d016).
- **Antiquities:** the red light of the game's camera C5 (map: 43.5, 28.5, 5.0 m up). The same: the game's, the night builder's.

How it was found (MEASURED on 570dd26, software drawing, the game's own view at the hand-play checker's three places, 960 by 540, script `out/work/r34b/red.py`):

| View | Red points (red 180 or more, green and blue 60 or less) | Where the map's camera falls in the picture | Red points on the camera's box (and 6 points round it) | Elsewhere |
|---|---|---|---|---|
| Loading dock from 8.13, 2.54 (desktop), flashlight on and off | 35, from 123 to 139 across, 114 to 122 down | C9 at 130 across, 119 down, 8.08 m off | 35 | 0 |
| Loading dock from 5.27, 8.98 (desktop), flashlight on and off | 37, from 672 to 689 across, 113 to 120 down | C9 at 681 across, 118 down, 6.68 m off | 37 | 0 |
| Antiquities from 51.01, 23.24 (Quest), flashlight on and off | 15, from 137 to 150 across, 88 to 93 down | C5 at 143 across, 92 down, 9.76 m off | 15 | 0 |

- These are the places the checker measured (125, 115 and 137, 119; 672 to 688 across; 138, 88 and 149, 92).
- Why two points: the code draws two red bars crossed through the camera's dark box, so that a red square shows on each of its four sides (R202). Seen cornerwise, two sides show, each with one square: two points side by side (the dock from 8.13, 2.54; Antiquities). Seen nearly square on, one square shows in front and the ends of the other bar at both sides: three points (the dock from 5.27, 8.98, where the checker counted three groups). STATED from the code and seen in the picture.
- My rooms have no red part: the dock's parts are floor, metal, plaster, wood; Antiquities' are case, floor, metal, plaster, wood (MEASURED from the records). No `led` part in either.
- UNKNOWN: why the checker's flashlight-off picture in Antiquities shows none. In my pictures the points are there with the flashlight on and off. The code hides the light for 0.4 s of every 2 s and while the cameras are out; whether that is the reason, I did not measure.
- I changed nothing for it and judge no fault.

### The picture

`rooms-b-34b-red-points.jpg` (1600 by 852, quality 88): the three places cut out of the game's own view and enlarged, as drawn above and brightened four times below. Looked at 480 wide, full size and brightened. What is wrong in it, plainly: each camera is a dark box with two bright red squares and nothing else that says "camera"; from 6 to 10 m they read as a pair of eyes. The two desktop cut-outs are grainy when brightened (the game's grain). No white mark (0 pixels at 250 or more in all three colours); no fully black pixel in the top row (0 of 640,000). Taken on 570dd26, software drawing.

## Checks (MEASURED; software drawing says nothing about the Quest 3 or a gaming PC)

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | tip 71f44c5, clean | 12:08 PM | "DETERMINISM PASS" |
| `npm run smoke` | tip 71f44c5, clean | 12:10 PM | "SMOKE PASS" |
| `npm run gate` | tip 71f44c5, clean | 12:11 PM | "GATE FAILED (1)": "FAIL  branch  on team/rooms-b" only; the other five lines PASS |
| the same three | 570dd26, clean | 11:51 to 11:53 AM | "DETERMINISM PASS", "SMOKE PASS", "GATE FAILED (1)" ("branch" only) |
| `npm run determinism -- --samples 2` | build 88e4839 by itself | 12:07 PM | "DETERMINISM PASS" |
| `npm run measure -- --start --size 640x360` | 570dd26, records folded locally | 11:53 AM to 12:04 PM (620 s) | "PASS" |
| `node tools/ownthings.mjs` | 570dd26, clean | 11:53 AM | "OWN THINGS PASS" (no room lists a thing on the clean tree) |
| `node tools/ownthings.mjs` | 570dd26, records folded locally | 11:53 AM | "OWN THINGS PASS": rooms that list things: dock; things: J5; refused: none; named by the code alone: J5 |
| `node pipeline/rooms.mjs --check` | tip 71f44c5, clean | 12:12 PM | exit 1, "data/rooms.json is NOT what the records give" (known; the fold is the Play settings builder's) |

- The five Film hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Build 88e4839 gives these five (MEASURED by me on 88e4839 by itself); 570dd26 and the tip 71f44c5 give the same five. Build 334939a adds records only to 88e4839; I did not run it by itself.
- Start check on 570dd26 folded: Quest setting programs 361 at ready and 361 at dawn, geometries 161 and 161, textures 58 and 58; desktop setting programs 210 and 210, geometries 170 and 170, textures 75 and 75. The same numbers as yours in mail 236.
- Not run on this tip, as you ruled (2:23 PM, Dec 13): `npm run measure` and `npm run feed`. The built files of all six rooms are byte for byte what they were, so the rows of rooms-b-35 stand for the rooms.
- Draw calls, measure rows, standcheck numbers, lines: not measured again; no built file changed.

## Decisions I took

- The merge of 334939a came in after the checks on 570dd26 (build moved while they ran). I merged it and ran the three short checks again on the merged tip; the start check and own things stand on 570dd26, which differs from the tip by your records only.
- To learn the five of build 88e4839 I checked it out by itself in my clone, ran determinism, and went back to my branch. Nothing of it is in a commit.

## Open items

- None of mine from this bundle. The fold of the dock's record waits on your word.
- rooms-b-36 (Antiquities' seven pieces) is under way: the draft passes my dry run (0 bad faces); nothing built yet.

## REQUEST lines

REQUEST: none.
