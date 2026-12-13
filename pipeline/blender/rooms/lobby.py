# The Lobby, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# The museum's entrance hall under a 6 m ceiling: 20 m by 5 m across the front of the building, with a bay 8 m wide
# and 5 m deep running south to the front doors between the Security office and the Restrooms. A stone floor, plaster
# walls with a skirting, a cornice and a frame round each arch and door.
# Its solids stand for: the round settee (a drum of plaster, for cloth) with the urn on its pedestal at the middle (a
# taller drum of plaster, for stone), the ticket desk and the bench (blocks of wood), and the cloakroom rail with the
# coats left on it (a block of plaster, for cloth; a hiding spot).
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
OWN_FURNITURE = ('coats',)
OWN = {'fire_panel': 'rough', 'camera_bracket': 'rough', 'coat_rail': 'rough'}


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
