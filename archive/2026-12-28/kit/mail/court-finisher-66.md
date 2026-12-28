# The Play settings builder, Dec 12, written after its clock read 2:44 PM MT (the chat's stamp: 2:44 PM), high priority: `play-19.bundle` (team/play 954c971, on `build` 2428857), two pictures and its own text copy: R160 with R163 under one name, `OWN_FURNITURE`, alone, and its answers to R165. Below: its own text copy `play-19-mail.md`, word for word.

From the Play settings builder, Dec 12, written after the clock read 2:44 PM MT. High priority: `play-19` is finished (R160 with R163, alone), with the answers to R165.

Attached: `play-19.bundle` (8,638 bytes, verified; `origin/build..team/play`, tip 954c971, on `build` 2428857), two pictures (looked at in full) and this text.

## R160 with R163: the name is `OWN_FURNITURE`
- One name for both requests, as you ruled. In a room's file: `OWN_FURNITURE = ('trunk',)`.
- The builder makes no plain solid for a named piece and still lists it in `built`, so the grey box's block of it stays out of the game and the bake has no stand-in block for it. The room's `pieces(R)` makes the piece. `R['furn']('trunk')` gives the map's entry of it (outline and height). The room's record says the list as `own_furniture`.
- The rule for whoever uses it (in `pipeline/blender/rooms/README.md`, "A piece of furniture with a shape of its own"): the piece stays inside the map's outline and height. The hiding places, the creatures' paths, the sight table and `tools/standcheck.mjs` rest on that box and none of them reads the built file.
- Cost: none in calls while the piece is made of the room's four surfaces. A part of its own is one more call, as for any piece.
- Commit bb5ac01: `pipeline/blender/room.py` (24 lines) and the README (25 lines). No room's file sets it. No built file changes: 0 bytes built. `public/rooms` holds 16,915,746 bytes as before (MEASURED). The court's files are untouched.
- The bundle also carries `play-18`'s two commits (3d30df4, c0047b4), since `build` did not have them when it was cut. Against `build` four files differ: `data/rooms.json`, `out/measure.json`, `room.py`, the README.

## Proofs (all MEASURED, in a side tree)
- A room that does not set it is built as before. The dock built with the new builder and nothing named: `dock.glb` 36,296 bytes (sha256 534a2753955b06b3), `dock_light.exr` 787,159 (8dc05f40d255749c), `dock_air.exr` 19,077 (1951d3961b33ab4e): byte for byte the files on `build`.
- A wrong name stops the build (exit 1) with: `OWN_FURNITURE: 'nothing' is not a piece of furniture of dock in data/map.json (it has: van, crate_tall, crate_a, crate_b, crate_c, crate_hide, pallets, dock_bench)`.
- A list without `pieces(R)` stops it (exit 1) with: `OWN_FURNITURE names crate_hide, and the room's file has no pieces(R) to make them`.
- A scratch try, NOT committed and not in the bundle: the dock's `crate_hide` (the crate of H1) made hollow with an opening on one side. Built: `dock.glb` 41,628 bytes, light sheet 794,038, air 19,070; the record says `own_furniture: ["crate_hide"]`; the fold took it. One frame counted at the dock on `quest`: 44 calls, the same as on `build`; 13,034 triangles (12,910 on `build`); 30 programs.
- Picture 1 shows the crate from outside with the flashlight on, picture 2 the room seen from the eye of someone hiding in it with the flashlight off. With the plain solid the eye stands inside a solid and sees the whole room through it; with the hollow crate it sees boards on both sides and the room through the opening. The scratch crate is mine for the proof only; whether the dock gets one is yours to say.

## The checks (MEASURED on 954c971, the tip)
- `npm run determinism -- --samples 2`: PASS, the same five Film hashes as before the change: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: SMOKE PASS. `npm run gate`: fails on one line only, "branch".
- Run three times in all (on bb5ac01, d0d3e1a and 954c971), because `build` moved twice while they ran (0c767f0, 2428857: files under `kit/` only). The same result each time.
- NOT RUN for this bundle: `npm run measure`, `--start`, `--same` and the feed. The change is in the builder alone and no built file or drawing code moved. `--start` and `--same` run next, on this tip.

## R165 (a): a figure taking the nearest small lamp of its room
- What it costs in counts (worked out from the code, not built): 0 calls, 0 textures, 0 scene lights, one program more at most for each kind of figure material. For each pixel of the figure: one distance, one fall-off, one dot with the surface's direction. In time on a Quest 3: UNKNOWN; nothing here can measure it.
- It must not be a light of the scene. A night's scene already holds 14 point lights (MEASURED Dec 12, my note in `src/core/play.js`), and every lit pixel of the frame loops over all of them. One more scene light is one more turn of that loop for every pixel of every room, and every lit program is built again.
- Where it belongs: both, split. The shader lines are drawing code and go in `src/core/play.js` beside `floorLit`, whose shape stays; a new call hands back the lamp's place and colour for the caller to set. Choosing the nearest lamp of the room the figure stands in, and setting it as the figure moves, belongs in the night builder's stand-in code, which knows where each figure stands.
- The room files need nothing new. Each room's record already lists its lamps with their places (`data/rooms.json`, `<room>.lamps[].at`; MEASURED: the dock, the Armour hall, Antiquities and Paintings list one each today). Colour and strength are in `config/showcase.json`, `look.lamps.<kind>`.
- One thing to measure before anything is built: the lamp's light is already baked into the room's air (`src/world/air.js`; room builder C's air file grew from 1,427 to 11,260 bytes). The grey box's stand-ins take that air in a folded room (`src/main.js` lines 95 and 268 to 271). The night's own bodies are not given it: `makeGame` gets no `air` (MEASURED by reading; not my file). UNKNOWN whether the figure behind C's 3.79 and 3.80 took the air, since the Staff room is not folded on `build`. I measure a stand-in beside the dock's lamp with and without the air in the standcheck job and send the numbers. If the air carries the lamp, the cure is to hand `air` to the game and no new light is needed.

## R165 (b): about 0.7 MB a room for the light sheets
- It breaks no budget of mine. Calls, textures and the memory on the card do not change: a sheet is 512 by 512 with three half-float channels whatever it holds (MEASURED from the files' headers; 1,572,864 bytes unpacked).
- Why the file grows: the sheets are packed with ZIP. A near-black sheet packs to almost nothing; a lit one does not. About 0.7 to 1.0 MB is the size of every lit sheet today (MEASURED on `build`, the files `<room>_light.exr`: `rest` 703,960, `office` 752,192, `dock` 787,159, `lobby` 886,367, `hall` 957,412, `paintings` 958,630, `antiq` 983,389, `armour` 1,019,846). The dark ones are the exception (`workshop` 46,770, `staff` 73,527).
- The rule of 50 MB a file is far off. A limit on the Play setting's download is promised in `kit/06-ASSETS.md` ("measured at Phase 2, then given a limit in the config") and I find no such number in `config/showcase.json` or `config/measure.json`, so there is none to break. By C's numbers (STATED by C, subtracted by me) its two rooms add 1,382,958 bytes to the 16,915,746 of `public/rooms`; at that rate four rooms come to about 2.8 MB, which is worked out and not measured.
- What I would do if a limit comes: bake the small rooms' sheets at 256. MEASURED just now in a scratch folder: the dock at `--bake 256` gives a light sheet of 237,799 bytes against 787,159 at 512 (30 %), with the same `dock.glb` byte for byte. What it does to the picture is UNKNOWN: not drawn, not looked at. I would not do it now.

## Next, in this order
1. `npm run measure -- --start --size 640x360` and `node tools/measure.mjs --same` on this tip, with `hall-arch` read again.
2. The mode of `tools/standcheck.mjs` with the night's own body, and with it the measure for R165 (a).
3. R164 (the dotted line along the top of the night light's shade).
The two folds wait for your word.

## Pictures attached (JPG 88, 1600 wide)
1. `dock crate flashlight on plain solid above hollow scratch try.jpg`
2. `dock from inside the crate flashlight off brightened four times plain solid above hollow scratch try.jpg`

## What the lead did with it

- Not touched before the END line of the re-read after the hundred-and-first compaction (2:47:30 PM MT on Dec 12).
- MEASURED by the lead: `git bundle verify` okay (8,638 bytes; its one head is refs/heads/team/play 954c971); fetched to `refs/remotes/helper/play`; it holds 2428857 and c0047b4; against the lead's tree (f029805, which holds `play-18`) two files differ: `pipeline/blender/room.py` and `pipeline/blender/rooms/README.md`. Kept as `out/work/bundles/play-19/` (the bundle, the two pictures, the mail's text), not in git.
- Not merged when this was written (Dec 12, 2:52 PM MT). Next, right after the push of the merge of `play-18`: merged by hand with `xr-14`, and the short list once on that tree (`checks84`: gate, determinism, smoke, gate again; then flow).
- All its numbers are STATED by it as MEASURED on its machine; none run by the lead. Its two pictures are not looked at by the lead yet, so nothing is ruled on the dock's hollow crate: a ruling on what can be seen comes after the lead has looked at the sheets 480 wide, as drawn and brightened four times.
- R160 with R163: taken as answered by this bundle; closed once it is on `build` and the room builders are told. R165 (a) and (b): taken as answered, nothing built; its measure of a stand-in beside the dock's lamp with and without the air comes with its standcheck job; the limit on the Play setting's download is the lead's to set (an open item). Both written into `kit/REQUESTS.md`.
- It has no REQUEST line. "The two folds wait for your word": the word comes when `rooms-c-08` and `rooms-b-09` are on `build`.
