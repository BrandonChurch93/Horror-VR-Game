# The Service corridor, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The back corridor, 60 by 3 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a lino floor, eight doors (five to the back rooms, three to the galleries) and a window in each end
# wall, which the builder cuts and cases; each holds a wooden frame with a mullion and a transom (pieces(R) below). The map's two pairs of fire doors, held open, are still the grey box's
# flat leaves on the wall face; the builder knows where each leaf lies and keeps the skirting clear of it (README,
# The grey-box's flat doors). The corridor has its two windows, 60 m apart, and one night light (below). The cleaner's cupboard (the
# hiding spot H8), the stacked chairs and the crates are plain solids in oak; the cleaning cart and the riser
# cupboard (the hiding spot H10) are plain solids in the painted metal; the trolley under its dust sheet (the
# hiding spot H9) is a plain block in the wall's plaster.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (request R195, ruled YES by the lead Dec 12, 2026, as built: the kind's own colour and strength,
# nothing tuned): beside D2, the door to Storage, 11 m west
# of the trolley (the hiding spot H9). From under the trolley's sheet the view looks west down the corridor, and a
# figure that stands 3 m or 6 m off on that line had nothing lit behind it: the two windows are 32 m and 27 m away.
# The light's pool on the floor in front of D2 lies behind that line. Its colour and strength are the kind's own
# (config/showcase.json, look.lamps.night); nothing is set here.
LAMPS = [{'kind': 'night', 'door': 'D2'}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'camera_bracket': 'rough', 'window_frames': 'rough'}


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

    # ---- the two end windows (the map's wallmarks 'Corridor window' in the west and the east wall): the builder
    # cuts each through the wall, lines the cut, sets one pane 2 cm on the room's side of the wall's middle and a
    # board under and over the opening. Here, in each: a wooden frame 4 cm wide round the pane, one mullion up its
    # middle and one transom two thirds of the way up, all against the pane on the room's side and inside the cut,
    # in the room's wood: no part more. They stand in the bake, so they cover a share of the sky the window lets in.
    x0, z0, x1, z1 = R['ROOM']['rects'][0]
    for w in R['M']['wallmarks']:
        if w['kind'] != 'window' or w['x0'] != w['x1'] or w['x0'] not in (x0, x1) or not (z0 < w['y0'] < w['y1'] < z1):
            continue
        sill, head = R['OUTSIDE_WINDOW']['v']
        lo, hi, a, b = sill + 0.02, head - 0.02, w['y0'], w['y1']       # between the two boards' faces in the opening
        west = w['x0'] == x0
        pane = w['x0'] + (0.02 if west else -0.02)
        def bar(d, y0, za, y1, zb, skip):
            """A bar d deep from the pane towards the room; its face on the pane is left out."""
            if west:
                S.box('wood', pane, y0, za, pane + d, y1, zb, 'x' + skip)
            else:
                S.box('wood', pane - d, y0, za, pane, y1, zb, 'X' + skip)
        f, g, mid = 0.04, 0.025, (a + b) / 2
        bar(0.04, lo, a, lo + f, b, 'yzZ')                              # the frame: bottom rail,
        bar(0.04, hi - f, a, hi, b, 'YzZ')                              # top rail
        bar(0.04, lo + f, a, hi - f, a + f, 'yYz')                      # and the two stiles
        bar(0.04, lo + f, b - f, hi - f, b, 'yYZ')
        bar(0.025, lo + f, mid - g / 2, hi - f, mid + g / 2, 'yY')      # the mullion
        ty = lo + (hi - lo) * 2 / 3
        bar(0.025, ty - g / 2, a + f, ty + g / 2, mid - g / 2, 'zZ')    # the transom, in two lengths
        bar(0.025, ty - g / 2, mid + g / 2, ty + g / 2, b - f, 'zZ')
