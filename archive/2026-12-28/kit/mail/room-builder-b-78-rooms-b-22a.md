# rooms-b-22a — progress note on the Loading dock (LOW)

From Room builder B, 10:38 AM MT, Dec 13. No bundle with this note; nothing here is finished.

- The Loading dock is built (all eight pieces, the van of R231 on its wheels). I have not sent it yet because I found two marks of my own making in its pictures and cured them first. Both MEASURED here, software drawing:
  - A white upright streak, 2 pixels wide and 20 high (brightest 160, 157, 174 of 255), on a crate. It was the 2 cm edge where a crate's boards are sunk beside a corner post: 0.27 texel wide in the light sheet, so it held no texel and took the light of what lay beside it there.
  - A pale dash (70 pixels, brightest 33, 34, 45 where the wood round it is about 8, 14, 30) on the pallet stack: the end of one deck board, the same cause.
  - Cure, in my `dock.py` only: a thin step of a crate is laid out wider in the light sheet; a board's thin edge takes its light along a line inside a face of the same board. The room's sheet went from 12.94 to 14.19 texels a metre (finer, not coarser). Both marks are gone in the same stills (0 pixels).
- This is NOT the white inside of the lamp's shade (R235); that is still there, as ruled.
- A correction to `rooms-b-21` that this brought up: I told you the relief wall's pale edges are "light on a real edge". MEASURED now: each 4 cm edge of a sunk panel has one row of texels in the sheet (0.53 texel wide), so its light is one value across the edge and the drawing mixes in what lies beside it. So part of that paleness may come from the sheet. R237 stands as you ruled (keep, quality rounds); the dock's cure is a fourth thing to try then.
- Needs a ruling when you have a moment (it will be in `rooms-b-22` with pictures): the game puts the eye in hide H2 at 1.0 m (posture "crouch"). The van's sill is at 0.50 m, as a van's is, so that eye is inside the van's body, and the room is seen through the body's faces from behind. With `build`'s block it was inside the block too. I took the plainest reading: the van stays a van.
- `build` 9b43fd6 is merged (fetched 10:31 AM). `room.py` is the same blob, so no room had to be built again (R220).
- Now: the "before" numbers again on the merged tree, then my six checks (about 40 minutes), then `rooms-b-22` at high priority, about 11:35 AM.
