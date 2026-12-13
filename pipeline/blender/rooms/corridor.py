# The Service corridor, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The back corridor, 60 by 3 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a lino floor, eight doors (five to the back rooms, three to the galleries) and a window in each end
# wall, which the builder cuts and cases. The map's two pairs of fire doors, held open, are still the grey box's
# flat leaves on the wall face; the builder knows where each leaf lies and keeps the skirting clear of it (README,
# The grey-box's flat doors). The corridor has its two windows, 60 m apart, and one night light (below). The cleaner's cupboard (the
# hiding spot H8), the stacked chairs and the crates are plain solids in oak; the cleaning cart and the riser
# cupboard (the hiding spot H10) are plain solids in the painted metal; the trolley under its dust sheet (the
# hiding spot H9) is a plain block in the wall's plaster.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (request R195, a try for the lead's ruling, Dec 12, 2026): beside D2, the door to Storage, 11 m west
# of the trolley (the hiding spot H9). From under the trolley's sheet the view looks west down the corridor, and a
# figure that stands 3 m or 6 m off on that line had nothing lit behind it: the two windows are 32 m and 27 m away.
# The light's pool on the floor in front of D2 lies behind that line. Its colour and strength are the kind's own
# (config/showcase.json, look.lamps.night); nothing is set here.
LAMPS = [{'kind': 'night', 'door': 'D2'}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'camera_bracket': 'rough'}


def pieces(R):
    """What holds camera 7 (the map's C7): the game draws the camera as a box 0.2 by 0.14 by 0.2 m with a red light,
    0.35 m in front of the east wall and 2.7 m up, over the window's head, and nothing joins it to the wall. Here: a
    wall plate, an arm from the plate to the back of the game's box, and a conduit from the plate to the ceiling,
    all in the room's painted metal: no part more. All of it stands behind the game's box: the feed's own lens
    stands 0.2 m in front of the box (src/game/tablet.js) and must see none of it. The box, its red light and
    whatever blinks stay the game's."""
    S, tube = R['S'], R['tube']
    c = next(c for c in R['M']['cams'] if c['code'] == 'C7')
    wall = R['ROOM']['rects'][0][2] - R['M']['wall']        # the east wall's face (the room is to its west)
    y, z, back = c['h'], c['y'], c['x'] + 0.10              # the back of the game's box
    S.box('metal', wall - 0.012, y - 0.09, z - 0.07, wall, y + 0.09, z + 0.07, 'X')            # the wall plate
    S.box('metal', back, y - 0.02, z - 0.02, wall - 0.012, y + 0.02, z + 0.02, 'X')            # the arm
    tube('metal', (wall - 0.03, y + 0.09, z), (wall - 0.03, R['CEIL'], z), 0.012, 8, '')       # the conduit
