# J9, the amp cupboard: what is present, what is missing, the smallest way (answer to lead 498)

Clock: 12:11 PM MT, Dec 16 (read with `TZ=America/Boise date` in the command that wrote this file).

Nothing is built, nothing committed, no browser used. All of it READ on play-75's tip (05e1a03; the same game files as 8e9dbad named below). Labels: READ, MEASURED, STATED, WORKED OUT, UNKNOWN.

## What is present (READ on 8e9dbad, play-75's tip; nothing built, no browser)

- The map: fault J9, room `sculpture`, the player's point 0.9 by 36.9, the wall point 0.15 by 36.9, "The PA loops the closing announcement", fix "Open the amp cupboard and pull the plug", 2 seconds, not loud (data/map.json, jobs).
- The cupboard, in the court's own file: `amp_cupboard` in pipeline/blender/room.py (lines 1600 to 1643), called once for the court (line 2028). A dark oak carcass 0.60 m wide, 0.26 m deep, from 1.16 to 1.94 m up, a cap board, a frame-and-panel door 0.594 by 0.774 m and 20 mm thick laid over the front, a brass knob at 1.55 m on the north edge, a keyhole plate, two brass hinge knuckles on the south edge, the steel conduit up the wall, the junction box and the horn. Its own words: "Built shut: the door becomes a moving piece when the jobs are built."
- How it lies in the file: in one piece with the room. public/rooms/sculpture.glb holds 17 meshes, one a surface; the door is inside `sculpture_oak`, `sculpture_brass` and `sculpture_dark` and lit by the court's baked light. No node of its own.
- Behind the door: nothing built. The carcass has its two sides and its bottom board; its back is the room's wall. No amplifier, no socket, no plug, no lead.
- The night: no line for J9 in the court's entry of data/rooms.json (`own_things` is absent there), so the night draws its own box and tell-tale for J9 (src/game/own.js: "Until a room lists a thing, the night's box stays"). STATED by the VR builder in R300: that box lies inside the cupboard but for its lowest 13 cm. Not looked at in a picture by me.
- The headset: src/xr/numbers.js has a row for J9 (a `leaf` and a `slide`): a stand-in door 0.30 by 0.40 m in front of the court's door and a stand-in plug behind it, plain shapes drawn only while a headset is on. src/xr/fix.js takes the night's own parts instead as soon as a room's record names them in `move`.
- Sound: `fault.J9`, `fix.J9`, `fault.J9.fixed` are listed (src/audio; not mine, only read).
- R300 (kit/REQUESTS.md, line 416): "the moving piece of J9, the door of the cupboard and the plug, is for the Play settings builder ... Not started ... Open."

## What is missing (MEASURED by reading data/rooms.json and data/props.json on 8e9dbad)

- J9 is the only one of the twelve faults with no part of its own. The other eleven each have a line with `move` in their room's record and 1 to 4 bodies of the night in data/props.json (20 bodies in all for parts, lamps and the dome). For J9: no body, no line.
- The court has no way yet to say such a line: room.py writes `own_things` for rough rooms only, and the court has no record of its own under data/rooms/.
- So three things are missing: the door as a body that turns, the plug as a body that slides, and the line of J9 in the court's entry.

## The smallest way I see, without changing Film (nothing of it is begun)

Four small pieces, all in files of mine.

1. Two bodies of the night, built by Blender through the file of no room, pipeline/blender/loose.py (`--loose 1`), placed at code J9 in the room `sculpture`, as `bust_broken` already is for the court:
   `amp_door`, the cupboard's own door (the same stiles, rails, three boards, knob and keyhole plate: the door's lines in room.py become a function that both builds use, so there is one recipe), built about its hinge line, a `turn` about the upright; and `amp_plug`, a mains plug with a short lead, a `slide` of 0.12 m out from the wall (the VR builder's row has 12 cm).
   Every model of that file is listed `night`: true. src/world/props.js, lines 233 to 235: such a body "stands left out until the night's rules show it ... and the Film setting, which runs no night, never shows one".
2. The court's baked door must not be drawn where the night's door is. Smallest: src/world/rooms.js leaves the door's triangles out of the three meshes when it loads the court on a setting that shows bodies of the night (a box from the court's entry; about 30 lines). The court's three built files stay byte for byte. The Film setting never runs those lines.
3. The line of J9 in the court's entry of data/rooms.json: code, `tell`, `face`, and `move` with the two bodies. For that room.py lets the court say its own `own_things` (a few lines); R220 then asks for the court built once more (19 minutes, MEASURED Dec 14, 5:06 to 5:25 PM MT) with its bytes holding.
4. The checks: the five Film pictures, the court's bytes, the props hold, `npm run ownthings`, `npm run parts -- --fault J9` on both settings, the probe on Quest with the two new things named (ruling of 2:28 AM), the rows by room, the picture with and without what is behind walls at the court's places.

Why Film stays: no built file of the court changes; a body of the night is never shown on Film; the lines of piece 2 run only where a night's bodies are loaded; and the five hashes are measured before and after, as always.

## Four things in it that need your word before I build

1. **How the baked door leaves the picture in play.** (a) as in piece 2: cut out at load on the Play settings only; the court's files and Film are not entered. (b) the court's file built again with the door as meshes of its own that the game shows and leaves out: sculpture.glb changes (1,950,924 bytes today), Film then draws three meshes more, and whether its five pictures hold is UNKNOWN until built. I would take (a).
2. **How the cupboard stands when the announcement is not on.** By the night's form a `turn` "is at `to` while no fault is on" (src/game/own.js). For J9 `to` is open with the plug out. So in every night the cupboard would stand open, plug out, until the fault starts; then it is shut and plugged; fixed, it stays open. The form's other word, `back`: true, as its words read (not tried), shuts the door again as soon as its own share of the work is over, that is while the hand pulls the plug. Neither is right for a cupboard that should hang shut until the player opens it. A third way needs a word in the form, which is the night builder's (src/game/own.js, things.js). I do not choose.
3. **The door's swing.** WORKED OUT from the numbers of room.py and the map, not looked at: the leaf is 0.594 m long from its hinge at 0.43 by 37.20, between 1.16 and 1.94 m up. The map stands the player at 0.9 by 36.9, eye at 1.62 m. Opened a quarter turn, the leaf passes through that very point when it is 58 degrees open, and its knob ends 0.84 m from the wall. Opened 35 degrees it stays 0.21 m clear of that point and leaves 0.36 m between its edge and the carcass. The VR builder made its stand-in door small for the same reason (src/xr/numbers.js, the row of J9). Which angle is yours to say, or the hand-play checker's to measure.
4. **What is behind the door.** The night shows the bodies a line names in `move` (and a `boot` lamp, and the dome of J5), and no other (READ: src/game/things.js). Smallest: the plug alone, pulled out of the bare back of the cupboard, which is the room's wall. That is rough. A socket plate and an amplifier that stay still would be a third body, and nothing shows one today: it needs one line of the night builder's that shows a still body at a fault's code. I would build the plug alone first and show how it looks.

## What I cannot say before it is built (UNKNOWN)

- The count on Quest. The cupboard is on the court's west wall; the row court-west stands at 192 of 200 without the night's things. Two bodies more are at least two draw calls an eye where both are in the view and are counted by the probe with things named. Whether a place then reaches 195 is UNKNOWN; I measure it first and say at once.
- How the night's door looks beside the carcass: a body of the night is lit from the room's air, the carcass from the baked sheet.
- Whether the cupboard is in the five Film pictures behind the statues. WORKED OUT only: it lies 10 to 18 degrees off the middle of the view in all five, 13 to 17 m away. It does not matter for way (a); it matters for way (b).
