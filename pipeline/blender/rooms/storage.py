# Storage, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A store room 18 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a concrete floor, three doors (to the corridor, the loading dock and the Workshop), no window. The nine runs of
# shelving are plain solids in the painted metal (the builder's part for the map's kind `rack`); the wardrobe (the
# hiding spot H3), the crate pile and the small crate are plain solids in oak; the five figures under dust sheets
# (the hiding spot H4 is among them) are a cone with a rounded head each, in the wall's plaster. Four surfaces.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D6, the door to the
# loading dock, at the west end of the middle aisle: the lit thing behind whatever stands in that aisle.
LAMPS = [{'kind': 'night', 'door': 'D6'}]
