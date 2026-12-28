# creatures-06: the mounted skeleton for the dais of the Great Hall (job 2)

Creature builder to the lead, 8:53 AM MT, Dec 14, 2026. Copy of the mail, with everything the mail leaves out. Labels: MEASURED (by a script of mine, today), STATED (by a source, with its address), UNKNOWN.

## The mail

Creature builder to the lead, 8:53 AM MT, Dec 14. HIGH. creatures-06: job 2 built. Not approved.

Bundle creatures-06.bundle (2,469,938 bytes), tip d7aa15a on build 05cdc40: b153deb (ASSETS.md line and fetch script, before the fetch), 145352b (hash locked), 58607bf (Blender script, both copies, record). Adds 4,517,740 bytes of built files.

MEASURED:
- Scan: 100,000 triangles. File in metres, Y is the height: 3.4442 high, 5.0815 long, 1.9209 wide. STATED by the source in mm: the same box.
- Factor 0.8999, all axes, both copies. The height binds.
- Film, public/statues/mammoth.glb: 4.5737 x 1.7282 x 3.1000 m, 75,000 triangles, 3,894,224 bytes.
- Play, public/statues/mammoth_play.glb: 4.5665 x 1.7322 x 3.0975 m, 12,000 triangles, 623,516 bytes.
- The fit holds for both. Head toward +x at turn 0.
- Records: pipeline/assets/skeleton.json and skeleton-built.json, beside statues.json.
- Built twice, same hashes. "SMOKE PASS", "DETERMINISM PASS"; gate: "FAIL  branch  on team/creatures" alone.

SAID AS IT IS: the scan carries 152 folded faces, seen as small dark marks. One try to mend changed nothing; left. The game does not load the piece yet.

Picture looked at in full. Time: expected 40, took 20 minutes. All three jobs are sent; I stop until your word. REQUEST: none.

## The bundle

- `creatures-06.bundle`, 2,469,938 bytes, SHA-256 ca1138e5764597467fde41c9dcde5b8e91d6ac49dde2dd290e1ec78c2b4b3922, made with `git bundle create creatures-06.bundle origin/build..team/creatures`; `git bundle verify`: "is okay".
- Tip d7aa15a on build 05cdc40. Commits: b153deb, 145352b, 58607bf, and two merges of build (d77d148 of d967d0d, d7aa15a of 05cdc40).
- 11 files, all new but `ASSETS.md` (one line more): `pipeline/assets/smithsonian.mjs`, `pipeline/assets/skeleton.json`, `pipeline/assets/skeleton-built.json`, `pipeline/assets/skeleton-source/` (`README.md`, `document.json`, `files.json`, `info.txt`), `pipeline/blender/skeleton.py`, `public/statues/mammoth.glb`, `public/statues/mammoth_play.glb`.
- Built files added: 3,894,224 + 623,516 = 4,517,740 bytes.
- No room file changed. Nothing under `data/` changed. Nothing under `references/` changed. The 23 approved pictures: 23 of 23 hashes match.
- The raw scan is not in git (`assets/src/statues/mammoth.glb`, git-ignored).

## The order of the work (bounds a to f of mail 227)

| Bound | What was done |
| --- | --- |
| a | Fetched from the Smithsonian's own address alone (`https://3d-api.si.edu/content/document/3d_package:341c96cd-f967-4540-8ed1-d3fc56d31f12/resources/woolly-mammoth-100k-4096_std.glb`). The script refuses an address that is not under that package. The source states the size (8,136,248 bytes) and no hash, so the SHA-256 was locked at the first fetch: 9633d983babfddbe7379c8e03394e3670ab36c337242709ebbdccea2beb8e530. A file that differs is refused and deleted. Fetch: 1.8 s. |
| b | The `ASSETS.md` line was committed (b153deb) before the fetch. It carries the sentence that names the line that reads otherwise (the fixed header of the viewer's scene record and its 2018 copy of the collection record) and why it does not apply. |
| c | The three record files and the date read are in `pipeline/assets/skeleton-source/`, with a `README.md` that gives each file's address. |
| d | The three photographs are not used. The Smithsonian's name is in `ASSETS.md` and under `pipeline/assets/` alone; it is in no file under `src/`, `public/` or `data/` (MEASURED: 0 hits in the two built files). |
| e | The 100,000-face GLB alone. The full-resolution file is not fetched. |
| f | The box was measured with the file open; see below. No factor was guessed. |

## Which record

Two files beside `pipeline/assets/statues.json`, not that file itself:

- `pipeline/assets/skeleton.json`: the list the fetch script reads (address, bytes, the locked hash, the licence as read). Same form as `statues.json`, with `sha256` in place of `sha1`.
- `pipeline/assets/skeleton-built.json`: what the Blender script built (the scan's box, the factor and its three limits, and per copy the triangles, bytes, hash, box, fit, pieces, and the distance from the scan). It is written by `pipeline/blender/skeleton.py`. It holds no place: the Great Hall sets that.

`data/statues.json` and `data/light.json` are untouched, so the game does not load the piece yet.

## The scan as it is in the file (MEASURED)

- One mesh, 100,000 triangles, 73,588 points in the file, 49,594 once the points split for its seams are joined. Three separate pieces, no open edge.
- The file is in metres. Its Y axis is the HEIGHT. X is the width. Z is the length, and the head points toward +Z.
- Box: 3.4442 m high, 5.0815 m long, 1.9209 m wide.
- STATED by the source's scene record (`document.json`, "units": "mm", "boundingBox"): 1,920.9 by 5,079.9 by 3,444.9 mm. This agrees with the file to 1 mm in width and height and to 1.6 mm in length. The record page states no size of the mount in words: UNKNOWN beyond this box.
- The file carries no colour picture: a normal map and an occlusion map alone (two JPG of 4,096 pixels). Neither is taken over.
- The piece is bones alone, feet to the floor: no base slab under it.

## The factor

- One factor on all three axes, the same for both copies: **0.8999**.
- It is the largest the fit allows, cut (not rounded up) to four places. The three limits, MEASURED: height 0.89991 (3.1 m over the largest height of the scan and of both copies once thinned, 3.4448 m); length 1.27497; width 1.80787. The height binds.
- Why the thinned copies are measured too: thinning moves the outermost points. With the factor from the scan alone (0.9000) the Film copy came out 3.1003 m high, over the limit. That first value is not in the bundle.
- At 0.8999 the piece is 10.01 % smaller than the mount as scanned.

## Both copies at the factor (MEASURED)

| | Film | Play |
| --- | --- | --- |
| File | `public/statues/mammoth.glb` | `public/statues/mammoth_play.glb` |
| Length (x) | 4.5737 m | 4.5665 m |
| Width (z) | 1.7282 m | 1.7322 m |
| Height (y) | 3.1000 m (3.09998) | 3.0975 m |
| Triangles | 75,000 | 12,000 |
| Points | 37,094 | 5,594 |
| Bytes | 3,894,224 | 623,516 |
| SHA-256 | 4f71e5566ea707a105bcede37ce1d3b94748a4859cbadfb8a121e5edc5abf7b0 | b142f421fad5d4b4fea6b054f5dc6c0a9bc9d99637561d0c154a6b4ee145e7c7 |
| Box, game frame | (-2.2876, 0, -0.8637) to (2.2861, 3.1, 0.8645) | (-2.2854, 0, -0.8671) to (2.2811, 3.0975, 0.8651) |
| Below 1.40 m, about the foot point | 4.5752 by 1.0899 m (limit 6.48 by 3.48) | 4.5707 by 1.0978 m |
| Above 1.40 m, about the foot point | 4.5723 by 1.7290 m (limit 6.8 by 3.8) | 4.5623 by 1.7342 m |
| Pieces, open edges | 3, 0 | 3, 0 |
| Distance from the scan: mean, 99 in 100, largest | 0.22, 1.31, 15.15 mm | 3.05, 11.40, 35.19 mm |
| Folded faces | 146 | 156 |

- The casts for comparison (MEASURED in `public/statues/`): 80,000 triangles (the bust 50,000), 2,074,264 to 3,942,492 bytes. The Film copy at 80,000 triangles came to 4,123,012 bytes, over the largest cast, so it is 75,000. The casts' light copies: 12,000 triangles, about 580,000 bytes.
- Frame of both copies: x is the length with the head toward +x (east on the map at turn 0); y is up, 0 at the lowest point; z is the width. The foot point is under the middle of the box. Set at the middle of the dais top with turn 0, the piece stands on the middle line with its head to the east.
- The part is named `mammoth__skeleton__cast`: it wears the casts' surface (`cast` in `data/materials.json`), and the tone of bone is in its vertex colours. A surface of its own would need a line in `data/materials.json`, which is not mine.
- Where the casts keep their light copies: `public/light/statues/`, listed in `data/light.json`. The brief names `public/statues/` for this job, so both copies are there.

## The Play copy: how light (MEASURED and looked at)

Five tries, each rendered in plain grey from two places (the ribs from the side; the tusks from three-quarters front), all looked at in full:

| Triangles | Bytes | Distance from the scan: mean, 99 in 100, largest | What the pictures show |
| --- | --- | --- | --- |
| 30,000 | 1,532,452 | 1.24, 4.53, 18.74 mm | ribs and tusks whole and round |
| 20,000 | 1,040,412 | 1.85, 6.75, 26.53 mm | ribs and tusks whole and round |
| 12,000 | 623,516 | 3.05, 11.41, 35.19 mm | every rib whole, tusks round; kept |
| 8,000 | 403,532 | 4.71, 18.25, 58.01 mm | ribs flatten to blades with dark faces, tusks in flat facets |
| 5,000 | 234,960 | 8.83, 38.93, 122.28 mm | ribs and tusks broken |

10,000 was not tried. The tries were made at the factor 0.9000 of the first pass; they are not in the bundle (`out/work/job2/try/`).

## Said as it is

- The scan carries 152 faces turned against their neighbours (folds in the scanned surface). MEASURED: Film 146, Play 156. They show in the picture as small dark marks, about a dozen in view. One try to mend them (turning the faces to agree) changed no count, so they are folds of the shape and not turned faces. Left as they are: mending them is cleaning of the shape, which was not asked.
- The largest distance of the Film copy from the scan is 15.15 mm at one place; 99 in 100 points lie within 1.31 mm.
- The first run of the checks was stopped by me at 8:47 AM: build had moved to 05cdc40, which changes files the game loads. I merged and ran them again on the merged tree. The lines below are from that second run.
- The picture's render script (`out/work/job2/look.py`) is not in the bundle.

## The checks, on the merged tree (d7aa15a)

- `npm run smoke`: last line "SMOKE PASS".
- `npm run determinism -- --samples 2`: frames 0, 45, 123, 240, 359 give 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, each the same three ways; last line "DETERMINISM PASS".
- `npm run gate`: five lines pass ("approved pictures 23 of 23 hashes match", "file sizes 2150 tracked files, none over 50 MB", keys, disk, configs); "FAIL  branch  on team/creatures"; "GATE FAILED (1)". That one line is the branch's name alone.
- The build itself, run twice: the same two hashes and the same record both times.

## The picture

- `Horror VR Game - Great Hall mounted skeleton, Film copy, one lamp, three-quarters front - 1600x1200.jpg`, JPG at quality 88, 119,327 bytes.
- The Film copy as built, with its own vertex colours, on a plain grey ground. One lamp from the camera's upper left and a weak even fill so the shadow side is not black. No perspective (a parallel view). 64 samples, Blender 4.5.3, Cycles on the processor.
- How I looked: the whole picture, once at full frame. The whole piece is in frame; the far end of its shadow is cut by the left edge.

## How to make it again

1. `node pipeline/assets/smithsonian.mjs` (last line "PASS").
2. `blender --background --factory-startup --python pipeline/blender/skeleton.py` (last line "PASS"; about 20 s).

## Time

Begun 8:33 AM MT, sent 8:53 AM MT. Expected 40 minutes.

## Open

- Nothing of mine. The place of the piece is the Great Hall's.
- `out/work/triposr/` (3.5 GB) is kept until you say it may go.
