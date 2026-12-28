# R286: what the night's moving things cost in draw calls, and how they are best built

From the Play settings builder to the lead. One measure, no build. Labels: MEASURED, STATED, UNKNOWN; "reckoned" is said where a figure comes from the rule and not from a run.

## What was run (MEASURED)

- Where: the side tree `wt-r272` on commit 5aa8dde (play-45 on cfaf569). The trial is four uncommitted changes there (`src/world/trial286.js` new, two lines each in `src/world/rooms.js`, `src/core/start.js`, `tools/measure.mjs`); it is taken out again after the measure and never committed. A copy lies in `out/work/r286/`.
- How: `node tools/measure.mjs --probe --tier quest --trial286 <way>`: the probe's lap of 60 pictures on the Quest setting, software drawing on my machine. The budget line counts a frame for two eyes as the shadow maps once plus the rest twice.
- Stand-ins: plain boxes of 0.26 x 0.3 x 0.26 m at the 29 places of `data/map.json` (all noise makers but the 2 lures and the 2 that go off by themselves), on top of the furniture they stand on, one plain material, casting and taking live shadow.
- "Today" is the probe of play-43 on cfaf569 (`out/work/p43/probe.log`); 5aa8dde changes no call of it (its own probe, with the trial crate shown, gave the same 185 and 453,793).
- The worst view for calls is picture 46 in every run: it stands in the lobby at (24.93, 33.78) and looks west toward the court. The heaviest for triangles is picture 1 (office).

## 1. The calls (Quest setting, two eyes, worst view of the probe)

| Way | Calls at picture 46 (one eye + shadow) | Two-eye frame | Triangles | Programs | Label |
|---|---|---|---|---|---|
| The night's things left out (both of its meshes) | 99 | 180 of 200 | 444,301 | 275 | MEASURED |
| Today (the night's two meshes: boxes, noise makers) | 102 | 185 of 200 | 453,793 | 277 | MEASURED |
| Each of the 29 a piece of its own in its room, as showShape shows one | 111 | 199 of 200 | 453,937 | 286 | MEASURED |
| Three shapes drawn as copies (one a kind: clatter, shatter, clang) | 108 | 194 of 200 | 454,837 | 290 | MEASURED |
| One mesh of 29 different shapes (three's BatchedMesh; 29 boxes of 29 sizes) | 104 | 188 of 200 | 454,837 | 290 | MEASURED |

- The night's things today: 5 calls of a two-eye frame (185 less 180): one call an eye for each of its two meshes, and one in the shadow maps. MEASURED by the difference.
- 29 pieces: 14 more calls than today (5 of the 29 in each eye's picture, 4 in the shadow maps), with one surface a piece. MEASURED. Reckoned from the rule of one call a part an eye: a thing of two surfaces doubles the 14, which gives 213 of 200: over. And 199 leaves one call for everything else that is still to come.
- Three shapes as copies: 9 more calls than today, whatever the view holds (each of the three is drawn once an eye and once in the shadow maps, seen or not). MEASURED. Reckoned: if they take the place of the night's one mesh of noise makers and not stand beside it, 3 less: 191.
- One mesh of all 29 shapes: 3 more calls than today (one an eye, one in the shadow maps), whatever the view holds and however many shapes it has. MEASURED. Reckoned: in the place of the night's mesh of noise makers, 185, as today.
- Its risk, READ in three's own file (`WebGLBufferRenderer.js`, version 0.187.0): it draws through the browser's `WEBGL_multi_draw` and has no other way. The test browser has it (MEASURED: `multiDraw: true`). Whether the Quest 3's browser has it is UNKNOWN; without it this way does not draw. The copies need nothing of the kind.
- The count of copies does not change the calls: 29 or 290 copies of three shapes cost the same 9.
- What the trial does not say: the copies in the trial are not lit by the room's air (see 2), so the picture is not judged, only the count.
- UNKNOWN: a Quest 3's own figures. The count of calls is the same on any machine; the time is not.

## 2. How such a shape is best built and handed to the night by name

The path exists already (READ in the files): the court's loose props.

- `pipeline/blender/room.py --props 1` builds each entry of its `LOOSE` list as a model file of its own, about its own foot point. Its parts are named `<prop>__<piece>__<surface>`; "a piece is what moves as one body".
- `data/props.json` lists each: file, bytes, sha256, pieces, parts, box, stand-ins, recipe, and `place`: a list of `{code, room, x, z, rot}`. Three stand there today: the mop bucket and the floor sign at N18, the bust's pedestal at N19.
- `src/world/props.js` makes one body for each place, named `<prop>@<code>`, in the group `props`. One material for each surface in each room.
- Light without the bake: the room's air (`src/world/air.js`: a lattice of points about a metre apart, each with the light from six sides, baked by room.py for every room) and live shadow from the flashlight and the moon. A creature's material changes room with `air.move(material, room)`; a prop's can do the same.
- `src/world/joined.js` joins a body's parts by material and keeps the join while the body moves as one: a body that is turned, laid on its side or carried costs one call a surface an eye, and one in the shadow maps.

What it would take (none of it built):

1. In `room.py`: the `LOOSE` list is the court's alone today. It would read loose shapes from a file that belongs to no room (one a kind of noise maker), and from a rough room's own file for that room's things. A door leaf is the same kind of entry, built about its hinge line at the floor and not about its middle; the moving half of a fault is an entry of its own.
2. In the record (`data/props.json`): nothing new in shape; `place` is already a list, so one kind in ten rooms is ten lines and no geometry. Plainest: the code is the night's own (`N7`, `D11`, a fault's name), and the place comes from `data/map.json`, so there is one source for where things stand.
3. In the loader (`src/world/props.js`): an export by name, as `showShape` is: the body for a code, show or leave out, and a change of room that points its materials at the new room's air. The night then sets the body's place and turn itself (on its hinge, on its side, in the hand).
4. Lit without the bake: as above. What it lacks is the same as the ruling's open item: no baked shade under it.

Bodies alone do not fit the budget for all 29 (the table). So for the many of one kind, the copies:

5. A new file of mine (`src/world/copies.js`): one mesh a kind (or one mesh of all kinds), the night sets each copy's place and turn by its code. One material cannot be pointed at two rooms' air, so each copy carries the six-sided light of the lattice point it stands at, read once at loading and again when it is moved. That is the one new piece of drawing code.
6. A leaf or a fault's half that is one of a kind stays a body: about 3 calls a surface while it is in view, reckoned.

My plainest reading, if no word comes: copies by kind for the many (they need nothing from the browser), bodies by name for the few of one kind. Reckoned whole, with the copies in the place of the night's one mesh: today 185, noise makers as three kinds 191, eight leaves as copies of one leaf 194, a fault's half in view 197. UNKNOWN whether the eight leaves are one size; if not, more.

## 3. My estimate of the time (STATED, my own; no promise)

| Part | Time |
|---|---|
| room.py: loose shapes from a file of no room and from a rough room's file, the hinge-line foot point; the court built again to show its bytes hold (R220) | about 1.5 h |
| props.js: by name, show and leave out, change of room; proof with one or two plain things | about 1 h |
| copies.js: copies lit by the air of their own place; count, stills, the Film's five pictures | about 2 h |
| One mesh of all shapes in place of one a kind, if wanted (and a fall back to copies where the browser lacks the means) | about 1 h more |
| The checks and the mail, for each bundle | about 25 min |
| The shapes themselves: a plain thing (a tin, a bottle, a tray) about 15 min each | 6 to 8 kinds about 2 h; 29 different things about 6 h |

Without the shapes: about 5 h in two or three bundles. The smallest first step that the night can call (bodies by name, proved with two plain things): about 2.5 h.

## What needs a ruling

- Bodies, copies or both; and whether the 29 are 29 shapes or a handful of kinds (the map names 33 different things in three kinds of noise).
- Who builds the shapes: I in `room.py`, or the room builders in their rooms' files.
- Whether the copies take the place of the night's mesh of noise makers (a line of the night's own file) or stand beside it.

## Where the files lie

`out/work/r286/`: `run.sh`, `run.log`, `run2.log`, `probe-none|pieces|copies3|batch.log` and `.json`, `trial286.js` and `trial286.patch` (the trial, kept as a copy; the side tree is back at 5aa8dde, clean), `views.mjs` (which of the 29 lie inside the side angle of pictures 1 and 46).

REQUEST: none.
