# The Lobby, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# The museum's entrance hall under a 6 m ceiling: 20 m by 5 m across the front of the building, with a bay 8 m wide
# and 5 m deep running south to the front doors between the Security office and the Restrooms. A stone floor, plaster
# walls with a skirting, a cornice and a frame round each arch and door.
# Its solids stand for: the round settee (a drum of plaster, for cloth) with the urn on its pedestal at the middle (a
# taller drum of plaster, for stone), the ticket desk and the bench (blocks of wood), and the cloakroom rail with the
# coats left on it (a block of plaster, for cloth; a hiding spot).
ROUGH = True


# The fire panel of fault J10 (the lead's order of Dec 12, 1:48 PM MT: what a player must use to play the night comes
# first): a flat cabinet on the bay's west wall where the map has the fault (`jobs`, J10: wx 26.15, wy 39.0), 0.6 m
# wide, 0.8 m tall, 8 cm deep, its middle 1.25 m up where the game draws the fault's own box and its red light
# (`src/game/things.js`; that box is 0.34 by 0.44 m and stands out past the cabinet, so the cabinet is the rim round
# it in a night, and the whole panel in the film, which has no such box). It joins `wood`, so it costs no draw call
# and wears the room's wood; the Lobby has no `metal` part.
def pieces(R):
    j = next(q for q in R['M']['jobs'] if q['code'] == 'J10')
    x, z = j['wx'], j['wy']
    R['S'].box('wood', x, 0.85, z - 0.30, x + 0.08, 1.65, z + 0.30, 'x')
