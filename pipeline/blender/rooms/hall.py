# The Great Hall, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The museum's natural history hall in the middle of the building: 26 m by 17 m under a ceiling 12 m up, a stone
# floor, plaster walls with a skirting, a cornice and a frame round the corridor door and the three arches. Eight
# stone piers stand round the middle, and between them the ceiling is open to a glass roof, 18.1 m by 8.1 m, with
# iron bars: the builder makes its well, bars, glass and night sky (`glass`, `sky`: two draw calls more than the four).
# Its solids stand for: the piers (plaster, for stone); the dais of the mammoth skeleton (a low block of plaster);
# the stag and the wolf diorama against the north wall and the four specimen cases (bases of wood under glass,
# `case`, one call more; the wolf diorama is a hiding spot); the hollow tree trunk (a hiding spot; this file's own
# piece now, see below); the globe (this file's own piece); the table of specimen jars (wood).
# The piers, the dais, the four cases and the table are this file's own pieces too (rooms-c-29, rooms-c-30; `piers`,
# `dais_block`, `case`, `jar_table` below): shaped inside the map's outline and height of each, closed below 1.75 m.
# The mammoth skeleton on the dais is no piece of this file any more (request R295, the lead's mails 231 and 235 of
# Dec 14): the scanned mount stands there, public/statues/mammoth.glb, placed by its one entry in data/statues.json
# (`mammoth`, code `dais`: the middle of the dais' top, 0.5 m up, its head to the east as in the room's picture,
# references/rooms/room_hall.jpg; 3.1 m high, so 3.6 m as the map says, `tall`). The game loads it with the casts
# (src/world/props.js): it is not in this room's file, not on its light sheet and not in its bake, so it is lit by
# the room's air and casts no baked shadow on the dais. The rough stand-in of 62 round bars and 27 balls in the
# wall's plaster that stood here until then (the lead's ruling of Dec 12, 7:37 AM MT) is gone. This file still makes
# the dais (the builder's block) and its posts and ropes. The map and the grey box have the dais only.
# The three wolves of the east diorama are this file's own pieces too (the lead's ruling of Dec 12, 2:00 PM MT, for the
# film's moment T3, "among the stuffed wolves"): STAND-INS, each a plain solid of blocks (body, chest, head, muzzle,
# ears, legs) with a round neck and tail, in the wall's plaster, so they cost no draw call and are the colour of the
# room's stone, not of fur. They stand on the diorama's ground (the top of its wooden base, 0.9 m up) in a row west of
# where the hidden player stands (H16: 38.6, 14.0), none nearer than 0.9 m, none between that place and the look point
# (37.6, 17.8) or on the way out to the east. The map and the grey box have the empty glass box only.
# The look-only balcony of the plan is in no data file and is not made here.
# PARTS (request R123 of the Play settings builder, Dec 12): the roof's iron bars (`metal`) join `wood` and the roof's
# glass joins the cases' glass (`case`), so the room draws five parts and not seven. The cost: the bars wear the room's
# wood, and the roof's glass is drawn as the cases' glass, a little denser.
# The bracket of camera C2 (the lead's order of Dec 12, 4:59 PM MT): a plate on the south wall and an arm from it to
# the BACK of the box the game draws for the camera (0.2 by 0.14 by 0.2 m at 40.5, 8.0, 29.5; `src/game/things.js`),
# 3 cm over the box's middle so that it stays clear of the camera's red light. Nothing of it is in front of the box
# or of the feed's lens (20 cm in front of the box, `src/game/tablet.js`). It joins `wood`, as the roof's bars do.
# The posts and ropes of the roped dais (row 32 of the table of what the kit names and the rough rooms do not hold;
# the lead's order of Dec 12, 10:54 PM MT, and its word of 10:59 PM): eight turned posts in `wood` standing ON the
# dais, 9 cm inside its edge, 0.9 m tall, one at each corner and two more along each long side, and a rope from post
# head to post head all the way round, in the wall's plaster (for cloth), in straight pieces that sag. All of it
# stands inside the map's outline of the dais and under its height (`tall`, 3.6 m). Nothing of it falls or swings.
# The globe (row 41; the map's `globe`, now this file's own piece): a turned foot and column, four arms up to a flat
# horizon ring, and in the ring a ball on a pin that leans 23.5 degrees, all in `wood`, inside the map's circle
# (0.7 m across the half) and height (1.6 m). No map of the world is on the ball: a rough room has no picture sheet.
# What lies in the four specimen cases (row 38): STAND-INS, seven small things a case on the top of its wooden base
# and under its glass (skulls, long bones, coiled shells, eggs, horns, lumps of stone, in the wall's plaster, on
# small rests of `wood`), and a small card leaning in front of each. The kit names none of them; the choice is this
# file's.
# The stags of the west diorama (row 35): STAND-INS as the wolves are, plain solids in the wall's plaster: two stags
# with antlers that face each other and one hind without, her head down. They stand on the diorama's ground (the top
# of its wooden base, 0.9 m up) and stay under its glass (2.8 m). How many the kit means is UNKNOWN; three is this
# file's choice.
# The dioramas' ground (row 36): a few low mounds, stones and one fallen branch on the top of each base, in the
# wall's plaster. In the wolves' diorama they lie at the back and at its west end, none within 1.5 m of where the
# hidden player stands (H16) and none on the way in from the east.
# The two dioramas (the lead's ruling of Dec 13, 11:53 AM MT; now this file's own pieces): each a box of the room's
# wood on the map's outline (8 m by 1.65 m, 2.8 m high, 0.15 m off the north wall): the base 0.9 m high as before,
# on it a closed back and two closed ends 4 cm thick (the end with the door in it 10 cm) and a lid 3 cm thick, a
# head rail 0.18 m deep across the front under the lid, and glass (`case`) at the front only, from the base to the
# rail, 2 cm inside the outline as before.
# So every straight line through the outline meets a face (the lead's rule of Dec 13, 7:25 AM MT: a box with one
# side glazed and the others closed). On the east end of the wolves' diorama a keeper's door, as a face sunk 6 cm
# (at 1.2 cm, the first try, it could not be made out in the flashlight; that end is 10 cm thick for it)
# from the floor to 2.0 m, 0.7 m wide, about the line the map gives the player into H16 (z 14.0), with a pull:
# nothing of it opens. The eye of H16 stands inside the box and sees its back, ends and lid from inside, as it
# should; the sunk door lies behind the end's inner face from there. The painted backs are not made.
# The hollow tree trunk (hide H15; the lead's ruling of Dec 14, 3:52 AM MT; now this file's own piece): a CLOSED
# body of wood on the map's circle (radius 1.15 m, 3.0 m high), since the game's rule for a hide that is open to
# look through is not ruled yet (R169): no hollow, nothing opens. Up to 1.75 m it keeps to the outline: 46 sides,
# the bark as uneven upright plates, ridge and furrow, no corner further in than 1.8 cm, so that no straight line
# below 1.75 m runs more than 3 cm inside the circle (the lead's measure of Dec 13). The opening, on the side where
# the map sends the player in (east), is a sunk face 0.53 m wide, 2.4 cm behind the outline, with a step at each
# side. Above 1.75 m, where the measure leaves the shape free, the trunk draws in a little and is split over the
# opening: a cleft that starts as a point at 1.75 m and widens and deepens (to 30 cm) up to the top, which is a
# broken rim, low over the opening and tallest at the back, round a shallow dip. The bark is shaded as one uneven
# round (as flat plates it caught the flashlight like panes: the first try; the second try's cleft was a square
# slot). Every face looks outward or upward, none toward the hidden player's eye (19.2, 1.62, 28.4), so the view
# from inside H15 is drawn as before. One patch of the baked light, laid out by angle and joined where its ends
# meet at the back, as the builder's turned pieces are (R227), and as large as the plain drum's patch was, so every
# other patch of the room keeps its place in the light sheet.
# The blocks and bars of each stag, of each case and of each diorama's ground lie in ONE patch of the baked light
# sheet for each (`solid` and `rod` below), not one patch a face: the hall's sheet is the thinnest of the rooms.
ROUGH = True
PARTS = {'metal': 'wood', 'glass': 'case'}
OWN_FURNITURE = ('globe', 'diorama_w', 'diorama_e', 'trunk', 'dais', 'jar_table') + tuple('pier%d' % i for i in range(8)) + tuple('case_h%d' % i for i in range(4))
OWN = {'wolves': 'stand-in', 'camera_bracket': 'rough', 'dais_ropes': 'rough', 'globe': 'rough',
       'specimens': 'stand-in', 'stags': 'stand-in', 'diorama_ground': 'rough', 'dioramas': 'rough', 'trunk': 'rough',
       'piers': 'rough', 'dais': 'rough', 'cases': 'rough', 'jar_table': 'rough'}
# ONE night light, the hall's only lamp (request R355, the lead's ruling of Dec 15, 2026, 7:42 AM MT, lead mail 426): on the
# south wall, 3.0 m up, 1.9 m west of the arch to the Lobby (D16). From inside the hollow trunk (H15) the Statue's dark
# stand-in in the south aisle had only its head to be made out by; this lights the floor of the aisle behind its legs at
# 3 m and at 6 m. The builder shapes the fitting and sets the strength from the height; nothing of it is tuned here.
LAMPS = [{'kind': 'night', 'at': (26.6, 3.0, 29.69)}]
# What the hand takes to get into hiding spot H16 (request R302 of the VR builder, kit/REQUESTS.md; the lead's mail
# 694 of Dec 16, 2026): one point, the field `grip`: [x, up, z] in map metres, in the spot's line of OWN_THINGS
# (README, OWN_THINGS; src/game/own.js). The room gives the place only: nothing is built for it, no piece changes
# and no built file changes. What the hand does there is the VR builder's. Here: the middle of the outer face of
# the pull on the keeper's door, the door sunk into the east end of the wolves' diorama (dioramas()). The door does
# not open and nothing of it moves: the point says where the hand takes hold, and no more than that.
GRIP_H16 = (40.548, 1.02, 14.26)
OWN_THINGS = ({'code': 'H16', 'grip': list(GRIP_H16)},)


def grip_is(a, b):
    return len(a) == len(b) and all(abs(p - q) < 1e-9 for p, q in zip(a, b))


def pieces(R):
    tube, ball, obox = R['tube'], R['ball'], R['obox']
    R['lathes'] += 1                                       # the builder's plain drum of the trunk took a number as a turned piece: the
    trunk_at = R['lathes']                                 # count goes on as it did, so every other turned piece keeps its place on its scan
    dais = next(f for f in R['M']['furn'] if f['id'] == 'dais')
    # The bar stand-in of the skeleton stood here (request R295: the scan stands on the dais now, see the head of
    # this file). The builder gives every round bar and every turned piece its own place on the scan by counting
    # them: the stand-in was 62 bars and 27 balls, and the two counts go on as they did, so that every other piece of
    # the hall wears its scan at the place it wore it.
    R['tubes'] += 62
    R['lathes'] += 27
    # The eight piers, the dais, the four cases and the jar table were the builder's plain blocks (until rooms-c-29
    # and rooms-c-30), the first fourteen it made in this room, in that order. The builder gives every block its place
    # on the scan by counting them: each of the fourteen keeps the number it had, and the count goes on as it did, so
    # the wolves and every later block wear their scan where they wore it.
    first = R['blocks']
    R['blocks'] += 14
    piers(R, first + 1)
    dais_block(R, dais, first + 9)
    for i in range(4):
        case(R, R['furn']('case_h%d' % i), first + 10 + i)
    jar_table(R, R['furn']('jar_table'), first + 14)
    wolves(R)
    LAID.clear()
    dais_ropes(R, dais)
    trunk(R, trunk_at)
    globe(R)
    dioramas(R)
    specimens(R)
    stags(R)
    ground(R)
    # camera C2's bracket on the south wall
    c = next(q for q in R['M']['cams'] if q['code'] == 'C2')
    wall = max(r[3] for r in R['ROOM']['rects']) - R['T']  # the south wall's face
    R['S'].box('wood', c['x'] - 0.08, c['h'] - 0.08, wall - 0.015, c['x'] + 0.08, c['h'] + 0.08, wall, 'Z')
    tube('wood', (c['x'], c['h'] + 0.03, wall - 0.015), (c['x'], c['h'] + 0.03, c['y'] + 0.10), 0.02, 8, '')


def wolves(R):
    """Three stand-in wolves in the east diorama: (x, z) of the body's middle on the map, the way it faces in degrees
    (0 east, 90 south: towards the glass and the hall), and how the head is carried."""
    import math
    tube, obox = R['tube'], R['obox']
    box = next(f for f in R['M']['furn'] if f['id'] == 'diorama_e')
    ground = min(0.9, box['h'] * 0.4)                      # the top of the diorama's base, as the shared builder makes it
    M, UP = 'plaster', (0.0, 1.0, 0.0)
    for cx, cz, turn, head in ((36.75, 13.85, 12.0, 'level'), (35.35, 14.20, 25.0, 'low'), (33.45, 13.80, 5.0, 'high')):
        a = math.radians(turn)
        F, Sd = (math.cos(a), 0.0, math.sin(a)), (-math.sin(a), 0.0, math.cos(a))      # forward and to its right
        at = lambda f, y, s=0.0: (cx + F[0] * f + Sd[0] * s, ground + y, cz + F[2] * f + Sd[2] * s)
        blk = lambda f, y, s, hf, hy, hs, skip='': obox(M, at(f, y, s), F, UP, Sd, hf, hy, hs, skip)
        for f in (0.30, -0.30):                             # four legs, from the ground into the body
            for s in (-0.09, 0.09):
                blk(f, 0.22, s, 0.035, 0.22, 0.035, 'yY')
        blk(0.0, 0.58, 0.0, 0.40, 0.16, 0.12)               # the body
        blk(0.30, 0.62, 0.0, 0.17, 0.19, 0.14)              # the chest and shoulders, 0.81 m high
        hf, hy = {'level': (0.66, 0.86), 'low': (0.70, 0.60), 'high': (0.58, 1.02)}[head]
        tube(M, at(0.40, 0.70), at(hf, hy), 0.085, 8, '')   # the neck
        blk(hf, hy, 0.0, 0.10, 0.08, 0.085)                 # the head
        blk(hf + 0.17, hy - 0.025, 0.0, 0.085, 0.045, 0.045, 'x')      # the muzzle
        for s in (-0.055, 0.055):                           # the ears
            blk(hf - 0.05, hy + 0.115, s, 0.02, 0.045, 0.028, 'y')
        tube(M, at(-0.38, 0.66), at(-0.66, 0.36), 0.05, 8, 'b')         # the tail, hanging


# ---- rooms-b-16: the dais' ropes, the globe, the cases' contents, the stags, the dioramas' ground ----
import math
UP = (0.0, 1.0, 0.0)
ROW, GAP = 2.4, 0.15       # a named patch is laid out in rows this long, with this much between two faces (metres)
LAID = {}                  # (patch, material) -> [where the next face goes along its row, the row's foot, the row's height, its number]


def ring(x0, z0, x1, z1, y, back, cut):
    """Eight corners of a level of a pier, going round: the outline set in by `back`, each corner cut by `cut`."""
    a, b, c, d = x0 + back, z0 + back, x1 - back, z1 - back
    return [(a + cut, y, b), (c - cut, y, b), (c, y, b + cut), (c, y, d - cut), (c - cut, y, d), (a + cut, y, d), (a, y, d - cut), (a, y, b + cut)]


def piers(R, first):
    """The eight piers (the map's pier0 to pier7, 0.9 m square, up to the ceiling): a plinth as high as the walls'
    skirting and a head as high as their cornice, both to the map's outline with their corners eased by 1 cm; between
    them the shaft, set back 2 cm with its corners cut by 2 cm, and a sloped step of 6 cm from plinth and head to it.
    The hall's walls carry no dado, so the piers carry no band. Flat faces, the wall's plaster, as the plain block.
    Each pier keeps the five patches of the baked light sheet the plain block had, of the same sizes and in the same
    order (west, east, top, north, south: 12.0 by 0.9 m four times, 0.9 by 0.9 m once), so every other patch of the
    hall keeps its place: the cut corners lie in the west and east patches where they are, and the north and south
    faces of plinth and head are laid 1 cm wider at each end. The top lies at the ceiling as it did, square."""
    S, skirt, step, back, cut, ease = R['S'], 0.34, 0.06, 0.02, 0.02, 0.01
    for i in range(8):
        f = R['furn']('pier%d' % i)
        x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
        keep = (x0, x1, h, z0, z1)
        head = h - 0.58                                      # where the walls' cornice begins
        at = (3.0 * R['mix'](first + i, 31), 3.0 * R['mix'](first + i, 32))      # the block's place on the scan, as the builder's obox
        wx, wz, hh = 2 * ((x1 - x0) / 2), 2 * ((z1 - z0) / 2), 2 * (h / 2)       # the plain block's sizes, as the builder wrote them
        rings = [ring(x0, z0, x1, z1, 0.0, 0.0, ease), ring(x0, z0, x1, z1, skirt, 0.0, ease), ring(x0, z0, x1, z1, skirt + step, back, cut),
                 ring(x0, z0, x1, z1, head - step, back, cut), ring(x0, z0, x1, z1, head, 0.0, ease), ring(x0, z0, x1, z1, h, 0.0, ease)]
        up = lambda y: hh if y == h else y
        lay_x = lambda p: (up(p[1]), 0.0 if p[2] == z0 else wz if p[2] == z1 else p[2] - z0)                              # west and east: height, then south
        lay_z = lambda p: (0.0 if p[0] <= x0 + ease + 1e-9 else wx if p[0] >= x1 - ease - 1e-9 else p[0] - x0, up(p[1]))  # north and south: east, then height
        # the eight faces of a level, by the corner they start at: 0 north, 1 north-east corner, 2 east, 3 south-east
        # corner, 4 south, 5 south-west corner, 6 west, 7 north-west corner
        sides = (((6, 5, 7), (-1.0, 0.0, 0.0), 'x'), ((2, 1, 3), (1.0, 0.0, 0.0), 'x'), None, ((0,), (0.0, 0.0, -1.0), 'z'), ((4,), (0.0, 0.0, 1.0), 'z'))
        slant = {1: (1.0, 0.0, -1.0), 3: (1.0, 0.0, 1.0), 5: (-1.0, 0.0, 1.0), 7: (-1.0, 0.0, -1.0)}
        for side in sides:
            if side is None:                                 # the top, as the plain block's
                pts = [(x0, h, z0), (x0, h, z1), (x1, h, z1), (x1, h, z0)]
                lay = [(0.0, 0.0), (wz, 0.0), (wz, wx), (0.0, wx)]
                held(pts, keep, 'a pier')
                S.quad('plaster', pts, [(p + at[0], q + at[1]) for p, q in lay], (0.0, 1.0, 0.0), lay=lay)
                continue
            faces, want, along = side
            S.patch()
            for k in faces:
                for lo, hi in zip(rings, rings[1:]):
                    pts = [lo[k], lo[(k + 1) % 8], hi[(k + 1) % 8], hi[k]]
                    held(pts, keep, 'a pier')
                    if along == 'x':
                        lay = [lay_x(p) for p in pts]
                        uvs = [(p[1] + at[0], p[2] - z0 + at[1]) for p in pts]
                    else:
                        lay = [lay_z(p) for p in pts]
                        uvs = [(p[0] - x0 + at[0], p[1] + at[1]) for p in pts]
                    S.quad('plaster', pts, uvs, slant.get(k, want), lay=lay)
            S.done()


def side_of(f, k):
    """One standing side of a rectangle of the map ('w', 'e', 'n', 's') as a plane of its own. Returns P, out, along,
    W, flat: P(s, y, d) is the point s along the side (from its north or west end), y up and d inside the outline;
    out and along are the directions out of the side and along it; W is its width; flat(s, y) is where a point of
    the side lies in the patch of the baked light sheet that the builder's plain block had for this side."""
    x0, z0, x1, z1 = f['x0'], f['y0'], f['x1'], f['y1']
    wx, wz = 2 * ((x1 - x0) / 2), 2 * ((z1 - z0) / 2)       # the plain block's sizes, as the builder wrote them
    if k in 'we':
        sg, xa = (1.0, x0) if k == 'w' else (-1.0, x1)
        return (lambda s, y, d: (xa + sg * d, y, z0 if s == 0.0 else z1 if s == wz else z0 + s)), (-sg, 0.0, 0.0), (0.0, 0.0, 1.0), wz, (lambda s, y: (y, s))
    sg, za = (1.0, z0) if k == 'n' else (-1.0, z1)
    return (lambda s, y, d: (x0 if s == 0.0 else x1 if s == wx else x0 + s, y, za + sg * d)), (0.0, 0.0, -sg), (1.0, 0.0, 0.0), wx, (lambda s, y: (s, y))


def framed(R, f, n, what, y0, y1, post, foot, rail, sunk, cap, bars=False):
    """A box on the map's outline of f from y0 up to y1 whose four standing sides are frames: a post `post` wide at
    each end, a band `foot` high at the bottom (none if 0) and a band `rail` high at the top, all on the outline.
    Between them the field lies `sunk` inside the outline and the top is closed (a closed body). With `bars` there
    is no field and no middle of the top: the posts and the top band are bars, `sunk` deep (the frame round a
    case's glass). Every edge ends on the frame's own lines, so no edge has another face's corner inside it. Wood,
    on the scan at the place of the builder's block number n.
    The baked light sheet: the faces join the five patches the plain block of height `cap` had (west, east, top,
    north, south), of the same sizes and in the same order, so every other patch of the hall keeps its place. A face
    the plain block did not have (a reveal; anything above `cap`) has no area there and takes the light at its
    line of the patch."""
    S = R['S']
    x0, z0, x1, z1 = f['x0'], f['y0'], f['x1'], f['y1']
    keep = (x0, x1, f['h'], z0, z1)
    at = (3.0 * R['mix'](n, 31), 3.0 * R['mix'](n, 32))      # the block's place on the scan, as the builder's obox
    wx, wz, hh = 2 * ((x1 - x0) / 2), 2 * ((z1 - z0) / 2), 2 * (cap / 2)
    up = lambda y: hh if y >= cap else y
    Y = [y0, y0 + foot, y1 - rail, y1] if foot else [y0, y1 - rail, y1]
    jf = len(Y) - 3                                          # the row of the field
    assert post >= sunk and (not bars or (post == sunk and not foot)), what

    def put(pts, tex, lay, want, patch):
        held(pts, keep, what)
        S.quad('wood', pts, [(p + at[0], q + at[1]) for p, q in tex], want, lay=lay, patch='%s %s' % (f['id'], patch))

    for k in ('w', 'e', 'top', 'n', 's'):
        if k == 'top':                                       # the top, on the same lines as the sides
            xs, zs = [0.0, post, wx - post, wx], [0.0, post, wz - post, wz]
            px = lambda u: x0 if u == 0.0 else x1 if u == wx else x0 + u
            pz = lambda v: z0 if v == 0.0 else z1 if v == wz else z0 + v
            for i in range(3):
                for j in range(3):
                    if bars and i == 1 and j == 1:
                        continue
                    c = [(xs[i], zs[j]), (xs[i], zs[j + 1]), (xs[i + 1], zs[j + 1]), (xs[i + 1], zs[j])]
                    tex = [(v, u) for u, v in c]
                    if y1 > cap:                             # above the plain block: at the rim of its top's patch
                        lay = [(v, 0.0 if i == 0 else wx) if i != 1 else (0.0 if j == 0 else wz, u) for u, v in c]
                    else:
                        lay = tex
                    put([(px(u), y1, pz(v)) for u, v in c], tex, lay, (0.0, 1.0, 0.0), k)
            continue
        P, out, along, W, flat = side_of(f, k)
        Sx = [0.0, post, W - post, W]

        def face(c, want, ds=0.0, dy=0.0):
            """c: four corners (s, y, d); ds, dy: which way a reveal is unrolled on the scan."""
            put([P(*q) for q in c], [flat(q[0] + ds * q[2], q[1] + dy * q[2]) for q in c], [flat(q[0], up(q[1])) for q in c], want, k)

        for i in range(3):                                   # the frame, on the outline
            for j in range(len(Y) - 1):
                if not (i == 1 and j == jf):
                    face([(Sx[i], Y[j], 0.0), (Sx[i + 1], Y[j], 0.0), (Sx[i + 1], Y[j + 1], 0.0), (Sx[i], Y[j + 1], 0.0)], out)
        a, b, ya, yb, D = Sx[1], Sx[2], Y[jf], Y[jf + 1], sunk
        face([(a, ya, 0.0), (a, ya, D), (a, yb, D), (a, yb, 0.0)], along, ds=1.0)                         # the reveals
        face([(b, ya, 0.0), (b, ya, D), (b, yb, D), (b, yb, 0.0)], (-along[0], 0.0, -along[2]), ds=-1.0)
        face([(a, yb, 0.0), (b, yb, 0.0), (b, yb, D), (a, yb, D)], (0.0, -1.0, 0.0), dy=-1.0)
        if jf:
            face([(a, ya, 0.0), (b, ya, 0.0), (b, ya, D), (a, ya, D)], (0.0, 1.0, 0.0), dy=1.0)
        if bars:                                             # the inner face of the top band
            face([(a, yb, D), (b, yb, D), (b, y1, D), (a, y1, D)], (-out[0], 0.0, -out[2]))
        else:                                                # the field
            face([(a, ya, D), (b, ya, D), (b, yb, D), (a, yb, D)], out)


def case(R, f, n):
    """A specimen case (the map's `case_h0` to `case_h3`, 3.0 by 0.8 m, 1.0 m high): a wooden base as high as the
    builder's (0.4 m: the specimens stand on it) with a foot band, a top rail and corner posts on the map's outline
    and a field sunk 2 cm on each side; on it a frame of wooden bars 3 cm square, a bar up each corner and a rail
    round the top, and the glass (`case`) in the middle of the bars' depth, on all four sides and over the top."""
    base, bar = min(0.9, f['h'] * 0.4), 0.03
    framed(R, f, n, 'a case', 0.0, base, 0.05, 0.06, 0.04, 0.02, base)
    framed(R, f, n, 'a case', base, f['h'], bar, 0.0, bar, bar, base, bars=True)
    R['S'].box('case', f['x0'] + bar / 2, base, f['y0'] + bar / 2, f['x1'] - bar / 2, f['h'] - bar / 2, f['y1'] - bar / 2, 'y')


def jar_table(R, f, n):
    """The table of specimen jars (the map's `jar_table`, 1.6 by 0.8 m, 0.9 m high): closed (the lead's measure of
    Dec 13: no line more than 3 cm inside an outline below 1.75 m). A top slab 5 cm thick and four legs 6 cm square
    on the map's outline; between the legs the body is closed, 2.5 cm inside the outline, down to the floor. The top
    lies at 0.9 m as it did (the jars are the game's)."""
    framed(R, f, n, 'the jar table', 0.0, f['h'], 0.06, 0.0, 0.05, 0.025, f['h'])


def dais_block(R, f, n):
    """The dais of the mammoth (the map's `dais`, 6.8 by 3.8 m, 0.5 m high): a foot band of 8 cm to the map's outline,
    the body set back 3 cm behind a sloped step, and a top slab of 8 cm to the outline again, coved under and its
    upper edge eased by 1.2 cm. Its top lies at 0.5 m as it did (the posts, the rope and the scanned mount stand
    where they stood). The wall's plaster, as the plain block; its five patches of the baked light sheet keep their
    sizes and their order (west, east, top, north, south), the top laid 1.2 cm wider all round."""
    S = R['S']
    x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
    keep = (x0, x1, h, z0, z1)
    foot, back, slab, ease = 0.08, 0.03, 0.08, 0.012
    at = (3.0 * R['mix'](n, 31), 3.0 * R['mix'](n, 32))
    wx, wz, hh = 2 * ((x1 - x0) / 2), 2 * ((z1 - z0) / 2), 2 * (h / 2)
    level = lambda y, s: [(x0 + s, y, z0 + s), (x1 - s, y, z0 + s), (x1 - s, y, z1 - s), (x0 + s, y, z1 - s)]
    rings = [level(0.0, 0.0), level(foot, 0.0), level(foot + back, back), level(h - slab - back, back), level(h - slab, 0.0),
             level(h - ease, 0.0), level(h, ease)]
    up = lambda y: hh if y == h else y
    lay_x = lambda p: (up(p[1]), 0.0 if p[2] == z0 else wz if p[2] == z1 else p[2] - z0)
    lay_z = lambda p: (0.0 if p[0] == x0 else wx if p[0] == x1 else p[0] - x0, up(p[1]))
    for side in ((3, (-1.0, 0.0, 0.0), 'x'), (1, (1.0, 0.0, 0.0), 'x'), None, (0, (0.0, 0.0, -1.0), 'z'), (2, (0.0, 0.0, 1.0), 'z')):
        if side is None:
            a, b, c, d = rings[-1]
            pts = [a, d, c, b]
            lay = [(0.0, 0.0), (wz, 0.0), (wz, wx), (0.0, wx)]
            held(pts, keep, 'the dais')
            S.quad('plaster', pts, [(p[2] - z0 + at[0], p[0] - x0 + at[1]) for p in pts], (0.0, 1.0, 0.0), lay=lay)
            continue
        k, want, along = side
        S.patch()
        for lo, hi in zip(rings, rings[1:]):
            pts = [lo[k], lo[(k + 1) % 4], hi[(k + 1) % 4], hi[k]]
            held(pts, keep, 'the dais')
            if along == 'x':
                lay = [lay_x(p) for p in pts]
                uvs = [(p[1] + at[0], p[2] - z0 + at[1]) for p in pts]
            else:
                lay = [lay_z(p) for p in pts]
                uvs = [(p[0] - x0 + at[0], p[1] + at[1]) for p in pts]
            S.quad('plaster', pts, uvs, want, lay=lay)
        S.done()


def place(name, mat, w, h):
    """Where the next flat piece (w by h metres) of a named patch lies in that patch."""
    c = LAID.setdefault((name, mat), [0.0, 0.0, 0.0, len(LAID)])
    if c[0] > 0.0 and c[0] + w > ROW:
        c[0], c[1], c[2] = 0.0, c[1] + c[2] + GAP, 0.0
    u, v = c[0], c[1]
    c[0] += w + GAP
    c[2] = max(c[2], h)
    return u, v, (0.37 * c[3], 0.61 * c[3])


def held(pts, keep, what):
    """Every corner lies inside keep = (x0, x1, top, z0, z1): the map's outline and height of the piece it belongs to."""
    if keep:
        for p in pts:
            assert keep[0] <= p[0] <= keep[1] and p[1] <= keep[2] and keep[3] <= p[2] <= keep[4], '%s leaves its outline at %r' % (what, (p,))


def solid(R, mat, name, c, ax, ay, az, hx, hy, hz, skip='', keep=None):
    """A block at any angle, as the builder's obox (middle c, three axes at right angles, half its size along each;
    skip names the faces left out), but all its faces join the patch `name` of the light sheet."""
    axes, half = (ax, ay, az), (hx, hy, hz)
    for a in range(3):
        b, d = (a + 1) % 3, (a + 2) % 3
        for sign, nm in ((-1, 'xyz'[a]), (1, 'XYZ'[a])):
            if nm in skip:
                continue
            s = [0, 0, 0]
            s[a] = sign
            pts = []
            for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                s[b], s[d] = sb, sd
                pts.append(tuple(c[q] + sum(axes[m][q] * s[m] * half[m] for m in range(3)) for q in range(3)))
            held(pts, keep, name)
            w, h = 2 * half[b], 2 * half[d]
            u, v, off = place(name, mat, w, h)
            lay = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
            R['S'].quad(mat, pts, [(p + off[0], q + off[1]) for p, q in lay], tuple(axes[a][q] * sign for q in range(3)), lay=lay, patch=name)


def rod(R, mat, name, a, b, r, sides=6, caps='', keep=None):
    """A bar from a to b, round (six sides or more, shaded round) or square (four), unrolled into the patch `name`.
    caps: 'a', 'b': that end is closed; a closed end takes the light at its rim."""
    d = (b[0] - a[0], b[1] - a[1], b[2] - a[2])
    L = math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2])
    w = (d[0] / L, d[1] / L, d[2] / L)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = (w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0])
    n = math.sqrt(u[0] * u[0] + u[1] * u[1] + u[2] * u[2])
    u = (u[0] / n, u[1] / n, u[2] / n)
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    ring = []
    for i in range(sides + 1):
        t = 2 * math.pi * ((i % sides) + (0.5 if sides == 4 else 0.0)) / sides
        cs, sn = math.cos(t), math.sin(t)
        ring.append((u[0] * cs + v[0] * sn, u[1] * cs + v[1] * sn, u[2] * cs + v[2] * sn))
    g = 2 * math.pi * r / sides
    cu, cv, off = place(name, mat, g * sides, L)
    tex = lambda lay: [(p + off[0], q + off[1]) for p, q in lay]
    pt = lambda e, q: (e[0] + q[0] * r, e[1] + q[1] * r, e[2] + q[2] * r)
    for i in range(sides):
        d0, d1 = ring[i], ring[i + 1]
        pts = [pt(a, d0), pt(a, d1), pt(b, d1), pt(b, d0)]
        held(pts, keep, name)
        lay = [(cu + g * i, cv), (cu + g * (i + 1), cv), (cu + g * (i + 1), cv + L), (cu + g * i, cv + L)]
        R['S'].quad(mat, pts, tex(lay), (d0[0] + d1[0], d0[1] + d1[1], d0[2] + d1[2]), ns=[d0, d1, d1, d0] if sides > 4 else None, lay=lay, patch=name)
    for end, e, out, at in (('a', a, (-w[0], -w[1], -w[2]), cv), ('b', b, w, cv + L)):
        if end in caps:
            for i in range(sides):
                lay = [(cu + g * i, at), (cu + g * (i + 1), at), (cu + g * (i + 0.5), at), (cu + g * (i + 0.5), at)]
                R['S'].quad(mat, [pt(e, ring[i]), pt(e, ring[i + 1]), e, e], tex(lay), out, lay=lay, patch=name)


def dais_ropes(R, dais):
    """Eight posts on the dais and a rope round them (see the head of this file)."""
    top, inn, tall = dais['h'], 0.09, 0.9
    xa, xb, za, zb = dais['x0'] + inn, dais['x1'] - inn, dais['y0'] + inn, dais['y1'] - inn
    keep = (dais['x0'], dais['x1'], dais['tall'], dais['y0'], dais['y1'])
    xs = [xa + (xb - xa) * i / 3 for i in range(4)]
    round_ = [(x, za) for x in xs] + [(x, zb) for x in reversed(xs)]          # the eight posts, in a ring
    for x, z in round_:
        R['lathe']('wood', (x, top, z), R['AY'], [(0.07, 0.0), (0.07, 0.03), (0.032, 0.07), (0.026, tall - 0.14), (0.046, tall - 0.10),
                                                  (0.046, tall - 0.05), (0.0, tall)], 8, True, True)
    hang = top + tall - 0.09
    for (x0, z0), (x1, z1) in zip(round_, round_[1:] + round_[:1]):
        span = math.hypot(x1 - x0, z1 - z0)
        n, sag = (4, 0.13) if span < 3.0 else (6, 0.22)
        at = lambda i: (x0 + (x1 - x0) * i / n, hang - sag * (1.0 - (2.0 * i / n - 1.0) ** 2), z0 + (z1 - z0) * i / n)
        for i in range(n):
            rod(R, 'plaster', 'dais ropes', at(i), at(i + 1), 0.016, 6, '', keep)


def globe(R):
    """The globe: a foot and column, four arms, a flat horizon ring, the ball on a leaning pin (the head of this file)."""
    f = R['furn']('globe')
    cx, cz, r, h = f['cx'], f['cy'], f['r'], f['h']
    assert r >= 0.7 and h >= 1.6, 'the globe is made for the map\'s circle of 0.7 m and height of 1.6 m'
    W = 'wood'
    keep = (cx - r, cx + r, h, cz - r, cz + r)
    R['lathe'](W, (cx, 0.0, cz), R['AY'], [(0.36, 0.0), (0.36, 0.04), (0.30, 0.07), (0.10, 0.10), (0.07, 0.16), (0.07, 0.40),
                                           (0.10, 0.46), (0.10, 0.50), (0.0, 0.50)], 12, True, True)
    ring_y, mid = 1.02, 1.06
    for i in range(4):                                       # four arms: out under the ball, then up to the ring
        t = math.pi / 4 + i * math.pi / 2
        arm = lambda q, y: (cx + q * math.cos(t), y, cz + q * math.sin(t))
        rod(R, W, 'globe', arm(0.09, 0.44), arm(0.62, 0.80), 0.022, 6, '', keep)
        rod(R, W, 'globe', arm(0.62, 0.79), arm(0.62, ring_y), 0.022, 6, '', keep)
    R['lathe'](W, (cx, 0.0, cz), R['AY'], [(0.56, ring_y), (0.68, ring_y), (0.68, ring_y + 0.04), (0.56, ring_y + 0.04), (0.56, ring_y)], 20, False)
    lean = math.radians(23.5)
    w = (math.sin(lean), math.cos(lean), 0.0)
    br = 0.50
    R['lathe'](W, (cx, mid, cz), w, [(br * math.sin(math.pi * i / 8), -br * math.cos(math.pi * i / 8)) for i in range(9)], 16)
    pin = lambda q: (cx + w[0] * q, mid + w[1] * q, cz + w[2] * q)
    rod(R, W, 'globe', pin(-0.54), pin(-0.49), 0.015, 6, 'a', keep)
    rod(R, W, 'globe', pin(0.49), pin(0.54), 0.015, 6, 'b', keep)


THIN, WIDE = 0.12, 0.16    # a step of a grid narrower than THIN is laid out WIDE in the light sheet, so that a face on it has texels of its own (metres)


FULL = 1.75                # below this height a piece that stops sight keeps to the map's outline (the lead's measure of Dec 13)


def trunk(R, n):
    """The hollow tree trunk (hide H15), closed: bark plates, a sunk face for the opening, a cleft and a broken rim
    above 1.75 m (the head of this file). n: the number the builder's plain drum had among the turned pieces."""
    S, mix = R['S'], R['mix']
    f = R['furn']('trunk')
    cx, cz, r, h = f['cx'], f['cy'], f['r'], f['h']
    assert r >= 1.15 and h >= 3.0, 'the trunk is made for the map\'s circle of 1.15 m and height of 3.0 m'
    hide = next(q for q in R['M']['hides'] if q.get('obj') == 'trunk')
    way = math.atan2(hide['ey'] - cz, hide['ex'] - cx)     # the side where the map sends the player in
    W = 'wood'
    # the angles of the corners, from the back round to the back: 9 degrees apart, 4.5 across the opening
    # (and a corner 0.9 degrees outside each edge of the opening: the step down to its sunk face)
    js = [-180.0 + 9.0 * i for i in range(18)] + [-18.0, -14.4] + [-13.5 + 4.5 * i for i in range(7)] + [14.4, 18.0] + [27.0 + 9.0 * i for i in range(18)]
    sides = len(js) - 1                                    # 46; the last corner is the first again
    ys = [0.0, 0.45, 0.9, 1.35, FULL, 1.95, 2.15, 2.35]    # the rings; the rim comes on top, a height for each corner
    draw = {FULL: 1.0, 1.95: 0.99, 2.15: 0.975, 2.35: 0.955}
    # how deep the cleft is behind the sunk face at 0, 4.5, 9 and 13.5 degrees from the opening's middle; 'rim': at the top
    cleft = {1.95: (0.10, 0.06, 0.0, 0.0), 2.15: (0.19, 0.14, 0.06, 0.0), 2.35: (0.25, 0.20, 0.10, 0.0), 'rim': (0.27, 0.22, 0.11, 0.0)}
    inside = lambda d: abs(d) < 13.5 + 1e-6                # a corner of the opening's sunk face
    edge = lambda d: abs(abs(d) - 14.4) < 1e-6             # the bark's corner at the step: a ridge, so the step is its full depth

    def plate(i, k):
        """How far a corner of the bark stands behind the outline: a ridge (even) or a furrow (odd), uneven up the trunk."""
        i %= sides
        if edge(js[i]):
            return 0.0005
        return (0.0005 + 0.003 * mix(i, k, 31)) if i % 2 == 0 else (0.012 + 0.006 * mix(i, k, 32))

    def radius(i, k):
        d, y = js[i % sides], ys[k]
        if inside(d):                                      # the opening
            if y <= FULL:
                return r - 0.024
            return r * draw[y] - 0.012 - cleft[y][int(round(abs(d) / 4.5))]
        return r * draw.get(y, 1.0) - plate(i, k)

    def rim(i):
        d = js[i % sides]
        j = i % sides + ((1 if d < 0 else -1) if edge(d) else 0)      # the bark's corner at the step is as high as the opening's corner beside it
        back = 0.5 - 0.5 * math.cos(math.radians(js[j]))   # 0 over the opening, 1 at the back
        top = 2.50 + 0.36 * back + 0.07 * mix(j, 33) + (0.06 if j % 3 == 0 else 0.0)
        return min(top, h), r * 0.93 - plate(i, 9) - (cleft['rim'][int(round(abs(d) / 4.5))] if inside(d) else 0.0)

    def corner(i, k):
        t = way + math.radians(js[i % sides])
        if k < len(ys):
            q, y = radius(i, k), ys[k]
        else:
            y, q = rim(i)
        p = (cx + q * math.cos(t), y, cz + q * math.sin(t))
        assert math.hypot(p[0] - cx, p[2] - cz) <= r + 1e-9 and 0.0 <= y <= h, 'the trunk leaves its outline at %r' % (p,)
        return p

    # below 1.75 m no edge of a ring lies more than 3 cm inside the circle (its middle is the deepest place of a flat face)
    for k, y in enumerate(ys):
        if y <= FULL:
            for i in range(sides):
                a, b = corner(i, k), corner(i + 1, k)
                assert r - math.hypot((a[0] + b[0]) / 2 - cx, (a[2] + b[2]) / 2 - cz) <= 0.0295, 'the trunk stands more than 3 cm inside its outline at %.2f m' % y

    girth = 2 * math.pi * r                                # the patch is laid out by angle, as wide as the outline's girth all the way up
    size = R['scan_size'](W)
    times = max(1, round(girth / size)) * size / girth if size else 1.0
    at = (3.0 * mix(n, 21), 3.0 * mix(n, 22))
    across = lambda i: girth * (js[i] + 180.0) / 360.0
    low = (cx, 2.44, cz)                                   # the dip in the top
    rings = [[(corner(i, k), corner(i, k + 1)) for i in range(sides + 1)] for k in range(len(ys))]
    top = [corner(i, len(ys)) for i in range(sides + 1)]
    lens = [max(math.dist(a, b) for a, b in ring) for ring in rings] + [max(math.dist(p, low) for p in top)]
    # the patch is as long as the plain drum's was (its side and its top, h + r), so every other patch of the room
    # keeps its place in the light sheet
    lens = [ln * (h + r) / sum(lens) for ln in lens]

    def facing(i, k):
        """The way the face between corners i, i + 1 of ring k and the ring above looks (out of the trunk)."""
        a, b, c = rings[k][i][0], rings[k][i + 1][0], rings[k][i][1]
        u, v = [b[q] - a[q] for q in range(3)], [c[q] - a[q] for q in range(3)]
        n = (u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0])
        t = way + math.radians((js[i] + js[i + 1]) / 2)
        sg = 1.0 if n[0] * math.cos(t) + n[1] * 0.15 + n[2] * math.sin(t) >= 0 else -1.0
        ln = math.sqrt(sum(q * q for q in n))
        return tuple(sg * q / ln for q in n)

    face = [[facing(i, k) for i in range(sides)] for k in range(len(ys))]

    def shade(i, k, own):
        """The normal at corner i of ring k for the face `own`: the mean of the faces round the corner that bend less than
        about 40 degrees from it (the lathe's rule), so the bark is shaded as one uneven round and an edge stays an edge."""
        n = [0.0, 0.0, 0.0]
        for kk in (k - 1, k):
            for ii in (i - 1, i):
                if 0 <= kk < len(ys):
                    f = face[kk][ii % sides]
                    if f[0] * own[0] + f[1] * own[1] + f[2] * own[2] > 0.766:
                        n = [n[q] + f[q] for q in range(3)]
        ln = math.sqrt(sum(q * q for q in n))
        return tuple(q / ln for q in n)

    S.patch()
    run = 0.0
    for k in range(len(ys)):
        ring, ln = rings[k], lens[k]
        for i in range(sides):
            pts = [ring[i][0], ring[i + 1][0], ring[i + 1][1], ring[i][1]]
            lay = [(across(i), run), (across(i + 1), run), (across(i + 1), run + ln), (across(i), run + ln)]
            uvs = [(b + at[0], a * times + at[1]) for a, b in lay]      # the grain runs up the trunk
            own = face[k][i]
            ns = [shade(i, k, own), shade(i + 1, k, own), shade(i + 1, k + 1, own), shade(i, k + 1, own)]
            S.quad(W, pts, uvs, own, ns=ns, lay=lay)
        run += ln
    # the top: from the broken rim in to a shallow dip
    ln = lens[-1]
    for i in range(sides):
        mid = (across(i) + across(i + 1)) / 2
        lay = [(across(i), run), (across(i + 1), run), (mid, run + ln), (mid, run + ln)]
        flat = [(top[i][0] - cx + at[0], top[i][2] - cz + at[1]), (top[i + 1][0] - cx + at[0], top[i + 1][2] - cz + at[1]), at, at]
        S.quad(W, [top[i], top[i + 1], low, low], flat, UP, lay=lay)
    S.rounds += list(S.open.values())
    S.done()


def laid(cuts):
    """Where a grid's cuts lie in the light sheet (metres from the first). A step narrower than THIN is laid out WIDE
    wide, so that a face on it (the edge of a sunk board) has texels of its own."""
    out = [0.0]
    for i in range(len(cuts) - 1):
        w = cuts[i + 1] - cuts[i]
        out.append(out[-1] + (WIDE if w < THIN else w))
    return out


def cells(R, mat, xs, ys, zs, full, keep):
    """A solid made of the cells of a grid (cuts xs, ys, zs; full(i, j, k) says whether a cell is filled): one face
    wherever a filled cell meets an empty one or the outside, none on the floor. Every face ends on the grid's lines,
    so no edge has another face's corner inside it. The faces of one plane lie together in one patch of the light
    sheet, as they lie in the plane, but for thin steps, which are laid out wider (laid). As in office.py."""
    cuts = (xs, ys, zs)
    wide = tuple(laid(c) for c in cuts)
    n = [len(c) - 1 for c in cuts]
    held([(xs[0], 0.0, zs[0]), (xs[-1], ys[-1], zs[-1])], keep, 'a grid')
    is_full = lambda c: all(0 <= c[q] < n[q] for q in range(3)) and full(*c)
    flat = ((2, 1), (0, 2), (0, 1))       # the two axes a face is laid out along
    for a in range(3):
        b, d = flat[a]
        for sign in (-1, 1):
            for layer in range(n[a] + 1):
                if a == 1 and sign < 0 and layer == 0:
                    continue
                faces = []
                for p in range(n[b]):
                    for q in range(n[d]):
                        inn, out = [0, 0, 0], [0, 0, 0]
                        inn[b] = out[b] = p
                        inn[d] = out[d] = q
                        inn[a], out[a] = (layer - 1, layer) if sign > 0 else (layer, layer - 1)
                        if is_full(inn) and not is_full(out):
                            faces.append((p, q))
                if not faces:
                    continue
                R['S'].patch()
                for p, q in faces:
                    pts, lay, sheet = [], [], []
                    for pp, qq in ((p, q), (p + 1, q), (p + 1, q + 1), (p, q + 1)):
                        c = [0.0, 0.0, 0.0]
                        c[a], c[b], c[d] = cuts[a][layer], cuts[b][pp], cuts[d][qq]
                        pts.append(tuple(c))
                        lay.append((cuts[b][pp] - cuts[b][0], cuts[d][qq] - cuts[d][0]))
                        sheet.append((wide[b][pp], wide[d][qq]))
                    want = [0.0, 0.0, 0.0]
                    want[a] = float(sign)
                    R['S'].quad(mat, pts, lay, tuple(want), lay=sheet)
                R['S'].done()


def dioramas(R):
    """The two dioramas: a wooden box with a closed back, closed ends and a lid on its base, glass at the front only;
    a keeper's door sunk into the east end of the wolves' (the head of this file)."""
    wall, lid, rail, sunk, head, half = 0.04, 0.03, 0.18, 0.06, 2.0, 0.35
    for fid in ('diorama_w', 'diorama_e'):
        f = R['furn'](fid)
        x0, z0, x1, z1, h = f['x0'], f['y0'], f['x1'], f['y1'], f['h']
        keep = (x0, x1, h, z0, z1)
        base = min(0.9, h * 0.4)                             # the ground of the diorama, as the shared builder had it
        way = [q for q in R['M']['hides'] if q.get('obj') == fid]
        door = bool(way) and way[0]['ex'] > x1               # the player comes in round the east end
        zm = way[0]['ey'] if door else (z0 + z1) / 2
        za, zb = zm - half, zm + half
        assert z0 + wall < za and zb < z1 - wall and base < head < h - rail
        east = wall + sunk if door else wall                # the end with the door in it is thicker by the door's depth
        xs = [x0, x0 + wall, x1 - east, x1 - sunk, x1] if door else [x0, x0 + wall, x1 - wall, x1]
        ys = [0.0, base, head, h - rail, h - lid, h]
        zs = [z0, z0 + wall, za, zb, z1 - wall, z1]

        def full(i, j, k):
            x, y, z = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2
            if door and x > x1 - sunk and za < z < zb and y < head:
                return False                                # the keeper's door, sunk
            if y < base or y > h - lid:
                return True                                 # the base; the lid
            if x < x0 + wall or x > x1 - east or z < z0 + wall:
                return True                                 # the two ends; the back
            return z > z1 - wall and y > h - rail           # the head rail across the front

        cells(R, 'wood', xs, ys, zs, full, keep)
        R['S'].box('case', x0 + wall, base, z1 - 0.03, x1 - east, h - rail, z1 - 0.02, 'xXyYz')       # the glass: the front only
        if door:                                            # a pull on the door, 8 mm proud of it, inside the outline
            solid(R, 'wood', 'keeper door', (x1 - sunk + 0.004, 1.02, zb - 0.09), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), 0.004, 0.07, 0.012, 'x', keep)
            assert way[0]['code'] == 'H16' and grip_is(GRIP_H16, (x1 - sunk + 0.008, 1.02, zb - 0.09)), \
                'the grip of H16 (OWN_THINGS) is the middle of the outer face of the pull on the keeper\'s door'


# what lies in each case, west to east: (what, how large against the usual)
CASES = {
    'case_h0': (('skull', 1.0), ('bone', 1.0), ('bone', 0.8), ('horn', 1.0), ('stone', 1.0), ('egg', 0.9), ('shell', 1.0)),
    'case_h1': (('shell', 1.0), ('shell', 0.7), ('stone', 0.8), ('stone', 1.1), ('egg', 0.7), ('egg', 1.1), ('horn', 0.8)),
    'case_h2': (('egg', 0.6), ('egg', 0.9), ('egg', 1.2), ('skull', 0.9), ('horn', 1.1), ('bone', 1.0), ('stone', 0.9)),
    'case_h3': (('stone', 1.0), ('shell', 0.9), ('skull', 1.1), ('bone', 0.9), ('horn', 0.7), ('horn', 1.0), ('egg', 1.0)),
}


def specimens(R):
    """Seven stand-in specimens in each of the four cases and a card in front of each (the head of this file)."""
    P, W, AX, AZ = 'plaster', 'wood', R['AX'], R['AZ']
    for fid in sorted(CASES):
        f = R['furn'](fid)
        b = min(0.9, f['h'] * 0.4)                           # the top of the case's base (`case`, as the shared builder made it)
        zc, name = (f['y0'] + f['y1']) / 2, fid
        keep = (f['x0'] + 0.05, f['x1'] - 0.05, f['h'] - 0.05, f['y0'] + 0.05, f['y1'] - 0.05)
        n = len(CASES[fid])
        for i, (what, k) in enumerate(CASES[fid]):
            x = f['x0'] + 0.33 + (f['x1'] - f['x0'] - 0.66) * i / (n - 1)
            blk = lambda mat, dx, y, dz, hx, hy, hz, skip='y', ax=AX, az=AZ: solid(R, mat, name, (x + dx, b + y, zc + dz), ax, UP, az, hx, hy, hz, skip, keep)
            turn = math.radians(25.0 + 40.0 * i)
            TX, TZ = (math.cos(turn), 0.0, math.sin(turn)), (-math.sin(turn), 0.0, math.cos(turn))
            if what == 'skull':
                r = 0.10 * k
                R['ball'](P, (x, b + r * 0.96, zc - 0.03), r, 8, 4)
                blk(P, 0.0, r * 0.55, r * 0.95 - 0.03, r * 0.6, r * 0.45, r * 0.5)                     # the face, towards the south
            elif what == 'egg':
                r = 0.07 * k
                blk(W, 0.0, 0.012, 0.0, r * 0.7, 0.012, r * 0.7)                                       # its rest
                R['ball'](P, (x, b + 0.02 + r, zc), r, 8, 4)
            elif what == 'shell':                                                                      # a coiled shell: a disc that leans back on a rest
                r = 0.15 * k
                lean = (0.0, 0.45, 0.893)
                R['lathe'](P, (x, b + r * 0.893 + 0.02 * 0.45 + 0.004, zc + 0.03), lean, [(0.0, -0.02), (r * 0.86, -0.02), (r, 0.0), (r * 0.86, 0.02), (0.0, 0.02)], 10)
                blk(W, 0.0, r * 0.45, -0.035 - r * 0.2, 0.03, r * 0.45, 0.02)
            elif what == 'bone':
                ln = 0.17 * k
                a, c = (x - TX[0] * ln, b + 0.062, zc - TX[2] * ln), (x + TX[0] * ln, b + 0.062, zc + TX[2] * ln)
                rod(R, P, name, a, c, 0.02, 6, '', keep)
                for e in (a, c):                                                                       # its two knobs, and a rest under each end
                    solid(R, P, name, e, TX, UP, TZ, 0.03, 0.03, 0.036, '', keep)
                    solid(R, W, name, (e[0] - TX[0] * 0.06 * (1 if e is c else -1), b + 0.02, e[2] - TX[2] * 0.06 * (1 if e is c else -1)), TX, UP, TZ, 0.015, 0.02, 0.05, 'y', keep)
            elif what == 'horn':
                blk(W, 0.0, 0.012, 0.0, 0.065 * k, 0.012, 0.065 * k)
                R['lathe'](P, (x, b + 0.024, zc), R['AY'], [(0.05 * k, 0.0), (0.036 * k, 0.12 * k), (0.0, 0.30 * k)], 8)
            else:                                                                                      # a lump of stone, turned on its place
                solid(R, P, name, (x, b + 0.06 * k, zc), TX, UP, TZ, 0.11 * k, 0.085 * k, 0.085 * k, 'y', keep)
            # the card: a small board that leans back, in front of the thing on the south side
            solid(R, P, name, (x, b + 0.028, f['y1'] - 0.14), AX, (0.0, 0.866, -0.5), (0.0, 0.5, 0.866), 0.045, 0.03, 0.004, 'y', keep)


def deer(R, name, cx, cz, turn, k, head, antlers, ground, keep):
    """One stand-in deer: its body's middle on the map, the way it faces in degrees (0 east, 90 south), its size
    against a body 1.0 m long, how the head is carried, and whether it has antlers."""
    a = math.radians(turn)
    F, Sd, M = (math.cos(a), 0.0, math.sin(a)), (-math.sin(a), 0.0, math.cos(a)), 'plaster'
    at = lambda f, y, s=0.0: (cx + (F[0] * f + Sd[0] * s) * k, ground + y * k, cz + (F[2] * f + Sd[2] * s) * k)
    blk = lambda f, y, s, hf, hy, hs, skip='': solid(R, M, name, at(f, y, s), F, UP, Sd, hf * k, hy * k, hs * k, skip, keep)
    bar = lambda p, q, r, sides=6, caps='': rod(R, M, name, at(*p), at(*q), r * k, sides, caps, keep)
    for f in (0.36, -0.40):                                  # four legs, from the ground into the body
        for s in (-0.10, 0.10):
            bar((f, 0.0, s), (f, 0.76, s), 0.042, 4)
    blk(0.0, 0.92, 0.0, 0.50, 0.19, 0.14)                    # the body
    blk(0.36, 0.97, 0.0, 0.19, 0.23, 0.165)                  # the chest and shoulders, 1.20 high
    blk(-0.38, 0.95, 0.0, 0.17, 0.21, 0.16)                  # the haunches
    n0, n1 = {'high': ((0.50, 1.08, 0.0), (0.74, 1.50, 0.0)), 'level': ((0.52, 1.05, 0.0), (0.86, 1.28, 0.0)),
              'low': ((0.52, 0.98, 0.0), (0.84, 0.52, 0.0))}[head]
    bar(n0, n1, 0.085)                                       # the neck
    hf, hy = (n1[0] + 0.05, n1[1] - 0.06) if head == 'low' else (n1[0] + 0.06, n1[1] + 0.05)
    blk(hf, hy, 0.0, 0.11, 0.085, 0.08)                      # the head
    blk(hf + 0.19, hy - 0.03, 0.0, 0.09, 0.05, 0.05, 'x')    # the muzzle
    for s in (-0.105, 0.105):                                # the ears, out to the sides
        blk(hf - 0.07, hy + 0.09, s, 0.02, 0.05, 0.028, 'y')
    bar((-0.55, 1.08, 0.0), (-0.64, 0.90, 0.0), 0.035, 4, 'b')                                         # the short tail
    if antlers:
        for s in (-1, 1):
            base, fork, tip = (hf - 0.04, hy + 0.08, s * 0.06), (hf - 0.20, hy + 0.32, s * 0.26), (hf - 0.12, hy + 0.44, s * 0.33)
            bar(base, fork, 0.022, 4)                        # the beam, in two pieces
            bar(fork, tip, 0.018, 4, 'b')
            bar(base, (hf + 0.14, hy + 0.20, s * 0.10), 0.016, 4, 'b')                                 # three tines
            bar((hf - 0.12, hy + 0.20, s * 0.16), (hf + 0.02, hy + 0.36, s * 0.21), 0.016, 4, 'b')
            bar(fork, (hf - 0.32, hy + 0.42, s * 0.30), 0.016, 4, 'b')


def stags(R):
    """Two stags and a hind in the west diorama (the head of this file)."""
    f = R['furn']('diorama_w')
    ground = min(0.9, f['h'] * 0.4)                          # the top of the diorama's base
    keep = (f['x0'] + 0.04, f['x1'] - 0.04, f['h'] - 0.03, f['y0'] + 0.04, f['y1'] - 0.04)
    deer(R, 'stag 0', 24.90, 13.95, 160.0, 0.92, 'high', True, ground, keep)
    deer(R, 'stag 1', 21.90, 14.00, 15.0, 0.95, 'level', True, ground, keep)
    deer(R, 'hind', 26.70, 14.10, 195.0, 0.84, 'low', False, ground, keep)


def ground(R):
    """Low mounds, stones and a fallen branch on the ground of the two dioramas (the head of this file)."""
    P = 'plaster'
    for fid, name, mounds, stones, branch in (
            ('diorama_w', 'ground w', ((19.95, 13.62, 0.38, 0.22), (23.45, 13.52, 0.30, 0.16)),
             ((20.60, 14.45, 0.22, 0.11, 0.15, 20.0), (27.00, 13.45, 0.18, 0.13, 0.14, 50.0), (25.60, 14.55, 0.14, 0.08, 0.11, 70.0)),
             ((22.30, 14.62), (23.55, 14.56))),
            ('diorama_e', 'ground e', ((32.95, 14.45, 0.25, 0.14),),
             ((34.45, 13.47, 0.22, 0.12, 0.16, 15.0), (36.00, 13.50, 0.20, 0.10, 0.14, 65.0)), None)):
        f = R['furn'](fid)
        g = min(0.9, f['h'] * 0.4)
        keep = (f['x0'] + 0.04, f['x1'] - 0.04, f['h'] - 0.03, f['y0'] + 0.04, f['y1'] - 0.04)
        for x, z, r, h in mounds:
            assert keep[0] <= x - r and x + r <= keep[1] and keep[3] <= z - r and z + r <= keep[4], 'a mound leaves %s' % fid
            R['lathe'](P, (x, g, z), R['AY'], [(r, 0.0), (r * 0.82, h * 0.55), (r * 0.45, h * 0.92), (0.0, h)], 8)
        for x, z, hx, hy, hz, turn in stones:
            t = math.radians(turn)
            solid(R, P, name, (x, g + hy * 0.6, z), (math.cos(t), 0.0, math.sin(t)), UP, (-math.sin(t), 0.0, math.cos(t)), hx, hy, hz, 'y', keep)
        if branch:
            (x0, z0), (x1, z1) = branch
            rod(R, P, name, (x0, g + 0.07, z0), (x1, g + 0.07, z1), 0.075, 6, 'ab', keep)
            rod(R, P, name, (x0 + (x1 - x0) * 0.6, g + 0.10, z0 + (z1 - z0) * 0.6), (x0 + (x1 - x0) * 0.6 + 0.22, g + 0.34, z0 + (z1 - z0) * 0.6 - 0.2), 0.03, 4, 'b', keep)
