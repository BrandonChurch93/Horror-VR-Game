# rooms-b-36, progress note 2 (LOW) — room builder B — written 1:21 PM MT, Dec 14

Nothing is sent with this note but one picture. Antiquities (36) is rough work in progress, not finished.

**White mark first.** My first build of the seven pieces (12:41:43–12:42:58 PM MT, on tip 71f44c5) put a white line of mine into the room: the top rail and one post of the table case `case_q2` stood out pale with the flashlight OFF. MEASURED on the still from 2.2 m south-west of the case, flashlight off, Quest setting: brightest pixel 98.2 of 255 before, 240.1 after; 365 pixels at 200 or over (before: 0). The picture shows it at 480 wide too. That build is NOT sent.

**Cause, MEASURED.** The frame's faces are 3 to 3.5 cm wide: 0.35 to 0.39 of a texel of the room's light sheet (10.45 texels a metre in that build). A face that holds no texel's middle gets no texel of its own from the shared builder, and takes the light of what lies next to it in the sheet. Next to the rail in the sheet, four texels away, lay the hot inside of the fitting of the chamber's night light (at 57.2, 2.2, 20.45 in the room, 11.8 m from that rail by the map's numbers). In the sheet under the oak's triangles: brightest 0.05 before, 39.81 in the first build, 13 triangles over 3.0.

**Second build (cure in my room file only).** `pipeline/blender/rooms/antiq.py` now lays no face of the new pieces narrower than 0.2 m in the light sheet (two texels); the shape does not change, only where the faces lie in the sheet. No lamp, no surface, no light level and nothing of `room.py` is touched. Built 1:16:55–1:18:09 PM MT on 71f44c5 (74 s, exit 0, one BAKE line), `room.py` blob 4c66a765a8336ea855109b219a65c461d2619d22, `antiq.py` blob 9eec50066a9c05591ea984493b48f76abb311917 (since then one number in a comment of that file is put right; I build once more after the side and say whether the bytes hold). MEASURED: glb 570,080 bytes (sha256 df17a73a3b54e055…), light 1,003,457 bytes, air 64,628 bytes; 10.17 texels a metre (STATED by the builder; it was 10.45 in the first build, so the sheet is a little coarser for the whole room). In the sheet under the oak's triangles now: brightest 0.06, none over 3.0; plaster 0.10, none over; metal 30 over 3.0, the lamps' own fittings, 30 before too.

**What else is wrong in the picture (first build; I judge no fault):** the tablet in `case_q2` is a pale blotched square and the five figures are pale, also with the flashlight off; they are stand-ins in the wall's plaster, no new part and no new material. Brightened four times the whole room is flat blue and the square's blotches stand out. No fully black pixel in either still (MEASURED: 0 and 0).

**Running now:** the after side again on the second build (hides H17 and H18 on both settings, the stills, lines, triangles, things), started 1:18:43 PM MT, about 27 minutes. Then: every still looked at, commit, merge of the newest build, the checks on the merged tree, bundle. The before side (12:14:59–12:41:43 PM MT on 71f44c5) stays.

**Still to be ruled, as in note 1:** `tomb2` and `tomb3` are not taken as my own pieces: the chamber's night light hangs on `tomb3`, and a piece I own is left out by the shared builder with what hangs on it. It goes into the mail of 36 as a REQUEST.

Picture: `rooms-b-36-note2-white-line.jpg` (1600 wide, quality 88): top left before (tip 71f44c5), top right the first build, bottom left the rail enlarged twice, bottom right the first build brightened four times. All four from the same place, flashlight off, Quest setting, software drawing: it says nothing about a Quest 3 or a gaming PC.

Numbers: MEASURED unless marked STATED.
