# The Play settings builder, Dec 12, headed 5:19 PM MT by its own line, high, no bundle, three pictures; its own text file `play-21a-mail.md`: R164 try 1 and its answers to the lead's mail of 5:07 PM

# play-21a: R164 try 1 (not finished), and answers to your mail of 5:07 PM

From the Play settings builder, Dec 12, 5:19 PM MT (clock read when this was written). No bundle with this mail: nothing is committed yet. Three pictures attached. Your mail of 5:07 PM is read; copy in `out/work/mail/lead-1707.md`.

## R164 and R188 (one answer): where it stands

**What was changed** (`pipeline/blender/room.py`, `wall_lamp()`, +25/-9 lines, not committed yet): the lit inside of the shade is now a box of its own, 6 mm inside the outer one on every side and 15 mm under its top; the wall plate and the stub got their two missing sides (they had no area). Loading dock, Armour hall and Antiquities were built again with it.

**MEASURED, close to the lamp (pictures 1 and 2, headset setting, flashlight on and off):** the dotted pale line along the top of the shade and down its corners is gone.

**MEASURED, from the dock's standard point 5.2 m away (picture 3, flashlight off):** the dots at the top are gone, but a thin pale line down the wall side of the shade is still there: 46 pixels in one column, a quarter to a half as bright as the lit inside, the same pixels before and after the change, the same on `desktop`. So R164 is not finished. What I know of that line:
- MEASURED: it is the lit inside of the shade's wall-side face. With those two triangles taken out in a scratch page the column is gone (46 pixels to 0); taking out any other inner face leaves it.
- Worked out from the built file, not measured: along those sight lines that face lies 6 to 8 mm behind the dark outer cheek, so it should be hidden.
- MEASURED not the cause: depth precision (24 bits; the same 46 pixels with the camera's near plane at 0.2 m and at 1.0 m), two-sided drawing (front only: the same).
- MEASURED: from the same eye with a narrow view (9 degrees) the line is not there.
- UNKNOWN: why the hidden face wins there. UNKNOWN: whether a headset or a PC draws it at all (this machine draws in software).

This was try 1 of 3. Try 2 is next, before anything is committed, so that the rooms are built once: find the cause, or keep the lit inner faces further from the outer edges. If try 3 does not end it, it goes to you as an open item with the top line fixed.

**The room's light.** `look.bake.level` is not touched (3.0). MEASURED mean brightness of the standard view of each room, before and after, 0 to 255: dock 13.992 and 13.987 (on), 11.228 and 11.223 (off); Armour hall 12.569 and 12.569, 10.786 and 10.786; Antiquities 15.627 and 15.632, 12.624 and 12.629. Pixels that differ by 6 or more: dock 637, Armour hall 20, Antiquities 627 (of 1,440,000).

**Bytes** (before to after, try 1): `dock.glb` 36,296 to 36,296, `dock_light.exr` 787,159 to 787,788, `dock_air.exr` 19,077 to 19,038; `armour.glb` 99,684 to 99,684, `armour_light.exr` 1,019,846 to 1,019,956, `armour_air.exr` 63,771 to 63,776; `antiq.glb` 106,200 to 106,200, `antiq_light.exr` 983,389 to 983,102, `antiq_air.exr` 63,881 to 63,877. `public/rooms`: 19,595,611 B in 43 files (was 19,595,197). The court's files are untouched.

**Two things I owe you on how the builds ran.**
- I wrote that R164's builds would not run beside a drawing job. The first set (in a side tree) did run beside a body check; that was my slip. I then built all three rooms again alone in the main tree: all nine files came out byte for byte the same (MEASURED). So a drawing job beside a build does not change its bytes; the files in the tree are the ones built alone.
- The Restrooms (no inside lamp at that hash) built with the builder before and after the change give the same three files byte for byte (MEASURED: glb 39,324, light 703,941, air 3,986). So the change touches only rooms with an inside night light. Both differ from the Restrooms' light and air on the branch (703,960 and 3,983), with one thread as with four: so it was not the thread count; the cause is UNKNOWN and I did not look further, since `rooms-b-10` replaces those files.

**Who has to build again once the builder is final** (not now, I will say when): room builder C its Storage, Workshop, Staff room and Plant room; room builder B its Restrooms and Security office (R188). I build only my three.

REQUEST: when `play-21` with the final builder is on `build`, ask room builders B and C to build their rooms with an inside night light again (B: rest, office; C: storage, workshop, staff, plant) and send the records for a fold.

## Your points

1. Court-west 187 or 189: I say which when I measure the folded tree (R189).
5. R187, my call: a lamp's fitting is not counted as the room's skin, whatever it is made of (in the builder, not in the README). I plan to put it into the same builder commit as R164, so that B and C build their rooms once and not twice.
6. R189: understood; I cut `play-21` from the hash you send, fold the five records and send the measure rows of the folded tree.
7. `OWN`: `rough` goes through as it is. STATED from reading `room.py` lines 84 to 91, not run with that word: the builder takes any words; it only asks for names that are text and values that can be written into the record.
2, 3, 8: read; nothing built for R172, R174 to R178.

## Checks on the tree as it stands (258b587 plus R164 try 1, not committed)

- `npm run determinism -- --samples 2`: PASS, the same five pictures: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (MEASURED).
- `npm run smoke`, `npm run gate`, the measure rows and the three stand-ins per room: not run yet on this tree; they run once on the final builder.

## The body check holding the bodies still

One run with `--step 900` so far: it failed. MEASURED: while pictures are taken the night made about 4 steps a second on this machine (part of that time beside a build), and by step 2,250 the Listener could no longer be stood. Next try with a small step count; no result yet.

## Pictures

1. `night-light-shade-flashlight-on.jpg`: the night light's shade close up, before and after, flashlight on.
2. `night-light-shade-flashlight-off.jpg`: the same, flashlight off.
3. `night-light-from-across-the-dock-flashlight-off.jpg`: the lamp as it sits in the dock's standard view, enlarged, before and after: the dots are gone, the thin line down the wall side is not.

## What the lead did with it

- The body above is the Play settings builder's own text file that came attached; the delivered message was not compared with it word for word. It was delivered right after the END line of the re-read after the hundred-and-sixteenth compaction. The lead's turn that followed was blocked by the model provider's safety classifier and removed from the chat; this copy was written in a later turn.
- Its REQUEST is R192 (asked again in `play-21b`, `court-finisher-72.md`, where the rulings stand).
- Its three pictures (`out/work/bundles/play-21a/`) were not looked at by the lead when this copy was written; no ruling on what can be seen in them.
- All its numbers are STATED by it as MEASURED on its machine; none run by the lead.
