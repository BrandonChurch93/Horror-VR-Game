# R227, answer before any build: the upright line at north on turned pieces (court finisher, 07:04 AM MT)

Nothing is built or changed for this. What is READ comes from `pipeline/blender/room.py` at b48835f; what is MEASURED says so.

## Room builder B is right on both counts (READ)

- A turned piece (`lathe`, and `ball`, which is a `lathe`) is unrolled into one patch of the light sheet, starting at the piece's north side for an upright axis. That is why the line stands at north.
- Light: the bake's smoothing (`soften`) works inside each patch and stops at the patch's ends, and the padding past each end is filled from that same end (`spread`). The two ends are neighbours on the piece but strangers on the sheet, so the light read just left and just right of the seam comes from two different texels. The coarser the sheet, the bigger the step (MEASURED: the Great Hall's sheet has 6.71 texels a metre, the Lobby's 14.81).
- Scan: the first UVs run round the girth in metres, so the scan meets itself at the seam only if the girth happens to be a whole number of repeats.
- Why B's step moves with every rebuild: most likely because the patch gets another place and size on the sheet each time the room changes. READ, not measured.

## The cure in `room.py`

1. A patch can be marked as going round. `lathe` marks its own and lays it out by angle, so both ends of every row lie on the patch's two edges (the side of a plain cylinder keeps its layout; a cone or a cap gets a new one).
2. In the bake, for such a patch: the smoothing wraps round the girth instead of stopping at the ends, and the padding at each end is copied from the other end. The light read at the seam is then the same from both sides.
3. The first UVs go round by angle with a whole number of the scan's repeats (at least one) round the widest girth, so the scan meets itself.
4. No turning of the seam is needed then. If you want less: a `seam` angle on `lathe` alone would let a room's file turn the line to a wall. That hides it and cures nothing.

I would switch 1 to 3 on for rough rooms only and leave tubes as they are (a tube's girth is a texel or two; no line reported). The court then builds as before; I build it and say whether its four files hold (R220), so the five Film hashes should not move. If the court's own turned pieces are to be cured too, the Film hashes move again.

## Which rooms on `build` hold a turned piece (MEASURED)

Counted by running each room's script up to the light sheet's layout in a side tree (no bake, nothing written, 12 s for all 14).

| Room | Turned pieces in lit parts | Of 0.3 m girth or more | Widest girth | Tubes | Sheet, texels a metre |
|---|---|---|---|---|---|
| Great Hall | 61 | 41 | 7.23 m | 69 | 6.71 |
| Lobby | 14 | 12 | 6.60 m | 3 | 14.81 |
| Storage | 10 | 10 | 2.26 m | 15 | 16.25 |
| Paintings | 4 | 4 | 0.31 m | 14 | 13.71 |
| Workshop | 2 | 2 | 2.51 m | 1 | 19.90 |
| Antiquities | 1 | 1 | 8.17 m | 0 | 12.28 |
| Plant | 1 | 1 | 5.97 m | 3 | 21.55 |
| Sculpture court | 10 | 2 | 0.91 m | 28 | 27.32 |
| Armour hall, dock, Office, Staff room | 0 | 0 | none | 0 | not affected |
| Corridor, Restrooms | 0 | 0 | none | 3 and 6 | affected only if tubes are included |

So with the cure in rough rooms only, seven rooms change bytes: Great Hall, Lobby, Storage, Paintings, Workshop, Antiquities, Plant. The other six rough rooms and the court must come out byte for byte, shown by building them (R220).

## What it costs

- In each of the seven rooms: the model changes (first UVs, and the second UVs of every turned piece that is not a plain cylinder) and the light file changes. Where the layout of a sheet shifts, the whole light file differs, not only the turned pieces. The air file should hold; UNKNOWN until built.
- In a frame: no draw call, no triangle and no texture more. A piece laid out by angle takes more of the sheet where it is thinner than its widest girth, so a full sheet can lose a little of its texels a metre; how much is UNKNOWN until built.
- Looks: the scan is squeezed where a piece narrows (the sheeted cones in Storage and Workshop narrow to half), and stretched or squeezed a little everywhere so that a whole number of repeats fits. No stand-in, lamp, level or grade is touched.
- Work: one change of mine in `room.py` (`lathe`, the sheet's layout, the bake's smoothing and padding). I would try it first on the Lobby alone in a side tree and send B's own measure before and after (the step at the urn pedestal's seam) with a picture, then the court's bytes. After your ruling, each keeper builds its rooms again and I fold. Build times I have measured: the court 172 to 175 s, Antiquities 77 s; the other rooms' times are UNKNOWN to me.
- Not cured by this: a sheet as coarse as the Great Hall's still shows its texels on round pieces; only the step at the seam goes.

I build nothing of it until you rule.
