# The loose shapes that belong to no room (request R286, ruled Dec 14; pipeline/blender/room.py reads this file with
#   blender --background --factory-startup --python pipeline/blender/room.py -- --loose 1
# and what one entry of LOOSE may hold is written there, at the loose props).
# What belongs here: a shape that stands in more than one room, one model a kind: the kinds of noise maker (one each
# for a clatter, a shatter and a clang) and the leaf of a fire door. Each is built about its own foot point: a thing
# about the middle of its foot on the floor, a door leaf about its hinge line at the floor ('foot': 'hinge'), the same
# on both faces, so one shape serves either hand. The record names a shape for each thing by the map's code (`place`),
# so that more kinds, or a thing's own shape, can come in the quality rounds with no change of format.
# What does not belong here: a thing of one room. That is built in its room's file (LOOSE there), by its room builder.
# (The two lures are here all the same, by the lead's word of Dec 14, mail 215; they move to their rooms' files when
# their room builders shape them in a quality round.)
# The file is not the map: it places a shape at a code, it does not move the thing. Where the map moves a thing, its
# place here is brought after it.
# A shape is made with the builder's own names, handed to it as R (R['S'], R['obox'], R['tube'], R['lathe'], ...), and
# each part is named <piece>__<surface>.

#
# The rough pass (request R286, rulings of Dec 14, mails 207 and 208): three kinds of noise maker, one for each kind of
# noise, and the one leaf of the fire doors. All four are drawn as copies ('copies': True; src/world/copies.js).
# And the two lures (ruled Dec 14, mail 215: the noise makers without a shape get rough ones, so that the night's own
# mesh of boxes can go whole): the radio on the Workshop's bench and the bell on the Lobby's ticket desk. Each is one
# of a kind, so it is a body by name (src/world/props.js: `radio@N8`, `bell@N27`), not a copy: it is left out with its
# room when the room is behind walls. One surface each, the rough rooms' painted metal: one call in an eye's picture.
# The two that go off by themselves need none from here: the loose floor grating N11 is shaped in the Plant room's
# file and the hand dryer N32 in the Restrooms' file.
import math

AX, AY, AZ = (1.0, 0.0, 0.0), (0.0, 1.0, 0.0), (0.0, 0.0, 1.0)


def clatter(R):
    """What clatters when it is knocked: an open wooden tray box, 0.30 by 0.20 m and 0.13 m high, with five loose wooden
    rods standing and lying in it, the tallest to 0.33 m. One surface, the pale wood of the court's mop handle."""
    S, obox, tube = R['S'], R['obox'], R['tube']
    w = 'tray__mopwood'
    obox(w, (0.0, 0.006, 0.0), AX, AY, AZ, 0.150, 0.006, 0.100)                       # the bottom board
    for sz in (-1, 1):
        obox(w, (0.0, 0.071, sz * 0.094), AX, AY, AZ, 0.150, 0.059, 0.006)            # the long sides
    for sx in (-1, 1):
        obox(w, (sx * 0.144, 0.071, 0.0), AX, AY, AZ, 0.006, 0.059, 0.088)            # the ends
    r = 'rods__mopwood'
    for a, b, rad in (((-0.115, 0.024, -0.060), (0.128, 0.150, -0.070), 0.011),      # leaning on the east end
                      ((-0.120, 0.026, 0.020), (0.132, 0.330, 0.060), 0.012),        # the tall one, out over the end
                      ((0.110, 0.025, 0.050), (-0.134, 0.215, 0.030), 0.010),        # leaning on the west end
                      ((-0.105, 0.023, -0.020), (0.110, 0.023, 0.010), 0.011),       # lying on the bottom
                      ((-0.020, 0.024, 0.070), (0.050, 0.280, -0.082), 0.009)):      # across, on the north side
        tube(r, a, b, rad, 8, 'ab')


def shatter(R):
    """What shatters when it is knocked: a stoneware jar, 0.22 m across the belly and 0.30 m high, with a rolled lip;
    the mouth is closed a little below the lip. One surface, a plain glazed cream."""
    R['lathe']('jar__crock', (0.0, 0.0, 0.0), AY,
               [(0.0, 0.0), (0.068, 0.0), (0.074, 0.008), (0.094, 0.060), (0.108, 0.120), (0.110, 0.160), (0.100, 0.205), (0.078, 0.238),
                (0.062, 0.252), (0.060, 0.276), (0.070, 0.288), (0.072, 0.296), (0.066, 0.300), (0.054, 0.298), (0.050, 0.270), (0.0, 0.270)], 16)


def mugs(R):
    """A TRIAL, candidate B (request R596; the lead's mails 1071 and 1072 of Dec 22): the mugs on the Security office's
    shelf (N31), a kind of its own with that one place. Four plain mugs standing in one another, each rim 6.5 cm over
    the rim below, 0.300 m high in all. Every mug is the same closed shape (under its foot, up the outside, over the
    rim, down the inside, across its floor), so none is open anywhere; a mug hangs 3 mm clear inside the one it stands in
    and 53 mm over that one's floor, so no face lies in the plane of another. Each has one loop handle, turned a quarter
    further than the mug under it, and each handle reaches 0.110 m from the middle; both ends of an arm lie inside
    something closed (the mug's wall, the upright). So the shape fills the jar's own box, [-0.11, 0, -0.11] to
    [0.11, 0.3, 0.11], on all six sides, and the night's numbers for the thing (its side, its half height, where the
    hand takes it) are the jar's. One part, the jar's surface (crock): no new surface. The shape is this file's own;
    nothing is copied from a model."""
    lathe, tube = R['lathe'], R['tube']
    m = 'mugs__crock'
    STEP, TALL = 0.065, 0.105
    MUG = [(0.0, 0.0), (0.055, 0.0), (0.070, 0.103), (0.068, TALL), (0.064, 0.103), (0.050, 0.012), (0.0, 0.012)]
    for k, (dx, dz) in enumerate(((1, 0), (0, 1), (-1, 0), (0, -1))):
        y0 = k * STEP
        lathe(m, (0.0, y0, 0.0), AY, MUG, 12)                              # one mug, closed, the same four times
        at = lambda r, y: (dx * r, y0 + y, dz * r)
        tube(m, at(0.0640, 0.09000), at(0.102, 0.086), 0.007, 6, '')       # the handle: its upper arm; it starts inside the wall, 1.6 mm from both faces
        tube(m, at(0.0583, 0.04784), at(0.102, 0.052), 0.007, 6, '')       # its lower arm, the same by 1.2 mm; 2 mm over the rim of the mug below
        tube(m, at(0.102, 0.044), at(0.102, 0.094), 0.008, 8, 'ab')        # its upright, closed, each end 1 mm past the arm: 0.102 + 0.008 is the box's side
    assert abs(3 * STEP + TALL - 0.300) < 1e-9


def clang(R):
    """What clangs when it is knocked: a galvanised pail, 0.26 m across the rim and 0.26 m high, with one pressed rib
    and its wire handle standing. One surface, the rough rooms' painted metal (the mop bucket's galvanised steel is
    bare metal, which shows what stands round it and little else: a copy has no room's mirror light, and came out black)."""
    lathe, tube, obox = R['lathe'], R['tube'], R['obox']
    g = 'pail__metal'
    rb, rt, h = 0.095, 0.126, 0.260
    rad = lambda y: rb + (rt - rb) * y / h
    wall = [(0.0, 0.010), (rb - 0.014, 0.010), (rb - 0.007, 0.0), (rb, 0.0), (rb + 0.002, 0.006),
            (rad(0.151), 0.151), (rad(0.160) + 0.0035, 0.157), (rad(0.160) + 0.0035, 0.163), (rad(0.169), 0.169),
            (rad(0.252), 0.252), (rt + 0.005, 0.256), (rt + 0.006, 0.262), (rt - 0.001, 0.266), (rt - 0.0035, 0.260), (rb + 0.0005, 0.014), (0.0, 0.014)]
    lathe(g, (0.0, 0.0, 0.0), AY, wall, 16)
    ye, Rh = 0.236, 0.136
    for sx in (-1, 1):
        obox(g, (sx * (rad(ye) + 0.004), ye - 0.004, 0.0), AX, AY, AZ, 0.004, 0.020, 0.012)   # the ears
    tilt = math.radians(24)                                                                  # the handle leans a little toward -z
    arc = lambda phi: (Rh * math.cos(phi), ye + Rh * math.sin(phi) * math.cos(tilt), -Rh * math.sin(phi) * math.sin(tilt))
    n = 10
    for i in range(n):
        tube(g, arc(math.pi * i / n), arc(math.pi * (i + 1) / n), 0.0035, 6, '')


def radio(R):
    """The lure N8: a workshop radio in a painted metal case, 0.32 m wide, 0.20 m high and 0.14 m deep on four feet,
    its front toward +z: five raised slats over the speaker on the left, a round dial and two knobs on the right, a
    carrying handle over the top and a thin aerial pulled out, leaning west and a little back, to 0.62 m."""
    obox, tube = R['obox'], R['tube']
    m = 'case__metal'
    obox(m, (0.0, 0.105, 0.0), AX, AY, AZ, 0.160, 0.095, 0.070)                              # the case
    for sx in (-1, 1):
        for sz in (-1, 1):
            obox(m, (sx * 0.125, 0.005, sz * 0.045), AX, AY, AZ, 0.018, 0.005, 0.014)        # the feet
    for i in range(5):
        obox(m, (-0.060, 0.057 + i * 0.024, 0.073), AX, AY, AZ, 0.078, 0.006, 0.003)         # the slats over the speaker
    tube(m, (0.095, 0.138, 0.070), (0.095, 0.138, 0.078), 0.036, 8, 'b')                     # the dial
    for x in (0.068, 0.122):
        tube(m, (x, 0.056, 0.070), (x, 0.056, 0.090), 0.013, 8, 'b')                         # the knobs
    n, half, rise = 6, 0.105, 0.045                                                          # the handle, an arc over the top
    arc = lambda k: (-half + 2 * half * k / n, 0.200 + rise * math.sin(math.pi * k / n), 0.0)
    for k in range(n):
        tube(m, arc(k), arc(k + 1), 0.006, 6, '')
    tube(m, (-0.135, 0.200, -0.045), (-0.250, 0.620, -0.060), 0.004, 8, 'b')                 # the aerial


def bell(R):
    """The lure N27: a desk bell, 0.12 m across its foot and 0.084 m high: a flat foot, a low dome and the button on
    its stem at the top."""
    R['lathe']('bell__metal', (0.0, 0.0, 0.0), AY,
               [(0.0, 0.0), (0.058, 0.0), (0.060, 0.004), (0.060, 0.010), (0.053, 0.014), (0.051, 0.019), (0.050, 0.030), (0.045, 0.045),
                (0.035, 0.056), (0.019, 0.063), (0.008, 0.065), (0.007, 0.074), (0.012, 0.076), (0.012, 0.082), (0.0, 0.084)], 16)


def torch(R):
    """The guard's flashlight (request R303 a): an angle-head torch of painted steel, 0.178 m high, to be held in a
    fist. It stands upright on its tail cap at the foot point; its lens looks along -z, the way a hand points.
      the grip    the upright tube, 3.6 cm thick, from 0.024 m to 0.128 m above the foot: the fist closes here
      the head    a short barrel across the top, its axis level at 0.150 m: the lens' middle is at (0, 0.150, -0.050)
                  and the light leaves from there along -z; the bezel round it is 5.6 cm across
      the switch  a slide on the left side (-x), under the thumb of a right hand
      the clip    a belt clip down the back (+z)
    One surface, the rough rooms' painted metal: one call in an eye's picture. The lens is a plain disc of the same
    surface, set 4 mm back in the bezel (ROUGH: a lens that shows the light is a surface of its own, one call more)."""
    lathe, obox = R['lathe'], R['obox']
    m = 'torch__metal'
    # the tail cap, the grip and the collar under the head, turned about the upright
    lathe(m, (0.0, 0.0, 0.0), AY,
          [(0.0, 0.0), (0.017, 0.0), (0.020, 0.003), (0.020, 0.021), (0.018, 0.024), (0.018, 0.128), (0.021, 0.131), (0.021, 0.140),
           (0.019, 0.150), (0.014, 0.166), (0.0, 0.172)], 12)
    # the head, turned about the level line through (0, 0.150): from its round back at z = +0.024 to the bezel at -0.054
    lathe(m, (0.0, 0.150, 0.024), (0.0, 0.0, -1.0),
          [(0.0, 0.0), (0.014, 0.002), (0.021, 0.010), (0.023, 0.020), (0.023, 0.056), (0.028, 0.062), (0.028, 0.076), (0.025, 0.078),
           (0.024, 0.074), (0.0, 0.074)], 12)
    obox(m, (-0.0195, 0.096, 0.0), AX, AY, AZ, 0.0035, 0.016, 0.007)                           # the switch plate
    obox(m, (-0.0245, 0.101, 0.0), AX, AY, AZ, 0.0030, 0.005, 0.004)                           # its slide
    obox(m, (0.0, 0.078, 0.0215), AX, AY, AZ, 0.006, 0.046, 0.0012)                            # the belt clip
    obox(m, (0.0, 0.122, 0.0195), AX, AY, AZ, 0.006, 0.003, 0.0030)                            # where it is riveted on


def shatter_broken(R):
    """What is left of the stoneware jar when it has shattered (request R303 b): the foot of the jar, standing where
    the jar stood, broken off 5 cm up, and eight plain shards of its wall lying on the floor
    round it, the farthest 0.26 m from the foot point. ROUGH: the shards are flat plates 5 mm thick. One surface, the
    jar's own."""
    obox, lathe = R['obox'], R['lathe']
    c = 'shards__crock'
    # the foot: the jar's own wall up to 5 cm, open, with its inside
    lathe(c, (0.0, 0.0, 0.0), AY, [(0.0, 0.0), (0.068, 0.0), (0.074, 0.008), (0.090, 0.050), (0.084, 0.050), (0.070, 0.012), (0.0, 0.012)], 16)
    # the shards: [x, z of the middle, the turn about the upright (degrees), half length, half width, the tilt (degrees)]
    for x, z, turn, hl, hw, tilt in ((0.170, 0.050, 20.0, 0.052, 0.034, 9.0), (-0.150, 0.110, 115.0, 0.046, 0.030, 12.0),
                                     (-0.190, -0.080, 160.0, 0.060, 0.026, 7.0), (0.060, -0.190, 250.0, 0.040, 0.036, 14.0),
                                     (0.200, -0.120, 305.0, 0.034, 0.024, 10.0), (-0.030, 0.215, 70.0, 0.056, 0.030, 8.0),
                                     (0.115, 0.170, 35.0, 0.030, 0.022, 16.0), (-0.085, -0.170, 200.0, 0.036, 0.020, 11.0)):
        a, t = math.radians(turn), math.radians(tilt)
        ax = (math.cos(a) * math.cos(t), math.sin(t), -math.sin(a) * math.cos(t))               # along the shard, one end lifted
        az = (math.sin(a), 0.0, math.cos(a))                                                    # across it, level
        ay = (az[1] * ax[2] - az[2] * ax[1], az[2] * ax[0] - az[0] * ax[2], az[0] * ax[1] - az[1] * ax[0])
        lift = hl * math.sin(t) + 0.0025 * math.cos(t) + 0.0001                                 # its low end on the floor
        obox(c, (x, lift, z), ax, ay, az, hl, 0.0025, hw)


def _unit(v):
    n = math.sqrt(sum(q * q for q in v))
    return tuple(q / n for q in v)


def _lump(R, mat, x, z, w, profile, sides, y0=0.0, smooth=True):
    """A rough lump of a broken thing: the profile [(r, h), ...] turned round the axis w, lying so that its lowest
    corner is on y0 (the floor). The ring is laid out as R['lathe'] lays it, so the height is exact. smooth: the
    old skin is shaded round and a break across it (a sharp bend of the profile) stays an edge."""
    w = _unit(w)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = _unit((w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]))
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    low = min(w[1] * h + (u[1] * math.cos(2 * math.pi * i / sides) + v[1] * math.sin(2 * math.pi * i / sides)) * r
              for r, h in profile for i in range(sides))
    o = (x, y0 - low + 0.0005, z)
    R['lathe'](mat, o, w, profile, sides, smooth=smooth)
    return o, w


def _bit(R, mat, x, z, turn, tilt, roll, hx, hy, hz, y0=0.0):
    """A small angular piece: a block turned about the upright, tilted and rolled (degrees), its lowest corner on y0."""
    a, t, r = math.radians(turn), math.radians(tilt), math.radians(roll)
    ax = (math.cos(a) * math.cos(t), math.sin(t), -math.sin(a) * math.cos(t))
    side = (math.sin(a), 0.0, math.cos(a))
    up = (side[1] * ax[2] - side[2] * ax[1], side[2] * ax[0] - side[0] * ax[2], side[0] * ax[1] - side[1] * ax[0])
    ay = tuple(up[q] * math.cos(r) + side[q] * math.sin(r) for q in range(3))
    az = tuple(side[q] * math.cos(r) - up[q] * math.sin(r) for q in range(3))
    lift = abs(ax[1]) * hx + abs(ay[1]) * hy + abs(az[1]) * hz + 0.0005
    R['obox'](mat, (x, y0 + lift, z), ax, ay, az, hx, hy, hz)


def bust_broken(R):
    """What is left of the court's plaster bust (N19) when it has shattered (request R303 b). It is built about the
    foot point of the bust's pedestal on the floor and reckons with the pedestal standing there, 1.10 m tall with a
    top 0.136 m in radius: on that top the bust's foot, broken off 4 cm up, with two splinters; on the floor round
    the pedestal's foot (0.16 m in radius) three large lumps (the head with a stub of the neck, a shoulder, a piece
    of the chest), five small ones, six flat shards of the hollow cast's wall and eight angular bits, the farthest
    0.66 m from the foot point. ROUGH: lumps, plates and blocks, not the scan cut up. A lump is round where the old
    skin is and flat where it broke. One surface, the bust's own plaster (`cast`)."""
    c = 'pieces__cast'
    # the foot of the bust on the pedestal's top: a low drum with a dished, uneven break
    R['lathe'](c, (0.0, 1.100, 0.0), AY, [(0.0, 0.0), (0.082, 0.0), (0.086, 0.010), (0.078, 0.030), (0.060, 0.040), (0.034, 0.024), (0.0, 0.028)], 9, smooth=False)
    _bit(R, c, 0.046, -0.020, 30.0, 62.0, 20.0, 0.022, 0.007, 0.013, y0=1.128)
    _bit(R, c, -0.038, 0.030, 200.0, 48.0, -15.0, 0.017, 0.006, 0.011, y0=1.128)
    # the large lumps: [x, z, the axis, the profile, sides]. A profile that starts out along h 0 starts with a flat break
    for x, z, w, prof, n in (
            (0.400, 0.110, (0.86, 0.10, 0.50), [(0.0, 0.0), (0.060, 0.018), (0.096, 0.072), (0.104, 0.132), (0.084, 0.188), (0.046, 0.224), (0.0, 0.236)], 10),   # the head, on its side
            (0.170, -0.380, (0.50, -0.62, 0.60), [(0.0, 0.0), (0.118, 0.0), (0.126, 0.028), (0.100, 0.070), (0.052, 0.094), (0.0, 0.100)], 9),                 # a shoulder: a round cap, its break turned half up
            (-0.310, 0.250, (-0.60, 0.30, 0.74), [(0.0, 0.0), (0.078, 0.0), (0.090, 0.050), (0.066, 0.118), (0.0, 0.142)], 8),                                 # a piece of the chest
            # the small lumps: round on one side, broken flat on the other
            (-0.200, -0.290, (0.70, -0.35, -0.62), [(0.0, 0.0), (0.050, 0.0), (0.054, 0.022), (0.030, 0.050), (0.0, 0.056)], 7),
            (0.560, -0.150, (0.20, 0.50, 0.84), [(0.0, 0.0), (0.042, 0.0), (0.044, 0.024), (0.0, 0.046)], 7),
            (0.090, 0.470, (-0.40, -0.25, 0.88), [(0.0, 0.0), (0.044, 0.0), (0.048, 0.030), (0.028, 0.060), (0.0, 0.066)], 7),
            (-0.480, -0.060, (0.10, 0.80, -0.59), [(0.0, 0.0), (0.038, 0.0), (0.034, 0.026), (0.0, 0.038)], 6),
            (0.330, 0.400, (0.92, -0.20, -0.33), [(0.0, 0.0), (0.032, 0.0), (0.036, 0.022), (0.0, 0.044)], 6)):
        o, w = _lump(R, c, x, z, w, prof, n)
        if len(prof) == 7:      # the head keeps a stub of the neck: a short piece out of its low end, broken off across
            R['lathe'](c, tuple(o[q] + 0.030 * w[q] for q in range(3)), _unit((-w[0] + 0.30, -w[1], -w[2] - 0.20)),
                       [(0.0, 0.0), (0.052, 0.0), (0.048, 0.058), (0.030, 0.074), (0.0, 0.060)], 8)
    # a slab on the shoulder and a second lump in the piece of the chest, so that neither is a turned shape alone
    _bit(R, c, 0.262, -0.330, 70.0, 12.0, 8.0, 0.074, 0.022, 0.050)
    _lump(R, c, -0.262, 0.292, (0.30, 0.55, 0.78), [(0.0, 0.0), (0.052, 0.0), (0.062, 0.044), (0.0, 0.080)], 7)
    # flat shards of the cast's wall, a finger thick, and the angular bits:
    # [x, z, the turn about the upright, the tilt, the roll (degrees), half length, half thickness, half width]
    for x, z, turn, tilt, roll, hx, hy, hz in ((0.300, -0.060, 25.0, 4.0, 6.0, 0.066, 0.007, 0.040), (-0.100, -0.430, 140.0, 16.0, -8.0, 0.058, 0.006, 0.034),
                                               (-0.430, 0.080, 80.0, 3.0, 22.0, 0.050, 0.007, 0.030), (0.150, 0.300, 305.0, 9.0, -14.0, 0.054, 0.006, 0.026),
                                               (0.500, 0.330, 200.0, 28.0, 10.0, 0.044, 0.006, 0.030), (-0.240, 0.480, 55.0, 6.0, 30.0, 0.040, 0.007, 0.022),
                                               (0.250, -0.130, 15.0, 8.0, 10.0, 0.034, 0.010, 0.022), (-0.120, 0.330, 110.0, 14.0, -20.0, 0.028, 0.012, 0.018),
                                               (0.610, 0.170, 60.0, 5.0, 30.0, 0.022, 0.008, 0.015), (-0.380, -0.330, 250.0, 18.0, 5.0, 0.026, 0.009, 0.020),
                                               (0.020, -0.560, 330.0, 10.0, -35.0, 0.020, 0.010, 0.012), (-0.560, 0.200, 170.0, 6.0, 15.0, 0.024, 0.007, 0.016),
                                               (0.450, -0.420, 95.0, 22.0, 0.0, 0.018, 0.008, 0.012), (-0.060, 0.640, 285.0, 9.0, 25.0, 0.016, 0.006, 0.011)):
        _bit(R, c, x, z, turn, tilt, roll, hx, hy, hz)


def mugs_broken(R):
    """A TRIAL (request R598; the lead's mail 1073 of Dec 22): what is left of the mugs of N31 when they have shattered,
    in place of the jar's foot and shards, under 'N31/broken'. The foot of the bottom mug, standing where the mugs
    stood, broken off 4 cm up; the top 3 cm of a mug with its rim, lying level; three handles, each a loop broken off
    its mug, lying flat; four thin bits of wall. All of it lies within 0.21 m of the foot point and within the box of
    the jar's shards, on one level (the floor, or the top the mugs stood on), every part clear of the next. Turned
    17 degrees as N31 stands, no point lies more than 0.117 m south of the foot point (R598 B, the lead's mail of
    2:41 PM, Dec 22: the limit is 0.138 m, so that nothing reaches into the lockers where the hand lets go before
    them; cos 17 * z - sin 17 * x is how far south a point lies). ROUGH: the bits are flat plates 5 mm
    thick. One part, the jar's surface (crock): no new surface. The shapes are this file's own."""
    lathe, tube = R['lathe'], R['tube']
    c = 'mug_shards__crock'
    # the foot: the bottom mug's own wall up to 4 cm, with its inside and its floor
    lathe(c, (0.0, 0.0, 0.0), AY, [(0.0, 0.0), (0.055, 0.0), (0.0608, 0.040), (0.0543, 0.040), (0.050, 0.012), (0.0, 0.012)], 12)
    # the top of a mug: its wall from 7.5 cm up, over the rim and down again, closed underneath where it broke
    lathe(c, (0.133, 0.0005, -0.036), AY, [(0.0659, 0.0), (0.070, 0.028), (0.068, 0.030), (0.064, 0.028), (0.0597, 0.0), (0.0659, 0.0)], 12)
    # the handles: [x, z of the middle of the upright, the turn about the upright line (degrees)]. The upright lies on
    # the level; the two arms run 3 cm from it, closed where they broke, their other ends inside the upright
    for x, z, turn in ((-0.135, -0.030, 30.0), (-0.075, -0.130, 140.0), (0.055, -0.140, 250.0)):
        a = math.radians(turn)
        d, n = (math.cos(a), 0.0, -math.sin(a)), (math.sin(a), 0.0, math.cos(a))
        at = lambda s, t: (x + d[0] * s + n[0] * t, 0.0085, z + d[2] * s + n[2] * t)
        tube(c, at(-0.025, 0.0), at(0.025, 0.0), 0.008, 8, 'ab')
        for s in (-0.017, 0.017):
            tube(c, at(s, 0.030), at(s, 0.0), 0.007, 8, 'a')
    # the bits: [x, z of the middle, the turn about the upright (degrees), the tilt (degrees), half length, half width]
    for x, z, turn, tilt, hl, hw in ((-0.105, 0.045, 75.0, 10.0, 0.030, 0.014), (0.055, 0.075, 200.0, 8.0, 0.026, 0.012),
                                     (-0.005, -0.095, 320.0, 12.0, 0.022, 0.010), (-0.035, 0.088, 15.0, 9.0, 0.024, 0.011)):
        _bit(R, c, x, z, turn, tilt, 0.0, hl, 0.0025, hw)


def _stud(R, mat, p, n, r=0.006):
    """A rivet's head: a low dome standing out of a face at p, along the face's own way out n; its foot is sunk 1.5 mm."""
    n = _unit(n)
    R['lathe'](mat, tuple(p[q] - 0.0015 * n[q] for q in range(3)), n, [(r, 0.0), (0.72 * r, 0.0015 + 0.5 * r), (0.0, 0.0015 + 0.62 * r)], 5)


def _high(o, w, profile, sides):
    """How high a turned piece reaches: the top of R['lathe'](.., o, w, profile, sides), its ring laid out as there."""
    w = _unit(w)
    ref = (0.0, 1.0, 0.0) if abs(w[1]) < 0.9 else (1.0, 0.0, 0.0)
    u = _unit((w[1] * ref[2] - w[2] * ref[1], w[2] * ref[0] - w[0] * ref[2], w[0] * ref[1] - w[1] * ref[0]))
    v = (w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0])
    return o[1] + max(w[1] * h + (u[1] * math.cos(2 * math.pi * i / sides) + v[1] * math.sin(2 * math.pi * i / sides)) * r
                      for r, h in profile for i in range(sides))


GAUNTLET_BOX = [[-0.139, 0.0, -0.132], [0.139, 0.3632, 0.132]]      # the pail's own box (data/props.json, clang, at records af4c6471)


def gauntlet(R):
    """A ROUGH shape (request R629 and R630; the lead's mail 1098 of Dec 23): the gauntlet at the Armour hall's table of
    helmets (N16), which the map throws as 'a gauntlet' and which stood there as a pail. A kind of its own with that
    one place. One armoured gauntlet of plate, standing on its cuff with the fingers up: a broad flared cuff, open
    underneath, with a rolled rim, a raised band at its top, a ring of eight rivets and a strap lug at either side;
    three wrist plates, each lapping over the one below, with a rivet at either side of each; the back of the hand in
    two lapping plates; a knuckle bar with four raised knuckles; four fingers apart from one another, each of three
    plates that lap and curl a little toward the palm; and the thumb standing clear at the side. The back of the hand
    faces -z and the palm +z; the thumb is at +x.
    Two parts, both surfaces that are here already: the plate is the pail's surface (metal), and what is seen of the
    inside (the cuff's lining and the glove's palm) is the dark one (print). No new surface, no new picture.
    The shape fills the pail's own box on all six sides (GAUNTLET_BOX; the foot of this function stops the build if it
    does not): the rim of the cuff is 0.132 m out, as the pail's rim was, the two strap lugs reach 0.139 m at either
    side, as the pail's handle did, the rim stands on the floor and the middle finger ends at 0.3632 m. So the night's
    numbers for the thing (its side, its half height, its middle, where the hand takes it, how it lies when it has
    fallen) are the pail's. The shape is this file's own; nothing is copied from a model."""
    lathe, tube, obox, ball = R['lathe'], R['tube'], R['obox'], R['ball']
    g, d = 'gauntlet__metal', 'gauntlet__print'
    # the cuff: from the inner lip of its rolled rim, under it, up the flare, round the band at its top and shut over the wrist
    lathe(g, (0.0, 0.0, 0.0), AY, [(0.121, 0.010), (0.125, 0.0), (0.129, 0.0), (0.132, 0.004), (0.132, 0.009), (0.127, 0.014), (0.103, 0.040), (0.086, 0.072),
                                   (0.076, 0.104), (0.080, 0.107), (0.080, 0.117), (0.068, 0.121), (0.0, 0.121)], 16)
    # its lining, seen from under it and when it lies on its side: across under the wrist and down the inside to the lip, 4 mm and more inside the plate
    lathe(d, (0.0, 0.0, 0.0), AY, [(0.0, 0.100), (0.064, 0.100), (0.081, 0.072), (0.098, 0.040), (0.120, 0.016), (0.121, 0.010)], 16)
    out, up = _unit((0.026, 0.024, 0.0)), _unit((-0.024, 0.026, 0.0))      # the flare by the rim: its way out and the way up along it
    for a in range(8):                                                     # the ring of rivets, each on a corner line of the sixteen sides, clear of the two lugs
        t = math.radians(22.5 + 45.0 * a)
        _stud(R, g, (0.1150 * math.cos(t), 0.027, 0.1150 * math.sin(t)), (out[0] * math.cos(t), out[1], out[0] * math.sin(t)))
    hx, hy, hz = 0.005, 0.011, 0.013
    for sx in (-1, 1):                                                     # the strap lugs, lying on the flare: their outer edge is the box's side
        obox(g, (sx * (GAUNTLET_BOX[1][0] - out[0] * hx - abs(up[0]) * hy), 0.016, 0.0), (sx * out[0], out[1], 0.0), (sx * up[0], up[1], 0.0), AZ, hx, hy, hz)
    # the wrist: three plates, each lapping over the one below with a lip, shut at the top inside the hand
    lathe(g, (0.0, 0.0, 0.0), AY, [(0.066, 0.114), (0.060, 0.136), (0.065, 0.136), (0.059, 0.156), (0.064, 0.156), (0.060, 0.176), (0.0, 0.176)], 12)
    for sx in (-1, 1):
        for r, y in ((0.0630, 0.125), (0.0620, 0.146), (0.0620, 0.166)):   # where each plate turns on the next
            _stud(R, g, (sx * r, y, 0.0), (sx, 0.0, 0.0), 0.005)
    # the hand: its body, the two plates of its back (the upper laps over the lower) and the glove's palm
    obox(g, (0.0, 0.208, 0.0), AX, AY, AZ, 0.068, 0.042, 0.024)
    obox(g, (0.0, 0.192, -0.0258), AX, AY, AZ, 0.062, 0.024, 0.004)
    obox(g, (0.0, 0.229, -0.0280), AX, AY, AZ, 0.064, 0.020, 0.005)
    obox(d, (0.0, 0.208, 0.0245), AX, AY, AZ, 0.061, 0.036, 0.002)
    for sx in (-1, 1):
        _stud(R, g, (sx * 0.050, 0.222, -0.033), (0.0, 0.0, -1.0), 0.005)
    # the knuckles: a bar across the hand and a raised boss over each finger
    tube(g, (-0.070, 0.252, -0.005), (0.070, 0.252, -0.005), 0.022, 8, 'ab')
    # the fingers, little finger to forefinger: three plates each, every plate starting inside the one before it and a
    # little wider than that one's end, and leaning further toward the palm. The middle finger is set so that its top is the box's
    lean = [math.radians(q) for q in (8.0, 22.0, 38.0)]

    def finger(x, y0, long, build):
        o, top = (x, y0, -0.005), 0.0
        for k, (part, r0, r1) in enumerate(((0.42, 0.0155, 0.0143), (0.32, 0.0150, 0.0135), (0.26, 0.0142, 0.0100))):
            w = (0.0, math.cos(lean[k]), math.sin(lean[k]))
            prof = [(r0, -0.005), (r1, part * long), (0.0, part * long)]
            top = max(top, _high(o, w, prof, 6))
            if build:
                lathe(g, o, w, prof, 6)
            o = tuple(o[q] + w[q] * (part * long - 0.003) for q in range(3))
        return top

    y0 = 0.255 + GAUNTLET_BOX[1][1] - finger(0.018, 0.255, 0.118, False)
    for x, dy, long in ((-0.054, -0.010, 0.090), (-0.018, -0.003, 0.110), (0.018, 0.0, 0.118), (0.054, -0.002, 0.108)):
        ball(g, (x, y0 + dy - 0.006, -0.022), 0.016, 6, 3)
        if finger(x, y0 + dy, long, True) > GAUNTLET_BOX[1][1] + 1e-9:
            raise SystemExit('loose.py: a finger of the gauntlet stands over the pail\'s box')
    # the thumb, clear of the hand at +x: its root and two plates
    ball(g, (0.068, 0.190, 0.008), 0.021, 6, 3)
    w1, w2 = _unit((0.62, 0.74, 0.26)), _unit((0.40, 0.86, 0.32))
    o1 = (0.066, 0.192, 0.010)
    lathe(g, o1, w1, [(0.0185, 0.0), (0.0165, 0.056), (0.0, 0.056)], 6)
    lathe(g, tuple(o1[q] + w1[q] * 0.051 for q in range(3)), w2, [(0.0172, -0.005), (0.0115, 0.050), (0.0, 0.050)], 6)
    # the pail's own box, on all six sides, to the four places the record keeps
    every = [q for p in R['S'].parts.values() for q in p['v']]
    box = [[round(min(q[i] for q in every), 4) for i in range(3)], [round(max(q[i] for q in every), 4) for i in range(3)]]
    if box != GAUNTLET_BOX:
        raise SystemExit('loose.py: the gauntlet does not fill the pail\'s box %s; its own is %s' % (GAUNTLET_BOX, box))


# The shield of N17 (request R636; the lead's mails 1101 and 11:13 of Dec 23). What the numbers below are fitted to:
#   the place: the map's noise maker N17, the Armour hall, (6.7, 14.1), on the floor, turned 79 degrees by _stand();
#   the wall: the hall's north wall, whose face is MAP['wall'] inside the room's line (z 13.150), and its skirt, which the
#   room's owner gave on Dec 23 (mail of 11:10): out to z 13.210 up to y 0.26, then 13.195 at 0.30, 13.170 at 0.32 and
#   the wall's own face from 0.34 up.
SHIELD_LEAN = 0.775727     # how far the shield leans back from upright onto the wall (radians, about its own depth z)
SHIELD_FOOT = (0.0, 0.018)             # where the frame of the shield starts (x, y), so that its lowest point is the foot point (0, 0, 0)
SHIELD_FALL = (2.305362, 0.030041)     # fallen (src/game/things.js): turned T about its own depth z and lifted H, it lies on the floor
SHIELD_SKIRT = ((0.26, 0.060), (0.30, 0.045), (0.32, 0.020), (0.34, 0.0))     # (up to this height, this far out of the wall's face)


def shield(R):
    """A ROUGH shape (request R636; the lead's mails 1101 and 11:13 of Dec 23): the shield that leans on the wall of
    the Armour hall (N17), which stood there as a pail. A kind of its own with that one place; it is not thrown.
    A long kite shield of the eleventh century's kind, 1.35 m from its point to the top of its round head and 0.66 m
    across: an iron face in strips laid across over boards, a rolled iron rim all the way round with a knob at the
    point, a boss in the middle of the round head on an iron band across, a pointed stud at either end of that band,
    an iron band down the middle from the head to near the point with rivets along it, and pins inside the rim. Its
    back is honest: the boards, two battens across, a strap for the arm and one for the hand.
    Its front faces -x (the room), its back +x (the wall), and it LEANS, in the model: the lowest point of its point
    is the foot point (0, 0, 0), where the map has the thing, and the top of its rim lies against the wall's face,
    0.95 m away. The wall is 11 degrees off square to the thing's turn, so one side of the round head touches.
    Fallen, the night turns it SHIELD_FALL[0] about its own depth and lifts it SHIELD_FALL[1]: it goes over into the
    room and lies face down, back up, on four points (the knob at its point, the boss and the two studs), with its
    point where it stood. The foot of this function stops the build if it does not touch the wall and the floor
    standing, cuts the wall or its skirt, or does not lie on those four points fallen.
    Four parts, all surfaces that are here already: metal, boards, wood (the battens) and print (the straps). No new
    surface, no new picture. The shape is this file's own; nothing is copied from a model."""
    lathe, tube, obox, ball = R['lathe'], R['tube'], R['obox'], R['ball']
    m, b, w, d = 'shield__metal', 'shield__boards', 'shield__wood', 'shield__print'
    L, (x0, y0) = SHIELD_LEAN, SHIELD_FOOT
    DV, DU, DN = (math.sin(L), math.cos(L), 0.0), AZ, (math.cos(L), -math.sin(L), 0.0)    # up the shield, across it, out of its back
    P = lambda u, v, n: (x0 + v * DV[0] + n * DN[0], y0 + v * DV[1] + n * DN[1], u)       # a point of the shield: across, up, out of the back
    FR = (-DN[0], -DN[1], 0.0)                                                             # out of its front
    LONG, RT = 1.35, 0.33
    V1 = LONG - RT                                                                         # the middle of the round head
    hw = lambda v: RT * (1.0 - (1.0 - v / V1) ** 1.6) if v < V1 else math.sqrt(max(RT * RT - (v - V1) ** 2, 0.0))    # half its width at a height
    # the body below the head: 28 strips across, iron in front (6 mm) and boards behind (14 mm); a strip is as wide as the
    # shield is at its middle, and the steps at its ends (9 mm at most) are inside the rim
    n_strips, v_lo = 28, 0.012
    hs = (V1 - v_lo) / n_strips / 2.0
    for i in range(n_strips):
        v = v_lo + (2 * i + 1) * hs
        obox(m, P(0.0, v, -0.007), DV, DU, DN, hs, hw(v), 0.003)
        obox(b, P(0.0, v, 0.003), DV, DU, DN, hs, hw(v), 0.007)
    # the round head: a disc of iron and one of boards, 1 mm inside the strips' faces where it runs down behind them;
    # the line where the strips end is under the band in front and under the batten behind
    lathe(m, P(0.0, V1, 0.0), DN, [(0.0, -0.009), (RT, -0.009), (RT, -0.004), (0.0, -0.004)], 24)
    lathe(b, P(0.0, V1, 0.0), DN, [(0.0, -0.004), (RT, -0.004), (RT, 0.009), (0.0, 0.009)], 24)
    # the rim: a rolled edge of iron all the way round, from the point up one side, over the head and down the other
    edge = [(hw(V1 * k / 14.0), V1 * k / 14.0) for k in range(15)] + [(RT * math.cos(math.pi * k / 20.0), V1 + RT * math.sin(math.pi * k / 20.0)) for k in range(1, 20)] \
        + [(-hw(V1 * k / 14.0), V1 * k / 14.0) for k in range(14, -1, -1)]
    for (u1, v1), (u2, v2) in zip(edge, edge[1:]):
        k = 0.004 / math.hypot(u2 - u1, v2 - v1)                                           # each length runs 4 mm into the next
        tube(m, P(u1 - k * (u2 - u1), v1 - k * (v2 - v1), 0.0), P(u2 + k * (u2 - u1), v2 + k * (v2 - v1), 0.0), 0.013, 6)
    ball(m, P(0.0, 0.0, 0.0), 0.018, 8, 4)                                                 # the knob at the point: what it stands on
    # the band across the head, the boss on it and a pointed stud at either end: the three stand equally far out of the face
    obox(m, P(0.0, V1, -0.012), DV, DU, DN, 0.026, RT - 0.022, 0.002)
    lathe(m, P(0.0, V1, -0.014), FR, [(0.085, -0.004), (0.085, 0.004), (0.064, 0.007), (0.059, 0.021), (0.046, 0.034), (0.026, 0.043), (0.0, 0.046)], 12)
    for s in (-1, 1):
        lathe(m, P(s * 0.245, V1, -0.014), FR, [(0.024, 0.0), (0.022, 0.016), (0.013, 0.036), (0.0, 0.046)], 8)
    # the band down the middle, below the boss and above it, and its rivets
    obox(m, P(0.0, 0.52, -0.012), DV, DU, DN, 0.42, 0.020, 0.002)
    obox(m, P(0.0, V1 + 0.195, -0.012), DV, DU, DN, 0.115, 0.020, 0.002)
    for v in (0.16, 0.30, 0.44, 0.58, 0.72, 0.86, V1 + 0.13, V1 + 0.26):
        _stud(R, m, P(0.0, v, -0.014), FR, 0.007)
    for s in (-1, 1):                                                                      # the rivets of the band across
        for u in (0.115, 0.175):
            _stud(R, m, P(s * u, V1, -0.014), FR, 0.006)
    # the pins inside the rim: up both sides and round the head
    for k in range(3, 14):
        v = V1 * k / 14.0
        for s in (-1, 1):
            _stud(R, m, P(s * (hw(v) - 0.038), v, -0.010), FR, 0.006)
    for k in range(1, 10):
        t = math.pi * k / 10.0
        _stud(R, m, P((RT - 0.038) * math.cos(t), V1 + (RT - 0.038) * math.sin(t), -0.009), FR, 0.006)
    # the back: two battens across the boards, a strap for the arm and one for the hand
    obox(w, P(0.0, V1, 0.018), DV, DU, DN, 0.030, RT - 0.030, 0.008)
    obox(w, P(0.0, 0.46, 0.018), DV, DU, DN, 0.030, hw(0.46) - 0.030, 0.008)
    for uc, hu, rise in ((-0.115, 0.062, 0.042), (0.125, 0.048, 0.034)):
        obox(d, P(uc, 0.80, 0.010 + rise), DV, DU, DN, 0.020, hu, 0.002)
        for s in (-1, 1):
            obox(d, P(uc + s * hu, 0.80, 0.010 + rise / 2.0), DV, DU, DN, 0.020, 0.002, rise / 2.0 + 0.002)
    _shield_fits(R)


def _shield_fits(R):
    """Stops the build unless the shield stands and lies as its notes say, measured on the points that were built and
    with the game's own turns (src/world/copies.js: a copy is turned about y by its place's turn, then about its own
    depth z by the tip; src/game/things.js: fallen, it is tipped and lifted)."""
    every = [q for p in R['S'].parts.values() for q in p['v']]
    pl = [q for q in _stand('clang') if q['code'] in _SHIELD][0]
    wall = min(q[1] for r in MAP['rooms'] if r['id'] == pl['room'] for q in r['rects']) + MAP['wall']       # the face of the room's north wall
    c, s = math.cos(math.radians(pl['rot'])), math.sin(math.radians(pl['rot']))
    off = [(pl['z'] - q[0] * s + q[2] * c - wall, q[1]) for q in every]                 # how far each point is out of the wall's face, and how high
    near = min(off)
    low = min(every, key=lambda q: q[1])
    if not 0.0 <= near[0] <= 0.001 or near[1] <= SHIELD_SKIRT[-1][0] + 0.05:
        raise SystemExit('loose.py: the shield does not lie against the wall above its skirt: nearest %.5f m out at %.4f m up' % near)
    if any(g < [o for h, o in SHIELD_SKIRT if y <= h][0] for g, y in off if y <= SHIELD_SKIRT[-1][0]):
        raise SystemExit('loose.py: the shield cuts the wall\'s skirt')
    if abs(low[1]) > 5e-5 or abs(low[0]) > 5e-5 or abs(low[2]) > 0.002 or pl['y'] != 0.0:
        raise SystemExit('loose.py: the shield\'s lowest point is not its foot point on the floor: %r' % (low,))
    T, H = SHIELD_FALL
    lie = [(q[0] * math.sin(T) + q[1] * math.cos(T) + H, q[0] * math.cos(T) - q[1] * math.sin(T), q[2]) for q in every]       # fallen: how high, how far along, how far across
    on = [q for q in lie if q[0] < 0.0005]                                              # what lies on the floor
    if min(lie)[0] < -0.0001 or not (any(abs(q[1]) < 0.05 for q in on) and any(q[1] < -0.9 and q[2] < -0.2 for q in on)
                                     and any(q[1] < -0.9 and q[2] > 0.2 for q in on) and any(q[1] < -0.9 and abs(q[2]) < 0.05 for q in on)):
        raise SystemExit('loose.py: the fallen shield does not lie on its point, its boss and its two studs: lowest %.5f m, on the floor %r'
                         % (min(lie)[0], sorted({(round(q[1], 2), round(q[2], 2)) for q in on})))


RACK_SIDE = 0.16           # half the depth of the rack of halberds: its feet and its two top arms reach this far on both sides
RACK_TURN = 273.0          # how the rack stands (degrees, as a place's rot): its row east and west, and it falls to the north
RACK_REACH = 0.40          # standing, all of it is within this of its foot point (the night's 0.45 m less a guard and a margin)
RACK_SOUTH = 0.35          # standing and fallen, nothing of it is farther south (+z) of its foot point than this (z 24.65)
RACK_WOOD = 1.10           # no wood of the stand is above this (asked: 1.11 or less); above it stand the shafts alone
RACK_BARE = 1.36           # and no steel is below this: between the two there is nothing but the three thin shafts
RACK_HEFT = {'rack__wood': 700.0, 'halberds__turned': 700.0, 'halberds__metal': 7850.0}     # kilograms a cubic metre: oak, ash, steel


def rack(R):
    """A ROUGH shape, alternate C (request R642; the lead's mails of Dec 23, 3:05, 3:11 and 3:20 PM): the rack of
    halberds of the Armour hall (N15), which stood there as a pail. A kind of its own with that one place; it is not
    thrown.
    A museum's free-standing rack, small and LOW: 0.64 m long and 0.32 m deep, with three long halberds standing in
    it in a row. At either end a trestle (a foot on the floor, a post, an arm across its top, as long as the foot),
    the arm's top at RACK_WOOD; between the feet a stout beam on the floor that the butts stand on; and two thin
    rails between the posts at 0.98 m that hold the shafts between them. No wood is above RACK_WOOD and no steel
    below RACK_BARE: where a hand or a torch is carried there is nothing of it but the three thin shafts.
    A halberd is 2.12 m, the middle one 2.22 m: a dark turned shaft, an iron sleeve under the head, an axe blade
    that widens to its edge, a hook behind it and a long spike on top; the heads are turned half way between the
    row and the front (the edges toward -x and -z), each clear of the next shaft and the next head. The shafts, the
    heads and the feet are those of alternate B. The row runs along z.
    It is slender, on purpose: posts, rails and shafts, no panel and nothing shut, so that it hides nobody, and all
    of it, the blades too, is inside the feet's own footprint and within RACK_REACH of its foot point.
    It is TURNED by RACK_TURN, not by the turn the pail had from its code (345): the row then runs east and west,
    it reaches no farther south than RACK_SOUTH, where the night's miss passes, and it falls to the north, between
    the horse and the suit of armour.
    Standing, the two feet and the beam lie on the floor. Fallen, the night turns a copy a quarter turn about its
    own depth z and lifts it by half its width (src/game/things.js): the rack then lies on its face, on the -x ends
    of its two feet and of its two top arms, four points, the blades 6 cm clear of the floor, and its foot where it
    stood. Its weight lies between those points: the beam is stout so that it does, reckoned with every piece solid
    as it is built (the sleeves too, which makes the heads heavier than a real head). The foot of this function
    stops the build if it does not stand and lie so, if its weight is not between its four points, if wood or steel
    is where the shafts alone should be, if standing or fallen it reaches a piece of the map's furniture or a wall,
    or if it is outside its reach or too far south.
    Three parts, all surfaces that are here already: wood (the stand), turned (the shafts) and metal (the heads). No
    new surface, no new picture. The shape is this file's own; nothing is copied from a model."""
    lathe, tube, obox = R['lathe'], R['tube'], R['obox']
    k, t, m = 'rack__wood', 'halberds__turned', 'halberds__metal'
    s, ze, top = RACK_SIDE, 0.295, RACK_WOOD                               # half the depth; where the two trestles stand along the row; the top of the wood
    BL = (math.sqrt(0.5), 0.0, math.sqrt(0.5))                             # the way a head's plates run: the edge at its far end the other way (-x, -z)
    heft = []                                                              # (kilograms, how far up its middle is) of every piece, solid as built

    def block(mat, c, ax, az, hx, hy, hz):
        obox(mat, c, ax, AY, az, hx, hy, hz)
        heft.append((RACK_HEFT[mat] * 8.0 * hx * hy * hz, c[1]))

    def rod(mat, y0, y1, z, r):
        tube(mat, (0.0, y0, z), (0.0, y1, z), r, 8)
        heft.append((RACK_HEFT[mat] * 4.0 * math.sin(math.pi / 4.0) * r * r * (y1 - y0), 0.5 * (y0 + y1)))

    for sz in (-1, 1):
        block(k, (0.0, 0.03, sz * ze), AX, AZ, s, 0.03, 0.025)             # the foot
        block(k, (0.0, 0.5 * (top + 0.01), sz * ze), AX, AZ, 0.022, 0.5 * (top - 0.11), 0.022)     # the post, from the foot (0.06) to under the arm
        block(k, (0.0, top - 0.025, sz * ze), AX, AZ, s, 0.025, 0.025)     # the arm across its top
    block(k, (0.0, 0.07, 0.0), AX, AZ, 0.075, 0.07, ze - 0.025)            # the stout beam between the feet that the butts stand on
    for sx in (-1, 1):
        block(k, (sx * 0.034, 0.98, 0.0), AX, AZ, 0.014, 0.018, ze - 0.022)        # the two rails that hold the shafts between them
    spike = [(0.020, 0.0), (0.014, 0.02), (0.009, 0.06), (0.0, 0.22)]
    for z, up in ((-0.18, 0.0), (0.0, 0.10), (0.18, 0.0)):                 # the middle one is 10 cm longer
        rod(t, 0.14, 1.70 + up, z, 0.016)                                  # the shaft, its butt on the beam
        rod(m, 1.66 + up, 1.90 + up, z, 0.020)                             # the iron sleeve under the head
        lathe(m, (0.0, 1.90 + up, z), AY, spike, 6)                        # the spike on top
        for (r0, h0), (r1, h1) in zip(spike, spike[1:]):                   # its heft, cone by cone
            q = r0 * r0 + r0 * r1 + r1 * r1
            heft.append((RACK_HEFT[m] * 3.0 * math.sin(math.pi / 3.0) * (h1 - h0) * q / 3.0,
                         1.90 + up + h0 + (h1 - h0) * (r0 * r0 + 2.0 * r0 * r1 + 3.0 * r1 * r1) / (4.0 * q)))
        # the axe blade, widening to its edge in three steps, and the hook behind it: thin plates, turned half way between
        # the row and the front, so that they are seen as blades from in front of the rack and from its end
        for d, hd, y, hy in ((-0.040, 0.022, 1.800, 0.035), (-0.082, 0.020, 1.800, 0.070), (-0.120, 0.018, 1.800, 0.105), (0.040, 0.022, 1.815, 0.020), (0.074, 0.012, 1.795, 0.034)):
            block(m, (d * BL[0], y + up, z + d * BL[2]), BL, (-BL[2], 0.0, BL[0]), hd, hy, 0.003)
    _rack_fits(R, heft)


def _rack_fits(R, heft):
    """Stops the build unless the rack stands and lies as its notes say, measured on the points that were built and with
    the game's own turns (src/world/copies.js: a copy is turned about y by its place's turn, then about its own depth
    z; src/game/things.js: fallen, a quarter turn and half its width up)."""
    parts = R['S'].parts
    every = [q for p in parts.values() for q in p['v']]
    pl = [dict(q, rot=RACK_TURN) for q in _stand('clang') if q['code'] in _RACK][0]
    lo, hi = [min(q[i] for q in every) for i in range(3)], [max(q[i] for q in every) for i in range(3)]
    corners = lambda pts: {(q[0] > 0, q[2] > 0) for q in pts}
    if abs(lo[1]) > 5e-5 or pl['y'] != 0.0 or abs(lo[0] + RACK_SIDE) > 5e-5 or abs(hi[0] - RACK_SIDE) > 5e-5 \
            or len(corners([q for q in every if q[1] < 0.0005 and abs(q[0]) > 0.15])) != 4:
        raise SystemExit('loose.py: the rack of halberds does not stand on its two feet on the floor: its box is %r, %r' % (lo, hi))
    # the stand is low: no wood above RACK_WOOD, no steel below RACK_BARE, and between them no point but the shafts' own run
    of = lambda end: [q for n, p in parts.items() if n.endswith(end) for q in p['v']]
    wood, steel = max(q[1] for q in of('wood')), min(q[1] for q in of('metal'))
    if wood > RACK_WOOD + 5e-5 or steel < RACK_BARE - 5e-5 or [q for q in of('turned') if RACK_WOOD < q[1] < RACK_BARE] \
            or max(math.hypot(q[0], q[2] - z) for z in (-0.18, 0.0, 0.18) for q in of('turned') if abs(q[2] - z) < 0.05) > 0.0165:
        raise SystemExit('loose.py: the rack of halberds has wood up to %.4f m (over %.2f) or steel from %.4f m (under %.2f), or a shaft is thick' % (wood, RACK_WOOD, steel, RACK_BARE))
    side = max(-lo[0], hi[0])                                              # as the night reckons it
    on = [q for q in every if q[0] + side < 0.0005]                        # fallen: what lies on the floor
    if not ({q[2] > 0 for q in on if q[1] < 0.1} == {q[2] > 0 for q in on if q[1] > RACK_WOOD - 0.06} == {True, False}) \
            or [q for q in on if 0.1 <= q[1] <= RACK_WOOD - 0.06] or min(q[0] + side for q in every if q not in on) < 0.05:
        raise SystemExit('loose.py: the fallen rack of halberds does not lie on its two feet and its two arms alone')
    # fallen, its weight is between the feet's ends and the arms' ends, 5 cm or more inside both, every piece solid as built
    mid = sum(kg * y for kg, y in heft) / sum(kg for kg, y in heft)
    if not 0.06 + 0.05 <= mid <= RACK_WOOD - 0.05 - 0.05:
        raise SystemExit('loose.py: the weight of the fallen rack of halberds is %.4f m along it, not between its feet and its arms' % mid)
    print('RACK %.3f kg in all, its middle %.4f m up; wood up to %.4f m, steel from %.4f m' % (sum(kg for kg, y in heft), mid, wood, steel))
    # where it is in the room, standing and fallen, against the map's furniture and the room's own walls
    c, s = math.cos(math.radians(pl['rot'])), math.sin(math.radians(pl['rot']))
    room = [r for r in MAP['rooms'] if r['id'] == pl['room']][0]['rects'][0]
    for name, pts in (('standing', every), ('fallen', [(-q[1], q[0] + side, q[2]) for q in every])):
        for x, y, z in pts:
            wx, wz = pl['x'] + x * c + z * s, pl['z'] - x * s + z * c
            if not (room[0] + MAP['wall'] + 0.3 < wx < room[2] - MAP['wall'] - 0.3 and room[1] + MAP['wall'] + 0.3 < wz < room[3] - MAP['wall'] - 0.3):
                raise SystemExit('loose.py: the rack of halberds, %s, is within 0.3 m of a wall' % name)
            if name == 'standing' and math.hypot(x, z) > RACK_REACH:
                raise SystemExit('loose.py: the rack of halberds reaches %.4f m from its foot point, over %.2f' % (math.hypot(x, z), RACK_REACH))
            if wz - pl['z'] > RACK_SOUTH:
                raise SystemExit('loose.py: the rack of halberds, %s, reaches %.4f m south of its foot point, over %.2f' % (name, wz - pl['z'], RACK_SOUTH))
            for f in MAP['furn']:
                near = max(f['x0'] - wx, 0.0, wx - f['x1'], f['y0'] - wz, wz - f['y1']) if f['shape'] == 'rect' else math.hypot(wx - f['cx'], wz - f['cy']) - f['r']
                if near < 0.15 and y < f['h']:
                    raise SystemExit('loose.py: the rack of halberds, %s, is within 0.15 m of %s' % (name, f['id']))


def leaf(R):
    """One leaf of a pair of fire doors, 0.675 m wide, 2.10 m high and 4.4 cm thick, the same on both faces: a frame
    of dark steel (two stiles of 8 cm, a head rail of 10 cm, a foot rail of 14 cm) round one sheet of glass that
    reaches from 0.14 m above the floor to 2.00 m (the Listener is 1.0 m tall and runs on the floor), and an upright
    pull bar on each face at the free edge. The hinge line is the upright through (0, 0); the leaf runs along +x.
    Two surfaces: the frame casts a shadow; the glass does not.
    Its width is LEAF: 2.5 cm less than half the opening, because the hinge line stands that far inside the jamb
    (see _hang), so that a leaf standing square in the opening does not lie half in the jamb."""
    S, tube = R['S'], R['tube']
    f, t, w = 'frame__metal', 0.022, LEAF
    S.box(f, 0.00, 0.0, -t, 0.08, 2.10, t)                      # the hinge stile
    S.box(f, w - 0.08, 0.0, -t, w, 2.10, t)                     # the meeting stile
    S.box(f, 0.08, 0.00, -t, w - 0.08, 0.14, t, skip='xX')      # the foot rail
    S.box(f, 0.08, 2.00, -t, w - 0.08, 2.10, t, skip='xX')      # the head rail
    for s in (1, -1):                                           # a pull bar on each face
        z = s * (t + 0.035)
        tube(f, (w - 0.04, 0.86, z), (w - 0.04, 1.26, z), 0.011, 8, 'ab')
        for y in (0.90, 1.22):
            tube(f, (w - 0.04, y, s * t), (w - 0.04, y, z), 0.008, 6, '')
    # the glass: two faces back to back, 6 mm apart, each seen from its own side only
    S.box('pane__glass', 0.08, 0.14, -0.003, w - 0.08, 2.00, 0.003, skip='xXyY')


def _top(x, z):
    """How high the map's furniture stands at a point (0: the floor), as the night's rules reckon it."""
    h = 0.0
    for f in MAP['furn']:
        on = (f['x0'] <= x <= f['x1'] and f['y0'] <= z <= f['y1']) if f['shape'] == 'rect' else math.hypot(x - f['cx'], z - f['cy']) <= f['r']
        if on:
            h = max(h, f['h'])
    return h


# N18 (the mop bucket and the wet-floor sign) and N19 (the plaster bust on its pedestal) have shapes of their own in
# the court's file; the two lures have a shape of their own below (_one), and the two that go off by themselves are
# shaped in their rooms' files. None of them has a kind here.
_OWN = ('N18', 'N19')


def _stand(kind):
    """A kind stands where the map has a noise maker of that kind: on what the map says it stands on (`on`), else on
    the furniture under it, else on the floor. Its turn is a fixed number from its code, so no two stand alike."""
    out = []
    for n in MAP['noise']:
        if n['kind'] == kind and n['code'] not in _OWN:
            num = int(n['code'][1:])
            out.append({'code': n['code'], 'room': n['room'], 'x': n['x'], 'z': n['y'], 'y': round(n.get('on', _top(n['x'], n['y'])), 4), 'rot': float(num * 47 % 360)})
    return out


# A TRIAL (request R596; mail 1071): the things of the kind shatter that are the mugs, a kind of their own, and no jar.
# The mugs stand where the jar stood, turned as it was. Since R598 (mail 1073) what is left when they break is their
# own as well (mugs_broken below): shatter_broken leaves out the places of _MUGS, so 'N31/broken' is the mugs' debris.
_MUGS = ('N31',)

# A ROUGH shape (R629 and R630; mail 1098): the thing of the kind clang that is the gauntlet, a kind of its own, and no
# pail. It stands where the pail stood, turned as it was.
_GAUNTLET = ('N16',)

# A ROUGH shape (R636; mails 1101 and 11:13 of Dec 23): the thing of the kind clang that is the shield, a kind of its own,
# and no pail. It stands where the pail stood, turned as it was, and leans on the wall there.
_SHIELD = ('N17',)

# A ROUGH shape, alternate C (R642; mails of Dec 23, 3:05, 3:11 and 3:20 PM): the thing of the kind clang that is the rack of
# halberds, a kind of its own, and no pail. It stands where the pail stood, on the same foot point, turned by RACK_TURN.
_RACK = ('N15',)


def _one(code, rot):
    """The one place of a thing that is one of a kind: where the map has that noise maker, on what it stands on."""
    n = next(q for q in MAP['noise'] if q['code'] == code)
    return [{'code': code, 'room': n['room'], 'x': n['x'], 'z': n['y'], 'y': round(n.get('on', _top(n['x'], n['y'])), 4), 'rot': float(rot)}]


# The eight fire doors (ruled Dec 14, mail 208, from the night builder's table): a pair of leaves at each, one at each
# jamb. All eight stand in walls that run east to west and open toward the south: D1 to D5 into the Service corridor,
# D10 into the Armour hall, D11 into the Great Hall, D12 into Antiquities.
# Where the hinge line stands (ruled Dec 14, mail 213: no leaf is drawn through the skirting or the casing, open, shut
# or on its way). The shared builder's skirting stands 8.5 cm out of the wall's face and its door casing 7.4 cm, and
# the leaf is 2.2 cm thick either side of its hinge line. So the hinge line stands HINGE m out from the face of the
# wall on the side the leaf opens to (the wall's faces are MAP['wall'] either side of its line): a leaf lying flat at
# 180 degrees clears the skirting by 8 mm, and a shut leaf stands in front of the casing, not in the opening. And it
# stands INSET m inside the jamb, so that a leaf standing square to the wall on either side lies 3 mm clear of the
# jamb and not half inside it; the leaf is narrower by as much (LEAF), and the two of a pair meet in the middle.
# `rot` is the leaf shut. `swing` is the way round the upright that opens it to the south: the west leaf turns
# clockwise seen from above (-1), the east leaf anticlockwise (1).
_FIRE = {'D1': 'corridor', 'D2': 'corridor', 'D3': 'corridor', 'D4': 'corridor', 'D5': 'corridor', 'D10': 'armour', 'D11': 'hall', 'D12': 'antiq'}
HINGE = 0.115
INSET = 0.025
LEAF = round(0.7 - INSET, 4)


def _hang():
    out = []
    for d in MAP['doors']:
        if d['code'] in _FIRE:
            if d['wall'] != 'h' or abs(d['w'] - 1.4) > 1e-9:
                raise SystemExit('loose.py: the fire door %s is no door of 1.4 m in a wall that runs east to west' % d['code'])
            z = round(d['y'] + MAP['wall'] + HINGE, 4)
            out.append({'code': d['code'], 'room': _FIRE[d['code']], 'x': round(d['x'] - d['w'] / 2 + INSET, 4), 'z': z, 'rot': 0.0, 'swing': -1})
            out.append({'code': d['code'], 'room': _FIRE[d['code']], 'x': round(d['x'] + d['w'] / 2 - INSET, 4), 'z': z, 'rot': 180.0, 'swing': 1})
    if len(out) != 2 * len(_FIRE):
        raise SystemExit('loose.py: the map does not have all of the fire doors %s' % ', '.join(_FIRE))
    return out


LOOSE = [
    {'name': 'clatter', 'make': clatter, 'copies': True, 'place': _stand('clatter')},
    {'name': 'shatter', 'make': shatter, 'copies': True, 'place': [pl for pl in _stand('shatter') if pl['code'] not in _MUGS]},
    {'name': 'clang', 'make': clang, 'copies': True, 'place': [pl for pl in _stand('clang') if pl['code'] not in _GAUNTLET + _SHIELD + _RACK]},
    {'name': 'leaf', 'make': leaf, 'copies': True, 'foot': 'hinge', 'place': _hang()},
    # the two lures, each a body by name; both stand against a north wall with their front to the room (+z)
    {'name': 'radio', 'make': radio, 'place': _one('N8', 0.0)},
    {'name': 'bell', 'make': bell, 'place': _one('N27', 0.0)},
    # the guard's flashlight (R303 a), in the hand: one copy under the code 'torch', so that it is lit by the air of
    # the room it is carried through, as every copy is (src/world/copies.js). Its place here is where the map starts the
    # player; it is left out until a hand shows it
    {'name': 'torch', 'make': torch, 'copies': True, 'place': [{'code': 'torch', 'room': MAP['start']['room'], 'x': MAP['start']['x'], 'z': MAP['start']['y'], 'rot': 0.0}]},
    # what is left of a thing that shatters (R303 b), a copy for each place a jar stands, under '<code>/broken': a code
    # of its own, so that the jar's code speaks to the jar alone (src/world/copies.js). The night puts it where the thing
    # broke; its place here is where the jar stands
    {'name': 'shatter_broken', 'make': shatter_broken, 'copies': True, 'place': [dict(pl, code=pl['code'] + '/broken') for pl in _stand('shatter') if pl['code'] not in _MUGS]},
    # what is left of the court's plaster bust (R303 b): one copy under 'N19/broken', at the foot point of its pedestal
    # and turned as the pedestal is (pipeline/blender/room.py, LOOSE, bust_pedestal). The court's own bodies stay in
    # the court's list; this is here because it is drawn as a copy and shown by its code, as the jar's shards are
    {'name': 'bust_broken', 'make': bust_broken, 'copies': True, 'place': [{'code': 'N19/broken', 'room': 'sculpture', 'x': 18.4, 'z': 34.8, 'y': 0.0, 'rot': -90.0}]},
    # A TRIAL (R596; mail 1071): the mugs, a kind of its own with one place. It comes after every shape that was here
    # before the trial, so that each of those keeps its number, and with it its file byte for byte (a shape's place on
    # the scan comes from its number); and it comes before its own debris, added after it by R598, so that the mugs keep
    # the number they had as the last of the list
    {'name': 'mugs', 'make': mugs, 'copies': True, 'place': [pl for pl in _stand('shatter') if pl['code'] in _MUGS]},
    # A TRIAL (R598; mail 1073): what is left of the mugs, under '<code>/broken' as the jar's shards are; after the mugs,
    # so that every shape above keeps its number
    {'name': 'mugs_broken', 'make': mugs_broken, 'copies': True, 'place': [dict(pl, code=pl['code'] + '/broken') for pl in _stand('shatter') if pl['code'] in _MUGS]},
    # A ROUGH shape (R629 and R630; mail 1098): the gauntlet, a kind of its own with one place. Last of the list, so that
    # every shape above keeps its number, and with it its file byte for byte
    {'name': 'gauntlet', 'make': gauntlet, 'copies': True, 'place': [pl for pl in _stand('clang') if pl['code'] in _GAUNTLET]},
    # A ROUGH shape (R636; mails 1101 and 11:13 of Dec 23): the shield, a kind of its own with one place. Last of the
    # list, so that every shape above keeps its number, and with it its file byte for byte
    {'name': 'shield', 'make': shield, 'copies': True, 'place': [pl for pl in _stand('clang') if pl['code'] in _SHIELD]},
    # A ROUGH shape, alternate C (R642; mails of Dec 23, 3:05, 3:11 and 3:20 PM): the rack of halberds, a kind of its own with
    # one place, turned by RACK_TURN. Last of the list, so that every shape above keeps its number, and with it its file
    {'name': 'rack', 'make': rack, 'copies': True, 'place': [dict(pl, rot=RACK_TURN) for pl in _stand('clang') if pl['code'] in _RACK]},
]

# one owner a code (R596): a thing stands in one kind only, and what is left of it in one kind only. A door's two
# leaves share their door's code, so the leaf is left out of the count.
_codes = [pl['code'] for e in LOOSE if e['name'] != 'leaf' for pl in e['place']]
if len(_codes) != len(set(_codes)) or sorted(pl['code'] for e in LOOSE if e['name'] in ('shatter', 'mugs') for pl in e['place']) != sorted(pl['code'] for pl in _stand('shatter')) \
        or [pl['code'] for e in LOOSE if e['name'] == 'mugs' for pl in e['place']] != list(_MUGS) \
        or [pl['code'] for e in LOOSE if e['name'] == 'mugs_broken' for pl in e['place']] != [q + '/broken' for q in _MUGS] \
        or sorted(pl['code'] for e in LOOSE if e['name'] in ('shatter_broken', 'mugs_broken') for pl in e['place']) != sorted(pl['code'] + '/broken' for pl in _stand('shatter')):
    raise SystemExit('loose.py: a code stands in two kinds, or the jar and the mugs do not share out the things that shatter')
if sorted(pl['code'] for e in LOOSE if e['name'] in ('clang', 'gauntlet', 'shield', 'rack') for pl in e['place']) != sorted(pl['code'] for pl in _stand('clang')) \
        or [pl['code'] for e in LOOSE if e['name'] == 'gauntlet' for pl in e['place']] != list(_GAUNTLET) \
        or [pl['code'] for e in LOOSE if e['name'] == 'shield' for pl in e['place']] != list(_SHIELD) \
        or [pl['code'] for e in LOOSE if e['name'] == 'rack' for pl in e['place']] != list(_RACK):
    raise SystemExit('loose.py: the pail, the gauntlet, the shield and the rack do not share out the things that clang')
