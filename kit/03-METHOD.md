# 03 · Method

How the pictures and the game are made, and what happens when a method fails. Labels: MEASURED, STATED, UNKNOWN.

## Light

- Still light is baked: moonlight and the small lamps into one set of light maps, the switchable room lights into a second set that fades with the breaker. Baked in Blender (Cycles), headless.
- Moving light is live: the flashlight (a shadowed spot with a lens pattern, plus one soft bounce light where the beam lands), the Lamplighter's bulb, the strobe, the beacon, the monitors.
- Air: the beam and the moon shafts are drawn as real light in fog, in the Film setting by marching through the shadow map, in the Play setting as soft cones.
- Floors and glass: mirror reflections for the big polished floors and the restroom mirror, screen reflections elsewhere, room reflection maps baked per room.
- Film frames average many slightly shifted samples (pixel, lens, shutter, light position). That gives clean edges, soft shadows, depth of field and motion blur without a second renderer.

## Rooms

- Walls, floors, ceilings, doors, arches, panelling, mouldings, columns and skylights are generated from `data/map.json` by scripts in `pipeline/`, as detailed pieces, never as plain boxes. A room is rebuilt by one command when the map or a style changes.
- Surfaces use free scanned materials (stone, marble, oak, plaster, brass, concrete, lino, tile) with a wear layer on top: dust on what faces up, dirt in corners, scuffs at hand and foot height, stains under pipes and windows.
- Order of care follows the film: the six public rooms get the most, the back rooms stay plain but dirty and dark.

## Exhibits and furniture

- At most 30 one-off exhibit pieces, from open museum scans (see `kit/06-ASSETS.md`), reduced and re-baked for the web.
- Paintings are flat framed pictures from open collections.
- The 134 furniture pieces come from about 25 shared designs (cases, plinths, benches, crates, racks, lockers, desks, shelves, dust sheets, armour stands). Hard-surface designs are built by script in Blender. Anything that needs an organic or ornate shape is generated from a picture, or taken from a free library.
- Things that break (10 that shatter) are cut into pieces ahead of time and fall under real physics.

## Creatures

1. From the approved set, make clean front, side and back pictures of each creature in a neutral stance, on a plain ground, with every feature matching.
2. Generate the mesh and its surface from those pictures. First choice: Tripo, through Brandon's subscription. Second: an open picture-to-3D model on a cloud graphics card. Never modelled from simple shapes.
3. Clean up in Blender: scale to the stated height, fix the mouth, eyes, ears, bulb and stalk as separate parts, make a lighter copy for Play.
4. Rig by script: a skeleton per creature, with the long neck, the stalk and the ears as chains.
5. Movement is half authored poses and half computed: feet are placed on the real surface, the head leads and the body follows, chains swing with weight, and small life never stops. All of it is a pure function of game time, so the film can draw any frame alone.
6. Each creature is judged beside its approved pictures from the same angles, then in the dark, then in its three catches.

## The catch

A short directed sequence per catch frame: the lunge to the head, the light on the face, the scream pose from the approved frame, shake, then the cut to black. In VR the creature is placed on the head so it fills the view wherever the player looks.

## Fallbacks, in order

| If | Then |
|---|---|
| Tripo is not connected | Open picture-to-3D model on a cloud graphics card; then Brandon runs the three prepared picture sets in Tripo by hand |
| A generated creature is under 7 | New input pictures and a second generation; then a hand sculpt pass in Blender on the generated mesh, never from nothing |
| The look sample is under 7 after two changes of method | Path-traced stills on Brandon's PC for the film shots (speed UNKNOWN), keeping the live game as it is |
| Blender will not run here | Mesh tools in Python (trimesh, xatlas, pymeshlab) and light baked in the browser renderer |
| A free scan is too heavy or its licence is unclear | Drop it and take the next on the list; the cap is 30, not a quota |
| The Quest cannot hold the Play setting | Lower Play further (it has its own switches); the Film setting is never touched |
| Software rendering here is too slow for a look | A smaller still, then a cloud graphics card with Brandon's yes |
