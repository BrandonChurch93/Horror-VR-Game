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
    {'name': 'clang', 'make': clang, 'copies': True, 'place': _stand('clang')},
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
]

# one owner a code (R596): a thing stands in one kind only, and what is left of it in one kind only. A door's two
# leaves share their door's code, so the leaf is left out of the count.
_codes = [pl['code'] for e in LOOSE if e['name'] != 'leaf' for pl in e['place']]
if len(_codes) != len(set(_codes)) or sorted(pl['code'] for e in LOOSE if e['name'] in ('shatter', 'mugs') for pl in e['place']) != sorted(pl['code'] for pl in _stand('shatter')) \
        or [pl['code'] for e in LOOSE if e['name'] == 'mugs' for pl in e['place']] != list(_MUGS) \
        or [pl['code'] for e in LOOSE if e['name'] == 'mugs_broken' for pl in e['place']] != [q + '/broken' for q in _MUGS] \
        or sorted(pl['code'] for e in LOOSE if e['name'] in ('shatter_broken', 'mugs_broken') for pl in e['place']) != sorted(pl['code'] + '/broken' for pl in _stand('shatter')):
    raise SystemExit('loose.py: a code stands in two kinds, or the jar and the mugs do not share out the things that shatter')
