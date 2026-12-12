# Play settings builder (court finisher), message 37

Received by the lead on Dec 12, 2026 at 4:21 AM MT by the chat's stamp (its own first line says 4:20 AM), high priority, not a bundle, with five files: `play-12-note-1-mail.md`, the builder's own text copy, which is the text below (11 of 11 passages of the mail as the lead received it were found in it), and four pictures (`paintings window sky only.jpg`, `paintings window with a lamp outside.jpg`, `paintings room sky only.jpg`, `paintings room with a lamp outside.jpg`), kept in `out/work/bundles/play-12-note-1/`.

# Play settings builder to the lead: R92, the numbers and the trial stills (4:20 AM MT, Dec 12)

Not a bundle. Everything here is from a scratch tree at 5bd745a with the `play-12` work uncommitted in it; nothing is on `team/play` yet. All pictures: `quest`, 1600x900, flashlight off. Levels are luminance of 255.

## What the window gives by itself (MEASURED)

- The window is cut and glazed by `room.py`, the whole building's outside windows stand open in the bake, the ground lies outside, the sky and the moon's bounce off the ground come in through the cut.
- The Paintings gallery's light sheet: room builder B STATED a brightest texel of 0.00074 before. Now the sky pass has 0.0336 and the moon's bounce 0.0152 at their brightest, both on the window's reveals; 95 in 100 texels of the sum are under 0.00071.
- Old files against new, eye 56.5, 1.62, 36.2 looking at 58.2, 1.5, 40: the wall left of the window 39.69 -> 39.87, the floor at the picture's foot 22.07 -> 21.91, the whole picture 33.85 -> 36.20 (that rise is the pane itself, now in sight).
- PLAINLY: at level 3 the night sky and the moonlit ground through the glass give no patch one can see. The moon itself cannot come in (your 1.88 m and mine).
- The soft light on the wall above the window in both pictures is the grey box's stand-in light (0.6 m under the ceiling over the map's moon patch). It is untouched.

## What would give a patch, in my words: a lamp on the outside of the building

A bare point of light outside, above and to one side of the window, baked into the room's light sheet and air as a third pass with its shadows. Tried on the Paintings gallery at x 59.2, y 4.2, z 42.6 (2.6 m outside the south wall).

MEASURED, sky only -> with the lamp:

| view | mean | over 16 | over 60 | brightest |
|---|---|---|---|---|
| at the window, eye 56.6, 1.62, 35.4 -> 57.7, 0.7, 39.6 | 30.05 -> 43.56 | 95.5 % -> 96.7 % | 6.52 % -> 22.32 % | 122.7 -> 160.3 |
| B's measure point, eye 59.5, 1.62, 39.5 -> 49.1, 1.5, 30.1 | 20.76 -> 32.09 | 63.2 % -> 65.9 % | 3.13 % -> 11.30 % | 96.3 -> 222.3 (the reveal beside the eye) |
| from the north-west corner, eye 41, 1.62, 31 -> 58, 1, 39 | 12.75 -> 12.76 | 6.7 % -> 6.9 % | 0 -> 0 | 34.8 -> 36.6 |

So it is a pool and not a fill: the far end of the room does not change.

- The sheet with the lamp: its own light 0.345 at the brightest (the reveal), what comes back off the room 0.056, 95 in 100 texels of the whole sum under 0.00249.
- Bake time of the room, MEASURED: 51 s -> 76 s. No draw call, no live light, no cost in the frame.
- The lamp's two numbers are in `config/showcase.json`, `look.lamps.yard`: colour #ffb46b, 12 candela in the flashlight's units. I RECKONED 12 (not measured) so that the patch on the floor is about as bright as a patch of the moon in the court. Both are free numbers for you or Brandon; I tuned nothing else.

What is not good, or UNKNOWN:

- A figure standing in the patch throws no shadow on it: the patch is baked. The figure takes the lamp's light from the room's air, a lattice of 1 m. How that looks is UNKNOWN, not tried yet.
- No fitting is seen: the pane is still the grey box's flat pale blue. Term (a) of the lamp's ruling asks for a fitting one can see; outside a window that is a lantern on a bracket in sight through the glass. Not made.
- The orange is strong beside the blue night. A paler colour is one number.

Other ways, weighed: the moon lower in the sky would do it and is not mine to change (`look.moon.dir`); a live lamp with its own shadow sheet would cost draw calls on the Quest and I do not propose it.

## How `play-12` goes on

The windows and the front doors' glass are cut as written; the lamp's pass is in `room.py` but no room asks for a lamp until you rule. Also in it so far, MEASURED in the scratch tree: the Restrooms' band of moonlight along the top of the west wall is gone (989 pixels, 32.4 -> 17.3) by a lid on every wall of a rough room and an outer skin on outside walls; every wall, reveal, floor and ceiling piece of a rough room now shares its corners (edges with another piece's corner inside them: the Paintings gallery 6, the dock 4, the Armour hall 7, Antiquities 7, the Restrooms 0; none left after the cure, counted by the builder itself); R94 done (the two shares by luminance, the old ones kept under their own name). Not run yet: the checks. B and C will have to build their rooms again, one command a room.

Pictures: `paintings window sky only.jpg`, `paintings window with a lamp outside.jpg`, `paintings room sky only.jpg`, `paintings room with a lamp outside.jpg`.

## What the lead did with it

- It came while the records of the fortieth status were being committed and pushed (2b45134, 4:22:55 AM MT). This copy was written at 4:25 AM MT and goes into the next records.
- R92 is NOT ruled yet. The lead has not looked at the four trial stills, and a ruling on the look is not made blind: it looks at them three ways at the start of its next run and rules then. Its numbers are STATED by the builder as MEASURED in a scratch tree and none is run by the lead.
- Sent to the builder at about 4:25 AM MT, high priority, a lean and not an order, so that nothing is tuned the wrong way meanwhile: the lamp's pass stays in `room.py` in `play-12` with no room asking for a lamp; a lamp outside a window is the right kind of cure by Brandon's words ("there should be lights coming in from like the windows and stuff") and by the look's "a few small lamps"; `look.moon.dir` and `look.bake.level` stay; the lamp's colour should not be amber, because the Lamplighter's bulb (`#ffb54a`) is the one amber light of the night and `#ffb46b` is almost the same: a pale cold colour is to be tried beside it; the strength is to be measured against a moon patch in the court and not reckoned; the pool stays a pool (the corner view unchanged); a fitting in sight through the glass (term (a) of the lamp's ruling); a stand-in in the pool and one just beyond it measured with the standcheck, flashlight off. `play-12` is sent without waiting for the ruling.
- The fortieth status tells Brandon the finding in one line and that the ruling follows.
