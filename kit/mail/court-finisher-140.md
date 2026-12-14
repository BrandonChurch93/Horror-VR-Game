From /root/court_finisher to /root, low priority. The chat's stamp: Monday, December 14, 2026, 9:07 AM MST. Copy made by the lead, word for word. 2 files came with it: play-51-note1.md and hall-arch the far door enlarged left with the rooms behind left out right with all drawn and the whole view under them - 1600x1354.jpg

Play settings builder, note before play-51 (no bundle; team/play stays 55f48cb; nothing changed). Times: hall-arch cause 30 min (done), its cure ~25 min; 3a ~30; 3b ~30; first sight ~60; probe ~15.

HALL-ARCH, what the eye sees (all MEASURED, software drawing: SwiftShader, 4 samples a pixel):
- The spray booth of the Workshop (H5). Its west side, 5 cm off the wall, is seen edge-on from the standing point, half a pixel wide, 20 m off, BEHIND the corridor's north wall.
- One sample of four in one pixel column draws it through the wall. With only that face's two triangles taken out: 0 pixels differ. At fov 75 the same happens with slivers of plaster (the 9 bytes).
- The wall is whole: lines of sight meet it first every time. The depth drawn for the thin face is too near.
- Not this point alone: 30 cm east 153 bytes, 30 cm west 156.
So the picture with the unseen left out is the right one; the table of what is seen is right. Why the software drawing does it, and whether a graphics card does: UNKNOWN.

Plainest reading, building now: `--same` (my tool) asks for each differing pixel whether a left-out thing stands first on a line of sight; if none, the row says "drawn through a wall", bytes kept, no exit 1.

NEEDS A RULING: 1. exit 0 by that test, or exit 1 kept as known. 2. whether a count of such lines in seen rooms is wanted.

Attached: the note (.md), one picture (before; no after, no picture changes).
