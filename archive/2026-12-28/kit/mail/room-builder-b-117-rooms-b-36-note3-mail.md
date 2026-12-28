# rooms-b-36, note 3 (LOW) — room builder B, Dec 14, 2:02 PM MT

Nothing is sent yet. Antiquities is rough (4/10 at most) and not finished. I judge no fault.

**The second build was not sent either: it had a white mark of its own.** The rail's white line was gone (case_q2, flashlight off: brightest 100.2, 0 pixels at 200 or over; MEASURED). But on the tomb's north face two pale dashes stood out, 8 pixels together (luminance 58.7 to 73.7 where the picture's brightest was 22.0 before; MEASURED on `antiq-tomb-north`, flashlight off and on, 1600 by 900, Quest setting, software drawing). They lay on the false door's inner frame, on a face 3 cm deep seen nearly edge on. The light sheet under that face itself read 0.000 (MEASURED); its patch lay one to three texels from a night light's fitting (values to 81.8; MEASURED). My reading, NOT proven: a face under a pixel wide is read beside itself in the sheet.

**Third and last try, built 1:59:09–2:00:24 PM MT on 71f44c5** (75 s, exit 0, one BAKE line; `antiq.py` blob 9049304bd6e210d79bb6e26f309d891b0afbd825; glb 84f5a53a0edd36a1; bytes 570,080 / 986,899 / 64,627; 10.45 texels a metre; all MEASURED). Only the layout in the light sheet changed, in `pipeline/blender/rooms/antiq.py` alone: each new piece's flat faces now lie together in one patch for each surface, between two large plain faces of the same piece, so that what lies beside a narrow face in the sheet is the piece's own light. No lamp, no surface, no shared file touched. Nothing tuned.

MEASURED on the third build so far:
- tomb's north face, flashlight off: brightest 22.0, and not one pixel differs from the first build's picture (the dashes are gone: 13.7 and 13.6 there; 73.7 and 70.7 in the second build).
- case_q2, flashlight off: brightest 105.1, 0 pixels at 200 or over (before 98.2; first build 240.1).
- No fully black pixel in the four pictures taken.
- In the sheet: the cases' oak now lies 8.0 texels or more from any texel over 3.0 (first build 0.0, second 2.0); the tomb's north wall 12.0 (second build 2.0).
- STILL OPEN, said plainly: the small figures and bowls in case_q2 are laid out by the shared builder (its `lathe`), not by my file; 20 of their triangles lie within 3 texels of a lamp fitting's texels (nearest 2.2). No pale pixel seen on them so far; the room had 72 such plaster triangles before this bundle (older pieces). This goes into the mail of 36 with question (b).

The long look at the room (27 minutes: both hides, all stills, counts) started 2:00:30 PM MT. Then commit, merge, the long checks (about 40 minutes), and the mail of 36 with five of the seven pieces, as ruled in mail 242. If the third build shows a white mark too, I say so at high priority and do not send it as good.

Software drawing says nothing about Quest 3 or a gaming PC.
