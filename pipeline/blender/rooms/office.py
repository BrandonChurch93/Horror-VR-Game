# The Security office, rough pass (pipeline/blender/room.py reads this file; what it may set is written there).
# Where the night starts: a small room, 6 m by 5 m under a 3 m ceiling, with a floor of boards, plain plaster walls
# with a skirting and a frame round each of its two doors (to the Sculpture court, to the lobby), and no cornice.
# Its solids stand for: the desk with its row of monitors under the window onto the lobby (a block of wood with a lit
# panel on its front and back), the camera recorder rack beside it and the lockers on the south wall (blocks of
# painted metal; one locker is a hiding spot), and the shelf with the kettle and the mugs (a block of wood).
ROUGH = True
MOULDINGS = ('skirting', 'surround')
# One night light (the lead's ruling R133, Dec 12: one a room without a window, by a door) beside door D20, the door
# to the Sculpture court: the court is where the Statue wakes, and D20 is the one door of the two that lies in what
# hiding spot H22 looks at (the lockers look north; the door to the lobby lies far to the right of that view).
LAMPS = [{'kind': 'night', 'door': 'D20'}]
