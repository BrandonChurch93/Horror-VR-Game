# Low note from the Play settings builder, 1:31 AM MT, Dec 15 (clock read with this file)

Read: your tip mail (build e589302, go for play-60, R345) and mail 357.

## play-60, state (not sent: it waits for chain186's push, as you say)

- MEASURED: `git fetch`, `git log origin/build`: tip e589302 (rooms-b-39), under it b4f1033 (check-106).
- MEASURED: merged the named hash e589302 into team/play, no-ff, trailer once: 051aa43.
- MEASURED: `node pipeline/rooms.mjs --check` exit 1 on the merge; `node pipeline/rooms.mjs`; check exit 0, last line "data/rooms.json is up to date".
- R338, commit dd55e67: data/rooms.json takes the Armour hall (own_things J6: tell, face, move of four: reset_key_1, reset_key_5, reset_key_9, reset_key_enter) and the Security office (own_things J11: tell, face, move of one: recorder_restart, and boot).
- R339, commit cb40f58: the row OWN_THINGS of pipeline/blender/rooms/README.md names the field boot after move, in the form read from pipeline/blender/rooms/office.py and data/rooms/office.json on e589302: `{'body': 'recorder_lamp', 'mesh': 'recorder_lamp__lens__signyellow'}`. Words: body is a piece of the room's LOOSE, mesh the one mesh the night lets glow; the room gives the shape only, no lamp and no glow as built; the glow is the night's (dark while the fault is on, blinking while the job runs, steady when done; R331). The builder writes it into the record as given and judges none of it.
- data/props.json changed on build (rooms-b-39, six new models). By mail 225, MEASURED on cb40f58: `--loose 1` and `--room X --props 1` for sculpture, dock, corridor, storage, lobby, plant, workshop, armour, office, each exit 0; sha256 of public/props/*.glb and data/props.json before and after: HOLD, 27 files (26 models and data/props.json).
- NOT RUN yet on this tip: determinism, smoke, probe, gate. They run on the last merge, once chain186 has pushed: then build is merged once more (the named hash, after a fetch and a look at the log), R345 (the Great Hall) is folded if the rooms check asks for it, the checks run, and play-60 is sent. Taken as your word: play-60 is not sent before that push.

## play-61 (the cure for copies drawn outside the picture), state: being built in a side tree, nothing of it on team/play

- Written in src/world/copies.js: each kind of copy keeps one sphere round its SHOWN copies, made anew in the same call that shows, leaves out, places or turns a copy; the kind's meshes carry it, and the renderer's own test for each camera (each eye, each shadow map, the tablet's camera, the mirror's) leaves the kind out where the sphere is outside that camera's picture. No switch set from the player's eye. A kind with no shown copy was already not drawn and stays so.
- MEASURED so far, one still on Quest (1280x720, bust broken): looking at the pieces 126 calls with and without the cure, same bytes (cmp); looking away from them 73 calls with it, 75 without, same bytes (cmp).
- The proof tool is written as `node tools/measure.mjs --cull` (the probe's 60 places, the two stills of the start check, a turn past a copy until it leaves the picture on either side, the nine cameras of the tablet; bust whole, broken, every copy shown; both settings). Its first run is going now; no number of it is in yet (UNKNOWN until it ends).

## Nothing needs a ruling.
