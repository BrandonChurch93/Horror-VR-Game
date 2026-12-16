# The Staff room, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A service room 8 by 10 m under a 3 m ceiling: plain plastered walls with a skirting and door frames, no cornice,
# a lino floor, three doors (to the corridor, the Workshop and the Plant room), no window. All five pieces of its
# furniture are shaped here (OWN_FURNITURE, pieces(R) below), each inside the map's outline and height of it and in
# a surface the room has: the vending machine and the row of lockers (the hiding spot H6 is one of them) in the
# painted metal, the lockers a closed carcass with plain doors, the hide's own locker with one plain door; the table on four
# legs with five chairs and the kitchenette in the oak, the kitchenette's basin in the metal; the sofa in the
# wall's plaster. Plain shapes all: no handle, no tap, no cushion's seam.
# The vending machine's lit panel is a part of its own (`glow`), one draw call more than the four: on its 1.4 m
# front, the face that looks into the room (request R91), not on its two narrow ends.
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (ruled by the lead Dec 12, 2026, request R133: one a room in a room without a window, by a door;
# the room stays dark first). The room's picture shows no small lamp of its own (the vending machine's lit panel
# is the `glow` part). It stands by D9, the door to the Plant room, in the wall the lockers end at: under this 3 m
# ceiling the builder stands it beside the door, not over it (README, Lamps).
LAMPS = [{'kind': 'night', 'door': 'D9'}]
# The vending machine is the room's file's to shape (requests R160, R163): the lit thing of this room, the light a
# figure in front of it is seen against. So is the row of lockers (the film's moment T4, ruled by the lead Dec 12,
# 2026, 10:54 PM MT: plain locker doors; the one locker that is the hiding spot H6 has one plain door plate over its
# bay since the lead's rulings of Dec 13, 2026, 5:52 PM MT and 11:18 PM MT: closed, not hollow; two doors there are
# the quality round's; request R169 stays open).
# The table with its chairs, the kitchenette and the sofa are the large furniture of the rough pass (the lead's
# order of kinds, Dec 12, 2026: kind 4, plain shapes joined into the surfaces the room has, no draw call more).
OWN_FURNITURE = ('vending', 'staff_lockers', 'staff_table', 'kitchenette', 'sofa')

# ---- THE WALL PHONE OF THE FAULT J2 (the map's job: 'The phone keeps ringing'; 'Lift the handset, listen, hang up';
# the lead's mail 455 of Dec 15, 2026: the handset is the loose part that the fix moves, in the form of the list
# `move` in the room's record). The map names no phone and no piece of furniture for it, only the fault's point on
# the west wall, between the kitchenette and the door D8. THE PHONE is part of the room and does not move
# (pieces(R), its last lines): a back plate on the wall, on it a narrow base the handset hangs on, and a rest under
# the handset's ear end; all in the room's painted metal, no draw call more. THE HANDSET is a loose shape
# (`phone_handset`, LOOSE below): the night shows it, poses it, leaves its own box out and keeps its red tell-tale
# as a flat mark on the back plate under the base (OWN_THINGS). No lamp, no glow, no cord, no dial, no bell: the
# ringing is the night's sound. Plain shapes all.
PHONE = (42.15, 2.2)               # the wall's face (it looks east, into the room) and the phone's middle along it: the map's point of J2
PH_UP = 1.30                       # the middle of the hung handset over the floor
PH_PLATE = 0.012                   # the back plate's thickness
PH_BASE = 0.050                    # the base's front, off the wall
PH_LEN, PH_W, PH_DEEP = 0.20, 0.05, 0.045      # the handset: long (hanging upright), across, deep
PH_OFF = round(PH_BASE + 0.0035 + PH_DEEP / 2, 4)                              # its middle off the wall: 3.5 mm clear of the base
# The handset is lifted on a part of a circle, up and out of the wall toward the head of one who stands before it:
# a turn about a level line along the wall (the shape's own x through its origin), PIVOT before and below the hung
# handset's middle (out of the wall, up). At 0 it hangs on the base; at LIFT its middle is 14 cm further out and
# 15 cm higher and its ear end leans out into the room. It goes back by itself (`back`): hung up whenever no hand
# is at the work, and when the job is done.
PH_PIVOT = (0.25, -0.10)
PH_LIFT = 45.0
# The night's red tell-tale: a flat mark (12 by 5 cm) on the back plate UNDER the base. Over the base the lifted
# handset stood before it, from the eyes of one who stands at the map's place for the job (seen on the first try).
TELL = (round(PHONE[0] + PH_PLATE, 4), 1.12, PHONE[1])
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the fault J2. `tell` and `face`:
# where the tell-tale goes and the way the wall faces there (east, into the room). `move`: the one part the hand
# moves, a turn in degrees about the part's own x through its origin, right-handed: `from` 0, hung up, is the state
# while the fault is on; `to` the furthest the work lifts it. `grip`: the point the hand takes, in the part's own
# space with the part at `from`: the middle of the handset.
OWN_THINGS = ({'code': 'J2', 'tell': list(TELL), 'face': [1, 0],
               'move': [{'body': 'phone_handset', 'kind': 'turn', 'axis': 'x', 'from': 0.0, 'to': PH_LIFT, 'back': True,
                         'grip': [0.0, round(-PH_PIVOT[1], 4), round(-PH_PIVOT[0], 4)]}]},)


def phone_handset(R):
    """The handset of the wall phone (fault J2), a loose shape about the line it turns about (its own x through its
    origin, PH_PIVOT before and below its middle), built hung up: upright, its middle at (0, -PH_PIVOT[1],
    -PH_PIVOT[0]), its own z out of the wall into the room. A bar for the hand, 3.2 cm across and 2.3 cm deep, on
    the side away from the wall, and at each end a block the whole depth of the handset: the ear end above, the
    mouth end below. One part, the rough rooms' painted metal. It carries no light."""
    S = R['S']
    m, cy, cz, d = 'handset__metal', -PH_PIVOT[1], -PH_PIVOT[0], PH_DEEP / 2
    S.box(m, -0.016, cy - 0.05, cz - 0.0005, 0.016, cy + 0.05, cz + d, skip='yY')          # the bar
    S.box(m, -PH_W / 2, cy + 0.05, cz - d, PH_W / 2, cy + PH_LEN / 2, cz + d)              # the ear end
    S.box(m, -PH_W / 2, cy - PH_LEN / 2, cz - d, PH_W / 2, cy - 0.05, cz + d)              # the mouth end


# The loose shape of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, the height of its origin, and its turn about the upright: 90 degrees, so that the shape's own z
# points east, out of the wall into the room, and its own x north along the wall.
LOOSE = [{'name': 'phone_handset', 'make': phone_handset,
          'place': [{'code': 'J2', 'x': round(PHONE[0] + PH_OFF + PH_PIVOT[0], 4), 'z': PHONE[1], 'rot': 90.0, 'y': round(PH_UP + PH_PIVOT[1], 4)}], 'stand_ins': []}]


def pieces(R):
    """The vending machine (the map's `vending`: 0.8 m deep, 1.4 m wide, 1.9 m high, its back to the west wall),
    inside the map's outline and height of it. A cabinet on a plinth, a rim round its front, and
    in the rim: the lit panel in a bezel, under it a strip for the choice and a plate with the coin slot and the
    coin cup, under those the hatch the goods drop into, with a hood over it. All of it is the room's painted
    metal: no part more than the plain solid had.

    The machine stops sight in the game's rules over its whole outline (data/sight.u8), so its plinth stands out to
    the outline on its three free sides: no line passes under the cabinet (ruled by the lead Dec 13, 2026: such a
    piece is closed to its outline from the floor up to 1.75 m at the least).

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
    S.box('metal', x0, 0.0, za, x1, 0.08, zb, 'yY')                               # the plinth, out to the outline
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

    # ---- the row of lockers (the map's `staff_lockers`: 2.8 m long, 0.7 m deep, 1.9 m high, its back to the north
    # wall), inside the map's outline and height of it, in the room's painted metal: no part more. A closed carcass
    # 2 cm less deep than the outline, and on its front plain doors 0.4 m apart, each a flat plate 2 cm thick with
    # 1 cm of the carcass showing round it, from 0.10 m to 1.86 m up. No slats, no handles, no hinges: those are the
    # quality round's. The carcass is solid, not hollow.
    # The hiding spot H6 is one locker of the row: the game marks its way in with a frame 0.8 m wide (posts 0.4 m to
    # each side of the spot, src/game/things.js). That width at the row's east end has ONE plain door plate, made as
    # the row's doors are (2 cm thick, 1 cm of the carcass showing round it, from 0.10 m to 1.86 m up) but 0.8 m
    # wide: ruled by the lead Dec 13, 2026 (5:52 PM MT: closed, not hollow, "a plain door plate as its row has";
    # 11:18 PM MT: "one plate ... Two doors are for the quality round"). No edge of that plate looks toward the
    # eyes' place, which stands behind its middle, so it keeps all four. Whether that locker is ever hollow and its
    # door opens is not ruled (request R169).
    # Two things follow from the hide being a solid the player's eyes stand inside:
    # - a door's EAST edge is left out. From inside the hide every face of the row is seen from behind and so not
    #   drawn, but for a door's edge that looks east: it faces the eyes, and the nearest one stood as a dark bar in
    #   the hide's view (measured on the first try). From the room that edge is 2 cm deep in a 2 cm gap.
    # - the fronts take the metal's texture as one front would, measured from the row's west end, and not each door
    #   from its own corner: five doors with the same marks read as a pattern (seen on the first try).
    f = R['furn']('staff_lockers')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    hide = next(q for q in R['M']['hides'] if q.get('obj') == 'staff_lockers')
    own = hide['x'] - 0.4                                   # where the hide's own locker begins
    front = zb - 0.02                                       # the carcass's front: 2 cm inside the outline's
    S.box('metal', x0, 0.0, za, x1, h, front, 'y')                                # the carcass

    def plate(a, lo, b, hi, skip):
        """A plate on the carcass's front, out to the outline; its back is left out, and the faces in skip."""
        S.box('metal', a, lo, front, b, hi, zb, 'zZ' + skip)
        S.quad('metal', [(a, lo, zb), (b, lo, zb), (b, hi, zb), (a, hi, zb)],
               [(a - x0, lo), (b - x0, lo), (b - x0, hi), (a - x0, hi)], (0, 0, 1))
    n = int(round((own - x0) / 0.4))
    w = (own - x0) / n
    for i in range(n):                                                            # the plain doors
        plate(x0 + i * w + 0.01, 0.10, x0 + (i + 1) * w - 0.01, h - 0.04, 'X')
    plate(own + 0.01, 0.10, x1 - 0.01, h - 0.04, '')                              # the hide's own locker: one plain door

    # ---- the large furniture, as plain shapes. Every face takes its surface's texture by its place in the room
    # and not from its own corner: five chairs or six doors with the same marks would read as a pattern (seen on the
    # lockers' first try).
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

    # ---- the table and its chairs (the map's `staff_table`: 2.8 by 1.8 m, 0.75 m high). The top is 2.1 by 1.1 m and
    # 4 cm thick on four legs 6 cm square, its top face at the map's height: the mugs (N10) stand on it at the
    # middle. Five chairs stand pushed in round it, inside the outline: two on the north side, two on the south, one
    # at the east end. The place at the west end is empty: its chair is N9, the game's, pulled out west of the
    # outline. A chair is a seat 0.40 m square at 0.45 m on four legs, and a plain back to 0.75 m: no higher than
    # the map's height of the piece, which is lower than a real chair's back.
    f = R['furn']('staff_table')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    ta, tb, tc, td = x0 + 0.35, x1 - 0.35, za + 0.35, zb - 0.35
    wb('wood', ta, h - 0.04, tc, tb, h, td)                                       # the top
    for lx in (ta + 0.06, tb - 0.12):
        for lz in (tc + 0.06, td - 0.12):
            wb('wood', lx, 0.0, lz, lx + 0.06, h - 0.04, lz + 0.06, 'yY')         # its legs

    def chair(cx, cz, side):
        """A chair whose seat's middle is at (cx, cz); side: where its back is, 'z' north, 'Z' south, 'X' east."""
        wb('wood', cx - 0.20, 0.42, cz - 0.20, cx + 0.20, 0.45, cz + 0.20)        # the seat
        for lx in (cx - 0.20, cx + 0.165):
            for lz in (cz - 0.20, cz + 0.165):
                wb('wood', lx, 0.0, lz, lx + 0.035, 0.42, lz + 0.035, 'yY')       # its legs
        if side == 'z':                                                           # the back, 3 cm thick
            wb('wood', cx - 0.20, 0.45, cz - 0.20, cx + 0.20, h, cz - 0.17, 'y')
        elif side == 'Z':
            wb('wood', cx - 0.20, 0.45, cz + 0.17, cx + 0.20, h, cz + 0.20, 'y')
        else:
            wb('wood', cx + 0.17, 0.45, cz - 0.20, cx + 0.20, h, cz + 0.20, 'y')
    q = (tb - ta) / 4
    for cx in (ta + q, tb - q):
        chair(cx, za + 0.20, 'z')
        chair(cx, zb - 0.20, 'Z')
    chair(x1 - 0.20, (za + zb) / 2, 'X')

    # ---- the kitchenette (the map's `kitchenette`: 3.6 m long, 0.65 m deep, 0.9 m high, its back to the north
    # wall): a plinth set back, a closed carcass, six plain cupboard fronts 0.6 m apart (flat plates 2 cm thick,
    # 1 cm of the carcass showing round each), and a worktop 4 cm thick with its top at the map's height. In the
    # worktop a basin 0.6 by 0.38 m and 0.16 m deep, in the room's metal. Nothing stands above the map's height: no
    # tap, no wall cupboard, no kettle.
    f = R['furn']('kitchenette')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    front = zb - 0.02
    wb('wood', x0, 0.0, za, x1, 0.10, zb - 0.07, 'yY')                            # the plinth
    wb('wood', x0, 0.10, za, x1, h - 0.04, front, 'Y')                            # the carcass
    n = int(round((x1 - x0) / 0.6))
    w = (x1 - x0) / n
    for i in range(n):                                                            # the cupboard fronts
        wb('wood', x0 + i * w + 0.01, 0.12, front, x0 + (i + 1) * w - 0.01, h - 0.06, zb, 'z')
    ba, bb, bc, bd, deep = (x0 + x1) / 2 - 0.30, (x0 + x1) / 2 + 0.30, za + 0.15, zb - 0.12, 0.16
    wb('wood', x0, h - 0.04, za, x1, h, zb, 'Y')                                  # the worktop's edges and underside
    wb('wood', x0, h - 0.04, za, ba, h, zb, 'xXyzZ')                              # and its top, round the basin
    wb('wood', bb, h - 0.04, za, x1, h, zb, 'xXyzZ')
    wb('wood', ba, h - 0.04, za, bb, h, bc, 'xXyzZ')
    wb('wood', ba, h - 0.04, bd, bb, h, zb, 'xXyzZ')
    lo = h - deep                                                                 # the basin: four walls and a floor
    for ax, want in ((ba, (1, 0, 0)), (bb, (-1, 0, 0))):
        S.quad('metal', [(ax, lo, bc), (ax, lo, bd), (ax, h, bd), (ax, h, bc)],
               [(bc, lo), (bd, lo), (bd, h), (bc, h)], want)
    for az, want in ((bc, (0, 0, 1)), (bd, (0, 0, -1))):
        S.quad('metal', [(ba, lo, az), (bb, lo, az), (bb, h, az), (ba, h, az)],
               [(ba, lo), (bb, lo), (bb, h), (ba, h)], want)
    S.quad('metal', [(ba, lo, bc), (bb, lo, bc), (bb, lo, bd), (ba, lo, bd)],
           [(ba, bc), (bb, bc), (bb, bd), (ba, bd)], (0, 1, 0))

    # ---- the sofa (the map's `sofa`: 2.6 m long, 0.8 m deep, 0.8 m high, its back to the south wall), in the
    # wall's plaster, as the plain solid was: a base, two arms to 0.6 m, a back to the map's height, three seat
    # cushions and three back cushions, each a plain block 1 cm clear of the next.
    f = R['furn']('sofa')
    x0, za, x1, zb, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    wb('plaster', x0, 0.0, za + 0.04, x1, 0.26, zb, 'y')                          # the base
    wb('plaster', x0, 0.26, za + 0.02, x0 + 0.22, 0.60, zb, 'y')                  # the arms
    wb('plaster', x1 - 0.22, 0.26, za + 0.02, x1, 0.60, zb, 'y')
    wb('plaster', x0 + 0.22, 0.26, zb - 0.22, x1 - 0.22, h, zb, 'y')              # the back
    w = (x1 - x0 - 0.44) / 3
    for i in range(3):
        a, b = x0 + 0.22 + i * w + 0.005, x0 + 0.22 + (i + 1) * w - 0.005
        wb('plaster', a, 0.26, za, b, 0.44, zb - 0.22, 'yZ')                      # a seat cushion
        wb('plaster', a, 0.44, zb - 0.34, b, h - 0.04, zb - 0.22, 'yZ')           # and the back cushion over it

    # ---- the wall phone of the fault J2, as far as it never moves (see the head of this file): the back plate, the
    # base the handset hangs on, and the rest under the handset's ear end, behind its bar. The handset is a loose
    # shape (LOOSE). These are the last pieces of the room: every piece before them wears its scan where it wore it.
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J2')
    assert abs(j['wx'] - PHONE[0]) < 1e-9 and abs(j['wy'] - PHONE[1]) < 1e-9 and j['x'] > j['wx'], 'the phone (and the loose handset, LOOSE) is placed by the numbers at the head of this file, and the map says otherwise'
    w, z = PHONE
    S.box('metal', w, PH_UP - 0.22, z - 0.09, w + PH_PLATE, PH_UP + 0.14, z + 0.09, 'x')                       # the back plate
    S.box('metal', w + PH_PLATE, PH_UP - 0.13, z - 0.035, w + PH_BASE, PH_UP + 0.11, z + 0.035, 'x')           # the base
    S.box('metal', w + PH_BASE, PH_UP + 0.038, z - 0.03, w + PH_OFF - 0.002, PH_UP + 0.048, z + 0.03, 'x')     # the rest
