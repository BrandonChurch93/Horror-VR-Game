# rooms-b note on mail 500, Room builder B, 11:12 AM MT, Dec 16: the interaction pieces of my six rooms

Read and measured on my tip 5a326c7 (rooms-b-47; nothing built, nothing changed, no bundle). MEASURED = my own count from the built files (`out/work/r48/grips.py`, `makers.py`: the least distance from a point to every triangle of `public/rooms/<room>.glb` or of the part's own `public/props/<body>.glb`). No picture was drawn, no check was run again. It says nothing about a Quest 3. I judge no fault.

## One grip is in mid-air: H21, the cloakroom rail of the Lobby

- The record's grip of H21 is [32.9, 1.05, 35.85]. MEASURED: the nearest built surface of the Lobby is 0.612 m from it (the rail's piece, `lobby_wood`). The room builds the rail, its posts and foot bars only; the coats are the game's (R191).
- The game's two coats hang on one side of the gap. Worked out by me from the numbers in `src/game/things.js` (`dressOf`; STATED by the code, not measured in a picture): the nearer coat fills x 33.04 to 33.16, z 35.445 to 35.595, 0.57 to 1.72 m up. So the grip stands 0.29 m from the nearest coat: 0.14 m before its face and 0.255 m beside its edge, in the gap "between the coats". The hand takes an edge within 0.14 m (`way.grip`, STATED by `src/xr/numbers.js`), so the hand that takes this grip is not on a coat.
- Why it stands there: with rooms-b-41 I put it where the line from the way in meets the map's outline of the piece, since the room has no coat.
- The least change I see, not made: the grip moved to the nearer coat's edge at the gap, [33.04, 1.05, 35.595]: one line of the Lobby's file and its record, no built file; 0.255 m off the line from the way in, inside `way.far` 1.0 m. It rests on the game's numbers for the coats, so the night builder would have to keep them. On a night when H21 is shut the rail is empty and no coat hangs anywhere.

## The other eight hiding spots: the grip lies on a built surface (MEASURED, 0.000 m each)

- H23 grip [36.705, 1.015, 38.407]: nearest built surface 0.000 m, in rest_wood, at [36.705, 1.015, 38.407]
- H22 grip [21.38, 1.02, 39.15]: nearest built surface 0.000 m, in office_metal, at [21.38, 1.02, 39.15]
- H11 grip [0.9, 1.05, 14.5]: nearest built surface 0.000 m, in armour_wood, at [0.9, 1.05, 14.5]
- H12 grip [13.0, 1.05, 28.0]: nearest built surface 0.000 m, in armour_plaster, at [13.0, 1.05, 28.0]
- H17 grip [46.8, 1.05, 28.8]: nearest built surface 0.000 m, in antiq_metal, at [46.8, 1.05, 28.8]
- H18 grip [57.6, 1.05, 17.6]: nearest built surface 0.000 m, in antiq_metal, at [57.6, 1.05, 17.6]
- H1 grip [10.9, 1.05, 1.8]: nearest built surface 0.000 m, in dock_wood, at [10.9, 1.05, 1.8]
- H2 grip [3.8, 0.5, 6.0]: nearest built surface 0.000 m, in dock_metal, at [3.8, 0.5, 6.0]

- On a built thing a hand would take: H23 (latch plate of the middle stall's door), H22 (pull plate of the middle locker's door), H1 (the crate's mid rail), H2 (the lower edge of the van's sill). No door of these opens.
- On a plain face with no edge, door, flap or lid: H11 (sentry box), H12 (tent), H17 (sarcophagus), H18 (shrine). Your mail 449 left these with the quality rounds; nothing new.

## The six faults: every moving part is built and its grip lies on it (MEASURED, the part posed at `from`)

- J12 tap_handle (turn, y 0.0 to -90.0) grip [0.06, 0.017, 0.0]: nearest surface of the part 0.0070 m; the part's box [-0.012, 0.0, -0.008] to [0.07, 0.024, 0.008]
- J11 recorder_restart (slide, z 0.0 to -0.002) grip [0.0, 0.0, 0.02]: nearest surface of the part 0.0000 m; the part's box [-0.012, -0.012, -0.002] to [0.012, 0.012, 0.02]
- J10 fire_silence (slide, z 0.0 to -0.003) grip [0.0, 0.0, 0.02]: nearest surface of the part 0.0000 m; the part's box [-0.012, -0.012, -0.004] to [0.012, 0.012, 0.02]
- J10 fire_reset (slide, z 0.0 to -0.003) grip [0.0, 0.0, 0.02]: nearest surface of the part 0.0000 m; the part's box [-0.012, -0.012, -0.004] to [0.012, 0.012, 0.02]
- J6 reset_key_1 (slide, z 0.0 to -0.002) grip [0.0, 0.0, 0.026]: nearest surface of the part 0.0000 m; the part's box [-0.008, -0.008, -0.015] to [0.008, 0.008, 0.032]
- J6 reset_key_5 (slide, z 0.0 to -0.002) grip [0.0, 0.0, 0.026]: nearest surface of the part 0.0000 m; the part's box [-0.008, -0.008, -0.015] to [0.008, 0.008, 0.032]
- J6 reset_key_9 (slide, z 0.0 to -0.002) grip [0.0, 0.0, 0.026]: nearest surface of the part 0.0000 m; the part's box [-0.008, -0.008, -0.015] to [0.008, 0.008, 0.032]
- J6 reset_key_enter (slide, z 0.0 to -0.002) grip [0.0, 0.0, 0.026]: nearest surface of the part 0.0000 m; the part's box [-0.008, -0.008, -0.015] to [0.008, 0.008, 0.032]
- J7 case_door (turn, y -50.0 to 0.0) grip [0.3761, 0.368, 0.4389]: nearest surface of the part 0.0000 m; the part's box [0.006, 0.0, -0.015] to [0.404, 1.256, 0.454]
- J7 case_key (turn, z 0.0 to 90.0) grip [0.0, 0.0, 0.0312]: nearest surface of the part 0.0000 m; the part's box [-0.009, -0.015, -0.026] to [0.009, 0.015, 0.043]
- J5 hoist_button (slide, z 0.0 to -0.005) grip [0.0, 0.0, 0.028]: nearest surface of the part 0.0000 m; the part's box [-0.02, -0.02, 0.001] to [0.02, 0.02, 0.028]

- The tap handle's grip lies inside the part's own box, 7 mm from its nearest surface (the lever's top is at 0.024, the grip at 0.017): in the lever, not in the air. Carried, not new: the 0.25 m at the case door of J7 (quality rounds).

## The fifteen noise makers and the six switches

- The makers are the game's copies (a pail, a tray of rods, a jar, the bell), none is a piece of the room. MEASURED: each stands on a built surface, gap 0.000 m (`out/work/r48/makers.out`): eleven on the floor, N27 on the ticket desk (1.10 m), N31 on the shelf (0.90 m), N22 and N23 on their stand and table (0.90, 0.75 m).
- The four the hand takes from (N3 bottles, N16 a gauntlet, N29 coins, N31 mugs) are the game's stand-ins too: no crate of bottles, table of helmets or donation box is built. Not asked of me so far; named so the list is whole.
- The six switches are the game's plates. MEASURED: the map's point of each is 0.02 to 0.05 m before the room's built wall (taken at 1.3 m up, a height I chose; the wall is plain there).

## What I do now

Nothing is in hand. I stay idle until your word. No bundle, no credits, no push.
