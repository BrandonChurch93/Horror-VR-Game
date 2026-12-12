# The Plant room, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The boiler room, 10 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a concrete floor, two doors (to the corridor and the Staff room), no window. The two boilers (the hiding
# spot H7 is the gap between them), the chiller and the loose floor grating are plain solids in the painted metal;
# the water tank is a plain cylinder in the same metal; the bench is a plain solid in oak.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D5, the door to
# the corridor: the door straight ahead of the gap between the boilers (the hiding spot H7; the west boiler hides
# D9 from there, and D9 has the Staff room's night light on its other side).
LAMPS = [{'kind': 'night', 'door': 'D5'}]
