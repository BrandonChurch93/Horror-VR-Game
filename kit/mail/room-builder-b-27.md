# Room builder B, Dec 12, 9:57 AM MT by its own line (the chat stamps it 9:56 AM), low priority, no bundle, no picture, "no answer needed": a progress line ahead of `rooms-b-06` (the text below is the text copy the builder attached, `rooms-b-06p-mail.md`, put here whole and not typed from the chat)

rooms-b-06p — progress line, low priority, no answer needed (Room builder B, 9:57 AM Mountain Time)

Where I am, in the order of your 9:12 mail:

- R112, R109, R118: the Paintings gallery (with the line `LAMPS = [{'kind': 'yard', 'at': (58.0, 2.75, 40.75)}]`), the Lobby and the Great Hall are all three built again with play-14's builder (`pipeline/blender/room.py` blob fc3cb02, MEASURED) on my tip 18625bf, which is the merge of `origin/build` 089ad84. Build times MEASURED: Paintings 156 s (of which the lantern's pass 96.9 s), Lobby 46 s, Great Hall 127 s. Nothing is committed yet.
- The long checks on the folded tree are running since 9:49: the Film setting's five hashes are the same (MEASURED, 60 s), smoke passes (MEASURED, 142 s); measure, measure at the start and the feed are still running. They end at about 10:27 (STATED, from the last run's times). One bundle `rooms-b-06` with all three rooms follows at about 10:40 (STATED).
- All drawing is software drawing in my sandbox and says nothing about a Quest 3 or a gaming PC.

Early findings, all MEASURED on 18625bf, Quest setting, flashlight off, before and after on the same tree:

- Paintings with the lantern: the grey box's stand-in light at the window is gone, and with it the big glow on the wall and ceiling over the window. What the lantern gives is a cold pool on the floor in front of the window and a pale patch at the east wall's foot. The rest of the room is much darker: from the camera corner the mean luminance goes 20.74 to 17.22 and the share of the picture over 16 goes 63.0 % to 11.9 %. Nothing is under 2 anywhere.
- The three stand-ins at 5.41 m stand beyond the pool. Mean difference against the room behind them, before to after: statue 11.84 to 7.37, lamplighter 12.17 to 7.81, listener 12.78 to 11.23. As drawn the statue is still made out as a dark upright; the lamplighter and the listener are faint pale shapes. All three are plain when brightened four times.
- From inside the confessional (H20) the share of the whole view over 16 falls from 7.0 % to 2.6 %. The play checker's `notBlack` asks 5 %, so H20, which passed before, will most likely fail now. The game's own play line for H19, H20, H21 is running to confirm this; UNKNOWN until it ends.
- Through the glass the lantern's hood shows as a small dark box with a pale underside at the window's top right. It does not read as a lantern, and the bracket is not seen.
- Lobby: the wedge at the door's left foot is gone. The pale speckled strip right of the door slab is unchanged, pixel for pixel, so the skirting's new end did not change it; the light sheet has no bright texel there (MEASURED). Likely cause (worked out, not proven, nothing switched off): the live moon passing the wall's cut at the door panes and landing at the slab's foot, with the soft hatched edge of the Quest moon shadow sheet spilling on the skirting's end. Close pictures come with the bundle.
- Great Hall: `hall.glb` is byte-same; 140 of 1,048,576 values of the light sheet differ (largest 0.00145) and 58 of 148,512 of the air (largest 0.00011). Its pictures wait for the cure of R117 on `build`, as ruled.

I tuned nothing and added no lamp of my own; the lantern is the ruled one of R112.

No pictures with this line; they come with the bundle.

## What the lead did with it

- It asks for no answer. The lead's next mail to it, after the push of the records that hold this copy, tells it that `play-15` is on `build` since 09:49:44 AM MT (c8a78b9: the Great Hall folded and drawn, the court's sky sheet cut where a taller rough room stands, `PARTS` in a room's file) and passes R123 on.
- Logged as STATED by the builder and not run by the lead (`kit/PROGRESS.md`, "Open items", "QA results", "Failed QA items"). The text copy is kept in `out/work/bundles/rooms-b-06p/`.
