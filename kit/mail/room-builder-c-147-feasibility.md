# rooms-c: feasibility note on H4 and H7 (R302; the lead's mail 694). Nothing built, nothing changed.

MEASURED here = measured in this sandbox on the built files and the map (software drawing machine, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = arithmetic on read or measured numbers. Places are map metres [x east, up, z south]. Tools (not committed): out/work/h19g/near.py (nearest drawn face of public/rooms/<room>.glb), out/work/h19g/edge.mjs (the VR builder's own edgeOf).

## H4, Storage, "Among the sheeted figures" (map id stoB, kind among, obj sheeted3; spot (28.4, 1.5), way in (28.4, 2.75))

Asked: a reachable EXISTING sheet edge or loose fold.

- **There is none (READ and MEASURED).** The five sheeted figures are closed drums of cloth, radius 0.36 m, down to the floor, with fold depth 0 (storage.py, `drape(... folds amp 0.0)`): no hem off the floor, no fold, no edge. The only cloth with a hem in the room is the dust sheet of the crate pile (hem 0.14 m up), and that is elsewhere.
- Where the hand is sent today: [28.40, 1.05, 2.30], 0.715 m from the nearest drawn face (MEASURED): air.
- The nearest cloth to the spot's line (x = 28.4): the west flank of sheeted4 at [28.89, 1.05, 1.65] and the east flank of sheeted3 at [27.86, 1.05, 1.60], both exactly on the built cloth (0.000 m, MEASURED), 0.49 m and 0.54 m off the line (WORKED OUT), so inside `way.far` 1.0 m and accepted by the VR code (READ, src/xr/way.js). From the way in they are 1.03 m and more (MEASURED 1.034 m to the nearest cloth); from the spot itself 0.51 m.
- So a `grip` in the Storage record on a flank is possible in one line with no geometry and no built byte changed, as H16. But it is a smooth closed flank, not an edge or a fold: the hand would close on plain cloth that cannot part. I would not call that the thing asked for.
- A real loose fold or a lifted hem is possible in geometry and would stay inside the map's circle (`drape` folds pull in, never out), so the route and the view are not narrowed. It changes storage.glb and with it the room's bake, while Storage is held (the fallback rooms-c-44, the five-light state). Not now.
- UNKNOWN: whether the walking grid lets the body stand where either flank is within the hand's reach (the grid keeps 0.3 m clear of furniture, READ; not measured for this spot).
- In one line: **no existing edge or fold; a flank point is feasible today but is not a fold; a true fold needs a Storage rebuild and bake, which is closed.**

## H7, Plant room, "Gap between the boilers" (map id plant, kind soft, obj boiler_a; spot (53.6, 1.5), way in (53.6, 3.5))

Asked: a REAL movable soft edge, without shrinking the route or the view.

- **Nothing soft exists there (READ and MEASURED).** The hide is the open gap 0.8 m wide between boiler_a (x 51.4 to 53.2) and boiler_b (x 54.0 to 55.8), z 0.5 to 3.0, 2.4 m high. plant.py (READ): a boiler is not hollow, both are whole casings; the two pipes (2.8 and 3.1 m up, 8 cm clear of the north wall) cross the gap at its BACK, not at its mouth; a night light hangs on the north wall in the gap, 2.2 m up (R260). Nothing soft is built anywhere in the room.
- Where the hand is sent today: [53.78, 1.05, 3.05] (other hand 53.42), 0.226 m from the nearest face (MEASURED): air. The nearest faces are the two front corners of the casings, [53.2, 1.05, 3.0] and [54.0, 1.05, 3.0]: steel, and by your word no boiler is pulled.
- The room cannot give a MOVABLE piece: what a room's file bakes is still. A soft thing that moves is a loose shape that the night or the VR code poses (as the game's own curtain at H19 and coats at H21: src/game/things.js, dressOf; READ: only those two spots are dressed today). That code is not mine.
- Where it could hang without cost to the route: the gap is 0.8 m wide and the view slot of the spot is a fifth of the view (R260). Anything hung IN the mouth lies in both. A strip that hangs flat against one casing's front corner, drawn aside along the casing and not across the gap, takes nothing of the 0.8 m while at rest; whether it then covers any of the slot when drawn is UNKNOWN until it is drawn (hidesee would say).
- What I could give within my files, if it is ruled: one loose shape (public/props, e.g. a strip of welding curtain or a lagging blanket at a casing's front corner; not from the pipes, which are at the back of the gap and over the night light) with its place and a `grip` in the Plant record, no room byte changed. Posing and moving it is a REQUEST to the night builder / VR builder, and the map's kind (soft) already matches.
- In one line: **no soft edge exists; a real one is a loose prop plus night/VR code, not a room change; hung at a casing's corner it need not narrow the gap, its effect on the view slot is UNKNOWN.**

Both spots stay open, as ruled. No build on either.
