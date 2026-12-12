# The Paintings gallery, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# A gallery of 20 m by 10 m under a 6 m ceiling: a floor of boards, plaster walls with a skirting, a cornice and a
# frame round each arch and door.
# Its solids stand for: the three free-standing partitions the pictures hang on (slabs of plaster, 3 m tall), the
# curtained drawings alcove on the south wall (a block of plaster, for cloth; a hiding spot), the confessional in the
# north-east corner (a block of wood; a hiding spot), two benches and the drinks table from tonight's reception (blocks
# of wood), and the four rope posts in front of the middle partition (thin turned posts of painted metal).
ROUGH = True
# One cold yard lantern hung outside over the head of the window that bangs (ruled by the lead, request R112; README, Lamps).
LAMPS = [{'kind': 'yard', 'at': (58.0, 2.75, 40.75)}]


# The rope of the rope posts (noise maker N25; the lead's order of Dec 12, 1:48 PM MT: what a player must use to play
# the night comes first). The map's piece `ropes` is a strip 3.7 m long and 0.2 m wide and the shared builder stands a
# post at each of its four corners, so there are two rows of two posts; a rope hangs along each row from post head to
# post head, 0.82 m up at the posts and 0.18 m lower at the middle, in six straight pieces. It joins `metal` as the
# posts do, so it costs no draw call and wears the posts' painted metal. It stands still: when the posts are knocked
# the game's own block shows it (`src/game/things.js`), not this.
def pieces(R):
    f = next(q for q in R['M']['furn'] if q['id'] == 'ropes')
    x0, x1, n, top, sag = f['x0'], f['x1'], 6, f['h'] - 0.08, 0.18
    for z in (f['y0'], f['y1']):
        at = lambda i: (x0 + (x1 - x0) * i / n, top - sag * (1.0 - (2.0 * i / n - 1.0) ** 2), z)
        for i in range(n):
            R['tube']('metal', at(i), at(i + 1), 0.014, 8, '')
