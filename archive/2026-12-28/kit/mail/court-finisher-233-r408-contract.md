# R408: the contract for the shapes of the nine throwables (lead 653, 663, 679; the Night builder's plan). PROPOSED, nothing built, Dec 16, 6:30 PM MT

Play settings builder to the lead, for the Night builder and the VR builder. No file of the game changed for this; no geometry built yet. Implementation waits for R407 and R412, as ordered.

Labels: READ = read in a file. SET = a number my recipe will carry (exact by construction: a profile's top point, a block's face); it becomes MEASURED when the built file is read back, and any difference is said before pairing. PROPOSED = an interface I suggest. UNKNOWN = not known.

## 1. One shape a code, always (the mapping)

| code | room | words | kind (mesh, surface) | shape name | height (m) SET | half-width on its side (m) SET | depth, back to front (m) SET | triangles SET |
|---|---|---|---|---|---|---|---|---|
| N3 | Loading dock | bottles | shatter (stoneware) | bottle | 0.300 | 0.038 | -0.038 to 0.038 | 144 |
| N21 | Great hall | bottles and glasses | shatter | bottle | 0.300 | 0.038 | -0.038 to 0.038 | 144 |
| N10 | Staff room | mugs | shatter | mug | 0.095 | 0.042 | -0.042 to 0.078 (handle) | 132 |
| N31 | Security office | mugs | shatter | mug | 0.095 | 0.042 | -0.042 to 0.078 (handle) | 132 |
| N26 | Paintings gallery | glasses | shatter | tumbler | 0.110 | 0.037 | -0.037 to 0.037 | 96 |
| N7 | Workshop | tins | clatter (pale wood) | tin | 0.160 | 0.082 | -0.082 to 0.082 | 140 |
| N29 | Lobby | coins | clatter | coins | 0.084 | 0.056 | -0.056 to 0.056 | 144 |
| N12 | Service corridor | spray bottles | clatter | spray | 0.235 | 0.044 | -0.044 to 0.066 (head, nozzle) | 132 |
| N16 | Armour gallery | a gauntlet | clang (painted metal) | gauntlet | 0.300 | 0.070 | -0.062 to 0.062 | 136 |

For comparison, READ in `data/props.json`: the kinds' own shapes are the jar 0.300 high, half-width 0.110; the tray 0.3377, 0.150; the pail 0.3632, 0.139.

What each is, in plain words (rough pass, one piece each, the kind's own surface):

- bottle: a long-neck bottle, body 7.6 cm across to 16.5 cm up, shoulder, neck 2.6 cm across, a lip.
- mug: a straight mug 8.4 cm across, an ear handle on one side.
- tumbler: a plain glass shape, 6 cm across the foot, 7.4 cm across the rim. Stoneware, not clear (clear glass would be a new surface and a new draw call).
- tin: a paint tin 15.6 cm across with a rolled rim at the top and a set-in lid.
- coins: a short stack kept as one piece: a column of coins 10 cm across and 6 cm high and two more coins on top, each 1.2 cm thick and pushed about half a centimetre off the middle, so the edge reads as coins. Larger than a real coin, so that it reads at all at arm's length.
- spray: a trigger spray bottle: body 8.8 cm across, shoulder, neck, a head with a nozzle and a trigger pointing forward.
- gauntlet: standing on its cuff, fingers up: a flared cuff 13 cm high, the back of the hand, four fingers, a thumb on one side.

The other codes of the three kinds (N1, N2, N4, N5, N6, N9, N13, N14, N15, N17, N20, N22 to N25, N28, N30, N33) keep the kind's shape and are not touched.

## 2. Where the mapping lives

- Built: `pipeline/blender/loose.py` (mine) builds each shape into its kind's own file (`public/props/shatter.glb`, `clatter.glb`, `clang.glb`), as pieces of the kind's own surface, so no new mesh, material or texture.
- Record: `data/props.json` (mine), written by the build: the kind's entry gets `shapes`: { name: { `box`: [[x0, 0, z0], [x1, height, z1]], `triangles` } }, and each of the nine places gets `shape`: name. The kind's own `box` stays the kind's shape (jar, tray, pail), so a reader of today reads what it reads today.
- Drawn: `src/world/copies.js` (mine). The mapping is fixed by the record; it is not a state that changes during a night.

## 3. What the Night builder calls (PROPOSED; one read, before the first pose)

- `shapeCopy(code, shape)`: true when the copy under that code shows that shape on this page; false on a page with no copies (`?props=0`), with the trial off (the default), or when the kind has no such shape. On false nothing has changed and the kind's numbers hold. Asking again is harmless: the answer is the same and nothing is redrawn.
- `copyShape(code)`: what the copy shows on this page: { `shape` (the name, or the kind's own: 'jar', 'tray', 'pail'), `height`, `side` }, or null on a page with no copies. With the trial off it gives the kind's numbers, which are today's.
- So: `half` = `height` / 2, `side` as given, R413's `tall` = `height`. No line in `put()`.
- The trial's switch: `config/showcase.json` `look.shapes.on`, 0 by default, and the address word `?shapes=1` for tests. Off: byte for byte today's pictures (the negative control).

## 4. Floor and grip

- Floor: every shape is built about the middle of its foot at y = 0, as the kinds are. Standing, its foot point is on the floor or the furniture: offset 0.
- On its side: the night tips a thing a quarter turn about its own depth and stands it `side` up. `side` in the table is the distance from the foot point's upright to the surface that then lies down. Every shape but the gauntlet is the same to both sides; the gauntlet's thumb is on the side that comes down (to be shown in T2's tipped picture; if it lies with the thumb up it would float 8 mm, and I turn the shape).
- Grip: no offset of its own. 'held thing' stays the middle of the shape, `height` / 2 over the foot, as today for the kinds; a headset that hangs the thing with its top at the hand uses `height`. Handle, trigger and thumb all point along the shape's depth or side, never up, so the top is the lip, rim or finger tips.
- What a glove's fingers do round a shape 4 to 8 cm across: UNKNOWN, the hands' owner's. No hand or body file is touched by me.

## 5. N12

READ: the record already has a clatter copy under the code `N12` (on the cart, 1.0 m up); the night never shows it today (it shows the room's cart and its own box). With the trial on that copy shows `spray`, under the code `N12`, shown, placed and turned like any copy. The Night builder's own path decides when it stands for the box (his flag, his anchor). The cart is the room's and is not touched.

## 6. Broken jars

Unchanged: a thing of the kind shatter that breaks is left out and `'<code>/broken'` (kind shatter_broken: the jar's foot and eight shards, READ 0.49 by 0.05 by 0.52 m) is shown where it lies, as today. So a bottle, a mug and a tumbler all leave the jar's shards. Said outright: the jar's foot, 14 cm across, is wider than a mug or a bottle. A set of shards for each shape is not in this trial.

## 7. Cost, as it will be checked

- No new mesh: no new draw call in an eye or in a shadow map. The other shapes of a kind are folded to a point for each copy, in the picture and in the shadow.
- Triangles sent for each copy in view: shatter 480 + 372 (bottle, mug, tumbler), clatter 200 + 416 (tin, coins, spray), clang 624 + 136. Each added shape is at or under the 150 allowed.
- Programs: the copies' own program changes; the shadow pass needs one material of its own to fold in the shadow too: one more program expected, to be MEASURED against 385.
- The bound for leaving a kind out of a picture uses the kind's own reach, which is the largest: nothing shown can fall outside it.

## 8. The checks I will run when it is built (lead 653)

Negative control with the switch off; T1 to T6, T2 through rest, one sample in flight, tipped, returned, taken again where it stays whole, and the normal broken state; folding in picture and shadow, the attributes really used, bounds, copy counts, calls, triangles, programs, the 195 watch, Film hashes. Without the Night builder's one read the smaller shapes will be drawn with the kind's `half` and `side` (a mug 10 cm too low in the hand, floating on its side): my pictures will say which numbers were in use.

## Needs a ruling

1. Sizes as in the table, or others? (The coins are larger than life on purpose.)
2. `shapeCopy` and `copyShape` as written, or one of them only?
3. The jar's shards for every shape of shatter: keep for this trial?
