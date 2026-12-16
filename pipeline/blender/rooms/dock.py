# The loading dock, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# A service room: bare walls with a skirting and nothing else, a concrete floor, crates of boards, a van.
# Every piece of the map's furniture here is this file's own (OWN_FURNITURE), each a plain shape in a part the room
# has, inside the map's outline and height of the piece, so none costs a draw call (the lead's order of Dec 13,
# 7:13 AM MT). The rule of Dec 13, 7:25 AM MT for a piece that stops sight over its whole outline in data/sight.u8:
# every straight line through its outline below 1.75 m meets a face. A closed block does that, and so does a box
# with one side open and the others closed.
# - The delivery van (hiding spot H2; the lead's ruling R231 of Dec 13, 7:42 AM MT: always there, on its wheels, the
#   space under it kept). Its nose is east. From the sill (0.5 m) up it is closed to its outline: a box body 2.3 m
#   high, a cab 2.0 m high, the windscreen and the cab's side windows sunk 3 cm into the faces (painted metal, no
#   glass). Under the sill it stands on four wheels, each in its arch. The space under it is real and is open at the
#   nose and, on both long sides, between the wheels (the lead's ruling R266 a of Dec 13, 3:27 PM MT; the map's word
#   for the hiding spot's view is "feet, between the wheels"). A wall 0.3 m in from the outline is kept only behind
#   each wheel and under the tail; at the four corners a block of the body reaches the floor. So sight passes under
#   the van below its sill: those lines are the van's own by that ruling, and no line may pass at the sill's height
#   or higher. Nothing stands on stilts. Painted metal.
# - The tallest crate (the lead's ruling 3 of Dec 13, 7:25 AM MT): walls of boards 7 cm thick with corner posts and
#   rails, a lid, open on its south side (the Lamplighter wakes south of it) and empty.
# - The crate with a loose side (hiding spot H1) and the 2.0 m crate: closed to their outlines, with corner posts,
#   rails and the boards sunk 2 cm between them. The loose side is not shown (it moves: later).
# These do not stop sight in data/sight.u8 and are shaped freely:
# - Two lower crates, made the same way, each with a lid sunk inside its rim.
# - The pallet stack: six pallets, each a deck on three bearers on three foot boards; the top one's deck is seven
#   boards with gaps.
# - The packing bench: a top, four legs, a low shelf.
# Not on the map: the shade and stem of the hung night light and the hood round the night light over the packing
# bench (LAMPS below), in the room's metal.
# - The roller door alarm of fault J5 (the lead's ruling R191: the room draws what never changes, in rough form and
#   joined into a part it has; what moves, lights or changes with the night stays the game's): on the west wall the
#   hoist's button station, a conduit up to the siren, and the bracket whose round base stands under the game's
#   beacon light. In the room's metal (alarm below). The station stood over the game's fault box (1.50 to 1.86 m)
#   until Dec 14; the record lists J5, so the night leaves that box out, and the station now stands where the box
#   stood (1.14 to 1.50 m), with the button the hand holds 1.25 m up, the height of the map's point of the fault.
#   It has two buttons: the upper one (door up) is the room's and does not move; under the lower one (door down)
#   the room has only the low round seat it comes out of.
# - The hoist button of fault J5 (request R300, the lead's mail 300 of Dec 14, 2026: the moving part of a fault for
#   good, in the form of the trial J1 of the plant room). It is a loose shape (README, LOOSE and OWN_THINGS): a
#   model of its own, public/props/hoist_button.glb, built by --room dock --props 1, which the game holds as the body
#   hoist_button@J5 and which starts left out. It is no part of the room's file and of no bake, and it has no lamp
#   and no glow. Its own space: its origin lies on the line it slides along, which is its own z, at the face of the
#   station; y is up; z is out of the wall. Its place turns it +90 degrees about the upright, so that its z points
#   east into the room. It is built OUT, as it stands while the fault is on: a stem and a round head 4 cm across
#   whose face is 2.8 cm before the station's face. Pressed home it has slid 5 mm along its own z toward the wall
#   (a push button's true way); the head then stops 3 mm short of its seat.
# - The beacon's dome (the lead's rulings of Dec 14, mails 211 and 217; README, LOOSE and OWN_THINGS): the one thing
#   of this file that the night shows. It is no part of the room's file and of no bake: a loose shape, a model of its
#   own (public/props/beacon_dome.glb, built by --room dock --props 1), which the game holds as the body
#   beacon_dome@J5 and which starts left out. A turned lens 9.6 cm across and 15 cm high, closed, on a low collar,
#   standing on the top of the bracket's base (2.52 m up), so that the game's beacon light (2.6 m up, src/game/
#   things.js) is inside it, 8 cm over its foot. It has no light of its own: the fault's light is the night's.
#   Its surface is `signyellow` of data/materials.json "props", the one amber surface there is; no surface is new.
# All of them are rough.
ROUGH = True
MOULDINGS = ('skirting',)
SURFACES = {'wood': 'boards'}
# One small night light over the door a creature comes in by (README, Lamps), and a second over the door to the
# storage room, D6 (the lead's ruling R263 of Dec 13, 3:27 PM MT; README, Lamps: a second only by the lead's ruling):
# the room has no window, and the crate with a loose side (hiding spot H1) looks south along the east wall with the
# first light 10 m off, so its view with the flashlight off was all but black. The second light's pool lies on the
# floor at D6, 4 m in front of the crate and behind what stands east of the van's nose. It hangs where the builder
# hangs a night light over that door (11.69, 5.0), but 0.5 m higher, at 3.5 m: the same ruling asks that 6 in 100 of
# that view be brighter than 16 of 255 on both Play settings, and over the door's head (3.0 m) it gave 5.6 on the
# Quest setting. A lamp's strength is set by what it gives the floor straight under it (the config's, not this
# file's), so a higher one throws a wider pool: 6.6 and 8.1 in 100 at 3.5 m (MEASURED Dec 13 on the build machine).
# A third, hung over the lane south of the van (the lead's request of Dec 13, 7:38 PM MT, the third and last try for
# the view from under the van, hiding spot H2: with the flashlight off 5 in 100 of that view brighter than 16 of 255
# on both Play settings; the source the room's, cold, a pool and never an even light). MEASURED Dec 13 on the build
# machine, Quest and desktop, of that view in 100: as it was 1.50 and 1.08. No light on a wall reaches it: the walls
# are 3.7 m or more from the van's flanks, 23 in 100 of the picture is the floor under the van, where a light of the
# config's strength reaches a rim only, and under 8 is floor outside it; the light over D1 raised to 3.5 m gave 2.35
# and 1.45, at 4.0 m 3.42 and 1.96. So the light hangs where that view looks, 1.3 m south of the van's flank and
# 3.4 m up. The builder gives a light this far from a wall no fitting and it is then a bare point: bare, it gave 9.21
# and 8.08 but lit the walls and the ceiling, and the view from the crate (H1) rose from 6.6 and 8.0 to 54 and 42 in
# 100. So this file makes its fitting (hung_light below): a square shade open downward, whose mouth hangs 0.12 m
# under the light and cuts it off 60 degrees from straight down at the sides, on a stem from the ceiling. With it:
# 8.06 and 6.55 from under the van, 12.1 and 13.1 from the crate. A mouth 0.17 m under the light gave 7.58 and 5.91.
HUNG = (5.2, 3.4, 7.3)             # the hung light itself (x, height, z)
SHADE = (0.09, 0.09, 0.21, 0.12)   # its shade: half its width at the top, how far its top stands over the light, half its width at the mouth, how far the mouth hangs under the light (metres)
CEIL = 4.5                         # the room's ceiling, the map's `ceil` (data/map.json)
# A fourth, over the packing bench (the lead's mail 449 of Dec 15, 2026, piece 449-1: the Statue's stand-in 6 m south
# of the crate with a loose side, hiding spot H1, could not be made out from inside with the flashlight off; the cure
# a light with a reason in the room, dark first, no even fill). The stand-in is all but black, and what stood behind
# it was the dark south wall over the bench. MEASURED Dec 15 on the build machine, Quest setting, the checker's own
# row (12 squares of 4 by 4 pixels or more that differ by more than 12 of 255, by 16 or more in the mean): 4 squares
# by 22.7 as it was. The builder's night light on the south wall over the middle of the bench, 2.4 m up, lights the
# wall under it from 1.8 m down and the bench's top: 92 squares by 46.6. Bare, its pool lies on the floor north of the
# bench, in front of the room's measure point (the picture there, flashlight off, rose from 19.19 to 20.58 of 255 in
# the mean), and its lens is a white bar in the view from the crate. So this file makes a hood round it (bench_hood
# below): a front and two sides that hang as low as the scoop's wall side, 0.45 m under the light. The front cuts the
# light off where the bench's top ends and the sides where the bench ends, so it falls on the bench's top and on the
# wall behind the bench and on no floor. With it: 69 squares by 38.0, and 19.42 in the mean from the measure point.
BENCH_LIGHT = (10.65, 2.4, 9.69)    # the night light over the packing bench (x, height, z): the builder's scoop on the south wall, 0.16 m before its face
BENCH_HOOD = (0.30, 0.13, 0.45, 0.09)   # the hood round it: half its width, how far its front stands before the light, how far it hangs under the light, how far it stands over it (metres)
LAMPS = [{'kind': 'night', 'door': 'D1'}, {'kind': 'night', 'at': (11.69, 3.5, 5.0)}, {'kind': 'night', 'at': HUNG}, {'kind': 'night', 'at': BENCH_LIGHT}]
BEACON = (0.9, 2.52, 7.7)          # where the beacon's dome stands: the map's point of fault J5 and the top of the bracket's base (x, height, z); alarm() stops if the map or the base say otherwise
BUTTON = (0.24, 1.25, 7.7)         # the line the hoist button slides along meets the station's face here (x, height, z): 9 cm before the wall's face, at the height of the map's point of fault J5; alarm() stops if the map or the station say otherwise
SEAT, HEAD, WAY = 0.006, 0.028, 0.005     # the button's seat on the station (how far it stands off the face), the head's face before the station's face with the button out, and how far the button goes in (metres)
# The night's things this file shapes itself (README, OWN_THINGS; src/game/own.js): the roller door alarm, fault J5.
# By its code alone, with neither `tell` nor `face`, as ruled for the dome (mails 211 and 217 of Dec 14): the dome
# shows the state of the fault and the night draws no box and no tell-tale. `move` is the field of R300, one part:
# the body that moves, how (a slide along the body's own z), where it is while the fault is on (`from`: out, as
# built) and when the job is done (`to`: pressed home, 5 mm toward the wall), in metres, and the point the hand
# takes, in metres from the origin in the button's own space with the button at `from`: the middle of the head's face.
OWN_THINGS = ({'code': 'J5', 'move': [{'body': 'hoist_button', 'kind': 'slide', 'axis': 'z', 'from': 0.0, 'to': -WAY, 'grip': [0.0, 0.0, HEAD]}]},)
# What the hand takes to get into the hiding spots H1 and H2 (request R302 of the VR builder, kit/REQUESTS.md; the lead's
# mails 253 and 300): one point a spot, the field `grip`: [x, up, z] in map metres as `tell`, in the spot's line of
# OWN_THINGS. The room gives the place only: nothing is built for it, no piece changes and no built file changes.
# What the hand does there is the VR builder's, and how the night reads the field is the Play settings builder's fold.
# Here, each on the line from the spot's way in to the spot: for the crate with a loose side (H1) the front of the
# rail across the middle of its south side, 1.05 m up (the loose side itself is not built); for the space under the
# van (H2) the lower edge of the sill of its south flank, between the wheels: the edge one ducks under.
GRIP_H1 = (10.9, 1.05, 1.8)
GRIP_H2 = (3.8, 0.5, 6.0)
OWN_THINGS += ({'code': 'H1', 'grip': list(GRIP_H1)}, {'code': 'H2', 'grip': list(GRIP_H2)})
OWN_FURNITURE = ('van', 'crate_tall', 'crate_a', 'crate_b', 'crate_c', 'crate_hide', 'pallets', 'dock_bench')
OWN = {'delivery_van': 'rough', 'crates': 'rough', 'pallet_stack': 'rough', 'packing_bench': 'rough', 'hung_light_shade': 'rough', 'bench_light_hood': 'rough',
       'hoist_buttons_J5': 'rough', 'siren_J5': 'rough', 'beacon_bracket_J5': 'rough'}

import math
UP = (0.0, 1.0, 0.0)
LINE = 1.75                # a piece that stops sight stays closed to its outline up to here (metres)
ROW, GAP = 1.2, 0.06       # a named patch is laid out in rows this long, with this much between two faces (metres)
LAID = {}                  # (patch, material) -> [where the next face goes along its row, the row's foot, the row's height, its number]
THIN, WIDE = 0.12, 0.16    # a step of a grid narrower than THIN is laid out WIDE in the light sheet, so that a face on it has texels of its own (metres)
EDGE, INSET = 0.08, 0.05   # a block's face narrower than EDGE takes its light along a line INSET inside a roomier face of the block (metres)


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
    for p in pts:
        assert keep[0] - 1e-9 <= p[0] <= keep[1] + 1e-9 and p[1] <= keep[2] + 1e-9 and keep[3] - 1e-9 <= p[2] <= keep[4] + 1e-9, '%s leaves its outline at %r' % (what, (p,))


def box_of(f):
    return (f['x0'], f['x1'], f['h'], f['y0'], f['y1'])


def solid(R, mat, name, c, ax, ay, az, hx, hy, hz, skip='', keep=None):
    """A block at any angle, as the builder's obox (middle c, three axes at right angles, half its size along each;
    skip names the faces left out), but all its faces join the patch `name` of the light sheet.

    A face narrower than EDGE (a board's edge or end) would hold no texel of the sheet and would take the light of
    whatever lies beside it there: the end of one pallet board came out pale that way. Such a face is given no room
    of its own. It takes the light along a line a little inside a face of the same block that has room (the builder's
    own way for an eased edge): the face it meets at an edge, or, where only the face across from it has room, that
    face's middle line. A block whose faces are all narrow (a pallet's foot board) has its longest face laid out WIDE
    wide, and that one holds the others."""
    axes, half = (ax, ay, az), (hx, hy, hz)
    faces = []
    for a in range(3):
        b, d = (a + 1) % 3, (a + 2) % 3
        for sign, nm in ((-1, 'xyz'[a]), (1, 'XYZ'[a])):
            if nm in skip:
                continue
            s = [0, 0, 0]
            s[a] = sign
            pts, cs = [], []
            for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                s[b], s[d] = sb, sd
                cs.append(tuple(s))
                pts.append(tuple(c[q] + sum(axes[m][q] * s[m] * half[m] for m in range(3)) for q in range(3)))
            held(pts, keep, name)
            faces.append({'a': a, 'b': b, 'd': d, 'sign': sign, 'cs': cs, 'pts': pts, 'w': 2 * half[b], 'h': 2 * half[d],
                          'want': tuple(axes[a][q] * sign for q in range(3))})
    if not faces:
        return
    roomy = [f for f in faces if min(f['w'], f['h']) >= EDGE]
    if not roomy:
        roomy = [max(faces, key=lambda f: max(f['w'], f['h']))]
    for f in roomy:
        f['lw'], f['lh'] = (f['w'] if f['w'] >= EDGE else WIDE), (f['h'] if f['h'] >= EDGE else WIDE)
        f['u'], f['v'], f['off'] = place(name, mat, f['lw'], f['lh'])
    for f in faces:
        w, h = f['w'], f['h']
        real = [(0.0, 0.0), (w, 0.0), (w, h), (0.0, h)]
        if any(f is g for g in roomy):
            sheet = [(f['u'] + (sb + 1) / 2 * f['lw'], f['v'] + (sd + 1) / 2 * f['lh']) for sb, sd in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
            g = f
        else:
            beside = [g for g in roomy if g['a'] != f['a']]
            g = max(beside, key=lambda g: (g['lw'] * g['lh'], g['sign'])) if beside else roomy[0]
            sheet = []
            for q in f['cs']:
                if g['a'] != f['a']:
                    # the line lies along the edge the two faces share, a little inside g
                    along = [(q[g['b']] + 1) / 2 * g['lw'], (q[g['d']] + 1) / 2 * g['lh']]
                    k = 0 if f['a'] == g['b'] else 1
                    size = (g['lw'], g['lh'])[k]
                    along[k] -= f['sign'] * min(INSET, 0.4 * size)
                elif g['lw'] >= g['lh']:
                    along = [(q[g['b']] + 1) / 2 * g['lw'], g['lh'] / 2]       # the middle line of the face across from it
                else:
                    along = [g['lw'] / 2, (q[g['d']] + 1) / 2 * g['lh']]
                sheet.append((g['u'] + along[0], g['v'] + along[1]))
        off = g['off']
        tex = [(p + g['u'] + off[0], q + g['v'] + off[1]) for p, q in real]
        R['S'].quad(mat, f['pts'], tex, f['want'], lay=sheet, patch=name)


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


def laid(cuts):
    """Where a grid's cuts lie in the light sheet (metres from the first). A step narrower than THIN is laid out WIDE
    wide, so that a face on it (the 2 cm edge of a sunk board) has texels of its own. Without this such a face holds
    no texel and takes whatever lies beside it in the sheet: at the first try one edge of a crate came out white."""
    out = [0.0]
    for i in range(len(cuts) - 1):
        w = cuts[i + 1] - cuts[i]
        out.append(out[-1] + (WIDE if w < THIN else w))
    return out


def cells(R, mat, xs, ys, zs, full, keep, at=(0.0, 0.0)):
    """A solid made of the cells of a grid (cuts xs, ys, zs; full(i, j, k) says whether a cell is filled): one face
    wherever a filled cell meets an empty one or the outside, none on the floor. Every face ends on the grid's lines,
    so no edge has another face's corner inside it. The faces of one plane lie together in one patch of the light
    sheet, as they lie in the plane, but for thin steps, which are laid out wider (laid)."""
    cuts = (xs, ys, zs)
    wide = tuple(laid(c) for c in cuts)   # where the cuts lie in the light sheet: a thin step is laid out wider than it is
    n = [len(c) - 1 for c in cuts]
    held([(xs[0], 0.0, zs[0]), (xs[-1], ys[-1], zs[-1])], keep, 'a grid')
    is_full = lambda c: all(0 <= c[q] < n[q] for q in range(3)) and full(*c)
    flat = ((2, 1), (0, 2), (0, 1))       # the two axes a face is laid out along: (z, y) for a face across x, (x, z) for a top, (x, y) across z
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
                    R['S'].quad(mat, pts, [(u + at[0], v + at[1]) for u, v in lay], tuple(want), lay=sheet)
                R['S'].done()


def tri(R, mat, a, b, c, want, lay):
    """A three-cornered face (a gable), its own patch of the light sheet."""
    R['S'].quad(mat, [a, b, c, c], lay + [lay[2]], want, lay=lay + [lay[2]])

def blk(R, mat, name, keep, x0, x1, y0, y1, z0, z1, skip='y'):
    """A block along the room's lines, its faces in the patch `name`."""
    solid(R, mat, name, ((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2), (1.0, 0.0, 0.0), UP, (0.0, 0.0, 1.0), (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2, skip, keep)


def crate(R, f, mids=(), lid=False):
    """A closed crate: corner posts, a rail at the foot and at the top (and at each height in mids), the boards
    between them sunk 2 cm. lid: the top's boards sunk inside its rim too (a crate low enough to be looked down on)."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    s, b = 0.02, 0.10
    xs = [x0, x0 + s, x0 + b, x1 - b, x1 - s, x1]
    zs = [z0, z0 + s, z0 + b, z1 - b, z1 - s, z1]
    ys = [0.0, b] + [q for m in mids for q in (m - b / 2, m + b / 2)] + [h - b] + ([h - s] if lid else []) + [h]
    assert ys == sorted(ys), ys

    def full(i, j, k):
        x, y, z = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2
        rail = y < b or y > h - b or any(abs(y - m) < b / 2 for m in mids)
        px, pz = x0 + b < x < x1 - b, z0 + b < z < z1 - b
        if (x < x0 + s or x > x1 - s) and pz and not rail:
            return False
        if (z < z0 + s or z > z1 - s) and px and not rail:
            return False
        if lid and y > h - s and px and pz:
            return False
        return True

    cells(R, 'wood', xs, ys, zs, full, keep)


def open_crate(R, f):
    """The tallest crate: three walls and a lid, open to the south, empty."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    s, t, b, m = 0.02, 0.07, 0.12, 1.60
    xs = [x0, x0 + s, x0 + t, x0 + b, x1 - b, x1 - t, x1 - s, x1]
    zs = [z0, z0 + s, z0 + t, z0 + b, z1 - b, z1]
    ys = [0.0, b, m - b / 2, m + b / 2, h - b, h - t, h]

    def full(i, j, k):
        x, y, z = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2
        west, east, north = x < x0 + t, x > x1 - t, z < z0 + t
        if not (y > h - t or west or east or north):
            return False                                   # the inside, and the open south side
        rail = y < b or abs(y - m) < b / 2 or y > h - b
        if (x < x0 + s or x > x1 - s) and not (rail or z < z0 + b or z > z1 - b):
            return False                                   # the boards of the west and east walls, sunk between posts and rails
        if z < z0 + s and not (rail or x < x0 + b or x > x1 - b):
            return False                                   # and of the north wall
        return True

    cells(R, 'wood', xs, ys, zs, full, keep)


def pallets(R, f, n=6):
    """The pallet stack."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    each = h / n
    foot, deck, w = 0.022, 0.028, 0.10
    xc, zc = (x0 + x1) / 2, (z0 + z1) / 2
    for i in range(n):
        y = i * each
        for a in (z0, zc - w / 2, z1 - w):                                               # three foot boards, east to west
            blk(R, 'wood', 'pallets', keep, x0, x1, y, y + foot, a, a + w, 'yY')
        for a in (x0, xc - w / 2, x1 - w):                                               # three bearers, north to south
            blk(R, 'wood', 'pallets', keep, a, a + w, y + foot, y + each - deck, z0, z1, 'yY')
        if i < n - 1:
            blk(R, 'wood', 'pallets', keep, x0, x1, y + each - deck, y + each, z0, z1, 'y')      # the deck, one slab where it is not seen from above
        else:
            k, g = 7, 0.025
            bw = (z1 - z0 - (k - 1) * g) / k
            for q in range(k):
                a = z0 + q * (bw + g)
                blk(R, 'wood', 'pallets', keep, x0, x1, y + each - deck, y + each, a, a + bw, 'y')


def bench(R, f):
    """The packing bench."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    top, leg, low = 0.05, 0.08, 0.22
    blk(R, 'wood', 'bench', keep, x0, x1, h - top, h, z0, z1, '')
    for a in (x0 + 0.05, x1 - 0.05 - leg):
        for c in (z0 + 0.05, z1 - 0.05 - leg):
            blk(R, 'wood', 'bench', keep, a, a + leg, 0.0, h - top, c, c + leg, 'yY')
    blk(R, 'wood', 'bench', keep, x0 + 0.05 + leg, x1 - 0.05 - leg, low, low + 0.03, z0 + 0.07, z1 - 0.07, '')      # the shelf between the legs


def van(R, f):
    """The delivery van, its nose east."""
    x0, x1, h, z0, z1 = keep = box_of(f)
    sill, arch, w0, w1, cab, rw = 0.50, 0.90, 1.25, 1.85, 2.00, 0.42
    deep, wall, sink = 0.30, 0.05, 0.03                     # the gap under the sill, the wall that closes it, a window
    ra, rb = x0 + 0.42, x0 + 1.38                           # the rear wheels' arch
    fa, fb = x1 - 1.33, x1 - 0.37                           # the front wheels' arch
    split = x0 + 3.40                                       # the box body ends, the cab begins
    tail = x0 + 0.25                                        # the wall under the tail
    xs = [x0, tail, tail + wall, ra, rb, split, fa, fb, x1 - sink, x1]
    ys = [0.0, sill, arch, w0, w1, cab, h]
    zs = [z0, z0 + sink, z0 + deep, z0 + deep + wall, z1 - deep - wall, z1 - deep, z1 - sink, z1]
    assert xs == sorted(xs) and ys == sorted(ys) and zs == sorted(zs)

    def full(i, j, k):
        x, y, z = (xs[i] + xs[i + 1]) / 2, (ys[j] + ys[j + 1]) / 2, (zs[k] + zs[k + 1]) / 2
        side = z < z0 + deep or z > z1 - deep
        rear, front = ra < x < rb, fa < x < fb
        if y > cab:
            return x < split                               # the box body stands higher than the cab
        if y > arch:
            if w0 < y < w1:
                if x > x1 - sink and not side:
                    return False                           # the windscreen
                if (z < z0 + sink or z > z1 - sink) and front:
                    return False                           # the cab's side windows
            return True
        if y > sill:
            return not (side and (rear or front))          # the wheels' arches
        if side:
            return x < ra or x > fb                        # under the sill: the four corners reach the floor
        if z < z0 + deep + wall or z > z1 - deep - wall:
            return x > tail and not (rb < x < fa)          # the walls behind the wheels only: open between the wheels (R266 a)
        return tail < x < tail + wall                      # the wall under the tail; east of it the space under the van

    assert abs(GRIP_H2[1] - sill) < 1e-9 and abs(GRIP_H2[2] - z1) < 1e-9 and rb < GRIP_H2[0] < fa, \
        'the grip of H2 (OWN_THINGS) lies on the lower edge of the sill of the south flank, between the wheels'
    cells(R, 'metal', xs, ys, zs, full, keep)
    # a wheel as it is seen from outside its arch: the tread, the tyre's wall, the hub; its back is left open
    tyre = [(rw, -0.13), (rw, 0.10), (0.40, 0.13), (0.27, 0.13), (0.24, 0.09), (0.0, 0.09)]
    for xc in ((ra + rb) / 2, (fa + fb) / 2):
        for zc, out in ((z0 + 0.02 + 0.13, (0.0, 0.0, -1.0)), (z1 - 0.02 - 0.13, (0.0, 0.0, 1.0))):
            held([(xc - rw, 0.0, zc - 0.13), (xc + rw, 2 * rw, zc + 0.13)], keep, 'a wheel')
            assert (ra < xc - rw and xc + rw < rb) or (fa < xc - rw and xc + rw < fb), 'a wheel leaves its arch'
            assert 2 * rw < arch and 0.26 + 0.02 < deep
            R['lathe']('metal', (xc, rw, zc), out, tyre, 16)


def hung_light(R):
    """The shade and the stem of the hung night light (LAMPS, the third): a square shade that widens downward, open
    below, on a stem from the ceiling. The builder gives a light this far from a wall no fitting. Painted metal. The
    inside is a skin of its own 8 mm inside the outer one, so that it takes the lamp's light and the outside does
    not; the rim takes the light of the outside. The inside lies in a patch of the light sheet of its own
    (`hung_lit`): in one patch with the outside, a face's width apart, its light stood on the outside's edges, on
    the top and on the stem as pale lines (MEASURED Dec 13, 9:15 PM MT, seen from above)."""
    x, y, z = HUNG
    a, up, b, down = SHADE
    keep = (x - b - 0.01, x + b + 0.01, CEIL, z - b - 0.01, z + b + 0.01)
    top, foot, t = y + up, y - down, 0.008
    slant = math.sqrt((b - a) ** 2 + (up + down) ** 2)
    def face(pts, w, h, want, line=None, patch='hung'):
        held(pts, keep, 'hung')
        if line is None:
            u, v, off = place(patch, 'metal', w, h)
            lay = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
        else:
            u, v, off = line
            lay = [(u, v + 0.03), (u + w, v + 0.03), (u + w, v + 0.03), (u, v + 0.03)]
        R['S'].quad('metal', pts, [(p + off[0], q + off[1]) for p, q in lay], want, lay=lay, patch=patch)
        return lay[0][0], lay[0][1], off
    for sx, sz in ((1, 0), (-1, 0), (0, 1), (0, -1)):
        px, pz = -sz, sx                                           # along the side
        def ring(r, h):
            return ((x + sx * r - px * r, h, z + sz * r - pz * r), (x + sx * r + px * r, h, z + sz * r + pz * r))
        o0, o1 = ring(b, foot)
        o3, o2 = ring(a, top)
        i0, i1 = ring(b - t, foot)
        i3, i2 = ring(a - t, top - t)
        at = face([o0, o1, o2, o3], 2 * b, slant, (sx, 0.3, sz))                   # the outside
        face([i0, i1, i2, i3], 2 * (b - t), slant, (-sx, -0.3, -sz), patch='hung_lit')   # the inside, lit
        face([o0, o1, i1, i0], 2 * b, t, (0.0, -1.0, 0.0), line=at)                # the rim
    q = [(x - a, top, z - a), (x + a, top, z - a), (x + a, top, z + a), (x - a, top, z + a)]
    face(q, 2 * a, 2 * a, UP)                                                      # the top, from above
    face([(p[0] + (t if p[0] < x else -t), top - t, p[2] + (t if p[2] < z else -t)) for p in q], 2 * (a - t), 2 * (a - t), (0.0, -1.0, 0.0), patch='hung_lit')   # and from inside
    rod(R, 'metal', 'hung', (x, top, z), (x, CEIL, z), 0.012, sides=6, keep=keep)


def bench_hood(R):
    """The hood round the night light over the packing bench (LAMPS, the fourth): a front and two sides of sheet
    metal on the south wall, open below and above, hanging as low as the wall side of the builder's scoop inside it.
    It keeps that light on the bench's top and on the wall behind the bench: the front cuts it off where the bench's
    top ends, the sides where the bench ends. Made as the hung light's shade is: the inside is a skin of its own
    8 mm inside the outer one in a patch of the light sheet of its own (`hood_lit`), the rims take the light of
    the outside."""
    x, y, z = BENCH_LIGHT
    b, front, down, up = BENCH_HOOD
    wall = z + 0.16                                            # the face of the south wall
    top, foot, zf, t = y + up, y - down, z - front, 0.008
    keep = (x - b - 0.001, x + b + 0.001, top, zf - 0.001, wall + 0.001)
    f = R['furn']('dock_bench')
    assert f['x0'] <= x - b * (y - f['h']) / down and x + b * (y - f['h']) / down <= f['x1'] and z - front * (y - f['h']) / down >= f['y0'], \
        'the hood round the bench light lets light past the bench\'s top'
    def face(pts, w, h, want, line=None, patch='hood'):
        held(pts, keep, 'hood')
        if line is None:
            u, v, off = place(patch, 'metal', w, h)
            lay = [(u, v), (u + w, v), (u + w, v + h), (u, v + h)]
        else:
            u, v, off = line
            lay = [(u, v + 0.03), (u + w, v + 0.03), (u + w, v + 0.03), (u, v + 0.03)]
        R['S'].quad('metal', pts, [(p + off[0], q + off[1]) for p, q in lay], want, lay=lay, patch=patch)
        return lay[0][0], lay[0][1], off
    def sheet(a, c, want):
        """One standing sheet from a to c (x, z): its outside, its inside, its lower and its upper rim."""
        ia = (a[0] - want[0] * t, a[1] - want[2] * t); ic = (c[0] - want[0] * t, c[1] - want[2] * t)
        w = math.dist(a, c)
        at = face([(a[0], foot, a[1]), (c[0], foot, c[1]), (c[0], top, c[1]), (a[0], top, a[1])], w, top - foot, want)
        face([(ia[0], foot, ia[1]), (ic[0], foot, ic[1]), (ic[0], top, ic[1]), (ia[0], top, ia[1])], w, top - foot, (-want[0], 0.0, -want[2]), patch='hood_lit')
        face([(a[0], foot, a[1]), (c[0], foot, c[1]), (ic[0], foot, ic[1]), (ia[0], foot, ia[1])], w, t, (0.0, -1.0, 0.0), line=at)
        face([(a[0], top, a[1]), (c[0], top, c[1]), (ic[0], top, ic[1]), (ia[0], top, ia[1])], w, t, UP, line=at)
    sheet((x - b, zf), (x + b, zf), (0.0, 0.0, -1.0))          # the front
    sheet((x - b, zf), (x - b, wall), (-1.0, 0.0, 0.0))        # the west side
    sheet((x + b, zf), (x + b, wall), (1.0, 0.0, 0.0))         # the east side


def alarm(R):
    """The roller door alarm of fault J5: the hoist's button station where the game's box stood, the siren, and the
    bracket under the game's beacon light (see the top of this file). The lower button of the station is a loose
    shape (hoist_button below); the room has its seat only."""
    M = 'metal'
    blk = lambda a, y0, c, b, y1, d, skip='x': R['obox'](M, ((a + b) / 2, (y0 + y1) / 2, (c + d) / 2), R['AX'], R['AY'], R['AZ'], (b - a) / 2, (y1 - y0) / 2, (d - c) / 2, skip)
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J5')
    x, z, bx = j['wx'], j['wy'], j['x']
    assert abs(x - (min(r[0] for r in R['ROOM']['rects']) + R['T'])) < 1e-6 and bx > x + 0.3, 'fault J5 is on the west wall\'s face, its beacon in the room'
    lo, hi, f = 1.25 - 0.11, 1.25 + 0.25, x + 0.09             # the button station: 1.14 to 1.50 m, its face 9 cm before the wall's
    blk(x, lo, z - 0.11, f, hi, z + 0.11)
    R['lathe'](M, (f, 1.25, z), R['AX'], [(0.026, 0.0), (0.026, SEAT), (0.0, SEAT)], 12)      # the seat of the lower button (door down), which is the loose one
    R['lathe'](M, (f, 1.39, z), R['AX'], [(0.026, 0.0), (0.026, SEAT), (0.013, SEAT), (0.013, HEAD - 0.014), (0.020, HEAD - 0.014), (0.020, HEAD - 0.004), (0.017, HEAD), (0.0, HEAD)], 12)   # the upper button (door up) on its seat: the room's, it does not move
    assert max(abs(p - q) for p, q in zip(BUTTON, (f, 1.25, z))) < 1e-9, 'the hoist button (LOOSE) slides along a line through the middle of its seat on the station\'s face, at the height of the map\'s point of fault J5'
    R['tube'](M, (x + 0.02, hi, z - 0.07), (x + 0.02, 2.93, z - 0.07), 0.012, 8, '')        # the conduit
    blk(x, 2.93, z - 0.11, x + 0.03, 3.17, z + 0.11)           # the siren's back plate
    R['lathe'](M, (x + 0.03, 3.05, z), R['AX'], [(0.05, 0.0), (0.05, 0.10), (0.13, 0.28), (0.0, 0.20)], 16)      # the horn, its mouth to the room
    arm = 2.44                                                 # the beacon's bracket: an arm, a stay under it, the base
    R['tube'](M, (x, arm, z), (bx, arm, z), 0.016, 8, '')
    R['tube'](M, (x, arm - 0.32, z), (bx - 0.30, arm, z), 0.012, 8, '')
    R['lathe'](M, (bx, arm - 0.02, z), R['AY'], [(0.0, 0.0), (0.07, 0.0), (0.07, 0.05), (0.05, 0.05), (0.05, 0.10), (0.0, 0.10)], 12)
    assert max(abs(p - q) for p, q in zip(BEACON, (bx, arm - 0.02 + 0.10, z))) < 1e-9, 'the beacon\'s dome (LOOSE) stands on the top of this base, at the map\'s point of fault J5'


def beacon_dome(R):
    """The dome of the roller door alarm's beacon (fault J5), a loose shape about the middle of its foot: a collar
    9.6 cm across and 1.2 cm high, and on it a closed lens 8.8 cm across, upright to 9 cm and rounded over to 15 cm.
    One surface, the amber of the court's floor sign. It carries no light."""
    R['lathe']('dome__signyellow', (0.0, 0.0, 0.0), R['AY'],
               [(0.0, 0.0), (0.048, 0.0), (0.048, 0.012), (0.044, 0.016), (0.044, 0.060), (0.043, 0.090), (0.039, 0.115), (0.031, 0.135), (0.018, 0.147), (0.0, 0.150)], 12)


def hoist_button(R):
    """The hoist button of the roller door (fault J5), a loose shape about the line it slides along (its own z through
    its origin, out of the wall), built out: a stem 2.6 cm across that starts 1 mm before the station's face, inside
    the seat, and a round head 4 cm across and 1.4 cm deep with a rounded rim, its face 2.8 cm before the station's
    face. One part, the room's painted metal. It carries no light."""
    R['lathe']('button__metal', (0.0, 0.0, 0.001), R['AZ'],
               [(0.013, 0.0), (0.013, HEAD - 0.015), (0.020, HEAD - 0.015), (0.020, HEAD - 0.005), (0.017, HEAD - 0.001), (0.0, HEAD - 0.001)], 12)


# The loose shapes of this room (README, LOOSE): what the night shows, by name. `place`: the map's code of the thing,
# its map point, what it stands on or the height of the line it moves along, and its turn about the upright.
LOOSE = [{'name': 'beacon_dome', 'make': beacon_dome, 'place': [{'code': 'J5', 'x': BEACON[0], 'z': BEACON[2], 'rot': 0.0, 'y': BEACON[1]}], 'stand_ins': []},
         {'name': 'hoist_button', 'make': hoist_button, 'place': [{'code': 'J5', 'x': BUTTON[0], 'z': BUTTON[2], 'rot': 90.0, 'y': BUTTON[1]}], 'stand_ins': []}]


def grip_face(R, code, piece, up):
    """Where the straight line from a hiding spot's way in to the spot meets the map's outline of the spot's piece,
    `up` m over the floor (request R302)."""
    h, f = next(q for q in R['M']['hides'] if q['code'] == code), R['furn'](piece)
    assert h['obj'] == piece and (h['ex'] == h['x']) != (h['ey'] == h['y']), 'the way into %s runs along the map\'s x or y' % code
    if h['ex'] == h['x']:
        assert f['x0'] < h['x'] < f['x1'] and not f['y0'] <= h['ey'] <= f['y1'], 'the way into %s is outside its piece' % code
        return (h['x'], up, f['y1'] if h['ey'] > f['y1'] else f['y0'])
    assert f['y0'] < h['y'] < f['y1'] and not f['x0'] <= h['ex'] <= f['x1'], 'the way into %s is outside its piece' % code
    return (f['x1'] if h['ex'] > f['x1'] else f['x0'], up, h['y'])


def grip_is(a, b):
    return len(a) == len(b) and all(abs(p - q) < 1e-9 for p, q in zip(a, b))


def pieces(R):
    hung_light(R)
    van(R, R['furn']('van'))
    open_crate(R, R['furn']('crate_tall'))
    crate(R, R['furn']('crate_b'), mids=(1.0,))
    crate(R, R['furn']('crate_hide'), mids=(1.05,))
    assert grip_is(GRIP_H1, grip_face(R, 'H1', 'crate_hide', 1.05)) and grip_is(GRIP_H2, grip_face(R, 'H2', 'van', GRIP_H2[1])), \
        'the grips of H1 and H2 (OWN_THINGS) lie where the way in meets the crate\'s south side (at its middle rail) and the van\'s south flank'
    crate(R, R['furn']('crate_a'), lid=True)
    crate(R, R['furn']('crate_c'), lid=True)
    pallets(R, R['furn']('pallets'))
    bench(R, R['furn']('dock_bench'))
    alarm(R)
    bench_hood(R)        # last: place() numbers the patches in the order they come, and a patch's pattern is set off by its number, so a piece put in earlier would move the pattern of every piece after it
