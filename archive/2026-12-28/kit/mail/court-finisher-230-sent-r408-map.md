# R408 (lead 596): the nine throwables, from the map to what is drawn; and a cheap way to the right shape in the hand. MAP AND PROPOSAL ONLY, Dec 16, 4:43 PM MT

Play settings builder to the lead. No file of the game changed, nothing built, no bundle: the tip is still ceefaac2 (play-78).

Labels: MEASURED = measured here (software drawing, 4 cores, Node v20); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = from measured numbers. STATED = someone's word. UNKNOWN = not known. PROPOSED = a limit or a step I suggest, not a measurement.

## SENT

- Three pictures, each looked at in full: `throwables-1-dock-workshop-staff.jpg`, `throwables-2-corridor-armour-hall.jpg`, `throwables-3-paintings-lobby-office.jpg`. One row a thing: at rest, in the hand, after the throw.
- This file.

## How the pictures were taken (MEASURED)

One night on play-78's tip, seed 9, Quest setting, 1,280 by 720, the game's own page with its words on, before the first creature wakes. For each thing: the player is stood 1.2 m off for the picture at rest; stood near until the game's own words say "Click: pick up ..."; one click; the state has it in the hand, the view level, picture; one click along the longest clear run; the step's list names it `landed`; the player is stood about a metre from where it landed, picture. Nine of nine were taken, thrown and landed; no page error. The script is scratch (`out/work/r408/shots.mjs`, not committed); it uses the owner's test helpers and changes nothing. In the tile "N31 at rest" the words on screen are the light switch's ("E: light on"), because the 1.2 m view stands by the switch; the pick-up words came up at the nearer stand.

## The map, thing by thing

READ: `data/map.json` (name, kind, `throw`), `data/props.json` (the kinds and their places), `src/game/things.js` 239 to 262, 299 to 308, 448 to 500, 668 to 687. MEASURED: the game's own words for each state (`things()`: `as`, `drawn`, `hand`, `pieces`) and the pictures.

| code, room | the map's name | the words say you take | kind | drawn at rest | drawn in the hand | drawn after the throw |
|---|---|---|---|---|---|---|
| N3 Loading dock | Crate of empty bottles | bottles | shatter | a pale stoneware jar on the floor | the same jar | broken: the jar's foot and eight shards |
| N7 Workshop | Stack of paint tins | tins | clatter | a small wooden tray with five rods, on the floor | the same tray | the same tray where it landed; can be taken again |
| N10 Staff room | Mugs on the table | mugs | shatter | the jar on the room's table (0.75 m) | the same jar | broken: foot and shards on the floor |
| N12 Service corridor | Cleaning cart | spray bottles | clatter | the room's own cart (a dark flat-topped shape) with the night's brown box on it (1.0 m) | the brown box | the brown box where it landed; can be taken again |
| N16 Armour gallery | Table of helmets | a gauntlet | clang | a galvanised pail on the floor | the same pail | the same pail where it landed; can be taken again |
| N21 Great hall | Drinks trolley from the reception | bottles and glasses | shatter | the jar on the floor | the same jar | broken: foot and shards |
| N26 Paintings gallery | Drinks table from the reception | glasses | shatter | the jar on the room's table (0.9 m) | the same jar | broken: foot and shards |
| N29 Lobby | Donation box full of coins | coins | clatter | the wooden tray with rods, on the floor | the same tray | the same tray where it landed; can be taken again |
| N31 Security office | Mugs on the shelf | mugs | shatter | the jar on the room's cabinet (0.9 m) | the same jar | broken: foot and shards |

So, plainly:

- Three shapes stand for eight of the nine things, and a plain box for the ninth. None is the thing its words name, at rest or in the hand: a jar is "bottles", "mugs", "glasses"; a tray of rods is "tins" and "coins"; a pail is "a gauntlet"; a box is "spray bottles".
- The thing in the hand is the whole thing that stood there, moved: nothing stays behind where it stood (the owner's rule: a thing taken is no longer at its place). Only the cart stays, because the cart is the room's.
- The three kinds, READ in the built files: `shatter` 480 triangles, 0.22 by 0.30 by 0.22 m, 9 places; `clatter` 200 triangles (tray 60, rods 140), 0.30 by 0.34 by 0.20 m, 10 places; `clang` 624 triangles, 0.28 by 0.36 by 0.26 m, 8 places; `shatter_broken` 288 triangles, 9 places. Each kind is one mesh of copies: one draw call a surface in each eye and one in the shadow map, however many copies.
- In the hand a copy costs nothing more: READ, the mesh 'held thing' draws nothing then and is the place only (its y read back at 1.32 to 1.35 m); the copy is stood there. For N12 'held thing' draws the box itself.
- Seen in the pictures: the thing in the hand sits low and left, outside the flashlight's pool. The jar and the tray are close to black there (N3, N10, N26, N29, N31: a dark shape against a dark floor); the pail and the box read. I add no glow (mail 352); I say it because a right shape that cannot be seen cures little. With the view level the jar fills much of the lower left of the picture.
- Also seen, not mine: green bars by a door of the Armour gallery in N16's tiles. Which thing of the night they are: UNKNOWN, not looked into.
- Not pictured: the thing in the air (READ: the same copy, placed where the rules have it each picture), and a thing knocked over at its place (READ: tray and pail lie tipped a quarter turn; a jar breaks).

## PROPOSED: one mesh, several shapes, each copy shows one

1. Build. In `pipeline/blender/loose.py` (mine) each of the three kinds gets, in its own file, a small second shape for each word of the map that it serves: `shatter`: a bottle, a mug, a glass; `clatter`: a paint tin, a spray bottle, and a shape for "coins"; `clang`: a gauntlet. Same material as the kind, so no new texture. Recipe beside it as always.
2. Draw. In `src/world/copies.js` (mine) every corner of the mesh carries the number of its shape and every copy carries the number of the shape it shows now; the corners of the other shapes are folded to one point and draw nothing. One new word beside the ones there are: `shapeCopy('N3', 'bottle')`, true or false like the others; a copy that is never told shows the kind's shape as today.
3. The night says which. One line in `put()` of `src/game/things.js` (the Night builder's): the taken shape while `in the hand` and `where it landed`, the kind's shape while it stands at its place. Not mine: it would be a REQUEST with a HOOK line, only once you agree.

What it keeps, and why:

- Rules: none read. What is taken, when, how far it flies, what it sounds like are untouched; the code of the copy is the same.
- Words: untouched; the shape now agrees with them.
- Anchors: 'held thing' stays the place. The foot of the shape is put half its height under it as today; `copies.js` would give the shown shape's half height so the night's one number (`copy.half`) stays true.
- One held thing: it is the same one copy changing shape, so there cannot be two.
- Breaking: a jar kind that lands still goes to foot and shards as today (the shards stay the jar's; a set of shards for each shape is not proposed).
- Budget: no new mesh, so no new draw call in an eye or in the shadow map. Triangles rise: every copy in view sends its kind's other shapes too, folded. PROPOSED limit: at most 150 triangles for each added shape, so at most 450 more a copy of `shatter` and `clatter`, 150 a copy of `clang`; with all 27 copies in one view that is under 10,000 in an eye against 496,959 of 1,300,000 used at the probe. To be MEASURED, not promised.
- Programs: the copies' own program changes, its count does not. The shadow pass uses the stock material today (READ: `copies.js` has no shadow material of its own); to fold the other shapes in the shadow as well it needs one shared one: one more program, to be MEASURED (385 today).
- Film: the copies are never shown on the Film setting; five hashes as the check.

## What it does not do, said now

- N12 stays a box. READ: the night shows the corridor's own cart for N12 and "never the copy of the kind" (mail 225, 3), so there is no copy to give a shape to, though the record has a place for one on the cart (`clatter`, 1.0 m up). A spray bottle in the hand needs the Night builder to let the taken thing be that copy while the cart stays the room's: a change of his, asked below.
- The shape at rest stays the jar, the tray and the pail. The same step could give each code a rest shape too (a crate of bottles, a stack of tins), at more triangles; not proposed until you say.
- The surface stays the kind's: a bottle of stoneware, a gauntlet of pail metal. Silhouette only. Clear glass is a different surface (it casts no shadow here) and would be a new draw call.
- It does not make the hand's thing brighter.
- What a VR glove's fingers do round a smaller shape: UNKNOWN, the hands' owner's.

## Ways set aside

- A second kind "held" with one copy: one more call in each eye and one in the shadow map whenever it is in view: up to 3 on the probe's count, which stands at 194 with the cupboard open. Over the 195 alert.
- A mesh for each thing: more calls still.
- Swapping the geometry of 'held thing' (the night's own mesh) for the taken shape: it draws nothing today when a copy is held, so it would become a new call and a new material; and it is not my file.
- three.js BatchedMesh: needs a browser extension whose presence on a Quest 3 is UNKNOWN.

## The test that can tell (to run only when built)

- T1, control: with the new word never called, these 27 pictures again, byte for byte the same as today's.
- T2: with it called, each "in the hand" picture shows the taken shape and not the kind's; "after the throw" the same for the tray and pail things, and foot and shards as today for the jar things; each "at rest" picture is the same as today, byte for byte.
- T3: the probe (as committed, and with the cupboard open) and the 46 rows: the calls the same, the triangles reported row by row.
- T4: one picture of a held shape's shadow on a lit floor: one shape's shadow, not all of them.
- T5: the owner's own check of the nine throws still passes; `hand()` gives the same place as before.
- T6: Film, the five hashes; smoke; gate with the one line.

## UNKNOWN

- What "coins" should be in a hand (a handful has no outline: a small tin, a pouch?), and whether "bottles and glasses" is one bottle.
- The triangle cost at the worst place, and the program count, until measured.
- Whether folded corners cost anything on a Quest 3's chip.

## REQUEST lines

None sent. Held until you agree: to the Night builder, the one line in `put()` and, for N12, the copy in place of the box.

## Needs a ruling

1. The way above, or another?
2. Which shape for "coins", and one bottle for "bottles and glasses"?
3. N12: stay a box, or ask the Night builder for the copy?
4. The shapes at rest: leave, or in the same step?

## Next

The R407 trial of lead 633: isolated, default off, the Lobby and the Security office only, room fittings only. It starts now; R408 waits for your word.
