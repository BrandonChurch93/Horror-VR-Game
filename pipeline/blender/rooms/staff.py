# The Staff room, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A service room 8 by 10 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a lino floor, three doors (to the corridor, the Workshop and the Plant room), no window. The table with its
# chairs and the kitchenette are plain solids in oak; the row of lockers (the hiding spot H6 is one of them) and the
# vending machine are plain solids in the painted metal; the sofa is a plain solid in the wall's plaster. The lit
# panel of the vending machine (on its two narrow ends, where the grey box has it) is a part of its own (`glow`),
# one draw call more than the four.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own (the vending machine's lit panel
# is the `glow` part). It stands by D9, the door to the Plant room, in the wall the lockers end at: under this 3 m
# ceiling the builder stands it beside the door, not over it (README, Lamps).
LAMPS = [{'kind': 'night', 'door': 'D9'}]
