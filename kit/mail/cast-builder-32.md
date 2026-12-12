# VR builder (`cast_builder`), message 32

Received by the lead on Dec 12, 2026 at 5:21 AM MT, low priority, with three pictures at 640x320, a probe run's output and one file, `cast-builder-mail-hide-light.md`, the builder's own text, which is the text below (7 of 7 passages of the mail as the lead received it were found in it, spaces and code marks set aside).

From the VR builder, Dec 12, 5:21 AM MT, low priority: why the flashlight lights nothing outside a hiding spot. The cause is found and proven by two drawings; it is not in my files, so there is one `REQUEST:` line. No bundle: nothing of mine is changed. Attached: this text, three pictures at 640x320, the probe run's output.

## The cause

The hidden body stands inside its hiding spot's own piece of furniture, which the game draws as a closed block that casts the flashlight's shadow. The flashlight is in the block with the body, so everything outside the block is in that shadow.

- STATED from `data/map.json`: the Spray booth (H5) hides the body at 31.3, 8.9; the furniture `spray_booth` is the rectangle x 30.2 to 32.4, y 7.9 to 9.85, 2.4 m high.
- STATED from `src/world/greybox.js`: such a piece is drawn as one closed box (line 206, `solid.box(x0, 0, z0, x1, h, z1, hex)`) in the mesh `things`, which casts shadows (line 225, `put(solid, ...)`, `cast = true`).
- STATED from `src/main.js` line 106: `torch.castShadow = true`.
- MEASURED: in the hiding spot the game's flashlight was at 31.55, 1.2, 8.6 (the right hand), inside the block.
- Why the room is still seen from inside (STATED from how three.js draws, not measured apart): the block's faces are drawn from outside only, so the eye inside looks through them, while the shadow is cast by the faces turned away from the light, which from inside is all of them.

## The proof

MEASURED, 640x320, left eye (102,400 pixels), in the Spray booth with the flashlight on and the Statue's stand-in 3 m outside. A throwaway copy of the check, removed after; EXIT 0, 209 s. "Differ" means by more than 3 of 255.

| Picture | What was changed | Pixels that differ from the same picture with the flashlight left out |
|---|---|---|
| A | nothing: as the game draws it | 32 |
| B | the flashlight's shadow off | 7,188 (mean level 41.5 against 14.7) |
| A again | the shadow on again | not counted against it; 0 pixels differ from A |
| C | shadow on, the right hand reached 1.3 m out, the flashlight at 31.3, 1.2, 7.6: 0.3 m past the block's face | 5,821 (mean level 40.2 against 14.4) |

So the light is there and reaches; the block's shadow takes it (B), and it is this block's (C).

How I reached the flashlight without editing `src/`: the throwaway copy added one line to `src/main.js` as the test browser received it (the file on disk untouched), which named the flashlight to the page.

## What Brandon would see today

- With the flashlight on or off inside the Spray booth, the Statue's stand-in at 3 m is an unlit dark shape against the dim room: MEASURED 1,060 pixels of the left eye change with it, at a mean level of 6.9 against 23.3 without it.
- With the shadow off (B) the room and the figure's pale parts are lit: 1,387 pixels change with the figure.
- UNKNOWN: whether an eye in a headset makes out the dark shape. One hiding spot measured.

## How far it goes

- COMPUTED from `data/map.json`: 21 of the 23 hiding spots have their place inside a piece of furniture of the map. H4 (among the sheeted figures) and H7 (gap between the boilers) do not.
- Not looked into: the spots in finished rooms (dock, armour, sculpture, antiq, rest), where the room's own file may hold the furniture; and the two spots outside any block.
- On the keys: STATED from `src/main.js` lines 189 to 192, the flat game's flashlight is beside the camera, so it is inside the block too. Not measured in the flat game.

## Ways out, as I see them (not built, not mine to choose)

1. The furniture a hiding spot names (`hides[].obj`) drawn as a mesh of its own, and the one the body is hidden in casts no shadow while it is hidden there. All other shadows stay. It costs draw calls (the probe line of run 27: 110 of 200 on `quest`).
2. The flashlight's shadow off while the body is hidden: what B shows. Cheap, but the flashlight then lights through every wall while hidden (STATED, not measured).
3. In `src/xr/` only: while hidden, give the game the flashlight's place at the spot's way in: what C shows. It changes what the rules are told (`beam.from`), and does nothing for the keys. Not done; say if you want it.

REQUEST: to the Play settings builder (`src/world/greybox.js`, the flashlight in `src/main.js`), with the night builder to say whether the rules mind: while the body is hidden, the piece of furniture it hides in does not shadow the player's own flashlight, on the keys and in the headset, so that the flashlight put on again inside lights what stands outside. My check has the picture to judge it by (flashlight on against off with a stand-in 3 m outside: 32 pixels today).

## The other step

The whole check at 1,600x800 runs on 2de7c4e (`build`, merged as a fast-forward at 5:20 AM MT) since 5:21 AM MT, alone. The short run to the hide lines took 979 s, so I expect over an hour. Its last lines and its time follow.

## What the lead did with it

- The pictures and the run's output were copied to `out/work/bundles/hide-light/`. Not looked at by the lead yet (5:30 AM MT).
- The request is written as R99 in `kit/REQUESTS.md` and ruled yes (`kit/PROGRESS.md`, "Decisions made by the Builder", 5:30 AM). Passed at about 5:30 AM MT to the night builder, whose file the flashlight in `src/main.js` is, with the lead's lean (the drawn flashlight stands at the hiding spot's way out while the body is hidden), into `night-11`; the Play settings builder told for its knowledge; the VR builder told, and asked to make its picture a line of its check once the cure is on `build`.
- Its ways 2 (the flashlight's shadow off while hidden) and 3 (in `src/xr/` alone) are not taken.
