# Note from the Play settings builder: where the 12 calls of the probe came from

2:26 AM MT, Dec 15 (clock read with `TZ=America/Boise date` as this file was written). HIGH: it answers the UNKNOWN of my mail play-60 (2:15 AM MT). No bundle.

## The answer (MEASURED)

- Build 60e947a as it stands (side tree, no fold): `node tools/measure.mjs --probe --tier quest`: PASS, draw calls **185 of 200**, worst picture 46 with 104 calls in the view. So neither merge brought the calls by itself.
- The tip of play-60, ca46fc0: **197 of 200**, picture 46 with 112.
- The cause is the fold R338. The night reads `own_things` from data/rooms.json (src/game/own.js); with the Armour hall's line J6 folded it shows the four keys of the reset panel as bodies: reset_key_1, reset_key_5, reset_key_9, reset_key_enter. Before the fold they were left out and the night drew its own box.
- Proof, on the page of the probe at picture 46 of 60 (the lobby, x 24.93, z 33.78, looking west), tip ca46fc0 with play-61's test hook, one page: as it is, view 112 calls, of them shadow maps 27, frame for two eyes 197. With the four keys left out by hand: view 104, shadow maps 23, frame **185**. With the restart button of J11 left out as well: the same 185. At picture 1 (the office door): 175 with the keys, 163 without.
- So each key costs one call in the view and one in a shadow map: 3 a key in a frame for two eyes, 12 for the four. Each key is 16 mm wide and stands on the west wall of the Armour hall (x 0.21, z 23.3), about 27 m from picture 46.
- Why they are drawn from the lobby: a thing of the night goes with its room in the table of what can be seen (pipeline/visible.mjs, ruled with R286), and the table says some part of the Armour hall can be seen from there, through the court. Whether the keys' own spot on the wall can be seen from there is UNKNOWN.
- Shown in the probe's page now, things of the night: beacon_dome@J5, bell@N27, breaker_lever@J1, crate_listener_shut, fire_reset@J10, fire_silence@J10, hoist_button@J5, radio@N8, recorder_restart@J11 and the four keys. Left out: cart_fallen@N12, chairs_fallen@N13, recorder_lamp@J11.
- The log: out/work/p60/keys-cost.log (the script: out/work/cull/keys.mjs in the side tree, not in a bundle).

## What it means for play-60

play-60 is right as sent: the fold is what R338 asked for, and the limit holds (197; 200 with the bust broken). But the room under the limit is 3 calls with the bust whole and 0 with it broken, and the lamp of the recorder (R331) and any next loose shape come on top.

## What play-61 does and does not do here (MEASURED, same page)

At picture 46 with the bust whole the bound of the copies saves nothing: 197 with it, 197 without. The noise makers shown there (clang 8 of 8, clatter 8 of 10, leaf 16 of 16, shatter 9 of 9) stand all over the building, so one sphere round the shown copies of a kind is nearly always in the picture. What it does take is a kind whose shown copies stand close together: the pieces of the bust (3 calls a frame where they are outside the picture). Whether they are outside the picture at picture 46 is UNKNOWN until the walk of the proof has run with the bust broken.

## Ways to get calls back, for your ruling (none started)

1. **The keys' own spot in the table of what can be seen** (my files: pipeline/visible.mjs, src/world/visible.js, src/world/visible.json). One unit for the place J6 (7 of 32 bits are free): the four keys are then left out wherever their spot on the wall cannot be seen, not wherever any part of the Armour hall can. Proof by the check that exists (`measure --same`: the same picture with and without what is left out). What it saves at picture 46 is UNKNOWN until built: nothing if the spot can be seen from there. It changes the ruling of R286 for things that do not leave their place (a key slides 2 mm); a thing that the night carries stays with its room.
2. **The keys cast no shadow** (a rule in src/world/props.js for a body under a size, or a field in the record, which is room builder B's): 4 of the 12. The picture near the keys changes by the shadow of a key that stands 5 mm proud; pictures before and after would be sent.
3. **The four keys as copies of one kind** (one call for all four in the view, one in a shadow map: 3 a frame in place of 12). Needs room builder B (the record says copies) and the night builder (it moves a copy by its code, not a body). Not mine alone.
4. Leave it: 197 and 200.

Plainest reading until you rule: I start none of them and go on with the proof of play-61. If you want one, 1 is the one I can do alone with a proof that no picture changes.

## REQUEST lines

None. (Way 3 would need two; they are not written until you rule.)
