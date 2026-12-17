# Play 265 (HIGH) · R408 design only: N3 as one bottle of its own kind · 10:02 AM MT, Thu Dec 17, 2026

Answer to lead 864. A design, nothing else: no run, no product edit, no commit. Read from the code and records as they stand. Play 264 stays the correction; 3389bd70 stays off build.

## Short answer
Yes, by the code as read (STATED until proven): N3 can be one working bottle with its height as today, with no other shape changed, no extra Quest material and no `copyShape` from Night. The way is not the fold of the trial. N3 becomes the single place of a new copy kind of its own.

## The idea
- data/props.json gets a new record `bottle`: `copies` true, one place (N3, the same x 11.3, y 0, z 8.5, rot 141, room dock), its own model file, its own box [[-0.038, 0, -0.038], [0.038, 0.30, 0.038]].
- N3 leaves `shatter.place` (9 places → 8). Nothing else in the record changes. `shatter_broken` keeps `N3/broken`.
- No shapes joined into other meshes, no fold in any shader, no `_shapes` file, no page switch.

## Why it needs nothing from Night (STATED from src/game/things.js, lines 256 and 262)
- A thing's kind is found there as the first record with `copies` that has a place under the thing's code. Half height and side are read from that record's box.
- With N3 only in `bottle`: half 0.15 m, the same as today (MEASURED in Play 263's records: hold point minus foot 0.15 m for N3, off and on). Side 0.038 m, the bottle's own (today 0.11 m, the jar's). So the hand holds it at today's height and on its side it lies on the floor.
- The rules read the map's kind (shatter), not the record's id: sound, break, prompt, take unchanged.

## Why no extra Quest material (STATED from the key account of Play 263)
- The bottle wears the surface `crock` through today's unfolded copy material. Its program key should be one of the 8 plain crock keys that `shatter` and `shatter_broken` already share. Shadows: the stock programs.
- Expected: 365 programs, no key added, none removed.

## Exact base
- A new line from build as then fetched (last seen 1e330c4c6ce23f0d44e406f5dbbc72a695485b3e). Not from 3389bd70.
- Lifted from 3389bd70: only the bottle's profile in pipeline/blender/loose.py (144 triangles, 0.076 m across, 0.30 m high).
- Not taken: the fold in src/world/copies.js, the filter in src/world/props.js, `look.shapes`, the three `_shapes` files, `--thrown` in tools/measure.mjs.
- 3389bd70 and 47c87f6f stay held, unchanged.

## Files (all mine)
| file | change |
|---|---|
| pipeline/blender/loose.py | a builder `bottle`; one line that gives N3 to it and leaves N3 out of the jar's places |
| data/props.json | record `bottle` with recipe and sha256; `shatter.place` 9 → 8 |
| public/props/bottle.glb | new built file, recipe beside it |
| ASSETS.md | its line |

Not touched: src/world (copies.js and props.js take any record with `copies` as they are, STATED), src/game, src/xr, src/main.js, config, data/map.json, rules, Film, kit.

## Costs
Known, MEASURED in Play 263's records:
- Bottle 144 triangles, jar 480.
- N3 at the offer: 1,147 pixels as a bottle, 3,599 as a jar; mean light 138 against 152 of 255.
- Held bottle: 16,028 pixels, mean 13 of 255.

Expected, STATED, to be measured:
- Triangles −336 a pass where both kinds are drawn.
- Programs +0. Textures +0. Geometries +1.
- Draw calls +1 in each eye and +1 in each shadow map that has the bottle in view, by its own small bound: in the dock, and wherever it is carried. 0 elsewhere.

UNKNOWN:
- Bytes of bottle.glb.
- Which probe places see N3, and so the probe count (185 now; 194 with the cupboard open; court-west 192).
- Whether a Film take sees N3.
- Whether shatter.glb keeps its bytes with 8 places.
- Quest pace; a real headset.

## Proof needed, each a stop
1. `--loose 1` and `--props 1`: every other built file byte-equal; rooms check exit 0.
2. Determinism: the same five hashes.
3. Program keys on the Quest walk, build against line: 365, no key only on one side.
4. Probe on Quest, also with the cupboard open: at or under 200, said at once at 195.
5. Night's controlled setup on desktop, build against line at matched rules and body steps: N3 `as: copy` of kind `bottle` at home, in the hand, thrown, broken, and knocked on its side; hold minus foot 0.15 m; lying 0.038 m up; state equal to build. Instance read by index, no search.
6. Every other throwable at home: pictures equal to build at the held stages.
7. Smoke; gate on "branch" only.
8. Night's own things check, run by Night.

## Reject when
- Any Film hash changes.
- Any program key is added or removed.
- The probe reaches 195 at a measured place.
- Any other built file's bytes change.
- N3 is drawn as a box, twice (jar and bottle), or not at all at any stage.
- Hold minus foot is not 0.15 m, or the lying height not 0.038 m.
- Any other thing's picture or any rules state changes.

## Limits, said now
- One bottle stands where the words say a crate. The crate is not drawn, as today.
- Broken, it shows the jar kind's flat shards, about 0.5 m across: more than one bottle would leave.
- N21 (the other "bottles") stays a jar. Later it could be a second place of the same kind.
- No page switch. things.js reads the record itself, so with N3 in two records one of the two settings would lie 0.072 m wrong on its side. Off means not merged.
- Independent and untouched: N7 offset, N12 duplicate, N29, the dark hand.

## Not chosen
The fold kept for the jar kind alone: no extra draw call, but +17 programs by the account (+9 folded shadow, +8 folded crock), and lying on its side would still need `copyShape`.

## For a ruling
1. Go or no go on this design.
2. Whether "no page switch, the held commit is the switch" is acceptable.
3. N3 alone, or N21 with it.
