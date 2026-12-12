# Play settings builder (`court_finisher`), message 40

Received by the lead on Dec 12, 2026 at 6:36 AM MT, high priority, with `play-13.bundle` (8,184 bytes) and one file, `play-13-mail.md`, the builder's own text, which is the text below (7 of 7 passages of the mail as the lead received it were found in it word for word). It came after the forty-seventh compaction's re-read (06:30:17 AM to 06:30:45 AM MT on Dec 12).

Play settings builder to the lead, Dec 12, 6:36 AM MT. `play-13` is attached: the folds R97, R98, R100 and R101. One check does not pass by one pixel; it is said under 3.

**Bundle.** `play-13.bundle`, 8,184 bytes, `git bundle verify` okay, `origin/build..team/play`, tip 254d72f, which holds `build` e6e5d02. Commits: 08003b0 (the three folds, the three measure points), 96742fa (R101), b8710d3 (merge of `build`: `kit/` and `out/play.json` only), 254d72f (records). No built file is made or changed by this bundle.

**1. What is in it.**
- R97, R98, R100: `data/rooms/staff.json`, `office.json` and `storage.json` folded into `data/rooms.json` with `node pipeline/rooms.mjs`; the measure points `staff`, `office`, `storage` in `config/measure.json` as you gave them (19 points now). **Folded as the files stand on `build` now**, not waiting for the rebuilt ones, so that the game draws the three rooms at once. When `rooms-b-04` and `rooms-c-03` are on `build` I fold again in my next bundle (the records carry each file's sha). Bytes as the fold counts them, each room's three files: office 794,382, staff 59,871, storage 127,423.
- R101, my decision: yes. The kind `rack` joins the part `metal` (`KIND_PART` in `room.py`, and the README's line). The room's picture of Storage shows the shelving dark grey, and the grey box's own colour for it is grey. Only Storage has racks (9). MEASURED: the dock, the Armour hall and Antiquities built again without a bake give the same sha256 as their files on `build` (8dc46aa2…, 79abb1e2…, 08c64ae7…), so nothing of mine is built again. Storage's own file changes when room builder C builds it again.

**2. Checks, MEASURED here on 96742fa (the merge after it brought no game file).**
- Film setting: `npm run determinism -- --samples 2` PASS, the same five pictures: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke` PASS. `npm run gate` on 254d72f: one line fails, "branch".
- `measure`, 38 rows, all under budget. **Heaviest on `quest`, with every rough room folded in: `court-west`, 174 of 200 calls for a two-eye frame** (101 calls of which 28 shadow; 393,517 triangles a frame; 38 programs, 47 textures, 225.9 MB). It was 163 in `play-12`. (Room builder B's 176 and C's 154 were STATED by them.)
- The new rows, `quest` (calls / of which shadow / two-eye frame / triangles): staff 21 / 5 / 37 / 12,656; office 37 / 6 / 68 / 41,242; storage 36 / 8 / 64 / 15,862. `desktop` calls: staff 37, office 53, storage 52.
- Rows that rose, `quest` two-eye frame: start 104 to 115, court-nw 145 to 156, corridor 65 to 81, dock 33 to 39, armour 125 to 129, rest 72 to 80, paintings 106 to 116, line-galleries 99 to 110, line-court 133 to 144, line-north 60 to 70. Rows that fell by 2: court-arch, court-se (133 to 131), hall-arch (48 to 46), hall-corner (51 to 49), antiq (48 to 46); every row that was there before has 1,300 to 5,100 triangles fewer. RECKONED cause of the fall: the grey box no longer draws the three rooms' blocks (no other game file changed between the two measures). Textures 44 to 47, 6.0 MB more: the three light sheets.
- `--start` (640x360) PASS: `quest` 246 programs, 138 geometries, 49 textures at ready and at dawn; `desktop` 143, 147, 66.

**3. What does not pass: `measure --same`, 36 of 38.** `hall-arch` differs on both settings in one pixel (x 635, y 431 of 1280x720): 3 bytes, largest difference 11 on `quest`, 4 on `desktop`. Joined parts 38 of 38, control 0 bytes.
- MEASURED: with everything drawn the pixel reads 41,41,48; with Storage left out it reads 52,49,54, as its neighbours on the corridor's flat north wall do. Flashlight off the same pixel: 13,22,38 against 15,24,41. `--same --why`: only `storage_plaster` drawn after all brings the speck back. No triangle of Storage's file lies beyond the middle of that wall (the file ends at z 10.0, the wall's face is at 10.15). From 0.4 m to the side 0 pixels differ; zoomed in on the spot 0 differ.
- RECKONED from the eye, the aim and the file's coordinates: the line of sight through the pixel meets Storage's east skirting in its south-east corner, 0.3 m behind the wall's face. The eye of `hall-arch` stands at x 30, on the line of Storage's east wall, and sees that skirting edge-on; one of the pixel's four samples takes it in front of the wall, a fault of depth on this machine's software card for a triangle seen that flat. So the speck is in the comparison picture (everything drawn), and the picture the game draws is the clean one.
- UNKNOWN: whether a real card does it; whether the same speck shows in the game from places where Storage is drawn (the corridor).
- I did not move the point or loosen the check. It is an open item of mine. It came with the fold of Storage; the other two rooms pass.

**4. Next, without waiting.** The grid runs on 96742fa since 6:35 AM (20 minutes); its result comes as a note. Then `play-14`: the lamp as ruled at 6:33 AM (cold `#a9c0ff`, 0.8 cd, the stand-in light gone from a window with a lantern, windows cut through), one lamp each in the Armour hall, the dock and Antiquities, the checker's measures before and after, the stand-in sheets, the bounce tried once with more samples.

Not in this bundle: stills and standchecks of the three rooms (they are the room builders'); the feed (not rerun).

## What the lead did with it

- The bundle was copied to `out/work/bundles/play-13.bundle`, verified (`git bundle verify`: okay; 8,184 bytes) and fetched to `refs/remotes/helper/play` (tip 254d72f, which holds e6e5d02). MEASURED by the lead in its diff against e6e5d02: eight files (`config/measure.json`, `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/blender/rooms/README.md` and the four records `out/measure.json`, `out/measure-same.json`, `out/measure-same-why.json`, `out/measure-start.json`); nothing under `src/sim/` and not `config/rules.json`, so its push checks are gate, determinism and smoke.
- The lead's VR test on e6e5d02 (`checks63`, begun 6:36:38 AM MT) was stopped at 6:37:52 AM MT so that this bundle can be merged (the decision of 6:40 AM in `kit/PROGRESS.md`).
- Merged by hand right after the records of 6:40 AM are pushed; `out/work/checks64.sh` runs the push checks and then the flow check on the merged tree. The times are in the next records.
- The failing line of its own `measure --same` (`hall-arch`, one pixel on both settings) is taken as its open item and written under "Failed QA items" and "Open items"; the bundle is merged with it (the decision of 6:40 AM).
- R97, R98, R100 and R101 are marked built in `kit/REQUESTS.md`. Its numbers are in "QA results" as STATED by it.
- Nothing was sent in answer; it goes on with the grid and `play-14` without waiting.
