# rooms-b-48 (HIGH), Room builder B: the Lobby, the hand's place at the Cloakroom rail (H21), request R395

The answer to your mails 503 and 517 of Dec 16. Written Dec 16, 12:34 PM MT. Every number here is MEASURED on my machine unless it says STATED or UNKNOWN. My machine draws in software: nothing here says anything about a real Quest 3 or a gaming PC. I judge no fault.

## What is sent

- The bundle `rooms-b-48.bundle`: 2,810,972 bytes, sha256 e8b808146cfe9d7c2da0b4e6e595603a8f9f9bd3d38d6bd02598c0075bd3c319, cut with `git bundle create rooms-b-48.bundle origin/build..team/rooms-b`, `origin/build` in my clone being 507d42a. `git bundle verify` says it is good. It holds nine commits: the eight of `rooms-b-47` as you accepted them (your mail 500), not touched, and ONE new commit on top of them.
- The new commit: **99caa18**, made 11:19 AM MT, on top of 5a326c7 (the tip of `rooms-b-47`). Its first line: "Lobby: the hand's place at the Cloakroom rail (H21) is the nearer coat's front edge (R395)". The trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` is in it once.
- For the Play settings builder: the whole update is `git diff 5a326c7 99caa18`, two files (below). Nothing else in the bundle is new.
- Room records that change: **`lobby` only**, and in it only the line of H21 in `own_things`, the field `grip`. No other room's record changes. No field is added.
- This text as a file, a short text, four pictures.
- Not merged: the newer `build` on GitHub (your mail 391; your mail 503 says "on top of 47"). See "GitHub" below.

## What was changed

| | Before (`rooms-b-47`, 5a326c7) | Now (99caa18) |
|---|---|---|
| The grip of H21, [x, up, z] in map metres | [32.9, 1.05, 35.85] | [33.04, 1.05, 35.595] |
| `data/rooms/lobby.json`: bytes, sha256 (first 16) | 2,470, 3787df5e2900a7eb | 2,472, e10f95e34edc97df |

The two files of the commit, by `git diff --numstat 5a326c7 99caa18`:

- `pipeline/blender/rooms/lobby.py`: 18 lines added, 6 taken out. The line `GRIP_H21 = (33.04, GRIP_UP, 35.595)`; the comment over it (why it moved, and that the coat's place is the game's and is only said again here); one line of six numbers that say the game's coat again; and the file's own stop-check in `pieces(R)`. That stop-check held the old point (the west side of the map's outline of `coats`) and stopped the build at the new one, so it had to be written again: it now stops the build unless the point is the nearer coat's front edge, inside the map's outline of `coats`, between the posts, under the rail and within the coat's length. It builds nothing.
- `data/rooms/lobby.json`: 2 lines added, 2 taken out: the two numbers.

How the point is got (the game's numbers are STATED: `src/game/things.js`, `dressOf`, read on the tip; you wrote that you checked it):

- x: the rail's line 33.10 less half the coat's thickness (0.12 / 2) = 33.04: the coat's face toward the way in.
- z: the spot's line 35.85, less half the gap (0.5 / 2), less 0.08 to the first coat's middle, plus half the coat's width along the rail (0.15 / 2) = 35.595: the coat's side toward the gap.
- up: 1.05, as before (`src/xr/numbers.js`, `way.high`; the coat hangs from 1.72 down to 0.57).
- The gap (0.5 m), the light, the coats and every built file are as they were.

## The proof that only the record changed

- The index: `git diff --name-only 5a326c7 99caa18` names two files, `data/rooms/lobby.json` and `pipeline/blender/rooms/lobby.py`. None of the names I may not commit is among them.
- The record: read as data, the two records differ in one key, `own_things`; in it one line of 2 differs, the line of H21; in that line only `grip`. Every other key (the built files' bytes and sums, `built`, `parts`, the command) is the same.
- The built files: the same git blobs at both commits, and the same sums before the change and after each of two builds on the new file:

| File | Bytes | sha256, first 16 | Git blob at `rooms-b-47` (5a326c7) | Git blob at the tip 99caa18 | Built before, built once, built twice |
|---|---|---|---|---|---|
| `public/rooms/lobby.glb` | 526,464 | b11e9920cfa6d9fe | 016d1561c8 | 016d1561c8 | the same sum three times |
| `public/rooms/lobby_light.exr` | 934,586 | db0111c9c9e2501c | 284ae09388 | 284ae09388 | the same sum three times |
| `public/rooms/lobby_air.exr` | 43,770 | 32d91b5eb65ec061 | 6e155b30a2 | 6e155b30a2 | the same sum three times |

- The two builds: 68 s and 68 s on four threads (ended 11:18:19 AM and 11:19:27 AM MT), with `pipeline/blender/room.py` blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf (the same blob at `rooms-b-47`, at the tip and at `origin/build`). Twice the same.
- The loose things: `--room lobby --props 1` run again after the change: the sums of all 33 files under `public/props` are the same as before it. `data/props.json` is not in the commit.
- `node pipeline/rooms.mjs --check` and `node tools/ownthings.mjs`: in the table of checks below.
- "Your usual index and file checks": I took that to mean the above, and after it the brief's six checks on the tip (your mail 391).

## The open and the shut state

Read from the page itself, not from my file: the game of commit 99caa18, with the records folded in my clone only, in the emulated Meta Quest 3 of the VR builder's own tool (`tools/xrhides.mjs`: the same harness, emulator and hand; my script is `out/work/r48/h21.mjs`, not in the bundle). The body stands at the spot's way in [32.4, 35.85], the head 1.7 m up. Night number 2 has H21 open, night number 3 has it shut (the rules' own draw). The hand is PUT at the bar by the tool; nobody played it.

Now (the record of 99caa18):

| The night | The bar's place, as the page has it | Taken from the room's record | The way the edge is drawn aside | How far it is drawn, m | The middle of the stand-in cloth | A hand put at the bar: counted near | The hand does the edge: what follows | The game's line after it |
|---|---|---|---|---|---|---|---|---|
| open | [33.04, 1.05, 35.595] | yes | [0, 0, 1] | 0.2 | [33.04, 1.05, 35.775] | yes | the game says "hidden", the rules have the player hidden in H21; out again by the inside edge: "free" | "Left grip on the edge, drawn aside: get out" |
| SHUT | [33.04, 1.05, 35.595] | yes | [0, 0, 1] | 0.2 | [33.04, 1.05, 35.775] | yes | the game says "free": the player is NOT hidden | "Cloakroom rail: rail empty" |

Before (the record of `rooms-b-47`, on the same page; the shut row is from my first run, in which my tool's own press had put the flashlight out, which changes no state):

| The night | The bar's place, as the page has it | Taken from the room's record | The way the edge is drawn aside | How far it is drawn, m | The middle of the stand-in cloth | A hand put at the bar: counted near | The hand does the edge: what follows | The game's line after it |
|---|---|---|---|---|---|---|---|---|
| open | [32.9, 1.05, 35.85] | yes | [0, 0, -1] | 0.2 | [32.9, 1.05, 35.67] | yes | the game says "hidden", the rules have the player hidden in H21; out again by the inside edge: "free" | "Left grip on the edge, drawn aside: get out" |
| SHUT | [32.9, 1.05, 35.85] | yes | [0, 0, -1] | 0.2 | [32.9, 1.05, 35.67] | yes | the game says "free": the player is NOT hidden | "Cloakroom rail: rail empty" |

- Open night, now: the page takes the place from the room's record (`given`, none `refused`). The game's line at the way in: "Left grip on the edge, drawn aside: hide in here (Cloakroom rail)". The stand-in cloth, 0.36 m wide, now hangs from the coat's edge across the gap (before: from the middle of the gap toward the coats). A hand at the bar is counted near; drawing the edge aside hides the player in H21; the inside edge lets the player out again.
- **A shut spot offers a grip: yes, reported as you asked.** On the night H21 is shut the game's line is "Cloakroom rail: rail empty" and no coat hangs, yet the bar and the stand-in cloth are still drawn at the grip, a hand there is counted near, and the hand can do the edge. The player is then NOT hidden (the game stays "free"). With the rail empty the bar and the cloth hang in the air (picture 3). It was the same before this change at the old place, so the change did not make it. Whether the edge should be left out on a shut night is not in my files (the bar is the VR builder's, `src/xr/way.js`); I changed no rule and nothing else. Your mail 517: you passed it to the VR builder as R396.
- The two nights (your mail 517): the night's number (`seed`) 2 has H21 open, 3 has it shut; my tool takes the first number whose night has the spot open with the next night's shut. Shut by the rules' draw in 2: H2, H3, H5, H11, H13, H17, H19; in 3: H1, H4, H12, H13, H17, H20, H21.

## Can it be reached from the way in

| | Before | Now |
|---|---|---|
| From the body at the way in [32.4, 35.85] to the grip, on the map | 0.500 m | 0.689 m |
| From the head there (1.7 m up) to the grip, in space | 0.820 m | 0.947 m |
| The nearest standing place from which the game has H21 in front | 0.35 m, at [32.55, 35.85] | 0.49 m, at [32.55, 35.6] |
| Such places within 0.5 / 0.6 / 0.7 / 0.8 m of the grip | 38 / 74 / 132 / 204 | 4 / 31 / 76 / 153 |

- The standing places: 1,387 places of 0.05 m (3.47 square metres) where the body fits on free floor and the game has H21 in front; the way in is one of them. Counted without a browser by `out/work/r48/places.mjs`, which copies the "in front" rule of the VR builder's `tools/xrreach.mjs`; I did not run that tool beside it.
- In the tool the grip is reached from the way in: the hand is put at the bar and the page counts it near. But the tool's hand has no arm: it goes where it is put. The grip is now 0.19 m farther from the way in on the map than it was, to the north-east, beside the coat. **Whether a real arm reaches it from the way in without a step is UNKNOWN** until Brandon plays it in the headset. I did not find it out of reach by any rule of the game, so I report the numbers and no blocker.
- STATED, the game's own numbers (`src/xr/numbers.js`, `config/rules.json`), not changed: the hand takes the bar within 0.14 m of it (`way.grip`); the edge is offered up to 1 m (`way.far`); `hand.reach` 0.35 m.

## The checks

All on commit 99caa18. The first five ran with the room records folded into `data/rooms.json` in my clone only (that file is not in the bundle); the tree was put back and is clean.

| Check | Tree | Ended (MT, Dec 16) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 99caa18 with the records folded in my clone only | 11:56 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 11:58 AM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 12:01 PM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 12:12 PM | "PASS" (both settings) |
| `npm run feed` | the same | 12:27 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 99caa18, the one sent** (nothing folded) | 12:28 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 12:30 PM | "SMOKE PASS" |
| `npm run gate` | the same | 12:30 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 3334 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip 99caa18 (nothing folded) | 12:30:40 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 12:30:41 PM; 12:30:40 PM | "OWN THINGS PASS"; "OWN THINGS PASS" |

- The five hashes are the five of `build` 507d42a by itself (run for `rooms-b-47`, Dec 15; `build` in my clone has not moved, so I did not run it again).
- The gate fails on "branch" only.

## Measure rows

The Lobby's point, `rooms-b-47` against the tip (both with the records folded in my clone):

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `lobby`, Quest, `rooms-b-47` (5a326c7) | 81 | 22 | 239,304 | 140 | 360,459 | 47 | 131 | 59 | 236.6 | 15.5 | under |
| `lobby`, Quest, the tip 99caa18 | 81 | 22 | 239,304 | 140 | 360,459 | 47 | 131 | 59 | 236.6 | 15.5 | under |
| `lobby`, desktop, `rooms-b-47` (5a326c7) | 97 | 22 | 511,322 | (one eye) | (one eye) | 51 | 136 | 76 | 428.1 | 43.6 | under |
| `lobby`, desktop, the tip 99caa18 | 97 | 22 | 511,322 | (one eye) | (one eye) | 51 | 136 | 76 | 428.1 | 43.6 | under |

- All 14 rows (seven points, two settings) are under budget. Against `rooms-b-47`: no number of any of the 14 rows differs.
- The heaviest frame of two eyes on Quest: 148 calls, at `armour` (the working budget is 200).
- `--start --size 640x360`: "PASS" on both settings, no error, the same pictures twice. Counts: Quest: programs 365 at ready and 365 at dawn, geometries 190 and 190, textures 67 and 67; desktop: programs 210 at ready and 210 at dawn, geometries 200 and 200, textures 84 and 84. At `rooms-b-47`: Quest: programs 365 at ready and 365 at dawn, geometries 190 and 190, textures 67 and 67; desktop: programs 210 at ready and 210 at dawn, geometries 200 and 200, textures 84 and 84.
- The feed: "FEED PASS". The Lobby's camera: 1, Lobby: mean 74.7 of 255, 99.4 in 100 over 16; its picture's mark is the one of `rooms-b-47` (yes).
- **Not explained: the feed's mark of 2 pictures is not the one of `rooms-b-47`**, though the check passes and every other value of the feed's record is the same (the steps, the means, the shares): camera 3, Armour hall: be56673f0b392c8f then, 49a57e277d24bf92 now (mean 80.4 then, 80.4 now); camera 9, Loading dock: 2afadf8d3bf6d81b then, 3e23814c3053110b now (mean 72.8 then, 72.8 now). Neither is the Lobby's camera. Nothing of those rooms differs between the two commits (the commit names the Lobby's file and record only), the same rooms were folded both times, and the mark was the same in `rooms-b-46` and `rooms-b-47`. The tool's head says two runs on one machine give the same marks. The cause is UNKNOWN: I have no picture of the earlier run to lay beside this one (the tool writes over them). While this feed ran I read logs and wrote small text files on the same machine; whether that matters is UNKNOWN. The five hashes of the Film setting are not touched by this. I am running the feed once more on the same tree now, alone on the machine, to see whether the marks repeat, and send one short note with what it gives.
- Not given again, since nothing of the room is built anew: the room's draw calls thing by thing, the stand-ins' sheet and the standcheck numbers (as in `rooms-b-46`). The Lobby's measure point is the one on `build`: `lobby`, eye [39.5, 1.62, 30.5], aim [28.6, 1.8, 35.6].

## The pictures

Four JPGs, quality 88, 1,600 wide. Each is both eyes of the emulated Meta Quest 3 as the page gives them (1,600 by 800), the head tipped 25 degrees down from the way in, with a strip of plain words added under it. In pictures 1 to 3 I drew a thin white ring with the words "the grip (ring added by me)" in the LEFT eye round the bar a hand takes; the right eye is as drawn. Nothing else of a picture is changed. Each was looked at three ways (480 wide, full size part by part, brightened four times). What is wrong is said plainly; I judge no fault.

1. `rooms-b-48-1-after-open.jpg` (156,594 bytes): AFTER, the open night, the hand at the grip, flashlight on. mean 35.7 of 255, 38 in 100 of the pixels over 16, the darkest 4.9, the brightest 235.6, pixels of 250 or more: 0.
   - At 480 wide: two dark eyes, each crossed by the game's green frame (its mark of an open spot); a pale disc of the flashlight on the wall behind; a small grey square with an amber dash at its left edge. My ring is found; the game's line of words is too small to read.
   - Full size: the amber bar stands at the left edge of the grey cloth, the dark glove over its lower part. **The coats cannot be told from the board beside them: both are near black.** So the picture shows the bar beside a black shape; that the black shape next to the bar is the coat is MEASURED from the pixel beside the bar (at x 265, y 420 of the left eye: (2, 5, 14) on this night, (8, 14, 30) on the shut night, where the wall shows there), not seen. The cloth is a flat grey sheet with hard edges and a pale wedge of the flashlight on its top right corner. The flashlight's disc has rings in it and lies on the wall, not on the coats; the game's words lie on the disc and are hard to read in the left eye. The green posts cross the whole view. The right hand is a black shape at the bottom.
   - Four times brighter: the floor's pattern comes out blue; the board and the coats stay one dark mass; the words burn out. Nothing pale that was not seen at full size.
2. `rooms-b-48-2-before-open.jpg` (145,089 bytes): BEFORE, the same night and view with the record of `rooms-b-47`. mean 36.3 of 255, 39 in 100 of the pixels over 16, the darkest 4.9, the brightest 235.6, pixels of 250 or more: 0.
   - At 480 wide: as picture 1, the grey square lower and further left, the amber dash at its RIGHT edge.
   - Full size: the bar stands in the open gap with the wall's skirting and the floor behind it: the hand holds nothing. The cloth reaches from it to the left, over the coats. My words sit on the cloth, grey under white: readable, weaker than in picture 1. The other flaws as in picture 1.
   - Four times brighter: my words on the cloth nearly wash out; nothing else new.
3. `rooms-b-48-3-after-shut.jpg` (149,732 bytes): AFTER, the SHUT night, the hand at the grip, flashlight on. mean 27.2 of 255, 47 in 100 of the pixels over 16, the darkest 2.1, the brightest 234.0, pixels of 250 or more: 0.
   - At 480 wide: brown boards across both eyes (the game's mark of a shut spot), the line "Cloakroom rail: rail empty" readable, and behind the boards the same grey square with the amber dash.
   - Full size: **the bar and the cloth hang in the air**: no coat is there, the wall shows between the left board of the cloakroom and the bar. A brown board crosses the foot of the bar and the glove. The hand is at the bar and the bar is amber, as on the open night.
   - Four times brighter: the same; the cloth is the palest thing after the flashlight's disc.
4. `rooms-b-48-4-after-open-dark.jpg` (122,025 bytes): AFTER, the open night, the flashlight OFF, the hands at rest, as drawn. mean 22.1 of 255, 24 in 100 of the pixels over 16, the darkest 1.8, the brightest 228.9, pixels of 250 or more: 0.
   - At 480 wide: nearly all dark; the green frame, the game's words and the grey square with a pale bar are all that is seen.
   - Full size: the bar is pale grey (no hand is near it). **In the dark the cloth and the bar are the brightest things in the room after the words**: they look lit from inside, not by the room. The coats and the cloakroom's boards cannot be made out. A dark hand shows at the left of each eye, across the green post.
   - Four times brighter: the wall, the boards and the floor come out dark blue; the coats are still one mass with the left board. No pale mark.

No picture has a pixel of 250 or more of 255 before my ring and words were added. The pictures are of my clone with the record folded in: on `build` the grip stands at the new place once the Play settings builder has folded the Lobby's record.

## What I decided, and the readings I took

- "Change the grip only": the point, its comment and the stop-check that held the old point. The stop-check could not stay as it was (it stopped the build). It says the game's six coat numbers again in my file; nothing reads the game, so if the game moves the coat, my point stays behind and my file does not notice. Said in the file too.
- "An in-game picture with the grip indicated": the page of the game in the emulated headset, with a ring drawn by me round the bar. I sent the before, the shut night and a dark one as well, since Brandon sees them.
- "The actual way in": the map's way in of H21, [32.4, 35.85] (`data/map.json`, `ex`, `ey`).
- "Record-only delta": only the record among the BUILT things changes; the room's file changes too, as you asked ("in the Lobby recipe and room record").
- I did not merge the newer `build` and did not run `build`'s own five hashes again.

## Open

- New, with the VR builder as R396 (your mail 517), not mine: on a shut night the edge is still offered at H21 and hangs in the air; taking it does not hide the player. The same before the change. No rule changed.
- New: whether a real arm reaches the new grip from the way in is UNKNOWN (0.689 m on the map, 0.947 m from the head).
- New, a look only: in the dark the stand-in cloth and bar look lit from inside (picture 4). Not mine; I judge no fault.
- Carried, not chased (your mails 449 and 500): the grips of H11, H12, H17 and H18; the J7 leaf in the dark; 0.25 m at the case door; the pale panel, keys, lens, clips; H17 at 6 m; the bench lamp's flaws; the lens's white mark and the light near S13; H22 rows; 462-1. A real Quest 3: UNKNOWN.
- New, not explained: the feed's marks of cameras 3, 9 differ from `rooms-b-47` (see "Measure rows"). One more feed run is going; a short note follows.
- No `REQUEST:` line.

## GitHub

- `build` on GitHub: ce7438b, read at 12:31 PM MT, Dec 16 (a look only, into FETCH_HEAD; nothing merged). It is 143 commits past the `build` my branch holds (507d42a). It holds `rooms-b-45` (256aed3): yes; `rooms-b-46`: no; `rooms-b-47`: no.
- Files of my six rooms that differ between my tip and that `build`: `data/rooms/lobby.json`, `pipeline/blender/rooms/dock.py`, `pipeline/blender/rooms/lobby.py`, `public/rooms/lobby.glb`, `public/rooms/lobby_air.exr`, `public/rooms/lobby_light.exr`: all of them are what `rooms-b-46`, `rooms-b-47` and this bundle carry and that `build` does not hold yet.
- `pipeline/blender/room.py` on that `build`: blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf (the one I built with).
- The game's coat on that `build` (`dressOf`, the two lines with the gap, the length and the coats' places): the same as on my tip. `src/xr/way.js`: the same file.

## Times (MT, Dec 16)

- Your mail 503: about 11:13 AM. The change, two builds, the commit: 11:17 to 11:19 AM. The looks in the emulated headset: 11:20 to 11:55 AM (my first try to count standing places inside the page was far too slow and was done again without a browser; my first pictures had the flashlight put out by my own tool's press and were taken again).
- The checks: 11:55:13 AM to 12:30:41 PM.
- This mail: 12:34 PM.

## Next

This is the one bundle you asked for. One feed run more is going (about 15 minutes, see "Measure rows"); one short note follows with its marks. Then I stand down until another scoped room item (your mail 517): no other work, no push, no credits.
