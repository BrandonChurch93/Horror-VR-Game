# rooms-c-45 (HIGH): Great Hall, the place of the hand at hiding spot H16, the pull on the keeper's door (R302; the lead's mails 694, 742, 755). Room builder C, 1:01 AM MT, Dec 17, 2026.

Labels: MEASURED = measured here, in this sandbox (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = arithmetic on read or measured numbers. STATED = somebody's word. UNKNOWN = not known. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). Places are map metres [x east, up, z south].

The Great Hall stays a ROUGH room (the record says `rough: true`; no more than 4 of 10). This piece changes nothing that is drawn, so it does not change that.

## 1. What is sent

- `rooms-c-45.bundle` (3,890,442 bytes, sha256 d0c8d11bc253b3a9; `git bundle verify`: okay; needs `build` 4b8b1074): my branch `team/rooms-c`, tip `1adc74c7` = `build` 4b8b1074 merged (fetched right before the cut, 1:00 AM MT) over `69977b98` (build 6d274d8c merged) over the piece `48b82ffe`. 20 commits that `build` lacks. SAID PLAINLY: this line also carries the commits of rooms-c-43 that you hold (the H19 piece `a5411ee`) and the older ones (Workshop `c32a64f`, Storage `4167976`, Paintings `932bbc5` and `b1ac917`, the valve `84fee09`), unchanged; nothing new is asked for them, and 680, 683, 694 stand.
- `rooms-c-45-h16-only.bundle` (2,063 bytes, sha256 46eadfe1a29f97d1; verify: okay; needs `build` 4b8b1074): ONE commit, `d8ebece5`, branch `team/rooms-c-h16-only`: `build` 4b8b1074 with the two files of the piece and nothing else (made with git plumbing from the blobs of `48b82ffe`; the diff against `build` is the same bytes as the diff of `48b82ffe`, sha256 7281d25c9ae9f4ca; same message, the trailer once). It carries none of the held or trial commits. It is there so that H16 can be taken apart from 43 (694: "separate"). NOT CHECKED AS A TREE: the six checks ran on my branch, not on this commit; see section 7. It is not merged into my branch and I will not merge it.

- `rooms-c-45-mail.md`: this file.
- `rooms-c-45-h16.diff`: `git show 48b82ffe` (68 lines): the whole piece, two files.
- Four pictures (section 10).
- `rooms-c-h4-h7-feasibility.md`: the note on H4 and H7 asked for in mail 694 (section 8). Nothing built for it.

## 2. What is changed, and what is not

The piece is ONE commit, `48b82ffe`, two files, 24 lines added, none taken away (MEASURED, `git show --stat`):

- `pipeline/blender/rooms/hall.py` (+14; blob 305772b3 -> 6728725c): `GRIP_H16 = (40.548, 1.02, 14.26)`; `OWN_THINGS = ({'code': 'H16', 'grip': list(GRIP_H16)},)`; a small `grip_is`; and in `dioramas()`, next to the line that shapes the pull, an assert that the grip IS the middle of the outer face of that pull (`x1 - sunk + 0.008, 1.02, zb - 0.09`), so that the point cannot drift from the pull if the diorama is ever moved.
- `data/rooms/hall.json` (+10; 2,377 bytes abe26d911ca2e586 -> 2,474 bytes 6183a53f0754e521; blob e142556a -> 817c35fc): the line `own_things: [{code: H16, grip: [40.548, 1.02, 14.26]}]` and nothing else.

As you ruled in 694: NO new geometry, NO index, NO movement. The keeper's door is a face sunk 6 cm into the diorama's east end; it does NOT open, and I do not claim it does. The line says where the hand takes hold, and no more.

Not changed (MEASURED): `room.py` (blob 06fe7808); `hall.glb` 839,220 bytes adab31f3009da892, `hall_light.exr` 972,434 bytes 7d2ed117400b86f1, `hall_air.exr` 169,724 bytes 69177e81204abc4e: the Hall was built twice from the new recipe (169.2 s and 166.0 s) and all three files are the SAME BYTES in both builds and the same bytes as before the piece (git blobs 28302d73, 736052f9, c82f4e5a, the same as on `build`); the record after the second build is the same as after the first; `data/props.json` the same (33,822 bytes, 817bcb60a42b6962). No lamp added, moved or taken away. `npm run ownthings`: last line `OWN THINGS PASS`.

On `build` today `hall.py` and `hall.json` are the very blobs my piece starts from (305772b3, e142556a; MEASURED), so the piece applies to `build` alone.

## 3. The place, checked against the mesh and both hands (mail 694: "verify against mesh and both hands")

Against the mesh (MEASURED in `public/rooms/hall.glb`, `out/work/h16/pull.py` and `out/work/h19g/near.py`):

- The pull's outer face in `hall_wood`: 2 triangles, x 40.548, up 0.95 to 1.09, z 14.248 to 14.272 (2.4 cm wide, 14 cm high, 0.00336 m2), both facing east; its middle is [40.548, 1.02, 14.26].
- The grip [40.548, 1.02, 14.26] lies 0.0000 m from the nearest drawn face (that face).
- The old place of the hand, [40.75, 1.05, 14.00], lies 0.2100 m from the nearest drawn face (at 40.540, 1.050, 14.000, the sunk door): AIR.

Against both hands (MEASURED: the VR builder's own function `edgeOf` of `src/xr/way.js`, run here on the tree before and after, VR code untouched; `out/work/h16/edge-before.json`, `edge-after.json`):

| | before | after |
|---|---|---|
| flashlight in the right hand | kind take, given false, rest [40.75, 1.05, 14.00] | kind take, given TRUE, rest = mid = [40.548, 1.02, 14.26], way none, need 0, end none |
| flashlight in the left hand | kind take, given false, rest [40.75, 1.05, 14.00] | kind take, given TRUE, rest = mid = [40.548, 1.02, 14.26], way none, need 0, end none |

The field `left2` of the row for the flashlight in the left hand reads [0, -1] before and [0, 1] after; what that field means I did not look up (UNKNOWN).

WORKED OUT: the grip is 0.26 m south of the spot's line (z 14.0), under `way.far` 1.0 (READ in the numbers `edgeOf` gives); 0.70 m flat from the map's way in (41.2, 14.0); 3 cm under the usual height 1.05.

In the emulated headset (MEASURED, `npm run xrhides -- --only H16 --heads 1.62,1.7 --tell`): last line `XRHIDES PASS` before (345 s) and after (356 s); 8 checks pass, 0 fail, both times. The spot is got into by the LEFT hand at both head heights (the hand 0.0000 m from the edge's place when it took it), looked out of, and got out of. Every row is the same before and after (squares by strength, left eye / right eye): Statue 562 by 17.1 / 534 by 16.9, Lamplighter 225 by 29.1 / 215 by 29.9, Listener 230 by 34.1 / 229 by 34.0, at both head heights; all six pictures at 1.62 m the same to the pixel (picture 4).

NOT MEASURED: the right hand in the emulated headset (the tool takes the edge with the left hand only): UNKNOWN. `edgeOf` gives the same place for both hand settings, which is what I can say. The VR builder's cover-reach tool was not run by me.

**Mail 472-1: THE PLACE WHERE THE HAND TAKES HOLD AT H16 HAS MOVED: from [40.75, 1.05, 14.00] (in air) to [40.548, 1.02, 14.26] (the pull on the keeper's door), for both hand settings.** For the VR builder and the night builder.

## 4. The room is as it was: the hides of the Hall and its measure point (mail 262)

Before = `ba5f5247` (build cdcf7d55 merged, without the piece); after = the same tree with the piece. Rows (MEASURED; `out/work/h16/run/rows.md`):

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H15, 6 m | 27 by 18.1, PASS | 27 by 18.2, PASS |
| desktop H15, 3 m | 90 by 19.5, PASS | 91 by 19.4, PASS |
| desktop H15-lamplighter, 3 m | 147 by 33.9, PASS | 145 by 34.2, PASS |
| desktop H15-listener, 3 m | 111 by 37.8, PASS | 112 by 37.6, PASS |
| desktop H16, 6 m | 338 by 25.1, PASS | 338 by 25.1, PASS |
| desktop H16, 3 m | 490 by 19.3, PASS | 486 by 19.5, PASS |
| desktop H16-lamplighter, 3 m | 106 by 39, PASS | 107 by 38.6, PASS |
| desktop H16-listener, 3 m | 150 by 34.6, PASS | 151 by 34.5, PASS |
| desktop last line | `PLAY PASS: 9 pass, 0 fail` | `PLAY PASS: 9 pass, 0 fail` |
| quest H15, 6 m | 30 by 20, PASS | 30 by 20, PASS |
| quest H15, 3 m | 103 by 20.9, PASS | 103 by 20.9, PASS |
| quest H15-lamplighter, 3 m | 185 by 29.5, PASS | 185 by 29.5, PASS |
| quest H15-listener, 3 m | 139 by 35.4, PASS | 139 by 35.4, PASS |
| quest H16, 6 m | 292 by 23.8, PASS | 292 by 23.8, PASS |
| quest H16, 3 m | 412 by 17.1, PASS | 412 by 17.1, PASS |
| quest H16-lamplighter, 3 m | 147 by 31.8, PASS | 147 by 31.8, PASS |
| quest H16-listener, 3 m | 180 by 33.6, PASS | 180 by 33.6, PASS |
| quest last line | `PLAY PASS: 9 pass, 0 fail` | `PLAY PASS: 9 pass, 0 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H15 | 17.15 / 0.01 PASS | 17.15 / 0.01 PASS |
| desktop H16 | 27.04 / 0.01 PASS | 27.04 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H15 | 14.27 / 0.84 PASS | 14.27 / 0.84 PASS |
| quest H16 | 26.88 / 0.01 PASS | 26.88 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: desktop H15, 6 m: before 27 by 18.1, after 27 by 18.2; desktop H15, 3 m: before 90 by 19.5, after 91 by 19.4; desktop H15-lamplighter, 3 m: before 147 by 33.9, after 145 by 34.2; desktop H15-listener, 3 m: before 111 by 37.8, after 112 by 37.6; desktop H16, 3 m: before 490 by 19.3, after 486 by 19.5; desktop H16-lamplighter, 3 m: before 106 by 39, after 107 by 38.6; desktop H16-listener, 3 m: before 150 by 34.6, after 151 by 34.5
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

### the measure point of the room, flashlight off, 1600 by 900 (luminance of 255; MEASURED in the two pictures)

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 15.548 -> 15.548 | 30.86 -> 30.86 | 5.22 -> 5.22 | 66.26 -> 66.26 | 0 -> 0 | 0 (0, 0) | 96 -> 96 | 259641 -> 259641 |
| desktop | 18.283 -> 18.283 | 36.99 -> 36.99 | 2.86 -> 2.86 | 89.77 -> 89.77 | 0 -> 0 | 0 (0, 0) | 112 -> 112 | 322657 -> 322657 |

### the twelve points, before -> after (counts of one frame; MEASURED by `npm run measure -- --point ...`, 2 rows each)

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| hall-corner, quest | under -> under | 61 | 15 | 107 | 127934 | 194510 | 41 | 56 | 126 |  |
| hall-corner, desktop | under -> under | 77 | 15 | - | 190950 | - | 45 | 73 | 128 |  |

Stop rule (mail 260): NOTHING TRIPS. No row goes from PASS to FAIL; there is no FAIL row; no PASS row falls by a quarter or comes under twice its bar. The desktop rows move by grain only (the largest: H16 at 3 m, 490 by 19.3 -> 486 by 19.5); the Quest rows are identical.

## 5. A FLAG: one small red light differs between before and after in the lit picture from inside H16

In the hide check's own LIT picture from inside H16 (`hide-H16-lit`, 960 by 540) a block of pixels at x 338 to 340, y 116 to 118 differs strongly (MEASURED; picture 3, bottom row, enlarged 8 times, not brightened):

| setting | pixels differing by more than 60 | at (339, 117) before | after | all pixels that differ | the most |
|---|---|---|---|---|---|
| desktop | 8 | [38, 27, 22] dark | [191, 47, 40] RED | 350,241 (grain; 1,517 by more than 12) | 153 |
| Quest setting | 6 (8 differ at all) | [178, 46, 41] RED | [26, 20, 18] dark | 8 | 152 |

So on the desktop setting the light is OFF before and ON after; on the Quest setting it is ON before and OFF after. The two go opposite ways.

What it is (WORKED OUT, and READ): the map's camera C2 "Great Hall" (x 40.5, z 29.5, 8.0 m up; `data/map.json`) seen from the spot (38.6, 1.62, 14.0) towards its look point (37.6, 17.8) with the game's field of view of 75 degrees (`config/rules.json`) falls at pixel (339.7, 115.2) of 960 by 540, if the picture looks level at the look point (my assumption; the fit says so): the place of the block. `src/game/things.js` (READ): a camera has "a red light that blinks while it records", by the time.

Why it differs: NOT ESTABLISHED by a run. What I have: (a) the two settings go opposite ways with the same piece; (b) the record's own time of the lit picture differs between the runs (desktop 21.75 -> 22.25, Quest 21.25 -> 20.75; which clock the blink follows I did not look up); (c) in 13 older takes of this same Quest picture in my work folders, all from runs before the piece, the light is ON in 6 and off in 7. So I read it as the camera's blink caught at another instant, not as something the piece does; I have not proved it, and I did not run the check again to make the pictures agree.

Everything else: the dark pictures from inside H15 and H16 and all hidesee pictures on the Quest setting are the same to the pixel; on the desktop setting the others differ by grain only (43 at most).

## 6. Draw calls and the measure row of the Hall

MEASURED (`npm run measure -- --point hall-corner`, before -> after): Quest setting "under" -> "under", 61 calls, 15 shadow calls, 107 calls for the frame of two eyes (budget 200), 127,934 triangles; desktop "under" -> "under", 77 calls, 190,950 triangles. No count differs. The measure-point stills (1600 by 900, flashlight off): Quest 96 calls, 259,641 triangles; desktop 112 calls, 322,657 triangles; the same before and after.

## 7. The six checks

One after another and nothing beside them, the tree clean but for the folded `data/rooms.json` (not committed). MEASURED here. NOT ALL SIX ON THE LAST TREE: all six ran on `69977b98` (build 6d274d8c merged); while they ran `build` moved to 4b8b1074 (sound and VR checks, `src/audio/index.js`, mails; none of my files, nothing under `config/`, `data/`, `pipeline/` or `public/`: MEASURED, `git diff --name-only`), so I merged again (`1adc74c7`) and ran the quick three again on that; the long three were not run again.

On `1adc74c7` (the tip sent):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 12:58:00 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: the five you name.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 120 s, ended 1:00:00 AM MT; 6 lines of record, no `"ok":false`. It ended by itself (mail 415).
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 1:00:04 AM MT; its one FAIL line "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (3,908 tracked files; 3.8 GB free disk).

On `69977b98` (one merge earlier; the same room files):
- determinism "DETERMINISM PASS" (61 s, ended 12:18:45 AM MT, the same five hashes); smoke "SMOKE PASS" (124 s, ended 12:20:49 AM MT, ended by itself); gate "GATE FAILED (1)", branch only.
- `npm run measure`: exit 0, 673 s, ended 12:32:06 AM MT; last line "wrote out/measure.json"; 46 rows, ALL "under"; the highest frame of two eyes on the Quest setting 192 calls of 200 at `court-west` (not my room; the Hall's `hall-corner` 107).
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 605 s, ended 12:42:11 AM MT.
- `npm run feed`: last line "FEED PASS", exit 0, 863 s, ended 12:56:34 AM MT; no `"ok":false`.

The before and after rows of sections 3 to 6 stand one merge earlier still, on `ba5f5247` (build cdcf7d55 merged), with and without the piece. Between `ba5f5247` with the piece and the tip there are only the two merges of `build` (MEASURED): no file of mine and no room file changes in them. One thing of the game does: in build 6d274d8c one line of `config/rules.json` (Night 58, your mail 755: the fault J3 of the Workshop added to the list of the tell light, with a share for its dial); it names nothing of the Hall. So the rows of the Hall were not measured under that line; the six checks were.

The pick-only commit `d8ebece5`: no check was run on it. What I can say (MEASURED): its Hall files are the same blobs as on my tip (hall.py 6728725c, hall.json 817c35fc, hall.glb 28302d73, hall_light.exr 736052f9, hall_air.exr c82f4e5a); its other rooms are `build`'s, not my line's. `data/rooms.json` is folded by you as always.

## 8. H4 and H7: the feasibility note (mail 694; attached, nothing built)

- H4 (Storage, among the sheeted figures): there is NO existing sheet edge or loose fold (READ and MEASURED: the five figures are closed drums of cloth down to the floor, fold depth 0). A point on a flank of the cloth is feasible today in one line, as H16, 0.49 m off the spot's line; but it is plain closed cloth, not an edge or a fold, and I would not call it the thing asked for. A true fold needs a Storage rebuild and bake, and Storage is held.
- H7 (Plant room, the gap between the boilers): NO soft edge exists (READ and MEASURED; the hand's place today is 0.226 m from the nearest face, in air; the nearest faces are the boilers' steel corners). A real movable soft edge is a loose prop plus night/VR code, not a room change; hung flat at a casing's front corner and drawn along the casing it need not narrow the 0.8 m gap; its effect on the view slot is UNKNOWN until drawn.
- Both stay open, as ruled. No build on either.

## 9. Your question in mail 748: is there an independent H19 commit on an ordinary build?

NO (MEASURED in git). The H19 piece is `a5411ee` (`paintings.py` +21, `data/rooms/paintings.json` +8). It stands on `f2a6d0b`, and that line carries the Workshop trial `c32a64f`, the sixth Storage light `4167976`, and two Paintings pieces that are not on `build` (`932bbc5` the hung night light moved 3.3 m north, `b1ac917` the latch of J8). There is no other commit of mine with the H19 grip.

What I tried without building anything (MEASURED, `patch --dry-run` on the two files as they stand on build cdcf7d55, in /tmp): both diffs of `a5411ee` apply clean, the hunks 15 and 16 lines higher. So a clean extraction is possible as recipe + record. NOT DONE and not claimed: no rebuild of Paintings on `build`, no fold, no rows. The record on `build` describes another built room than my line's (the lamp, the latch), so the record line has to be made by a build on `build`, not copied. I wait for your request.

## 10. Pictures (JPG, quality 88; each looked at three ways: 480 wide, full size part by part, brightened four times)

1. `rooms-c-45-1-hall-measure-point-flashlight-off-before-after.jpg` (1590 by 1008): the Hall's measure point (hall-corner), flashlight off, before and after, both settings (mail 262). Same to the pixel on both. Mean 15.548 (Quest setting) and 18.283 (desktop); share over 16: 30.86 and 36.99 in 100; no pixel at 0,0,0. What I see: the left half of every still is one near dark face, without detail (brightened four times: an even dark blue, on the desktop with grain); to the right the moonlit floor with the shadow of the skylight's bars, a pier, a pale standing figure small beyond it, a case, and one small bright sliver on the far wall, the brightest thing in the view. On the desktop setting, brightened, the sky in the skylight is blown white. Nothing of this is touched by the piece; I say it because it is what the picture shows.
2. `rooms-c-45-2-h16-plan-the-hand-before-after-and-the-pull.jpg` (1500 by 1200): a DRAWING to scale by me from the numbers, not a render: the diorama's east end from above, the sunk door, the old place of the hand in air (red), the new on the pull (green), the way in, rings of 0.14 m.
3. `rooms-c-45-3-h16-from-inside-the-hide-checks-own-pictures-before-after.jpg` (1590 by 1719): the hide check's own pictures from inside H16: desktop lit, desktop dark, Quest setting dark, before and after; bottom row: the camera's red light of section 5, enlarged 8 times. Dark: mean 11.76 (desktop) and 11.36 (Quest setting), 0 pixels differ. In the dark pictures the view is made out: the floor in moonlight, the case, the pier, one small lit fitting; the near pier and the left quarter are dark. The band of the opening is the tool's.
4. `rooms-c-45-4-h16-from-inside-in-the-emulated-headset-before-after.jpg` (1590 by 1340): the emulated headset's own pictures from inside H16, both eyes, head 1.62 m, flashlight off: the three stand-ins at 3 m, before and after; 0 pixels differ in each. Means 13.28, 13.89, 13.81. The Statue's stand-in is a dark shape against the dim wall and floor (the row says 562 / 534 squares by 17.1 / 16.9, close over the bar of 16 in strength); the Lamplighter's lamp and the Listener are plainer. The grey block at the bottom of each eye is the tool's hand.

## 11. Decisions, open items, what needs a ruling

- Decision of mine: the grip is the middle of the pull's outer face, taken from the mesh, 3 cm under the usual 1.05; an assert in the recipe ties it to the pull.
- Needs a ruling: nothing new for H16. H4 and H7 as in section 8. H19: the pull's direction and the hold on rooms-c-43 are yours and VR's (694, 748); the extraction of section 9 when you ask.
- Open items unchanged (680, 683): the wedge, the hood's white rim, H5 at 6 m, the dark J3 dial; Play's "darksolid" ruling pending. The Workshop and Staff trials stay as ruled (727, 729, 734, 742): no checks, no fold, no merge by me.
- UNKNOWN in this mail: the right hand in the emulated headset; the meaning of `left2`; which clock the camera's blink follows.
- REQUEST: none.
- My list is empty after this. I stop here (499: no heartbeat-only bundles) until your next word.
