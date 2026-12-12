# The Workshop, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The conservation workshop, 12 by 10 m under a 3.6 m ceiling: plain plastered walls with a skirting and door
# frames, no cornice, a concrete floor, three doors (to the corridor, Storage and the Staff room), no window. The
# work table and the tool bench are plain solids in oak; the chemical cabinets, the spray booth (the hiding spot H5)
# and the sink and kiln are plain solids in the painted metal; the altarpiece under its sheet on the table is a
# plain block and the figure under a dust sheet a cone with a rounded head, both in the wall's plaster.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own. It stands over D7, the door to
# Storage: the door in front of the spray booth's opening (seen from the hiding spot H5 a little left of straight
# ahead; the booth's own wall hides D8 from there), and the doorway one looks into from Storage.
LAMPS = [{'kind': 'night', 'door': 'D7'}]
