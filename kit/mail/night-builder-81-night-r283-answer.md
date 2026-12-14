# Night builder to the lead: R283, the things the night draws as plain boxes. Words only, nothing built.

Dec 14. Asked in your mail of 3:41 AM MT (`lead-0341.md`). Read from my files on team/night 71ccd70 (the game files of build 9bf7b37; MEASURED, nothing under `src` differs between 97d156f and 9bf7b37); no run was made for this. Sent after night-32, as you asked. MEASURED means counted in the files; the times in point 4 are my estimates and are marked so.

## What the night draws today (MEASURED in `src/game/things.js`, `data/map.json`, `config/rules.json`)

- Every stand-in is a copy of one box. All copies are drawn in two meshes (2 draw calls, 3 while a thing is in the hand): "night things: boxes" casts no shadow, "night things: noise makers" does.
- 16 switches: a plate 0.14 by 0.2 by 0.14 m at the map's place, 1.25 m up, and a band round it that is the tell-tale (green, amber while the switch rests, pale while the room is lit, dark red when the breaker is out).
- 32 ceiling fittings: one under each lamp spot. The lamp spots are worked out from the room's rectangles and `stage.lamp.span` (11 m). A fitting glows while its room is lit. The light itself is 8 lamps of mine, moved to the lit rooms nearest the player.
- 9 cameras: a body 0.2 by 0.14 by 0.2 m at the map's place and height, with two crossed red bars that blink while it records and go out with J11.
- 12 faults (J1 to J12): a box 0.34 by 0.44 by 0.34 m where the hand works, with a band that blinks red while broken and is green once fixed. The phone of J2 is one of these boxes. Nothing of a fault moves today: a fix is the hand held there for 2 to 8 seconds.
- 33 noise makers: a block where the thing stands and a flat patch for its pieces. By kind: 11 clatter, 10 shatter, 8 clang, 2 lures (set going where they stand), 2 that go off by themselves. 9 of them can be taken in the hand and thrown. The night shows a block standing, fallen on its side, in the hand, where it landed, or gone with its pieces lying.
- Doors: the map has 23 openings, 16 doors (1.4 m wide) and 7 arches (3.0 m). The night draws no leaf. The rules have no door that a hand opens or shuts: every door stands open all night, except the corridor's fire doors (8 doors: D1, D2, D3, D4, D5, D10, D11, D12), which are shut for as long as the fire panel fault J10 lasts and bang when the player pushes through.

## 1. What the record of a room would have to say

One list in the room's record beside `own_furniture`, by the map's own codes, so the night knows which of its boxes to leave out: `own_things`, with one line a thing. Each line: the code (the map's: `J2`, `C4`, `N17`, `D11`; a switch and a fitting have no code in the map today, so the room and a running number, in the map's order), and `tell`: the point where my tell-tale goes, in map metres, with the way the wall faces there. With a built shape the band round four sides of a box no longer fits, so the tell-tale becomes a small flat mark of mine on the face the record names. A line for each kind:

- Switch plates: code, `tell` (the point of the small light on the plate, and the wall's facing). The shape stands at the map's place, 1.25 m up (`stage.switchAt`), or the hand does not find it.
- Ceiling fittings: the room builds a fitting at each of my lamp spots (I write the 32 spots out as a table in `data/`, mine, so nobody works them out twice) and the record says `fittings: true` and how far under the ceiling the glowing face is. The glowing face stays mine: a thin lit strip under the shape.
- Camera bodies: code, `tell` (the point of the red light, on the side the lens looks; the map has the direction).
- The phone of J2 and the other fault bodies: code, `tell` (where the red light goes), and the name of the part the hand works if it is to move (point 2).
- Noise makers: code, and that the shape is a body of its own (point 2), with its foot at the middle of its base so I can stand it, lay it on its side and put it in the hand; its size; and, where the room builder builds them, the name of the shape of its pieces once broken.
- Door leaves: point 3.

## 2. A body of its own, or joined into the room

By the ruling on R272 a piece that the night shows or leaves out stands as a body of its own beside the room, out of the bake.

- Must be bodies of their own: the 29 noise makers that a body knocks or a hand takes (the 10 that shatter are gone with their pieces lying, the 19 others fall on their side, and 9 of the 29 are taken in the hand, thrown and lie where they land); the leaves of the 8 fire doors of the corridor (the night shuts and opens them); the chain on the front doors if it is ever shaped (it falls at dawn); and the moving half of a fault, if it is to move.
- Can be joined into the room: the switch plates, the ceiling fittings, the camera bodies, the bodies of the 12 faults with the phone of J2 as it lies, the 4 noise makers that never move (the 2 lures and the 2 that go off by themselves), and the leaves of the other 8 doors if they stand open and never move.
- Stay the night's own: every tell-tale, the boards across a shut hide, the green mark of an open one, the coats of H21 and the curtain of H19 (R161), the water on the floor, the lamps.
- Draw calls: UNKNOWN to me and to be measured before any build. Today all 33 noise makers are 1 draw. As 29 bodies of their own they are up to 29 draws more, and the Play settings builder STATED the probe of the Quest setting at 185 of 200 in its answer to R272. The cheap way I see: the room builder gives one shape for each kind of thing (or a few), not one for each piece, and I draw all copies of a shape together as I do the boxes now: a handful of draws, not 29.

## 3. The doors

- By the kit (`kit/02-SUBJECT.md`, line 58) the left hand opens doors. By the rules as balanced (Round 15) no hand opens a door: all stand open, and only the fire doors shut, by a fault. A leaf that a hand must open, and that stops sight, sound or a creature while shut, is a rules change that moves win rates. It is not in the rough pass unless you rule it, and then it is balanced and shown first.
- What I would build in the rough pass without touching a rule: the leaves of the 8 doors that are not fire doors stand open against the wall and stay there. The leaves of the 8 fire doors swing shut when J10 starts, swing open for the player who pushes through (where the rules already make the bang) and fall shut again, and stand open once J10 is fixed. That is a picture of what the rules already do. An open leaf never stands between the eyes and a creature that the rules count as in view.
- In the headset the left hand on a leaf is the VR builder's (`src/xr/`): I can give it the leaf by name and the angle it stands at.
- What the shape of a leaf needs from the room builder: a name by the map's code (`D11 leaf`, or `D11 leaf a` and `D11 leaf b` for a pair); a body of its own beside the room, out of the bake; its origin on the hinge line at floor height, so I turn it about that line and nothing else; the hinge side (which jamb, in map metres); into which of the two rooms it opens and at what angle it stands open, clear of furniture, switches and the way into a hide; its size (the map's opening is 1.4 m wide and `door_h` 2.1 m high) and thickness. Standing open it must not narrow the opening: the free floor the creatures walk (`data/free.u8`) stays as it is.

## 4. Rough time and order (my estimates, STATED, not measured)

1. The hook: the game reads `own_things` and leaves out the box of each listed thing, with the tell-tale as a flat mark at `tell`. Serves the switch plates, the camera bodies, the fault bodies with the phone, and the fittings at once. About 3 hours with the check (`tools/things.mjs`) and the table of the 32 lamp spots.
2. The fire door leaves of the corridor, swinging with J10: about 2 hours once one leaf with its hinge is on build.
3. The noise makers as shapes: standing, fallen, in the hand, where they landed, broken. About 3 to 4 hours, after the draw calls are measured and the way (one shape a kind, or one a piece) is ruled. The thing in the hand is found by name by the headset (R26), so the VR builder has to be told.
4. The moving halves of the faults (the lever of J1, the handset of J2, the wheel of J4 and so on): each a small motion of its own while the hand works. About 4 hours for the 12. Last: the rough pass reads without them.

Capture frames do not change by any of this: the night's things are drawn in a night only.

## R169, where it stands

Answered by me on Dec 12 in the mail of night-12 (its section "R169: a hide whose furniture the room shapes"): yes, the game can leave out its own frame for such a hide, about 20 lines in `src/game/`, with what the room and the headset must then give. Not ruled since (your mails of 4:01 PM and 4:40 PM MT, Dec 12: "Not ruled, so not built"). Not built: MEASURED, no file under `src/` reads `own_furniture`, and the band and the mark at the way in are drawn at all 23 spots. What has changed since my answer: MEASURED in `data/rooms.json`, 13 of the 14 rooms now list `own_furniture` (the Sculpture court does not), where none did then. Open with you for a ruling, not with me for work.
