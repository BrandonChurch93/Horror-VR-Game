# The Staff room, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A service room 8 by 10 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a lino floor, three doors (to the corridor, the Workshop and the Plant room), no window. The table with its
# chairs and the kitchenette are plain solids in oak; the row of lockers (the hiding spot H6 is one of them) and the
# sofa are plain solids: the lockers in the painted metal, the sofa in the wall's plaster. The vending machine is
# shaped here (OWN_FURNITURE, pieces(R) below), in the painted metal. Its lit panel is a part of its own (`glow`),
# one draw call more than the four: on its 1.4 m front, the face that looks into the room (request R91), not on
# its two narrow ends.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own (the vending machine's lit panel
# is the `glow` part). It stands by D9, the door to the Plant room, in the wall the lockers end at: under this 3 m
# ceiling the builder stands it beside the door, not over it (README, Lamps).
LAMPS = [{'kind': 'night', 'door': 'D9'}]
# The vending machine is the room's file's to shape (requests R160, R163): the lit thing of this room, the light a
# figure in front of it is seen against.
OWN_FURNITURE = ('vending',)


def pieces(R):
    """The vending machine (the map's `vending`: 0.8 m deep, 1.4 m wide, 1.9 m high, its back to the west wall),
    inside the map's outline and height of it. A cabinet on a plinth set back under it, a rim round its front, and
    in the rim: the lit panel in a bezel, under it a strip for the choice and a plate with the coin slot and the
    coin cup, under those the hatch the goods drop into, with a hood over it. All of it is the room's painted
    metal: no part more than the plain solid had.

    The lit panel is the builder's own, face for face: the same `glow` part, the same size and height (1.2 m wide,
    from 0.55 to 0.95 of the machine's height) and 1 cm proud of the face behind it. It stands 5 cm further back
    than on the plain solid, which had it 1 cm outside the map's outline: here the rim and the bezel stand in front
    of it and end on the outline. Nothing lies across the panel: no shelf, no bar, no goods. Its light on the room
    is not this file's: the game's stand-in light at the map's `glows` (src/world/greybox.js), which has no
    shadow, so no shape here covers it."""
    S = R['S']
    f = R['furn']('vending')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    face = x1 - 0.06                                        # the cabinet's front: 6 cm inside the outline's
    S.box('metal', x0, 0.08, za, face, h, zb, 'y')                                # the cabinet
    S.box('metal', x0, 0.0, za + 0.05, face - 0.05, 0.08, zb - 0.05, 'yY')        # the plinth, set back under it
    S.box('metal', face, h - 0.04, za, x1, h, zb, 'x')                            # the rim: top,
    S.box('metal', face, 0.08, za, x1, 0.12, zb, 'x')                             # bottom
    S.box('metal', face, 0.12, za, x1, h - 0.04, za + 0.04, 'xyY')                # and the two sides
    S.box('metal', face, 0.12, zb - 0.04, x1, h - 0.04, zb, 'xyY')
    py0, py1, pa, pb = h * 0.55, h * 0.95, za + 0.1, zb - 0.1                     # the lit panel, as the builder has it
    S.box('glow', face, py0, pa, face + 0.01, py1, pb, 'xyYzZ')
    b, out = 0.03, face + 0.04                                                    # its bezel: 3 cm wide, 4 cm proud
    S.box('metal', face, py1, pa - b, out, py1 + b, pb + b, 'x')
    S.box('metal', face, py0 - b, pa - b, out, py0, pb + b, 'x')
    S.box('metal', face, py0, pa - b, out, py1, pa, 'xyY')
    S.box('metal', face, py0, pb, out, py1, pb + b, 'xyY')
    S.box('metal', face, 0.80, pa + 0.04, face + 0.015, 0.92, pa + 0.68, 'x')     # the strip for the choice
    S.box('metal', face, 0.74, pb - 0.42, face + 0.02, 0.96, pb - 0.02, 'x')      # the coin plate,
    S.box('metal', face + 0.02, 0.88, pb - 0.16, face + 0.035, 0.93, pb - 0.06, 'x')   # its slot's surround
    S.box('metal', face + 0.02, 0.76, pb - 0.16, face + 0.045, 0.80, pb - 0.06, 'x')   # and the coin cup's ledge
    ha, hb = za + 0.22, zb - 0.22                                                 # the hatch: 0.96 m wide
    S.box('metal', face, 0.60, ha, face + 0.05, 0.64, hb, 'x')                    # its hood,
    S.box('metal', face, 0.26, ha, face + 0.035, 0.30, hb, 'x')                   # its sill,
    S.box('metal', face, 0.30, ha, face + 0.035, 0.60, ha + 0.04, 'xyY')          # its two cheeks
    S.box('metal', face, 0.30, hb - 0.04, face + 0.035, 0.60, hb, 'xyY')
    S.box('metal', face, 0.30, ha + 0.04, face + 0.012, 0.60, hb - 0.04, 'xyYzZ') # and the flap
