# Lead 527 to Play · Dec 16, 12:15 PM MT

R399, summary of the direction sent and the measurement behind it. Not a transcript.

MEASURED on the navigation grid at 8edaeef, not a headset: node 7339 of J9 is [0.95,36.75] in x,z. The map's point is [0.90,36.90]. Try a short step to the knob side if the plug is hidden behind the opening door. Keep the original two positions as controls and do not change the map. Show what a player sees, including how to discover which side to move to. Measure sight and hand clearance on the real parts, not this approximation.

## Check to reproduce

- Use the cupboard dimensions in pipeline/blender/room.py, called with wx, wy from data/map.json. For this test take the line of the hinge knuckles [0.432,37.1985] and the proposed 35 degrees. Project to the horizontal plane; head and trial plug are both between the top and bottom of the door. With a point [x,z] relative to the hinge, the door coordinates are [x cos(a) + z sin(a), z cos(a) - x sin(a)]. Bound the trial panel by [-0.022,-0.002] × [-0.5955,-0.0015] m. Its free edge runs from [0.7555,36.6981] to [0.7719,36.7095] rounded. The panel between stiles is recessed. This envelope does not model the knob, trim, glove, headset, motion or body thickness.
- Intersect each eye-to-plug segment, parameter from 0 to 1, with the two intervals in door space. Trial points in metres, not selected positions: x in 0.325, 0.350, 0.375; z from 36.66 to 36.76 by 0.02; 18 pairs. From the map point and from node 7339 all 18 hit the envelope. At the node the line to [0.35,36.70] hits the free stile, local z from -0.5543 to -0.5660. From the map point it is the panel, not the stile: -0.4501 to -0.4555. Both are blocked at the trial 35 degrees.
- From [0.87,36.55] and [0.85,36.45] none of the 18 segments hits the envelope. At each, trial eye offsets of plus and minus 0.032 m along z also gave zero hits. The four corners at the body's 0.04 m offsets in data/free.u8 were free; the segment to node 7339 was clear in data/sight.u8 using the same sample spacing as src/game/body.js. For [0.87,36.55] the plan distance to the trial [0.35,36.70] is 0.5412 m. This does not prove an easy reach. Test the full travel with actual controller offsets before counting it.
- With 0.90,36.65 as the eye, no hit on the middle rays but three on the +0.032 m offset. Do not judge this with a single eye.
