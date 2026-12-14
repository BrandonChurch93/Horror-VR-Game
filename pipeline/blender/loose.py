# The loose shapes that belong to no room (request R286, ruled Dec 14; pipeline/blender/room.py reads this file with
#   blender --background --factory-startup --python pipeline/blender/room.py -- --loose 1
# and what one entry of LOOSE may hold is written there, at the loose props).
# What belongs here: a shape that stands in more than one room, one model a kind: the kinds of noise maker (one each
# for a clatter, a shatter and a clang) and the leaf of a fire door. Each is built about its own foot point: a thing
# about the middle of its foot on the floor, a door leaf about its hinge line at the floor ('foot': 'hinge'), the same
# on both faces, so one shape serves either hand. The record names a shape for each thing by the map's code (`place`),
# so that more kinds, or a thing's own shape, can come in the quality rounds with no change of format.
# What does not belong here: a thing of one room. That is built in its room's file (LOOSE there), by its room builder.
# The file is not the map: it places a shape at a code, it does not move the thing. Where the map moves a thing, its
# place here is brought after it.
# A shape is made with the builder's own names, handed to it as R (R['S'], R['obox'], R['tube'], R['lathe'], ...), and
# each part is named <piece>__<surface>.

LOOSE = []
