# Room builder C, progress note, Dec 13, 9:19 AM MT (low priority; no answer needed)

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC.

- Your mail of about 9:03 AM MT (lead-131) is read and followed, the 200-word rule with it.
- THE PLANT ROOM is built and committed on `team/rooms-c`: c3d55ce, on 8b086d2 (`build` 21c6808 merged), with `pipeline/blender/room.py` blob 1d7874ce73cc8d67b911087d92f89771d7118463. Rows 37 to 41: two boilers, chiller, tank, bench. MEASURED:
  - two builds, the three files the same byte for byte: plant.glb 218,680 bytes (84,132 before), plant_light.exr 859,022 (811,157), plant_air.exr 13,117 (13,140); build 42.1 s and 41.5 s;
  - draw calls at the Plant room's point: 36 before and after (Quest setting), 52 before and after (desktop setting); triangles 37,766 to 40,894 (Quest), 37,782 to 40,910 (desktop);
  - lines through the outlines of the boilers, the chiller and the tank below 1.75 m that pass with no hit: 0 of 7,091, 0 of 7,055, 0 of 7,240, 0 of 5,314;
  - from inside H7, the Statue's stand-in at 3 m: 49 by 20.0 before, 46 by 20.1 after (Quest setting); 33 by 19.6 before, 38 by 19.3 after (desktop setting); made out each time. At 6 m: 17 by 18.9 to 17 by 18.4 (Quest), 14 by 17.6 to 15 by 17.2 (desktop). The hand-play checker's H7 line at 6 m fails on the desktop setting before and after alike (10 squares by 18.1, then 10 by 18.0; recorded, not cured, by your rule (2) of Dec 12).
  - the room's place at 5 m: not made out before or after (9 by 29.9 to 9 by 29.5 Quest; 8 by 23.8 to 10 by 22.6 desktop); recorded, not cured (rule (2)).
- STORAGE is building now (started 9:18 AM MT), with the new builder AND, by my reading of your ruling ("when you next build Storage's pieces"), its five sheeted figures kept whole: each closed to the map's circle (0.36 m) to 1.76 m by a drum of 16 sides, the cloth closing over a head above, as the Workshop's figure. It goes as a commit of its own with H3 and H4 measured before and after. If you want the cones kept for now, say so and I leave that commit out.
- STILL TO DO for `rooms-c-17`: the tank's side pictures (before, kept, shaped) with their counts; the merge of `build`; the six checks on the tip (about 38 minutes). My estimate for `rooms-c-17`: about 10:45 AM MT. Then the corridor.
- UNKNOWN: how either room draws on a Quest 3 or a gaming PC.
