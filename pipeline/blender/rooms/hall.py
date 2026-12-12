# The Great Hall, rough pass (pipeline/blender/room.py reads this file; what it may set is written in README.md here).
# The museum's natural history hall in the middle of the building: 26 m by 17 m under a ceiling 12 m up, a stone
# floor, plaster walls with a skirting, a cornice and a frame round the corridor door and the three arches. Eight
# stone piers stand round the middle, and between them the ceiling is open to a glass roof, 18.1 m by 8.1 m, with
# iron bars: the builder makes its well, bars, glass and night sky (`glass`, `sky`: two draw calls more than the four).
# Its solids stand for: the piers (plaster, for stone); the dais of the mammoth skeleton (a low block of plaster);
# the stag and the wolf diorama against the north wall and the four specimen cases (bases of wood under glass,
# `case`, one call more; the wolf diorama is a hiding spot); the hollow tree trunk (a drum of wood; a hiding spot);
# the globe (a smaller drum of wood); the table of specimen jars (a block of wood).
# The mammoth skeleton on the dais is this file's own piece (the lead's ruling of Dec 12, 7:37 AM MT): a rough
# stand-in of plain round bars in the wall's plaster, 3.6 m high as the map says (`tall`), its head to the east as in
# the room's picture (references/rooms/room_hall.jpg):
# four legs, the spine with its spikes, seven pairs of ribs, the skull, two tusks, the hips and the tail. It joins
# `plaster`, so it costs no draw call. The map and the grey box have the dais only.
# The look-only balcony of the plan is in no data file and is not made here.
# PARTS (request R123 of the Play settings builder, Dec 12): the roof's iron bars (`metal`) join `wood` and the roof's
# glass joins the cases' glass (`case`), so the room draws five parts and not seven. The cost: the bars wear the room's
# wood, and the roof's glass is drawn as the cases' glass, a little denser.
ROUGH = True
PARTS = {'metal': 'wood', 'glass': 'case'}


def pieces(R):
    tube, ball, obox = R['tube'], R['ball'], R['obox']
    dais = next(f for f in R['M']['furn'] if f['id'] == 'dais')
    top, tall = dais['h'], dais['tall']                    # 0.5 m and 3.6 m
    zc = (dais['y0'] + dais['y1']) / 2                     # the skeleton stands along the dais, on its middle line
    x0 = dais['x0']                                        # lengths below are measured from the head's end of the dais,
    east = dais['x1']                                      # which is its east edge: W() turns them round
    M = 'plaster'
    W = lambda p: (east - (p[0] - x0), p[1], p[2])
    bar = lambda a, b, r: tube(M, W(a), W(b), r, 8, 'ab')
    knob = lambda p, r, sides=8, rows=4: ball(M, W(p), r, sides, rows)

    def run(points, radii):
        """A bent bar: straight pieces through the points, a ball at each bend so that no gap opens."""
        for (a, b), r in zip(zip(points, points[1:]), radii):
            bar(a, b, r)
        for p, r in zip(points[1:-1], radii[1:]):
            knob(p, max(r, 0.04) * 1.05)

    # the spine: from the neck over the shoulders (the highest part) down to the hips, then the tail
    spine = [(x0 + 1.55, 3.12, zc), (x0 + 2.30, 3.30, zc), (x0 + 3.60, 3.12, zc), (x0 + 4.90, 2.78, zc)]
    run(spine, [0.085, 0.085, 0.085])
    run([spine[-1], (x0 + 5.50, 2.30, zc), (x0 + 5.75, 1.75, zc)], [0.06, 0.04])

    def back(x):
        """The height of the spine's middle line at x."""
        for a, b in zip(spine, spine[1:]):
            if a[0] <= x <= b[0]:
                return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])
        return spine[-1][1]

    # the spikes of the backbone: the tallest stands over the shoulders and ends at the map's height
    for i in range(9):
        x = x0 + 1.80 + 0.36 * i
        rise = (tall - back(x0 + 2.30)) * (1.0 - 0.085 * abs(i - 1.4)) if i < 6 else 0.14
        bar((x, back(x), zc), (x, back(x) + max(rise, 0.12), zc), 0.028)
    hump = x0 + 2.30
    bar((hump, back(hump), zc), (hump, tall, zc), 0.03)

    # seven pairs of ribs, each of two straight pieces: out from the spine and then down and in
    for i in range(7):
        x = x0 + 2.05 + 0.36 * i
        y = back(x)
        wide, deep = 0.62 - 0.03 * i, 1.30 - 0.07 * i
        for s in (-1, 1):
            run([(x, y - 0.03, zc), (x, y - 0.42, zc + s * wide), (x, y - deep, zc + s * wide * 0.62)], [0.034, 0.03])

    # the legs: shoulder and hip bars across, then each leg from them down to the dais
    for x, y, half, r in ((x0 + 2.25, 2.92, 0.50, 0.095), (x0 + 4.85, 2.60, 0.46, 0.09)):
        bar((x, y, zc - half), (x, y, zc + half), 0.07)
        bar((x, back(x), zc), (x, y, zc), 0.06)
        for s in (-1, 1):
            knee = (x + 0.10, top + (y - top) * 0.46, zc + s * half)
            run([(x, y, zc + s * half), knee, (x, top, zc + s * half)], [r, r * 0.85])

    # the skull: a ball on the end of the neck, a smaller one before and under it for the face
    head = (x0 + 1.10, 2.95, zc)
    bar(spine[0], head, 0.075)
    knob(head, 0.40, 10, 6)
    knob((head[0] - 0.22, head[1] - 0.42, zc), 0.24)

    # the tusks: out of the face, down and forward, and up again at the tips; they stay over the dais
    for s in (-1, 1):
        run([(head[0] - 0.26, head[1] - 0.55, zc + s * 0.14), (x0 + 0.52, 1.75, zc + s * 0.34),
             (x0 + 0.26, 1.18, zc + s * 0.46), (x0 + 0.20, 1.42, zc + s * 0.30)], [0.07, 0.055, 0.04])
