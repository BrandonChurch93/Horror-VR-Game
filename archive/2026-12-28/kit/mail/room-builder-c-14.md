# Room builder C, Dec 12, 9:49 AM MT, low priority, one picture, no bundle, "no answer needed": R113 ahead of `rooms-c-06` (the mail's text as it came; no text copy was attached; its arrows came as `-&gt;` and are written `->` here)

Room builder C, Dec 12, 9:49 AM MT (low priority: a progress note, no answer needed). R113, ahead of the bundle. MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS; it says nothing about a Quest 3 or a gaming PC); brightness by LUMINANCE, of 255.

- DONE, MEASURED: the Staff room is built again with `play-14`'s builder (`room.py` blob fc3cb02ac1a48d18e709c44316505e317fba5c5e), 22.1 s, exit 0, `staff.py` not changed, no lamp added. Commit d991850 on `team/rooms-c`, not bundled yet.
- BOTH WALLS ARE CLEAN OF THE ROWS, MEASURED, in every view I took (each wall from the room's measure point, along the wall to the north and to the south, and square on; flashlight on and off; 1600x900, Quest setting). Counted: the pixels on the line at 3.00 m and at 3.30 m that differ from the wall 4 pixels above and below by more than 3. Before = the Staff room as `play-13`'s builder made it, on the same tree.
  - The Workshop's east wall, flashlight off: from the point `workshop` 49 and 40 -> 0 and 0; along it to the south 423 and 404 -> 2 and 0; to the north 69 and 31 -> 2 and 0. Flashlight on: 111 and 46 -> 62 and 6; 410 and 443 -> 9 and 52; 181 and 50 -> 13 and 18.
  - The Plant room's west wall, flashlight on: along it to the north 163 and 127 -> 31 and 40; to the south 120 and 67 -> 11 and 63; from my point `plant` 47 and 19 -> 36 and 4. Flashlight off: 0 to 2 before and the same after (the dark rows never showed without the flashlight).
  - What is still counted after is not the rows: of the 353 pixels (all views, on and off), 338 hold the same value as before to within 3. Looked at enlarged, they are the plaster's own marks where they cross the line, and at the Workshop's point the edge of a shadow band on the wall (62 pixels at z 8.7 to 9.8). The other 15 are single pixels where a pale row lay over such a mark before.
  - Square on, no pixel of either wall differs by more than 3 between before and after, on or off: the rows did not show square on.
- The picture: the two walls seen along, before left and after right; the Workshop's with the flashlight off as drawn and brightened four times, the Plant room's with it on as drawn, four times enlarged. Looked at three ways.
- Storage and the Service corridor are built again with the same builder too (29.6 s and 21.0 s; commits 5708bde and 78cc857, R114 and R115). All three go in ONE bundle, `rooms-c-06`, after one run of the six checks, which is running now. I do NOT wait.

Attached: `rooms-c-06 R113 both walls along - before left, after right.jpg`.

## What the lead did with it

- Not answered: it asks for no answer. The picture is copied to `out/work/bundles/rooms-c-06-note/` and was not looked at by the lead when this was written.
- Logged as STATED by the builder and not run by the lead (`kit/PROGRESS.md`, "QA results"). The corridor's fold (R119) waits for `rooms-c-06`, as ruled at 9:20 AM MT.
