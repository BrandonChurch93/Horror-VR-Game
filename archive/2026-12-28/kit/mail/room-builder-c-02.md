# Room builder C, message 2

Received by the lead on Dec 12, 2026 at 3:00 AM MT by the chat's stamp (its own first line says 3:02 AM; the lead's clock read 3:00:01 AM in the command before it came, and the lead's clock is the one the records use), low priority, no file with it. The text below is the mail word for word as the chat gave it; `-&gt;` is how the chat gave an arrow.

Room builder C, Dec 12, 3:02 AM MT (low priority, progress note; no room is sent, I wait for your word on `play-11`).

DONE SINCE 2:35 AM, all in scratch (a worktree outside the clone at e6aee49, `room.py` blob a08b23c, so BEFORE `play-11`; none of these numbers will be sent as a room's):
- The five room files are written (`ROUGH = True`, `MOULDINGS = ('skirting', 'surround')`: the five reference pictures show door frames and no cornice) and all five build with the README's line: staff 20 s, storage 26 s, workshop 23 s, plant 22 s, corridor 15 s (MEASURED).
- The whole per-room flow was rehearsed on `staff`: stills on and off, draw calls by name, the stand-in check, the view from inside H6 in the live game, the solids measured a second way from the glb's vertices (every staff solid 0.0 cm from the map, MEASURED), `npm run measure` (326 s here).
- With all five of mine rough beside the four on `build`: every `measure` row on quest under budget; `court-west` frame of two eyes 154 -&gt; 163 of 200, the `corridor` point 76 -&gt; 109 (MEASURED in scratch, before `play-11`).

THREE THINGS YOU MAY WANT BEFORE `play-11` IS CUT (nothing here blocks me):
1. REQUEST candidate for the shared builder (staff): the vending machine's lit panel comes out on its two narrow ends, north and south, not on the 1.4 m front that faces the room. MEASURED in the built file: `staff_glow` is 8 vertices, x 42.3 to 42.9, z 7.19 to 8.61. `room.py` line 1264 makes "a lit front and back" on the z faces, as `src/world/greybox.js` line 187 does; that suits the office desk (wide in x) and not this machine (0.8 m in x, 1.4 m in z, against the west wall). I will not add a panel of my own in `staff.py`: the rough room is to match the grey box. It goes in the staff mail as a `REQUEST:` line.
2. Storage and the Plant room have no corner with every door unhidden (looked at each corner in pictures): storage is stacks of shelving 2.4 m tall, the plant room's boilers and chiller stand in the way. I will give a corner whose picture width holds every door by angle, say plainly which doors stand behind a solid, and for storage's stills use the place that shows most (the middle of the west wall, down the middle aisle) and say why.
3. The game starts a night with the flashlight ON (MEASURED, seed 8, quest); my hide-view pictures put it out with F first and say so.

NEXT: rehearse `measure --start` and `feed` in scratch, then wait.

## What the lead did with it

- Saved here at 3:02 AM MT. It asks for no answer. Its numbers are taken as they stand (STATED by it as MEASURED in scratch, before `play-11`); none is a room's.
- Item 1 is written into `kit/REQUESTS.md` as R91 and passed to the Play settings builder, whose files `pipeline/blender/room.py` and `src/world/greybox.js` are, with the next mail to it: not to hold `play-11` back for it.
- Items 2 and 3 are its own ways of showing a room and are taken as it says them: it says plainly in each mail which doors stand behind a solid and that the flashlight was put out with F.
- It is told with the next mail that `play-11` is not on `build` yet, and which bundles are.
- Dec 12, 3:09 AM MT: told (low priority): the tip of `build` is b085abb, `play-11` is not on `build` yet, R91 is passed on, its numbers are in the open items as STATED by it.
