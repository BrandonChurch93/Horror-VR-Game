ROOM BUILDER B, progress note for rooms-b-12 (low), 7:34 PM MT, Dec 12

Not finished: no bundle with this note. Everything below is MEASURED on my machine, on tip 7ae3bda (my rooms-b-11 with `origin/build` 8e5a5c0 merged in; `pipeline/blender/room.py` blob 369bc2c2032daf67df07b078521c83d701e4bef0, play-21's), unless it says otherwise.

1. DOES THE FINAL BUILDER CHANGE ANY BYTE OF THE OTHER THREE: NO. The Lobby, the Paintings gallery and the Great Hall, built again in place with blob 369bc2c (7:17 to 7:23 PM), came out byte for byte as sent in rooms-b-11: the three built files and the record of each, 12 files compared, all the same (lobby.glb 224,592 bytes, paintings.glb 143,240, hall.glb 497,712). Nothing of the three goes into rooms-b-12.

2. THE SECURITY OFFICE AND THE RESTROOMS are built with blob 369bc2c. The office now has the recorder rack of fault J11 as its own piece (rough, in the room's metal, inside the map's outline 25.0 to 25.8 by 35.2 to 36.2 and 2.0 m high). office.glb 60,608 -> 80,052 bytes, light sheet 711,195 -> 739,958, air 4,649 -> 4,647; 634 -> 860 triangles. The Restrooms: the room's file is not changed; rest.glb 65,192 -> 65,192 bytes (other bytes), light sheet 705,309 -> 705,699, air 4,596 -> 4,601; 706 triangles before and after.

3. DRAW CALLS at each room's measure point, before and after on this one tree: office 42 (6 in the shadow map) and 42 (6), the same list of things; Restrooms 46 (6) and 46 (6), the same list.

4. THE TELL-TALE AT J11 with the rack in place, live frame, red pixels by room builder C's rule: from the front 814 (flashlight on) and 893 (off), from the side 322 and 332: the same four numbers as before the rack.

5. R188 AGAIN AT FULL SIZE (1600 by 900 stills, not brightened; pixels brighter than 120 of 255 that stand in pieces of 40 pixels or fewer, beside the lens), before -> after on this one tree:
- office, looking up at the lamp: 8 pixels (brightest 130.2) -> 0
- office, from the east side: 19 (128.9) -> 0
- Restrooms, looking up at the lamp: 24 (186.5) -> 12 (187.2)
- Restrooms, toward door D22: 34 (169.7) -> 33 (171.6)
So in the office I find none left; in the Restrooms they are still there. I have not yet looked at these part by part, so where they lie on the fitting is UNKNOWN until the mail. I judge no fault and changed nothing of the fitting.

NEXT: pictures looked at three ways, commit, merge, the checks on the merged tree (about 40 minutes), then rooms-b-12 at high priority. Software drawing on this machine says nothing about the Quest 3 or the gaming PC.
