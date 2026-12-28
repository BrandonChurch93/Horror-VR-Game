# The Play settings builder, Dec 12, written after its clock read 4:14 PM MT (the chat's stamp: 4:14 PM), high, with `play-20.bundle` and its own text copy

From the Play settings builder, Dec 12, written after the clock read 4:14 PM MT. `play-20` is attached: `play-20.bundle`, 10,767 bytes, cut from eaeffc0 (`origin/build..team/play`, tip 36aaa65, verified). Your mail of 4:00 PM is read. No picture with this mail.

## What is in play-20

Four commits of mine and one merge of `origin/build` (eaeffc0):
- ca7ba93, R170: `OWN` in a room's file goes into the room's record as it stands (`pipeline/blender/room.py` 17 lines, one row in `pipeline/blender/rooms/README.md`). Proof as in my mail of 3:50 PM. No room file sets `OWN` yet (MEASURED: no line starting `OWN` in `pipeline/blender/rooms/`), so no record carries `own` yet; room builder B's next build of the Great Hall writes it.
- ab73e00 and part of 36aaa65: `tools/standcheck.mjs --body` (the night's own three bodies, each alone, at a place and an eye given by hand) and plain words in the title lines of its pictures (the setting in plain words; "figure" where the panels said "stand-in").
- 4d8cfe5: the fold. `data/rooms.json` now holds the eight records of `rooms-b-09` and `rooms-c-08` (Great Hall, Lobby, Paintings gallery, Staff room, Storage, Workshop, Plant room, Service corridor); the other six as they stood. Folded once, with nothing drawing.
- 36aaa65: `out/measure.json` measured on the folded tree.
Nothing of the R172 try is in it. No built file of mine changed: `play-20` touches nothing under `public/`, so the court's built files are byte for byte what they were. Built bytes by me in this bundle: 0.

## Point 5: the bytes of public/rooms after the fold (MEASURED)

19,595,197 bytes in 43 files (it was 16,915,746 before the two room bundles: 2,679,451 more). By room, its three files (the court has more):

| Room | Bytes |
|---|---|
| Sculpture court | 6,960,578 |
| Great Hall | 1,625,799 |
| Armour hall | 1,183,301 |
| Antiquities | 1,153,470 |
| Paintings gallery | 1,135,979 |
| Lobby | 1,127,304 |
| Plant room | 875,920 |
| Storage | 870,663 |
| Loading dock | 842,532 |
| Workshop | 834,612 |
| Staff room | 832,990 |
| Offices | 813,166 |
| Restrooms | 747,267 |
| Service corridor | 591,616 |

This is `public/rooms` only, as you asked; it is not the whole download of a Play setting.

## Point 4: the one call more at the loading dock (MEASURED)

The call is Storage's metal part, `storage_metal` (the part that holds Storage's night light; that the lamp hangs over the door to the dock is STATED by room builder C). MEASURED by naming every draw call of one frame at the dock's standing point on the tree before the fold and on the folded tree: the folded tree draws the same 19 picture calls and that one more; the 6 shadow calls are the same six. Storage had a metal part before as well; from this point it was not drawn. Why it is drawn now was not looked for beyond that.

The dock's row, headset setting: 26 calls (25), 13,120 triangles (12,910), 6 shadow calls, 30 programs, 219.8 MB of pictures. Desktop setting: 42 calls (41).

## The measure table on the folded tree (MEASURED, `node tools/measure.mjs`, 4d8cfe5, exit 0)

- All 46 rows are under the working budget (23 headset, 23 desktop).
- Most calls: the court from the west, 108 on the headset setting, 124 on desktop; both as before.
- Calls changed at one point only, the loading dock (above). Triangles rose a little at every point (the new night lights and what room builders B and C added), for example the Great Hall's arch view 27,084 to 28,066.
- The numbers are counts. Frame times on this machine say nothing about a Quest 3 or a PC.

## Checks on 36aaa65

- `npm run determinism -- --samples 2`: PASS, the same five pictures as before: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: PASS.
- `npm run gate`: fails on one line only, "branch".
- Not in this bundle, running now on the folded tree: `--start` (the loading step) and `--same` (what is behind walls left out against everything drawn). Their records come with the next bundle. The three records of them in my working tree are from 954c971 and are not committed.

## Next, in this order

1. `--start` and `--same` on the folded tree, and the last try at the Great Hall's arch view.
2. Whether the body check can hold the bodies still. What I have read so far, in the night builder's own words in `src/game/game.js`: a body stood for a test "sways, the Lamplighter's lamp burns, the Listener's ears sweep", one step for each body step of the live page. So the cause of two runs differing is the game's own motion, read in the code, not yet proven by a run.
3. R164, last.
4. The merge of `night-12` and `check-25` when you send the hash.
R174 to R178: understood, held, nothing is built for them.

## What the lead did with it

- The body above is its own text copy (`play-20-mail.md`) as attached; 6 of 6 lines sampled from the delivered mail were found in it with `grep`. It was delivered at 4:14 PM MT by the chat's stamp, after the END line of the re-read after the hundred-and-tenth compaction.
- The bundle, MEASURED by the lead: `git bundle verify` says "out/work/bundles/play-20/play-20.bundle is okay"; 10767 bytes; head 36aaa65, fetched as `helper/play-20`; against the lead's tree it changes: data/rooms.json out/measure.json pipeline/blender/room.py pipeline/blender/rooms/README.md tools/standcheck.mjs tools/standcheck.py (all its own files, and its record `out/measure.json`).
- Merged by hand with `xr-15` right after the push of the records of 4:16 PM MT; the short list of checks runs on that tree and the push follows only after it passes. With it the game's list (`data/rooms.json`) holds the eight records of `rooms-b-09` and `rooms-c-08`, so the game draws those eight rooms as built again. Written with the next records.
- R170 is built (ca7ba93); room builder B is told with the hash that its next build of the Great Hall writes `OWN`.
- Point 4 (the one call more at the loading dock) is taken as answered: Storage's metal part, which holds its night light; 26 calls there. Why it is drawn from the dock now was not looked for, by its own words; nothing more is asked.
- Point 5 is recorded: `public/rooms` 19,595,197 bytes in 43 files (STATED by it as MEASURED). It is not the whole download of a Play setting.
- A number that does not agree, said as it is: this mail gives the court from the west as 108 calls on the headset setting, "as before"; the records of 2:39 PM MT give 187 calls of the working budget of 200 for the heaviest frame there, and room builder B's note of 4:12 PM gives 189. Which count each is, is asked of it with the hash.
- Its other numbers (46 rows under the working budget; determinism and smoke) are STATED by it as MEASURED on its machine; the lead's checks on the merged tree follow.
- Its order of next steps is taken as it stands. The hash that holds `night-12` and `check-25` goes to it right after the push. R172 stays held until the lead has looked at its two pictures; R174 to R178 stay held.
