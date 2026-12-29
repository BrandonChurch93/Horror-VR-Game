# The Service corridor, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The back corridor, 60 by 3 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no
# cornice, a lino floor, eight doors (five to the back rooms, three to the galleries) and a window in each end
# wall, which the builder cuts and cases; each holds a wooden frame with a mullion and a transom (pieces(R) below). The map's two pairs of fire doors, held open, are still the grey box's
# flat leaves on the wall face; the builder knows where each leaf lies and keeps the skirting clear of it (README,
# The grey-box's flat doors). The corridor has its two windows, 60 m apart, and three night lights (below). The cleaner's cupboard (the
# hiding spot H8) and the three crates are shaped here (OWN_FURNITURE, pieces(R) below), in the oak; the riser cupboard
# (the hiding spot H10) is shaped here too, in the painted metal: both cupboards closed, whole to the map's outline,
# not hollow (ruled by the lead Dec 13, 2026, 5:52 PM MT). The stacked chairs (the noise maker N13), the cleaning
# cart (the noise maker N12) and the trolley under its dust sheet (the hiding spot H9) are pieces the game can show
# and leave out (SHAPES below, request R285): each the plain block the builder made of it, as it stood (the chairs
# in oak, the cart in the painted metal, the trolley in the wall's plaster), now a mesh of its own beside the room
# and out of the bake.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (request R195, ruled YES by the lead Dec 12, 2026, as built: the kind's own colour and strength,
# nothing tuned): beside D2, the door to Storage, 11 m west
# of the trolley (the hiding spot H9). From under the trolley's sheet the view looks west down the corridor, and a
# figure that stands 3 m or 6 m off on that line had nothing lit behind it: the two windows are 32 m and 27 m away.
# The light's pool on the floor in front of D2 lies behind that line. Its colour and strength are the kind's own
# (config/showcase.json, look.lamps.night); nothing is set here.
# Two more of the same kind (ruled by the lead Dec 13, 2026, 7:06 PM MT: at most one more night light a hiding spot
# whose view the game leaves read too dark, placed so that it lies in that view; no level, texture or grade changed):
# beside D10, the door to the Armour hall, on its west side: 3.85 m from the eyes in the cleaner's cupboard (the
# hiding spot H8), whose view looks west past that door; and beside D11, the door to the Great Hall, on its west:
# 4.11 m from the eyes under the trolley's sheet (the hiding spot H9), whose view looks west down the corridor.
# Each lights its door and the floor in front of it. Their colour and strength are the kind's own as well.
# Four more of the same kind (ruled by the lead Dec 14, 2026, mail 315, on the order of mail 262: a creature that
# stands 3 m off in the corridor, seen from inside a room through its open fire door, must be made out; its stand-in
# read against nothing lit, 0 squares of the checker's rows D3-room, D4-room, D5-room and D12-room at 3 m on both
# settings, MEASURED Dec 14): beside D3 (the Workshop), D4 (the Staff room) and D5 (the Plant room) on the north
# wall and beside D12 (Antiquities) on the south wall, each on the door's east side. Each lights its door and the
# floor before it, where the stand-in stands: the cure is the light of the room where it stands. Seven night lights
# in all; whether fewer would do was not tried (the lead's open item for the quality round of the corridor).
LAMPS = [{'kind': 'night', 'door': 'D2'}, {'kind': 'night', 'door': 'D10', 'side': 'lo'}, {'kind': 'night', 'door': 'D11', 'side': 'lo'}, {'kind': 'night', 'door': 'D3', 'side': 'hi'}, {'kind': 'night', 'door': 'D4', 'side': 'hi'}, {'kind': 'night', 'door': 'D5', 'side': 'hi'}, {'kind': 'night', 'door': 'D12', 'side': 'hi'}]
# What the room's own pieces are (request R170; the lead's word of Dec 12, 5:07 PM MT): `rough` is a piece of the
# room's own in rough form, which the quality round finishes.
OWN = {'camera_bracket': 'rough', 'window_frames': 'rough', 'ceiling_services': 'rough', 'trolley': 'rough', 'cart': 'rough', 'chairs': 'rough'}
# The crates are the large furniture of the rough pass (the lead's order of kinds, Dec 12, 2026: kind 4, plain
# shapes joined into the surfaces the room has, no draw call more). The two cupboards (H8, H10) are in this
# list since the lead's ruling of Dec 13, 2026, 5:52 PM MT (closed, whole to the map's outline, not hollow; request
# R169 stays open for the night builder). The trolley (H9), the cart and the chairs are in this list since Dec 14,
# 2026 (request R285, the lead's mail 208): they are things the game's state moves (request R157), so each is a
# piece the game can show and leave out (SHAPES below), and such a piece of the map's furniture is named here as
# well, so that no plain solid and no stand-in block of the bake stands in its place.
OWN_FURNITURE = ('corr_crates', 'cupboard_w', 'cupboard_e', 'trolley', 'cart', 'chairs')
# The pieces the game can show and leave out (request R285, the lead's mail 208 of Dec 14, 2026; the header of
# pipeline/blender/room.py, SHAPES), each under the map's own id. One shape each, standing as the builder built it:
# no fallen shape in the rough pass. Each is a mesh of its own in the room's file (corridor_trolley__plaster,
# corridor_cart__metal, corridor_chairs__wood), not on the light sheet and not in the bake: it is neither lit by the
# baked light nor in its way, the game lights it from the room's air, and shown it is a draw call of its own.
SHAPES = ('trolley', 'cart', 'chairs')
# The night's things this file shapes itself (request R286; ruled YES by the lead's mail 214 of Dec 14, 2026): the
# cleaning cart is the noise maker N12, the stacked chairs are N13 and the trolley is the hiding spot H9. It goes
# into the room's record (`own_things`) for the night's rules to read, each code as a record with that code (the
# builder writes it so since request R297; back in by the lead's mails 232 and 236); it changes no built file.
# The loop on the gathered sheet is lower than the overhead rail.
OWN_THINGS = ('N12', 'N13', {'code': 'H9', 'grip': [32.3, 0.8, 10.95]})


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

    # ---- the two cupboards (the map's `cupboard_w`, the cleaner's cupboard, 0.9 m wide, 0.7 m deep and 2.1 m high
    # against the north wall, in the oak; and `cupboard_e`, the riser cupboard, 0.9 m wide, 0.65 m deep and 2.1 m
    # high against the south wall, in the painted metal): no part more. They are the hiding spots H8 ('louvred
    # door') and H10 ('vent grille') and each stops sight in the game's rules over its whole outline, so each is one
    # closed body on that outline from the floor to its top, not hollow (ruled by the lead Dec 13, 2026).
    # The cleaner's cupboard: one door between two corner posts on its front, to the south: a sunk panel below and
    # eleven louvre slots above it, each slot sunk 1 cm with sloped edges; one sunk panel on its west and on its
    # east side. The riser cupboard: two steel doors on its front, to the north, a groove of 0.8 cm where they meet,
    # and on each door a pressed panel below and a vent grille of eight slots above it; its two sides are plain.
    # No handle, no hinge, no foot: each would stand outside the map's outline. Nothing is cut through: a louvre
    # or a grille that is open would let a line of sight pass that the game's rules stop.
    # The player's eyes stand inside these bodies in the hides (10.45, 1.62, 10.5 m and 48.95, 1.62, 12.5 m:
    # data/map.json, hides; src/game/body.js), 0.35 m and 0.30 m behind the fronts, and a face is drawn only if it
    # looks toward them. So every face looks away from that place: the slots lie between 1.26 and 1.92 m (1.38 and
    # 1.86 m on the riser cupboard), near the eyes' own height, where a slot's lower and upper edge can be steep
    # and still look away; the panels below them have long gentle edges. Nothing of a cupboard is drawn in the view
    # from inside it, as with the plain solids before.
    def wq(mat, pts, want, lay=None):
        """A face of a cupboard, textured by its place in the room; lay: where it lies in its patch of the light."""
        how = 2 if abs(want[0]) > 0.7 else 1 if abs(want[1]) > 0.7 else 0
        S.quad(mat, pts, [((q[0], q[1]), (q[0], q[2]), (q[2], q[1]))[how] for q in pts], want, lay=lay)

    def side(mat, axis, at, out, a, b, top, cells, grooves=()):
        """One upright side of a body from the floor to top, in one patch of the light. axis: 'x' for a side at
        x = at that runs along z from a to b, 'z' for one at z = at that runs along x; out: +1 or -1, the way it
        looks; cells: what is sunk into it, as (a, b, lo, hi, depth, the width of its sloped edge at its two ends,
        the height of its sloped edge below and above); grooves: a groove from the floor to the top, as (middle,
        half its width, depth). What is not sunk is flat in the outline's plane."""
        if axis == 'x':
            P, want = (lambda u, y, d=0.0: (at - out * d, y, u)), (out, 0, 0)
        else:
            P, want = (lambda u, y, d=0.0: (u, y, at - out * d)), (0, 0, out)
        put = lambda pts: wq(mat, [P(*q) for q in pts], want, [(q[0], q[1]) for q in pts])
        S.patch()
        us = sorted({a, b} | {v for c in cells for v in c[:2]} | {g[0] + k * g[1] for g in grooves for k in (-1, 1)})
        for u0, u1 in zip(us, us[1:]):                      # the side in upright bands between the cuts
            g = next((g for g in grooves if abs((u0 + u1) / 2 - g[0]) < g[1]), None)
            if g:                                           # the groove: two slopes that meet in its middle
                put([(u0, 0.0), (g[0], 0.0, g[2]), (g[0], top, g[2]), (u0, top)])
                put([(g[0], 0.0, g[2]), (u1, 0.0), (u1, top), (g[0], top, g[2])])
                continue
            y = 0.0
            for c in sorted((c for c in cells if c[0] <= u0 + 1e-9 and u1 <= c[1] + 1e-9), key=lambda c: c[2]):
                put([(u0, y), (u1, y), (u1, c[2]), (u0, c[2])])   # what is flat under each sunk cell of this band
                y = c[3]
            put([(u0, y), (u1, y), (u1, top), (u0, top)])   # and over the last
        for ca, cb, lo, hi, deep, su, sy in cells:          # each sunk cell: a field and four sloped edges
            o = [(ca, lo), (cb, lo), (cb, hi), (ca, hi)]
            q = [(ca + su, lo + sy, deep), (cb - su, lo + sy, deep), (cb - su, hi - sy, deep), (ca + su, hi - sy, deep)]
            put(q)
            for k in range(4):
                put([o[k], o[(k + 1) % 4], q[(k + 1) % 4], q[k]])
        S.done()

    def slots(a, b, lo, n, pitch=0.06, deep=0.010, su=0.05, sy=0.022):
        """n slots one over the other from lo up, each 1 cm lower than its pitch: a louvre or a grille, shut."""
        return [(a, b, lo + pitch * k + 0.005, lo + pitch * (k + 1) - 0.005, deep, su, sy) for k in range(n)]

    # the cleaner's cupboard (H8), in the oak: its front looks south
    f = R['furn']('cupboard_w')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    post, rim = 0.05, 0.09                                  # a corner post's width; the door's frame
    a, b = x0 + post + rim, x1 - post - rim
    side('wood', 'z', zb, 1, x0, x1, h, [(a, b, 0.24, 1.14, 0.010, 0.06, 0.10)] + slots(a, b, 1.26, 11))
    panel = [(za + 0.10, zb - 0.10, 0.24, 1.92, 0.012, 0.06, 0.06)]
    side('wood', 'x', x0, -1, za, zb, h, panel)             # the west side
    side('wood', 'x', x1, 1, za, zb, h, panel)              # the east side
    wb('wood', x0, 0.0, za, x1, h, zb, 'yxXZ')              # the top, and the back on the wall as the plain solid had it

    # the riser cupboard (H10), in the painted metal: its front looks north
    f = R['furn']('cupboard_e')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    xm, crack = (x0 + x1) / 2, 0.015                        # where the two doors meet; half the groove's width
    cells = []
    for a, b in ((x0, xm - crack), (xm + crack, x1)):
        cells += [(a + 0.06, b - 0.06, 0.20, 1.26, 0.006, 0.04, 0.10)] + slots(a + 0.08, b - 0.08, 1.38, 8, su=0.04)
    side('metal', 'z', za, -1, x0, x1, h, cells, [(xm, crack, 0.008)])
    wb('metal', x0, 0.0, za, x1, h, zb, 'yz')               # the two sides, the top, and the back on the wall

    # ---- the trolley under its dust sheet (the map's `trolley`, the hiding spot H9: 1.4 m long, 0.7 m deep, 1.4 m
    # high), the cleaning cart (`cart`, the noise maker N12: 1.2 by 0.7 m, 1.0 m high) and the stacked chairs
    # (`chairs`, the noise maker N13: 0.8 by 0.7 m, 1.2 m high), all against the north wall: the pieces the game can
    # show and leave out (SHAPES above, request R285). Each is the plain block the builder made of it, to the map's
    # outline and height, with no face under it, in the surface the map's kind wears (sheet: the wall's plaster;
    # metal: the painted metal; oak: the wood): nothing shaped, nothing added. They are made in the map's order
    # (cart, chairs, trolley) and before any other block of this file: the builder gives every block its own place
    # on the scan by counting the blocks, and so each wears the scan at the place it wore it as the builder's solid.
    for fid in ('cart', 'chairs', 'trolley'):
        plain_block(R, fid, fid)


def plain_block(R, shape, fid):
    """The map's piece of furniture `fid` as the builder's own plain block (pipeline/blender/room.py, rough_furniture:
    the map's outline from the floor to the map's height, no face under it, in the surface the map's kind wears),
    made as the one part of the piece `shape` that the game can show and leave out."""
    f = R['furn'](fid)
    part = R['KIND_PART'].get(f['kind'], 'plaster')
    R['obox']('%s__%s' % (shape, part), ((f['x0'] + f['x1']) / 2, f['h'] / 2, (f['y0'] + f['y1']) / 2), R['AX'], R['AY'], R['AZ'],
              (f['x1'] - f['x0']) / 2, f['h'] / 2, (f['y1'] - f['y0']) / 2, 'y')


# The second shapes of the cleaning cart and of the stacked chairs (request R293, the lead's mails 219 and 220 of
# Dec 14, 2026: way (ii), loose shapes). Each is a loose shape of its own, built about its own foot point, which is
# the map's point of its noise maker (the middle of the piece's rectangle), and starts left out: the night leaves the
# standing piece out with showShape('corridor', 'cart' or 'chairs', false) and shows the fallen one by its name,
# cart_fallen@N12 or chairs_fallen@N13, in the same step. A picture only: the map's piece stays as it stands for the
# rules. Each is the standing piece's own plain block, lying, one part in the standing piece's surface, no face
# under it; no taller than the standing one. The cart carries no spray bottles, standing or fallen.
def cart_fallen(R):
    """The cleaning cart N12, fallen: its block (1.2 by 0.7 m, 1.0 m high) lying on its long side, 1.2 m along the
    wall and 0.7 m high, from the north edge of its rectangle 1.0 m out into the corridor: 0.3 m past the
    rectangle's south edge. Painted metal."""
    R['obox']('cart__metal', (0.0, 0.35, 0.15), R['AX'], R['AY'], R['AZ'], 0.6, 0.35, 0.5, 'y')


def chairs_fallen(R):
    """The stacked chairs N13, fallen: the stack's block (0.8 by 0.7 m, 1.2 m high) lying along the wall, 1.2 m long
    and 0.8 m high, as deep as its rectangle (0.7 m) and 0.2 m past each end of it. Oak, the wood of the room."""
    R['obox']('chairs__wood', (0.0, 0.4, 0.0), R['AX'], R['AY'], R['AZ'], 0.6, 0.4, 0.35, 'y')


LOOSE = [
    {'name': 'cart_fallen', 'make': cart_fallen, 'place': [{'code': 'N12', 'x': 15.6, 'z': 10.55, 'rot': 0.0}]},
    {'name': 'chairs_fallen', 'make': chairs_fallen, 'place': [{'code': 'N13', 'x': 25.8, 'z': 10.55, 'rot': 0.0}]},
]
