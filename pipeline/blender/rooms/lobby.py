# The Lobby, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# The museum's entrance hall under a 6 m ceiling: 20 m by 5 m across the front of the building, with a bay 8 m wide
# and 5 m deep running south to the front doors between the Security office and the Restrooms. A stone floor, plaster
# walls with a skirting, a cornice and a frame round each arch and door.
# Its furniture, all rough and all this file's own shapes (OWN_FURNITURE; the lead's order of Dec 12, 10:54 PM MT:
# the next rows of the table of what the kit names and the rough rooms do not hold): the round settee with a seat
# and a back, the urn on its pedestal at its middle, the ticket desk with a top and a panelled front, the bench on
# legs, and the cloakroom rail (a hiding spot). Each stands inside the map's outline and height of it.
ROUGH = True


# The fire panel of fault J10 (the lead's orders of Dec 12, 1:48 PM and 4:59 PM MT: a rough set-piece at each fault,
# shaped so that the game's own fault box and its red tell-tale still show), on the bay's west wall where the map has
# the fault (`jobs`, J10: wx 26.15, wy 39.0). The game stands its box there, 0.34 by 0.44 by 0.34 m with its middle on
# the wall's face 1.25 m up, and a tell-tale that lies along the wall and shows 1 cm at each side of that box, 5 cm
# off the wall (`src/game/things.js`). So the panel is in TWO parts with the wall bare between them, left and right
# of the box: the panel itself over the box (1.50 to 1.95 m: a plate for its display and a row of eight zone lamps,
# all blocks) and its battery box under it (0.70 to 1.00 m), each 0.6 m wide and 8 cm deep, 3 cm clear of the box.
# Over them the fire bell that rings in the lobby while the fault lasts: a gong 22 cm across, 2.45 m up, and a
# conduit from the panel up to it. All of it joins `wood`, so it costs no draw call and wears the room's wood; the
# Lobby has no `metal` part. Nothing lights, rings or moves: those are the game's.
# The bracket of camera C1 (the same order): a plate on the north wall and an arm from it to the BACK of the box the
# game draws for the camera (0.2 by 0.14 by 0.2 m at 25.5, 5.0, 30.5; `src/game/things.js`), 3 cm over the box's
# middle so that it stays clear of the camera's red light. Nothing of it is in front of the box or of the feed's lens
# (20 cm in front of the box, `src/game/tablet.js`). It joins `wood` too.
# The cloakroom rail of hiding spot H21 (the lead's ruling R191, Dec 12, 5:42 PM MT: the room leaves the solid block
# of the map's piece `coats` out and builds what never changes, the rail with its posts; the coats, and what shuts the
# hide on a night when it is shut, are the game's). Inside the map's outline (32.9 to 33.85, 35.2 to 36.5) and height
# (1.8 m): the way in is from the west, so the rail runs north to south 20 cm inside the outline's west side (x 33.10),
# 1.77 m up, 1.2 m long, between two posts 5 cm inside the outline's ends (z 35.25 and 36.45), each on a foot bar that
# lies east to west on the floor. The hidden player stands 30 cm east of the rail's line (33.4, 35.85), between the
# posts; nothing of the piece is nearer than 0.33 m to an eye 1.62 m up there. It joins `wood`.
# The round settee (the map's `settee`: a circle 1.1 m across the half, 1.0 m high; row 17 of the table): one turned
# shape in `plaster`, for cloth. A plinth 6 cm in from the outline, a seat 45 cm up and half a metre deep with a
# rounded front, and a back that leans in from the seat to the map's height. Its top ends where the pedestal begins.
# The urn on its pedestal (the map's `settee_post`: 0.35 m across the half, 2.4 m high; row 16): one turned shape in
# `plaster`, for stone, from the settee's top up: a round pedestal with a foot and a cap, and on it an urn with a
# foot, a body, a neck, a lip and a lid, 2.40 m at its tip. Nothing of it is wider than the map's circle.
# The ticket desk (the map's `ticket_desk`: 3.8 by 0.8 m, 1.1 m high; row 18), in `wood`: a carcass on a plinth, a
# top 6 cm thick over the whole outline at the map's height (the game stands its bell N27 on it), five raised panels
# and a skirting board on the south face, where a visitor stands. The staff's side, to the north, is a plain face
# under the top's overhang. The bell stays the game's.
# The bench (the map's `bench_l`: 2.8 by 0.55 m, 0.5 m high; row 22), in `wood`: a seat board at the map's height on
# three board legs with a rail between them.
OWN_FURNITURE = ('coats', 'settee', 'settee_post', 'ticket_desk', 'bench_l')
OWN = {'fire_panel': 'rough', 'camera_bracket': 'rough', 'coat_rail': 'rough', 'settee': 'rough', 'urn': 'rough',
       'ticket_desk': 'rough', 'bench': 'rough'}


def pieces(R):
    tube, T = R['tube'], R['T']
    W = 'wood'
    blk = lambda a, y0, c, b, y1, d, skip='': R['obox'](W, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J10')
    x, z = j['wx'], j['wy']
    lo, hi = 1.25 - 0.22 - 0.03, 1.25 + 0.22 + 0.03         # 3 cm clear under and over the game's box: 1.00 and 1.50 m
    blk(x, hi, z - 0.30, x + 0.08, 1.95, z + 0.30, 'x')     # the panel, over the box
    blk(x + 0.08, hi + 0.06, z - 0.22, x + 0.09, hi + 0.22, z + 0.22, 'x')      # its display plate
    for i in range(8):                                      # a row of eight zone lamps
        c = z - 0.21 + 0.06 * i
        blk(x + 0.08, 1.80, c - 0.015, x + 0.095, 1.84, c + 0.015, 'x')
    blk(x, 0.70, z - 0.30, x + 0.08, lo, z + 0.30, 'x')     # the battery box, under the box
    bell = 2.45                                             # the fire bell: a gong on the wall, and the conduit up to it
    R['lathe'](W, (x, bell, z), R['AX'], [(0.11, 0.0), (0.11, 0.05), (0.085, 0.085), (0.0, 0.095)], 16)
    tube(W, (x + 0.02, 1.95, z), (x + 0.02, bell - 0.11, z), 0.012, 8, '')
    # camera C1's bracket on the north wall
    c = next(q for q in R['M']['cams'] if q['code'] == 'C1')
    wall = min(r[1] for r in R['ROOM']['rects']) + T        # the north wall's face
    blk(c['x'] - 0.08, c['h'] - 0.08, wall, c['x'] + 0.08, c['h'] + 0.08, wall + 0.015, 'z')
    tube(W, (c['x'], c['h'] + 0.03, wall + 0.015), (c['x'], c['h'] + 0.03, c['y'] - 0.10), 0.02, 8, '')
    # the cloakroom rail of hiding spot H21 (R191)
    f, hd = R['furn']('coats'), next(q for q in R['M']['hides'] if q['code'] == 'H21')
    assert hd['ex'] < f['x0'], 'the way into the coats is from the west'
    rx, za, zb, h = f['x0'] + 0.20, f['y0'] + 0.05, f['y1'] - 0.05, f['h']
    for pz in (za, zb):
        R['lathe'](W, (rx, 0.0, pz), R['AY'], [(0.022, 0.0), (0.022, h - 0.012), (0.0, h)], 8)        # a post
        blk(rx - 0.18, 0.0, pz - 0.025, rx + 0.18, 0.04, pz + 0.025, 'y')                               # its foot
    tube(W, (rx, 1.77, za), (rx, 1.77, zb), 0.016, 8, '')                                              # the rail
    # the round settee (row 17) and the urn on its pedestal (row 16)
    P = 'plaster'
    f, g = R['furn']('settee'), R['furn']('settee_post')
    assert abs(f['cx'] - g['cx']) < 1e-6 and abs(f['cy'] - g['cy']) < 1e-6, 'the urn stands at the settee\'s middle'
    r, h, q = f['r'], f['h'], g['r']
    R['lathe'](P, (f['cx'], 0.0, f['cy']), R['AY'],
               [(r - 0.06, 0.0), (r - 0.06, 0.30), (r, 0.33), (r, 0.42), (r - 0.03, 0.45), (r - 0.50, 0.45),       # plinth, seat
                (r - 0.58, 0.60), (r - 0.62, h - 0.06), (r - 0.66, h), (q - 0.03, h)], 24)                          # the back
    top = g['h']
    R['lathe'](P, (g['cx'], h, g['cy']), R['AY'],
               [(q - 0.02, 0.0), (q - 0.02, 0.07), (q - 0.09, 0.11), (q - 0.09, 0.50), (q - 0.04, 0.54), (q - 0.04, 0.60),      # the pedestal
                (0.13, 0.60), (0.13, 0.63), (0.07, 0.68), (0.07, 0.72), (0.20, 0.80), (0.30, 0.94), (q - 0.02, 1.08),             # the urn's foot and body
                (0.27, 1.19), (0.15, 1.25), (0.14, 1.29), (0.21, 1.33), (0.21, 1.35), (0.07, top - h - 0.02), (0.0, top - h)], 16)   # shoulder, neck, lip, lid
    # the ticket desk (row 18): the visitor's side is the south face
    f = R['furn']('ticket_desk')
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    assert wall < z0 < z1 and x1 - x0 > z1 - z0, 'the ticket desk lies along the north wall'
    blk(x0 + 0.07, 0.0, z0 + 0.14, x1 - 0.07, 0.10, z1 - 0.09, 'yY')                # the plinth
    blk(x0 + 0.04, 0.10, z0 + 0.12, x1 - 0.04, h - 0.06, z1 - 0.06, 'Y')            # the carcass
    blk(x0, h - 0.06, z0, x1, h, z1)                                                 # the top, over the whole outline
    n, stile = 5, 0.10
    w = (x1 - x0 - 0.08 - stile * (n + 1)) / n
    for i in range(n):                                                               # five raised panels on the visitor's side
        a = x0 + 0.04 + stile + i * (w + stile)
        blk(a, 0.30, z1 - 0.06, a + w, h - 0.16, z1 - 0.03, 'z')
    blk(x0 + 0.04, 0.10, z1 - 0.06, x1 - 0.04, 0.22, z1 - 0.02, 'z')               # the skirting board under them
    # the bench (row 22): a seat board on three board legs, a rail between them
    f = R['furn']('bench_l')
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    assert x1 - x0 > z1 - z0, 'the bench lies east to west'
    blk(x0, h - 0.06, z0, x1, h, z1)
    legs = (x0 + 0.20, (x0 + x1) / 2 - 0.03, x1 - 0.26)
    for a in legs:
        blk(a, 0.0, z0 + 0.05, a + 0.06, h - 0.06, z1 - 0.05, 'yY')
    zm = (z0 + z1) / 2
    for a, b in zip(legs, legs[1:]):
        blk(a + 0.06, 0.14, zm - 0.02, b, 0.24, zm + 0.02, 'xX')
