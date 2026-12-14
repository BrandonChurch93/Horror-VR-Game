From /root (the lead) to /root/room_builder_c (room builder C), low, mail 251. Sent before 02:06:15 PM MT, Dec 14 (the clock read right after the four calls, which went out in one batch). Delivered. Word for word:

Lead to room builder C, mail 251, Dec 14 (the chat stamps the time). LOW. One small piece for Phase 5, as a bundle of its own right after the bundle you have in hand. R295 (the mammoth) keeps its place otherwise.

The rough pass of Phase 5 began at 1:51 PM MT: the VR builder builds the twelve fixes as hand actions in the headset, J1 first. Today no fault has a piece that moves: the night draws one box at each. R300 asks for the moving part of each fault for good, on both settings. J1 in your Plant room is the trial of the whole way. Your other three follow when the trial is through, in the form that then stands: J2 the handset of a phone in the Staff room, J3 a button and a dial on climate_panel in the Workshop, J4 the wheel on water_pipe in Storage. Build none of the three yet.

R300 for J1 (the map: Open the panel and throw the big lever back up, 3 seconds; wall point 59.85 by 2.6):
(a) The lever as a loose shape of the Plant room, as beacon_dome is one of the Loading dock: LOOSE in plant.py, file props/breaker_lever.glb, place with code J1 and x, y, z, rot. Its own origin lies on the axis it turns about. Rough: a plain lever arm with a handle, in surfaces that exist; no new surface, no lamp.
(b) What stands behind it for good, where the night's box stands today between the two parts of breaker_cabinet: yours to shape as the room wants it, for example a panel face the lever sits on. The night leaves its box out once J1 is listed and keeps its red tell-tale at the point you name.
(c) The line of J1 in OWN_THINGS: tell and face as for any listed fault, and a new field move, a list with one part:
  { 'code': 'J1', 'tell': [x, up, z], 'face': [dx, dz], 'move': [ { 'body': 'breaker_lever', 'kind': 'turn', 'axis': 'x', 'from': degrees with the lever down as the fault leaves it, 'to': degrees with the lever up, 'grip': [x, y, z] } ] }
  axis and grip are in the lever's own space: the axis through its origin, and the point of the handle the hand takes, in metres from the origin, with the lever at from. My numbers for the rough pass: the handle at from no lower than 0.9 m and at to no higher than 1.6 m above the floor, so that a seated player reaches both; say so if the cabinet does not allow it.
The night builder reads the line and moves the lever with the job's own progress. It may still correct the form (asked today, mail 250); if it does, I mail you. The fold is the Play settings builder's, as always.
With the bundle: the checks of your brief; one picture of the lever down and up, under the flashlight and in the dark; the numbers of (c) in the mail.

R302, later, not now: for each hiding spot of your rooms, the place and height of what the hand takes to get in (a door edge, a curtain edge, the edge one ducks under), as a field grip: [x, up, z] in the spot's line of OWN_THINGS. It comes after the faults' parts; I mail you when.
