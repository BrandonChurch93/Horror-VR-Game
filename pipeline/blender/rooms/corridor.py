# The Service corridor, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The back corridor, 60 by 3 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a lino floor, eight doors (five to the back rooms, three to the galleries) and a window in each end
# wall, which the builder cuts and cases; each holds a wooden frame with a mullion and a transom (pieces(R) below). The map's two pairs of fire doors, held open, are still the grey box's
# flat leaves on the wall face; the builder knows where each leaf lies and keeps the skirting clear of it (README,
# The grey-box's flat doors). The corridor has its two windows, 60 m apart, and one night light (below). The cleaner's cupboard (the
# hiding spot H8) and the stacked chairs are plain solids in oak; the three crates are shaped here (OWN_FURNITURE,
# pieces(R) below), in the same oak; the cleaning cart and the riser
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
OWN = {'camera_bracket': 'rough', 'window_frames': 'rough', 'ceiling_services': 'rough'}
# The crates are the large furniture of the rough pass (the lead's order of kinds, Dec 12, 2026: kind 4, plain
# shapes joined into the surfaces the room has, no draw call more). The two cupboards (H8, H10) and the trolley (H9)
# are hides' furniture and stay as they are (request R169); the cart and the chairs are things the game's state
# moves (request R157).
OWN_FURNITURE = ('corr_crates',)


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

    # ---- what runs under the ceiling (the film's moment T6, 'It runs the corridor ceiling above you'; ruled by the
    # lead Dec 12, 2026, 10:54 PM MT, and request R211): two pipes and a cable tray along the whole corridor, from
    # the west wall's face to the east wall's, on thirty hangers 2 m apart, all in the room's painted metal: no part
    # more. Each pipe and the tray is ONE closed solid shape, every face of it made: a pipe a straight round bar of
    # eight sides with both ends closed, the tray a plain slab (not a trough). They are dressing in the game as
    # built; the real Listener of Phase 4 must be able to pass them or step on them, so they are kept to shapes
    # that are simple to stand in for. They run along the south wall (the galleries' side), over the riser cupboard
    # and clear of every door's head (2.1 m), and leave the ceiling north of 11.92 m free: the game's ceiling lights
    # hang on the middle line, 11.5 m, camera 7 and its conduit stand there too, and the night light is on the
    # north wall.
    xw, xe = x0 + R['M']['wall'], x1 - R['M']['wall']       # the faces of the west and the east wall
    south = z1 - R['M']['wall']                             # the south wall's face (the room is to its north)
    top = 2.72                                              # the top of each hanger's cross bar: all three lie on it
    big, small = south - 0.20, south - 0.41                 # the two pipes' middle lines
    tube('metal', (xw, top + 0.05, big), (xe, top + 0.05, big), 0.05, 8, 'ab')          # the larger pipe, 10 cm across
    tube('metal', (xw, top + 0.035, small), (xe, top + 0.035, small), 0.035, 8, 'ab')   # the smaller, 7 cm across
    S.box('metal', xw, top, south - 0.87, xe, top + 0.05, south - 0.57)                 # the cable tray: 30 by 5 cm
    for i in range(30):
        x = 1.0 + 2.0 * i
        S.box('metal', x - 0.02, top - 0.03, south - 0.93, x + 0.02, top, south - 0.13) # the cross bar
        for z in (south - 0.90, south - 0.315):                                         # its two drop rods
            S.box('metal', x - 0.008, top, z - 0.008, x + 0.008, R['CEIL'], z + 0.008, 'yY')

    # ---- the crates (the map's `corr_crates`: 1.2 m long, 0.8 m deep, 1.8 m high, against the north wall), in the
    # room's oak: three crates one on the other, each a box with a batten round its foot and a lid that stands out
    # round its top. The piece stops sight in the game's rules over its whole outline (data/sight.u8), so every
    # crate stands out to the outline on all four sides and nothing is seen past the pile that the plain block
    # hid; the three differ in height alone (0.70, 0.60 and 0.50 m).
    f = R['furn']('corr_crates')
    cx0, cza, cx1, czb, ch = f['x0'], f['y0'], f['x1'], f['y1'], f['h']

    def wb(mat, a0, lo, c0, a1, hi, c1, skip=''):
        """A block as S.box makes it, its faces textured by their place in the room."""
        faces = {
            'x': ([(a0, lo, c0), (a0, lo, c1), (a0, hi, c1), (a0, hi, c0)], 2, (-1, 0, 0)),
            'X': ([(a1, lo, c0), (a1, lo, c1), (a1, hi, c1), (a1, hi, c0)], 2, (1, 0, 0)),
            'y': ([(a0, lo, c0), (a1, lo, c0), (a1, lo, c1), (a0, lo, c1)], 1, (0, -1, 0)),
            'Y': ([(a0, hi, c0), (a1, hi, c0), (a1, hi, c1), (a0, hi, c1)], 1, (0, 1, 0)),
            'z': ([(a0, lo, c0), (a1, lo, c0), (a1, hi, c0), (a0, hi, c0)], 0, (0, 0, -1)),
            'Z': ([(a0, lo, c1), (a1, lo, c1), (a1, hi, c1), (a0, hi, c1)], 0, (0, 0, 1)),
        }
        for k, (pts, how, want) in faces.items():
            if k not in skip:
                uvs = [((q[0], q[1]), (q[0], q[2]), (q[2], q[1]))[how] for q in pts]
                S.quad(mat, pts, uvs, want)

    def crate(a0, lo, c0, a1, hi, c1, top):
        """A crate that fills the block given: its body 2 cm inside it, a batten round its foot and its lid. top: the
        lid's upper face is seen (nothing stands on it)."""
        b, w = 0.02, 0.09
        wb('wood', a0 + b, lo + w, c0 + b, a1 - b, hi - w, c1 - b, 'yY')          # the body between batten and lid
        wb('wood', a0, lo, c0, a1, lo + w, c1, 'y')                               # the batten round its foot
        wb('wood', a0, hi - w, c0, a1, hi, c1, '' if top else 'Y')                # the lid
    crate(cx0, 0.0, cza, cx1, 0.70, czb, False)
    crate(cx0, 0.70, cza, cx1, 1.30, czb, False)
    crate(cx0, 1.30, cza, cx1, ch, czb, True)
