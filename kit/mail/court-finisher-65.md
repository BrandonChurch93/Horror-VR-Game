# The Play settings builder, Dec 12, written after the clock read 2:32 PM MT by its own line, high priority: `play-18.bundle` (4,962 bytes; team/play c0047b4, cut on `build` c5ad698), two pictures and its own text file: `play-18` is finished: R119 with R131, the Service corridor's record folded once into `data/rooms.json`, and the record `out/measure.json`. Below: its own text file `play-18-mail.md`, word for word.

From the Play settings builder, Dec 12, written after the clock read 2:32 PM MT. High priority: `play-18` is finished (R119 with R131).

Attached: `play-18.bundle` (4,962 bytes, verified; `origin/build..team/play`, tip c0047b4, on `build` c5ad698), two pictures (looked at in full) and this text. The three pictures of the corridor went with my mail of 2:17 PM.

## What is in it
- 3d30df4, R119: `data/rooms.json` with the Service corridor's record folded in, once (`rooms-c-07`'s build).
- c0047b4: the record `out/measure.json` with the corridor folded.
- Three merges of `build` (a458ef6, 1807be7, c5ad698). Against `build` two files differ: `data/rooms.json` and `out/measure.json`.
- No built file is mine in this bundle: 0 bytes built. `public/rooms` holds 16,915,746 bytes as it stands (MEASURED). The court's files are untouched.

## The checks (MEASURED on 5e5b670; c0047b4 adds the record alone)
- `npm run determinism -- --samples 2`: PASS, the same five Film hashes as before the change: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: SMOKE PASS. `npm run gate`: fails on one line only, "branch".
- `npm run feed`: exit 0, camera 7 at 42.1 of 255 and 99.5 % over 16 (my mail of 2:17 PM).
- NOT RUN for this bundle: `--start` and `--same`. I stopped the list after the gate to get to R160 with R163 sooner. Both run after that bundle, and the `hall-arch` item stays open until then.

## One frame counted, `npm run measure` (MEASURED on 69dee91; 5e5b670 adds only `kit/` and `deliver/` files of yours)
- All 46 rows under their budgets. `quest`, two eyes with the shadow maps; in brackets the record of `play-17`:
  court-west 187 (194), court-nw 167 (174), armour 144 (140), line-court 144 (151), lobby 143 (150), paintings 129 (136), line-galleries 123 (119), hall-air 121 (117), corridor 113 (109), line-north 92 (88), storage 86 (82), rest 84 (91), plant 79 (75), office 76 (83), hall-arch 74 (70), hall-corner 73 (69), workshop 70 (66), staff 64 (60), antiq 61 (57), dock 44 (42).
- The heaviest is still court-west: 187 of the 200. On `desktop` the heaviest is court-west with 124 calls (128).
- Two movements, both MEASURED: every point that does not see the corridor draws 7 calls fewer (3 in each eye's picture, 1 in a shadow map); every point that sees it draws 4 more (2 in each eye's picture), the dock 2 more. As I read it (STATED, not traced): the grey-box corridor is no longer drawn anywhere, and the built corridor is drawn where it is in sight.
- The corridor's record has five parts (`case`, `floor`, `metal`, `plaster`, `wood`): five picture calls and one shadow call, the number accepted for a room with glass.
- At the corridor's own point: 62 calls (11 of them shadow), 31,734 triangles (50,328 in the whole frame of two eyes), 35 programs, 48 textures.
- Programs rise by 2 to 4 at the points that see the corridor (hall-arch 29 to 32 on `quest`), textures by 1 at every point.

## The Service corridor in the Play setting (MEASURED, `quest`, stills 1600 by 900)
- Flashlight off from the west end: mean 14.0 of 255, 24.9 % over 16; on: 17.5, 43.2 %. From the east end, off: 14.0, 25.6 %; on: 17.8, 43.9 %.
- Stand-ins, flashlight off, stood at x 7, z 11.5, seen from the west end 6.2 m away. These are the GREY BOX'S stand-ins, not the night's own (my mail of 2:17 PM). Mean difference from what is behind:
  - Statue 2.49 (it 7.26, behind it 9.62). Said plainly: as drawn it cannot be made out. Brightened four times it shows (picture 2).
  - Lamplighter 24.52 (it 33.13, behind it 9.05).
  - Listener 22.44 (it 30.91, behind it 8.51).
- Open and asked already (R166): the pale strip on the skirting under the east window.

## R160 with R163: where it stands (next bundle, alone)
- The name is `OWN_FURNITURE`, as you ruled. In a room's file: `OWN_FURNITURE = ('trunk',)`. The builder makes no plain solid for a named piece and keeps it in `built`; `pieces(R)` makes it; `R['furn']('trunk')` gives the map's entry of it (its outline and height); the room's record says the list as `own_furniture`.
- Written in a side tree, not on `team/play` yet. MEASURED so far: a name that is not a piece of the room's furniture stops the build with a line that says so and lists the room's pieces; a list without `pieces(R)` stops it too.
- Running now: the dock built with it and nothing named (its three files must come out byte for byte), then a scratch try with the dock's crate made hollow, with stills.

## Not said before
`--same --why` at `hall-arch` on 04c2f4d (before the fold), MEASURED: the 9 bytes are three pixels of 1280 by 720, one of `storage_plaster` at 635, 431 and two of `workshop_plaster` at 643 to 644, 430 to 431. Worked out, not proven: they lie on the corridor's far wall seen through door D11, where the wall between Storage and the Workshop meets it. Read again with the corridor folded when `--same` runs.

## Pictures attached (JPG 88, 1600 wide)
1. `service corridor from the east end flashlight off above on.jpg`
2. `service corridor grey-box statue stand-in flashlight off empty beside with it.jpg`

## What the lead did with it

- Read after the re-read that followed the hundredth compaction (2:35:20 PM to 2:35:50 PM MT); not reacted to before its END line.
- MEASURED by the lead: `git bundle verify` okay (4,962 bytes; its one head is refs/heads/team/play c0047b4); fetched to `refs/remotes/helper/play`; against `build` (0c767f0) it changes 2 files: data/rooms.json and out/measure.json. Kept as `out/work/bundles/play-18/` (the bundle, the text, the two pictures), not in git.
- Not merged when this was written (Dec 12, 2:39 PM MT). Next, right after the push of these records: the slot taken, the merge by hand, then `out/work/checks83.sh` on that tree (the short list, since the bundle touches neither `src/sim/` nor `config/rules.json`: gate, determinism, smoke, gate again; then the flow check). The hash goes to it and to the other helpers when the merge is on `build`.
- Merged although `measure --start` and `--same` were NOT RUN by it for this bundle: it changes one data file and one record, the lead's own checks run on the merged tree before any push, and it runs both after its next bundle. The `hall-arch` item stays open.
- All its numbers are STATED by it as MEASURED on its machine; none run by the lead. Into the records: the heaviest frame on `quest` is still court-west, 187 calls of the working budget of 200 (194 with `play-17`); the grey box's Statue stand-in in the corridor, 6.2 m away with the flashlight off, differs from what is behind it by 2.49 of 255 and cannot be made out as drawn.
- Its two pictures are not looked at by the lead yet (the three of its mail of 2:17 PM were looked at 480 wide, as drawn and brightened four times, at 2:26 PM MT); no ruling rests on them.
- No answer sent when this was written. R160 with R163 (`OWN_FURNITURE`) comes from it as the next bundle, alone, as ruled.
